import { defaultMaxLength } from "./TextInput.config";
import { TextInputProps, ValidationType } from "./TextInput.types";

export function getDefaultMaxLength(validation: ValidationType): number {
  return defaultMaxLength[validation] ?? 255;
}

/** Shell corner: an explicit `rounded` wins; omitted = the theme's field corner, else `fallback`. */
export function fieldCorner(
  rounded: TextInputProps["rounded"] | undefined,
  fallback: NonNullable<TextInputProps["rounded"]>,
): string | 0 {
  return rounded === undefined ? `var(--field-radius, ${roundedToCssCorner(fallback)})` : roundedToCssCorner(rounded);
}

/** Same resolver as field shell — use so trailing rails (e.g. search action) match `TextInput rounded`. */
export function roundedToCssCorner(
  rounded: TextInputProps["rounded"] | undefined,
): string | 0 {
  const r = rounded ?? "3";
  if (r === "0") return 0;
  if (r === "1") return "var(--radius-xs, 2px)";
  if (r === "2") return "var(--radius-sm, 3px)";
  if (r === "3") return "var(--radius-base, 4px)";
  if (r === "4") return "var(--radius-md, 6px)";
  if (r === "5") return "var(--radius-lg, 8px)";
  if (r === "6" || r === "xl") return "var(--radius-xl, 12px)";
  return "9999px";
}