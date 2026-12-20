# Build Log

## Day 1 — 2026-12-15
**Hours worked:** 5
**Shipped today:** Scaffolded `Backend/` (Express + TypeScript + Zod + Vitest) and `Frontend/` (React 19 + Vite + Tailwind v4 + Zustand) following my `Orbit Ai` layout. Researched and compiled the 6-provider, 18-model pricing catalog (`models.ts`, `PRICING_SOURCES.md`) and benchmark-backed task quality tiers (`modelTiers.ts`, `MODEL_TIERS.md`).
**Learned:** Protecting `code_generation` and `agentic` tasks with a Rank 2 minimum quality floor prevents recommending tiny models that fail multi-step tool calling.
**Stuck on:** `npm install` initially failed on `Frontend` due to a `globals` version typo (`^25.14.0` instead of `^15.14.0`); fixed and verified clean install.
**Tomorrow:** Implement the deterministic sequential cost engine, Express API routes, report persistence, and unit tests.

## Day 2 — 2026-12-16
**Hours worked:** 6
**Shipped today:** Built `costEngine.ts` with a strict sequential waterfall (`downgrade → caching → batch → routing → Meterline 20%`). Added Express routes, per-IP rate limiters, PostgreSQL + local JSON fallback store (`report.service.ts`), Resend email service, dynamic 1200×630 SVG Open Graph generator (`og.service.ts`), and 11 passing Vitest tests (`TESTS.md`).
**Learned:** Sequential lever application is essential—calculating caching on a model you just recommended replacing inflates savings and destroys user trust.
**Stuck on:** Caught an edge case where caching savings were non-zero after downgrading to `ministral-3b-latest`; fixed by threading `effectiveModel` through the waterfall.
**Tomorrow:** Implement plain-English AI intake using LangChain + local Ollama (`qwen3.5:4b`) and start building the Frontend workload builder.

## Day 3 — 2026-12-17
**Hours worked:** 5.5
**Shipped today:** Integrated LangChain (`@langchain/ollama`) with local `qwen3.5:4b` (plus OpenAI-compatible remote fallback with a $5/day spend cap) in `intake.service.ts`. Built the Zustand persistent store (`workloadStore.ts`), Axios API client, `PlainEnglishIntake`, and `WorkloadBuilder` with `Inferred` field badges.
**Learned:** Local 4B models occasionally emit `"gpt-4"` aliases or `<think>` tags; adding `MODEL_ALIASES` and tag stripping before Zod validation made extraction reliable.
**Stuck on:** Initial 15s timeout was too tight for cold-loading `qwen3.5:4b`; bumped `LLM_TIMEOUT_MS` and Axios timeout to 45s.
**Tomorrow:** Build the results dashboard, lever chart, top-3 model comparison table, shareable `/r/:slug` page, and hero conveyor animation.

## Day 4 — 2026-12-18
**Hours worked:** 6.5
**Shipped today:** Shipped `ResultsDashboard`, `LeverChart`, `ModelComparisonTable`, `LeadCaptureModal`, `PublicReportPage`, and `FaqSection`. Redesigned the UI with a dark `#06080A` full-viewport hero, 3 auto-cycling interactive indicator buttons, a left-to-right conveyor-belt processor animation, crimson CTAs, and clean white editorial sections.
**Learned:** Keeping the public `/r/:slug` view strictly stripped of email and company name makes engineers comfortable sharing cost reports in team Slack channels.
**Stuck on:** None—all TypeScript checks, ESLint, and Vite production builds passed cleanly.
**Tomorrow:** Set up GitHub Actions CI and write architecture, GTM, unit economics, landing copy, and metrics documentation.

## Day 5 — 2026-12-19
**Hours worked:** 4
**Shipped today:** Added `.github/workflows/ci.yml` to run lint, type-check, tests, and builds on every push to `main`. Wrote `ARCHITECTURE.md`, `GTM.md`, `UNIT_ECONOMICS.md`, `LANDING_COPY.md`, and `METRICS.md`.
**Learned:** Modeling the funnel (`report → call → paying customer`) showed that TokenTrim pays for its worst-case $150/month LLM cap with a single converted Meterline customer.
**Stuck on:** None.
**Tomorrow:** Finalize `README.md`, `RETRO.md`, and customer interview notes, and verify deployment.

## Day 6 — 2026-12-20
**Hours worked:** 3
**Shipped today:** Finalized `README.md`, `RETRO.md`, `PROMPTS.md`, `BUILD_LOG.md`, and `CUSTOMER_CONVERSATIONS.md` template, and verified all 11 tests and CI checks pass on `main`.
**Learned:** Keeping AI strictly out of the cost math while using it only for plain-English intake made the entire system predictable, testable, and easy to explain.
**Stuck on:** None.
**Tomorrow:** Submit Round 1 deliverables.
