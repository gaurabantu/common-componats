import type { HTMLAttributes, ReactNode } from "react";

/** Control height tier. `sm` = 36px segments, `md` = 40px segments (44px on coarse pointers). */
export type SegmentedControlSize = "sm" | "md";

/**
 * Label weight of the **selected** segment. Unselected segments use `min(medium, weight)`, so
 * `regular` renders every label at 400, `medium` every label at 500, and `semibold` (default)
 * keeps today's 500 / 600 split.
 */
export type SegmentedControlWeight = "regular" | "medium" | "semibold";

/**
 * Track corner radius. Segments and the sliding indicator follow it concentrically
 * (track radius minus the track padding):
 * `md` → track `--radius-md`, segments `--radius-md` − pad · `lg` (default) → track `--radius-lg`,
 * segments `--radius-md` · `pill` → `--radius-pill` throughout.
 */
export type SegmentedControlRadius = "md" | "lg" | "pill";

export interface SegmentedControlOption {
  /** Unique value reported by `onValueChange`. */
  value: string;
  /**
   * Visible label — the radio's accessible name when it is a string / number.
   * For icon-only options pass the icon here (or `null` with `icon`) and set `ariaLabel`.
   */
  label: ReactNode;
  /**
   * Accessible name of the radio. **Required** when `label` is not a string or number
   * (icon-only option); a development warning fires when it is missing. Overrides the label when set.
   */
  ariaLabel?: string;
  /** Optional leading icon — rendered decoratively (`aria-hidden`). */
  icon?: ReactNode;
  /** Skipped by arrow keys and not selectable. */
  disabled?: boolean;
}

export interface SegmentedControlProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "role" | "aria-label"> {
  /** The choices, in visual order. */
  options: SegmentedControlOption[];
  /** Selected value (controlled). */
  value?: string;
  /** Initial value when uncontrolled. When omitted nothing is selected until the user picks. */
  defaultValue?: string;
  /** Fires with the newly selected value (never for a re-click on the current value). */
  onValueChange?: (value: string) => void;
  /** @default "md" */
  size?: SegmentedControlSize;
  /** Selected-label weight (see `SegmentedControlWeight`). @default "semibold" */
  weight?: SegmentedControlWeight;
  /** Track corner radius; the indicator follows it (see `SegmentedControlRadius`). @default "lg" */
  radius?: SegmentedControlRadius;
  /** Stretch to the container width; every segment gets an equal share. */
  fullWidth?: boolean;
  /** Accessible name of the radiogroup — required (there is no visible group label). */
  ariaLabel: string;
  /** Disable the whole control. */
  disabled?: boolean;
}
