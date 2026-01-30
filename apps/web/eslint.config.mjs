import { config as sharedConfig } from "@repo/eslint-config";
import { FlatCompat } from "@eslint/eslintrc";
import nextPlugin from "@next/eslint-plugin-next";
import reactPlugin from "eslint-plugin-react";
import hooksPlugin from "eslint-plugin-react-hooks";

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...sharedConfig,

  // React - using compat because the plugin config is in legacy format
  ...compat.config(reactPlugin.configs.recommended),
  ...compat.config(reactPlugin.configs["jsx-runtime"]),

  // React Hooks
  ...compat.config(hooksPlugin.configs.recommended),

  // Next.js
  {
    plugins: {
      "@next/next": nextPlugin,
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
    },
  },

  // Custom settings
  {
    settings: {
      react: {
        version: "detect",
      },
    },
    ignores: [".next/**"],
  },
];
