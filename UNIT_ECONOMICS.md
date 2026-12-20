# Unit Economics (`UNIT_ECONOMICS.md`)

## 1. What a Converted Customer Is Worth to Meterline
Assume Meterline sells committed-use API capacity at a flat **20% discount off list price** to customers spending an average of **$5,000/month** on list-price LLM APIs (post-optimization):
- **Customer's Meterline spend:** `$5,000 * 0.80 = $4,000/month` (`$48,000/year` gross revenue).
- **Meterline wholesale cost:** Meterline buys committed-use capacity from providers at ~35% off list (`$3,250/month`), leaving a **18.75% gross margin** (`$750/month` or **$9,000/year gross profit** per customer).
- **Assuming 24-month average retention (8% annual churn):**
  - **LTV (Gross Profit):** `$750/mo * 24 months = $18,000` per converted customer.

## 2. Customer Acquisition Cost (CAC) by GTM Channel
- **Organic `Show HN` / X / Community:** ~$0 paid ad spend. Counting 20 hours of founder/engineer time at $75/hr = `$1,500` total effort. If Week 1–4 yields 5 customers, **blended organic CAC = ~$300/customer**.
- **Outbound / Founder DMs:** 10 hours/month (`$750`) + Resend/hosting (`$25/mo`) yielding 2 customers = **~$388 CAC**.
- **Tool Infra Cost per Lead:** Plain-English LLM intake costs `~$0.002/call` (capped at `$5/day` max = `$150/month` worst-case) + `$25/month` hosting = **~$175/month** fixed infra overhead.

## 3. Required Conversion Funnel (Report → Call → Customer)
With 300 monthly calculations:
- **Report → Email Saved:** 20% (`60 leads/month`)
- **Email Saved → High-Savings Qualified (`>= $1,000/mo`):** 25% (`15 qualified leads/month`)
- **Qualified → Call Booked:** 33% (`5 calls/month`)
- **Call Booked → Paying Meterline Customer:** 25% (`1.25 new customers/month`, or ~15/year from organic alone)

At **$18,000 LTV** and **~$350 blended CAC**, **LTV:CAC is ~51:1** (and payback period is **< 1 month** of gross profit). Even if CAC rises 10x to `$3,500` with paid ads later, **LTV:CAC remains > 5:1**.

## 4. Path to $1M ARR in 18 Months
- **Target:** `$1,000,000 ARR` = `$83,333 MRR`.
- At `$4,000 MRR` average customer spend (`$48k/yr`), Meterline needs **21 active customers** (`21 * $48,000 = $1,008,000 ARR`).
- Accounting for ~10% annual churn over 18 months, Meterline needs **~24 total closed deals** (~1.33 new customers/month).
- **What must be true:**
  1. TokenTrim sustains **350+ calculations/month** (driven by `/r/:slug` viral Slack/X shares and Meterline's benchmark feed).
  2. At least **20% of calculators** represent `$2k+/mo` workloads so the high-savings call CTA converts 5+ calls/month.
  3. Meterline's routing gateway delivers the promised 20% committed discount without adding >50ms p95 latency.
