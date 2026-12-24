import type { IconBoxShape, IconBoxSize, IconBoxTone } from "./IconBox.types";

export const ICON_BOX_DEFAULTS: {
  tone: IconBoxTone;
  size: IconBoxSize;
  shape: IconBoxShape;
  bordered: boolean;
} = {
  tone: "neutral",
  size: "md",
  shape: "rounded",
  bordered: true,
};

export const ICON_BOX_TONES: readonly IconBoxTone[] = [
  "neutral",
  "strong",
  "outline",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
] as const;

export const ICON_BOX_SIZES: readonly IconBoxSize[] = ["sm", "md", "lg", "xl"] as const;

/** Icon size for a numeric box: about 45%, on an even px so it centres cleanly (40 → 18, 48 → 22). */
export const iconSizeFor = (box: number): number => Math.round((box * 0.45) / 2) * 2;
