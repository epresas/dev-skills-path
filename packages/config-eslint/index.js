import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import turboPlugin from "eslint-plugin-turbo";
import tseslint from "typescript-eslint";
import globals from "globals";

/**
 * Shared base configuration for the entire monorepo.
 * Can be extended by adding more objects to the array in individual packages.
 */
export const config = [
  // 1. Recommended base JS rules
  js.configs.recommended,

  // 2. Recommended ESLint + Turbo rules
  {
    plugins: {
      turbo: turboPlugin,
    },
    rules: {
      "turbo/no-undeclared-env-vars": "warn", // Warns if undeclared env vars are used
    },
  },

  // 3. Recommended TypeScript rules (strict but reasonable)
  ...tseslint.configs.recommended,

  // 4. Configure global variables (Browser and Node)
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },

  // 5. Ignore common build folders
  {
    ignores: ["dist/**", ".next/**", "coverage/**", "node_modules/**"],
  },

  // 6. Prettier ALWAYS last to disable conflicting style rules
  eslintConfigPrettier,
];