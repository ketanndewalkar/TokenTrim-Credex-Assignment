# Architecture

## System Diagram

```mermaid
flowchart LR
  U[Visitor Browser<br/>React + TypeScript + Zustand] -->|1. Plain English| API[Express API<br/>Rate Limiter + Helmet]
  API -->|2. Spend Cap Check &lt; $5/day| LLM[OpenAI-Compatible LLM<br/>JSON Schema Mode]
  LLM -->|3. Validated via Zod| U
  U -->|4. Review / Edit Lines| API
  API -->|5. Deterministic Math| ENG[Cost Engine<br/>models.ts + modelTiers.ts]
  ENG -->|6. Breakdown + Top 3| U
  U -->|7. Save Report + Email| API
  API -->|8. Persist Stripped Public View| DB[(PostgreSQL / Local JSON)]
  API -->|9. Transactional Email| RES[Resend API]
  BOT[Social Crawler] -->|GET /api/reports/:slug/og| API
  API -->|Dynamic 1200x630 SVG| BOT
```

## Data Flow: Plain-English Input to Final Report

1. **Intake (Optional AI):** The user types a workload description (max 2,000 chars) and clicks *Extract Fields*. `POST /api/intake/parse` checks the per-IP rate limit (15 req/hr) and the global daily LLM spend cap ($5.00/day). If allowed, it calls the LLM with `response_format: { type: "json_object" }`, `temperature: 0.1`, `max_tokens: 900`, and a 12-second `AbortController` timeout.
2. **Schema Validation & Review:** The raw JSON response is stripped of markdown fences and validated with `llmIntakeOutputSchema` (Zod). Extracted lines are populated into Zustand (persisted to `localStorage`) with `Inferred` badges so the user reviews and edits every number before any cost is calculated. If the LLM fails, times out, hits the cap, or returns invalid data, the UI displays a clear banner and falls back seamlessly to the manual builder.
3. **Deterministic Cost Calculation:** Clicking *Calculate Cost Breakdown* sends the validated workload lines to `POST /api/reports/analyze`. `costEngine.ts` computes baseline spend and applies levers sequentially (`downgrade → caching → batch → routing → Meterline 20%`).
4. **Lead Capture & Public Sharing:** Submitting email/optional metadata to `POST /api/reports` persists the report with a random URL-safe `slug`, sends a Resend email with the `/r/:slug` link, and returns the public URL. `GET /api/reports/:slug` strips `email`, `companyName`, `role`, and `spendBand`.

## Why We Chose This Stack

- **TypeScript (Frontend & Backend):** Shared mental model for pricing schemas, workload lines, and strict compile-time guarantees on financial math.
- **React 19 + Vite + Tailwind CSS v4 + Zustand:** Fast cold starts, tiny bundle size for high Lighthouse mobile scores, and built-in `localStorage` persistence via Zustand `persist`.
- **Express + Zod + `pg`:** Minimal, battle-tested HTTP layer with zero vendor lock-in and clean middleware separation (`rateLimit`, `errorMiddleware`, `asyncHandler`).

## Keeping LLM Cost and Latency Bounded

- **Hard $5/day spend cap:** Tracked per UTC day in `llm_daily_spend` (or in-memory fallback). Estimated cost is recorded *before* the upstream API call so bursts cannot bypass the cap.
- **Per-IP rate limiting:** 15 requests/hour on `/api/intake/parse` and 10 requests/hour on `POST /api/reports`.
- **Bounded tokens & timeout:** `max_tokens: 900`, input capped at 2,000 characters, and `AbortController` aborts at 12 seconds.

## Scaling to 10,000 Reports a Day

1. **Distributed Rate Limiting & Spend Counter:** Move the in-memory IP rate limiter to Redis (`ioredis` sliding window) so multiple API replicas share state.
2. **PNG OG Image Caching on CDN:** Convert the dynamic SVG OG card to PNG (via `@resvg/resvg-js`) and cache it behind Cloudflare CDN (`Cache-Control: public, max-age=86400, immutable`) since saved reports are immutable.
3. **Read Replicas & Connection Pooling:** Put PgBouncer or Supabase Transaction Pooler in front of PostgreSQL and index `reports(slug)` (already primary key) and `reports(created_at)`.
4. **Async Email Queue:** Offload Resend email delivery to a background queue (e.g. BullMQ / SQS) so `POST /api/reports` responds in <30ms.
