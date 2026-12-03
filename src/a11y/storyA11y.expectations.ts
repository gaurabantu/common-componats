/**
 * Known story a11y findings. Each fix MUST delete its entry — the harness fails when a listed rule
 * no longer fires on that story (stale-entry guard), and fails on any rule that is not listed.
 * Rule ids: axe-core ids, or `h/*` for the generic checks in `./storyA11y.ts`.
 *
 * Sprint 8 (2026-12-03): all 10 findings from Slice H (`_fleet/handoffs/13h-…`) were fixed in phase 2
 * (13f1–13f4) and their entries removed — every story must now pass with no exceptions. Add an entry
 * here only for a newly found defect, with its finding id and file:line, never to silence a rule.
 */
export type ExpectedFailure = { rules: string[]; note: string };

export const EXPECTED_FAILURES: Record<string, ExpectedFailure> = {};

/** Stories that cannot render in jsdom (or hang the runner) — reason required (>10 chars). */
export const SKIPPED_STORIES: Record<string, string> = {};
