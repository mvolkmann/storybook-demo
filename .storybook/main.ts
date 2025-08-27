import type { StorybookConfig } from "@storybook/web-components-vite";

const config: StorybookConfig = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-docs",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
  ],
  docs: {
    // This tells Storybook to create an autodocs page
    // for each file tagged with it.
    autodocs: "tag",
  },
  framework: {
    name: "@storybook/web-components-vite",
    options: {},
  },
};
export default config;
