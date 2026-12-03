import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("../navigation", () => ({
  portalLinkProps: (title: string) => ({ href: `./?path=/docs/${title}`, target: "_top", onClick: () => {} }),
  managerHref: (t: string) => t,
  docsId: (t: string) => t,
  navigateTo: () => {},
}));

import { DashboardPage } from "./DashboardPage";
import { COMPONENT_TOTAL, STATS, buildOpenuiExamples, complianceSummary, componentShareGrouped } from "../components/dashboardData";
import { designSystemLibrary } from "../../entries/openui";
import { COMPLIANCE_REVIEWS, RELEASES, THEMES } from "../data";
import { openuiComponents } from "../../openui/components";
import * as charts from "../../components/charts";

describe("DashboardPage", () => {
  it("hero: title, chips and the primary CTA to the Components gallery", () => {
    render(<DashboardPage />);
    expect(screen.getByRole("heading", { level: 2, name: "Infinia Design System" })).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Library facts" })).toHaveTextContent(`${THEMES.length} themes`);
    expect(screen.getByRole("link", { name: /Browse components/ })).toHaveAttribute("href", expect.stringContaining("Overview/Components"));
  });

  it("KPI tiles expose the final values to assistive tech (reduced motion in jsdom)", () => {
    render(<DashboardPage />);
    const kpis = screen.getByRole("region", { name: "Key figures" });
    expect(within(kpis).getByText(String(COMPONENT_TOTAL), { selector: ".pt-sr-only" })).toBeInTheDocument();
    expect(within(kpis).getByText(String(RELEASES.length), { selector: ".pt-sr-only" })).toBeInTheDocument();
    expect(within(kpis).getByText(`/ ${COMPLIANCE_REVIEWS.length}`)).toBeInTheDocument();
    if (STATS.tests) expect(within(kpis).getByText(STATS.tests.passed.toLocaleString("en-US"), { selector: ".pt-sr-only" })).toBeInTheDocument();
  });

  it("every chart is a named figure with a data-table fallback and a source line", () => {
    const { container } = render(<DashboardPage />);
    const figures = container.querySelectorAll("figure.pt-chart");
    expect(figures).toHaveLength(9);
    figures.forEach((f) => {
      expect(f.getAttribute("aria-labelledby")).toBeTruthy();
      expect(f.querySelector("table th[scope='col']")).not.toBeNull();
      expect(f.querySelector("figcaption")?.textContent).toMatch(/^Source:/);
      expect(f.querySelector(".pt-chart__frame")).toHaveAttribute("aria-hidden", "true");
    });
    expect(screen.getByRole("figure", { name: "Compliance by dimension" })).toBeInTheDocument();
    for (const name of [
      "Component share by category",
      "Compliance pass rate by dimension",
      "Component modules by layer",
      "Public exports added per release",
    ]) {
      expect(screen.getByRole("figure", { name })).toBeInTheDocument();
    }
  });

  it("donut groups small categories into Other and says so in the description and table", () => {
    render(<DashboardPage />);
    const fig = screen.getByRole("figure", { name: "Component share by category" });
    const grouped = componentShareGrouped(4);
    const other = grouped.find((r) => r.name === "Other");
    const rows = fig.querySelectorAll("table tbody tr");
    expect(rows).toHaveLength(grouped.length);
    if (other) {
      expect(fig).toHaveTextContent(`grouped as Other (${other.includes})`);
      expect(rows[rows.length - 1]).toHaveTextContent(other.includes);
    }
  });

  it("chart types heading states the computed number of chart exports", () => {
    render(<DashboardPage />);
    const n = Object.keys(charts).filter((k) => /^[A-Z]\w*Chart$/.test(k)).length;
    expect(n).toBe(9);
    expect(screen.getByRole("heading", { level: 2, name: "Chart types" })).toBeInTheDocument();
    expect(screen.getByText(/All 9 chart types ship in ui-common-components\/charts/)).toBeInTheDocument();
  });

  it("benefits region lists each benefit with a computed figure and a source", () => {
    render(<DashboardPage />);
    const region = screen.getByRole("region", { name: "Why teams use it" });
    const items = within(region).getAllByRole("listitem");
    expect(items.length).toBe(STATS.tests ? 6 : 5);
    items.forEach((li) => expect(li).toHaveTextContent(/Source: /));
    const openui = within(region).getByRole("heading", { level: 3, name: "AI-ready with OpenUI" }).closest("li") as HTMLElement;
    expect(within(openui).getByText(String(Object.keys(openuiComponents).length), { selector: ".pt-sr-only" })).toBeInTheDocument();
    const wcag = within(region).getByRole("heading", { level: 3, name: "WCAG 2.2 AA, reviewed" }).closest("li") as HTMLElement;
    expect(wcag).toHaveTextContent(`/ ${COMPLIANCE_REVIEWS.length} reviews`);
    const entries = within(region).getByRole("heading", { level: 3, name: "Tree-shaken entries" }).closest("li") as HTMLElement;
    for (const e of ["/charts", "/shell", "/table", "/openui"]) expect(entries).toHaveTextContent(`ui-common-components${e}`);
    expect(within(region).getByRole("heading", { level: 3, name: "Native SVG charts" }).closest("li")).toHaveTextContent(/Zero chart-library dependencies/);
  });

  it("OpenUI showcase: steps, example tabs with code + live answer, ActionButton reports its message", async () => {
    render(<DashboardPage />);
    const panel = screen.getByRole("region", { name: "AI-ready with OpenUI" });
    const steps = within(panel).getByRole("list", { name: "How it works" });
    expect(within(steps).getAllByRole("listitem")).toHaveLength(3);
    expect(within(steps).getByText("designSystemLibrary.prompt()")).toBeInTheDocument();
    const tabs = within(panel).getAllByRole("tab");
    expect(tabs.map((t) => t.textContent)).toEqual(buildOpenuiExamples().map((e) => e.label));
    const kpis = within(panel).getByRole("region", { name: "Agent answer: KPIs" });
    expect(within(kpis).getByText("Components")).toBeInTheDocument();
    expect(within(kpis).getByText(String(COMPONENT_TOTAL))).toBeInTheDocument();
    expect(kpis.querySelector("svg.ds-chart, .ds-chart")).toBeNull();

    fireEvent.click(within(panel).getByRole("tab", { name: "Follow-ups" }));
    const actions = await within(panel).findByRole("region", { name: "Agent answer: Follow-ups" });
    fireEvent.click(within(actions).getByRole("button", { name: "New components" }));
    expect(within(panel).getByText(/ActionButton sent back: .List the new components with their stories/)).toBeInTheDocument();

    fireEvent.click(within(panel).getByRole("tab", { name: "Status" }));
    const status = await within(panel).findByRole("region", { name: "Agent answer: Status" });
    const { passedAll, reviews } = complianceSummary();
    expect(within(status).getByText(`${passedAll} of ${reviews} compliance reviews passed accessibility, security and responsiveness.`)).toBeInTheDocument();
    expect(within(panel).getByRole("link", { name: /Open the AI\/OpenUI stories/ })).toHaveAttribute("href", expect.stringContaining("AI/OpenUI"));
  });

  it("OpenUI components: grouped overview names every library component; signatures in the developer reference", () => {
    render(<DashboardPage />);
    const names = Object.keys(designSystemLibrary.components);
    const groups = screen.getByRole("list", { name: "What the AI can build with" });
    const text = groups.textContent ?? "";
    for (const n of names) expect(text).toContain(n.replace(/([a-z])([A-Z])/g, "$1 $2"));
    expect(within(groups).getByRole("heading", { level: 4, name: "Charts" })).toBeInTheDocument();
    const ref = screen.getByRole("region", { name: "OpenUI call signatures" });
    const rowHeaders = within(ref).getAllByRole("rowheader").map((h) => h.textContent);
    expect(new Set(rowHeaders)).toEqual(new Set(names));
    expect(within(ref).getByText(/^Stack\(children: Component\[\]\)/)).toBeInTheDocument();
  });

  it("releases timeline lists the latest releases with the current one marked", () => {
    render(<DashboardPage />);
    const section = screen.getByRole("region", { name: "Recent releases" });
    expect(within(section).getAllByRole("listitem")).toHaveLength(Math.min(5, RELEASES.length));
    expect(within(section).getByText("Current")).toBeInTheDocument();
  });

  it("what's new cards link to component stories", () => {
    render(<DashboardPage />);
    const list = screen.getByRole("list", { name: "New components" });
    const links = within(list).getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    links.forEach((a) => expect(a.getAttribute("href")).toMatch(/Design System\//));
  });
});
