import type { HTMLAttributes, ReactNode } from "react";

/** Side of the caret the name flag sits on. */
export type PresenceCursorSide = "top" | "bottom";
/** Caret edge the flag lines up with. Use `end` near the right edge of the content. */
export type PresenceCursorAlign = "start" | "end";

export interface PresenceCursorProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children" | "color"> {
  /** Name on the flag. */
  name: string;
  /**
   * Any CSS colour or token, e.g. `"var(--color-avatar-3)"`. The name is drawn in black or white, whichever
   * reads better, so it is at least 4.5:1 on every colour. Transparency is ignored on the flag. Pick a colour
   * that is 3:1 or better on the content background, or the caret itself is hard to see.
   * @default the theme's accent text colour
   */
  color?: string;
  /**
   * Offset from the nearest positioned ancestor (number = px). Set `x` and / or `y` to float the cursor over
   * content; omit both to place it inline, inside the text.
   */
  x?: number | string;
  y?: number | string;
  /** @default "top" */
  side?: PresenceCursorSide;
  /** @default "start" */
  align?: PresenceCursorAlign;
  /** Fade the flag after this many ms without activity; the caret stays. Omit to keep it visible. */
  idleAfter?: number;
  /** Any change counts as activity, for inline cursors that have no `x` / `y`. */
  activityKey?: string | number;
  /**
   * Hidden from assistive tech, because a moving cursor inside text interrupts reading. List the people
   * present elsewhere, e.g. in an `AvatarGroup`. `false` exposes the name as plain text. Never a live region.
   * @default true
   */
  decorative?: boolean;
}

export interface SectionLockLabels {
  /** @default "{actor} is editing" */
  editing: (actor: string) => string;
  /** @default "Asked by {name}" */
  requestedBy: (name: string) => string;
}

export interface SectionLockProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Person or assistant that holds the section. */
  actor: string;
  /** Person who asked for the edit, when that is someone else. */
  requestedBy?: string;
  /** Work in progress: shows a spinner. `false` shows a lock. @default true */
  busy?: boolean;
  /** Replace the spinner / lock (rendered decoratively). */
  icon?: ReactNode;
  labels?: Partial<SectionLockLabels>;
  /** Announce text changes politely (`role="status"`). @default "off" */
  live?: "off" | "polite";
}

export interface ChangeMarkerLabels {
  /** Caption, and accessible name of the block. @default "Edited by {author}", or "Edited" without an author */
  changed: (author?: string) => string;
  /** @default "Mark reviewed" */
  review: string;
  /** Announced after the change is marked reviewed. @default "Change marked as reviewed" */
  reviewed: string;
}

export interface ChangeMarkerProps extends HTMLAttributes<HTMLDivElement> {
  /** The changed content. */
  children: ReactNode;
  /** Person or assistant that made the change. */
  author?: string;
  /** Extra caption text, e.g. a time or a short summary. */
  meta?: ReactNode;
  /** Controlled reviewed state. A reviewed block loses the marker, shading and caption; content stays. */
  reviewed?: boolean;
  /** @default false */
  defaultReviewed?: boolean;
  /** Called by the "Mark reviewed" button. */
  onReviewedChange?: (reviewed: boolean) => void;
  /** Hide the button, e.g. for people who may not review. @default false */
  readOnly?: boolean;
  labels?: Partial<ChangeMarkerLabels>;
}
