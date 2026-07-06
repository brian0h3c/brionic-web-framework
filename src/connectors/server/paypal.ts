/**
 * PayPal checkout adapter — SERVER ONLY.
 * Creates a PayPal Order (Orders v2) and returns the buyer approval URL.
 *
 * Env: PAYPAL_CLIENT_ID, PAYPAL_SECRET, PAYPAL_ENV ("live" | "sandbox")
 * Docs: https://developer.paypal.com/docs/api/orders/v2/
 */
import type { LineItem, CheckoutSession } from "../types";

interface PayPalOpts {
  items: LineItem[];
  successUrl: string;
  cancelUrl: string;
  clientId?: string;
  secret?: string;
  env?: "live" | "sandbox";
}

function baseUrl(env: string) {
  return env === "live"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";
}

async function getAccessToken(base: string, clientId: string, secret: string): Promise<string> {
  const res = await fetch(`${base}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) throw new Error(`PayPal auth ${res.status}: ${await res.text()}`);
  return (await res.json()).access_token;
}

export async function createPayPalCheckout(opts: PayPalOpts): Promise<CheckoutSession> {
  const clientId = opts.clientId ?? process.env.PAYPAL_CLIENT_ID;
  const secret = opts.secret ?? process.env.PAYPAL_SECRET;
  const env = opts.env ?? (process.env.PAYPAL_ENV as "live" | "sandbox") ?? "sandbox";
  if (!clientId || !secret) throw new Error("PAYPAL_CLIENT_ID / PAYPAL_SECRET not set");

  const base = baseUrl(env);
  const token = await getAccessToken(base, clientId, secret);

  const currency = (opts.items[0]?.currency ?? "USD").toUpperCase();
  const total = opts.items.reduce((sum, i) => sum + i.amount * i.quantity, 0);

  const res = await fetch(`${base}/v2/checkout/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        { amount: { currency_code: currency, value: (total / 100).toFixed(2) } },
      ],
      application_context: {
        return_url: opts.successUrl,
        cancel_url: opts.cancelUrl,
        user_action: "PAY_NOW",
      },
    }),
  });
  if (!res.ok) throw new Error(`PayPal error ${res.status}: ${await res.text()}`);

  const order = await res.json();
  const approve = (order.links ?? []).find((l: any) => l.rel === "approve" || l.rel === "payer-action");
  if (!approve) throw new Error("PayPal returned no approval link");
  return { url: approve.href, id: order.id, provider: "paypal" };
}
