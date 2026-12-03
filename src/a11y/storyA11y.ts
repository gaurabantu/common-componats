/**
 * Story-wide accessibility helpers (Sprint 8 Slice H).
 *
 * `runStoryA11y(root)` = axe-core (WCAG 2.0/2.1/2.2 A + AA + best-practice rules) plus generic DOM
 * checks that axe either does not run in jsdom or does not cover the way AGENTS.md /
 * _fleet/QUALITY_CHECKLIST.md section A states them. Every finding is reduced to a rule id plus the
 * offending elements, so the story harness can compare against `EXPECTED_FAILURES`.
 */
import axe from "axe-core";
import { computeAccessibleName } from "dom-accessibility-api";

export type A11yFinding = { rule: string; impact?: string | null; help: string; nodes: string[] };

/**
 * Globally disabled axe rules — jsdom limits / story-canvas artefacts only. Never add a rule here to
 * hide a component bug; use a per-story `EXPECTED_FAILURES` entry instead.
 * - color-contrast: jsdom has no layout/computed colours (canvas is unstyled; CSS is not loaded in
 *   vitest). Contrast is covered by the browser sweeps (ThemeShowcase / Storybook a11y panel).
 * - region: a story renders a fragment, not a page; landmarks are the consuming app's job.
 * - landmark-one-main / page-has-heading-one / bypass: page-level rules, same reason as `region`.
 */
export const AXE_DISABLED_RULES = ["color-contrast", "region", "landmark-one-main", "page-has-heading-one", "bypass"] as const;

/** QUALITY_CHECKLIST A10/A5: every interactive element exposes an accessible name. */
const INTERACTIVE_SELECTOR = [
  "button",
  "a[href]",
  "input:not([type=hidden])",
  "select",
  "textarea",
  ...["button", "tab", "menuitem", "menuitemcheckbox", "menuitemradio", "switch", "checkbox", "radio", "combobox", "slider", "option", "spinbutton"].map(
    (r) => `[role=${r}]`,
  ),
].join(",");

const FOCUSABLE_SELECTOR = "a[href],button,input:not([type=hidden]),select,textarea,[tabindex],[contenteditable=true],summary,iframe";

function describeNode(el: Element): string {
  const html = el.outerHTML.replace(/\s+/g, " ");
  return html.length > 160 ? `${html.slice(0, 157)}...` : html;
}

/** Elements removed from the accessibility tree (no CSS in jsdom, so inline/hidden/aria-hidden/inert only). */
function isHiddenFromAT(el: Element): boolean {
  for (let n: Element | null = el; n; n = n.parentElement) {
    if (n.hasAttribute("hidden") || n.getAttribute("aria-hidden") === "true" || n.hasAttribute("inert")) return true;
    const style = (n as HTMLElement).style;
    if (style && (style.display === "none" || style.visibility === "hidden")) return true;
  }
  return false;
}

function isDisabledFocusable(el: Element): boolean {
  return (el as HTMLButtonElement).disabled === true || el.getAttribute("tabindex") === "-1";
}

export function genericChecks(root: Element): A11yFinding[] {
  const findings: A11yFinding[] = [];
  const push = (rule: string, help: string, nodes: Element[]) => {
    if (nodes.length) findings.push({ rule, help, impact: "serious", nodes: nodes.map(describeNode) });
  };

  // 1. interactive elements have an accessible name (WCAG 4.1.2 Name, Role, Value)
  const unnamed = Array.from(root.querySelectorAll(INTERACTIVE_SELECTOR)).filter(
    (el) => !isHiddenFromAT(el) && computeAccessibleName(el).trim() === "",
  );
  push("h/interactive-name", "Interactive element has no accessible name (WCAG 4.1.2)", unnamed);

  // 2. no positive tabindex (QUALITY_CHECKLIST A3, WCAG 2.4.3 Focus Order)
  const positive = Array.from(root.querySelectorAll("[tabindex]")).filter((el) => Number(el.getAttribute("tabindex")) > 0);
  push("h/positive-tabindex", "Positive tabindex breaks focus order (WCAG 2.4.3)", positive);

  // 3. ids unique (WCAG 4.1.1 legacy; broken aria-labelledby/for references in practice)
  const seen = new Map<string, Element[]>();
  root.querySelectorAll("[id]").forEach((el) => {
    const id = el.id;
    if (!id) return;
    seen.set(id, [...(seen.get(id) ?? []), el]);
  });
  push("h/duplicate-id", "Duplicate id in one story (breaks label/aria references)", [...seen.values()].filter((l) => l.length > 1).flat());

  // 4. images have alt (WCAG 1.1.1)
  const imgs = Array.from(root.querySelectorAll("img:not([alt]), [role=img]")).filter((el) => {
    if (isHiddenFromAT(el)) return false;
    if (el.tagName === "IMG") return true;
    return computeAccessibleName(el).trim() === "";
  });
  push("h/img-alt", "Image without alt / accessible name (WCAG 1.1.1)", imgs);

  // 5. aria-hidden subtree must not contain focusable content (WCAG 4.1.2 / 1.3.1)
  const hiddenFocusable = Array.from(root.querySelectorAll("[aria-hidden=true]")).flatMap((h) =>
    [h, ...Array.from(h.querySelectorAll(FOCUSABLE_SELECTOR))].filter(
      (el) => el.matches(FOCUSABLE_SELECTOR) && !isDisabledFocusable(el) && !el.closest("[inert]"),
    ),
  );
  push("h/aria-hidden-focusable", "Focusable element inside aria-hidden (WCAG 4.1.2)", hiddenFocusable);

  return findings;
}

export async function runAxe(root: Element): Promise<A11yFinding[]> {
  const rules = Object.fromEntries(AXE_DISABLED_RULES.map((r) => [r, { enabled: false }]));
  const res = await axe.run(root, { rules, resultTypes: ["violations"] });
  return res.violations.map((v) => ({
    rule: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.map((n) => `${n.target.join(" ")} :: ${n.html.replace(/\s+/g, " ").slice(0, 160)}`),
  }));
}

export async function runStoryA11y(root: Element): Promise<A11yFinding[]> {
  return [...(await runAxe(root)), ...genericChecks(root)];
}

/** Compact "rule: nodes" lines for assertion diffs. */
export function formatFindings(findings: A11yFinding[]): string[] {
  return findings.map((f) => `${f.rule} (${f.impact ?? "?"}): ${f.nodes.slice(0, 3).join(" | ")}${f.nodes.length > 3 ? ` (+${f.nodes.length - 3})` : ""}`);
}
