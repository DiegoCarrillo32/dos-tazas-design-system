# design-sync notes — dos-tazas-design-system

Repo-specific gotchas for future syncs. One bullet per gotcha.

## Source shape
- **Package shape, synth-entry.** This is a Next.js app, not a published library — there is no `dist/` library build. The design system lives in `src/design-system/` with a barrel at `src/design-system/index.ts`. The converter bundles that entry directly via esbuild (`--entry ./src/design-system/index.ts`). `next build` is NOT used for the bundle.
- Components import only `@/lib/utils` (`cn`). The `@/*` → `src/*` alias is provided by `tsconfig.json` (set as `cfg.tsconfig`). esbuild/ts-morph need it to resolve.
- `--node-modules ./node_modules` (the repo's own; react/react-dom resolve there).

## CSS (Tailwind v4, CSS-first)
- Styling is Tailwind v4 utilities + CSS custom properties. The raw `src/app/globals.css` uses `@import "tailwindcss"` and CANNOT be shipped as-is (no Tailwind compiler in the design runtime). `cfg.buildCmd` compiles a STATIC stylesheet that becomes `_ds_bundle.css`.
- Compile entry is `.design-sync/css-entry.css` — it `@import`s the app's `globals.css` and adds `@source "../src/design-system"` + `@source "./previews"`. The previews `@source` is REQUIRED: Tailwind v4 auto source detection skips the dot-prefixed `.design-sync/` dir, so authored-preview-only utility classes wouldn't be emitted otherwise.
- `cfg.cssEntry` = `.design-sync/compiled.css` (the buildCmd output). It is a build artifact (gitignored), regenerated each run.

## Fonts
- Brand fonts: **Gotham** (body, `--font-sans`) and **Titan One** (headings, `--font-heading`), shipped as TTF under `public/assets/fonts/` (Gotham-Font/, Titan_One/).
- `globals.css` `@font-face` `url()`s are Next public-root absolute (`/assets/fonts/...`) which the converter's `extractFonts` cannot resolve. `cfg.buildCmd` rewrites them to `../public/assets/fonts/...` (repo-relative from `.design-sync/`) with a `sed` step so they resolve and get copied into `fonts/`.

## Preview authoring
- All 31 components have authored previews in `.design-sync/previews/` (ported from the repo's own `src/design-system/showcase/*` compositions). Layout glue uses inline styles (robust regardless of which Tailwind utilities the CSS compile emits); the components carry their own brand styling.
- `StatCard` and `Surface` do NOT pass through `style`/extra props — set preview width via wrapper `<div>`s, not props on the component.
- **Tooltip** visibility is CSS hover-driven (`opacity-0` until `:hover`). Its preview forces the bubble visible with `className="opacity-100"` and `placement="bottom"` so it renders statically inside the card. `cfg.overrides.Tooltip = {cardMode: single, viewport: 380x220}`.
- **Modal** portals to `document.body`; rendered `open` it fills the card. `cfg.overrides.Modal = {cardMode: single, viewport: 640x460}`.
- **DataTable** is wide → `cfg.overrides.DataTable = {cardMode: column}`.

## Known render warns (triaged benign — re-syncs check against this list)
- `[RENDER_THIN] Spinner` — the Spinner preview renders 4 animated coffee-fruit spinners but no visible text (its `label` prop is screen-reader-only). Genuinely minimal component; benign.

## Re-sync risks
- The font-url `sed` rewrite assumes the `@font-face` url()s in `globals.css` stay `/assets/fonts/...`. If the app moves fonts or changes the url scheme, update the `sed` in `cfg.buildCmd`.
- `buildCmd` pins `@tailwindcss/cli@4` via `npx`; a major Tailwind bump could change compiled output.
