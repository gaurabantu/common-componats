import type { HTMLAttributes, ReactNode } from "react";

/**
 * Visual weight of the box.
 * - `neutral` — muted fill, primary icon (default; list rows, secondary tiles)
 * - `strong` — follows the primary filled CTA (Noir on classic, theme colour on green/custom)
 * - `outline` — surface fill with a structural border
 * - semantic tones tint the box with the matching accent family
 */
export type IconBoxTone =
  | "neutral"
  | "strong"
  | "outline"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

/** `sm` 28px · `md` 36px · `lg` 44px · `xl` 56px */
export type IconBoxSize = "sm" | "md" | "lg" | "xl";

export type IconBoxShape = "rounded" | "circle" | "square";

export interface IconBoxProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Icon element (inline SVG, `<Icon />`, emoji, or initials). */
  children: ReactNode;
  tone?: IconBoxTone;
  /** A preset, or the box size in px (e.g. `40`, `48`); the icon then scales to about 45% of it. */
  size?: IconBoxSize | number;
  shape?: IconBoxShape;
  /**
   * Draw the 1px structural border. Default `true` (today's look). Set `false` for a
   * borderless tile (fill only); the box keeps its size because the border is made
   * transparent rather than removed. In `forced-colors` mode the system draws the edge.
   */
  bordered?: boolean;
  /**
   * Accessible name. When set the box is announced as an image (`role="img"`);
   * when omitted it is decorative (`aria-hidden`) — pair with visible text.
   */
  label?: string;
}
