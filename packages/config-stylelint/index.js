/** @type {import('stylelint').Config} */
export default {
  // 1. Extend standard CSS config and reorder
  extends: [
    "stylelint-config-standard",
    "stylelint-config-recess-order" // Order properties (display, pos, box-model, typography, etc)
  ],
  rules: {
    // 2. Customization for CSS Modules and Next.js
    // Allow camelCase (.myClass) or kebab-case (-my-class) selectors with BEM notation
    "selector-class-pattern": "^[a-z][a-zA-Z0-9]+$|^[a-z][a-z0-9-_]+$",
    // Allows special CSS syntax as :global
    "selector-pseudo-class-no-unknown": [
      true,
      {
        "ignorePseudoClasses": ["global", "local"]
      }
    ]
  },
  overrides: [
    // 3. SCSS specific rules (when using a scss file)
    {
      files: ["**/*.scss"],
      customSyntax: "postcss-scss",
      extends: "stylelint-config-standard-scss",
      rules: {
        "selector-class-pattern": "^[a-z][a-zA-Z0-9]+$|^[a-z][a-z0-9-_]+$",
        "selector-pseudo-class-no-unknown": [
          true,
          {
            "ignorePseudoClasses": ["global", "local"]
          }
        ]
      }
    }
  ],
  //  ignore build files from Next.js and other
  ignoreFiles: [
    ".next/**",
    "dist/**",
    "node_modules/**",
    "coverage/**"
  ]
};