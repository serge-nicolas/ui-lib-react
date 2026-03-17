import type { Meta, StoryObj } from "@storybook/react-vite";

import { Stack } from "./index.tsx";

const meta = {
  title: "Templates/Stack",
  tags: ["autodocs"],
  component: Stack,
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: [
      <div className="bg-red-200 w-full h-24 " key="1"></div>,
      <div className="w-full h-24 -p-6 mt-2 place-content-center" key="3">
        Stack children
      </div>,
      <div
        className="bg-red-400 opacity-70 w-full h-20 m-4 rounded-full"
        key="2"
      ></div>,
    ],
  },
};
