# VERDICT: Gap closure (ledger row 21r, iteration 1/3)

**Reviewer:** compliance-reviewer · **Date:** 2026-12-23 · **Scope:** slices 21a, 21b, 21c, 21d (handoffs 20a to 20d).
**Overall: FAIL on the Figma `native/` export (2 P2).** Accessibility PASS, Security PASS, Responsiveness PASS.
The components need no change.

## Checks run
| Check | Result |
|---|---|
| `npx vitest run` | 3466/3466 in 106 files, exit 0 |
| `npx tsc --noEmit -p tsconfig.json` | exit 0 |
| Older themes, HEAD vs working tree | 171 stories of existing components, 10 themes plus 3 nested pairs, 4 states, about 273,000 element snapshots. No real difference. Remaining hits: port number in icon URLs, text widths under 0.1px, and four load-timing differences that vanished on a rerun with a longer wait |
| axe (contrast, 24px target size, ARIA) | 1132 runs: six new components in 12 themes; edited components in both Atlas themes |
| Page overflow | 1680 renders: 112 stories, 375 / 768 / 1440, 5 themes. 0 overflow |
| Contrast of new parts | measured in 12 themes |
| Figma export | written to a scratch folder and checked against Figma's help page and DTCG 2025.10 |

## Accessibility: PASS
- [PASS] A1, **21a ChatComposer**: Enter sends, Shift+Enter adds a line, Enter during IME input does not send. Escape stops a run. Focus stays in the field after send, stop and removing an attachment.
- [PASS] A1, **21b RunSteps**: Enter and Space toggle the steps; `aria-expanded` and `aria-controls` are correct. **ChangeMarker**: focus moves to the block after "Mark reviewed", and it is announced.
- [PASS] A1 / A7, **21c SidePanel**: docked, it does not take focus; Escape works only from inside and returns focus to the opener. Below 1024px it is a modal dialog with the same title and trapped focus.
- [PASS] A2: smallest new target is 24x24 (attachment remove), 44x44 on touch. Other mouse targets are 26 to 40px, below the 44px house rule but above WCAG 2.5.8 AA; accepted as in iteration 1 of 20r. Icon buttons in ChatComposer and ChatMessage reach 44px on touch.
- [PASS] A3: ChatComposer ring 5.13:1 or better in every theme.
- [PASS] A4, text in 12 themes: lowest are file tile labels 4.62, cursor names 4.69, change caption and attachment meta 4.71. Avatar colours 5.18 or better.
- [PASS] A4, composer border: 3.26:1 or better except infinia-light 1.88 and infinia-dark 2.59, which use those themes' existing default border colour. Pre-existing, not a new defect.
- [PASS] A6 / A10, live regions: ChatMessage announces "Writing a reply" and "Reply finished" once each. RunSteps announced three step changes about 3 seconds apart, status changes only. Presence cursors are hidden from screen readers.
- [PASS] A9: with reduced motion only the existing Spinner's 2s pulse remains.
- [PASS] C6 / forced colours: step icons, progress bar and the List check stay visible.
- axe hits that are not from this work: Button `secondary` in green and green-mist (2.55:1, seen in the SidePanel stories; Button unchanged from HEAD in those themes), colours or opacity written in two Card stories, and two Table scroll-area stories without focusable content.

## Security: PASS
- [PASS] B1, B2, B5: no HTML injection, `eval`, storage, cookies, network calls or logging in the new components.
- [PASS] B1, links: `AttachmentCard` uses the shared `isSafeHref` (`src/utils/safeHref.ts`). Its tests cover `javascript:`, a tab-obfuscated form, `data:` and `vbscript:` (`AttachmentCard.test.tsx:96`).
- [PASS] B4: `package.json` and lockfile unchanged, no icon package. `npm audit --omit=dev`: 0.

## Responsiveness: PASS
- [PASS] C1, C3, C4, C7: no page overflow at any width.
- [PASS] C2: SidePanel leaves the content 920px of 1280px, and becomes an overlay below 1024px.
- [PASS] C5: see A2.

## Stated requirements
- [PASS] APIs are brand neutral. Atlas appears only in comments, examples and theme selectors.
- [PASS] New components and types are exported from `src/index.tsx`.
- [PASS] Older themes keep their look.
- [FAIL] **E2, P2-1: font weights will not import.** `scripts/export-figma-tokens.mjs:364` writes `$type: "fontWeight"`. That is valid DTCG, but Figma's list of supported import types is color, dimension, fontFamily, duration, number and string, and it only creates variables for supported types. 9 Infinia and 12 Atlas tokens are affected (for example `text/body-weight`). `native/report.json` does not list them, and `figmaExport.test.ts:43` accepts the type.
- [FAIL] **E2, P2-2: the Infinia pair does not have the same names in both modes.** `button/secondary-border` exists only in dark (`tokens.css:1645`) and `color/badge-primary-soft-fg` only in light (`tokens.css:1531`). Figma creates only variables present in all imported files, so both are dropped without a message when imported as `docs/design-system/FIGMA.md:77` describes. The Atlas pair matches: 497 names, same types.
- [PASS] E2, the rest: dimensions in px, durations in seconds, one font name, valid sRGB objects, no broken or circular references, no forbidden or duplicate names. Shadows and easing are left out and reported.

## Deviations in handoff 20c
| Item | Verdict |
|---|---|
| B14: `children: []` is an empty group only with `emptyLabel` or `createAction` | **Accept.** Always doing it would break existing links |
| B15: `appearance="outlined"` instead of `variant` | **Accept.** `FeedbackState` already uses `variant` for something else |
| `data-status` on the Input shell | **Accept.** No older theme changed |
| `ChatComposer.css` edited outside its slice | **Accept.** Needed for the field border |
| `AppTopbar.stories.tsx` text colour | **Accept.** Story only |

SidePanel mounts its content again when the window crosses the width, so unsaved input inside it is lost. **Accept**; it is documented at `SidePanel.types.ts:30`.

## Ranked fix list
1. **P2-1** [component-author] In `native/`, write weights as `$type: "number"`. Update `figmaExport.test.ts:43`.
2. **P2-2** [component-author] Give both files of a pair the same names: write each theme's effective value, or leave the token out of both and list it in `native/report.json`. Add a parity test for both pairs.

Table check marks (row 21e) and the forced-colours Card point are judged in `_fleet/VERDICT-atlas-light.md`, iteration 2.

## Not verified
- Import into Figma itself. Both export defects come from Figma's published rules, not from a test import.
- Safari, Firefox, screen readers, real touch devices, real Windows High Contrast. Chrome only, with emulated media.
- Regression used 171 stories, not all 717.
- AppSidebar row actions: sizes and nesting checked, menu keyboard use not repeated.

## Reviewer note
While checking options I ran `export-figma-tokens.mjs --help`. The script has no help option and wrote a real export into `dist/figma`. I restored its four tracked files from HEAD (git status had shown them unchanged beforehand) and removed only the files that command had created. `git status dist` is clean. No source file was edited.

---

# Iteration 2/3 (2026-12-23)

**Overall: PASS.** Accessibility PASS, Security PASS, Responsiveness PASS, stated requirements PASS.
Scope: the export fixes of handoff 20e. The six components were not changed or re-tested. vitest 3485/3485, tsc exit 0.

| Item | Result | Evidence |
|---|---|---|
| P2-1 font weights | **Fixed** | `export-figma-tokens.mjs:394`. No `fontWeight` left; for example `text/body-weight` is the number 400. Every type is on Figma's import list |
| P2-2 names in both modes | **Fixed** | Infinia 355 and 355, Atlas 497 and 497; same names and types in both pairs, no broken alias |
| Left-out tokens reported | **Pass** | Both one-mode tokens are in `native/report.json` with the reason. Every token of the per-mode files is either in `native/` or in the report |
| Other export files | **Pass** | Four per-mode files, `tokens.json` and `report.json` are byte-identical to the export of iteration 1 |
| Script options | **Pass** | `--help`, `-h`: usage, exit 0. Unknown option, stray argument, empty `--out`, missing value: exit 1. `dist/figma` untouched in all six runs |

- [PASS] Accessibility, Security, Responsiveness: no change to the reviewed components. Table and Card changes are judged in `_fleet/VERDICT-atlas-light.md`, iteration 3.

No fixes requested. **Not verified:** import into Figma itself; a first real import is the last proof. All export runs in this iteration used a temporary folder or wrote nothing.
