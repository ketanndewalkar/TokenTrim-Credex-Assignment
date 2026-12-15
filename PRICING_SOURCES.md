# Pricing Sources

All prices are in USD per 1,000,000 (1M) tokens. Every model in `Backend/src/constants/models.ts` traces directly to the official provider pricing pages below.

## OpenAI
- `gpt-4o`: input $2.50 / output $10.00 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- `gpt-4.1-mini`: input $0.40 / output $1.60 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- `gpt-4.1-nano`: input $0.10 / output $0.40 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- Prompt caching (`gpt-4o`): write $2.50 / read $1.25 per 1M tokens — https://openai.com/api/pricing/ — checked 2026-12-18
- Prompt caching (`gpt-4.1-mini` / `nano`): 75% off cached input read — https://openai.com/api/pricing/ — checked 2026-12-18
- Batch API: 50% discount on standard input/output rates — https://openai.com/api/pricing/ — checked 2026-12-18

## Anthropic
- `claude-sonnet-4`: input $3.00 / output $15.00 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-18
- `claude-3-5-haiku`: input $0.80 / output $4.00 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-18
- `claude-3-haiku`: input $0.25 / output $1.25 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-18
- Prompt caching (`claude-sonnet-4`): write $3.75 / read $0.30 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-18
- Prompt caching (`claude-3-5-haiku`): write $1.00 / read $0.08 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-18
- Prompt caching (`claude-3-haiku`): write $0.30 / read $0.03 per 1M tokens — https://www.anthropic.com/pricing — checked 2026-12-18
- Batch API: 50% discount on standard input/output rates — https://www.anthropic.com/pricing — checked 2026-12-18

## Google (Gemini)
- `gemini-2.5-pro`: input $1.25 / output $10.00 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- `gemini-2.5-flash`: input $0.15 / output $0.60 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- `gemini-2.0-flash-lite`: input $0.075 / output $0.30 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- Prompt caching (`gemini-2.5-pro`): write $1.25 / read $0.3125 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- Prompt caching (`gemini-2.5-flash`): write $0.15 / read $0.0375 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- Batch API: 50% discount on standard input/output rates — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18

## Mistral
- `mistral-large-latest`: input $2.00 / output $6.00 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-18
- `mistral-small-latest`: input $0.10 / output $0.30 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-18
- `ministral-3b-latest`: input $0.04 / output $0.04 per 1M tokens — https://mistral.ai/pricing — checked 2026-12-18
- Batch API: 50% discount on standard input/output rates — https://mistral.ai/pricing — checked 2026-12-18

## DeepSeek
- `deepseek-reasoner`: input $0.55 / output $2.19 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- `deepseek-chat`: input $0.27 / output $1.10 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- `deepseek-r1-distill-llama-8b`: input $0.05 / output $0.08 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- Prompt caching (`deepseek-reasoner`): write $0.55 / read $0.14 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- Prompt caching (`deepseek-chat`): write $0.27 / read $0.07 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18

## Groq (Hosted Open-Weight)
- `llama-3.3-70b-versatile`: input $0.59 / output $0.79 per 1M tokens — https://groq.com/pricing/ — checked 2026-12-18
- `llama-4-scout-17b`: input $0.11 / output $0.34 per 1M tokens — https://groq.com/pricing/ — checked 2026-12-18
- `llama-3.1-8b-instant`: input $0.05 / output $0.08 per 1M tokens — https://groq.com/pricing/ — checked 2026-12-18
- Batch API: 50% discount on standard input/output rates — https://groq.com/pricing/ — checked 2026-12-18
