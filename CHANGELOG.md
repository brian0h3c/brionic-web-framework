# Changelog

All notable changes to the Brionic Web Framework.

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
