"use client";

import React from "react";
import Button from "../../atoms/Button";
import { ButtonGroup } from "../ButtonGroup";
import { BUTTON_GROUP_SEGMENT_CLASS } from "../ButtonGroup/ButtonGroup.context";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "../Menu";
import { SPLIT_BUTTON_DEFAULTS } from "./SplitButton.config";
import type { SplitButtonProps } from "./SplitButton.types";
import "./SplitButton.css";

function cls(...parts: (string | false | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/** Default chevron (decorative; the trigger is named by `menuAriaLabel`). */
const CHEVRON_DOWN = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * SplitButton — a primary action and a chevron that opens a menu of related actions, joined into
 * one pill (shared fill, outer corners rounded, 1px divider on solid variants). Built from
 * `ButtonGroup` (attached) + `Button` + `Menu` (APG menu button: click / Enter / Space / ArrowDown
 * open on the first row, ArrowUp on the last; Escape closes and returns focus to the chevron).
 */
const SplitButtonImpl = React.forwardRef<HTMLDivElement, SplitButtonProps>(function SplitButton(
  {
    label,
    icon,
    onClick,
    type = SPLIT_BUTTON_DEFAULTS.type,
    variant = SPLIT_BUTTON_DEFAULTS.variant,
    size = SPLIT_BUTTON_DEFAULTS.size,
    rounded,
    disabled = SPLIT_BUTTON_DEFAULTS.disabled,
    loading = SPLIT_BUTTON_DEFAULTS.loading,
    loadingText,
    menuAriaLabel,
    menuIcon,
    menuPlacement = SPLIT_BUTTON_DEFAULTS.menuPlacement,
    items,
    children,
    menuOpen,
    defaultMenuOpen,
    onMenuOpenChange,
    className,
    "aria-label": ariaLabelProp,
    ...rest
  },
  ref,
) {
  // Name the group after the primary action unless the caller labels it (aria-label / -labelledby).
  const groupLabel =
    ariaLabelProp ?? (rest["aria-labelledby"] == null && typeof label === "string" ? label : undefined);

  return (
    <ButtonGroup
      {...rest}
      ref={ref}
      aria-label={groupLabel}
      attached
      orientation="horizontal"
      variant={variant}
      size={size}
      rounded={rounded}
      disabled={disabled}
      className={cls("ds-split-button", className)}
    >
      <Button
        type={type}
        variant={variant}
        size={size}
        rounded={rounded}
        icon={icon}
        disabled={disabled}
        loading={loading}
        loadingText={loadingText}
        onClick={onClick}
        className="ds-split-button__action"
      >
        {label}
      </Button>
      <Menu open={menuOpen} defaultOpen={defaultMenuOpen} onOpenChange={onMenuOpenChange}>
        <MenuTrigger asChild>
          <Button
            variant={variant}
            size={size}
            rounded={rounded}
            icon={menuIcon ?? CHEVRON_DOWN}
            ariaLabel={menuAriaLabel}
            disabled={disabled}
            // Segment class set up front (SSR-correct); Button also self-detects it in the group.
            className={cls(BUTTON_GROUP_SEGMENT_CLASS, "ds-split-button__menu-trigger")}
          />
        </MenuTrigger>
        <MenuContent placement={menuPlacement}>
          {items?.map((item) => (
            <MenuItem
              key={item.id}
              icon={item.icon}
              description={item.description}
              variant={item.variant}
              disabled={item.disabled}
              textValue={item.textValue}
              onSelect={item.onSelect}
            >
              {item.label}
            </MenuItem>
          ))}
          {children}
        </MenuContent>
      </Menu>
    </ButtonGroup>
  );
});
SplitButtonImpl.displayName = "SplitButton";

export const SplitButton = React.memo(SplitButtonImpl);
SplitButton.displayName = "SplitButton";

export default SplitButton;

export type {
  SplitButtonProps,
  SplitButtonItem,
  SplitButtonVariant,
  SplitButtonSize,
  SplitButtonRounded,
  SplitButtonMenuPlacement,
} from "./SplitButton.types";
