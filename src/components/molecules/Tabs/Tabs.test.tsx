import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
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
