# Handoff: orchestrator -> component-author

- **Task:** Add a `SplitButton` molecule and fix `ButtonGroup` so Menu/Tooltip-wrapped Buttons join as attached segments with a visible divider on solid fills.
- **Status:** ready

## Objective
Make the Atlas "+ Add | ▾" split button (one pill, shared fill, outer corners rounded only, thin lighter 1px divider, chevron opens a menu) expressible with library props, both via a new `SplitButton` and via `ButtonGroup` composition.

## Output format
- Source changes in `src/components/molecules/ButtonGroup/` and a new `src/components/molecules/SplitButton/` dir following the canonical file pattern (SplitButton.types.ts, SplitButton.config.ts, index.tsx, SplitButton.stories.tsx, SplitButton.test.tsx, SplitButton.css).
- Barrel exports wired in `src/index.tsx` (component + types). You wire them this time (no separate orchestrator wiring step).
- Handoff file `_fleet/handoffs/15a-component-author-to-compliance-reviewer.md` from `_fleet/handoffs/HANDOFF.template.md`.

## Sources and tools
- Design reference: `~/Documents/testingAtlas/src/App.tsx` (search `GAP: no dedicated SplitButton`), the current consumer composition. Run that app with `cd ~/Documents/testingAtlas && npx vite --port 5180` only if you need to look at it. Do not edit that project.
- Root cause: `src/components/molecules/ButtonGroup/index.tsx` `augmentChildren()` (~line 46) only marks DIRECT `child.type === Button` children with `ds-button-group__segment` + size/variant cascade. `useButtonGroupContext()` exists at ~line 67 for exactly this nested case but Button doesn't use it for the segment class. CSS `ButtonGroup.css` keys radii/overlap on `> .ds-button-group__segment` and `:first-of-type/:last-of-type`.
- Menu: `src/components/molecules/Menu/` (`MenuTrigger asChild`; content is portalled, so verify what DOM the trigger leaves inside the group). Also check `Popover` `DropdownMenuTrigger` and `molecules/Tooltip` wrappers.
- Button: `src/components/atoms/Button/` (+ `.btn-primary` rest rules with `!important` in `src/design-system/tokens.css` ~line 1638, which matters for divider/border styling).
- Rules: `AGENTS.md`, `_fleet/QUALITY_CHECKLIST.md`, the `component-authoring` skill.

## Boundaries
- No version bump, no `npm run build`/pack/publish, no git commits; working tree only.
- Don't change Menu/Popover behaviour beyond what a segment needs; existing ButtonGroup/Menu/Button tests must stay green.
- Not in scope: other Atlas gaps (sidebar, EmptyState, icons).

## Context digest
- Consumer composition today: `<ButtonGroup attached variant="primary"><Button icon={Plus}>Add</Button><Menu><MenuTrigger asChild><Button icon={Chevron} ariaLabel="More add options"/></MenuTrigger><MenuContent>…</MenuContent></Menu></ButtonGroup>` renders two separately rounded buttons with no divider (verified in Chrome).
- Approach suggestion (not mandated): Button reads `useButtonGroupContext()` and self-applies segment class + cascade when inside a group; CSS selects segments without requiring direct-child, using `:first-child`/`:last-child` of the group's segment set or data attributes set by the group (e.g. `data-segment-position="first|middle|last|only"`). Pick what's robust to wrapper elements.
- Divider: solid variants hide the -1.5px border overlap; add a 1px divider token (e.g. `--button-group-divider`, default a translucent on-colour such as `rgba(255,255,255,.35)` for primary/solid, existing border colour for outline). Must hold contrast-neutral (decorative) and work in all themes incl. dark/mist.
- SplitButton API suggestion: `label`, `icon`, `onClick`, `variant`, `size`, `disabled`, `loading`, `menuAriaLabel` (required), `menuPlacement` (default `"bottom-end"`), `items?: {id,label,icon?,description?,onSelect,variant?,disabled?}[]` OR `children` (Menu content body). Plus `className`/passthrough props as per library conventions.
- A11y: chevron needs its own accessible name; aria-haspopup/expanded come from Menu; focus ring visible on both segments (z-index on focus); target size ≥24px (2.5.8); keyboard: ArrowDown on chevron opens menu.

## Failed approaches
- Wrapping the chevron in `<Menu>` inside `ButtonGroup` (the current consumer approach), as described above.
- Putting a custom button in other wrappers loses the segment class the same way.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| ~/Documents/testingAtlas/src/App.tsx | consumer page showing the gap | final (read-only) |

## Acceptance criteria
- ButtonGroup with a Menu-wrapped (and Tooltip-wrapped) Button renders one joined pill: outer radii only, inner radii 0, divider visible on solid variants. Test asserts the segment class/attributes on the nested trigger.
- `SplitButton` exists in the canonical pattern, barrel-exported with types, stories (Atlas primary "Add", outline, sizes, disabled, loading, custom children menu).
- Tests: primary click fires `onClick` only; chevron opens menu (click + ArrowDown); item `onSelect` fires; disabled disables both; accessible names; axe clean.
- `npm test` green (report count), `npx tsc --noEmit -p tsconfig.json` no new errors vs baseline (report baseline).
- QUALITY_CHECKLIST A/B/C self-check recorded in the handoff.

## Open questions
- None blocking; record any API decision you make differently from the suggestion, with the reason.
