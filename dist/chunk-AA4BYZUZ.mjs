/* ucs:component-css */
import "./styles/components/molecules/SplitButton/SplitButton.css";
import {
  ButtonGroup
} from "./chunk-72KZ6LJH.mjs";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger
} from "./chunk-U5Y5C6E5.mjs";
import {
  BUTTON_GROUP_SEGMENT_CLASS,
  Button_default
} from "./chunk-RMKIMNBF.mjs";

// src/components/molecules/SplitButton/index.tsx
import React from "react";

// src/components/molecules/SplitButton/SplitButton.config.ts
var SPLIT_BUTTON_DEFAULTS = {
  variant: "primary",
  // Same default tier as `Button` (§20: `lg` = primary screen CTA).
  size: "lg",
  // Chevron sits at the right edge, so align the menu's right edge with it.
  menuPlacement: "bottom-end",
  // Never submit an enclosing form by accident.
  type: "button",
  disabled: false,
  loading: false
};

// src/components/molecules/SplitButton/index.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function cls(...parts) {
  return parts.filter(Boolean).join(" ");
}
var CHEVRON_DOWN = /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: "M6 9l6 6 6-6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) });
var SplitButtonImpl = React.forwardRef(function SplitButton({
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
}, ref) {
  const groupLabel = ariaLabelProp != null ? ariaLabelProp : rest["aria-labelledby"] == null && typeof label === "string" ? label : void 0;
  return /* @__PURE__ */ jsxs(
    ButtonGroup,
    {
      ...rest,
      ref,
      "aria-label": groupLabel,
      attached: true,
      orientation: "horizontal",
      variant,
      size,
      rounded,
      disabled,
      className: cls("ds-split-button", className),
      children: [
        /* @__PURE__ */ jsx(
          Button_default,
          {
            type,
            variant,
            size,
            rounded,
            icon,
            disabled,
            loading,
            loadingText,
            onClick,
            className: "ds-split-button__action",
            children: label
          }
        ),
        /* @__PURE__ */ jsxs(Menu, { open: menuOpen, defaultOpen: defaultMenuOpen, onOpenChange: onMenuOpenChange, children: [
          /* @__PURE__ */ jsx(MenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx(
            Button_default,
            {
              variant,
              size,
              rounded,
              icon: menuIcon != null ? menuIcon : CHEVRON_DOWN,
              ariaLabel: menuAriaLabel,
              disabled,
              className: cls(BUTTON_GROUP_SEGMENT_CLASS, "ds-split-button__menu-trigger")
            }
          ) }),
          /* @__PURE__ */ jsxs(MenuContent, { placement: menuPlacement, children: [
            items == null ? void 0 : items.map((item) => /* @__PURE__ */ jsx(
              MenuItem,
              {
                icon: item.icon,
                description: item.description,
                variant: item.variant,
                disabled: item.disabled,
                textValue: item.textValue,
                onSelect: item.onSelect,
                children: item.label
              },
              item.id
            )),
            children
          ] })
        ] })
      ]
    }
  );
});
SplitButtonImpl.displayName = "SplitButton";
var SplitButton2 = React.memo(SplitButtonImpl);
SplitButton2.displayName = "SplitButton";
var SplitButton_default = SplitButton2;

export {
  SplitButton2 as SplitButton,
  SplitButton_default
};
//# sourceMappingURL=chunk-AA4BYZUZ.mjs.map