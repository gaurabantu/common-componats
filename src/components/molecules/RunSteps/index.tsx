"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Spinner from "../../atoms/Spinner";
import { getPercent, getProgress, getRunStatus, mergeLabels, RUN_STEPS_DEFAULTS } from "./RunSteps.config";
import type { RunStepsProps, RunStepStatus } from "./RunSteps.types";
import { useStepAnnouncer } from "./useStepAnnouncer";
import "./RunSteps.css";

const svgProps = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
};

/** Each state has its own shape, so colour is never the only cue. */
function StatusIcon({ status }: { status: RunStepStatus }) {
  if (status === "running") return <Spinner size="xs" decorative />;
  if (status === "done") {
    return (
      <svg {...svgProps}>
        <path d="m3 8.5 3.25 3.25L13 5" />
      </svg>
    );
  }
  if (status === "failed") {
    return (
      <svg {...svgProps}>
        <circle cx="8" cy="8" r="6.25" />
        <path d="M8 4.75v3.75M8 11.1v.01" />
      </svg>
    );
  }
  return (
    <svg {...svgProps}>
      <circle cx="8" cy="8" r="6.25" strokeDasharray="1.6 3.31" />
    </svg>
  );
}

/**
 * RunSteps: live progress of a multi-step task. One summary line plus a list of steps, each pending,
 * running, done or failed. For a form split into pages use `Stepper` or `Wizard`; for history use `Timeline`.
 */
const RunSteps = React.forwardRef<HTMLDivElement, RunStepsProps>(function RunSteps(
  {
    steps,
    status,
    labels: labelsProp,
    icons,
    collapsible = RUN_STEPS_DEFAULTS.collapsible,
    expanded: expandedProp,
    defaultExpanded,
    onExpandedChange,
    autoCollapse = RUN_STEPS_DEFAULTS.autoCollapse,
    approval,
    announce = RUN_STEPS_DEFAULTS.announce,
    announceInterval = RUN_STEPS_DEFAULTS.announceInterval,
    className,
    ...rest
  },
  ref,
) {
  const id = useId();
  const labels = mergeLabels(labelsProp);
  const runStatus = status ?? getRunStatus(steps);
  const message = useStepAnnouncer({ steps, runStatus, labels, enabled: announce, interval: announceInterval });

  const [innerExpanded, setInnerExpanded] = useState(() => defaultExpanded ?? !(autoCollapse && runStatus === "done"));
  const expanded = !collapsible || (expandedProp ?? innerExpanded);
  const setExpanded = (next: boolean) => {
    setInnerExpanded(next);
    onExpandedChange?.(next);
  };

  const panelRef = useRef<HTMLDivElement>(null);
  const previousStatus = useRef(runStatus);
  useEffect(() => {
    const finished = previousStatus.current !== "done" && runStatus === "done";
    previousStatus.current = runStatus;
    if (!finished || !autoCollapse || !collapsible || !expanded) return;
    if (panelRef.current?.contains(document.activeElement)) return;
    setExpanded(false);
    // Only the moment the run finishes matters; a later render must not close a list the user reopened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runStatus]);

  const icon = (value: RunStepStatus) => (
    <span className="ds-run-steps__icon" data-status={value} aria-hidden="true">
      {icons?.[value] ?? <StatusIcon status={value} />}
    </span>
  );

  const summary = (
    <>
      {icon(runStatus)}
      <span className="ds-run-steps__summary-text" id={`${id}-summary`}>
        <span className="ds-run-steps__summary-label">{labels.summary[runStatus]}</span>
        {steps.length ? (
          <>
            {" "}
            <span aria-hidden="true">· </span>
            <span className="ds-run-steps__count">{labels.progress(getProgress(steps))}</span>
          </>
        ) : null}
      </span>
    </>
  );

  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={rest["aria-label"] ? undefined : `${id}-summary`}
      {...rest}
      className={["ds-run-steps", className].filter(Boolean).join(" ")}
      data-status={runStatus}
    >
      {collapsible ? (
        <button
          type="button"
          className="ds-run-steps__summary"
          aria-expanded={expanded}
          aria-controls={`${id}-panel`}
          onClick={() => setExpanded(!expanded)}
        >
          {summary}
          <svg {...svgProps} className="ds-run-steps__chevron">
            <path d="m4 6 4 4 4-4" />
          </svg>
        </button>
      ) : (
        <div className="ds-run-steps__summary">{summary}</div>
      )}

      <div ref={panelRef} id={`${id}-panel`} className="ds-run-steps__panel" hidden={!expanded}>
        {/* role="list" keeps list semantics in Safari, which drops them with list-style: none. */}
        <ol className="ds-run-steps__list" role="list" aria-label={labels.steps}>
          {steps.map((step) => {
            const percent = getPercent(step);
            return (
              <li key={step.id} className="ds-run-steps__step" data-status={step.status}>
                {icon(step.status)}
                <div className="ds-run-steps__body">
                  <div className="ds-run-steps__row">
                    <span className="ds-run-steps__label">
                      <span className="ds-run-steps__sr">{labels.status[step.status]}: </span>
                      {step.label}
                    </span>
                    {percent === undefined ? null : <span className="ds-run-steps__percent">{percent}%</span>}
                  </div>
                  {/* Decorative: the number beside the label is the accessible value, and some screen
                      readers beep on every progressbar update. */}
                  {percent === undefined ? null : (
                    <div className="ds-run-steps__bar" aria-hidden="true">
                      <span style={{ width: `${percent}%` }} />
                    </div>
                  )}
                  {step.detail ? <div className="ds-run-steps__detail">{step.detail}</div> : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {approval ? <div className="ds-run-steps__approval">{approval}</div> : null}
      <div className="ds-run-steps__sr" role="status" aria-live="polite">
        {message}
      </div>
    </div>
  );
});

RunSteps.displayName = "RunSteps";

export default RunSteps;
export type {
  RunStepsProps,
  RunStep,
  RunStepStatus,
  RunStepsLabels,
  RunStepsProgress,
} from "./RunSteps.types";
