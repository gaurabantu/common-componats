import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";

import meta, { ActionButtonStory, AgentAnswer, ChartGallery, Streaming, SystemPrompt } from "./OpenUI.stories";
import { designSystemLibrary } from "../entries/openui";

type Args = { response: string; isStreaming: boolean; onAction?: (e: unknown) => void };
type AnyStory = { render?: (args: Args, ctx: unknown) => React.ReactElement; args?: Partial<Args> };

function renderStory(story: AnyStory, extra: Partial<Args> = {}) {
  const args = { ...(meta.args as Args), ...(story.args ?? {}), ...extra } as Args;
  return render(story.render!(args, {}));
}

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: reduce && query.includes("reduce"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("AI/OpenUI stories", () => {
  it("meta is titled AI/OpenUI and documents the 3-line integration", () => {
    expect(meta.title).toBe("AI/OpenUI");
    const doc = (meta.parameters as { docs: { description: { component: string } } }).docs.description.component;
    expect(doc).toContain("designSystemLibrary.prompt()");
    expect(doc).toContain("<Renderer");
    expect(doc).toContain("extend(");
    // Inline code cannot wrap: long snippets must sit in a fenced block (no docs-page overflow at 375).
    const prose = doc.replace(/```[\s\S]*?```/g, "");
    for (const span of prose.match(/`[^`]+`/g) ?? []) expect(span.length).toBeLessThanOrEqual(40);
    expect(doc).toMatch(/```\n<Renderer/);
    expect(doc).not.toMatch(/\]\(https?:/); // no markdown links in the description
  });

  it("Agent answer renders KPIs, the alert, the table and the new Area/Radar/Waterfall charts", () => {
    renderStory(AgentAnswer);
    expect(screen.getByText("12,400,000")).toBeTruthy();
    expect(screen.getByText("Translation pending")).toBeTruthy();
    expect(screen.getByText("E310")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Revenue and cost by quarter" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "Close quality by entity" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "NCI bridge from Q2 to Q3" })).toBeTruthy();
  });

  it("Streaming reveals lines on a timer and Replay restarts it", () => {
    mockReducedMotion(false);
    vi.useFakeTimers();
    renderStory(Streaming);
    expect(screen.getByRole("status").textContent).toMatch(/Streaming… 1 of \d+ lines/);
    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(screen.getByRole("status").textContent).toBe("Answer complete.");
    expect(screen.getByText("12,400,000")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Replay" }));
    expect(screen.getByRole("status").textContent).toMatch(/Streaming… 1 of/);
  });

  it("Streaming shows the final answer at once under prefers-reduced-motion", () => {
    mockReducedMotion(true);
    renderStory(Streaming);
    expect(screen.getByRole("status").textContent).toContain("Reduced motion");
    expect(screen.getByRole("img", { name: "NCI bridge from Q2 to Q3" })).toBeTruthy();
  });

  it("Chart gallery renders one section per chart type with an SVG each", () => {
    const { container } = renderStory(ChartGallery);
    const names = ["BarChart", "LineChart", "PieChart", "AreaChart", "RadarChart", "WaterfallChart", "ScatterChart"];
    for (const name of names) {
      const section = screen.getByRole("region", { name });
      expect(section.querySelector("svg")).not.toBeNull();
    }
    expect(container.innerHTML).not.toMatch(/NaN/);
  });

  it("System prompt shows designSystemLibrary.prompt() in a focusable, labelled <pre>", () => {
    renderStory(SystemPrompt);
    const heading = screen.getByRole("heading", { name: /System prompt/ });
    const pre = document.querySelector("pre")!;
    expect(pre.getAttribute("aria-labelledby")).toBe(heading.id);
    expect(pre.tabIndex).toBe(0);
    expect(pre.textContent).toBe(designSystemLibrary.prompt());
  });

  it("ActionButton story forwards the follow-up message to onAction", () => {
    const onAction = vi.fn();
    renderStory(ActionButtonStory, { onAction });
    fireEvent.click(screen.getByRole("button", { name: "Explain the FX line" }));
    expect(JSON.stringify(onAction.mock.calls[0][0])).toContain("Explain the -60k FX movement");
  });
});
