import { ExternalLink } from "lucide-react";
import type { ModelOptionComparison } from "../types/workload";

interface ModelComparisonTableProps {
  options: ModelOptionComparison[];
}

const RANK_LABELS: Record<number, string> = {
  3: "Frontier (Tier 3)",
  2: "Mid-Tier (Tier 2)",
  1: "Fast / Small (Tier 1)",
};

export function ModelComparisonTable({ options }: ModelComparisonTableProps) {
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-neutral-200">
      <table className="w-full text-left text-xs">
        <thead className="bg-neutral-100 text-neutral-600">
          <tr>
            <th className="px-3.5 py-2.5 font-semibold">Option</th>
            <th className="px-3.5 py-2.5 font-semibold">Quality Tier</th>
            <th className="px-3.5 py-2.5 font-semibold">Est. Monthly</th>
            <th className="px-3.5 py-2.5 font-semibold">Trade-off</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 bg-white">
          {options.map((opt, idx) => (
            <tr key={opt.modelId} className={idx === 0 ? "bg-emerald-50/70" : ""}>
              <td className="px-3.5 py-2.5 font-medium text-neutral-900">
                <div className="flex items-center gap-1.5">
                  <span>{opt.displayName}</span>
                  {idx === 0 && (
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                      Best
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-neutral-500">{opt.providerName}</div>
              </td>
              <td className="px-3.5 py-2.5 text-neutral-700">
                {RANK_LABELS[opt.qualityRank] ?? `Tier ${opt.qualityRank}`}
              </td>
              <td className="px-3.5 py-2.5 font-mono font-semibold text-neutral-900">
                ${opt.monthlyCost.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td className="px-3.5 py-2.5 text-neutral-600">
                <div className="flex items-center justify-between gap-2">
                  <span>{opt.tradeoffNote}</span>
                  <a
                    href={opt.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Official pricing for ${opt.displayName}`}
                    className="shrink-0 text-neutral-400 hover:text-red-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
