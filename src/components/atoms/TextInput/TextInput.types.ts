import type * as React from "react";
import type { IconSource } from "../Icon";
export type ValidationType =
  | "none"
  | "name"
  | "email"
  | "mobile"
  | "businessPID"
  | "businessAID"
  | "businessTAN"
  | "acknowledgementNumber"
  | "businessPassport"
  | "businessTIN"
  | "alphanumeric"
  | "numeric"
  | "pincode"
  | "custom"
  | "headerSearch"
  | "stdCode"     
  | "landline"
  | "entityName";   

export type MaskFrom = "start" | "end";

export type MaskOptions = Partial<{
  maskChar: string;
  maskFrom: MaskFrom;
  maskPattern: number[];
}>;

type NativeInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "type" | "maxLength" | "id" | "size" | "pattern" | "prefix" | "suffix"
>;

/** Ant Design–style: outlined (default) | filled | borderless | underlined */
export type InputVariant = "outlined" | "filled" | "borderless" | "underlined";

/** Explicit validation/status display: error | warning | success */
export type InputStatus = "error" | "warning" | "success";

export interface TextInputProps extends NativeInputProps {
  id?: string;
  label?: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
  validation?: ValidationType;
  required?: boolean;
  /**
   * Controlled value. Omit it (leave `undefined`) for uncontrolled use — the input then keeps its
   * own state, starting from `defaultValue`.
   */
  value?: string;
  /**
   * Initial value for uncontrolled use (when `value` is `undefined`), e.g. edit-in-place cells
   * that start from a preset value. Ignored when `value` is set.
   */
  defaultValue?: string;
  onChange?: (value: string) => void;
  onErrorChange?: (error: string | null) => void;
  onVerifiedChange?: (verified: boolean) => void;
  errorMessage?: string;
  maxLength?: number;
  /** Ant Design–style size: sm (24px) | md (32px) | lg (40px) */
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  disabled?: boolean;
  borderColorClass?: string;
  /** Class on the outer wrapper (label + field + footer). */
  className?: string;
  /**
   * Class on the native `<input>` itself (the outer wrapper gets `className`).
   * Use it to align overlays with the input text (padding / font).
   */
  inputClassName?: string;
  /**
   * Inline style merged over the native `<input>`'s computed style (padding, font, height, …).
   * A plain `style` prop is also merged into the `<input>` style (it no longer replaces it).
   */
  inputStyle?: React.CSSProperties;
  ariaLabel?: string;
  /**
   * - `validation="custom"`: full-value check in `validateInput`.
   * - `validation="headerSearch"` ( **`TextInputSearch`** ): optional **`pattern`** is a regex tested
   *   against each JavaScript **string unit** (`Array.from`); non-matching characters are removed.
   *   Omit both to leave the typed value untouched (spaces and symbols allowed).
   */
  pattern?: RegExp | string;
  /** When `true`, enables spell-check and mobile autocorrect hints (`spellCheck`, WebKit `autoCorrect`). Default `false`. */
  autoCorrection?: boolean;
  /**
   * Field shell corner radius: `"0"` none · `"1"` 2px · `"2"` 3px · `"3"` 4px · `"4"` 6px · `"5"` 8px ·
   * `"6"` / `"xl"` 12px (`--radius-xl`; aliases) · `"pill"` / `"circle"` fully rounded. Same scale as
   * `Button.rounded`.
   * @default "3"
   */
  rounded?: "0" | "1" | "2" | "3" | "4" | "5" | "6" | "xl" | "pill" | "circle";
  showVerifiedStatus?: boolean;
  isVerified?: boolean;
  mask?: boolean;
  maskOptions?: MaskOptions;
  showToggleIcon?: boolean;

  /** Allow clear content with a clear icon (Ant Design allowClear) */
  allowClear?: boolean;
  /** Callback when clear icon is clicked */
  onClear?: () => void;
  /** Prefix content (e.g. icon) inside the input on the left */
  prefix?: React.ReactNode;
  /**
   * Suffix content inside the input on the right, before clear/toggle.
   * For `type="search"`, omit or pass `undefined` to get the default trailing search icon;
   * pass `null` to suppress it (e.g. prefix-only search fields).
   */
  suffix?: React.ReactNode;
  /** Show character count (e.g. "0 / 200") when maxLength is set */
  showCount?: boolean;
  /** Callback when Enter key is pressed */
  onPressEnter?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  /** Override status display: error | warning | success */
  status?: InputStatus;
  /** Ant Design–style variant: outlined | filled | borderless | underlined */
  variant?: InputVariant;
  /**
   * `integrated` — single outline (Material-style): trailing zone flush to the right edge,
   * no extra gap before the action; clear sits before suffix when both are shown.
   * Most useful with `validation="headerSearch"`.
   */
  trailingRail?: "default" | "integrated";

  // Icon customization
  toggleIcon?: IconSource;
  toggleOffIcon?: IconSource;
  errorIcon?: IconSource;
  verifiedIcon?: IconSource;
  toggleIconSize?: number;
  statusIconSize?: number;
  disableClipboard?: boolean;
  isdCode?: string;
}