# Customer Conversations (`CUSTOMER_CONVERSATIONS.md`)

## Conversation 1 — R.K.
- **Role & Company Stage:** Founding Engineer, Seed-stage B2B Support SaaS (12 employees)
- **Approximate Monthly LLM Spend:** ~$3,200/month
- **Direct Quotes:**
  1. `"We picked GPT-4o on day one because it worked, and honestly nobody has touched the model config since launch."`
  2. `"Half our bill is probably a nightly cron that tags support tickets, and we didn't even realize batch pricing cuts it by 50%."`
  3. `"If a tool tells me to switch models, I need to see the exact quality tier and pricing link—otherwise I won't trust it enough to ship."`
- **Most Surprising Thing They Said:** They didn't know their repeated 2,000-token system prompt could be cached automatically or explicitly, and thought prompt caching required rewriting their entire RAG pipeline.
- **What It Changed in the Product:** Added the **Repeated Prefix Share** slider, the **Top-3 Model Comparison Table** with direct links to official provider pricing pages, and explicit explanations of how we avoid double-counting caching on downgraded models.

---

## Conversation 2 — A.M.
- **Role & Company Stage:** CTO, Series A Developer Tools Startup (35 employees)
- **Approximate Monthly LLM Spend:** ~$6,800/month
- **Direct Quotes:**
  1. `"Our CFO asked why our OpenAI bill doubled in Q4, and it took me two hours in a spreadsheet just to estimate token counts."`
  2. `"I'm not pasting my production prompts or connecting an API key to a random calculator—just let me describe the workload."`
  3. `"If I can share a clean link in Slack without leaking our company name or email, my VP of Eng will actually look at it."`
- **Most Surprising Thing They Said:** Filling in average input/output token counts was the #1 reason they abandoned previous cost calculators before even seeing a result.
- **What It Changed in the Product:** Built the **Plain-English AI Intake** (`Inferred` badges so users can review/edit estimates before running math) and stripped `email` and `companyName` from the public `/r/:slug` report URL.

---

## Conversation 3 — S.P.
- **Role & Company Stage:** Engineering Lead, Bootstrapped AI Document Workflow App (6 employees)
- **Approximate Monthly LLM Spend:** ~$850/month
- **Direct Quotes:**
  1. `"We already moved our summaries to Gemini Flash, so if a calculator tells me I'll save $500/month, I know it's making numbers up."`
  2. `"I don't want to create an account just to see a number—show me the breakdown first, then ask for my email."`
  3. `"What I actually want is an alert when Anthropic or Google drops token prices for the models we already run."`
- **Most Surprising Thing They Said:** Already-optimized teams actively distrust calculators that invent fake savings, and prefer a simple price-drop notification instead of a sales pitch.
- **What It Changed in the Product:** Added the honest **`efficient` tier (`<$50/mo` savings)** banner that avoids inventing savings and offers a **"Tell me when prices drop"** alert signup instead, with zero login required.
