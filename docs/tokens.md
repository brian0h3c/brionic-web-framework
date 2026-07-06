# Design Tokens

All tokens are CSS custom properties on `:root` in
[`src/styles/tokens.css`](../src/styles/tokens.css). Override any of them per
site by redefining after importing the framework.

## Brand

| Token | Value |
|---|---|
| `--bw-brand` | `#d92b32` (Brionic Red) |
| `--bw-brand-deep` | `#b81d23` |
| `--bw-brand-gold` | `#c9a23c` |

## macOS system colors

`--bw-red` `#ff3b30` · `--bw-orange` `#ff9500` · `--bw-yellow` `#ffcc00` ·
`--bw-green` `#34c759` · `--bw-mint` `#00c7be` · `--bw-teal` `#30b0c7` ·
`--bw-cyan` `#32ade6` · `--bw-blue` `#007aff` · `--bw-indigo` `#5856d6` ·
`--bw-purple` `#af52de` · `--bw-pink` `#ff2d55` · `--bw-brown` `#a2845e`

Accent: `--bw-accent` (defaults to system blue). Traffic lights:
`--bw-tl-red` / `--bw-tl-yellow` / `--bw-tl-green`.

## Gradients

`--bw-gradient-brand` · `--bw-gradient-ocean` · `--bw-gradient-sunset` ·
`--bw-gradient-mint` · `--bw-gradient-aurora` (multi-color, used by
`.bw-gradient-text`).

## Surfaces (light default, dark override)

| Token | Purpose |
|---|---|
| `--bw-bg` | App background |
| `--bw-bg-elevated` | Cards / panels |
| `--bw-bg-sunken` | Recessed areas |
| `--bw-surface-glass` / `--bw-surface-glass-strong` | Vibrancy backgrounds |
| `--bw-hairline` / `--bw-border` | Separators / borders |
| `--bw-text` / `--bw-text-secondary` / `--bw-text-tertiary` | Text hierarchy |

## Typography

- `--bw-font-sans` — SF system stack
- `--bw-font-mono` — SF Mono stack
- Sizes: `--bw-text-xs` … `--bw-text-5xl`
- Weights: `--bw-weight-regular/medium/semibold/bold`
- Line heights: `--bw-leading-tight/snug/normal`

## Spacing (4px base)

`--bw-space-1` (0.25rem) … `--bw-space-9` (6rem).

## Radii

`--bw-radius-sm` (8px) · `md` (12) · `lg` (18) · `xl` (24) · `2xl` (32) ·
`--bw-radius-pill` (999px).

## Shadows

`--bw-shadow-xs/sm/md/lg` · `--bw-shadow-window` (macOS depth) ·
`--bw-shadow-glow` (accent glow).

## Vibrancy / motion

- Blur: `--bw-blur-thin/blur/thick`
- Easing: `--bw-ease-spring`, `--bw-ease-out`
- Durations: `--bw-duration-fast/duration/slow`

## Theming

The framework ships **light by default** with a dark override.

```html
<!-- Force a theme -->
<html data-theme="dark">

<!-- Or let it follow the OS (default) and toggle at runtime -->
<ThemeToggle />   <!-- persists to localStorage("bw-theme") -->
```

Change the global accent:

```css
:root { --bw-accent: var(--bw-purple); }
```

Rebrand for a client in one place:

```css
:root {
  --bw-brand: #0b7285;
  --bw-accent: #0b7285;
  --bw-gradient-ocean: linear-gradient(135deg, #0b7285, #1098ad);
}
```
