# Recipes

Copy-paste patterns for common site features.

---

## Marketing homepage

```astro
---
import BaseLayout from '@brionic/web-framework/layouts/BaseLayout.astro';
import Navbar from '@brionic/web-framework/components/Navbar.astro';
import Hero from '@brionic/web-framework/components/Hero.astro';
import Button from '@brionic/web-framework/components/Button.astro';
import Card from '@brionic/web-framework/components/Card.astro';
import Footer from '@brionic/web-framework/components/Footer.astro';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Acme Co', url: 'https://acme.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Irvine', addressRegion: 'CA' },
};
---
<BaseLayout title="Acme — Managed IT & Security" description="…" backdrop="aurora" jsonLd={jsonLd}>
  <Navbar brand="Acme" links={[{ label: 'Services', href: '#services' }, { label: 'Contact', href: '/contact' }]} />
  <Hero eyebrow="Welcome" title={`Security for <span class="bw-gradient-text">every business</span>`} lead="…">
    <Button href="/contact" variant="primary" size="lg" pill>Get a quote</Button>
  </Hero>
  <Footer brand="Acme" />
</BaseLayout>
```

> **SEO tip:** give each page one keyword-rich `<h1>`, a unique title/description,
> and `LocalBusiness` JSON-LD for local search.

---

## Blog (content collections)

1. Schemas are defined in [`src/content.config.ts`](../src/content.config.ts).
2. Add markdown to `src/content/blog/my-post.md`:

```markdown
---
title: "My post"
description: "Short summary for SEO."
pubDate: 2026-07-06
tags: ["security"]
---
Body in **markdown**.
```

3. List and render (see `src/pages/blog/index.astro` and `blog/[...slug].astro`):

```astro
import { getCollection, render } from 'astro:content';
const posts = await getCollection('blog', ({ data }) => !data.draft);
// detail page: const { Content } = await render(post);
```

---

## Storefront + checkout

```astro
import ProductCard from '@brionic/web-framework/components/ProductCard.astro';
import PaymentMethods from '@brionic/web-framework/components/PaymentMethods.astro';

<ProductCard title="Backup Plan" price="49.99" compareAt="69.99" badge="Save 28%" rating={4.5} reviews={128} />
<PaymentMethods methods={["stripe","paypal","square","brionic"]} endpoint="/api/checkout" />
```

Server endpoint (copy `examples/server/checkout.ts` → `src/pages/api/checkout.ts`),
then set provider secrets as env vars. **Never trust prices from the browser** —
load the cart from your DB. Full guide: [connectors/README.md](../src/connectors/README.md).

---

## Contact form

```astro
import ContactForm from '@brionic/web-framework/components/ContactForm.astro';
<ContactForm endpoint="/api/contact" />
```

Copy `examples/server/contact.ts` → `src/pages/api/contact.ts` and wire
`sendEmail()` to your provider. It includes honeypot, per-IP rate limiting, and
validation.

---

## Privacy-first analytics + consent

```astro
import CookieConsent from '@brionic/web-framework/components/CookieConsent.astro';
import Analytics from '@brionic/web-framework/components/Analytics.astro';

<CookieConsent policyHref="/privacy" />
<Analytics domain="acme.com" requireConsent />
```

Cookieless, honors Do-Not-Track, and only loads after consent when
`requireConsent` is set.

---

## Legal pages

```astro
import LegalLayout from '@brionic/web-framework/layouts/LegalLayout.astro';
<LegalLayout title="Privacy Policy" description="…" updated="July 6, 2026">
  <h2>What we collect</h2>
  <p>…</p>
</LegalLayout>
```

Starter `terms.astro` and `privacy.astro` are included — replace the copy with
text reviewed by legal counsel.

---

## Migrating a WordPress site (preserve SEO)

1. Scaffold: `node bin/create-brionic-site.mjs client --url https://client.com`.
2. Recreate pages with **keyword-targeted headings** (fix empty/vague `H2`s).
3. Build a **301 redirect map** old URL → new URL for every indexed page.
4. Keep the same slugs where possible; submit the new `sitemap-index.xml` in
   Google Search Console.
5. Move the store to hosted checkout (see storefront recipe) or keep WooCommerce
   on a locked-down subdomain.
