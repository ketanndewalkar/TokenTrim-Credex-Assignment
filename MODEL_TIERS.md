# Model Quality Tiers by Task Type

Models are grouped into three quality ranks per task type in `Backend/src/constants/models.ts`:
- **Rank 3 (Frontier):** Top-tier reasoning, nuance, and instruction adherence.
- **Rank 2 (Strong Mid-Tier):** Production-grade accuracy at 5x–15x lower cost.
- **Rank 1 (Fast / Small):** Best for high-volume classification, routing, and simple extraction.

## Tier Placements & Public Sources

| Task Type | Rank 3 (Frontier) | Rank 2 (Mid-Tier) | Rank 1 (Small) | Primary Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **Chat** | `gpt-4o`, `claude-sonnet-4`, `gemini-2.5-pro`, `mistral-large-latest`, `deepseek-reasoner` | `gpt-4.1-mini`, `claude-3-5-haiku`, `gemini-2.5-flash`, `mistral-small-latest`, `deepseek-chat`, `llama-3.3-70b-versatile`, `llama-4-scout-17b` | `gpt-4.1-nano`, `claude-3-haiku`, `gemini-2.0-flash-lite`, `ministral-3b-latest`, `llama-3.1-8b-instant` | [LMSYS Chatbot Arena](https://lmarena.ai/) |
| **Classification / Extraction** | Frontier models + `gpt-4.1-mini`, `claude-3-5-haiku`, `gemini-2.5-flash`, `deepseek-chat`, `llama-3.3-70b-versatile` | `gpt-4.1-nano`, `claude-3-haiku`, `gemini-2.0-flash-lite`, `mistral-small-latest`, `ministral-3b-latest`, `llama-4-scout-17b`, `llama-3.1-8b-instant` | Small models (all pass JSON schema evals) | [Artificial Analysis Quality Index](https://artificialanalysis.ai/) |
| **Summarisation** | Frontier models + `gpt-4.1-mini`, `gemini-2.5-flash`, `deepseek-chat`, `llama-3.3-70b-versatile` | `gpt-4.1-nano`, `claude-3-5-haiku`, `claude-3-haiku`, `gemini-2.0-flash-lite`, `mistral-small-latest`, `llama-4-scout-17b` | `ministral-3b-latest`, `deepseek-r1-distill-llama-8b`, `llama-3.1-8b-instant` | [HELM Summarisation](https://crfm.stanford.edu/helm/) |
| **Code Generation** | `gpt-4o`, `claude-sonnet-4`, `gemini-2.5-pro`, `mistral-large-latest`, `deepseek-reasoner`, `deepseek-chat` | `gpt-4.1-mini`, `claude-3-5-haiku`, `gemini-2.5-flash`, `mistral-small-latest`, `llama-3.3-70b-versatile`, `llama-4-scout-17b` | `gpt-4.1-nano`, `claude-3-haiku`, `gemini-2.0-flash-lite`, `ministral-3b-latest`, `llama-3.1-8b-instant` | [SWE-bench Verified](https://www.swebench.com/) & [LiveCodeBench](https://livecodebench.github.io/) |
| **RAG / Q&A** | Frontier models (`gpt-4o`, `claude-sonnet-4`, `gemini-2.5-pro`, `mistral-large-latest`, `deepseek-reasoner`) | `gpt-4.1-mini`, `claude-3-5-haiku`, `gemini-2.5-flash`, `mistral-small-latest`, `deepseek-chat`, `llama-3.3-70b-versatile`, `llama-4-scout-17b` | `gpt-4.1-nano`, `claude-3-haiku`, `gemini-2.0-flash-lite`, `ministral-3b-latest`, `llama-3.1-8b-instant` | [Ragas / OpenAI Evals](https://openai.com/index/gpt-4-1/) |
| **Agentic / Multi-step** | `gpt-4o`, `claude-sonnet-4`, `gemini-2.5-pro`, `deepseek-reasoner` | `gpt-4.1-mini`, `claude-3-5-haiku`, `gemini-2.5-flash`, `mistral-large-latest`, `deepseek-chat`, `llama-3.3-70b-versatile` | All small models + `mistral-small-latest`, `llama-4-scout-17b` | [Berkeley Function Calling Leaderboard](https://gorilla.cs.berkeley.edu/leaderboard.html) |

## Where Judgment Was Required

1. **Protecting `code_generation` and `agentic` from over-aggressive downgrades:** Even when a user selects `"cheapest_that_works"`, `getMinimumQualityRank()` enforces a floor of **Rank 2** for `code_generation` and `agentic` tasks. In practice, 3B–8B models fail multi-step tool-calling and syntax constraints too often to be genuinely "working" in production.
2. **Promoting mid-tier models to Rank 3 for `classification` and `summarisation`:** Benchmarks show `gemini-2.5-flash`, `gpt-4.1-mini`, and `deepseek-chat` match frontier models on structured extraction and summarization, so paying 10x more for `gpt-4o` or `claude-sonnet-4` on those tasks adds zero measurable quality.
