import React from "react";
import { render, screen } from "@testing-library/react";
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
