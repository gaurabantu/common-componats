# Handoff: component-author -> compliance-reviewer (row 21e and final fix round)

- **Task:** Review the Table check mark (user decision, 2026-12-23), the two P2 fixes in the Figma `native/` export, two P3 points, and the export script's options.
- **Status:** ready.

## Objective
Close 20r (iteration 3) and 21r (iteration 2): confirm or refute each fix below against the last two addenda of brief 20 and checklist A, B and C.

## Output format
- `_fleet/VERDICT-atlas-light.md`, iteration 3: the open Table item and the two P3s.
- `_fleet/VERDICT-gap-closure.md`, iteration 2: P2-1, P2-2 and the script options.
- Each defect with `file:line` or a command and its output.

## Sources and tools
- `npx vitest run`, `npx tsc --noEmit -p tsconfig.json`.
- Export: `node scripts/export-figma-tokens.mjs --out <temp folder>`. Without `--out` it writes to `dist/figma`.
- Stories: Table / Selection Check, Opened Row, Selection With Checkbox, Sticky Header And First Column; Card / Selected Variants.
- `_fleet/evidence/20e/`: scripts, values, screenshots. Copy the scripts to a scratch folder first; ports and paths in them are mine.
- Storybook on 6006 and the app on 5179 are the user's; do not stop them.

## Boundaries
- No build, version bump, pack or commit; no dependency added; `dist/` untouched.
- Not in scope: the Figma file, AppSidebar, menus.

## Context digest
**1. Table check mark (21e)**
- `selectionIndicator?: "none" | "check"` on `TableRoot` (`TablePrimitives.types.ts:41`) and on the data `Table` (`Table.types.ts:68`), so also on `DataTable`. Omitted = the theme decides, through the same three `--row-check-*` hooks as List. The prop wins.
- **Place:** the start of the first column, not the end as in List. It is on screen before any sideways scroll, stays with a sticky first column and never meets row actions. With an expander it is in the second column.
- **Space:** 32px on every row, the header and the footer as soon as rows can be selected (`TableRow selected` true or false; `selectedRowKeys` passed, `[]` included). It is added inside the existing padding rules (`Table.css:187` to `:626`), so specificity and order are unchanged and it is 0 without the hook.
- **No second mark:** the data `Table` shows none with `selectionMode` single or multiple. In the markup API, a checkbox or radio in the first two columns turns the theme's mark off (`Table.css:757`); a switch does not. An explicit `"check"` still shows it there.
- The hooks are copied to private names (`Table.css:749`), so a List inside a cell is not affected.
- **Also fixed:** a data `Table` with `selectedRowKeys` but no checkboxes exposed no state at all. Those rows now have `aria-selected` (`parts/TableRow.tsx:45`), in every theme.
- `DataTable/index.tsx` passes `selectedRowKeys` only when selection is in use; otherwise every DataTable would reserve the space.

**2. Figma `native/` export**
- P2-1: weights are `$type: "number"` (`export-figma-tokens.mjs:394`).
- P2-2: a token missing, or of another type, in one mode is left out of both files and listed in `native/report.json` (`:415`), together with any alias to it. Today that is two tokens: `button/secondary-border` and `color/badge-primary-soft-fg`. Their value in the other mode is a component's own fallback, which `tokens.css` does not hold. Counts: Infinia 355 and 355, Atlas 497 and 497.
- `tokens.json` and the per-mode files without `native/` are not changed by this.

**3. P3 points**
- `Card.css:166`: in forced colours a focused selected card has a double outline: outer line focus, inner line selection. All themes, forced colours only.
- `THEMES.md`, "Focus rings on your own controls (Atlas)": give host controls an `outline`.

**4. Script options**
- `--help` and `-h` print usage and write nothing. Unknown options, stray arguments and an empty `--out` exit 1 before anything is written (`:43`).

**Measured (Chrome)**
| | atlas-light | atlas-dark |
|---|---|---|
| Check on the selected fill, rest and hover | `#414CA5`, 5.90:1 | `#AFBAFF`, 6.32:1 |

- 42 cases (7 set-ups, 2 themes, 375 / 768 / 1440), incl. `sm`, `lg`, `compact`, fixed layout with borders, sticky and scrolled: check on screen, 16px gap (15.5px with collapsed borders), no page overflow. Selecting another row moved nothing in 41. The one hit was the first page the browser loaded; four reloads with fonts ready showed no movement.
- Explicit `"check"` in the 10 older themes: 4.45:1 or better, rest and hover.
- Right to left: check and space move to the right edge.

### Self-check
- **A:** state `TablePrimitives.tsx:106`, `parts/TableRow.tsx:45`; contrast above and in `atlasThemes.test.ts`; forced colours `Table.css:813`, `Card.css:166`, seen in screenshots. axe: 50 runs, 10 hits, all `scrollable-region-focusable` on the sticky story in every theme; it is one of the two scroll-area stories the 21r verdict already lists as not from this work.
- **B:** static CSS and one enum prop; no HTML injection, URL handling or dependency.
- **C:** 0 page overflow at 375 / 768 / 1440; no new motion.

### Results
- vitest 3485/3485 in 106 files; tsc exit 0.
- **Older themes:** all 717 stories that exist at HEAD, 10 themes, rest / hover / active / focus at 1280px, and the 45 Table, DataTable and Card stories again at 375px. Table, DataTable and Card are identical. 12 stories differ, none from this work: theme lists (showcase, ThemePicker) and sub-pixel chart animation.

### Not checked
- Import into Figma itself; Safari, Firefox, screen readers, real touch devices, real Windows High Contrast.

## Failed approaches
- Mark at the end of the row: off screen on a phone until the table is scrolled, and in the way of row actions.
- One shared rule for the padding: it would outrank an app's own cell padding in the older themes.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/components/molecules/Table/`, `src/components/molecules/DataTable/` | prop, CSS, stories, tests | final |
| `src/components/molecules/Card/Card.css` | forced-colours cue | final |
| `scripts/export-figma-tokens.mjs`, `src/design-system/figmaExport.test.ts` | export fixes and tests | final |
| `docs/design-system/` (`ATLAS_GAPS.md`, `THEMES.md`, `FIGMA.md`, `tokens.md`), `docs/UI_COMPONENTS_GUIDE.md` | docs | final |
| `_fleet/evidence/20e/` | scripts, values, screenshots | final |

## Acceptance criteria
- Every item of both addenda is confirmed or has a cited defect.
- Full suite and tsc pass; older themes show no visible change for Table, DataTable and Card.

## Open questions
- **Custom padding on the first cell** (a class or inline style) replaces the reserved space, so the mark can touch the text. The cell must add `var(--ucs-cell-check-space, 0px)`; documented on `TableRow selected`.
- **Header rows with a rowspan in the first column:** the second header row's first cell also gets the 32px. Not handled.
- **Older behaviour, not changed:** in the data `Table` with `theme="dark"` and stripes, a selected even row loses its selected fill, because the stripe rule wins (`Table.css:55`, `:63`).
- **Figma:** the selected Table row needs the same check mark; noted in `ATLAS_GAPS.md`.
