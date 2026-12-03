import {
  Grid
} from "./chunk-G5IZT4H2.mjs";
import {
  DataTable_default
} from "./chunk-EKXKOQCN.mjs";
import "./chunk-GCDX57UX.mjs";
import "./chunk-GVH4K2Z7.mjs";
import "./chunk-DLON4M3W.mjs";
import {
  Badge_default
} from "./chunk-NPBIA77B.mjs";
import {
  StatCard_default
} from "./chunk-XKS352MA.mjs";
import "./chunk-AGZHGVMA.mjs";
import {
  Card_default
} from "./chunk-KTZ2QCMF.mjs";
import {
  PieChart_default
} from "./chunk-6WBO5P5C.mjs";
import {
  RadarChart_default
} from "./chunk-RZGPGIFX.mjs";
import {
  ScatterChart_default
} from "./chunk-7ZKA7GYV.mjs";
import {
  WaterfallChart_default
} from "./chunk-QQS4B26S.mjs";
import {
  AreaChart_default
} from "./chunk-DEBSOKB6.mjs";
import {
  BarChart_default
} from "./chunk-OBIKFXM3.mjs";
import {
  LineChart_default
} from "./chunk-WN25RQL4.mjs";
import "./chunk-L2ZFJ4GZ.mjs";
import "./chunk-XFSVRNJR.mjs";
import "./chunk-3R3T3GO2.mjs";
import "./chunk-X2ZUPQUX.mjs";
import "./chunk-6TRDREND.mjs";
import "./chunk-T2LAONFI.mjs";
import "./chunk-NOE3SQQO.mjs";
import "./chunk-KILC4OUR.mjs";
import "./chunk-SNTFBZEE.mjs";
import "./chunk-NLYKQY6U.mjs";
import "./chunk-3P5PIN4K.mjs";
import "./chunk-KH6ZV3W2.mjs";
import "./chunk-EZBNIZ3O.mjs";
import "./chunk-GJBU4OKB.mjs";
import "./chunk-GKU3FKGN.mjs";
import "./chunk-P7CURWJ4.mjs";
import "./chunk-7Q43KPIX.mjs";
import "./chunk-G5E52JQY.mjs";
import "./chunk-4PQA5JTI.mjs";
import {
  Alert_default
} from "./chunk-JNVGWTXU.mjs";
import "./chunk-E3YWTVAO.mjs";
import {
  Button_default
} from "./chunk-UEQSIVO6.mjs";
import "./chunk-6JJMOGWW.mjs";
import "./chunk-MRHAYWOB.mjs";
import "./chunk-2SUDH5VN.mjs";
import "./chunk-M6JALQW7.mjs";

// src/entries/openui.ts
import { createLibrary } from "@openuidev/react-lang";
import { Renderer } from "@openuidev/react-lang";

// src/openui/components.tsx
import React from "react";
import { z } from "zod/v4";
import { defineComponent, useTriggerAction } from "@openuidev/react-lang";
import { jsx } from "react/jsx-runtime";
var tone = z.enum(["neutral", "primary", "success", "warning", "danger", "info"]);
var cell = z.union([z.string(), z.number(), z.null()]);
var row = z.record(z.string(), cell);
var series = z.array(z.object({ dataKey: z.string(), name: z.string().optional() }));
var numeric = z.union([z.number(), z.string()]);
var StatCard = defineComponent({
  name: "StatCard",
  description: "One KPI figure: label, formatted value, optional change vs a prior period.",
  props: z.object({
    label: z.string(),
    value: z.string(),
    unit: z.string().optional(),
    change: z.string().optional(),
    trend: z.enum(["up", "down", "neutral"]).optional(),
    changeLabel: z.string().optional(),
    description: z.string().optional()
  }),
  component: ({ props }) => /* @__PURE__ */ jsx(
    StatCard_default,
    {
      label: props.label,
      value: props.value,
      unit: props.unit,
      description: props.description,
      delta: props.change ? { value: props.change, trend: props.trend, label: props.changeLabel } : void 0
    }
  )
});
var DataTable = defineComponent({
  name: "DataTable",
  description: "A table of records. columns: key + header (align right for amounts); rows: objects keyed by column key.",
  props: z.object({
    caption: z.string(),
    columns: z.array(
      z.object({ key: z.string(), header: z.string(), align: z.enum(["left", "center", "right"]).optional() })
    ),
    rows: z.array(row)
  }),
  component: ({ props }) => {
    var _a, _b;
    const data = ((_a = props.rows) != null ? _a : []).map((r, i) => ({ ...r, __rowKey: String(i) }));
    const columns = ((_b = props.columns) != null ? _b : []).map((c) => ({ ...c, sortable: true }));
    return /* @__PURE__ */ jsx(DataTable_default, { caption: props.caption, columns, data, rowKey: "__rowKey" });
  }
});
var BarChart = defineComponent({
  name: "BarChart",
  description: "Compare values across categories. data: one object per category; xKey names the category field.",
  props: z.object({
    data: z.array(row),
    xKey: z.string(),
    series,
    horizontal: z.boolean().optional()
  }),
  component: ({ props }) => {
    var _a, _b, _c;
    return /* @__PURE__ */ jsx(
      BarChart_default,
      {
        data: toChartData(props.data),
        xAxisKey: props.xKey,
        series: (_a = props.series) != null ? _a : [],
        layout: props.horizontal ? "horizontal" : "vertical",
        height: 280,
        showLegend: ((_c = (_b = props.series) == null ? void 0 : _b.length) != null ? _c : 0) > 1
      }
    );
  }
});
var LineChart = defineComponent({
  name: "LineChart",
  description: "A trend over time (periods on the x axis). data: one object per period; xKey names the period field.",
  props: z.object({ data: z.array(row), xKey: z.string(), series }),
  component: ({ props }) => {
    var _a, _b, _c;
    return /* @__PURE__ */ jsx(
      LineChart_default,
      {
        data: toChartData(props.data),
        xAxisKey: props.xKey,
        series: (_a = props.series) != null ? _a : [],
        height: 280,
        showLegend: ((_c = (_b = props.series) == null ? void 0 : _b.length) != null ? _c : 0) > 1
      }
    );
  }
});
var PieChart = defineComponent({
  name: "PieChart",
  description: "Share of a whole (few slices). data: name + numeric value per slice.",
  props: z.object({ data: z.array(z.object({ name: z.string(), value: z.number() })), donut: z.boolean().optional() }),
  component: ({ props }) => {
    var _a;
    return (
      // minSize below the library default (280) + legend underneath: fits a half-width card or a phone.
      /* @__PURE__ */ jsx(
        PieChart_default,
        {
          data: (_a = props.data) != null ? _a : [],
          innerRadius: props.donut ? "55%" : 0,
          height: 280,
          minSize: PIE_MIN_SIZE,
          legendPosition: "bottom",
          showLegend: true
        }
      )
    );
  }
});
var AreaChart = defineComponent({
  name: "AreaChart",
  description: "Volume or cumulative trend over time. data: one object per period; xKey names the period field; stacked adds series up.",
  props: z.object({
    data: z.array(row),
    xKey: z.string(),
    series,
    stacked: z.boolean().optional(),
    label: z.string().optional()
  }),
  component: ({ props }) => {
    var _a, _b, _c, _d;
    return /* @__PURE__ */ jsx(
      AreaChart_default,
      {
        data: toChartData(props.data),
        xAxisKey: props.xKey,
        series: (_a = props.series) != null ? _a : [],
        stacked: (_b = props.stacked) != null ? _b : false,
        height: 280,
        showLegend: ((_d = (_c = props.series) == null ? void 0 : _c.length) != null ? _d : 0) > 1,
        ariaLabel: props.label
      }
    );
  }
});
var RadarChart = defineComponent({
  name: "RadarChart",
  description: "Compare a few series across several dimensions (3-8 spokes). data: one object per dimension; angleKey names the dimension field.",
  props: z.object({
    data: z.array(row),
    angleKey: z.string(),
    series,
    label: z.string().optional()
  }),
  component: ({ props }) => {
    var _a, _b, _c;
    return /* @__PURE__ */ jsx(
      RadarChart_default,
      {
        data: toChartData(props.data),
        angleKey: props.angleKey,
        series: (_a = props.series) != null ? _a : [],
        height: 280,
        showLegend: ((_c = (_b = props.series) == null ? void 0 : _b.length) != null ? _c : 0) > 1,
        ariaLabel: props.label
      }
    );
  }
});
var WaterfallChart = defineComponent({
  name: "WaterfallChart",
  description: "A bridge from an opening to a closing figure: signed changes step by step. data: name + value (+/-); isTotal marks a total bar.",
  props: z.object({
    data: z.array(z.object({ name: z.string(), value: numeric, isTotal: z.boolean().optional() })),
    label: z.string().optional()
  }),
  component: ({ props }) => {
    var _a;
    return /* @__PURE__ */ jsx(
      WaterfallChart_default,
      {
        data: ((_a = props.data) != null ? _a : []).map((d) => ({ name: d.name, value: toNumber(d.value), isTotal: d.isTotal })),
        height: 280,
        ariaLabel: props.label
      }
    );
  }
});
var ScatterChart = defineComponent({
  name: "ScatterChart",
  description: "Correlation between two numeric measures. series: name + points {x, y, size?, name?}; size turns it into a bubble chart.",
  props: z.object({
    series: z.array(
      z.object({
        name: z.string(),
        data: z.array(z.object({ x: numeric, y: numeric, size: numeric.optional(), name: z.string().optional() }))
      })
    ),
    xName: z.string().optional(),
    yName: z.string().optional(),
    label: z.string().optional()
  }),
  component: ({ props }) => {
    var _a;
    const seriesData = ((_a = props.series) != null ? _a : []).map((s) => {
      var _a2;
      return {
        name: s.name,
        data: ((_a2 = s.data) != null ? _a2 : []).map((p) => ({
          x: toNumber(p.x),
          y: toNumber(p.y),
          size: p.size == null ? void 0 : toNumber(p.size),
          name: p.name
        })).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
      };
    });
    const bubble = seriesData.some((s) => s.data.some((p) => p.size != null && Number.isFinite(p.size)));
    return /* @__PURE__ */ jsx(
      ScatterChart_default,
      {
        series: seriesData,
        bubble,
        xName: props.xName,
        yName: props.yName,
        xAxisLabel: props.xName,
        yAxisLabel: props.yName,
        height: 280,
        showLegend: seriesData.length > 1,
        ariaLabel: props.label
      }
    );
  }
});
var Alert = defineComponent({
  name: "Alert",
  description: "A short status message: info, success, warning (needs attention) or danger (error / blocked).",
  props: z.object({
    variant: z.enum(["info", "success", "warning", "danger", "neutral"]),
    message: z.string(),
    title: z.string().optional()
  }),
  component: ({ props }) => /* @__PURE__ */ jsx(Alert_default, { variant: props.variant, title: props.title, children: props.message })
});
var Badge = defineComponent({
  name: "Badge",
  description: "A small status label, e.g. Open / Locked / Approved.",
  props: z.object({ text: z.string(), variant: tone.optional() }),
  component: ({ props }) => (
    // Stack/Card are flex columns: keep the badge its own width instead of stretching.
    /* @__PURE__ */ jsx("span", { style: { alignSelf: "flex-start", display: "inline-flex" }, children: /* @__PURE__ */ jsx(Badge_default, { variant: props.variant, children: props.text }) })
  )
});
var ActionButton = defineComponent({
  name: "ActionButton",
  description: "A button that sends `message` back to the assistant as the user's next request (e.g. 'Drill into entity E100').",
  props: z.object({
    label: z.string(),
    message: z.string(),
    variant: z.enum(["primary", "secondary", "outlineSecondary"]).optional()
  }),
  component: function ActionButtonRenderer({ props }) {
    var _a;
    const trigger = useTriggerAction();
    return /* @__PURE__ */ jsx(Button_default, { type: "button", size: "sm", variant: (_a = props.variant) != null ? _a : "outlineSecondary", onClick: () => trigger(props.message), children: props.label });
  }
});
var leaves = [
  StatCard,
  DataTable,
  BarChart,
  LineChart,
  PieChart,
  AreaChart,
  RadarChart,
  WaterfallChart,
  ScatterChart,
  Alert,
  Badge,
  ActionButton
];
var leafRef = z.union(leaves.map((c) => c.ref));
var Card = defineComponent({
  name: "Card",
  description: "A titled panel grouping related content (a KPI set, a table, a chart and its note).",
  props: z.object({ children: z.array(leafRef), title: z.string().optional(), subtitle: z.string().optional() }),
  component: ({ props, renderNode }) => /* @__PURE__ */ jsx(Card_default, { title: props.title, subtitle: props.subtitle, children: /* @__PURE__ */ jsx("div", { style: { display: "flex", flexDirection: "column", gap: "var(--space-3)" }, children: renderChildren(props.children, renderNode) }) })
});
var panelRef = z.union([...leaves.map((c) => c.ref), Card.ref]);
var Grid2 = defineComponent({
  name: "Grid",
  description: "Side-by-side layout: `columns` equal columns (2\u20134), e.g. a row of StatCards.",
  props: z.object({ columns: z.number().int().min(1).max(4), children: z.array(panelRef) }),
  // `columns` is the MAXIMUM: the grid wraps to fewer columns when its own container is narrow
  // (a phone, a side panel, a half-width card) instead of squeezing every item to N columns.
  component: ({ props, renderNode }) => {
    var _a;
    return /* @__PURE__ */ jsx(Grid, { autoFit: true, minItemWidth: gridTrackMin((_a = props.columns) != null ? _a : 2), gap: GRID_GAP, children: renderChildren(props.children, renderNode) });
  }
});
var Stack = defineComponent({
  name: "Stack",
  description: "The answer's root: its children top to bottom.",
  props: z.object({
    children: z.array(z.union([...leaves.map((c) => c.ref), Card.ref, Grid2.ref]))
  }),
  component: ({ props, renderNode }) => /* @__PURE__ */ jsx("div", { style: { display: "flex", flexDirection: "column", gap: "var(--space-4)", minWidth: 0 }, children: renderChildren(props.children, renderNode) })
});
var GRID_GAP = "var(--space-4)";
var GRID_ITEM_MIN = "15rem";
var PIE_MIN_SIZE = 160;
function gridTrackMin(columns) {
  const n = Math.max(1, Math.min(4, Math.round(columns) || 1));
  const cap = n === 1 ? "100%" : `calc((100% - ${n - 1} * ${GRID_GAP}) / ${n})`;
  return `max(min(100%, ${GRID_ITEM_MIN}), ${cap})`;
}
function renderChildren(children, renderNode) {
  if (!Array.isArray(children))
    return renderNode(children);
  return children.map((child, i) => /* @__PURE__ */ jsx(React.Fragment, { children: renderNode(child) }, i));
}
function toNumber(v) {
  return typeof v === "number" ? v : Number(v.replace(/,/g, "").trim() || NaN);
}
function toChartData(rows) {
  return (rows != null ? rows : []).map((r) => {
    const out = {};
    for (const [k, v] of Object.entries(r)) {
      if (v == null)
        continue;
      const n = typeof v === "string" ? Number(v.replace(/,/g, "")) : v;
      out[k] = typeof v === "string" && Number.isNaN(n) ? v : n;
    }
    return out;
  });
}
var openuiComponents = { Stack, Grid: Grid2, Card, ...Object.fromEntries(leaves.map((c) => [c.name, c])) };

// src/entries/openui.ts
var designSystemLibrary = createLibrary({
  id: "ui-common-components",
  root: "Stack",
  components: [
    Stack,
    Grid2,
    Card,
    StatCard,
    DataTable,
    BarChart,
    LineChart,
    PieChart,
    AreaChart,
    RadarChart,
    WaterfallChart,
    ScatterChart,
    Alert,
    Badge,
    ActionButton
  ],
  componentGroups: [
    { name: "Layout", components: ["Stack", "Grid", "Card"], notes: ["Stack is the root. Grid for side-by-side KPIs or charts."] },
    { name: "Figures", components: ["StatCard", "DataTable"] },
    {
      name: "Charts",
      components: ["BarChart", "LineChart", "PieChart", "AreaChart", "RadarChart", "WaterfallChart", "ScatterChart"],
      notes: ["Pass numbers as numbers. Put one chart per Card with a title saying what it shows."]
    },
    { name: "Status & actions", components: ["Alert", "Badge", "ActionButton"] }
  ]
});
export {
  ActionButton,
  Alert,
  AreaChart,
  Badge,
  BarChart,
  Card,
  DataTable,
  Grid2 as Grid,
  LineChart,
  PieChart,
  RadarChart,
  Renderer,
  ScatterChart,
  Stack,
  StatCard,
  WaterfallChart,
  designSystemLibrary,
  openuiComponents
};
//# sourceMappingURL=openui.mjs.map