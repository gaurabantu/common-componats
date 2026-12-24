import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import axe from "axe-core";
import TextInputSearch from "./index";

describe("TextInputSearch", () => {
  it("renders search input", () => {
    render(<TextInputSearch value="" onChange={() => {}} />);
    expect(screen.getByRole("search")).toBeInTheDocument();
  });

  it("renders with placeholder", () => {
    render(<TextInputSearch value="" onChange={() => {}} placeholder="Search..." />);
    expect(screen.getByPlaceholderText("Search...")).toBeInTheDocument();
  });

  it('renders trailing Button (icon mode) when showSearchButton', () => {
    render(<TextInputSearch value="" onChange={() => {}} showSearchButton />);
    expect(screen.getByRole("button", { name: "Search" })).toBeInTheDocument();
  });

  it('renders labeled text Button when searchButtonDisplay="text"', () => {
    render(
      <TextInputSearch value="" onChange={() => {}} showSearchButton searchButtonDisplay="text" searchButtonLabel="Go" />
    );
    expect(screen.getByRole("button", { name: "Go" })).toBeInTheDocument();
  });

  it("forwards ref to the native search input", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<TextInputSearch ref={ref} value="" onChange={() => {}} />);
    expect(ref.current).toBe(screen.getByRole("searchbox"));
  });
});

describe("TextInputSearch — ids (H-SEARCH-1)", () => {
  it("gives each instance a unique default id so labels bind to their own input", () => {
    render(
      <>
        <TextInputSearch value="" onChange={() => {}} ariaLabel="Search people" />
        <TextInputSearch value="" onChange={() => {}} ariaLabel="Search teams" />
      </>,
    );
    const inputs = screen.getAllByRole("searchbox");
    expect(inputs).toHaveLength(2);
    expect(inputs[0].id).toBeTruthy();
    expect(inputs[0].id).not.toBe(inputs[1].id);
    const [a, b] = screen.getAllByRole("search");
    expect(a.getAttribute("aria-labelledby")).not.toBe(b.getAttribute("aria-labelledby"));
    // Each label's for= points at its own input; landmarks get distinct names.
    expect(document.querySelector(`label[for="${inputs[0].id}"]`)).toHaveTextContent("Search people");
    expect(document.querySelector(`label[for="${inputs[1].id}"]`)).toHaveTextContent("Search teams");
    expect(screen.getByRole("search", { name: "Search people" })).toBeInTheDocument();
    expect(screen.getByRole("search", { name: "Search teams" })).toBeInTheDocument();
  });

  it("an explicit id still wins (input, label and error ids derive from it)", () => {
    render(<TextInputSearch id="site-search" value="" onChange={() => {}} errorMessage="Too short" />);
    const input = screen.getByRole("searchbox");
    expect(input).toHaveAttribute("id", "site-search");
    expect(screen.getByRole("search")).toHaveAttribute("aria-labelledby", "site-search-label");
    expect(document.getElementById("site-search-error")).toHaveTextContent("Too short");
    expect(input.getAttribute("aria-describedby") ?? "").toContain("site-search-error");
  });
});

describe("TextInputSearch — fieldVariant / fieldRounded (Atlas #1)", () => {
  const shell = (container: HTMLElement) =>
    container.querySelector(".ds-input-search__field") as HTMLElement;

  it("defaults to the outlined shell with the 4px corner (unchanged look)", () => {
    const { container } = render(<TextInputSearch value="" onChange={() => {}} />);
    const root = screen.getByRole("search");
    expect(root).toHaveAttribute("data-field-variant", "outlined");
    expect(root).not.toHaveClass("ds-input-search--filled");
    expect(shell(container).style.borderRadius).toBe("var(--field-radius, var(--radius-base, 4px))");
    expect(shell(container).style.backgroundColor).toBe("var(--ucs-field-bg, var(--field-bg, var(--color-bg-surface)))");
  });

  it('fieldVariant="filled" adds the filled modifier on the search root', () => {
    render(<TextInputSearch value="" onChange={() => {}} fieldVariant="filled" />);
    const root = screen.getByRole("search");
    expect(root).toHaveClass("ds-input-search--filled");
    expect(root).toHaveAttribute("data-field-variant", "filled");
  });

  it("marks the filled shell invalid when errorMessage is set", () => {
    render(<TextInputSearch value="" onChange={() => {}} fieldVariant="filled" errorMessage="Bad query" />);
    expect(screen.getByRole("search")).toHaveClass("ds-input-search--invalid");
    expect(screen.getByRole("searchbox")).toHaveAttribute("aria-invalid", "true");
  });

  it.each([
    ["borderless", "transparent"],
    ["outlined", "var(--ucs-field-bg, var(--field-bg, var(--color-bg-surface)))"],
  ] as const)('fieldVariant="%s" reaches the field shell', (fv, bg) => {
    const { container } = render(<TextInputSearch value="" onChange={() => {}} fieldVariant={fv} />);
    expect(shell(container).style.backgroundColor).toBe(bg);
  });

  it("fieldRounded applies to the field shell", () => {
    const { container } = render(<TextInputSearch value="" onChange={() => {}} fieldRounded="5" />);
    expect(shell(container).style.borderRadius).toBe("var(--radius-lg, 8px)");
  });

  it("integrated action's right corners follow fieldRounded", () => {
    const { container } = render(
      <TextInputSearch value="" onChange={() => {}} showSearchButton fieldRounded="pill" />,
    );
    const btn = screen.getByRole("button", { name: "Search" });
    expect(btn.style.borderTopRightRadius).toBe("9999px");
    expect(btn.style.borderBottomRightRadius).toBe("9999px");
    expect(btn.style.borderTopLeftRadius).toBe("0px");
    expect(shell(container).style.getPropertyValue("--ucs-textfield-outer-radius")).toBe("9999px");
  });

  it('fieldRounded="xl" (12px) reaches the shell and the integrated action\'s right corners', () => {
    const { container } = render(
      <TextInputSearch value="" onChange={() => {}} showSearchButton fieldVariant="filled" fieldRounded="xl" />,
    );
    expect(shell(container).style.borderRadius).toBe("var(--radius-xl, 12px)");
    const btn = screen.getByRole("button", { name: "Search" });
    expect(btn.style.borderTopRightRadius).toBe("var(--radius-xl, 12px)");
    expect(btn.style.borderBottomRightRadius).toBe("var(--radius-xl, 12px)");
  });

  it("integrated action keeps the 4px corner by default", () => {
    render(<TextInputSearch value="" onChange={() => {}} showSearchButton />);
    expect(screen.getByRole("button", { name: "Search" }).style.borderTopRightRadius).toBe(
      "var(--field-radius, var(--radius-base, 4px))",
    );
  });

  it('fieldVariant="underlined" forces square shell and rail corners', () => {
    const { container } = render(
      <TextInputSearch value="" onChange={() => {}} showSearchButton fieldVariant="underlined" fieldRounded="pill" />,
    );
    expect(shell(container).style.borderRadius).toBe("0px");
    expect(screen.getByRole("button", { name: "Search" }).style.borderTopRightRadius).toBe("0px");
  });

  it("filled field keeps its accessible name, typing and Enter-to-search", () => {
    const onSearch = vi.fn();
    const Demo = () => {
      const [v, setV] = React.useState("");
      return (
        <TextInputSearch value={v} onChange={setV} onSearch={onSearch} fieldVariant="filled" ariaLabel="Find people" />
      );
    };
    render(<Demo />);
    const box = screen.getByRole("searchbox", { name: "Find people" });
    act(() => box.focus());
    expect(box).toHaveFocus();
    fireEvent.change(box, { target: { value: "ada" } });
    fireEvent.keyDown(box, { key: "Enter", code: "Enter" });
    expect(onSearch).toHaveBeenCalledWith("ada");
  });

  it("filled + rounded field has no axe violations", async () => {
    const { container } = render(
      <TextInputSearch value="" onChange={() => {}} fieldVariant="filled" fieldRounded="pill" showSearchButton />,
    );
    const res = await axe.run(container);
    expect(res.violations).toEqual([]);
  });
});
