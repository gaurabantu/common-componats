import type { HTMLAttributes, MouseEvent, ReactNode } from "react";
import type { ButtonSize, ButtonVariant } from "../../atoms/Button/Button.config";
import type { IconSource } from "../../atoms/Icon";
import type { ButtonGroupRounded } from "../ButtonGroup/ButtonGroup.types";
import type { MenuItemVariant, MenuPlacement, MenuSelectEvent } from "../Menu/Menu.types";

/**
 * Surface of both segments. Solid variants (`primary`, `secondary`, `success`, `danger`, `warning`,
 * `soft`) get a 1px `--button-group-divider` line between the halves; outline / ghost keep the border seam.
 * `link` / `default` are excluded (a link has no surface to split; `default` is an alias of `primary`).
 */
export type SplitButtonVariant = Exclude<ButtonVariant, "link" | "default">;

/** Size tier of both segments (same union as `Button.size`). */
export type SplitButtonSize = ButtonSize;

/** Outer-corner radius (same union as `Button.rounded`). */
export type SplitButtonRounded = ButtonGroupRounded;

/** Menu placement relative to the whole split button. */
export type SplitButtonMenuPlacement = MenuPlacement;

/** One row of the secondary-actions menu (rendered as a `MenuItem`). */
export interface SplitButtonItem {
  /** Stable React key. */
  id: string;
  /** Row label (part of the item's accessible name). */
  label: ReactNode;
  /** Leading decorative icon. */
  icon?: ReactNode;
  /** Secondary line under the label (part of the accessible name). */
  description?: ReactNode;
  /** Fired on click / Enter / Space; the menu then closes (call `preventDefault()` to keep it open). */
  onSelect?: (event: MenuSelectEvent) => void;
  /** `danger` = destructive row. @default "default" */
  variant?: MenuItemVariant;
  /** `aria-disabled`; skipped by arrow keys, never fires `onSelect`. */
  disabled?: boolean;
  /** Typeahead text when `label` is not plain text. */
  textValue?: string;
}

export interface SplitButtonProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onClick" | "role"> {
  /** Primary action label (visible text; also the default `aria-label` of the group when a string). */
  label: ReactNode;
  /** Leading icon of the primary segment. */
  icon?: IconSource;
  /** Primary action. Fires only from the primary segment, never from the menu chevron. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Native `type` of the primary segment. @default "button" */
  type?: "button" | "submit" | "reset";
  /** @default "primary" */
  variant?: SplitButtonVariant;
  /** Size tier of BOTH segments (the chevron always matches the primary's height). @default "lg" (same as `Button`) */
  size?: SplitButtonSize;
  /**
   * Outer-corner radius of the pill (inner corners stay 0). Same union as `Button.rounded`
   * (`"6"` / `"xl"` = 12px); `"circle"` joins as `"pill"`. @default Button default (`--radius-md`)
   */
  rounded?: SplitButtonRounded;
  /** Disables both segments (native `disabled`) and marks the group `aria-disabled`. @default false */
  disabled?: boolean;
  /**
   * Spinner on the primary segment; it stays focusable but cannot be activated. The menu chevron
   * stays usable. @default false
   */
  loading?: boolean;
  /** Announced while `loading` (see `Button.loadingText`). @default "Loading" */
  loadingText?: string;
  /** Accessible name of the menu chevron (icon-only), e.g. "More add options". Required. */
  menuAriaLabel: string;
  /** Icon of the menu chevron. @default a chevron-down glyph */
  menuIcon?: IconSource;
  /** @default "bottom-end" (menu right edge aligned with the chevron) */
  menuPlacement?: SplitButtonMenuPlacement;
  /** Menu rows. Rendered before `children` when both are given. */
  items?: SplitButtonItem[];
  /**
   * Custom menu body (any `Menu` parts: `MenuItem`, `MenuGroup`, `MenuSeparator`,
   * `MenuCheckboxItem`, …). Rendered after `items`.
   */
  children?: ReactNode;
  /** Controlled menu open state. */
  menuOpen?: boolean;
  /** @default false */
  defaultMenuOpen?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
}
