import type { Meta, StoryObj } from "@storybook/web-components-vite";
import "../variety-pack";
import { Color } from "../variety-pack";

const meta: Meta = {
  title: "Components/VarietyPack",
  component: "variety-pack",
  argTypes: {},
  tags: ["autodocs"],
};
export default meta;

export interface Props {
  approved: boolean;
  color: Color;
  colors: Color[];
  date: Date;
  file: File | null;
  number: number;
  text: string;
}
type Story = StoryObj<Props>;

export const Default: Story = {};
export const Specified: Story = {
  args: {
    approved: true,
    color: Color.Blue,
    colors: [Color.Red, Color.Green],
    date: new Date(1961, 3, 16),
    file: new File(["line 1", "line 2"], "test.txt"),
    number: 42,
    text: "some text",
  },
};
