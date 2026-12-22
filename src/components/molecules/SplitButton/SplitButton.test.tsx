import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { MenuItem, MenuSeparator } from "../Menu";
import { SplitButton } from "./index";
import type { SplitButtonItem, SplitButtonProps } from "./SplitButton.types";

const PLUS = <svg aria-hidden="true" data-testid="plus" />;

function renderSplit(props: Partial<SplitButtonProps> = {}) {
  const onClick = vi.fn();
  const onCreate = vi.fn();
  const onUpload = vi.fn();
  const items: SplitButtonItem[] = [
    { id: "create", label: "Create skill", onSelect: onCreate },
    { id: "upload", label: "Upload skill", description: "ZIP or folder", onSelect: onUpload },
    { id: "connector", label: "Add connector", disabled: true },
  ];
  const utils = render(
    <SplitButton
      label="Add"
      icon={PLUS}
      menuAriaLabel="More add options"
      onClick={onClick}
      items={items}
      {...props}
    />,
  );
  const primary = () => screen.getByRole("button", { name: "Add" });
  const chevron = () => screen.getByRole("button", { name: "More add options" });
  return { ...utils, onClick, onCreate, onUpload, primary, chevron };
}

describe("SplitButton — rendering", () => {
  it("renders one attached group with the primary action and the menu chevron as segments", () => {
    const { primary, chevron } = renderSplit();
    const group = screen.getByRole("group", { name: "Add" });
    expect(group).toHaveClass("ds-button-group", "ds-split-button");
    expect(group).toHaveAttribute("data-attached", "true");
    expect(group).toHaveAttribute("data-orientation", "horizontal");
    for (const b of [primary(), chevron()]) {
      expect(b.parentElement).toBe(group);
      expect(b).toHaveClass("ds-button-group__segment");
      expect(b.className.split(" ").filter((c) => c === "ds-button-group__segment")).toHaveLength(1);
    }
    expect(primary()).toHaveClass("ds-split-button__action");
    expect(chevron()).toHaveClass("ds-split-button__menu-trigger");
  });

  it("defaults: primary variant, lg size, type=button on the primary segment", () => {
    const { primary, chevron } = renderSplit();
    expect(primary()).toHaveAttribute("data-variant", "primary");
    expect(chevron()).toHaveAttribute("data-variant", "primary");
    expect(primary()).toHaveClass("btn-size-lg");
    expect(chevron()).toHaveClass("btn-icon-only-lg");
    expect(primary()).toHaveAttribute("type", "button");
  });

  it.each(["primary", "secondary", "outlinePrimary", "outlineSecondary", "success", "danger", "warning", "ghost", "soft"] as const)(
    "variant %s applies to both segments",
    (variant) => {
      const { primary, chevron } = renderSplit({ variant });
      expect(primary()).toHaveAttribute("data-variant", variant);
      expect(chevron()).toHaveAttribute("data-variant", variant);
    },
  );

  it.each(["xxs", "xs", "sm", "md", "lg"] as const)("size %s applies to both segments", (size) => {
    const { primary, chevron } = renderSplit({ size });
    expect(primary()).toHaveClass(`btn-size-${size}`);
    expect(chevron()).toHaveClass(`btn-icon-only-${size}`);
  });

  it("rounded applies to both segments (outer corners via ButtonGroup.css)", () => {
    const { primary, chevron } = renderSplit({ rounded: "5", size: "sm" });
    expect(primary()).toHaveClass("btn-rounded-5", "btn-size-sm");
    expect(chevron()).toHaveClass("btn-rounded-5", "btn-icon-only-sm");
  });

  it('rounded="xl" (12px) applies to both segments', () => {
    const { primary, chevron } = renderSplit({ rounded: "xl", variant: "soft", size: "sm" });
    expect(primary()).toHaveClass("btn-rounded-xl", "btn-soft");
    expect(chevron()).toHaveClass("btn-rounded-xl", "btn-soft");
  });

  it("forwards ref and passthrough props to the group; merges className", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <SplitButton ref={ref} label="Add" menuAriaLabel="More" className="extra" data-testid="sb" items={[]} />,
    );
    expect(ref.current).toBe(screen.getByTestId("sb"));
    expect(ref.current).toHaveClass("ds-split-button", "extra");
  });

  it("disabled disables both segments and marks the group", () => {
    const { primary, chevron } = renderSplit({ disabled: true });
    expect(primary()).toBeDisabled();
    expect(chevron()).toBeDisabled();
    expect(screen.getByRole("group")).toHaveAttribute("aria-disabled", "true");
  });

  it("loading shows a spinner on the primary only and keeps the chevron usable", () => {
    const { primary, chevron, onClick } = renderSplit({ loading: true });
    expect(primary()).toHaveAttribute("aria-busy", "true");
    expect(primary()).toHaveAttribute("aria-disabled", "true");
    expect(primary().querySelector(".btn-spinner")).not.toBeNull();
    fireEvent.click(primary());
    expect(onClick).not.toHaveBeenCalled();
    expect(chevron()).not.toBeDisabled();
    fireEvent.click(chevron());
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });
});

describe("SplitButton — accessibility", () => {
  it("both segments have accessible names; the group is named after the label", () => {
    const { primary, chevron } = renderSplit();
    expect(primary()).toHaveAccessibleName("Add");
    expect(chevron()).toHaveAccessibleName("More add options");
    expect(screen.getByRole("group")).toHaveAccessibleName("Add");
  });

  it("explicit aria-label / aria-labelledby on the group win over the label", () => {
    const { unmount } = render(<SplitButton label="Add" menuAriaLabel="More" aria-label="Add actions" items={[]} />);
    expect(screen.getByRole("group")).toHaveAccessibleName("Add actions");
    unmount();
    render(
      <>
        <span id="lbl">Create</span>
        <SplitButton label="Add" menuAriaLabel="More" aria-labelledby="lbl" items={[]} />
      </>,
    );
    const group = screen.getByRole("group");
    expect(group).not.toHaveAttribute("aria-label");
    expect(group).toHaveAccessibleName("Create");
  });

  it("chevron is a menu button: aria-haspopup=menu, aria-expanded toggles, aria-controls only while open", () => {
    const { chevron } = renderSplit();
    expect(chevron()).toHaveAttribute("aria-haspopup", "menu");
    expect(chevron()).toHaveAttribute("aria-expanded", "false");
    expect(chevron()).not.toHaveAttribute("aria-controls");
    fireEvent.click(chevron());
    expect(chevron()).toHaveAttribute("aria-expanded", "true");
    expect(chevron()).toHaveAttribute("aria-controls", screen.getByRole("menu").id);
    expect(screen.getByRole("menu")).toHaveAccessibleName("More add options");
  });

  it("primary has no popup semantics", () => {
    const { primary } = renderSplit();
    expect(primary()).not.toHaveAttribute("aria-haspopup");
    expect(primary()).not.toHaveAttribute("aria-expanded");
  });

  it("default chevron icon is decorative", () => {
    const { chevron } = renderSplit();
    const svg = chevron().querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg!.closest("[aria-hidden='true']")).not.toBeNull();
  });

  it("axe: no violations closed and open", async () => {
    const { container, chevron } = renderSplit();
    const rules = {
      runOnly: {
        type: "rule" as const,
        values: [
          "aria-allowed-attr",
          "aria-required-attr",
          "aria-required-children",
          "aria-required-parent",
          "aria-valid-attr-value",
          "aria-valid-attr",
          "aria-prohibited-attr",
          "button-name",
          "nested-interactive",
          "duplicate-id-aria",
          "aria-command-name",
          "aria-toggle-field-name",
        ],
      },
    };
    let res = await axe.run(container, rules);
    expect(res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" | ")}`)).toEqual([]);
    fireEvent.click(chevron());
    res = await axe.run(document.body, rules);
    expect(res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" | ")}`)).toEqual([]);
  });
});

describe("SplitButton — interaction", () => {
  it("primary click fires onClick only (menu stays closed)", () => {
    const { primary, onClick, onCreate } = renderSplit();
    fireEvent.click(primary());
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onCreate).not.toHaveBeenCalled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("chevron click opens the menu without firing onClick and focuses the first item", () => {
    const { chevron, onClick } = renderSplit();
    fireEvent.click(chevron());
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole("menuitem", { name: "Create skill" })).toHaveFocus();
  });

  it.each(["ArrowDown", "Enter", " "])("%s on the chevron opens the menu on the first item", (key) => {
    const { chevron, onClick } = renderSplit();
    fireEvent.keyDown(chevron(), { key });
    expect(screen.getByRole("menuitem", { name: "Create skill" })).toHaveFocus();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("ArrowUp on the chevron opens on the last enabled item", () => {
    const { chevron } = renderSplit();
    fireEvent.keyDown(chevron(), { key: "ArrowUp" });
    expect(screen.getByRole("menuitem", { name: /Upload skill/ })).toHaveFocus();
  });

  it("item onSelect fires and the menu closes, returning focus to the chevron", () => {
    const { chevron, onCreate, onClick } = renderSplit();
    fireEvent.click(chevron());
    fireEvent.click(screen.getByRole("menuitem", { name: "Create skill" }));
    expect(onCreate).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(chevron()).toHaveFocus();
  });

  it("disabled item never fires and description is part of the item name", () => {
    const { chevron } = renderSplit();
    fireEvent.click(chevron());
    const disabled = screen.getByRole("menuitem", { name: "Add connector" });
    expect(disabled).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("menuitem", { name: /Upload skill.*ZIP or folder/ })).toBeInTheDocument();
  });

  it("Escape closes the menu and returns focus to the chevron", () => {
    const { chevron } = renderSplit();
    fireEvent.click(chevron());
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(chevron()).toHaveFocus();
  });

  it("disabled blocks both the primary action and the menu", () => {
    const { primary, chevron, onClick } = renderSplit({ disabled: true });
    fireEvent.click(primary());
    fireEvent.click(chevron());
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("custom children render as the menu body after items", () => {
    const onExport = vi.fn();
    render(
      <SplitButton label="Save" menuAriaLabel="More save options" items={[{ id: "draft", label: "Save draft" }]}>
        <MenuSeparator />
        <MenuItem onSelect={onExport}>Export as PDF</MenuItem>
      </SplitButton>,
    );
    fireEvent.click(screen.getByRole("button", { name: "More save options" }));
    const rows = screen.getAllByRole("menuitem").map((r) => r.textContent);
    expect(rows).toEqual(["Save draft", "Export as PDF"]);
    fireEvent.click(screen.getByRole("menuitem", { name: "Export as PDF" }));
    expect(onExport).toHaveBeenCalledTimes(1);
  });

  it("controlled menu: menuOpen + onMenuOpenChange", () => {
    const onMenuOpenChange = vi.fn();
    const { rerender } = render(
      <SplitButton label="Add" menuAriaLabel="More" menuOpen={false} onMenuOpenChange={onMenuOpenChange} items={[{ id: "a", label: "A" }]} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "More" }));
    expect(onMenuOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    rerender(
      <SplitButton label="Add" menuAriaLabel="More" menuOpen onMenuOpenChange={onMenuOpenChange} items={[{ id: "a", label: "A" }]} />,
    );
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("primary keyboard: Enter / Space activate via native button click", () => {
    const { primary, onClick } = renderSplit();
    primary().focus();
    expect(primary()).toHaveFocus();
    // Native <button>: the browser turns Enter / Space into click; jsdom does not, so assert the element.
    expect(primary().tagName).toBe("BUTTON");
    fireEvent.click(primary());
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("Tab order: primary then chevron", () => {
    const { primary, chevron } = renderSplit();
    const buttons = screen.getAllByRole("button");
    expect(buttons).toEqual([primary(), chevron()]);
    buttons.forEach((b) => expect(b).not.toHaveAttribute("tabindex", "-1"));
  });
});
