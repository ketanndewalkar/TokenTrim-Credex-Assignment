import { ArrowRight, Bell, Building2, CheckCircle2, Share2 } from "lucide-react";
import type { WorkloadCostReport } from "../types/workload";
import { LeverChart } from "./LeverChart";
import { ModelComparisonTable } from "./ModelComparisonTable";

interface ResultsDashboardProps {
  report: WorkloadCostReport;
  isPublicView?: boolean;
  onSaveClick?: (alertOnly?: boolean) => void;
}

function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function ResultsDashboard({
  report,
  isPublicView = false,
  onSaveClick,
}: ResultsDashboardProps) {
  return (
    <section
      aria-labelledby="results-heading"
      className="space-y-6 rounded-xl border border-neutral-200 bg-neutral-50 p-5 shadow-xs sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div>
          <h2 id="results-heading" className="text-xl font-bold text-red-700">
            Your LLM Cost Optimization Report
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            100% deterministic math using published provider token, cache, and
            batch rates.
          </p>
        </div>

        {!isPublicView && onSaveClick && (
          <button
            type="button"
            onClick={() => onSaveClick(false)}
            className="inline-flex items-center gap-2 rounded bg-red-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-800"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Save &amp; Get Shareable Link
          </button>
        )}
      </div>

      {/* Headline Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Current Monthly Spend
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-neutral-900">
            {formatMoney(report.totalCurrentMonthlyCost)}
            <span className="text-sm font-normal text-neutral-500">/mo</span>
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Optimized Monthly Spend
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-neutral-900">
            {formatMoney(report.totalOptimizedMonthlyCost)}
            <span className="text-sm font-normal text-neutral-500">/mo</span>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Potential Annual Savings
          </div>
          <div className="mt-2 font-mono text-3xl font-extrabold text-emerald-700">
            {formatMoney(report.totalAnnualSavings)}
            <span className="text-sm font-normal text-emerald-700/80">/yr</span>
          </div>
          <div className="mt-1 text-xs font-medium text-emerald-800">
            {formatMoney(report.totalMonthlySavings)}/mo saved on list prices
          </div>
        </div>
      </div>

      {/* Conditional Tier Banner */}
      {report.savingsTier === "high" && (
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-800 bg-[#0B0E11] p-5 text-white sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-400">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              High-Savings Workload Detected (&gt;$1,000/mo)
            </div>
            <h3 className="text-lg font-bold text-white">
              Unlock an extra{" "}
              {formatMoney(report.totalMeterlineAdditionalSavings)}/mo with
              Meterline Committed Capacity
            </h3>
            <p className="text-sm text-neutral-300">
              Meterline&apos;s routing gateway &amp; flat 20% committed-use
              discount drops your bill to{" "}
              <strong className="text-white">
                {formatMoney(report.totalCostWithMeterline)}/mo
              </strong>
              .
            </p>
          </div>
          {!isPublicView && onSaveClick && (
            <button
              type="button"
              onClick={() => onSaveClick(false)}
              className="shrink-0 rounded bg-red-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-800"
            >
              Book a Meterline Call
            </button>
          )}
        </div>
      )}

      {report.savingsTier === "efficient" && (
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-300 bg-white p-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Already Efficient (&lt;$50/mo potential savings)
            </div>
            <h3 className="text-base font-bold text-neutral-900">
              Your stack is already well-optimized — we won&apos;t invent fake
              savings.
            </h3>
            <p className="text-sm text-neutral-600">
              Want to know when OpenAI, Anthropic, or Gemini cut prices for your
              models?
            </p>
          </div>
          {!isPublicView && onSaveClick && (
            <button
              type="button"
              onClick={() => onSaveClick(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded border border-neutral-300 bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              <Bell className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Tell me when prices drop
            </button>
          )}
        </div>
      )}

      {/* Lever Chart + Order Explanation */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <LeverChart leverTotals={report.leverTotals} />
        <div className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
          <h3 className="text-base font-bold text-neutral-900">
            How We Prevent Double-Counting
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-700">
            {report.leverOrderExplanation.map((step, i) => (
              <li key={i} className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2">
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Per-line Breakdown */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-neutral-900">Per-Line Breakdown</h3>
        {report.lines.map((line) => (
          <div
            key={line.lineId}
            className="rounded-xl border border-neutral-200 bg-white p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-neutral-900">{line.label}</h4>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-neutral-600">
                  <span>
                    {line.currentModelName} (
                    {formatMoney(line.currentMonthlyCost)}/mo)
                  </span>
                  <ArrowRight className="h-4 w-4 text-red-700" aria-hidden="true" />
                  <span className="font-semibold text-emerald-700">
                    {line.recommendedModelName} (
                    {formatMoney(line.optimizedMonthlyCost)}/mo)
                  </span>
                </div>
                <p className="mt-2 text-sm text-neutral-600">{line.reason}</p>
                {line.routingAssumedSplit > 0 && (
                  <p className="mt-1 text-xs text-neutral-500">
                    Routing assumes {Math.round(line.routingAssumedSplit * 100)}%
                    easy requests routed to smallest tier.
                  </p>
                )}
              </div>

              <div className="text-right">
                <div className="font-mono text-lg font-bold text-emerald-700">
                  -{formatMoney(line.monthlySavings)}/mo
                </div>
                <div className="text-xs text-neutral-500">
                  {formatMoney(line.annualSavings)}/yr saved
                </div>
              </div>
            </div>

            <ModelComparisonTable options={line.topThreeOptions} />
          </div>
        ))}
      </div>
    </section>
  );
}
