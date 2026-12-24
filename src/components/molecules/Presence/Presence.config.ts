import type { ChangeMarkerLabels, PresenceCursorAlign, PresenceCursorSide, SectionLockLabels } from "./Presence.types";

export const PRESENCE_CURSOR_DEFAULTS = {
  side: "top" as PresenceCursorSide,
  align: "start" as PresenceCursorAlign,
  decorative: true,
};

export const SECTION_LOCK_DEFAULTS = { busy: true, live: "off" as const };

export const SECTION_LOCK_LABELS: SectionLockLabels = {
  editing: (actor) => `${actor} is editing`,
  requestedBy: (name) => `Asked by ${name}`,
};

export const CHANGE_MARKER_LABELS: ChangeMarkerLabels = {
  changed: (author) => (author ? `Edited by ${author}` : "Edited"),
  review: "Mark reviewed",
  reviewed: "Change marked as reviewed",
};

/** Number = px; any other CSS length passes through. */
export function toCssLength(value: number | string | undefined): string {
  if (value === undefined) return "0px";
  return typeof value === "number" ? `${value}px` : value;
}
