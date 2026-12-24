import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Button from "../../atoms/Button";
import Badge from "../../atoms/Badge";
import Card, {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./index";

const variantOptions = [
  "bordered",
  "elevated",
  "withIndicator",
  "outlined",
  "filled",
] as const;

const elevationOptions = ["none", "sm", "md", "lg"] as const;

const meta: Meta<typeof Card> = {
  title: "Design System/Molecules/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: { layout: "padded", storyMedium: true },
  argTypes: {
    title: { control: "text" },
    subtitle: { control: "text" },
    children: { control: "text" },
    footer: { control: "text" },
    variant: {
      control: "select",
      options: [...variantOptions],
      description:
        'Surface role: bordered (static + border), elevated (shadow), withIndicator (selected row). Legacy outlined/filled → bordered.',
    },
    elevation: {
      control: "select",
      options: [...elevationOptions],
      description: "Shadow tier when elevated/withIndicator. Use with variant=elevated — not for bordered cards.",
    },
    size: {
      control: "radio",
      options: ["default", "sm"],
      description: "Padding density — sm for compact dashboards.",
    },
    hoverable: {
      control: "boolean",
      description: "Pointer + hover shadow lift — use with variant=elevated or withIndicator.",
    },
    selected: {
      control: "boolean",
      description: "Left indicator bar — only with variant=withIndicator.",
    },
    actionsAlign: {
      control: "select",
      options: ["left", "center", "right", "between"],
    },
    bordered: { control: false, table: { disable: true } },
    cover: { control: false },
    actions: { control: false },
    extra: { control: false },
    padding: { control: "text" },
    radius: { control: "text" },
  },
  args: {
    title: "Project summary",
    subtitle: "Use Controls to try variant, elevation, hoverable, selected",
    children:
      "Bordered = border only. Elevated = shadow via elevation prop — never both. See AGENTS.md intent table.",
    footer: "Last updated 2 hours ago",
    variant: "bordered",
    elevation: "none",
    size: "default",
    hoverable: false,
    selected: false,
    actionsAlign: "left",
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

/** Legacy API — full Controls for variant, elevation, hoverable, selected, size */
export const Playground: Story = {
  args: {
    title: "Card playground",
    subtitle: "§26 — bordered OR elevated, never both via CSS",
    children:
      "Switch variant to elevated and elevation to md/lg for shadow surfaces. Do not add box-shadow in className.",
    footer: "Footer metadata",
    variant: "bordered",
    elevation: "none",
    hoverable: false,
    selected: false,
  },
  render: (args) => (
    <div className="sb-page">
      <h3 className="sb-section-title">Playground</h3>
      <p className="sb-section-subtitle">
        Variant: <strong>{args.variant}</strong>
        {args.elevation ? ` · elevation: ${args.elevation}` : ""}
        {args.hoverable ? " · hoverable" : ""}
        {args.selected ? " · selected" : ""}
      </p>
      <Card {...args} style={{ maxWidth: 420 }} />
    </div>
  ),
};

export const Default: Story = {
  args: {
    title: "Project summary",
    subtitle: "Flexible card with title, content, and footer",
    children:
      "Use this card for dashboards, settings panels, profile summaries, and feature callouts.",
    footer: "Last updated 2 hours ago",
  },
};

export const Elevated: Story = {
  args: {
    title: "Material-style elevated card",
    subtitle: "Higher emphasis surface",
    variant: "elevated",
    elevation: "md",
    hoverable: true,
    children:
      "This card uses elevation and hover motion similar to material-style surfaces.",
    actions: (
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Button variant="primary">Primary action</Button>
        <Button variant="outlinePrimary">Secondary action</Button>
      </div>
    ),
    actionsAlign: "right",
  },
};

export const WithCover: Story = {
  args: {
    title: "Analytics report",
    subtitle: "Ant-like header + extra area",
    extra: <a href="#">View more</a>,
    cover: (
      <div
        style={{
          height: 160,
          background:
            "linear-gradient(135deg, var(--color-accent-sky-10), var(--color-accent-lavender-10))",
        }}
      />
    ),
    children:
      "Cards can include top media/cover areas for dashboards, product tiles, and promotional sections.",
  },
};

export const WithSelectionIndicator: Story = {
  args: {
    title: "Selected row",
    subtitle: "§26 — elevated surface + left indicator when selected",
    variant: "withIndicator",
    selected: true,
    hoverable: true,
    children: "Use for active list items or current tab content.",
  },
};

export const RightAlignedActions: Story = {
  args: {
    title: "Action alignment",
    subtitle: "Buttons aligned to the right side",
    cover: (
      <div
        style={{
          height: 140,
          background:
            "linear-gradient(135deg, var(--color-accent-lavender-10) 0%, var(--color-accent-lavender-40) 100%)",
        }}
      />
    ),
    children:
      "Use `actionsAlign` to place card buttons on the left, center, right, or spaced between.",
    actions: (
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Button variant="primary">Preview</Button>
        <Button variant="outlinePrimary">Details</Button>
      </div>
    ),
    actionsAlign: "right",
  },
};

/** Composed API (shadcn-style): Header, Title, Description, Action, Content, Footer */
export const Composed: Story = {
  render: () => (
    <Card variant="bordered" style={{ maxWidth: 420 }}>
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to sign in to your workspace.
        </CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            Sign up
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p style={{ margin: 0 }}>
          Use <code>CardHeader</code>, <code>CardTitle</code>, <code>CardDescription</code>,{" "}
          <code>CardAction</code>, <code>CardContent</code>, and <code>CardFooter</code> for full
          control over layout.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="primary">Continue</Button>
        <Button variant="outlinePrimary">Cancel</Button>
      </CardFooter>
    </Card>
  ),
};

/** Denser padding and typography (matches compact card patterns) */
export const ComposedSmall: Story = {
  render: () => (
    <Card size="sm" variant="elevated" elevation="sm" hoverable style={{ maxWidth: 360 }}>
      <CardHeader>
        <CardTitle>Small card</CardTitle>
        <CardDescription>
          Uses <code>size=&quot;sm&quot;</code> for tighter padding.
        </CardDescription>
        <CardAction>
          <Badge variant="neutral" tone="soft">
            Featured
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p style={{ margin: 0, fontSize: "var(--text-secondary-size)" }}>
          Pair with <code>Button</code> sizes and form controls for dense dashboards.
        </p>
      </CardContent>
      <CardFooter borderTop={false}>
        <span style={{ opacity: 0.8 }}>Optional metadata without a footer border</span>
      </CardFooter>
    </Card>
  ),
};

/** Cover image before header (full width; overflow clips to card radius) */
export const ComposedWithImage: Story = {
  render: () => (
    <Card variant="bordered" style={{ maxWidth: 400 }}>
      <div
        aria-hidden
        style={{
          height: 140,
          width: "100%",
          background:
            "linear-gradient(135deg, var(--color-accent-sky-10), var(--color-accent-lavender-10))",
        }}
      />
      <CardHeader>
        <CardTitle>Event cover</CardTitle>
        <CardDescription>Design systems meetup — practical talk on components.</CardDescription>
        <CardAction>
          <Button variant="outlinePrimary" size="sm">
            View event
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p style={{ margin: 0 }}>Place media as the first child, then header and content.</p>
      </CardContent>
    </Card>
  ),
};

/** Static namespace: Card.Title etc. */
export const ComposedStaticNamespace: Story = {
  render: () => (
    <Card variant="bordered" style={{ maxWidth: 360 }}>
      <Card.Header>
        <Card.Title as="h2">Namespace</Card.Title>
        <Card.Description>Same as named exports via Card.Title.</Card.Description>
      </Card.Header>
      <Card.Content>
        <p style={{ margin: 0 }}>
          Use <code>Card.Header</code> when you prefer a single import.
        </p>
      </Card.Content>
    </Card>
  ),
};

/** `interactive` + `selected` on `bordered` — option tiles (e.g. process type / theme pickers). */
export const SelectableTiles: Story = {
  render: () => {
    const options = [
      { id: "local", title: "Local Currency", desc: "Processing of all un-translated entity-level data." },
      { id: "translated", title: "Translated", desc: "Processing of all translated (parent currency) data." },
      { id: "consolidated", title: "Consolidated", desc: "Parent-related, consolidated and elimination data." },
    ];
    const Tiles = () => {
      const [value, setValue] = React.useState("local");
      return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))", gap: "var(--space-2)" }}>
          {options.map((o) => (
            <Card
              key={o.id}
              interactive
              selected={value === o.id}
              onClick={() => setValue(o.id)}
              size="sm"
              aria-label={o.title}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-0)" }}>
                <strong style={{ fontSize: "var(--text-body-size)" }}>{o.title}</strong>
                <span style={{ fontSize: "var(--text-small-size)", color: "var(--color-text-secondary)" }}>{o.desc}</span>
              </div>
            </Card>
          ))}
        </div>
      );
    };
    return <Tiles />;
  },
};

/** `selected` on each variant. In the Atlas themes all three get the 1px brand border. Tab to a tile to compare it with the focus ring. */
export const SelectedVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--space-3)", padding: "var(--space-2)" }}>
      {(["bordered", "elevated", "withIndicator"] as const).flatMap((variant) =>
        [true, false].map((selected) => (
          <Card key={`${variant}-${selected}`} variant={variant} interactive selected={selected} onClick={() => {}} size="sm" aria-label={`${variant} ${selected ? "selected" : "rest"}`}>
            {variant}
          </Card>
        )),
      )}
    </div>
  ),
};
