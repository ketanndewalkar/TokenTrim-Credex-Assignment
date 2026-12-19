import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { FALLBACK_MODELS } from "../constants/models";
import { analyzeWorkloadApi, fetchModels } from "../services/api";
import { useWorkloadStore } from "../store/workloadStore";
import { HeroSection } from "../components/HeroSection";
import { PlainEnglishIntake } from "../components/PlainEnglishIntake";
import { WorkloadBuilder } from "../components/WorkloadBuilder";
import { ResultsDashboard } from "../components/ResultsDashboard";
import { LeadCaptureModal } from "../components/LeadCaptureModal";
import { FaqSection } from "../components/FaqSection";

export function HomePage() {
  const { lines, lastReport, setLastReport } = useWorkloadStore();
  const [calculating, setCalculating] = useState(false);
  const [calcError, setCalcError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [alertOnly, setAlertOnly] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // fetch model list from backend, fall back to local list if server is down
  const { data: models = FALLBACK_MODELS } = useQuery({
    queryKey: ["models"],
    queryFn: fetchModels,
    staleTime: 1000 * 60 * 30,
    retry: 1,
  });

  // run cost math and scroll down to the report
  async function handleCalculate() {
    setCalculating(true);
    setCalcError(null);
    try {
      const report = await analyzeWorkloadApi(lines);
      setLastReport(report);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } catch {
      setCalcError(
        "Could not calculate cost report. Ensure the backend server is running."
      );
    } finally {
      setCalculating(false);
    }
  }

  function handleSaveClick(isAlertOnly = false) {
    setAlertOnly(isAlertOnly);
    setModalOpen(true);
  }

  return (
    <main className="bg-white">
      <HeroSection />

      {/* Reference-matched White Editorial Intro + Checkmark Strip */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="border-b border-neutral-200 pb-2 text-lg font-bold text-red-700">
              Welcome to TokenTrim by Meterline.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">
              Most teams building on LLM APIs pick one frontier model at launch
              and never revisit it. Every classification job, nightly summary,
              and support chat keeps hitting expensive endpoints without prompt
              caching or batch pricing.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">
              TokenTrim applies a strict sequential optimization waterfall—model
              downgrade, prompt caching, 24-hour batching, and easy-request
              routing—so you see exact, verifiable savings without double-counting.
            </p>

            <h3 className="mt-7 border-b border-neutral-200 pb-2 text-base font-bold text-red-700">
              Optimization Levers
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {[
                "Model Downgrades",
                "Prompt Caching",
                "24h Batch Pricing",
              ].map((item) => (
                <div key={item} className="flex flex-col items-center text-center">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-600 text-white">
                    <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span className="mt-2 text-xs font-bold text-neutral-900">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 p-6 text-white shadow-lg">
              <div className="text-xs font-semibold tracking-wider text-red-400 uppercase">
                Meterline Committed Capacity
              </div>
              <div className="mt-2 text-2xl font-extrabold">
                Flat 20% Off List Price
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                High-volume workloads (&gt;$1,000/mo savings) qualify for
                Meterline&apos;s pooled committed-use API gateway on top of
                provider optimizations.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-center">
                <div className="rounded-lg bg-neutral-900 p-3">
                  <div className="font-mono text-xl font-bold text-white">6</div>
                  <div className="text-[11px] text-neutral-400">Providers</div>
                </div>
                <div className="rounded-lg bg-neutral-900 p-3">
                  <div className="font-mono text-xl font-bold text-emerald-400">18</div>
                  <div className="text-[11px] text-neutral-400">Models</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-8 px-4 pb-12 sm:px-6">
        <PlainEnglishIntake />

        <WorkloadBuilder
          models={models}
          onCalculate={handleCalculate}
          calculating={calculating}
        />

        {calcError && (
          <div
            role="alert"
            className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {calcError}
          </div>
        )}

        {lastReport && (
          <div ref={resultsRef}>
            <ResultsDashboard
              report={lastReport}
              onSaveClick={handleSaveClick}
            />
          </div>
        )}
      </div>

      <FaqSection />

      <LeadCaptureModal
        open={modalOpen}
        alertOnly={alertOnly}
        lines={lines}
        onClose={() => setModalOpen(false)}
      />
    </main>
  );
}
