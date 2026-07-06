# Brionic Web Framework — Documentation

Everything you need to build and reuse sites on the framework.

| Guide | What's inside |
|---|---|
| [Getting Started](./getting-started.md) | Install, scaffold a new site, consume in Astro or WordPress |
| [Components](./components.md) | Full API reference for every component (props + examples) |
| [Design Tokens](./tokens.md) | Colors, typography, spacing, radii, shadows, theming |
| [Recipes](./recipes.md) | E-commerce, blog, contact form, analytics, legal pages |
| [Payment Connectors](../src/connectors/README.md) | Secure Square / PayPal / Stripe / crypto checkout |

## The 60-second overview

- **Astro static site** — fast, secure, SEO-ready, zero-JS by default.
- **CSS-first** — every class is `bw-` prefixed, so it works in Astro **and**
  plain HTML / WordPress.
- **macOS-inspired** — vibrancy, glass, window chrome, dock, vivid colors.
- **Reusable** — one repo powers every site; scaffold new ones with the CLI.

```bash
# scaffold a new client site
node bin/create-brionic-site.mjs client-site --url https://client.com
cd client-site && npm install && npm run dev
```

## Repository map

```
src/styles/        Design tokens + all CSS (tokens, base, utilities, macos,
                   components, ecommerce, patterns, index)
src/components/    30+ Astro components
src/layouts/       BaseLayout, LegalLayout
src/connectors/    Secure payment connectors (client + server)
src/content/       Sample blog posts & case studies
src/pages/         Living style guide + demo pages (blog, contact, legal)
bin/               create-brionic-site CLI scaffolder
create/template/   Files the CLI copies into a new project
examples/server/   Reference backend routes (checkout, contact)
public/            favicon, robots.txt, _headers (security baseline)
docs/              You are here
```
