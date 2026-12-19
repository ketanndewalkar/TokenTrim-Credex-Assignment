import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { HomePage } from "./pages/HomePage";
import { PublicReportPage } from "./pages/PublicReportPage";

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-white text-neutral-900">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/r/:slug" element={<PublicReportPage />} />
          </Routes>

          <footer className="relative overflow-hidden bg-[#141414] text-neutral-300">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-3 sm:px-6">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                  <svg width="26" height="26" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                    <path d="M18 4L32 30H4L18 4Z" stroke="#111827" strokeWidth="3" />
                    <path d="M18 13L25 26H11L18 13Z" fill="#B91C1C" />
                  </svg>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-neutral-400">
                  TokenTrim by Meterline helps engineering leads and founders cut
                  LLM API bills without sacrificing production quality.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white">Contact Meterline</h3>
                <ul className="mt-4 space-y-2.5 text-xs text-neutral-400">
                  <li>reports@meterline.dev</li>
                  <li>Committed Capacity: Flat 20% off list price</li>
                  <li>6 Providers • 18 Models • Verified Pricing</li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white">Menu</h3>
                <ul className="mt-4 space-y-2 text-xs">
                  <li className="flex items-center gap-2 text-red-500">
                    <span className="h-2 w-2 bg-red-600" />
                    <a href="/" className="hover:text-white">Home</a>
                  </li>
                  <li className="flex items-center gap-2 text-neutral-300">
                    <span className="h-2 w-2 bg-red-600" />
                    <a href="#about" className="hover:text-white">How It Works</a>
                  </li>
                  <li className="flex items-center gap-2 text-neutral-300">
                    <span className="h-2 w-2 bg-red-600" />
                    <a href="#intake" className="hover:text-white">Cost Calculator</a>
                  </li>
                  <li className="flex items-center gap-2 text-neutral-300">
                    <span className="h-2 w-2 bg-red-600" />
                    <a href="#faq" className="hover:text-white">FAQ</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-neutral-800 py-4 text-center text-[11px] text-neutral-500">
              TokenTrim by Meterline • Deterministic LLM Cost Optimizer
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
