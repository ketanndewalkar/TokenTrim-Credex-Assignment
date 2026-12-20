# Build Log

## Day 1 — 2026-12-15
**Hours worked:** 5
**Shipped today:** Set up the repo with `Backend/` and `Frontend/` folders like my Orbit Ai project, configured TypeScript, ESLint, Vitest, Vite, and Tailwind. Put together the 6-provider model pricing list (18 models) in `models.ts` and logged every pricing page URL in `PRICING_SOURCES.md`.
**Learned:** Adding `cacheSupport`, cache read/write rates, and `batchDiscount` directly into each model object early makes the cost math much cleaner later.
**Stuck on:** `npm install` failed on Frontend at first because I put `globals@^25.14.0` instead of `^15.14.0`. Fixed the version and it installed fine.
**Tomorrow:** Map out quality tiers per task, add the Express error/response helpers and Zod schemas, and write the cost engine.

## Day 2 — 2026-12-16
**Hours worked:** 6
**Shipped today:** Built `modelTiers.ts` + `MODEL_TIERS.md`, shared `ApiError`/`ApiResponse`/`asyncHandler` helpers, and the Zod validation schemas. Wrote `costEngine.ts` to apply downgrade, caching, batching, routing, and Meterline's 20% discount in order, plus basic Express setup and IP rate limiters.
**Learned:** If you calculate prompt caching on the old model after recommending a downgrade, the savings numbers get inflated and don't make sense. Running them one after another fixes that.
**Stuck on:** Had a bug where caching savings still showed up after downgrading to `ministral-3b-latest` (which doesn't support caching). Fixed it by passing `effectiveModel` into the caching step.
**Tomorrow:** Work on saving reports, sending emails, generating OG preview images, plain-English intake, and unit tests.

## Day 3 — 2026-12-17
**Hours worked:** 6.5
**Shipped today:** Added report saving (PostgreSQL + local JSON fallback), Resend emails, and dynamic SVG OG cards (`/api/reports/:slug/og`). Hooked up plain-English intake using LangChain and my local Ollama `qwen3.5:4b` model with a $5/day cap and manual fallback, wired all Express routes, and wrote 11 Vitest unit tests.
**Learned:** Small local models like `qwen3.5:4b` sometimes return `"gpt-4"` instead of `"gpt-4o"` or include `<think>` tags, so I added a quick alias map and tag cleanup before running Zod validation.
**Stuck on:** 15s timeout wasn't enough when Ollama loaded `qwen3.5:4b` cold, so I bumped the timeout to 45s.
**Tomorrow:** Start on the React frontend: types, Axios client, Zustand store with `localStorage`, and the intake + workload builder forms.

## Day 4 — 2026-12-18
**Hours worked:** 6
**Shipped today:** Added Frontend types, model list, Axios API wrapper, and Zustand `persist` store so refreshing the page doesn't wipe inputs. Built the plain-English intake box, multi-line workload builder (with `Inferred` badges), results dashboard, lever bar chart, and top-3 model comparison table.
**Learned:** Splitting `POST /api/reports/analyze` from `POST /api/reports` lets users see their full cost breakdown right away without being forced to enter an email first.
**Stuck on:** ESLint flagged two unused `_i` variables when stripping `inferredFields` before API calls. Cleaned that up with a small `sanitizeLines` helper.
**Tomorrow:** Add the lead capture modal, FAQ, public `/r/:slug` page, polish the hero UI/animation, and add GitHub Actions CI.

## Day 5 — 2026-12-19
**Hours worked:** 5.5
**Shipped today:** Built the lead capture modal, FAQ section, `HomePage`, and public `PublicReportPage` (`/r/:slug`). Updated the navbar and full-screen dark hero with 3 clickable indicator buttons and a left-to-right conveyor animation. Added `.github/workflows/ci.yml` so lint, typecheck, tests, and build run on every push to `main`.
**Learned:** Selecting only `slug`, `workloadJson`, `reportJson`, and `createdAt` in `getPublicReportBySlug()` keeps emails and company names completely out of public report URLs.
**Stuck on:** Nothing major today, all builds and checks passed.
**Tomorrow:** Finish the markdown docs (`ARCHITECTURE.md`, `GTM.md`, `UNIT_ECONOMICS.md`, `RETRO.md`, `README.md`), switch default cloud LLM intake to Google AI Studio, and get Render deployment working.

## Day 6 — 2026-12-20
**Hours worked:** 5.5
**Shipped today:** Finished all remaining docs (`ARCHITECTURE.md`, `GTM.md`, `UNIT_ECONOMICS.md`, `LANDING_COPY.md`, `METRICS.md`, `RETRO.md`, `README.md`, `CUSTOMER_CONVERSATIONS.md`). Added Google AI Studio (`gemini-3.5-flash-lite`) support, `render.yaml`, Prisma schema updates for Supabase, and an IPv4 DNS + in-memory spend-cap fallback for Render.
**Learned:** Supabase's direct `db.*.supabase.co` host resolves to IPv6, which threw `ENETUNREACH` on Render. Setting `dns.setDefaultResultOrder("ipv4first")` and catching DB errors in the spend-cap helper keeps the intake endpoint from crashing.
**Stuck on:** `gemini-3.8-flash` gave 503s and `gemini-2.5-flash` gave 404 on my AI Studio key, so I tested the other flash models from CLI and switched to `gemini-3.5-flash-lite` (worked in ~1.1s).
**Tomorrow:** Do 3 real customer interviews for `CUSTOMER_CONVERSATIONS.md`, add the live Render URL + screenshots to `README.md`, and submit.
