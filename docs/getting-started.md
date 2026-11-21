# Getting Started

## Requirements

- Node.js 22.23.4+ (required by Astro 7; tested on Node 26)
- npm 9.6.5+

## 1. Run the framework locally

```bash
git clone https://github.com/brian0h3c/brionic-web-framework.git
cd brionic-web-framework
npm install
npm run dev        # living style guide → http://localhost:4321
npm run build      # static output → dist/
```

> **npm 11 note:** Astro 7 no longer needs native install scripts. If npm lists
> `fsevents` (macOS only) as pending approval, the build does not need it.

## 2. Scaffold a new site (recommended)

The CLI generates a production-ready project wired to the framework, with SEO,
a sitemap, and hardened security headers:

```bash
node bin/create-brionic-site.mjs my-site --url https://my-site.com
cd my-site
npm install
npm run dev
```

What you get:
- `astro.config.mjs` with `@astrojs/sitemap` and your `site` URL
- A starter `index.astro` using framework components + `LocalBusiness` JSON-LD
- `public/_headers`, `robots.txt`, and a favicon
- The framework installed as a git dependency (`@brionic/web-framework`)

Update the framework later with:

```bash
npm update @brionic/web-framework
```

A site's own `astro` version must match the framework's major version, or npm
installs two copies of Astro. See [Upgrading to 0.2.0](../CHANGELOG.md#020--2026-11-21).

## 3. Use in an existing Astro project

Add as a git dependency:

```bash
npm i github:brian0h3c/brionic-web-framework
```

Import the stylesheet once (e.g. in a layout) and use components anywhere:

```astro
---
import '@brionic/web-framework/styles/index.css';
import Button from '@brionic/web-framework/components/Button.astro';
import Card from '@brionic/web-framework/components/Card.astro';
---
<Button variant="primary" pill>Get started</Button>
<Card title="Fast" icon="⚡" hover>Static and secure.</Card>
```

Available import paths (from `package.json` `exports`):

| Import | Contents |
|---|---|
| `@brionic/web-framework/styles/*` | `index.css`, `tokens.css`, … |
| `@brionic/web-framework/components/*` | Any `.astro` component |
| `@brionic/web-framework/layouts/*` | `BaseLayout.astro`, `LegalLayout.astro` |
| `@brionic/web-framework/connectors/client` | Browser checkout helper |
| `@brionic/web-framework/connectors/server` | Server checkout adapters |
| `@brionic/web-framework/connectors/types` | Shared TypeScript types |

## 4. Use in WordPress or plain HTML

The CSS is framework-agnostic — every class is `bw-` prefixed. Copy
`src/styles/` into your theme (or build a single `index.css`) and link it:

```html
<link rel="stylesheet" href="/brionic/index.css" />

<a class="bw-btn bw-btn--primary">Get started</a>
<span class="bw-badge bw-badge--green bw-badge--dot">Live</span>
<div class="bw-card bw-card--hover">…</div>
```

Interactive components (Modal, Toast, QuantityStepper, ContactForm, etc.) ship
their own small inline `<script>` — copy the markup **and** its script block.

## 5. Deploy

`npm run build` outputs a static `dist/` folder. Deploy it to any static host
(Netlify, Cloudflare Pages, GitHub Pages, S3, SiteGround, …).

- On Netlify / Cloudflare Pages, `public/_headers` applies automatically.
- On Apache/Nginx, copy the header values into `.htaccess` / server config.
