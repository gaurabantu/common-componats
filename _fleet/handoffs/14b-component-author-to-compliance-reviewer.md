# Handoff: component-author (Sprint 9 slice B — AppSidebar) -> compliance-reviewer

- **Task:** Sprint 9 Slice B. (1) In the collapsed AppSidebar rail, activating a parent item expands the rail and opens its submenu, with focus kept on the item. (2) Fix the +44px horizontal scroll at 375px on the collapsed-rail and governance-noir stories.
- **Status:** ready

## Objective
Verify that the collapsed-rail parent activation behaves as specified, with no WCAG 2.2 AA, security or responsiveness regression. Verify that the 375px overflow is gone because its real cause was fixed.

## Output format
Add a "Sprint 9 slice B" section to `_fleet/VERDICT-sprint9.md` (or the file the orchestrator names). Give PASS or FAIL for each of A, S and R, with `file:line` evidence and the commands you ran. List each defect with its severity (P1/P2/P3) and a reproduction.

## Sources and tools
- Diff: `git diff -- src/components/molecules/AppSidebar` (4 files: `index.tsx`, `AppSidebar.types.ts`, `AppSidebar.stories.tsx`, `AppSidebar.test.tsx`; the CSS is unchanged).
- Component tests: `npx vitest run src/components/molecules/AppSidebar` gives 38/38. The 8 new tests are in the `describe` at `AppSidebar.test.tsx:356`.
- Harness: `A11Y_ONLY='AppSidebar' npx vitest run src/a11y` gives 5 passed and 1 skipped. The 4 AppSidebar stories, including the new `collapsed-rail-controlled`, pass axe. The skipped test is the stale-entry check, which is skipped under A11Y_ONLY.
- Browser: Storybook on :6006 (do not start or kill it). My scripts are in the session scratchpad: `/private/tmp/claude-501/-Users-gaurabkumar-Documents-my-code-common-componant-main/5d35da22-60d3-4bf6-b0a9-aa4b6315589e/scratchpad/b14/sweep.cjs` (sweep plus a keyboard check) and `probe.cjs` (finds the cause of the overflow). Run them with `S=<scratchpad> node …`; they use `review2/node_modules/puppeteer-core`.
- Story ids: `design-system-molecules-appsidebar--{playground,governance-noir,collapsed-rail,collapsed-rail-controlled}`.

## Boundaries
- Slice B owns only `src/components/molecules/AppSidebar/**`. Slice A (FeedbackStates stories) and Slice C (PieChart, ContextMenu story, useRipple, a11y comment) are separate.
- I did not edit `docs/internal/SIDEBAR_NAVIGATION_SYSTEM.md` because it is outside my owned files. Adding a line about the new rail behaviour there is optional and belongs to the orchestrator.
- No public prop was removed or renamed. No props were added. The behaviour change and the JSDoc are the API delta.
- Out of scope, so please do not request: a flyout submenu (the user chose expand-rail), and the `«r0»` characters in `app-sidebar-panel-*` ids. That id issue predates this slice and is not CSS-selector safe, but it is valid HTML (`index.tsx:95` only strips `:`).

## Context digest
- **Behaviour** (`index.tsx:350-364` `activateParent`, wired at `:513`): in the expanded state the parent toggles its submenu exactly as before. In the collapsed state it calls `ensureExpanded(id)` (`:334`), which opens the group and never closes it: uncontrolled updates internal state, controlled calls `onExpandedChange([...ids, id])`. It then calls `setCollapsed(false)`, so uncontrolled updates internal state and controlled calls `onCollapsedChange(false)`. Disabled parents do nothing. Enter and Space come for free because the parent is a native `<button>`. Sprint 8's `submenuShown = isOpen && !collapsed` at `:508-509` (aria-expanded/aria-controls) is unchanged.
- **Focus**: expanding the rail re-mounts the parent button, because `AppSidebarTooltipHost` drops its `<span>` wrapper when not collapsed, so focus would be lost. A layout effect that runs after every commit (`:366-381`) refocuses the button, found by `data-item-id` (`:510`). A `setRailActivation` bump guarantees a commit right after the click. If that commit is still collapsed (a controlled app declined), the request is dropped, so a later expansion does not pull focus to the parent (test at `:442`). In the narrow fixed drawer, the drawer's "focus first link" rAF is skipped once (`:300`) so focus stays on the parent (test at `:471`).
- **JSDoc**: on the component (`index.tsx:56-66`) and on `collapsed` / `onCollapsedChange` (`AppSidebar.types.ts:129-138`). **Stories**: a docs description on `CollapsedRail` (`AppSidebar.stories.tsx:221`) and a new `CollapsedRailControlled` story (`:255`).
- **375px overflow, real cause**: not a pseudo-element. The story decorator's `<main>` had a hard-coded `marginLeft: 320` plus `padding: 24` and sat below the in-flow aside. At 375px that left 7px of content width, and the word "margin-left" overflowed to x=419 (probe before the fix: `main` left 320, right 375, scrollWidth 99; documentElement 419). Fix at `AppSidebar.stories.tsx:111-130`: a flex row, `<main>` with `flex: 1 1 0; minWidth: 0; marginLeft: var(--app-sidebar-offset, 0px)` (so it also clears a `fixed` sidebar), `padding: var(--space-3)`, `overflowWrap: anywhere`. The component CSS was not touched.
- **Found while verifying (story only)**: the Playground story never rendered. It threw "Maximum call stack size exceeded" in Storybook's dynamic JSX source (`safeSortObject` from react-element-to-jsx-string in `@storybook/react`). I confirmed this predates the slice by serving the HEAD stories file. That is also why the Sprint 8 reviewer measured Playground at 0 overflow. Fix: `parameters.docs.source.type = "code"` (`AppSidebar.stories.tsx:141-146`). Playground now renders in every theme and viewport.
- **Self-check (QUALITY_CHECKLIST)**:
  - A1 keyboard: the parent is a native button, and Enter/Space are tested with user-event at `AppSidebar.test.tsx:360`. In Chrome, Tab to Chat then Enter gives an expanded rail, focus on Chat, `aria-expanded=true`, and `aria-controls` resolves.
  - A3 focus ring: unchanged, `AppSidebar.css:304-305` (`--sidebar-focus` → `--color-focus-ring`). Chrome shows a solid outline after expansion.
  - A/4.1.2 state: `index.tsx:508-509`.
  - 2.4.3 focus order: focus is kept on the parent and not moved into the drawer.
  - B: no `dangerouslySetInnerHTML`, eval or inline handlers. The `data-item-id` lookup compares dataset values and does not build a CSS selector, so ids need no escaping.
  - C1: 375/768/1440 × light, dark, infinia-light and infinia-dark × 4 stories = 48 runs, all with `scrollWidth == viewport`.
  - C reduced motion: unchanged (`AppSidebar.css:104`).
  - Legacy grep on the touched files is clean (no AppShell, Avatar, Tooltip, TextInput or outlined/filled).

## Failed approaches
- I first checked the reviewer's pseudo-element theory: the only `::before` on the page is static and 12px wide. No element box extended past 375px. The overflow came from text overflowing `<main>`'s own content box, which a bounding-box scan does not catch. Look at `main.scrollWidth` instead.
- Focus needed an explicit restore, because the button is re-mounted on expansion (the same cause as the stale reference noted in 13f3). Relying on the click to keep focus would lose it.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/components/molecules/AppSidebar/index.tsx | rail activation, ensureExpanded, focus restore, drawer autofocus skip, JSDoc | final |
| src/components/molecules/AppSidebar/AppSidebar.types.ts | JSDoc on collapsed / onCollapsedChange | final |
| src/components/molecules/AppSidebar/AppSidebar.stories.tsx | decorator flex fix (375 overflow), Playground source fix, CollapsedRail docs, new CollapsedRailControlled | final |
| src/components/molecules/AppSidebar/AppSidebar.test.tsx | 8 new tests (`:356-483`) | final |

## Acceptance criteria
- Mutation check: replacing `activateParent(item)` with the old `toggleExpand` makes 5 new tests fail (Enter, Space, already-open, controlled, drawer). Removing only the focus restore and the drawer skip makes 4 fail. With the fix, 38/38 pass.
- `npx vitest run` (2026-12-03): 95 files, **2764/2764 passed** (this run included the other slices' in-flight work).
- `npx tsc --noEmit -p tsconfig.json`: **0 errors** for the whole project at the time of my run. AppSidebar contributed none.
- Browser: 48/48 runs with no horizontal overflow. Rail Enter behaviour was verified on `collapsed-rail` and `collapsed-rail-controlled`.

## Open questions
- Should the orchestrator add a release-note line? Proposed: "AppSidebar: in the collapsed rail, activating a parent item now expands the rail and opens its submenu (controlled consumers receive `onCollapsedChange(false)`)."
