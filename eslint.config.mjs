import { config as sharedConfig } from "@repo/eslint-config";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...sharedConfig,
  {
    ignores: [".next/**", "dist/**", "node_modules/**"]
  }
];
