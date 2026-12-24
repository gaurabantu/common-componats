# Handoff: orchestrator -> component-author (row 20a)

- **Task:** Ship a built-in theme `atlas-light` (label "Atlas light", family "Atlas") that reproduces the Figma "Atlas Design System, Light v0.1" look: colour, type, radius, sizes, shadow, focus, motion.
- **Status:** Ready.

## Objective
`<html data-theme="atlas-light">` gives the full Atlas look with no consumer CSS. **All 10 existing themes must render unchanged**: every new component hook is a CSS variable whose default/fallback equals today's value.

## Output format
- Source changes in the working tree; handoff `_fleet/handoffs/18a-component-author-to-compliance-reviewer.md` from `HANDOFF.template.md`.

## Sources and tools
- Design values below were read exactly from the Figma layers by the orchestrator. Do not invent others; if something is not here, choose from the palette and list it as a deviation.
- Rules: `AGENTS.md`, `_fleet/QUALITY_CHECKLIST.md`, `component-authoring` skill, header comment + INFINIA blocks of `src/design-system/tokens.css` (pattern to copy).

### Atlas palette
Noir 100 #100D0A, 80 #1C1714, 60 #2A2522, 40 #3C3733, 20 #504C49 · Grey 100 #656360, 80 #7B756E, 60 #8F8C88, 40 #A7A4A1, 20 #C0BDBA · Mist 100 #D6D6D4, 80 #E5E4E3, 60 #F0EFED, 40 #F6F6F4, 20 #FCFCFA
Brand 100 #2D3891, 80 #414CA5, 60 #5560B9, 40 #6974CD, 20 #7D88E1, 10 #919CF5, 0 #AFBAFF, Subtle #EEF0FA · Teal accent: no semantic role in Figma, do not use.
Error 900 #692422, 800 #91312F, 700 #B9423F, 600 #D75551, 500 #EE716B, 400 #FC928A, 300 #FEB5AE, 200 #FECFCB, 100 #FFE4E1, 50 #FFF3F1
Success 900 #084C1D, 800 #066928, 700 #0A8736, 600 #24A047, 500 #4CB663, 400 #77CB84, 300 #9DDDA6, 200 #BEEAC3, 100 #DAF3DC, 50 #EDFAEE
Warning 900 #543902, 800 #734F04, 700 #936608, 600 #AF7B0B, 500 #CC900F, 400 #E1A948, 300 #EFC37E, 200 #F6D7A8, 100 #FAE9CE, 50 #FDF4E7

### Atlas semantic roles
bg: canvas Mist20, surface Mist40 (fields + panels), subtle Mist60, muted Mist80, disabled Mist100, control-off Grey60, inverse Noir60, brand Brand80, brand-hover Brand100, brand-subtle Brand Subtle, danger Error800, danger-hover Error900, {danger,success,warning}-subtle = step 50
text: primary Noir100, secondary Grey100, tertiary Grey80, disabled Grey40 (components actually draw Grey60), inverse Mist20, inverse-secondary Mist100, brand Brand80, link-inverse Brand0, danger/success/warning step 800
icon: primary Noir20, secondary Grey100, disabled Grey40, inverse Mist20, brand Brand80, danger/success/warning step 700
border: subtle Mist80, default Mist100, strong Grey20, focus Brand80, brand Brand20, danger Error700

### Type (Inter; titles Space Grotesk Medium)
Title/Page SG 500 28/36 · Title/Modal SG 500 20/26 · Heading/Section 600 16/24 · Label/Field 600 14/20 · Body 400 14/22 · Body strong 500 14/20 · Small 400|500 13/18 · Caption 400|500 12/16 · Overline 600 11/16 +6% uppercase

### Space / radius / shadow / motion
Space 4 8 12 16 24 32 48 64. Radius 4 (checkbox), 8 (menu item, tooltip, icon button, small button), 12 (button, input, menu), 16 (modal, panel, card), 24, 99.
Shadow, colour #100D0A: E1 0 1px 3px 10% (thumb, selected segment) · E2 0 2px 4px 15% (tooltip) · E3 0 8px 24px 12% (menu, popover) · E4 0 24px 60px 18% (modal). Toast is drawn 0 3px 8px 10%.
Focus: 1.5px stroke Brand80 + halo 0 0 0 3px Brand80 @15%; error/danger halo Error700 @15%.
Motion: press 160ms scale .97; tooltip 150; menu 200 (enter from .95); modal/panel 250; toast 400 ease; exits 150. Ease out cubic-bezier(.23,1,.32,1); in-out cubic-bezier(.77,0,.175,1).

### Drawn components
- Button md h36 r12 px12 13px/500; sm h28 r8 px8 12px. Primary Brand80, hover+pressed Brand100, 1px Brand20 border, text Mist20. Secondary Mist20, 1px Mist80 border, ink text, hover Mist60, pressed Mist80. Ghost ink text, hover Mist60, pressed Mist80. Danger Error800, hover+pressed Error900, no visible border. Disabled filled: Mist60 + Grey60 text; disabled secondary keeps fill/border, Grey60 text.
- Icon button 32/28 r8. Field h44 r12, Mist40 fill, NO border at rest; hover Mist60; focus Mist60 + focus style; error = Error700 1.5px border + danger halo; disabled Mist60. Search and select same. Label 14/600 above.
- Checkbox 18px r4, Mist20 fill, border drawn Grey20; checked Brand80, checked hover Brand100, check Mist20. Switch h20, thumb 16, off Grey60, on Brand80. Disabled selection controls 40% opacity.
- Menu Mist20, 1px Mist100 border, r12, E3; item h38 r8 hover Mist60 (danger item too). Tabs: 2px Brand80 underline. Segmented: pill track Mist60 with 1px Grey20 border, selected chip Mist20 + E1, ink text.
- Nav item h36 r8 px8 14px; hover Mist60; selected Mist80 fill, ink text, NO colour and NO accent bar. Sidebar 260px, Mist40 background.
- Tag Mist60 fill r6 12/500; status changes text/icon colour only (step 800), never the fill; brand tag filled Brand80. Tooltip Noir60 fill, Mist20 text. Toast dark (Noir60), icons Success600 / Warning300 / Error500 / Brand0. Banner Mist40 fill + 1px status-colour border, r10.
- Modal Mist20 r16 E4, title Title/Modal. Card Mist20, 1px Mist80 border, r16, p12, hover Mist40, no shadow; selected Mist40 + Mist80. List row hover Mist60, selected Mist80.

## Decisions already made (follow; do not reopen)
1. `--color-bg-surface` = Mist20 (our card/dialog surface), `--color-bg-page` = Mist20; Atlas `bg/surface` (Mist40) maps to `--color-fill-muted` / `--color-bg-secondary` / `--color-bg-sidebar`.
2. `--color-text-tertiary`: Figma Grey80 is 4.43:1 (fails AA). Use the smallest darkening of the same hue that is ≥4.5:1 on Mist20, Mist40 and Mist60.
3. Unchecked checkbox/radio outline: use Grey60 (Figma's note says 3.3:1; the drawing's Grey20 is 1.8:1).
4. Focus: never weaker than today. Keep the 2px Brand80 outline and ADD the halo; fields use the 1.5px stroke + halo.
5. Selected rows/nav neutral (Mist80, ink text); selected controls Brand80.
6. No Figma value for info → strong Brand80, fill Brand Subtle. No scrim value → ink at 50%. No success/warning button in Figma → pick palette steps with label ≥4.5:1.
7. No `pair` in the registry until atlas-dark exists, so `ThemeToggle` hides instead of jumping brand. Verify that is what happens.
8. Do NOT create atlas-dark; a separate draft is awaiting user approval.
9. Text styles: body 14, secondary 13, small/caption 12, micro 11, h1 28/500, h2 20/500, h3 16/600, h4 14/600. Button heights: sm 28, md 36; choose the remaining tiers so fields can reach 44, and none is smaller than today's xxs. State which prop size yields 36 and 44.

## Work
- `tokens.css`: theme block (after infinia, before forced-colors), `.theme-atlas-light` in BOTH base selector lists, complete colour contract (no leakage when nested in any other theme and vice versa), new base tokens with today's values as defaults (suggested: `--font-family-title`, `--color-icon-*`, `--color-text-inverse-secondary`, `--color-text-link-inverse`, `--color-border-brand`, `--color-bg-brand-subtle`, `--space-1-5` 12px, `--radius-2xl` 16px, `--radius-3xl` 24px, `--button-radius*`, `--button-primary-*border-color`, `--field-*`, `--shadow-focus-halo*`, `--scale-press`). Add no token that nothing consumes unless it is one of the documented Atlas roles. Load Space Grotesk 500 via the existing Google Fonts import.
- Component CSS hooks only where a token cannot already produce the look. Explicit props (`rounded`, `variant`, …) must still win over theme defaults. Press scale must respect reduced motion.
- Registrations: `src/theme/themeController.ts`, `.storybook/{theme-bridge.ts,preview.tsx,manager-palettes.ts,manager-head.html}`, `src/portal/data.ts`, `scripts/export-figma-tokens.mjs` (add atlas-light without altering infinia output), every test holding a theme list, docs `THEMES.md`, `tokens.md`, `FIGMA.md`.
- Tests: add atlas-light to the interaction-state suite (non-Infinia rules), exact-value checks for key Atlas tokens, nested-theme leakage, and a check that existing themes' resolved tokens are unchanged against `git show HEAD:src/design-system/tokens.css` values (additions allowed).

## Boundaries
- No version bump, no `npm run build`, no dist changes, no pack/publish, no git commit/stash/checkout. No new npm dependency.
- Don't touch `docs/design-system/ATLAS_DARK_DRAFT.*` (orchestrator).

## Context digest
- User asked for the full look, not only colours. Baseline at last review: vitest 2964/2964, tsc 0.

## Failed approaches
- Mapping `--color-bg-surface` to Mist40 literally: hover contrast 1.06 fails the ≥1.08 test, and cards would be the wrong colour.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| this file | design values + decisions | final |

## Acceptance criteria
- Full `npx vitest run` green with counts; `npx tsc --noEmit -p tsconfig.json` no new errors.
- Real-browser check in Storybook (headless Chrome; earlier scripts in `_fleet/evidence/09m/scripts/`, `_fleet/scripts/theme-scan/`): computed styles for Button, TextInput, InputSearch, Select, Checkbox, Switch, Tabs, SegmentedControl, Menu, Modal, Card, Badge, Alert, Toast, Tooltip, AppSidebar, PageHeader against the values above, tabulated; screenshots under `_fleet/evidence/18a/`. Stop only servers you started.
- Before/after computed-style comparison for classic and infinia-light/dark shows no change.
- Checklist A/B/C self-check with contrast numbers; list every deviation from Figma with the reason.

## Open questions
- None blocking.

## Addendum 2026-12-22 (user reported blue row highlight; values re-read from the drawn components)
- List row: radius **12**; hover `#F0EFED`; selected `#E5E4E3`; NO left accent bar (today `List.css` draws an inset 3px indicator on `data-selected`; it must be absent in both Atlas themes and unchanged elsewhere); focus stroke `#414CA5`.
- Nav item: radius 8; hover `#F0EFED`; selected `#E5E4E3`; no border; **icon stays `#504C49` in every state, including selected** (not `#100D0A`, not brand); text `#100D0A`.
- Tab: text `#656360`, hover and selected `#100D0A`; underline `#414CA5`.
- atlas-dark equivalents: hover `#2A2522`, selected `#3C3733`, icons one neutral colour in every state, no bar.
- Verify computed values for List (`hoverable`, `selected`), AppSidebar active row and Tabs in the browser for both themes, with a test for each rule above. No blue tint may appear on any neutral row, menu item, option or table row.
