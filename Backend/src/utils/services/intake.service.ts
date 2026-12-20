import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatOllama } from "@langchain/ollama";
import { env } from "../../config/env.js";
import { getPrisma } from "../../config/db.js";
import { MODEL_CATALOG } from "../../constants/models.js";
import {
  llmIntakeOutputSchema,
  type LLMIntakeOutput,
} from "../common/zodSchemas.js";

export interface IntakeParseResult {
  usedAi: boolean;
  provider?: string;
  model?: string;
  fallbackReason?: string;
  data?: LLMIntakeOutput;
}

// Conservative cost estimate per remote intake call for spend-cap accounting
const ESTIMATED_REMOTE_CALL_COST_USD = 0.002;

const inMemoryDailySpend = new Map<string, number>();

function getTodayUtcKey(): string {
  return new Date().toISOString().slice(0, 10);
}

async function getDailySpendUsd(dateKey: string): Promise<number> {
  const prisma = getPrisma();
  if (!prisma) {
    return inMemoryDailySpend.get(dateKey) ?? 0;
  }
  try {
    const row = await prisma.llmDailySpend.findUnique({
      where: { spendDate: dateKey },
      select: { usdSpent: true },
    });
    return row?.usdSpent ?? 0;
  } catch (err) {
    console.warn(
      "[intake] DB read failed, using in-memory spend cap:",
      err instanceof Error ? err.message : err
    );
    return inMemoryDailySpend.get(dateKey) ?? 0;
  }
}

async function recordDailySpendUsd(
  dateKey: string,
  amountUsd: number
): Promise<void> {
  const current = inMemoryDailySpend.get(dateKey) ?? 0;
  inMemoryDailySpend.set(dateKey, current + amountUsd);

  const prisma = getPrisma();
  if (!prisma) {
    return;
  }
  try {
    await prisma.llmDailySpend.upsert({
      where: { spendDate: dateKey },
      create: {
        spendDate: dateKey,
        usdSpent: amountUsd,
        requestCount: 1,
      },
      update: {
        usdSpent: { increment: amountUsd },
        requestCount: { increment: 1 },
      },
    });
  } catch (err) {
    console.warn(
      "[intake] DB write failed, spend tracked in-memory:",
      err instanceof Error ? err.message : err
    );
  }
}

export function buildIntakeSystemPrompt(): string {
  const validModelIds = MODEL_CATALOG.map(
    (m) => `${m.id} (${m.providerName} - ${m.displayName})`
  ).join(", ");

  return `You are a structured workload extraction assistant for TokenTrim by Meterline, an LLM cost optimizer.
Your ONLY job is to convert a user's plain-English description of their LLM workload into a strict JSON object.
Do NOT calculate costs or recommend models.

Available currentModelId values:
${validModelIds}

If the user mentions a generic family (e.g. "GPT-4", "Claude Sonnet", "Gemini Pro", "Llama 70B"), map it to the closest currentModelId above and add "currentModelId" to inferredFields.

Return ONLY valid JSON matching this exact schema:
{
  "lines": [
    {
      "label": "short descriptive name (max 80 chars)",
      "currentModelId": "one of the valid IDs above",
      "requestsPerMonth": integer >= 1,
      "avgInputTokens": integer >= 1,
      "avgOutputTokens": integer >= 1,
      "taskType": "chat" | "classification" | "summarisation" | "code_generation" | "rag_qa" | "agentic",
      "qualityRequirement": "must_stay_frontier" | "good_enough" | "cheapest_that_works",
      "repeatedPrefixShare": number between 0 and 1,
      "batchableShare": number between 0 and 1,
      "inferredFields": ["array of field names you had to estimate or infer"]
    }
  ],
  "assumptionsNote": "brief 1-sentence summary of key assumptions (optional)"
}

Heuristics for inferred values:
- "long system prompt" -> repeatedPrefixShare: 0.65, avgInputTokens: 2500
- "nightly" / "batch" / "offline" -> batchableShare: 1.0
- "support bot" / "chat" -> taskType: "chat", avgInputTokens: 1200, avgOutputTokens: 350
- "tagging" / "routing" / "classification" -> taskType: "classification", avgInputTokens: 600, avgOutputTokens: 60
- Always list every estimated/defaulted field in inferredFields.`;
}

const VALID_INFERRED_FIELDS = new Set([
  "currentModelId",
  "requestsPerMonth",
  "avgInputTokens",
  "avgOutputTokens",
  "taskType",
  "qualityRequirement",
  "repeatedPrefixShare",
  "batchableShare",
]);

// local models sometimes return "gpt-4" instead of "gpt-4o", so map common names here
const MODEL_ALIASES: Record<string, string> = {
  "gpt-4": "gpt-4o",
  "gpt-4-turbo": "gpt-4o",
  "gpt-4o-latest": "gpt-4o",
  "claude-3-5-sonnet": "claude-sonnet-4",
  "claude-sonnet": "claude-sonnet-4",
  "gemini-pro": "gemini-2.5-pro",
  "gemini-flash": "gemini-2.5-flash",
  "llama-70b": "llama-3.3-70b-versatile",
  "llama-8b": "llama-3.1-8b-instant",
};

export function validateAndNormalizeIntakeOutput(
  rawText: string
): LLMIntakeOutput {
  const cleaned = rawText
    .trim()
    // strip thinking tags if qwen outputs them
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .trim()
    // remove markdown json fences if any
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "");

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error("LLM returned invalid JSON");
  }

  if (
    parsed &&
    typeof parsed === "object" &&
    "lines" in parsed &&
    Array.isArray((parsed as { lines: unknown[] }).lines)
  ) {
    const obj = parsed as { lines: Array<Record<string, unknown>> };
    obj.lines = obj.lines.map((line) => {
      const modelId = String(line.currentModelId ?? "");
      const normalizedModel = MODEL_ALIASES[modelId.toLowerCase()] ?? modelId;
      const rawInferred = Array.isArray(line.inferredFields)
        ? line.inferredFields.filter((f): f is string =>
            VALID_INFERRED_FIELDS.has(String(f))
          )
        : [];
      return {
        ...line,
        currentModelId: normalizedModel,
        inferredFields: rawInferred,
      };
    });
  }

  return llmIntakeOutputSchema.parse(parsed);
}

// call Google AI Studio Gemini API (e.g. gemini-3.8-flash) with JSON mode
async function invokeGoogleAiStudio(
  description: string,
  signal: AbortSignal
): Promise<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    env.geminiModel
  )}:generateContent`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": env.geminiApiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildIntakeSystemPrompt() }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: description }],
        },
      ],
      generationConfig: {
        temperature: 0.1,
        maxOutputTokens: 900,
        responseMimeType: "application/json",
      },
    }),
    signal,
  });

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  const payload = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };
  const content = payload.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!content) {
    throw new Error("EMPTY_RESPONSE");
  }
  return content;
}

async function invokeOllamaWithLangChain(
  description: string,
  signal: AbortSignal
): Promise<string> {
  const llm = new ChatOllama({
    baseUrl: env.ollamaBaseUrl,
    model: env.ollamaModel,
    temperature: 0.1,
    format: "json",
    numPredict: 900,
    think: false,
  });

  const response = await llm.invoke(
    [
      new SystemMessage(buildIntakeSystemPrompt()),
      new HumanMessage(description),
    ],
    { signal }
  );

  if (typeof response.content === "string") {
    return response.content;
  }
  return JSON.stringify(response.content);
}

async function invokeRemoteOpenAiCompatible(
  description: string,
  signal: AbortSignal
): Promise<string> {
  const response = await fetch(`${env.llmBaseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.llmApiKey}`,
    },
    body: JSON.stringify({
      model: env.llmModel,
      temperature: 0.1,
      max_tokens: 900,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: buildIntakeSystemPrompt() },
        { role: "user", content: description },
      ],
    }),
    signal,
  });

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  const payload = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = payload.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("EMPTY_RESPONSE");
  }
  return content;
}

export async function parsePlainEnglishWorkload(
  description: string
): Promise<IntakeParseResult> {
  const provider = env.llmProvider;
  const isOllama = provider === "ollama";
  const isGemini = provider === "gemini";

  if (isGemini && !env.geminiApiKey) {
    return {
      usedAi: false,
      fallbackReason:
        "GEMINI_API_KEY is not set on this server. Please use the manual workload builder below.",
    };
  }

  if (!isOllama && !isGemini && !env.llmApiKey) {
    return {
      usedAi: false,
      fallbackReason:
        "AI intake is not configured on this server. Please use the manual workload builder below.",
    };
  }

  // Enforce hard daily spend cap for remote paid API calls (Gemini / OpenAI)
  if (!isOllama) {
    const today = getTodayUtcKey();
    const spentToday = await getDailySpendUsd(today);
    if (spentToday >= env.llmDailySpendCapUsd) {
      return {
        usedAi: false,
        fallbackReason: `Daily AI intake budget ($${env.llmDailySpendCapUsd.toFixed(
          2
        )}/day) has been reached. Please use the manual workload builder below.`,
      };
    }
    await recordDailySpendUsd(today, ESTIMATED_REMOTE_CALL_COST_USD);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), env.llmTimeoutMs);

  try {
    let rawContent: string;
    if (isGemini) {
      rawContent = await invokeGoogleAiStudio(description, controller.signal);
    } else if (isOllama) {
      rawContent = await invokeOllamaWithLangChain(description, controller.signal);
    } else {
      rawContent = await invokeRemoteOpenAiCompatible(description, controller.signal);
    }

    const validated = validateAndNormalizeIntakeOutput(rawContent);
    return {
      usedAi: true,
      provider: isGemini
        ? "google-ai-studio"
        : isOllama
          ? "ollama-langchain"
          : "openai-compatible",
      model: isGemini
        ? env.geminiModel
        : isOllama
          ? env.ollamaModel
          : env.llmModel,
      data: validated,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    const message = err instanceof Error ? err.message : "";

    if (isAbort) {
      return {
        usedAi: false,
        fallbackReason:
          "AI intake timed out. Switched to manual workload builder.",
      };
    }
    if (
      isOllama &&
      (message.includes("ECONNREFUSED") || message.includes("fetch failed"))
    ) {
      return {
        usedAi: false,
        fallbackReason: `Could not connect to local Ollama (${env.ollamaBaseUrl}). Ensure Ollama is running with ${env.ollamaModel}, or use the manual builder below.`,
      };
    }
    return {
      usedAi: false,
      fallbackReason:
        "AI output could not be validated against our schema. Switched to manual workload builder.",
    };
  } finally {
    clearTimeout(timer);
  }
}
