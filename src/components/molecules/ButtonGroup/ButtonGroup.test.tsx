import React from "react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Button from "../../atoms/Button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "../Menu";
import { Tooltip } from "../Tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "../Popover";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  useButtonGroupContext,
} from "./index";

describe("ButtonGroup — structure & a11y", () => {
  it("renders role=group with the accessible name and default attributes", () => {
    render(
      <ButtonGroup aria-label="Document actions">
        <Button>Archive</Button>
        <Button>Report</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Document actions" });
    expect(group).toHaveAttribute("data-orientation", "horizontal");
    expect(group).toHaveAttribute("data-attached", "true");
    expect(group).not.toHaveAttribute("aria-disabled");
    expect(group).not.toHaveAttribute("data-full-width");
    within(group)
      .getAllByRole("button")
      .forEach((b) => expect(b).toHaveClass("ds-button-group__segment"));
  });

  it("forwards ref to the group element", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <ButtonGroup ref={ref} aria-label="x">
        <Button>A</Button>
      </ButtonGroup>,
    );
    expect(ref.current).toBe(screen.getByRole("group"));
  });

  it("supports vertical orientation and detached layout", () => {
    render(
      <ButtonGroup aria-label="v" orientation="vertical" attached={false}>
        <Button>A</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group");
    expect(group).toHaveAttribute("data-orientation", "vertical");
    expect(group).toHaveAttribute("data-attached", "false");
  });

  it("marks fullWidth", () => {
    render(
      <ButtonGroup aria-label="w" fullWidth>
        <Button>A</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("group")).toHaveAttribute("data-full-width", "true");
  });

  it("keeps buttons reachable in Tab order (native buttons)", () => {
    render(
      <ButtonGroup aria-label="t">
        <Button>One</Button>
        <Button>Two</Button>
      </ButtonGroup>,
    );
    const [one, two] = screen.getAllByRole("button");
    expect(one).not.toHaveAttribute("tabindex", "-1");
    expect(two).not.toHaveAttribute("tabindex", "-1");
    one.focus();
    expect(one).toHaveFocus();
  });
});

describe("ButtonGroup — cascade (child props win)", () => {
  it("cascades size and variant to Buttons that do not set them", () => {
    render(
      <ButtonGroup aria-label="c" size="sm" variant="outlinePrimary">
        <Button>Inherit</Button>
        <Button size="lg" variant="danger">
          Own
        </Button>
      </ButtonGroup>,
    );
    const inherit = screen.getByRole("button", { name: "Inherit" });
    expect(inherit).toHaveClass("btn-size-sm", "btn-outline-primary");
    const own = screen.getByRole("button", { name: "Own" });
    expect(own).toHaveClass("btn-size-lg", "btn-danger");
    expect(own).not.toHaveClass("btn-size-sm");
  });

  it("disabled cascades, blocks clicks and sets aria-disabled on the group", () => {
    const onClick = vi.fn();
    render(
      <ButtonGroup aria-label="d" disabled>
        <Button onClick={onClick}>A</Button>
        <Button disabled={false}>Opt-out</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("group")).toHaveAttribute("aria-disabled", "true");
    const a = screen.getByRole("button", { name: "A" });
    expect(a).toBeDisabled();
    fireEvent.click(a);
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Opt-out" })).not.toBeDisabled();
  });

  it("buttons stay clickable when the group is enabled", () => {
    const onClick = vi.fn();
    render(
      <ButtonGroup aria-label="e">
        <Button onClick={onClick}>Go</Button>
      </ButtonGroup>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("nested groups inherit size/variant/disabled from the parent", () => {
    render(
      <ButtonGroup aria-label="outer" size="xs" variant="secondary" disabled>
        <ButtonGroup aria-label="inner">
          <Button>Nested</Button>
        </ButtonGroup>
      </ButtonGroup>,
    );
    const nested = screen.getByRole("button", { name: "Nested" });
    expect(nested).toHaveClass("btn-size-xs", "btn-secondary");
    expect(nested).toBeDisabled();
  });

  it("exposes context to non-direct descendants via useButtonGroupContext", () => {
    function Probe() {
      const ctx = useButtonGroupContext();
      return <span data-testid="probe">{`${ctx?.size}|${ctx?.variant}|${String(ctx?.disabled)}`}</span>;
    }
    render(
      <ButtonGroup aria-label="p" size="md" variant="ghost">
        <div>
          <Probe />
        </div>
      </ButtonGroup>,
    );
    expect(screen.getByTestId("probe")).toHaveTextContent("md|ghost|false");
  });

  it("useButtonGroupContext returns null outside a group", () => {
    function Probe() {
      return <span data-testid="probe">{useButtonGroupContext() === null ? "none" : "some"}</span>;
    }
    render(<Probe />);
    expect(screen.getByTestId("probe")).toHaveTextContent("none");
  });
});

describe("ButtonGroupSeparator / ButtonGroupText", () => {
  it("separator defaults to the perpendicular orientation", () => {
    render(
      <ButtonGroup aria-label="s">
        <Button>A</Button>
        <ButtonGroupSeparator />
        <Button>B</Button>
      </ButtonGroup>,
    );
    const sep = screen.getByRole("separator");
    expect(sep).toHaveAttribute("aria-orientation", "vertical");
  });

  it("separator throws outside a ButtonGroup", () => {
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<ButtonGroupSeparator />)).toThrow(/within <ButtonGroup>/);
    err.mockRestore();
  });

  it("text renders a span or merges into its child with asChild", () => {
    render(
      <ButtonGroup aria-label="txt">
        <ButtonGroupText>Label</ButtonGroupText>
        <ButtonGroupText asChild>
          <label htmlFor="x">Field</label>
        </ButtonGroupText>
      </ButtonGroup>,
    );
    expect(screen.getByText("Label").tagName).toBe("SPAN");
    const label = screen.getByText("Field");
    expect(label.tagName).toBe("LABEL");
    expect(label).toHaveClass("ds-button-group__text");
  });
});

describe("ButtonGroup — nested triggers join as segments (Menu / Tooltip wrappers)", () => {
  function SplitComposition(props: { disabled?: boolean; size?: "sm" | "md" }) {
    return (
      <ButtonGroup aria-label="Add" variant="primary" size={props.size ?? "md"} disabled={props.disabled}>
        <Button>Add</Button>
        <Menu>
          <MenuTrigger asChild>
            <Button ariaLabel="More add options" icon={<svg aria-hidden="true" />} />
          </MenuTrigger>
          <MenuContent placement="bottom-end">
            <MenuItem>Create skill</MenuItem>
          </MenuContent>
        </Menu>
        <Tooltip content="Import from file">
          <Button variant="secondary">Import</Button>
        </Tooltip>
      </ButtonGroup>
    );
  }

  it("Menu- and Tooltip-wrapped Buttons are DOM children of the group and carry the segment class", () => {
    render(<SplitComposition />);
    const group = screen.getByRole("group", { name: "Add" });
    const chevron = screen.getByRole("button", { name: "More add options" });
    const tooltipped = screen.getByRole("button", { name: "Import" });
    for (const b of [screen.getByRole("button", { name: "Add" }), chevron, tooltipped]) {
      expect(b.parentElement).toBe(group);
      expect(b).toHaveClass("ds-button-group__segment");
      expect(b.className.split(" ").filter((c) => c === "ds-button-group__segment")).toHaveLength(1);
    }
    expect(chevron).toHaveAttribute("aria-haspopup", "menu");
  });

  it("cascades group size / variant to nested segments; own props still win", () => {
    render(<SplitComposition size="sm" />);
    const chevron = screen.getByRole("button", { name: "More add options" });
    expect(chevron).toHaveAttribute("data-variant", "primary");
    expect(chevron).toHaveClass("btn-icon-only-sm");
    const tooltipped = screen.getByRole("button", { name: "Import" });
    expect(tooltipped).toHaveAttribute("data-variant", "secondary");
    expect(tooltipped).toHaveClass("btn-size-sm");
  });

  it("attached size=\"sm\" + Menu-wrapped icon-only trigger: both segments get the sm tier (no lg 48px chevron)", () => {
    render(
      <ButtonGroup aria-label="Add" attached size="sm">
        <Button icon={<svg aria-hidden="true" />}>Add</Button>
        <Menu>
          <MenuTrigger asChild>
            <Button icon={<svg aria-hidden="true" />} ariaLabel="More add options" />
          </MenuTrigger>
          <MenuContent>
            <MenuItem>Create skill</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>,
    );
    const add = screen.getByRole("button", { name: "Add" });
    const chevron = screen.getByRole("button", { name: "More add options" });
    expect(add).toHaveClass("btn-size-sm");
    expect(chevron).toHaveClass("btn-icon-only-sm");
    expect(chevron).not.toHaveClass("btn-icon-only-lg");
    expect(add).not.toHaveClass("btn-size-lg");
  });

  it("group rounded cascades to direct and nested segments; a segment's own rounded wins", () => {
    render(
      <ButtonGroup aria-label="R" rounded="5">
        <Button>One</Button>
        <Menu>
          <MenuTrigger asChild>
            <Button ariaLabel="More" icon={<svg aria-hidden="true" />} />
          </MenuTrigger>
          <MenuContent>
            <MenuItem>x</MenuItem>
          </MenuContent>
        </Menu>
        <Button rounded="pill">Own</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("button", { name: "One" })).toHaveClass("btn-rounded-5");
    expect(screen.getByRole("button", { name: "More" })).toHaveClass("btn-rounded-5");
    const own = screen.getByRole("button", { name: "Own" });
    expect(own).toHaveClass("btn-rounded-pill");
    expect(own).not.toHaveClass("btn-rounded-5");
  });

  it("without group rounded, segments keep the Button default radius class", () => {
    render(
      <ButtonGroup aria-label="D">
        <Button>A</Button>
        <Button rounded="5">B</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("button", { name: "A" })).toHaveClass("btn-rounded-md");
    expect(screen.getByRole("button", { name: "B" })).toHaveClass("btn-rounded-5");
  });

  it("group disabled reaches nested segments", () => {
    render(<SplitComposition disabled />);
    expect(screen.getByRole("button", { name: "More add options" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Import" })).toBeDisabled();
  });

  it("the nested chevron still opens its menu (click + ArrowDown)", () => {
    render(<SplitComposition />);
    const chevron = screen.getByRole("button", { name: "More add options" });
    fireEvent.click(chevron);
    expect(screen.getByRole("menuitem", { name: "Create skill" })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    fireEvent.keyDown(chevron, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Create skill" })).toHaveFocus();
  });

  it("Buttons inside portalled content opened from a group are not segments and get no cascade", () => {
    render(
      <ButtonGroup aria-label="Filters" size="xs" variant="danger">
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button>Filter</Button>
          </PopoverTrigger>
          <PopoverContent aria-label="Filter options">
            <Button>Apply</Button>
          </PopoverContent>
        </Popover>
      </ButtonGroup>,
    );
    expect(screen.getByRole("button", { name: "Filter" })).toHaveClass("ds-button-group__segment");
    const apply = screen.getByRole("button", { name: "Apply" });
    expect(apply).not.toHaveClass("ds-button-group__segment");
    expect(apply).toHaveAttribute("data-variant", "primary");
    expect(apply).toHaveClass("btn-size-lg");
  });

  it("a Button wrapped in an element (not DOM-less) is not treated as a segment", () => {
    render(
      <ButtonGroup aria-label="w" size="sm">
        <span>
          <Button>Inside span</Button>
        </span>
      </ButtonGroup>,
    );
    const b = screen.getByRole("button", { name: "Inside span" });
    expect(b).not.toHaveClass("ds-button-group__segment");
    expect(b).toHaveClass("btn-size-lg");
  });

  it("a Button outside any group never gets the segment class", () => {
    render(<Button>Alone</Button>);
    expect(screen.getByRole("button", { name: "Alone" })).not.toHaveClass("ds-button-group__segment");
  });
});

describe("ButtonGroup — soft variant + xl radius (Atlas slice C)", () => {
  const css = readFileSync(join(__dirname, "ButtonGroup.css"), "utf8");

  it('variant="soft" and rounded="xl" cascade to direct and Menu-nested segments', () => {
    render(
      <ButtonGroup aria-label="Add" variant="soft" rounded="xl" size="sm">
        <Button>Add</Button>
        <Menu>
          <MenuTrigger asChild>
            <Button icon={<svg aria-hidden="true" />} ariaLabel="More add options" />
          </MenuTrigger>
          <MenuContent>
            <MenuItem>Upload</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>,
    );
    for (const name of ["Add", "More add options"]) {
      const seg = screen.getByRole("button", { name });
      expect(seg).toHaveClass("ds-button-group__segment", "btn-soft", "btn-rounded-xl");
      expect(seg).toHaveAttribute("data-variant", "soft");
    }
  });

  it("soft is a solid variant for the divider seam, and 6 / xl set the outer segment radius", () => {
    expect(css).toMatch(/\[data-variant="soft"\]\s*\)::before/);
    expect(css).toMatch(/\.btn-rounded-6,\s*\.btn-rounded-xl\)\s*\{\s*--ds-segment-radius:\s*var\(--radius-xl/);
  });

  it("disabled soft group disables segments", () => {
    render(
      <ButtonGroup aria-label="View" variant="soft" disabled>
        <Button>Day</Button>
        <Button>Week</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole("button", { name: "Day" })).toBeDisabled();
    expect(screen.getByRole("group", { name: "View" })).toHaveAttribute("aria-disabled", "true");
  });
});
