import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollDecorationBox } from "./index.tsx";

const meta = {
  title: "Templates/ScrollDecorationBox",
  tags: ["autodocs"],
  component: ScrollDecorationBox,
} satisfies Meta<typeof ScrollDecorationBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: "w-96",
    title: <div>Scroll title</div>,
  },
};
