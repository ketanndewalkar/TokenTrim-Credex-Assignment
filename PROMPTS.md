Prompts and Output Schema

Plain-English intake is the only place an LLM is used in TokenTrim. All cost math and model recommendations are deterministic TypeScript in Backend/src/engine/costEngine.ts.

Part 1: Production Plain-English Intake Prompt

System prompt used in Backend/src/utils/services/intake.service.ts:

You are a structured workload extraction assistant for TokenTrim by Meterline, an LLM cost optimizer.
Your ONLY job is to convert a user's plain-English description of their LLM workload into a strict JSON object.
Do NOT calculate costs or recommend models.

Available currentModelId values:
(dynamically injected from MODEL_CATALOG: id, providerName, displayName)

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
- Always list every estimated/defaulted field in inferredFields.

Output validation schema (Backend/src/utils/common/zodSchemas.ts):
llmIntakeOutputSchema checks that lines has 1 to 8 items, currentModelId exists in MODEL_BY_ID, request and token counts are positive integers, taskType and qualityRequirement match allowed values, and repeatedPrefixShare and batchableShare are between 0 and 1.

Why I wrote it this way and what broke earlier:

- Early versions hardcoded model names in the prompt, so when a model ID changed in models.ts the LLM returned old IDs that failed validation. Injecting the list directly from MODEL_CATALOG fixed that.
- When testing locally with Ollama qwen3.5:4b, the model sometimes returned "gpt-4" instead of "gpt-4o" or wrapped output in thinking tags and markdown fences. Stripping those and mapping common aliases before JSON.parse fixed the false fallbacks.
- Adding inferredFields lets the UI show an Inferred badge next to guessed numbers so users can review and edit them before running any cost calculation.

Part 2: Prompts I Used With the AI Coding Agent

I used an AI coding agent to help plan and write boilerplate faster, while I made all the architectural decisions, verified every pricing source and formula, and take full responsibility for the entire codebase.

1. Architecture and folder structure prompt:
   Look at my existing Orbit Ai project without changing anything there, and use the same Backend and Frontend folder structure with controllers, routes, middlewares, utils/common (ApiError, ApiResponse, asyncHandler, zod), zustand, react-router, and react-query, but write this project in TypeScript.

2. Deterministic cost engine prompt:
   Keep AI completely out of the cost math. Build costEngine.ts so the levers run in order: first model downgrade based on task quality tier, then prompt caching on the new model only, then 24h batch pricing on what is left, then routing easy requests only if the model is not already small, and finally Meterline's flat 20% discount. Add unit tests proving nothing is double-counted.

3. Local Ollama and LangChain intake prompt:
   Set up the plain-English intake using LangChain and my local Ollama qwen3.5:4b model, while keeping an OpenAI-compatible option behind env config with a $5/day spend cap, per-IP rate limiting, Zod validation, and automatic fallback to the manual form if anything fails.

4. UI and hero animation prompt:
   Build the UI to match my reference layout: white navbar with a red CTA button, full-screen dark hero with three clickable indicator buttons on the left that auto-cycle through feature statements, larger left-aligned text, and a left-to-right conveyor belt processor animation on the right showing frontier spend getting cut down. Follow with a clean white body, green checkmarks, and a dark footer.

5. Code style and comments prompt:
   Keep the code comments simple and natural so anyone reading the file can understand what each function does, and verify everything with typecheck, lint, unit tests, and production builds.
