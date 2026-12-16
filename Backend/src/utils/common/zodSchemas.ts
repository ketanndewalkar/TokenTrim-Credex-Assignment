import { z } from "zod";
import { MODEL_BY_ID } from "../../constants/models.js";

export const taskTypeSchema = z.enum([
  "chat",
  "classification",
  "summarisation",
  "code_generation",
  "rag_qa",
  "agentic",
]);

export const qualityRequirementSchema = z.enum([
  "must_stay_frontier",
  "good_enough",
  "cheapest_that_works",
]);

export const workloadLineSchema = z.object({
  id: z.string().min(1).max(64),
  label: z.string().trim().min(1, "Label is required").max(120),
  currentModelId: z
    .string()
    .refine((id) => MODEL_BY_ID.has(id), "Unsupported model ID"),
  requestsPerMonth: z.number().int().min(1).max(1_000_000_000),
  avgInputTokens: z.number().int().min(1).max(2_000_000),
  avgOutputTokens: z.number().int().min(1).max(200_000),
  taskType: taskTypeSchema,
  qualityRequirement: qualityRequirementSchema,
  repeatedPrefixShare: z.number().min(0).max(1),
  batchableShare: z.number().min(0).max(1),
});

export const workloadAnalyzeSchema = z.object({
  lines: z.array(workloadLineSchema).min(1).max(12),
});

export const plainEnglishIntakeRequestSchema = z.object({
  description: z
    .string()
    .trim()
    .min(10, "Please describe your workload in at least 10 characters.")
    .max(2000, "Description must be 2,000 characters or fewer."),
});

export const intakeInferredFieldsSchema = z.array(
  z.enum([
    "currentModelId",
    "requestsPerMonth",
    "avgInputTokens",
    "avgOutputTokens",
    "taskType",
    "qualityRequirement",
    "repeatedPrefixShare",
    "batchableShare",
  ])
);

export const llmExtractedLineSchema = workloadLineSchema.omit({ id: true }).extend({
  inferredFields: intakeInferredFieldsSchema.default([]),
});

export const llmIntakeOutputSchema = z.object({
  lines: z.array(llmExtractedLineSchema).min(1).max(8),
  assumptionsNote: z.string().max(400).optional(),
});

export const createReportSchema = z.object({
  lines: z.array(workloadLineSchema).min(1).max(12),
  email: z.string().trim().email("Please enter a valid email address").optional().or(z.literal("")),
  companyName: z.string().trim().max(120).optional().or(z.literal("")),
  role: z.string().trim().max(80).optional().or(z.literal("")),
  spendBand: z.string().trim().max(60).optional().or(z.literal("")),
  alertOnly: z.boolean().optional().default(false),
});

export type LLMIntakeOutput = z.infer<typeof llmIntakeOutputSchema>;
export type CreateReportInput = z.infer<typeof createReportSchema>;
