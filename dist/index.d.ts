import React__default, { InputHTMLAttributes, ReactNode, HTMLAttributes, AnchorHTMLAttributes, LiHTMLAttributes, ButtonHTMLAttributes, SyntheticEvent, MouseEvent, RefObject, ChangeEvent, TextareaHTMLAttributes, ReactElement } from 'react';
import { B as ButtonProps, T as TextInputProps, a as TableColumn, b as TableProps } from './table-9ef96217.js';
export { m as ButtonRounded, l as InputSearch, n as InputSearchProps, o as SearchActionButtonProps, S as SearchButtonDisplay, q as SearchFieldRounded, p as SearchFieldVariant, c as Table, g as TableBody, y as TableBodyProps, e as TableCaption, w as TableCaptionProps, k as TableCell, D as TableCellProps, h as TableFooter, z as TableFooterProps, j as TableHead, E as TableHeadCasing, C as TableHeadProps, f as TableHeader, x as TableHeaderProps, s as TableLayout, d as TableRoot, v as TableRootProps, i as TableRow, A as TableRowProps, r as TableSearchProps, u as TableTheme, t as TableVariant } from './table-9ef96217.js';
import * as react_jsx_runtime from 'react/jsx-runtime';
import { I as IconSource } from './index-8a491a10.js';
export { a as Icon, b as IconProps } from './index-8a491a10.js';
import { A as AvatarProps } from './shell-d8231fd2.js';
export { b as AppShell, e as AppShellProps, a as AppSidebar, s as AppSidebarClassNames, u as AppSidebarCollapseTogglePosition, l as AppSidebarDensity, p as AppSidebarFooterAction, t as AppSidebarFooterLayout, n as AppSidebarHeader, i as AppSidebarNavItem, I as AppSidebarPersistPayload, h as AppSidebarProps, j as AppSidebarSection, m as AppSidebarSectionGrouping, k as AppSidebarTier, r as AppSidebarTokens, q as AppSidebarTrailingPreset, o as AppSidebarUser, c as AppTopbar, y as AppTopbarAction, C as AppTopbarClassNames, E as AppTopbarMenuItem, z as AppTopbarProfile, v as AppTopbarProps, x as AppTopbarSearchConfig, w as AppTopbarTheme, B as AppTopbarTokens, D as DashboardShell, f as DashboardShellContentElement, d as DashboardShellProps, g as DashboardShellSidebarProps, F as mergeSidebarTokensStyle, J as mergeTopbarTokensStyle, G as readAppSidebarPersist, H as writeAppSidebarPersist } from './shell-d8231fd2.js';
export { AreaChart, AreaChartProps, BarChart, BarChartOrientation, BarChartProps, CartesianAxisProps, ChartAxisDomain, ChartDataLabelConfig, ChartDataLabelOption, ChartDataLabelPosition, ChartDataPoint, ChartDataSeries, ChartGridLines, ChartLabelFormatter, ChartLayoutProps, ChartMarkerShape, ChartTheme, ChartTooltip, ChartTooltipFormatter, ChartTooltipItem, ChartTooltipProps, ChartValueFormatter, ChartXTickFormatter, ChartYAxisSide, ComposedChart, ComposedChartProps, ComposedChartSeries, ComposedSeriesType, ComputeWaterfallOptions, LineChart, LineChartProps, PieChart, PieChartDataPoint, PieChartProps, PieLabelInfo, PolarChart, PolarChartProps, PolarChartSeries, PolarChartVariant, RadarChart, RadarChartProps, RadarChartSeries, ScatterChart, ScatterChartPoint, ScatterChartProps, ScatterChartSeries, WaterfallChart, WaterfallChartDataPoint, WaterfallChartProps, WaterfallStep, WaterfallStepKind, computeWaterfallSteps, pieLabelNamePercent } from './charts.js';

/** Element a Button ref resolves to: `<button>`, or `<a>` when `href` is safe. */
type ButtonElement = HTMLButtonElement | HTMLAnchorElement;
/** Memoised + ref-forwarding: refs reach the rendered `<button>` / `<a>`. */
declare const Button: React__default.NamedExoticComponent<ButtonProps & React__default.RefAttributes<ButtonElement>>;

type TextTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "small" | "strong" | "em" | "label" | "div" | string;
type TextVariant = "h1" | "h2" | "h3" | "h4" | "body" | "secondary" | "small" | "micro";
type TextColor = "primary" | "secondary" | "hint" | "disabled" | "success" | "warning" | "error" | "inherit";
type TextAlign = "left" | "center" | "right" | "justify";
type TextTransform = "none" | "uppercase" | "lowercase" | "capitalize";
type TextDecoration = "none" | "underline" | "line-through";
/** Font size (design token scale). When set, overrides variant size. */
type FontSize = TextVariant;
/** Font weight (matches design system). */
type FontWeight = "normal" | "medium" | "semibold" | "bold" | "extrabold";
/** Line height. */
type LineHeight = "none" | "tight" | "snug" | "normal" | "relaxed" | "loose";
/** Letter spacing. */
type LetterSpacing = "tighter" | "tight" | "normal" | "wide" | "wider" | "widest";
interface TextViewProps extends React.HTMLAttributes<HTMLElement> {
    /** Element/semantic override (e.g. render body style as a <p>) */
    as?: TextTag | React.ElementType;
    /** Visual style (MUI/AntD-like) */
    variant?: TextVariant;
    /** Text color: semantic token (primary, secondary, …) or any CSS color (e.g. #hex, rgb(), rgba()) */
    color?: TextColor | string;
    /** Font size override: token scale or any CSS size (e.g. 18px, 1.125rem) */
    fontSize?: FontSize | string;
    /** Font weight override: token name or numeric weight (e.g. 600) */
    fontWeight?: FontWeight | number | string;
    /** Line height override */
    lineHeight?: LineHeight;
    /** Letter spacing override */
    letterSpacing?: LetterSpacing;
    /** Alignment */
    align?: TextAlign;
    /** Text transform */
    transform?: TextTransform;
    /** Text decoration */
    decoration?: TextDecoration;
    /** Truncate to single line */
    truncate?: boolean;
}

declare const TextView: React__default.NamedExoticComponent<TextViewProps>;

declare const TextInput: React__default.ForwardRefExoticComponent<TextInputProps & React__default.RefAttributes<HTMLInputElement>>;

/** Control + label scale — `sm` 16px box · `md` 18px box (default) · `lg` 22px box. */
type CheckboxSize = "sm" | "md" | "lg";
/**
 * Native `<input type="checkbox">` attributes forwarded to the input (`data-*`, `aria-*`, `form`,
 * `tabIndex`, `onBlur`, `onFocus`, `onClick`, `autoFocus`, …). Props the component manages are omitted.
 */
type CheckboxNativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "onChange" | "checked" | "defaultChecked" | "value" | "name" | "id" | "className" | "required" | "disabled" | "children">;
interface CheckboxProps extends CheckboxNativeProps {
    /**
     * Label content (string or any node). Optional — when omitted/empty, pass `ariaLabel` or
     * `ariaLabelledBy` so the input still has an accessible name.
     */
    label?: ReactNode;
    /**
     * Keep the label in the DOM for screen readers (it still names the input) but hide it visually.
     * @default false
     */
    hideLabel?: boolean;
    name?: string;
    value?: string;
    checked?: boolean;
    disabled?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    /**
     * "Some but not all" state (e.g. a select-all header). Sets the DOM `indeterminate`
     * property (exposed natively to assistive tech as "mixed") and shows a dash.
     * Takes visual precedence over `checked`.
     * @default false
     */
    indeterminate?: boolean;
    /** Helper text under the label, linked with `aria-describedby`. */
    description?: ReactNode;
    /** @default "md" */
    size?: CheckboxSize;
    /** Error message under the control — sets `aria-invalid` and is linked with `aria-describedby`. */
    error?: string;
    /** Native `required` plus a visible "*" after the label. @default false */
    required?: boolean;
    /** Input id. Generated with `useId` when omitted. */
    id?: string;
    /**
     * Optional classes on the custom checkbox shell (supports Tailwind `peer-checked:` alongside the visually hidden input marked `peer`).
     * @deprecated Style through design tokens / `size` instead; kept for backward compatibility.
     */
    checkboxColorClass?: string;
    /** @deprecated Style through design tokens / `size` instead; kept for backward compatibility. */
    labelColorClass?: string;
    /** @deprecated Use layout on the parent instead; kept for backward compatibility. */
    inputLabelSpacingClass?: string;
    className?: string;
    ariaLabelledBy?: string;
    /**
     * Required for screen readers when `label` is empty (e.g. table row selection).
     * Sets `aria-label` on the input instead of relying on an empty visible label.
     */
    ariaLabel?: string;
    /** Controls design (default or boxed) */
    shape?: "default" | "box";
    /** Rounded size for box mode */
    rounded?: "0" | "1" | "2" | "3" | "4" | "5" | "pill" | "circle";
    /** Optional shadow for box mode */
    withShadow?: boolean;
}

declare const Checkbox: React__default.NamedExoticComponent<CheckboxProps & React__default.RefAttributes<HTMLInputElement>>;

type SwitchSize = "sm" | "md";
/**
 * Native `<button role="switch">` attributes forwarded to the control (`data-*` such as
 * `data-testid`, `aria-*`, `onBlur`, `onFocus`, `onClick`, `tabIndex`, `title`, `form`, …).
 * Props the component manages are omitted.
 */
type SwitchNativeProps = Omit<React__default.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "role" | "id" | "name" | "value" | "disabled" | "className" | "children" | "onChange" | "defaultChecked" | "aria-checked" | "aria-label">;
interface SwitchProps extends SwitchNativeProps {
    /** Controlled: current on/off state. Omit with `defaultChecked` for uncontrolled. */
    checked?: boolean;
    /** Uncontrolled initial state (ignored when `checked` is set). */
    defaultChecked?: boolean;
    /** Fires after toggle with the new value. */
    onCheckedChange?: (checked: boolean) => void;
    disabled?: boolean;
    /** Optional id for the switch control (auto-generated if omitted). */
    id?: string;
    /**
     * When set, a hidden input is rendered for native form posts:
     * `value` when on, `uncheckedValue` when off.
     */
    name?: string;
    /** Submitted when the switch is on (default `"on"`). */
    value?: string;
    /** Submitted when the switch is off (default `"off"`). */
    uncheckedValue?: string;
    /** Visible label next to the control (any node). */
    label?: React__default.ReactNode;
    /**
     * Keep `label` as the accessible name but hide it visually (for dense rows / table cells).
     * @default false
     */
    hideLabel?: boolean;
    /** Label before or after the track (default `"end"`). */
    labelPosition?: "start" | "end";
    /**
     * Accessible name when there is no visible `label`.
     * If both are omitted, `"Toggle"` is used.
     */
    "aria-label"?: string;
    /** Extra class on the outer wrapper. */
    className?: string;
    /** Extra class on the switch button (track + thumb). */
    switchClassName?: string;
    /** `md` uses a compact 40×22px visual track with ~44×44px touch target; `sm` is denser. */
    size?: SwitchSize;
}

declare const Switch: React__default.NamedExoticComponent<SwitchProps & React__default.RefAttributes<HTMLButtonElement>>;

/** Same height tiers as `Button` (§20): xxs 1.375rem · xs 1.625rem · sm 1.875rem · md 2.125rem · lg 2.375rem. */
type ToggleButtonSize = "xxs" | "xs" | "sm" | "md" | "lg";
/** `ghost` = transparent until hovered/pressed (toolbars); `outline` = bordered. */
type ToggleButtonVariant = "ghost" | "outline";
interface ToggleButtonProps extends Omit<React__default.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "value" | "type" | "aria-pressed"> {
    /** Controlled pressed state. */
    pressed?: boolean;
    /** Uncontrolled initial pressed state. @default false */
    defaultPressed?: boolean;
    /** Fires with the next pressed state. */
    onPressedChange?: (pressed: boolean) => void;
    /** @default "sm" */
    size?: ToggleButtonSize;
    /** @default "ghost" */
    variant?: ToggleButtonVariant;
    /** Leading icon (any React node, e.g. a lucide icon). Decorative — hidden from AT. */
    icon?: React__default.ReactNode;
    /**
     * Accessible name. **Required for icon-only toggles** (no children), e.g. `"Bold"`.
     * Also accepted as the native `aria-label` attribute.
     */
    ariaLabel?: string;
    /** Item value when used inside `ToggleGroup` (required there). */
    value?: string;
    children?: React__default.ReactNode;
}

/**
 * Two-state toggle button (Bold / Italic / alignment, filter chips…).
 *
 * Follows the [ARIA button pattern (toggle)](https://www.w3.org/WAI/ARIA/apg/patterns/button/):
 * native `<button>` with `aria-pressed`. Icon-only toggles need `ariaLabel`.
 * Inside a `ToggleGroup`, `value` identifies the item and the group owns the state.
 */
declare const ToggleButton: React__default.ForwardRefExoticComponent<ToggleButtonProps & React__default.RefAttributes<HTMLButtonElement>>;

interface ToggleGroupItem {
    value: string;
    /** Visible text. Omit for icon-only items (then `ariaLabel` is required). */
    label?: React__default.ReactNode;
    icon?: React__default.ReactNode;
    ariaLabel?: string;
    disabled?: boolean;
    /** Native tooltip text. */
    title?: string;
}
interface ToggleGroupBaseProps {
    /** Items to render. Alternatively pass `<ToggleButton value="…">` children. */
    items?: ToggleGroupItem[];
    children?: React__default.ReactNode;
    /** Accessible name of the group (e.g. "Text formatting"). */
    ariaLabel?: string;
    "aria-labelledby"?: string;
    /** @default "sm" — same tiers as Button */
    size?: ToggleButtonSize;
    /** @default "ghost" */
    variant?: ToggleButtonVariant;
    disabled?: boolean;
    /** Arrow-key direction. @default "horizontal" */
    orientation?: "horizontal" | "vertical";
    /**
     * Roving tabindex: the group is one Tab stop and arrow keys / Home / End move between items.
     * @default true
     */
    rovingFocus?: boolean;
    className?: string;
    id?: string;
}
interface ToggleGroupSingleProps extends ToggleGroupBaseProps {
    /** At most one item pressed (alignment: left / centre / right). */
    type: "single";
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
    /** Clicking the pressed item un-presses it (value → null). @default true */
    allowDeselect?: boolean;
}
interface ToggleGroupMultipleProps extends ToggleGroupBaseProps {
    /** Any number of items pressed (Bold / Italic / Underline). */
    type: "multiple";
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
}
type ToggleGroupProps = ToggleGroupSingleProps | ToggleGroupMultipleProps;

/**
 * A set of `ToggleButton`s sharing state — `type="single"` (alignment) or `type="multiple"`
 * (Bold / Italic / Underline). Renders `role="group"` with `aria-pressed` buttons and a roving
 * tabindex (one Tab stop; ←/→ or ↑/↓, Home, End move focus; Space / Enter toggle).
 */
declare function ToggleGroup(props: ToggleGroupProps): react_jsx_runtime.JSX.Element;
declare namespace ToggleGroup {
    var displayName: string;
}

type SliderSize = "sm" | "md";
interface SliderBaseProps {
    /** @default 0 */
    min?: number;
    /** @default 100 */
    max?: number;
    /** @default 1 */
    step?: number;
    disabled?: boolean;
    /** Visible label above the track (wired with `<label for>` / `aria-labelledby`). */
    label?: React__default.ReactNode;
    /** Accessible name when there is no visible `label`. */
    ariaLabel?: string;
    "aria-labelledby"?: string;
    /** Show the current value (formatted) next to the label. @default false */
    showValue?: boolean;
    /** Formats the value label and `aria-valuetext` (e.g. `v => \`${v}%\``). */
    valueFormatter?: (value: number) => string;
    /** Show min / max under the track. @default false */
    showMinMax?: boolean;
    /** @default "md" */
    size?: SliderSize;
    id?: string;
    /** Form field name. Range sliders submit `name` twice (low, high). */
    name?: string;
    className?: string;
}
interface SliderSingleProps extends SliderBaseProps {
    range?: false;
    value?: number;
    /** @default min */
    defaultValue?: number;
    /** Fires on every change (drag / key). */
    onValueChange?: (value: number) => void;
    /** Alias of `onValueChange`. */
    onChange?: (value: number) => void;
    /** Fires when the user releases the pointer or finishes a key press. */
    onValueCommit?: (value: number) => void;
}
interface SliderRangeProps extends SliderBaseProps {
    /** Two thumbs: `[low, high]`. */
    range: true;
    value?: [number, number];
    /** @default [min, max] */
    defaultValue?: [number, number];
    onValueChange?: (value: [number, number]) => void;
    /** Alias of `onValueChange`. */
    onChange?: (value: [number, number]) => void;
    onValueCommit?: (value: [number, number]) => void;
    /** Accessible names for the two thumbs. @default ["Minimum", "Maximum"] (prefixed by `ariaLabel`) */
    thumbLabels?: [string, string];
}
type SliderProps = SliderSingleProps | SliderRangeProps;

/**
 * Slider — single value or `range` (two thumbs) on native `<input type="range">`, so keyboard
 * (←/→/↑/↓, PageUp/PageDown, Home/End) and `role="slider"` semantics come from the platform.
 * `valueFormatter` drives both the visible value and `aria-valuetext`.
 */
declare function Slider(props: SliderProps): react_jsx_runtime.JSX.Element;
declare namespace Slider {
    var displayName: string;
}

interface ColorPickerSwatch {
    /** Hex colour (`#rgb` or `#rrggbb`). This is what `onChange` receives (normalised to `#rrggbb`). */
    value: string;
    /** Accessible / tooltip name, e.g. "Success green". Defaults to the hex. */
    label?: string;
    /**
     * Design token the swatch mirrors, e.g. `"--color-state-success"`. With `resolveTokens`
     * the swatch takes the token's live value (current theme); otherwise `value` is used.
     */
    token?: string;
}
type ColorPickerSwatchSize = "sm" | "md";
interface ColorPickerProps {
    /** Controlled hex value (`#rrggbb`; `#rgb` accepted). Case-insensitive. */
    value?: string;
    /** Uncontrolled initial hex. */
    defaultValue?: string;
    /** Fires with a normalised lowercase `#rrggbb` hex string. */
    onChange?: (hex: string) => void;
    /** Alias of `onChange`. */
    onValueChange?: (hex: string) => void;
    /** Swatches (hex strings or objects). @default DEFAULT_COLOR_PICKER_PALETTE (design-token colours) */
    palette?: Array<string | ColorPickerSwatch>;
    /** Swatches per row. @default 5 for the default palette, otherwise 8 */
    columns?: number;
    /** Hex text field under the swatches. @default true */
    showHexInput?: boolean;
    /** Native `<input type="color">` for arbitrary colours. @default false */
    showNativePicker?: boolean;
    /**
     * Resolve swatch `token`s against the current theme at mount (the emitted value is still hex).
     * Off by default so stored colours don't depend on the active theme. @default false
     */
    resolveTokens?: boolean;
    /** Visible label (names the swatch radiogroup). */
    label?: React__default.ReactNode;
    /** Accessible name when there is no visible label. @default "Colour" */
    ariaLabel?: string;
    /** @default "md" (28px; `sm` = 24px — both meet WCAG 2.5.8) */
    swatchSize?: ColorPickerSwatchSize;
    disabled?: boolean;
    id?: string;
    /** Renders a hidden input with the current hex for native form posts. */
    name?: string;
    className?: string;
}

/**
 * Normalise a hex colour to lowercase `#rrggbb`. Accepts `#rgb`, `rgb`, `#rrggbb`, `rrggbb`
 * (surrounding whitespace ignored). Returns `null` for anything else.
 */
declare function normalizeHex(input: string | null | undefined): string | null;
/**
 * Default swatches — the design-system colour tokens (light-theme values).
 * Rows of 5: neutrals · brand & state · accent foregrounds · accent 40 · accent 10.
 */
declare const DEFAULT_COLOR_PICKER_PALETTE: ColorPickerSwatch[];

/**
 * Colour picker — swatch grid (radio-group semantics, arrow-key navigation), hex text field and
 * optional native picker. **Value is always a hex string** (`#rrggbb`, lowercase).
 */
declare function ColorPicker({ value: valueProp, defaultValue, onChange, onValueChange, palette, columns, showHexInput, showNativePicker, resolveTokens, label, ariaLabel, swatchSize, disabled, id: idProp, name, className, }: ColorPickerProps): react_jsx_runtime.JSX.Element;
declare namespace ColorPicker {
    var displayName: string;
}

type BadgeVariant = "neutral" | "primary" | "success" | "warning" | "danger" | "info";
/** Soft = tinted surface; solid = strong fill; outline = border emphasis */
type BadgeTone = "soft" | "solid" | "outline";
/** `rounded` = tag/badge (token radius-xs); `pill` = chip */
type BadgeShape = "rounded" | "pill";
type BadgeSize = "sm" | "md";
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    variant?: BadgeVariant;
    tone?: BadgeTone;
    shape?: BadgeShape;
    size?: BadgeSize;
    /** Subtle elevation (shadow-xs) */
    elevated?: boolean;
    /** Leading status dot (e.g. live / unread) */
    dot?: boolean;
    /** Optional leading icon or node (compact; use with `md` for balance) */
    icon?: ReactNode;
    /** Renders a dismiss control; keep label meaningful for assistive tech */
    onDismiss?: () => void;
    dismissLabel?: string;
}
/** Alias — same props as `Badge` */
type ChipProps = BadgeProps;
/** Alias — same props as `Badge` */
type TagProps = BadgeProps;

/**
 * Badge, tag, or chip — compact label with semantic variants and optional dot or dismiss.
 * Use `shape="pill"` for chips, `shape="rounded"` (default) for tags/badges per design system radii.
 */
declare const Badge: React__default.NamedExoticComponent<BadgeProps>;

/** Same component — use when naming chips in product copy */
declare const Chip: React__default.NamedExoticComponent<BadgeProps>;
/** Same component — use when naming tags in product copy */
declare const Tag: React__default.NamedExoticComponent<BadgeProps>;

interface RadioButtonProps {
    label: string;
    subLabel?: string;
    value: string;
    name: string;
    checked?: boolean;
    disabled?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    /** Optional classes on the animated radio ring (`peer` works for Tailwind modifiers). */
    radioColorClass?: string;
    labelColorClass?: string;
    shape?: "default" | "box";
    rounded?: "0" | "1" | "2" | "3" | "4" | "5" | "pill" | "circle";
    withShadow?: boolean;
}
interface RadioGroupProps {
    options: Omit<RadioButtonProps, "checked" | "onChange" | "name">[];
    name: string;
    selectedValue: string;
    onChange: (value: string) => void;
    layout?: "vertical" | "horizontal" | "grid" | "grid-auto";
    columns?: number;
    minWidth?: string;
    gap?: string;
    radioColorClass?: string;
    labelColorClass?: string;
    ariaLabelledBy?: string;
}

declare const RadioGroup: React__default.FC<RadioGroupProps>;

/** `stacked` = one field per row; `grid` = responsive columns (see `columns`). */
type FormLayout = "stacked" | "grid";
/** Column breakpoints: `base` < 641px ≤ `sm` < 768px ≤ `md` < 1024px ≤ `lg`. */
type FormColumnBreakpoint = "base" | "sm" | "md" | "lg";
/** Per-breakpoint column counts (mobile-first; an omitted breakpoint inherits the previous one). */
type FormResponsiveColumns = Partial<Record<FormColumnBreakpoint, number>>;
/**
 * Grid column count. A number keeps the legacy behaviour: 1 column below 641px, `n` columns above.
 * An object sets each breakpoint, e.g. `{ base: 1, md: 2, lg: 3 }`.
 */
type FormColumns = number | FormResponsiveColumns;
/** Title heading level. */
type FormTitleElement = "h1" | "h2" | "h3";
/** One entry of the error summary — `fieldId` must be the `id` of the focusable control. */
interface FormErrorSummaryItem {
    fieldId: string;
    message: React__default.ReactNode;
}
/** Styling slots. */
type FormSlot = "shell" | "card" | "content" | "fields";
type FormClassNames = Partial<Record<FormSlot, string>>;
type FormStyles = Partial<Record<FormSlot, React__default.CSSProperties>>;
/** Values collected from the native form (`FormData`); repeated names become arrays. */
type FormSubmitValues = Record<string, FormDataEntryValue | FormDataEntryValue[]>;
interface FormProps extends Omit<React__default.FormHTMLAttributes<HTMLFormElement>, "title"> {
    badge?: string;
    title?: string;
    /** Heading level for `title`. Default `"h1"` (form is the page); use `"h2"` inside a page. */
    titleAs?: FormTitleElement;
    description?: string;
    children: React__default.ReactNode;
    actions?: React__default.ReactNode;
    footer?: React__default.ReactNode;
    layout?: FormLayout;
    /** Grid columns when `layout="grid"`. Default `2`. */
    columns?: FormColumns;
    /** Gap between fields — number (px) or any CSS length / token (e.g. `"var(--space-3)"`). Default `var(--space-2)`. */
    gap?: number | string;
    maxWidth?: number | string;
    /**
     * Native submit handler (the component always renders a real `<form>`). Not called while
     * `loading` or `disabled`. Use the native `noValidate` attribute to opt out of browser validation.
     */
    onSubmit?: React__default.FormEventHandler<HTMLFormElement>;
    /**
     * Convenience: receives the collected `FormData` values. When set, the native submit is
     * prevented (no page navigation). Called after `onSubmit`.
     */
    onSubmitValues?: (values: FormSubmitValues, event: React__default.FormEvent<HTMLFormElement>) => void;
    /**
     * Submitting: fields are disabled (`<fieldset disabled>`), the form gets `aria-busy`, submit is blocked,
     * and the actions group gets `aria-disabled` (still focusable — pass `loading` to your submit `Button` too).
     */
    loading?: boolean;
    /** Screen-reader announcement while `loading`. Default "Submitting…". */
    loadingLabel?: string;
    /** Disable every field and every action (`<fieldset disabled>`) and block submit. */
    disabled?: boolean;
    /**
     * Error summary (WCAG 3.3.1): rendered as a `role="alert"` list of in-page links above the fields;
     * activating a link focuses the field with that `id`.
     */
    errorSummary?: FormErrorSummaryItem[];
    /** Heading of the error summary. Default "There is a problem". */
    errorSummaryTitle?: React__default.ReactNode;
    /** Move focus to the summary when its entries change after mount. Default `true`. */
    autoFocusErrorSummary?: boolean;
    /** Slot class names — merged after the deprecated `*ClassName` props. */
    classNames?: FormClassNames;
    /** Slot inline styles — merged after the deprecated `*Style` props. */
    styles?: FormStyles;
    /** @deprecated Use `classNames.shell`. */
    shellClassName?: string;
    /** @deprecated Use `classNames.card`. */
    cardClassName?: string;
    /** @deprecated Use `classNames.content`. */
    contentClassName?: string;
    /** @deprecated Use `classNames.fields`. */
    fieldsClassName?: string;
    /** @deprecated Use `styles.shell`. */
    shellStyle?: React__default.CSSProperties;
    /** @deprecated Use `styles.card`. */
    cardStyle?: React__default.CSSProperties;
    /** @deprecated Use `styles.content`. */
    contentStyle?: React__default.CSSProperties;
    /** @deprecated Use `styles.fields`. */
    fieldsStyle?: React__default.CSSProperties;
}

/**
 * Form — card-shell form with header, responsive field grid, actions, a WCAG 3.3.1 error summary,
 * and loading / disabled states that disable every field via `<fieldset disabled>`.
 *
 * Note (legacy): `className` is applied to the `<form>` element and `style` to the card.
 */
declare const Form: React__default.ForwardRefExoticComponent<FormProps & React__default.RefAttributes<HTMLFormElement>>;

interface GridProps extends React__default.HTMLAttributes<HTMLDivElement> {
    columns?: number;
    gap?: number | string;
    minItemWidth?: number | string;
    alignItems?: React__default.CSSProperties["alignItems"];
    justifyItems?: React__default.CSSProperties["justifyItems"];
    autoFit?: boolean;
    fullWidth?: boolean;
}
interface GridItemProps extends React__default.HTMLAttributes<HTMLDivElement> {
    span?: number;
    rowSpan?: number;
}
declare function GridItem({ span, rowSpan, style, children, ...rest }: GridItemProps): react_jsx_runtime.JSX.Element;
declare function Grid({ columns, gap, minItemWidth, alignItems, justifyItems, autoFit, fullWidth, style, children, ...rest }: GridProps): react_jsx_runtime.JSX.Element;

/** Built-in separator glyphs (decorative, drawn in CSS). */
type BreadcrumbSeparator = "slash" | "chevron";
/** `separator` prop: a built-in glyph or any decorative node (rendered `aria-hidden`). */
type BreadcrumbSeparatorProp = BreadcrumbSeparator | ReactNode;
type BreadcrumbSize = "sm" | "md";
/** Props handed to `renderLink` so a router link (e.g. Next `<Link>`) can render the anchor. */
interface BreadcrumbLinkRenderProps {
    /** Sanitised href (unsafe schemes never reach this callback). */
    href: string;
    /** Design-system classes — put them on the rendered anchor. */
    className: string;
    /** `"page"` for the current segment rendered as a self-link. */
    "aria-current"?: "page";
    /** Icon + label content. */
    children: ReactNode;
}
type BreadcrumbRenderLink = (props: BreadcrumbLinkRenderProps) => ReactNode;
/** One entry of the data-driven `items` API. */
interface BreadcrumbItemData {
    /** Visible label (text-interpolated, never parsed as HTML). */
    label: ReactNode;
    /** Link target. Unsafe schemes (`javascript:`, `data:` …) are dropped and the label renders as text. */
    href?: string;
    /** Decorative leading icon (rendered `aria-hidden`). */
    icon?: ReactNode;
    /** Current page. Defaults to `true` for the last item when no item sets it. */
    current?: boolean;
    /** Stable React key (defaults to the index). */
    key?: string;
    /** Per-item router link renderer; wins over `Breadcrumb.renderLink`. */
    renderLink?: BreadcrumbRenderLink;
    /** Extra attributes for the rendered `<a>`. */
    linkProps?: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">;
}
interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
    /** Accessible name for the navigation landmark. @default "Breadcrumb" */
    ariaLabel?: string;
    /** Separator between items: `"slash"`, `"chevron"` or a custom decorative node. @default "slash" */
    separator?: BreadcrumbSeparatorProp;
    /** Compact vs default text size. @default "sm" */
    size?: BreadcrumbSize;
    /** Data-driven trail. When set, `children` is ignored. */
    items?: BreadcrumbItemData[];
    /** Composable trail (`<BreadcrumbItem>` children). Optional when `items` is used. */
    children?: ReactNode;
    /**
     * Collapse the middle of the trail into an expandable "…" button once there are more than
     * `maxItems` segments. Unset = never collapse (except the responsive collapse below).
     */
    maxItems?: number;
    /** Segments kept before the "…" when collapsed. @default 1 */
    itemsBeforeCollapse?: number;
    /** Segments kept after the "…" when collapsed. @default 1 */
    itemsAfterCollapse?: number;
    /**
     * At viewport widths ≤ 640px, collapse trails longer than 3 segments to first · … · last.
     * @default true
     */
    responsiveCollapse?: boolean;
    /** Accessible name of the "…" button. @default (n) => `Show ${n} more` */
    expandLabel?: (hiddenCount: number) => string;
    /** Called when the user expands a collapsed trail. */
    onExpand?: () => void;
    /** Router link renderer applied to every link segment (items and `<BreadcrumbItem>` children). */
    renderLink?: BreadcrumbRenderLink;
}
interface BreadcrumbItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "children"> {
    /** When set and not the current page, renders a link. Unsafe schemes are dropped. */
    href?: string;
    /**
     * Current page segment — use with `href` (self link) or omit `href` for plain text.
     * When omitted, an item without `href` is treated as current (original behaviour).
     */
    current?: boolean;
    /** Decorative leading icon (rendered `aria-hidden`). */
    icon?: ReactNode;
    children: ReactNode;
    /** Applied to the inner `<a>` when a link is rendered */
    linkProps?: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">;
    /**
     * Treat the single child element (e.g. Next `<Link href>`) as the link: design-system classes
     * and `aria-current` are merged onto it. Its `href` is sanitised like `href`.
     */
    asChild?: boolean;
    /** Router link renderer; wins over `Breadcrumb.renderLink`. */
    renderLink?: BreadcrumbRenderLink;
}

/**
 * Landmark navigation with an ordered list. Pass `items` (data API) or `BreadcrumbItem` children.
 * Long trails collapse into an expandable "…" button (`maxItems`, and automatically ≤ 640px).
 * Built-in separators are decorative CSS glyphs; custom separators render `aria-hidden`.
 */
declare const Breadcrumb: React__default.NamedExoticComponent<BreadcrumbProps & React__default.RefAttributes<HTMLElement>>;
/**
 * One trail segment. Pass `href` for links; omit `href` or set `current` for the active page.
 * `asChild` / `renderLink` let a router link (e.g. Next `<Link>`) render the anchor.
 */
declare const BreadcrumbItem: React__default.NamedExoticComponent<BreadcrumbItemProps & React__default.RefAttributes<HTMLLIElement>>;

type TabsOrientation = "horizontal" | "vertical";
/**
 * - `line` — underline indicator (default)
 * - `minimal` — soft fill on active tab
 * - `segmented` — single rounded “one box” track, sliding pill + icon/label (shadcn-style)
 */
type TabsVariant = "line" | "minimal" | "segmented";
type TabsSize = "sm" | "md";
/**
 * - `wrap` — tabs flow to multiple rows when needed (default)
 * - `nowrap` — single row; overflow scrolls horizontally
 * - `equal` — tabs share width evenly on one row; long labels wrap inside each tab
 */
type TabsListLayout = "wrap" | "nowrap" | "equal";
/**
 * Icon + label arrangement inside each tab trigger.
 * - `inline` — icon and label on one row (default)
 * - `stacked` — icon above label
 */
type TabsTriggerLayout = "inline" | "stacked";
/**
 * Horizontal alignment of icon+label inside the tab trigger (LTR).
 * @default "center"
 */
type TabsTriggerAlign = "start" | "center" | "end";
/**
 * Horizontal inset of each trigger in the `line` variant (horizontal orientation).
 * - `default` — triggers padded `--space-1` × `--space-2` (8px 16px); tabs touch each other.
 * - `flush` — no inline padding: the first tab's text aligns with the content edge, tabs are
 *   separated by a `--space-3` gap (24px; `--space-2` at `size="sm"`), and the active underline
 *   is exactly the label width. Hover changes text colour only (no fill hugging the text).
 * Ignored for `minimal` / `segmented` and for `orientation="vertical"`. With `listLayout="equal"`
 * the underline spans the equal-width cell.
 * @default "default"
 */
type TabsTriggerInset = "default" | "flush";
/**
 * Keyboard activation (aligned with Radix Tabs).
 * - `automatic` — moving focus with arrows activates that tab (default).
 * - `manual` — arrows only move focus; activate with Enter or Space on the focused tab (or click).
 */
type TabsActivationMode = "automatic" | "manual";
/**
 * Enter animation for the visible tab panel (shadcn-style subtle motion).
 * - `none` — no animation
 * - `fade` — opacity only
 * - `fade-slide` — opacity + short vertical motion
 * - `scale` — opacity + subtle scale
 * - `slide-horizontal` — opacity + slight horizontal motion (entering from the side)
 */
type TabsContentAnimation = "none" | "fade" | "fade-slide" | "scale" | "slide-horizontal";
/** Context value exposed for advanced composition (mirrors common tabs APIs). */
interface TabsContextValue {
    value: string;
    setValue: (v: string) => void;
    baseId: string;
    orientation: TabsOrientation;
    variant: TabsVariant;
    size: TabsSize;
    listLayout: TabsListLayout;
    activationMode: TabsActivationMode;
    triggerLayout: TabsTriggerLayout;
    triggerAlign: TabsTriggerAlign;
}
interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
    /** Selected panel id when controlled */
    value?: string;
    /** Initial panel id when uncontrolled */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    orientation?: TabsOrientation;
    /** Visual style of the tab row */
    variant?: TabsVariant;
    size?: TabsSize;
    /** Tab strip layout: wrapped rows, single scrolling row, or equal-width columns */
    listLayout?: TabsListLayout;
    /**
     * `line` variant only: `flush` removes trigger inline padding so the first label sits on the
     * content edge, with a token gap between tabs and an underline matching the label width.
     * @default "default"
     */
    triggerInset?: TabsTriggerInset;
    /**
     * Keyboard behavior: automatic (focus = select) vs manual (Enter/Space to select).
     * @default "automatic"
     */
    activationMode?: TabsActivationMode;
    /**
     * Panel enter animation: `fade` | `fade-slide` | `scale` | `slide-horizontal` | `none`.
     * @default "fade"
     */
    contentAnimation?: TabsContentAnimation;
    /**
     * Color of the list divider (horizontal bottom or vertical right border).
     * Selected tab indicator uses the same color unless `indicatorColor` is set.
     */
    dividerColor?: string;
    /** Thickness of the list divider line, e.g. `1` or `"2px"` */
    dividerWidth?: number | string;
    /**
     * Selected-tab indicator color; defaults to `dividerColor` / `--tabs-divider-color`.
     */
    indicatorColor?: string;
    /** Indicator thickness; defaults to `dividerWidth` */
    indicatorWidth?: number | string;
    /** Inactive tab label color */
    inactiveTextColor?: string;
    /**
     * Active tab label color; defaults to the indicator color (same as divider when synced).
     */
    activeTextColor?: string;
    /** Override tab label font size, e.g. `15` or `"0.875rem"` */
    tabFontSize?: number | string;
    /**
     * Icon + label layout for triggers that pass `icon` (ignored for text-only tabs).
     * @default "inline"
     */
    triggerLayout?: TabsTriggerLayout;
    /**
     * Horizontal alignment of icon+label inside each tab (LTR).
     * @default "center"
     */
    triggerAlign?: TabsTriggerAlign;
    children: ReactNode;
}
interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
    /** Accessible name for the tablist (maps to `aria-label`) */
    ariaLabel: string;
    children: ReactNode;
}
interface TabsTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "role"> {
    value: string;
    children: ReactNode;
    /** Optional icon before the label (e.g. lucide icon or `<Icon />`). */
    icon?: ReactNode;
    /** Disable this tab (not focusable, not selectable) */
    disabled?: boolean;
    /** Override parent `Tabs` `triggerLayout` for this tab only */
    triggerLayout?: TabsTriggerLayout;
    /** Override parent `Tabs` `triggerAlign` for this tab only */
    triggerAlign?: TabsTriggerAlign;
    /**
     * Makes the tab closable (document / editor tabs). Shows a close (×) icon after the label and
     * calls this when it is clicked, when the focused tab gets <kbd>Delete</kbd>, or on a
     * middle-click. The caller removes the tab (and picks the next selected value) — the component
     * never removes it on its own. Not offered on a disabled tab.
     */
    onClose?: () => void;
    /**
     * Tooltip for the close icon. The icon is pointer-only (a button cannot sit inside the tab
     * button); keyboard and screen-reader users close with Delete, announced via `aria-keyshortcuts`.
     * @default "Close tab"
     */
    closeLabel?: string;
}
interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
    value: string;
    children: ReactNode;
    /** When true, inactive panels stay mounted but hidden (preserves state) */
    forceMount?: boolean;
}

declare const Tabs: React__default.NamedExoticComponent<TabsProps>;
declare const TabsList: React__default.NamedExoticComponent<TabsListProps>;
declare const TabsTrigger: React__default.NamedExoticComponent<TabsTriggerProps>;
declare const TabsContent: React__default.NamedExoticComponent<TabsContentProps>;

type AccordionType = "single" | "multiple";
/** Visual density / chrome */
type AccordionVariant = "default" | "bordered" | "flush";
/**
 * Panel open/close behavior.
 * - `default` — height + fade transitions; closed panels stay mounted for smooth collapse (better for typical FAQ-sized lists).
 * - `none` — instant toggle; closed panels unmount (lighter DOM when many items).
 */
type AccordionMotion = "default" | "none";
type AccordionDensity = "default" | "compact" | "relaxed";
interface AccordionContextValue {
    type: AccordionType;
    collapsible: boolean;
    isOpen: (itemValue: string) => boolean;
    toggle: (itemValue: string) => void;
    baseId: string;
    variant: AccordionVariant;
    motion: AccordionMotion;
    density: AccordionDensity;
}
interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
    children: ReactNode;
    type?: AccordionType;
    /**
     * When `type="single"`, allow closing the open item so nothing is expanded.
     * @default true
     */
    collapsible?: boolean;
    /** Controlled: selected item (`single`) or items (`multiple`). */
    value?: string | string[];
    /** Uncontrolled initial value. */
    defaultValue?: string | string[];
    onValueChange?: (value: string | string[] | undefined) => void;
    variant?: AccordionVariant;
    /**
     * Animated expand/collapse vs instant unmount when closed.
     * @default "default"
     */
    motion?: AccordionMotion;
    /**
     * Vertical padding presets for triggers and panel body (`--ds-accordion-*` tokens).
     * @default "default"
     */
    density?: AccordionDensity;
}
interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
    value: string;
    children: ReactNode;
    disabled?: boolean;
}
interface AccordionTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
    children: ReactNode;
}
interface AccordionContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /** Keep inactive content mounted (hidden) for stateful panels */
    forceMount?: boolean;
}

declare const Accordion: React__default.NamedExoticComponent<AccordionProps>;
declare const AccordionItem: React__default.NamedExoticComponent<AccordionItemProps>;
declare const AccordionTrigger: React__default.NamedExoticComponent<AccordionTriggerProps>;
declare const AccordionContent: React__default.NamedExoticComponent<AccordionContentProps>;

/**
 * Button variants and sizes via CSS classes (no inline styles).
 * Classes are defined in design-system/tokens.css.
 *
 * - primary / secondary = fill (background color)
 * - outlinePrimary / outlineSecondary = outline only (border + text, no fill)
 * - success / danger / warning = fill (semantic colors)
 * - link = no background, no border (text link only)
 * - soft = neutral muted fill, no visible border (`--button-soft-*`)
 */
type ButtonVariant = "default" | "primary" | "secondary" | "outlinePrimary" | "outlineSecondary" | "success" | "danger" | "warning" | "link" | "ghost" | "soft";
/** §20: xxs=inline 1.5rem · xs=section 1.75rem · sm=tertiary 2rem · md=secondary 2.25rem · lg=primary 2.5rem */
type ButtonSize = "xxs" | "xs" | "sm" | "md" | "lg";

type ButtonGroupOrientation = "horizontal" | "vertical";
/** Size tier cascaded to child `Button`s (same union as `Button.size`). */
type ButtonGroupSize = ButtonSize;
/** Variant cascaded to child `Button`s (same union as `Button.variant`). */
type ButtonGroupVariant = ButtonVariant;
/** Corner radius cascaded to child `Button`s (same union as `Button.rounded`). */
type ButtonGroupRounded = NonNullable<ButtonProps["rounded"]>;
interface ButtonGroupContextValue {
    orientation: ButtonGroupOrientation;
    /** Joined borders / radii. */
    attached?: boolean;
    /** Effective size for children (own prop, else inherited from a parent group). */
    size?: ButtonGroupSize;
    /** Effective variant for children (own prop, else inherited from a parent group). */
    variant?: ButtonGroupVariant;
    /** Effective disabled state (own prop OR a parent group's). */
    disabled?: boolean;
    /** Effective corner radius for children (own prop, else inherited from a parent group). */
    rounded?: ButtonGroupRounded;
}
interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
    children: ReactNode;
    /**
     * Layout of grouped controls.
     * @default "horizontal"
     */
    orientation?: ButtonGroupOrientation;
    /**
     * Join adjacent buttons (shared borders, outer corners rounded only). `false` lays them out
     * with a gap and keeps each button's own radius.
     * @default true
     */
    attached?: boolean;
    /** Size applied to every direct `Button` child that does not set its own `size`. */
    size?: ButtonGroupSize;
    /** Variant applied to every direct `Button` child that does not set its own `variant`. */
    variant?: ButtonGroupVariant;
    /**
     * Corner radius applied to every `Button` segment that does not set its own `rounded`. When
     * `attached`, only the OUTER corners take it (inner corners stay 0); each outer corner follows
     * the radius of the segment it belongs to, so a segment's own `rounded` also works.
     * `"6"` / `"xl"` = 12px (`--radius-xl`). `"circle"` is drawn as `"pill"` on a joined group.
     * Omitted = Button default (`--radius-md`).
     */
    rounded?: ButtonGroupRounded;
    /**
     * Disable every direct `Button` child that does not set its own `disabled`
     * (child props win). Also sets `aria-disabled` on the group.
     * @default false
     */
    disabled?: boolean;
    /**
     * Stretch the group to its container; buttons share the width equally.
     * @default false
     */
    fullWidth?: boolean;
}
interface ButtonGroupSeparatorProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
    /**
     * Visual axis of the divider line.
     * Defaults to `vertical` when the parent group is horizontal, and `horizontal` when vertical.
     */
    orientation?: ButtonGroupOrientation;
}
interface ButtonGroupTextProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    /**
     * Merge props into a single child element (e.g. `<Label />`) instead of rendering a `<span>`.
     */
    asChild?: boolean;
}

/**
 * Optional access to the nearest group (returns `null` outside a `ButtonGroup`).
 * Lets components other than direct `Button` children (e.g. a Button wrapped in a ToolTip)
 * read the group's size / variant / disabled.
 */
declare function useButtonGroupContext(): ButtonGroupContextValue | null;

/**
 * Groups related buttons under `role="group"` (give it an `aria-label`). Joined by default
 * (`attached`); `size` / `variant` / `disabled` cascade to direct `Button` children (child props win).
 */
declare const ButtonGroup: React__default.NamedExoticComponent<ButtonGroupProps & React__default.RefAttributes<HTMLDivElement>>;
declare const ButtonGroupSeparator: React__default.NamedExoticComponent<ButtonGroupSeparatorProps>;
declare const ButtonGroupText: React__default.NamedExoticComponent<ButtonGroupTextProps>;

type PopoverPlacement = "bottom-start" | "bottom-end" | "top-start" | "top-end";

type MenuPlacement = PopoverPlacement;
/** Row tone. `danger` = destructive action (red text, still ≥ 4.5:1). */
type MenuItemVariant = "default" | "danger";
/** Which item receives focus when a menu opens. */
type MenuFocusIntent = "first" | "last" | "none";
interface MenuProps {
    children: ReactNode;
    /** Controlled open state. */
    open?: boolean;
    /** @default false */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
interface MenuTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    /**
     * Merge the trigger behaviour onto the single child (e.g. a library `Button`) instead of rendering
     * a wrapping `<button>` — avoids nested buttons.
     * @default false
     */
    asChild?: boolean;
}
interface MenuContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /** Preferred side / alignment; flips vertically and clamps horizontally to stay in the viewport. @default "bottom-start" */
    placement?: MenuPlacement;
    /** ArrowUp / ArrowDown wrap at the ends. @default true */
    loop?: boolean;
    /**
     * Stacking order. Default `var(--z-popover, 450)`, lifted above the anchor's highest stacked
     * ancestor (menus inside host dialogs stay on top).
     */
    zIndex?: number | string;
}
/** Event passed to `onSelect`; call `preventDefault()` to keep the menu open. */
type MenuSelectEvent = SyntheticEvent<HTMLElement>;
interface MenuItemProps extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
    children: ReactNode;
    /** Click / Enter / Space. Closes the whole menu unless `closeOnSelect` is false or the event is default-prevented. */
    onSelect?: (event: MenuSelectEvent) => void;
    variant?: MenuItemVariant;
    /** `aria-disabled`; skipped by arrow keys and typeahead; never fires `onSelect`. */
    disabled?: boolean;
    /** Leading icon (decorative). */
    icon?: ReactNode;
    /** Secondary line under the label (part of the accessible name). */
    description?: ReactNode;
    /**
     * Shortcut hint. A key array (`["mod", "k"]`) renders `Kbd` and sets `aria-keyshortcuts`;
     * any other node is drawn as-is. Display only — wire the actual key handler yourself.
     */
    shortcut?: string[] | ReactNode;
    /** Text used by typeahead when the label is not plain text. */
    textValue?: string;
    /** Render as a link (`<a role="menuitem">`). Unsafe schemes (`javascript:` …) are dropped. */
    href?: string;
    target?: string;
    rel?: string;
    /** @default true for plain items, false for checkbox / radio items */
    closeOnSelect?: boolean;
}
interface MenuCheckboxItemProps extends Omit<MenuItemProps, "variant" | "href" | "target" | "rel"> {
    checked?: boolean;
    /** @default false */
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}
interface MenuRadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
    children: ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Visible label that also names the group. */
    label?: ReactNode;
}
interface MenuRadioItemProps extends Omit<MenuItemProps, "variant" | "href" | "target" | "rel"> {
    value: string;
}
interface MenuGroupProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /** Visible label that also names the group (`role="group"` + `aria-labelledby`). */
    label?: ReactNode;
}
type MenuLabelProps = HTMLAttributes<HTMLDivElement>;
type MenuSeparatorProps = HTMLAttributes<HTMLDivElement>;
interface MenuSubProps {
    children: ReactNode;
}
interface MenuSubTriggerProps extends Omit<MenuItemProps, "onSelect" | "closeOnSelect" | "href" | "target" | "rel" | "variant" | "shortcut"> {
}
type MenuSubContentProps = Omit<MenuContentProps, "placement">;

/**
 * Surface of both segments. Solid variants (`primary`, `secondary`, `success`, `danger`, `warning`,
 * `soft`) get a 1px `--button-group-divider` line between the halves; outline / ghost keep the border seam.
 * `link` / `default` are excluded (a link has no surface to split; `default` is an alias of `primary`).
 */
type SplitButtonVariant = Exclude<ButtonVariant, "link" | "default">;
/** Size tier of both segments (same union as `Button.size`). */
type SplitButtonSize = ButtonSize;
/** Outer-corner radius (same union as `Button.rounded`). */
type SplitButtonRounded = ButtonGroupRounded;
/** Menu placement relative to the whole split button. */
type SplitButtonMenuPlacement = MenuPlacement;
/** One row of the secondary-actions menu (rendered as a `MenuItem`). */
interface SplitButtonItem {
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
interface SplitButtonProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onClick" | "role"> {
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

declare const SplitButton: React__default.NamedExoticComponent<SplitButtonProps & React__default.RefAttributes<HTMLDivElement>>;

type StepperSize = "sm" | "md";
/** Background line: `continuous` = single fill %; `segments` = per-gap tint only; `none` = neutral gaps only. */
type StepperTrackMode = "none" | "continuous" | "segments";
/**
 * Visual weight of the stem (connector) and marker.
 * - `default` — standard track and circles
 * - `emphasized` — thicker stem, softer gradient fill, slightly stronger current-step ring
 */
type StepperAppearance = "default" | "emphasized";
interface StepperContextValue {
    activeIndex: number;
    setActiveIndex: (index: number) => void;
    stepCount: number;
    linear: boolean;
    baseId: string;
    size: StepperSize;
    trackMode: StepperTrackMode;
    appearance: StepperAppearance;
}
interface StepperProps extends HTMLAttributes<HTMLElement> {
    children: ReactNode;
    /** Current step index (0-based). Controlled mode when set. */
    value?: number;
    /** Initial step when uncontrolled. */
    defaultValue?: number;
    onValueChange?: (index: number) => void;
    /**
     * When true, steps ahead of the current step are not navigable by clicking
     * (use app-level “Next” to advance). Previous steps remain clickable.
     */
    linear?: boolean;
    /** Nav landmark label for screen readers. */
    ariaLabel?: string;
    size?: StepperSize;
    /** On wide viewports, allow horizontal scroll when there are many steps (narrow min-width per step). */
    scrollable?: boolean;
    /**
     * How the track between steps is drawn.
     * - `continuous`: one baseline + fill width by completion (see `progressValue`).
     * - `segments`: tint each gap when the step before it is complete.
     * - `none`: neutral gaps only (no completion tint).
     */
    trackMode?: StepperTrackMode;
    /**
     * Completion amount for the continuous track, `0–100`.
     * Default: derived from the active index — `(activeIndex / (stepCount - 1)) * 100`, or `100` when there is one step.
     */
    progressValue?: number;
    /**
     * Heavier stem + marker treatment (gradient fill, thicker track).
     * @default "default"
     */
    appearance?: StepperAppearance;
}
interface StepperStepProps extends Omit<HTMLAttributes<HTMLButtonElement>, "type"> {
    /** Primary label for the step. */
    label: ReactNode;
    /** Optional supporting text under the label. */
    description?: ReactNode;
    /** Disables this step’s control. */
    disabled?: boolean;
    /**
     * Centered inside the round marker for **current** and **upcoming** steps (and for **complete**
     * when `showCheckWhenComplete={false}`). Use for pictograms (e.g. preview eye).
     */
    icon?: ReactNode;
    /**
     * Text or number inside the marker when `icon` is not set (e.g. `"A"`, `"2"`).
     * If omitted, the default is `stepIndex + 1`.
     */
    markerText?: ReactNode;
    /**
     * When `true` (default), completed steps show a checkmark; set `false` to keep `icon` / `markerText` when complete.
     */
    showCheckWhenComplete?: boolean;
    /**
     * @internal Injected by `<Stepper>` when using compound children.
     */
    stepIndex?: number;
    /**
     * @internal `marker` = circle control only; `text` = label block below the track (aligned under the same column).
     */
    stepPart?: "marker" | "text";
}

declare const Stepper: React__default.NamedExoticComponent<StepperProps>;
declare const StepperStep: React__default.NamedExoticComponent<StepperStepProps>;

type FileUploadSize = "sm" | "md";
/** `dropzone` (default) — dashed drop area; `button` — a library `Button` that opens the picker (no drop area). */
type FileUploadVariant = "dropzone" | "button";
type ButtonOnlyProps = Extract<ButtonProps, {
    href?: undefined;
}>;
interface FileUploadProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "onError"> {
    /** Visible title inside the dropzone, or the button text when `variant="button"` (accessible name). */
    label: string;
    /**
     * `dropzone` (default) or `button` — renders a library `Button` that opens the native picker
     * (same validation; `description` / errors render below it). In button mode `id` goes on the
     * `Button` (so `FormField htmlFor` / `<label for>` target it) and the hidden input gets `${id}-input`.
     * @default "dropzone"
     */
    variant?: FileUploadVariant;
    /** `variant="button"`: Button variant. @default "outlineSecondary" */
    buttonVariant?: ButtonOnlyProps["variant"];
    /** `variant="button"`: Button size. @default "md" */
    buttonSize?: ButtonOnlyProps["size"];
    /**
     * `variant="button"`: extra props for the `Button` (e.g. `data-testid`, `ariaLabel`, `className`,
     * `iconPosition`). `onClick`, `disabled`, `id` and `children` are managed.
     */
    buttonProps?: Omit<ButtonOnlyProps, "onClick" | "disabled" | "id" | "children" | "href" | "type"> & {
        [dataAttr: `data-${string}`]: string | undefined;
    };
    /** Secondary line under the label */
    description?: string;
    /** Shown below the zone; use with `aria-invalid` via `errorMessage` */
    errorMessage?: string;
    name?: string;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    required?: boolean;
    /** When `multiple`, caps how many files are accepted */
    maxFiles?: number;
    /** Per-file maximum size in bytes */
    maxSizeBytes?: number;
    /**
     * Allowed filename extensions (with dot), e.g. `[".pdf", ".png"]`.
     * Combined with `accept` / `allowedMimeTypes` for validation.
     */
    allowedExtensions?: string[];
    /**
     * Allowed MIME types, e.g. `["application/pdf", "image/png"]`.
     * Supports wildcards like `image/*`.
     */
    allowedMimeTypes?: string[];
    /**
     * Verify file content (magic bytes) matches extension/MIME (spoofing defense).
     * Defaults to true when `accept`, `allowedExtensions`, or `allowedMimeTypes` is set.
     */
    verifyMagicBytes?: boolean;
    /**
     * Scan PDF/SVG payloads for SQL-injection-like or script-like ASCII patterns (best-effort).
     * May false-positive on legitimate technical documents — disable if needed.
     * Server-side validation is still required for production.
     */
    scanPdfForSqlInjection?: boolean;
    /** Max bytes read for magic-byte and content scans (default 256 KiB) */
    maxScanBytes?: number;
    /**
     * Refuse programs and server-side scripts — by content (EXE/ELF/Mach-O, `#!`, PHP/JSP/ASP) and by
     * extension, including a hidden double extension (`invoice.php.xlsx`) — even without an allow-list.
     * @default true
     */
    blockExecutableContent?: boolean;
    /** Passed to the native file input */
    capture?: boolean | "user" | "environment";
    onFilesChange?: (files: File[]) => void;
    onError?: (message: string) => void;
    /** Reset the native input after handling so the same file can be chosen again */
    clearInputAfterSelect?: boolean;
    size?: FileUploadSize;
    /**
     * Icon above the label (dropzone) or inside the button (`variant="button"`). Omit for the default
     * upload glyph; pass `null` to hide. In button mode it is passed to `Button` `icon` (element / src).
     */
    icon?: ReactNode | null;
    id?: string;
}
/** Alias — same props as `FileUpload` */
type DropzoneProps = FileUploadProps;

/** Validation + picker options shared by `useFilePicker` and `FileUpload`. */
interface UseFilePickerOptions {
    /** Native `accept` (e.g. `".csv,.xlsx"` or `"image/*"`). Also used for validation. */
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    /** Native `name` on the input (form posts). */
    name?: string;
    /** When `multiple`, caps how many files are accepted. */
    maxFiles?: number;
    /** Per-file maximum size in bytes. */
    maxSizeBytes?: number;
    /** Allowed extensions (with dot), combined with `accept` / `allowedMimeTypes`. */
    allowedExtensions?: string[];
    /** Allowed MIME types (wildcards like `image/*` supported). */
    allowedMimeTypes?: string[];
    /**
     * Verify content (magic bytes) matches extension/MIME. Defaults to `true` when `accept`,
     * `allowedExtensions` or `allowedMimeTypes` is set.
     */
    verifyMagicBytes?: boolean;
    /** Best-effort scan of PDF/SVG payloads for SQL-/script-like patterns. @default false */
    scanPdfForSqlInjection?: boolean;
    /** Max bytes read for magic-byte / content scans (default 256 KiB). */
    maxScanBytes?: number;
    /**
     * Refuse programs and server-side scripts (by content and by extension, incl. hidden double
     * extensions) even without an allow-list. @default true
     */
    blockExecutableContent?: boolean;
    /** Passed to the native input. */
    capture?: boolean | "user" | "environment";
    /** Called with the validated files. */
    onFiles?: (files: File[]) => void;
    /** Called with a human-readable message when validation fails. */
    onError?: (message: string) => void;
    /** Reset the input after handling so the same file can be picked again. @default true */
    clearInputAfterSelect?: boolean;
}
/** Props to spread onto a native `<input>` — a hidden, non-focusable file input by default. */
interface FilePickerInputProps {
    ref: RefObject<HTMLInputElement | null>;
    type: "file";
    accept?: string;
    multiple: boolean;
    disabled: boolean;
    name?: string;
    capture?: "user" | "environment";
    hidden: boolean;
    tabIndex: number;
    "aria-hidden": boolean;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}
interface UseFilePickerResult {
    /** Opens the native file dialog (no-op while `disabled`). Call from a click handler. */
    open: () => void;
    /** Spread onto `<input {...inputProps} />` (hidden + `tabIndex=-1` + `aria-hidden`). */
    inputProps: FilePickerInputProps;
    /** Same ref as `inputProps.ref`. */
    inputRef: RefObject<HTMLInputElement | null>;
    /** Last validation error, or `null`. */
    error: string | null;
    clearError: () => void;
    /**
     * Validate and commit files from another source (e.g. a drop event). Resolves `true` when
     * the files passed validation and `onFiles` was called.
     */
    handleFiles: (files: File[] | FileList | null) => Promise<boolean>;
}
/**
 * Headless file picker: hidden native input + `open()` so any existing button can open the dialog,
 * with the same validation as `FileUpload` (count, size, accept/extension/MIME allowlist,
 * magic-byte spoofing check, optional content scan). Always re-validate on the server.
 *
 * ```tsx
 * const picker = useFilePicker({ accept: ".csv", onFiles: ([f]) => importCsv(f) });
 * <Button onClick={picker.open}>Import CSV</Button>
 * <input {...picker.inputProps} />
 * ```
 */
declare function useFilePicker(options?: UseFilePickerOptions): UseFilePickerResult;

/**
 * Client-side file validation helpers. Browser checks can be bypassed — always re-validate on the server.
 */
interface FileUploadSecurityOptions {
    /** Lowercase extensions with dot, e.g. [".pdf", ".png"] */
    allowedExtensions?: string[];
    /** e.g. ["application/pdf", "image/png"] */
    allowedMimeTypes?: string[];
    /**
     * When true, file content (magic bytes) must match the declared type.
     * Defaults to true if any allowlist or `accept` is used.
     */
    verifyMagicBytes?: boolean;
    /**
     * Best-effort scan of PDF (and optional text-like) payloads for SQL-injection-like ASCII patterns.
     * Can false-positive on legitimate PDFs with technical text — disable if needed.
     */
    scanPdfForSqlInjection?: boolean;
    /** Bytes read for magic + content scan (default 256 KiB) */
    maxScanBytes?: number;
    /**
     * Refuse files whose content is a program or server-side script (Windows/Linux/macOS
     * executables, `#!` scripts, PHP / JSP / ASP pages) whatever their extension or allow-list.
     * @default true
     */
    blockExecutableContent?: boolean;
}
declare function parseAcceptString(accept: string | undefined): {
    extensions: string[];
    mimes: string[];
};
/**
 * Extensions of programs, scripts and active web content. A file name may not carry one of these
 * anywhere — as its last extension (when there is no allow-list) or hidden before the real one
 * (`invoice.php.xlsx`, `report.exe.csv`).
 */
declare const DANGEROUS_EXTENSIONS: readonly string[];
declare function validateFilename(name: string): string | null;
type DetectedKind = "pdf" | "png" | "jpeg" | "gif" | "webp" | "svg" | "zip"
/** Microsoft compound file (legacy .xls / .doc / .ppt / .msg). */
 | "ole"
/** TrueType / OpenType / WOFF fonts. */
 | "font"
/** Plain text (CSV, TXT, TSV, DAT, JSON, XML …): no binary bytes. */
 | "text"
/** A program or server-side script — never a business document. */
 | "executable" | "unknown";
declare function detectFileKindFromBuffer(buffer: ArrayBuffer): DetectedKind;
/**
 * True when the bytes are plain text: UTF-16 with a byte-order mark, or no NUL byte and almost
 * no control characters (tab, CR, LF, form feed and ESC are allowed).
 */
declare function isLikelyText(buffer: ArrayBuffer): boolean;
declare function validateFileSecurity(file: File, options: FileUploadSecurityOptions & {
    accept?: string;
}): Promise<string | null>;
declare function validateFilesSecurity(files: File[], options: FileUploadSecurityOptions & {
    accept?: string;
}): Promise<string | null>;

/**
 * File picker with drag-and-drop. Uses a native `<input type="file">` (focusable, form-friendly)
 * with optional size limits and client-side security checks (magic bytes, MIME, filename, content scan).
 * Always re-validate uploads on the server.
 */
declare const FileUpload: React__default.NamedExoticComponent<FileUploadProps>;

declare const Dropzone: React__default.NamedExoticComponent<FileUploadProps>;

interface PopoverProps {
    children: ReactNode;
    /** Controlled open state */
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    placement?: PopoverPlacement;
    /**
     * Position the panel against this external element instead of the trigger (e.g. a grid cell
     * or a toolbar). A `PopoverTrigger` becomes optional — drive `open` yourself.
     * Clicks on the anchor do not count as "outside".
     */
    anchorRef?: RefObject<HTMLElement | null>;
}
interface PopoverTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    /** Maps to `aria-haspopup` (menus, dialogs, listbox, etc.). */
    hasPopup?: "dialog" | "menu" | "true" | "listbox";
    /**
     * Render the single child element as the trigger instead of a wrapping `<button>` (Radix-style).
     * Use it with a library `Button` (or any focusable element) to avoid nested buttons. Trigger
     * props, aria attributes, ref and `onClick` are merged onto the child; a child `onClick` that
     * calls `preventDefault()` cancels the toggle.
     * @default false
     */
    asChild?: boolean;
}
interface PopoverAnchorProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /** Use the single child element as the anchor instead of a wrapping `<div>`. @default false */
    asChild?: boolean;
}
interface PopoverContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /** Override default role (dialog for generic popover) */
    role?: "dialog" | "region" | "menu" | "none";
    /**
     * Show a small pointer toward the trigger so the panel reads as anchored to the button/icon.
     * @default true — plain box: pass `showPointer={false}`.
     * `DropdownMenuContent` defaults to `false`.
     */
    showPointer?: boolean;
    /**
     * Stacking order of the portalled panel. Number or any CSS value (e.g. `"var(--app-z-menu)"`).
     * Default: `var(--z-popover, 450)` — above the library Modal (`--z-modal` 400) and Drawer —
     * automatically lifted to one above the highest z-index among the anchor's ancestors, so a menu
     * opened inside a host dialog at z 10000 renders at 10001.
     */
    zIndex?: number | string;
}
interface DropdownMenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onSelect"> {
    children: ReactNode;
    /** Called when item is chosen; menu closes after (unless `closeOnSelect` is false) */
    onSelect?: () => void;
    /** Destructive action styling */
    variant?: "default" | "danger";
    disabled?: boolean;
    /** Press ripple; off when disabled. @default true */
    ripple?: boolean;
    /** Leading icon / adornment (decorative — keep the label as text). */
    icon?: ReactNode;
    /** Secondary text under the label (included in the accessible name). */
    description?: ReactNode;
    /** Trailing hint such as a keyboard shortcut (`⌘C`). Rendered `aria-hidden`. */
    shortcut?: ReactNode;
    /** Indentation level (0 = none); each level adds one spacing step. @default 0 */
    indent?: number;
    /** Close the menu after selection. @default true */
    closeOnSelect?: boolean;
}
interface DropdownMenuCheckboxItemProps extends Omit<DropdownMenuItemProps, "variant"> {
    /** Controlled checked state. */
    checked?: boolean;
    /** Uncontrolled initial state. @default false */
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    /** @default false — toggles keep the menu open */
    closeOnSelect?: boolean;
}
interface DropdownMenuRadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
    children: ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Visible group label (also names the group). */
    label?: ReactNode;
}
interface DropdownMenuRadioItemProps extends Omit<DropdownMenuItemProps, "variant"> {
    value: string;
    /** @default false — choosing keeps the menu open */
    closeOnSelect?: boolean;
}
interface DropdownMenuGroupProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /** Visible group label; also becomes the group's accessible name. */
    label?: ReactNode;
}
interface DropdownMenuLabelProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /** Indentation level to line up with indented / icon rows. @default 0 */
    indent?: number;
}
type DropdownMenuSeparatorProps = HTMLAttributes<HTMLDivElement>;
interface ListboxProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /** Allow multiple selection (`aria-multiselectable`). @default false */
    multiple?: boolean;
}
interface ListboxOptionProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "role"> {
    children: ReactNode;
    /** `aria-selected` + selected styling. @default false */
    selected?: boolean;
    /** `aria-disabled`, skipped by keyboard navigation. @default false */
    disabled?: boolean;
    /** Secondary text under the label. */
    description?: ReactNode;
    /** Leading icon / adornment. */
    icon?: ReactNode;
    /** Trailing adornment (count, shortcut, badge). */
    trailing?: ReactNode;
    /** Indentation level (tree-like lists). @default 0 */
    indent?: number;
    /** Click, Enter or Space. */
    onSelect?: () => void;
    /** Row role. Use "menuitem" inside a custom role="menu". @default "option" */
    role?: "option" | "menuitem" | "treeitem";
}

declare const Popover: React__default.NamedExoticComponent<PopoverProps>;
declare const PopoverTrigger: React__default.ForwardRefExoticComponent<PopoverTriggerProps & React__default.RefAttributes<HTMLButtonElement>>;
/**
 * Positioning anchor other than the trigger (e.g. the whole field around an icon trigger,
 * or a grid cell). Renders a `<div>`, or merges onto its child with `asChild`.
 */
declare const PopoverAnchor: React__default.ForwardRefExoticComponent<PopoverAnchorProps & React__default.RefAttributes<HTMLDivElement>>;
declare const PopoverContent: React__default.NamedExoticComponent<PopoverContentProps>;
/** Same root as `Popover` — use for action menus (Delete, Resend, …). */
declare const DropdownMenu: React__default.NamedExoticComponent<PopoverProps>;
declare const DropdownMenuTrigger: React__default.ForwardRefExoticComponent<Omit<PopoverTriggerProps, "hasPopup"> & React__default.RefAttributes<HTMLButtonElement>>;
declare const DropdownMenuContent: React__default.NamedExoticComponent<Omit<PopoverContentProps, "role">>;
declare const DropdownMenuItem: React__default.NamedExoticComponent<DropdownMenuItemProps & React__default.RefAttributes<HTMLButtonElement>>;
/** Toggle row (`role="menuitemcheckbox"`). Keeps the menu open by default. */
declare const DropdownMenuCheckboxItem: React__default.NamedExoticComponent<DropdownMenuCheckboxItemProps & React__default.RefAttributes<HTMLButtonElement>>;
/** `role="group"` wrapper; `label` renders a `DropdownMenuLabel` that names the group. */
declare const DropdownMenuGroup: React__default.ForwardRefExoticComponent<DropdownMenuGroupProps & React__default.RefAttributes<HTMLDivElement>>;
/** Single-choice group for `DropdownMenuRadioItem`s (`role="group"`). */
declare const DropdownMenuRadioGroup: React__default.ForwardRefExoticComponent<DropdownMenuRadioGroupProps & React__default.RefAttributes<HTMLDivElement>>;
/** Choice row (`role="menuitemradio"`) — must be inside `DropdownMenuRadioGroup`. */
declare const DropdownMenuRadioItem: React__default.NamedExoticComponent<DropdownMenuRadioItemProps & React__default.RefAttributes<HTMLButtonElement>>;
/** Non-interactive heading row inside a menu. */
declare const DropdownMenuLabel: React__default.ForwardRefExoticComponent<DropdownMenuLabelProps & React__default.RefAttributes<HTMLDivElement>>;
/** Horizontal rule between menu sections (`role="separator"`). */
declare const DropdownMenuSeparator: React__default.ForwardRefExoticComponent<DropdownMenuSeparatorProps & React__default.RefAttributes<HTMLDivElement>>;
/**
 * `role="listbox"` container with roving focus (ArrowUp/Down, Home/End, typeahead) over its
 * `ListboxOption`s. Selection state is owned by the caller (`selected` on each option).
 */
declare const Listbox: React__default.ForwardRefExoticComponent<ListboxProps & React__default.RefAttributes<HTMLDivElement>>;
/** Menu-row styled option: selected, disabled, secondary text, icon, trailing slot, indent level. */
declare const ListboxOption: React__default.ForwardRefExoticComponent<ListboxOptionProps & React__default.RefAttributes<HTMLDivElement>>;

/** Viewport (client) coordinates — e.g. `{ x: event.clientX, y: event.clientY }`. */
interface ContextMenuPosition {
    x: number;
    y: number;
}
interface ContextMenuProps {
    children: ReactNode;
    /** Controlled open state (imperative form for grids that compute the cell themselves). */
    open?: boolean;
    /** Uncontrolled initial open state. @default false */
    defaultOpen?: boolean;
    /** Called on every open / close request (right-click, Escape, item select, click outside…). */
    onOpenChange?: (open: boolean) => void;
    /**
     * Controlled anchor point in viewport coordinates. When omitted, `ContextMenuTrigger` records
     * the pointer position of the `contextmenu` event (or the focused element for Shift+F10).
     */
    position?: ContextMenuPosition;
    /** Ignore right-clicks / keyboard invocation on the trigger. @default false */
    disabled?: boolean;
}
interface ContextMenuTriggerProps extends HTMLAttributes<HTMLElement> {
    children: ReactNode;
    /** Merge behaviour onto the single child instead of rendering a wrapping `<div>`. @default false */
    asChild?: boolean;
    /** Let the native browser menu show for this region. @default false */
    disabled?: boolean;
}
interface ContextMenuContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    /**
     * Stacking order (number or CSS value). Default `var(--z-popover, 450)`, lifted above the highest
     * z-index among the trigger's (or invoking element's) ancestors.
     */
    zIndex?: number | string;
    /** Minimum distance kept from the viewport edges in px. @default 8 */
    collisionPadding?: number;
}

interface ContextMenuPlacement {
    top: number;
    left: number;
    maxHeight: number;
}
/**
 * Place a menu of `width` x `height` at `point`, flipping to the left / above the point when it
 * would overflow, then clamping inside the viewport (minus `padding`).
 */
declare function computeContextMenuPosition(point: ContextMenuPosition, width: number, height: number, viewport: {
    width: number;
    height: number;
}, padding?: number): ContextMenuPlacement;

/**
 * ContextMenu — a menu that opens at the pointer.
 *
 * Declarative: wrap a region in `ContextMenuTrigger`; right-click (or Shift+F10 / the Menu key on
 * the focused trigger) opens `ContextMenuContent` at that point. Imperative: omit the trigger and
 * drive `open` + `position` yourself (e.g. a grid that resolves the cell first).
 * Items are the DropdownMenu parts (`ContextMenuItem` = `DropdownMenuItem`, etc.).
 */
declare function ContextMenu({ children, open: openProp, defaultOpen, onOpenChange, position: positionProp, disabled, }: ContextMenuProps): react_jsx_runtime.JSX.Element;
declare namespace ContextMenu {
    var displayName: string;
}
/** Region that opens the menu on right-click, long-press emulation (contextmenu event), Shift+F10 or the Menu key. */
declare const ContextMenuTrigger: React__default.ForwardRefExoticComponent<ContextMenuTriggerProps & React__default.RefAttributes<HTMLElement>>;
/** The menu panel (`role="menu"`), portalled to `<body>` and clamped to the viewport. */
declare const ContextMenuContent: React__default.ForwardRefExoticComponent<ContextMenuContentProps & React__default.RefAttributes<HTMLDivElement>>;
declare const ContextMenuItem: React__default.NamedExoticComponent<DropdownMenuItemProps & React__default.RefAttributes<HTMLButtonElement>>;
declare const ContextMenuCheckboxItem: React__default.NamedExoticComponent<DropdownMenuCheckboxItemProps & React__default.RefAttributes<HTMLButtonElement>>;
declare const ContextMenuRadioGroup: React__default.ForwardRefExoticComponent<DropdownMenuRadioGroupProps & React__default.RefAttributes<HTMLDivElement>>;
declare const ContextMenuRadioItem: React__default.NamedExoticComponent<DropdownMenuRadioItemProps & React__default.RefAttributes<HTMLButtonElement>>;
declare const ContextMenuLabel: React__default.ForwardRefExoticComponent<DropdownMenuLabelProps & React__default.RefAttributes<HTMLDivElement>>;
declare const ContextMenuSeparator: React__default.ForwardRefExoticComponent<DropdownMenuSeparatorProps & React__default.RefAttributes<HTMLDivElement>>;
declare const ContextMenuGroup: React__default.ForwardRefExoticComponent<DropdownMenuGroupProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * TextAreaProps
 * - Omit attributes that we manage differently (size, onChange signature).
 * - onChange returns (value, event) for simpler integration.
 */
interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size' | 'onChange' | 'rows' | 'maxLength'> {
    /** Visible label. Accepts any node (rendered inside the `<label>`). */
    label?: React__default.ReactNode;
    /**
     * size: matches UX4G / Bootstrap form-control sizes
     * '' means default
     */
    size?: 'sm' | 'md' | 'lg' | '';
    containerClass?: string;
    rows?: number;
    /**
     * Native `maxLength`. **No limit when omitted** (since 0.0.4; previously defaulted to 500 and
     * silently truncated longer text). With `showCount`, the counter shows `n / max` or just `n`.
     */
    maxLength?: number;
    fullWidth?: boolean;
    helperText?: string;
    errorMessage?: string;
    showCount?: boolean;
    status?: 'error' | 'warning' | 'success';
    resize?: 'none' | 'vertical' | 'horizontal' | 'both';
    rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'pill';
    /**
     * Run the sanitizer on every change. Off by default. When on, `removeChars` (default `/<>@#`),
     * `removeEmojis` (default `true`) and `normalizeAccents` (default `true`) apply — so typed text
     * IS altered. Pass `removeEmojis={false}` etc. to opt out of individual steps.
     */
    sanitize?: boolean;
    removeChars?: string;
    removeEmojis?: boolean;
    normalizeAccents?: boolean;
    toCase?: 'U' | 'L' | 'C' | '';
    /**
     * onChange callback signature:
     *  (value: string, event: ChangeEvent<HTMLTextAreaElement>) => void
     * allows easy consumption without reading event.target.value externally
     */
    onChange?: (value: string, event: ChangeEvent<HTMLTextAreaElement>) => void;
    value?: string;
    defaultValue?: string;
    className?: string;
    ariaLabel?: string;
}

/**
 * UX4G TextArea component
 *
 * - Controlled or uncontrolled usage supported
 * - Optional sanitization via text-validator (`sanitize`, off by default)
 * - Uses size classes consistent with UX4G/Bootstrap
 * - `ref` is forwarded to the native `<textarea>`
 * - No character limit unless `maxLength` is passed
 */
declare const TextArea: React__default.ForwardRefExoticComponent<TextAreaProps & React__default.RefAttributes<HTMLTextAreaElement>>;

type ProgressBarType = "line" | "circle";
type ProgressBarSize = "xs" | "sm" | "md" | "lg";
type ProgressBarAnimation = "none" | "smooth" | "pulse" | "stripes-flow";
interface ProgressBarProps {
    value: number;
    type?: ProgressBarType;
    customColor?: string;
    gradient?: string;
    trackColor?: string;
    striped?: boolean;
    animated?: boolean;
    animation?: ProgressBarAnimation;
    showLabel?: boolean;
    label?: string;
    size?: ProgressBarSize;
    className?: string;
    height?: string;
    width?: string;
    ariaLabel?: string;
    stepCount?: number;
    formCount?: number;
    showValue?: boolean;
    strokeWidth?: number;
    rounded?: boolean;
}

declare const ProgressBar: React__default.FC<ProgressBarProps>;

interface GradientTextProps {
    children: React__default.ReactNode;
    /** Render element. Default: span */
    as?: keyof React__default.JSX.IntrinsicElements;
    /** Custom gradient. Defaults to brand primary -> brand secondary. */
    gradient?: string;
    /** Fallback text color for environments without background-clip support. */
    fallbackColor?: string;
    className?: string;
    style?: React__default.CSSProperties;
}

declare const GradientText: React__default.NamedExoticComponent<GradientTextProps>;

type TooltipPlacement = "auto" | "top" | "bottom" | "left" | "right";
/**
 * Props of the legacy icon tooltip (`ToolTip`).
 * @deprecated Use `Tooltip` (`TooltipProps`) from the Tooltip molecule — `ToolTip` is now a thin wrapper over it.
 */
interface TooltipIconProps extends Omit<React__default.HTMLAttributes<HTMLSpanElement>, "content"> {
    tooltipText: string;
    content?: React__default.ReactNode;
    children?: React__default.ReactNode;
    placement?: TooltipPlacement;
    tooltipContentIcon?: IconSource;
    delay?: number;
    closeDelay?: number;
    size?: number;
    color?: string;
    className?: string;
    iconToolTip?: IconSource;
    maxWidth?: number | string;
    variant?: "dark" | "light";
    /**
     * Stacking order of the bubble (number or CSS value). @default "var(--z-tooltip-top, 600)" —
     * above Modal / Drawer / Popover — lifted one above the highest z-index among the trigger's
     * ancestors (the bubble is portalled to `<body>` by the canonical `Tooltip`).
     */
    zIndex?: number | string;
}

/**
 * ToolTip — icon trigger (focusable `span role="button"`, `aria-label={tooltipText}`; Enter/Space toggle)
 * with a hover/focus bubble.
 *
 * Thin wrapper over the canonical {@link Tooltip} molecule: the bubble is portalled, flips on
 * collision, is hoverable and Escape-dismissable (WCAG 1.4.13). Public props are unchanged.
 *
 * @deprecated Use `Tooltip` (molecule) around your own focusable trigger. `ToolTip` stays exported
 * for backward compatibility.
 */
declare const ToolTip: React__default.ForwardRefExoticComponent<TooltipIconProps & React__default.RefAttributes<HTMLSpanElement>>;

/** §26 — bordered (static), elevated (interactive), withIndicator (selected row). Legacy: outlined, filled */
type CardVariantName = "bordered" | "elevated" | "withIndicator" | "outlined" | "filled";
/** Root padding rhythm — matches common card density patterns (see shadcn Card `size`). */
type CardSize = "default" | "sm";
interface CardProps extends Omit<React__default.HTMLAttributes<HTMLDivElement>, "title"> {
    /** Compact padding and gaps (`sm`) vs default dashboard density. Ignored when `padding` is set. */
    size?: CardSize;
    title?: React__default.ReactNode;
    subtitle?: React__default.ReactNode;
    extra?: React__default.ReactNode;
    cover?: React__default.ReactNode;
    actions?: React__default.ReactNode;
    actionsAlign?: "left" | "center" | "right" | "between";
    footer?: React__default.ReactNode;
    /** @deprecated Prefer `variant="bordered"` — default true only affects legacy `outlined` */
    bordered?: boolean;
    hoverable?: boolean;
    variant?: CardVariantName;
    /** Shadow tier when elevated / withIndicator */
    elevation?: "none" | "sm" | "md" | "lg";
    /**
     * Selected state. `withIndicator` → left bar (§26). `bordered` → strong 2px outline
     * (option tiles). When `interactive`, also exposed as `aria-pressed`.
     */
    selected?: boolean;
    /**
     * Clickable tile: hover border, pointer cursor, visible focus ring. With `onClick` and no
     * explicit `role`, the card becomes `role="button"` + `tabIndex=0` and activates on Enter/Space.
     * Without `onClick` it is visual only (hover + pointer) — use when the card sits inside a link.
     * Do not nest other interactive controls inside an interactive card.
     */
    interactive?: boolean;
    /** Padding — token string or number (px); overrides `size` default padding */
    padding?: number | string;
    /** Radius token string or number (px) */
    radius?: number | string;
}
interface CardHeaderProps extends React__default.HTMLAttributes<HTMLDivElement> {
}
interface CardTitleProps extends React__default.HTMLAttributes<HTMLHeadingElement> {
    /** Heading level for accessibility (default 3). */
    as?: "h2" | "h3" | "h4" | "h5" | "h6" | "div";
}
interface CardDescriptionProps extends React__default.HTMLAttributes<HTMLParagraphElement> {
    as?: "p" | "div";
}
interface CardActionProps extends React__default.HTMLAttributes<HTMLDivElement> {
}
interface CardContentProps extends React__default.HTMLAttributes<HTMLDivElement> {
    /** Use for full-bleed media — removes horizontal padding (still respects vertical rhythm). */
    noPadding?: boolean;
}
interface CardFooterProps extends React__default.HTMLAttributes<HTMLDivElement> {
    /** When false, footer has no top border (e.g. subtle metadata under content). */
    borderTop?: boolean;
}

declare const CardHeader: React__default.ForwardRefExoticComponent<CardHeaderProps & React__default.RefAttributes<HTMLDivElement>>;
declare const CardTitle: React__default.ForwardRefExoticComponent<CardTitleProps & React__default.RefAttributes<HTMLHeadingElement>>;
declare const CardDescription: React__default.ForwardRefExoticComponent<CardDescriptionProps & React__default.RefAttributes<HTMLParagraphElement>>;
declare const CardAction: React__default.ForwardRefExoticComponent<CardActionProps & React__default.RefAttributes<HTMLDivElement>>;
declare const CardContent: React__default.ForwardRefExoticComponent<CardContentProps & React__default.RefAttributes<HTMLDivElement>>;
declare const CardFooter: React__default.ForwardRefExoticComponent<CardFooterProps & React__default.RefAttributes<HTMLDivElement>>;
declare const Card: React__default.ForwardRefExoticComponent<CardProps & React__default.RefAttributes<HTMLDivElement>> & {
    Header: React__default.ForwardRefExoticComponent<CardHeaderProps & React__default.RefAttributes<HTMLDivElement>>;
    Title: React__default.ForwardRefExoticComponent<CardTitleProps & React__default.RefAttributes<HTMLHeadingElement>>;
    Description: React__default.ForwardRefExoticComponent<CardDescriptionProps & React__default.RefAttributes<HTMLParagraphElement>>;
    Action: React__default.ForwardRefExoticComponent<CardActionProps & React__default.RefAttributes<HTMLDivElement>>;
    Content: React__default.ForwardRefExoticComponent<CardContentProps & React__default.RefAttributes<HTMLDivElement>>;
    Footer: React__default.ForwardRefExoticComponent<CardFooterProps & React__default.RefAttributes<HTMLDivElement>>;
};

declare const Avatar: React__default.FC<AvatarProps>;

interface DatePickerProps {
    value?: string;
    onChange?: (val: string) => void;
    label?: string;
    placeholder?: string;
    startPlaceholder?: string;
    endPlaceholder?: string;
    range?: boolean;
    className?: string;
    helperText?: string;
    disabled?: boolean;
    /** Display format: DD-MM-YYYY (default), MM/DD/YYYY, YYYY-MM-DD, etc. Input accepts flexible formats; output uses this format. */
    dateFormat?: string;
    minDate?: string;
    maxDate?: string;
    validate?: (val: string) => boolean;
    onValidate?: (valid: boolean) => void;
    error?: string;
    required?: boolean;
    fullWidth?: boolean;
    size?: "sm" | "md" | "lg";
    rounded?: "0" | "1" | "2" | "3" | "4" | "5" | "pill";
    variant?: "outlined" | "filled" | "underlined";
    status?: "error" | "warning" | "success";
    rangeSeparator?: string;
    /** Input id. Inside a `FormField` the field's control id is used when omitted. (Single mode.) */
    id?: string;
    /** Form field name for the text input. (Single mode.) */
    name?: string;
    /** Accessible name when there is no visible `label` and no enclosing `FormField`. (Single mode.) */
    ariaLabel?: string;
}

declare const DatePicker: React__default.FC<DatePickerProps>;

type CalendarAnimation = "none" | "slide" | "fade" | "scale";
type CalendarSize = "sm" | "md" | "lg";
/** Card-like elevation levels */
type CalendarElevation = "none" | "sm" | "md" | "lg";
/** Visual variant aligned with Card component */
type CalendarVariant = "outlined" | "elevated" | "filled";
/** Theme tokens for dynamic styling. All values are optional; defaults apply when omitted. */
interface CalendarTheme {
    /** Primary/accent color (selected date, nav hover) */
    primary?: string;
    /** Primary hover state */
    primaryHover?: string;
    /** Text color on primary background */
    primaryText?: string;
    /** Range highlight background */
    rangeBackground?: string;
    /** Today highlight background */
    todayBackground?: string;
    /** Today ring/border color */
    todayRing?: string;
    /** Main text color */
    text?: string;
    /** Secondary text (weekdays, other month) */
    textSecondary?: string;
    /** Disabled text color */
    textDisabled?: string;
    /** Calendar background */
    background?: string;
    /** Border color */
    border?: string;
    /** Select/dropdown border */
    selectBorder?: string;
    /** Focus ring color */
    focusRing?: string;
    /** Container padding (px) */
    padding?: number | string;
    /** Gap between cells (px) */
    gap?: number | string;
    /** Cell min height (px) */
    cellSize?: number | string;
    /** Container border radius (px) */
    borderRadius?: number | string;
    /** Cell border radius (px) */
    cellRadius?: number | string;
    /** Nav button size (px) */
    navButtonSize?: number | string;
    /** Font size for cells */
    cellFontSize?: number | string;
    /** Font size for weekday headers */
    weekdayFontSize?: number | string;
    /** Font family */
    fontFamily?: string;
    /** Max width (px or string) */
    maxWidth?: number | string;
    /** Box shadow (overrides elevation when set) */
    boxShadow?: string;
}
type CalendarCaptionLayout = "label" | "dropdown" | "menus";
interface CalendarProps {
    /**
     * Controlled visible month (first day of month). Pair with `onMonthChange`.
     * When omitted, month follows selection or internal state.
     */
    month?: Date;
    /**
     * Hide caption row navigation and month/year controls (use when embedding in a parent that provides nav).
     */
    hideNavigation?: boolean;
    /**
     * Month/year header: `"label"` (title only), `"dropdown"` (native selects), `"menus"` (button + anchored lists; default — no bordered native selects).
     * @default "menus"
     */
    captionLayout?: CalendarCaptionLayout;
    /** Selected date (controlled) */
    value?: Date | null;
    /** Callback when date is selected */
    onChange?: (date: Date | null) => void;
    /** Default selected date (uncontrolled) */
    defaultValue?: Date | null;
    /** Minimum selectable date */
    minDate?: Date | string;
    /** Maximum selectable date */
    maxDate?: Date | string;
    /** Disable the calendar */
    disabled?: boolean;
    /** Read-only mode (no selection) */
    readOnly?: boolean;
    /** Show week numbers in the first column */
    showWeekNumbers?: boolean;
    /** Full width calendar */
    fullWidth?: boolean;
    /** Additional CSS class */
    className?: string;
    /** Custom render for each date cell */
    dateCellRender?: (date: Date) => React.ReactNode;
    /** Callback when visible month changes */
    onMonthChange?: (date: Date) => void;
    /** Callback when visible year changes */
    onYearChange?: (date: Date) => void;
    /** First day of week: 0 = Sunday, 1 = Monday */
    firstDayOfWeek?: 0 | 1;
    /** Enable date range selection */
    mode?: "single" | "range";
    /** Selected range (for range mode) */
    rangeValue?: [Date | null, Date | null];
    /** Callback when range changes (for range mode) */
    onRangeChange?: (range: [Date | null, Date | null]) => void;
    /** Disable specific dates */
    disabledDate?: (date: Date) => boolean;
    /** Month transition animation: none | slide | fade | scale */
    animation?: CalendarAnimation;
    /** Enable cell hover animations */
    cellHoverAnimation?: boolean;
    /** Visual variant: outlined | elevated | filled (Card-like) */
    variant?: CalendarVariant;
    /** Elevation: none | sm | md | lg (Card-like) */
    elevation?: CalendarElevation;
    /** Show border */
    bordered?: boolean;
    /** Lift on hover (Card-like) */
    hoverable?: boolean;
    /** Border radius (px or string). Overrides theme.borderRadius when set. */
    radius?: number | string;
    /** Size: sm | md | lg */
    size?: CalendarSize;
    /** Theme overrides for colors, spacing, radii, etc. */
    theme?: Partial<CalendarTheme>;
    /** Additional inline styles for root element */
    style?: React.CSSProperties;
    /** Per-part style overrides */
    styles?: {
        root?: React.CSSProperties;
        header?: React.CSSProperties;
        navButton?: React.CSSProperties;
        select?: React.CSSProperties;
        weekday?: React.CSSProperties;
        cell?: React.CSSProperties;
    };
}

declare const Calendar: React__default.FC<CalendarProps>;

/**
 * - `boxes` — one input per character (default; best for SMS codes)
 * - `outlined` / `filled` / `underlined` — a single input holding the whole code
 */
type OtpBoxVariant = "outlined" | "filled" | "underlined" | "boxes";
/** Cell / input size. `sm` 40px · `md` 44px · `lg` 48px cells. */
type OtpBoxSize = "sm" | "md" | "lg";
/** Accepted characters. Drives filtering, `inputMode` and `pattern`. */
type OtpBoxType = "numeric" | "alphanumeric" | "alphabet";
/** Imperative handle exposed through `ref`. */
interface OtpBoxHandle {
    /** Focus a cell (boxes) or the input. Without an index: the first empty cell. */
    focus: (index?: number) => void;
    /** Empty the code, fire `onChange("")` and focus the first cell. */
    clear: () => void;
    /** Current value. */
    getValue: () => string;
}
interface OtpBoxProps {
    /** Number of characters. @default 6 */
    length?: number;
    /** Render characters as "•" (the real value is still emitted). @default false */
    mask?: boolean;
    /**
     * Current value. The box keeps its own state and re-syncs whenever this prop changes, so it
     * works both controlled (`value` + `onChange`) and uncontrolled.
     */
    value?: string;
    /** Initial value when `value` is not passed. */
    defaultValue?: string;
    /** @default "numeric" */
    type?: OtpBoxType;
    /** @default "boxes" */
    variant?: OtpBoxVariant;
    /** @default "md" */
    size?: OtpBoxSize;
    /** Fires on every edit with the filtered value. */
    onChange?: (value: string) => void;
    /** Fires once every character has been entered (typing, paste or SMS autofill). */
    onComplete?: (value: string) => void;
    /** Focus the first cell on mount. @default false */
    autoFocus?: boolean;
    /** Form field name. Renders a hidden input carrying the real (unmasked) value. */
    name?: string;
    /** Base id. Single-input variants use it as the input id; boxes use `${id}-0`, `${id}-1`, … */
    id?: string;
    /** Visible label. Names the group (boxes) or the input (single variants). */
    label?: string;
    /** Accessible name used when there is no visible `label`. @default "One-time code" */
    ariaLabel?: string;
    /**
     * Per-cell accessible name. Default: "Digit 2 of 6" (numeric) / "Character 2 of 6" (others).
     * `index` is zero-based.
     */
    getCellLabel?: (index: number, length: number) => string;
    /** Error message. Sets `aria-invalid` and is linked via `aria-describedby`. */
    error?: string;
    /**
     * Show a built-in message when the code is incomplete. It appears only after focus leaves the
     * field (never mid-typing). @default true
     */
    showValidation?: boolean;
    /** Message for the incomplete-code check. @default "Please enter correct OTP" */
    incompleteMessage?: string;
    /** Marks the field required (`aria-required` on the inputs). @default false */
    required?: boolean;
    disabled?: boolean;
    className?: string;
    /** Extra class on the root (kept for compatibility — same element as `className`). */
    containerClass?: string;
}

/**
 * OtpBox — one-time-code entry. `variant="boxes"` (default) renders one input per character inside a
 * labelled `role="group"`; the other variants render a single input. Supports SMS autofill
 * (`autocomplete="one-time-code"`), full-code paste, arrow/Home/End/Backspace navigation,
 * `onComplete`, form submission via `name`, and an imperative `focus()` / `clear()` handle.
 */
declare const OtpBox: React__default.ForwardRefExoticComponent<OtpBoxProps & React__default.RefAttributes<OtpBoxHandle>>;

interface DividerProps {
    children?: React.ReactNode;
    className?: string;
    /** "horizontal" | "vertical" or "row" | "column" (row = horizontal, column = vertical) */
    orientation?: "horizontal" | "vertical" | "row" | "column";
    length?: string;
    thickness?: string | number;
    /** Line colour. Default: `--color-border-subtle` (Ion Mist-60 on light; same token as modal/card/tab separators). */
    color?: string;
    variant?: "solid" | "dashed" | "dotted";
    align?: "start" | "center" | "end";
    /** When children present: "above" = line above text, "center" = lines both sides, "below" = line below text */
    textPosition?: "above" | "center" | "below";
    margin?: string | number;
    inset?: string | number;
    style?: React.CSSProperties;
}

declare const Divider: React__default.FC<DividerProps>;

type FeedbackVisualTone = "neutral" | "info" | "success" | "warning" | "danger";
/** Shared size scale across all feedback shells. */
type FeedbackSize = "sm" | "md" | "lg";
interface EmptyStateProps {
    /** Primary heading ("No results", "Nothing here yet") */
    title: ReactNode;
    /** Supporting copy beneath the heading */
    description?: ReactNode;
    /**
     * Decorative glyph, `<Icon />`, or small illustration.
     * Supply `aria-hidden="true"` on decorative nodes or use `iconLabel` for labelled icons.
     */
    icon?: ReactNode;
    /** Accessible label for the icon when it is not purely decorative */
    iconLabel?: string;
    /** Large illustration or image rendered above the heading */
    image?: ReactNode;
    /** Primary CTA */
    action?: ReactNode;
    /**
     * Secondary CTAs or links rendered below the primary action.
     * Accepts any ReactNode — buttons, hyperlinks, etc.
     */
    extra?: ReactNode;
    className?: string;
    /** @default "status" */
    role?: "status" | "region";
    /** @default "polite" */
    "aria-live"?: "off" | "polite";
    /** Visually subdued treatment for dense layouts */
    compact?: boolean;
    /** @default "md" */
    size?: FeedbackSize;
    /** Text/content alignment — default centered, `"start"` for list panels & drawers */
    align?: "center" | "start";
    tone?: Extract<FeedbackVisualTone, "neutral" | "info" | "success" | "warning">;
    "data-testid"?: string;
}
interface ErrorStateProps {
    /** Default: "Something went wrong" */
    title?: ReactNode;
    /** Default: apology + guidance */
    description?: ReactNode;
    /** Large illustration / animated SVG rendered above the heading */
    image?: ReactNode;
    /** Optional icon override — component supplies a default danger icon when `tone="danger"` */
    icon?: ReactNode;
    /** Hide the default status icon even when the component would show one */
    hideIcon?: boolean;
    /** Optional visible diagnostics for support desks */
    details?: ReactNode;
    /** Label for the primary retry button. Default: "Try again" */
    retryLabel?: string;
    /** When provided, renders a primary retry button */
    onRetry?: () => void;
    /**
     * Additional actions or links rendered below the retry button.
     * Useful for "Go home", "Contact support", etc.
     */
    extra?: ReactNode;
    className?: string;
    tone?: FeedbackVisualTone;
    compact?: boolean;
    /** @default "md" */
    size?: FeedbackSize;
    align?: "center" | "start";
    /**
     * Live politeness — defaults to `"assertive"` when `role="alert"`, `"polite"` when `role="status"`.
     * Override to `"polite"` for non-blocking inline errors.
     */
    "aria-live"?: "off" | "polite" | "assertive";
    /** @default "alert" when `details` or `onRetry` is present, otherwise "status" */
    role?: "alert" | "status";
    "data-testid"?: string;
}
interface OfflineBannerProps {
    /**
     * Primary headline of the banner.
     * Default: "No internet connection."
     */
    headline?: ReactNode;
    /** Secondary guidance line below the headline */
    message?: ReactNode;
    /** Icon/glyph rendered before the text block. Supply `aria-hidden` on decorative nodes. */
    leadingIcon?: ReactNode;
    /**
     * Optional large illustration rendered above the headline (Zone 4 usage).
     * Use `<OfflineAnimation />` for the built-in animated SVG.
     */
    image?: ReactNode;
    /** Label for the retry button. Default: "Retry" */
    actionLabel?: string;
    onRetry?: () => void;
    /** When provided, renders a dismiss (close) button and calls this on click */
    onDismiss?: () => void;
    /** Accessible label for the dismiss button. Default: "Dismiss" */
    dismissLabel?: string;
    className?: string;
    sticky?: boolean;
    tone?: Extract<FeedbackVisualTone, "neutral" | "warning">;
    compact?: boolean;
    /** @default "status" */
    role?: "status";
}
type FeedbackStateVariant = "empty" | "error" | "offline" | "success" | "info";
type FeedbackStateProps = ({
    variant: "empty";
} & EmptyStateProps) | ({
    variant: "error";
} & ErrorStateProps) | ({
    variant: "offline";
} & OfflineBannerProps) | ({
    variant: "success";
} & EmptyStateProps) | ({
    variant: "info";
} & EmptyStateProps);

/**
 * Variant-driven molecule — mirrors the `Card` / `Button` pattern in this kit.
 *
 * | variant   | delegates to  | default tone        |
 * |-----------|---------------|---------------------|
 * | "empty"   | `EmptyState`  | neutral             |
 * | "success" | `EmptyState`  | success (auto-icon) |
 * | "info"    | `EmptyState`  | info    (auto-icon) |
 * | "error"   | `ErrorState`  | danger  (auto-icon) |
 * | "offline" | `OfflineBanner` | warning            |
 *
 * Prefer dedicated imports (`EmptyState`, `ErrorState`, …) for explicit JSX; prefer
 * `FeedbackState variant="…"` for phase-machine switches from `useAsyncContentPhase`.
 */
declare function FeedbackState(props: FeedbackStateProps): react_jsx_runtime.JSX.Element;

declare function ErrorState({ title, description, image, icon, hideIcon, details, retryLabel, onRetry, extra, className, tone, compact, size, align, "aria-live": ariaLive, role, "data-testid": testId, }: ErrorStateProps): react_jsx_runtime.JSX.Element;

declare function OfflineBanner({ headline, message, leadingIcon, image, actionLabel, onRetry, onDismiss, dismissLabel, className, sticky, tone, compact, role, }: OfflineBannerProps): react_jsx_runtime.JSX.Element;

declare function EmptyState({ title, description, icon, iconLabel, image, action, extra, className, role, compact, size, align, tone, "aria-live": ariaLive, "data-testid": testId, }: EmptyStateProps): react_jsx_runtime.JSX.Element;

interface IllustrationProps {
    /** Width & height in px. Default: 120 */
    size?: number;
    className?: string;
    "aria-hidden"?: boolean | "true" | "false";
}
/**
 * Animated empty inbox / tray — floats gently and shows dotted empty lines.
 * Used as the default illustration for `EmptyState`.
 */
declare function NoDataAnimation({ size, className, "aria-hidden": ariaHidden }: IllustrationProps): react_jsx_runtime.JSX.Element;
/** Animated magnifier with a ✕ — for "no results found" empty states. */
declare function NoSearchResultsAnimation({ size, className, "aria-hidden": ariaHidden }: IllustrationProps): react_jsx_runtime.JSX.Element;
/** Animated error shield — pulses to draw attention. */
declare function ErrorAnimation({ size, className, "aria-hidden": ariaHidden }: IllustrationProps): react_jsx_runtime.JSX.Element;
/**
 * Animated no-wifi / disconnected illustration.
 * Wifi arcs fade out one-by-one to suggest lost connection.
 */
declare function OfflineAnimation({ size, className, "aria-hidden": ariaHidden }: IllustrationProps): react_jsx_runtime.JSX.Element;
/** Animated checkmark in a circle — for success / confirmed states. */
declare function SuccessAnimation({ size, className, "aria-hidden": ariaHidden }: IllustrationProps): react_jsx_runtime.JSX.Element;
/** Animated info circle — subtle pulse for informational notices. */
declare function InfoAnimation({ size, className, "aria-hidden": ariaHidden }: IllustrationProps): react_jsx_runtime.JSX.Element;
declare const FEEDBACK_ANIMATIONS: {
    readonly empty: typeof NoDataAnimation;
    readonly "no-search": typeof NoSearchResultsAnimation;
    readonly error: typeof ErrorAnimation;
    readonly offline: typeof OfflineAnimation;
    readonly success: typeof SuccessAnimation;
    readonly info: typeof InfoAnimation;
};
type FeedbackAnimationName = keyof typeof FEEDBACK_ANIMATIONS;

interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
    icon?: React__default.ReactNode | string;
    iconPosition?: "left" | "right";
}
/** Native `<optgroup>` section — use with `Select` for grouped plain-text options. */
interface SelectOptionGroup {
    label: string;
    options: SelectOption[];
}
type SelectSize = "sm" | "md" | "lg";
interface SelectProps extends Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
    label?: string;
    /**
     * Flat option list. Ignored when `groups` is provided.
     * @default []
     */
    options?: SelectOption[];
    /**
     * Grouped options as native `<optgroup>` sections. When set, `options` is ignored.
     */
    groups?: SelectOptionGroup[];
    placeholder?: string;
    /**
     * @deprecated Native `<select>` cannot filter options in the DOM. Use **`Combobox`** with `searchable` for search.
     */
    liveSearch?: boolean;
    customClass?: string;
    /**
     * Error message. Sets `aria-invalid`, forces the error status (wins over `status`) and is linked
     * to the control with `aria-describedby`. Replaces `helperText` while set.
     */
    error?: string;
    helperText?: string;
    showIcons?: boolean;
    onValueChange?: (value: string, option?: SelectOption) => void;
    fullWidth?: boolean;
    /**
     * Control-height tier — matches `Input` sm/md/lg (`--button-height-sm` / `--button-height-lg` / `3rem`).
     * Rendered as `data-size` on the `<select>`.
     * @default "md"
     */
    size?: SelectSize;
    rounded?: "0" | "1" | "2" | "3" | "4" | "5" | "pill";
    status?: "error" | "warning" | "success";
    allowPlaceholderSelection?: boolean;
    /**
     * When true, an overlay chevron rotates while the native picker is open (tracked from pointer /
     * opener keys, reset on change, blur and other keys). Focus stays on the control after a pick.
     * @default true
     */
    animatedChevron?: boolean;
    /**
     * Native `required`. When Select renders its own `label`, a visible `*` marker is added
     * (the native attribute already announces "required").
     */
    required?: boolean;
}

declare const Select: React__default.ForwardRefExoticComponent<SelectProps & React__default.RefAttributes<HTMLSelectElement>>;

interface ComboboxOption {
    value: string;
    label: string;
    disabled?: boolean;
    /** Shown in the list and in the trigger when this option is selected (single). */
    icon?: ReactNode;
}
interface ComboboxGroup {
    label: string;
    options: ComboboxOption[];
}
interface ComboboxProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
    /** Field label above the control. */
    label?: string;
    /** Flat list. Ignored when `groups` is provided. */
    options?: ComboboxOption[];
    /** Grouped sections (search filters within each group). */
    groups?: ComboboxGroup[];
    searchable?: boolean;
    searchPlaceholder?: string;
    /** When true, value is `string[]` and options toggle on click. */
    multiple?: boolean;
    placeholder?: string;
    value?: string | string[];
    defaultValue?: string | string[];
    onValueChange?: (value: string | string[], optionsOrOption?: ComboboxOption | ComboboxOption[]) => void;
    disabled?: boolean;
    error?: string;
    helperText?: string;
    fullWidth?: boolean;
    size?: "sm" | "md" | "lg";
    className?: string;
    id?: string;
    /** Minimum width of the dropdown panel (matches trigger by default via popover). */
    listMinWidth?: number;
}

declare const Combobox: React__default.NamedExoticComponent<ComboboxProps>;

type ModalAnimation = "none" | "fade" | "slide" | "scale";
/** `"fullscreen"` fills the whole viewport (no margin, no radius) — for full-page editors / workspaces. */
type ModalSize = "sm" | "md" | "lg" | "xl" | "xxl" | "fullscreen";
/**
 * Attributes passed through to the Modal's outermost root element (`.modal-root`, which wraps the
 * backdrop and the dialog). Use for `data-*` hooks (e.g. `data-anchored-popover`), test ids, etc.
 */
type ModalRootProps = React.HTMLAttributes<HTMLDivElement> & {
    [dataAttr: `data-${string}`]: string | number | boolean | undefined;
};
/**
 * - `"inside"` (default): the dialog is capped to the viewport and only the body scrolls; header and footer stay fixed.
 * - `"outside"`: the dialog grows with its content and the whole dialog scrolls inside the viewport.
 */
type ModalScrollBehavior = "inside" | "outside";
/**
 * Cancelable event passed to `onOpenAutoFocus` / `onCloseAutoFocus`.
 * Call `event.preventDefault()` to stop the Modal's built-in focus move.
 */
type ModalAutoFocusEvent = Event;
/**
 * Focus behaviour: on open, focus moves to `initialFocusRef`, else the first focusable element,
 * else the dialog. Tab is trapped inside. **On close, focus returns to the element that was focused
 * when the modal opened** (added in Sprint 1; earlier versions left focus on `<body>`). Opt out per
 * instance with `onCloseAutoFocus={(e) => e.preventDefault()}`.
 *
 * Stacking: Modal and Drawer share an overlay stack (`overlayStack.ts`). Only the top-most layer
 * handles Escape and backdrop clicks, so one Escape closes one layer.
 */
interface ModalProps {
    /** Whether the modal is open */
    isOpen: boolean;
    /** Called when modal should close (backdrop click, escape, close button) */
    onClose: () => void;
    /**
     * Modal title — the dialog's accessible name (`aria-labelledby`). A string or any ReactNode
     * (e.g. a code badge + text). When it is not plain text, pass `ariaLabel` for a clean accessible name.
     */
    title: React.ReactNode;
    /**
     * Explicit accessible name. When set it is used as `aria-label` instead of `aria-labelledby` → title.
     * Also names the dialog when `hideHeader` is set.
     */
    ariaLabel?: string;
    /**
     * Supporting content rendered under the title (in a block `<div>`, so paragraphs / lists are fine)
     * and wired to the dialog's `aria-describedby`. Not rendered when `hideHeader` is set.
     */
    description?: React.ReactNode;
    /** Extra controls rendered in the title bar, before the close (X) button (e.g. Export, Copy). */
    headerActions?: React.ReactNode;
    /**
     * Guard run before any user-initiated close (Escape, backdrop, close button, Cancel). Return `false`
     * (or a promise resolving to `false`) to keep the modal open — e.g. an unsaved-changes check.
     * Repeat close requests are ignored while a returned promise is pending.
     */
    onBeforeClose?: () => boolean | Promise<boolean>;
    /**
     * `false` makes the body a fixed, non-scrolling flex column (`overflow: hidden`) so children own
     * their scroll — for multi-pane dialogs. @default true
     */
    bodyScroll?: boolean;
    /** Extra class on the body element. */
    bodyClassName?: string;
    /**
     * `false` disables all open/close animation and transforms on the dialog (no `transform` is ever
     * applied), and closes immediately. Use when the modal hosts dnd-kit `DragOverlay` or other
     * `position: fixed` content that a transformed ancestor would shift. @default true
     */
    animate?: boolean;
    /** Attributes spread onto the outermost root (`.modal-root`), e.g. `{ "data-anchored-popover": "" }`. */
    rootProps?: ModalRootProps;
    /** Modal body content */
    children: React.ReactNode;
    /** Called when confirm button is clicked */
    onConfirm?: () => void;
    /** Confirm button text */
    confirmText?: string;
    /** Disable confirm button */
    confirmDisabled?: boolean;
    /**
     * Show the confirm Button's loading state (spinner, `aria-busy`) and ignore further confirm clicks
     * until it is cleared — set it while `onConfirm`'s async work runs. @default false
     */
    confirmLoading?: boolean;
    /** Cancel button text */
    cancelText?: string;
    /** Show cancel button */
    showCancel?: boolean;
    /** Hide footer */
    hideFooter?: boolean;
    /** Custom footer content (fixed below the scrolling body); replaces the Cancel/Confirm pair */
    footer?: React.ReactNode;
    /** Modal size */
    size?: ModalSize;
    /** DOM id for accessibility */
    id?: string;
    /** Show close (X) button in header */
    showCloseButton?: boolean;
    /** Stacked modals: separate backdrop for nested modals */
    isStackedBackground?: boolean;
    /** z-index for the modal layer (backdrop; the dialog sits at `zIndex + 1`). @default 400 (`--z-modal`) */
    zIndex?: number;
    /** Icon for title: URL, import, or inline React element */
    titleIcon?: React.ReactNode | string | {
        src: string;
    } | {
        default: string;
    };
    /** Title icon size */
    titleIconSize?: number;
    /** Animation: none, fade, slide, scale */
    animation?: ModalAnimation;
    /** Duration in ms for enter/exit */
    animationDuration?: number;
    /** Wait for exit animation before unmounting */
    closeAfterTransition?: boolean;
    /** Whether clicking backdrop closes modal */
    closeOnBackdropClick?: boolean;
    /** Whether pressing Escape closes modal */
    closeOnEscape?: boolean;
    /** Custom class for modal content */
    className?: string;
    /** Hide header (title + close button) - for custom layouts like AlertDialog */
    hideHeader?: boolean;
    /** Element to focus when the modal opens. Defaults to the first focusable element, then the dialog. */
    initialFocusRef?: React.RefObject<HTMLElement | null>;
    /** Where overflow scrolls — see `ModalScrollBehavior`. @default "inside" */
    scrollBehavior?: ModalScrollBehavior;
    /** Fill the whole viewport (no margin, no radius) at ≤ 480px. @default false */
    fullscreenOnMobile?: boolean;
    /**
     * Called when the modal is about to move focus inside on open. `event.preventDefault()` skips the move
     * (you then own focus placement).
     */
    onOpenAutoFocus?: (event: ModalAutoFocusEvent) => void;
    /**
     * Called when the modal closes, before focus returns to the element that was focused when it opened.
     * Returning focus is the default since Sprint 1 (previously focus was dropped to `<body>`);
     * call `event.preventDefault()` to opt out (e.g. to focus something else, or keep the old behaviour).
     */
    onCloseAutoFocus?: (event: ModalAutoFocusEvent) => void;
    /** Confirm button variant: primary, link, ghost, outlinePrimary, danger, etc. */
    confirmButtonVariant?: "primary" | "link" | "ghost" | "outlinePrimary" | "outlineSecondary" | "danger";
    /**
     * Confirm button text color.
     * @deprecated Raw colour overrides bypass theme tokens and break dark / mist themes. Use `confirmButtonVariant`, or pass your own buttons through the `footer` slot. Still applied for backward compatibility.
     */
    confirmButtonColor?: string;
    /**
     * Confirm button background (use "transparent" for no background).
     * @deprecated Raw colour overrides bypass theme tokens and break dark / mist themes. Use `confirmButtonVariant`, or pass your own buttons through the `footer` slot. Still applied for backward compatibility.
     */
    confirmButtonBackground?: string;
    /**
     * Confirm button border color.
     * @deprecated Raw colour overrides bypass theme tokens and break dark / mist themes. Use `confirmButtonVariant`, or pass your own buttons through the `footer` slot. Still applied for backward compatibility.
     */
    confirmButtonBorder?: string;
    /** Cancel button variant */
    cancelButtonVariant?: "primary" | "link" | "ghost" | "outlinePrimary" | "outlineSecondary";
    /**
     * Cancel button text color.
     * @deprecated Raw colour overrides bypass theme tokens and break dark / mist themes. Use `cancelButtonVariant`, or pass your own buttons through the `footer` slot. Still applied for backward compatibility.
     */
    cancelButtonColor?: string;
    /**
     * Cancel button background.
     * @deprecated Raw colour overrides bypass theme tokens and break dark / mist themes. Use `cancelButtonVariant`, or pass your own buttons through the `footer` slot. Still applied for backward compatibility.
     */
    cancelButtonBackground?: string;
    /**
     * Cancel button border color.
     * @deprecated Raw colour overrides bypass theme tokens and break dark / mist themes. Use `cancelButtonVariant`, or pass your own buttons through the `footer` slot. Still applied for backward compatibility.
     */
    cancelButtonBorder?: string;
    /** Any `data-*` attribute passed directly on `<Modal>` is forwarded to the root (same as `rootProps`). */
    [dataAttr: `data-${string}`]: string | number | boolean | undefined;
}

/**
 * Shared "guarded close" helper for Modal and Drawer (`onBeforeClose`).
 *
 * The guard runs before any user-initiated close (Escape, backdrop click, close button, Cancel).
 * Returning `false` (or a promise resolving to `false`, or a rejected promise) aborts the close.
 * With no guard — or a synchronous non-false result — `proceed` runs synchronously, so existing
 * close timing is unchanged.
 */
type BeforeCloseGuard = () => boolean | Promise<boolean>;

declare function Modal({ isOpen, onClose, title, ariaLabel, description, headerActions, onBeforeClose, bodyScroll, bodyClassName, animate, rootProps, children, onConfirm, confirmText, confirmDisabled, confirmLoading, cancelText, showCancel, hideFooter, footer, size, id, showCloseButton, isStackedBackground, zIndex, titleIcon, titleIconSize, animation, animationDuration, closeAfterTransition, closeOnBackdropClick, closeOnEscape, className, hideHeader, initialFocusRef, scrollBehavior, fullscreenOnMobile, onOpenAutoFocus, onCloseAutoFocus, confirmButtonVariant, confirmButtonColor, confirmButtonBackground, confirmButtonBorder, cancelButtonVariant, cancelButtonColor, cancelButtonBackground, cancelButtonBorder, ...restProps }: ModalProps): React__default.ReactPortal | null;

type AlertDialogVariant = "info" | "success" | "warning" | "error";
interface AlertDialogProps {
    /** Whether the dialog is open */
    isOpen: boolean;
    /** Called when dialog closes */
    onClose: () => void;
    /** Dialog title */
    title: string;
    /** Dialog description/body */
    description?: React.ReactNode;
    /** Variant: info, success, warning, error (affects icon and colors) */
    variant?: AlertDialogVariant;
    /** Show animated icon */
    iconAnimated?: boolean;
    /** Custom icon (overrides variant icon) */
    icon?: React.ReactNode;
    /** Confirm button text */
    confirmText?: string;
    /** Cancel button text */
    cancelText?: string;
    /** Called when confirm is clicked */
    onConfirm?: () => void;
    /** Called when cancel is clicked */
    onCancel?: () => void;
    /** Show cancel button */
    showCancel?: boolean;
    /** Destructive confirm — §27 uses outlined primary (no red fill); override with `confirmButtonVariant` */
    destructive?: boolean;
    /** Disable confirm button */
    confirmDisabled?: boolean;
    /** Size: sm, md, lg */
    size?: "sm" | "md" | "lg";
    /** Close on backdrop tap/click; defaults to `false` when `destructive` */
    closeOnBackdropClick?: boolean;
    /** Close on Escape */
    closeOnEscape?: boolean;
    /** z-index */
    zIndex?: number;
    /** OK/Confirm button variant: primary, link, ghost, outlinePrimary, danger, etc. */
    confirmButtonVariant?: "primary" | "link" | "ghost" | "outlinePrimary" | "outlineSecondary" | "danger";
    /** OK button text color */
    confirmButtonColor?: string;
    /** OK button background (use "transparent" for no background) */
    confirmButtonBackground?: string;
    /** OK button border color */
    confirmButtonBorder?: string;
    /** Cancel button variant */
    cancelButtonVariant?: "primary" | "link" | "ghost" | "outlinePrimary" | "outlineSecondary";
    /** Cancel button text color */
    cancelButtonColor?: string;
    /** Cancel button background */
    cancelButtonBackground?: string;
    /** Cancel button border color */
    cancelButtonBorder?: string;
}

declare function AlertDialog({ isOpen, onClose, title, description, variant, iconAnimated, icon: customIcon, confirmText, cancelText, onConfirm, onCancel, showCancel, destructive, confirmDisabled, size, closeOnBackdropClick, closeOnEscape, zIndex, confirmButtonVariant, confirmButtonColor, confirmButtonBackground, confirmButtonBorder, cancelButtonVariant, cancelButtonColor, cancelButtonBackground, cancelButtonBorder, }: AlertDialogProps): react_jsx_runtime.JSX.Element;

/** Options for {@link confirmDialog} / {@link alertDialog}. A plain string is used as the title. */
interface ConfirmDialogOptions {
    /** Dialog title (the question, e.g. "Delete 3 rules?") */
    title: string;
    /** Body text under the title */
    description?: React__default.ReactNode;
    /** Icon / colour variant. @default "warning" for confirm, "info" for alert */
    variant?: AlertDialogVariant;
    /** Confirm button text. @default "OK" for alert, "Confirm" for confirm */
    confirmText?: string;
    /** Cancel button text (confirm only). @default "Cancel" */
    cancelText?: string;
    /** Destructive action: outlined confirm button and no dismiss on backdrop click. */
    destructive?: boolean;
}
interface ConfirmDialogHostProps {
    /** z-index passed to the dialog. @default 400 */
    zIndex?: number;
}
/**
 * Ask the user to confirm, as a Promise — `if (!(await confirmDialog("Delete this item?"))) return;`.
 * Resolves `true` on confirm and `false` on cancel, Escape or backdrop close. Requires one
 * {@link ConfirmDialogHost} mounted in the app. Calls made while a dialog is open are queued.
 */
declare function confirmDialog(opts: string | ConfirmDialogOptions): Promise<boolean>;
/** Show a message with a single OK button; resolves when it is closed. */
declare function alertDialog(opts: string | ConfirmDialogOptions): Promise<void>;
/**
 * Renders the dialogs requested by {@link confirmDialog} / {@link alertDialog}. Mount it once,
 * near the app root. If several are mounted, only the first one shows dialogs.
 */
declare function ConfirmDialogHost({ zIndex }: ConfirmDialogHostProps): react_jsx_runtime.JSX.Element | null;

/**
 * Visual role of the link.
 * - `default` — brand link colour; underline on hover (standalone links in UI chrome)
 * - `subtle` — secondary text colour, turns brand on hover (footers, meta rows)
 * - `inline` — inside running text: inherits font size, always underlined (WCAG 1.4.1)
 * - `standalone` — emphasised call-to-action link ("View all"), semibold, ≥ 24px target
 */
type HyperlinkVariant = "default" | "subtle" | "inline" | "standalone";
/** Underline behaviour. Default depends on variant: `inline` → `always`, others → `hover`. */
type HyperlinkUnderline = "always" | "hover" | "none";
/** Font size step. Ignored by `variant="inline"` (inherits the surrounding text) unless set explicitly. */
type HyperlinkSize = "sm" | "md" | "lg";
interface HyperlinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
    /** Link text, or — with `asChild` — the single element to render (e.g. Next.js `<Link>`). */
    children: ReactNode;
    /**
     * Destination. Sanitised with `isSafeHref` — `javascript:`, `data:`, `vbscript:` … are dropped
     * (the anchor renders without `href`). Allowed: http(s), mailto, tel, relative and hash links.
     * @default "#"
     */
    href?: string;
    /** @default "default" */
    variant?: HyperlinkVariant;
    /** @default variant-dependent (`inline` → `"always"`, otherwise `"hover"`) */
    underline?: HyperlinkUnderline;
    /** @default "md" (inline variant inherits when omitted) */
    size?: HyperlinkSize;
    /** Decorative icon before the text (rendered `aria-hidden`). */
    leadingIcon?: ReactNode;
    /** Decorative icon after the text (rendered `aria-hidden`). */
    trailingIcon?: ReactNode;
    /**
     * Opens in a new tab (`target="_blank"`) and announces "(opens in new tab)" to screen readers.
     * @default false
     */
    openInNewTab?: boolean;
    /**
     * Marks an off-site link: forces `rel="noopener noreferrer"` and shows the external-link icon.
     * Defaults to `true` whenever the link opens in a new tab.
     */
    external?: boolean;
    /**
     * Disabled link: no `href`, `aria-disabled="true"`, removed from the tab order and clicks are
     * swallowed (your `onClick` is not called).
     * @default false
     */
    disabled?: boolean;
    /**
     * Render the single child element instead of an `<a>`, merging props, className, handlers and
     * ref onto it (Radix-style Slot). Use for router links: `<Hyperlink asChild><Link href="/x">X</Link></Hyperlink>`.
     * @default false
     */
    asChild?: boolean;
    /** Screen-reader text appended for new-tab links. @default "(opens in new tab)" */
    newTabLabel?: string;
    className?: string;
}

/**
 * Hyperlink — text link with design-system variants, safe `href` handling, new-tab announcement
 * and router integration via `asChild`.
 */
declare const Hyperlink: React__default.ForwardRefExoticComponent<HyperlinkProps & React__default.RefAttributes<HTMLAnchorElement>>;

/**
 * Visual weight of the box.
 * - `neutral` — muted fill, primary icon (default; list rows, secondary tiles)
 * - `strong` — follows the primary filled CTA (Noir on classic, theme colour on green/custom)
 * - `outline` — surface fill with a structural border
 * - semantic tones tint the box with the matching accent family
 */
type IconBoxTone = "neutral" | "strong" | "outline" | "primary" | "success" | "warning" | "danger" | "info";
/** `sm` 28px · `md` 36px · `lg` 44px · `xl` 56px */
type IconBoxSize = "sm" | "md" | "lg" | "xl";
type IconBoxShape = "rounded" | "circle" | "square";
interface IconBoxProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    /** Icon element (inline SVG, `<Icon />`, emoji, or initials). */
    children: ReactNode;
    tone?: IconBoxTone;
    size?: IconBoxSize;
    shape?: IconBoxShape;
    /**
     * Draw the 1px structural border. Default `true` (today's look). Set `false` for a
     * borderless tile (fill only); the box keeps its size because the border is made
     * transparent rather than removed. In `forced-colors` mode the system draws the edge.
     */
    bordered?: boolean;
    /**
     * Accessible name. When set the box is announced as an image (`role="img"`);
     * when omitted it is decorative (`aria-hidden`) — pair with visible text.
     */
    label?: string;
}

/**
 * IconBox — fixed-size container that gives a leading icon a consistent footprint
 * (list rows, option tiles, stat cards, empty states). Decorative unless `label` is set.
 */
declare const IconBox: React__default.NamedExoticComponent<IconBoxProps>;

/** Row density — `sm` 8px · `md` 16px (default) · `lg` 24px vertical rhythm */
type ListSize = "sm" | "md" | "lg";
interface ListProps extends HTMLAttributes<HTMLUListElement> {
    children: ReactNode;
    /** Hairline (`--color-border-subtle`) between rows. @default true */
    divided?: boolean;
    /** Outer structural border + radius (stand-alone list). @default false */
    bordered?: boolean;
    /**
     * Rows get a hover background (`--color-interactive-row-hover`) and a `--radius-lg`
     * corner regardless of `bordered`, plus `--space-1` inline padding when the list is
     * not bordered so the fill does not hug the text. `selected` keeps its
     * `aria-current` + inset indicator, so hover is never the only cue. Use for
     * borderless, undivided navigation-style lists (pair with `divided={false}`).
     * @default false
     */
    hoverable?: boolean;
    /** Row density. @default "md" */
    size?: ListSize;
    /** Ordered list semantics (`<ol>`) for sequential steps. @default false */
    ordered?: boolean;
}
interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "title"> {
    /** Leading visual — usually `<IconBox>`, `<Avtar>`, or a step number. */
    leading?: ReactNode;
    /** Primary label. */
    title: ReactNode;
    /** When set, the title renders as a link (`<a href>`). Unsafe schemes (`javascript:`, `data:`) render plain text. */
    href?: string;
    /** Anchor target for `href` — `_blank` automatically adds `rel="noopener noreferrer"`. */
    target?: string;
    /** Inline element(s) after the title — status `<Badge>`, version, tag. */
    badge?: ReactNode;
    /** Secondary line under the title. */
    description?: ReactNode;
    /** Muted right-side metadata shown before `action` (size, date, owner). */
    meta?: ReactNode;
    /** Trailing control(s) — usually an outlined `<Button size="sm">`. */
    action?: ReactNode;
    /** Highlight as the current item (`aria-current="true"`). */
    selected?: boolean;
    /** Dim the row; links lose their href. */
    disabled?: boolean;
}

/**
 * List — vertical collection of settings-style rows. Pair with `ListItem`.
 * Use `bordered` for a stand-alone list; leave it off inside a `Card`.
 */
declare const List: React__default.ForwardRefExoticComponent<ListProps & React__default.RefAttributes<HTMLUListElement>>;
/**
 * ListItem — leading visual · title (+ badge) · description · meta · trailing action.
 * Title becomes a link when `href` is provided; the trailing action stays an independent control.
 */
declare const ListItem: React__default.ForwardRefExoticComponent<ListItemProps & React__default.RefAttributes<HTMLLIElement>>;

type StatTrend = "up" | "down" | "neutral";
interface StatDelta {
    /** Change value as displayed, e.g. `"+12%"` or `"3 new"`. */
    value: ReactNode;
    /** Direction — drives the arrow and tone. Meaning is also carried by text, never colour alone. */
    trend?: StatTrend;
    /** Context after the value, e.g. `"vs last release"`. */
    label?: ReactNode;
    /** Set when "down" is good (e.g. bundle size, error rate). Swaps success/danger tones. */
    invert?: boolean;
}
interface StatCardProps extends Omit<CardProps, "title" | "subtitle" | "extra" | "children"> {
    /** Metric name, e.g. "Components". */
    label: ReactNode;
    /** Headline value, e.g. `36` or `"270+"`. */
    value: ReactNode;
    /** Optional unit rendered beside the value in a lighter weight (e.g. `"KB"`). */
    unit?: ReactNode;
    /** Leading icon element; wrapped in an `IconBox`. */
    icon?: ReactNode;
    /** `IconBox` tone for the icon. @default "neutral" */
    iconTone?: "neutral" | "strong" | "primary" | "success" | "warning" | "danger" | "info";
    /** Trend / change line. */
    delta?: StatDelta;
    /** Supporting sentence under the value. */
    description?: ReactNode;
    /** Optional trailing area (link, sparkline, action). */
    footer?: ReactNode;
}

/**
 * StatCard — KPI tile for dashboards and overview pages. Wraps `Card`, so `variant`,
 * `elevation`, `size`, and `hoverable` behave exactly as on Card.
 */
declare const StatCard: React__default.ForwardRefExoticComponent<StatCardProps & React__default.RefAttributes<HTMLDivElement>>;

/** `dark` — Noir panel (default; reads as "code" on any theme) · `light` — muted surface */
type CodeBlockTone = "dark" | "light";
interface CodeBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "title" | "onCopy"> {
    /** Source text. Rendered as text only (never parsed as HTML). */
    code: string;
    /** Language chip in the header, e.g. `"bash"`, `"tsx"`, `"css"`. */
    language?: string;
    /** Optional header title (file name, step name). */
    title?: ReactNode;
    tone?: CodeBlockTone;
    /** Copy-to-clipboard button. @default true */
    showCopy?: boolean;
    /** Accessible label for the copy button. @default "Copy code" */
    copyLabel?: string;
    /** Status announced after copying. @default "Copied" */
    copiedLabel?: string;
    /** Fired after a successful copy. */
    onCopy?: (code: string) => void;
    /** Number each line. @default false */
    showLineNumbers?: boolean;
    /** Soft-wrap long lines instead of scrolling horizontally. @default false */
    wrap?: boolean;
    /** Max height before vertical scroll, e.g. `320` or `"20rem"`. */
    maxHeight?: number | string;
}

/**
 * CodeBlock — read-only source panel with copy-to-clipboard. Content is rendered as text
 * (no syntax-highlighting HTML), so it is safe for user-provided snippets.
 */
declare const CodeBlock: React__default.ForwardRefExoticComponent<CodeBlockProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Semantic tone shared by `Alert` and `Toast`.
 * - `info` — neutral information (default)
 * - `success` — completed / saved
 * - `warning` — needs attention, not blocking
 * - `danger` — error / failure
 * - `neutral` — muted note with no status meaning
 */
type AlertVariant = "info" | "success" | "warning" | "danger" | "neutral";
/**
 * Surface treatment.
 * - `soft` — tinted fill (`--color-{tone}-fill`) (default)
 * - `outline` — page surface with a tone-coloured border
 * - `solid-accent` — page surface with a 4px tone-coloured left bar
 */
type AlertAppearance = "soft" | "outline" | "solid-accent";
/**
 * Live-region politeness.
 * - `off` — static alert, nothing announced on mount (default; no live role rendered)
 * - `polite` — `role="status"`
 * - `assertive` — `role="alert"` for `danger` / `warning`; `role="status"` + `aria-live="assertive"` otherwise
 */
type AlertLive = "off" | "polite" | "assertive";
interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    /** Semantic tone. @default "info" */
    variant?: AlertVariant;
    /** Surface treatment. @default "soft" */
    appearance?: AlertAppearance;
    /** Bold first line. */
    title?: ReactNode;
    /** Description / body copy. */
    children?: ReactNode;
    /** Replace the default per-variant icon (rendered decoratively). */
    icon?: ReactNode;
    /** Hide the leading icon. The visually-hidden `srPrefix` still carries meaning. */
    hideIcon?: boolean;
    /** Trailing action slot, e.g. a `Button`. */
    action?: ReactNode;
    /** When set, renders a dismiss (close) button that calls this handler. */
    onDismiss?: () => void;
    /** Accessible name of the dismiss button. @default "Dismiss" */
    dismissLabel?: string;
    /** Tighter padding and a single-row layout. */
    compact?: boolean;
    /** Live-region behaviour. @default "off" */
    live?: AlertLive;
    /** Prepend a visually-hidden variant word ("Error:", "Warning:", ...) so meaning never relies on colour. @default true */
    srPrefix?: boolean;
}

/**
 * Alert — inline, persistent message for pages and forms. Static by default (`live="off"`):
 * set `live` only when the alert appears in response to a user action and must be announced.
 */
declare const Alert: React__default.ForwardRefExoticComponent<AlertProps & React__default.RefAttributes<HTMLDivElement>>;

/** Same tone set as `Alert` — icon, colours and SR prefix come from `Alert.config.ts`. */
type ToastVariant = AlertVariant;
type ToastPosition = "top-right" | "top-center" | "top-left" | "bottom-right" | "bottom-center" | "bottom-left";
interface ToastAction {
    /** Visible button label. */
    label: string;
    /** Called on click; the toast is dismissed afterwards. */
    onClick: () => void;
}
interface ToastOptions {
    /** Stable id. Calling `toast()` again with an existing id updates that toast and restarts its timer. */
    id?: string;
    title: ReactNode;
    description?: ReactNode;
    /** @default "info" */
    variant?: ToastVariant;
    /**
     * Single inline action. Keep it non-essential. A toast with an action is **sticky by default**
     * (WCAG 2.2.1 Timing Adjustable) — pass `duration` explicitly to opt back into auto-dismiss.
     */
    action?: ToastAction;
    /**
     * Auto-dismiss delay in ms. `Infinity` = sticky.
     * @default `Infinity` when `action` is set, otherwise provider `duration` (5000)
     */
    duration?: number;
    /** Show a close button and allow Escape to dismiss. @default true */
    dismissible?: boolean;
}
interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    title: ReactNode;
    description?: ReactNode;
    /** @default "info" */
    variant?: ToastVariant;
    action?: ToastAction;
    /** Renders the close button (requires `onDismiss`). @default true */
    dismissible?: boolean;
    /** Close-button handler. */
    onDismiss?: () => void;
    /** Accessible name of the close button. @default "Dismiss" */
    dismissLabel?: string;
    /** Visually-hidden variant word before the title ("Error:", ...). @default true */
    srPrefix?: boolean;
}
interface ToastProviderProps {
    children?: ReactNode;
    /** Screen corner / edge for the stack. @default "bottom-right" */
    position?: ToastPosition;
    /** Maximum toasts visible at once; extra toasts queue (FIFO) until a slot frees. @default 3 */
    max?: number;
    /** Default auto-dismiss delay in ms. @default 5000 */
    duration?: number;
    /** Accessible name of the notifications region. @default "Notifications" */
    label?: string;
    /** Accessible name of each toast's close button. @default "Dismiss" */
    dismissLabel?: string;
}
interface ToastContextValue {
    /** Show (or update, when `id` matches) a toast. Returns its id. */
    toast: (options: ToastOptions) => string;
    /** Dismiss one toast (plays the exit animation). */
    dismiss: (id: string) => void;
    /** Dismiss every visible and queued toast. */
    dismissAll: () => void;
}

/**
 * Toast — a single transient notification card. Usually rendered by `ToastProvider` via
 * `useToast().toast(...)`; exported for static previews and custom stacks.
 * Announcement: non-danger toasts carry no live role — they are announced by the always-mounted
 * polite region in `ToastProvider` (a live region must exist before content is inserted into it).
 * `danger` toasts are `role="alert"`: alert insertion is announced reliably on its own and, being its
 * own (assertive) live root, it is not re-announced by the polite ancestor.
 * A standalone `Toast` outside the provider is therefore silent unless it is `danger`.
 */
declare const Toast: React__default.ForwardRefExoticComponent<ToastProps & React__default.RefAttributes<HTMLDivElement>>;
/** Access `toast`, `dismiss`, `dismissAll`. Must be called under `ToastProvider`. */
declare function useToast(): ToastContextValue;
/**
 * ToastProvider — owns the toast queue and renders the notifications region through a portal
 * to `document.body` (after mount, so it is SSR-safe). Toasts never take focus; press F8 to
 * move focus to the region, Tab between toasts, Escape to dismiss the focused one.
 */
declare function ToastProvider({ children, position, max, duration, label, dismissLabel, }: ToastProviderProps): react_jsx_runtime.JSX.Element;
declare namespace ToastProvider {
    var displayName: string;
}

/** Edge the panel slides in from. */
type DrawerSide = "right" | "left" | "top" | "bottom";
/** Panel extent — width for `left`/`right`, height for `top`/`bottom`. Values live in `Drawer.config.ts`. */
type DrawerSize = "sm" | "md" | "lg" | "xl" | "full";
interface DrawerProps {
    /** Controlled open state. */
    open: boolean;
    /** Called with `false` when the drawer asks to close (close button, backdrop click, Escape). */
    onOpenChange: (open: boolean) => void;
    /** Edge the panel is attached to. @default "right" */
    side?: DrawerSide;
    /** Panel width (left/right) or height (top/bottom). At ≤ 480px left/right drawers are always full width. @default "md" */
    size?: DrawerSize;
    /** Heading rendered as the dialog's accessible name (`aria-labelledby`). Rendered as text, never parsed as HTML. */
    title: ReactNode;
    /** Supporting content under the title (block `<div>`, so rich content is fine), wired to `aria-describedby`. */
    description?: ReactNode;
    /** Extra controls rendered in the header, before the close (X) button (e.g. Export, Refresh). */
    headerActions?: ReactNode;
    /**
     * Guard run before any user-initiated close (Escape, backdrop click, close button). Return `false`
     * (or a promise resolving to `false`) to keep the drawer open — e.g. an unsaved-changes check.
     * Repeat close requests are ignored while a returned promise is pending. Not called when the
     * parent sets `open={false}` itself.
     */
    onBeforeClose?: () => boolean | Promise<boolean>;
    /**
     * `false` makes the body a fixed, non-scrolling flex column (`overflow: hidden`) so a child owns the
     * scroll (e.g. a table with a sticky header). @default true
     */
    bodyScroll?: boolean;
    /** Extra class on the body element. */
    bodyClassName?: string;
    /** Scrollable body content. The header and footer stay fixed while this scrolls. */
    children?: ReactNode;
    /** Sticky footer area (actions). */
    footer?: ReactNode;
    /** Show the close (X) button in the header. @default true */
    showCloseButton?: boolean;
    /** Accessible name for the close button. @default "Close" */
    closeLabel?: string;
    /** Close when the backdrop is clicked (modal only). @default true */
    closeOnBackdropClick?: boolean;
    /** Close when Escape is pressed. @default true */
    closeOnEscape?: boolean;
    /**
     * Modal drawer: backdrop, body scroll lock, focus trap, `aria-modal`.
     * `false` renders a side panel with none of those that can still be closed with Escape. @default true
     */
    modal?: boolean;
    /** Element focused when the drawer opens. Defaults to the first focusable element, then the panel itself. */
    initialFocusRef?: RefObject<HTMLElement | null>;
    /** Return focus to the element that was focused before opening, once the drawer closes. @default true */
    returnFocus?: boolean;
    /** Extra class on the panel (consumer escape hatch). */
    className?: string;
    /** DOM id for the panel. Title / description ids derive from it. Auto-generated when omitted. */
    id?: string;
    /**
     * Show a drag handle at the top of a bottom sheet. With `snapPoints` it is a button
     * ("Resize sheet": click / ArrowUp / ArrowDown / Home / End move between snap points); without, it is a
     * pointer-only grip for swipe-to-dismiss (the close button / Escape stay the keyboard alternative).
     * @default false (`BottomSheet` defaults it to `true`)
     */
    handle?: boolean;
    /** Accessible name of the handle button. @default "Resize sheet" */
    handleLabel?: string;
    /**
     * Swipe the handle down to dismiss (pointer events; distance threshold + flick velocity). Goes through
     * `onBeforeClose` like any user close. @default the value of `handle`
     */
    swipeToDismiss?: boolean;
    /**
     * Sheet heights the user can snap between, smallest first — any CSS length (`"40%"`, `"90%"`, `"20rem"`,
     * `"320px"`, `"50vh"`; `%` is of the viewport height). Replaces `size` for a bottom sheet.
     */
    snapPoints?: string[];
    /** Index into `snapPoints` used each time the sheet opens (uncontrolled). @default 0 */
    defaultSnap?: number;
    /** Controlled snap index. Pair with `onSnapChange`. */
    snap?: number;
    /** Fires with the new snap index (and its CSS length) after a drag, click or key press on the handle. */
    onSnapChange?: (index: number, snapPoint: string) => void;
}
/** `Sheet` is an alias of `Drawer` with the same props. */
type SheetProps = DrawerProps;
/** `BottomSheet` = `Drawer` with `side="bottom"` and `handle` on by default. */
type BottomSheetProps = Omit<DrawerProps, "side">;

/**
 * Drawer (alias `Sheet`) — a dialog panel attached to a viewport edge. Modal by default
 * (backdrop, scroll lock, focus trap); `modal={false}` gives a non-blocking side panel.
 * Header and sticky footer stay fixed while the body scrolls.
 */
declare const Drawer: React__default.ForwardRefExoticComponent<DrawerProps & React__default.RefAttributes<HTMLDivElement>>;
/** Alias of `Drawer` — same component, for teams that call this pattern a "sheet". */
declare const Sheet: React__default.ForwardRefExoticComponent<DrawerProps & React__default.RefAttributes<HTMLDivElement>>;
/**
 * BottomSheet — `Drawer` preset with `side="bottom"` and a drag `handle` (swipe down to dismiss).
 * Add `snapPoints` (e.g. `["40%", "90%"]`) for resizable detents; the handle then becomes a
 * "Resize sheet" button (click / ArrowUp / ArrowDown / Home / End).
 */
declare const BottomSheet: React__default.ForwardRefExoticComponent<BottomSheetProps & React__default.RefAttributes<HTMLDivElement>>;

/** Control height — matches `Input` / `Select` / `NumberInput` (sm / md / lg). */
type TagInputSize = "sm" | "md" | "lg";
/** Result of `validate`: `true` accepts the tag, a string rejects it and is shown as the error message. */
type TagInputValidateResult = string | true;
/** Overridable copy (i18n). Functions receive the tag text (or the limit). */
interface TagInputLabels {
    /** Accessible name of a chip's remove button. @default (tag) => `Remove ${tag}` */
    remove: (tag: string) => string;
    /** Polite announcement after a tag is added. @default (tag) => `Added ${tag}` */
    added: (tag: string) => string;
    /** Polite announcement after a tag is removed. @default (tag) => `Removed ${tag}` */
    removed: (tag: string) => string;
    /** Error when a duplicate is rejected. @default (tag) => `"${tag}" is already added` */
    duplicate: (tag: string) => string;
    /** Error when `maxTags` is reached. @default (max) => `You can add up to ${max} tags` */
    maxReached: (max: number) => string;
    /** Accessible name of the chip list. @default "Selected tags" */
    list: string;
    /** Accessible name of the suggestions listbox. @default "Suggestions" */
    suggestions: string;
}
interface TagInputProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children"> {
    /** Controlled tags. `undefined` makes the component uncontrolled. */
    value?: string[];
    /** Initial tags when uncontrolled. */
    defaultValue?: string[];
    /** Fires with the full next tag array after an add or remove. */
    onChange?: (tags: string[]) => void;
    /** Fires as the user types in the text box (e.g. to fetch async `suggestions`). */
    onInputChange?: (text: string) => void;
    /** Maximum number of tags. Further adds are rejected with the `maxReached` message. */
    maxTags?: number;
    /** Allow the same tag twice (exact, case-sensitive match after trimming). @default false */
    allowDuplicates?: boolean;
    /**
     * Client-side check run before a tag is added. Return `true` to accept or an error string to reject
     * (the text stays in the box and the message is announced). UX only — validate on the server too.
     */
    validate?: (tag: string, tags: string[]) => TagInputValidateResult;
    /**
     * Suggestions shown in a combobox listbox as the user types (case-insensitive "contains" match;
     * already-added tags are hidden unless `allowDuplicates`). Arrow keys move, Enter picks.
     */
    suggestions?: string[];
    /**
     * Characters that commit the current text as a tag when typed or found in pasted text
     * (Enter always commits; pasted newlines / tabs always split). @default [","]
     */
    delimiters?: string[];
    /** Also commit the pending text when the box loses focus. @default false */
    addOnBlur?: boolean;
    /** Placeholder for the text box (hidden once `maxTags` is reached). */
    placeholder?: string;
    disabled?: boolean;
    /** Tags are shown and focusable but cannot be added or removed. */
    readOnly?: boolean;
    /** @default "md" */
    size?: TagInputSize;
    /** Visible label (outside a `FormField`; inside one, the field label is used). */
    label?: ReactNode;
    /**
     * Error state. A string / node is rendered under the field (outside a `FormField`) and linked via
     * `aria-describedby`; `true` only sets `aria-invalid`. Inside a `FormField`, use the field's `error`.
     */
    error?: ReactNode;
    /** Sets `aria-required` on the text box (inside a `FormField`, the field's `required` is used). */
    required?: boolean;
    /** Form field name: renders a hidden input whose value is the tags joined with `,`. */
    name?: string;
    /** Id of the text box (the element a `<label for>` points at). Inside a `FormField`, the field id is used. */
    id?: string;
    /** Copy overrides (i18n). */
    labels?: Partial<TagInputLabels>;
    /** Extra class on the root (consumer escape hatch). */
    className?: string;
}

/**
 * TagInput — chips plus a text box. Enter, a delimiter (default `,`) or pasting a list creates tags;
 * Backspace in an empty box removes the last tag (announced); ArrowLeft / ArrowRight move between the
 * chips' remove buttons. Optional `suggestions` turn the box into an APG combobox with a listbox
 * (`aria-activedescendant`). Inside a `FormField` it reads the field id, description and state.
 */
declare const TagInput: React__default.ForwardRefExoticComponent<TagInputProps & React__default.RefAttributes<HTMLDivElement>>;

/** Control height — matches `Input` / `Select` / `NumberInput` (sm / md / lg). */
type TimePickerSize = "sm" | "md" | "lg";
/** Clock format: 12-hour with AM / PM period, or 24-hour. */
type TimePickerFormat = 12 | 24;
/** Keyboard segment of the text box that ArrowUp / ArrowDown change. */
type TimePickerSegment = "hour" | "minute" | "period";
/** Overridable copy (i18n). */
interface TimePickerLabels {
    /** Accessible name of the button that opens the list. @default "Show times" */
    toggle: string;
    /** Accessible name of the clear button. @default "Clear time" */
    clear: string;
    /** Accessible name of the listbox. @default "Times" */
    listbox: string;
    /** Error when typed text is not a time. @default "Enter a valid time" */
    invalid: string;
    /** Error when a typed time is outside `min` / `max` or in `disabledTimes`. @default "That time is not available" */
    unavailable: string;
}
interface TimePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size" | "type" | "min" | "max" | "step" | "list"> {
    /** Controlled value as 24-hour `"HH:mm"`; `null` = empty. `undefined` makes the picker uncontrolled. */
    value?: string | null;
    /** Initial `"HH:mm"` value when uncontrolled. */
    defaultValue?: string | null;
    /** Fires with the new 24-hour `"HH:mm"` value, or `null` when cleared. */
    onChange?: (value: string | null) => void;
    /** Display format. Defaults to the locale's clock (`Intl.DateTimeFormat().resolvedOptions().hourCycle`). */
    format?: TimePickerFormat;
    /** Minutes between listbox options; also the ArrowUp / ArrowDown step on the minute segment. @default 15 */
    step?: number;
    /** Earliest selectable time, `"HH:mm"`. */
    min?: string;
    /** Latest selectable time, `"HH:mm"`. */
    max?: string;
    /** Unavailable times: a list of `"HH:mm"` strings or a predicate. Shown as disabled options. */
    disabledTimes?: string[] | ((time: string) => boolean);
    /** Show a clear (×) button when there is a value. @default false */
    clearable?: boolean;
    /** BCP 47 locale for option labels and the AM / PM text. Defaults to the runtime locale. */
    locale?: string;
    /** @default "md" */
    size?: TimePickerSize;
    /** Visible label (outside a `FormField`; inside one, the field label is used). */
    label?: ReactNode;
    /**
     * Error state. A string / node is rendered under the field (outside a `FormField`) and linked via
     * `aria-describedby`; `true` only sets `aria-invalid`. Inside a `FormField`, use the field's `error`.
     */
    error?: ReactNode;
    /** Form field name: renders a hidden input carrying the `"HH:mm"` value. */
    name?: string;
    /** Copy overrides (i18n). */
    labels?: Partial<TimePickerLabels>;
    /** Class on the root wrapper. */
    className?: string;
}

/**
 * TimePicker — a text box with APG combobox semantics and a listbox of times. Type a time ("9:30 pm",
 * "2130"), pick one from the list (Alt+ArrowDown or the clock button), or press ArrowUp / ArrowDown on the
 * hour, minute or AM/PM segment under the caret. The value is always a 24-hour `"HH:mm"` string.
 * Option labels come from `Intl.DateTimeFormat`. Inside a `FormField` it reads the field id and state.
 */
declare const TimePicker: React__default.ForwardRefExoticComponent<TimePickerProps & React__default.RefAttributes<HTMLInputElement>>;

/**
 * Menu — APG menu-button pattern. Compose `MenuTrigger` + `MenuContent` with `MenuItem`,
 * `MenuCheckboxItem`, `MenuRadioGroup`/`MenuRadioItem`, `MenuGroup`, `MenuLabel`, `MenuSeparator`
 * and nested `MenuSub` / `MenuSubTrigger` / `MenuSubContent`.
 */
declare function Menu({ children, open: openProp, defaultOpen, onOpenChange }: MenuProps): react_jsx_runtime.JSX.Element;
declare namespace Menu {
    var displayName: string;
}
/** Button that opens the menu: click / Enter / Space / ArrowDown → first item, ArrowUp → last item. */
declare const MenuTrigger: React__default.ForwardRefExoticComponent<MenuTriggerProps & React__default.RefAttributes<HTMLButtonElement>>;
/** The menu panel (`role="menu"`), portalled to `document.body`, positioned against the trigger with flip. */
declare function MenuContent({ placement, ...props }: MenuContentProps): react_jsx_runtime.JSX.Element | null;
declare namespace MenuContent {
    var displayName: string;
}
/** Action row (`role="menuitem"`). `href` renders a link row. */
declare const MenuItem: React__default.ForwardRefExoticComponent<MenuItemProps & React__default.RefAttributes<HTMLElement>>;
/** Toggle row (`role="menuitemcheckbox"`). Keeps the menu open by default. */
declare const MenuCheckboxItem: React__default.ForwardRefExoticComponent<MenuCheckboxItemProps & React__default.RefAttributes<HTMLElement>>;
/** Single-choice group (`role="group"`) for `MenuRadioItem`s. */
declare const MenuRadioGroup: React__default.ForwardRefExoticComponent<MenuRadioGroupProps & React__default.RefAttributes<HTMLDivElement>>;
/** Choice row (`role="menuitemradio"`) inside `MenuRadioGroup`. Keeps the menu open by default. */
declare const MenuRadioItem: React__default.ForwardRefExoticComponent<MenuRadioItemProps & React__default.RefAttributes<HTMLElement>>;
/** `role="group"`; `label` renders a `MenuLabel` that names the group. */
declare const MenuGroup: React__default.ForwardRefExoticComponent<MenuGroupProps & React__default.RefAttributes<HTMLDivElement>>;
/** Non-interactive heading row. */
declare const MenuLabel: React__default.ForwardRefExoticComponent<MenuLabelProps & React__default.RefAttributes<HTMLDivElement>>;
/** Divider between sections (`role="separator"`). */
declare const MenuSeparator: React__default.ForwardRefExoticComponent<MenuSeparatorProps & React__default.RefAttributes<HTMLDivElement>>;
/** Wraps a `MenuSubTrigger` + `MenuSubContent` pair. Only one submenu per level is open at a time. */
declare function MenuSub({ children }: MenuSubProps): react_jsx_runtime.JSX.Element;
declare namespace MenuSub {
    var displayName: string;
}
/** Row that opens a submenu: ArrowRight / Enter / Space (focus first child), or hover. */
declare const MenuSubTrigger: React__default.ForwardRefExoticComponent<MenuSubTriggerProps & React__default.RefAttributes<HTMLElement>>;
/** Submenu panel; opens beside its trigger (flips to the other side when there is no room). */
declare function MenuSubContent(props: MenuSubContentProps): react_jsx_runtime.JSX.Element | null;
declare namespace MenuSubContent {
    var displayName: string;
}

/** Preset avatar edge: `xs` 24px · `sm` 32px · `md` 40px (Avatar default) · `lg` 48px. A number = px. */
type AvatarGroupSize = "xs" | "sm" | "md" | "lg";
/** How far avatars overlap: `tight` 40% · `normal` 25% · `loose` 10% of the avatar edge. */
type AvatarGroupSpacing = "tight" | "normal" | "loose";
/** One person. `name` is the accessible name (and the initials source). */
interface AvatarGroupItem extends Omit<AvatarProps, "size" | "className" | "style"> {
    id?: string | number;
    name?: string;
}
interface AvatarGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    /** Data API. Ignored when `children` are passed. */
    items?: AvatarGroupItem[];
    /** `Avtar` / `Avatar` elements (their `name` / `alt` props name the overflow list). */
    children?: ReactNode;
    /** Avatars shown before the "+N" chip (the chip is extra). @default 4 */
    max?: number;
    /**
     * Total number of people when it exceeds the items you pass (e.g. server-side count).
     * The chip shows `total - visible`.
     */
    total?: number;
    size?: AvatarGroupSize | number;
    spacing?: AvatarGroupSpacing;
    /** Accessible name of the group. @default "{count} people" */
    label?: string;
    /**
     * Called when the "+N" chip is activated. When provided, the chip is a plain button (no popover);
     * otherwise the chip opens a popover listing the hidden people.
     */
    onOverflowClick?: () => void;
    /** Custom overflow chip content. @default "+N" */
    renderOverflow?: (hiddenCount: number) => ReactNode;
}

/**
 * AvatarGroup — overlapping row of `Avtar`s (`role="group"` + label) with a "+N" overflow chip.
 * The chip is a button whose accessible name lists the hidden people; it opens a popover with the
 * full list (or calls `onOverflowClick`).
 */
declare const AvatarGroup: React__default.ForwardRefExoticComponent<AvatarGroupProps & React__default.RefAttributes<HTMLDivElement>>;

/** Icon edge: `sm` 1.25rem (display) · `md` 1.75rem (default) · `lg` 2.25rem (touch-first forms). */
type RatingSize = "sm" | "md" | "lg";
/** Step between selectable values. `0.5` adds a half-star radio per icon. */
type RatingPrecision = 1 | 0.5;
interface RatingProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children"> {
    /** Controlled value (0 / null = nothing selected). */
    value?: number | null;
    /** Uncontrolled initial value. @default 0 */
    defaultValue?: number | null;
    /** Fires when the user picks a value (click, tap, or arrow keys). */
    onChange?: (value: number, event: ChangeEvent<HTMLInputElement>) => void;
    /** Number of icons. @default 5 */
    max?: number;
    /** @default 1 */
    precision?: RatingPrecision;
    /**
     * Display only: renders `role="img"` named "4 out of 5 stars" (override with `aria-label`);
     * fractional values are rounded to `precision`.
     */
    readOnly?: boolean;
    /** Radios are disabled and skipped by Tab. */
    disabled?: boolean;
    size?: RatingSize;
    /** Filled icon (defaults to a star). Use `currentColor` so theme tokens apply. */
    icon?: ReactNode;
    /** Empty icon. Defaults to `icon` (outlined via colour) or the outlined star. */
    emptyIcon?: ReactNode;
    /** Form field name for the radios (value submitted with the form). Auto-generated when omitted. */
    name?: string;
    /** Accessible name of each option. @default (v) => "3 stars" / "1 star" / "2.5 stars" */
    getLabelText?: (value: number) => string;
    /** Accessible name of the radio group (alias of `aria-label`). @default "Rating" */
    label?: string;
    /** Marks the group required (`aria-required`) and the radios `required`. */
    required?: boolean;
}

/**
 * Rating — star rating built on native radios (APG radio-group semantics for free: one Tab stop,
 * arrow keys move + select, form submission via `name`). `precision={0.5}` adds half-star options;
 * `readOnly` renders a single `role="img"` ("4 out of 5 stars").
 */
declare const Rating: React__default.ForwardRefExoticComponent<RatingProps & React__default.RefAttributes<HTMLDivElement>>;

/** `vertical` (default) stacks events; `horizontal` scrolls sideways and collapses to vertical ≤ 640px. */
type TimelineOrientation = "vertical" | "horizontal";
/** `start` keeps every event on one side of the rail; `alternate` zig-zags (collapses to `start` ≤ 640px). */
type TimelineAlign = "start" | "alternate";
/**
 * Marker tone. Colour is never the only carrier: non-neutral tones add a visually-hidden status
 * word (override with `statusLabel`).
 */
type TimelineStatus = "neutral" | "primary" | "success" | "warning" | "danger" | "info";
type TimelineSize = "sm" | "md";
/** One event, for the data-driven `items` API. */
interface TimelineItemData {
    /** Stable React key. Falls back to the index. */
    id?: string | number;
    title: ReactNode;
    description?: ReactNode;
    /**
     * When the event happened. `Date` / epoch ms render a `<time dateTime="ISO">` with a localised
     * label (`formatTimestamp`); a string is used as the machine-readable `dateTime` and shown as-is.
     */
    timestamp?: Date | number | string;
    /** Visible text for the timestamp (overrides the formatted value; `dateTime` is kept). */
    timestampLabel?: ReactNode;
    /** Icon drawn inside the marker (decorative — the title carries the meaning). */
    icon?: ReactNode;
    status?: TimelineStatus;
    /** Screen-reader status word. Defaults per tone (e.g. "Success"); `""` suppresses it. */
    statusLabel?: string;
}
interface TimelineItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title">, Omit<TimelineItemData, "id"> {
    /** Renders the "in progress" marker (pulsing ring, reduced-motion safe) and a hidden "Pending" word. */
    pending?: boolean;
    /** Formatter used for `Date` / number timestamps. Inherited from `Timeline` when omitted. */
    formatTimestamp?: (date: Date) => string;
}
interface TimelineProps extends Omit<HTMLAttributes<HTMLOListElement>, "children"> {
    /** Data API. `children` (`TimelineItem`s) are rendered after `items` when both are given. */
    items?: TimelineItemData[];
    children?: ReactNode;
    orientation?: TimelineOrientation;
    align?: TimelineAlign;
    size?: TimelineSize;
    /**
     * Append a trailing "in progress" event. `true` uses the default title ("In progress");
     * pass a node to customise it.
     */
    pending?: boolean | ReactNode;
    /** Default formatter for `Date` / number timestamps (`Intl.DateTimeFormat`, medium date + short time). */
    formatTimestamp?: (date: Date) => string;
    /**
     * Accessible name for the list (and, when horizontal, for the keyboard-scrollable region).
     * Prefer this or `aria-labelledby`.
     */
    label?: string;
}

/**
 * TimelineItem — one event: marker (+ optional icon) on the rail, then timestamp, title and
 * description. Use inside `Timeline`.
 */
declare const TimelineItem: React__default.ForwardRefExoticComponent<TimelineItemProps & React__default.RefAttributes<HTMLLIElement>>;
/**
 * Timeline — ordered list (`<ol>`) of events with timestamps (`<time dateTime>`), status-toned
 * markers, `vertical` / `horizontal` orientation (horizontal scrolls, collapses to vertical
 * ≤ 640px) and `start` / `alternate` alignment. Data-driven via `items`, or compose `TimelineItem`s.
 */
declare const Timeline: React__default.ForwardRefExoticComponent<TimelineProps & React__default.RefAttributes<HTMLOListElement>>;

/** `xs` 16px · `sm` 20px · `md` 24px · `lg` 32px · `xl` 48px */
type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";
/**
 * Ring colour.
 * - `current` — inherits `currentColor` (inside text, links, outline buttons)
 * - `primary` — `--color-brand-primary` on `--color-border-subtle` track
 * - `muted` — `--color-text-secondary` on `--color-border-subtle` track
 * - `inverse` — `--color-text-on-primary`, for solid brand / dark surfaces (primary Button)
 */
type SpinnerTone = "current" | "primary" | "muted" | "inverse";
/**
 * Visual style.
 * - `ring` — rotating arc on a track (default)
 * - `dots` — three pulsing dots (inline "typing / fetching" feel)
 * - `bars` — three equaliser bars
 */
type SpinnerVariant = "ring" | "dots" | "bars";
/** Stroke weight (ring border / dot diameter / bar width). Omit to use the size's default weight. */
type SpinnerThickness = "thin" | "regular" | "thick";
/** Animation cycle length. `slow` ≈ 1.2s · `normal` ≈ 0.8s · `fast` ≈ 0.5s per cycle. */
type SpinnerSpeed = "slow" | "normal" | "fast";
interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    /** @default "md" */
    size?: SpinnerSize;
    /** @default "current" */
    tone?: SpinnerTone;
    /** @default "ring" */
    variant?: SpinnerVariant;
    /**
     * Stroke weight. When omitted the size decides (`xs`–`md` regular, `lg`/`xl` thick),
     * which matches the pre-Sprint-6 look.
     */
    thickness?: SpinnerThickness;
    /** @default "normal" */
    speed?: SpinnerSpeed;
    /**
     * Milliseconds to wait before rendering anything. Avoids a spinner flash for
     * requests that resolve quickly. `0` renders immediately.
     * @default 0
     */
    delay?: number;
    /**
     * Announced text (rendered visually hidden inside a `role="status"` region).
     * Ignored when `decorative`.
     * @default "Loading"
     */
    label?: string;
    /**
     * Hide from assistive tech (`aria-hidden`, no role, no label) — use when the
     * surrounding control already announces the busy state (e.g. a loading `Button`).
     * @default false
     */
    decorative?: boolean;
}

/**
 * Spinner — indeterminate loading indicator.
 * Announces `label` through a `role="status"` region; pass `decorative` when the
 * surrounding control already exposes the busy state (e.g. inside a loading Button).
 * `variant` picks ring / dots / bars; `delay` suppresses the flash for fast requests.
 */
declare const Spinner: React__default.ForwardRefExoticComponent<SpinnerProps & React__default.RefAttributes<HTMLSpanElement>>;

/**
 * Veil behind the spinner.
 * - `surface` — translucent `--color-bg-surface` (default; reads well over cards / grids)
 * - `dim` — `--color-bg-overlay` (dark scrim, like a modal backdrop)
 * - `none` — transparent
 */
type LoadingOverlayBackdrop = "surface" | "dim" | "none";
interface LoadingOverlayProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    /** Render the overlay. `false` renders nothing. @default true */
    visible?: boolean;
    /**
     * Cover the whole viewport (`position: fixed`, portalled to `document.body`).
     * Otherwise it covers its nearest positioned ancestor (`position: absolute; inset: 0`) —
     * give the parent `position: relative`. @default false
     */
    fullScreen?: boolean;
    /**
     * `true` (default): catches all pointer input on the covered area and, in container mode, marks the
     * covered parent `aria-busy="true"` while shown. Spinner is centred.
     * `false`: a non-blocking veil — `pointer-events: none`, never takes focus, content stays usable;
     * for "Recalculating…" status hints.
     * @default true
     */
    blocking?: boolean;
    /** Visible text under (blocking) or beside (veil) the spinner. Also the announced status text. */
    label?: ReactNode;
    /** Announced text when there is no visible `label`. @default "Loading" */
    ariaLabel?: string;
    /** Spinner size. @default "lg" when blocking, "sm" for the veil */
    spinnerSize?: SpinnerSize;
    /** Veil style. @default "surface" */
    backdrop?: LoadingOverlayBackdrop;
    /**
     * z-index override. Defaults: container `var(--z-raised)`; `fullScreen` sits above open modals
     * (`calc(var(--z-modal) + 2)`).
     */
    zIndex?: number;
    /** Extra content under the label (e.g. a Cancel button — only clickable when `blocking`). */
    children?: ReactNode;
}

/**
 * LoadingOverlay — covers its positioned parent (or the viewport with `fullScreen`) while work runs.
 *
 * - `blocking` (default): swallows pointer input over the covered area and marks the covered parent
 *   `aria-busy="true"` (container mode). It never moves focus.
 * - `blocking={false}`: a non-blocking veil (`pointer-events: none`) with a small status pill —
 *   the content underneath stays fully usable; focus is never trapped or moved.
 *
 * The status text (`label`, else `ariaLabel`) is exposed through a `role="status"` live region.
 */
declare const LoadingOverlay: React__default.ForwardRefExoticComponent<LoadingOverlayProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * - `text` — one or more line bars (use `lines`; the last line is 60% wide)
 * - `rect` — block placeholder (media, cards, charts)
 * - `circle` — avatar / icon placeholder
 */
type SkeletonShape = "text" | "rect" | "circle";
/** A number is treated as px; a string is used as-is (`"50%"`, `"12rem"`, `"var(--space-8)"`). */
type SkeletonDimension = number | string;
interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
    /** @default "text" */
    shape?: SkeletonShape;
    /** Number of line bars (only for `shape="text"`). The last one renders at 60% width. @default 1 */
    lines?: number;
    /** Width of the block (or of every full line). Defaults: text/rect `100%`, circle `40px`. */
    width?: SkeletonDimension;
    /** Height of the block (or of each line). Defaults: text `0.875em`, rect `var(--space-8)`, circle = width. */
    height?: SkeletonDimension;
    /** Corner radius override. Defaults: text `--radius-sm`, rect `--radius-md`, circle 50%. */
    radius?: SkeletonDimension;
    /** Shimmer animation (always off under `prefers-reduced-motion`). @default true */
    animated?: boolean;
}
/**
 * `role="status"` wrapper. Does not set `aria-busy` itself — put `aria-busy="true"` on the
 * container whose content is loading.
 */
interface SkeletonGroupProps extends HTMLAttributes<HTMLDivElement> {
    /** Announced once for the whole loading region (visually hidden). @default "Loading content" */
    label?: string;
    children?: ReactNode;
}

/**
 * Skeleton — placeholder shape shown while content loads. Always `aria-hidden`;
 * wrap a set of skeletons in `SkeletonGroup` so assistive tech hears one "Loading content".
 */
declare const Skeleton: React__default.ForwardRefExoticComponent<SkeletonProps & React__default.RefAttributes<HTMLSpanElement>>;
/**
 * SkeletonGroup — a `role="status"` region that announces `label` around one or more
 * `Skeleton` blocks. It deliberately does NOT set `aria-busy` on itself (that would silence
 * the announcement). Consumers set `aria-busy="true"` on the content container being loaded,
 * e.g. `<section aria-busy={loading}>{loading ? <SkeletonGroup /> : content}</section>`.
 */
declare const SkeletonGroup: React__default.ForwardRefExoticComponent<SkeletonGroupProps & React__default.RefAttributes<HTMLDivElement>>;

/** `sm` ≥ 36px targets · `md` ≥ 40px targets (both grow to 44px on coarse pointers). */
type PaginationSize = "sm" | "md";
/** Item range shown on the current page (1-based, inclusive). `from`/`to` are 0 when `total` is 0. */
interface PaginationRange {
    from: number;
    to: number;
    total: number;
}
/** One entry of the computed page strip. */
type PaginationItem = {
    type: "page";
    page: number;
} | {
    type: "ellipsis";
    key: "start-ellipsis" | "end-ellipsis";
    from: number;
    to: number;
};
/** Overridable strings (i18n). */
interface PaginationLabels {
    previous: string;
    next: string;
    first: string;
    last: string;
    /** Accessible name of a page control, e.g. "Page 3". */
    page: (page: number) => string;
    /** Accessible text for an ellipsis covering pages `from`…`to`. */
    ellipsis: (from: number, to: number) => string;
    /** Compact status, e.g. "Page 3 of 12". */
    status: (page: number, pageCount: number) => string;
    /** Default `showTotal` text. */
    total: (range: PaginationRange) => string;
    /** Label of the page-size select. */
    pageSize: string;
}
interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
    /** Current page, 1-based (controlled). */
    page: number;
    /** Total pages. Takes precedence over `totalItems` / `pageSize`. */
    pageCount?: number;
    /** Total item count — with `pageSize` derives `pageCount` and enables `showTotal`. */
    totalItems?: number;
    /** Items per page (also the selected value of the page-size select). */
    pageSize?: number;
    /**
     * Called with the requested page. The second argument is the click event — call
     * `event.preventDefault()` to keep client-side routing when using `getPageHref`.
     */
    onPageChange?: (page: number, event: MouseEvent<HTMLElement>) => void;
    /** Pages shown either side of the current page. @default 1 */
    siblingCount?: number;
    /** Pages always shown at each end. @default 1 */
    boundaryCount?: number;
    /** First / last page buttons. @default false */
    showFirstLast?: boolean;
    /** Previous / next buttons. @default true */
    showPrevNext?: boolean;
    /** Options for the page-size select (rendered only with `onPageSizeChange`). */
    pageSizeOptions?: number[];
    onPageSizeChange?: (pageSize: number) => void;
    /** `true` → "Showing 21–30 of 120"; a function receives the range and returns custom content. Needs `totalItems`. */
    showTotal?: boolean | ((range: PaginationRange) => ReactNode);
    /** @default "md" */
    size?: PaginationSize;
    /** Force the "Page 3 of 12" + prev/next layout (it is also used automatically at ≤ 480px). @default false */
    compact?: boolean;
    /** Disable every control. @default false */
    disabled?: boolean;
    /** Name of the `<nav>` landmark. @default "Pagination" */
    ariaLabel?: string;
    /** Render page controls as links (SEO / route paging). Unsafe schemes fall back to buttons. */
    getPageHref?: (page: number) => string;
    /** Override any user-facing string. */
    labels?: Partial<PaginationLabels>;
}

/** Pages needed for `totalItems` at `pageSize` (0 when there are no items). */
declare function getPageCount(totalItems: number | undefined, pageSize: number | undefined): number;
/** 1-based inclusive item range shown on `page`. */
declare function getItemRange(page: number, pageSize: number, totalItems: number): PaginationRange;
interface PaginationRangeOptions {
    page: number;
    pageCount: number;
    /** @default 1 */
    siblingCount?: number;
    /** @default 1 */
    boundaryCount?: number;
}
/**
 * Compute the page strip: boundary pages at both ends, `siblingCount` pages around the
 * current page, and ellipses for the gaps. The strip has a constant length
 * (`2*boundary + 2*sibling + 3`) once `pageCount` is large enough, so controls do not
 * jump as the user pages. An ellipsis is only used when it hides at least two pages —
 * a single hidden page is shown as a page instead.
 */
declare function getPaginationRange({ page, pageCount, siblingCount, boundaryCount, }: PaginationRangeOptions): PaginationItem[];

/**
 * Pagination — controlled page navigation (`<nav>` landmark + list of page controls).
 * Pass `pageCount`, or `totalItems` + `pageSize`. Switches to a "Page 3 of 12" layout
 * with prev/next only when `compact` is set or the viewport is ≤ 480px.
 */
declare const Pagination: React__default.ForwardRefExoticComponent<PaginationProps & React__default.RefAttributes<HTMLElement>>;

/** Preferred side of the trigger. Flips to the opposite side when it would overflow the viewport. */
type TooltipSide = "top" | "right" | "bottom" | "left";
/** Alignment along the trigger edge. */
type TooltipAlign = "start" | "center" | "end";
/** `dark` = inverted (text-primary fill) · `light` = elevated surface + border. */
type TooltipVariant = "dark" | "light";
interface TooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, "content" | "children" | "role"> {
    /**
     * Exactly one focusable element (Button, link, input…). It is cloned to add hover/focus
     * handlers, a ref and `aria-describedby` — existing handlers and `aria-describedby` are preserved.
     */
    children: ReactElement;
    /** Tooltip body. Short supplementary text — never the only accessible name of the trigger. */
    content: ReactNode;
    /** @default "top" */
    side?: TooltipSide;
    /** @default "center" */
    align?: TooltipAlign;
    /** Hover open delay in ms (keyboard focus opens immediately). @default 300 */
    delay?: number;
    /** Close delay in ms after the pointer leaves trigger + content (lets the pointer cross onto the tooltip). @default 100 */
    closeDelay?: number;
    /** Controlled open state. */
    open?: boolean;
    /** Uncontrolled initial open state. @default false */
    defaultOpen?: boolean;
    /** Called whenever the tooltip wants to open/close (hover, focus, blur, Escape). */
    onOpenChange?: (open: boolean) => void;
    /** Never open and drop `aria-describedby`. @default false */
    disabled?: boolean;
    /** Max inline size of the bubble (number = px). Always capped to the viewport width. @default 240 */
    maxWidth?: number | string;
    /** @default "dark" */
    variant?: TooltipVariant;
    /**
     * Stacking order of the portalled bubble (number or CSS value). Default `var(--z-tooltip-top, 600)`
     * — above Modal / Drawer / Popover — automatically lifted to one above the highest z-index among
     * the trigger's ancestors (e.g. a host dialog at z 10000 → 10001).
     */
    zIndex?: number | string;
}

/**
 * Tooltip — supplementary description for any focusable trigger.
 *
 * WCAG 1.4.13: opens on hover **and** keyboard focus; Escape dismisses without moving focus or
 * pointer; the bubble itself is hoverable (pointer can move onto it); it stays open until hover and
 * focus have both left or the user dismisses it. `role="tooltip"` + `aria-describedby` on the trigger.
 * Not for interactive content — use `Popover` for links/buttons inside the overlay.
 */
declare const Tooltip: React__default.ForwardRefExoticComponent<TooltipProps & React__default.RefAttributes<HTMLDivElement>>;

/** Label placement — `vertical` stacks label over control; `horizontal` puts the label in a column (collapses to vertical at ≤ 640px). */
type FormFieldLayout = "vertical" | "horizontal";
/** Character / item counter shown under the control (`value / max`). Over the limit it switches to the danger tone. */
interface FormFieldCounter {
    value: number;
    max: number;
}
interface FormFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    /** Visible label text (rendered in a `<label>`). Required — every control needs an accessible name. */
    label: ReactNode;
    /**
     * Id of the control the label points at. When omitted, the child's own `id` is used,
     * otherwise an id is generated with `useId` and injected into the child.
     *
     * Composite children: when the child is a non-labelable wrapper element (e.g. a `<div>` row with
     * an input + button), `htmlFor` is NOT injected into the wrapper — put that id on the inner
     * control yourself (`<Input id="app-file" />`). Read hint/error ids via `useFormField()` if the
     * inner control should also get `aria-describedby`.
     */
    htmlFor?: string;
    /**
     * Group mode for multi-control fields (Min–Max pairs, chip / toggle groups, radio-like sets):
     * the root gets `role="group"` + `aria-labelledby` (the label) + `aria-describedby` (hint/error/counter),
     * the label renders as a `<span>` (not `<label for>`), nothing is injected into the children and the
     * dev "no labelable element" warning is skipped. Give each inner control its own accessible name.
     * @default false
     */
    group?: boolean;
    /** Keep the label for assistive tech (still names the control / group) but hide it visually. @default false */
    hideLabel?: boolean;
    /** Helper text under the control; linked via `aria-describedby`. */
    hint?: ReactNode;
    /** Error message. Sets `aria-invalid` on the child and is linked via `aria-describedby`. Announced (`role="alert"`) only when it changes after mount. */
    error?: ReactNode;
    /** Shows a visible `*` + screen-reader "required" and sets `aria-required` on the child. */
    required?: boolean;
    /** Shows a muted "(optional)" marker next to the label. Pass a string to change the wording. Ignored when `required`. */
    optional?: boolean | string;
    /** `{ value, max }` counter under the control. */
    counter?: FormFieldCounter;
    /** @default "vertical" */
    layout?: FormFieldLayout;
    /** Exactly one form control. It receives `id`, `aria-describedby`, `aria-invalid`, `aria-required` unless it already sets them. */
    children: ReactElement | ReactNode;
}
/** Value exposed by `useFormField()` so custom controls can wire themselves up. */
interface FormFieldContextValue {
    /** Id the `<label htmlFor>` points at — put it on your focusable element. */
    id: string;
    /** Id of the `<label>` element — use with `aria-labelledby` for non-labelable widgets. */
    labelId: string;
    hintId?: string;
    errorId?: string;
    counterId?: string;
    /** Space-separated ids for `aria-describedby` (hint, error, counter — whichever are rendered), or `undefined`. */
    describedBy?: string;
    invalid: boolean;
    required: boolean;
    /** `true` when the field is in `group` mode (label is a `<span>` referenced by the group's `aria-labelledby`). */
    group?: boolean;
}

/**
 * Read the ids / state of the enclosing `FormField` so a custom control can wire
 * `id`, `aria-labelledby`, `aria-describedby`, `aria-invalid` and `aria-required` itself.
 * Returns `null` outside a `FormField` (controls stay usable stand-alone).
 */
declare function useFormField(): FormFieldContextValue | null;
/**
 * FormField — label · control · hint · error · counter, with the ARIA wiring done for you.
 * Pass exactly one control as `children`; it receives `id`, `aria-describedby`, `aria-invalid`
 * and `aria-required` unless it already sets them. Custom controls can read the ids via `useFormField()`.
 *
 * Supported children: `Input`, `TextArea`, `Select`, `Combobox` (wires itself from `useFormField()`),
 * native `input` / `select` / `textarea`, and custom controls that read `useFormField()`.
 * In development a `console.warn` fires when, after mount, neither a labelable element carries the
 * field id nor a descendant references the label via `aria-labelledby`.
 *
 * Intentional, beyond the Sprint 2 brief: when `counter` is set its id is added to `aria-describedby`
 * (after hint and error) so "12 of 100" is read on focus; going over the limit is announced once
 * through a separate polite live region.
 */
declare const FormField: React__default.ForwardRefExoticComponent<FormFieldProps & React__default.RefAttributes<HTMLDivElement>>;

/** Heading level for the title. `h1` by default — one per page. */
type PageHeaderTitleAs = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
/**
 * Title type size. `sm` = h2 tokens (18px) · `md` = h1 tokens (22px, today's look) ·
 * `lg` = display step (28px; `--text-display-size` when the theme defines it).
 * At ≤ 640px `md` and `sm` render at h2, `lg` steps down to h1.
 */
type PageHeaderTitleSize = "sm" | "md" | "lg";
/**
 * Title weight override. Omit to keep the h1 token weight (`--text-h1-weight`).
 * `regular` 400 · `medium` 500 · `semibold` 600 · `bold` 700.
 */
type PageHeaderTitleWeight = "regular" | "medium" | "semibold" | "bold";
/** A secondary page action — rendered as an outlined `Button`, or as a menu item when it overflows. */
interface PageHeaderAction {
    /** Visible label (also the menu item text). */
    label: string;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
    /** Renders a link. Unsafe schemes (`javascript:`, `data:` …) are dropped. */
    href?: string;
    /** Leading icon (inline buttons and menu items). Decorative — the label is the accessible name. */
    icon?: IconSource;
    disabled?: boolean;
}
interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
    /** Page title. */
    title: ReactNode;
    /** @default "h1" */
    titleAs?: PageHeaderTitleAs;
    /**
     * Visual size of the title (independent of `titleAs`, which sets the heading level).
     * @default "md"
     */
    titleSize?: PageHeaderTitleSize;
    /**
     * Visual weight of the title. When omitted the h1 token weight is used (today's look).
     * @default undefined
     */
    titleWeight?: PageHeaderTitleWeight;
    /** One-line summary under the title. */
    description?: ReactNode;
    /** Usually `<Breadcrumb>` — rendered above the title. */
    breadcrumb?: ReactNode;
    /** Inline status next to the title — usually a `<Badge>`. */
    status?: ReactNode;
    /** Muted metadata row under the description (owner, updated at, ids). */
    meta?: ReactNode;
    /** The single primary CTA — usually `<Button variant="primary" size="md">`. Exactly one per page header. */
    primaryAction?: ReactNode;
    /** Secondary actions. The first `maxVisibleActions` render as outlined buttons; the rest go into a "More actions" menu. At ≤ 640px all of them move into the menu. */
    secondaryActions?: PageHeaderAction[];
    /** How many secondary actions stay inline on wider screens. @default 2 */
    maxVisibleActions?: number;
    /** Accessible label + text of the overflow trigger. @default "More actions" */
    moreActionsLabel?: string;
    /** Rendered under the header — usually `<Tabs>` / `<TabsList>`. */
    tabs?: ReactNode;
}

/**
 * PageHeader — Zone 3 of the 5-zone layout: breadcrumb · title (+ status) · description · meta ·
 * actions (secondaries + exactly one primary) · tabs.
 * Secondary actions beyond `maxVisibleActions` overflow into a "More actions" menu; at ≤ 640px all do.
 */
declare const PageHeader: React__default.ForwardRefExoticComponent<PageHeaderProps & React__default.RefAttributes<HTMLDivElement>>;

/** `select` → one value (native `Select`) · `multi` → many values (`Combobox multiple`). */
type FilterBarFilterType = "select" | "multi";
interface FilterBarOption {
    label: string;
    value: string;
    disabled?: boolean;
}
interface FilterBarFilter {
    /** Key in `value.filters`. In `DataTable` client mode it is also the row field that is matched. */
    id: string;
    /** Accessible name of the control and the chip prefix ("Status: Active"). */
    label: string;
    type: FilterBarFilterType;
    options: FilterBarOption[];
    /** Placeholder / "nothing selected" text. Defaults: select `"{label}: All"`, multi `"{label}"`. */
    placeholder?: string;
    /** `multi` only — adds a search box to the option list. */
    searchable?: boolean;
}
type FilterBarFilterValue = string | string[];
interface FilterBarValue {
    search?: string;
    /** Empty string / empty array (or a missing key) means "not filtered". */
    filters: Record<string, FilterBarFilterValue>;
}
/** Overridable strings (i18n). */
interface FilterBarLabels {
    /** Name of the whole group. */
    group: string;
    /** Accessible name of the search field. */
    search: string;
    clearAll: string;
    /** Overflow trigger when some filters stay inline. */
    moreFilters: string;
    /** Overflow trigger when every filter is collapsed (narrow screens). */
    filters: string;
    /** Visually hidden suffix on the overflow trigger, e.g. ", 2 active". */
    activeInOverflow: (count: number) => string;
    /** Name of the active-chip list. */
    activeFilters: string;
    /** Accessible name of a chip's dismiss button. */
    removeFilter: (filterLabel: string, optionLabel: string) => string;
    /** Live-region text for `resultCount`. */
    resultCount: (count: number) => string;
    /** Close button inside the overflow panel. */
    done: string;
}
interface FilterBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
    /** Controlled value. */
    value: FilterBarValue;
    /** Called with the next full value (search is debounced, filters are immediate). */
    onChange: (next: FilterBarValue) => void;
    filters?: FilterBarFilter[];
    /** Render the search field. @default true */
    searchable?: boolean;
    /** @default "Search…" */
    searchPlaceholder?: string;
    /** Debounce for `value.search` updates; clearing and Enter commit immediately. @default 250 */
    searchDebounceMs?: number;
    /** Announced in a polite live region ("24 results"). */
    resultCount?: number;
    /** Right-aligned slot (view toggle, export, column menu…). */
    extra?: ReactNode;
    /** Filters shown inline before the rest move into the "More filters" popover. @default 3 */
    maxInlineFilters?: number;
    /** Collapse overflow (and every filter at ≤ 768px) into a popover. `false` keeps all inline and wraps. @default true */
    moreFilters?: boolean;
    /** Show visible labels above inline controls (otherwise the label is the accessible name + placeholder). @default false */
    showLabels?: boolean;
    /** Override any user-facing string. */
    labels?: Partial<FilterBarLabels>;
}

/**
 * FilterBar — search + filter controls + active-filter chips for list and table pages.
 * Fully controlled (`value` / `onChange`); search is debounced locally.
 */
declare const FilterBar: React__default.ForwardRefExoticComponent<FilterBarProps & React__default.RefAttributes<HTMLDivElement>>;

type DataTableRow = Record<string, unknown>;
interface DataTableColumn<T = DataTableRow> extends TableColumn<T> {
    /** Can be turned off in the column-visibility menu. @default true */
    hideable?: boolean;
    /** Included in CSV export (when visible). @default true */
    exportable?: boolean;
    /** CSV header text. Defaults to `header` when it is a string/number, otherwise the column `key`. */
    csvHeader?: string;
    /** CSV cell value. Defaults to `row[key]` (dates → ISO, arrays → "a; b", objects → JSON). */
    csvValue?: (row: T) => unknown;
}
/** Server-side paging: `data` is already the current page. */
interface DataTableServerPagination {
    page: number;
    pageSize: number;
    total: number;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    pageSizeOptions?: number[];
}
type DataTableSortDirection = "asc" | "desc" | null;
interface DataTableSort {
    key: string;
    direction: DataTableSortDirection;
}
interface DataTableBulkActionHelpers {
    clearSelection: () => void;
}
interface DataTableBulkAction<T = DataTableRow> {
    label: string;
    onClick: (selectedRows: T[], helpers: DataTableBulkActionHelpers) => void;
    /** Button variant. Keep at most one `primary` per bar. @default "outlineSecondary" */
    variant?: ButtonProps["variant"];
    disabled?: boolean;
}
interface DataTableError {
    /** @default "Couldn't load data" */
    title?: ReactNode;
    description?: ReactNode;
    /** Renders a retry button in the error state. */
    onRetry?: () => void;
}
interface DataTableExportOptions {
    /** Download name; `.csv` is appended when missing and unsafe characters are replaced. */
    filename?: string;
    /** Button label. @default "Export CSV" */
    label?: string;
    /** Receive the CSV instead of triggering a browser download. */
    onExport?: (csv: string, filename: string) => void;
}
/** `FilterBar` props; `value` / `onChange` are optional — `DataTable` keeps the state when omitted. */
type DataTableFilterBarProps = Omit<FilterBarProps, "value" | "onChange"> & {
    value?: FilterBarValue;
    onChange?: (next: FilterBarValue) => void;
    /** Initial value when uncontrolled. */
    defaultValue?: FilterBarValue;
};
/** Overridable strings (i18n). */
interface DataTableLabels {
    /** Visible bulk-bar count, e.g. "3 selected". */
    selectedCount: (count: number) => string;
    /** Live-region text when the selection changes, e.g. "3 rows selected". */
    selectionStatus: (count: number) => string;
    clearSelection: string;
    clearSelectionAria: string;
    bulkActions: string;
    /** Shown in the reserved bulk-bar slot while nothing is selected. */
    bulkHint: string;
    exportCsv: string;
    columns: string;
    columnsLegend: string;
    loading: string;
    emptyTitle: string;
    emptyDescription: string;
    noResultsTitle: string;
    noResultsDescription: string;
    clearFilters: string;
    errorTitle: string;
    errorDescription: string;
    pagination: string;
}
/** `Table` props that `DataTable` owns (it wires them itself). Everything else passes through. */
type DataTableManagedTableProps = "columns" | "data" | "rowKey" | "selectionMode" | "selectedRowKeys" | "selectedRow" | "onSelectionChange" | "onRowSelect" | "searchable" | "searchPlaceholder" | "searchProps" | "searchColumns" | "showSearch" | "toolbar" | "toolbarLeft" | "toolbarRight" | "pagination" | "loading" | "loadingVariant" | "emptyText" | "emptyComponent" | "className";
interface DataTableProps<T extends DataTableRow = DataTableRow> extends Omit<TableProps<T>, DataTableManagedTableProps> {
    /** Names the table (and its scroll region). Required for accessibility. */
    caption: ReactNode;
    /** Keep the caption for assistive tech only. @default false */
    hideCaption?: boolean;
    columns: DataTableColumn<T>[];
    data: T[];
    /** Stable row id — a field name or a function. */
    rowKey: keyof T | ((row: T) => string);
    /** Skeleton rows; pagination is disabled while loading. */
    loading?: boolean;
    /** Replaces the table with an `ErrorState`. */
    error?: DataTableError | null;
    /** Shown when there is no data and no active search/filter. Defaults to an `EmptyState`. */
    emptyState?: ReactNode;
    /** Shown when search/filters match nothing. Defaults to an `EmptyState` with "Clear filters". */
    noResultsState?: ReactNode;
    /** Renders a `FilterBar` above the table. Client mode filters `data` with it. */
    filterBar?: DataTableFilterBarProps;
    /** Client mode: custom row predicate (default: search over visible columns, filters match `row[filter.id]`). */
    filterFn?: (row: T, value: FilterBarValue) => boolean;
    /**
     * Server-side paging object, `false` for no paging, or omit for client paging.
     * In server mode `data` is used as-is (no client filtering/sorting across pages; listen to `onSortChange`).
     */
    pagination?: DataTableServerPagination | false;
    /** Client paging. @default 10 */
    defaultPageSize?: number;
    /** Client paging. @default [10, 25, 50] */
    pageSizeOptions?: number[];
    /** Name of the pagination landmark. Defaults to "{caption} pagination" when caption is a string. */
    paginationAriaLabel?: string;
    /** Checkbox column + bulk action bar. */
    selectable?: boolean;
    /** Controlled selection (all pages). */
    selectedRowKeys?: string[];
    onSelectionChange?: (keys: string[], rows: T[]) => void;
    /** Keep the selection when search / filters change. Default clears it (and announces "Selection cleared"), because filtered-out rows would stay selected out of view. @default false */
    preserveSelectionOnFilter?: boolean;
    bulkActions?: DataTableBulkAction<T>[];
    /**
     * `true` → column menu with internal state (seeded from `column.hidden`).
     * A record (`{ [columnKey]: visible }`) → controlled; persist it from `onColumnVisibilityChange`.
     */
    columnVisibility?: boolean | Record<string, boolean>;
    onColumnVisibilityChange?: (visibility: Record<string, boolean>) => void;
    /** Client-side CSV of the visible, exportable columns (client: every filtered row; server: `data`). */
    exportCsv?: boolean | DataTableExportOptions;
    /** Extra toolbar content (right side). */
    toolbarRight?: ReactNode;
    /** Sort changes from header clicks. Client mode sorts across all pages; server mode should re-fetch. */
    onSortChange?: (sort: DataTableSort) => void;
    /** Class on the DataTable root. */
    className?: string;
    /** Class on the inner `<table>` (Table's `className`). */
    tableClassName?: string;
    labels?: Partial<DataTableLabels>;
}

/**
 * One RFC 4180 cell, formula-guarded for both comma and semicolon locales:
 * 1. leading trigger → prefix the cell with `'` (comma locales, and the first field in `;` locales);
 * 2. every `;`/`；` followed by a trigger gets a `'` after it (later fields in `;` locales, where the
 *    quoting below is not at field start and therefore does not protect the cell);
 * 3. quote when it contains `"`, `,`, `;`, CR or LF (inner quotes doubled).
 * Real numbers are never changed — `-5` cannot carry a formula.
 */
declare function escapeCsvCell(value: unknown): string;
/** Header row + one line per row, CRLF line endings. Headers are guarded too. */
declare function toCsv<T extends DataTableRow>(columns: DataTableColumn<T>[], rows: T[]): string;

/**
 * DataTable — page-level data grid: `Table` + `FilterBar` + `Pagination` + empty / error states,
 * selection with a bulk action bar, column visibility and CSV export.
 */
declare const DataTable: (<T extends DataTableRow = DataTableRow>(props: DataTableProps<T> & {
    ref?: React__default.Ref<HTMLDivElement>;
}) => React__default.ReactElement | null) & {
    displayName?: string;
};

/** Control height tier. `sm` = 36px segments, `md` = 40px segments (44px on coarse pointers). */
type SegmentedControlSize = "sm" | "md";
/**
 * Label weight of the **selected** segment. Unselected segments use `min(medium, weight)`, so
 * `regular` renders every label at 400, `medium` every label at 500, and `semibold` (default)
 * keeps today's 500 / 600 split.
 */
type SegmentedControlWeight = "regular" | "medium" | "semibold";
/**
 * Track corner radius. Segments and the sliding indicator follow it concentrically
 * (track radius minus the track padding):
 * `md` → track `--radius-md`, segments `--radius-md` − pad · `lg` (default) → track `--radius-lg`,
 * segments `--radius-md` · `pill` → `--radius-pill` throughout.
 */
type SegmentedControlRadius = "md" | "lg" | "pill";
interface SegmentedControlOption {
    /** Unique value reported by `onValueChange`. */
    value: string;
    /**
     * Visible label — the radio's accessible name when it is a string / number.
     * For icon-only options pass the icon here (or `null` with `icon`) and set `ariaLabel`.
     */
    label: ReactNode;
    /**
     * Accessible name of the radio. **Required** when `label` is not a string or number
     * (icon-only option); a development warning fires when it is missing. Overrides the label when set.
     */
    ariaLabel?: string;
    /** Optional leading icon — rendered decoratively (`aria-hidden`). */
    icon?: ReactNode;
    /** Skipped by arrow keys and not selectable. */
    disabled?: boolean;
}
interface SegmentedControlProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "role" | "aria-label"> {
    /** The choices, in visual order. */
    options: SegmentedControlOption[];
    /** Selected value (controlled). */
    value?: string;
    /** Initial value when uncontrolled. When omitted nothing is selected until the user picks. */
    defaultValue?: string;
    /** Fires with the newly selected value (never for a re-click on the current value). */
    onValueChange?: (value: string) => void;
    /** @default "md" */
    size?: SegmentedControlSize;
    /** Selected-label weight (see `SegmentedControlWeight`). @default "semibold" */
    weight?: SegmentedControlWeight;
    /** Track corner radius; the indicator follows it (see `SegmentedControlRadius`). @default "lg" */
    radius?: SegmentedControlRadius;
    /** Stretch to the container width; every segment gets an equal share. */
    fullWidth?: boolean;
    /** Accessible name of the radiogroup — required (there is no visible group label). */
    ariaLabel: string;
    /** Disable the whole control. */
    disabled?: boolean;
}

declare const SEGMENTED_CONTROL_DEFAULTS: {
    size: SegmentedControlSize;
    fullWidth: boolean;
    weight: SegmentedControlWeight;
    radius: SegmentedControlRadius;
};
declare const SEGMENTED_CONTROL_WEIGHTS: readonly SegmentedControlWeight[];
declare const SEGMENTED_CONTROL_RADII: readonly SegmentedControlRadius[];
declare const SEGMENTED_CONTROL_SIZES: readonly SegmentedControlSize[];

/**
 * SegmentedControl — single-choice toggle group (APG radio group).
 * `role="radiogroup"` + `role="radio"` / `aria-checked`, roving tabindex; arrow keys move focus
 * **and** select, Home / End jump to the first / last enabled option. A sliding indicator marks the
 * selection (no animation under `prefers-reduced-motion`; `Highlight` fill + outline in forced colours).
 */
declare const SegmentedControl: React__default.ForwardRefExoticComponent<SegmentedControlProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Result of a step validator.
 * - `true` — valid, the wizard may continue
 * - `false` — invalid, shows the default `validationMessage`
 * - `string` — invalid, the string is shown as the error message (empty string → default message)
 */
type WizardValidationResult = boolean | string;
interface WizardStep {
    /** Stable id (React key + DOM id suffix). */
    id: string;
    /** Step title — Stepper label and the step's focusable heading. */
    title: ReactNode;
    /** Supporting text under the title (Stepper + panel). */
    description?: ReactNode;
    /** Marks the step "Optional" in the Stepper and review list. */
    optional?: boolean;
    /** The step body (usually `FormField`s). */
    content: ReactNode;
    /** Runs before leaving the step forward (Next, forward Stepper jump, Finish). May be async. */
    validate?: () => WizardValidationResult | Promise<WizardValidationResult>;
    /** Optional summary shown under the title on the review step. */
    summary?: ReactNode;
}
type WizardHeadingLevel = 2 | 3 | 4;
interface WizardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
    steps: WizardStep[];
    /** Active step index (controlled). The review step, when shown, is index `steps.length`. */
    activeStep?: number;
    /** Initial step when uncontrolled. @default 0 */
    defaultActiveStep?: number;
    /** Fires with the index the wizard wants to move to. */
    onStepChange?: (index: number) => void;
    /**
     * Fires after every step validated on Finish. If it returns a Promise and `loading` is not
     * passed, the wizard manages the busy state itself until the Promise settles (a rejection
     * clears it too — handle errors inside `onComplete`, e.g. by showing an `Alert`).
     */
    onComplete?: () => void | Promise<unknown>;
    /** When true, steps ahead of the furthest reached step are not navigable from the Stepper. @default true */
    linear?: boolean;
    /** Append an automatic review step listing every step title with an "Edit" link. */
    showReview?: boolean;
    /** @default "Review" */
    reviewTitle?: ReactNode;
    /** Intro copy on the review step. */
    reviewDescription?: ReactNode;
    /** @default "Back" */
    backLabel?: ReactNode;
    /** @default "Next" */
    nextLabel?: ReactNode;
    /** @default "Finish" */
    finishLabel?: ReactNode;
    /** Visible text of the review "Edit" links (the step title is appended for screen readers). @default "Edit" */
    editLabel?: ReactNode;
    /** @default "Optional" */
    optionalLabel?: ReactNode;
    /**
     * Finish is busy (spinner + disabled). Focus moves to the step heading so it is not lost.
     * Controlled — when set (even `false`) it takes precedence over the internal Promise-driven state.
     */
    loading?: boolean;
    /** Announced politely while `loading`. @default "Submitting…" */
    loadingLabel?: string;
    /** Title of the validation-error Alert. @default "Check this step" */
    validationTitle?: ReactNode;
    /** Message when a validator returns `false` (or throws). @default "Some information on this step is missing or invalid." */
    validationMessage?: ReactNode;
    /** Visible "Step x of y" eyebrow above the heading (also read with it). */
    formatStepCounter?: (current: number, total: number) => ReactNode;
    /** Heading level of the step title. @default 2 */
    headingLevel?: WizardHeadingLevel;
    /** Accessible name of the Stepper nav landmark. @default "Progress" */
    stepperAriaLabel?: string;
}

declare const WIZARD_DEFAULTS: {
    readonly defaultActiveStep: 0;
    readonly linear: true;
    readonly showReview: false;
    readonly reviewTitle: "Review";
    readonly backLabel: "Back";
    readonly nextLabel: "Next";
    readonly finishLabel: "Finish";
    readonly editLabel: "Edit";
    readonly optionalLabel: "Optional";
    readonly loadingLabel: "Submitting…";
    readonly validationTitle: "Check this step";
    readonly validationMessage: "Some information on this step is missing or invalid.";
    readonly headingLevel: WizardHeadingLevel;
    readonly stepperAriaLabel: "Progress";
};

/**
 * Wizard — multi-step flow: `Stepper` (progress) + step panel + footer actions.
 * Moving to a step focuses its heading; a validation failure shows an assertive danger `Alert`
 * and focuses the heading. Exactly one primary action (Next or Finish) per footer.
 */
declare const Wizard: React__default.ForwardRefExoticComponent<WizardProps & React__default.RefAttributes<HTMLDivElement>>;

/** `sm` for inline hints inside rows / menus · `md` for prose and documentation. */
type KbdSize = "sm" | "md";
/**
 * Platform used to resolve `mod` (⌘ on macOS, Ctrl elsewhere) and the modifier glyphs.
 * `auto` detects on the client after hydration; the server and first client render use `other`.
 */
type KbdPlatform = "auto" | "mac" | "other";
/** One resolved key: what is drawn and what a screen reader hears. */
interface KbdKeyLabel {
    /** Visible text (may be a glyph such as ⌘ or ↵). */
    display: string;
    /** Spoken name (e.g. "Command", "Enter"). */
    spoken: string;
    /** Token for `aria-keyshortcuts` (e.g. "Meta", "Control", "K"). */
    aria: string;
}
interface KbdProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
    /**
     * Key combo, one entry per key: `["mod", "k"]`, `["shift", "enter"]`.
     * Recognised names: mod, cmd/meta, ctrl, alt/option, shift, enter, esc, tab, space,
     * backspace, delete, up/down/left/right (or arrowup…), home, end, pageup, pagedown.
     * Anything else is shown as typed (single letters upper-cased).
     */
    keys?: string[];
    /** Free content when `keys` is not used (e.g. `<Kbd>Esc</Kbd>`). Ignored when `keys` is set. */
    children?: ReactNode;
    /** Drawn between keys of a combo. Default `"+"`. Hidden from assistive tech. */
    separator?: ReactNode;
    size?: KbdSize;
    /** Default `auto` (SSR-safe detection). Force `mac` / `other` for docs or tests. */
    platform?: KbdPlatform;
}

/**
 * True on Apple platforms (macOS, iPadOS, iOS). Returns false when `navigator` is unavailable
 * (SSR, workers) so server output is deterministic.
 */
declare function detectIsMac(): boolean;
/** Plain-text label for a combo: `⌘K` on macOS, `Ctrl+K` elsewhere. */
declare function formatShortcut(keys: string[], isMac: boolean): string;
/** Value for `aria-keyshortcuts` (e.g. `Meta+K` / `Control+K`). */
declare function toAriaKeyShortcuts(keys: string[], isMac: boolean): string;

/**
 * Kbd — keyboard key / shortcut chip rendered as semantic `<kbd>`. With `keys`, each key is a
 * nested `<kbd>` (HTML spec for key combinations) joined by a decorative separator; glyphs such
 * as ⌘ carry a visually-hidden spoken name ("Command"). `mod` resolves to ⌘ on macOS and Ctrl
 * elsewhere — SSR-safe: server + hydration render use Ctrl, the client then corrects it.
 */
declare const Kbd: React__default.ForwardRefExoticComponent<KbdProps & React__default.RefAttributes<HTMLElement>>;

interface CommandItem {
    /** Unique within its group. */
    id: string;
    label: string;
    /** Secondary line under the label (also searched, lowest weight). */
    description?: string;
    /** Decorative leading icon (hidden from assistive tech). */
    icon?: ReactNode;
    /** Shortcut hint drawn with `Kbd`, e.g. `["mod", "shift", "p"]`. Display only — the app owns the binding. */
    shortcut?: string[];
    /** Extra search terms (synonyms, ids). Matched after the label. */
    keywords?: string[];
    /** Runs on Enter / click. The palette closes first when `closeOnSelect` (default). */
    onSelect: (item: CommandItem) => void;
    /** Shown (with `aria-disabled`) but skipped by arrow keys and not selectable. */
    disabled?: boolean;
}
interface CommandGroup {
    /** Unique across groups. */
    id: string;
    label: string;
    items: CommandItem[];
}
interface CommandSearchContext {
    /** Aborted when a newer query supersedes this one or the palette closes. */
    signal: AbortSignal;
}
interface CommandPaletteProps {
    /** Controlled open state. Omit for uncontrolled (hotkey-driven) use. */
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Local commands, ranked client-side against the query. */
    groups: CommandGroup[];
    /** Shown first while the query is empty (hidden once the user types). */
    recent?: CommandGroup;
    /** Default `"Type a command or search…"`. */
    placeholder?: string;
    /** Shown when the query matches nothing (and nothing is loading). Default `"No results found."`. */
    emptyState?: ReactNode;
    /**
     * Remote search, debounced by `searchDebounceMs`. Return groups (sync or via a Promise) to append
     * them after the local results — they are shown as returned, not re-ranked. Stale responses are
     * ignored and `signal` is aborted. Return nothing if you feed results through `groups` instead.
     */
    onSearch?: (query: string, context: CommandSearchContext) => void | CommandGroup[] | Promise<void | CommandGroup[]>;
    /** Default 200 ms. */
    searchDebounceMs?: number;
    /** External loading flag (e.g. when results arrive through `groups`). OR-ed with the internal one. */
    loading?: boolean;
    /** Rank/filter `groups` locally. Default true. */
    shouldFilter?: boolean;
    /** Default `["mod", "k"]` (⌘K on macOS, Ctrl+K elsewhere). */
    hotkey?: string[];
    /** Default true. Registers a document listener that toggles the palette. */
    enableHotkey?: boolean;
    /** Let the hotkey fire while focus is in an input / textarea / select / contenteditable. Default false. */
    allowInInputs?: boolean;
    /** Default true. */
    closeOnSelect?: boolean;
    /** Return focus to the element focused before opening. Default true. */
    returnFocus?: boolean;
    /** Dialog accessible name. Default `"Command palette"`. */
    ariaLabel?: string;
    /** Search input accessible name. Default `"Search commands"`. */
    inputLabel?: string;
    /** Listbox accessible name. Default `"Commands"`. */
    listLabel?: string;
    /** Close button accessible name. Default `"Close"`. */
    closeLabel?: string;
    /** Live-region text while loading. Default `"Loading results…"`. */
    loadingLabel?: string;
    /** Live-region text for the result count. Default `n === 0 ? "No results" : "n result(s)"`. */
    resultsLabel?: (count: number) => string;
    /** Delay before the result count is announced (avoids one announcement per keystroke). Default 500 ms. */
    announceDelayMs?: number;
    /** Show the ↑↓ / ↵ / Esc hint footer. Default true. */
    showFooter?: boolean;
    className?: string;
    id?: string;
}

/**
 * CommandPalette — modal command menu (⌘K / Ctrl+K). Combobox pattern: DOM focus stays in the
 * search input (`role="combobox"`), the highlighted option is exposed via `aria-activedescendant`,
 * and the result count is announced through a debounced polite live region. Portal, shared overlay
 * stack (one Escape closes one layer), ownership-based focus guard, Tab trap, shared body scroll
 * lock, focus restored to the opener on close. Full-screen at ≤ 480px.
 */
declare const CommandPalette: React__default.ForwardRefExoticComponent<CommandPaletteProps & React__default.RefAttributes<HTMLDivElement>>;

type NumberInputSize = "sm" | "md" | "lg";
interface NumberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size" | "type" | "min" | "max" | "step" | "prefix" | "inputMode"> {
    /** Controlled value; `null` = empty. `undefined` makes the field uncontrolled. */
    value?: number | null;
    /** Initial value when uncontrolled. */
    defaultValue?: number | null;
    /** Fires with the parsed number (or `null` when emptied) as the user types, steps, or on blur after clamping. Invalid text never fires. */
    onChange?: (value: number | null) => void;
    min?: number;
    max?: number;
    /** Arrow / stepper increment. Shift+Arrow and PageUp / PageDown use 10×. @default 1 */
    step?: number;
    /** Fixed fraction digits for display and rounding (e.g. 2 for money). */
    precision?: number;
    /** BCP 47 locale for parsing and formatting (grouping / decimal separators, digits). */
    locale?: string;
    /**
     * `Intl.NumberFormat` options for the blurred display — currency, percent (`value` is a fraction:
     * 0.25 shows "25%"; use `step={0.01}`), unit, or `notation: "compact"` ("1.2K"; parsed back too).
     */
    formatOptions?: Intl.NumberFormatOptions;
    /** Leading slot (e.g. "$" or an icon). Strings are included in `aria-valuetext`; the slot itself is hidden from AT. */
    prefix?: ReactNode;
    /** Trailing slot (e.g. "kg"). Strings are included in `aria-valuetext`; the slot itself is hidden from AT. */
    suffix?: ReactNode;
    /** − / + buttons (press and hold repeats). @default true */
    showSteppers?: boolean;
    /** When false, minus signs are ignored and the lower bound is at least 0. @default true */
    allowNegative?: boolean;
    /** Clamp to `[min, max]` and round to `precision` on blur / Enter. @default true */
    clampOnBlur?: boolean;
    /** Visible label (outside a `FormField`; inside one, the field label is used). */
    label?: ReactNode;
    /**
     * Error state. A string / node is rendered under the field (outside a `FormField`) and linked via
     * `aria-describedby`; `true` only sets `aria-invalid`. Inside a `FormField`, use the field's `error`.
     */
    error?: ReactNode;
    /** @default "md" */
    size?: NumberInputSize;
    disabled?: boolean;
    readOnly?: boolean;
    /** Accessible name of the + button. @default "Increase" */
    incrementLabel?: string;
    /** Accessible name of the − button. @default "Decrease" */
    decrementLabel?: string;
    /** Class on the root wrapper. */
    className?: string;
}

/**
 * Parses user text in `locale`: grouping and decimal separators (with group positions validated),
 * native digits, one minus sign in a leading or trailing position (any minus variant) or accounting
 * parentheses, currency / percent / unit affixes and compact suffixes ("1.2K").
 *
 * Rejected with `NaN`: misplaced groups ("1,2345", "1,234,5", "12,3,456"), separators in the fraction,
 * interior or repeated signs ("1-2", "--5", "-(5)"), exponents / hex / words.
 *
 * Decimal heuristic: a **single** group-separator char followed by **1–2 digits** and no decimal
 * separator is read as a decimal typed with the other convention ("1,5" / "10,25" in en-US → 1.5 /
 * 10.25; "1.5" in de-DE → 1.5). Three digits after it is grouping ("1,234" → 1234); four or more is
 * rejected.
 */
declare function parseLocaleNumber(text: string, locale?: string, options?: Intl.NumberFormatOptions): number | null;
/** Display format (blurred field). `precision` fixes the fraction digits. Never throws. */
declare function formatLocaleNumber(value: number, locale?: string, options?: Intl.NumberFormatOptions, precision?: number): string;

/**
 * NumberInput — locale-aware numeric field with `role="spinbutton"` semantics. A text input
 * (`inputMode="decimal"`) shows the formatted value when blurred and a plain editable number when
 * focused. ArrowUp/Down ±step (Shift ×10), PageUp/Down ×10, Home/End → min/max, Enter commits.
 * Optional − / + steppers (press and hold repeats). Works inside `FormField`.
 */
declare const NumberInput: React__default.ForwardRefExoticComponent<NumberInputProps & React__default.RefAttributes<HTMLInputElement>>;

/** A (possibly partial) date range. Dates are calendar days (local midnight). */
interface DateRange {
    from?: Date;
    to?: Date;
}
/** A complete range returned by a preset. */
interface CompleteDateRange {
    from: Date;
    to: Date;
}
/** Quick-pick shortcut shown beside the calendar. `range` is evaluated lazily (on render / click). */
interface DateRangePreset {
    label: string;
    range: () => CompleteDateRange;
}
/** First day of the week in the calendar grid: 0 = Sunday, 1 = Monday. */
type DateRangeWeekStart = 0 | 1;
interface DateRangePickerProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "placeholder"> {
    /** Controlled range. Pass `{}` for "no range"; `undefined` makes the picker uncontrolled. */
    value?: DateRange;
    /** Initial range when uncontrolled. */
    defaultValue?: DateRange;
    /**
     * Fires with a **complete** range (`{ from, to }`) when the second day is picked or a preset is chosen,
     * and with `{}` when the range is cleared. The in-progress first click is kept internally.
     */
    onChange?: (range: DateRange) => void;
    /** Quick picks (e.g. `DEFAULT_RANGE_PRESETS`). Presets are clamped to `min` / `max`; fully out-of-range ones are disabled. */
    presets?: DateRangePreset[];
    /** Earliest selectable day. */
    min?: Date;
    /** Latest selectable day. */
    max?: Date;
    /** Months shown side by side. Always 1 at ≤ 640px. @default 2 */
    numberOfMonths?: number;
    /** Visible label (outside a `FormField`; inside one, the field label is used). */
    label?: ReactNode;
    /** Accessible name when there is no visible label (and no enclosing `FormField`). */
    ariaLabel?: string;
    /** Trigger text when no range is selected. @default "Select date range" */
    placeholder?: string;
    /** Formats one day for the trigger and announcements. Default: `Intl.DateTimeFormat(locale, { dateStyle: "medium" })`. */
    format?: (date: Date) => string;
    /** BCP 47 locale for the default formatter, calendar captions, weekday names and day labels. */
    locale?: string;
    /** @default 0 (Sunday) */
    weekStartsOn?: DateRangeWeekStart;
    /** Shows a "Clear dates" button when a range is selected. @default false */
    clearable?: boolean;
    /** @default false */
    disabled?: boolean;
    /**
     * Error state. A string / node is rendered under the trigger (outside a `FormField`) and linked via
     * `aria-describedby`; `true` only sets `aria-invalid`. Inside a `FormField`, use the field's `error`.
     */
    error?: ReactNode;
    /** Accessible name of the popover dialog. @default "Choose date range" */
    dialogLabel?: string;
    /** Accessible name of the clear button. @default "Clear dates" */
    clearLabel?: string;
    /**
     * Marks the picker required in its own label (visible `*` + screen-reader "required"). Inside a
     * `FormField`, use the field's `required` instead. `aria-required` is never set: it is not allowed
     * on the trigger `<button>`.
     */
    required?: boolean;
    /** Id of the trigger button. Inside a `FormField` the field id is used unless this is set. */
    id?: string;
}

/**
 * Standard dashboard presets, relative to "now" at the moment `range()` is called.
 * "This month" / "This quarter" / "Year to date" run from the start of the period **to today**
 * (period-to-date), so they never select future days.
 */
declare function createDefaultRangePresets(now?: () => Date): DateRangePreset[];
/** Today, Last 7 days, Last 30 days, This month, This quarter, Year to date. */
declare const DEFAULT_RANGE_PRESETS: DateRangePreset[];

/**
 * DateRangePicker — button trigger showing the formatted range, opening a popover dialog with
 * optional presets and a react-day-picker range grid (APG date-grid keyboard: arrows, Home/End,
 * PageUp/PageDown, Shift+PageUp/PageDown). First click sets the start, second click completes the
 * range, fires `onChange` and closes; focus always returns to the trigger. Works inside `FormField`.
 *
 * Layout: on desktop the popover renders in-tree under the trigger — avoid `overflow: hidden` ancestors,
 * which clip it (portalling on desktop is a follow-up). At ≤ 640px it is portalled to `<body>` and docked
 * to the viewport bottom, so transformed ancestors (Drawer / Sheet panels) do not reposition it.
 */
declare const DateRangePicker: React__default.ForwardRefExoticComponent<DateRangePickerProps & React__default.RefAttributes<HTMLDivElement>>;

/**
 * Theme controller — the runtime half of the theming concept.
 *
 * `tokens.css` defines every theme as a `data-theme` block; this module is the one place that
 * *chooses* a theme: it writes `data-theme` on the document root, keeps `color-scheme` and
 * `<meta name="theme-color">` in step, remembers the choice, and can follow the OS light/dark
 * setting. Apps never hard-code `data-theme`; they call `initTheme()` / `setTheme()`.
 *
 * Framework-agnostic (no React). React bindings live in `ThemeProvider.tsx`.
 */
type ThemeMode = "light" | "dark";
interface ThemeDefinition {
    /** Stable id used by the API, storage and pickers. */
    id: string;
    /** Human label for pickers. */
    label: string;
    /** Light or dark surfaces — drives `color-scheme` and the `system` pairing. */
    mode: ThemeMode;
    /** Value written to `data-theme`; `null` = remove the attribute (classic `:root` default). */
    dataTheme: string | null;
    /** Optional grouping for pickers (e.g. "Infinia", "Governance"). */
    family?: string;
    /** Counterpart in the other mode, used by `toggleThemeMode()` (e.g. infinia-light ↔ infinia-dark). */
    pair?: string;
    description?: string;
}
/** Every theme shipped in `src/design-system/tokens.css`. */
declare const BUILT_IN_THEMES: readonly ThemeDefinition[];
/** Preference value that follows the OS light/dark setting. */
declare const SYSTEM_THEME = "system";
interface ThemeConfig {
    /** Theme used when nothing is stored (or the stored value is not allowed). @default "classic" */
    defaultTheme?: string;
    /** localStorage key for the user's choice; `null` disables persistence. @default "ucs-theme" */
    storageKey?: string | null;
    /** Element that receives `data-theme`. @default document.documentElement */
    root?: HTMLElement;
    /** Pair used when the preference is `"system"`. @default { light: "classic", dark: "dark" } */
    system?: {
        light: string;
        dark: string;
    };
    /** Restrict selectable ids (pickers + stored values). `"system"` may be included. @default all registered + system */
    allowed?: string[];
    /** Keep `<meta name="theme-color">` equal to the theme's `--color-bg-surface`. @default true */
    syncMetaThemeColor?: boolean;
}
interface ThemeState {
    /** What the user chose: a theme id or `"system"`. */
    preference: string;
    /** The theme actually applied. */
    theme: ThemeDefinition;
    /** Shortcut for `theme.mode`. */
    mode: ThemeMode;
    /** Themes selectable under the current config (excludes `"system"`). */
    themes: ThemeDefinition[];
    /** Whether `"system"` is selectable. */
    systemAllowed: boolean;
}
type Listener = (state: ThemeState) => void;
/**
 * Configure and apply the theme. Call once, before the first render (e.g. top of `main.tsx`).
 * Order: stored choice (if allowed) → `defaultTheme`.
 */
declare function initTheme(options?: ThemeConfig): ThemeState;
/** Switch theme (id or `"system"`). Unknown / disallowed ids are ignored. */
declare function setTheme(next: string, opts?: {
    persist?: boolean;
}): ThemeState;
/**
 * The theme `toggleThemeMode()` would switch to: the current theme's `pair`, else the `system`
 * pair for the other mode. `null` when that theme is not registered / allowed.
 */
declare function getToggleTarget(): ThemeDefinition | null;
/** Flip between light and dark (e.g. infinia-light ↔ infinia-dark). No-op when there is no allowed counterpart. */
declare function toggleThemeMode(opts?: {
    persist?: boolean;
}): ThemeState;
/** Current state (stable object until the theme changes — safe for `useSyncExternalStore`). */
declare function getThemeState(): ThemeState;
/** Listen for theme changes; returns an unsubscribe function. */
declare function subscribeTheme(listener: Listener): () => void;
/**
 * Add an app-specific theme. Its colours must exist as a `[data-theme="<dataTheme>"]` block in the
 * app's CSS (token values only — same contract as tokens.css). Re-registering an id replaces it.
 */
declare function registerTheme(def: ThemeDefinition): void;
/** All registered themes (built-in + registered). */
declare function getThemes(): ThemeDefinition[];

/**
 * Themed `title` tooltips.
 *
 * The native `title` tooltip is drawn by the browser / OS and ignores `data-theme` (light grey box in
 * dark themes). `enableThemedTitles()` replaces it app-wide with one token-styled tooltip:
 * on hover / keyboard focus the element's `title` is parked in `data-ucs-title` (so the native one
 * cannot appear), a `role="tooltip"` element shows the text and is linked via `aria-describedby`;
 * on leave everything is restored. Apps keep writing plain `title="…"` — no per-component change.
 */

interface ThemedTitlesOptions {
    /** Hover delay before showing (ms). @default 400 */
    delay?: number;
    /** Elements matching this selector keep the native title. */
    exclude?: string;
}
declare function enableThemedTitles(options?: ThemedTitlesOptions): () => void;

interface UseThemeResult extends ThemeState {
    setTheme: (next: string) => void;
    /** Flip light ↔ dark (theme `pair`, else the `system` pair). */
    toggleMode: () => void;
    /** Theme `toggleMode` would switch to; `null` when there is no allowed counterpart. */
    toggleTarget: ThemeState["theme"] | null;
}
/** Current theme + setter. Re-renders when the theme changes anywhere (picker, `setTheme`, OS switch). */
declare function useTheme(): UseThemeResult;
interface ThemeProviderProps extends ThemeConfig {
    children?: React__default.ReactNode;
}
/**
 * Optional React entry point: runs `initTheme(config)` once on first render.
 * Prefer calling `initTheme()` in `main.tsx` before `createRoot().render()` so the first paint is
 * already themed; use the provider when that isn't possible.
 */
declare function ThemeProvider({ children, ...config }: ThemeProviderProps): react_jsx_runtime.JSX.Element;
interface ThemePickerProps extends Omit<SelectProps, "options" | "groups" | "value" | "onChange" | "onValueChange"> {
    /** Theme ids to offer (order kept). Defaults to every selectable theme. */
    themes?: string[];
    /** Add a "System" option that follows the OS light/dark setting. @default false */
    includeSystem?: boolean;
    /** Label for the System option. @default "System" */
    systemLabel?: string;
    /** Called after the theme changes. */
    onThemeChange?: (state: ThemeState) => void;
}
/** Theme dropdown built on `Select`. Writes through `setTheme`, so the choice is remembered. */
declare function ThemePicker({ themes, includeSystem, systemLabel, onThemeChange, label, placeholder, ...selectProps }: ThemePickerProps): react_jsx_runtime.JSX.Element;
interface ThemeModeIconProps extends React__default.SVGProps<SVGSVGElement> {
    /** Icon size in px. @default 20 */
    size?: number;
    /**
     * `action` (default): the mode you will switch TO — moon while light, sun while dark.
     * `current`: the mode you are in — sun while light, moon while dark.
     */
    show?: "action" | "current";
}
/** Sun / moon outline icon that follows the active theme mode (stroke = `currentColor`). */
declare function ThemeModeIcon({ size, show, ...svgProps }: ThemeModeIconProps): react_jsx_runtime.JSX.Element;
interface ThemeToggleProps {
    /** Button size tier. @default "md" */
    size?: "xxs" | "xs" | "sm" | "md" | "lg";
    /** Accessible label; receives the mode you will switch to. */
    getLabel?: (targetMode: "light" | "dark") => string;
    className?: string;
    /** Called after the switch. */
    onToggle?: (state: ThemeState) => void;
}
/**
 * Icon button that flips light ↔ dark using the active theme's `pair`
 * (infinia-light ↔ infinia-dark, classic ↔ dark …). Hidden when no counterpart is allowed.
 */
declare function ThemeToggle({ size, getLabel, className, onToggle, }: ThemeToggleProps): react_jsx_runtime.JSX.Element | null;

export { Accordion, AccordionContent, AccordionContentProps, AccordionContextValue, AccordionDensity, AccordionItem, AccordionItemProps, AccordionMotion, AccordionProps, AccordionTrigger, AccordionTriggerProps, AccordionType, AccordionVariant, Alert, AlertAppearance, AlertDialog, AlertDialogProps, AlertDialogVariant, AlertLive, AlertProps, AlertVariant, AvatarGroup, AvatarGroupItem, AvatarGroupProps, AvatarGroupSize, AvatarGroupSpacing, AvatarProps, Avatar as Avtar, BUILT_IN_THEMES, Badge, BadgeProps, BadgeShape, BadgeSize, BadgeTone, BadgeVariant, BeforeCloseGuard, BottomSheet, BottomSheetProps, Breadcrumb, BreadcrumbItem, BreadcrumbItemData, BreadcrumbItemProps, BreadcrumbLinkRenderProps, BreadcrumbProps, BreadcrumbRenderLink, BreadcrumbSeparator, BreadcrumbSeparatorProp, BreadcrumbSize, Button, ButtonElement, ButtonGroup, ButtonGroupContextValue, ButtonGroupOrientation, ButtonGroupProps, ButtonGroupRounded, ButtonGroupSeparator, ButtonGroupSeparatorProps, ButtonGroupSize, ButtonGroupText, ButtonGroupTextProps, ButtonGroupVariant, ButtonProps, Calendar, CalendarAnimation, CalendarCaptionLayout, CalendarElevation, CalendarProps, CalendarSize, CalendarTheme, CalendarVariant, Card, CardAction, CardActionProps, CardContent, CardContentProps, CardDescription, CardDescriptionProps, CardFooter, CardFooterProps, CardHeader, CardHeaderProps, CardProps, CardSize, CardTitle, CardTitleProps, CardVariantName, Checkbox as CheckBox, CheckboxNativeProps, CheckboxProps, CheckboxSize, Chip, ChipProps, CodeBlock, CodeBlockProps, CodeBlockTone, ColorPicker, ColorPickerProps, ColorPickerSwatch, ColorPickerSwatchSize, Combobox, ComboboxGroup, ComboboxOption, ComboboxProps, CommandGroup, CommandItem, CommandPalette, CommandPaletteProps, CommandSearchContext, CompleteDateRange, ConfirmDialogHost, ConfirmDialogHostProps, ConfirmDialogOptions, ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuContentProps, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuPosition, ContextMenuProps, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuTrigger, ContextMenuTriggerProps, DANGEROUS_EXTENSIONS, DEFAULT_COLOR_PICKER_PALETTE, DEFAULT_RANGE_PRESETS, DataTable, DataTableBulkAction, DataTableBulkActionHelpers, DataTableColumn, DataTableError, DataTableExportOptions, DataTableFilterBarProps, DataTableLabels, DataTableProps, DataTableRow, DataTableServerPagination, DataTableSort, DataTableSortDirection, DatePicker, DatePickerProps, DateRange, DateRangePicker, DateRangePickerProps, DateRangePreset, DateRangeWeekStart, DetectedKind, Divider, Drawer, DrawerProps, DrawerSide, DrawerSize, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuCheckboxItemProps, DropdownMenuContent, DropdownMenuGroup, DropdownMenuGroupProps, DropdownMenuItem, DropdownMenuItemProps, DropdownMenuLabel, DropdownMenuLabelProps, DropdownMenuRadioGroup, DropdownMenuRadioGroupProps, DropdownMenuRadioItem, DropdownMenuRadioItemProps, DropdownMenuSeparator, DropdownMenuSeparatorProps, DropdownMenuTrigger, Dropzone, DropzoneProps, EmptyState, EmptyStateProps, ErrorAnimation, ErrorState, ErrorStateProps, FEEDBACK_ANIMATIONS, FeedbackAnimationName, FeedbackSize, FeedbackState, FeedbackStateProps, FeedbackStateVariant, FeedbackVisualTone, FilePickerInputProps, FileUpload, FileUploadProps, FileUploadSecurityOptions, FileUploadSize, FileUploadVariant, FilterBar, FilterBarFilter, FilterBarFilterType, FilterBarFilterValue, FilterBarLabels, FilterBarOption, FilterBarProps, FilterBarValue, Form, FormClassNames, FormColumnBreakpoint, FormColumns, FormErrorSummaryItem, FormField, FormFieldContextValue, FormFieldCounter, FormFieldLayout, FormFieldProps, FormLayout, FormProps, FormResponsiveColumns, FormSlot, FormStyles, FormSubmitValues, FormTitleElement, GradientText, GradientTextProps, Grid, GridItem, GridItemProps, GridProps, Hyperlink, HyperlinkProps, HyperlinkSize, HyperlinkUnderline, HyperlinkVariant, IconBox, IconBoxProps, IconBoxShape, IconBoxSize, IconBoxTone, IconSource, InfoAnimation, TextInput as Input, TextInputProps as InputProps, Kbd, KbdKeyLabel, KbdPlatform, KbdProps, KbdSize, List, ListItem, ListItemProps, ListProps, ListSize, Listbox, ListboxOption, ListboxOptionProps, ListboxProps, LoadingOverlay, LoadingOverlayBackdrop, LoadingOverlayProps, Menu, MenuCheckboxItem, MenuCheckboxItemProps, MenuContent, MenuContentProps, MenuFocusIntent, MenuGroup, MenuGroupProps, MenuItem, MenuItemProps, MenuItemVariant, MenuLabel, MenuLabelProps, MenuPlacement, MenuProps, MenuRadioGroup, MenuRadioGroupProps, MenuRadioItem, MenuRadioItemProps, MenuSelectEvent, MenuSeparator, MenuSeparatorProps, MenuSub, MenuSubContent, MenuSubContentProps, MenuSubProps, MenuSubTrigger, MenuSubTriggerProps, MenuTrigger, MenuTriggerProps, Modal, ModalAnimation, ModalAutoFocusEvent, ModalProps, ModalRootProps, ModalScrollBehavior, ModalSize, NoDataAnimation, NoSearchResultsAnimation, NumberInput, NumberInputProps, NumberInputSize, OfflineAnimation, OfflineBanner, OfflineBannerProps, OtpBox, OtpBoxHandle, OtpBoxProps, OtpBoxSize, OtpBoxType, OtpBoxVariant, PageHeader, PageHeaderAction, PageHeaderProps, PageHeaderTitleAs, PageHeaderTitleSize, PageHeaderTitleWeight, Pagination, PaginationItem, PaginationLabels, PaginationProps, PaginationRange, PaginationSize, Popover, PopoverAnchor, PopoverAnchorProps, PopoverContent, PopoverContentProps, PopoverPlacement, PopoverProps, PopoverTrigger, PopoverTriggerProps, ProgressBar, ProgressBarProps, RadioButtonProps, RadioGroup, Rating, RatingPrecision, RatingProps, RatingSize, SEGMENTED_CONTROL_DEFAULTS, SEGMENTED_CONTROL_RADII, SEGMENTED_CONTROL_SIZES, SEGMENTED_CONTROL_WEIGHTS, SYSTEM_THEME, SegmentedControl, SegmentedControlOption, SegmentedControlProps, SegmentedControlRadius, SegmentedControlSize, SegmentedControlWeight, Select, SelectOptionGroup, SelectProps, SelectSize, Sheet, SheetProps, Skeleton, SkeletonDimension, SkeletonGroup, SkeletonGroupProps, SkeletonProps, SkeletonShape, Slider, SliderProps, SliderRangeProps, SliderSingleProps, SliderSize, Spinner, SpinnerProps, SpinnerSize, SpinnerSpeed, SpinnerThickness, SpinnerTone, SpinnerVariant, SplitButton, SplitButtonItem, SplitButtonMenuPlacement, SplitButtonProps, SplitButtonRounded, SplitButtonSize, SplitButtonVariant, StatCard, StatCardProps, StatDelta, StatTrend, Stepper, StepperAppearance, StepperContextValue, StepperProps, StepperSize, StepperStep, StepperStepProps, StepperTrackMode, SuccessAnimation, Switch, SwitchNativeProps, SwitchProps, SwitchSize, TableColumn, TableProps, Tabs, TabsActivationMode, TabsContent, TabsContentAnimation, TabsContentProps, TabsContextValue, TabsList, TabsListLayout, TabsListProps, TabsOrientation, TabsProps, TabsSize, TabsTrigger, TabsTriggerAlign, TabsTriggerInset, TabsTriggerLayout, TabsTriggerProps, TabsVariant, Tag, TagInput, TagInputLabels, TagInputProps, TagInputSize, TagInputValidateResult, TagProps, TextArea, TextAreaProps, TextView, TextViewProps, ThemeConfig, ThemeDefinition, ThemeMode, ThemeModeIcon, ThemeModeIconProps, ThemePicker, ThemePickerProps, ThemeProvider, ThemeProviderProps, ThemeState, ThemeToggle, ThemeToggleProps, ThemedTitlesOptions, TimePicker, TimePickerFormat, TimePickerLabels, TimePickerProps, TimePickerSegment, TimePickerSize, Timeline, TimelineAlign, TimelineItem, TimelineItemData, TimelineItemProps, TimelineOrientation, TimelineProps, TimelineSize, TimelineStatus, Toast, ToastAction, ToastContextValue, ToastOptions, ToastPosition, ToastProps, ToastProvider, ToastProviderProps, ToastVariant, ToggleButton, ToggleButtonProps, ToggleButtonSize, ToggleButtonVariant, ToggleGroup, ToggleGroupItem, ToggleGroupMultipleProps, ToggleGroupProps, ToggleGroupSingleProps, ToolTip, Tooltip, TooltipAlign, TooltipIconProps, TooltipPlacement, TooltipProps, TooltipSide, TooltipVariant, UseFilePickerOptions, UseFilePickerResult, UseThemeResult, WIZARD_DEFAULTS, Wizard, WizardHeadingLevel, WizardProps, WizardStep, WizardValidationResult, alertDialog, computeContextMenuPosition, confirmDialog, createDefaultRangePresets, detectFileKindFromBuffer, detectIsMac, enableThemedTitles, escapeCsvCell, formatLocaleNumber, formatShortcut, getItemRange, getPageCount, getPaginationRange, getThemeState, getThemes, getToggleTarget, initTheme, isLikelyText, normalizeHex, parseAcceptString, parseLocaleNumber, registerTheme, setTheme, subscribeTheme, toAriaKeyShortcuts, toCsv, toggleThemeMode, useButtonGroupContext, useFilePicker, useFormField, useTheme, useToast, validateFileSecurity, validateFilename, validateFilesSecurity };
