/**
 * Server-side checkout dispatcher — SERVER ONLY.
 *
 * Wire this into your framework of choice (see examples/server/). Your endpoint
 * should:
 *   1. Authenticate the request / session.
 *   2. Load the cart AUTHORITATIVELY from your DB using cartId — never trust
 *      prices sent by the browser.
 *   3. Call createCheckout() and return { url } as JSON.
 */
import type { CheckoutRequest, CheckoutSession, LineItem } from "../types";
import { createStripeCheckout } from "./stripe";
import { createPayPalCheckout } from "./paypal";
import { createSquareCheckout } from "./square";
import { createBrionicCheckout } from "./brionic";

export interface ServerCheckoutOptions {
  /** Trusted, server-loaded line items (from your DB, not the client). */
  items: LineItem[];
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

export async function createCheckout(
  request: CheckoutRequest,
  opts: ServerCheckoutOptions,
): Promise<CheckoutSession> {
  const { items, successUrl, cancelUrl, metadata } = opts;

  switch (request.provider) {
    case "stripe":
    case "applepay":
    case "googlepay":
      // Apple Pay / Google Pay are payment methods surfaced inside Stripe Checkout.
      return createStripeCheckout({ items, successUrl, cancelUrl, metadata });
    case "paypal":
      return createPayPalCheckout({ items, successUrl, cancelUrl });
    case "square":
      return createSquareCheckout({ items, redirectUrl: successUrl });
    case "brionic":
      return createBrionicCheckout({ items, redirectUrl: successUrl, metadata });
    default:
      throw new Error(`Unsupported provider: ${request.provider}`);
  }
}

export { createStripeCheckout, createPayPalCheckout, createSquareCheckout, createBrionicCheckout };
