"use client";

import React from "react";
import { ICON_BOX_DEFAULTS, iconSizeFor } from "./IconBox.config";
import type { IconBoxProps } from "./IconBox.types";
import "./IconBox.css";

/**
 * IconBox — fixed-size container that gives a leading icon a consistent footprint
 * (list rows, option tiles, stat cards, empty states). Decorative unless `label` is set.
 */
const IconBox = React.memo(function IconBox({
  children,
  tone = ICON_BOX_DEFAULTS.tone,
  size = ICON_BOX_DEFAULTS.size,
  shape = ICON_BOX_DEFAULTS.shape,
  bordered = ICON_BOX_DEFAULTS.bordered,
  label,
  className,
  style,
  ...rest
}: IconBoxProps) {
  const isCustom = typeof size === "number";
  return (
    <span
      className={["ds-icon-box", className].filter(Boolean).join(" ")}
      data-tone={tone}
      data-size={isCustom ? "custom" : size}
      data-shape={shape}
      data-bordered={bordered ? undefined : "false"}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={
        isCustom
          ? ({ "--icon-box-size": `${size}px`, "--icon-box-icon": `${iconSizeFor(size)}px`, ...style } as React.CSSProperties)
          : style
      }
      {...rest}
    >
      {children}
    </span>
  );
});

export default IconBox;
export type { IconBoxProps, IconBoxTone, IconBoxSize, IconBoxShape } from "./IconBox.types";
