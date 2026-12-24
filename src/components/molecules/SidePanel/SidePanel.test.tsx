import React, { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, describe, expect, it, vi } from "vitest";
import SidePanel from "./index";

function mockWidth(px: number) {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query) =>
      ({
        matches: px <= Number(/max-width: (\d+)px/.exec(query)?.[1] ?? -1),
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }) as unknown as MediaQueryList,
  );
}

function Demo(props: Partial<React.ComponentProps<typeof SidePanel>>) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)}>Details</button>
      <SidePanel title="Document" {...props} open={open} onOpenChange={setOpen}>
        <input aria-label="Name" />
      </SidePanel>
    </div>
  );
}

afterEach(() => vi.restoreAllMocks());

describe("SidePanel docked", () => {
  it("is a named landmark, not a dialog, and leaves focus on the opener", async () => {
    mockWidth(1440);
    const { container } = render(<Demo description="Edited today" />);
    expect(screen.queryByRole("complementary")).toBeNull();
    await userEvent.click(screen.getByText("Details"));
    const panel = screen.getByRole("complementary", { name: "Document" });
    expect(panel).toHaveAccessibleDescription("Edited today");
    expect(container).toContainElement(panel);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.querySelector(".ds-drawer__backdrop")).toBeNull();
    expect(screen.getByText("Details")).toHaveFocus();
    expect((await axe.run(container, { rules: { region: { enabled: false } } })).violations).toEqual([]);
  });

  it("width: number is px, string is used as is, default 360", () => {
    mockWidth(1440);
    const p = { open: true, onOpenChange: () => {}, title: "T" };
    const { rerender } = render(<SidePanel {...p} />);
    const w = () => screen.getByRole("complementary").style.getPropertyValue("--side-panel-width");
    expect(w()).toBe("360px");
    rerender(<SidePanel {...p} width={280} />);
    expect(w()).toBe("280px");
    rerender(<SidePanel {...p} width="20rem" />);
    expect(w()).toBe("20rem");
  });

  it("close button and Escape inside the panel close it and return focus to the opener", async () => {
    mockWidth(1440);
    render(<Demo />);
    const opener = screen.getByText("Details");
    await userEvent.click(opener);
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("complementary")).toBeNull();
    expect(opener).toHaveFocus();
    await userEvent.click(opener);
    await userEvent.keyboard("{Escape}"); // focus is outside the panel
    expect(screen.getByRole("complementary")).toBeInTheDocument();
    await userEvent.click(screen.getByLabelText("Name"));
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("complementary")).toBeNull();
    expect(opener).toHaveFocus();
  });

  it("onBeforeClose can keep it open; closeOnEscape={false} ignores Escape", async () => {
    mockWidth(1440);
    const guard = vi.fn(() => false);
    render(<Demo onBeforeClose={guard} closeOnEscape={false} />);
    await userEvent.click(screen.getByText("Details"));
    await userEvent.click(screen.getByLabelText("Name"));
    await userEvent.keyboard("{Escape}");
    expect(guard).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(guard).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("complementary")).toBeInTheDocument();
  });
});

describe("SidePanel on a narrow screen", () => {
  it("opens as a modal Drawer with the same width and closes with Escape", async () => {
    mockWidth(375);
    render(<Demo width={300} />);
    await userEvent.click(screen.getByText("Details"));
    const dialog = screen.getByRole("dialog", { name: "Document" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog.style.getPropertyValue("--ds-drawer-extent")).toBe("300px");
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("complementary")).toBeNull();
    expect(screen.getByText("Details")).toHaveFocus();
  });
});
