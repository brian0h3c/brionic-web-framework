/**
 * Stripe checkout adapter — SERVER ONLY. Never import this in browser code.
 * Creates a Stripe Checkout Session (hosted, PCI-compliant) and returns its URL.
 *
 * Env: STRIPE_SECRET_KEY (sk_live_… / sk_test_…)
 * Docs: https://stripe.com/docs/api/checkout/sessions/create
 */
import type { LineItem, CheckoutSession } from "../types";

interface StripeOpts {
  items: LineItem[];
  successUrl: string;
  cancelUrl: string;
  secretKey?: string;
  metadata?: Record<string, string>;
}

export async function createStripeCheckout(opts: StripeOpts): Promise<CheckoutSession> {
  const secret = opts.secretKey ?? process.env.STRIPE_SECRET_KEY;
  if (!secret) throw new Error("STRIPE_SECRET_KEY is not set");

  // Stripe wants form-encoded params with indexed line_items.
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("success_url", opts.successUrl);
  form.set("cancel_url", opts.cancelUrl);
  opts.items.forEach((item, i) => {
    form.set(`line_items[${i}][quantity]`, String(item.quantity));
    form.set(`line_items[${i}][price_data][currency]`, (item.currency ?? "usd").toLowerCase());
    form.set(`line_items[${i}][price_data][unit_amount]`, String(item.amount));
    form.set(`line_items[${i}][price_data][product_data][name]`, item.name);
  });
  for (const [k, v] of Object.entries(opts.metadata ?? {})) {
    form.set(`metadata[${k}]`, v);
  }

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form,
  });
  if (!res.ok) throw new Error(`Stripe error ${res.status}: ${await res.text()}`);

  const session = await res.json();
  return { url: session.url, id: session.id, provider: "stripe" };
}
