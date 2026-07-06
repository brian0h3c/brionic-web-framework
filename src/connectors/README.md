# Payment connectors — secure integration guide

The framework ships **UI components** (`PaymentMethods`, `ProductCard`, `CartItem`,
`OrderSummary`) and **connector code** for Square, PayPal, Stripe (which also
surfaces Apple Pay / Google Pay), and **Brionic Payments** (crypto: BTC/XRP/XLM/USDC).

## The golden rule

> **Secret keys and card data never touch the browser.**

A static site cannot safely hold API secrets. So the flow is always:

```
Browser                     Your backend (SSR / serverless)        Provider
───────                     ──────────────────────────────        ────────
click "Pay with Stripe"  →  POST /api/checkout
                            • auth the session
                            • load cart from DB (trusted prices)
                            • createCheckout() with SECRET key  →  create hosted session
                            ← { url }                            ←  returns checkout URL
redirect to url ─────────────────────────────────────────────→   hosted, PCI checkout
                            ← webhook (payment.succeeded)        ←  provider verifies + notifies
                            • verify signature, fulfil order
```

- **Client** (`connectors/client.ts`, `PaymentMethods.astro`): only ever calls
  *your* endpoint and redirects to the returned URL.
- **Server** (`connectors/server/*`): reads secrets from environment variables,
  calls the provider's REST API, returns a hosted-checkout URL.

## Why hosted checkout?
- Keeps you out of **PCI-DSS SAQ-A** scope — the provider handles the card form.
- No card numbers, CVVs, or tokens on your infrastructure.
- Buyers get Apple Pay / Google Pay / saved cards for free (via Stripe).

## Environment variables (set on the backend only)

| Provider | Variables |
|---|---|
| Stripe | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` |
| PayPal | `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET`, `PAYPAL_ENV` |
| Square | `SQUARE_ACCESS_TOKEN`, `SQUARE_LOCATION_ID`, `SQUARE_ENV` |
| Brionic Payments | `BRIONIC_API_KEY`, `BRIONIC_API_BASE` |

Never commit these. Never expose them with a `PUBLIC_`/`VITE_` prefix.

## Non-negotiable server checks
1. **Authoritative pricing** — load line items from your database by `cartId`;
   never trust `amount`/`quantity` sent by the browser.
2. **Verify webhooks** — check the provider's signature before fulfilling
   (Stripe `Stripe-Signature`, PayPal webhook verification, Square
   `x-square-hmacsha256-signature`, Brionic `Brionic-Signature`).
3. **Idempotency** — Square/Stripe support idempotency keys; use them so a
   retried request doesn't double-charge.
4. **HTTPS everywhere** and the hardened headers in `public/_headers`.

## Usage

Client (browser):

```ts
import { checkoutAndRedirect } from "@brionic/web-framework/connectors/client";
await checkoutAndRedirect({ provider: "stripe", cartId }, "/api/checkout");
```

Or drop the component and it wires itself up:

```astro
<PaymentMethods methods={["stripe", "paypal", "square", "brionic"]} endpoint="/api/checkout" />
```

Server endpoint: see [`examples/server/checkout.ts`](../../examples/server/checkout.ts).
