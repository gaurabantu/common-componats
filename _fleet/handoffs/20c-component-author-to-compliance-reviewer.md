# Handoff: component-author -> compliance-reviewer (row 21c)

- **Task:** Review the fixes for `VERDICT-atlas-light.md` (iteration 1), the gap-closure props, tokens and Figma export, and the wiring of 21a and 21b.
- **Status:** ready. D2 was decided on 2026-12-23 and built in row 21d (handoff 20d).

## Objective
Re-review row 20r (iteration 2) and review slice 21c against brief 20 and checklist A, B and C.

## Output format
- `_fleet/VERDICT-atlas-light.md`, iteration 2: P1-1, P1-2, P1-3 and P2-1 closed or not, with evidence.
- Section "21c" in `_fleet/VERDICT-gap-closure.md`: PASS or FAIL per dimension, each defect with `file:line` or a command and its output.

## Sources and tools
- Briefs: `_fleet/handoffs/20-orchestrator-gap-closure-brief.md`; component handoffs `20a-…` and `20b-…`.
- `npx vitest run`, `npx tsc --noEmit -p tsconfig.json`.
- Browser scripts and results: `_fleet/evidence/20c/` (`c21.cjs` values, axe and overflow; `c22.cjs` widths and keyboard; `reg.cjs` older themes). Copy the scripts to a scratch folder first; ports and paths in them are mine.
- Figma export without touching dist: `node scripts/export-figma-tokens.mjs --out <dir>`.
- Storybook on 6006 is the user's; do not stop it.

## Boundaries
- No build, version bump, pack or commit was done, and no dependency was added.
- Not in scope: D2, icon set (A9), Figma-file items (D*), hosting (E3).

## Context digest
**Verdict fixes** (tests: "review fixes" in `src/design-system/atlasThemes.test.ts`)
- **P1-1:** `AppTopbar.css:150` maps every field colour in a dark bar to new `--on-dark-*` hooks. Measured text 14.75:1 at rest and 11.44:1 on hover and focus; placeholder 4.74:1 or better; border 3.33:1 or better. The dark bar's focus ring is `#919CF5` in both Atlas themes.
- **P1-2:** `--on-dark-text-muted` (`#A7A4A1`) in `CodeBlock.css:6` and `AppTopbar.css:50`. CodeBlock measured 7.16:1.
- **P1-3:** the fallbacks are `revert-layer` in `tokens.css:2771`, `:2780` and `ucs-field.css:34`, `:46`. The reduced-motion `scale: none` rule is gone; the press rule now sits inside `prefers-reduced-motion: no-preference`. Browser check with `@layer` host CSS in infinia-light: ring, scale and field shadow all survive.
- **P2-1 / C4:** `--row-selected-hover-bg`, `List.css:66`, `Table.css:729` and `:746`. Selected plus hover measured `#E5E4E3` and `#3C3733`.
- **P3:** disabled Select renders at opacity 1 and disabled DatePicker text is `#8F8C88` in Atlas.

**Gap list**
- **C1 border:** 1px, light `#8F8C88`, dark `#7B756E`; hover `#7B756E` and `#8F8C88`. Lowest measured 3.09:1 (light rest). Disabled has no border, as before. Focus and error keep their 1.5px line through an inner 0.5px shadow, so nothing shifts. ChatComposer uses the same border.
- `InputSearch fieldVariant="filled"` is an explicit variant, so it stays borderless in Atlas.
- **C2 / C3:** soft Button and soft Badge move one step on a hovered or striped row (`--row-chip-*`).
- **B4 / B5 / B6:** `width` on Modal and Drawer. New `SidePanel`: docked, no backdrop or trap, does not take focus on opening; below `overlayBelowWidth` (1024) it is a modal Drawer. Its content is mounted again when the window crosses that width.
- **B10** numeric IconBox `size`; **B11** `--tab-hover-bg`; **B12** `chevronPosition`; **B13** `actions` (sibling of the row button).
- **A6 to A8:** `--color-bg-raised`, `--color-bg-changed`, `--color-avatar-1..8`, `--color-on-avatar`, `--color-file-*`. White text is 4.5:1 or better on every avatar and file colour, tested in all themes.
- **E2:** `native/<theme>.tokens.json`. The existing export files are byte-identical with and without this code.
- **Wiring:** barrel, gallery with previews, `portal-stats.json`, docs.

**Deviations, please judge**
- **B14:** `children: []` becomes an empty group only with `emptyLabel` or `createAction`. The brief asked for it always, but that would turn existing links with an empty array into groups that no longer navigate.
- **B15:** the prop is `appearance="outlined"`, not `variant`: `FeedbackState` already uses `variant` to pick the state.
- `data-status` is now also set on the Input shell, so a success or warning border survives hover and focus.
- Edits in the 21a and 21b folders: `ChatComposer.css` only (border and its two unused border hooks).
- `AppTopbar.stories.tsx`: the page text used a raw noir step that is near-black in Atlas; story only.

### Self-check
- **A1 / A3 keyboard and focus:** `SidePanel/index.tsx:73`, `:122`; `AppSidebar.css:500` (opacity only, so actions stay in the tab order). In Chrome: Tab reaches the row action and reveals it, Enter opens the menu, Escape closes only the menu and returns focus.
- **A2 / C5 targets:** row actions are always visible without hover (`AppSidebar.css:521`). Size is the consumer's; the story button is 26px, above WCAG's 24px and below the 44px house rule.
- **A4 contrast:** Atlas pairs asserted in `atlasThemes.test.ts`; measured values in `computed-values.txt`.
- **A5 / A10 names:** `SidePanel/index.tsx:119` (landmark named by its title); the empty text is plain list text.
- **A9 motion:** `tokens.css:2771` and the reduced-motion rule in `AppSidebar.css`.
- **B:** no HTML injection, no new URL handling, no dependency.
- **C:** 0 page overflow in 1050 renders (70 stories, 5 themes, 375 / 768 / 1440). 720px Modal is 351px at 375; 360px Drawer is full width at 375.

### Results
- vitest 3460/3460 in 106 files; tsc exit 0.
- axe at 375 and 1440: 8 findings, all the AppTopbar story text above; 0 after the fix.
- **Older themes:** 717 stories at HEAD vs now, 10 themes, rest / hover / active / focus. Differences only in new stories, theme lists (showcase, ThemePicker) and sub-pixel chart animation.

### Not checked
- Import of the `native/` files into Figma itself; the format follows the brief and is covered by `figmaExport.test.ts`.
- Safari, Firefox, screen readers, real touch devices, and forced colours for the new parts.
- The Table row chips were tested by CSS and tokens, not measured in the browser.

## Failed approaches
- `none` as a hook fallback, and a zero-specificity rule as protection: unlayered CSS beats `@layer` whatever its specificity.
- Ruled out without trying: `--field-bg` set directly in the search of every bar. It would change the filled InputSearch in older themes, so the mapping is scoped to the dark bar and to hooks without a fallback.
- `.ucs-field` as a target in the regression script gave false focus differences (it does not exist at HEAD); the script uses `div:has(> input)`.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/design-system/tokens.css`, `src/components/atoms/ucs-field.css` | tokens, hooks, field states | final |
| `src/components/molecules/SidePanel/` | new component, stories, tests | final |
| `src/components/{atoms,molecules}/…` | props on Modal, Drawer, IconBox, EmptyState, AppSidebar, Tabs, List, Table, Badge, fields | final |
| `scripts/export-figma-tokens.mjs`, `src/design-system/figmaExport.test.ts` | native export and its test | final |
| `_fleet/evidence/20c/` | scripts and results | final |

## Acceptance criteria
- The four verdict fixes reproduce, and each table row of brief 20 (21c) is confirmed or has a cited defect.
- Full suite and tsc pass; older themes show no visible change.

## Open questions
- User: the B14 rule above. (D2: decided, see handoff 20d.)
- Confirmed by the user on 2026-12-23: the eight avatar colours (the Figma file has only four, unnamed), image and other file colours, and the dark raised and changed surfaces.
