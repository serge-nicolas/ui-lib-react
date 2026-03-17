import type { Meta, StoryObj } from "@storybook/react-vite";

import { Container } from "./index.tsx";
import { Direction } from "./direction.ts";

const meta = {
  title: "Templates/Container",
  tags: ["autodocs"],
  component: Container,
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: "p-2 max-w-96",
    direction: Direction.HORIZONTAL,
    withScroll: true,
    withScrollBar: true,
    children: [
      <div className="border border-black p-1">child1</div>,
      <div className="border border-black p-1">child2</div>,
      <div className="border border-black p-1">child3</div>,
      <div className="border border-black p-1">child1</div>,
      <div className="border border-black p-1">child2</div>,
      <div className="border border-black p-1">child3</div>,
      <div className="border border-black p-1">child1</div>,
      <div className="border border-black p-1">child2</div>,
      <div className="border border-black p-1">child3</div>,
      <div className="border border-black p-1">child1</div>,
      <div className="border border-black p-1">child2</div>,
      <div className="border border-black p-1">child3</div>,
    ],
  },
};

export const Stacked: Story = {
  args: {
    className: "p-2 max-w-96",
    direction: Direction.STACKED,
    withScroll: false,
    withScrollBar: false,
    children: [
      <div className="border border-black p-1">child1</div>,
      <div className="border border-black p-1">child2</div>,
      <div className="border border-black p-1">child3</div>,
      <div className="border border-black p-1">child1</div>,
    ],
  },
};
