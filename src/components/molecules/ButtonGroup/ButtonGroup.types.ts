import type { HTMLAttributes, ReactNode } from "react";
import type { ButtonSize, ButtonVariant } from "../../atoms/Button/Button.config";
import type { ButtonProps } from "../../atoms/Button/Button.types";

export type ButtonGroupOrientation = "horizontal" | "vertical";
/** Size tier cascaded to child `Button`s (same union as `Button.size`). */
export type ButtonGroupSize = ButtonSize;
/** Variant cascaded to child `Button`s (same union as `Button.variant`). */
export type ButtonGroupVariant = ButtonVariant;
/** Corner radius cascaded to child `Button`s (same union as `Button.rounded`). */
export type ButtonGroupRounded = NonNullable<ButtonProps["rounded"]>;

export interface ButtonGroupContextValue {
  orientation: ButtonGroupOrientation;
  /** Joined borders / radii. */
  attached?: boolean;
  /** Effective size for children (own prop, else inherited from a parent group). */
  size?: ButtonGroupSize;
  /** Effective variant for children (own prop, else inherited from a parent group). */
  variant?: ButtonGroupVariant;
  /** Effective disabled state (own prop OR a parent group's). */
  disabled?: boolean;
  /** Effective corner radius for children (own prop, else inherited from a parent group). */
  rounded?: ButtonGroupRounded;
}

export interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
  children: ReactNode;
  /**
   * Layout of grouped controls.
   * @default "horizontal"
   */
  orientation?: ButtonGroupOrientation;
  /**
   * Join adjacent buttons (shared borders, outer corners rounded only). `false` lays them out
   * with a gap and keeps each button's own radius.
   * @default true
   */
  attached?: boolean;
  /** Size applied to every direct `Button` child that does not set its own `size`. */
  size?: ButtonGroupSize;
  /** Variant applied to every direct `Button` child that does not set its own `variant`. */
  variant?: ButtonGroupVariant;
  /**
   * Corner radius applied to every `Button` segment that does not set its own `rounded`. When
   * `attached`, only the OUTER corners take it (inner corners stay 0); each outer corner follows
   * the radius of the segment it belongs to, so a segment's own `rounded` also works.
   * `"6"` / `"xl"` = 12px (`--radius-xl`). `"circle"` is drawn as `"pill"` on a joined group.
   * Omitted = Button default (`--radius-md`).
   */
  rounded?: ButtonGroupRounded;
  /**
   * Disable every direct `Button` child that does not set its own `disabled`
   * (child props win). Also sets `aria-disabled` on the group.
   * @default false
   */
  disabled?: boolean;
  /**
   * Stretch the group to its container; buttons share the width equally.
   * @default false
   */
  fullWidth?: boolean;
}

export interface ButtonGroupSeparatorProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
  /**
   * Visual axis of the divider line.
   * Defaults to `vertical` when the parent group is horizontal, and `horizontal` when vertical.
   */
  orientation?: ButtonGroupOrientation;
}

export interface ButtonGroupTextProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  /**
   * Merge props into a single child element (e.g. `<Label />`) instead of rendering a `<span>`.
   */
  asChild?: boolean;
}
