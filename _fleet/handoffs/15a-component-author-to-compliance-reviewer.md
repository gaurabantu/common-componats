# Handoff: component-author -> compliance-reviewer

- **Task:** Review the new `SplitButton` molecule, the `ButtonGroup` nested-trigger segments, the solid-fill divider, and the group `rounded` cascade (brief `_fleet/handoffs/15-orchestrator-splitbutton-brief.md` + 2 coordinator add-ons) against QUALITY_CHECKLIST A/B/C.
- **Status:** ready

## Objective
Verify that the SplitButton / ButtonGroup changes pass QUALITY_CHECKLIST sections A, B, and C and do not regress existing ButtonGroup / Button / Menu behaviour, then write the verdict.

## Output format
`_fleet/VERDICT-splitbutton.md`: one PASS/FAIL row per dimension (A, B, C) plus back-compat. Each finding needs `file:line` or a command with its output. Label optional or style-only notes as optional. Then update ledger row 18r.

## Sources and tools
- Changed: `src/components/atoms/Button/index.tsx` (group segment self-detection: lines ~92-127; `segmentClass` at 191/204; `groupDisabled` at 289; ref merge `setNodeRef`).
- New: `src/components/molecules/ButtonGroup/ButtonGroup.context.ts` (context, class constants and `useButtonGroupContext` live here; CSS-free so Button can import it without a cycle or ButtonGroup.css).
- Changed: `src/components/molecules/ButtonGroup/{index.tsx,ButtonGroup.types.ts,ButtonGroup.css,ButtonGroup.test.tsx,ButtonGroup.stories.tsx}`.
- New: `src/components/molecules/SplitButton/{SplitButton.types.ts,SplitButton.config.ts,index.tsx,SplitButton.css,SplitButton.stories.tsx,SplitButton.test.tsx}`.
- Token: `src/design-system/tokens.css:544-546` `--button-group-divider`.
- Barrel: `src/index.tsx:37` (SplitButton), the ButtonGroup type block (+`ButtonGroupRounded`), the SplitButton type block (Props/Item/Variant/Size/Rounded/MenuPlacement).
- Portal: `src/portal/data.ts` (SplitButton gallery row, status "new"), `src/portal/components/previews.tsx` (live preview), `src/portal/components/stats/portal-stats.json` (regenerated with `npm run portal:stats:fast`: molecules 43 to 44; its test count stays 2817 because the fast mode skips tests).
- Commands: `npx vitest run` (98 files, 2878/2878); `npx tsc --noEmit -p tsconfig.json` (0 errors, baseline 0); Storybook `npx storybook dev -p <port>` and the stories `Design System/Molecules/SplitButton/*` and `.../ButtonGroup/With Menu And Tooltip Triggers` and `.../ButtonGroup/Rounded`.
- Do not edit `~/Documents/testingAtlas` (consumer, read-only).

## Boundaries
- No version bump, `npm run build`, pack, publish, or git commits.
- Out of scope: other Atlas gaps (sidebar, EmptyState, icons, tab sizes, search field radius), Menu/Popover behaviour changes.
- Stop after 3 review iterations (ledger row 18r).

## Context digest
- **Root cause and fix:** `augmentChildren()` only cloned direct `child.type === Button`. Menu (`MenuTrigger asChild`) and `molecules/Tooltip` add no DOM around their trigger; Menu/Tooltip content is portalled. The nested Button was therefore already a DOM child of the group, but it never got the segment class or the cascade. Now `Button` reads `useButtonGroupContext()`. In a layout effect it checks `nodeRef.current.parentElement.classList.contains("ds-button-group")`. If both are true, it adds `ds-button-group__segment` once (deduped against `className`) and fills `variant` / `size` / `rounded` / `disabled` only where its own prop is `undefined`, the same rule `augmentChildren` uses.
- **Why DOM-parent and not context alone:** checking context alone would leak into portalled content rendered inside a group's React tree. For example, an "Apply" Button inside a PopoverContent opened from a group would be re-sized or re-coloured. A test pins this: `ButtonGroup.test.tsx` "Buttons inside portalled content…". A Button wrapped in a real element (`<span>`, or the `atoms/ToolTip` span wrapper) is still not a segment. This is documented and tested.
- **SSR note:** self-detection runs after mount in a layout effect, so the browser never paints the wrong state, but SSR HTML has no segment class for nested triggers. SplitButton passes the segment class and size/variant explicitly, so its output is SSR-correct.
- **Divider:** `ButtonGroup.css:104-128`. A `::before` 1px line on the later of two touching segments, only for `data-variant` primary/default/secondary/success/danger/warning. It sits inside the padding box (the ripple parent clips overflow) at z-index 2 above the ripple layer, outside the 1.5px overlap strip, so it survives the neighbour's hover/focus lift. Colour is `--button-group-divider` = `color-mix(in srgb, currentColor 35%, transparent)`, which resolves on the segment to that variant's on-colour in every theme. It is decorative (non-text, not a UI-component boundary). Forced-colors gives `ButtonText` (`:210`). Outline variants keep their border seam, ghost has no seam, and `ButtonGroupSeparator` suppresses the divider (adjacent-sibling selector).
- **Coordinator add-on 1 (outer radius ignored `rounded`):** the outer corners now use `--ds-segment-radius`, set per segment from its `btn-rounded-*` class (`ButtonGroup.css:37-44`). The default is still `--radius-md`, so there is no visual change for existing groups. `circle` joins as a pill. The new group prop `rounded` (`ButtonGroupRounded`) cascades like size/variant to direct and nested segments, and the child's own value wins. SplitButton has a `rounded` prop.
- **Coordinator add-on 2 (48px chevron next to a 30px sm segment):** covered by the nested cascade. Test: `ButtonGroup.test.tsx` "attached size="sm" + Menu-wrapped icon-only trigger…" asserts `btn-size-sm` + `btn-icon-only-sm` and that `btn-icon-only-lg` is absent. SplitButton passes `size` to both halves, and its sizes test covers every tier.
- **SplitButton API decisions vs the brief suggestion:** `items` and `children` can both be given (items render first, then children). `loading` affects only the primary, and the chevron stays usable, because the menu is a separate action. `type` defaults to `"button"`. `size` defaults to `"lg"` to match Button (Atlas passes `sm`). Variant excludes `link` and `default`. Added `rounded`, `menuIcon`, `menuOpen` / `defaultMenuOpen` / `onMenuOpenChange`, and `loadingText`. The group `aria-label` defaults to `label` when it is a string and the caller passes no `aria-label` / `aria-labelledby`. Ref and rest go to the group `div`.

### Self-check (QUALITY_CHECKLIST)
**A, Accessibility**
- A1 keyboard: both halves are native `<button>`s in DOM order (test "Tab order"). On the chevron, Enter/Space/ArrowDown open on the first item and ArrowUp on the last (`SplitButton.test.tsx` it.each, keys from `Menu/index.tsx:200-210`). Escape closes and returns focus to the chevron (test). The primary has no popup semantics (test).
- A2 target size: the tiers are the existing Button heights: xxs 22, xs 26, sm 30, md 34, lg 48 px, measured in Chrome via Storybook `Sizes` at 375px. sm and above meet 2.5.8 (24px). **xxs is 22px, the pre-existing Button tier, so it misses 24px and the 44px AGENTS rule.** md and below miss 44px, same as Button. Not introduced here. Escalate if you want SplitButton to restrict sizes.
- A3 focus: the Button focus ring is `tokens.css:1734` (`--button-primary-focus-ring`). The focused segment lifts with z-index 1 (`ButtonGroup.css:67-69`), and the divider is z-index 2 inside the button's own stacking context, so it cannot cover the outline (the outline is outside the box).
- A4 contrast: the segment text/fill is unchanged Button tokens. The divider is decorative. Dark theme was measured in Chrome (Variants@dark): the divider resolves to white 35% on primary/success/danger, accent 35% on secondary, and near-black 35% on warning. Visual check: visible on every solid variant.
- A7 overlays: `aria-haspopup="menu"`, `aria-expanded` toggle, and `aria-controls` only while open (test). The menu is named by the chevron (`toHaveAccessibleName("More add options")`).
- A10 names: chevron `ariaLabel={menuAriaLabel}` (`SplitButton/index.tsx:93`, required prop). Default chevron SVG `aria-hidden` / `focusable=false` (`:18`). Group named (`:56`). axe (12 ARIA/name rules) is clean closed and open (`SplitButton.test.tsx` "axe").
- A9 motion: no new animation. `ButtonGroup.css:174` keeps the reduced-motion transition rule.

**B, Security**
- B1: no `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `new Function` in any touched file (grep clean). Labels and items render as React text nodes.
- No inline event-handler strings. Menu dismissal and focus return reuse the existing Menu (no new layer code). Button `href` sanitisation is untouched.

**C, Responsiveness**
- 375px: the SplitButton `.ds-button-group.ds-split-button` is `flex-wrap: nowrap` (`SplitButton.css:5-9`). The primary half has `min-width: 0` (`:13`) and the chevron has `flex-shrink: 0` (`:17`). Chrome at 375 (Mobile, AtlasAdd, Sizes): both halves are on one row, same `top`, equal heights.
- Dark mode: measured (above). Themes come only through tokens, with no hex in new CSS. The only literals are the 1px hairline width and `9999px` pill, which mirror `tokens.css` `btn-rounded-pill`.
- Measured in Chrome (Storybook, CDP): AtlasAdd sm gives 30/30px with radii `6/0/0/6` + `0/6/6/0` and divider `rgba(255,255,255,.35)` 1px. Rounded 5 gives 8px outer, and pill gives 9999px outer. ButtonGroup "With Menu And Tooltip Triggers": the outline group has inner radii 0 and outer 6.

## Failed approaches
- Headless Chrome `--screenshot` against Storybook never exits (HMR socket). I killed it and used a CDP script instead (scratchpad, not committed).
- CDP probes in many background tabs rendered nothing (only the Storybook spinner) because of background-tab throttling. Closing each tab after use fixed it. This was not a component bug.
- I chose not to recurse `augmentChildren` into known wrappers (Menu/Tooltip types). It couples ButtonGroup to every wrapper and misses consumer wrappers.
- I chose not to use a pure context-based segment flag, because it leaks the cascade into portalled content.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/components/molecules/SplitButton/ (6 files) | new molecule, canonical pattern | final |
| src/components/molecules/ButtonGroup/ButtonGroup.context.ts | CSS-free context module | final |
| src/components/molecules/ButtonGroup/{index.tsx,ButtonGroup.types.ts,ButtonGroup.css,ButtonGroup.test.tsx,ButtonGroup.stories.tsx} | nested segments, divider, `rounded` | final |
| src/components/atoms/Button/index.tsx | group segment self-detection + cascade | final |
| src/design-system/tokens.css | `--button-group-divider` | final |
| src/index.tsx | barrel exports | final |
| src/portal/data.ts, src/portal/components/previews.tsx, src/portal/components/stats/portal-stats.json | gallery inventory (required by dashboardData.test.ts) | final |

## Acceptance criteria
- A Menu-wrapped or Tooltip-wrapped Button in an attached group carries `ds-button-group__segment` exactly once and gets the cascade (tests in `ButtonGroup.test.tsx` "nested triggers" describe). A mutation check that forces the detection off fails 4 of these tests.
- SplitButton: primary click fires only `onClick`. The chevron opens by click and by ArrowDown. Item `onSelect` fires. `disabled` disables both halves. Names are set and axe is clean.
- `npx vitest run`: 98 files, **2878/2878** (baseline before this task: 97 files, 2817/2817). `npx tsc --noEmit -p tsconfig.json`: **0 errors** (baseline 0).
- The reviewer independently confirms A/B/C and back-compat: the default group radius is unchanged, and existing Button / ButtonGroup / Menu tests pass.

## Open questions
- Should SplitButton forbid `xxs` (22px < 24px, WCAG 2.5.8)? I kept it for parity with Button. This is a reviewer/user decision.
- The `atoms/ToolTip` wrapper renders its own `<span role="button">`, so a Button inside it cannot join a group. This is by design and documented. Consumers should use `molecules/Tooltip`.
- `portal-stats.json` test count is still 2817 (fast mode). Run the full `npm run portal:stats` at release time.
