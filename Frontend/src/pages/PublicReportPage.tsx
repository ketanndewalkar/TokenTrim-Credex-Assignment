import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Loader2, Shield } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { ResultsDashboard } from "../components/ResultsDashboard";
import { fetchPublicReportApi } from "../services/api";

export function PublicReportPage() {
  const { slug = "" } = useParams<{ slug: string }>();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["public-report", slug],
    queryFn: () => fetchPublicReportApi(slug),
    enabled: Boolean(slug),
    retry: 1,
  });

  if (isLoading) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-6xl items-center justify-center px-4">
        <div className="flex items-center gap-2 text-neutral-600">
          <Loader2 className="h-5 w-5 animate-spin text-red-700" />
          <span>Loading public cost report...</span>
        </div>
      </main>
    );
  }

  if (isError || !data) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">Report not found</h1>
        <p className="mt-2 text-sm text-neutral-600">
          This shareable report link may have expired or does not exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Run Your Own Analysis
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs text-neutral-700">
          <Shield className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          <span>
            Public anonymized report • Email &amp; company name stripped
          </span>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 hover:text-red-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Calculate Your Own Stack
        </Link>
      </div>

      <ResultsDashboard report={data.report} isPublicView />
    </main>
  );
}
