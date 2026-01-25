# @repo/ui

A professional UI library built with **React**, **Tailwind CSS v4**, and **Radix UI**. This package follows the **Atomic Design** methodology to ensure scalability and maintainability.

## Project Structure

The library is organized into levels of complexity:

```text
@repo/ui
├── .storybook            # Storybook configuration & styles
├── src
│   ├── atoms             # Pure building blocks (e.g., Button, Badge, Input)
│   │   └── button.tsx
│   ├── molecules         # Simple groups of atoms (e.g., Card, FormField)
│   │   └── card.tsx
│   ├── organisms         # Complex UI sections (TBD)
│   ├── index.ts          # Main entry point (exports everything)
│   └── utils.ts          # Shared UI helpers (cn utility)
```

## Atomic Design Overview

- **Atoms**: The smallest units of UI. They are self-contained and don't depend on other components.
- **Molecules**: Combinations of atoms that form a meaningful unit of UI (like a Card that uses a Button).
- **Organisms**: Complex components formed by multiple molecules and atoms.

## Getting Started

### Installation

Import the components directly into your application:

```tsx
import { Button } from "@repo/ui/atoms/button";
import { Card } from "@repo/ui/molecules/card";
```

### Storybook

To view and interact with the components in isolation, run the local Storybook server:

```bash
pnpm storybook
```

## Styling

This library uses **Tailwind CSS v4** and relies on variables defined in the `@repo/foundation` package. Ensure that your application imports the foundation styles to enable the full theme.
