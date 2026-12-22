import type {
  SegmentedControlRadius,
  SegmentedControlSize,
  SegmentedControlWeight,
} from "./SegmentedControl.types";

export const SEGMENTED_CONTROL_DEFAULTS: {
  size: SegmentedControlSize;
  fullWidth: boolean;
  weight: SegmentedControlWeight;
  radius: SegmentedControlRadius;
} = {
  size: "md",
  fullWidth: false,
  weight: "semibold",
  radius: "lg",
};

export const SEGMENTED_CONTROL_WEIGHTS: readonly SegmentedControlWeight[] = ["regular", "medium", "semibold"] as const;

export const SEGMENTED_CONTROL_RADII: readonly SegmentedControlRadius[] = ["md", "lg", "pill"] as const;

export const SEGMENTED_CONTROL_SIZES: readonly SegmentedControlSize[] = ["sm", "md"] as const;

/** Keys that move (and select) within the group. Horizontal arrows flip in RTL. */
export const SEGMENTED_NEXT_KEYS = ["ArrowRight", "ArrowDown"] as const;
export const SEGMENTED_PREV_KEYS = ["ArrowLeft", "ArrowUp"] as const;
