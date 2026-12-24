# Handoff: orchestrator -> component-author (rows 21a, 21b, 21c)

- **Task:** Close the library-side gaps in `docs/design-system/ATLAS_GAPS.md` as GENERAL library features (user, 2026-12-22: "this [is] general, not only specific [to] atlas, but we should cover Atlas also; if anything is missing add it, if needed then add in props").
- **Status:** 21a and 21b ready now. 21c only after `_fleet/VERDICT-atlas-light.md` exists and the orchestrator starts it.

## Objective
Each gap becomes a brand-neutral component or an opt-in prop usable in all 12 themes. No "Atlas" in any API name, class, or copy default. Existing defaults and rendering unchanged. The Atlas themes produce the Figma look through tokens.

## Output format
- Source in the listed dirs, canonical file pattern (types, config, index, css, stories, test). Handoffs `_fleet/handoffs/20{a|b|c}-component-author-to-compliance-reviewer.md` from the template.
- 21a and 21b: do NOT edit `src/index.tsx`, `tokens.css`, or any existing component. List exact barrel lines and wanted tokens (name, default for all themes, Atlas light/dark value) in the handoff; the component CSS must use `var(--token, <existing-token fallback>)` so it looks right before they are wired.

## Sources and tools
- `AGENTS.md`, `_fleet/QUALITY_CHECKLIST.md`, `component-authoring` skill; brief 18 for Atlas palette, type, radius, motion.
- Storybook is running on 6006 (user's; do not stop). Import the component directly in stories until the barrel is wired.

## Slice 21a: chat building blocks (new dirs `molecules/ChatComposer`, `molecules/ChatMessage`, `molecules/AttachmentCard`)
- **ChatComposer**: controlled/uncontrolled multi-line input that grows to a max height; slots for attachments (above text), leading actions and trailing actions (one control row); `onSend`, `running` + `onStop` (Send becomes Stop), Send disabled until text or `hasAttachments`; Enter sends, Shift+Enter new line, IME composition must not send; optional `onStopRequest` on Escape while running; labels as props. Figma: raised white surface, 0.5px Mist80 stroke, r24, p24, soft shadow 0 2px 8px Mist60; no motion on typing/sending.
- **ChatMessage**: `from="user" | "assistant"`; user = bubble right aligned, Mist60, r16, max 70%; assistant = no bubble, full width; `actions` slot (hover and focus-within reveal for older messages, always for `latest`, always on touch); `children` for cards; `streaming` exposes a sensible live-region strategy without announcing every token.
- **AttachmentCard**: `kind="spreadsheet" | "pdf" | "document" | "presentation" | "html" | "image" | "other"`, `layout="row" | "compact"`, image `size="sm" | "md" | "lg"` (66/120/200); name, meta, `onRemove` (hover/focus/touch), `onClick`/`href` (sanitised by the existing helper). Row: Mist40, 1px Mist80, r12, p12, gap 8, tile 40 r8. Compact 165 wide, two-line name, extension badge. Tile colours (white label, 4.5:1 or better): spreadsheet #008656, pdf #A3302A, document #2A58A3, presentation #A35E2A, html #227D9D as tokens `--color-file-*`.

## Slice 21b: progress and presence (new dirs `molecules/RunSteps`, `molecules/Presence`)
- **RunSteps**: summary line ("Working on it · 2 of 4" built from label props) + steps with `status="pending" | "running" | "done" | "failed"`, optional percent and detail; collapsible (auto-collapse when finished is opt-in); slot for an approval banner; polite, throttled announcements of status changes only. State never by colour alone. Look: done check + success text; running spinner; pending dashed outline + tertiary (use secondary where AA requires); failed danger icon + message.
- **Presence**: exports `PresenceCursor` (name flag + 2px caret, colour prop with readable-label guarantee, idle fade opt-in, reduced motion), `SectionLock` (pill: who asked, spinner), `ChangeMarker` (gutter marker + shaded block, "mark reviewed" action). Decorative cursors must not spam assistive tech.

## Slice 21c: props on existing components (AFTER the review verdict)
| Gap | Change |
|---|---|
| B4, B5 | Modal: `width?: number \| string` overriding the size width, viewport-capped |
| B6 | Drawer: `width?` likewise; plus docked, non-overlay side panel beside content (e.g. `SidePanel` or `Drawer docked`): content shrinks, no backdrop or trap, falls back to overlay on narrow screens |
| B10 | IconBox: numeric size support (40, 48) |
| B11 | Tabs line variant: hover fill via a theme hook, none in Atlas |
| B12 | AppSidebar: `chevronPosition?: "start" \| "end"` |
| B13 | AppSidebar nav item `actions?` (menu): sibling button, never nested interactive; visible on hover, focus-within and touch |
| B14 | AppSidebar: branch with `children: []` renders as an empty group, optional `emptyLabel` |
| B15 | EmptyState: `variant?: "plain" \| "outlined"` (dashed) |
| C2, C3 | Soft Button and neutral Badge on a hovered/selected List or Table row stay distinguishable (theme-hooked; older themes unchanged) |
| C4 | List/Table: selected + hover keeps the selected fill (theme-hooked; older themes unchanged) |
| A6, A7, A8 | Tokens for all themes: `--color-bg-raised`, `--color-avatar-1..8` (AA in every theme), `--color-bg-changed`, `--color-file-*` |
| E2 | Figma export: additional per-mode files for Figma's native import (px numbers, seconds, resolved `$type` on every token, sRGB colour objects per DTCG 2025.10); existing files unchanged |
| C1 | **User decision 2026-12-22: thin border on fields.** Atlas themes only, via the existing field tokens: 1px at rest, light `#8F8C88` (3.26 on page, 3.09 on fill), dark `#7B756E` (3.90 on card, 3.33 on fill). Applies to every field-type control (Input, TextArea, InputSearch, Select, Combobox, NumberInput, DatePicker, TimePicker, TagInput, OtpBox). Focus, error and disabled looks stay; no layout shift between states; explicit `variant="borderless"` / `"filled"` props still win. Light hover fill gives 2.91:1, so darken the border on hover to stay at 3:1 or better |
| 21a/b | Wire barrel lines and tokens from those handoffs; inventory docs; portal catalogue if it lists components |

## Boundaries
- No new npm dependency of any kind. **Do not add an icon package** (user decision 2026-12-22, reversing an earlier yes); icons stay props/slots with the existing inline defaults. No version bump, build, pack, commit.
- Not in scope: A9 icon set, Figma-file items (D*), hosting (E3).

## Context digest
- A compliance review of the Atlas themes runs in this working tree during 21a/21b; stay inside your new dirs.

## Failed approaches
- Consumer CSS overrides are rejected by the user's rule: library components and props only.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| `docs/design-system/ATLAS_GAPS.md` | gap list with ids | final |

## Acceptance criteria
- Stories for every state, unit tests incl. keyboard and axe; own tests green, tsc 0; browser check in classic, dark, infinia-light, atlas-light and atlas-dark at 375/768/1440; checklist A/B/C with contrast numbers.

## Open questions
- None blocking; record naming decisions.

## Addendum: start 21c, review fixes first (2026-12-22)
Order of work for 21c:
1. All P1 and P2 fixes in `_fleet/VERDICT-atlas-light.md` (P1-1, P1-2, P1-3 incl. every place with the same pattern, P2-1), each with a regression test. P3s if cheap.
2. The table of props, tokens, field border (verdict D1 is decided: border) and export.
3. Verdict D3: keep row C2, theme-hooked, so the soft button stays visible on a hovered row in Atlas.
4. Verdict D2 (stronger cue for selected List row / Card) is waiting for the user: do not change it yet.
5. Wire 21a/21b last, when `20a-…` and `20b-…` handoffs exist. If they do not yet, finish the rest, say so, and stop.
Update 18a/19a only where a fix changes what they claim; put everything else in 20c.

## Addendum: wiring inputs ready (2026-12-22)
- `20a-…` and `20b-…` are both written, so 21c does the wiring in step 5 (barrel, tokens, portal gallery, `portal-stats.json`, inventory docs).
- Add all `--color-file-*` tokens together, including `--color-file-fg`.
- ChatComposer border in Atlas: the user's thin-border decision covers it as a text field. Use the field border colours (`#8F8C88` light, `#7B756E` dark, 1px) instead of Figma's 0.5px `#E5E4E3`. Other themes: use each theme's own field border token.
- Proposed values to use until the user says otherwise: image tile `#6B4FA3`, other tile `#5E5E5E`, dark `--color-bg-raised` `#1C1714`, dark `--color-bg-changed` `#2A2522`.

## Addendum: row 21d, selected-item cues (user decision on verdict D2, 2026-12-23)
- **List row, `selected`:** in both Atlas themes show a small check mark at the trailing edge in the brand colour (`#414CA5` light, `#AFBAFF` dark), at least 3:1 on the selected and selected+hover fills. Neutral fill stays, no accent bar. Decorative (state is already exposed to assistive tech; verify that it is), visible in forced-colors, no layout shift when selection toggles, must not collide with trailing actions.
- **Card, `selected`:** 1px brand border in both Atlas themes (`#414CA5` light, `#919CF5` dark), 3:1 or better, no layout shift, distinct from the focus ring.
- Generic mechanism: opt-in prop on List/ListItem for any theme (e.g. `selectionIndicator?: "none" | "check"`; name it to fit the API) plus a theme hook so Atlas turns it on by default; an explicit prop wins. The 10 older themes keep today's rendering.
- AppSidebar nav items and single-line menu/table selection stay as they are (the text weight or existing checks already mark them); if Table selected rows have only the faint fill and no checkbox, report it rather than changing it.
- User also confirmed the provisional colours (8 avatar, image/other file tiles, dark raised and changed surfaces): drop "provisional" wording from docs.
- Update `ATLAS_GAPS.md` and note that Figma's List row and Card need the same change.
- Handoff: `_fleet/handoffs/20d-component-author-to-compliance-reviewer.md`. Same boundaries.

## Addendum: row 21e, Table selected cue (user decision, 2026-12-23)
Start only after the running review has written its verdicts.
- **Table row, `selected`, without a selection checkbox:** in both Atlas themes show the same decorative check mark as List (`#414CA5` light, `#AFBAFF` dark). Rows that already have a checkbox (incl. DataTable selection) get no second mark.
- Same generic mechanism and naming as List: opt-in `selectionIndicator?: "none" | "check"` plus a theme hook; explicit prop wins; 10 older themes unchanged.
- No column width or row height change when selection toggles; valid table markup; works with sticky columns, sideways scroll, trailing row actions, dense size, 375/768/1440 and forced colours. `aria-selected` stays the exposed state.
- Handoff `_fleet/handoffs/20e-component-author-to-compliance-reviewer.md`; update `ATLAS_GAPS.md` incl. the Figma note.

## Addendum: final fix round (2026-12-23), after 20r it2 and 21r it1
1. Row 21e as specified above.
2. `_fleet/VERDICT-gap-closure.md` P2s: `fontWeight` tokens in `native/` as `number`; same token names in both modes of every pair (Infinia light/dark), with tests for both pairs and for allowed types.
3. P3: selected cue on a focused Card in forced colours; theme-doc note about host focus rings.
4. `scripts/export-figma-tokens.mjs`: `--help` prints usage and writes nothing; unknown options exit with an error before writing. Test it with `--out` in a temp folder.
Handoff 20e covers all four.
