import type { Meta, StoryObj } from "@storybook/react";
import InputSearch from "./index";
import { useEffect, useRef, useState } from "react";
import SearchIcon from "../../../assets/search.svg";

const meta: Meta<typeof InputSearch> = {
  title: "Design System/Atoms/InputSearch",
  component: InputSearch,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg", ""] },
    fullWidth: { control: "boolean" },
    disabled: { control: "boolean" },
    fieldVariant: {
      control: "select",
      options: ["outlined", "filled", "borderless", "underlined"],
      description: "Field shell look. `filled` = muted fill, border only on focus/error.",
      table: { defaultValue: { summary: "outlined" } },
    },
    fieldRounded: {
      control: "select",
      options: ["0", "1", "2", "3", "4", "5", "6", "xl", "pill", "circle"],
      description: "Field shell corner radius; the integrated search button's right corners follow it.",
      table: { defaultValue: { summary: "3" } },
    },
  },
};

export default meta;

type Story = StoryObj<typeof InputSearch>;

const Controlled = (args: any) => {
  const [value, setValue] = useState(args.value ?? "");
  return (
    <InputSearch
      {...args}
      value={value}
      onChange={setValue}
    />
  );
};

export const Playground: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    leftIcon: SearchIcon,
    placeholder: "Search...",
    value: "",
    fullWidth: true,
  },
};

export const Default: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    leftIcon: SearchIcon,
    placeholder: "Search...",
    value: "",
    fullWidth: true,
  },
};

export const MarketStandard: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    placeholder: "Search markets...",
    fullWidth: true,
    showClearButton: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Minimal variant: prefix icon, no clear (`showClearButton={false}`). By default, InputSearch shows a clear control when there is text.",
      },
    },
  },
};

export const SearchAction: Story = {
  render: (args) => {
    const Demo = () => {
      const [value, setValue] = useState("");
      const [searched, setSearched] = useState("");

      return (
        <div style={{ width: "100%", maxWidth: 520 }}>
          <InputSearch
            {...args}
            value={value}
            onChange={setValue}
            onSearch={setSearched}
          />
          <div
            style={{
              marginTop: 12,
              fontSize: "var(--text-small-size, 12px)",
              color: "var(--color-text-secondary)",
            }}
          >
            {searched ? `Search: ${searched}` : "Clear is off by default beside the action; pass showClearButton to enable it. Press Enter or tap the trailing button."}
          </div>
        </div>
      );
    };

    return <Demo />;
  },
  args: {
    leftIcon: SearchIcon,
    placeholder: "Search here...",
    fullWidth: true,
    showSearchButton: true,
    searchButtonDisplay: "icon",
  },
};

/** Text **`Button`** on the right (`searchButtonDisplay="text"`). */
export const SearchActionText: Story = {
  render: (args) => {
    const Demo = () => {
      const [value, setValue] = useState("");
      const [searched, setSearched] = useState("");
      return (
        <div style={{ width: "100%", maxWidth: 520 }}>
          <InputSearch {...args} value={value} onChange={setValue} onSearch={setSearched} />
          <p style={{ marginTop: 12, fontSize: 12, color: "var(--color-text-secondary)" }}>Sent: {searched || "(none)"}</p>
        </div>
      );
    };
    return <Demo />;
  },
  args: {
    leftIcon: SearchIcon,
    placeholder: "Keywords…",
    fullWidth: true,
    showSearchButton: true,
    searchButtonDisplay: "text",
    searchButtonLabel: "Apply",
  },
};

/** Default behavior: clear appears when the field has text. */
export const WithClearButton: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    placeholder: "Type to see clear...",
    fullWidth: true,
  },
};

export const WithValue: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    leftIcon: SearchIcon,
    placeholder: "Search...",
    value: "query",
    fullWidth: true,
  },
};

export const Sizes: Story = {
  render: () => {
    const [v1, setV1] = useState("");
    const [v2, setV2] = useState("");
    const [v3, setV3] = useState("");
    return (
      <div className="flex flex-col gap-3 max-w-md">
        <InputSearch
          leftIcon={SearchIcon}
          placeholder="Small"
          ariaLabel="Search (small)"
          value={v1}
          onChange={setV1}
          size="sm"
          fullWidth
        />
        <InputSearch
          leftIcon={SearchIcon}
          placeholder="Default"
          ariaLabel="Search (default)"
          value={v2}
          onChange={setV2}
          fullWidth
        />
        <InputSearch
          leftIcon={SearchIcon}
          placeholder="Large"
          ariaLabel="Search (large)"
          value={v3}
          onChange={setV3}
          size="lg"
          fullWidth
        />
      </div>
    );
  },
};

const FIELD_VARIANTS = ["outlined", "filled", "borderless", "underlined"] as const;

export const FieldVariants: Story = {
  render: () => {
    const Demo = () => {
      const [values, setValues] = useState<Record<string, string>>({});
      return (
        <div className="sb-stack max-w-md">
          {FIELD_VARIANTS.map((fv) => (
            <InputSearch
              key={fv}
              fieldVariant={fv}
              placeholder={`Search (${fv})`}
              ariaLabel={`Search, ${fv} field`}
              value={values[fv] ?? ""}
              onChange={(v) => setValues((prev) => ({ ...prev, [fv]: v }))}
            />
          ))}
        </div>
      );
    };
    return <Demo />;
  },
  parameters: {
    docs: {
      description: {
        story:
          "`fieldVariant` sets the shell look. `filled` uses `--color-fill-muted` with no border at rest; on focus the border shows the focus colour.",
      },
    },
  },
};

export const FilledRounded: Story = {
  render: () => {
    const Demo = () => {
      const [a, setA] = useState("");
      const [b, setB] = useState("");
      const [c, setC] = useState("");
      return (
        <div className="sb-stack max-w-md">
          <InputSearch
            fieldVariant="filled"
            fieldRounded="xl"
            size="md"
            leftIconColor="var(--color-text-secondary)"
            placeholder="Search entities, accounts..."
            ariaLabel="Search entities"
            value={a}
            onChange={setA}
          />
          <InputSearch
            fieldVariant="filled"
            fieldRounded="pill"
            size="md"
            leftIconColor="var(--color-text-secondary)"
            placeholder="Pill search"
            ariaLabel="Pill search"
            value={b}
            onChange={setB}
          />
          <InputSearch
            fieldVariant="filled"
            fieldRounded="5"
            size="md"
            showSearchButton
            placeholder="With integrated action"
            ariaLabel="Search with action"
            value={c}
            onChange={setC}
          />
        </div>
      );
    };
    return <Demo />;
  },
  parameters: {
    docs: {
      description: {
        story:
          "Atlas-style search: `fieldVariant=\"filled\"`, `fieldRounded=\"5\"` (8px; slice C adds a 12px step), grey icon via `leftIconColor`. The integrated action's right corners follow `fieldRounded`.",
      },
    },
  },
};

export const FullWidth: Story = {
  render: (args) => (
    <div className="w-full max-w-xl">
      <Controlled {...args} />
    </div>
  ),
  args: {
    leftIcon: SearchIcon,
    placeholder: "Search (full width container)",
    fullWidth: true,
  },
};

export const Disabled: Story = {
  args: {
    leftIcon: SearchIcon,
    placeholder: "Search...",
    value: "disabled",
    disabled: true,
    fullWidth: true,
  },
};

/** `ref` reaches the native search `<input>` — e.g. focus it when a panel opens. */
export const FocusViaRef: Story = {
  render: () => {
    const ref = useRef<HTMLInputElement>(null);
    const [value, setValue] = useState("");
    useEffect(() => {
      ref.current?.focus();
    }, []);
    return <InputSearch ref={ref} id="search-ref" value={value} onChange={setValue} />;
  },
};
