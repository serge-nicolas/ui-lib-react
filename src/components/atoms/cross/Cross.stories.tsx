import type { Meta, StoryObj } from "@storybook/react-vite";
import { CrossIcon } from "./index.tsx";

const meta: Meta<typeof CrossIcon> = {
  component: CrossIcon,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Size of the cross icon",
    },
    color: {
      control: "color",
      description: "Color of the cross icon",
    },
    onClick: {
      action: "clicked",
      description: "Click handler for the cross",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CrossIcon>;

export const Default: Story = {
  args: {},
};

export const Small: Story = {
  args: {
    size: "small",
  },
};

export const Medium: Story = {
  args: {
    size: "medium",
  },
};

export const Large: Story = {
  args: {
    size: "large",
  },
};

export const CustomColor: Story = {
  args: {
    color: "#ff0000",
    size: "large",
  },
};
