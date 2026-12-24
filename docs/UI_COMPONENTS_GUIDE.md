# UI Components Guide

Practical component selection and usage guidance for apps that consume `ui-common-components`.

For installation and token import, use [`../README.md`](../README.md). For AI doc order and workflow, use [`AI_USAGE_GUIDE.md`](./AI_USAGE_GUIDE.md).

## Export names to remember

- `Avtar` is the public avatar export name.
- `ToolTip` is the public tooltip export name.
- `GridItem` is exported alongside `Grid`.
- `Input` and `InputSearch` are the public input names.

## Import paths (bundle size)

The library is **tree-shakeable per component** (since v0.0.13). The ESM build is split into one chunk per
component, and every component chunk imports **only its own CSS**. Your app's bundler (Next.js, Vite,
webpack) keeps only the components you import — JS **and** CSS — and drops everything else.

```tsx
// ✅ Ships Button's JS + Button.css only (~11 KB), not the whole library
import { Button, Modal } from "ui-common-components";
```

| Module | Typical imports |
|--------|-------------------|
| `ui-common-components` | Everything: forms, layout, shell, table, charts, etc. Tree-shaken — importing one component does **not** pull the rest |
| `ui-common-components/charts` | `LineChart`, `BarChart`, `PieChart`, `AreaChart`, `ComposedChart`, `WaterfallChart`, `RadarChart`, `PolarChart`, `ScatterChart`, `ChartTooltip`, chart theme helpers, and chart-related types |
| `ui-common-components/shell` | `DashboardShell`, `AppShell`, `AppSidebar`, `AppTopbar`, `mergeSidebarTokensStyle`, `mergeTopbarTokensStyle`, persist helpers, shell types |
| `ui-common-components/table` | Data `Table` (`columns` / `data`), semantic primitives (`TableRoot`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, …), and types |
| `ui-common-components/openui` | AI answer rendering: `Renderer`, `designSystemLibrary` (pulls `@openuidev/react-lang` + `zod` — import only on AI screens) |

The **main entry is the default** — use it everywhere. Subpaths give the same result and remain supported;
they are useful to make a file's dependency on one area explicit (e.g. a charts-only route).

### Rules for small bundles

- **Do** use named imports: `import { Button } from "ui-common-components"`.
- **Don't** use `import * as UI from "ui-common-components"` — a namespace object can force the bundler to keep every component.
- **Don't** deep-import build files (`ui-common-components/dist/chunk-*.mjs`, `dist/atoms/*`, `dist/styles/*`). They are internal, hashed, and change every build. Only the paths in `package.json` `exports` are public.
- **Don't** import `ui-common-components/index.css` in addition to components — component CSS already loads automatically, so this loads every component's styles twice. See [Styles](#styles) below.
- **Do** keep `/openui` imports on AI screens only; it is the one entry with heavy dependencies.

### Styles

| Import | When |
|--------|------|
| `ui-common-components/design-system/tokens.css` | **Always**, once at app root. Components read every colour, spacing and radius from these variables. Not loaded automatically. |
| *(nothing)* — component CSS | **Default.** Each component imports its own CSS; it arrives with the component. |
| `ui-common-components/index.css` | **Only** if your setup cannot load CSS imported from `node_modules` JS (e.g. a CommonJS-only / `require()` toolchain). It contains every component's styles (~245 KB). Never combine with the default. |

**Testing consumer apps with Vitest:** the ESM files import `.css`, which plain Node cannot load. Add
`test: { server: { deps: { inline: ["ui-common-components"] } } }` to `vitest.config.ts`. Jest uses the
CommonJS build (no CSS imports) and needs no change.

## Choose by use case

### Forms and input

- `Input`: validated single-line input, sensitive fields, password fields, masked values
- `InputSearch`: search fields for headers, tables, filters, and command-like search bars
- `TextArea`: long-form text, descriptions, notes, comments
- `Select`: native `<select>` for compact, plain-text option lists (optional `<optgroup>` via `groups`)
- `Combobox`: searchable, icon rows, grouped sections, single or multi-select (custom listbox + `Popover`)
- `CheckBox`: single boolean choices
- `Switch`: on/off toggle (settings, feature flags); use `CheckBox` for lists and forms where a box fits better
- `RadioGroup`: mutually exclusive options
- `OtpBox`: OTP and verification code entry
- `DatePicker`: single date or date-range entry (popover uses `Calendar`; range mode can show paired months)
- `Calendar`: standalone token-based calendar (caption layout, controlled month, optional nav hide)

### Display and status

- `Badge`, `Chip`, `Tag`: compact labels, filters, and metadata (variants and tones via props)

### Actions and decisions

- `Button`: all primary, secondary, outline, danger, warning, link, and ghost actions
- `ButtonGroup`: segmented actions with optional `ButtonGroupSeparator` and `ButtonGroupText` (horizontal or vertical)
- `Modal`: general dialog content and confirmation flows; `width={720}` for an exact width
- `SidePanel`: docked panel beside the content, which shrinks; opens as a `Drawer` on narrow screens
- `ChatComposer`, `ChatMessage`, `AttachmentCard`, `RunSteps`: chat and long-running work
- `PresenceCursor`, `SectionLock`, `ChangeMarker`: shared editing
- `AlertDialog`: destructive, warning, success, or acknowledgement flows
- `Popover`, `DropdownMenu`: anchored panels and menus (`PopoverTrigger` / `PopoverContent`, `DropdownMenuTrigger` / `DropdownMenuContent` / `DropdownMenuItem`)

### Feedback states (empty, error, offline)

Use the **`FeedbackStates`** module — do **not** build custom empty/error/offline panels.

| Component | When |
|-----------|------|
| `EmptyState` | No table/list data, zero search results, onboarding blank section |
| `ErrorState` | Section or page load failed; optional `onRetry`, `details`, `ErrorAnimation` |
| `OfflineBanner` | Offline — slim sticky strip (Zone 2, no `image`) or full panel (Zone 4, with `image`) |
| `FeedbackState` | Phase router when using `useAsyncContentPhase`: `variant="empty"\|"success"\|"info"\|"error"\|"offline"` |

**Hooks:** `useAsyncContentPhase`, `useOnlineStatus` from `ui-common-hooks`.

**Animations (optional `image` prop):** `NoDataAnimation`, `NoSearchResultsAnimation`, `ErrorAnimation`, `OfflineAnimation`, `SuccessAnimation`, `InfoAnimation`.

**Docs:** [`FEEDBACK_STATES_GUIDE.md`](./FEEDBACK_STATES_GUIDE.md) (API + zones) · [`design-system/DESIGN_SYSTEM.md`](./design-system/DESIGN_SYSTEM.md) §34 · [`COMPOSITION_RULES_1.md`](./COMPOSITION_RULES_1.md) (5 zones, CTA hierarchy).

**CTA hierarchy (Zone 4):** `EmptyState` action → `Button variant="primary" size="md"`; extra → `ghost sm`. `ErrorState` retry → `outlinePrimary md`.

### Notifications — Toast

**Shipped since v0.0.3.** Exports: `ToastProvider`, `useToast`, `Toast` (+ types `ToastOptions`,
`ToastAction`, `ToastPosition`, `ToastVariant`, `ToastProviderProps`, `ToastContextValue`, `ToastProps`).
Visual spec: [`design-system/DESIGN_SYSTEM.md`](./design-system/DESIGN_SYSTEM.md) §35.

```tsx
// 1. Once, near the app root (client component in Next.js App Router)
import { ToastProvider } from "ui-common-components";
<ToastProvider position="bottom-right" max={3} duration={5000}>{children}</ToastProvider>

// 2. Anywhere below it
import { useToast } from "ui-common-components";
const { toast, dismiss, dismissAll } = useToast();
toast({ variant: "success", title: "Invoice sent", description: "INV-204 emailed to the client." });
toast({ variant: "danger", title: "Upload failed", action: { label: "Retry", onClick: retry } });
toast({ id: "sync", title: "Syncing…" }); // same id again → updates that toast and restarts its timer
```

| Option (`toast({...})`) | Default | Notes |
|---|---|---|
| `title` (required), `description` | — | Short; the toast is announced to screen readers |
| `variant` | `"info"` | `"info" \| "success" \| "warning" \| "danger" \| "neutral"` (same set as `Alert`) |
| `duration` | `5000` (provider) | ms; `Infinity` = sticky. **A toast with `action` is sticky by default** (WCAG 2.2.1) |
| `action` | — | One non-essential `{ label, onClick }`; the toast closes after the click |
| `dismissible` | `true` | Close button + Escape |
| `id` | generated | Pass to update / dedupe; `toast()` returns the id for `dismiss(id)` |

`ToastProvider` props: `position` (`top-*` / `bottom-*` × `left|center|right`, default `"bottom-right"`),
`max` (visible at once, default `3`, extra toasts queue), `duration` (default `5000`), `label`
(region name, default `"Notifications"`), `dismissLabel`.

**Built in — do not re-implement:** timer pauses on hover, focus and hidden tab; toasts never steal focus
(**F8** moves focus to the region); `danger` toasts are `role="alert"`, the rest are announced through a
polite live region; reduced-motion and forced-colors supported; full width with a 16px gutter at ≤ 480px.
`useToast()` throws outside a `ToastProvider`. A standalone `<Toast>` is for static previews only — outside
the provider it is silent to screen readers unless `danger`.

**When to use Toast vs. something else**

| Need | Use |
|------|-----|
| Brief confirmation of an action the user just took ("Saved", "Copied", "Invite sent") | **`Toast`** `success` |
| Background / async result that finishes while the user does something else | **`Toast`** (`success` / `danger`, optional `action`) |
| Page/section load failure | `ErrorState` + `onRetry` (persistent, in the zone — not a toast) |
| No data / zero results | `EmptyState` or `FeedbackState variant="empty"` |
| Offline | `OfflineBanner` (slim or full panel) |
| Must acknowledge error/warning, or a decision is required | `AlertDialog` |
| Field validation error | `Input` inline error (never a toast) |
| Essential information or the only path to an action | Not a toast — it disappears. Use inline content or `AlertDialog` |

Do not add third-party toast libraries — `Toast` already follows the design tokens and WCAG 2.2 AA.

### Layout, navigation, and content

- `TextView`: semantic typography and token-based text styling
- `GradientText`: highlight text for premium or emphasis moments
- `Card`: grouped content blocks; prefer **`CardHeader` / `CardTitle` / `CardContent` / `CardFooter`** (and `CardAction` / `CardDescription`) for structured layouts, or legacy `title` / `children` props; **`size`** for compact density
- `Form`: centered form shell with title, description, actions, footer, and stacked/grid layouts
- `Grid`, `GridItem`: responsive layout sections
- `Table`: searchable, sortable, selectable **data** tables; use **`TableRoot`** + **`TableHeader`** / **`TableBody`** / **`TableRow`** / **`TableCell`** for hand-authored markup (shadcn-style composition)
- `Tabs`: tabbed regions (`TabsList`, `TabsTrigger`, `TabsContent`)
- `Accordion`: expandable sections (`AccordionItem`, `AccordionTrigger`, `AccordionContent`)
- `Stepper`: step indicators and wizard flows (`StepperStep`)
- `Breadcrumb`: hierarchy trails (`BreadcrumbItem`)
- `FileUpload`, `Dropzone`: drag-and-drop and picker flows with optional security helpers
- `AppSidebar`: dashboard/sidebar navigation with sections, nested items, footer profile/actions, responsive drawer behavior; per-row `actions` (e.g. a "..." menu), `chevronPosition`, and empty groups (`children: []` + `emptyLabel`)
- `AppTopbar`: dashboard top bar with title, center search, right-side actions, mobile search expansion, and optional hamburger menu
- `DashboardShell`: recommended wrapper when `AppSidebar` + `AppTopbar` + main must track sidebar width (`AppShell` alias)
- `Divider`: content separation (default line uses `--color-border-subtle`; pass `color` to override)
- `ProgressBar`: progress and status display
- `ToolTip`: hover/focus help content
- `Hyperlink`: links with external-tab support
- `Icon`: image or inline icon rendering
- `Avtar`: user avatars with image or initials fallback

### Data visualization

- `LineChart`: multi-series trends over time (optional crosshair / pointer-following tooltip)
- `BarChart`: category comparison
- `PieChart`: part-to-whole or donut visuals
- `AreaChart`: stacked or overlapping area trends (optional crosshair / pointer-following tooltip)
- `ComposedChart`: bar + line + area + range band on shared (optionally dual) axes
- `WaterfallChart`: bridge / variance walks — signed deltas, running total, totals / subtotals, connectors
- `RadarChart`: multi-series profiles over shared categories (polygon or circular grid)
- `PolarChart`: polar subtypes via `variant` — `polar`, `polarLine`, `polarFill`, `polarBar` (radial / rose bars)
- `ScatterChart`: numeric X/Y correlation, marker shapes; `bubble` sizes points by a third value
- `ChartTooltip`: shared tooltip primitive (charts use it internally; export for advanced composition)

## Component catalog

### `Input`

Use for validated business inputs and standard form fields.

Common patterns:

- Email: `validation="email"`
- Password: `type="password" showToggleIcon`
- Sensitive values: `mask` and `disableClipboard`
- Verified fields: `showVerifiedStatus`
- Compact search-like fields: `variant="outlined"` with `prefix`/`suffix`

Key props:

- `validation`
- `mask`
- `maskOptions`
- `showToggleIcon`
- `disableClipboard`
- `allowClear`
- `prefix`
- `suffix`
- `onPressEnter`
- `status`
- `variant`

### `InputSearch`

Use for search bars in topbars, tables, filters, and dashboard tools.

Key props:

- `value`
- `onChange`
- `onSearch`
- `placeholder`
- `showClearButton` — when **`showSearchButton`** is on and this is omitted, clear is **`false`** (avoids clearance X beside the action). Set **`showClearButton={true}`** to show both. Otherwise default is **`true`** when there is no search button.
- `showSearchButton` — trailing **`Button`** wired to **`onSearch`** and Enter
- **`searchButtonDisplay`** — `"icon"` (default, icon-only) or **`"text"`** (label via **`searchButtonLabel`**)
- **`searchButtonIcon`**, **`searchButtonLabel`**, **`searchButtonAriaLabel`**, **`searchActionButtonProps`** — forward **`variant`**, **`backgroundColor`**, **`gradient`**, **`icon`**, and other **`Button`** props without replacing the wired **`onClick`**
- `leftIcon`
- `suffix` (full custom right slot; overrides **`showSearchButton`**)

### `TextArea`

Use for descriptions, free text, comments, and notes.

Reach for it when you need:

- multi-line input
- max length handling
- character count
- sanitization-oriented text entry

### `Select`

Use for **short, fixed** option lists when a **native** control is enough (mobile-friendly, minimal JS).

- Flat list: `options`
- Sections: `groups` (renders `<optgroup>`; ignores `options`)

Icons in `SelectOption` are **text-only** in the dropdown (browser limitation). For **icons in the panel**, search, or multi-select, use **`Combobox`**.

Key props:

- `options` or `groups`
- `value`
- `onValueChange`
- `placeholder`
- `status`
- `size`

### `Combobox`

Use when you need **search**, **icon + label** rows, **grouped sections** in the panel, or **multi-select**. Built with `Popover` + `role="listbox"` (not a native `<select>`).

Exports: `Combobox` (from the main package entry).

Types (for props and data): `ComboboxProps`, `ComboboxOption`, `ComboboxGroup`.

**Data shape**

- Flat: `options: ComboboxOption[]` where each item has `value`, `label`, optional `disabled`, optional `icon` (React node, shown in the list and in the trigger for a single selection).
- Grouped: `groups: ComboboxGroup[]` with `{ label: string; options: ComboboxOption[] }` (flat `options` is ignored).

**Key props**

- `label`, `placeholder`, `value` / `defaultValue`, `onValueChange` (second argument can be the selected option(s)).
- `searchable`, `searchPlaceholder` — filter options by label/value in the panel.
- `multiple` — `value` becomes `string[]`; checkmarks for selected rows.
- `size`: `"sm"` | `"md"` | `"lg"`, `error`, `helperText`, `fullWidth`, `disabled`, `listMinWidth`.

**When to use `Select` instead**

- Native mobile pickers, minimal JS, or only plain-text options → **`Select`**. **`Combobox`** adds bundle size; use it only when you need search, icons in the list, groups in the custom panel, or multi-select UX.

**Storybook**

- **Design System → Molecules → Combobox** — search, icons, groups, multi-select examples.

### `CheckBox` and `RadioGroup`

Use `CheckBox` for boolean choices.
Use `RadioGroup` for one-of-many selection.

Useful props:

- `shape`
- `rounded`
- `withShadow`
- `layout` on `RadioGroup`
- `columns` and `gap` on `RadioGroup`

### `OtpBox`

Use for login verification, signup confirmation, and security code entry.

Recommended default:

- `variant="boxes"`
- `length={6}`

### `DatePicker`

Use for date entry and date-range entry instead of raw text dates.

Implementation notes:

- Opens a popover that renders the shared **`Calendar`** component (not a third-party date library).
- Single mode: one calendar. Range mode: two calendars with shared month navigation when configured.
- Pair with **`Calendar`** props indirectly via `DatePicker` / calendar wiring in your app; for full control (caption layout, `month`, `hideNavigation`), use **`Calendar`** standalone or extend stories as reference.

### `Calendar`

Use when you need a visible month grid without the `DatePicker` field, or to customize calendar behavior beyond the picker.

Key ideas:

- **`captionLayout`**: `"label"` (month/year title) vs `"dropdown"` (month/year selects), aligned with common design-system calendar patterns.
- **Controlled `month`**: drive the visible month from parent state for sync’d range views or external filters.
- **`hideNavigation`**: hide prev/next when navigation is handled elsewhere.
- Token-driven sizing via CSS variables (e.g. cell size); supports light/dark via design tokens.

### `Badge`, `Chip`, and `Tag`

Use for status, counts, filters, and inline labels instead of ad-hoc styled spans. **`Chip`** and **`Tag`** are aliases of **`Badge`** — same props.

**Do not confuse:**

- **`variant`** — semantic color: `neutral` · `primary` · `success` · `warning` · `danger` · `info`
- **`tone`** — fill style: `soft` (tinted surface, default) · `solid` · `outline`
- **`elevated`** — subtle `shadow-xs` on the badge (not Card shadow tiers)
- **`shape`** — `rounded` (default tag) · `pill` (chip)

| Intent | Props |
|--------|-------|
| Neutral label / metadata | `variant="neutral"` `tone="soft"` |
| Primary emphasis | `variant="primary"` `tone="soft"` or `"solid"` |
| Success / error status | `variant="success"` or `"danger"` + `tone="soft"` |
| Filter chip | `shape="pill"`; add `onDismiss` for removable chip |
| Live / unread indicator | `dot` + `variant="danger"` or `"warning"` |
| Compact toolbar label | `size="sm"` `shape="pill"` |

**Full prop reference (`BadgeProps`):**

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `children` | `ReactNode` | — | Visible label text |
| `variant` | `BadgeVariant` | `neutral` | Semantic color family |
| `tone` | `soft` \| `solid` \| `outline` | `soft` | Fill treatment |
| `shape` | `rounded` \| `pill` | `rounded` | Tag vs chip silhouette |
| `size` | `sm` \| `md` | `sm` | Typography + padding tier |
| `elevated` | `boolean` | `false` | Subtle shadow — not Card `elevation` |
| `dot` | `boolean` | `false` | Leading status dot |
| `icon` | `ReactNode` | — | Leading icon/node; pair with `size="md"` |
| `onDismiss` | `() => void` | — | Renders dismiss control (chip pattern) |
| `dismissLabel` | `string` | — | Accessible name for dismiss button |
| `className` | `string` | — | **Layout only** — never for colors |

**Never:** custom `<span className="badge …">` with Tailwind colors when `variant` + `tone` cover the design.

**Storybook:** **Design System → Atoms → Badge → Playground** — all props in Controls.

### `Tabs`

Use for switching panels of related content without full page navigation.

Exports: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`.

**Visual & layout**

- **`variant`**: `line` (underline indicator, default), `minimal` (soft fill on active), `segmented` (single rounded track, sliding pill — shadcn-style).
- **`orientation`**: `horizontal` | `vertical`.
- **`listLayout`**: `wrap` (default) | `nowrap` (single row, horizontal scroll) | `equal` (equal-width tabs on one row).
- **`size`**: `sm` | `md`.
- **`triggerLayout`**: `inline` (icon + label on one row, default) vs `stacked` (icon above label); applies to triggers that pass `icon`.
- **`triggerAlign`**: `start` | `center` (default) | `end` — horizontal alignment of icon+label inside each trigger (LTR); can be overridden per `TabsTrigger`.

**Behavior & motion**

- **`activationMode`**: `automatic` (arrow keys move focus and select; default) vs `manual` (arrows move focus only; Enter/Space or click to select) — align with Radix-style expectations.
- **`contentAnimation`**: `none` | `fade` | `fade-slide` (panel enter animation; default `fade`).

**Theming (optional)**

- `dividerColor`, `dividerWidth`, `indicatorColor`, `indicatorWidth`, `inactiveTextColor`, `activeTextColor`, `tabFontSize` — tune strip and indicator to match your shell.

**Storybook**

- **Design System → Molecules → Tabs** — variants, layouts, and activation modes.

### `Accordion`

Use for FAQ, settings groups, and progressive disclosure.

Exports: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`.

Consider:

- `type` (single vs multiple open items) and motion variants from props
- trigger/content composition for rich headers

### `ButtonGroup`

Use to group related actions (toolbar, editor controls, segmented filters) with optional separators and inline labels.

Exports: `ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`.

- Set **`orientation`** for horizontal vs vertical stacks.
- Child **`Button`** components receive segmented styling when composed inside the group.

### `Stepper`

Use for checkout, onboarding, and multi-step flows with a **horizontal** track and round **markers** per step.

Exports: `Stepper`, `StepperStep`.

Types: `StepperProps`, `StepperStepProps`, `StepperAppearance`, `StepperSize`, `StepperTrackMode`, `StepperContextValue`.

**`Stepper` props**

- **`value`** / **`defaultValue`** / **`onValueChange`** — controlled or uncontrolled step index (0-based).
- **`linear`** — when `true`, steps after the current one are not clickable (use app “Next” to advance); previous steps stay clickable.
- **`trackMode`**: `continuous` (single progress fill along the stem), `segments` (tint each gap when the step before is complete), `none` (neutral gaps only).
- **`progressValue`** — `0–100` for the continuous bar when you need custom completion (defaults from active index).
- **`appearance`**: `default` | `emphasized` — thicker stem, gradient fill, stronger ring on the current step.
- **`size`**: `sm` | `md`, **`scrollable`** — horizontal scroll when there are many steps, **`ariaLabel`** — for the `<nav>` landmark.

**`StepperStep` props**

- **`label`** (required), optional **`description`** under the label.
- **`icon`** — centered in the round marker (e.g. preview eye); use with **`markerText`** / step index as needed.
- **`markerText`** — short text or number inside the circle when `icon` is not set (default is `stepIndex + 1`).
- **`showCheckWhenComplete`** — default `true` (checkmark when complete); set `false` to keep `icon` / `markerText` after the step is done.
- **`disabled`** — disable that step’s control.

**Storybook**

- **Design System → Molecules → Stepper** — track modes, sizes, scrollable, **Stepper · Icons** (custom markers + preview patterns).

### `Breadcrumb`

Use for hierarchy and wayfinding below the top bar or above page titles.

Exports: `Breadcrumb`, `BreadcrumbItem`.

### `Popover` and `DropdownMenu`

Use `Popover` for anchored non-modal panels; use `DropdownMenu` for compact action lists.

Exports: `Popover`, `PopoverTrigger`, `PopoverContent`, `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`.

### `FileUpload` and `Dropzone`

Use for file selection with optional validation helpers (filename, buffer sniffing, security checks) exported alongside the UI.

See types for `FileUploadProps`, `DropzoneProps`, and security-related exports.

### `Button`

Use for all actions before creating custom clickable UI.

**Variants (full):** `default` (same as `primary`), `primary`, `secondary`, `outlinePrimary`, `outlineSecondary`, `success`, `danger`, `warning`, `link`, `ghost`.

**Sizes:** `xxs` · `xs` · `sm` · `md` · `lg` (§20 — primary screen CTAs use `md` or `lg`).

| Intent | Props |
|--------|-------|
| Zone 1 / page primary CTA | `variant="primary"` `size="md"` or `"lg"` |
| Secondary outline action | `variant="outlinePrimary"` `size="sm"` or `"md"` |
| Row / table action | `variant="ghost"` `size="sm"` |
| Destructive | `variant="danger"` |
| Text link | `variant="link"` |
| Async submit | `loading` (disables interaction) |
| Icon-only | `icon` + `ariaLabel` |
| Full width | `fullWidth` or `block` |
| Pill / circle icon button | `rounded="pill"` or `"circle"` |

**Full prop reference (`ButtonProps`):**

| Prop | Type | Default | Agent tier |
|------|------|---------|------------|
| `children` | `ReactNode` | — | **Always** |
| `variant` | see list above | `primary` if omitted/`default` | **Always** |
| `size` | `xxs`–`lg` | `lg` | **Always** |
| `rounded` | `0`–`5`, `pill`, `circle` | `3` | **Always** when shape matters |
| `disabled` | `boolean` | `false` | **Always** |
| `loading` | `boolean` | `false` | **Always** for async |
| `fullWidth` / `block` | `boolean` | `false` | When layout needs stretch |
| `icon` | `IconSource` | — | Icon buttons |
| `iconPosition` | `left` \| `right` | `left` | |
| `iconWidth` / `iconHeight` | number \| string | size-tier default | Rare |
| `iconColor` | string | — | Rare — prefer `variant` |
| `iconGap` | number | — | Rare |
| `preserveIconColor` | `boolean` | `false` | Brand icon exceptions |
| `href` | string | — | Renders `<a>` link button |
| `ariaLabel` | string | — | **Required** for icon-only |
| `ripple` | `boolean` | `true` | Off when `loading`/`disabled` |
| `gradient` / `gradientHover` / `gradientActive` | string | — | **Marketing CTA only** |
| `width` / `height` | string \| number | — | Layout exceptions |
| `textSize` | `sm` \| `md` \| `lg` | — | Rare |
| `backgroundColor` / `borderColor` / `textColor` | string | — | **Never** (agents) — edge-case brand override |
| `classOverrides` / `variantClass` | object / string | — | **Never** (agents) |
| `className` | string | — | Layout only — not `bg-*` / `border-*` |

**Agent rule:** use **Tier Always** props only. Escape-hatch color/class props exist for power users but are excluded from agent workflows (see `AGENTS.md`).

**Never:** `className` with `bg-*` / `border-*` when `variant` + `size` suffice.

**Storybook:** **Design System → Atoms → Button → Playground** — full `argTypes`.

### `Modal` and `AlertDialog`

Use `Modal` for general custom content.
Use `AlertDialog` for warning/success/error/confirmation flows with clearer intent.

Use these instead of building custom overlays.

### `TextView`

Use for app typography instead of ad-hoc heading and paragraph styling.

Useful props:

- `as`
- `variant`
- `color`
- `fontWeight`
- `align`
- `truncate`

### `Card`

Use to group related content, metrics, or settings sections.

**Governance (§26):** A card is **either bordered OR shadowed** — never both. Use props below; do not add border/shadow via CSS.

**`variant` (surface role):**

| Value | Border | Shadow | Interaction |
|-------|--------|--------|-------------|
| `bordered` | yes (`--color-border-default`) | none | static |
| `elevated` | none | yes (`elevation` tier) | use with `hoverable` when clickable |
| `withIndicator` | none | yes | selectable row; `selected` shows left bar |
| `outlined` / `filled` | legacy → maps to `bordered` | — | prefer `bordered` in new code |

**`elevation` (shadow tier):** `none` · `sm` · `md` · `lg` — applies when variant is `elevated` or `withIndicator`. Default: `sm` for elevated, `none` for bordered.

| User intent | Props |
|-------------|-------|
| Static info panel | `variant="bordered"` |
| Floating / clickable tile | `variant="elevated"` `elevation="md"` `hoverable` |
| Stronger shadow | `elevation="lg"` (with `variant="elevated"`) |
| Active list item | `variant="withIndicator"` `selected` `hoverable` |
| Compact density | `size="sm"` |
| Custom padding / radius | `padding`, `radius` (token strings or px) |

**Compound API** (preferred for new screens — [shadcn/ui Card](https://ui.shadcn.com/docs/components/radix/card) pattern):

- `CardHeader` — title row with optional top-right action area
- `CardTitle` — heading (`as` defaults to `h3`)
- `CardDescription` — muted helper text (`as` defaults to `p`)
- `CardAction` — top-right slot (e.g. button or badge)
- `CardContent` — main body; `noPadding` for full-bleed media
- `CardFooter` — bottom actions; `borderTop={false}` for softer footer (no top rule)

Static namespace: `Card.Header`, `Card.Title`, … are aliases on the default export.

**Legacy props** (still supported): `title`, `subtitle`, `extra`, `cover`, `actions`, `actionsAlign`, `footer`, `hoverable`, `selected`, `bordered` (deprecated — use `variant="bordered"`).

**Full prop reference (`CardProps`):**

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `variant` | `bordered` \| `elevated` \| `withIndicator` (+ legacy `outlined`/`filled`) | `bordered` | Surface role — §26 |
| `elevation` | `none` \| `sm` \| `md` \| `lg` | `sm` if elevated | Shadow tier — not a substitute for `variant` |
| `size` | `default` \| `sm` | `default` | Padding density |
| `hoverable` | `boolean` | `false` | Pointer + hover lift on elevated/indicator |
| `selected` | `boolean` | `false` | Left bar — only with `withIndicator` |
| `padding` | number \| string | from `size` | Token string or px — overrides `size` padding |
| `radius` | number \| string | `--radius-lg` | Token string or px |
| `title` / `subtitle` / `children` / `footer` | `ReactNode` | — | Legacy flat API |
| `extra` / `cover` / `actions` | `ReactNode` | — | Legacy slots |
| `actionsAlign` | `left` \| `center` \| `right` \| `between` | `left` | Legacy actions row |
| `bordered` | `boolean` | — | **Deprecated** — use `variant="bordered"` |

**Compound parts:** `CardHeader`, `CardTitle` (`as`), `CardDescription`, `CardAction`, `CardContent` (`noPadding`), `CardFooter` (`borderTop`).

**Never:** `style={{ boxShadow }}` or `className` border/shadow utilities when `variant` + `elevation` define the surface.

**Storybook:** **Design System → Molecules → Card → Playground** — full controls for `variant`, `elevation`, `hoverable`, `selected`, `size`.

### `Form`

Use when you want a structured, centered form shell with:

- title
- description
- badge
- actions
- footer
- stacked or grid field layout

Useful props:

- `layout`
- `columns`
- `gap`
- `maxWidth`
- `actions`
- `footer`

### `Grid` and `GridItem`

Use for responsive dashboard and settings layouts.

Useful props:

- `columns`
- `gap`
- `autoFit`
- `minItemWidth`
- `span`
- `rowSpan`

### `Table`

Use for data-heavy views that need searching, sorting, selection, or expandable rows.

Useful props:

- `columns`
- `data`
- `searchable`
- `pagination`
- `selectionMode`
- `expandable`
- `striped`
- `hover`
- `stickyHeader`
- `variant`
- `theme`

**Semantic / compositional API** (same structure as [shadcn/ui Table](https://ui.shadcn.com/docs/components/radix/table)): use **`TableRoot`** (scroll wrapper + `<table>`), **`TableCaption`**, **`TableHeader`** (`<thead>`), **`TableBody`**, **`TableFooter`**, **`TableRow`**, **`TableHead`** (`<th>`, defaults `scope="col"`), **`TableCell`**. The default export **`Table`** is still the data-driven component; static aliases: **`Table.Root`**, **`Table.Caption`**, **`Table.Header`**, **`Table.Body`**, **`Table.Footer`**, **`Table.Row`**, **`Table.Head`**, **`Table.Cell`**. **Selected rows:** pass `selected` (`true` or `false`) on every `TableRow`, or `selectedRowKeys` to `Table`; without a checkbox or radio both Atlas themes show a check mark, other themes with `selectionIndicator="check"`. For TanStack Table + complex grids, compose primitives with your own row model; or use the built-in **`Table`** with `columns` + `data`.

### `AppSidebar`

**Governance:** [`internal/SIDEBAR_NAVIGATION_SYSTEM.md`](./internal/SIDEBAR_NAVIGATION_SYSTEM.md) (advanced shell notes for layout, hierarchy, profile, and collapse).

Use for SaaS and dashboard left navigation.

`AppSidebar` manages the **rail itself**. If you also need the **right-side top bar + content area** to resize automatically when the rail collapses or expands, use **`DashboardShell`**. `DashboardShell` is a **layout helper only** and does not decide page visuals, card spacing, or content hierarchy. (The legacy export **`AppShell`** is the same component — prefer **`DashboardShell`** in all new code and docs.)

Best when you need:

- sectioned navigation with `sections`
- nested routes via `children`
- collapsed rail behavior
- responsive drawer behavior on narrow screens
- footer profile and utility actions
- token overrides via `tokens`

Useful props:

- `sections`
- `items`
- `activeItemId`
- `collapsed`
- `defaultCollapsed`
- `showCollapseToggle`
- `widthExpanded`
- `widthCollapsed`
- `fixed` (default `false`; use `fixed` / `fixed={true}` for viewport-fixed dashboard rails)
- `responsive`
- `collapseBelowWidth`
- `drawerOverlayBelowWidth` (default `768`: viewports below = fixed overlay drawer; between that and `collapseBelowWidth` = in-flow rail — use flex wrapper + `main { flex: 1; min-width: 0 }`)
- `publishLayoutOffsetVar` (advanced/manual layout only; **`DashboardShell`** handles this for you)
- `persistenceKey`
- `header`
- `user`
- `footerActions`
- `footerLayout`
- `footerSlot`
- `tokens`
- `classNames`

Utility export:

- `mergeSidebarTokensStyle`

### `DashboardShell`

**Recommended** dashboard wrapper when you want built-in shell behavior: **`AppSidebar` + managed right column** with correct **`margin-inline-start: var(--app-sidebar-offset)`** when `sidebar.fixed` is true (default), so the right side stays **full width of the remaining space** when the rail collapses or expands. The shell is **viewport-height locked**: the **top bar does not scroll** with the page, **main content** scrolls in its column, and the **sidebar nav list** scrolls inside the rail (header/footer stay put).

`DashboardShell` is for **layout coordination**, not visual styling. Use it to keep left/right shell behavior aligned; use your page content + [`design-system/DESIGN_SYSTEM.md`](./design-system/DESIGN_SYSTEM.md) for the actual design.

Use when you need:

- sidebar + top bar + page content working as one layout
- automatic right-side width tracking on collapse / expand
- mobile overlay over content, but desktop/tablet content aligned with the rail
- a content area you can style yourself without hard-coded sidebar math
- zero-default spacing on the right content section until you add your own padding / background

Useful props:

- `sidebar`
- `topbar`
- `contentClassName`
- `contentStyle`
- `topbarClassName`
- `topbarStyle`
- `insetClassName`
- `insetStyle`

Notes:

- Pass **`sidebar={{ ...AppSidebarProps }}`** (omit `fixed` or set explicitly).
- **`fixed: false`:** flex row only (no CSS offset variable needed).
- Content area defaults to **0 margin / 0 padding** so it can span full width.
- Do **not** hard-code **`320px`** on the main column — that reproduces the collapsed gap shown when margins do not track the rail.

### `AppTopbar`

**Governance:** [`internal/APP_TOPBAR_SYSTEM.md`](./internal/APP_TOPBAR_SYSTEM.md) (advanced shell notes for regions, search, actions, profile, and responsive behavior).

Use for dashboard page context and top-level actions.

Best when you need:

- page title
- center search
- action icons with badges
- account/profile trigger
- mobile hamburger menu
- mobile expandable search panel

Useful props:

- `title`
- `search`
- `centerSlot`
- `actions`
- `profile`
- `mobileMenuItems`
- `onMobileMenuClick`
- `mobileSearchTriggerLabel`
- `responsive`
- `collapseCenterBelowWidth`
- `tokens`

Utility export:

- `mergeTopbarTokensStyle`

### `Icon`, `ToolTip`, `Hyperlink`, `Divider`, `ProgressBar`, `Avtar`, `GradientText`

Use these as supporting building blocks instead of recreating small UI primitives.

Highlights:

- `Icon`: accepts string URLs, imported assets, or inline React SVG
- `ToolTip`: lightweight help text for actions and labels
- `Hyperlink`: external-tab support built in
- `Divider`: visual separation (defaults to `--color-border-subtle`)
- `ProgressBar`: linear or circular progress
- `Avtar`: user identity surfaces
- `GradientText`: accent-driven text emphasis

For calendar UI, see **`Calendar`** and **`DatePicker`** above.

### Charts

All charts are native SVG and ship without a charting dependency.

Use:

- `LineChart` for trend lines
- `BarChart` for comparison
- `PieChart` for composition
- `AreaChart` for layered trend views
- `ComposedChart` for mixed bar / line / area / range series
- `WaterfallChart` for bridges (opening → movements → closing)
- `RadarChart` / `PolarChart` for multi-dimension profiles and polar subtypes
- `ScatterChart` for X/Y correlation and bubble charts

Shared expectations:

- token-friendly colors
- interactive tooltips (pointer-aligned, clamped position) and legend support
- optional tooltip motion and pointer-follow behavior where exposed on chart props
- **entrance animation:** `chartAnimation` on each chart — `true` (default), `false` to disable, or `{ durationMs, easing, barStagger? }` (`barStagger` for `BarChart`). **Line/Area:** stroke draw + area fill fade; **Bar:** bars grow from baseline; **Pie:** scale-in from center. Honors `prefers-reduced-motion`.
- on `LineChart` / `AreaChart`, optional crosshair or active-point emphasis when enabled
- `ChartTooltip` exported for advanced or custom tooltip composition
- configurable size and layout
- dashboard-safe integration without external chart libraries
- `ariaLabel` on every chart gives the SVG `role="img"` + an accessible name

#### Cartesian options (Line / Bar / Area / Composed; Waterfall where noted)

All optional and additive — omitting them keeps the previous rendering.

| Prop | Purpose |
|------|---------|
| `showDataLabels` (chart) / `series[].dataLabels` | Value labels. `true` or `{ position, formatter(value, datum, index, dataKey), offset, fontSize, fontWeight, color }`. Per-series wins; `false` hides a series. Bar positions: `outside` (default), `insideEnd`/`inside`, `center` (stacked default), `insideBase`, `top`/`bottom`/`left`/`right`. Point positions: `top` (default), `bottom`, `left`, `right`, `center`. Works on stacked and horizontal bars |
| `getBarColor(datum, index, dataKey)` / `colorKey` | Per-bar colours (Bar, Composed `bar` series) |
| `xAxisLabel` / `yAxisLabel` / `rightYAxisLabel` | Axis titles by **role**: category axis / value axis (rotated on the left; for horizontal bars the value title sits below and the category title on the left) |
| `yDomain` / `rightYDomain` | `[min, max]` with numbers or `"auto"`, e.g. `[0, 100]` or `[0, "auto"]`; out-of-range values clamp to the edge. For horizontal bars this is the X (value) axis |
| `categoryAxisWidth` | Horizontal BarChart / WaterfallChart: px reserved for category labels |
| `tooltipFormatter(value, dataKey, datum, index)` | Datum-aware tooltip values (wins over `valueFormatter`) |
| `showXAxis` | Hide category tick labels |
| `gridLines` | `"horizontal"` \| `"vertical"` \| `"both"` (with `showGrid`) |
| `missingValues="skip"` + `connectNulls` | Bar / Line / Area / Composed: null / missing values draw nothing (gap or joined line) and drop the tooltip row. Default `"zero"` keeps the old behaviour |
| `series[].dotShape` / `series[].dotSize` / `activeDotSize` | Line / Composed markers: `circle`, `square`, `diamond`, `triangle`, `triangleDown`, `cross`, `plus`, `star`, `wye` |
| `barStroke` | Bar outline colour (Bar, Composed, Waterfall) |
| `showDots`, `dotSize`, `fillOpacity` | AreaChart markers and fill |

#### `PieChart` additions

`activeIndex` (controlled) / `activeOnHover` / `onActiveIndexChange` highlight a slice with `activeShape="expand"` (default) or `"offset"` by `activeShapeSize` px (recharts `activeShape`). `data[].explode` pulls a slice out (% of radius). `onSliceClick` makes slices keyboard buttons (Enter / Space). `stroke` / `strokeWidth` set the slice border; `minSize` (default 280) lowers the minimum box for small tiles (e.g. `width={180} height={180} minSize={0}`).

#### `WaterfallChart`

```tsx
<WaterfallChart
  data={[
    { name: "Opening", value: 500, isTotal: true },
    { name: "Revenue", value: 220 },
    { name: "COGS", value: -130 },
    { name: "Gross", isSubtotal: true },   // no value → computed running total
    { name: "Closing", isTotal: true },
  ]}
  showDataLabels
  dataLabelFormatter={(st) => (st.kind === "decrease" ? `(${Math.abs(st.value)})` : String(st.value))}
/>
```

Deltas accumulate a running total; `isTotal` / `isSubtotal` bars start at zero (an explicit `value` resets the running total). Colours: `increaseColor`, `decreaseColor`, `totalColor`, `subtotalColor`, per bar via `getBarColor(step)` / `colorKey`. Connectors: `showConnectors`, `connectorColor`, `connectorDasharray`, `connectorWidth`. `orientation="horizontal"`, `kindLabels`, `showRunningTotal`, `tooltipFormatter(step)`, `dataLabelColor(step)`. `computeWaterfallSteps(data)` exposes the math.

#### `RadarChart` / `PolarChart`

`RadarChart`: `data`, `angleKey`, `series[]` (`fillOpacity`, `fill`, `stroke`, `showDots`, `dotShape`), `gridType` (`polygon` | `circle`), `radiusDomain`, `radiusTickCount`, `radiusTickFormatter`, `startAngle` (0° = 12 o'clock, clockwise), `showDataLabels`.
`PolarChart`: same data shape plus `variant` — `polar` (outline + dots), `polarLine` (outline), `polarFill` (filled, `fillOpacity` 0.4), `polarBar` (radial bars; `stacked`, `getBarColor` / `colorKey`). `stroke` = Polar Options ▸ Border, `widthPercent` = Polar Options ▸ Width.

#### `ScatterChart`

`series[]` of `{ name, data: { x, y, size?, name?, color?, shape? }[], shape, markerSize, color }`. `bubble` maps `size` to marker **area** within `sizeRange` (diameters, default `[8, 40]`; `sizeDomain` optional). `getPointColor`, `xDomain` / `yDomain`, `xTickFormatter` / `yTickFormatter`, `xAxisLabel` / `yAxisLabel`, `xName` / `yName` / `sizeName`, `tooltipLabelFormatter`, `tooltipValueFormatter`, `gridLines`, `showDataLabels` (default text = point name).

## Common component patterns

- Email field: `Input validation="email"`
- Password field: `Input type="password" showToggleIcon`
- Sensitive entry: `Input mask disableClipboard`
- Search bar: `InputSearch onSearch={...}`
- OTP: `OtpBox variant="boxes" length={6}`
- Dates: `DatePicker` (or standalone `Calendar` for custom flows)
- Settings or metrics panels: `Card` compound API (`CardHeader`, `CardTitle`, `CardContent`, …) or legacy card props
- Tabbed settings or content: `Tabs` + `TabsList` / `TabsTrigger` / `TabsContent` (`variant`, `listLayout`, `activationMode` as needed)
- FAQ / collapsible sections: `Accordion`
- Segmented actions: `ButtonGroup`
- Wizard steps: `Stepper` + `StepperStep` (`trackMode`, `appearance`, `icon` / `markerText` on steps for rich markers)
- Rich dropdown (search, icons, multi): `Combobox`; simple native list: `Select` (or `groups` for `<optgroup>`)
- Page trail: `Breadcrumb` + `BreadcrumbItem`
- Anchored menu: `Popover` or `DropdownMenu`
- File pickers: `FileUpload` / `Dropzone`
- Confirmation flow: `Modal` or `AlertDialog`
- Empty list / zero search results: `EmptyState` or `FeedbackState variant="empty"` (+ `useAsyncContentPhase`)
- Failed API / section error: `ErrorState` or `FeedbackState variant="error"` with `onRetry`
- Offline: `OfflineBanner` (Zone 2 strip or Zone 4 panel) + `useOnlineStatus`
- Transient success/error notification: `useToast().toast({...})` inside a `ToastProvider` — see **Notifications — Toast** above
- Searchable data table: `Table searchable`
- Dashboard shell: `DashboardShell` with `AppSidebar` + `AppTopbar`
- Responsive layout: `Grid` + `GridItem`

## Notes

- Import from `ui-common-components` for the full kit, or from `ui-common-components/charts`, `/shell`, or `/table` when only that area is needed (smaller bundles).
- The public navigation primitives are `AppSidebar` and `AppTopbar`.
- Charts are native SVG only.
- For visual rules, see [`design-system/DESIGN_SYSTEM.md`](./design-system/DESIGN_SYSTEM.md).
- For dependency explanations, see [`internal/PACKAGES.md`](./internal/PACKAGES.md).
