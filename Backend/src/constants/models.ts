export type ProviderId =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "groq";

export type ModelSizeTier = "flagship" | "mid" | "small";

export type TaskType =
  | "chat"
  | "classification"
  | "summarisation"
  | "code_generation"
  | "rag_qa"
  | "agentic";

export type QualityRequirement =
  | "must_stay_frontier"
  | "good_enough"
  | "cheapest_that_works";

export type QualityRank = 1 | 2 | 3; // 3 = Frontier, 2 = Strong Mid-Tier, 1 = Fast / Small

export interface ModelPricingSpec {
  id: string;
  provider: ProviderId;
  providerName: string;
  displayName: string;
  sizeTier: ModelSizeTier;
  /** USD per 1M input tokens */
  inputPer1M: number;
  /** USD per 1M output tokens */
  outputPer1M: number;
  /** Prompt caching support */
  cacheSupport: boolean;
  /** USD per 1M cached input tokens read (null if unsupported) */
  cacheReadPer1M: number | null;
  /** USD per 1M tokens written to cache (null if unsupported or zero-surcharge) */
  cacheWritePer1M: number | null;
  /** Batch API discount fraction (e.g. 0.5 means 50% off standard token rates) */
  batchDiscount: number;
  /** Quality tier per task type (3=Frontier, 2=Mid, 1=Small) */
  taskQuality: Record<TaskType, QualityRank>;
  /** Short trade-off summary for comparison UI */
  tradeoffNote: string;
  /** Official pricing page reference */
  sourceUrl: string;
}

export const MODEL_CATALOG: ModelPricingSpec[] = [
  // ==================== OPENAI ====================
  {
    id: "gpt-4o",
    provider: "openai",
    providerName: "OpenAI",
    displayName: "GPT-4o",
    sizeTier: "flagship",
    inputPer1M: 2.5,
    outputPer1M: 10.0,
    cacheSupport: true,
    cacheReadPer1M: 1.25,
    cacheWritePer1M: 2.5,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 3,
      classification: 3,
      summarisation: 3,
      code_generation: 3,
      rag_qa: 3,
      agentic: 3,
    },
    tradeoffNote: "Reliable multimodal frontier baseline with 50% cache read & batch discounts.",
    sourceUrl: "https://openai.com/api/pricing/",
  },
  {
    id: "gpt-4.1-mini",
    provider: "openai",
    providerName: "OpenAI",
    displayName: "GPT-4.1 mini",
    sizeTier: "mid",
    inputPer1M: 0.4,
    outputPer1M: 1.6,
    cacheSupport: true,
    cacheReadPer1M: 0.1,
    cacheWritePer1M: 0.4,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 2,
      classification: 3,
      summarisation: 3,
      code_generation: 2,
      rag_qa: 2,
      agentic: 2,
    },
    tradeoffNote: "84% cheaper than GPT-4o; matches frontier on extraction & summarisation.",
    sourceUrl: "https://openai.com/api/pricing/",
  },
  {
    id: "gpt-4.1-nano",
    provider: "openai",
    providerName: "OpenAI",
    displayName: "GPT-4.1 nano",
    sizeTier: "small",
    inputPer1M: 0.1,
    outputPer1M: 0.4,
    cacheSupport: true,
    cacheReadPer1M: 0.025,
    cacheWritePer1M: 0.1,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 1,
      classification: 2,
      summarisation: 2,
      code_generation: 1,
      rag_qa: 1,
      agentic: 1,
    },
    tradeoffNote: "Ultra-low latency & cost; ideal for routing, tagging, and simple classification.",
    sourceUrl: "https://openai.com/api/pricing/",
  },

  // ==================== ANTHROPIC ====================
  {
    id: "claude-sonnet-4",
    provider: "anthropic",
    providerName: "Anthropic",
    displayName: "Claude Sonnet 4",
    sizeTier: "flagship",
    inputPer1M: 3.0,
    outputPer1M: 15.0,
    cacheSupport: true,
    cacheReadPer1M: 0.3,
    cacheWritePer1M: 3.75,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 3,
      classification: 3,
      summarisation: 3,
      code_generation: 3,
      rag_qa: 3,
      agentic: 3,
    },
    tradeoffNote: "Top-tier coding & agentic reasoning; 90% cache read discount offsets write fee.",
    sourceUrl: "https://www.anthropic.com/pricing",
  },
  {
    id: "claude-3-5-haiku",
    provider: "anthropic",
    providerName: "Anthropic",
    displayName: "Claude 3.5 Haiku",
    sizeTier: "mid",
    inputPer1M: 0.8,
    outputPer1M: 4.0,
    cacheSupport: true,
    cacheReadPer1M: 0.08,
    cacheWritePer1M: 1.0,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 2,
      classification: 3,
      summarisation: 2,
      code_generation: 2,
      rag_qa: 2,
      agentic: 2,
    },
    tradeoffNote: "Fast Anthropic mid-tier with 90% prompt cache read savings.",
    sourceUrl: "https://www.anthropic.com/pricing",
  },
  {
    id: "claude-3-haiku",
    provider: "anthropic",
    providerName: "Anthropic",
    displayName: "Claude 3 Haiku",
    sizeTier: "small",
    inputPer1M: 0.25,
    outputPer1M: 1.25,
    cacheSupport: true,
    cacheReadPer1M: 0.03,
    cacheWritePer1M: 0.3,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 1,
      classification: 2,
      summarisation: 2,
      code_generation: 1,
      rag_qa: 1,
      agentic: 1,
    },
    tradeoffNote: "Compact Anthropic model for high-volume classification and triage.",
    sourceUrl: "https://www.anthropic.com/pricing",
  },

  // ==================== GOOGLE (GEMINI) ====================
  {
    id: "gemini-2.5-pro",
    provider: "google",
    providerName: "Google (Gemini)",
    displayName: "Gemini 2.5 Pro",
    sizeTier: "flagship",
    inputPer1M: 1.25,
    outputPer1M: 10.0,
    cacheSupport: true,
    cacheReadPer1M: 0.3125,
    cacheWritePer1M: 1.25,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 3,
      classification: 3,
      summarisation: 3,
      code_generation: 3,
      rag_qa: 3,
      agentic: 3,
    },
    tradeoffNote: "Lowest-cost frontier reasoning model with 75% cache read discount.",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
  },
  {
    id: "gemini-2.5-flash",
    provider: "google",
    providerName: "Google (Gemini)",
    displayName: "Gemini 2.5 Flash",
    sizeTier: "mid",
    inputPer1M: 0.15,
    outputPer1M: 0.6,
    cacheSupport: true,
    cacheReadPer1M: 0.0375,
    cacheWritePer1M: 0.15,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 2,
      classification: 3,
      summarisation: 3,
      code_generation: 2,
      rag_qa: 2,
      agentic: 2,
    },
    tradeoffNote: "Best price-to-performance workhorse for RAG, chat, and summarisation.",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
  },
  {
    id: "gemini-2.0-flash-lite",
    provider: "google",
    providerName: "Google (Gemini)",
    displayName: "Gemini 2.0 Flash-Lite",
    sizeTier: "small",
    inputPer1M: 0.075,
    outputPer1M: 0.3,
    cacheSupport: false,
    cacheReadPer1M: null,
    cacheWritePer1M: null,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 1,
      classification: 2,
      summarisation: 2,
      code_generation: 1,
      rag_qa: 1,
      agentic: 1,
    },
    tradeoffNote: "Ultra-cheap Google model for bulk extraction; no context caching.",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
  },

  // ==================== MISTRAL ====================
  {
    id: "mistral-large-latest",
    provider: "mistral",
    providerName: "Mistral",
    displayName: "Mistral Large",
    sizeTier: "flagship",
    inputPer1M: 2.0,
    outputPer1M: 6.0,
    cacheSupport: false,
    cacheReadPer1M: null,
    cacheWritePer1M: null,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 3,
      classification: 3,
      summarisation: 3,
      code_generation: 3,
      rag_qa: 3,
      agentic: 2,
    },
    tradeoffNote: "Strong multilingual & European data residency option; 50% batch discount.",
    sourceUrl: "https://mistral.ai/pricing",
  },
  {
    id: "mistral-small-latest",
    provider: "mistral",
    providerName: "Mistral",
    displayName: "Mistral Small",
    sizeTier: "mid",
    inputPer1M: 0.1,
    outputPer1M: 0.3,
    cacheSupport: false,
    cacheReadPer1M: null,
    cacheWritePer1M: null,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 2,
      classification: 2,
      summarisation: 2,
      code_generation: 2,
      rag_qa: 2,
      agentic: 1,
    },
    tradeoffNote: "Cost-effective mid-tier for structured JSON and RAG.",
    sourceUrl: "https://mistral.ai/pricing",
  },
  {
    id: "ministral-3b-latest",
    provider: "mistral",
    providerName: "Mistral",
    displayName: "Ministral 3B",
    sizeTier: "small",
    inputPer1M: 0.04,
    outputPer1M: 0.04,
    cacheSupport: false,
    cacheReadPer1M: null,
    cacheWritePer1M: null,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 1,
      classification: 2,
      summarisation: 1,
      code_generation: 1,
      rag_qa: 1,
      agentic: 1,
    },
    tradeoffNote: "Lowest-cost edge-grade classifier in the catalog.",
    sourceUrl: "https://mistral.ai/pricing",
  },

  // ==================== DEEPSEEK ====================
  {
    id: "deepseek-reasoner",
    provider: "deepseek",
    providerName: "DeepSeek",
    displayName: "DeepSeek Reasoner (R1)",
    sizeTier: "flagship",
    inputPer1M: 0.55,
    outputPer1M: 2.19,
    cacheSupport: true,
    cacheReadPer1M: 0.14,
    cacheWritePer1M: 0.55,
    batchDiscount: 0,
    taskQuality: {
      chat: 3,
      classification: 3,
      summarisation: 3,
      code_generation: 3,
      rag_qa: 3,
      agentic: 3,
    },
    tradeoffNote: "Frontier reasoning at a fraction of US labs; check data residency policy.",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing",
  },
  {
    id: "deepseek-chat",
    provider: "deepseek",
    providerName: "DeepSeek",
    displayName: "DeepSeek Chat (V3)",
    sizeTier: "mid",
    inputPer1M: 0.27,
    outputPer1M: 1.1,
    cacheSupport: true,
    cacheReadPer1M: 0.07,
    cacheWritePer1M: 0.27,
    batchDiscount: 0,
    taskQuality: {
      chat: 2,
      classification: 3,
      summarisation: 3,
      code_generation: 3,
      rag_qa: 2,
      agentic: 2,
    },
    tradeoffNote: "Exceptional coding & extraction value with automatic prefix caching.",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing",
  },
  {
    id: "deepseek-r1-distill-llama-8b",
    provider: "deepseek",
    providerName: "DeepSeek",
    displayName: "DeepSeek R1 Distill 8B",
    sizeTier: "small",
    inputPer1M: 0.05,
    outputPer1M: 0.08,
    cacheSupport: false,
    cacheReadPer1M: null,
    cacheWritePer1M: null,
    batchDiscount: 0,
    taskQuality: {
      chat: 1,
      classification: 2,
      summarisation: 1,
      code_generation: 1,
      rag_qa: 1,
      agentic: 1,
    },
    tradeoffNote: "Distilled open-weight reasoning for lightweight classification.",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing",
  },

  // ==================== GROQ (HOSTED OPEN-WEIGHT) ====================
  {
    id: "llama-3.3-70b-versatile",
    provider: "groq",
    providerName: "Groq (Llama)",
    displayName: "Llama 3.3 70B (Groq)",
    sizeTier: "flagship",
    inputPer1M: 0.59,
    outputPer1M: 0.79,
    cacheSupport: false,
    cacheReadPer1M: null,
    cacheWritePer1M: null,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 2,
      classification: 3,
      summarisation: 3,
      code_generation: 2,
      rag_qa: 2,
      agentic: 2,
    },
    tradeoffNote: "Open-weight 70B at ultra-high tokens/sec; great for latency-sensitive apps.",
    sourceUrl: "https://groq.com/pricing/",
  },
  {
    id: "llama-4-scout-17b",
    provider: "groq",
    providerName: "Groq (Llama)",
    displayName: "Llama 4 Scout 17B (Groq)",
    sizeTier: "mid",
    inputPer1M: 0.11,
    outputPer1M: 0.34,
    cacheSupport: false,
    cacheReadPer1M: null,
    cacheWritePer1M: null,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 2,
      classification: 2,
      summarisation: 2,
      code_generation: 2,
      rag_qa: 2,
      agentic: 1,
    },
    tradeoffNote: "Fast MoE open-weight model; strong cost-efficiency for RAG & chat.",
    sourceUrl: "https://groq.com/pricing/",
  },
  {
    id: "llama-3.1-8b-instant",
    provider: "groq",
    providerName: "Groq (Llama)",
    displayName: "Llama 3.1 8B Instant (Groq)",
    sizeTier: "small",
    inputPer1M: 0.05,
    outputPer1M: 0.08,
    cacheSupport: false,
    cacheReadPer1M: null,
    cacheWritePer1M: null,
    batchDiscount: 0.5,
    taskQuality: {
      chat: 1,
      classification: 2,
      summarisation: 1,
      code_generation: 1,
      rag_qa: 1,
      agentic: 1,
    },
    tradeoffNote: "Sub-second open-weight inference for routing, moderation, and tagging.",
    sourceUrl: "https://groq.com/pricing/",
  },
];

export const MODEL_BY_ID = new Map<string, ModelPricingSpec>(
  MODEL_CATALOG.map((m) => [m.id, m])
);

export function getModelOrThrow(modelId: string): ModelPricingSpec {
  const model = MODEL_BY_ID.get(modelId);
  if (!model) {
    throw new Error(`Unknown model ID: ${modelId}`);
  }
  return model;
}
