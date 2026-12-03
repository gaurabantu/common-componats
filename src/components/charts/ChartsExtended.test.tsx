import React from "react";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import LineChart from "./LineChart";
import BarChart from "./BarChart";
import AreaChart from "./AreaChart";
import PieChart from "./PieChart";
import ComposedChart from "./ComposedChart";
import WaterfallChart, { computeWaterfallSteps } from "./WaterfallChart";
import RadarChart from "./RadarChart";
import ScatterChart from "./ScatterChart";
import PolarChart from "./PolarChart";
import { symbolPath } from "./chartMarks";
import { buildValueAxis } from "./cartesian";
import { runStoryA11y } from "../../a11y/storyA11y";

const data = [
  { name: "Q1", a: 10, b: 20 },
  { name: "Q2", a: 30, b: 5 },
  { name: "Q3", a: -15, b: 25 },
];

const labelTexts = (c: HTMLElement) =>
  Array.from(c.querySelectorAll(".ds-chart-data-labels text")).map((t) => t.textContent ?? "");
const bars = (c: HTMLElement) => Array.from(c.querySelectorAll<SVGRectElement>('[data-testid="ds-chart-bar"]'));

describe("buildValueAxis domain override", () => {
  it("fixed domain sets ticks inside and clamps out-of-range values", () => {
    const ax = buildValueAxis([0, 250], [100, 0], true, 5, [0, 100]);
    expect(ax.domain).toEqual([0, 100]);
    expect(ax.ticks[0]).toBe(0);
    expect(ax.ticks[ax.ticks.length - 1]).toBe(100);
    expect(ax.scale(250)).toBe(0); // clamped to the top edge
  });

  it("partial domain keeps the auto end nice-rounded", () => {
    const ax = buildValueAxis([3, 97], [100, 0], true, 5, [0, "auto"]);
    expect(ax.domain).toEqual([0, 100]);
  });
});

describe("symbolPath", () => {
  it("draws a distinct path per shape", () => {
    const shapes = ["circle", "square", "diamond", "triangle", "triangleDown", "cross", "star", "wye"] as const;
    const paths = shapes.map((s) => symbolPath(s, 10, 10, 5));
    expect(new Set(paths).size).toBe(shapes.length);
    expect(symbolPath("star", 0, 0, 5).match(/L/g)).toHaveLength(9); // 10 vertices
  });
});

describe("BarChart data labels & options", () => {
  it("showDataLabels renders one label per bar with valueFormatter text", () => {
    const { container } = render(
      <BarChart data={data} series={[{ dataKey: "a" }]} showDataLabels valueFormatter={(v) => `${v}u`} chartAnimation={false} />,
    );
    expect(labelTexts(container)).toEqual(["10u", "30u", "-15u"]);
  });

  it("outside labels sit above positive bars and below negative bars", () => {
    const { container } = render(<BarChart data={data} series={[{ dataKey: "a" }]} showDataLabels chartAnimation={false} />);
    const r = bars(container);
    const t = container.querySelectorAll(".ds-chart-data-labels text");
    expect(Number(t[0].getAttribute("y"))).toBeLessThan(Number(r[0].getAttribute("y")));
    const negBottom = Number(r[2].getAttribute("y")) + Number(r[2].getAttribute("height"));
    expect(Number(t[2].getAttribute("y"))).toBeGreaterThan(negBottom);
  });

  it("per-series dataLabels override the chart option and support formatter + position", () => {
    const { container } = render(
      <BarChart
        data={data}
        series={[
          { dataKey: "a", dataLabels: false },
          { dataKey: "b", dataLabels: { position: "center", formatter: (v, d) => `${d.name}:${v}` } },
        ]}
        showDataLabels
        chartAnimation={false}
      />,
    );
    expect(labelTexts(container)).toEqual(["Q1:20", "Q2:5", "Q3:25"]);
    expect(container.querySelector(".ds-chart-data-labels text")!.getAttribute("dominant-baseline")).toBe("middle");
  });

  it("stacked bars default to centred labels inside each segment", () => {
    const { container } = render(<BarChart data={data} series={[{ dataKey: "a" }, { dataKey: "b" }]} stacked showDataLabels chartAnimation={false} />);
    const r = bars(container);
    const t = container.querySelectorAll(".ds-chart-data-labels text");
    expect(t).toHaveLength(6);
    const cy = Number(r[0].getAttribute("y")) + Number(r[0].getAttribute("height")) / 2;
    expect(Number(t[0].getAttribute("y"))).toBeCloseTo(cy, 5);
  });

  it("horizontal bars put outside labels to the right", () => {
    const { container } = render(
      <BarChart data={data.slice(0, 2)} series={[{ dataKey: "a" }]} orientation="horizontal-bars" showDataLabels chartAnimation={false} />,
    );
    const t = container.querySelector(".ds-chart-data-labels text")!;
    expect(t.getAttribute("text-anchor")).toBe("start");
  });

  it("label colour function colours negatives", () => {
    const { container } = render(
      <BarChart
        data={data}
        series={[{ dataKey: "a" }]}
        showDataLabels={{ color: (v) => (v < 0 ? "var(--color-state-error)" : undefined) }}
        chartAnimation={false}
      />,
    );
    const t = container.querySelectorAll(".ds-chart-data-labels text");
    expect(t[2].getAttribute("fill")).toBe("var(--color-state-error)");
    expect(t[0].getAttribute("fill")).toBe("var(--color-text-secondary)");
  });

  it("missingValues='skip' draws no bar and omits the tooltip row", () => {
    const d = [
      { name: "x", a: 1, b: 2 },
      { name: "y", b: 3 },
    ];
    const { container } = render(
      <BarChart data={d} series={[{ dataKey: "a", name: "A" }, { dataKey: "b", name: "B" }]} missingValues="skip" chartAnimation={false} />,
    );
    expect(bars(container)).toHaveLength(3);
    fireEvent.mouseMove(bars(container)[2], { clientX: 5, clientY: 5 });
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("B");
    expect(tip).not.toHaveTextContent("A");
  });

  it("tooltipFormatter receives the hovered datum", () => {
    const d = [{ stage: "Close", days: 4, date: "2026-12-05" }];
    const { container } = render(
      <BarChart
        data={d}
        xAxisKey="stage"
        series={[{ dataKey: "days" }]}
        tooltipFormatter={(v, _k, datum) => `${v} days (${datum.date})`}
        chartAnimation={false}
      />,
    );
    fireEvent.mouseMove(bars(container)[0], { clientX: 5, clientY: 5 });
    expect(screen.getByRole("tooltip")).toHaveTextContent("4 days (2026-12-05)");
  });

  it("horizontal: yDomain pins the value axis, categoryAxisWidth sets the label band, yAxisLabel titles the bottom axis", () => {
    const { container } = render(
      <BarChart
        data={[{ name: "E1", score: 50 }, { name: "E2", score: 100 }]}
        series={[{ dataKey: "score" }]}
        orientation="horizontal-bars"
        yDomain={[0, 100]}
        showYAxis
        categoryAxisWidth={140}
        yAxisLabel="Score"
        xAxisLabel="Entity"
        width={400}
        height={200}
        chartAnimation={false}
      />,
    );
    const r = bars(container);
    expect(Number(r[0].getAttribute("x"))).toBe(140 + 18); // categoryAxisWidth + title pad
    const ticks = Array.from(container.querySelectorAll(".ds-chart-value-axis text")).map((t) => t.textContent);
    expect(ticks[0]).toBe("0");
    expect(ticks[ticks.length - 1]).toBe("100");
    expect(container.querySelector(".ds-chart-axis-title--bottom")!.textContent).toBe("Score");
    const left = container.querySelector(".ds-chart-axis-title--left")!;
    expect(left.textContent).toBe("Entity");
    expect(left.getAttribute("transform")).toMatch(/^rotate\(-90 /);
  });

  it("showXAxis={false} hides category labels; gridLines='vertical' draws category lines", () => {
    const { container } = render(<BarChart data={data} series={[{ dataKey: "a" }]} showXAxis={false} gridLines="vertical" chartAnimation={false} />);
    expect(container.querySelector(".ds-chart-x-axis")).toBeNull();
    const lines = container.querySelectorAll("g[stroke-dasharray='3 3'] line");
    expect(lines).toHaveLength(3);
    expect(lines[0].getAttribute("x1")).toBe(lines[0].getAttribute("x2"));
  });

  it("ariaLabel gives the svg an accessible name", () => {
    render(<BarChart data={data} series={[{ dataKey: "a" }]} ariaLabel="Revenue by quarter" chartAnimation={false} />);
    expect(screen.getByRole("img", { name: "Revenue by quarter" })).toBeInTheDocument();
  });
});

describe("LineChart additions", () => {
  it("data labels, dot shapes and per-series dot size", () => {
    const { container } = render(
      <LineChart
        data={data}
        series={[{ dataKey: "a", dotShape: "diamond", dotSize: 6, dataLabels: true }]}
        chartAnimation={false}
      />,
    );
    expect(labelTexts(container)).toEqual(["10", "30", "-15"]);
    expect(container.querySelectorAll('[data-shape="diamond"]')).toHaveLength(3);
  });

  it("activeDotSize sizes the hovered dot", () => {
    const { container } = render(<LineChart data={data} series={[{ dataKey: "a" }]} activeDotSize={9} chartAnimation={false} />);
    fireEvent.mouseMove(container.querySelector("svg")!, { clientX: 40, clientY: 50 });
    expect(container.querySelector(".ds-chart-crosshair circle")!.getAttribute("r")).toBe("9");
  });

  it("missing values break the line (or connect with connectNulls) and leave no dot", () => {
    const d = [{ name: "a", v: 1 }, { name: "b", v: 2 }, { name: "c" }, { name: "d", v: 3 }, { name: "e", v: 4 }];
    const gap = render(<LineChart data={d} series={[{ dataKey: "v" }]} missingValues="skip" curve="linear" chartAnimation={false} />);
    const dGap = gap.container.querySelector("path")!.getAttribute("d")!;
    expect(dGap.match(/M/g)).toHaveLength(2);
    expect(gap.container.querySelectorAll("circle")).toHaveLength(4);
    const joined = render(<LineChart data={d} series={[{ dataKey: "v" }]} missingValues="skip" connectNulls curve="linear" chartAnimation={false} />);
    expect(joined.container.querySelector("path")!.getAttribute("d")!.match(/M/g)).toHaveLength(1);
  });

  it("yAxisLabel renders a rotated title on the left", () => {
    const { container } = render(<LineChart data={data} series={[{ dataKey: "a" }]} yAxisLabel="Days" chartAnimation={false} />);
    expect(container.querySelector(".ds-chart-axis-title--left")!.getAttribute("transform")).toMatch(/rotate\(-90/);
  });
});

describe("AreaChart additions", () => {
  it("data labels and dots", () => {
    const { container } = render(<AreaChart data={data} series={[{ dataKey: "b" }]} showDataLabels showDots chartAnimation={false} />);
    expect(labelTexts(container)).toEqual(["20", "5", "25"]);
    expect(container.querySelectorAll(".ds-chart-area-dots path")).toHaveLength(3);
  });

  it("missingValues='skip' leaves a gap and drops the tooltip row", () => {
    const d = [{ name: "a", v: 1, w: 1 }, { name: "b", w: 2 }, { name: "c", v: 3, w: 3 }];
    const { container } = render(
      <AreaChart data={d} series={[{ dataKey: "v", name: "V" }, { dataKey: "w", name: "W" }]} missingValues="skip" curve="linear" chartAnimation={false} />,
    );
    const areaD = container.querySelector("svg path")!.getAttribute("d")!;
    expect(areaD.match(/M/g)).toHaveLength(2);
    fireEvent.mouseMove(container.querySelector("svg")!, { clientX: 200, clientY: 50 });
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("W");
    expect(tip).not.toHaveTextContent("V");
  });
});

describe("ComposedChart additions", () => {
  const cdata = [
    { m: "Jan", actual: 10, forecast: 12, fill: "var(--color-state-warning)" },
    { m: "Feb", forecast: 13 },
  ];

  it("per-bar colours via colorKey / getBarColor", () => {
    const { container } = render(
      <ComposedChart data={cdata} xAxisKey="m" series={[{ type: "bar", dataKey: "forecast" }]} colorKey="fill" chartAnimation={false} />,
    );
    const r = container.querySelectorAll('[data-series-type="bar"]');
    expect(r[0].getAttribute("fill")).toBe("var(--color-state-warning)");
    const g = render(
      <ComposedChart
        data={cdata}
        xAxisKey="m"
        series={[{ type: "bar", dataKey: "forecast" }]}
        getBarColor={(_d, i) => (i === 1 ? "var(--color-state-error)" : undefined)}
        chartAnimation={false}
      />,
    );
    expect(g.container.querySelectorAll('[data-series-type="bar"]')[1].getAttribute("fill")).toBe("var(--color-state-error)");
  });

  it("missing actual: no bar, no tooltip row; labels on bar and line series", () => {
    const { container } = render(
      <ComposedChart
        data={cdata}
        xAxisKey="m"
        series={[
          { type: "bar", dataKey: "actual", name: "Actual" },
          { type: "line", dataKey: "forecast", name: "Forecast" },
        ]}
        missingValues="skip"
        showDataLabels
        chartAnimation={false}
      />,
    );
    expect(container.querySelectorAll('[data-series-type="bar"]')).toHaveLength(1);
    expect(labelTexts(container)).toEqual(["10", "12", "13"]);
    const bands = container.querySelectorAll('g[fill="transparent"] rect');
    fireEvent.mouseMove(bands[1], { clientX: 5, clientY: 5 });
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Forecast");
    expect(tip).not.toHaveTextContent("Actual");
  });
});

describe("PieChart active slice", () => {
  const pie = [
    { name: "A", value: 50 },
    { name: "B", value: 30 },
    { name: "C", value: 20 },
  ];
  const slices = (c: HTMLElement) => Array.from(c.querySelectorAll<SVGPathElement>(".ds-chart-pie-slice"));

  it("activeIndex expands the active slice (controlled)", () => {
    const base = render(<PieChart data={pie} chartAnimation={false} />);
    const act = render(<PieChart data={pie} activeIndex={1} chartAnimation={false} />);
    const s = slices(act.container);
    expect(s[1].getAttribute("data-active")).toBe("true");
    expect(s[0].hasAttribute("data-active")).toBe(false);
    expect(s[1].getAttribute("d")).not.toBe(slices(base.container)[1].getAttribute("d"));
    expect(s[0].getAttribute("d")).toBe(slices(base.container)[0].getAttribute("d"));
  });

  it("activeShape='offset' moves the slice; explode pulls a slice out", () => {
    const base = render(<PieChart data={pie} chartAnimation={false} />);
    const off = render(<PieChart data={pie} activeIndex={0} activeShape="offset" chartAnimation={false} />);
    const ex = render(<PieChart data={[{ ...pie[0], explode: 10 }, pie[1], pie[2]]} chartAnimation={false} />);
    const b = slices(base.container)[0].getAttribute("d");
    expect(slices(off.container)[0].getAttribute("d")).not.toBe(b);
    expect(slices(ex.container)[0].getAttribute("d")).not.toBe(b);
  });

  it("activeOnHover + onActiveIndexChange", () => {
    const onChange = vi.fn();
    const { container } = render(<PieChart data={pie} activeOnHover onActiveIndexChange={onChange} chartAnimation={false} />);
    fireEvent.mouseEnter(slices(container)[2], { clientX: 1, clientY: 1 });
    expect(slices(container)[2].getAttribute("data-active")).toBe("true");
    expect(onChange).toHaveBeenLastCalledWith(2);
    fireEvent.mouseLeave(container.querySelector("svg")!);
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it("onSliceClick makes slices keyboard buttons", () => {
    const onClick = vi.fn();
    render(<PieChart data={pie} onSliceClick={onClick} chartAnimation={false} />);
    const btn = screen.getByRole("button", { name: /B: 30/ });
    fireEvent.keyDown(btn, { key: "Enter" });
    expect(onClick).toHaveBeenCalledWith(pie[1], 1);
  });

  // H-CHART-1 (WCAG 4.1.2): slice buttons must not sit inside role="img" (children of img are presentational).
  it("interactive pie with ariaLabel is a named group, not an img, so slice buttons stay exposed", () => {
    render(<PieChart data={pie} ariaLabel="Groups share" onSliceClick={() => {}} chartAnimation={false} />);
    const group = screen.getByRole("group", { name: "Groups share" });
    expect(group.tagName.toLowerCase()).toBe("svg");
    expect(screen.queryByRole("img", { name: "Groups share" })).toBeNull();
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    for (const b of buttons) {
      expect(group.contains(b)).toBe(true);
      expect(b.closest('[role="img"]')).toBeNull();
      expect(b.getAttribute("tabindex")).toBe("0");
    }
  });

  it("onActiveIndexChange alone also switches the svg to role=group", () => {
    render(<PieChart data={pie} ariaLabel="Share" onActiveIndexChange={() => {}} chartAnimation={false} />);
    expect(screen.getByRole("group", { name: "Share" })).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "Share" })).toBeNull();
  });

  // Sprint 9 slice C (APG button pattern): without onSliceClick, Enter/Space have no action, so
  // slices must not claim role=button. They stay Tab stops (keyboard parity with hover) as named
  // graphics, and focus reports the active index (selection follows focus).
  it("onActiveIndexChange alone: slices are focusable named graphics, not buttons; focus sets the active index", () => {
    const onChange = vi.fn();
    render(
      <PieChart data={pie} ariaLabel="Share" activeOnHover onActiveIndexChange={onChange} chartAnimation={false} />,
    );
    const group = screen.getByRole("group", { name: "Share" });
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    const items = Array.from(group.querySelectorAll<SVGPathElement>(".ds-chart-pie-slice"));
    expect(items).toHaveLength(3);
    for (const it of items) {
      expect(it.getAttribute("role")).toBe("img");
      expect(it.getAttribute("tabindex")).toBe("0");
    }
    const b = screen.getByRole("img", { name: "B: 30 (30.0%)" });
    fireEvent.focus(b);
    expect(onChange).toHaveBeenLastCalledWith(1);
    expect(b.getAttribute("data-active")).toBe("true");
    fireEvent.blur(b);
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it("axe + generic a11y checks are clean for focus-only and clickable interactive pies", async () => {
    const { container, unmount } = render(
      <PieChart data={pie} ariaLabel="Share" onActiveIndexChange={() => {}} chartAnimation={false} />,
    );
    expect(await runStoryA11y(container)).toEqual([]);
    unmount();
    const clickable = render(<PieChart data={pie} ariaLabel="Share" onSliceClick={() => {}} chartAnimation={false} />);
    expect(await runStoryA11y(clickable.container)).toEqual([]);
  });

  it("onSliceClick + onActiveIndexChange keeps slices as buttons and Space activates", () => {
    const onClick = vi.fn();
    const onChange = vi.fn();
    render(<PieChart data={pie} onSliceClick={onClick} onActiveIndexChange={onChange} chartAnimation={false} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    fireEvent.focus(buttons[2]);
    expect(onChange).toHaveBeenLastCalledWith(2);
    fireEvent.keyDown(buttons[2], { key: " " });
    expect(onClick).toHaveBeenCalledWith(pie[2], 2);
  });

  // Sprint 9 slice C: slice focus ring comes from the design-system token, not the browser default.
  it("slice focus ring uses the --color-focus-ring token", () => {
    const css = readFileSync(path.join(__dirname, "PieChart.css"), "utf8");
    const rule = css.match(/\.ds-chart-pie-slice:focus-visible\s*\{([^}]*)\}/);
    expect(rule).not.toBeNull();
    expect(rule![1]).toMatch(/outline:\s*2px solid var\(--color-focus-ring\)/);
    expect(readFileSync(path.join(__dirname, "PieChart.tsx"), "utf8")).toContain('import "./PieChart.css"');
  });

  it("static pie with ariaLabel stays a single role=img with no focusable slices", () => {
    const { container } = render(<PieChart data={pie} ariaLabel="Groups share" chartAnimation={false} />);
    expect(screen.getByRole("img", { name: "Groups share" })).toBeInTheDocument();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(container.querySelectorAll("[tabindex]")).toHaveLength(0);
  });

  it("minSize lets the pie fit a small box", () => {
    const { container } = render(<PieChart data={pie} width={180} height={180} minSize={0} showLegend={false} chartAnimation={false} />);
    const root = container.firstChild as HTMLElement;
    expect(root.style.minWidth).toBe("0px");
    expect(container.querySelector("svg")!.getAttribute("viewBox")).toBe("0 0 180 180");
  });
});

describe("WaterfallChart", () => {
  const wf = [
    { name: "Opening", value: 100, isTotal: true },
    { name: "Sales", value: 40 },
    { name: "Costs", value: -25 },
    { name: "Subtotal", isSubtotal: true },
    { name: "Tax", value: -5 },
    { name: "Skipped" },
    { name: "Closing", isTotal: true },
  ];

  it("computes running totals, computed totals and skips empty deltas", () => {
    const steps = computeWaterfallSteps(wf);
    expect(steps.map((s) => s.kind)).toEqual(["total", "increase", "decrease", "subtotal", "decrease", "total"]);
    expect(steps.map((s) => [s.start, s.end])).toEqual([
      [0, 100],
      [100, 140],
      [140, 115],
      [0, 115],
      [115, 110],
      [0, 110],
    ]);
    expect(steps[5].running).toBe(110);
  });

  it("an explicit total value resets the running total", () => {
    const steps = computeWaterfallSteps([{ name: "a", value: 10 }, { name: "T", value: 50, isTotal: true }, { name: "b", value: 5 }]);
    expect(steps[2].start).toBe(50);
    expect(steps[2].end).toBe(55);
  });

  it("renders bars coloured by kind, with overridable colours and per-bar colour", () => {
    const { container } = render(
      <WaterfallChart
        data={wf}
        decreaseColor="var(--color-state-warning)"
        getBarColor={(st) => (st.label === "Tax" ? "var(--color-accent-sky-10)" : undefined)}
        chartAnimation={false}
      />,
    );
    const r = Array.from(container.querySelectorAll('[data-testid="ds-chart-waterfall-bar"]'));
    expect(r).toHaveLength(6);
    expect(r[1].getAttribute("fill")).toBe("var(--color-state-success)");
    expect(r[2].getAttribute("fill")).toBe("var(--color-state-warning)");
    expect(r[0].getAttribute("fill")).toBe("var(--button-primary-default-bg)");
    expect(r[4].getAttribute("fill")).toBe("var(--color-accent-sky-10)");
    expect(screen.getByText("Subtotal", { selector: ".ds-chart-legend span" })).toBeInTheDocument();
  });

  it("connectors join each bar's end level to the next bar", () => {
    const { container } = render(<WaterfallChart data={wf} connectorDasharray="4 3" chartAnimation={false} />);
    const r = Array.from(container.querySelectorAll('[data-testid="ds-chart-waterfall-bar"]'));
    const c = Array.from(container.querySelectorAll('[data-testid="ds-chart-waterfall-connector"]'));
    expect(c).toHaveLength(5);
    // Sales (increase 100→140): connector at the top of the bar.
    expect(Number(c[1].getAttribute("y1"))).toBeCloseTo(Number(r[1].getAttribute("y")), 5);
    // Costs (decrease 140→115): connector at the bottom of the bar.
    expect(Number(c[2].getAttribute("y1"))).toBeCloseTo(Number(r[2].getAttribute("y")) + Number(r[2].getAttribute("height")), 5);
    expect(container.querySelector(".ds-chart-waterfall-connectors")!.getAttribute("stroke-dasharray")).toBe("4 3");
    const none = render(<WaterfallChart data={wf} showConnectors={false} chartAnimation={false} />);
    expect(none.container.querySelectorAll('[data-testid="ds-chart-waterfall-connector"]')).toHaveLength(0);
  });

  it("data labels with a per-step formatter (parenthesised decreases)", () => {
    const { container } = render(
      <WaterfallChart
        data={wf}
        showDataLabels
        dataLabelFormatter={(st) => (st.kind === "decrease" ? `(${Math.abs(st.value)})` : String(st.value))}
        chartAnimation={false}
      />,
    );
    expect(labelTexts(container)).toEqual(["100", "40", "(25)", "115", "(5)", "110"]);
  });

  it("tooltip shows kind and running total", () => {
    const { container } = render(<WaterfallChart data={wf} chartAnimation={false} />);
    fireEvent.mouseMove(container.querySelectorAll('[data-testid="ds-chart-waterfall-bar"]')[2], { clientX: 5, clientY: 5 });
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Costs");
    expect(tip).toHaveTextContent("Decrease");
    expect(tip).toHaveTextContent("Running total");
    expect(tip).toHaveTextContent("115");
  });

  it("horizontal orientation lists categories on the left", () => {
    const { container } = render(<WaterfallChart data={wf} orientation="horizontal" xAxisLabel="Step" chartAnimation={false} />);
    expect(container.querySelectorAll(".ds-chart-category-axis text")).toHaveLength(6);
    expect(container.querySelector(".ds-chart-axis-title--left")!.textContent).toBe("Step");
  });
});

describe("RadarChart", () => {
  const rdata = [
    { k: "Speed", a: 80, b: 40 },
    { k: "Power", a: 60, b: 90 },
    { k: "Range", a: 70, b: 50 },
    { k: "Cost", a: 30, b: 70 },
  ];

  it("renders one polygon per series with a vertex per category", () => {
    const { container } = render(
      <RadarChart data={rdata} angleKey="k" series={[{ dataKey: "a" }, { dataKey: "b", fillOpacity: 0 }]} chartAnimation={false} />,
    );
    const p = container.querySelectorAll('[data-testid="ds-chart-radar-series"]');
    expect(p).toHaveLength(2);
    expect(p[0].getAttribute("d")!.match(/L/g)).toHaveLength(3);
    expect(p[0].getAttribute("fill-opacity")).toBe("0.25");
    expect(p[1].getAttribute("fill-opacity")).toBe("0");
    expect(Array.from(container.querySelectorAll(".ds-chart-angle-axis text")).map((t) => t.textContent)).toEqual([
      "Speed",
      "Power",
      "Range",
      "Cost",
    ]);
    expect(container.querySelectorAll(".ds-chart-radar-dots path")).toHaveLength(8);
  });

  it("circle grid, radius domain ticks, legend and tooltip", () => {
    const { container } = render(
      <RadarChart
        data={rdata}
        angleKey="k"
        series={[{ dataKey: "a", name: "Model A" }]}
        gridType="circle"
        radiusDomain={[0, 100]}
        radiusTickFormatter={(v) => `${v}%`}
        chartAnimation={false}
      />,
    );
    expect(container.querySelector(".ds-chart-polar-grid")!.getAttribute("data-grid-type")).toBe("circle");
    const ticks = Array.from(container.querySelectorAll(".ds-chart-radius-axis text")).map((t) => t.textContent);
    expect(ticks[ticks.length - 1]).toBe("100%");
    expect(screen.getByText("Model A")).toBeInTheDocument();
    fireEvent.mouseMove(container.querySelector("svg")!, { clientX: 200, clientY: 10 });
    expect(screen.getByRole("tooltip")).toHaveTextContent("Speed");
  });
});

describe("ScatterChart", () => {
  const s1 = [
    { x: 1, y: 2, size: 10, name: "P1" },
    { x: 2, y: 4, size: 40, name: "P2" },
    { x: 3, y: 1, size: 90, name: "P3", color: "var(--color-state-error)" },
  ];

  it("bubble sizes grow with size (area-proportional within sizeRange)", () => {
    const { container } = render(<ScatterChart series={[{ name: "S", data: s1 }]} bubble sizeRange={[10, 40]} chartAnimation={false} />);
    const pts = Array.from(container.querySelectorAll('[data-testid="ds-chart-scatter-point"]'));
    const sizes = pts.map((p) => Number(p.getAttribute("data-size"))).sort((a, b) => a - b);
    expect(sizes[0]).toBeCloseTo(10, 1);
    expect(sizes[2]).toBeCloseTo(40, 1);
    // size 40 is 3/8 of the way through [10, 90] → area-interpolated diameter.
    expect(sizes[1]).toBeCloseTo(Math.sqrt(100 + (1600 - 100) * (30 / 80)), 1);
  });

  it("marker shapes per series / point and per-point colours", () => {
    const { container } = render(
      <ScatterChart
        series={[
          { name: "A", data: s1, shape: "triangle" },
          { name: "B", data: [{ x: 5, y: 5, shape: "star" }], color: "var(--color-state-success)" },
        ]}
        getPointColor={(p) => (p.x === 1 ? "var(--color-state-warning)" : undefined)}
        chartAnimation={false}
      />,
    );
    const pts = Array.from(container.querySelectorAll('[data-testid="ds-chart-scatter-point"]'));
    expect(pts.slice(0, 3).every((p) => p.getAttribute("data-shape") === "triangle")).toBe(true);
    expect(pts[3].getAttribute("data-shape")).toBe("star");
    expect(pts[0].getAttribute("fill")).toBe("var(--color-state-warning)");
    expect(pts[2].getAttribute("fill")).toBe("var(--color-state-error)");
    expect(pts[3].getAttribute("fill")).toBe("var(--color-state-success)");
    expect(container.querySelectorAll(".ds-chart-legend svg path")).toHaveLength(2);
  });

  it("tooltip lists X / Y / Size using axis titles; axis tick formatters apply", () => {
    const { container } = render(
      <ScatterChart
        series={[{ name: "S", data: s1 }]}
        bubble
        xAxisLabel="Revenue"
        yAxisLabel="Margin"
        yTickFormatter={(v) => `${v}%`}
        chartAnimation={false}
      />,
    );
    expect(Array.from(container.querySelectorAll(".ds-chart-y-axis text")).every((t) => t.textContent!.endsWith("%"))).toBe(true);
    fireEvent.mouseEnter(container.querySelectorAll('[data-testid="ds-chart-scatter-point"]')[0], { clientX: 5, clientY: 5 });
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Revenue");
    expect(tip).toHaveTextContent("Margin");
    expect(tip).toHaveTextContent("Size");
  });
});

describe("PolarChart", () => {
  const pdata = [
    { k: "N", a: 10, b: 5, c: "var(--color-state-error)" },
    { k: "E", a: 20, b: 10 },
    { k: "S", a: 15, b: 15 },
  ];
  const series = [{ dataKey: "a" }, { dataKey: "b" }];

  it("polarBar groups series side by side (one sector each) and stacks when asked", () => {
    const g = render(<PolarChart data={pdata} angleKey="k" series={series} variant="polarBar" chartAnimation={false} />);
    expect(g.container.querySelectorAll('[data-testid="ds-chart-polar-bar"]')).toHaveLength(6);
    const st = render(<PolarChart data={pdata} angleKey="k" series={series} variant="polarBar" stacked chartAnimation={false} />);
    const sec = st.container.querySelectorAll('[data-testid="ds-chart-polar-bar"]');
    expect(sec).toHaveLength(6);
    // Stacked outer segment is a ring (two arcs) — grouped sectors start at the centre (one arc).
    expect(sec[1].getAttribute("d")!.match(/A/g)).toHaveLength(2);
    expect(g.container.querySelectorAll('[data-testid="ds-chart-polar-bar"]')[1].getAttribute("d")!.match(/A/g)).toHaveLength(1);
  });

  it("polarBar per-sector colours and data labels", () => {
    const { container } = render(
      <PolarChart data={pdata} angleKey="k" series={[{ dataKey: "a" }]} variant="polarBar" colorKey="c" showDataLabels chartAnimation={false} />,
    );
    const sec = container.querySelectorAll('[data-testid="ds-chart-polar-bar"]');
    expect(sec[0].getAttribute("fill")).toBe("var(--color-state-error)");
    expect(labelTexts(container)).toEqual(["10", "20", "15"]);
  });

  it("polarFill fills, polarLine outlines without dots, polar adds dots — all on a circular grid", () => {
    const fill = render(<PolarChart data={pdata} angleKey="k" series={series} variant="polarFill" chartAnimation={false} />);
    expect(fill.container.querySelector('[data-testid="ds-chart-radar-series"]')!.getAttribute("fill-opacity")).toBe("0.4");
    expect(fill.container.querySelector(".ds-chart-polar-grid")!.getAttribute("data-grid-type")).toBe("circle");
    const line = render(<PolarChart data={pdata} angleKey="k" series={series} variant="polarLine" stroke="var(--color-border-strong)" chartAnimation={false} />);
    const lp = line.container.querySelector('[data-testid="ds-chart-radar-series"]')!;
    expect(lp.getAttribute("fill-opacity")).toBe("0");
    expect(lp.getAttribute("stroke")).toBe("var(--color-border-strong)");
    expect(line.container.querySelectorAll(".ds-chart-radar-dots")).toHaveLength(0);
    const polar = render(<PolarChart data={pdata} angleKey="k" series={series} chartAnimation={false} />);
    expect(polar.container.querySelectorAll(".ds-chart-radar-dots")).toHaveLength(2);
  });

  it("polarBar tooltip on hover", () => {
    const { container } = render(<PolarChart data={pdata} angleKey="k" series={series} variant="polarBar" chartAnimation={false} />);
    fireEvent.mouseMove(container.querySelectorAll('[data-testid="ds-chart-polar-bar"]')[2], { clientX: 5, clientY: 5 });
    expect(screen.getByRole("tooltip")).toHaveTextContent("E");
  });
});
