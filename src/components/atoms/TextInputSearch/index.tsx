import React from "react";
import Icon, { type IconSource } from "../Icon";
import TextInput from "../TextInput/TextInput";
import Button from "../Button";
import SearchIcon from "../../../assets/search.svg";
import type { ButtonProps } from "../Button/Button.types";
import type { InputVariant, TextInputProps } from "../TextInput/TextInput.types";
import { HEADER_SEARCH_LAYOUT } from "../TextInput/TextInput.config";
import { roundedToCssCorner } from "../TextInput/TextInput.utils";
import { railButtonSize } from "./TextInputSearch.utils";
import "./TextInputSearch.css";

const pxToRem = (px: number) => `${px / 16}rem`;

/** Right-side action (`showSearchButton`) — icon-filled vs text label. */
export type SearchButtonDisplay = "icon" | "text";

/** Passed to trailing `Button` (always rendered as `<button type="button">`, not `<a>`). */
export type SearchActionButtonProps = Omit<
  Partial<Extract<ButtonProps, { href?: undefined }>>,
  "onClick" | "disabled" | "loading" | "href" | "type"
>;

/**
 * Look of the search field shell — same values as `Input`'s `variant`.
 * In InputSearch, `"filled"` is a muted fill (`--color-fill-muted`) with no visible border at rest;
 * the border shows the focus colour on focus and the error colour when `errorMessage` is set.
 */
export type SearchFieldVariant = InputVariant;

/**
 * Corner scale of the search field shell — same values as `Input`'s `rounded`
 * (`"0"` none … `"3"` 4px … `"5"` 8px, `"6"` / `"xl"` 12px, `"pill"` / `"circle"` fully rounded).
 */
export type SearchFieldRounded = NonNullable<TextInputProps["rounded"]>;

/** Search field with optional trailing action powered by `Button` (colors, variants, icon/text). */
export interface TextInputSearchProps {
  /**
   * Native `autocomplete`. Defaults to `"off"`: the browser's saved-entry dropdown is drawn by the
   * browser/OS (it ignores `data-theme` and shows light in dark themes) and past queries add noise.
   * @default "off"
   */
  autoComplete?: string;
  /**
   * Id of the native input (label `for`, `${id}-label`, `${id}-error` derive from it).
   * Defaults to a unique per-instance id (`React.useId`), so several searches on one page never collide.
   */
  id?: string;
  /** Left icon (default: magnifier). Set to `null` to hide. */
  leftIcon?: IconSource | null;
  leftIconHeight?: number | string;
  leftIconWidth?: number | string;
  leftIconColor?: string;
  placeholder?: string;
  value?: string;
  onChange?: (val: string) => void;
  onSearch?: (val: string) => void;
  errorMessage?: string;
  size?: "sm" | "md" | "lg" | "";
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  containerClassName?: string;
  containerStyle?: React.CSSProperties;
  ariaLabel?: string;
  /**
   * Clear control when text exists.
   * When omitted with `showSearchButton`, defaults to `false`. Pass `true` to show both clear and action.
   */
  showClearButton?: boolean;
  /** Show `Button` action on the right (`onSearch` / Enter). */
  showSearchButton?: boolean;
  /**
   * Action content: `icon` — compact icon-only; `text` — label from `searchButtonLabel`.
   * @default "icon"
   */
  searchButtonDisplay?: SearchButtonDisplay;
  searchButtonIcon?: IconSource;
  searchButtonIconWidth?: number | string;
  searchButtonIconHeight?: number | string;
  searchButtonAriaLabel?: string;
  /** @default "Search" */
  searchButtonLabel?: string;
  searchActionButtonProps?: SearchActionButtonProps;
  /** Custom right slot (overrides `showSearchButton`). */
  suffix?: React.ReactNode;
  /**
   * Overrides join between field and trailing action. Omit to use **`integrated`** when the built-in
   * search button is shown (single Material-style bar).
   */
  trailingRail?: "default" | "integrated";
  /**
   * Optional whitelist for search input: **`TextInput` `pattern`**, regex tested **per string unit**
   * (`Array.from`); non-matching units are stripped. Omit to allow any characters (spaces included).
   */
  pattern?: RegExp | string;
  /** Enables spell-check + WebKit autocorrect hints on the inner field. Default `false`. */
  autoCorrection?: boolean;
  /**
   * Field shell look: `outlined` (surface + border, default), `filled` (muted fill, border only on
   * focus/error), `borderless`, `underlined`. Named `fieldVariant` because the action button's
   * `variant` lives in `searchActionButtonProps.variant`.
   * @default "outlined"
   */
  fieldVariant?: SearchFieldVariant;
  /**
   * Corner radius of the field shell. With the integrated search button (`trailingRail="integrated"`)
   * the button's right corners follow it. Ignored by `fieldVariant="underlined"` (always square).
   * The detached action button keeps its own `searchActionButtonProps.rounded`.
   * @default "3"
   */
  fieldRounded?: SearchFieldRounded;
}

function railKey(inputSize: string): keyof typeof HEADER_SEARCH_LAYOUT {
  if (inputSize === "lg") return "lg";
  if (inputSize === "md") return "md";
  return "sm";
}

/** Default corner token for the search shell — trailing action right edge uses the same value (see `roundedToCssCorner`). */
const SEARCH_SHELL_ROUNDED: SearchFieldRounded = "3";

/** `ref` is forwarded to the native search `<input>`. */
const TextInputSearch = React.forwardRef<HTMLInputElement, TextInputSearchProps>(function TextInputSearch({
  id: idProp,
  leftIcon = SearchIcon,
  leftIconHeight,
  leftIconWidth,
  leftIconColor = "var(--color-text-primary)",
  placeholder = "Search...",
  value = "",
  onChange = () => {},
  onSearch,
  errorMessage = "",
  size = "sm",
  fullWidth = true,
  disabled = false,
  className = "",
  containerClassName = "text-input-search-wrapper",
  containerStyle = {},
  ariaLabel = "Search input",
  showClearButton,
  showSearchButton = false,
  searchButtonDisplay = "icon",
  searchButtonIcon,
  searchButtonIconWidth,
  searchButtonIconHeight,
  searchButtonAriaLabel,
  searchButtonLabel = "Search",
  searchActionButtonProps,
  suffix,
  trailingRail: trailingRailProp,
  pattern,
  autoCorrection = false,
  autoComplete = "off",
  fieldVariant = "outlined",
  fieldRounded = SEARCH_SHELL_ROUNDED,
}, ref) {
  /** Default id is unique per instance (useId) so multiple searches on one page never share label/input ids; an explicit `id` still wins. */
  const autoId = React.useId();
  const id = idProp ?? `search-${autoId.replace(/[^A-Za-z0-9_-]/g, "")}`;
  const errorId = `${id}-error`;
  const labelId = `${id}-label`;
  const resolvedSize = size || "sm";
  const hdr = HEADER_SEARCH_LAYOUT[railKey(resolvedSize)];
  /** With a trailing search action, hide clear by default to avoid duplicate right-side chrome; opt in with showClearButton. */
  const allowClearResolved =
    showClearButton !== undefined ? showClearButton : !showSearchButton;

  const handleSearch = () => {
    if (disabled) return;
    onSearch?.(value);
  };

  const {
    variant = "primary",
    size: actionSizeProp,
    rounded,
    icon: btnIconPass,
    iconWidth: btnIconWidthProp,
    iconHeight: btnIconHeightProp,
    iconColor: btnIconColorProp,
    ariaLabel: btnAriaPass,
    className: actionClassName,
    children: btnChildren,
    ripple = true,
    style: userSearchActionStyles,
    ...restSearchActionBtn
  } = searchActionButtonProps ?? {};

  const mergedRounded = rounded ?? "3";
  const trailingRailResolved: "default" | "integrated" =
    trailingRailProp ??
    (showSearchButton && suffix === undefined ? "integrated" : "default");
  const useIntegratedRail = trailingRailResolved === "integrated";

  const displayIconSrc =
    searchButtonDisplay === "icon"
      ? (btnIconPass ?? searchButtonIcon ?? SearchIcon)
      : btnIconPass;

  const iconInset = Math.round(hdr.searchActionInsetHeight * 0.48);
  const iw =
    btnIconWidthProp
    ?? searchButtonIconWidth
    ?? pxToRem(iconInset);
  const ih = btnIconHeightProp ?? searchButtonIconHeight ?? iw;

  const prefixIconSize =
    leftIconHeight != null ? leftIconHeight : pxToRem(Math.round(hdr.shellMinHeight * 0.42));
  const prefixIconWidth = leftIconWidth ?? prefixIconSize;

  const iconOnlyName =
    searchButtonDisplay === "icon"
      ? (btnAriaPass ?? searchButtonAriaLabel ?? searchButtonLabel)
      : undefined;

  /** Underlined shells are square (TextInput forces radius 0), so the rail corner must be square too. */
  const shellRounded: SearchFieldRounded = fieldVariant === "underlined" ? "0" : fieldRounded;
  const trailingCorner = roundedToCssCorner(shellRounded);

  const mergedActionStyle: React.CSSProperties = useIntegratedRail
    ? {
        ...(userSearchActionStyles && typeof userSearchActionStyles === "object"
          ? userSearchActionStyles
          : {}),
        alignSelf: "stretch",
        height: "100%",
        minHeight: hdr.shellMinHeightToken,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: trailingCorner,
        borderBottomRightRadius: trailingCorner,
        boxSizing: "border-box",
        ...(searchButtonDisplay === "icon"
          ? {
              paddingLeft: pxToRem(hdr.integratedIconPadX),
              paddingRight: pxToRem(hdr.integratedIconPadX),
            }
          : {}),
      }
    : {
        ...(userSearchActionStyles && typeof userSearchActionStyles === "object"
          ? userSearchActionStyles
          : {}),
        height: pxToRem(hdr.searchActionInsetHeight),
        minHeight: 0,
        alignSelf: "center",
        boxSizing: "border-box",
      };
  if (searchButtonDisplay === "icon") {
    mergedActionStyle.minWidth = 0;
  }

  const suffixForInput =
    suffix !== undefined ? (
      suffix
    ) : showSearchButton ? (
      <span
        className={
          useIntegratedRail
            ? "ucs-search-input__integrated-action-slot inline-flex h-full min-h-0 shrink-0 items-stretch self-stretch"
            : "ucs-search-input__integrated-action-slot inline-flex shrink-0 items-center"
        }
      >
        <Button
          {...restSearchActionBtn}
          type="button"
          variant={variant}
          size={actionSizeProp ?? railButtonSize(resolvedSize)}
          rounded={useIntegratedRail ? "0" : mergedRounded}
          disabled={disabled}
          ripple={ripple}
          onClick={handleSearch}
          style={mergedActionStyle}
          className={["ucs-search-input__inline-action shrink-0", actionClassName]
            .filter(Boolean)
            .join(" ")}
          icon={(searchButtonDisplay === "icon" || btnIconPass) && displayIconSrc ? displayIconSrc : undefined}
          iconWidth={(searchButtonDisplay === "icon" || btnIconPass) && displayIconSrc ? iw : undefined}
          iconHeight={(searchButtonDisplay === "icon" || btnIconPass) && displayIconSrc ? ih : undefined}
          iconColor={btnIconColorProp}
          ariaLabel={
            searchButtonDisplay === "icon"
              ? iconOnlyName
              : (btnAriaPass ?? searchButtonAriaLabel ?? undefined)
          }
        >
          {searchButtonDisplay === "text" ? btnChildren ?? searchButtonLabel : undefined}
        </Button>
      </span>
    ) : null;

  return (
    <div
      className={[
        containerClassName.trim(),
        fullWidth ? "ds-input-search--full" : "",
        fieldVariant === "filled" ? "ds-input-search--filled" : "",
        errorMessage ? "ds-input-search--invalid" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-field-variant={fieldVariant}
      // Full width comes from the class (see TextInputSearch.css) so an inline filter row can relax it.
      style={{
        ...(fullWidth ? null : { width: "auto" }),
        ...containerStyle,
      }}
      role="search"
      aria-labelledby={labelId}
    >
      <label id={labelId} htmlFor={id} className="visually-hidden">
        {ariaLabel}
      </label>

      <TextInput
        ref={ref}
        id={id}
        type="search"
        placeholder={placeholder}
        validation="headerSearch"
        pattern={pattern}
        autoCorrection={autoCorrection}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        errorMessage={errorMessage}
        size={resolvedSize}
        fullWidth={fullWidth}
        disabled={disabled}
        variant={fieldVariant}
        rounded={shellRounded}
        borderColorClass="ds-input-search__field"
        allowClear={allowClearResolved}
        prefix={
          leftIcon ? (
            <Icon
              src={leftIcon}
              height={prefixIconSize}
              width={prefixIconWidth}
              color={leftIconColor}
              aria-hidden="true"
            />
          ) : undefined
        }
        suffix={suffixForInput}
        onPressEnter={handleSearch}
        ariaLabel={ariaLabel}
        aria-invalid={!!errorMessage}
        aria-describedby={errorMessage ? errorId : undefined}
        className={className}
        trailingRail={trailingRailResolved}
      />

      {errorMessage && (
        <span id={errorId} role="alert" className="visually-hidden">
          {errorMessage}
        </span>
      )}
    </div>
  );
});

TextInputSearch.displayName = "TextInputSearch";

export default TextInputSearch;
