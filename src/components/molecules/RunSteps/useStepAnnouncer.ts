import { useEffect, useRef, useState } from "react";
import type { RunStep, RunStepsLabels, RunStepStatus } from "./RunSteps.types";
import { getProgress } from "./RunSteps.config";

/** How long a message stays in the live region, so it is not found again when browsing the page. */
const CLEAR_AFTER = 5000;

interface Options {
  steps: readonly RunStep[];
  runStatus: RunStepStatus;
  labels: RunStepsLabels;
  enabled: boolean;
  interval: number;
}

/**
 * Text for a polite live region: status changes only, never on mount, at most one message per `interval`.
 * Changes inside the interval are merged, and each step is reported with its latest status.
 */
export function useStepAnnouncer(options: Options): string {
  const { steps, runStatus, enabled, interval } = options;
  const [message, setMessage] = useState("");
  const latest = useRef(options);
  const known = useRef<{ steps: Map<string, RunStepStatus>; run: RunStepStatus } | null>(null);
  const changed = useRef(new Set<string>());
  const runChanged = useRef(false);
  const lastSpoken = useRef(-Infinity);
  const speakTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    latest.current = options;
  });

  useEffect(() => {
    const before = known.current;
    known.current = { steps: new Map(steps.map((step) => [step.id, step.status])), run: runStatus };
    if (!before) return;
    if (!enabled) {
      changed.current.clear();
      runChanged.current = false;
      return;
    }
    for (const step of steps) {
      if ((before.steps.get(step.id) ?? "pending") !== step.status) changed.current.add(step.id);
    }
    if (before.run !== runStatus) runChanged.current = true;
    if ((!changed.current.size && !runChanged.current) || speakTimer.current) return;

    speakTimer.current = setTimeout(() => {
      speakTimer.current = null;
      const now = latest.current;
      const parts = now.enabled
        ? now.steps
            .filter((step) => changed.current.has(step.id) && step.status !== "pending")
            .map((step) => `${now.labels.status[step.status]}: ${step.label}.`)
        : [];
      if (now.enabled && runChanged.current && (now.runStatus === "done" || now.runStatus === "failed")) {
        parts.push(`${now.labels.summary[now.runStatus]}, ${now.labels.progress(getProgress(now.steps))}.`);
      }
      changed.current.clear();
      runChanged.current = false;
      if (!parts.length) return;
      lastSpoken.current = Date.now();
      setMessage(parts.join(" "));
      if (clearTimer.current) clearTimeout(clearTimer.current);
      clearTimer.current = setTimeout(() => setMessage(""), CLEAR_AFTER);
    }, Math.max(0, lastSpoken.current + interval - Date.now()));
  }, [steps, runStatus, enabled, interval]);

  useEffect(
    () => () => {
      if (speakTimer.current) clearTimeout(speakTimer.current);
      if (clearTimer.current) clearTimeout(clearTimer.current);
      speakTimer.current = null;
      clearTimer.current = null;
    },
    [],
  );

  return message;
}
