import { expect } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/web-components";
import "../hello-world";

export interface Props {
  name: string;
}

const meta: Meta = {
  title: "Components/HelloWorld",
  component: "hello-world",
  argTypes: {
    name: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<Props>;

// Another common story name is "Primary".
export const Default: Story = {
  play: ({ canvasElement }) => {
    const helloWorld = canvasElement.querySelector("hello-world") as HelloWorld;
    expect(helloWorld).toBeInTheDocument();

    function verifyText(name: string) {
      const p = helloWorld.shadowRoot?.querySelector("p");
      expect(p).toBeInTheDocument();
      expect(p).toHaveTextContent(`Hello, ${name}!`);
    }

    let name = "World";
    // The "name" attribute is not set.
    verifyText(name);

    // Set the "name" attribute.
    name = "Tami";
    helloWorld.setAttribute("name", name);
    expect(helloWorld).toHaveProperty("name", name);
    verifyText(name);

    // Set the "name" property.
    name = "Comet";
    helloWorld.name = name;
    expect(helloWorld).toHaveAttribute("name", name);
    verifyText(name);
  },
};

export const Named: Story = {
  args: {
    name: "Mark",
  },
  play: ({ canvasElement }) => {
    const helloWorld = canvasElement.querySelector("hello-world") as HelloWorld;
    expect(helloWorld).toBeInTheDocument();

    const p = helloWorld.shadowRoot?.querySelector("p");
    expect(p).toBeInTheDocument();
    expect(p).toHaveTextContent(`Hello, Mark!`);
  },
};
