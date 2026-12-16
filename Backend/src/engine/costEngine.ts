import {
  MODEL_CATALOG,
  getModelOrThrow,
  type ModelPricingSpec,
  type QualityRequirement,
  type TaskType,
} from "../constants/models.js";
import {
  METERLINE_COMMITTED_DISCOUNT,
  ROUTING_EASY_SHARE_BY_TASK,
  getMinimumQualityRank,
} from "../constants/modelTiers.js";

export interface WorkloadLineInput {
  id: string;
  label: string;
  currentModelId: string;
  requestsPerMonth: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  /** 0 to 1 */
  repeatedPrefixShare: number;
  /** 0 to 1 */
  batchableShare: number;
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

const CACHE_HIT_RATE = 0.95; // assume 95% cache hits and 5% writes

// round money to 2 decimal places
function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

// basic token math: (millions of tokens) * price
function computeStandardCost(
  model: ModelPricingSpec,
  inputTokensM: number,
  outputTokensM: number
): number {
  return inputTokensM * model.inputPer1M + outputTokensM * model.outputPer1M;
}

// calculate prompt caching savings if the model actually supports it
function computeCachingSavings(
  model: ModelPricingSpec,
  inputTokensM: number,
  repeatedPrefixShare: number
): number {
  if (
    !model.cacheSupport ||
    model.cacheReadPer1M === null ||
    repeatedPrefixShare <= 0
  ) {
    return 0;
  }
  const cachedPrefixM = inputTokensM * repeatedPrefixShare;
  const standardPrefixCost = cachedPrefixM * model.inputPer1M;
  const writePrice = model.cacheWritePer1M ?? model.inputPer1M;
  const effectiveCacheCost =
    cachedPrefixM *
    (CACHE_HIT_RATE * model.cacheReadPer1M + (1 - CACHE_HIT_RATE) * writePrice);

  return Math.max(0, standardPrefixCost - effectiveCacheCost);
}

function buildLineReason(
  currentModel: ModelPricingSpec,
  recommendedModel: ModelPricingSpec,
  downgrade: number,
  caching: number,
  batch: number,
  routing: number,
  taskType: TaskType
): string {
  const parts: string[] = [];
  if (downgrade > 0 && currentModel.id !== recommendedModel.id) {
    parts.push(
      `Switch from ${currentModel.displayName} to ${recommendedModel.displayName} for ${taskType.replace("_", " ")}`
    );
  }
  if (caching > 0) {
    parts.push("enable prompt caching on the repeated prefix");
  }
  if (batch > 0) {
    parts.push("shift async traffic to 24h batch pricing");
  }
  if (routing > 0) {
    parts.push("route routine requests to a small model");
  }

  if (parts.length === 0) {
    return `${currentModel.displayName} is already well-matched to your quality and latency constraints.`;
  }

  const joined =
    parts.length === 1
      ? parts[0]
      : `${parts.slice(0, -1).join(", ")}, and ${parts[parts.length - 1]}`;
  return `${joined.charAt(0).toUpperCase() + joined.slice(1)}.`;
}

export function analyzeLineCost(line: WorkloadLineInput): LineCostBreakdown {
  const currentModel = getModelOrThrow(line.currentModelId);
  const inputTokensM = (line.requestsPerMonth * line.avgInputTokens) / 1_000_000;
  const outputTokensM = (line.requestsPerMonth * line.avgOutputTokens) / 1_000_000;

  // step 1: calculate what they pay right now
  const currentMonthlyCost = computeStandardCost(
    currentModel,
    inputTokensM,
    outputTokensM
  );

  // step 2: see if we can switch to a cheaper model that still meets quality
  const minRank = getMinimumQualityRank(line.taskType, line.qualityRequirement);
  const eligibleModels = MODEL_CATALOG.filter(
    (m) => m.taskQuality[line.taskType] >= minRank
  )
    .map((m) => ({
      model: m,
      standardCost: computeStandardCost(m, inputTokensM, outputTokensM),
    }))
    .sort((a, b) => a.standardCost - b.standardCost);

  const cheapestEligible = eligibleModels[0];
  let effectiveModel = currentModel;
  let costAfterDowngrade = currentMonthlyCost;
  let downgradeSavings = 0;

  if (
    cheapestEligible &&
    cheapestEligible.standardCost < currentMonthlyCost - 0.0001
  ) {
    effectiveModel = cheapestEligible.model;
    costAfterDowngrade = cheapestEligible.standardCost;
    downgradeSavings = currentMonthlyCost - costAfterDowngrade;
  }

  // step 3: prompt caching on the NEW model (important so we dont double count)
  const cachingSavings = computeCachingSavings(
    effectiveModel,
    inputTokensM,
    line.repeatedPrefixShare
  );
  const costAfterCaching = Math.max(0, costAfterDowngrade - cachingSavings);

  // step 4: batch discount on whatever is left after caching
  const batchSavings =
    effectiveModel.batchDiscount > 0 && line.batchableShare > 0
      ? costAfterCaching * line.batchableShare * effectiveModel.batchDiscount
      : 0;
  const costAfterBatch = Math.max(0, costAfterCaching - batchSavings);

  // step 5: route easy requests to a tiny model (skip if already using a small model)
  const easyShare = ROUTING_EASY_SHARE_BY_TASK[line.taskType];
  let routingSavings = 0;
  let routingAssumedSplit = 0;

  if (effectiveModel.sizeTier !== "small" && easyShare > 0) {
    const smallCandidates = MODEL_CATALOG.filter((m) => m.sizeTier === "small")
      .map((m) => {
        const base = computeStandardCost(m, inputTokensM, outputTokensM);
        const cache = computeCachingSavings(m, inputTokensM, line.repeatedPrefixShare);
        const afterCache = Math.max(0, base - cache);
        const batch =
          m.batchDiscount > 0 && line.batchableShare > 0
            ? afterCache * line.batchableShare * m.batchDiscount
            : 0;
        return Math.max(0, afterCache - batch);
      })
      .sort((a, b) => a - b);

    const cheapestSmallCost = smallCandidates[0];
    if (cheapestSmallCost !== undefined && cheapestSmallCost < costAfterBatch) {
      routingSavings = (costAfterBatch - cheapestSmallCost) * easyShare;
      routingAssumedSplit = easyShare;
    }
  }

  const optimizedMonthlyCost = Math.max(0, costAfterBatch - routingSavings);

  // 6. Lever 5: Meterline Committed Capacity (flat 20% off optimized list spend)
  const meterlineSavings = optimizedMonthlyCost * METERLINE_COMMITTED_DISCOUNT;
  const costWithMeterline = Math.max(0, optimizedMonthlyCost - meterlineSavings);

  // Top 3 model options for this line (from eligible pool, fallback to all sorted)
  const poolForTop3 =
    eligibleModels.length >= 3
      ? eligibleModels
      : MODEL_CATALOG.map((m) => ({
          model: m,
          standardCost: computeStandardCost(m, inputTokensM, outputTokensM),
        })).sort((a, b) => a.standardCost - b.standardCost);

  const topThreeOptions: ModelOptionComparison[] = poolForTop3
    .slice(0, 3)
    .map(({ model, standardCost }) => ({
      modelId: model.id,
      displayName: model.displayName,
      providerName: model.providerName,
      sizeTier: model.sizeTier,
      qualityRank: model.taskQuality[line.taskType],
      monthlyCost: roundCurrency(standardCost),
      savingsVsCurrent: roundCurrency(Math.max(0, currentMonthlyCost - standardCost)),
      tradeoffNote: model.tradeoffNote,
      sourceUrl: model.sourceUrl,
    }));

  const monthlySavings = Math.max(0, currentMonthlyCost - optimizedMonthlyCost);

  return {
    lineId: line.id,
    label: line.label,
    currentModelId: currentModel.id,
    currentModelName: currentModel.displayName,
    recommendedModelId: effectiveModel.id,
    recommendedModelName: effectiveModel.displayName,
    currentMonthlyCost: roundCurrency(currentMonthlyCost),
    optimizedMonthlyCost: roundCurrency(optimizedMonthlyCost),
    costWithMeterline: roundCurrency(costWithMeterline),
    monthlySavings: roundCurrency(monthlySavings),
    annualSavings: roundCurrency(monthlySavings * 12),
    meterlineAdditionalSavings: roundCurrency(meterlineSavings),
    levers: {
      downgrade: roundCurrency(downgradeSavings),
      caching: roundCurrency(cachingSavings),
      batch: roundCurrency(batchSavings),
      routing: roundCurrency(routingSavings),
      meterlineCommitted: roundCurrency(meterlineSavings),
    },
    reason: buildLineReason(
      currentModel,
      effectiveModel,
      downgradeSavings,
      cachingSavings,
      batchSavings,
      routingSavings,
      line.taskType
    ),
    routingAssumedSplit,
    topThreeOptions,
  };
}

export function analyzeWorkloadCost(
  lines: WorkloadLineInput[]
): WorkloadCostReport {
  if (lines.length === 0) {
    throw new Error("Workload must contain at least one line.");
  }

  const breakdowns = lines.map(analyzeLineCost);

  const totalCurrentMonthlyCost = roundCurrency(
    breakdowns.reduce((sum, l) => sum + l.currentMonthlyCost, 0)
  );
  const totalOptimizedMonthlyCost = roundCurrency(
    breakdowns.reduce((sum, l) => sum + l.optimizedMonthlyCost, 0)
  );
  const totalCostWithMeterline = roundCurrency(
    breakdowns.reduce((sum, l) => sum + l.costWithMeterline, 0)
  );
  const totalMonthlySavings = roundCurrency(
    Math.max(0, totalCurrentMonthlyCost - totalOptimizedMonthlyCost)
  );
  const totalAnnualSavings = roundCurrency(totalMonthlySavings * 12);
  const totalMeterlineAdditionalSavings = roundCurrency(
    breakdowns.reduce((sum, l) => sum + l.meterlineAdditionalSavings, 0)
  );

  const leverTotals = {
    downgrade: roundCurrency(
      breakdowns.reduce((sum, l) => sum + l.levers.downgrade, 0)
    ),
    caching: roundCurrency(
      breakdowns.reduce((sum, l) => sum + l.levers.caching, 0)
    ),
    batch: roundCurrency(breakdowns.reduce((sum, l) => sum + l.levers.batch, 0)),
    routing: roundCurrency(
      breakdowns.reduce((sum, l) => sum + l.levers.routing, 0)
    ),
    meterlineCommitted: totalMeterlineAdditionalSavings,
  };

  let savingsTier: "high" | "moderate" | "efficient" = "moderate";
  if (totalMonthlySavings >= 1000) {
    savingsTier = "high";
  } else if (totalMonthlySavings < 50) {
    savingsTier = "efficient";
  }

  return {
    totalCurrentMonthlyCost,
    totalOptimizedMonthlyCost,
    totalCostWithMeterline,
    totalMonthlySavings,
    totalAnnualSavings,
    totalMeterlineAdditionalSavings,
    savingsTier,
    leverTotals,
    lines: breakdowns,
    leverOrderExplanation: [
      "1. Model Downgrade: Select the cheapest model meeting your task's quality tier first.",
      "2. Prompt Caching: Apply prefix cache discounts to the recommended model (never the replaced one).",
      "3. Batch Pricing: Apply 24h async batch discounts to the post-cache bill.",
      "4. Request Routing: Route easy requests to a small model only if the recommended model isn't already small.",
      "5. Meterline Committed Capacity: Apply a flat 20% committed-use discount on top of list-price optimizations.",
    ],
  };
}
