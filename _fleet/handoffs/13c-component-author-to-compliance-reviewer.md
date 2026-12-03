# Handoff: component-author (Sprint 8 Slice C) -> compliance-reviewer

- **Task:** Add the completed Sprint 5 and Sprint 6 compliance reviews to the portal dashboard's `COMPLIANCE_REVIEWS`, citing real verdict lines.
- **Status:** ready

## Objective
Verify that the two new `COMPLIANCE_REVIEWS` rows (sprint5, sprint6) say exactly what `_fleet/VERDICT-sprint5.md` and `_fleet/VERDICT-sprint6.md` record, and that the citation-parser extension in `complianceSources.test.ts` is still strict.

## Output format
Add a "Sprint 8 Slice C" section to the Sprint 8 verdict file (`_fleet/VERDICT-sprint8.md`). Give PASS/FAIL per dimension in the usual table, plus a "data accuracy" ruling for each new row (rounds, firstRound, final, testsAtFinal) with `file:line` evidence.

## Sources and tools
- Changed: `src/portal/data.ts` (comment above `COMPLIANCE_REVIEWS`, and the rows `sprint5` and `sprint6` at about lines 618-640).
- Changed: `src/portal/components/complianceSources.test.ts:55-71` (parser support for the Sprint 5 format).
- Changed: `src/portal/components/dashboardData.test.ts:91,137-138,250-251`. Only the hard-coded counts changed: 5 → 7, `[5,5,5]` → `[7,7,7]`, `[0,3,4]` → `[0,5,6]`. The rest of that file's diff belongs to Sprint 7 and is not mine.
- Ground truth: `_fleet/VERDICT-sprint5.md:3,21-25,165` and `_fleet/VERDICT-sprint6.md:3,5,20-27,269-277`.
- Commands: `npx vitest run src/portal`, and the full `npx vitest run`.

## Boundaries
- Out of scope: Sprint 7. Its review is still open and it is intentionally not listed.
- Out of scope: `src/a11y/**` (Slice H) and any component source.
- I did not touch `DashboardPage.tsx` (see Open questions).
- No UI, CSS or story was changed, so A/B/C checks only apply to data correctness. There is no new interactive surface.

## Context digest
- **Counting rule (brief):** a review counts only if its verdict file records a final PASS/PASS/PASS. Both files do:
  - sprint5 at `:3` ("Current status (iteration 2…)", all slices PASS / PASS / PASS, "Release gate cleared" at `:4`);
  - sprint6 at `:3` ("iteration 2, FINAL"), confirmed at `:271`.
- **firstRound = iteration 1, where any failing slice means fail for that dimension:**
  - sprint5 iteration 1 table `:23-25`: Slice N Accessibility **FAIL**, everything else PASS → a11y fail / sec pass / resp pass. Slice O was first graded after iteration 1 (`:17` excludes it) and passed.
  - sprint6 iteration 1 table `:22-27`: Slice S Accessibility **FAIL** (Rating 2.5.8). Slice W's "release gate FAIL" is in the Back-compat column (col 4) and is not a dimension → a11y fail / sec pass / resp pass.
- **rounds:** both are 2. sprint5 has "# Iteration 2" at `:163`; sprint6 has "# Iteration 2 … FINAL" at `:269`.
- **testsAtFinal:**
  - sprint5 = **1521** (`:165` "75 files / 1521 tests passing", iteration 2 gate).
  - sprint6 = **1963** (`:277` "**1963 passed / 1 failed (1964)**"). The single failure is the structural git-growth test that the reviewer turned into a release-gate condition (`:328-335`). I recorded the *passed* count, which is what every other row records (`**N passed`). The `data.ts` comment says this explicitly.
  - The sprint6 release gate was a CONDITIONAL PASS. That is a release condition, not a dimension, so the review still counts.
- **Parser changes (`complianceSources.test.ts`), both needed because Sprint 5 words things differently:**
  1. The final-line marker now accepts `**Current status (iteration N` as well as `FINAL`. Before the no-FAIL check, `(was … )` parentheticals are stripped. Sprint 5 `:3` says "N **PASS / PASS / PASS** (was A11y FAIL)", which records history, not the final verdict. Any other FAIL on the final line still fails the test.
  2. The test-count line now accepts `**F files / N tests passing**` as well as `**N passed`.
- **Mutation-checked:** I changed sprint6 `testsAtFinal` to 1964 and cut the sprint5 source to `:3,23-24` (dropping the N FAIL row). Both made `complianceSources.test.ts` fail, then I restored them.
- **Dashboard result:**
  - WCAG 2.2 AA tile goes from **5 of 5** to **7 of 7** reviews.
  - Passed first review (Accessibility / Security / Responsiveness): 0 / 5 / 6 of 7.
  - Passed final review: 7 / 7 / 7.
  - Total review rounds: 14 → 18.
  - The test timeline gains Sprint 5 (1521) and Sprint 6 (1963). It stays monotonic: Today = 2007 from `portal-stats.json`.

## Failed approaches
- Citing sprint6 `:5` ("Iteration-1 status (superseded): … **S FAIL** / PASS / PASS") as the first-round line does not work: `outcomeOn` only parses "Accessibility PASS"-style labels or table rows. I cited the iteration-1 table `:22-27` instead, without changing the parser.
- Citing sprint5 `:3` unchanged failed for two reasons: there is no `FINAL` token, and "(was A11y FAIL)" tripped `\bFAIL\b`. That is why parser change 1 exists.

## Artifacts
| Path | What it is | State |
|------|-----------|-------|
| src/portal/data.ts | `COMPLIANCE_REVIEWS` + sprint5/sprint6 rows; stale "Sprint 5 is still under review" comment replaced | final |
| src/portal/components/complianceSources.test.ts | parser support for Sprint 5 final-line and test-count formats | final |
| src/portal/components/dashboardData.test.ts | hard-coded review counts updated (lines 91, 137-138, 250-251) | final |
| _fleet/LEDGER.md | row 15c | final |

## Acceptance criteria
- `npx vitest run src/portal`: **7 files / 128 tests pass**. complianceSources has 29 tests (was 21).
- Full suite: `npx vitest run --exclude "src/a11y/**"` gives **94 files / 2052 tests passing** (2026-12-03). The brief's baseline was 2039; my change adds 8 complianceSources cases, and the other 5 come from concurrent Sprint 7 work. I excluded `src/a11y/**` because Slice H is still building it. An unexcluded run while their harness was mid-edit hung for more than 18 minutes with no output, so I killed it. This is not a finding against Slice H.
- Every value in the sprint5/sprint6 rows matches the cited verdict lines when read by a human, not only by the parser.

## Open questions
- `src/portal/pages/DashboardPage.tsx:490` still has a hard-coded source caption: "Source: _fleet/VERDICT-portal.md and VERDICT-sprint1…4.md". It should say "sprint1…6", or better, be derived from `COMPLIANCE_REVIEWS`. That file is outside Slice C's ownership and is under review / being edited by Sprint 7, so I left it. **Owner: orchestrator.**
- The sprint6 `testsAtFinal` uses the passed count (1963), not the total (1964). If the reviewer prefers the total, the test regex and the dashboard semantics ("passed") would both need to change. I recommend keeping 1963.
