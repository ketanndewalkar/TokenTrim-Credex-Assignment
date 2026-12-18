import { useState } from "react";
import { Sparkles, AlertTriangle, Loader2 } from "lucide-react";
import { EXAMPLE_DESCRIPTIONS } from "../constants/models";
import { parsePlainEnglishApi } from "../services/api";
import { useWorkloadStore } from "../store/workloadStore";

interface PlainEnglishIntakeProps {
  onExtracted?: () => void;
}

export function PlainEnglishIntake({ onExtracted }: PlainEnglishIntakeProps) {
  const { plainEnglishText, setPlainEnglishText, setLines } = useWorkloadStore();
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleExtract(e: React.FormEvent) {
    e.preventDefault();
    if (plainEnglishText.trim().length < 10) {
      setNotice("Please enter at least 10 characters describing your workload.");
      return;
    }

    setLoading(true);
    setNotice(null);
    try {
      const res = await parsePlainEnglishApi(plainEnglishText);
      if (!res.usedAi || !res.data) {
        setNotice(
          res.fallbackReason ??
            "AI intake is unavailable right now. Please edit the manual workload builder below."
        );
        return;
      }

      const mapped = res.data.lines.map((line) => ({
        ...line,
        id: crypto.randomUUID(),
      }));
      setLines(mapped, res.data.assumptionsNote ?? null);
      onExtracted?.();
    } catch {
      setNotice(
        "AI intake failed or timed out. No problem — use the manual workload builder below."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="intake"
      aria-labelledby="intake-heading"
      className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2
            id="intake-heading"
            className="flex items-center gap-2 text-base font-bold text-red-700 sm:text-lg"
          >
            <Sparkles className="h-5 w-5 text-red-700" aria-hidden="true" />
            1. Describe your workload in plain English (Local Ollama Qwen via LangChain)
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            AI extracts structured fields for you to review and edit before any
            deterministic cost math runs.
          </p>
        </div>
      </div>

      <form onSubmit={handleExtract} className="mt-4 space-y-3">
        <label htmlFor="plain-english-input" className="sr-only">
          Describe your LLM workload
        </label>
        <textarea
          id="plain-english-input"
          rows={3}
          maxLength={2000}
          value={plainEnglishText}
          onChange={(e) => setPlainEnglishText(e.target.value)}
          placeholder='e.g. "We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets."'
          className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-700/20"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-neutral-500">Examples:</span>
            {EXAMPLE_DESCRIPTIONS.map((example, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPlainEnglishText(example)}
                className="rounded border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 transition hover:border-red-700 hover:text-red-700"
              >
                Sample {idx + 1}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded bg-neutral-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Extracting...
              </>
            ) : (
              "Extract Fields"
            )}
          </button>
        </div>
      </form>

      {notice && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}
    </section>
  );
}
