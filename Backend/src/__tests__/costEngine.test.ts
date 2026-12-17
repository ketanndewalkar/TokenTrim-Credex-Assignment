import { describe, expect, it } from "vitest";
import {
  analyzeLineCost,
  analyzeWorkloadCost,
  type WorkloadLineInput,
} from "../engine/costEngine.js";

describe("costEngine — deterministic LLM cost optimization", () => {
  it("1. computes exact baseline monthly cost from published per-token rates", () => {
    const line: WorkloadLineInput = {
      id: "l1",
      label: "Support Chat",
      currentModelId: "gpt-4o", // $2.50 in / $10.00 out per 1M
      requestsPerMonth: 100_000,
      avgInputTokens: 1000, // 100M input tokens -> $250
      avgOutputTokens: 500, // 50M output tokens -> $500
      taskType: "chat",
      qualityRequirement: "must_stay_frontier",
      repeatedPrefixShare: 0,
      batchableShare: 0,
    };

    const result = analyzeLineCost(line);
    expect(result.currentMonthlyCost).toBe(750);
  });

  it("2. enforces must_stay_frontier quality requirement and never downgrades to small/mid models", () => {
    const line: WorkloadLineInput = {
      id: "l2",
      label: "Complex Agentic",
      currentModelId: "claude-sonnet-4",
      requestsPerMonth: 50_000,
      avgInputTokens: 2000,
      avgOutputTokens: 500,
      taskType: "agentic",
      qualityRequirement: "must_stay_frontier",
      repeatedPrefixShare: 0,
      batchableShare: 0,
    };

    const result = analyzeLineCost(line);
    // Must stay in Rank 3 (e.g. deepseek-reasoner or gemini-2.5-pro), never Rank 1 or 2
    expect(["deepseek-reasoner", "gemini-2.5-pro", "gpt-4o", "claude-sonnet-4"]).toContain(
      result.recommendedModelId
    );
    expect(result.levers.downgrade).toBeGreaterThan(0);
  });

  it("3. proves levers are NEVER double-counted (sum of levers equals total savings)", () => {
    const line: WorkloadLineInput = {
      id: "l3",
      label: "Nightly Ticket Tagging",
      currentModelId: "gpt-4o",
      requestsPerMonth: 200_000,
      avgInputTokens: 1500,
      avgOutputTokens: 200,
      taskType: "classification",
      qualityRequirement: "cheapest_that_works",
      repeatedPrefixShare: 0.7,
      batchableShare: 0.8,
    };

    const result = analyzeLineCost(line);
    const sumOfLevers =
      result.levers.downgrade +
      result.levers.caching +
      result.levers.batch +
      result.levers.routing;

    expect(Math.abs(sumOfLevers - result.monthlySavings)).toBeLessThanOrEqual(0.05);
    expect(result.optimizedMonthlyCost).toBeGreaterThanOrEqual(0);
  });

  it("4. applies prompt caching only on the effective (post-downgrade) model", () => {
    // ministral-3b-latest has cacheSupport: false; if downgraded to it, cachingSavings must be 0
    const line: WorkloadLineInput = {
      id: "l4",
      label: "Simple Tagging",
      currentModelId: "gpt-4o", // supports caching, but gets downgraded to ministral-3b-latest
      requestsPerMonth: 100_000,
      avgInputTokens: 1000,
      avgOutputTokens: 50,
      taskType: "classification",
      qualityRequirement: "cheapest_that_works",
      repeatedPrefixShare: 0.8,
      batchableShare: 0,
    };

    const result = analyzeLineCost(line);
    expect(result.recommendedModelId).toBe("ministral-3b-latest");
    expect(result.levers.caching).toBe(0);
    expect(result.levers.routing).toBe(0); // already small tier
  });

  it("5. calculates batch pricing discount on post-downgrade, post-cache cost", () => {
    const line: WorkloadLineInput = {
      id: "l5",
      label: "Batch Summarisation",
      currentModelId: "gemini-2.5-flash", // already cheapest rank 3 for summarisation? Actually deepseek-chat or gemini-2.5-flash
      requestsPerMonth: 100_000,
      avgInputTokens: 2000,
      avgOutputTokens: 300,
      taskType: "summarisation",
      qualityRequirement: "good_enough",
      repeatedPrefixShare: 0,
      batchableShare: 1.0,
    };

    const result = analyzeLineCost(line);
    expect(result.levers.batch).toBeGreaterThan(0);
    expect(result.optimizedMonthlyCost).toBeLessThan(result.currentMonthlyCost);
  });

  it("6. classifies savings >= $1,000/mo as high and applies flat 20% Meterline discount", () => {
    const report = analyzeWorkloadCost([
      {
        id: "l6",
        label: "High Volume Frontier Chat",
        currentModelId: "claude-sonnet-4",
        requestsPerMonth: 500_000,
        avgInputTokens: 2000,
        avgOutputTokens: 500,
        taskType: "chat",
        qualityRequirement: "good_enough",
        repeatedPrefixShare: 0.5,
        batchableShare: 0.2,
      },
    ]);

    expect(report.totalMonthlySavings).toBeGreaterThanOrEqual(1000);
    expect(report.savingsTier).toBe("high");
    expect(report.totalCostWithMeterline).toBeCloseTo(
      report.totalOptimizedMonthlyCost * 0.8,
      1
    );
  });

  it("7. classifies already-efficient workloads (<$50/mo savings) honestly without inventing savings", () => {
    const report = analyzeWorkloadCost([
      {
        id: "l7",
        label: "Small Efficient Classifier",
        currentModelId: "ministral-3b-latest",
        requestsPerMonth: 20_000,
        avgInputTokens: 400,
        avgOutputTokens: 50,
        taskType: "classification",
        qualityRequirement: "cheapest_that_works",
        repeatedPrefixShare: 0,
        batchableShare: 0,
      },
    ]);

    expect(report.totalMonthlySavings).toBeLessThan(50);
    expect(report.savingsTier).toBe("efficient");
  });
});
