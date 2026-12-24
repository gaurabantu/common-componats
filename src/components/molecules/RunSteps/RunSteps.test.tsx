import React from "react";
import axe from "axe-core";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import RunSteps from "./index";
import { getPercent, getRunStatus } from "./RunSteps.config";
import type { RunStep, RunStepStatus } from "./RunSteps.types";

const make = (...statuses: RunStepStatus[]): RunStep[] =>
  statuses.map((status, i) => ({ id: `s${i}`, label: `Step ${"ABCDEF"[i]}`, status }));
const toggle = () => screen.getByRole("button");
const live = () => screen.getByRole("status").textContent;

describe("RunSteps", () => {
  describe("rendering", () => {
    it("shows the summary, the count and every step with a status word", () => {
      const { container } = render(<RunSteps steps={make("done", "done", "running", "pending")} />);
      expect(toggle()).toHaveTextContent("Working on it · 2 of 4");
      expect(screen.getByRole("group", { name: /Working on it 2 of 4/ })).toBe(container.firstElementChild);
      const items = within(screen.getByRole("list", { name: "Steps" })).getAllByRole("listitem");
      expect(items.map((li) => li.textContent)).toEqual([
        "Completed: Step A",
        "Completed: Step B",
        "In progress: Step C",
        "Not started: Step D",
      ]);
    });

    it.each<[RunStepStatus[], RunStepStatus]>([
      [[], "pending"],
      [["pending", "pending"], "pending"],
      [["done", "pending"], "running"],
      [["failed", "running"], "running"],
      [["done", "failed", "pending"], "failed"],
      [["done", "done"], "done"],
    ])("derives the run status of %j as %s", (statuses, expected) => {
      expect(getRunStatus(make(...statuses))).toBe(expected);
    });

    it("lets `status` override the derived one", () => {
      const { container } = render(<RunSteps steps={make("done", "pending")} status="failed" />);
      expect(container.firstElementChild).toHaveAttribute("data-status", "failed");
      expect(toggle()).toHaveTextContent("Stopped");
    });

    it("omits the count when there are no steps", () => {
      render(<RunSteps steps={[]} />);
      expect(toggle()).toHaveTextContent(/^Not started$/);
    });

    it("draws a different icon per state, so colour is not the only cue", () => {
      const { container } = render(<RunSteps steps={make("pending", "running", "done", "failed")} />);
      const icons = [...container.querySelectorAll("li .ds-run-steps__icon")].map((el) => el.innerHTML);
      expect(new Set(icons).size).toBe(4);
    });

    it("shows percent only on a running step, rounded and clamped", () => {
      const base = { id: "a", label: "A" };
      expect(getPercent({ ...base, status: "running", percent: 40.4 })).toBe(40);
      expect(getPercent({ ...base, status: "running", percent: 140 })).toBe(100);
      expect(getPercent({ ...base, status: "running", percent: -5 })).toBe(0);
      expect(getPercent({ ...base, status: "running", percent: NaN })).toBeUndefined();
      expect(getPercent({ ...base, status: "done", percent: 40 })).toBeUndefined();
      render(<RunSteps steps={[{ ...base, status: "running", percent: 40 }]} />);
      expect(screen.getByText("40%")).toBeInTheDocument();
    });

    it("merges labels per key and takes custom icons, ref and attributes", () => {
      const ref = React.createRef<HTMLDivElement>();
      render(
        <RunSteps
          ref={ref}
          id="run"
          className="extra"
          steps={make("done", "running")}
          labels={{ summary: { running: "Busy" }, progress: ({ done, total }) => `${done}/${total}` }}
          icons={{ done: <i data-testid="tick" /> }}
        />,
      );
      expect(toggle()).toHaveTextContent("Busy · 1/2");
      expect(screen.getByText("Completed:")).toBeInTheDocument();
      expect(screen.getByTestId("tick")).toBeInTheDocument();
      expect(ref.current).toHaveClass("ds-run-steps", "extra");
      expect(ref.current).toHaveAttribute("id", "run");
    });
  });

  describe("interaction", () => {
    it("toggles the list and wires aria-expanded / aria-controls", () => {
      const onExpandedChange = vi.fn();
      render(<RunSteps steps={make("running")} onExpandedChange={onExpandedChange} />);
      const panel = document.getElementById(toggle().getAttribute("aria-controls") as string);
      expect(toggle()).toHaveAttribute("aria-expanded", "true");
      expect(panel).toBeVisible();
      toggle().focus();
      expect(toggle()).toHaveFocus();
      fireEvent.click(toggle());
      expect(toggle()).toHaveAttribute("aria-expanded", "false");
      expect(panel).not.toBeVisible();
      expect(onExpandedChange).toHaveBeenLastCalledWith(false);
    });

    it("is a native button, so Enter and Space work, and is absent when not collapsible", () => {
      const { rerender } = render(<RunSteps steps={make("running")} />);
      expect(toggle().tagName).toBe("BUTTON");
      expect(toggle()).toHaveAttribute("type", "button");
      rerender(<RunSteps steps={make("running")} collapsible={false} expanded={false} />);
      expect(screen.queryByRole("button")).toBeNull();
      expect(screen.getByRole("list")).toBeVisible();
    });

    it("follows a controlled `expanded`", () => {
      const { rerender } = render(<RunSteps steps={make("running")} expanded={false} />);
      fireEvent.click(toggle());
      expect(toggle()).toHaveAttribute("aria-expanded", "false");
      rerender(<RunSteps steps={make("running")} expanded />);
      expect(toggle()).toHaveAttribute("aria-expanded", "true");
    });

    it("collapses on finish only with autoCollapse, once, and never on failure", () => {
      const { rerender, unmount } = render(<RunSteps steps={make("running")} />);
      rerender(<RunSteps steps={make("done")} />);
      expect(toggle()).toHaveAttribute("aria-expanded", "true");
      unmount();

      const auto = render(<RunSteps autoCollapse steps={make("running")} />);
      auto.rerender(<RunSteps autoCollapse steps={make("done")} />);
      expect(toggle()).toHaveAttribute("aria-expanded", "false");
      fireEvent.click(toggle());
      auto.rerender(<RunSteps autoCollapse steps={make("done")} />);
      expect(toggle()).toHaveAttribute("aria-expanded", "true");
      auto.unmount();

      const failed = render(<RunSteps autoCollapse steps={make("running")} />);
      failed.rerender(<RunSteps autoCollapse steps={make("failed")} />);
      expect(toggle()).toHaveAttribute("aria-expanded", "true");
    });

    it("does not collapse a list that holds focus", () => {
      const steps = (status: RunStepStatus): RunStep[] => [
        { id: "a", label: "A", status, detail: <a href="#log">Log</a> },
      ];
      const { rerender } = render(<RunSteps autoCollapse steps={steps("running")} />);
      screen.getByRole("link").focus();
      rerender(<RunSteps autoCollapse steps={steps("done")} />);
      expect(screen.getByRole("link")).toHaveFocus();
      expect(toggle()).toHaveAttribute("aria-expanded", "true");
    });

    it("keeps the approval slot visible while collapsed", () => {
      render(<RunSteps steps={make("running")} defaultExpanded={false} approval={<p>Approve?</p>} />);
      expect(screen.getByText("Approve?")).toBeVisible();
    });
  });

  describe("announcements", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());
    const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

    it("says nothing on mount or for percent and detail changes", () => {
      const steps = make("running", "pending");
      const { rerender } = render(<RunSteps steps={steps} />);
      wait(5000);
      rerender(<RunSteps steps={[{ ...steps[0], percent: 50, detail: "Half" }, steps[1]]} />);
      wait(5000);
      expect(live()).toBe("");
    });

    it("announces status changes together, then merges what follows inside the interval", () => {
      const { rerender } = render(<RunSteps steps={make("running", "pending", "pending")} />);
      rerender(<RunSteps steps={make("done", "running", "pending")} />);
      wait(0);
      expect(live()).toBe("Completed: Step A. In progress: Step B.");
      rerender(<RunSteps steps={make("done", "done", "running")} />);
      wait(1000);
      rerender(<RunSteps steps={make("done", "done", "done")} />);
      wait(1000);
      expect(live()).toBe("Completed: Step A. In progress: Step B.");
      wait(1000);
      expect(live()).toBe("Completed: Step B. Completed: Step C. Done, 3 of 3.");
      wait(5000);
      expect(live()).toBe("");
    });

    it("reports a failure politely and stays silent with announce={false}", () => {
      const { rerender, unmount } = render(<RunSteps steps={make("running")} />);
      rerender(<RunSteps steps={make("failed")} />);
      wait(0);
      expect(live()).toBe("Failed: Step A. Stopped, 0 of 1.");
      expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
      expect(screen.queryByRole("alert")).toBeNull();
      unmount();

      const silent = render(<RunSteps announce={false} steps={make("running")} />);
      silent.rerender(<RunSteps announce={false} steps={make("done")} />);
      wait(5000);
      expect(live()).toBe("");
    });

    it("works in StrictMode and leaves no timer after unmount", () => {
      const ui = (steps: RunStep[]) => (
        <React.StrictMode>
          <RunSteps steps={steps} />
        </React.StrictMode>
      );
      const { rerender, unmount } = render(ui(make("running")));
      rerender(ui(make("done")));
      wait(0);
      expect(live()).toBe("Completed: Step A. Done, 1 of 1.");
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    });
  });

  it.each([true, false])("has no axe violations (expanded %s)", async (expanded) => {
    const { container } = render(
      <RunSteps
        defaultExpanded={expanded}
        steps={make("done", "running", "failed", "pending").map((s) => ({ ...s, percent: 30, detail: "Note" }))}
        approval={<button type="button">Approve</button>}
      />,
    );
    const res = await axe.run(container);
    expect(res.violations).toEqual([]);
  });
});
