import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Button from "./index";

describe("Button", () => {
  it("renders with children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button")).toHaveTextContent("Click me");
  });

  it("calls onClick when clicked", async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const handleClick = vi.fn();
    render(
      <Button onClick={handleClick} disabled>
        Click
      </Button>
    );
    await userEvent.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("renders with aria-label", () => {
    render(<Button ariaLabel="Submit form">Submit</Button>);
    expect(screen.getByRole("button", { name: /submit form/i })).toBeInTheDocument();
  });

  it("applies gradient button class and css variables", () => {
    render(
      <Button
        ariaLabel="Upgrade"
        gradient="linear-gradient(90deg, red, blue)"
        gradientHover="linear-gradient(90deg, blue, purple)"
      >
        Upgrade
      </Button>
    );
    const button = screen.getByRole("button", { name: /upgrade/i });
    expect(button).toHaveClass("btn-gradient");
    expect(button).toHaveStyle({
      "--button-gradient-bg": "linear-gradient(90deg, red, blue)",
      "--button-gradient-hover-bg": "linear-gradient(90deg, blue, purple)",
    });
  });

  it("applies rounded and text size classes from props", () => {
    render(
      <Button rounded="pill" textSize="sm">
        Rounded
      </Button>
    );

    const button = screen.getByRole("button", { name: /rounded/i });
    expect(button).toHaveClass("btn-rounded-pill");
    expect(button).toHaveClass("btn-text-size-sm");
  });

  it("expandOnHover: icon-only at rest, label kept in the DOM for its name", () => {
    render(
      <Button expandOnHover size="xs" variant="outlineSecondary" icon={<svg data-testid="ic" />}>
        Refresh
      </Button>
    );
    const button = screen.getByRole("button", { name: "Refresh" });
    expect(button).toHaveClass("btn-expand-on-hover");
    expect(button).toHaveClass("btn-size-xs");
    expect(button.querySelector(".btn-expand-label")).toHaveTextContent("Refresh");
    expect(button.style.getPropertyValue("--btn-expand-pad")).toContain("var(--button-height-xs)");
    expect(button.style.getPropertyValue("--btn-expand-pad-open")).toBe("var(--button-padding-x-xs)");
  });

  it("expandOnHover is ignored without an icon or a label", () => {
    render(<Button expandOnHover>Plain</Button>);
    expect(screen.getByRole("button", { name: "Plain" })).not.toHaveClass("btn-expand-on-hover");
  });

  describe("loading (focus-safe)", () => {
    it("keeps focus through loading on → off, sets aria-disabled + aria-busy, not native disabled", () => {
      const { rerender } = render(<Button>Save</Button>);
      const button = screen.getByRole("button", { name: "Save" });
      button.focus();
      rerender(<Button loading>Save</Button>);
      expect(button).toHaveFocus();
      expect(button).not.toBeDisabled();
      expect(button).toHaveAttribute("aria-disabled", "true");
      expect(button).toHaveAttribute("aria-busy", "true");
      expect(button.querySelector(".btn-spinner")).not.toBeNull();
      rerender(<Button>Save</Button>);
      expect(button).toHaveFocus();
      expect(button).not.toHaveAttribute("aria-disabled");
      expect(button).not.toHaveAttribute("aria-busy");
      expect(button.querySelector(".btn-spinner")).toBeNull();
    });

    it("name stays the label; loadingText is the description (default and custom)", () => {
      const { rerender } = render(<Button loading aria-describedby="hint">Save</Button>);
      const button = screen.getByRole("button", { name: "Save" });
      expect(button).toHaveAccessibleDescription("Loading");
      expect(button.getAttribute("aria-describedby")).toMatch(/^hint /);
      rerender(<Button loading loadingText="Saving…">Save</Button>);
      expect(screen.getByRole("button", { name: "Save" })).toHaveAccessibleDescription("Saving…");
    });

    it("swallows click, Enter and Space while loading (and blocks form submit)", async () => {
      const onClick = vi.fn();
      const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
      render(
        <form onSubmit={onSubmit}>
          <Button type="submit" loading onClick={onClick}>
            Save
          </Button>
        </form>,
      );
      const button = screen.getByRole("button", { name: "Save" });
      await userEvent.click(button);
      button.focus();
      await userEvent.keyboard("{Enter}");
      await userEvent.keyboard(" ");
      expect(onClick).not.toHaveBeenCalled();
      expect(onSubmit).not.toHaveBeenCalled();
      expect(button).toHaveFocus();
    });

    it("explicit disabled still sets native disabled (even with loading)", () => {
      render(
        <Button disabled loading>
          Save
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Save" });
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute("aria-busy", "true");
    });

    it("spinner replaces the icon in its slot (left, right, icon-only, expandOnHover)", () => {
      const icon = <svg data-testid="ic" />;
      const { rerender } = render(<Button icon={icon} loading>Save</Button>);
      let button = screen.getByRole("button", { name: "Save" });
      expect(screen.queryByTestId("ic")).toBeNull();
      expect(button.querySelectorAll(".btn-spinner")).toHaveLength(1);
      const slot = button.querySelector(".btn-spinner-slot") as HTMLElement;
      expect(slot).toHaveClass("btn-icon-left");
      expect(slot.style.width).toBe("1rem"); // lg icon-with-label width → width stays stable

      rerender(<Button icon={icon} iconPosition="right" loading>Save</Button>);
      button = screen.getByRole("button", { name: "Save" });
      expect(screen.queryByTestId("ic")).toBeNull();
      const right = button.querySelector(".btn-spinner-slot") as HTMLElement;
      expect(right).toHaveClass("btn-icon-right");
      expect(right.previousSibling?.textContent).toBe("Save"); // after the label → the right slot

      rerender(<Button icon={icon} ariaLabel="Close" size="md" loading />);
      button = screen.getByRole("button", { name: "Close" });
      expect(screen.queryByTestId("ic")).toBeNull();
      expect((button.querySelector(".btn-spinner-slot") as HTMLElement).style.width).toBe("1.125rem");
      expect(button.querySelectorAll(".btn-spinner")).toHaveLength(1);

      rerender(<Button icon={icon} expandOnHover size="xs" loading>Refresh</Button>);
      button = screen.getByRole("button", { name: "Refresh" });
      expect(screen.queryByTestId("ic")).toBeNull();
      expect(button).toHaveClass("btn-expand-on-hover");
      expect((button.querySelector(".btn-spinner-slot") as HTMLElement).style.width).toBe("0.75rem");
      expect(button.style.getPropertyValue("--btn-expand-pad")).toContain("0.75rem"); // collapsed square unchanged

      rerender(<Button icon={icon}>Save</Button>);
      expect(screen.getByTestId("ic")).toBeInTheDocument();
    });
  });

  describe("ref forwarding", () => {
    it("forwards the ref to <button>", () => {
      const ref = React.createRef<HTMLButtonElement>();
      render(<Button ref={ref}>Go</Button>);
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
      expect(ref.current).toBe(screen.getByRole("button", { name: "Go" }));
    });

    it("forwards the ref to <a> when href is safe", () => {
      const ref = React.createRef<HTMLAnchorElement>();
      render(<Button ref={ref} href="/docs">Docs</Button>);
      expect(ref.current).toBeInstanceOf(HTMLAnchorElement);
      expect(ref.current).toBe(screen.getByRole("link", { name: "Docs" }));
    });

    it("keeps displayName", () => {
      expect(Button.displayName).toBe("Button");
    });
  });

  describe("href safety", () => {
    let warn: ReturnType<typeof vi.spyOn>;
    beforeEach(() => {
      warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    });
    afterEach(() => warn.mockRestore());

    it.each(["javascript:alert(1)", "java\tscript:alert(1)", "JAVASCRIPT:alert(1)", " javascript:alert(1)", "data:text/html,<b>x</b>", "vbscript:msgbox(1)"])(
      "unsafe %j renders a <button> without href and warns",
      (href) => {
        const onClick = vi.fn();
        render(
          <Button href={href} target="_blank" onClick={onClick}>
            Open
          </Button>,
        );
        expect(screen.queryByRole("link")).toBeNull();
        const button = screen.getByRole("button", { name: "Open" });
        expect(button).not.toHaveAttribute("href");
        expect(button).not.toHaveAttribute("target");
        expect(button).toHaveAttribute("type", "button");
        fireEvent.click(button);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledWith(expect.stringMatching(/unsafe href/i));
      },
    );

    it.each(["https://example.com", "/docs", "#top", "mailto:a@b.c", "tel:+1"])("safe %j renders a link", (href) => {
      render(<Button href={href}>Open</Button>);
      expect(screen.getByRole("link", { name: "Open" })).toHaveAttribute("href", href);
      expect(warn).not.toHaveBeenCalled();
    });

    it('target="_blank" adds rel="noopener noreferrer" unless rel is passed', () => {
      const { rerender } = render(<Button href="https://x.dev" target="_blank">Ext</Button>);
      expect(screen.getByRole("link", { name: "Ext" })).toHaveAttribute("rel", "noopener noreferrer");
      rerender(<Button href="https://x.dev" target="_blank" rel="noopener">Ext</Button>);
      expect(screen.getByRole("link", { name: "Ext" })).toHaveAttribute("rel", "noopener");
      rerender(<Button href="https://x.dev">Ext</Button>);
      expect(screen.getByRole("link", { name: "Ext" })).not.toHaveAttribute("rel");
    });

    it("loading link stays focusable and swallows clicks", () => {
      const onClick = vi.fn();
      render(<Button href="/docs" loading onClick={onClick}>Docs</Button>);
      const link = screen.getByRole("link", { name: "Docs" });
      link.focus();
      expect(link).toHaveFocus();
      expect(link).toHaveAttribute("aria-busy", "true");
      fireEvent.click(link);
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("icon-only naming", () => {
    let warn: ReturnType<typeof vi.spyOn>;
    beforeEach(() => {
      warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    });
    afterEach(() => warn.mockRestore());

    it("warns in dev when icon-only has no ariaLabel (falls back to \"Button\")", () => {
      render(<Button icon={<svg />} />);
      expect(screen.getByRole("button", { name: "Button" })).toBeInTheDocument();
      expect(warn).toHaveBeenCalledWith(expect.stringMatching(/no accessible name/));
    });

    it("does not warn with ariaLabel, aria-label or aria-labelledby; native aria-label is honoured", () => {
      render(
        <>
          <span id="lbl">Labelled</span>
          <Button icon={<svg />} ariaLabel="Close" />
          <Button icon={<svg />} aria-label="Delete" />
          <Button icon={<svg />} aria-labelledby="lbl" />
        </>,
      );
      expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Labelled" })).toBeInTheDocument();
      expect(warn).not.toHaveBeenCalled();
    });
  });

  describe("unstyled", () => {
    it("drops the design-system surface and keeps the caller's className", () => {
      render(
        <Button unstyled variant="ghost" size="xs" className="flex w-full justify-start px-3">
          Row
        </Button>,
      );
      const btn = screen.getByRole("button", { name: "Row" });
      expect(btn).toHaveClass("btn-unstyled", "flex", "w-full", "justify-start", "px-3");
      expect(btn).not.toHaveClass("btn-base");
      expect(btn).not.toHaveClass("btn-ghost");
      expect(btn).not.toHaveClass("btn-size-xs");
      expect(btn).not.toHaveClass("btn-rounded-md");
    });

    it("renders children directly (no ripple wrapper) and still handles clicks", async () => {
      const onClick = vi.fn();
      render(<Button unstyled onClick={onClick}><span data-testid="kid">Item</span></Button>);
      const btn = screen.getByRole("button", { name: "Item" });
      expect(screen.getByTestId("kid").parentElement).toBe(btn);
      await userEvent.click(btn);
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});

/** Atlas #2 / #4 (slice C): `rounded="6" | "xl"` (12px) and `variant="soft"`. */
describe("Button — soft variant + xl radius", () => {
  it('variant="soft" renders the soft surface (not the primary fallback)', () => {
    render(<Button variant="soft">Add</Button>);
    const btn = screen.getByRole("button", { name: "Add" });
    expect(btn).toHaveClass("btn-base", "btn-soft", "btn-size-lg", "btn-rounded-md");
    expect(btn).not.toHaveClass("btn-primary");
    expect(btn).toHaveAttribute("data-variant", "soft");
  });

  it("soft: click and keyboard activate; disabled and loading block", async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button variant="soft" onClick={onClick}>Add</Button>);
    const btn = screen.getByRole("button", { name: "Add" });
    await userEvent.click(btn);
    btn.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
    rerender(<Button variant="soft" onClick={onClick} disabled>Add</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    rerender(<Button variant="soft" onClick={onClick} loading>Add</Button>);
    const busy = screen.getByRole("button", { name: "Add" });
    await userEvent.click(busy);
    expect(onClick).toHaveBeenCalledTimes(3);
    expect(busy).toHaveAttribute("aria-busy", "true");
  });

  it("soft icon-only keeps its accessible name", () => {
    render(<Button variant="soft" icon={<svg aria-hidden="true" />} ariaLabel="Clear filters" />);
    expect(screen.getByRole("button", { name: "Clear filters" })).toHaveClass("btn-soft", "btn-icon-only-lg");
  });

  it("soft has no axe violations (rest, disabled, icon-only)", async () => {
    const { container } = render(
      <div>
        <Button variant="soft">Add</Button>
        <Button variant="soft" disabled>Add disabled</Button>
        <Button variant="soft" icon={<svg aria-hidden="true" />} ariaLabel="Filter" rounded="xl" />
      </div>,
    );
    const res = await axe.run(container);
    expect(res.violations).toEqual([]);
  });

  it.each(["6", "xl"] as const)('rounded="%s" adds btn-rounded-%s (12px) instead of the default radius', (r) => {
    render(<Button rounded={r}>R</Button>);
    const btn = screen.getByRole("button", { name: "R" });
    expect(btn).toHaveClass(`btn-rounded-${r}`);
    expect(btn).not.toHaveClass("btn-rounded-md");
  });

  it("default variant / radius are unchanged", () => {
    render(<Button>Plain</Button>);
    const btn = screen.getByRole("button", { name: "Plain" });
    expect(btn).toHaveClass("btn-primary", "btn-rounded-md");
    expect(btn).toHaveAttribute("data-variant", "primary");
  });
});

describe("tokens.css — slice C contract", () => {
  const css = readFileSync(join(__dirname, "../../../design-system/tokens.css"), "utf8");

  it("defines --radius-xl (12px) next to --radius-card and the display type step", () => {
    expect(css).toMatch(/--radius-xl:\s*12px;/);
    expect(css).toMatch(/--radius-card:\s*10px;/);
    expect(css).toMatch(/--text-display-size:\s*1\.75rem;/);
    expect(css).toMatch(/--text-display-line-height:\s*[\d.]+;/);
    expect(css).toMatch(/--text-display-weight:\s*\d+;/);
  });

  it("btn-rounded-6 / -xl read --radius-xl", () => {
    expect(css).toMatch(/\.btn-rounded-6,\s*\.btn-rounded-xl\)\s*\{\s*border-radius:\s*var\(--radius-xl/);
  });

  it("soft tokens are defined once for every theme root and the rest/hover/active/disabled rules use them", () => {
    for (const t of ["bg", "text", "hover-bg", "active-bg", "disabled-bg", "disabled-text"]) {
      expect(css, `--button-soft-${t}`).toMatch(new RegExp(`--button-soft-${t}:\\s*[^;]+;`));
    }
    for (const state of [":hover:not(", ":active:not(", ":is(:disabled"]) {
      expect(css).toContain(`:is(button, a).btn-soft${state}`);
    }
    // The base block that declares the soft tokens covers every theme root (incl. nested [data-theme]).
    const rules = [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)];
    const base = rules.find((r) => r[2].includes("--button-soft-bg: var(--color-fill-muted)"));
    const selector = base?.[1] ?? "";
    expect(selector).toContain("[data-theme]");
    expect(selector).toContain(".dark");
  });
});
