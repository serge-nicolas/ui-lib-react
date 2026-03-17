import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./index.tsx";

const meta = {
  component: Button,
  tags: ["autodocs"],
  args: {
    label: "label",
  },
  argTypes: {
    onClick: { action: "clicked", description: "Click handler" },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "label",
    onClick: () => {},
    className: "border active:buttonpressed",
    size: "compact",
  },
};
export const WithBorder: Story = {
  args: {
    label: "label",
    onClick: () => {},
    size: "normal",
    className: "border border-black active:buttonpressed",
  },
};
export const WithBorderRounded: Story = {
  args: {
    label: "label",
    onClick: () => {},
    size: "large",
    className: "border border-black rounded active:buttonpressed",
  },
};
export const WithTitleCapitalized: Story = {
  args: {
    label: "label",
    onClick: () => {},
    size: "large",
    className:
      "border border-black rounded active:buttonpressed uppercase letter-spacing-2",
  },
};
export const Light: Story = {
  args: {
    label: "label",
    onClick: () => {},
    size: "compact",
    className: "active:buttonpressed",
  },
};
