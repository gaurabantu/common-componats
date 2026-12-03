# Handoff: component-author (Sprint 9 slice C — charts, ContextMenu story, misc) -> compliance-reviewer

- **Task:** Close the slice C items from `_fleet/VERDICT-sprint8.md` (ranked fix list #4, #5, #6) and the `useRipple.tsx` tsc error. Brief: `_fleet/handoffs/14-orchestrator-sprint9-brief.md` → Slice C.
- **Status:** ready

## Objective
Verify that the four slice C fixes hold (A/B/C). The fixes are: pie slice token focus ring, pie slice semantics when only `onActiveIndexChange` is set, ContextMenu ControlledGrid with no overflow at 375px, and `useRipple` timer typing. Also confirm the RO stub comment is accurate, then write the slice C verdict block.

## Output format
Slice C verdict block in `_fleet/VERDICT-sprint9.md`: Accessibility / Security / Responsiveness / Back-compat as PASS|FAIL. Give file:line or command-output evidence, and a severity (P1/P2/P3) for each defect.

## Sources and tools
- **Pie focus ring:** new `src/components/charts/PieChart.css` has `.ds-chart-pie-slice:focus` set to `outline:none` and `:focus-visible` set to `2px solid var(--color-focus-ring)` with offset 2px. It also has a forced-colors `Highlight` rule. The file is imported at `src/components/charts/PieChart.tsx:9`, the same pattern as `ChartTooltip.tsx` → `ChartTooltip.css`. It uses the same rule shape as `Tabs.css:437-442`.
- **Pie semantics:** in `src/components/charts/PieChart.tsx`:
  - `:231` `interactive` (Tab stop) is unchanged.
  - `:238` adds `clickable = Boolean(onSliceClick)`.
  - `:341` sets `role={clickable ? "button" : interactive ? "img" : undefined}`.
  - JSDoc on `onActiveIndexChange` is at `:81-86`. The rationale comment is at `:232-237`.
  - The svg `group`/`img` logic (Sprint 8 H-CHART-1, `:305`-ish) is unchanged. Slices with role=img are focusable, so the svg must stay `group`.
- **Tests:** `src/components/charts/ChartsExtended.test.tsx`, in the PieChart describe block:
  - `:357-379` (it at :360) onActiveIndexChange-only: no buttons; 3 slices `role=img` with `tabindex=0`; named "B: 30 (30.0%)"; focus → onChange(1) + `data-active`; blur → null.
  - `:381-389` `runStoryA11y` (axe + generic checks) returns `[]` for both the focus-only pie and the clickable pie.
  - `:391-401` onSliceClick + onActiveIndexChange: still buttons; Space → onSliceClick.
  - `:403-410` the CSS rule uses `var(--color-focus-ring)` and PieChart.tsx imports the CSS.
  - Imports added at `:2-3` (fs/path) and `:15` (runStoryA11y).
- **ContextMenu:** `src/components/molecules/ContextMenu/ContextMenu.stories.tsx:109` changes `repeat(3, 120px)` to `repeat(3, minmax(0, 120px))`. Comment at `:101-102`. Desktop look is unchanged (cells stay 120px).
- **useRipple:** `src/components/common/useRipple.tsx:25` changes `window.setTimeout` to `setTimeout`, which matches `useRef<ReturnType<typeof setTimeout>[]>` at `:9`.
- **RO comment:** `src/a11y/stories.a11y.test.tsx:43-49` is a comment-only change. The stub is kept (see digest).
- Browser probe (Storybook :6006, puppeteer-core from `review2/node_modules`, axe from repo `node_modules`, reduced-motion): `<scratchpad>/s9c/probe.cjs`, where scratchpad = `/private/tmp/claude-501/-Users-gaurabkumar-Documents-my-code-common-componant-main/5d35da22-60d3-4bf6-b0a9-aa4b6315589e/scratchpad`. Run it with `S=<scratchpad> node s9c/probe.cjs` from the scratchpad.

### Command results (2026-12-03)
- `npx vitest run src/components/charts` → 2 files, **78/78** (was 74; +4 new).
- Mutation check: I put back the old slice role (`interactive ? "button"`) and removed the CSS import. The 2 new tests failed (onActiveIndexChange-only, focus-ring token). I then restored the code, and the result went back to 78/78.
- `npx vitest run` (full) → **95 files, 2764/2764** pass. That run includes the other slices' work in progress.
- `npx tsc --noEmit -p tsconfig.json` → **0 errors**. All 5 baseline errors are gone, because slice A's fixes had landed by then. The useRipple error was the slice C one.
- RO stub check: I temporarily changed the stub guard to `if (false && …)` and ran `npx vitest run src/a11y`. Result: **687/687 pass** without the stub. I then reverted the file to the comment-only change.
- Browser, 4 themes (light, dark, infinia-light, infinia-dark):
  - `pie-chart-active-slice`: Tab to the first slice gives `path[button]`, `:focus-visible` = true, and outline `solid 2px` in the token colour. The colours were rgb(0,102,204)=#0066cc, rgb(96,165,250)=#60a5fa, rgb(107,89,0)=#6b5900 and rgb(255,212,0)=#ffd400. Each one equals that theme's `--color-focus-ring`. axe: 0.
  - `contextmenu--controlled-grid` at 375/768/1440: page overflow **0** in all 12 runs (grid 343px with 114px cells at 375; 120px cells at 768/1440). axe: 0.

## Boundaries
- Edited only slice C files: `PieChart.tsx`, new `PieChart.css`, `ChartsExtended.test.tsx` (PieChart block + imports), `ContextMenu.stories.tsx`, `useRipple.tsx`, and `stories.a11y.test.tsx` (comment only).
- Not touched: AppSidebar (slice B), FeedbackStates stories (slice A), `Charts.stories.tsx`, other charts, `src/index.tsx` (no new export; the CSS is a side-effect import).
- No public prop was added, removed or renamed.
- Stop when the slice C verdict block is written.

## Context digest
- **APG choice for onActiveIndexChange-only slices:** they are no longer buttons. The APG button pattern says a button must perform an action on Enter/Space. Without `onSliceClick`, the only effect is "focus = active", and focus already does that (`onFocus` → `notify(i)`, deduped by `lastNotified`). So an Enter/Space handler would be a guaranteed no-op that only exists to justify the role. The slices stay Tab stops, for keyboard parity with hover (2.1.1). They are announced as named graphics (`role="img"`, "Name: value (pct%)"), the same way accessible chart libraries expose data points. With `onSliceClick`, slices are still buttons with Enter/Space as before.
- The svg stays `role="group"` whenever any slice is focusable. That keeps H-CHART-1 intact: focusable children inside `role=img` would trigger `nested-interactive` again.
- Focus ring: I used an `outline` on the SVG `<path>`. Chrome draws it (the Sprint 8 probe already saw the default outline on these paths). `:focus` drops the UA outline so the token ring is the only one shown on keyboard focus. Mouse focus shows no ring, which matches the Tabs pattern.
- ContextMenu: `minmax(0, 120px)` was chosen over `1fr` so the desktop visual stays the same. The tracks only shrink when the container is narrower than 360px.
- RO stub: every current `ResizeObserver` user is guarded: Tabs:207, Drawer:260, SegmentedControl:166 and portal `motion.tsx:228`. The harness passes without the stub. The brief scoped this file to a comment change, so I kept the stub as a defensive default for future unguarded users and updated the comment to say so. Dropping it is safe if the orchestrator prefers that.

## Failed approaches
- None for the fixes. No Storybook story uses `onActiveIndexChange` without `onSliceClick` (`Charts.stories.tsx:605-606` sets both), so the `role=img` slice path was verified in jsdom (axe + generic checks, `ChartsExtended.test.tsx:381-389`) rather than in the browser. Adding a story would be outside slice C ownership (`Charts.stories.tsx`).

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `src/components/charts/PieChart.css` | token focus ring for slices (new) | final |
| `src/components/charts/PieChart.tsx` | CSS import; `clickable` flag; slice role button/img | final |
| `src/components/charts/ChartsExtended.test.tsx` | 4 new PieChart tests | final |
| `src/components/molecules/ContextMenu/ContextMenu.stories.tsx` | grid columns `minmax(0, 120px)` | final |
| `src/components/common/useRipple.tsx` | `setTimeout` typing (tsc) | final |
| `src/a11y/stories.a11y.test.tsx` | RO stub comment updated | final |

## Acceptance criteria
- `npx vitest run src/components/charts` → 78/78. The full suite stays green.
- `npx tsc --noEmit -p tsconfig.json` shows no error in slice C files (currently 0 in total).
- Keyboard focus on a pie slice shows a 2px outline equal to `--color-focus-ring` in all 4 themes.
- An onActiveIndexChange-only pie has no `role=button` slices, the slices are focusable named `img`, and axe is clean.
- `contextmenu--controlled-grid` has 0 page overflow at 375/768/1440.

## Self-check (QUALITY_CHECKLIST A/B/C)
- **A1 keyboard:**
  - Slices are still Tab stops when `interactive` (`PieChart.tsx:231`, tabIndex at the slice `<path>`).
  - Enter/Space → `onSliceClick` is unchanged (onKeyDown block after `:341`).
  - Test: `ChartsExtended.test.tsx:391-401`.
- **A3 focus visible:**
  - Rule at `PieChart.css` (`:focus-visible` rule): `var(--color-focus-ring)`.
  - Verified in the browser in all 4 themes.
  - Forced-colors rule maps to `Highlight`.
- **A10 name/role/value:**
  - `PieChart.tsx:341` sets the role.
  - Slices are button only when activation exists, otherwise img with the existing aria-label.
  - axe + generic checks are clean (`ChartsExtended.test.tsx:381-389`).
- **B1-B7:** no `innerHTML`/eval/new Function/inline string handlers in the diff (grep on the added lines: 0 hits). `readFileSync` is test-only and reads a fixed sibling path.
- **C1 375px:** ContextMenu grid overflow 0 (`ContextMenu.stories.tsx:109`). The pie layout is unchanged.
- **C dark/contrast:** the focus ring uses the theme token. Per the `tokens.css:39` contract it is ≥3:1 against surface and page.
- **C reduced-motion:** no motion was added.
- Legacy-name and raw-hex grep on the diff: 0 hits.
- Back-compat: no prop change. Behaviour changes only for pies with `onActiveIndexChange` and **no** `onSliceClick`: slices change from `button` to `img` (same name, still focusable). Repo consumers: none use that combination (`grep -rn onActiveIndexChange src` → only `Charts.stories.tsx:605`, which also sets `onSliceClick`). Release-note line suggested: "PieChart: slices are role=button only when `onSliceClick` is set; with `onActiveIndexChange` alone they are focusable `role=img`."

## Open questions
- (Optional) Should a `PieChart` story show the focus-only (`onActiveIndexChange` only) mode? That would let the browser sweep cover `role=img` slices. It is outside slice C ownership (`Charts.stories.tsx`).
- (Optional) Should the RO stub in `stories.a11y.test.tsx` be dropped now that nothing needs it? It is kept for now (see digest).
