"use client";

import React, { useCallback, useId, useMemo, useState } from "react";
import type { SwitchProps } from "./Switch.types";
import "./Switch.css";

function cls(...parts: (string | false | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

const COLORS = {
  trackOff: "var(--switch-off-bg, var(--color-mist-80))",
  trackOn: "var(--switch-on-bg, var(--color-theme-primary, var(--color-brand-primary)))",
  thumb: "var(--color-bg-surface)",
  thumbOn: "var(--switch-on-thumb, var(--color-bg-surface))",
  border: "var(--switch-off-border-color, var(--color-border-default))",
  borderOn: "var(--switch-on-border-color, transparent)",
  text: "var(--color-text-primary)",
  textMuted: "var(--color-text-secondary)",
} as const;

const SIZE_STYLES = {
  sm: {
    track: { width: 34, height: 20, padding: 2, thumb: 16 },
    hitPadding: 6,
  },
  md: {
    track: { width: 40, height: 22, padding: 2, thumb: 18 },
    hitPadding: 8,
  },
} as const;

/**
 * Toggle switch — boolean on/off control.
 *
 * Follows the [ARIA switch pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/)
 * (same semantics as Radix UI Switch / MUI Switch): `role="switch"`, `aria-checked`,
 * native `<button>` activation (pointer + Space/Enter), visible focus ring.
 */
const SwitchBase = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  id: idProp,
  name,
  value = "on",
  uncheckedValue = "off",
  label,
  labelPosition = "end",
  "aria-label": ariaLabel,
  className,
  switchClassName,
  size = "md",
  hideLabel = false,
  onClick,
  style: styleProp,
  ...nativeProps
}, ref) {
  const reactId = useId();
  const switchId = idProp ?? `switch-${reactId.replace(/:/g, "")}`;
  const labelId = `${switchId}-label`;

  const isControlled = checkedProp !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = isControlled ? Boolean(checkedProp) : internalChecked;

  const setChecked = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalChecked(next);
      }
      onCheckedChange?.(next);
    },
    [isControlled, onCheckedChange],
  );

  const toggle = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (disabled || e.defaultPrevented) return;
      setChecked(!checked);
    },
    [checked, disabled, onClick, setChecked],
  );

  const s = SIZE_STYLES[size];
  const { width: tw, height: th, padding: pad, thumb: thumbSize } = s.track;
  const thumbTravel = tw - thumbSize - pad * 2;
  const thumbX = checked ? thumbTravel : 0;

  const hasVisibleLabel = label != null && label !== false;

  const trackStyle = useMemo(
    (): React.CSSProperties => ({
      position: "relative",
      width: tw,
      height: th,
      borderRadius: 9999,
      backgroundColor: checked ? COLORS.trackOn : COLORS.trackOff,
      border: `1px solid ${checked ? COLORS.borderOn : COLORS.border}`,
      transition: "background-color 160ms ease, border-color 160ms ease",
      flexShrink: 0,
    }),
    [checked, th, tw],
  );

  const thumbStyle = useMemo(
    (): React.CSSProperties => ({
      position: "absolute",
      left: pad,
      top: pad,
      width: thumbSize,
      height: thumbSize,
      borderRadius: "50%",
      backgroundColor: checked ? COLORS.thumbOn : COLORS.thumb,
      boxShadow: "var(--shadow-thumb, 0 1px 3px rgba(0, 0, 0, 0.2))",
      transform: `translateX(${thumbX}px)`,
      transition: "transform 160ms ease",
    }),
    [checked, pad, thumbSize, thumbX],
  );

  const buttonStyle = useMemo(
    (): React.CSSProperties => ({
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: s.hitPadding,
      margin: 0,
      minWidth: tw + s.hitPadding * 2,
      minHeight: th + s.hitPadding * 2,
      border: "none",
      background: "transparent",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? "var(--control-disabled-opacity, 0.55)" : 1,
      borderRadius: "var(--radius-lg, 8px)",
      boxSizing: "border-box",
    }),
    [disabled, s.hitPadding, th, tw],
  );

  const labelStyle: React.CSSProperties = hideLabel ? {} : {
    color: disabled ? COLORS.textMuted : COLORS.text,
    fontSize: "var(--text-body-size, 16px)",
    lineHeight: 1.5,
    userSelect: "none",
    cursor: disabled ? "not-allowed" : "pointer",
  };

  const switchEl = (
    <button
      {...nativeProps}
      ref={ref}
      type="button"
      id={switchId}
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      aria-label={hasVisibleLabel ? undefined : ariaLabel ?? "Toggle"}
      className={cls("ucs-switch__control", switchClassName)}
      style={styleProp ? { ...buttonStyle, ...styleProp } : buttonStyle}
      onClick={toggle}
      data-state={checked ? "checked" : "unchecked"}
      data-disabled={disabled ? "" : undefined}
    >
      <span aria-hidden style={trackStyle}>
        <span style={thumbStyle} />
      </span>
    </button>
  );

  const labelEl =
    hasVisibleLabel ? (
      <label
        id={labelId}
        htmlFor={switchId}
        style={labelStyle}
        className={hideLabel ? "ucs-switch__label ucs-switch__label--hidden" : "ucs-switch__label"}
      >
        {label}
      </label>
    ) : null;

  const rowStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--space-2, 8px)",
    maxWidth: "100%",
  };

  return (
    <div className={cls("ucs-switch", className)} style={rowStyle} data-hide-label={hideLabel ? "true" : undefined}>
      {name ? (
        <input type="hidden" name={name} value={checked ? value : uncheckedValue} readOnly aria-hidden />
      ) : null}
      {hasVisibleLabel && labelPosition === "start" ? labelEl : null}
      {switchEl}
      {hasVisibleLabel && labelPosition === "end" ? labelEl : null}
    </div>
  );
});

SwitchBase.displayName = "Switch";

const Switch = React.memo(SwitchBase);
Switch.displayName = "Switch";

export default Switch;
export type { SwitchProps, SwitchSize } from "./Switch.types";
