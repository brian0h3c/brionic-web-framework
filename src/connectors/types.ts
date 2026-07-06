/**
 * Brionic Web Framework — connector types.
 * Shared between the client helper and your server checkout endpoint.
 */

export type PaymentProvider =
  | "square"
  | "paypal"
  | "stripe"
  | "applepay"
  | "googlepay"
  | "brionic";

export interface LineItem {
  /** Your internal product id / SKU. */
  id: string;
  name: string;
  /** Minor units (cents) to avoid float rounding, e.g. 1999 = $19.99. */
  amount: number;
  quantity: number;
  currency?: string; // ISO 4217, default USD
  image?: string;
}

export interface CheckoutRequest {
  provider: PaymentProvider;
  items?: LineItem[];
  /** Opaque cart id so the server can look up items authoritatively. */
  cartId?: string;
  successUrl?: string;
  cancelUrl?: string;
  metadata?: Record<string, string>;
}

export interface CheckoutSession {
  /** Hosted checkout URL to redirect the buyer to. */
  url: string;
  /** Provider-side session/order id, for reconciliation. */
  id?: string;
  provider: PaymentProvider;
}
