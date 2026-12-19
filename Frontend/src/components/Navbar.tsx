import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-red-700 rounded"
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <path d="M18 4L32 30H4L18 4Z" stroke="#111827" strokeWidth="3" />
            <path d="M18 13L25 26H11L18 13Z" fill="#B91C1C" />
          </svg>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-neutral-900">
              TOKENTRIM
            </span>
            <span className="block text-[10px] font-medium tracking-widest text-neutral-500 uppercase">
              By Meterline
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="text-red-700 transition hover:text-red-800">
            Home
          </Link>
          <a
            href="#about"
            className="hidden text-neutral-700 transition hover:text-red-700 sm:inline-block"
          >
            How It Works
          </a>
          <a
            href="#intake"
            className="hidden text-neutral-700 transition hover:text-red-700 sm:inline-block"
          >
            Calculator
          </a>
          <a
            href="#faq"
            className="hidden text-neutral-700 transition hover:text-red-700 sm:inline-block"
          >
            FAQ
          </a>
          <a
            href="#intake"
            className="inline-flex items-center gap-1.5 rounded bg-red-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-700/40"
          >
            Analyze Spend
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
