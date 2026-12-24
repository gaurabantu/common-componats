# VERDICT: Atlas light and Atlas dark (ledger row 20r, iteration 1/3)

**Reviewer:** compliance-reviewer · **Date:** 2026-12-22 · **Scope:** uncommitted work of handoffs 18a and 19a.
**Overall: FAIL.** Accessibility FAIL, Security PASS, Responsiveness PASS.
Four defects to fix (3 P1, 1 P2) and three points for the user to decide. The new folders `ChatComposer`, `ChatMessage`, `AttachmentCard`, `RunSteps` and `Presence` are out of scope and were not reviewed.

## Checks run
| Check | Result |
|---|---|
| `npx vitest run` | 3209/3209 in 99 files, exit 0 (before the new folders existed) |
| `npx tsc --noEmit -p tsconfig.json` | exit 0 |
| Older themes, HEAD vs working tree | HEAD served from a scratchpad copy, compared with the user's Storybook on 6006. 171 stories of the changed components, 10 themes plus 3 nested pairs, rest / hover / active / focus, all computed properties, about 273,000 element snapshots. Only differences: port number in icon URLs, and widths under 0.1px. **No visible change in Storybook**; see P1-3 for a host-app case Storybook cannot show. |
| Nested themes | 21 stories, 6 themes inside each Atlas theme (252 checks): 0 differences from the same theme at the root |
| Atlas values in Chrome | 60+ rows per theme compared with briefs 18 and 19: all match, except the declared deviations and the P3 items below |
| axe `color-contrast` + `target-size` | 382 stories in atlas-light, atlas-dark and infinia-light (reference) |
| Page overflow | 792 renders (375 / 768 / 1440; both Atlas themes and infinia-light): 0 overflow in Atlas |
| Figma export | Infinia sets: 0 changed, 0 removed, 20 added |

## Accessibility: FAIL
- [PASS] A1 Keyboard: no key handling changed.
- [PASS] A2 Target size: see decision table, item 2.
- [FAIL] A3 Focus, **P1-3**: `src/design-system/tokens.css:2703` sets `box-shadow: var(--shadow-focus-halo, none)` on every focused `button`, `a`, `summary` and `[tabindex="0"]`, **in all themes, including the host app's own elements**. Zero specificity does not help against cascade layers: unlayered CSS beats `@layer` CSS. A host using Tailwind 4 style utilities loses its focus ring.
  - Reproduced in `infinia-light` with a host button styled `@layer utilities { .ring:focus-visible { outline:none; box-shadow:0 0 0 2px … } }`: HEAD shows the ring, the working tree computes `box-shadow: none` with `outline: none`, so no focus indicator.
  - Using `revert-layer` as the fallback restored it in the same test. The same pattern is at `tokens.css:2691`, `:2695` (`scale`, also reproduced) and `src/components/atoms/ucs-field.css:21`, `:33` (not separately reproduced).
- [PASS] A3 Focus, Atlas: 2px outline plus halo on buttons; 1.5px border plus halo on fields. Focus colour 5.90:1 or better (light) and 4.63:1 or better (dark), including on selected rows.
- [FAIL] A4 Contrast, **P1-1**: search in the dark `AppTopbar`, atlas-light. Typed text `#fcfcfa` on `#f6f6f4` = **1.05:1**, unreadable. The bar re-scopes `--color-bg-surface` for its search (`src/components/molecules/AppTopbar/AppTopbar.css:143`), but `src/components/atoms/TextInput/TextInput.tsx:693` now reads `--field-bg` first. Stories: `apptopbar--playground`, `--dark-full`, `--mobile-nav`. infinia-light is correct.
- [FAIL] A4 Contrast, **P1-2**: `src/design-system/tokens.css:1791-1792` redefine the raw scale steps `--color-noir-40` and `--color-noir-20` as near-black. Library components use them as light muted text on always-dark panels.
  - `CodeBlock` language label and copy icon: `#3c3733` on `#1c1714` = **1.51:1**, both themes (`src/components/molecules/CodeBlock/CodeBlock.css:6`; HEAD themes use `#999999` or `#a3a3a3`).
  - Dark `AppTopbar` muted colour: `#504c49` on `#100d0a` = **2.28:1** by token value (`AppTopbar.css:50`).
- [FAIL] A4 / 1.4.11, **needs a user decision (D1)**: borderless fields. Fill against page is 1.05:1 light, 1.28:1 dark (1.17:1 on a card); `tokens.css:1859`, `:2121`. Select, Combobox, DatePicker and InputSearch are identified by their icon. An empty Input or TextArea **without a placeholder** has nothing else that shows where the field is.
- [FAIL] A4 / 1.4.11, **needs a user decision (D2)**: selected List row and selected Card tile. Light List row 1.24:1 from the page, dark 1.51:1 from a card, with no weight or icon change. Light Card tile (`tokens.css:2148-2149`) has a 1.05:1 fill and the same border colour as rest; its fill equals the hover fill. `aria-current` / `aria-pressed` cover screen readers only.
- [FAIL] A4 State, **P2-1**: hovering a selected List row replaces the selected fill with the hover fill (`src/components/molecules/List/List.css:53` outranks `:57`). Measured `#e5e4e3` to `#f0efed` (light) and `#3c3733` to `#2a2522` (dark). Older themes keep the 3px bar; Atlas removes it, so the row looks unselected while hovered.
- [PASS] A4, other text: no other Atlas-specific axe failure in library components. Calendar outside-month days also fail in infinia-light (2.29:1); the remaining hits are colours hard-coded in stories.
- [PASS] 1.4.1 for nav and segmented control: the selected item also goes from weight 500 to 600.
- [PASS] A5 Forms: labels and ARIA unchanged; error is a border of 4.04:1 or better plus the message.
- [PASS] A7 Overlays: Modal, Menu and Popover changes are visual only.
- [PASS] A9 Motion: with reduced motion, press scale computes `none` and the menu animation is `none`; Toast and Modal have the same rule.
- [PASS] C6 / forced colours: fields regain a visible border; Select, NumberInput and Button keep a solid focus outline. Input shows no focus change, which is the same on HEAD.
- A6, A8, A10: no relevant change.

## Security: PASS
- [PASS] B1, B2, B5: no HTML injection, `eval`, cookie access or script in added lines.
- [PASS] B3: focus trap and dismiss code untouched.
- [PASS] B4: `package.json` and lockfile unchanged. `npm audit --omit=dev`: 0. The full tree reports 44 (17 high, 6 critical), all dev-only and there before this work.
- [PASS] B6, B7: no validation or secrets touched. The existing Google Fonts request adds one family (`tokens.css:49`).

## Responsiveness: PASS
- [PASS] C1, C3, C4, C7: no horizontal overflow at 375 / 768 / 1440.
- [PASS] C2: sidebar 260px expanded; an explicit `widthExpanded` still wins (`src/components/molecules/AppSidebar/index.tsx:244-248`).
- [PASS] C5: default Button and fields are 44px; smaller sizes as in Figma.

## Verdict on the producer's undecided items
| # | Item | Verdict |
|---|---|---|
| 1 | Low-contrast fields and selected fills | **User decision** D1 and D2. Nav and segmented control are acceptable: weight changes too. |
| 2 | 28px small buttons, 36px nav items, 38px menu items | **Acceptable by design.** Above the 24px of WCAG 2.5.8 AA; as drawn. Below the checklist's own 44px, so use `lg` for touch-first screens. |
| 3 | Hovered selected List row looks unselected | **Must fix** (P2-1). |
| 4 | Modal unmounts at 300ms, animation is 150ms | **Acceptable.** Invisible by about 120ms, no flash back. Total time equals the older themes. |
| 5 | Soft and status badges vanish on hovered or striped rows | **Acceptable by design.** The text carries the meaning and stays readable. |
| 6 | Existing `initTheme({ allowed })` lists exclude Atlas | **Acceptable.** Opt-in is correct; mention it in the release notes. |
| - | Storybook on 6006 needs a restart for the manager theme | Operational, not a defect. |
| extra | Button `soft` has the hovered List row's fill (1.00:1), both themes | **User decision** D3. Not a WCAG failure, because the label identifies the button (16.86:1), but the shape disappears. |

## Decisions for the user
- **D1 Fields:** (a) add a `#8f8c88` border at rest: 3.26:1 on the light page, 5.31:1 on the dark card, one token (recommended); or (b) keep the Figma look and accept the exception, with a placeholder required on every Input and TextArea.
- **D2 Selected List row and Card tile:** (a) add a cue of 3:1 or better, such as a brand border on tiles and a check icon or heavier title on rows (recommended); or (b) accept the Figma look as an exception.
- **D3 Soft button in rows:** (a) use `secondary` or `outlineSecondary` inside rows, no library change (recommended); or (b) darken the soft fill one step, which then equals the *selected* row fill.

## Ranked fix list
1. **P1-1** [component-author] Make the field fill follow the bar inside `.app-topbar__search` (`AppTopbar.css:139-146`), including hover and focus fills. Add a test for the dark bar in both Atlas themes.
2. **P1-2** [component-author] Give CodeBlock and the dark AppTopbar a muted colour that works on dark panels (`CodeBlock.css:6`, `AppTopbar.css:50`), without changing older themes. `#a7a4a1` on `#1c1714` is 7.16:1.
3. **P1-3** [component-author] Replace the `none` fallbacks that reach host elements with `revert-layer` (`tokens.css:2691`, `:2703`; `ucs-field.css:21`, `:33`), and check `tokens.css:2695`. Add a browser check with a layered host ring.
4. **P2-1** [component-author] Keep the selected fill on hover for List rows in Atlas (`List.css:47-61`); older themes unchanged.
5. **D1, D2, D3** [user, then component-author] Apply the choices, or record accepted exceptions in the ledger.
6. **P3, optional** [component-author] Disabled Select renders at opacity 0.7 (browser default) while other Atlas fields use 1. Disabled DatePicker text is `#656360`, not Grey60 (`src/components/atoms/DatePicker/index.tsx:301`).

## Not verified
- Figma itself: values were compared with the briefs, not the Figma file.
- Safari, Firefox, real touch devices, real Windows High Contrast, and screen readers. Chrome only, with emulated media.
- `src/portal` pages in Atlas, and the consumer app on 5179.
- Regression used 171 stories, not all 717. The 717-story result is the producer's own claim.

---

# Iteration 2/3 (2026-12-23)

**Overall: FAIL on one open item, already decided and queued as row 21e.** Every P1 and P2 from iteration 1 is fixed.
Accessibility FAIL (Table rows only), Security PASS, Responsiveness PASS.
Measured in headless Chrome against the user's Storybook on 6006. Shared checks (tests, regression, axe, overflow) are listed in `_fleet/VERDICT-gap-closure.md`.

## Iteration-1 findings
| Item | Result | Evidence |
|---|---|---|
| P1-1 dark AppTopbar search | **Fixed** | `AppTopbar.css:151-158`. Both Atlas themes: text 14.75:1 at rest, 11.44:1 on the hover and focus fill; placeholder 6.11 and 4.74 |
| P1-2 muted text on dark panels | **Fixed** | CodeBlock label and copy icon `#a7a4a1` on `#1c1714` = 7.16:1; `AppTopbar.css:50` uses the same colour |
| P1-3 host `@layer` focus rings removed | **Fixed** | `tokens.css:2782`, `:2791` use `revert-layer`. Layered host page in classic, infinia-light and dark: ring, host shadow and press scale survive. In Atlas the theme's halo replaces a host shadow ring; see P3 below. The same fallback in `ucs-field.css:34`, `:46` was read, not separately reproduced |
| P2-1 selected + hovered List row | **Fixed** | Fill stays `#e5e4e3` / `#3c3733` on hover |
| P3 disabled Select, DatePicker | **Fixed** | Opacity 1; text `#8f8c88` light, `#7b756e` dark, same as Input |

## Decisions
- [PASS] A4, **D1 field border**: 10 field types plus ChatComposer, 1px in every state measured. Light 3.09:1 on the fill, 3.26 on the page, 3.96 on hover. Dark 3.33, 3.90, 3.51. The nine field types whose focus was measured keep their size; OtpBox focus was not triggered by the script.
- [PASS] A4, **D2 as built**: selected List row has a check mark (5.90:1 light, 6.32:1 dark), space reserved on every selectable row. Selected Card has a 1px brand border in all three variants (6.93:1 light, 4.63:1 dark on its fill) and keeps its size. Both also show in forced colours.
- [PASS] **D3**: soft buttons stay visible on hovered List and Table rows (`#e5e4e3` on `#f0efed`, `#3c3733` on `#2a2522`).

## Open points from handoff 20d
- [FAIL] A4 / 1.4.11, **Table row selected without a checkbox: defect caused by the Atlas themes.** `tokens.css:1942` removes the 3px edge older themes keep (`Table.css:733`), leaving a fill of 1.24:1 light, 1.51:1 dark. `aria-selected` is set. The ledger records the user's decision: check mark, row **21e**. [component-author]
- **Selected Card with focus in forced colours: pre-existing, P3.** `Card.css:153-163` replaces the selected outline with the focus outline, so a focused selected card and a focused unselected card look the same. The rules are identical at HEAD and I saw the same in infinia-light. `aria-pressed` is set and the cue returns when focus leaves. Does not block.

## Ranked fix list
1. **P2, row 21e** [component-author] Check mark on selected Table rows.
2. **P3, optional** [component-author] `Card.css:159`: keep a selected cue while focused in forced colours, for example a thicker border.
3. **P3, optional** [component-author] In Atlas a host control whose only focus cue is a `@layer` box-shadow gets the 15% halo instead (`tokens.css:2791`). Mention in the theme docs that hosts should keep an `outline`.

---

# Iteration 3/3 (2026-12-23)

**Overall: PASS.** Accessibility PASS, Security PASS, Responsiveness PASS. Nothing left blocks release.
Scope: what changed since iteration 2 (handoff 20e). vitest 3485/3485 in 106 files, tsc exit 0.

## Accessibility: PASS
- [PASS] A4 / 1.4.11, **Table selected rows (row 21e)**: check mark in both table APIs, `Table.css:752` onward. `#414ca5` on `#e5e4e3` = 5.90:1 light, `#afbaff` on `#3c3733` = 6.32:1 dark. Selecting another row moved no cell in either API. Tables with a checkbox in the row show no second mark. Visible in forced colours.
- [PASS] A10, `parts/TableRow.tsx:45`: rows selected through `selectedRowKeys` without checkboxes now have `aria-selected` true or false, in every theme. Tables without selection have none.
- [PASS] A3, **Card in forced colours**, `Card.css:166`: a focused selected card has a double outline, a focused unselected card a single one. Checked in atlas-light, atlas-dark, classic and infinia-dark.
- [PASS] Theme-doc note on host focus rings: `docs/design-system/THEMES.md:154`, matches the measured behaviour.
- axe on the four selection stories in 3 themes: only `scrollable-region-focusable` on the sticky story, also in classic and already listed as not from this work.

## Security: PASS
- [PASS] B1 to B7: static CSS and one enum prop. No new dependency.

## Responsiveness: PASS
- [PASS] C1, C3: 36 renders (4 stories, 3 themes, 375 / 768 / 1440), 0 page overflow.

## Older themes
All 40 Table, DataTable and Card stories that exist at HEAD, 10 themes plus 3 nested pairs, 4 states, about 199,000 element snapshots: no visible change. Differences were port numbers in icon URLs and widths under 0.1px.

## Open points of handoff 20e
| # | Point | Verdict |
|---|---|---|
| 1 | Custom padding on the first cell | **Acceptable to release, P3.** The effect is stronger than "can touch": at 16px padding the mark lies fully over the first letters, at 24px it covers 8px, from 32px it is clear. It needs an app's own padding on a selected row's first cell, no library or example table does that, and Atlas is new, so no existing screen breaks. Two ways out exist: add `var(--ucs-cell-check-space, 0px)`, or `selectionIndicator="none"` |
| 2 | Grouped header with a rowspan in the first column | **Acceptable to release, P3.** Reproduced: the first cell of the second header row starts 32px further in. Cosmetic; nothing is hidden and the header association is unaffected |
| 3 | `theme="dark"` with stripes: selected even row loses its fill | **Pre-existing, does not block, P3.** `Table.css:55` and `:63` are identical at HEAD; reproduced in classic and Atlas. In Atlas the check mark still shows the selection |

## Ranked fix list (all optional)
1. **P3** [component-author] Point 1: repeat the padding rule in `THEMES.md`, where people switching to Atlas will look. Better later: a mark that does not depend on the cell's padding.
2. **P3** [component-author] Point 3: exclude selected rows from the stripe rule at `Table.css:55`.
3. **P3** [component-author] Point 2: reserve the space only in header cells that really are in the first column.

## Not verified
Safari, Firefox, screen readers, touch devices, real Windows High Contrast; body rows with a rowspan in the first column.
