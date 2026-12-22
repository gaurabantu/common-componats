# VERDICT — Atlas props (ledger row 19r, iteration 1/3)

**Reviewer:** compliance-reviewer · **Date:** 2026-12-22
**Scope:** uncommitted working tree for handoffs 15a (SplitButton / ButtonGroup / Button), 16a (InputSearch), 16b (Tabs / PageHeader / List / IconBox / SegmentedControl), 16c (radius-xl / soft / display tokens), 17a (AppSidebar), plus barrel wiring in `src/index.tsx` and `src/entries/shell.ts`.
**Overall: PASS. All three dimensions PASS, in every slice.** There are no P0, P1 or P2 defects introduced by this diff. Every item in the fix list is an optional P3.

## Commands and evidence
| Check | Result |
|---|---|
| `npx vitest run` | **98 files, 2964/2964 passed**, exit 0 |
| `npx tsc --noEmit -p tsconfig.json` | **0 errors**, exit 0 |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npm audit` (full tree) | 44 (17 high, 6 critical). These are all dev-tree and pre-existing: `package.json` and the lockfile are unchanged (`git diff --stat -- package.json package-lock.json` is empty). Same state as sprint 9. |
| Grep on all changed and new `src` files for `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `insertAdjacentHTML`, `appendChild`, `eval(`, `new Function`, `Function(`, `onclick=`, `onload=`, `document.cookie`, `window.location` | 0 hits |
| Hex colours in added CSS lines | 0. The only matches are inside comments (`TextInputSearch.css:86`, `tokens.css` infinia-dark comment). |
| **Browser sweep (real Chrome, Storybook 8.6 on :6119, CDP)** | 33 new or changed stories × light/dark/mist × 375/768/1440 = **297 renders**. Each render checked for horizontal scroll, elements past the viewport, and full axe-core (including colour-contrast) in the real browser. **0 horizontal scroll, 0 overflow.** The only axe hit is the pre-existing success-button contrast issue (see "Known, pre-existing"). |
| Targeted probes | InputSearch FilledRounded radii 12px / 9999px / 8px (xl / pill / 5). Filled keyboard focus in dark: border `#60a5fa` plus a 1px inset ring on `#374151`. AtlasStyle rail: 64px wide, `logoCollapsed` 32×32 `role="img" aria-label="Atlas"`, section toggles `display:none`, no list hidden in the rail, collapse toggle 44×44. AppSidebar at 375 behaves the same as the pre-existing Playground story (`app-sidebar--narrow`). |

The sweep scripts are in the scratchpad (`cdp/run.mjs`, `cdp/probe.mjs`) and are not committed.

## Accessibility: PASS
- [PASS] A1 Keyboard. SplitButton halves are native `<button>`s. The chevron reuses Menu's APG keys and Escape returns focus to it (SplitButton.test.tsx). The section toggle is a native `<button type="button">` (`AppSidebar/index.tsx:717-737`). Tabs keyboard handling is untouched by `triggerInset`, which is CSS only (`Tabs.css:368-384`). SegmentedControl keyboard is unchanged (test).
- [PASS] A2 Targets. No heights changed. The section toggle has `min-height: 24px` and spans the full row (`AppSidebar.css:288-296`), which meets 2.5.8. The rail toggle measured 44×44. SplitButton `xxs` at 22px is **accepted by the user**, so it is not a failure (LEDGER Decisions, 2026-12-22).
- [PASS] A3 Focus. New focus rules use `:focus-visible` with the focus token: `AppSidebar.css:316-319`. The filled InputSearch focus uses `--button-primary-focus-ring`, which resolves to `--color-border-focus` (equal to `--color-focus-ring` in every theme) (`TextInputSearch.css:74-79`). Measured in dark, the ring is 2px total. The `outline:none` at `AppSidebar.css:312` is paired with a `:focus-visible` replacement.
- [PASS] A4 Contrast (text). Soft text is at least 6.33:1 on rest, hover and active in all 10 themes, and the filled placeholder (`--color-text-secondary`) is at least 4.71:1. This is the 16a/16c Chrome-resolved table. My real-browser axe colour-contrast check found no failures in any new story in light, dark or mist.
- [PASS] A4 / 1.4.11 judgement, **reviewer question 1** (borderless fills at 1.08-1.72:1 against the surface):
  - **Button `soft`: passes.** 1.4.11 does not require a button to have a visible boundary when its text label identifies it (Understanding 1.4.11, "text buttons"). Icon-only soft buttons draw the icon in `--color-text-primary`, which is well above 3:1. The focus indicator is drawn on the page, at 4.22:1 or better.
  - **InputSearch `filled`: passes with a condition.** The field is identified by the search icon and the placeholder or typed text. The default icon colour is `--color-text-primary` (`TextInputSearch/index.tsx:132`), so it is far above 3:1. If a consumer passes `leftIcon={null}` with `placeholder=""` on a filled field, nothing identifies the field. That is a misuse to document, not a defect (fix list P3 #1).
- [PASS] A5 Forms. The InputSearch `<label htmlFor>`, `role="search"` and `aria-invalid` are unchanged. With `errorMessage`, the filled variant keeps an error border (`TextInputSearch.css:81-83`).
- [PASS] A7 Overlays. The SplitButton chevron has `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls` only while open. It reuses Menu's `useDismissableLayer` and focus return (no new layer code).
- [PASS] A9 Motion. There are no new animations. Reduced-motion rules exist for the AppSidebar chevrons (`AppSidebar.css:486-491`) and SegmentedControl (`SegmentedControl.css:196`).
- [PASS] A10 Semantics.
  - The SplitButton chevron is named by the required `menuAriaLabel`, and the default SVG is `aria-hidden` (`SplitButton/index.tsx:18,93`).
  - The group is named after `label`.
  - Folded section lists use `hidden`, so they are out of the accessibility tree.
  - Logo naming follows a deterministic rule: `title` makes the logo decorative, otherwise `logoLabel` gives `role=img`, otherwise the logo's own `aria-label` is used. A dev warning fires when the logo has no name.
- [PASS] **Reviewer question 3**, the `"(contains current page)"` aria-label (`AppSidebar/index.tsx:729`). The name starts with the visible label, so 2.5.3 Label in Name is satisfied. It is set only while the section is folded and holds the active item, and the visual dot gives the same information. Optional alternative: put the hint in `aria-describedby` so the name never changes. This is not required.
- [PASS] **Reviewer question 2**, nested-segment detection after mount (`Button/index.tsx:113`).
  - There is no hydration mismatch, because both server and client render `isGroupSegment=false` first.
  - After hydration the layout effect runs before paint, so the browser never shows the wrong state.
  - The only gap is the SSR HTML painted before hydration. A Menu- or Tooltip-wrapped trigger in a plain `ButtonGroup` shows unjoined (own default size and corners) until hydration, which can cause a one-time layout shift. SplitButton is not affected because it passes the segment class explicitly (`SplitButton/index.tsx:96`).
  - This is not an A, B or C failure. It should be documented (P3 #2).
- [PASS] Forced colours. ButtonGroup divider uses `ButtonText`. Filled InputSearch uses `CanvasText`, with `Highlight` on focus. List hover uses a `Highlight` outline. Soft keeps a real 1.5px border.

## Security: PASS
- [PASS] B1 XSS. The grep is clean. Labels, items and the logo are rendered as React nodes.
- [PASS] B2 Input. InputSearch values stay in JSX. Persisted `collapsedSections` is guarded by `Array.isArray`, is used only for Set membership (`AppSidebar/index.tsx:313-316`), and `JSON.parse` sits in a try/catch (`AppSidebar.persist.ts:13-18`).
- [PASS] B3 Focus. No new overlay or trap code. Menu dismissal and focus return are reused.
- [PASS] B4 Dependencies. No dependency changes. Production audit is clean, and there is no `eval` or `new Function`.
- [PASS] B5 CSP. No inline handlers or `<style>` blocks. The only new inline `style` usage is in stories (the SVG gradient `stopColor` var() values in `AppSidebar.stories.tsx:303-304`), not in component output.
- [PASS] B6 Not applicable. No form-validation or password changes.
- [PASS] B7 Secrets. Stories use fictional data ("Jordan Lee", "Northwind", "Contoso"). The `Password` hit in the grep is a tab label in `Tabs.stories.tsx:348`.

## Responsiveness: PASS
- [PASS] C1 Breakpoints. 297 renders at 375/768/1440 had no horizontal scroll and no element past the viewport. SplitButton stays on one row at 375 (`SplitButton.css:5-18`).
- [PASS] C2 Navigation. The AppSidebar rail ignores folding (`itemsHidden = isFolded && !collapsed`), so every icon stays reachable. `logoCollapsed` fits the 64px rail (measured 32×32). At narrow widths, layout is the same as the pre-existing Playground story.
- [PASS] C3 Data display. Flush tabs keep `listLayout="wrap"`. PageHeader `lg` steps down to h1 at 640px or below (`PageHeader.css:149-152`).
- [PASS] C4 Forms. The InputSearch width rules are unchanged, and the filled variant adds no widths.
- [PASS] C5 Touch. Heights are unchanged. `xxs` is user-accepted (see A2).
- [PASS] C6 Theme. All new colours come from tokens. Soft and divider use `color-mix` on tokens, and infinia-dark has an override. Renders were clean in dark and mist. Forced colours are handled (see A).
- [PASS] C7 Density. Compact AppSidebar uses the 14px chevron (`AppSidebar.css:854`). No screens or zones are in scope.

## Back-compat (spot-checked)
- Default output is unchanged: Button still renders `btn-primary btn-rounded-md`, the ButtonGroup outer radius is still `--radius-md`, and InputSearch still defaults to radius "3" / outlined.
- New data attributes are emitted only for non-default values. Tests assert this, and the full suite is green.
- Barrel wiring matches each handoff's requested lines (`src/index.tsx`, `src/entries/shell.ts`).

## Known, pre-existing (not counted against this diff)
- **Button `success` text is 3.13:1** (`#ffffff` on `#28a745`, `tokens.css:590-591`). axe flags it in the real browser on `SplitButton/Variants` (every theme and width) and on the pre-existing `Button/Variants`. It is already tracked as an open P2 (`_fleet/LEDGER.md:111`, Sprint 5). SplitButton inherits it through `SPLIT_BUTTON_VARIANTS` (`SplitButton.config.ts:31`). Fix it at the token. It is outside these slices.

## Ranked fix list
None of these block ship. All are P3 and optional.
1. [component-author, slice 16a] P3: Add a JSDoc note on `fieldVariant="filled"` (`TextInputSearch/index.tsx:24-35`) that a filled field must keep `leftIcon` or a placeholder / visible label, because it has no boundary at rest (1.4.11). Also fix the stale story description "slice C adds a 12px step" (`TextInputSearch.stories.tsx:281`).
2. [component-author, slice 15a] P3: Document the SSR caveat in the ButtonGroup JSDoc. Nested Menu/Tooltip triggers join only after hydration (`Button/index.tsx:113`), so SSR consumers should pass `className="ds-button-group__segment"` plus size / variant explicitly, as SplitButton does.
3. [component-author, slice 16c] P3: Add `soft` and `rounded="xl"`/`"6"` to the AGENTS.md Button variants and intent table (`AGENTS.md:156`). Remove the stale comment at `PageHeader.css:55`, because `--text-display-size` now exists.
4. [component-author, slice 17a] P3 (story polish): The `AtlasWordmark` gradient starts at `--color-brand-primary` (`AppSidebar.stories.tsx:303`). In the light theme that is near-black on the dark AtlasStyle header, so the first letters ("AT") are barely visible. Logotypes are exempt from 1.4.3, so this is not a defect. Use a sidebar-text or accent stop instead.

## Open questions
- None blocking. The full `npm run portal:stats` refresh (the test count still shows 2817) is a release-time task.
