import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TextInput from "./index";
import { roundedToCssCorner } from "./TextInput.utils";

describe("TextInput", () => {
  it("renders with placeholder", () => {
    render(<TextInput placeholder="Enter text" value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument();
  });

  it("calls onChange when typing", async () => {
    const handleChange = vi.fn();
    render(<TextInput value="" onChange={handleChange} />);
    await userEvent.type(screen.getByRole("textbox"), "hello");
    expect(handleChange).toHaveBeenCalled();
  });

  it("displays value", () => {
    render(<TextInput value="test value" onChange={() => {}} />);
    expect(screen.getByDisplayValue("test value")).toBeInTheDocument();
  });

  it("Show value and Clear are reachable by keyboard and carry no inline style that hides the focus ring", async () => {
    const onChange = vi.fn();
    render(<TextInput type="password" showToggleIcon allowClear value="secret" onChange={onChange} />);
    const clear = screen.getByRole("button", { name: "Clear" });
    const show = screen.getByRole("button", { name: "Show value" });
    for (const button of [clear, show]) {
      expect(button).toHaveClass("ucs-field-affix-button");
      expect(button.getAttribute("style")).not.toMatch(/\ball:|outline/);
    }
    await userEvent.tab();
    await userEvent.tab();
    expect(clear).toHaveFocus();
    await userEvent.tab();
    expect(show).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("button", { name: "Hide value" })).toHaveFocus();
  });

  it("headerSearch keeps spaces in the value", async () => {
    const handleChange = vi.fn();
    render(<TextInput validation="headerSearch" type="search" value="" onChange={handleChange} />);
    await userEvent.type(screen.getByRole("searchbox"), "foo bar baz");
    const final = handleChange.mock.calls.at(-1)?.[0] as string;
    expect(final).toBeDefined();
    expect(final).toContain(" ");
  });

  it("headerSearch pattern removes characters that fail per-code-unit test", async () => {
    const handleChange = vi.fn();
    render(
      <TextInput
        validation="headerSearch"
        type="search"
        value=""
        onChange={handleChange}
        pattern={/[a-zA-Z0-9\s]/}
      />
    );
    await userEvent.type(screen.getByRole("searchbox"), "a@b$c");
    const final = handleChange.mock.calls.at(-1)?.[0] as string;
    expect(final).toBe("abc");
  });

  it("defaults spellcheck and autocorrect hints off unless autoCorrection", () => {
    render(<TextInput value="" onChange={() => {}} />);
    const el = screen.getByRole("textbox") as HTMLInputElement;
    expect(el.getAttribute("spellcheck")).toBe("false");
    expect(el.getAttribute("autocorrect")).toBe("off");
    expect(el.getAttribute("autocapitalize")).toBe("none");
  });

  it("autoCorrection opts into spellcheck and autocorrect hints", () => {
    render(<TextInput value="" onChange={() => {}} autoCorrection />);
    const el = screen.getByRole("textbox") as HTMLInputElement;
    expect(el.getAttribute("spellcheck")).toBe("true");
    expect(el.getAttribute("autocorrect")).toBe("on");
    expect(el.getAttribute("autocapitalize")).toBeNull();
  });

  it("forwards ref to the native input", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<TextInput ref={ref} ariaLabel="Name" />);
    expect(ref.current).toBe(screen.getByRole("textbox", { name: "Name" }));
  });

  it("supports uncontrolled use with defaultValue", async () => {
    const handleChange = vi.fn();
    render(<TextInput ariaLabel="Cell" defaultValue="42" onChange={handleChange} />);
    const el = screen.getByRole("textbox") as HTMLInputElement;
    expect(el.value).toBe("42");
    await userEvent.type(el, "7");
    expect(el.value).toBe("427");
    expect(handleChange).toHaveBeenLastCalledWith("427");
  });

  it("ignores defaultValue when value is set", () => {
    render(<TextInput ariaLabel="Cell" value="controlled" defaultValue="preset" onChange={() => {}} />);
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("controlled");
  });

  it("applies inputClassName and merges inputStyle / style onto the native input", () => {
    render(
      <TextInput
        ariaLabel="Styled"
        className="outer"
        inputClassName="inner"
        style={{ letterSpacing: "1px" }}
        inputStyle={{ paddingLeft: "20px" }}
      />,
    );
    const el = screen.getByRole("textbox");
    expect(el).toHaveClass("inner");
    expect(el).not.toHaveClass("outer");
    expect(el).toHaveStyle({ paddingLeft: "20px", letterSpacing: "1px", width: "100%" });
  });

  it("passes data-* attributes to the native input", () => {
    render(<TextInput ariaLabel="T" data-testid="the-input" />);
    expect(screen.getByTestId("the-input").tagName).toBe("INPUT");
  });

  it.each(["6", "xl"] as const)('rounded="%s" gives the field shell the 12px --radius-xl corner', (r) => {
    expect(roundedToCssCorner(r)).toBe("var(--radius-xl, 12px)");
    const { container } = render(<TextInput ariaLabel="Name" rounded={r} value="" onChange={() => {}} />);
    const shell = container.querySelector<HTMLElement>("[style*='--radius-xl']");
    expect(shell).not.toBeNull();
  });

  it("existing rounded steps are unchanged", () => {
    expect(roundedToCssCorner(undefined)).toBe("var(--radius-base, 4px)");
    expect(roundedToCssCorner("5")).toBe("var(--radius-lg, 8px)");
    expect(roundedToCssCorner("pill")).toBe("9999px");
    expect(roundedToCssCorner("0")).toBe(0);
  });
});
