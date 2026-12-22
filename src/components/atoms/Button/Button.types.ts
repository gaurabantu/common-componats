import React from "react";
import type { IconSource } from "../Icon";

// Defines overrides for specific styling parts
export interface ClassOverrides {
  variant?: string;
  size?: string;
  border?: string;
  background?: string;
  text?: string;
  radius?: string;
  [key: string]: string | undefined;
}

/** Corner scale shared by Button, ButtonGroup, SplitButton, Input and InputSearch. `"6"` = `"xl"` (12px). */
export type ButtonRounded = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "xl" | "pill" | "circle";

type ButtonBaseProps = {
  variant?:
    | "default"
    | "primary"
    | "secondary"
    | "outlinePrimary"
    | "outlineSecondary"
    | "success"
    | "danger"
    | "warning"
    | "link"
    | "ghost"
    /**
     * Neutral tonal button: muted fill (`--button-soft-bg`, the theme's `--color-fill-muted`), no
     * visible border, primary text. Quieter than `secondary`, more present than `ghost` — e.g.
     * toolbar "Add" / "Filter" actions. Joins ButtonGroup / SplitButton as a solid segment (gets the
     * `--button-group-divider` seam).
     */
    | "soft";

  variantClass?: string; // full variant class override
  /** §20: default `lg` (2.5rem) — primary screen CTAs; `md` = 2.25rem outlined secondaries */
  size?: "xxs" | "xs" | "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  classOverrides?: ClassOverrides;
  borderColor?: string;
  backgroundColor?: string;
  textColor?: string;
  /** Gradient background for the button surface. */
  gradient?: string;
  /** Optional hover gradient override. Falls back to `gradient`. */
  gradientHover?: string;
  /** Optional active gradient override. Falls back to `gradientHover` or `gradient`. */
  gradientActive?: string;
  textSize?: "sm" | "md" | "lg";
  icon?: IconSource;  // URL, import, inline SVG, or React element
  iconPosition?: "left" | "right"; // Default: left
  iconWidth?: number | string; // Default is size-tier based
  iconHeight?: number | string; // Default is size-tier based
  iconColor?: string;
  iconGap?: number; // Used for SVG icons (gap between icon & text)
  fullWidth?: boolean;
  /** Disabled state (also applies when href is set) */
  disabled?: boolean;
  /** Alias of fullWidth (common API) */
  block?: boolean;
  /**
   * Shows a spinner (in the icon slot when there is an icon) and blocks activation.
   * The element stays focusable: `aria-disabled="true"` + `aria-busy="true"` instead of native
   * `disabled`, so keyboard focus is not lost. Pass `disabled` too for a native disabled control.
   */
  loading?: boolean;
  /**
   * Text announced while `loading` (visually hidden, linked by `aria-describedby`, so the
   * accessible name stays the label). @default "Loading"
   */
  loadingText?: string;
  ariaLabel?: string;
  className?: string;
  enableWhen?: any;
  preserveIconColor?: boolean;
  /**
   * Drop the design-system surface (variant, size tier, radius, centring) and let `className`
   * style the element entirely. Keeps Button behaviour: ref, a11y name, loading / disabled
   * handling and focus ring (no ripple: its wrapper span would break the caller's layout). For controls that are not "buttons" visually — menu rows,
   * tab strips, list rows, tiny corner badges, stepper arms. `variant` / `size` are ignored.
   * @default false
   */
  unstyled?: boolean;
  /** Press ripple on pointer down. Off when loading or disabled. @default true */
  ripple?: boolean;
  /**
   * Show only the icon (square, tier height) and expand to icon + label on hover
   * or keyboard focus; collapses again when the pointer / focus leaves.
   * Needs both `icon` and a text label (children). The label stays in the DOM,
   * so screen readers always announce it. @default false
   */
  expandOnHover?: boolean;

  /**
   * Corner radius (`btn-rounded-*` → radius tokens): `"0"` none · `"1"` 2px · `"2"` 3px · `"3"` 4px ·
   * `"4"` 6px · `"5"` 8px · `"6"` / `"xl"` 12px (`--radius-xl`; the two are aliases) · `"pill"` ·
   * `"circle"`. Omitted = `--radius-md` (6px).
   */
  rounded?: ButtonRounded;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "color" | "type"> & {
    href: string;
  };

/** When omitted or "default", uses primary. Custom colors override variant when provided. */
export type ButtonProps = ButtonAsButton | ButtonAsLink;
