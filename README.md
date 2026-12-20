# TokenTrim by Meterline

**TokenTrim** is a free, zero-login LLM cost optimizer built for engineering leads and founders whose API bills keep climbing without time to benchmark cheaper alternatives. Visitors describe their workload in plain English (or enter numbers manually) and get an instant, deterministic breakdown across model downgrades, prompt caching, 24-hour batching, request routing, and Meterline committed capacity.

- **Live Deployed URL:** `https://tokentrim-credex-assignment-1.onrender.com`
- **Demo Video:** `https://drive.google.com/file/d/1V7Tdb8wujDgIzUderncKqOkK3ijBIvcz/view?usp=sharing`

## Screenshots

### 1. Plain-English Intake & Workload Builder (with `Inferred` badges)
![Plain-English Intake and Workload Builder](docs/screenshots/01-intake.png)

### 2. Cost Breakdown, Optimization Lever Chart & Top-3 Model Comparison
![Cost Breakdown and Lever Chart](docs/screenshots/02-results.png)

### 3. Anonymized Shareable Public Report (`/r/:slug`)
![Anonymized Shareable Public Report](docs/screenshots/03-public-report.png)

## Quick Start

### 1. Install dependencies

```bash
npm --prefix Backend install
npm --prefix Frontend install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` in both `Backend/` and `Frontend/`:

**Backend (`Backend/.env`):**

- `PORT` — API server port (default `4000`)
- `CORS_ORIGIN` — Allowed frontend origin (default `http://localhost:5173`)
- `PUBLIC_APP_URL` — Base URL used in emailed report links
- `DATABASE_URL` — PostgreSQL connection string (Supabase/Neon/Render). If omitted in dev, reports persist to `Backend/data/reports.json`.
- `LLM_API_KEY` — OpenAI-compatible API key for plain-English intake (optional; manual mode works without it)
- `LLM_BASE_URL` — Defaults to `https://api.openai.com/v1`
- `LLM_MODEL` — Defaults to `gpt-4o-mini`
- `LLM_DAILY_SPEND_CAP_USD` — Hard daily spend cap (default `5.00`)
- `RESEND_API_KEY` — Optional Resend key for transactional report emails

**Frontend (`Frontend/.env`):**

- `VITE_API_BASE_URL` — Backend API base URL (default `http://localhost:4000/api`)

### 3. Run locally

```bash
# Terminal 1 — Backend
npm run dev:backend

# Terminal 2 — Frontend
npm run dev:frontend
```

### 4. Verify & Deploy

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Deploy `Backend/` to Render/Fly.io/Railway with `DATABASE_URL` and `Frontend/` to Vercel/Cloudflare Pages with `VITE_API_BASE_URL` pointing to your backend.

## Decisions (5 Trade-offs)

1. **Separate Express + Vite React (`Backend/` + `Frontend/`) instead of Next.js monolith:** Matches a clean API-first architecture where the deterministic cost engine, rate limiters, and LLM spend cap live in a dedicated typed Express service, while the frontend stays a fast, lightweight SPA. Trade-off: requires configuring `CORS_ORIGIN` and `VITE_API_BASE_URL` across two deployments.
2. **PostgreSQL with automatic local JSON fallback:** Production uses `pg` (compatible with Supabase/Neon/Render), while omitting `DATABASE_URL` locally falls back to `Backend/data/reports.json` so any reviewer can run the app in 30 seconds without provisioning a database.
3. **Sequential non-double-counting waterfall over independent lever percentages:** Applying levers independently (e.g., 60% downgrade + 50% caching + 50% batch) overstates savings and destroys user trust. Applying `downgrade → caching → batch → routing` sequentially guarantees `sum(levers) === totalMonthlySavings`.
4. **Strict LLM boundary (intake only) + optimistic daily spend cap:** The LLM only extracts structured JSON and marks `inferredFields`; it never touches pricing math. Recording the estimated call cost before the upstream `fetch` prevents concurrent requests from racing past the $5/day cap.
5. **Dynamic SVG Open Graph cards (`/api/reports/:slug/og`) over headless-browser screenshots:** Generating an SVG card directly from the saved report takes <2ms with zero native binary dependencies (`puppeteer`/`playwright`), keeping backend memory under 60 MB.
