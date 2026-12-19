import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

interface HeroSlide {
  eyebrow: string;
  headline: string;
  description: string;
  label: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    label: "Model Downgrades & Routing",
    eyebrow: "WELCOME TO TOKENTRIM BY METERLINE.",
    headline: "High-Accuracy and Cost-Effective LLM Routing for Production Teams",
    description:
      "Stop sending simple classification and extraction jobs to frontier models. Compare 18 models across 6 providers with benchmark-backed quality tiers.",
  },
  {
    label: "Non-Double-Counting Cost Engine",
    eyebrow: "DETERMINISTIC SEQUENTIAL WATERFALL.",
    headline: "Real Savings Across Caching, Batching & Request Routing",
    description:
      "We apply model downgrades, prompt caching, 24-hour batch pricing, and easy-request routing in strict order—so no dollar is ever double-counted.",
  },
  {
    label: "Plain-English Intake & Shareable Reports",
    eyebrow: "INSTANT WORKLOAD AUDIT • ZERO LOGIN.",
    headline: "Describe Your Stack in Plain English, Share Results in One Click",
    description:
      "Local Qwen via LangChain extracts your workload for review before deterministic math runs—and generates an anonymized public link with a live OG card.",
  },
];

const AUTO_ADVANCE_MS = 4500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // auto-switch slides every 4.5s if user isnt clicking
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(timer);
  }, [activeIndex]);

  const current = HERO_SLIDES[activeIndex];

  return (
    <section className="relative flex min-h-[calc(100vh-65px)] items-center overflow-hidden bg-[#06080A] text-white">
      {/* Subtle dotted globe/network backdrop */}
      <svg
        className="pointer-events-none absolute top-1/2 left-1/3 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-20"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="dot-grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.3" fill="#94A3B8" />
          </pattern>
        </defs>
        <circle cx="200" cy="200" r="175" fill="url(#dot-grid)" />
        <ellipse
          cx="200"
          cy="200"
          rx="175"
          ry="65"
          stroke="#475569"
          strokeWidth="0.8"
          strokeDasharray="3 5"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="90"
          ry="175"
          stroke="#475569"
          strokeWidth="0.8"
          strokeDasharray="3 5"
        />
      </svg>

      {/* Interactive left-edge indicator buttons */}
      <div
        role="group"
        aria-label="Hero feature highlights"
        className="absolute top-1/2 left-4 z-10 flex -translate-y-1/2 flex-col items-start gap-3 sm:left-6"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.label}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show feature: ${slide.label}`}
              aria-pressed={isActive}
              className={`cursor-pointer rounded transition-all duration-500 ease-out focus:outline-none focus:ring-2 focus:ring-red-500 ${
                isActive
                  ? "h-3 w-8 bg-red-600 shadow-sm shadow-red-600/40"
                  : "h-2.5 w-2.5 bg-slate-600/70 hover:bg-slate-400"
              }`}
            />
          );
        })}
      </div>

      <div className="relative mx-auto w-full max-w-7xl py-14 pr-4 pl-12 sm:py-20 sm:pr-8 sm:pl-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Larger, left-aligned text section */}
          <div className="text-left lg:col-span-6">
            <div key={activeIndex} aria-live="polite" className="animate-hero-slide">
              <p className="text-xs font-semibold tracking-[0.24em] text-neutral-300 uppercase sm:text-sm">
                {current.eyebrow}
              </p>

              <h1 className="mt-4 text-4xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                {current.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                {current.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#intake"
                  className="inline-flex items-center gap-2 rounded bg-red-700 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-red-700/25 transition hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 sm:text-base"
                >
                  Calculate Savings
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="text-xs text-neutral-400 sm:text-sm">
                  Free • No login required • Deterministic math
                </span>
              </div>
            </div>
          </div>

          {/* Right: Conveyor-Belt Processor Pipeline Animation (inspired by reference) */}
          <div className="lg:col-span-6" aria-hidden="true">
            <div className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-neutral-800/80 bg-[#0A0D10]/90 px-4 shadow-2xl">
              {/* Top & Bottom Circuit Traces behind center chip */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                viewBox="0 0 520 340"
                fill="none"
              >
                <path d="M260 20 V110" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
                <path d="M210 30 V75 Q210 95 230 95 H240" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
                <path d="M310 30 V75 Q310 95 290 95 H280" stroke="#334155" strokeWidth="5" strokeLinecap="round" />

                <path d="M260 230 V320" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
                <path d="M210 310 V265 Q210 245 230 245 H240" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
                <path d="M310 310 V265 Q310 245 290 245 H280" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
              </svg>

              {/* Horizontal Conveyor Belt Track */}
              <div className="absolute inset-x-0 top-1/2 h-28 -translate-y-1/2 border-y border-dashed border-neutral-700/70 bg-neutral-900/60 backdrop-blur-xs">
                <div className="flex h-full w-[140%] items-center gap-3 px-2 animate-conveyor">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-20 w-4 shrink-0 rounded-xs border border-neutral-700/60 bg-neutral-950/50"
                    />
                  ))}
                </div>
              </div>

              {/* Left Card: Raw Frontier Workload */}
              <div className="relative z-10 mr-auto ml-1 sm:ml-4 animate-float-in">
                <div className="w-36 rounded-xl border border-neutral-700/80 bg-neutral-900/90 p-3.5 shadow-xl backdrop-blur-md sm:w-40">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-wider text-red-400 uppercase">
                      RAW LOGS
                    </span>
                    <span className="h-2 w-2 rounded-full bg-red-500" />
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="h-1.5 w-4/5 rounded bg-neutral-600" />
                    <div className="h-1.5 w-3/5 rounded bg-neutral-700" />
                    <div className="h-1.5 w-full rounded bg-neutral-700" />
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-neutral-800 pt-2 text-[11px]">
                    <span className="text-neutral-400">GPT-4o</span>
                    <span className="font-mono font-bold text-red-400">$4,800</span>
                  </div>
                </div>
              </div>

              {/* Center Processor Chip */}
              <div className="relative z-20 mx-2 flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-2xl border border-neutral-600/80 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black p-3 animate-chip-glow sm:h-36 sm:w-36">
                <div className="absolute inset-1.5 rounded-xl border border-neutral-800" />
                <span className="relative text-sm font-black tracking-widest text-white">
                  TOKENTRIM
                </span>
                <span className="relative mt-1 rounded bg-red-700/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-red-400">
                  -86% COST
                </span>
              </div>

              {/* Right Card: Optimized Cost Breakdown */}
              <div className="relative z-10 mr-1 ml-auto sm:mr-4 animate-float-out">
                <div className="w-40 rounded-xl border border-emerald-500/40 bg-neutral-900/95 p-3.5 shadow-xl backdrop-blur-md sm:w-44">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-1.5">
                    <span className="text-[11px] font-bold text-white">
                      Optimized
                    </span>
                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                      -86%
                    </span>
                  </div>
                  <div className="mt-2 space-y-1 font-mono text-[10px]">
                    <div className="flex justify-between text-neutral-300">
                      <span>Downgrade</span>
                      <span className="text-emerald-400">-$2,780</span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>Caching</span>
                      <span className="text-emerald-400">-$860</span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>Batch+Route</span>
                      <span className="text-emerald-400">-$480</span>
                    </div>
                    <div className="flex justify-between border-t border-neutral-800 pt-1 text-xs font-bold text-white">
                      <span>New Bill</span>
                      <span className="text-emerald-400">$680/mo</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
