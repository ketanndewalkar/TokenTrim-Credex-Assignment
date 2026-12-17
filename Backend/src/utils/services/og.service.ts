import type { PublicReportView } from "./report.service.js";

function formatUsd(n: number): string {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

export function renderReportOgSvg(reportView: PublicReportView): string {
  const { report } = reportView;
  const current = formatUsd(report.totalCurrentMonthlyCost);
  const optimized = formatUsd(report.totalOptimizedMonthlyCost);
  const annualSavings = formatUsd(report.totalAnnualSavings);
  const monthlySavings = formatUsd(report.totalMonthlySavings);
  const lineCount = report.lines.length;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#020617" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#34d399" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="48" y="48" width="1104" height="534" rx="24" fill="#0f172a" stroke="#1e293b" stroke-width="2" />

  <text x="96" y="120" fill="#34d399" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" letter-spacing="1.5">TOKENTRIM BY METERLINE</text>
  <text x="96" y="162" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="22">LLM Cost Optimization Report • ${lineCount} workload ${lineCount === 1 ? "line" : "lines"}</text>

  <text x="96" y="255" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="600">Estimated Annual Savings</text>
  <text x="96" y="360" fill="url(#accent)" font-family="system-ui, -apple-system, sans-serif" font-size="96" font-weight="800">${annualSavings}/yr</text>
  <text x="96" y="405" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="26">${monthlySavings}/month saved without sacrificing task quality</text>

  <rect x="96" y="455" width="460" height="84" rx="14" fill="#1e293b" />
  <text x="124" y="488" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="18">Current Monthly Spend</text>
  <text x="124" y="524" fill="#f8fafc" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="700">${current}/mo</text>

  <rect x="588" y="455" width="460" height="84" rx="14" fill="#064e3b" stroke="#059669" stroke-width="1.5" />
  <text x="616" y="488" fill="#a7f3d0" font-family="system-ui, -apple-system, sans-serif" font-size="18">Optimized Monthly Spend</text>
  <text x="616" y="524" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="700">${optimized}/mo</text>
</svg>`;
}
