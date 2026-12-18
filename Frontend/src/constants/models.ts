import type {
  ModelOption,
  QualityRequirement,
  TaskType,
} from "../types/workload";

export const TASK_TYPE_LABELS: Record<TaskType, string> = {
  chat: "Chat / Assistant",
  classification: "Classification / Extraction",
  summarisation: "Summarisation",
  code_generation: "Code Generation",
  rag_qa: "RAG / Q&A",
  agentic: "Agentic / Multi-step",
};

export const QUALITY_REQUIREMENT_LABELS: Record<QualityRequirement, string> = {
  must_stay_frontier: "Must stay frontier",
  good_enough: "Good enough is fine",
  cheapest_that_works: "Cheapest that works",
};

export const EXAMPLE_DESCRIPTIONS = [
  "We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.",
  "Our SaaS runs 150k RAG Q&A queries/month on Claude Sonnet 4 with 3,000 input tokens (mostly shared docs) and 400 output tokens, plus 50k code-gen requests.",
  "We process 500k document summaries every night using Gemini 2.5 Pro, ~4k tokens in and 500 out, and can wait up to 24 hours.",
];

export const FALLBACK_MODELS: ModelOption[] = [
  { id: "gpt-4o", provider: "openai", providerName: "OpenAI", displayName: "GPT-4o", sizeTier: "flagship", inputPer1M: 2.5, outputPer1M: 10, cacheSupport: true, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://openai.com/api/pricing/" },
  { id: "gpt-4.1-mini", provider: "openai", providerName: "OpenAI", displayName: "GPT-4.1 mini", sizeTier: "mid", inputPer1M: 0.4, outputPer1M: 1.6, cacheSupport: true, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://openai.com/api/pricing/" },
  { id: "gpt-4.1-nano", provider: "openai", providerName: "OpenAI", displayName: "GPT-4.1 nano", sizeTier: "small", inputPer1M: 0.1, outputPer1M: 0.4, cacheSupport: true, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://openai.com/api/pricing/" },
  { id: "claude-sonnet-4", provider: "anthropic", providerName: "Anthropic", displayName: "Claude Sonnet 4", sizeTier: "flagship", inputPer1M: 3, outputPer1M: 15, cacheSupport: true, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://www.anthropic.com/pricing" },
  { id: "claude-3-5-haiku", provider: "anthropic", providerName: "Anthropic", displayName: "Claude 3.5 Haiku", sizeTier: "mid", inputPer1M: 0.8, outputPer1M: 4, cacheSupport: true, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://www.anthropic.com/pricing" },
  { id: "claude-3-haiku", provider: "anthropic", providerName: "Anthropic", displayName: "Claude 3 Haiku", sizeTier: "small", inputPer1M: 0.25, outputPer1M: 1.25, cacheSupport: true, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://www.anthropic.com/pricing" },
  { id: "gemini-2.5-pro", provider: "google", providerName: "Google (Gemini)", displayName: "Gemini 2.5 Pro", sizeTier: "flagship", inputPer1M: 1.25, outputPer1M: 10, cacheSupport: true, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing" },
  { id: "gemini-2.5-flash", provider: "google", providerName: "Google (Gemini)", displayName: "Gemini 2.5 Flash", sizeTier: "mid", inputPer1M: 0.15, outputPer1M: 0.6, cacheSupport: true, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing" },
  { id: "gemini-2.0-flash-lite", provider: "google", providerName: "Google (Gemini)", displayName: "Gemini 2.0 Flash-Lite", sizeTier: "small", inputPer1M: 0.075, outputPer1M: 0.3, cacheSupport: false, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing" },
  { id: "mistral-large-latest", provider: "mistral", providerName: "Mistral", displayName: "Mistral Large", sizeTier: "flagship", inputPer1M: 2, outputPer1M: 6, cacheSupport: false, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://mistral.ai/pricing" },
  { id: "mistral-small-latest", provider: "mistral", providerName: "Mistral", displayName: "Mistral Small", sizeTier: "mid", inputPer1M: 0.1, outputPer1M: 0.3, cacheSupport: false, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://mistral.ai/pricing" },
  { id: "ministral-3b-latest", provider: "mistral", providerName: "Mistral", displayName: "Ministral 3B", sizeTier: "small", inputPer1M: 0.04, outputPer1M: 0.04, cacheSupport: false, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://mistral.ai/pricing" },
  { id: "deepseek-reasoner", provider: "deepseek", providerName: "DeepSeek", displayName: "DeepSeek Reasoner (R1)", sizeTier: "flagship", inputPer1M: 0.55, outputPer1M: 2.19, cacheSupport: true, batchDiscount: 0, tradeoffNote: "", sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing" },
  { id: "deepseek-chat", provider: "deepseek", providerName: "DeepSeek", displayName: "DeepSeek Chat (V3)", sizeTier: "mid", inputPer1M: 0.27, outputPer1M: 1.1, cacheSupport: true, batchDiscount: 0, tradeoffNote: "", sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing" },
  { id: "deepseek-r1-distill-llama-8b", provider: "deepseek", providerName: "DeepSeek", displayName: "DeepSeek R1 Distill 8B", sizeTier: "small", inputPer1M: 0.05, outputPer1M: 0.08, cacheSupport: false, batchDiscount: 0, tradeoffNote: "", sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing" },
  { id: "llama-3.3-70b-versatile", provider: "groq", providerName: "Groq (Llama)", displayName: "Llama 3.3 70B (Groq)", sizeTier: "flagship", inputPer1M: 0.59, outputPer1M: 0.79, cacheSupport: false, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://groq.com/pricing/" },
  { id: "llama-4-scout-17b", provider: "groq", providerName: "Groq (Llama)", displayName: "Llama 4 Scout 17B (Groq)", sizeTier: "mid", inputPer1M: 0.11, outputPer1M: 0.34, cacheSupport: false, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://groq.com/pricing/" },
  { id: "llama-3.1-8b-instant", provider: "groq", providerName: "Groq (Llama)", displayName: "Llama 3.1 8B Instant (Groq)", sizeTier: "small", inputPer1M: 0.05, outputPer1M: 0.08, cacheSupport: false, batchDiscount: 0.5, tradeoffNote: "", sourceUrl: "https://groq.com/pricing/" },
];
