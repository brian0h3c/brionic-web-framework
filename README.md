<div align="center">

# ◆ Brionic Web Framework

**A fast, secure, macOS-inspired design system & component library.**
One repository to power every Brionic website and client upgrade.

`Astro` · `Zero-JS by default` · `Static & secure` · `SEO-ready`

</div>

---

## Why this exists

Instead of rebuilding styles and components for every website, this repo is the
single **baseline** you pull into each new project. It gives you:

- 🎨 **A colorful, professional look** — the full macOS system palette, vibrancy
  (glass/blur), signature gradients, traffic-light window chrome and a dock.
- ⚡ **Speed** — Astro static output, `compressHTML`, inlined critical CSS, and
  **zero JavaScript** unless a component genuinely needs it.
- 🔒 **Security** — no database, no admin panel, and a hardened
  Content-Security-Policy shipped in [`public/_headers`](public/_headers).
- 🚀 **SEO** — a reusable [`SEO.astro`](src/components/SEO.astro) with titles,
  canonical URLs, Open Graph, Twitter cards and JSON-LD structured data.
- ♿ **Accessible** — native `<dialog>`, `<details>`, real form controls,
  focus-visible rings, and `prefers-reduced-motion` support.

> **Design language:** inspired by the macOS interface (vibrancy, continuous
> rounded corners, SF system typography, the vivid system color set).

## Quick start

```bash
git clone https://github.com/brian0h3c/brionic-web-framework.git
cd brionic-web-framework
npm install
npm run dev            # open the living style guide at http://localhost:4321
npm run build          # static build → dist/
```

## Using it in another site

**Astro / Node project** — add as a git dependency:

```bash
npm i github:brian0h3c/brionic-web-framework
```

```astro
---
import '@brionic/web-framework/styles/index.css';
import Button from '@brionic/web-framework/components/Button.astro';
---
<Button variant="primary" pill>Get started</Button>
```

**WordPress / plain HTML** — the CSS is framework-agnostic (every class is
`bw-` prefixed). Copy `src/styles/*` into your theme and:

```html
<link rel="stylesheet" href="/brionic/index.css" />

<a class="bw-btn bw-btn--primary">Get started</a>
<span class="bw-badge bw-badge--green bw-badge--dot">Live</span>
<div class="bw-card bw-card--hover">…</div>
```

## What's inside

```
src/
├── styles/
│   ├── tokens.css       Design tokens (colors, type, spacing, radii, shadows, blur)
│   ├── base.css         Modern reset + base element styles
│   ├── utilities.css    Layout & helper classes (bw-container, bw-grid, …)
│   ├── macos.css        Window chrome, dock, menu bar, aurora backdrop
│   ├── components.css    All component styles (framework-agnostic)
│   └── index.css         Single import that bundles everything
├── components/          Astro wrappers around the same markup
│   ├── SEO.astro        Meta / OG / Twitter / JSON-LD
│   ├── Button, Badge, Card, Alert, Window, Dock, Navbar, Hero, Footer
│   ├── Switch, Accordion, Modal, Tabs, Stat, ThemeToggle …
├── layouts/
│   └── BaseLayout.astro HTML shell + SEO + no-flash theme switch
└── pages/
    └── index.astro      Living style guide (showcases every component)
public/
├── favicon.svg
├── robots.txt
└── _headers             Hardened security headers baseline
```

## Design tokens

Everything is driven by CSS custom properties on `:root` (with a `[data-theme="dark"]`
override and `prefers-color-scheme` fallback). A few examples:

| Token | Value |
|---|---|
| `--bw-accent` | macOS system blue |
| `--bw-gradient-aurora` | multi-color gradient used for gradient text |
| `--bw-radius-lg` | 18px continuous corner |
| `--bw-blur` | `saturate(180%) blur(20px)` vibrancy |
| `--bw-ease-spring` | springy motion curve |

Override any token per-site by redefining it after importing the framework.

## Theming

- Toggle light/dark with the `ThemeToggle` component (persists to `localStorage`).
- Or force a theme with `<html data-theme="dark">`.
- Change the accent globally: `:root { --bw-accent: var(--bw-purple); }`

## License

MIT © Brionic Security LLC — proudly built in the USA 🇺🇸
