import { useState } from "react";
import { Check, Copy, ExternalLink, Loader2, X } from "lucide-react";
import { saveReportApi } from "../services/api";
import type { WorkloadLine } from "../types/workload";

interface LeadCaptureModalProps {
  open: boolean;
  alertOnly: boolean;
  lines: WorkloadLine[];
  onClose: () => void;
}

export function LeadCaptureModal({
  open,
  alertOnly,
  lines,
  onClose,
}: LeadCaptureModalProps) {
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [spendBand, setSpendBand] = useState("$1k–$5k/mo");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedUrl, setSavedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await saveReportApi({
        lines,
        email,
        companyName,
        role,
        spendBand,
        alertOnly,
      });
      setSavedUrl(`${window.location.origin}/r/${res.slug}`);
    } catch {
      setError("Could not save report. Please check your email and try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleCopy() {
    if (!savedUrl) return;
    await navigator.clipboard.writeText(savedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/70 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 rounded p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {savedUrl ? (
          <div className="space-y-4">
            <h3 id="modal-title" className="text-lg font-bold text-neutral-900">
              Report Saved &amp; Ready to Share
            </h3>
            <p className="text-sm text-neutral-600">
              Your email and company name are stripped from the public URL so
              you can share it safely on Slack, X, or with your team.
            </p>
            <div className="flex items-center gap-2 rounded-lg border border-neutral-300 bg-neutral-50 p-2.5">
              <input
                type="text"
                readOnly
                value={savedUrl}
                aria-label="Shareable public report URL"
                className="w-full bg-transparent text-xs font-medium text-neutral-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1 rounded bg-neutral-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-neutral-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <a
              href={savedUrl}
              className="inline-flex w-full items-center justify-center gap-2 rounded bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800"
            >
              Open Public Report
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h3 id="modal-title" className="text-lg font-bold text-red-700">
                {alertOnly
                  ? "Get Price-Drop Alerts for Your Stack"
                  : "Save & Share Your Cost Report"}
              </h3>
              <p className="mt-1 text-xs text-neutral-600">
                We&apos;ll email you a permanent link. Email and company name
                are never shown on the public URL.
              </p>
            </div>

            <div>
              <label
                htmlFor="lead-email"
                className="block text-xs font-semibold text-neutral-700"
              >
                Work Email *
              </label>
              <input
                id="lead-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lead-company"
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Company (optional)
                </label>
                <input
                  id="lead-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Acme Inc."
                  className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="lead-role"
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Role (optional)
                </label>
                <input
                  id="lead-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="CTO / Staff Eng"
                  className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="lead-spend"
                className="block text-xs font-semibold text-neutral-700"
              >
                Monthly LLM Spend Band (optional)
              </label>
              <select
                id="lead-spend"
                value={spendBand}
                onChange={(e) => setSpendBand(e.target.value)}
                className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
              >
                <option value="<$500/mo">&lt;$500/mo</option>
                <option value="$500–$1k/mo">$500–$1k/mo</option>
                <option value="$1k–$5k/mo">$1k–$5k/mo</option>
                <option value="$5k–$25k/mo">$5k–$25k/mo</option>
                <option value="$25k+/mo">$25k+/mo</option>
              </select>
            </div>

            {error && (
              <p className="text-xs font-medium text-red-700" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full items-center justify-center gap-2 rounded bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Saving...
                </>
              ) : alertOnly ? (
                "Enable Price-Drop Alerts"
              ) : (
                "Save & Generate Public Link"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
