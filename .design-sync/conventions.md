# Dos Tazas Design System — how to build with it

A warm "coffee" brand: espresso/roast palette, Gotham (body) + Titan One (headings), rounded soft surfaces. All components are real React exports on `window.DosTazasDS`.

## Setup — no provider needed
- **No context provider is required.** Components are styled entirely by the shipped stylesheet + their own props. Just render them; load `styles.css` (it `@import`s `fonts/fonts.css` and `_ds_bundle.css`).
- **Type is automatic:** `<h1>`–`<h6>` render in **Titan One**; body text renders in **Gotham**. Don't set font-family for these.
- **Dark mode (optional):** add `class="dark"` to a root ancestor — every brand token flips automatically. Never write per-element `dark:` overrides for brand colors.

## Styling idiom — props first, then brand tokens
Style components through their **props/variants**, not by re-styling them. Common axes:
- `Button`/`IconButton`: `variant` = `primary | accent | secondary | outline | ghost | destructive | link`, `size` = `sm | md | lg`, `pill`, `leadingIcon`/`trailingIcon`, `loading`.
- `Badge`: `variant` = `solid | roast | soft | outline | ghost`, `dot`.
- `StatusPill`: `tone` = `success | warning | danger | info | accent | emerald | neutral`, `dot`, `pulse`.
- `Surface`: `elevation` = `flat | resting | raised`, `interactive`, `padding`, `radius`.
- Inputs (`Input`/`Textarea`/`Select`): `invalid`, `disabled`, `leadingIcon`/`trailingIcon`; wrap in `Field` for `label`/`hint`/`error`/`required`.
- `Progress`: `tone` = `accent | roast | success`. `Alert`: `tone` = `brand | success | warning | danger`.

For your **own** layout/markup, the runtime ships only a **static** stylesheet (no Tailwind JIT), so don't invent utility classes — they won't resolve. Use the **brand design tokens** (CSS custom properties, always defined in `styles.css`) via `var(--token)` in `style={{…}}`, or the brand utility classes that already ship (listed below).

**Brand tokens (CSS variables):**
- Palette: `--expresso` `--warm-roast` `--coffee-fruit` `--white-pergamino` `--fruit-light`
- Semantic: `--background` `--foreground` `--card` `--muted` / `--muted-foreground` `--primary` `--secondary` `--border` `--ring` `--popover` `--destructive` `--radius`
- Fonts: `--font-sans` (Gotham), `--font-heading` (Titan One)

**Brand utility classes that ship** (safe to use): `bg-warm-roast` `bg-coffee-fruit` `bg-expresso` `bg-white-pergamino` `bg-primary` `bg-secondary` `bg-card` `bg-muted` `bg-background`; `text-expresso` `text-foreground` `text-destructive`; `border-warm-roast`; opacity modifiers like `text-expresso/70`, `bg-warm-roast/10`; radii `rounded-lg` `rounded-xl` `rounded-2xl` `rounded-3xl` `rounded-full`.

**Golden rule:** build depth with **opacity modifiers** on the brand colors (`text-expresso/60`, `bg-warm-roast/10`), never new hex or new shades.

## Where the truth lives
- `styles.css` and its imports (`fonts/fonts.css`, `_ds_bundle.css`) — the tokens, fonts, and component styles.
- Per component: `<Name>.prompt.md` (usage) and `<Name>.d.ts` (`<Name>Props`, the API contract).

## Idiomatic snippet
```tsx
const { Surface, SurfaceHeader, StatusPill, Button } = window.DosTazasDS;

<Surface elevation="resting" style={{ maxWidth: 360 }}>
  <SurfaceHeader title="Order #0421" description="La Central" action={<StatusPill tone="success" dot>Completed</StatusPill>} />
  <p style={{ marginTop: 12, color: "var(--muted-foreground)" }}>Tarrazú · Medium roast · 2.4 kg</p>
  <Button variant="primary" pill style={{ marginTop: 16 }}>View receipt</Button>
</Surface>
```
