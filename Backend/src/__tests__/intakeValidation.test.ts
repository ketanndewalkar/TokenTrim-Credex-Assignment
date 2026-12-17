import { describe, expect, it } from "vitest";
import { validateAndNormalizeIntakeOutput } from "../utils/services/intake.service.js";

describe("intakeValidation — LLM structured output schema enforcement", () => {
  it("8. parses valid structured JSON (even when wrapped in markdown code fences)", () => {
    const raw = `\`\`\`json
    {
      "lines": [
        {
          "label": "Support Bot",
          "currentModelId": "gpt-4o",
          "requestsPerMonth": 40000,
          "avgInputTokens": 2500,
          "avgOutputTokens": 350,
          "taskType": "chat",
          "qualityRequirement": "good_enough",
          "repeatedPrefixShare": 0.65,
          "batchableShare": 0,
          "inferredFields": ["avgInputTokens", "avgOutputTokens", "repeatedPrefixShare"]
        }
      ],
      "assumptionsNote": "Mapped GPT-4-class to GPT-4o and inferred token lengths."
    }
    \`\`\``;

    const parsed = validateAndNormalizeIntakeOutput(raw);
    expect(parsed.lines).toHaveLength(1);
    expect(parsed.lines[0].currentModelId).toBe("gpt-4o");
    expect(parsed.lines[0].inferredFields).toContain("avgInputTokens");
  });

  it("9. rejects malformed non-JSON LLM output so caller can fall back to manual form", () => {
    expect(() =>
      validateAndNormalizeIntakeOutput("Sure! Here is your breakdown: $500/mo")
    ).toThrow("LLM returned invalid JSON");
  });

  it("10. rejects unknown/hallucinated model IDs not in MODEL_CATALOG", () => {
    const raw = JSON.stringify({
      lines: [
        {
          label: "Support Bot",
          currentModelId: "gpt-99-ultra-fake",
          requestsPerMonth: 10000,
          avgInputTokens: 1000,
          avgOutputTokens: 200,
          taskType: "chat",
          qualityRequirement: "good_enough",
          repeatedPrefixShare: 0.5,
          batchableShare: 0,
          inferredFields: [],
        },
      ],
    });

    expect(() => validateAndNormalizeIntakeOutput(raw)).toThrow();
  });

  it("11. rejects out-of-range share values (> 1.0) or negative token counts", () => {
    const raw = JSON.stringify({
      lines: [
        {
          label: "Bad Numbers",
          currentModelId: "gpt-4o",
          requestsPerMonth: -50,
          avgInputTokens: 1000,
          avgOutputTokens: 200,
          taskType: "chat",
          qualityRequirement: "good_enough",
          repeatedPrefixShare: 1.5,
          batchableShare: 0,
          inferredFields: [],
        },
      ],
    });

    expect(() => validateAndNormalizeIntakeOutput(raw)).toThrow();
  });
});
