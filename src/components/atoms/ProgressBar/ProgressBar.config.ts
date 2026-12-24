import { ProgressBarSize } from "./ProgresBar.types";

/** Fill: the theme's primary action colour (same as a primary Button), brand primary as fallback. */
export const DEFAULT_COLOR = "var(--color-accent-line, var(--button-primary-default-bg, var(--color-brand-primary)))";
/** Track (unfilled part): a subtle neutral that stays visible on page AND card surfaces in every theme. */
export const DEFAULT_TRACK_COLOR = "var(--color-border-subtle)";
/** Line bar thickness when neither `height` nor `size` is given (md). */
export const DEFAULT_HEIGHT = "0.5rem";
export const DEFAULT_WIDTH = "100%";
export const DEFAULT_ARIA_LABEL = "Progress";
export const DEFAULT_TYPE = "line";
export const DEFAULT_SIZE: ProgressBarSize = "lg";

export const SIZE_DIMENSIONS: Record<ProgressBarSize, number> = {
  xs: 32,
  sm: 45,
  md: 70,
  lg: 90,
};

/** Line bar thickness per `size` (the circle uses SIZE_DIMENSIONS). */
export const LINE_HEIGHTS: Record<ProgressBarSize, string> = {
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
};
