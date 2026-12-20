# Go-To-Market Plan (`GTM.md`)

## Exact Target User
**VP of Engineering, Head of AI, or Staff/Founding Engineer** at a **Seed-to-Series B B2B SaaS company (15–120 employees)** that shipped an AI feature 6–18 months ago and now spends **$2,000–$25,000/month** on OpenAI or Anthropic APIs.

## The Moment They Need This Tool
Their AWS/GCP bill is predictable, but last month's OpenAI or Anthropic invoice jumped 40% after a customer onboarded or a new classification cron launched. The CEO or CFO asks in Slack: *"Why is our AI bill $8k/month—and can we cut it without breaking quality?"* They open Google or Perplexity and search: `"how to reduce openai api costs"`, `"gpt-4o vs gemini flash cost calculator"`, or `"llm prompt caching savings calculator"`.

## Where They Spend Time Online
- **Newsletters:** *Latent Space*, *TLDR AI*, *The Pragmatic Engineer*, and *Ben's Bites*.
- **Communities & Discords:** Latent Space Discord, MLOps Community Slack, YC Bookface / Hacker News (`Show HN`), and r/LocalLLaMA.
- **X (Twitter) Lists:** AI engineering practitioners (Swyx, Simon Willison, Hamel Husain, Eugene Yan).

## First 100 Users in 30 Days ($0 Paid Budget)
1. **Days 1–7 (`Show HN` + X Thread):** Publish a teardown post: *"We audited 50 real LLM workloads—here's why 60% of teams overpay on classification & RAG"* linking directly to TokenTrim with zero login required.
2. **Days 8–15 (OSS / DevTools Communities):** Share a 60-second Loom in MLOps Community Slack and Latent Space Discord showing how sequential optimization avoids double-counting caching on downgraded models.
3. **Days 16–22 (Direct Outbound to Visible AI Builders):** Message 40 founders who recently launched on Product Hunt or Hacker News with an AI wrapper, offering a pre-filled TokenTrim link estimating their stack's savings.
4. **Days 23–30 (Engineering Blog Cross-Posts):** Publish on Dev.to and Hashnode with a live link to the calculator targeting `"LLM cost calculator"` long-tail SEO.

## One Distribution Channel Only Meterline Could Use
**Meterline's Anonymized Gateway Benchmark Feed:** Because Meterline operates a production routing gateway, it sees real-world latency, failure rates, and token distributions across providers. Meterline can publish a monthly *"State of LLM Unit Costs"* report—and embed a 1-click **"Simulate Your Savings"** button that pre-loads TokenTrim with the exact task benchmarks from Meterline's live traffic. No standalone calculator has proprietary routing telemetry to back its recommendations.

## What Good Week-1 Numbers Look Like
- **300+ unique visitors** from `Show HN` / X
- **120+ completed cost calculations** (40% visitor-to-calculation rate)
- **25+ saved/shared reports** (20% email capture)
- **5+ qualified Meterline calls booked** from workloads saving `>= $1,000/month`.
