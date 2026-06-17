# Dos Tazas Design System

A standalone, runnable design system and component showcase for the
[Dos Tazas](https://github.com) coffee apps. It encodes the brand identity — the
warm coffee palette (espresso / warm-roast / coffee-fruit / pergamino), the
Gotham + Titan One type pairing, and rounded, softly-elevated surfaces — as a
self-contained React component library plus a live showcase.

This project was extracted from the Dos Tazas Management app so the design
system can evolve on its own.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000  → the showcase is the home page
```

Toggle light / dark from the top-right of the showcase; every component is
dark-mode-aware through the shared CSS tokens.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind v4**, CSS-first config — all tokens live in [`src/app/globals.css`](src/app/globals.css)
- **class-variance-authority** for variants, **lucide-react** icons, **sonner** toasts
- Self-hosted **Gotham** + **Titan One** fonts (`public/assets/fonts`)

## Layout

```
src/
  app/
    layout.tsx        root layout: fonts, theme bootstrap, providers
    globals.css       brand tokens (the single source of truth)
    page.tsx          renders the showcase
  providers/          ThemeProvider (light/dark/system) + Toaster
  lib/utils.ts        cn() class merger
  design-system/      ← the library itself
    tokens.ts         documented palette / type / radii / elevation
    components/        27 components (basic + advanced)
    showcase/          the live gallery
    index.ts           public barrel — import { Button } from "@/design-system"
```

See [`src/design-system/README.md`](src/design-system/README.md) for the full
component list and conventions.

## Using a component

```tsx
import { Button, Surface, StatCard, RoastLevelMeter, toast } from "@/design-system";
```
# dos-tazas-design-system
