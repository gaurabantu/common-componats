import type {
  SplitButtonMenuPlacement,
  SplitButtonSize,
  SplitButtonVariant,
} from "./SplitButton.types";

export const SPLIT_BUTTON_DEFAULTS: {
  variant: SplitButtonVariant;
  size: SplitButtonSize;
  menuPlacement: SplitButtonMenuPlacement;
  type: "button" | "submit" | "reset";
  disabled: boolean;
  loading: boolean;
} = {
  variant: "primary",
  // Same default tier as `Button` (§20: `lg` = primary screen CTA).
  size: "lg",
  // Chevron sits at the right edge, so align the menu's right edge with it.
  menuPlacement: "bottom-end",
  // Never submit an enclosing form by accident.
  type: "button",
  disabled: false,
  loading: false,
};

export const SPLIT_BUTTON_VARIANTS: readonly SplitButtonVariant[] = [
  "primary",
  "secondary",
  "outlinePrimary",
  "outlineSecondary",
  "success",
  "danger",
  "warning",
  "ghost",
  "soft",
] as const;

export const SPLIT_BUTTON_SIZES: readonly SplitButtonSize[] = ["xxs", "xs", "sm", "md", "lg"] as const;

export const SPLIT_BUTTON_MENU_PLACEMENTS: readonly SplitButtonMenuPlacement[] = [
  "bottom-start",
  "bottom-end",
  "top-start",
  "top-end",
] as const;
