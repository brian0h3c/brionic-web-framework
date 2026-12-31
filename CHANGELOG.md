# Changelog

All notable changes to the Brionic Web Framework.

## [0.2.2] — 2026-12-30

### Changed
- `BaseLayout`: the note about the `head` slot is a template comment, so it is no longer sent to
  browsers. Nothing visible changes. (The commit message for 0.2.2 says it leaked onto the page;
  that was a misreading.)

### Removed
- `BaseLayout` no longer emits `<meta name="generator">`, so pages don't advertise the Astro version.

### Security
- Patched `css-what` and `domutils` through overrides.

## [0.2.1] — 2026-11-22

### Added
- `BaseLayout`: optional `siteName` (og:site_name, still "Brionic" by default) and `imageAlt`
  (og:image:alt / twitter:image:alt), forwarded to `SEO`.
- `BaseLayout`: a `head` slot for extra `<head>` tags such as an apple-touch-icon or web manifest.

No change for existing sites that don't set them.

## [0.2.0] — 2026-11-21

Astro 7. Fixes the security advisories reported by `npm audit` against Astro 5
(13 Astro advisories, including XSS, SSRF and AVIF image-optimization RCE, plus
Sharp/libvips and Zod), none of which had a fix within Astro 5.

### Changed
- **Astro 5 → 7** (`^7.4.13`), with Vite 8, Zod 4 and Sharp 0.35.
- **Node.js 22.23.4+ is now required** (`engines` added).
- Content collections import `z` from `astro/zod` (deprecated from `astro:content`).
- `@types/node` is declared for the server-only payment connectors.
- The `create-brionic-site` template uses Astro 7 and `@astrojs/sitemap` 3.7.6.

The framework's rendered pages are pixel-identical to 0.1.0 (desktop and mobile,
light and dark). Built CSS is minified differently by Vite 8, and Markdown
renders `&` as `&amp;` instead of `&#x26;`; neither changes what is displayed.

### Upgrading a site to 0.2.0
1. Use Node.js 22.23.4 or newer wherever the site is built.
2. In the site, set `"astro": "^7.4.13"` (and `"@astrojs/sitemap": "^3.7.6"` if
   used), then `npm update @brionic/web-framework astro @astrojs/sitemap`.
3. In `src/content.config.ts`, import `z` from `astro/zod` instead of `astro:content`.
4. Astro 7 changes the default `compressHTML` to `'jsx'`, which strips whitespace
   between inline elements. Sites that set `compressHTML: true` keep the old behavior.
5. Rebuild and compare the output. Astro 7's compiler no longer repairs invalid
   HTML (for example a `<div>` inside a `<p>`). If a site relied on that, its
   output changes. See https://docs.astro.build/en/guides/upgrade-to/v7/.
6. Remove stale `allowScripts` entries for esbuild/sharp; Astro 7 needs none.

## [0.1.0] — 2026-07-06

Initial release.

### Design system
- macOS-inspired design tokens: full system color palette, signature gradients,
  SF typography, spacing/radii/shadows, vibrancy blur, light + dark themes.
- Modern CSS reset, utilities, and macOS chrome (window, dock, menu bar, aurora).

### Components (30+)
- Core: `Button`, `Badge`, `Card`, `Alert`, `Stat`, `Switch`, `Accordion`,
  `Modal`, `ThemeToggle`, `Window`, `Dock`.
- Navigation: `Navbar`, `Hero`, `Footer`, `Breadcrumb`, `Pagination`.
- Feedback: `Toast`, `Skeleton`.
- E-commerce: `ProductCard`, `Price`, `Rating`, `QuantityStepper`, `CartItem`,
  `OrderSummary`, `PaymentMethods`.
- Forms & privacy: `ContactForm`, `CookieConsent`, `Analytics`.
- Meta/layout: `SEO`, `BaseLayout`, `LegalLayout`.

### Payments
- Secure connectors for Stripe, PayPal, Square, and Brionic Payments (crypto),
  with a browser-safe client helper and server-only adapters. Hosted-checkout
  architecture — no secrets or card data in the browser.

### Content & SEO
- Blog + case-study content collections with zod schemas and sample entries.
- `SEO` component (canonical, Open Graph, Twitter, JSON-LD).

### Tooling
- `create-brionic-site` CLI scaffolder.
- Hardened `public/_headers` (CSP, HSTS, nosniff, frame-DENY, permissions).
- Full documentation in `docs/`.
