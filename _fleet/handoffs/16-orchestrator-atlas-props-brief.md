# Handoff: orchestrator -> component-author (slices A, B, C)

- **Task:** Close the Atlas "Customize" design gaps with new, backward-compatible props, so consumers can match the design through props and tokens only.
- **Status:** A and B ready now; C ready only after row 18 (SplitButton/ButtonGroup) is done.

## Objective
Each slice adds opt-in props (defaults unchanged, so no visual change for existing consumers), with stories, tests, and docs in the component's types (JSDoc).

## Output format
- Source changes in the component dirs listed per slice; barrel/type exports updated in `src/index.tsx` if new types are added.
- One handoff per slice: `_fleet/handoffs/16{a|b|c}-component-author-to-compliance-reviewer.md` from `_fleet/handoffs/HANDOFF.template.md`.

## Sources and tools
- Design: the user's screenshot (described in the slice items; values measured in Chrome at 1440px). Consumer page: `~/Documents/testingAtlas/src/App.tsx` and `src/app.css` (read-only; shows the current workarounds).
- Rules: `AGENTS.md`, `_fleet/QUALITY_CHECKLIST.md`, `component-authoring` skill. Tokens: `src/design-system/tokens.css` (radius scale ~line 83; Button rest rules with `!important` ~line 1638 and `.btn-rounded-*` ~line 2194).

## Slice A — InputSearch (#1). Files: `src/components/atoms/TextInputSearch/` only (read TextInput, don't change it unless unavoidable, and say so)
- Design: search field filled light grey (`--color-fill-muted`-like), no border, ~10-12px radius, 36px tall, grey icon.
- Today: `index.tsx` hardcodes `variant="outlined"` (~line 295) and `rounded={SEARCH_SHELL_ROUNDED}` ("3" = 4px, ~line 96/296) on the field. The public `rounded` prop (`mergedRounded`, ~line 164) only reaches the trailing action Button (~line 242).
- Add `variant?: InputVariant` (reuse TextInput's `"outlined" | "filled" | "borderless" | "underlined"`; default `"outlined"`). Make `rounded` also apply to the field shell, with the trailing rail corner following it (`roundedToCssCorner`). If TextInput's rounded scale lacks a value above 8px, accept `"pill"` now; slice C adds `"xl"`. Note: the existing `variant` prop is the action button's variant, so name the new field-variant prop to avoid the clash (e.g. `fieldVariant`) and record the decision.
- Filled variant: focus ring and border-on-focus must still meet WCAG 1.4.11 (3:1) and 2.4.7; placeholder contrast 4.5:1 on the fill in light, dark and mist themes.

## Slice B — Files: `molecules/Tabs/`, `molecules/PageHeader/`, `molecules/List/`, `atoms/IconBox/`, `molecules/SegmentedControl/` only
- #5 Tabs: `line` variant pads triggers `8px 16px`, so the first tab text sits 16px right of the page title. Design: first tab text flush with content edge, ~24px gap between tabs. Add e.g. `triggerInset?: "default" | "flush"` (flush = no horizontal padding on triggers, gap between triggers via token), with the indicator matching the text width. Keep keyboard/ARIA untouched.
- #6 PageHeader: title is fixed to h1 tokens (22px / 800 here). Design: ~28px, weight ~500. Add `titleSize?: "sm" | "md" | "lg"` (map to existing type tokens, plus a larger step if the scale has one) and `titleWeight?: "regular" | "medium" | "semibold" | "bold"`, both via data-attributes and tokens, not inline style. Default = today's look.
- #7 List: row hover background only applies when `bordered` is true (`List.css` ~line 40). Design: borderless, undivided rows with a hover/selected background and ~8px radius. Add `hoverable?: boolean` (List-level) that gives rows a hover background + radius regardless of `bordered`; `selected` keeps working. Hover must not be the only indicator of anything; respect `forced-colors`.
- #8 IconBox: the 1px border is always drawn (`IconBox.css` ~line 16). Add `bordered?: boolean` (default true).
- #10 SegmentedControl: item weight fixed at 600, track radius `--radius-lg`. Add `weight?: "regular" | "medium" | "semibold"` and `radius?: "md" | "lg" | "pill"` (or a CSS-var hook documented in types). Indicator radius follows the track. Default unchanged.

## Slice C — after row 18. Files: `src/design-system/tokens.css`, `atoms/Button/`, `atoms/TextInput/` (rounded type), `atoms/TextInputSearch/` (wire "xl")
- #2 Add `--radius-xl: 12px` (keep `--radius-card`), Button `rounded` accepts `"6"`/`"xl"` (12px) with a `.btn-rounded-xl` rule next to the others; TextInput/InputSearch rounded accepts the same. ButtonGroup outer radius must follow it (row 18 work; coordinate by reading its handoff `15a-…`).
- #4 Button `variant="soft"`: neutral light fill (`--color-fill-muted`-like), no visible border, text-primary; hover/active/disabled/focus states; tokens `--button-soft-*` defined for every theme incl. dark, mist, infinia (follow how `--button-secondary-*` is themed). Contrast: text 4.5:1 on the fill in all themes; the focus ring is visible. Use it in a story beside ghost/outline.

- Added after slice B: define `--text-display-size: 1.75rem` (plus `--text-display-line-height` and `--text-display-weight` if the type scale pairs them) in `tokens.css` `:root`. PageHeader `titleSize="lg"` already reads `var(--text-display-size, 1.75rem)` (see `_fleet/handoffs/16b-component-author-to-compliance-reviewer.md`), so it will pick the token up. Check it doesn't collide with an existing display token.

- Added after row 18: ButtonGroup now has a `rounded` cascade (`ButtonGroupRounded`) and SplitButton has `SplitButtonRounded`, and the group outer radius follows each segment's `rounded`. See `_fleet/handoffs/15a-component-author-to-compliance-reviewer.md`. `"xl"` must flow into those types and the ButtonGroup outer-corner CSS too. The new `soft` variant must behave in ButtonGroup/SplitButton: decide whether it is a "solid" variant for the `--button-group-divider` seam (it's a fill, so likely yes, with a divider that is visible on the light fill), and allow it in `SplitButtonVariant`.
- Slice C may edit `src/components/molecules/ButtonGroup/` and `src/components/molecules/SplitButton/` for the two items above. Do NOT edit `src/index.tsx`; list the export lines in your handoff.

## Boundaries
- No version bump, build, pack, publish, or git commits. Working tree only.
- Don't touch files outside your slice's list; if a change is needed elsewhere, put it in your handoff's Open questions.
- Slices A and B run in parallel with row 18 (an agent is editing `atoms/Button/`, `molecules/ButtonGroup/`, new `molecules/SplitButton/`, possibly `tokens.css` and `src/index.tsx`). A and B must NOT edit those. For `src/index.tsx` type exports, list the exact lines in your handoff instead and the orchestrator wires them.
- All new props are optional with defaults matching today's rendering; existing tests must stay green.

## Context digest
- The user wants to reach the Atlas design "through props" in the library; every gap gets an opt-in prop.
- Fixed in the consumer with existing props (don't redo): Tabs size/colours, List `divided={false}`, IconBox size, sidebar active token, search size.
- Running npm test while other slices edit files can show their transient failures; judge your slice by its own test files plus a final full run, and note any foreign failures by file.

## Failed approaches
- Consumer CSS overrides were rejected by the user's rule (library components and props only).
- InputSearch `rounded` looked like the answer for #1 but only affects the action button (see A).

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| ~/Documents/testingAtlas/src/App.tsx | consumer page with GAP comments | final (read-only) |
| _fleet/handoffs/15-orchestrator-splitbutton-brief.md | row 18 brief (related, for slice C) | final |

## Acceptance criteria
- Each new prop: typed with JSDoc, default = old behaviour, a story showing it, unit tests (render + attribute/class assertions; axe for interactive ones).
- `npx vitest run <your slice's test files>` green; full `npm test` count reported; `npx tsc --noEmit -p tsconfig.json`: no new errors vs baseline.
- QUALITY_CHECKLIST A/B/C self-check in the handoff, with contrast numbers for any new colour/fill.

## Open questions
- None blocking. Record naming decisions and the reasons.
