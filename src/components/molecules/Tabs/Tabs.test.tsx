import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./index";

function Example(props: Partial<React.ComponentProps<typeof Tabs>>) {
  return (
    <Tabs defaultValue="a" {...props}>
      <TabsList ariaLabel="Sections">
        <TabsTrigger value="a">Alpha</TabsTrigger>
        <TabsTrigger value="b">Beta</TabsTrigger>
        <TabsTrigger value="c" disabled>
          Gamma
        </TabsTrigger>
      </TabsList>
      <TabsContent value="a">Panel A</TabsContent>
      <TabsContent value="b">Panel B</TabsContent>
      <TabsContent value="c">Panel C</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("exposes tablist / tab / tabpanel semantics", () => {
    render(<Example />);
    expect(screen.getByRole("tablist", { name: "Sections" })).toBeInTheDocument();
    const alpha = screen.getByRole("tab", { name: "Alpha" });
    expect(alpha).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel A");
  });

  it("selects a tab on click", () => {
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("tab", { name: "Beta" }));
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute("aria-selected", "true");
  });

  it("moves selection with arrow keys (automatic activation)", () => {
    render(<Example />);
    const alpha = screen.getByRole("tab", { name: "Alpha" });
    alpha.focus();
    fireEvent.keyDown(alpha, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute("aria-selected", "true");
  });

  it("does not select a disabled tab", () => {
    render(<Example />);
    fireEvent.click(screen.getByRole("tab", { name: "Gamma" }));
    expect(screen.getByRole("tab", { name: "Gamma" })).not.toHaveAttribute("aria-selected", "true");
  });
  it("only references mounted panels via aria-controls", () => {
    render(<Example />);
    for (const tab of screen.getAllByRole("tab")) {
      const id = tab.getAttribute("aria-controls");
      if (id) expect(document.getElementById(id)).not.toBeNull();
    }
    expect(screen.getByRole("tab", { name: "Alpha" })).toHaveAttribute("aria-controls");
  });
});

describe("Tabs — segmented without ResizeObserver (H-TABS-1)", () => {
  it("renders and switches tabs when ResizeObserver is undefined (jsdom / older runtimes)", () => {
    const g = globalThis as { ResizeObserver?: unknown };
    const saved = g.ResizeObserver;
    delete g.ResizeObserver;
    try {
      const { unmount } = render(<Example variant="segmented" />);
      expect(screen.getByRole("tab", { name: "Alpha" })).toHaveAttribute("aria-selected", "true");
      fireEvent.click(screen.getByRole("tab", { name: "Beta" }));
      expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute("aria-selected", "true");
      expect(() => unmount()).not.toThrow();
    } finally {
      if (saved !== undefined) g.ResizeObserver = saved;
    }
  });

  it("still observes the tab list when ResizeObserver exists (and disconnects on unmount)", () => {
    const g = globalThis as { ResizeObserver?: unknown };
    const saved = g.ResizeObserver;
    const observe = vi.fn();
    const disconnect = vi.fn();
    g.ResizeObserver = class {
      observe = observe;
      unobserve = vi.fn();
      disconnect = disconnect;
    };
    try {
      const { unmount } = render(<Example variant="segmented" />);
      expect(observe).toHaveBeenCalledWith(screen.getByRole("tablist"));
      unmount();
      expect(disconnect).toHaveBeenCalled();
    } finally {
      if (saved === undefined) delete g.ResizeObserver;
      else g.ResizeObserver = saved;
    }
  });
});

describe("Tabs — closable", () => {
  function Closable({ onClose, onValueChange }: { onClose: (v: string) => void; onValueChange?: (v: string) => void }) {
    return (
      <Tabs defaultValue="a" onValueChange={onValueChange}>
        <TabsList ariaLabel="Documents">
          <TabsTrigger value="a" onClose={() => onClose("a")} closeLabel="Close Alpha">
            Alpha
          </TabsTrigger>
          <TabsTrigger value="b" onClose={() => onClose("b")}>
            Beta
          </TabsTrigger>
          <TabsTrigger value="c" disabled onClose={() => onClose("c")}>
            Gamma
          </TabsTrigger>
          <TabsTrigger value="d">Delta</TabsTrigger>
        </TabsList>
      </Tabs>
    );
  }

  it("clicking the close icon closes without selecting the tab", () => {
    const onClose = vi.fn();
    const onValueChange = vi.fn();
    render(<Closable onClose={onClose} onValueChange={onValueChange} />);
    const beta = screen.getByRole("tab", { name: "Beta" });
    fireEvent.click(beta.querySelector(".ds-tabs__trigger-close")!);
    expect(onClose).toHaveBeenCalledWith("b");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("Delete on the focused tab closes it, and is announced via aria-keyshortcuts", () => {
    const onClose = vi.fn();
    render(<Closable onClose={onClose} />);
    const alpha = screen.getByRole("tab", { name: "Alpha" });
    expect(alpha).toHaveAttribute("aria-keyshortcuts", "Delete");
    fireEvent.keyDown(alpha, { key: "Delete" });
    expect(onClose).toHaveBeenCalledWith("a");
  });

  it("middle-click closes", () => {
    const onClose = vi.fn();
    render(<Closable onClose={onClose} />);
    fireEvent(screen.getByRole("tab", { name: "Beta" }), new MouseEvent("auxclick", { bubbles: true, button: 1 }));
    expect(onClose).toHaveBeenCalledWith("b");
  });

  it("keeps the accessible name to the label and hides the icon from assistive tech", () => {
    render(<Closable onClose={vi.fn()} />);
    const close = screen.getByRole("tab", { name: "Alpha" }).querySelector(".ds-tabs__trigger-close")!;
    expect(close).toHaveAttribute("aria-hidden", "true");
    expect(close).toHaveAttribute("title", "Close Alpha");
  });

  it("disabled and non-closable tabs show no close icon", () => {
    const onClose = vi.fn();
    render(<Closable onClose={onClose} />);
    expect(screen.getByRole("tab", { name: "Gamma" }).querySelector(".ds-tabs__trigger-close")).toBeNull();
    expect(screen.getByRole("tab", { name: "Delta" }).querySelector(".ds-tabs__trigger-close")).toBeNull();
    expect(screen.getByRole("tab", { name: "Delta" })).not.toHaveAttribute("aria-keyshortcuts");
  });
});

describe("Tabs — values with spaces", () => {
  it("links tab and panel with valid ids when the value contains whitespace", () => {
    render(
      <Tabs defaultValue="Draft 1">
        <TabsList ariaLabel="Docs">
          <TabsTrigger value="Draft 1">Draft 1</TabsTrigger>
        </TabsList>
        <TabsContent value="Draft 1">Body</TabsContent>
      </Tabs>,
    );
    const tab = screen.getByRole("tab", { name: "Draft 1" });
    const panel = screen.getByRole("tabpanel");
    expect(tab.id).not.toMatch(/\s/);
    expect(tab.getAttribute("aria-controls")).toBe(panel.id);
    expect(panel.getAttribute("aria-labelledby")).toBe(tab.id);
  });

  describe("triggerInset", () => {
    it("emits no inset attribute by default (today's padding)", () => {
      const { container } = render(<Example />);
      expect(container.querySelector(".ds-tabs")).not.toHaveAttribute("data-trigger-inset");
    });

    it("marks the root flush and keeps tab semantics, keyboard and axe clean", async () => {
      const { container } = render(<Example triggerInset="flush" />);
      expect(container.querySelector(".ds-tabs")).toHaveAttribute("data-trigger-inset", "flush");
      const alpha = screen.getByRole("tab", { name: "Alpha" });
      expect(alpha).toHaveAttribute("aria-selected", "true");
      alpha.focus();
      fireEvent.keyDown(alpha, { key: "ArrowRight" });
      expect(screen.getByRole("tab", { name: "Beta" })).toHaveFocus();
      expect(screen.getByRole("tab", { name: "Beta" })).toHaveAttribute("aria-selected", "true");
      const res = await axe.run(container);
      expect(res.violations).toEqual([]);
    });
  });
});
