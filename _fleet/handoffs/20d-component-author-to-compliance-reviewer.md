# Handoff: component-author -> compliance-reviewer (row 21d)

- **Task:** Review the selected-item cues in both Atlas themes: check mark on List rows, 1px brand border on Cards (user decision on D2, 2026-12-23).
- **Status:** ready.

## Objective
Review slice 21d against the last addendum of brief 20 and checklist A, B and C, together with the open review of 20r (iteration 2) and 21r.

## Output format
Section "21d" in `_fleet/VERDICT-gap-closure.md`: PASS or FAIL per dimension, each defect with `file:line` or a command and its output.

## Sources and tools
- Brief: last addendum of `_fleet/handoffs/20-orchestrator-gap-closure-brief.md`.
- `npx vitest run`, `npx tsc --noEmit -p .`; Storybook stories List / Selection Check, Hoverable, Bordered, Soft Actions and Card / Selected Variants, Selectable Tiles.
- `_fleet/evidence/20d/`: script, values, screenshots. Copy the scripts to a scratch folder first; ports and paths in them are mine.
- Storybook on 6006 and the app on 5179 are the user's; do not stop them.

## Boundaries
- No build, version bump, pack or commit; no dependency added.
- Not in scope: AppSidebar, menus and Table selection (unchanged by decision), and the Figma file.

## Context digest
**List**
- New `selectionIndicator?: "none" | "check"` (`List.types.ts:30`). Omitted = the theme decides; both Atlas themes turn the check on through three hooks (`tokens.css:1944`). The prop writes the same hooks on the list, so it wins (`List.css:81`).
- The check is a masked `::after`: no text, no element. The state stays exposed through `aria-current="true"`.
- **Space:** once one row has `selected` set to true or false, every row in that list keeps 32px at its end. Pass a boolean on every row; if `selected` is only added to the active row, the list gains its space when the first row is selected.
- The spacing rule sits in `:where()` (`List.css:96`), so an app class on the row still wins (measured).
- **Found and fixed in the browser:** at 640px and below the trailing area is 100% wide plus a 52px indent, so its box ran under the check. `List.css:207` takes the indent off only when the check is on.

**Card**
- Selected border and inner line go through `--card-selected-border-color` and `--card-selected-shadow` (`tokens.css:1935`, `:2221`, `:2535`). In Atlas every variant gets the border: bordered, elevated, withIndicator.

**Measured (Chrome)**
| | atlas-light | atlas-dark |
|---|---|---|
| Check on selected fill, rest and hover | `#414CA5`, 5.9:1 | `#AFBAFF`, 6.32:1 |
| Card border on selected fill | `#414CA5`, 6.93:1 | `#919CF5`, 4.63:1 (5.97:1 on hover) |

- Selecting another row moves nothing at 375, 768 and 1280. The gap from content to check is 16px, also at 320 to 768 with five trailing buttons.
- Selected and unselected Cards have the same size. The focus ring is a separate 2px outline, 2px outside the border.
- `selectionIndicator="check"` in the 10 older themes: 4.92:1 or better.

**Docs:** `tokens.md` hooks table; `ATLAS_GAPS.md` (decision, Figma to-do, colours confirmed). The "provisional" wording is gone.

### Self-check
- **A (accessibility):** state `List/index.tsx:92`, Card `aria-pressed` for interactive cards; contrast above and in `atlasThemes.test.ts:302`; forced colours `List.css:211` onward, check visible in the screenshot. axe: 50 runs (5 stories, 5 themes, 375 and 1440), none in Atlas; 4 hits in the older `dark` and `infinia-light` themes on List / Bordered, which render as at HEAD.
- **B (security):** `List.css:104` and the masks are static CSS; no HTML injection, no new URL handling, no dependency.
- **C (responsiveness):** `List.css:207`; 0 page overflow on List / Selection Check at 320 to 1280.

### Results
- vitest 3466/3466 in 106 files; tsc exit 0.
- **Older themes:** the 717 stories that exist at HEAD, 10 themes, rest / hover / active / focus at 1280px. List and Card are identical. 12 stories differ, none from this slice: theme lists (showcase, ThemePicker) and sub-pixel chart animation.
- At 375px: the 17 List and Card stories that exist at HEAD are identical in all 10 older themes.

### Not checked
- Safari, Firefox, screen readers, real touch devices, right-to-left layout.

## Failed approaches
- `.ds-list:has(...) > .ds-list-item` without `:where()`: it outranked an app's own row class in the older themes too.
- Reserving the space only on the selected row: the trailing action moves on selection.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/components/molecules/List/` | prop, CSS, story, tests | final |
| `src/components/molecules/Card/` | hooks, story | final |
| `src/design-system/tokens.css`, `src/design-system/atlasThemes.test.ts` | hooks, values, tests | final |
| `docs/design-system/ATLAS_GAPS.md`, `docs/design-system/tokens.md` | docs | final |
| `_fleet/evidence/20d/` | script, values, screenshots | final |

## Acceptance criteria
- Each List and Card bullet of the addendum is confirmed or has a cited defect.
- Full suite and tsc pass; older themes show no visible change.

## Open questions
- **Table:** a row selected without a checkbox (`TablePrimitives.tsx:103`) has only the grey fill in Atlas, about 1.24:1 light and 1.51:1 dark. `aria-selected` is set. DataTable uses checkboxes. Not changed, as briefed; needs a user decision.
- **Card in forced colours, older behaviour:** the selected outline is replaced by the focus outline while a selected card has focus (`Card.css:159`), so a focused card does not show that it is selected. Same at HEAD and in every theme.
- **Figma:** the selected List row and Card need the same check mark and border.
