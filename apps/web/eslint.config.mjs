import { config as sharedConfig } from "@repo/eslint-config";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({
  // import.meta.dirname is available in Node.js 20.11+
  baseDirectory: import.meta.dirname,
});

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...sharedConfig,
  // Extend Next.js core-web-vitals config using FlatCompat
  // This ensures we get ALL rules from next/core-web-vitals (hooks, a11y, etc.)
  ...compat.extends("next/core-web-vitals"),
  {
    ignores: [".next/**"]
  }
];
