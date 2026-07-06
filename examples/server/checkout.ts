/**
 * EXAMPLE server endpoint (Astro / Node). SERVER ONLY — requires SSR or a
 * serverless function. Copy into your consuming site as
 * `src/pages/api/checkout.ts` and adapt `loadCart()` to your database.
 *
 * NOTE: this framework repo is a static build, so this file is a reference,
 * not a live route here.
 */
import type { APIRoute } from "astro";
import type { CheckoutRequest, LineItem } from "../../../connectors/types";
import { createCheckout } from "../../../connectors/server";

// Replace with a real, authenticated DB lookup. NEVER trust prices from the client.
async function loadCart(_cartId?: string): Promise<LineItem[]> {
  return [
    { id: "sku_backup", name: "Encrypted Backup Plan", amount: 4999, quantity: 1, currency: "USD" },
  ];
}

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const body = (await request.json()) as CheckoutRequest;
    const items = await loadCart(body.cartId);

    const session = await createCheckout(body, {
      items,
      successUrl: `${url.origin}/checkout/success`,
      cancelUrl: `${url.origin}/checkout/cancel`,
      metadata: { source: "brionic-web-framework" },
    });

    return new Response(JSON.stringify(session), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: (err as Error).message }),
      { status: 400, headers: { "Content-Type": "application/json" } },
    );
  }
};
