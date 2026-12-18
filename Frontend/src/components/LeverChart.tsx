import type { WorkloadCostReport } from "../types/workload";

interface LeverChartProps {
  leverTotals: WorkloadCostReport["leverTotals"];
}

export function LeverChart({ leverTotals }: LeverChartProps) {
  const items = [
    { label: "Model Downgrade", value: leverTotals.downgrade, color: "bg-red-700" },
    { label: "Prompt Caching", value: leverTotals.caching, color: "bg-emerald-600" },
    { label: "24h Batch Pricing", value: leverTotals.batch, color: "bg-neutral-800" },
    { label: "Easy-Request Routing", value: leverTotals.routing, color: "bg-amber-500" },
  ];

  const maxVal = Math.max(...items.map((i) => i.value), 1);

  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
      <h3 className="text-base font-bold text-neutral-900">
        Monthly Savings by Optimization Lever
      </h3>
      <p className="mt-1 text-xs text-neutral-500">
        Applied sequentially (downgrade → caching → batch → routing) so no dollar
        is ever double-counted.
      </p>

      <div className="mt-5 space-y-4">
        {items.map((item) => {
          const pct = Math.max(2, Math.round((item.value / maxVal) * 100));
          return (
            <div key={item.label}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium text-neutral-800">{item.label}</span>
                <span className="font-mono font-semibold text-neutral-900">
                  ${item.value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  /mo
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-200">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                  style={{ width: item.value > 0 ? `${pct}%` : "0%" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
