# Guía Avanzada: @repo/foundation Modular

Esta guía te ayudará a construir un sistema de tokens escalable, separando **Primitivas** (Valores crudos) de **Semántica** (Significado), usando una arquitectura CSS modular.

## 1. Configuración del Paquete (`package.json`)

Antes de crear los estilos, necesitamos definir el paquete.

**Archivo:** `packages/foundation/package.json`
```json
{
  "name": "@repo/foundation",
  "version": "0.0.0",
  "private": true,
  "scripts": {
    "lint": "stylelint \"src/**/*.css\""
  },
  "devDependencies": {
    "stylelint": "^16.0.0",
    "@repo/stylelint-config": "workspace:*"
  },
  "exports": {
    "./index.css": "./src/index.css"
  }
}
```

## 2. Arquitectura de Archivos

Para evitar un archivo `tokens.css` gigante, separaremos por responsabilidad. Como usaremos CSS nativo (sin preprocesadores), usaremos `@import` para unificar.

```text
packages/foundation/
├── package.json
└── src/
    ├── primitives/
    │   ├── colors.css       <-- Paleta hex/hsl (Blue-500, etc)
    │   ├── spacing.css      <-- Escala de espacios (Space-4, etc)
    │   └── typography.css   <-- Tamaños, pesos, leading
    ├── semantic/
    │   ├── theme.css        <-- Variables semánticas (Primary, Muted)
    │   └── light.css / dark.css (Opcional si separas temas)
    └── index.css            <-- Punto de entrada único
```

## 3. Los Tokens Reales (Extraídos de V0)

Aquí tienes los valores exactos de tu proyecto `skill-progression-tool`, organizados arquitectónicamente.

### A. Primitivas (`src/primitives/colors.css`)
Definimos los valores raw que usa V0. Nota cómo V0 usa una paleta reducida (principalmente blancos, negros y grises 'zinc').

```css
:root {
  /* Base Palette (Extracted from V0) */
  --color-base-white: oklch(1 0 0);
  --color-base-black: oklch(0 0 0);
  
  /* Grays (Zinc-like in OKLCH) */
  --color-zinc-50:  oklch(0.985 0 0);
  --color-zinc-100: oklch(0.970 0 0);
  --color-zinc-200: oklch(0.922 0 0);
  --color-zinc-300: oklch(0.870 0 0); /* Estimado */
  --color-zinc-400: oklch(0.708 0 0);
  --color-zinc-500: oklch(0.556 0 0);
  --color-zinc-800: oklch(0.269 0 0);
  --color-zinc-900: oklch(0.205 0 0);
  --color-zinc-950: oklch(0.145 0 0);

  /* Semantic Palettes Raw Values (Charts, Destructive) */
  --color-red-500:    oklch(0.577 0.245 27.325); /* Destructive Light */
  --color-red-900:    oklch(0.396 0.141 25.723); /* Destructive Dark */
  
  --color-chart-1: oklch(0.646 0.222 41.116);
  --color-chart-2: oklch(0.600 0.118 184.704);
  --color-chart-3: oklch(0.398 0.070 227.392);
  --color-chart-4: oklch(0.828 0.189 84.429);
  --color-chart-5: oklch(0.769 0.188 70.080);
}
```

### B. Typography (`src/primitives/typography.css`)
V0 usa `Geist` por defecto. Estas fuentes deben estar instaladas o importadas en tu app (via `next/font`).

```css
:root {
  --font-sans: 'Geist', 'Geist Fallback', sans-serif;
  --font-mono: 'Geist Mono', 'Geist Mono Fallback', monospace;
}
```

### C. Spacing & Radius (`src/primitives/spacing.css`)

Exacto. Para que tu sistema funcione sin Tailwind, necesitamos definir la escala espacial explícitamente en variables.

```css
:root {
  /* Spacing Scale (4px Base) - Essential for non-Tailwind CSS */
  --spacing-0: 0;
  --spacing-1: 0.25rem; /* 4px */
  --spacing-2: 0.5rem;  /* 8px */
  --spacing-3: 0.75rem; /* 12px */
  --spacing-4: 1rem;    /* 16px */
  --spacing-5: 1.25rem; /* 20px */
  --spacing-6: 1.5rem;  /* 24px */
  --spacing-8: 2rem;    /* 32px */
  --spacing-10: 2.5rem; /* 40px */
  --spacing-12: 3rem;   /* 48px */
  --spacing-16: 4rem;   /* 64px */
  --spacing-20: 5rem;   /* 80px */
  --spacing-24: 6rem;   /* 96px */

  /* V0 Base Radius */
  --radius-base: 0.625rem;
  
  --radius-sm: calc(var(--radius-base) - 4px);
  --radius-md: calc(var(--radius-base) - 2px);
  --radius-lg: var(--radius-base);
  --radius-xl: calc(var(--radius-base) + 4px);
}
```

### D. Semántica (`src/semantic/theme.css`)
Aquí mapeamos las primitivas al contexto (Theme Light/Dark).

```css
/* Imports */
@import "../primitives/colors.css";
@import "../primitives/typography.css";
@import "../primitives/spacing.css";

/* Tailwind Mappings */
@theme {
  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);
  
  /* 
     OPTIONAL: "Link" Tailwind to your variables.
     If you uncomment this, `p-4` will use `var(--spacing-4)`. 
     If you leave it commented, `p-4` will use hardcoded `1rem` (default behavior).
     Both coexist perfectly.
  */
  /*
  --spacing-1: var(--spacing-1);
  --spacing-2: var(--spacing-2);
  --spacing-3: var(--spacing-3);
  --spacing-4: var(--spacing-4);
  --spacing-8: var(--spacing-8);
  */
  
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  
  --radius-sm: var(--radius-sm);
  --radius-md: var(--radius-md);
  --radius-lg: var(--radius-lg);
}

:root {
  /* Light Theme Mappings */
  --background: var(--color-base-white);
  --foreground: var(--color-zinc-950);
  
  --card: var(--color-base-white);
  --card-foreground: var(--color-zinc-950);
  
  --popover: var(--color-base-white);
  --popover-foreground: var(--color-zinc-950);
  
  --primary: var(--color-zinc-900);
  --primary-foreground: var(--color-zinc-50);
  
  --secondary: var(--color-zinc-100);
  --secondary-foreground: var(--color-zinc-900);
  
  --muted: var(--color-zinc-100);
  --muted-foreground: var(--color-zinc-500);
  
  --accent: var(--color-zinc-100);
  --accent-foreground: var(--color-zinc-900);
  
  --destructive: var(--color-red-500);
  --destructive-foreground: var(--color-red-500); /* Nota: Verificar contraste */
  
  --border: var(--color-zinc-200);
  --input: var(--color-zinc-200);
  --ring: var(--color-zinc-400);
}

@media (prefers-color-scheme: dark) {
  :root {
    /* Dark Theme Mappings */
    --background: var(--color-zinc-950);
    --foreground: var(--color-zinc-50);
    
    --card: var(--color-zinc-950);
    --card-foreground: var(--color-zinc-50);
    
    --popover: var(--color-zinc-950);
    --popover-foreground: var(--color-zinc-50);
    
    --primary: var(--color-zinc-50);
    --primary-foreground: var(--color-zinc-900);
    
    --secondary: var(--color-zinc-800);
    --secondary-foreground: var(--color-zinc-50);
    
    --muted: var(--color-zinc-800);
    --muted-foreground: var(--color-zinc-400);
    
    --accent: var(--color-zinc-800);
    --accent-foreground: var(--color-zinc-50);
    
    --destructive: var(--color-red-900);
    --destructive-foreground: var(--color-zinc-50);
    
    --border: var(--color-zinc-800);
    --input: var(--color-zinc-800);
    --ring: oklch(0.439 0 0); /* Custom dark ring */
  }
}
```

## 3. Punto de Entrada (`src/index.css`)

```css
@import "./primitives/colors.css";
@import "./primitives/spacing.css";
@import "./semantic/theme.css";
```

## 4. Por qué CSS-in-CSS y no TypeScript (`colors.ts`)?
Preguntaste por `colors.ts`. Es una opción válida (CSS-in-JS), pero en la era moderna (RSC, Tailwind v4, CSS Variables):
1.  **Rendimiento:** El CSS carga antes que el JS. Evitas FOUC (Flash of Unstyled Content).
2.  **Tailwind v4:** Está diseñado para leer archivos CSS, no objetos JS.
3.  **Portabilidad:** Un archivo `.css` lo lee cualquier framework web. Un `.ts` requiere compilación.

Si necesitas los valores en JS (ej. para canvas), puedes exportar un objeto simple en un `index.ts` que replique los valores, pero **la fuente de la verdad debe ser CSS**.

## 5. Consumo Universal (Tailwind vs CSS Modules)

Esta arquitectura es **agnóstica**. El archivo `tokens.css` tiene dos capas:

1.  **Capa Universal (`:root`):** Define variables CSS nativas.
    *   *Quién la usa:* **TODOS** (Tailwind, CSS Modules, Vanilla CSS, Styled Components).
2.  **Capa Adaptadora (`@theme`):** Mapea variables a utilidades.
    *   *Quién la usa:* **Solo Tailwind**.

### Caso de Uso: "CSS Modules a saco" (Sin Tailwind)

Imagina que tienes una app legacy o un componente aislado que usa CSS puro.

**Archivo:** `Feature.module.css`
```css
/* Importas los tokens (solo necesitas acceso a :root) */
/* Nota: En Next.js, si importas foundation en _app/layout, las variables ya son globales */

.container {
  /* ¡Funciona nativamente! */
  background-color: var(--background); 
  border: 1px solid var(--border);
  padding: var(--spacing-4); /* Si definiste spacing variables */
  border-radius: var(--radius-md);
}

.title {
  color: var(--primary);
  /* Sin dependencias de post-procesadores ni librerías JS */
}
```

### Resumen
*   **¿Es el theme propio de Tailwind?** La sintaxis `@theme` sí.
*   **¿Son los valores propios de Tailwind?** **NO**. Son variables CSS estándar. Tu sistema sobrevive aunque Tailwind desaparezca mañana.
