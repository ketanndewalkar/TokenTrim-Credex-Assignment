import axios from "axios";
import type {
  InferredFieldName,
  ModelOption,
  PublicReportView,
  WorkloadCostReport,
  WorkloadLine,
} from "../types/workload";

const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";

export const apiClient = axios.create({
  baseURL,
  timeout: 45000,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface IntakeApiResponse {
  usedAi: boolean;
  fallbackReason?: string;
  data?: {
    lines: Array<
      Omit<WorkloadLine, "id"> & { inferredFields: InferredFieldName[] }
    >;
    assumptionsNote?: string;
  };
}

export async function fetchModels(): Promise<ModelOption[]> {
  const res = await apiClient.get<{ data: ModelOption[] }>("/models");
  return res.data.data;
}

export async function parsePlainEnglishApi(
  description: string
): Promise<IntakeApiResponse> {
  const res = await apiClient.post<{ data: IntakeApiResponse }>(
    "/intake/parse",
    { description }
  );
  return res.data.data;
}

function sanitizeLines(lines: WorkloadLine[]) {
  return lines.map((line) => ({
    id: line.id,
    label: line.label,
    currentModelId: line.currentModelId,
    requestsPerMonth: line.requestsPerMonth,
    avgInputTokens: line.avgInputTokens,
    avgOutputTokens: line.avgOutputTokens,
    taskType: line.taskType,
    qualityRequirement: line.qualityRequirement,
    repeatedPrefixShare: line.repeatedPrefixShare,
    batchableShare: line.batchableShare,
  }));
}

export async function analyzeWorkloadApi(
  lines: WorkloadLine[]
): Promise<WorkloadCostReport> {
  const sanitized = sanitizeLines(lines);
  const res = await apiClient.post<{ data: WorkloadCostReport }>(
    "/reports/analyze",
    { lines: sanitized }
  );
  return res.data.data;
}

export async function saveReportApi(payload: {
  lines: WorkloadLine[];
  email?: string;
  companyName?: string;
  role?: string;
  spendBand?: string;
  alertOnly?: boolean;
}): Promise<{
  slug: string;
  publicUrl: string;
  report: WorkloadCostReport;
}> {
  const sanitized = sanitizeLines(payload.lines);
  const res = await apiClient.post<{
    data: { slug: string; publicUrl: string; report: WorkloadCostReport };
  }>("/reports", {
    ...payload,
    lines: sanitized,
  });
  return res.data.data;
}

export async function fetchPublicReportApi(
  slug: string
): Promise<PublicReportView> {
  const res = await apiClient.get<{ data: PublicReportView }>(
    `/reports/${encodeURIComponent(slug)}`
  );
  return res.data.data;
}
