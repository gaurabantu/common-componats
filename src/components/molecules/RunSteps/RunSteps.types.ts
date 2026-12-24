import type { HTMLAttributes, ReactNode } from "react";

/** State of one step, and of the run as a whole. */
export type RunStepStatus = "pending" | "running" | "done" | "failed";

export interface RunStep {
  /** Stable id: status changes are tracked per id. */
  id: string;
  /** Step name. Plain text, because it is also announced. */
  label: string;
  status: RunStepStatus;
  /** Second line: progress note, result, or the error message of a failed step. */
  detail?: ReactNode;
  /** 0 to 100. Shown as text and a bar while the step is `running`; ignored in other states. */
  percent?: number;
}

export interface RunStepsProgress {
  /** Steps with status `done`. */
  done: number;
  total: number;
}

export interface RunStepsLabels {
  /** Summary text per run status. */
  summary: Record<RunStepStatus, string>;
  /** Count after the summary text. @default "{done} of {total}" */
  progress: (progress: RunStepsProgress) => string;
  /** Status word read before each step name, and used in announcements. */
  status: Record<RunStepStatus, string>;
  /** Accessible name of the step list. */
  steps: string;
}

export interface RunStepsProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  steps: RunStep[];
  /**
   * Run status. Omit to derive it: any running step = `running`; else any failed = `failed`; all done =
   * `done`; nothing started = `pending`; otherwise (between two steps) `running`.
   */
  status?: RunStepStatus;
  /** Replace any built-in text (localisation). `summary` and `status` merge per key. */
  labels?: Partial<Omit<RunStepsLabels, "summary" | "status">> & {
    summary?: Partial<Record<RunStepStatus, string>>;
    status?: Partial<Record<RunStepStatus, string>>;
  };
  /** Replace the step and summary icons (rendered decoratively). */
  icons?: Partial<Record<RunStepStatus, ReactNode>>;
  /** Summary line toggles the list. @default true */
  collapsible?: boolean;
  /** Controlled open state. */
  expanded?: boolean;
  /** Initial open state. @default true, or false when `autoCollapse` is set and the run is already done */
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /**
   * Close the list when the run becomes `done`. A failed run stays open, and so does a list that holds
   * keyboard focus. @default false
   */
  autoCollapse?: boolean;
  /**
   * Slot below the list for a decision the run is waiting on, e.g. an `Alert` with actions. Stays visible
   * when the list is collapsed. Give the Alert `live="polite"` if it appears mid-run.
   */
  approval?: ReactNode;
  /** Announce step status changes politely. Percent and detail are never announced. @default true */
  announce?: boolean;
  /** Minimum milliseconds between announcements; changes in between are merged. @default 3000 */
  announceInterval?: number;
}
