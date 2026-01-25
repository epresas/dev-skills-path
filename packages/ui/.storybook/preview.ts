import type { Preview } from "@storybook/react";
import "@repo/foundation/index.css"; // Global styles from our foundation
import "./globals.css"; // Local storybook styles if needed

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
