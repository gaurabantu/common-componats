import {
  FontSize,
  FontWeight,
  LetterSpacing,
  LineHeight,
  TextAlign,
  TextColor,
  TextDecoration,
  TextTag,
  TextTransform,
  TextVariant,
} from "./TextView.types";

export const variantClassMap: Record<TextVariant, string> = {
  h1: "tv-h1",
  h2: "tv-h2",
  h3: "tv-h3",
  h4: "tv-h4",
  body: "tv-body",
  secondary: "tv-secondary",
  small: "tv-small",
  micro: "tv-micro",
};

/** Same as variant for fontSize override (design token scale). */
export const fontSizeClassMap: Record<FontSize, string> = {
  h1: "tv-h1",
  h2: "tv-h2",
  h3: "tv-h3",
  h4: "tv-h4",
  body: "tv-body",
  secondary: "tv-secondary",
  small: "tv-small",
  micro: "tv-micro",
};

export const fontWeightClassMap: Record<FontWeight, string> = {
  normal: "tv-weight-normal",
  medium: "tv-weight-medium",
  semibold: "tv-weight-semibold",
  bold: "tv-weight-bold",
  extrabold: "tv-weight-extrabold",
};

export const lineHeightClassMap: Record<LineHeight, string> = {
  none: "tv-leading-none",
  tight: "tv-leading-tight",
  snug: "tv-leading-snug",
  normal: "tv-leading-normal",
  relaxed: "tv-leading-relaxed",
  loose: "tv-leading-loose",
};

export const letterSpacingClassMap: Record<LetterSpacing, string> = {
  tighter: "tv-tracking-tighter",
  tight: "tv-tracking-tight",
  normal: "tv-tracking-normal",
  wide: "tv-tracking-wide",
  wider: "tv-tracking-wider",
  widest: "tv-tracking-widest",
};

export const defaultTagByVariant: Record<TextVariant, TextTag> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  body: "span",
  secondary: "span",
  small: "small",
  micro: "small",
};

export const colorClassMap: Record<TextColor, string> = {
  primary: "tv-color-primary",
  secondary: "tv-color-secondary",
  hint: "tv-color-secondary",
  disabled: "tv-color-secondary",
  success: "tv-color-success",
  warning: "tv-color-warning",
  error: "tv-color-error",
  inherit: "",
};

export const alignClassMap: Record<TextAlign, string> = {
  left: "tv-align-start",
  center: "tv-align-center",
  right: "tv-align-end",
  justify: "tv-align-justify",
};

export const transformClassMap: Record<TextTransform, string> = {
  none: "tv-case-none",
  uppercase: "tv-case-upper",
  lowercase: "tv-case-lower",
  capitalize: "tv-case-capitalize",
};

export const decorationClassMap: Record<TextDecoration, string> = {
  none: "tv-decoration-none",
  underline: "tv-decoration-underline",
  "line-through": "tv-decoration-line-through",
};
