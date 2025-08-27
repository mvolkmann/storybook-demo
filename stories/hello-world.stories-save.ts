import "../hello-world"; // loads HelloWorld class
import type { Meta, StoryObj } from "@storybook/web-components";
import { getStorybookHelpers } from "@wc-toolkit/storybook-helpers";

const { events, args, argTypes, template } = getStorybookHelpers("hello-world");

const meta: Meta<HelloWorld> = {
  title: "Components/HelloWorld",
  component: "hello-world",
  args,
  argTypes,
  // See https://github.com/wc-toolkit/storybook-helpers/issues/49
  //render: (args) => template(args),
  parameters: {
    actions: {
      handles: events,
    },
  },
  tags: ["autodocs"],
};
export default meta;

export interface Props {
  name: string;
}
type Story = StoryObj<HelloWorld & typeof args>;

export const Default: Story = {
  args: {},
};

export const Named: Story = {
  args: {
    name: "Mark",
  },
  /*
  beforeEach: async (args) => {
    expect(args.name).toBe("Mark");
  },
  //play: async ({ canvasElement }) => {
  play: async (args) => {
    console.log("hello-world.stories.ts play: args =", args);
    expect(1 + 2).toBe(3);

    //const canvas = canvasElement as HTMLCanvasElement;
    const element = canvas.querySelector("hello-world") as HelloWorld;
    expect(element).toBeDefined();
    //expect(element).toBeInstanceOf(HelloWorld);
    expect(element.name).toBe("Mark");

    let name = "Tami";
    element.setAttribute("name", name);
    expect(element.name).toBe(name);
    expect(element.textContent).toBe(`Hello, ${name}!`);

    name = "Comet";
    element.name = name;
    expect(element.getAttribute("name")).toBe(name);
    expect(element.textContent).toBe(`Hello, ${name}!`);
  },
  */
};
