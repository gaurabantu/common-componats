import type { Meta, StoryObj } from "@storybook/react";
import React, { useCallback, useEffect, useMemo, useState } from "react";

import Button from "../components/atoms/Button";
import { Renderer, designSystemLibrary } from "../entries/openui";

/**
 * OpenUI Lang answers, as an agent writes them after reading `designSystemLibrary.prompt()`.
 * One statement per line; `root` is the Stack the Renderer draws. Arguments are positional.
 */
const AGENT_ANSWER = [
  "root = Stack([kpis, warn, trends, bridgeCard, tbl, next])",
  "kpis = Grid(3, [nci, cta, ent])",
  'nci = StatCard("NCI", "12,400,000", "AED", "+4.2%", "up", "vs Q2")',
  'cta = StatCard("CTA", "-310,500", "AED", "-1.1%", "down", "vs Q2")',
  'ent = StatCard("Entities consolidated", "18", "", "+2", "up", "new this quarter")',
  'warn = Alert("warning", "2 entities are not translated for Q3. Their balances are excluded from the totals below.", "Translation pending")',
  "trends = Grid(2, [revCard, qualityCard])",
  'revCard = Card([rev], "Revenue vs cost", "Q1–Q4, AED thousands")',
  'rev = AreaChart([{q: "Q1", revenue: 8200, cost: 6100}, {q: "Q2", revenue: 9100, cost: 6600}, {q: "Q3", revenue: 9900, cost: 7000}, {q: "Q4", revenue: 10400, cost: 7300}], "q", [{dataKey: "revenue", name: "Revenue"}, {dataKey: "cost", name: "Cost"}], false, "Revenue and cost by quarter")',
  'qualityCard = Card([quality], "Close quality", "Score out of 100 per dimension")',
  'quality = RadarChart([{dim: "Accuracy", e100: 92, e200: 74}, {dim: "Timeliness", e100: 81, e200: 88}, {dim: "Coverage", e100: 67, e200: 79}, {dim: "Eliminations", e100: 85, e200: 70}, {dim: "Disclosure", e100: 78, e200: 83}], "dim", [{dataKey: "e100", name: "E100"}, {dataKey: "e200", name: "E200"}], "Close quality by entity")',
  'bridgeCard = Card([bridge], "NCI bridge, Q2 → Q3", "AED thousands")',
  'bridge = WaterfallChart([{name: "Opening", value: 11900, isTotal: true}, {name: "Profit share", value: 820}, {name: "Dividends", value: -260}, {name: "FX", value: -60}, {name: "Closing", value: 12400, isTotal: true}], "NCI bridge from Q2 to Q3")',
  'tbl = DataTable("NCI by entity", [{key: "entity", header: "Entity"}, {key: "status", header: "Status"}, {key: "nci", header: "NCI (AED)", align: "right"}], [{entity: "E100", status: "Translated", nci: "8,100,000"}, {entity: "E200", status: "Translated", nci: "4,300,000"}, {entity: "E310", status: "Pending", nci: "—"}])',
  'next = ActionButton("Drill into E100", "Show NCI movements for entity E100 in Q3")',
].join("\n");

const GALLERY: { name: string; answer: string }[] = [
  {
    name: "BarChart",
    answer: [
      'root = Stack([c])',
      'c = Card([b], "Revenue by region")',
      'b = BarChart([{region: "UAE", rev: 4200}, {region: "KSA", rev: 3100}, {region: "Egypt", rev: 1700}], "region", [{dataKey: "rev", name: "Revenue"}])',
    ].join("\n"),
  },
  {
    name: "LineChart",
    answer: [
      'root = Stack([c])',
      'c = Card([l], "Monthly close days")',
      'l = LineChart([{m: "Jan", days: 9}, {m: "Feb", days: 8}, {m: "Mar", days: 7}, {m: "Apr", days: 6}], "m", [{dataKey: "days", name: "Days to close"}])',
    ].join("\n"),
  },
  {
    name: "PieChart",
    answer: [
      'root = Stack([c])',
      'c = Card([p], "Ownership of E200")',
      'p = PieChart([{name: "Group", value: 70}, {name: "Partner A", value: 20}, {name: "Partner B", value: 10}], true)',
    ].join("\n"),
  },
  {
    name: "AreaChart",
    answer: [
      'root = Stack([c])',
      'c = Card([a], "Receivables vs payables (stacked)")',
      'a = AreaChart([{q: "Q1", ar: 1200, ap: 800}, {q: "Q2", ar: 1500, ap: 950}, {q: "Q3", ar: 1400, ap: 1100}], "q", [{dataKey: "ar", name: "AR"}, {dataKey: "ap", name: "AP"}], true, "Receivables and payables by quarter")',
    ].join("\n"),
  },
  {
    name: "RadarChart",
    answer: [
      'root = Stack([c])',
      'c = Card([r], "Control coverage")',
      'r = RadarChart([{area: "Access", v: 90}, {area: "Change", v: 72}, {area: "Backup", v: 84}, {area: "Logging", v: 66}], "area", [{dataKey: "v", name: "Coverage %"}], "Control coverage by area")',
    ].join("\n"),
  },
  {
    name: "WaterfallChart",
    answer: [
      'root = Stack([c])',
      'c = Card([w], "Cash bridge")',
      'w = WaterfallChart([{name: "Opening", value: 5000, isTotal: true}, {name: "Operations", value: 1800}, {name: "Capex", value: -900}, {name: "Financing", value: -400}, {name: "Closing", value: 5500, isTotal: true}], "Cash bridge for the quarter")',
    ].join("\n"),
  },
  {
    name: "ScatterChart",
    answer: [
      'root = Stack([c])',
      'c = Card([s], "Revenue vs margin by entity")',
      's = ScatterChart([{name: "Entities", data: [{x: 4200, y: 18, size: 12, name: "E100"}, {x: 3100, y: 22, size: 8, name: "E200"}, {x: 1700, y: 9, size: 5, name: "E310"}]}], "Revenue (AED k)", "Margin %", "Revenue against margin, bubble size is headcount")',
    ].join("\n"),
  },
];

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

const pageStyle: React.CSSProperties = { maxWidth: "72rem", minWidth: 0 };
const headingStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "var(--text-h2-size)",
  color: "var(--color-text-primary)",
};
const hintStyle: React.CSSProperties = { margin: 0, color: "var(--color-text-secondary)" };

type RendererArgs = { response: string; isStreaming: boolean; onAction?: (event: unknown) => void };

const meta: Meta<RendererArgs> = {
  title: "AI/OpenUI",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: [
          "`ui-common-components/openui` turns the design system into an OpenUI (openui.com) component library, so an AI agent",
          "answers with real KPIs, tables, alerts and charts instead of text. Integration is three lines:",
          "**(1) server** — put `designSystemLibrary.prompt()` in the agent's system prompt (generated locally, no OpenUI Cloud);",
          "**(2) client** — render the streamed text with `Renderer` (snippet below);",
          "**(3) extend** — add an app-specific component with `designSystemLibrary.extend(…)` (snippet below).",
          "Answers use the same tokens and themes as the rest of the library. Charts available: Bar, Line, Pie, Area, Radar, Waterfall, Scatter.",
          // Long JSX lives in a fenced block (scrolls inside itself) — inline code cannot wrap and
          // pushed the docs page 405px wide at 375. No language tag: the docs syntax theme's token
          // colours (#2b91af / #ff0000 on white) fail 4.5:1. No links: docs links fail link-in-text-block.
          "\n\n```\n<Renderer\n  library={designSystemLibrary}\n  response={text}\n  isStreaming={streaming}\n  onAction={onAction}\n/>\n\ndesignSystemLibrary.extend({\n  components: { add: [MyThing] },\n});\n```",
        ].join(" "),
      },
    },
  },
  argTypes: {
    response: { control: "text", description: "OpenUI Lang text written by the model." },
    isStreaming: { control: "boolean", description: "True while the answer is still arriving." },
    onAction: { action: "onAction", description: "Fired when an ActionButton sends a follow-up request." },
  },
  args: { response: AGENT_ANSWER, isStreaming: false },
};
export default meta;

type Story = StoryObj<RendererArgs>;

/** A realistic consolidation answer: KPIs, an Alert, Area + Radar + Waterfall charts, a table and a follow-up action. Edit `response` in Controls. */
export const AgentAnswer: Story = {
  name: "Agent answer",
  render: (args) => (
    <div className="sb-page" style={pageStyle}>
      <Renderer library={designSystemLibrary} response={args.response} isStreaming={args.isStreaming} onAction={args.onAction} />
    </div>
  ),
};

const LINES = AGENT_ANSWER.split("\n");
const STEP_MS = 450;

function StreamingDemo({ onAction }: { onAction?: (event: unknown) => void }) {
  const [reduced] = useState(prefersReducedMotion);
  const [count, setCount] = useState(reduced ? LINES.length : 1);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (reduced) {
      setCount(LINES.length);
      return;
    }
    setCount(1);
    const id = window.setInterval(() => {
      setCount((n) => {
        if (n >= LINES.length) {
          window.clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [run, reduced]);

  const replay = useCallback(() => setRun((r) => r + 1), []);
  const streaming = count < LINES.length;
  const response = useMemo(() => LINES.slice(0, count).join("\n"), [count]);

  return (
    <div className="sb-page" style={{ ...pageStyle, display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
      <div className="sb-inline" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-3)" }}>
        <Button type="button" variant="outlineSecondary" size="sm" onClick={replay}>
          Replay
        </Button>
        <p role="status" aria-live="polite" style={hintStyle}>
          {streaming
            ? `Streaming… ${count} of ${LINES.length} lines`
            : reduced
              ? "Reduced motion: showing the final answer."
              : "Answer complete."}
        </p>
      </div>
      <div aria-busy={streaming}>
        <Renderer library={designSystemLibrary} response={response} isStreaming={streaming} onAction={onAction} />
      </div>
    </div>
  );
}

/** The same answer revealed line by line, as a model streams it. With `prefers-reduced-motion: reduce` the final answer shows at once. */
export const Streaming: Story = {
  render: (args) => <StreamingDemo onAction={args.onAction} />,
  parameters: { controls: { exclude: ["response", "isStreaming"] } },
};

/** One answer per chart type the library exposes to OpenUI. */
export const ChartGallery: Story = {
  name: "Chart gallery",
  parameters: { controls: { exclude: ["response", "isStreaming"] } },
  render: () => (
    <div className="sb-page" style={{ ...pageStyle, display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
      {GALLERY.map((g) => (
        <section key={g.name} aria-labelledby={`openui-gallery-${g.name}`} style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", minWidth: 0 }}>
          <h3 id={`openui-gallery-${g.name}`} style={headingStyle}>
            {g.name}
          </h3>
          <pre
            tabIndex={0}
            aria-label={`${g.name} OpenUI Lang source`}
            style={{
              margin: 0,
              padding: "var(--space-3)",
              overflowX: "auto",
              whiteSpace: "pre",
              fontSize: "var(--text-body-size)",
              background: "var(--color-fill-muted)",
              color: "var(--color-text-primary)",
              border: "var(--border-width-thin) solid var(--color-border-subtle)",
              borderRadius: "var(--radius-md)",
            }}
          >
            {g.answer}
          </pre>
          <Renderer library={designSystemLibrary} response={g.answer} />
        </section>
      ))}
    </div>
  ),
};

/** Exactly what goes into the agent's system prompt: `designSystemLibrary.prompt()`. */
export const SystemPrompt: Story = {
  name: "System prompt",
  parameters: { controls: { exclude: ["response", "isStreaming", "onAction"] } },
  render: () => {
    const prompt = designSystemLibrary.prompt();
    return (
      <div className="sb-page" style={{ ...pageStyle, display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <h2 id="openui-system-prompt" style={headingStyle}>
          System prompt generated by designSystemLibrary.prompt()
        </h2>
        <p style={hintStyle}>
          Generated locally from the component definitions — {prompt.split("\n").length} lines. Put it in the agent's system
          prompt on the server.
        </p>
        <pre
          tabIndex={0}
          aria-labelledby="openui-system-prompt"
          style={{
            margin: 0,
            padding: "var(--space-4)",
            maxHeight: "32rem",
            overflow: "auto",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            fontSize: "var(--text-body-size)",
            background: "var(--color-fill-muted)",
            color: "var(--color-text-primary)",
            border: "var(--border-width-thin) solid var(--color-border-subtle)",
            borderRadius: "var(--radius-md)",
          }}
        >
          {prompt}
        </pre>
      </div>
    );
  },
};

/** Clicking an ActionButton calls `onAction` with the follow-up message — see the Actions panel. */
export const ActionButtonStory: Story = {
  name: "ActionButton",
  parameters: { controls: { exclude: ["isStreaming"] } },
  args: {
    response: [
      "root = Stack([note, actions])",
      'note = Alert("info", "Pick a follow-up. The button text is shown; its message is sent back as the next user request.")',
      "actions = Grid(3, [a1, a2, a3])",
      'a1 = ActionButton("Drill into E100", "Show NCI movements for entity E100 in Q3", "primary")',
      'a2 = ActionButton("Explain the FX line", "Explain the -60k FX movement in the NCI bridge")',
      'a3 = ActionButton("Export table", "Export NCI by entity as CSV", "secondary")',
    ].join("\n"),
  },
  render: (args) => (
    <div className="sb-page" style={pageStyle}>
      <Renderer library={designSystemLibrary} response={args.response} onAction={args.onAction} />
    </div>
  ),
};
