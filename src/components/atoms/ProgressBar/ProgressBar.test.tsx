import React from "react";
import { render, screen } from "@testing-library/react";
import ProgressBar from "./index";

describe("ProgressBar", () => {
  it("renders with value", () => {
    render(<ProgressBar value={50} />);
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("renders with max", () => {
    render(<ProgressBar value={25} max={100} />);
    expect(screen.getByText("25%")).toBeInTheDocument();
  });
});

describe("ProgressBar line defaults", () => {
  const track = () => screen.getByRole("progressbar").lastElementChild as HTMLElement;
  const fill = () => track().firstElementChild as HTMLElement;

  it("is a slim bar with a visible track and the theme's accent fill", () => {
    render(<ProgressBar value={80} />);
    expect(track().style.height).toBe("0.5rem");
    expect(track().style.background).toBe("var(--color-border-subtle)");
    expect(fill().style.background).toBe("var(--color-accent-line, var(--button-primary-default-bg, var(--color-brand-primary)))");
  });

  it("takes its thickness from size, and height still wins", () => {
    const { unmount } = render(<ProgressBar value={40} size="sm" />);
    expect(track().style.height).toBe("0.375rem");
    unmount();
    render(<ProgressBar value={40} size="sm" height="12px" />);
    expect(track().style.height).toBe("12px");
  });

  it("keeps custom track and fill colours", () => {
    render(<ProgressBar value={10} trackColor="red" customColor="blue" />);
    expect(track().style.background).toBe("red");
    expect(fill().style.background).toBe("blue");
  });
});
