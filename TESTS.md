# Automated Tests (`TESTS.md`)

All automated tests run via **Vitest** (`npm run test` from repo root, or `npm --prefix Backend run test`).

## Test Suites (11 Total Automated Tests)

### 1. Cost Engine Suite — `Backend/src/__tests__/costEngine.test.ts` (7 tests)
1. **Baseline Monthly Cost:** Verifies exact token-to-dollar calculation (`$2.50/1M` input + `$10.00/1M` output for `gpt-4o`).
2. **Frontier Quality Guardrail:** Verifies `must_stay_frontier` never downgrades an agentic workload to mid-tier or small models.
3. **Non-Double-Counting Invariant:** Proves `downgrade + caching + batch + routing === totalMonthlySavings` (within `$0.05` rounding tolerance) on a multi-lever classification workload.
4. **Caching on Effective Model Only:** Proves that when `gpt-4o` (cache-supported) is downgraded to `ministral-3b-latest` (no cache support), `cachingSavings` is `$0`—never calculated on the replaced model.
5. **Batch Pricing Waterfall:** Verifies 50% batch discount applies to the post-downgrade, post-cache bill when `batchableShare = 1.0`.
6. **High-Savings Tier & Meterline Discount:** Verifies workloads saving `>= $1,000/mo` receive `savingsTier: "high"` and a flat 20% Meterline committed-capacity discount on top.
7. **Honest Efficient Tier:** Verifies already-efficient workloads saving `< $50/mo` return `savingsTier: "efficient"` without inventing fake savings.

### 2. LLM Intake Validation Suite — `Backend/src/__tests__/intakeValidation.test.ts` (4 tests)
8. **Valid Structured JSON + Code Fences:** Verifies `validateAndNormalizeIntakeOutput` parses valid JSON even when wrapped in ` ```json ` fences and preserves `inferredFields`.
9. **Malformed Non-JSON Rejection:** Verifies prose/non-JSON output throws so the controller/service falls back to the manual form.
10. **Hallucinated Model ID Rejection:** Verifies unknown model IDs not present in `MODEL_CATALOG` are rejected by Zod.
11. **Out-of-Range Values Rejection:** Verifies negative request counts and `repeatedPrefixShare > 1.0` are rejected.

## How to Run
```bash
npm run test
```
