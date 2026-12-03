import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Renderer } from "@openuidev/react-lang";

import { designSystemLibrary } from "../entries/openui";
import { gridTrackMin, PIE_MIN_SIZE } from "./components";

// A typical agent answer, in OpenUI Lang (what the model writes after reading designSystemLibrary.prompt()).
const ANSWER = [
  "root = Stack([kpis, warn, tbl, more])",
  'kpis = Grid(2, [nci, cta])',
  'nci = StatCard("NCI", "12,400,000", "AED", "+4.2%", "up", "vs Q2")',
  'cta = StatCard("CTA", "-310,500", "AED")',
  'warn = Alert("warning", "2 entities are not translated for Q3.", "Translation pending")',
  'tbl = DataTable("NCI by entity", [{key: "entity", header: "Entity"}, {key: "nci", header: "NCI", align: "right"}], [{entity: "E100", nci: "8,100,000"}, {entity: "E200", nci: "4,300,000"}])',
  'more = ActionButton("Drill into E100", "Show NCI movements for entity E100 in Q3")',
].join("\n");

describe("designSystemLibrary (OpenUI)", () => {
  it("generates a system prompt that lists every design-system component", () => {
    const prompt = designSystemLibrary.prompt();
    for (const name of ["Stack", "Grid", "Card", "StatCard", "DataTable", "BarChart", "LineChart", "PieChart", "AreaChart", "RadarChart", "WaterfallChart", "ScatterChart", "Alert", "Badge", "ActionButton"]) {
      expect(prompt).toContain(`${name}(`);
    }
  });

  it("renders an agent answer with the library components", () => {
    render(<Renderer library={designSystemLibrary} response={ANSWER} />);
    expect(screen.getAllByText("NCI")).toHaveLength(2); // KPI label + table header
    expect(screen.getByText("12,400,000")).toBeTruthy();
    expect(screen.getByText("+4.2%")).toBeTruthy();
    expect(screen.getByText("2 entities are not translated for Q3.")).toBeTruthy();
    expect(screen.getByText("Translation pending")).toBeTruthy();
    expect(screen.getByText("E200")).toBeTruthy();
    expect(screen.getByText("8,100,000")).toBeTruthy();
  });

  it("sends an ActionButton's message back as the next user request", () => {
    const onAction = vi.fn();
    render(<Renderer library={designSystemLibrary} response={ANSWER} onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: "Drill into E100" }));
    expect(onAction).toHaveBeenCalled();
    expect(JSON.stringify(onAction.mock.calls[0][0])).toContain("Show NCI movements for entity E100 in Q3");
  });

  it("accepts quoted object keys and escaped strings (as a server-side generator writes them)", () => {
    const answer = [
      "root = Stack([t])",
      't = DataTable("Rates \\"spot\\"", [{"key": "pair", "header": "Pair"}, {"key": "rate", "header": "Rate", "align": "right"}], [{"pair": "USD/AED", "rate": "3.6725"}])',
    ].join("\n");
    render(<Renderer library={designSystemLibrary} response={answer} />);
    expect(screen.getByText("USD/AED")).toBeTruthy();
    expect(screen.getByText("3.6725")).toBeTruthy();
    expect(screen.getByText('Rates "spot"')).toBeTruthy();
  });

  it("renders a partial answer while it is still streaming", () => {
    const partial = ANSWER.split("\n").slice(0, 3).join("\n");
    render(<Renderer library={designSystemLibrary} response={partial} isStreaming />);
    expect(screen.getByText("12,400,000")).toBeTruthy();
  });

  it("places the four newer chart types in the Charts group of the prompt", () => {
    const prompt = designSystemLibrary.prompt();
    for (const name of ["AreaChart", "RadarChart", "WaterfallChart", "ScatterChart"]) {
      expect(prompt).toContain(name);
    }
    // Positional order the model must follow (OpenUI Lang args are positional).
    expect(prompt).toMatch(/AreaChart\(data[^)]*xKey[^)]*series[^)]*stacked/);
    expect(prompt).toMatch(/WaterfallChart\(data/);
    expect(prompt).toMatch(/ScatterChart\(series/);
  });

  const CHARTS = [
    "root = Stack([area, radar, bridge, scatter])",
    'area = AreaChart([{q: "Q1", ar: "1,200", ap: 800}, {q: "Q2", ar: 1500, ap: "950.5"}], "q", [{dataKey: "ar", name: "AR"}, {dataKey: "ap", name: "AP"}], true, "Receivables and payables by quarter")',
    'radar = RadarChart([{dim: "Accuracy", e100: 90, e200: "70"}, {dim: "Timeliness", e100: 80, e200: 85}, {dim: "Coverage", e100: 60, e200: 75}], "dim", [{dataKey: "e100", name: "E100"}, {dataKey: "e200", name: "E200"}], "Close quality by entity")',
    'bridge = WaterfallChart([{name: "Opening", value: 1000, isTotal: true}, {name: "FX", value: "-120"}, {name: "Profit", value: "2,300"}, {name: "Closing", value: 3180, isTotal: true}], "NCI bridge")',
    'scatter = ScatterChart([{name: "Entities", data: [{x: 10, y: "20", name: "E100"}, {x: "30", y: 15, size: 4}, {x: "n/a", y: 1}]}], "Revenue", "Margin", "Revenue vs margin")',
  ].join("\n");

  it("renders AreaChart, RadarChart, WaterfallChart and ScatterChart as named SVG figures", () => {
    const { container } = render(<Renderer library={designSystemLibrary} response={CHARTS} />);
    for (const name of [
      "Receivables and payables by quarter",
      "Close quality by entity",
      "NCI bridge",
      "Revenue vs margin",
    ]) {
      const fig = screen.getByRole("img", { name });
      expect(fig.tagName.toLowerCase()).toBe("svg");
    }
    expect(container.querySelectorAll("svg[role='img']").length).toBe(4);
  });

  it("coerces numeric strings in the new charts (no NaN reaches the SVG)", () => {
    const { container } = render(<Renderer library={designSystemLibrary} response={CHARTS} />);
    expect(container.innerHTML).not.toMatch(/NaN/);
    // Waterfall labels come from the data names.
    expect(screen.getAllByText("FX").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Profit").length).toBeGreaterThan(0);
  });

  it("each new chart renders on its own without a label (label stays optional)", () => {
    const answers = [
      'root = Stack([c])\nc = AreaChart([{m: "Jan", v: 1}, {m: "Feb", v: 2}], "m", [{dataKey: "v"}])',
      'root = Stack([c])\nc = RadarChart([{d: "A", v: 1}, {d: "B", v: 2}, {d: "C", v: 3}], "d", [{dataKey: "v"}])',
      'root = Stack([c])\nc = WaterfallChart([{name: "Start", value: 5, isTotal: true}, {name: "Up", value: 2}])',
      'root = Stack([c])\nc = ScatterChart([{name: "S", data: [{x: 1, y: 2}, {x: 2, y: 3}]}])',
    ];
    for (const answer of answers) {
      const { container, unmount } = render(<Renderer library={designSystemLibrary} response={answer} />);
      expect(container.querySelector("svg")).not.toBeNull();
      unmount();
    }
  });

  it("keeps the original components' positional order unchanged", () => {
    const prompt = designSystemLibrary.prompt();
    expect(prompt).toMatch(/BarChart\(data[^)]*xKey[^)]*series[^)]*horizontal/);
    expect(prompt).toMatch(/StatCard\(label[^)]*value[^)]*unit[^)]*change[^)]*trend/);
  });
  it("Grid wraps by container width instead of forcing a fixed repeat(N, …)", () => {
    const { container } = render(<Renderer library={designSystemLibrary} response={ANSWER} />);
    const grid = Array.from(container.querySelectorAll<HTMLElement>("div")).find((d) => d.style.display === "grid");
    expect(grid).toBeTruthy();
    const template = grid!.style.gridTemplateColumns;
    expect(template).toMatch(/^repeat\(auto-fit, minmax\(/);
    expect(template).not.toMatch(/^repeat\(\d/);
    // `columns` stays the maximum: each track is at least 1/N of the row.
    expect(gridTrackMin(2)).toBe("max(min(100%, 15rem), calc((100% - 1 * var(--space-4)) / 2))");
    expect(gridTrackMin(1)).toBe("max(min(100%, 15rem), 100%)");
    expect(gridTrackMin(9)).toContain("/ 4)");
  });

  it("PieChart fits a narrow card: small minimum size, legend underneath", () => {
    const answer = 'root = Stack([p])\np = PieChart([{name: "A", value: 3}, {name: "B", value: 1}], true)';
    const { container } = render(<Renderer library={designSystemLibrary} response={answer} />);
    const svg = container.querySelector("svg")!;
    const box = svg.closest<HTMLElement>("div[style*='min-width']")!;
    expect(box.style.minWidth).toBe(`${PIE_MIN_SIZE}px`);
    expect(PIE_MIN_SIZE).toBeLessThan(280);
    expect(container.textContent).toContain("A");
  });
});
