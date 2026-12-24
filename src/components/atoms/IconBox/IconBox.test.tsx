import React from "react";
import { render, screen } from "@testing-library/react";
import IconBox from "./index";

describe("IconBox", () => {
  it("is decorative by default", () => {
    const { container } = render(<IconBox>★</IconBox>);
    const box = container.querySelector(".ds-icon-box");
    expect(box).toHaveAttribute("aria-hidden", "true");
    expect(box).not.toHaveAttribute("role");
  });

  it("exposes an accessible name when label is set", () => {
    render(<IconBox label="Tokens">★</IconBox>);
    expect(screen.getByRole("img", { name: "Tokens" })).toBeInTheDocument();
  });

  it("reflects tone, size, and shape as data attributes", () => {
    const { container } = render(
      <IconBox tone="strong" size="xl" shape="circle">
        ★
      </IconBox>,
    );
    const box = container.querySelector(".ds-icon-box");
    expect(box).toHaveAttribute("data-tone", "strong");
    expect(box).toHaveAttribute("data-size", "xl");
    expect(box).toHaveAttribute("data-shape", "circle");
  });

  it("draws the border by default and omits data-bordered", () => {
    const { container } = render(<IconBox>★</IconBox>);
    expect(container.querySelector(".ds-icon-box")).not.toHaveAttribute("data-bordered");
  });

  it("marks the box borderless when bordered is false", () => {
    const { container } = render(
      <IconBox bordered={false} tone="outline">
        ★
      </IconBox>,
    );
    const box = container.querySelector(".ds-icon-box");
    expect(box).toHaveAttribute("data-bordered", "false");
    expect(box).toHaveAttribute("data-tone", "outline");
  });
});

describe("IconBox numeric size", () => {
  it.each([
    [40, "18px"],
    [48, "22px"],
  ])("%ipx box has a %s icon and keeps the caller's style", (size, icon) => {
    const { container } = render(
      <IconBox size={size} style={{ margin: 4 }}>
        x
      </IconBox>,
    );
    const box = container.querySelector<HTMLElement>(".ds-icon-box")!;
    expect(box.style.getPropertyValue("--icon-box-size")).toBe(`${size}px`);
    expect(box.style.getPropertyValue("--icon-box-icon")).toBe(icon);
    expect(box.style.margin).toBe("4px");
    expect(box).toHaveAttribute("data-size", "custom");
  });

  it("presets set no inline size", () => {
    const { container } = render(<IconBox size="lg">x</IconBox>);
    expect(container.querySelector(".ds-icon-box")).not.toHaveAttribute("style");
  });
});
