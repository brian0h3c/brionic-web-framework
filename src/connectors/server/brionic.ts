/**
 * Brionic Payments (crypto) adapter — SERVER ONLY.
 * Creates a charge on the Brionic Payments platform and returns its hosted
 * checkout URL. Lets any site accept BTC / XRP / XLM / USDC with no chargebacks.
 *
 * Env: BRIONIC_API_KEY (sk_live_… / sk_test_…), BRIONIC_API_BASE
 *      (default https://pay.brionicsecurity.com)
 */
import type { LineItem, CheckoutSession } from "../types";

interface BrionicOpts {
  items: LineItem[];
  /** Crypto asset to charge in. */
  asset?: "BTC" | "XRP" | "XLM" | "USDC";
  apiKey?: string;
  apiBase?: string;
  metadata?: Record<string, string>;
  redirectUrl?: string;
}

export async function createBrionicCheckout(opts: BrionicOpts): Promise<CheckoutSession> {
  const apiKey = opts.apiKey ?? process.env.BRIONIC_API_KEY;
  const apiBase = opts.apiBase ?? process.env.BRIONIC_API_BASE ?? "https://pay.brionicsecurity.com";
  if (!apiKey) throw new Error("BRIONIC_API_KEY is not set");

  // Sum minor units → major units for the fiat-denominated charge.
  const totalMinor = opts.items.reduce((sum, i) => sum + i.amount * i.quantity, 0);
  const currency = (opts.items[0]?.currency ?? "USD").toUpperCase();

  const res = await fetch(`${apiBase}/api/v1/charges`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fiat_amount: (totalMinor / 100).toFixed(2),
      fiat_currency: currency,
      asset: opts.asset ?? "USDC",
      redirect_url: opts.redirectUrl,
      metadata: opts.metadata ?? {},
    }),
  });
  if (!res.ok) throw new Error(`Brionic error ${res.status}: ${await res.text()}`);

  const charge = await res.json();
  return { url: charge.hosted_url, id: charge.id, provider: "brionic" };
}
