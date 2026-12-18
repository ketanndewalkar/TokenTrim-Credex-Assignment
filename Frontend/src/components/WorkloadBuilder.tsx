import { Plus, Trash2, Calculator, RotateCcw, Loader2 } from "lucide-react";
import {
  QUALITY_REQUIREMENT_LABELS,
  TASK_TYPE_LABELS,
} from "../constants/models";
import { useWorkloadStore } from "../store/workloadStore";
import type {
  InferredFieldName,
  ModelOption,
  QualityRequirement,
  TaskType,
  WorkloadLine,
} from "../types/workload";

interface WorkloadBuilderProps {
  models: ModelOption[];
  onCalculate: () => void;
  calculating: boolean;
}

function InferredBadge({
  line,
  field,
}: {
  line: WorkloadLine;
  field: InferredFieldName;
}) {
  if (!line.inferredFields?.includes(field)) return null;
  return (
    <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
      Inferred
    </span>
  );
}

export function WorkloadBuilder({
  models,
  onCalculate,
  calculating,
}: WorkloadBuilderProps) {
  const { lines, assumptionsNote, addLine, updateLine, removeLine, resetWorkload } =
    useWorkloadStore();

  const groupedModels = models.reduce<Record<string, ModelOption[]>>(
    (acc, model) => {
      if (!acc[model.providerName]) acc[model.providerName] = [];
      acc[model.providerName].push(model);
      return acc;
    },
    {}
  );

  return (
    <section
      aria-labelledby="builder-heading"
      className="rounded-xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-3">
        <div>
          <h2 id="builder-heading" className="text-base font-bold text-red-700 sm:text-lg">
            2. Review &amp; refine your workload lines
          </h2>
          <p className="mt-0.5 text-sm text-neutral-600">
            Your inputs persist automatically across page reloads.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetWorkload}
            className="inline-flex items-center gap-1.5 rounded border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={addLine}
            className="inline-flex items-center gap-1.5 rounded border border-red-700/30 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Workload Line
          </button>
        </div>
      </div>

      {assumptionsNote && (
        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900">
          <strong>AI Extraction Note:</strong> {assumptionsNote}
        </div>
      )}

      <div className="mt-5 space-y-5">
        {lines.map((line, index) => (
          <div
            key={line.id}
            className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 sm:p-5"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex-1">
                <label
                  htmlFor={`label-${line.id}`}
                  className="block text-xs font-semibold text-neutral-600"
                >
                  Workload Line #{index + 1} Name
                </label>
                <input
                  id={`label-${line.id}`}
                  type="text"
                  value={line.label}
                  onChange={(e) => updateLine(line.id, { label: e.target.value })}
                  className="mt-1 w-full max-w-md rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium text-neutral-900 focus:border-red-700 focus:outline-none"
                />
              </div>

              {lines.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLine(line.id)}
                  aria-label={`Remove ${line.label}`}
                  className="rounded p-2 text-neutral-400 transition hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label
                  htmlFor={`model-${line.id}`}
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Current Model
                  <InferredBadge line={line} field="currentModelId" />
                </label>
                <select
                  id={`model-${line.id}`}
                  value={line.currentModelId}
                  onChange={(e) =>
                    updateLine(line.id, { currentModelId: e.target.value })
                  }
                  className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
                >
                  {Object.entries(groupedModels).map(([provider, list]) => (
                    <optgroup key={provider} label={provider}>
                      {list.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.displayName} (${m.inputPer1M}/${m.outputPer1M} per 1M)
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`task-${line.id}`}
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Task Type
                  <InferredBadge line={line} field="taskType" />
                </label>
                <select
                  id={`task-${line.id}`}
                  value={line.taskType}
                  onChange={(e) =>
                    updateLine(line.id, {
                      taskType: e.target.value as TaskType,
                    })
                  }
                  className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
                >
                  {Object.entries(TASK_TYPE_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`quality-${line.id}`}
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Quality Requirement
                  <InferredBadge line={line} field="qualityRequirement" />
                </label>
                <select
                  id={`quality-${line.id}`}
                  value={line.qualityRequirement}
                  onChange={(e) =>
                    updateLine(line.id, {
                      qualityRequirement: e.target.value as QualityRequirement,
                    })
                  }
                  className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
                >
                  {Object.entries(QUALITY_REQUIREMENT_LABELS).map(
                    ([val, label]) => (
                      <option key={val} value={val}>
                        {label}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`reqs-${line.id}`}
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Requests / Month
                  <InferredBadge line={line} field="requestsPerMonth" />
                </label>
                <input
                  id={`reqs-${line.id}`}
                  type="number"
                  min={1}
                  value={line.requestsPerMonth}
                  onChange={(e) =>
                    updateLine(line.id, {
                      requestsPerMonth: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`in-tok-${line.id}`}
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Avg Input Tokens / Request
                  <InferredBadge line={line} field="avgInputTokens" />
                </label>
                <input
                  id={`in-tok-${line.id}`}
                  type="number"
                  min={1}
                  value={line.avgInputTokens}
                  onChange={(e) =>
                    updateLine(line.id, {
                      avgInputTokens: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`out-tok-${line.id}`}
                  className="block text-xs font-semibold text-neutral-700"
                >
                  Avg Output Tokens / Request
                  <InferredBadge line={line} field="avgOutputTokens" />
                </label>
                <input
                  id={`out-tok-${line.id}`}
                  type="number"
                  min={1}
                  value={line.avgOutputTokens}
                  onChange={(e) =>
                    updateLine(line.id, {
                      avgOutputTokens: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="mt-1 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-red-700 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`prefix-${line.id}`}
                  className="flex items-center justify-between text-xs font-semibold text-neutral-700"
                >
                  <span>
                    Repeated Prefix Share
                    <InferredBadge line={line} field="repeatedPrefixShare" />
                  </span>
                  <span className="font-mono text-red-700">
                    {Math.round(line.repeatedPrefixShare * 100)}%
                  </span>
                </label>
                <input
                  id={`prefix-${line.id}`}
                  type="range"
                  min={0}
                  max={95}
                  step={5}
                  value={Math.round(line.repeatedPrefixShare * 100)}
                  onChange={(e) =>
                    updateLine(line.id, {
                      repeatedPrefixShare: Number(e.target.value) / 100,
                    })
                  }
                  className="mt-2.5 w-full accent-red-700"
                />
              </div>

              <div>
                <label
                  htmlFor={`batch-${line.id}`}
                  className="flex items-center justify-between text-xs font-semibold text-neutral-700"
                >
                  <span>
                    Can Wait up to 24h (Batch)
                    <InferredBadge line={line} field="batchableShare" />
                  </span>
                  <span className="font-mono text-red-700">
                    {Math.round(line.batchableShare * 100)}%
                  </span>
                </label>
                <input
                  id={`batch-${line.id}`}
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={Math.round(line.batchableShare * 100)}
                  onChange={(e) =>
                    updateLine(line.id, {
                      batchableShare: Number(e.target.value) / 100,
                    })
                  }
                  className="mt-2.5 w-full accent-red-700"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onCalculate}
          disabled={calculating}
          className="inline-flex items-center gap-2 rounded bg-red-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {calculating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Calculating...
            </>
          ) : (
            <>
              <Calculator className="h-4 w-4" aria-hidden="true" />
              Calculate Cost Breakdown
            </>
          )}
        </button>
      </div>
    </section>
  );
}
