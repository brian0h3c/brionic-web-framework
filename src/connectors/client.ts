/**
 * Brionic Web Framework — client-side checkout helper (browser-safe).
 *
 * SECURITY: this file NEVER holds a secret key. It only calls YOUR backend,
 * which talks to the payment provider with server-side secrets and returns a
 * hosted-checkout URL. The browser then redirects. Raw card data never touches
 * your site (PCI scope stays minimal).
 *
 *   import { createCheckout } from "@brionic/web-framework/connectors/client";
 *   await createCheckout({ provider: "stripe", cartId }, "/api/checkout");
 */
import type { CheckoutRequest, CheckoutSession } from "./types";

export async function createCheckout(
  request: CheckoutRequest,
  endpoint = "/api/checkout",
): Promise<CheckoutSession> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    credentials: "same-origin",
  });

  if (!res.ok) {
    throw new Error(`Checkout failed (${res.status})`);
  }

  const session = (await res.json()) as CheckoutSession;
  if (!session?.url) {
    throw new Error("Checkout response missing redirect URL");
  }
  return session;
}

/** Convenience: create the session and immediately redirect the browser. */
export async function checkoutAndRedirect(
  request: CheckoutRequest,
  endpoint = "/api/checkout",
): Promise<void> {
  const session = await createCheckout(request, endpoint);
  window.location.assign(session.url);
}
