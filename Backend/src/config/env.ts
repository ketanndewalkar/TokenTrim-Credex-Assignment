import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  publicAppUrl: process.env.PUBLIC_APP_URL ?? "http://localhost:5173",
  databaseUrl: process.env.DATABASE_URL ?? "",

  // LLM Provider: "gemini" (Google AI Studio), "ollama" (local LangChain), or "openai"
  llmProvider: (process.env.LLM_PROVIDER ?? "gemini").toLowerCase(),

  // Google AI Studio (Gemini)
  geminiApiKey: process.env.GEMINI_API_KEY ?? "",
  geminiModel: process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite",

  // Local Ollama via LangChain
  ollamaBaseUrl: (
    process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434"
  ).replace(/\/+$/, ""),
  ollamaModel: process.env.OLLAMA_MODEL ?? "qwen3.5:4b",

  // OpenAI-compatible remote fallback
  llmApiKey: process.env.LLM_API_KEY ?? "",
  llmBaseUrl: (process.env.LLM_BASE_URL ?? "https://api.openai.com/v1").replace(
    /\/+$/,
    ""
  ),
  llmModel: process.env.LLM_MODEL ?? "gpt-4o-mini",
  llmDailySpendCapUsd: Number(process.env.LLM_DAILY_SPEND_CAP_USD ?? 5.0),
  llmTimeoutMs: Number(process.env.LLM_TIMEOUT_MS ?? 45000),

  resendApiKey: process.env.RESEND_API_KEY ?? "",
  resendFromEmail:
    process.env.RESEND_FROM_EMAIL ?? "TokenTrim by Meterline <reports@meterline.dev>",
} as const;
