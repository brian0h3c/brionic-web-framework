# Component Reference

Every component lives in `src/components/` and is imported like:

```astro
import Button from '@brionic/web-framework/components/Button.astro';
```

Most also have a pure-CSS equivalent (the `bw-` classes) for non-Astro use.

---

## Layout & meta

### `SEO`
Reusable `<head>` block. Place inside a layout's `<head>` (BaseLayout already does).

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | — | Page title (required) |
| `description` | string | — | Meta description (required) |
| `url` | string | current URL | Canonical URL |
| `image` | string | — | Absolute social image (1200×630) |
| `siteName` | string | `"Brionic"` | Open Graph site name |
| `locale` | string | `"en_US"` | |
| `type` | `"website" \| "article"` | `"website"` | |
| `noindex` | boolean | `false` | Adds `noindex,nofollow` |
| `jsonLd` | object \| object[] | — | Structured data (Organization, Product, …) |

### `BaseLayout`
The HTML shell: loads the full stylesheet, sets `<head>` defaults, no-flash theme.

| Prop | Type | Default |
|---|---|---|
| `title`, `description` | string | — |
| `image`, `noindex`, `jsonLd` | — | passed to `SEO` |
| `backdrop` | `"plain" \| "aurora"` | `"plain"` |

```astro
<BaseLayout title="Home" description="…" backdrop="aurora">
  <slot />
</BaseLayout>
```

### `LegalLayout`
Readable prose layout for Terms/Privacy/etc.

| Prop | Type | Default |
|---|---|---|
| `title`, `description` | string | — |
| `updated` | string | — | "Last updated" line |
| `noindex` | boolean | `false` |

---

## Core UI

### `Button`
Polymorphic — renders `<a>` if `href` is set, otherwise `<button>`.

| Prop | Type | Default |
|---|---|---|
| `variant` | `primary \| brand \| success \| danger \| warning \| ghost \| glass` | `primary` |
| `size` | `sm \| md \| lg` | `md` |
| `pill` | boolean | `false` |
| `block` | boolean | `false` |
| `href` | string | — |
| `type` | `button \| submit \| reset` | `button` |
| `disabled` | boolean | `false` |

### `Badge`
| Prop | Type | Default |
|---|---|---|
| `color` | `accent \| gray \| green \| red \| orange \| purple` | `accent` |
| `dot` | boolean | `false` |

### `Card`
| Prop | Type | Default |
|---|---|---|
| `title` | string | — |
| `icon` | string (emoji/char) | — |
| `iconBg` | string (CSS bg) | ocean gradient |
| `hover` | boolean | `false` |
| `glass` | boolean | `false` |
| `accent` | boolean | `false` (top accent bar) |

### `Alert`
| Prop | Type | Default |
|---|---|---|
| `variant` | `info \| success \| warning \| danger` | `info` |
| `title` | string | — |
| `icon` | string | auto per variant |

### `Stat`
`value` (string) + `label` (string). Renders a gradient number.

### `Switch`
`label?`, `name?`, `checked?` — a real checkbox styled as a macOS toggle.

### `Accordion`
`items: { summary: string; body: string }[]` — native `<details>`, zero-JS.
`body` accepts HTML.

### `Modal`
Native `<dialog>` with an inline open/close script.

| Prop | Type | Default |
|---|---|---|
| `id` | string | — (required, unique) |
| `trigger` | string | — (button label) |
| `triggerVariant` | string | `bw-btn--ghost` |

### `ThemeToggle`
No props. Toggles light/dark, persists to `localStorage`.

### `Tabs`
CSS pattern via `.bw-tabs` / `.bw-tab.is-active` (wire with your own JS if needed).

---

## Navigation

### `Navbar`
Sticky glass pill. Accepts a `<slot>` for extra items (e.g. `ThemeToggle`).

| Prop | Type | Default |
|---|---|---|
| `brand` | string | `"Brionic"` |
| `links` | `{ label, href }[]` | `[]` |

### `Hero`
| Prop | Type | Notes |
|---|---|---|
| `eyebrow` | string | small label above title |
| `title` | string | **HTML allowed** (`set:html`) |
| `lead` | string | subtitle |
| slot | — | CTA buttons |

### `Footer`
| Prop | Type | Default |
|---|---|---|
| `brand` | string | `"Brionic"` |
| `tagline` | string | default tagline |
| `columns` | `{ heading, links: { label, href }[] }[]` | `[]` |
| `copyright` | string | `© <year> Brionic Security LLC` |

### `Breadcrumb`
`items: { label: string; href?: string }[]`.

### `Pagination`
| Prop | Type | Default |
|---|---|---|
| `current` | number | — |
| `total` | number | — |
| `hrefFor` | `(page:number)=>string` | `?page=n` |

---

## macOS chrome

### `Window`
Traffic-light window frame. `title?`. Content via slot.

### `Dock`
`items: { label, icon, bg?, href? }[]` — magnifying dock.

---

## Feedback

### `Toast`
Include once; then call the global helper:
```js
bwToast("Added to cart", { icon: "🛒", duration: 3000 });
```

### `Skeleton`
`width?`, `height?`, `radius?` — shimmer placeholder.

---

## E-commerce

### `ProductCard`
| Prop | Type | Default |
|---|---|---|
| `title` | string | — |
| `image` | string | — (skeleton if omitted) |
| `price` | string | — |
| `compareAt` | string | — (strikethrough) |
| `currency` | string | `"$"` |
| `badge` | string | — |
| `badgeColor` | `accent \| green \| red \| orange \| purple` | `green` |
| `rating` | number | — |
| `reviews` | number | — |
| `href` | string | `"#"` |

### `Price`
`now` (string), `was?` (string), `currency?` (`"$"`).

### `Rating`
`value` (0–5, supports halves), `count?`.

### `QuantityStepper`
`value?` (1), `min?` (1), `max?` (99), `name?` (`"qty"`). Emits `change`.

### `CartItem`
`title`, `variant?`, `price`, `currency?`, `image?`, `qty?`.

### `OrderSummary`
`lines: { label, value }[]`, `total` (string), `currency?`.

### `PaymentMethods`
Renders secure checkout buttons; posts to your backend, redirects to hosted checkout.

| Prop | Type | Default |
|---|---|---|
| `methods` | `("square"\|"paypal"\|"stripe"\|"applepay"\|"googlepay"\|"brionic")[]` | `["stripe","paypal","square","applepay","brionic"]` |
| `endpoint` | string | `"/api/checkout"` |

See [Payment Connectors](../src/connectors/README.md).

---

## Forms & privacy

### `ContactForm`
Honeypot-protected lead form; posts JSON to your endpoint.

| Prop | Type | Default |
|---|---|---|
| `endpoint` | string | `"/api/contact"` |
| `subject` | boolean | `true` |

Pair with the secure handler in [`examples/server/contact.ts`](../examples/server/contact.ts).

### `CookieConsent`
| Prop | Type | Default |
|---|---|---|
| `policyHref` | string | `"/privacy"` |
| `message` | string | default copy |

Stores choice in `localStorage` (not a cookie) and dispatches a `bw:consent`
event (`"accepted"` / `"declined"`).

### `Analytics`
Cookieless, honors Do-Not-Track. Renders nothing unless `domain` is set.

| Prop | Type | Default |
|---|---|---|
| `domain` | string | — |
| `src` | string | `https://plausible.io/js/script.js` |
| `requireConsent` | boolean | `false` (gate behind `CookieConsent`) |
