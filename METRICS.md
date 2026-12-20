# Product Metrics (`METRICS.md`)

## North Star Metric
**Qualified High-Savings Reports Shared or Saved per Week** (saved reports with `>= $1,000/month` in verified savings).

**Why:** TokenTrim is a lead-generation and viral growth tool that engineers use once a quarter—not a daily habit app, so Daily Active Users (DAU) is the wrong metric. A saved high-savings report proves two things simultaneously: the user trusted our deterministic math enough to enter their email or share `/r/:slug` with their team, and they have enough LLM spend to be a profitable Meterline customer.

## 3 Input Metrics That Drive It
1. **Visitor → Cost Calculation Completion Rate:** Target `>= 40%`. Measures whether the plain-English intake and manual builder feel effortless enough to finish.
2. **Calculation → Save/Share Conversion Rate:** Target `>= 20%`. Measures whether the results page (lever chart + top-3 comparisons) is credible enough to share with a CTO or CFO.
3. **Public Report (`/r/:slug`) → New Visitor Viral Coefficient:** Target `>= 0.25` new calculations per shared link. Measures whether the OG card and anonymized public report drive organic team/community referrals.

## What We Would Instrument First
Track four funnel events in PostHog/Plausible (with zero PII):
1. `intake_extracted` (with `usedAi: true|false`)
2. `report_calculated` (with `lineCount`, `savingsTier`)
3. `report_saved` (with `alertOnly: true|false`, `savingsTier`)
4. `public_report_viewed` (with `slug`)

## What Number Would Make Us Change Direction
If **Calculation → Save/Share Conversion** stays **below 8%** after 200+ completed calculations (especially on `$1,000+/mo` workloads), it signals that engineers don't trust the recommendations enough to put their name/email behind them. We would pivot from static benchmark tables to adding a **Live Spot-Check** (side-by-side prompt output comparison between current and recommended models) right on the results page.
