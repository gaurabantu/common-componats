# Design tokens — quick reference

> **Version:** 2.0.0 · Narrative rules: [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) · Tables: [`DESIGN_SYSTEM_TOKENS_REFERENCE.md`](./DESIGN_SYSTEM_TOKENS_REFERENCE.md) · Themes: [`THEMES.md`](./THEMES.md)

## Runtime source of truth

In this repo, tokens live in:

**`src/design-system/tokens.css`**

Consumers should import the published path **once** at app root:

```ts
import "ui-common-components/design-system/tokens.css";
```

`tokens.css` is the **only** stylesheet an app imports. Component-level CSS loads automatically with each
component (the library is tree-shaken per component, JS and CSS). Do **not** also import
`ui-common-components/index.css` — it duplicates every component's styles; it exists only as a fallback for
toolchains that cannot load CSS from `node_modules`. See **Import paths (bundle size)** in
[`../UI_COMPONENTS_GUIDE.md`](../UI_COMPONENTS_GUIDE.md).

## What to use in code

- **Spacing:** `--space-0` … `--space-8` (8pt grid; see design system for allowed micro-gap rules).
- **Borders (colour):** `--color-border-default` (structural); `--color-border-subtle` (decorative / hairline); **roles:** `--color-border-interactive`, `--color-border-strong`, `--color-border-selected`, `--color-border-error`; **default focus outline:** `--color-border-focus` (default **`#0066CC`** on classic light, **`#60A5FA`** on dark — ≥ 3:1 on every surface). **Orange** `#FF4D00` is **`--color-brand-secondary`**, not the default focus border. **`green` (light)** uses **`#0D0D0D`** for focus (structural contrast on mint).
- **Border (width only):** `--border-width-thin` … `--border-width-thick` — pair with `solid` and a border colour, e.g. `border: var(--border-width-thin) solid var(--color-border-default)`.
- **Shorthand stroke (library):** `--border-thin` / `--border-default` are `*px solid` for `border: var(--border-thin) var(--color-border-default)`.
- **Focus:** **`--color-border-focus`** and **`--color-focus-ring`** default to **`#0066CC`** (classic light / `blue`) and **`#60A5FA`** (`dark`). **`--color-focus-ring`** is overridden in some themes (`green`, `green-mist` pairings, `blue-mist`, etc.). **Primary filled** buttons use `--button-primary-focus-ring` (usually `var(--color-border-focus)`).
- **Text:** `--text-caption-size` (alias of `--text-small-size`); **roles:** `--color-text-disabled`, `--color-text-on-primary`, `--color-text-on-primary-inverse`, `--color-text-link`.
- **State:** `--color-state-success`, `--color-state-warning`, `--color-state-error`, `--color-state-info` — base semantic colours.
- **Feedback / status (EmptyState, ErrorState, OfflineBanner, illustrations):** layered tokens mapped from state + accent families:
  - **Surfaces:** `--color-fill-muted` (panel wash, Ion Mist on light), `--color-fill-surface` (solid inset blocks).
  - **Danger:** `--color-danger-strong` → `--color-accent-rose-fg` (light) / `--color-state-error` (dark); `--color-danger-fill` → `--color-accent-rose-10`.
  - **Success:** `--color-success-strong` → `--color-accent-mint-fg` (light) / `--color-state-success` (dark); `--color-success-fill` → `--color-accent-mint-10`.
  - **Info:** `--color-info-strong` → `--color-accent-sky-fg` (light) / `--color-state-info` (dark); `--color-info-fill` → `--color-accent-sky-10`.
  - **Warning:** `--color-warning-strong` → `--color-accent-amber-fg` (light) / `--color-state-warning` (dark); `--color-warning-fill` → `--color-accent-amber-10`; `--color-warning-soft` → translucent banner wash.
  - **Radius:** `--radius-control` — alias of `--radius-md` (6px) for compact controls inside feedback molecules.
- **Accents:** tint/mid/foreground, e.g. `--color-accent-sky-40` and `--color-accent-sky-fg` (see `tokens.css`).
- **Switch:** `--switch-track-on` / `off`, `--switch-thumb`, `--switch-border-on` / `off`, `--switch-focus-ring` (defaults to `var(--color-border-focus)`).
- **Motion / opacity / layout:** `--duration-*`, `--easing-*`, `--opacity-*`, `--size-icon-*`, `--size-avatar-*`, `--grid-breakpoint`, etc.
- **Primary / interaction theme (§42):** `--color-theme-primary`, `--color-theme-hover`, `--color-theme-active`, `--color-theme-disabled`, `--color-theme-text`, `--color-theme-surface-hover` — the six **brand** slots; named theme blocks may also change surfaces (e.g. `mist`).
- **Z-index:** `--z-base` through `--z-tooltip-top` — avoid ad-hoc `9999`.
- **Buttons:** `--button-height-lg` (44px) through `--button-height-xxs` — size encodes hierarchy; **destructive** aliases: `--button-destructive-bg` / `--button-destructive-hover-bg` align with danger fills.

### Theme `data-theme` (and `theme-*` classes)

| Key | Role |
|-----|------|
| (default) / `blue` / `.theme-blue` | Classic light: blue **interaction**; Noir **filled** CTA. |
| `green` / `.theme-green` | Green **interaction**; remapped button/link tokens. |
| `dark` / `.dark` | Dark neutral surfaces. |
| `mist` / `.theme-mist` | Ion Mist page/sidebar/surfaces. |
| `custom` / `.theme-custom` | Rose example (§42 slots). |
| `blue-mist` / `.theme-blue-mist` | Blue interaction + Mist backgrounds; theme **focus** (`--color-focus-ring`). |
| `green-mist` / `.theme-green-mist` | Green interaction + Mist backgrounds; theme **focus** (`--color-focus-ring`). |
| `infinia-light` / `.theme-infinia-light` | Xalion **Forma UI v1.1.0**: white surfaces, `#FFD400` primary with `#111111` text, `#FFFBE5` selection, Forma shadows + motion. |
| `infinia-dark` / `.theme-infinia-dark` | Forma dark: `#111111` page, `#191919` surface, `#FFD400` primary / focus / selection edge, `#2A250B` selection fill. Also matches `[data-theme="dark"]` rules. |
| `atlas-light` / `.theme-atlas-light` | **Atlas** (Figma "Atlas Design System, Light v0.1"): `#FCFCFA` page and cards, `#F6F6F4` sidebar and fields, `#414CA5` primary, neutral `#E5E4E3` selection, Space Grotesk titles. Also sets type, radius, control sizes and motion (§ Theme hooks). |
| `atlas-dark` / `.theme-atlas-dark` | Atlas dark (palette in [`ATLAS_DARK_DRAFT.md`](./ATLAS_DARK_DRAFT.md)): `#100D0A` page, `#1C1714` surface, `#5560B9` primary, `#919CF5` focus. Same geometry as light. |

**Dashboard shell (`AppTopbar`, `AppSidebar`):** Named themes set **`--app-shell-topbar-*`** and **`--app-sidebar-*`** on the document root so the left rail and header track **`data-theme`** automatically. Prefer importing **`tokens.css`** once on `<html>` and omitting `tokens` / `mergeTopbarTokensStyle` overrides unless you must support a bespoke host palette.

Do **not** set conflicting `data-theme` on the same root. The header of **`src/design-system/tokens.css`** also documents `data-theme` values.

**Storybook only:** the manager sidebar uses a hex snapshot adapter (`.storybook/manager-palettes.ts`) because Storybook's JS theme API cannot parse `var(--token)`. Preview iframe and all consumer apps use **`tokens.css` directly** — see [`THEMES.md`](./THEMES.md) § Theming architecture.

### Role tokens — the theming contract (v2.1)

Components read a **role** token with today's value as the fallback: `var(--color-selected-bg, var(--color-accent-lavender-10))`.
Themes that do not set a role keep their current look; a theme restyles a whole interaction (selection, checked, current page…)
by setting the role — never by adding `[data-theme] .component` rules or literal colours in components.

| Role token | Consumed by | Fallback (themes that don't set it) |
|---|---|---|
| `--color-selected-bg` | List selected, Table selected rows, ToggleButton pressed, Combobox selected option, Calendar month selected, Checkbox/Radio box card | per site (lavender-10 / sky-10 / row-hover / brand-secondary 12% / cal-primary 12%) |
| `--color-selected-indicator` | List bar, Table row edge, ToggleButton border, Calendar month border | `--color-border-selected` / `--color-text-primary` |
| `--color-selected-text` | Tabs active label, Calendar month selected label | tab indicator / cal-primary |
| `--color-tab-indicator` | Tabs underline | `--color-text-primary` |
| `--color-control-checked-bg` / `-border` / `-fg` | Checkbox checked & indeterminate, Radio border & dot | `--color-brand-primary` / `--color-bg-surface` |
| `--color-control-checked-bg-radio` | Radio checked face | `--color-bg-surface` |
| `--color-page-current-bg` / `-fg` | Pagination current, Table pagination active | `--color-brand-primary` / `--color-bg-surface` |
| `--color-step-current-ring` | Stepper current marker | `--color-brand-secondary` |
| `--color-today-ring` | Calendar today | `rgba(245, 158, 11, 0.5)` |
| `--color-progress-glow` | ProgressBar pulse | `rgba(59, 130, 246, 0.35)` |
| `--color-border-soft` | ToolTip (light), Avatar, Calendar bordered/select | `rgba(153,153,153,.3)` |
| `--color-scrim` | AppSidebar narrow drawer backdrop | `rgba(0, 0, 0, 0.48)` |
| `--shadow-thumb` / `--shadow-tab-active` / `--shadow-popover` / `--shadow-drawer` | Slider+Switch thumb / Tabs active pill / DatePicker+ChartTooltip / AppSidebar drawer+flyout | the previous literal shadows |
| `--button-secondary-border-color` / `-hover-` / `-active-` / `-disabled-border-color` | Secondary Button border per state (infinia-light: white + `#8A8A8A` border) | the matching `--button-secondary-*-bg` (filled secondary) |
| `--color-badge-bg` / `--color-badge-fg` | AppTopbar count / dot badge (infinia: `#FFD400` / `#111111`) | `--color-state-error` / `--color-text-on-primary` |
| `--color-warning-edge`, `--color-text-warning` | Warning as icon / field border / status dot, and as text | `--color-state-warning` |
| `--color-accent-line` | ProgressBar and Slider fill, chart series 1 | `--button-primary-default-bg` |
| `--color-chart-1` to `-8` | Default chart series, in this order: neighbours stay apart with red and green weakness | set in every theme |
| `--color-chart-total` | WaterfallChart total bar | `--color-chart-1`; grey in the green themes |
| `--color-day-accent-fg` | Calendar: selected year, hovered arrow | `--color-state-selected-text` |
| `--color-control-hover-border` | Checkbox / Radio border on hover | `--color-gray-80` |
| `--color-header-hover-bg` | Sortable Table header on hover | 6% text colour in `--color-bg-secondary` |
| `--switch-on-thumb`, `--switch-on-border-color` | Switch when on (infinia-light: ink thumb, gold edge) | `--color-bg-surface`, transparent |
| `--app-sidebar-row-action-fg`, `-hover-bg` | Ghost buttons in an AppSidebar item's `actions` on a dark rail | the normal ghost button |
| `--color-code-fg` | CodeBlock text + focus on its always-dark panel | `#f5f5f5` |

Set by: `infinia-light`, `infinia-dark`.

### Theme hooks — component look a theme may change

`initial` in the base palette, so each component keeps its own look through the `var()` fallback and nothing leaks
into a nested theme. Set by: `atlas-light`, `atlas-dark`. For contrast only, `infinia-*` also set `--field-border-color`,
`--color-control-border`, `--switch-off-border-color` and `--on-dark-focus-ring`, and `green` sets `--on-dark-focus-ring`. Explicit props (`rounded`, `variant`, `widthExpanded`,
`animationDuration`…) are read before the hook. A host theme registered with `registerTheme` may set them too.

| Hooks | Component |
|---|---|
| `--button-radius`, `--button-radius-sm` (xxs, xs, sm, icon-only), `--button-border-width`, `--button-font-size-sm`, `--button-icon-only-md`, `--button-transition`, `--button-primary-*border-color`, `--button-ghost-active-bg`, `--button-quiet-disabled-text`, `--scale-press` | Button, ButtonGroup, SplitButton |
| `--shadow-focus-halo` | Soft ring added to the focus outline of buttons, links, checkbox, radio |
| `--on-dark-text-muted`, `--on-dark-focus-ring`, `--on-dark-field-*`, `--on-dark-shadow-field-focus` | Panels that are dark in every mode: CodeBlock, search in `AppTopbar theme="dark"` |
| `--chat-composer-shadow` | ChatComposer (its border is the field border) |
| `--field-*`, `--shadow-field-focus`, `--shadow-field-error` | Input, InputSearch, Select, TextArea, DatePicker, Combobox, NumberInput, TimePicker, TagInput, OtpBox |
| `--color-control-*`, `--control-disabled-*`, `--switch-on-bg`, `--switch-off-*` | Checkbox, Radio, Switch |
| `--card-*`, `--panel-radius`, `--list-row-radius`, `--row-selected-edge`, `--row-selected-hover-bg`, `--row-check-content`, `--row-check-space`, `--row-check-position` (check mark on a selected List row, and on a selected Table row without a checkbox or radio; the prop `selectionIndicator="check" \| "none"` wins) | Card, List, Table, Accordion |
| `--row-chip-bg`, `--row-chip-hover-bg`, `--row-chip-active-bg` | Soft Button and soft Badge on a hovered, selected or striped List / Table row |
| `--menu-*`, `--tooltip-*`, `--modal-*` | Menu, DropdownMenu, Popover, ToolTip, Modal, Drawer title |
| `--tab-active-fg`, `--tab-active-bg`, `--tab-hover-bg` (line variant), `--segment-*` | Tabs, SegmentedControl |
| `--badge-*`, `--color-badge-primary-soft-dot`, `--alert-*`, `--toast-*` | Badge, Alert, Toast |
| `--app-sidebar-width`, `--app-sidebar-item-*` | AppSidebar |

New base tokens (same look as before by default): `--space-1-5` 12px, `--radius-2xl` 16px, `--radius-3xl` 24px,
`--font-family-title`, `--easing-in-out`, `--color-icon-*`, `--color-text-inverse-secondary`,
`--color-text-link-inverse`, `--color-border-brand`, `--color-bg-brand-subtle`.

**Role tokens in every theme:** `--color-bg-raised` (surface above a card, e.g. ChatComposer; default
`--color-bg-surface`), `--color-bg-changed` (edited text; default `--color-fill-muted`), `--color-avatar-1` to `-8`
with `--color-on-avatar`, and `--color-file-spreadsheet | pdf | document | presentation | html | image | other` with
`--color-file-fg`. Avatar and file colours are the same in every theme, white text on them is 4.5:1 or better:
`<Avtar name="Maya Rao" backgroundColor="var(--color-avatar-2)" textColor="var(--color-on-avatar)" />`.

A hook rule that can match the host's own elements falls back to `revert-layer`, never to `none`: library CSS is
unlayered, so `none` would erase what the host sets in an `@layer`.

**Atlas button sizes:** `size="sm"` 28px, `size="md"` 36px (the Figma default), `size="lg"` 44px (this library's
default, equal to the field height).

### Feedback / status token map (v2.0.0)

| Token | Light (classic blue) source | Used for |
|-------|----------------------------|----------|
| `--color-fill-muted` | `--color-mist-40` | Empty/error panel background wash |
| `--color-fill-surface` | `--color-bg-surface` | Detail blocks, inset surfaces |
| `--color-danger-strong` | `--color-state-error` | Error icons, illustration strokes |
| `--color-danger-fill` | `--color-accent-rose-10` | Error panel tint |
| `--color-success-strong` | `--color-accent-mint-fg` | Success icons |
| `--color-success-fill` | `--color-accent-mint-10` | Success panel tint |
| `--color-info-strong` | `--color-accent-sky-fg` | Info icons |
| `--color-info-fill` | `--color-accent-sky-10` | Info panel tint |
| `--color-warning-strong` | `--color-accent-amber-fg` | Warning icons, offline emphasis |
| `--color-warning-fill` | `--color-accent-amber-10` | Warning panel tint |
| `--color-warning-soft` | `color-mix(…)` of warning fill | Sticky offline banner wash |
| `--radius-control` | `--radius-md` (6px) | Compact controls inside feedback UI |

**Dark (`data-theme="dark"`):** strong colours use `--color-state-*`; fills use **`color-mix(in srgb, state 18–20%, var(--color-bg-surface))`** — not light accent `-10` washes; `--color-fill-muted` → `--color-surface-mist`; `--color-border-subtle` → `--color-surface-mist`.

**Mist family (`mist`, `blue-mist`, `green-mist`):** `--color-fill-muted` → `--color-mist-80` for panel contrast on `#EDEDED` page.

Component reference: [`../FEEDBACK_STATES_GUIDE.md`](../FEEDBACK_STATES_GUIDE.md).

## Do not

- Hard-code hex or raw px in components when a token exists.
- Tint shadows — use the `--shadow-*` scale only.
- Duplicate a second copy of `:root` in app code; extend via overriding CSS variables **after** importing `tokens.css` if needed.
