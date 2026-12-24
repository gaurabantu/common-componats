import { render, screen, fireEvent } from "@testing-library/react";
import axe from "axe-core";
import React from "react";
import { describe, expect, it, vi } from "vitest";

import EmptyState, { ErrorState, FeedbackState, OfflineBanner } from "./index";

describe("EmptyState", () => {
  it("renders title, description, and icon", () => {
    render(
      <EmptyState
        icon={<span aria-hidden="true">📭</span>}
        title="No data yet"
        description="When records appear they will display here."
        action={<button type="button">Create</button>}
      />
    );
    expect(screen.getByRole("status")).toHaveTextContent("No data yet");
    expect(screen.getByText("When records appear they will display here.")).toBeInTheDocument();
  });

  it("calls action button handler", () => {
    const go = vi.fn();
    render(
      <EmptyState title="Empty" action={<button type="button" onClick={go}>Create</button>} />
    );
    fireEvent.click(screen.getByRole("button", { name: "Create" }));
    expect(go).toHaveBeenCalled();
  });

  it("renders extra actions slot", () => {
    render(
      <EmptyState
        title="No projects"
        extra={<button type="button">Import CSV</button>}
      />
    );
    expect(screen.getByRole("button", { name: "Import CSV" })).toBeInTheDocument();
  });

  it("renders image slot", () => {
    render(
      <EmptyState
        title="No files"
        image={<img src="x.png" alt="illustration" />}
      />
    );
    expect(screen.getByAltText("illustration")).toBeInTheDocument();
  });

  it("applies size class", () => {
    const { container } = render(<EmptyState title="T" size="lg" />);
    expect(container.querySelector(".ds-feedback-shell--lg")).not.toBeNull();
  });

  it("sets aria-labelledby and aria-describedby", () => {
    render(<EmptyState title="Labelled" description="Described" />);
    const section = screen.getByRole("status");
    expect(section).toHaveAttribute("aria-labelledby");
    expect(section).toHaveAttribute("aria-describedby");
  });
});

describe("ErrorState", () => {
  it("renders with default title and retry button", () => {
    const retry = vi.fn();
    render(<ErrorState onRetry={retry} details="boom" />);
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(retry).toHaveBeenCalled();
  });

  it("uses data-testid", () => {
    render(<ErrorState title="Oops" data-testid="my-error" />);
    expect(screen.getByTestId("my-error")).toBeInTheDocument();
  });

  it("respects explicit aria-live override", () => {
    render(<ErrorState title="Soft error" aria-live="polite" role="status" />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
  });

  it("hides default icon when hideIcon=true", () => {
    const { container } = render(<ErrorState title="T" hideIcon />);
    expect(container.querySelector(".ds-feedback-icon")).toBeNull();
  });

  it("renders custom icon when supplied", () => {
    render(<ErrorState title="T" icon={<span data-testid="custom-icon">🔒</span>} />);
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("renders extra slot below retry", () => {
    render(<ErrorState title="T" onRetry={() => undefined} extra={<button type="button">Go home</button>} />);
    expect(screen.getByRole("button", { name: "Go home" })).toBeInTheDocument();
  });
});

describe("OfflineBanner", () => {
  it("shows headline and retry", () => {
    const retry = vi.fn();
    render(<OfflineBanner onRetry={retry} />);
    expect(screen.getByText(/No internet connection/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(retry).toHaveBeenCalled();
  });

  it("allows custom headline", () => {
    render(<OfflineBanner headline="Lost connection." />);
    expect(screen.getByText("Lost connection.")).toBeInTheDocument();
  });

  it("calls onDismiss when dismiss button clicked", () => {
    const dismiss = vi.fn();
    render(<OfflineBanner onDismiss={dismiss} />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(dismiss).toHaveBeenCalled();
  });

  it("has aria-atomic", () => {
    render(<OfflineBanner />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-atomic", "true");
  });

  // H-FEEDBACK-1 regression: role="status" is not an allowed role on <aside>
  // (ARIA in HTML), so the slim bar must not render as <aside>. Checklist A8
  // (live region via role=status + aria-live) must still hold.
  it("slim bar live region uses an element that allows role=status (axe aria-allowed-role)", async () => {
    const { container } = render(<OfflineBanner onRetry={() => {}} onDismiss={() => {}} />);
    const live = screen.getByRole("status");
    expect(live.tagName).not.toBe("ASIDE");
    expect(live).toHaveAttribute("aria-live", "polite");
    const res = await axe.run(container, { runOnly: { type: "rule", values: ["aria-allowed-role"] } });
    expect(res.violations).toEqual([]);
  });

  it("image (panel) mode live region passes axe aria-allowed-role", async () => {
    const { container } = render(<OfflineBanner image={<span aria-hidden="true">img</span>} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
    const res = await axe.run(container, { runOnly: { type: "rule", values: ["aria-allowed-role"] } });
    expect(res.violations).toEqual([]);
  });
});

describe("Feedback animations", () => {
  it("NoDataAnimation renders with decorative aria-hidden and illustration class", async () => {
    const { NoDataAnimation } = await import("./FeedbackStates.animations");
    const { container } = render(<NoDataAnimation size={80} />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("ds-feedback-illustration");
  });
});

describe("FeedbackState (variant router)", () => {
  it("variant=error routes to ErrorState", () => {
    const retry = vi.fn();
    render(<FeedbackState variant="error" onRetry={retry} title="Upstream failure" />);
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(retry).toHaveBeenCalled();
    expect(screen.getByText("Upstream failure")).toBeInTheDocument();
  });

  it("variant=empty routes to EmptyState", () => {
    render(<FeedbackState variant="empty" title="Nothing here" />);
    expect(screen.getByRole("status")).toHaveTextContent("Nothing here");
  });

  it("variant=success applies success tone", () => {
    const { container } = render(<FeedbackState variant="success" title="Done!" />);
    expect(container.querySelector(".ds-feedback-shell--tone-success")).not.toBeNull();
  });

  it("variant=info applies info tone", () => {
    const { container } = render(<FeedbackState variant="info" title="Note" />);
    expect(container.querySelector(".ds-feedback-shell--tone-info")).not.toBeNull();
  });

  it("variant=offline renders OfflineBanner", () => {
    render(<FeedbackState variant="offline" />);
    expect(screen.getByTestId("feedback-offline-banner")).toBeInTheDocument();
  });
});

describe("FeedbackStates — outline buttons on tinted shells (Sprint 9, WCAG 1.4.3)", () => {
  it("puts the page surface behind resting outline buttons in feedback actions", async () => {
    const { readFileSync } = await import("node:fs");
    const path = await import("node:path");
    const css = readFileSync(path.resolve(__dirname, "FeedbackStates.css"), "utf8");
    const tokens = readFileSync(path.resolve(__dirname, "../../../design-system/tokens.css"), "utf8");
    // Feedback action rows set the hook to the surface colour…
    expect(css).toMatch(/\.ds-feedback-actions,\s*\.ds-offline-banner__actions\s*\{\s*--button-outline-rest-bg:\s*var\(--color-fill-surface\);/);
    // …and every resting outline rule reads it (default transparent elsewhere).
    const resting = tokens.match(/btn-outline-(primary|secondary)[^{]*\{[^}]*background-color:[^;]*;/g) ?? [];
    expect(resting.length).toBeGreaterThanOrEqual(4);
    // State rules (`:hover:not(…)`, `:active:not(…)`, `:is(:disabled…)`) keep their own backgrounds; the
    // resting rules mention :hover only inside `:not(…)`.
    const rest = resting.filter((r) => !/:hover:not|:active:not|:is\(:disabled/.test(r));
    expect(rest.length).toBe(4);
    for (const rule of rest) {
      expect(rule).toMatch(/background-color: var\(--button-outline-rest-bg, transparent\)/);
    }
  });
});

describe("EmptyState appearance", () => {
  it("plain by default; outlined adds the dashed class", () => {
    const { rerender } = render(<EmptyState title="No skills" />);
    expect(screen.getByRole("status")).not.toHaveClass("ds-feedback-shell--outlined");
    rerender(<EmptyState title="No skills" appearance="outlined" />);
    expect(screen.getByRole("status")).toHaveClass("ds-feedback-shell--outlined");
  });
});
