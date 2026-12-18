import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WorkloadCostReport, WorkloadLine } from "../types/workload";

// default starter line so the page isnt empty on first visit
function createDefaultLine(): WorkloadLine {
  return {
    id: crypto.randomUUID(),
    label: "Customer Support Chat",
    currentModelId: "gpt-4o",
    requestsPerMonth: 120_000,
    avgInputTokens: 1800,
    avgOutputTokens: 400,
    taskType: "chat",
    qualityRequirement: "good_enough",
    repeatedPrefixShare: 0.6,
    batchableShare: 0.0,
  };
}

interface WorkloadStoreState {
  plainEnglishText: string;
  lines: WorkloadLine[];
  lastReport: WorkloadCostReport | null;
  assumptionsNote: string | null;
  setPlainEnglishText: (text: string) => void;
  setLines: (lines: WorkloadLine[], assumptionsNote?: string | null) => void;
  addLine: () => void;
  updateLine: (id: string, patch: Partial<WorkloadLine>) => void;
  removeLine: (id: string) => void;
  setLastReport: (report: WorkloadCostReport | null) => void;
  resetWorkload: () => void;
}

export const useWorkloadStore = create<WorkloadStoreState>()(
  persist(
    (set) => ({
      plainEnglishText: "",
      lines: [createDefaultLine()],
      lastReport: null,
      assumptionsNote: null,

      setPlainEnglishText: (text) => set({ plainEnglishText: text }),

      setLines: (lines, assumptionsNote = null) =>
        set({ lines, assumptionsNote, lastReport: null }),

      addLine: () =>
        set((state) => ({
          lines: [
            ...state.lines,
            {
              id: crypto.randomUUID(),
              label: `Workload Line ${state.lines.length + 1}`,
              currentModelId: "claude-sonnet-4",
              requestsPerMonth: 50_000,
              avgInputTokens: 1000,
              avgOutputTokens: 250,
              taskType: "classification",
              qualityRequirement: "cheapest_that_works",
              repeatedPrefixShare: 0.3,
              batchableShare: 0.5,
            },
          ],
        })),

      updateLine: (id, patch) =>
        set((state) => ({
          lines: state.lines.map((line) =>
            line.id === id ? { ...line, ...patch } : line
          ),
        })),

      removeLine: (id) =>
        set((state) => ({
          lines:
            state.lines.length > 1
              ? state.lines.filter((l) => l.id !== id)
              : state.lines,
        })),

      setLastReport: (report) => set({ lastReport: report }),

      resetWorkload: () =>
        set({
          plainEnglishText: "",
          lines: [createDefaultLine()],
          lastReport: null,
          assumptionsNote: null,
        }),
    }),
    {
      // keep form state saved in localStorage so page refresh doesnt lose inputs
      name: "tokentrim-workload-v1",
    }
  )
);
