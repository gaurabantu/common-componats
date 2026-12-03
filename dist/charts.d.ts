import React__default from 'react';

/** Single data point for Cartesian charts (Line, Bar, Area) */
interface ChartDataPoint {
    [key: string]: string | number | undefined;
}
/** Data series config: which keys to plot and their display options */
interface ChartDataSeries {
    dataKey: string;
    name?: string;
    color?: string;
    strokeWidth?: number;
    /**
     * Which Y axis this series is plotted against (Line / Area / Bar / Composed).
     * Any `"right"` series turns on a second, independently scaled Y axis on the right.
     * @default "left"
     */
    yAxis?: ChartYAxisSide;
    /** SVG dash pattern for line strokes, e.g. `"5 5"` (Line / Composed line series). */
    strokeDasharray?: string;
    /**
     * Data labels for this series (Bar / Line / Area / Composed). Overrides the chart-level
     * `showDataLabels`: `false` hides them for this series, `true` / an object turns them on
     * (an object is merged over the chart-level config).
     */
    dataLabels?: ChartDataLabelOption;
    /** Marker shape for line dots (Line / Composed line / Radar). @default "circle" */
    dotShape?: ChartMarkerShape;
    /** Marker size (radius in px) for this series' dots; falls back to the chart `dotSize`. */
    dotSize?: number;
}
/** Marker / symbol shapes (recharts `Symbols` equivalents plus `triangleDown` / `plus`). */
type ChartMarkerShape = "circle" | "square" | "diamond" | "triangle" | "triangleDown" | "cross" | "plus" | "star" | "wye";
/**
 * Where a data label sits relative to its mark.
 *
 * Bars (orientation- and sign-aware):
 * - `"outside"` — just beyond the data end (recharts `top` for positive columns)
 * - `"insideEnd"` / `"inside"` — inside the bar, at the data end (recharts `insideTop`)
 * - `"center"` — centred in the bar
 * - `"insideBase"` — inside the bar, at the baseline
 * - `"top"` / `"bottom"` / `"left"` / `"right"` — physical sides of the bar rectangle
 *
 * Points (Line / Area / Radar / Scatter): `"top"` (default), `"bottom"`, `"left"`, `"right"`,
 * `"center"`; `"outside"` = `"top"`, the `inside*` values = `"center"`.
 */
type ChartDataLabelPosition = "top" | "bottom" | "left" | "right" | "center" | "inside" | "insideEnd" | "insideBase" | "outside";
/** Data label settings (chart-level `showDataLabels` or per-series `dataLabels`). */
interface ChartDataLabelConfig {
    /** Default: `"outside"` for bars (`"center"` when stacked), `"top"` for points. */
    position?: ChartDataLabelPosition;
    /**
     * Label text. Defaults to `valueFormatter(value, dataKey)` or a locale number.
     * Return `""` to skip a single label.
     */
    formatter?: (value: number, datum: ChartDataPoint, index: number, dataKey: string) => string;
    /** Gap between the mark and the label in px. @default 4 */
    offset?: number;
    /** @default 11 */
    fontSize?: number;
    fontWeight?: number | string;
    /**
     * Text colour (a design token). A function can colour per value (e.g. negatives in red);
     * returning `undefined` falls back to the default (secondary text outside, on-primary inside bars).
     */
    color?: string | ((value: number, datum: ChartDataPoint, index: number) => string | undefined);
}
/** `true` = default labels, `false` = none, object = configured. */
type ChartDataLabelOption = boolean | ChartDataLabelConfig;
/**
 * Value-axis domain override. Each end is a number (fixed) or `"auto"` (nice-rounded from data).
 * Values beyond a fixed end are clamped to the plot edge (recharts `allowDataOverflow`).
 */
type ChartAxisDomain = [number | "auto", number | "auto"];
/** Which grid lines to draw when `showGrid` is on (physical direction). */
type ChartGridLines = "horizontal" | "vertical" | "both";
/** Datum-aware tooltip value formatter (wins over `valueFormatter` in the tooltip). */
type ChartTooltipFormatter = (value: number, dataKey: string, datum: ChartDataPoint, index: number) => string;
/** Y axis a series is bound to. */
type ChartYAxisSide = "left" | "right";
/** Formats a numeric value (Y tick or tooltip value). `dataKey` is set for tooltip values. */
type ChartValueFormatter = (value: number, dataKey?: string) => string;
/** Formats an X-axis tick from the raw `xAxisKey` value of the datum. */
type ChartXTickFormatter = (value: string | number | undefined, index: number) => string;
/** Formats the tooltip heading from the raw `xAxisKey` value of the hovered datum. */
type ChartLabelFormatter = (value: string | number | undefined, datum: ChartDataPoint, index: number) => string;
/**
 * Axis / formatting props shared by the cartesian charts (Line, Bar, Area, Composed).
 * All optional; omitting them keeps the pre-0.0.4 rendering.
 */
interface CartesianAxisProps {
    /**
     * Formats Y-axis tick labels **and** tooltip values (`(value, dataKey) => string`).
     * Passing it turns the Y axis on (see `showYAxis`).
     */
    valueFormatter?: ChartValueFormatter;
    /** Y tick labels only (left axis); overrides `valueFormatter` for ticks. */
    yTickFormatter?: (value: number) => string;
    /** Right Y axis tick labels (dual-axis charts). Falls back to `yTickFormatter` → `valueFormatter`. */
    rightYTickFormatter?: (value: number) => string;
    /** Formats X tick labels from the raw `xAxisKey` value. */
    xTickFormatter?: ChartXTickFormatter;
    /** Formats the tooltip heading. Defaults to the raw `xAxisKey` value. */
    labelFormatter?: ChartLabelFormatter;
    /** Alias of `labelFormatter` (recharts naming). `labelFormatter` wins when both are set. */
    tooltipLabelFormatter?: ChartLabelFormatter;
    /**
     * Rotation of X tick labels in degrees (e.g. `-45`). Rotated labels are end-anchored at the
     * tick; increase `margin.bottom` (≈ 60) so they are not clipped. @default 0
     */
    xTickAngle?: number;
    /**
     * Show every (n+1)-th X tick label — recharts `interval` semantics: `0` = all, `1` = every other.
     * `"auto"` skips labels so they don't overlap at the chart width. @default 0
     */
    xTickInterval?: number | "auto";
    /**
     * Render Y-axis tick labels. Defaults to `true` when `valueFormatter` / `yTickFormatter` is set
     * or a series uses `yAxis: "right"`, otherwise `false` (pre-0.0.4 look).
     */
    showYAxis?: boolean;
    /** Approximate number of Y ticks (nice-rounded). @default 5 */
    yTickCount?: number;
    /**
     * Show the category-axis tick labels (X for columns / lines, the left edge for horizontal bars).
     * @default true
     */
    showXAxis?: boolean;
    /** Category-axis title (below the plot; left of it for horizontal bars). */
    xAxisLabel?: string;
    /** Value-axis title (rotated on the left; below the plot for horizontal bars). */
    yAxisLabel?: string;
    /** Right value-axis title (dual-axis charts). */
    rightYAxisLabel?: string;
    /** Fixed / partial value-axis domain, e.g. `[0, 100]` or `[0, "auto"]`. */
    yDomain?: ChartAxisDomain;
    /** Right value-axis domain (dual-axis charts). */
    rightYDomain?: ChartAxisDomain;
    /** Datum-aware tooltip value text `(value, dataKey, datum, index)`; wins over `valueFormatter`. */
    tooltipFormatter?: ChartTooltipFormatter;
    /**
     * Grid line direction when `showGrid` is on. Omit to keep each chart's default
     * (value-tick lines; LineChart also draws a few vertical guides).
     */
    gridLines?: ChartGridLines;
    /**
     * Chart-wide data labels (Bar / Line / Area / Composed). `true` = defaults; an object configures
     * position / formatter / style. Per-series `dataLabels` wins. @default false
     */
    showDataLabels?: ChartDataLabelOption;
}
/** Chart theme for light/dark backgrounds */
type ChartTheme = "light" | "dark";
/** Single row in a cartesian chart tooltip */
interface ChartTooltipItem {
    name: string;
    value: number;
    color: string;
    /** Pre-formatted value text; rendered instead of `value` when set. */
    displayValue?: string;
}
/** Easing presets for chart entrance (CSS-like names; implemented in `useChartAnimation.ts`). */
type ChartEasingPreset = "linear" | "ease-in" | "ease-out" | "ease-in-out" | "default";
/**
 * Optional entrance animation (line stroke draw, area fill fade, bar grow, pie scale).
 * Respects `prefers-reduced-motion` in the browser.
 */
interface ChartAnimationConfig {
    /** @default true */
    enabled?: boolean;
    /** Duration in milliseconds @default ~750 line/area/pie, ~600 bar */
    durationMs?: number;
    easing?: ChartEasingPreset;
    /** Bar chart: grow bars in sequence (left to right) */
    barStagger?: boolean;
}
/** `true` = default animation; `false` = off; object = fine-tune */
type ChartAnimationOption = boolean | ChartAnimationConfig;
/** Shared chart layout props */
interface ChartLayoutProps {
    width?: number | string;
    height?: number | string;
    margin?: {
        top?: number;
        right?: number;
        bottom?: number;
        left?: number;
    };
    showGrid?: boolean;
    gridColor?: string;
    showTooltip?: boolean;
    showLegend?: boolean;
    legendPosition?: "top" | "bottom" | "left" | "right";
    /** Theme for tooltip, legend, axis labels. Use "dark" on dark surfaces. */
    theme?: ChartTheme;
    /**
     * Tooltip follows the pointer with edge clamping (no centered jump).
     * @default true
     */
    tooltipFollowPointer?: boolean;
    /**
     * Fade/slide-in and smooth position transitions.
     * @default true
     */
    tooltipAnimation?: boolean;
    /**
     * Vertical crosshair + highlighted points at the active x (Line / Area only).
     * @default true
     */
    showCrosshair?: boolean;
    /**
     * Entrance animation: stroke draw (line / area outline), fill fade (area), bar grow, pie donut scale-out.
     * `true` = defaults; `false` = static; passes design tokens timings via `{ durationMs, easing }`.
     * Honors `prefers-reduced-motion`.
     */
    chartAnimation?: ChartAnimationOption;
    /**
     * Accessible name for the chart. When set, the SVG gets `role="img"` and this `aria-label`
     * (pair it with a data table or summary text for screen-reader users).
     */
    ariaLabel?: string;
    className?: string;
    style?: React__default.CSSProperties;
}
/** Theme-based colors for tooltip, legend, axis, grid */
declare const CHART_THEME_COLORS: {
    light: {
        tooltipBg: string;
        tooltipBorder: string;
        tooltipText: string;
        legendText: string;
        axisText: string;
        gridColor: string;
    };
    dark: {
        tooltipBg: string;
        tooltipBorder: string;
        tooltipText: string;
        legendText: string;
        axisText: string;
        gridColor: string;
    };
};
/** Default color palette (design system tokens) */
declare const CHART_COLORS: string[];

interface LineChartProps extends ChartLayoutProps, CartesianAxisProps {
    data: ChartDataPoint[];
    xAxisKey?: string;
    series: ChartDataSeries[];
    colors?: string[];
    curve?: "linear" | "monotone" | "step" | "stepBefore" | "stepAfter";
    dotSize?: number;
    showDots?: boolean;
    strokeWidth?: number;
    /** Radius of the highlighted dot at the hovered x (recharts `activeDot.r`). @default dotSize + 3 */
    activeDotSize?: number;
    /**
     * How missing / null / non-numeric values are drawn: `"zero"` (default) plots 0; `"skip"` leaves
     * a gap in the line (no dot, no tooltip row).
     */
    missingValues?: "zero" | "skip";
    /** With `missingValues="skip"`, join the line across gaps instead of breaking it. @default false */
    connectNulls?: boolean;
}
declare const _default$3: React__default.NamedExoticComponent<LineChartProps>;

/** Unambiguous bar direction (see `BarChartProps.orientation`). */
type BarChartOrientation = "vertical-bars" | "horizontal-bars";
interface BarChartProps extends ChartLayoutProps, CartesianAxisProps {
    data: ChartDataPoint[];
    xAxisKey?: string;
    series: ChartDataSeries[];
    colors?: string[];
    /**
     * Bar direction — **library semantics, the opposite of recharts' `layout`**:
     * - `"vertical"` (default) = vertical bars / columns, categories along the X axis
     *   (recharts `layout="horizontal"`).
     * - `"horizontal"` = horizontal bars, categories down the left edge
     *   (recharts `layout="vertical"`).
     *
     * Prefer the unambiguous `orientation` prop; when both are set `orientation` wins.
     */
    layout?: "vertical" | "horizontal";
    /**
     * Unambiguous alias of `layout`: `"vertical-bars"` = columns (categories on X),
     * `"horizontal-bars"` = bars growing left→right (categories on Y). Wins over `layout`.
     */
    orientation?: BarChartOrientation;
    barSize?: number;
    barGap?: number;
    barCategoryGap?: number | string;
    radius?: number | [number, number, number, number];
    /**
     * Stack series on top of each other (positive values up, negatives down).
     * With dual axes, left- and right-axis series form two side-by-side stacks.
     */
    stacked?: boolean;
    /**
     * Per-bar colour (recharts `<Cell>` equivalent). Return `undefined` to fall back to
     * `colorKey` → `series.color` → `colors`.
     */
    getBarColor?: (datum: ChartDataPoint, index: number, dataKey: string) => string | undefined;
    /**
     * Name of a datum field holding a per-bar colour (e.g. `"fill"` or `"color"`).
     * Used when `getBarColor` is not set or returns `undefined`.
     */
    colorKey?: string;
    /** Outline colour for every bar (recharts `<Bar stroke>`). */
    barStroke?: string;
    /**
     * Horizontal bars: width in px reserved for the category labels on the left (recharts
     * `<YAxis width>`). Ignored when `margin.left` is set.
     */
    categoryAxisWidth?: number;
    /**
     * How missing / null / non-numeric values are drawn: `"zero"` (default, pre-0.0.19) plots 0;
     * `"skip"` draws no bar and leaves the series out of that category's tooltip.
     */
    missingValues?: "zero" | "skip";
}
declare const _default$2: React__default.NamedExoticComponent<BarChartProps>;

interface PieChartDataPoint {
    name: string;
    value: number;
    /** Per-slice colour; overrides `colors[i]`. */
    color?: string;
    /**
     * Pull this slice out from the centre ("exploded" slice), as a percentage of the outer radius
     * (e.g. `10` = 10% of the radius). @default 0
     */
    explode?: number;
}
/** Slice info passed to `PieChartProps.labelFormatter`. */
interface PieLabelInfo {
    name: string;
    value: number;
    /** Share of the total, 0–100. */
    percent: number;
    index: number;
}
/** Ready-made slice label: `"Name (42%)"`. */
declare const pieLabelNamePercent: ({ name, percent }: PieLabelInfo) => string;
interface PieChartProps extends Omit<ChartLayoutProps, "showGrid"> {
    data: PieChartDataPoint[];
    innerRadius?: number | string;
    outerRadius?: number | string;
    colors?: string[];
    showLabels?: boolean;
    showLabelLine?: boolean;
    paddingAngle?: number;
    /**
     * Where the sweep starts, in degrees. **Library convention: 0° = 12 o'clock, increasing
     * clockwise** (recharts uses 0° = 3 o'clock counter-clockwise). Semi-donut gauge:
     * `startAngle={-90} endAngle={90}`. @default 0
     */
    startAngle?: number;
    /** Where the sweep ends (same convention). `endAngle < startAngle` sweeps counter-clockwise. @default 360 */
    endAngle?: number;
    /** Content centred over the chart (e.g. a total inside a donut). Not interactive. */
    centerLabel?: React__default.ReactNode;
    /**
     * Text for each slice label when `showLabels` is on. Default `"42%"`.
     * Use `pieLabelNamePercent` for `"Name (42%)"`.
     */
    labelFormatter?: (slice: PieLabelInfo) => string;
    /** `"inside"` (default) centres labels in the ring; `"outside"` draws them beyond the rim (with `showLabelLine`). */
    labelPosition?: "inside" | "outside";
    /** Formats slice values in the tooltip and legend (`(value, name) => string`). */
    valueFormatter?: (value: number, name?: string) => string;
    /**
     * Controlled active (highlighted) slice — drawn with `activeShape` (recharts `activeIndex`).
     * `null` = none. Leave `undefined` for uncontrolled behaviour (see `activeOnHover`).
     */
    activeIndex?: number | null;
    /** Uncontrolled: the hovered / focused slice becomes active. @default false */
    activeOnHover?: boolean;
    /**
     * Called when the pointer / keyboard focus enters a slice (index) or leaves the pie (`null`).
     * On its own (without `onSliceClick`) it makes each slice a Tab stop announced as a named graphic
     * (`role="img"`, "Name: value (pct%)"); focusing it reports the index (selection follows focus).
     * Slices only become `role="button"` when `onSliceClick` gives Enter / Space an action.
     */
    onActiveIndexChange?: (index: number | null) => void;
    /**
     * How the active slice is drawn: `"expand"` grows its outer radius, `"offset"` pulls it out
     * along its bisector (recharts `activeShape` sector). @default "expand"
     */
    activeShape?: "expand" | "offset";
    /** Pixels the active slice expands / moves by. @default 8 */
    activeShapeSize?: number;
    /** Click / Enter / Space on a slice. Makes slices keyboard-focusable buttons. */
    onSliceClick?: (slice: PieChartDataPoint, index: number) => void;
    /** Slice border colour (recharts `<Pie stroke>`). @default surface colour */
    stroke?: string;
    /** Slice border width. @default 2 */
    strokeWidth?: number;
    /**
     * Minimum width / height of the chart box in px. Lower it to fit small tiles (e.g. a 180×180
     * donut). @default 280
     */
    minSize?: number;
}
declare const _default$1: React__default.NamedExoticComponent<PieChartProps>;

interface AreaChartProps extends ChartLayoutProps, CartesianAxisProps {
    data: ChartDataPoint[];
    xAxisKey?: string;
    series: ChartDataSeries[];
    colors?: string[];
    /** Stack all series on the left axis (`yAxis: "right"` is ignored while stacked). */
    stacked?: boolean;
    curve?: "linear" | "monotone" | "step" | "stepBefore" | "stepAfter";
    strokeWidth?: number;
    /** Draw a marker at every data point (uses series `dotShape` / `dotSize`). @default false */
    showDots?: boolean;
    /** Marker radius when `showDots` is on. @default 3 */
    dotSize?: number;
    /** Fill opacity of the areas. @default 0.3 (0.8 when stacked) */
    fillOpacity?: number;
    /**
     * How missing / null / non-numeric values are drawn: `"zero"` (default) plots 0; `"skip"` leaves
     * a gap (no dot / label / tooltip row). Stacked areas always treat missing values as 0.
     */
    missingValues?: "zero" | "skip";
    /** With `missingValues="skip"`, join the area across gaps instead of breaking it. @default false */
    connectNulls?: boolean;
}
declare const _default: React__default.NamedExoticComponent<AreaChartProps>;

type Curve = "linear" | "monotone" | "step" | "stepBefore" | "stepAfter";
/** How a ComposedChart series is drawn. */
type ComposedSeriesType = "bar" | "line" | "area" | "range";
interface ComposedChartSeries extends ChartDataSeries {
    /**
     * - `bar` — grouped (or `stackedBars`) bars
     * - `line` — line (use `strokeDasharray` for dashed)
     * - `area` — filled area down to the zero line
     * - `range` — confidence / min–max band filled **between `dataKey` (lower) and `upperDataKey` (upper)**
     */
    type: ComposedSeriesType;
    /** `range` only: datum key of the upper bound (`dataKey` is the lower bound). */
    upperDataKey?: string;
    /** Fill opacity for `area` (default 0.3) and `range` (default 0.2) series. */
    fillOpacity?: number;
    /** Per-series curve for `line` / `area` / `range` (defaults to the chart `curve`). */
    curve?: Curve;
    /** Dots on `line` series (defaults to the chart `showDots`). */
    showDots?: boolean;
}
interface ComposedChartProps extends ChartLayoutProps, CartesianAxisProps {
    data: ChartDataPoint[];
    xAxisKey?: string;
    series: ComposedChartSeries[];
    colors?: string[];
    curve?: Curve;
    /** @default true */
    showDots?: boolean;
    dotSize?: number;
    strokeWidth?: number;
    barSize?: number;
    barGap?: number;
    barCategoryGap?: number | string;
    radius?: number;
    /** Stack all `bar` series that share an axis. */
    stackedBars?: boolean;
    /**
     * Per-bar colour for `bar` series (recharts `<Cell>`). Return `undefined` to fall back to
     * `colorKey` → `series.color` → `colors`.
     */
    getBarColor?: (datum: ChartDataPoint, index: number, dataKey: string) => string | undefined;
    /** Datum field holding a per-bar colour (used when `getBarColor` is unset / returns undefined). */
    colorKey?: string;
    /** Outline colour for every bar. */
    barStroke?: string;
    /** Radius of the highlighted line / area dot at the hovered x. @default dotSize + 3 */
    activeDotSize?: number;
    /**
     * How missing / null / non-numeric values are drawn: `"zero"` (default) plots 0; `"skip"` draws
     * no bar, breaks lines (see `connectNulls`) and omits the tooltip row.
     */
    missingValues?: "zero" | "skip";
    /** With `missingValues="skip"`, join lines across gaps. @default false */
    connectNulls?: boolean;
}
/**
 * Mixed bar + line + area chart with optional dual Y axes and range (confidence) bands —
 * the native-SVG counterpart of recharts `ComposedChart`.
 */
declare const ComposedChart: React__default.NamedExoticComponent<ComposedChartProps>;

/** One waterfall category. Field names are configurable (`xAxisKey`, `valueKey`, `totalKey`, `subtotalKey`). */
interface WaterfallChartDataPoint {
    /** Category label (default `xAxisKey`). */
    name?: string;
    /**
     * Signed delta (positive = increase, negative = decrease). On a total / subtotal point a number
     * is the bar's value (and resets the running total, FCCS "Set As Total"); leave it empty to plot
     * the computed running total.
     */
    value?: number | null;
    /** Draw a total bar from zero (default `totalKey`). */
    isTotal?: boolean;
    /** Draw a subtotal bar from zero (default `subtotalKey`). */
    isSubtotal?: boolean;
    /** Per-bar colour (default `colorKey`). */
    color?: string;
    [key: string]: string | number | boolean | null | undefined;
}
type WaterfallStepKind = "increase" | "decrease" | "total" | "subtotal";
/** A computed waterfall bar (running-total math). */
interface WaterfallStep {
    /** Index into the original `data` array. */
    index: number;
    label: string;
    /** Delta for increase / decrease steps; bar value for totals. */
    value: number;
    kind: WaterfallStepKind;
    /** Bar extent in data units (`start` → `end`). Totals start at 0. */
    start: number;
    end: number;
    /** Running total after this step (connector level). */
    running: number;
    datum: WaterfallChartDataPoint;
}
interface ComputeWaterfallOptions {
    xAxisKey?: string;
    valueKey?: string;
    totalKey?: string;
    subtotalKey?: string;
}
/**
 * Running-total math behind `WaterfallChart` (exported for tests and custom renderers).
 * Delta points with no numeric value are skipped.
 */
declare function computeWaterfallSteps(data: WaterfallChartDataPoint[], { xAxisKey, valueKey, totalKey, subtotalKey }?: ComputeWaterfallOptions): WaterfallStep[];
interface WaterfallChartProps extends ChartLayoutProps, Omit<CartesianAxisProps, "rightYTickFormatter" | "rightYAxisLabel" | "rightYDomain" | "tooltipFormatter"> {
    data: WaterfallChartDataPoint[];
    /** Category field. @default "name" */
    xAxisKey?: string;
    /** Delta / total value field. @default "value" */
    valueKey?: string;
    /** Boolean field marking total bars. @default "isTotal" */
    totalKey?: string;
    /** Boolean field marking subtotal bars. @default "isSubtotal" */
    subtotalKey?: string;
    /** `"vertical"` = columns (default), `"horizontal"` = bars growing left→right, categories on the left. */
    orientation?: "vertical" | "horizontal";
    /** @default var(--color-state-success) */
    increaseColor?: string;
    /** @default var(--color-state-error) */
    decreaseColor?: string;
    /** @default var(--button-primary-default-bg) */
    totalColor?: string;
    /** @default var(--color-accent-lavender-40) */
    subtotalColor?: string;
    /** Per-bar colour; return `undefined` to fall back to `colorKey` → kind colour. */
    getBarColor?: (step: WaterfallStep, index: number) => string | undefined;
    /** Datum field holding a per-bar colour. @default "color" */
    colorKey?: string;
    /** Step lines joining each bar's end to the next bar. @default true */
    showConnectors?: boolean;
    /** @default var(--color-border-strong) */
    connectorColor?: string;
    /** Dash pattern, e.g. `"4 3"` (dashed) or `"1 3"` (dotted). Solid when omitted. */
    connectorDasharray?: string;
    /** @default 1 */
    connectorWidth?: number;
    /** Max bar thickness in px. @default 40 */
    barSize?: number;
    /** Gap between categories (px or `"20%"` of the slot). @default "20%" */
    barCategoryGap?: number | string;
    /** Corner radius. @default 2 */
    radius?: number;
    /** Outline colour for every bar. */
    barStroke?: string;
    /** Horizontal orientation: px reserved for category labels on the left. @default 80 */
    categoryAxisWidth?: number;
    /** Label text per bar (wins over `showDataLabels.formatter`), e.g. `(25)` for decreases. */
    dataLabelFormatter?: (step: WaterfallStep) => string;
    /** Label colour per bar (e.g. negatives in red); `undefined` = default. */
    dataLabelColor?: (step: WaterfallStep) => string | undefined;
    /** Legend / tooltip names per kind. */
    kindLabels?: Partial<Record<WaterfallStepKind, string>>;
    /** Add a "Running total" row to the tooltip of increase / decrease bars. @default true */
    showRunningTotal?: boolean;
    /** @default "Running total" */
    runningTotalLabel?: string;
    /** Tooltip value text per bar (wins over `valueFormatter`). */
    tooltipFormatter?: (step: WaterfallStep) => string;
}
/**
 * Waterfall (bridge) chart: signed deltas with an automatic running total, optional total /
 * subtotal bars, increase / decrease / total colours, connector lines and data labels.
 */
declare const WaterfallChart: React__default.NamedExoticComponent<WaterfallChartProps>;

/** One radar series (a polygon over the shared categories). */
interface RadarChartSeries extends ChartDataSeries {
    /** Fill colour of the polygon (defaults to the series colour). */
    fill?: string;
    /** Outline colour of the polygon (defaults to the series colour; legend keeps `color`). */
    stroke?: string;
    /** Polygon fill opacity; `0` = outline only. Defaults to the chart `fillOpacity`. */
    fillOpacity?: number;
    /** Dots on this series (defaults to the chart `showDots`). */
    showDots?: boolean;
}
interface RadarChartProps extends Omit<ChartLayoutProps, "showCrosshair"> {
    data: ChartDataPoint[];
    /** Category field — one spoke per datum. @default "name" */
    angleKey?: string;
    series: RadarChartSeries[];
    colors?: string[];
    /** Grid shape: polygon (radar) or concentric circles (polar). @default "polygon" */
    gridType?: "polygon" | "circle";
    /** Draw spokes from the centre to each category. @default true */
    showSpokes?: boolean;
    /**
     * Fill opacity applied to every series without its own `fillOpacity` — `0` draws outlines
     * ("Radar Line"), e.g. `0.4` for "Radar Fill". @default 0.25
     */
    fillOpacity?: number;
    /** @default true */
    showDots?: boolean;
    /** Dot radius. @default 3 */
    dotSize?: number;
    /** @default 2 */
    strokeWidth?: number;
    /** Outer radius in px or `"%"` of half the plot size. @default "75%" */
    outerRadius?: number | string;
    /** Angle of the first spoke — **library convention: 0° = 12 o'clock, clockwise**. @default 0 */
    startAngle?: number;
    /** Radius (value) domain, e.g. `[0, 100]`. Defaults to `[min(0, dataMin), nice(dataMax)]`. */
    radiusDomain?: ChartAxisDomain;
    /** Approximate number of radius ticks / grid rings. @default 5 */
    radiusTickCount?: number;
    /** Radius tick label text. Falls back to `valueFormatter`. */
    radiusTickFormatter?: (value: number) => string;
    /** Show radius tick labels along the first spoke. @default true */
    showRadiusAxis?: boolean;
    /** Show the category labels around the rim. @default true */
    showAngleAxis?: boolean;
    /** Category label text. */
    angleTickFormatter?: (value: string | number | undefined, index: number) => string;
    /** Formats tooltip values and radius ticks `(value, dataKey)`. */
    valueFormatter?: ChartValueFormatter;
    /** Formats the tooltip heading from the hovered category. */
    labelFormatter?: ChartLabelFormatter;
    /** Value labels at each vertex (per-series `dataLabels` wins). */
    showDataLabels?: ChartDataLabelOption;
}
/** Radar / polar chart: series as polygons over shared categories, polygon or circular grid. */
declare const RadarChart: React__default.NamedExoticComponent<RadarChartProps>;

/** One scatter / bubble point. */
interface ScatterChartPoint {
    x: number;
    y: number;
    /** Bubble value (z) — mapped to marker area through `sizeRange` when `bubble` is on. */
    size?: number;
    /** Tooltip heading / label (defaults to the series name). */
    name?: string;
    /** Per-point colour (wins over the series colour). */
    color?: string;
    /** Per-point marker shape. */
    shape?: ChartMarkerShape;
    [key: string]: unknown;
}
interface ScatterChartSeries {
    /** Legend / tooltip name. */
    name?: string;
    /** Stable key (defaults to the series index). */
    key?: string;
    data: ScatterChartPoint[];
    color?: string;
    /** @default chart `shape` */
    shape?: ChartMarkerShape;
    /** Marker diameter in px for non-bubble charts. @default chart `markerSize` */
    markerSize?: number;
    /** Marker outline colour. */
    stroke?: string;
    /** @default chart `fillOpacity` */
    fillOpacity?: number;
    /** Data labels for this series (wins over the chart `showDataLabels`). */
    dataLabels?: ChartDataLabelOption;
}
interface ScatterChartProps extends ChartLayoutProps {
    series: ScatterChartSeries[];
    colors?: string[];
    /** Size markers by `point.size` (bubble chart). @default false */
    bubble?: boolean;
    /**
     * Bubble diameters in px for the smallest and largest `size` (area-proportional, like recharts
     * `ZAxis range`). @default [8, 40]
     */
    sizeRange?: [number, number];
    /** `size` values mapped to `sizeRange` (defaults to the data extent). */
    sizeDomain?: [number, number];
    /** Default marker shape. @default "circle" */
    shape?: ChartMarkerShape;
    /** Default marker diameter in px (scatter). @default 10 */
    markerSize?: number;
    /** Default marker outline colour. */
    markerStroke?: string;
    /** Marker fill opacity. @default 0.85 (0.6 for bubbles) */
    fillOpacity?: number;
    /** Per-point colour; return `undefined` to fall back to `point.color` → series colour. */
    getPointColor?: (point: ScatterChartPoint, index: number, seriesIndex: number) => string | undefined;
    /** Fixed / partial X domain. */
    xDomain?: ChartAxisDomain;
    /** Fixed / partial Y domain. */
    yDomain?: ChartAxisDomain;
    /** @default 5 */
    xTickCount?: number;
    /** @default 5 */
    yTickCount?: number;
    xTickFormatter?: (value: number) => string;
    yTickFormatter?: (value: number) => string;
    /** Show X tick labels. @default true */
    showXAxis?: boolean;
    /** Show Y tick labels. @default true */
    showYAxis?: boolean;
    /** X axis title (also the tooltip name of X unless `xName` is set). */
    xAxisLabel?: string;
    /** Y axis title (also the tooltip name of Y unless `yName` is set). */
    yAxisLabel?: string;
    /** Tooltip row names. @default xAxisLabel ?? "X", yAxisLabel ?? "Y", "Size" */
    xName?: string;
    yName?: string;
    sizeName?: string;
    /** Tooltip heading per point. Defaults to `point.name ?? series.name`. */
    tooltipLabelFormatter?: (point: ScatterChartPoint, series: ScatterChartSeries) => string;
    /** Tooltip values per field. Defaults to the tick formatters / locale number. */
    tooltipValueFormatter?: (value: number, field: "x" | "y" | "size", point: ScatterChartPoint) => string;
    /** Physical grid directions when `showGrid` is on. @default "both" */
    gridLines?: ChartGridLines;
    /**
     * Labels next to each marker. The config formatter receives `(y, point, index, "y")`; default
     * text is `point.name`, falling back to the Y value.
     */
    showDataLabels?: ChartDataLabelOption;
}
/**
 * Scatter / bubble chart: numeric X and Y axes, multiple series of `{ x, y, size? }` points,
 * marker shapes, area-proportional bubble sizing and per-point colours.
 */
declare const ScatterChart: React__default.NamedExoticComponent<ScatterChartProps>;

/**
 * Polar chart flavour (report-designer subtypes):
 * - `"polar"` — series as outlined polygons with dots on a circular grid
 * - `"polarLine"` — outlined polygons, no dots
 * - `"polarFill"` — filled polygons
 * - `"polarBar"` — radial ("rose") bars: one angular slot per category, grouped or stacked series
 */
type PolarChartVariant = "polar" | "polarBar" | "polarLine" | "polarFill";
type PolarChartSeries = RadarChartSeries;
interface PolarChartProps extends Omit<ChartLayoutProps, "showCrosshair"> {
    data: ChartDataPoint[];
    /** Category field. @default "name" */
    angleKey?: string;
    series: PolarChartSeries[];
    /** @default "polar" */
    variant?: PolarChartVariant;
    colors?: string[];
    /** Outer radius in px or `"%"` of half the plot size. @default "75%" */
    outerRadius?: number | string;
    /** Angle where the first category starts — **0° = 12 o'clock, clockwise**. @default 0 */
    startAngle?: number;
    /** Radius (value) domain, e.g. `[0, 100]`. */
    radiusDomain?: ChartAxisDomain;
    /** @default 5 */
    radiusTickCount?: number;
    radiusTickFormatter?: (value: number) => string;
    /** @default true */
    showRadiusAxis?: boolean;
    /** @default true */
    showAngleAxis?: boolean;
    angleTickFormatter?: (value: string | number | undefined, index: number) => string;
    /** Tooltip values / radius ticks `(value, dataKey)`. */
    valueFormatter?: ChartValueFormatter;
    /** Tooltip heading. */
    labelFormatter?: ChartLabelFormatter;
    /** Line width for line variants; bar outline width for `polarBar`. @default 2 (bars: 1) */
    strokeWidth?: number;
    /**
     * Mark border colour — the designer's Polar Options ▸ Border. Line variants: the polygon stroke
     * (defaults to the series colour); `polarBar`: sector outline (defaults to the surface colour).
     */
    stroke?: string;
    /**
     * Thickness scale in percent (Polar Options ▸ Width): line width for line variants, angular
     * share of each category slot for `polarBar` (100 = default). @default 100
     */
    widthPercent?: number;
    /** `polarBar`: stack series radially instead of grouping them side by side. @default false */
    stacked?: boolean;
    /** `polarBar`: per-sector colour; `undefined` falls back to `colorKey` → series colour. */
    getBarColor?: (datum: ChartDataPoint, index: number, dataKey: string) => string | undefined;
    /** `polarBar`: datum field holding a per-sector colour. */
    colorKey?: string;
    /** Fill opacity for `polarFill`. @default 0.4 */
    fillOpacity?: number;
    /** Value labels (per-series `dataLabels` wins). Bars: centred in the sector. */
    showDataLabels?: ChartDataLabelOption;
}
/**
 * Polar chart covering the report designer's polar subtypes (`variant`): outlined / dotted /
 * filled polygons on a circular grid, or radial (rose) bars grouped or stacked per category.
 */
declare const PolarChart: React__default.NamedExoticComponent<PolarChartProps>;

interface ChartTooltipProps {
    theme: ChartTheme;
    open: boolean;
    pointerX: number;
    pointerY: number;
    containerWidth: number;
    containerHeight: number;
    label: string;
    items: ChartTooltipItem[];
    animation?: boolean;
    followPointer?: boolean;
}
declare const ChartTooltip: React__default.NamedExoticComponent<ChartTooltipProps>;

export { _default as AreaChart, AreaChartProps, _default$2 as BarChart, BarChartOrientation, BarChartProps, CHART_COLORS, CHART_THEME_COLORS, CartesianAxisProps, ChartAnimationConfig, ChartAnimationOption, ChartAxisDomain, ChartDataLabelConfig, ChartDataLabelOption, ChartDataLabelPosition, ChartDataPoint, ChartDataSeries, ChartEasingPreset, ChartGridLines, ChartLabelFormatter, ChartLayoutProps, ChartMarkerShape, ChartTheme, ChartTooltip, ChartTooltipFormatter, ChartTooltipItem, ChartTooltipProps, ChartValueFormatter, ChartXTickFormatter, ChartYAxisSide, ComposedChart, ComposedChartProps, ComposedChartSeries, ComposedSeriesType, ComputeWaterfallOptions, _default$3 as LineChart, LineChartProps, _default$1 as PieChart, PieChartDataPoint, PieChartProps, PieLabelInfo, PolarChart, PolarChartProps, PolarChartSeries, PolarChartVariant, RadarChart, RadarChartProps, RadarChartSeries, ScatterChart, ScatterChartPoint, ScatterChartProps, ScatterChartSeries, WaterfallChart, WaterfallChartDataPoint, WaterfallChartProps, WaterfallStep, WaterfallStepKind, computeWaterfallSteps, pieLabelNamePercent };
