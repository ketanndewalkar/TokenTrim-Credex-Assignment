export type ProviderId =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "groq";

export type TaskType =
  | "chat"
  | "classification"
  | "summarisation"
  | "code_generation"
  | "rag_qa"
  | "agentic";

export type QualityRequirement =
  | "must_stay_frontier"
  | "good_enough"
  | "cheapest_that_works";

export type InferredFieldName =
  | "currentModelId"
  | "requestsPerMonth"
  | "avgInputTokens"
  | "avgOutputTokens"
  | "taskType"
  | "qualityRequirement"
  | "repeatedPrefixShare"
  | "batchableShare";

export interface WorkloadLine {
  id: string;
  label: string;
  currentModelId: string;
  requestsPerMonth: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  repeatedPrefixShare: number;
  batchableShare: number;
  inferredFields?: InferredFieldName[];
}

export interface ModelOption {
  id: string;
  provider: ProviderId;
  providerName: string;
  displayName: string;
  sizeTier: "flagship" | "mid" | "small";
  inputPer1M: number;
  outputPer1M: number;
  cacheSupport: boolean;
  batchDiscount: number;
  tradeoffNote: string;
  sourceUrl: string;
}

export interface ModelOptionComparison {
  modelId: string;
  displayName: string;
  providerName: string;
  sizeTier: string;
  qualityRank: number;
  monthlyCost: number;
  savingsVsCurrent: number;
  tradeoffNote: string;
  sourceUrl: string;
}

export interface LineCostBreakdown {
  lineId: string;
  label: string;
  currentModelId: string;
  currentModelName: string;
  recommendedModelId: string;
  recommendedModelName: string;
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  costWithMeterline: number;
  monthlySavings: number;
  annualSavings: number;
  meterlineAdditionalSavings: number;
  levers: {
    downgrade: number;
    caching: number;
    batch: number;
    routing: number;
    meterlineCommitted: number;
  };
  reason: string;
  routingAssumedSplit: number;
  topThreeOptions: ModelOptionComparison[];
}

export interface WorkloadCostReport {
  totalCurrentMonthlyCost: number;
  totalOptimizedMonthlyCost: number;
  totalCostWithMeterline: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  totalMeterlineAdditionalSavings: number;
  savingsTier: "high" | "moderate" | "efficient";
  leverTotals: {
    downgrade: number;
    caching: number;
    batch: number;
    routing: number;
    meterlineCommitted: number;
  };
  lines: LineCostBreakdown[];
  leverOrderExplanation: string[];
}

export interface PublicReportView {
  slug: string;
  workload: WorkloadLine[];
  report: WorkloadCostReport;
  createdAt: string;
}
