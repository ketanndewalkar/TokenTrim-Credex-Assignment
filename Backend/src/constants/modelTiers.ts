import type { QualityRank, QualityRequirement, TaskType } from "./models.js";

// figure out the lowest quality rank allowed for what the user picked
// 3 = frontier, 2 = mid tier, 1 = small/cheap
export function getMinimumQualityRank(
  taskType: TaskType,
  requirement: QualityRequirement
): QualityRank {
  if (requirement === "must_stay_frontier") {
    return 3;
  }
  if (requirement === "good_enough") {
    return 2;
  }
  // for coding and agentic stuff, super small models break too often so keep at least rank 2
  if (taskType === "code_generation" || taskType === "agentic") {
    return 2;
  }
  return 1;
}

// rough % of requests that are easy enough to send to a smaller model
export const ROUTING_EASY_SHARE_BY_TASK: Record<TaskType, number> = {
  classification: 0.65,
  summarisation: 0.45,
  rag_qa: 0.4,
  chat: 0.4,
  code_generation: 0.25,
  agentic: 0.2,
};

export const METERLINE_COMMITTED_DISCOUNT = 0.2; // 20% off list price
