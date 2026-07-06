/**
 * Square checkout adapter — SERVER ONLY.
 * Creates a Square Payment Link (hosted checkout) and returns its URL.
 *
 * Env: SQUARE_ACCESS_TOKEN, SQUARE_LOCATION_ID, SQUARE_ENV ("production" | "sandbox")
 * Docs: https://developer.squareup.com/reference/square/checkout-api/create-payment-link
 */
import type { LineItem, CheckoutSession } from "../types";

interface SquareOpts {
  items: LineItem[];
  redirectUrl?: string;
  accessToken?: string;
  locationId?: string;
  env?: "production" | "sandbox";
}

function baseUrl(env: string) {
  return env === "production"
    ? "https://connect.squareup.com"
    : "https://connect.squareupsandbox.com";
}

export async function createSquareCheckout(opts: SquareOpts): Promise<CheckoutSession> {
  const token = opts.accessToken ?? process.env.SQUARE_ACCESS_TOKEN;
  const locationId = opts.locationId ?? process.env.SQUARE_LOCATION_ID;
  const env = opts.env ?? (process.env.SQUARE_ENV as "production" | "sandbox") ?? "sandbox";
  if (!token || !locationId) throw new Error("SQUARE_ACCESS_TOKEN / SQUARE_LOCATION_ID not set");

  const currency = (opts.items[0]?.currency ?? "USD").toUpperCase();
  const res = await fetch(`${baseUrl(env)}/v2/online-checkout/payment-links`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Square-Version": "2024-10-17",
    },
    body: JSON.stringify({
      idempotency_key: crypto.randomUUID(),
      order: {
        location_id: locationId,
        line_items: opts.items.map((i) => ({
          name: i.name,
          quantity: String(i.quantity),
          base_price_money: { amount: i.amount, currency },
        })),
      },
      checkout_options: opts.redirectUrl ? { redirect_url: opts.redirectUrl } : undefined,
    }),
  });
  if (!res.ok) throw new Error(`Square error ${res.status}: ${await res.text()}`);

  const data = await res.json();
  return { url: data.payment_link.url, id: data.payment_link.id, provider: "square" };
}
