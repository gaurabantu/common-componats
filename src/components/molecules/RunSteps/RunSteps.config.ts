import type { RunStep, RunStepsLabels, RunStepsProgress, RunStepsProps, RunStepStatus } from "./RunSteps.types";

export const RUN_STEPS_DEFAULTS = {
  collapsible: true,
  autoCollapse: false,
  announce: true,
  announceInterval: 3000,
};

export const RUN_STEPS_LABELS: RunStepsLabels = {
  summary: { pending: "Not started", running: "Working on it", done: "Done", failed: "Stopped" },
  progress: ({ done, total }) => `${done} of ${total}`,
  status: { pending: "Not started", running: "In progress", done: "Completed", failed: "Failed" },
  steps: "Steps",
};

export function mergeLabels(labels: RunStepsProps["labels"]): RunStepsLabels {
  return {
    ...RUN_STEPS_LABELS,
    ...labels,
    summary: { ...RUN_STEPS_LABELS.summary, ...labels?.summary },
    status: { ...RUN_STEPS_LABELS.status, ...labels?.status },
  };
}

/** Run status from its steps; see `RunStepsProps.status` for the rules. */
export function getRunStatus(steps: readonly RunStep[]): RunStepStatus {
  const has = (status: RunStepStatus) => steps.some((step) => step.status === status);
  if (has("running")) return "running";
  if (has("failed")) return "failed";
  if (!has("done")) return "pending";
  return has("pending") ? "running" : "done";
}

export function getProgress(steps: readonly RunStep[]): RunStepsProgress {
  return { done: steps.filter((step) => step.status === "done").length, total: steps.length };
}

/** Whole percent within 0 to 100, or `undefined` when there is nothing to show. */
export function getPercent(step: RunStep): number | undefined {
  if (step.status !== "running" || step.percent === undefined || !Number.isFinite(step.percent)) return undefined;
  return Math.round(Math.min(100, Math.max(0, step.percent)));
}
