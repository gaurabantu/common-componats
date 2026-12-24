# Handoff: component-author -> compliance-reviewer (row 20b, atlas-dark)

- **Task:** Built-in `atlas-dark` theme from the palette approved on 2026-12-22.
- **Status:** ready

## Objective
Review `atlas-dark` against brief 19 and the approved palette, in the same pass as 18a.

## Output format
- The shared verdict `_fleet/VERDICT-atlas-light.md` (see 18a), with a section for dark.

## Sources and tools
- `src/design-system/tokens.css`: hooks 546, Atlas shared block 1768-1926, light 1927, dark 2230, press / halo 2691-2703.
- `src/components/atoms/ucs-field.css` (new, shared field states), `src/design-system/atlasThemes.test.ts` (new).
- Evidence scripts run with a copy of `_fleet/evidence/09m/scripts/cdp.cjs`; they expect static Storybook builds of HEAD on port 6111 and of the working tree on 6112. Do not write to `dist/` and do not stop the user's Storybook on 6006.
- Palette: `docs/design-system/ATLAS_DARK_DRAFT.md`. Read 18a first: mechanism, regression results and shared open questions are there and not repeated.

## Boundaries
- No build, version bump, dist change, pack, publish or commit.
- Do not reopen the decisions in briefs 18 and 19, or the approved dark palette.
- Pre-existing library behaviour that is identical in the 10 older themes is out of scope.
- Stop after 3 review iterations and escalate.

## Context digest
- Type, radius, sizes and motion are shared with light in one block (`tokens.css:1781`). A test asserts both themes define exactly the same tokens.
- `pair` is registered both ways; toggle and `system` pairing are tested in `src/theme/theme.test.tsx`. Nested light in dark and the reverse leak nothing.
- Dark-specific lists updated: `Table.css`, `portal.css`, `DashboardPage.tsx`, Storybook bridge / manager, `darkThemeFills.test.ts`, Figma export. `Form.css` needs no rule: its badge is brand text on the brand tint, 6.86:1 or better.
- No component uses `--color-text-tertiary`, so it cannot land on a selected row (3.51:1). Hosts must use secondary there; noted in `tokens.css`.

### Values the approved table does not cover (existing palette steps)
| Role | Value | Note |
|---|---|---|
| Hovered or focused field | `#3C3733` | table row "field hover" |
| `--color-brand-primary`, `--color-theme-primary` | `#AFBAFF` with ink `#100D0A` | also used as text and rings; `#5560B9` is 3.18:1 as text. Stepper current, ProgressBar and Spinner are therefore pale brand |
| Primary, checked, current page, switch on | `#5560B9` / `#FCFCFA` | decision 5 |
| Tab underline, toggle border | `#919CF5` | 3:1 or better |
| Success / warning button | `#0A8736` / `#936608`, hover step 800 | labels 4.5:1 or better |
| Disabled fill / text | `#2A2522` / `#7B756E` | |
| Nav and default icons | `#D6D6D4` | one neutral in every state |
| Selected card | `#3C3733`, border `#504C49` | |
| Segmented track / border / chip | `#2A2522` / `#656360` / `#3C3733` | |
| Toast icons | `#AFBAFF`, `#77CB84`, `#E1A948`, `#FC928A`, `#D6D6D4` | |
| Halos | focus 25% of `#919CF5`, error 25% of `#EE716B` | light uses 15% |
| Text selection | `#414CA5` / `#FCFCFA` | |

### Self-check
- **Update (row 21c):** fields now have a 1px border (`#7B756E`, 3.33:1 or better); a selected row keeps its fill on hover. See `20c-component-author-to-compliance-reviewer.md`.
- **A:** the contrast suites run for dark as well; placeholder set to `#A7A4A1` because the browser grey was about 3.3:1 on the field.
- **B / C:** as 18a; same three widths checked, no page overflow.

## Failed approaches
- None specific to dark.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/design-system/tokens.css:2230` | dark block | final |
| `docs/design-system/ATLAS_DARK_DRAFT.md` | status line only: approved, shipped | final |
| `_fleet/evidence/19a/` | `computed-atlas-dark.txt`, screenshots | final |

## Acceptance criteria
- `_fleet/evidence/19a/computed-atlas-dark.txt` matches the approved palette and the table above.
- vitest 3209/3209 and tsc exit 0 reproduce.

## Open questions
- Soft and status badges use `#2A2522`, the same as hovered and striped table rows, so the tag shape disappears there; the text stays readable.
