"use client";

import React, { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Button from "../../atoms/Button";
import Spinner from "../../atoms/Spinner";
import {
  CHANGE_MARKER_LABELS,
  PRESENCE_CURSOR_DEFAULTS,
  SECTION_LOCK_DEFAULTS,
  SECTION_LOCK_LABELS,
  toCssLength,
} from "./Presence.config";
import type { ChangeMarkerProps, PresenceCursorProps, SectionLockProps } from "./Presence.types";
import "./Presence.css";

function cls(...parts: (string | false | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/** True after `idleAfter` ms in which none of the activity values changed. Always false when unset. */
function useIdle(idleAfter: number | undefined, ...activity: unknown[]): boolean {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    setIdle(false);
    if (idleAfter === undefined) return undefined;
    const timer = setTimeout(() => setIdle(true), idleAfter);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idleAfter, ...activity]);
  return idle;
}

/** PresenceCursor: another person's caret with a name flag, inline in text or floating over content. */
export const PresenceCursor = React.forwardRef<HTMLSpanElement, PresenceCursorProps>(function PresenceCursor(
  {
    name,
    color,
    x,
    y,
    side = PRESENCE_CURSOR_DEFAULTS.side,
    align = PRESENCE_CURSOR_DEFAULTS.align,
    idleAfter,
    activityKey,
    decorative = PRESENCE_CURSOR_DEFAULTS.decorative,
    className,
    style,
    ...rest
  },
  ref,
) {
  const idle = useIdle(idleAfter, x, y, activityKey, name);
  const floating = x !== undefined || y !== undefined;
  const vars = {
    ...(color ? { "--presence-color": color } : null),
    ...(floating ? { transform: `translate(${toCssLength(x)}, ${toCssLength(y)})` } : null),
  } as CSSProperties;

  return (
    <span
      ref={ref}
      aria-hidden={decorative ? true : undefined}
      {...rest}
      className={cls("ds-presence-cursor", className)}
      data-floating={floating ? "true" : undefined}
      data-side={side}
      data-align={align}
      data-idle={idle ? "true" : undefined}
      style={{ ...vars, ...style }}
    >
      <span className="ds-presence-cursor__flag">{name}</span>
    </span>
  );
});
PresenceCursor.displayName = "PresenceCursor";

/**
 * SectionLock: pill that says who is editing a section and who asked for it. It only informs; make the
 * section itself read-only, and point its `aria-describedby` at this element's `id`.
 */
export const SectionLock = React.forwardRef<HTMLSpanElement, SectionLockProps>(function SectionLock(
  {
    actor,
    requestedBy,
    busy = SECTION_LOCK_DEFAULTS.busy,
    icon,
    labels: labelsProp,
    live = SECTION_LOCK_DEFAULTS.live,
    className,
    ...rest
  },
  ref,
) {
  const labels = { ...SECTION_LOCK_LABELS, ...labelsProp };
  const liveProps = live === "polite" ? ({ role: "status", "aria-live": "polite" } as const) : {};
  return (
    <span ref={ref} {...liveProps} {...rest} className={cls("ds-section-lock", className)} data-busy={busy}>
      <span className="ds-section-lock__icon" aria-hidden="true">
        {icon ??
          (busy ? (
            <Spinner size="xs" decorative />
          ) : (
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              focusable="false"
            >
              <rect x="3" y="7" width="10" height="6.5" rx="1.5" />
              <path d="M5.25 7V5a2.75 2.75 0 0 1 5.5 0v2" />
            </svg>
          ))}
      </span>
      <span className="ds-section-lock__text">
        <span className="ds-section-lock__actor">{labels.editing(actor)}</span>
        {requestedBy ? (
          <>
            {/* The dot is hidden, so give screen readers a pause of their own. */}
            <span className="ds-presence__sr">,</span> <span aria-hidden="true">· </span>
            <span className="ds-section-lock__requested">{labels.requestedBy(requestedBy)}</span>
          </>
        ) : null}
      </span>
    </span>
  );
});
SectionLock.displayName = "SectionLock";

/** ChangeMarker: gutter bar and shading around changed content, with a "Mark reviewed" action. */
export const ChangeMarker = React.forwardRef<HTMLDivElement, ChangeMarkerProps>(function ChangeMarker(
  {
    children,
    author,
    meta,
    reviewed: reviewedProp,
    defaultReviewed = false,
    onReviewedChange,
    readOnly = false,
    labels: labelsProp,
    className,
    ...rest
  },
  ref,
) {
  const id = useId();
  const labels = { ...CHANGE_MARKER_LABELS, ...labelsProp };
  const [innerReviewed, setInnerReviewed] = useState(defaultReviewed);
  const reviewed = reviewedProp ?? innerReviewed;

  const rootRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);

  // The button disappears with the marker, so focus moves to the block instead of falling back to the page.
  const clicked = useRef(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!reviewed) {
      setMessage("");
      return;
    }
    if (!clicked.current) return;
    clicked.current = false;
    if (document.activeElement === document.body || document.activeElement === null) rootRef.current?.focus();
    setMessage(labels.reviewed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reviewed]);

  const review = () => {
    clicked.current = true;
    setInnerReviewed(true);
    onReviewedChange?.(true);
  };

  return (
    <div
      ref={rootRef}
      role="group"
      tabIndex={-1}
      aria-labelledby={reviewed || rest["aria-label"] ? undefined : `${id}-caption`}
      {...rest}
      className={cls("ds-change-marker", className)}
      data-reviewed={reviewed ? "true" : undefined}
    >
      <div className="ds-change-marker__content">{children}</div>
      {reviewed ? null : (
        <div className="ds-change-marker__footer">
          <span className="ds-change-marker__caption">
            <span id={`${id}-caption`}>{labels.changed(author)}</span>
            {meta ? (
              <>
                {" "}
                <span aria-hidden="true">· </span>
                {meta}
              </>
            ) : null}
          </span>
          {readOnly ? null : (
            <Button size="sm" variant="outlineSecondary" className="ds-change-marker__action" onClick={review}>
              {labels.review}
            </Button>
          )}
        </div>
      )}
      <span className="ds-presence__sr" role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
});
ChangeMarker.displayName = "ChangeMarker";

export type {
  PresenceCursorProps,
  PresenceCursorSide,
  PresenceCursorAlign,
  SectionLockProps,
  SectionLockLabels,
  ChangeMarkerProps,
  ChangeMarkerLabels,
} from "./Presence.types";
