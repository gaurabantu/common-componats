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
