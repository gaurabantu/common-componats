# Handoff: orchestrator -> component-author (row 20b, follows 20a)

- **Task:** Ship `atlas-dark` (label "Atlas dark", family "Atlas", mode dark) using the palette the user approved on 2026-12-22.
- **Status:** Ready. Start when the atlas-light implementation is complete; same agent, same working tree.

## Objective
`<html data-theme="atlas-dark">` has the same type, radius, sizes, focus geometry and motion as atlas-light, with the approved dark colours. All existing themes and atlas-light stay unchanged by this step.

## Output format
- Source changes plus handoff `_fleet/handoffs/19a-component-author-to-compliance-reviewer.md` (template). Write 18a as well, as its brief asks.

## Sources and tools
- Approved values: `docs/design-system/ATLAS_DARK_DRAFT.md` (table, shadows, backdrop). Everything in brief 18 not contradicted here still applies.

## Decisions already made
1. Primary fill `#5560B9`, hover/pressed `#414CA5`, border `#7D88E1`; page `#100D0A`.
2. This supersedes brief 18 decisions 7 and 8: register `pair` both ways (atlas-light <-> atlas-dark), so ThemeToggle switches between them.
3. Tertiary text must not sit on selected rows (3.51:1): use secondary there.
4. Share the mode-independent tokens (type, radius, sizes, motion) in one block for both Atlas themes, like the Infinia shared block.
5. Filled primary/danger/checked controls take label/check colour `#FCFCFA`. Toast and tooltip use the raised `#3C3733`.
6. Any role the table does not cover: choose an existing Atlas palette step, meet AA, and list it in the handoff.

## Work
- Everywhere atlas-light is registered, plus every theme-name-specific dark rule and list: `Table.css`, `Form.css`, `portal.css`, `src/portal/pages/DashboardPage.tsx` DARK set, `storybookChromeBase` and manager palettes, `darkThemeFills.test.ts`, Figma export. Grep for `infinia-dark` and `[data-theme="dark"]` to find them all.
- Update `ATLAS_DARK_DRAFT.md` status line to approved 2026-12-22 and shipped in `tokens.css`; leave the values.

## Boundaries
- Same as brief 18 (no build, bump, pack, commit).

## Context digest
- Figma has no dark design; the palette is our proposal, approved by the user.

## Failed approaches
- None.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| docs/design-system/ATLAS_DARK_DRAFT.md | approved palette | final |

## Acceptance criteria
- Same as brief 18 for atlas-dark, incl. browser table and screenshots in `_fleet/evidence/19a/`; toggle and `system` pairing tested; nested atlas-light inside atlas-dark (and reverse) leaks nothing.

## Open questions
- None blocking.
