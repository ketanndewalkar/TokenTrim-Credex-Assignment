const FAQS = [
  {
    q: "Is my data stored?",
    a: "Your workload inputs stay in your browser's localStorage until you explicitly click Save & Get Shareable Link. Even then, your email and company name are stripped from the public report URL.",
  },
  {
    q: "How accurate is this?",
    a: "Every token, prompt-cache, and batch price is pulled directly from official provider pricing pages (documented in PRICING_SOURCES.md) and computed with deterministic TypeScript math—never an LLM.",
  },
  {
    q: "Why don't you double-count caching and model downgrades?",
    a: "If we recommend switching from GPT-4o to Gemini 2.5 Flash, we compute prompt caching and batch discounts on Gemini 2.5 Flash's rates—never on the replaced model.",
  },
  {
    q: "Do I need an account or API key to use TokenTrim?",
    a: "No. You get your full breakdown immediately without logging in. We only ask for an email if you want a permanent shareable report or price-drop alerts.",
  },
  {
    q: "What is Meterline's 20% committed capacity discount?",
    a: "Meterline pools committed-use API capacity across providers and routes requests through a single gateway, passing a flat 20% discount on top of list-price optimizations.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
    >
      <h2
        id="faq-heading"
        className="border-b border-neutral-200 pb-2 text-lg font-bold text-red-700"
      >
        Frequently Asked Questions
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="rounded-xl border border-neutral-200 bg-neutral-50 p-5"
          >
            <h3 className="text-sm font-bold text-neutral-900">{item.q}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
