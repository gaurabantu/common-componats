import React from "react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import axe from "axe-core";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { ChangeMarker, PresenceCursor, SectionLock } from "./index";

describe("PresenceCursor", () => {
  it("is hidden from assistive tech by default and never a live region", () => {
    const { container, rerender } = render(<PresenceCursor name="Maya" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root).toHaveTextContent("Maya");
    rerender(<PresenceCursor name="Maya" decorative={false} />);
    expect(root).not.toHaveAttribute("aria-hidden");
    expect(container.querySelector("[aria-live], [role=status]")).toBeNull();
  });

  it("is inline without x / y and floats with either", () => {
    const { container, rerender } = render(<PresenceCursor name="Maya" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).not.toHaveAttribute("data-floating");
    rerender(<PresenceCursor name="Maya" x={12} />);
    expect(root).toHaveAttribute("data-floating", "true");
    expect(root.style.transform).toBe("translate(12px, 0px)");
    rerender(<PresenceCursor name="Maya" x="50%" y={4} />);
    expect(root.style.transform).toBe("translate(50%, 4px)");
  });

  it("passes the colour as a variable and forwards ref, side, align and attributes", () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <PresenceCursor ref={ref} name="Maya" color="#ffe600" side="bottom" align="end" className="extra" data-testid="c" />,
    );
    expect(ref.current).toBe(screen.getByTestId("c"));
    expect(ref.current?.style.getPropertyValue("--presence-color")).toBe("#ffe600");
    expect(ref.current).toHaveClass("ds-presence-cursor", "extra");
    expect(ref.current).toHaveAttribute("data-side", "bottom");
    expect(ref.current).toHaveAttribute("data-align", "end");
  });

  it("picks black or white at a luminance where both reach 4.5:1", () => {
    const css = readFileSync(resolve(__dirname, "Presence.css"), "utf8");
    const thresholds = [...css.matchAll(/\((\d\.\d+) - y\)/g)].map((m) => Number(m[1]));
    expect(thresholds.length).toBeGreaterThan(0);
    expect(new Set(thresholds).size).toBe(1);
    for (let y = 0; y <= 1; y += 0.0005) {
      const ratio = y < thresholds[0] ? 1.05 / (y + 0.05) : (y + 0.05) / 0.05;
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    }
  });

  describe("idle fade", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());
    const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

    it("is off unless idleAfter is set", () => {
      const { container } = render(<PresenceCursor name="Maya" />);
      wait(60000);
      expect(container.firstElementChild).not.toHaveAttribute("data-idle");
    });

    it("fades after idleAfter and returns on movement or activityKey", () => {
      const { container, rerender } = render(<PresenceCursor name="Maya" x={0} idleAfter={1000} activityKey={1} />);
      const root = container.firstElementChild as HTMLElement;
      wait(999);
      expect(root).not.toHaveAttribute("data-idle");
      wait(1);
      expect(root).toHaveAttribute("data-idle", "true");
      rerender(<PresenceCursor name="Maya" x={5} idleAfter={1000} activityKey={1} />);
      expect(root).not.toHaveAttribute("data-idle");
      wait(1000);
      expect(root).toHaveAttribute("data-idle", "true");
      rerender(<PresenceCursor name="Maya" x={5} idleAfter={1000} activityKey={2} />);
      expect(root).not.toHaveAttribute("data-idle");
    });
  });
});

describe("SectionLock", () => {
  it("names the editor and who asked, with a decorative spinner", () => {
    const { container } = render(<SectionLock actor="Assistant" requestedBy="Maya" />);
    expect(screen.getByText("Assistant is editing")).toBeInTheDocument();
    expect(screen.getByText("Asked by Maya")).toBeInTheDocument();
    expect(container.querySelector(".ds-section-lock__icon")).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector(".ds-spinner")).toBeInTheDocument();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows a lock when not busy, and takes icon, labels and live", () => {
    const { container, rerender } = render(<SectionLock actor="Maya" busy={false} />);
    expect(container.querySelector(".ds-spinner")).toBeNull();
    expect(container.querySelector("svg")).toBeInTheDocument();
    expect(screen.queryByText(/Asked by/)).toBeNull();
    rerender(
      <SectionLock actor="Maya" icon={<i data-testid="i" />} labels={{ editing: (a) => `${a} bearbeitet` }} live="polite" />,
    );
    expect(screen.getByTestId("i")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Maya bearbeitet");
  });
});

describe("ChangeMarker", () => {
  it("is a group named by its caption, with visible author and meta", () => {
    render(
      <ChangeMarker author="Assistant" meta="2 min ago">
        New text
      </ChangeMarker>,
    );
    const group = screen.getByRole("group", { name: "Edited by Assistant" });
    expect(group).toHaveTextContent("New text");
    expect(group).toHaveTextContent("2 min ago");
  });

  it("marks reviewed: keeps content, drops the marker, moves focus and announces", () => {
    const onReviewedChange = vi.fn();
    render(<ChangeMarker onReviewedChange={onReviewedChange}>New text</ChangeMarker>);
    const button = screen.getByRole("button", { name: "Mark reviewed" });
    button.focus();
    fireEvent.click(button);
    expect(onReviewedChange).toHaveBeenCalledWith(true);
    const group = screen.getByRole("group");
    expect(group).toHaveAttribute("data-reviewed", "true");
    expect(group).toHaveTextContent("New text");
    expect(screen.queryByText("Edited")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
    expect(group).toHaveFocus();
    expect(screen.getByRole("status")).toHaveTextContent("Change marked as reviewed");
  });

  it("follows a controlled `reviewed` without taking focus when the change comes from outside", () => {
    const { rerender } = render(<ChangeMarker reviewed={false}>Text</ChangeMarker>);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toBeInTheDocument();
    rerender(<ChangeMarker key="b" reviewed={false}>Text</ChangeMarker>);
    rerender(<ChangeMarker key="b" reviewed>Text</ChangeMarker>);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByRole("group")).not.toHaveFocus();
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("hides the action when readOnly and takes custom labels", () => {
    const { rerender } = render(<ChangeMarker readOnly>Text</ChangeMarker>);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ChangeMarker labels={{ review: "OK", changed: () => "Changed" }}>Text</ChangeMarker>);
    expect(screen.getByRole("button", { name: "OK" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Changed" })).toBeInTheDocument();
  });
});

it("has no axe violations", async () => {
  const { container } = render(
    <main>
      <SectionLock actor="Assistant" requestedBy="Maya" live="polite" />
      <ChangeMarker author="Assistant" meta="now">
        <p>
          Text <PresenceCursor name="Leo" /> more
        </p>
      </ChangeMarker>
      <ChangeMarker defaultReviewed>Reviewed</ChangeMarker>
    </main>,
  );
  const res = await axe.run(container);
  expect(res.violations).toEqual([]);
});
