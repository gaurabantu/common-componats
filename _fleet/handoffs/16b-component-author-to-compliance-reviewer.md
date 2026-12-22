# Handoff: component-author -> compliance-reviewer

- **Task:** Atlas props slice B (brief `_fleet/handoffs/16-orchestrator-atlas-props-brief.md` §B): Tabs `triggerInset`, PageHeader `titleSize`/`titleWeight`, List `hoverable`, IconBox `bordered`, SegmentedControl `weight`/`radius` (#5 #6 #7 #8 #10).
- **Status:** ready (barrel type exports for the new unions still need wiring by the orchestrator; see Open questions)

## Objective
Verify the five opt-in props in slice B against `_fleet/QUALITY_CHECKLIST.md` A/B/C and the brief's acceptance criteria (default = old rendering, typed + JSDoc, story, tests), as part of the single 19r review pass.

## Output format
Add a slice-B section to `_fleet/VERDICT-atlas-props.md`: PASS/FAIL per dimension (A, B, C), each defect with `file:line` or a command + output, severity P1-P3, and an owner.

## Sources and tools
- Changed dirs (only these): `src/components/molecules/Tabs/`, `src/components/molecules/PageHeader/`, `src/components/molecules/List/`, `src/components/atoms/IconBox/`, `src/components/molecules/SegmentedControl/`. `git diff -- <dir>` shows the exact change.
- Tests: `npx vitest run src/components/molecules/Tabs src/components/molecules/PageHeader src/components/molecules/List src/components/atoms/IconBox src/components/molecules/SegmentedControl` (66/66 at handoff).
- Story axe harness for the slice: `A11Y_ONLY='(Tabs|PageHeader|List|IconBox|SegmentedControl)/' npx vitest run src/a11y/stories.a11y.test.tsx` (42 passed, 1 skipped; the skip is an existing `SKIPPED_STORIES` entry, not a new story).
- Types: `npx tsc --noEmit -p tsconfig.json`.
- Storybook (visual / theme / viewport checks): new stories `Tabs/FlushTriggers`, `PageHeader/TitleSizes`, `List/Hoverable`, `IconBox/Borderless`, `SegmentedControl/WeightAndRadius`.
- Do not use the consumer repo `~/Documents/testingAtlas` as a source of truth for the library; it is read-only context.

## Boundaries
- Out of scope: Button, ButtonGroup, SplitButton, TextInputSearch, `tokens.css`, `src/index.tsx` (other slices / row 18 own these).
- No version bump, build, pack, publish or commits.
- Review stops at slice B's five dirs. Findings elsewhere go to Open questions in the verdict, not into rework for this slice.

## Context digest
- **Defaults leave the DOM unchanged.** Every new data attribute is emitted only for a non-default value (`data-trigger-inset`, `data-title-size`, `data-title-weight`, `data-hoverable`, `data-bordered="false"`, `data-weight`, `data-radius`), so existing consumers get the same markup and CSS. Tests assert the attribute is absent by default.
- **#5 Tabs `triggerInset?: "default" | "flush"`** (default `"default"`). CSS only (`Tabs.css:370-384`): for `line` + horizontal, triggers get `padding-inline: 0`, the list gets a `--space-3` gap (`--space-2` at `size="sm"`), and the hover fill is removed so no fill hugs the text (only the colour changes). The underline is the trigger's border-bottom, so it now matches the label width. Ignored for `minimal`, `segmented` and vertical (documented in `Tabs.types.ts`). Keyboard/ARIA code untouched. New exported type `TabsTriggerInset`.
- **#6 PageHeader `titleSize?: "sm" | "md" | "lg"`** (default `"md"` = h1 tokens, today) and **`titleWeight?: "regular" | "medium" | "semibold" | "bold"`** (default unset = `--text-h1-weight`, 800). `sm` = h2 tokens. There is **no type token above h1** in `tokens.css`, so `lg` uses `var(--text-display-size, 1.75rem)` (28px) through a component var `--page-header-title-lg-size` (`PageHeader.css:54-67`). At ≤640px `lg` steps down to h1 (`PageHeader.css:150`); `md`/`sm` use h2 as before. There are no weight tokens either, so weights are numeric 400/500/600/700, the same way List/IconBox/SegmentedControl already set `font-weight`. Visual size is independent of `titleAs`, so heading level semantics stay separate. New types `PageHeaderTitleSize`, `PageHeaderTitleWeight` and consts `PAGE_HEADER_TITLE_SIZES` / `PAGE_HEADER_TITLE_WEIGHTS`.
- **#7 List `hoverable?: boolean`** (default `false`). Rows get `--radius-lg` (8px) and the `--color-interactive-row-hover` fill on hover whether or not the list is `bordered` (`List.css:44-55`). When not bordered, rows also get `--list-row-pad-x: var(--space-1)` (8px) so the fill does not touch the text. **Deviation:** this moves row content 8px inward compared with a non-hoverable list. `selected` is unchanged (`aria-current` + inset bar + forced-colours outline), so hover is never the only indicator. In forced colours, hover draws a 1px `Highlight` outline because the fill is dropped (`List.css:158-163`).
- **#8 IconBox `bordered?: boolean`** (default `true`). `false` sets `border-color: transparent` (`IconBox.css:84-87`) and keeps the 1px border box, so the size does not change. This follows how the semantic tones already hide their border.
- **#10 SegmentedControl `weight?: "regular" | "medium" | "semibold"`** (default `"semibold"`) sets the selected label weight. Unselected labels use `min(500, weight)`: `regular` gives 400 everywhere, `medium` gives 500 everywhere, and `semibold` keeps today's 500/600. **`radius?: "md" | "lg" | "pill"`** (default `"lg"`): the track uses `--radius-md` / `--radius-lg` / `--radius-pill`, and the segments and sliding indicator follow it concentrically (`md` → `calc(--radius-md - pad)` = 4px; `pill` → pill; `lg` keeps today's `--radius-md`) (`SegmentedControl.css:169-194`). `weight` was added to the indicator re-measure deps (`index.tsx`), because a weight change alters segment widths. New types `SegmentedControlWeight` / `SegmentedControlRadius` and consts `SEGMENTED_CONTROL_WEIGHTS` / `SEGMENTED_CONTROL_RADII`.
- **No new colours or fills.** The only fill used in a new place is `--color-interactive-row-hover` (List hoverable), which bordered List rows already use, so it was already reviewed. Text colours on it are unchanged (`--color-text-primary` / `--color-text-secondary`). Weight and size changes do not affect contrast ratios.

## Self-check (QUALITY_CHECKLIST A / B / C)
**A, Accessibility**
- A keyboard/roles: Tabs keyboard and ARIA are unchanged. Test `Tabs.test.tsx` "triggerInset … keyboard and axe clean" checks ArrowRight focus + select and runs axe with 0 violations. SegmentedControl test "keeps keyboard selection working with non-default weight/radius" plus an axe run with 0 violations. PageHeader test asserts the heading level does not change when `titleSize`/`titleWeight` change.
- A focus ring: Tabs keeps `outline: 2px solid var(--color-focus-ring)` (`Tabs.css:458-460`). Flush leaves the 24px gap free, so the ring does not overlap the next tab. SegmentedControl focus ring is unchanged (`SegmentedControl.css:89-93`) and follows the new radius.
- A contrast: no new colour pairs (see the digest). Hover is not the only indicator: `List/index.tsx` `aria-current` on selected and `List.css:158-163` forced-colours.
- A touch target: Tabs triggers keep `min-height: 44px`. Flush removes only inline padding, and the label width plus the 24px gap keeps targets well above 24×24 (2.5.8). SegmentedControl heights are unchanged (44px coarse).
- A non-text contrast 1.4.11: IconBox `bordered={false}` removes a decorative edge. The tile is decorative by default (`aria-hidden`), and with `tone="outline"` + `bordered={false}` the fill is `--color-bg-surface`, so the tile only shows its icon. That is the consumer's choice and is documented in JSDoc.
**B, Security**: no `dangerouslySetInnerHTML`, `eval`, or inline handlers were added. Only data attributes and CSS changed. List `href` sanitising is untouched.
**C, Responsiveness**
- C reduced motion: no new transitions. Existing `prefers-reduced-motion` blocks still cover them (`SegmentedControl.css:196`, `List.css` `.ds-list-item { transition: none }`).
- C 375px: PageHeader `lg` steps down to h1 at ≤640px (`PageHeader.css:150`). Flush tabs wrap (default `listLayout="wrap"`). No fixed widths were added.
- C dark/forced colours: all new rules use theme tokens, so they follow `[data-theme]`. List forced-colours hover outline is at `List.css:158-163`. SegmentedControl's existing forced-colours block still applies with the pill radius.

## Failed approaches
- Defining a `--text-display-size` / weight tokens in `tokens.css` was rejected because that file is outside slice B (another agent is editing it). I used a fallback var instead (`var(--text-display-size, 1.75rem)`), so it picks up the token once one exists.
- I considered `border-width: 0` for IconBox `bordered={false}`. I chose `border-color: transparent` to match how the existing tones (`strong`, `primary`, semantic) already hide the edge (`IconBox.css:42-82`). This is not a failure, just the decision and its reason.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/components/molecules/Tabs/{Tabs.types.ts,index.tsx,Tabs.css,Tabs.stories.tsx,Tabs.test.tsx} | `triggerInset` + `TabsTriggerInset`, story `FlushTriggers`, 2 tests | final |
| src/components/molecules/PageHeader/{PageHeader.types.ts,PageHeader.config.ts,index.tsx,PageHeader.css,PageHeader.stories.tsx,PageHeader.test.tsx} | `titleSize`/`titleWeight`, story `TitleSizes`, 2 tests | final |
| src/components/molecules/List/{List.types.ts,List.config.ts,index.tsx,List.css,List.stories.tsx,List.test.tsx} | `hoverable`, story `Hoverable`, 2 tests | final |
| src/components/atoms/IconBox/{IconBox.types.ts,IconBox.config.ts,index.tsx,IconBox.css,IconBox.stories.tsx,IconBox.test.tsx} | `bordered`, story `Borderless`, 2 tests | final |
| src/components/molecules/SegmentedControl/{SegmentedControl.types.ts,SegmentedControl.config.ts,index.tsx,SegmentedControl.css,SegmentedControl.stories.tsx,SegmentedControl.test.tsx} | `weight`/`radius`, story `WeightAndRadius`, 3 tests (1 axe) | final |

## Acceptance criteria
- Each new prop is optional, has JSDoc, and its default produces the same DOM as before (tests assert the attribute is absent).
- Slice tests 66/66 green. Full `npx vitest run` 2907/2907 green (98 files) at handoff. `npx tsc --noEmit -p tsconfig.json` 0 errors before and after.
- No legacy aliases in new code (grep is clean; the one `Tooltip` hit is pre-existing JSDoc prose at `Tabs.types.ts:164`).
- Visual check in Storybook: light/dark/mist at 375/768/1440 for the five new stories. Not done by me (no browser in this run). The reviewer should do it or flag it.

## Open questions
- **Orchestrator: wire these type/const exports in `src/index.tsx`** (I did not edit it):
  - line 225-238 block (`./components/molecules/Tabs/Tabs.types`): add `TabsTriggerInset,`
  - line 171: `export { default as SegmentedControl, SEGMENTED_CONTROL_DEFAULTS, SEGMENTED_CONTROL_SIZES, SEGMENTED_CONTROL_WEIGHTS, SEGMENTED_CONTROL_RADII } from "./components/molecules/SegmentedControl";`
  - line 483: `export type { PageHeaderProps, PageHeaderAction, PageHeaderTitleAs, PageHeaderTitleSize, PageHeaderTitleWeight } from "./components/molecules/PageHeader";`
  - line 486: `export type { SegmentedControlProps, SegmentedControlOption, SegmentedControlSize, SegmentedControlWeight, SegmentedControlRadius } from "./components/molecules/SegmentedControl";`
  - IconBox and List add no new types (props only).
- **Token gap (slice C / orchestrator):** add `--text-display-size: 1.75rem` (and optionally weight tokens) to `tokens.css`. PageHeader `lg` already reads it through `var(--text-display-size, 1.75rem)`.
- **List `hoverable` inset (decide):** non-bordered hoverable rows gain 8px inline padding so the hover fill has room. If the design needs row text flush with the page edge while hovered, the alternative is a negative inline margin on the list. That was not done because it can cause horizontal overflow at 375px.
