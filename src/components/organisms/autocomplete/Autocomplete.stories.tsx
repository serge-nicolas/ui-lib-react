import type { Meta, StoryObj } from "@storybook/react-vite";

import { AutoComplete } from "./index.tsx";

const meta = {
  title: "Organismes/Autocomplete",
  tags: ["autodocs"],
  component: AutoComplete,
} satisfies Meta<typeof AutoComplete>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Multiple: Story = {
  args: {
    className: "p-2 max-w-96",
    options: [
      { name: "lorem", id: 1 },
      { name: "ipsum", id: 2 },
      { name: "dolor", id: 3 },
    ],
    value: "",
    label: "Choisissez",
    inputId: "autocomplete",
    isMultiple: true,
  },
};

export const Unique: Story = {
  args: {
    className: "p-2 max-w-96",
    options: [
      { name: "lorem", id: 1 },
      { name: "ipsum", id: 2 },
      { name: "dolor", id: 3 },
    ],
    value: "",
    label: "Choisissez",
    inputId: "autocomplete",
    isMultiple: false,
  },
};

export const ConfigMaxItems: Story = {
  args: {
    className: "p-2 max-w-96",
    options: [
      { name: "lorem", id: 1 },
      { name: "ipsum", id: 2 },
      { name: "dolor", id: 3 },
    ],
    value: "",
    label: "Choisissez",
    inputId: "autocomplete",
    isMultiple: true,
    config: {
      maxItems: 2,
    },
  },
};

export const VerticalLarge: Story = {
  args: {
    className: "p-2 w-[64rem] flex-col!",
    options: [
      { name: "lorem", id: 1 },
      { name: "ipsum", id: 2 },
      { name: "dolor", id: 3 },
    ],
    value: "",
    label: "Choisissez",
    inputId: "autocomplete",
    isMultiple: true,
    config: {
      maxItems: 2,
    },
  },
};
export const VerticalBigFont: Story = {
  args: {
    className: "p-2 w-[64rem] flex-col! text-3xl!",
    options: [
      { name: "lorem", id: 1 },
      { name: "ipsum", id: 2 },
      { name: "dolor", id: 3 },
    ],
    value: "",
    label: "Choisissez",
    inputId: "autocomplete",
    isMultiple: true,
    config: {
      maxItems: 2,
    },
  },
};
