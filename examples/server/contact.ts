/**
 * EXAMPLE secure contact endpoint (Astro / Node). SERVER ONLY.
 * Copy into your consuming site as `src/pages/api/contact.ts`.
 *
 * Protections: honeypot check, per-IP rate limiting, strict validation, length
 * caps, and email header-injection safety. Wire `sendEmail()` to your provider
 * (SendGrid, Resend, SES, etc.) using a SERVER-SIDE secret key.
 */
import type { APIRoute } from "astro";

// Naive in-memory rate limiter. For serverless, back this with Redis/KV/D1.
const HITS = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (HITS.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  HITS.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

async function sendEmail(_payload: { name: string; email: string; subject: string; message: string }) {
  // TODO: integrate your email provider here (server-side API key from env).
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const json = (status: number, body: object) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

  try {
    const data = await request.json();

    // 1) Honeypot — bots fill hidden fields; drop silently with a 200.
    if (data.website) return json(200, { ok: true });

    // 2) Rate limit per IP.
    if (rateLimited(clientAddress || "unknown")) {
      return json(429, { error: "Too many requests. Please try again later." });
    }

    // 3) Validate + sanitise.
    const name = clean(data.name, 120);
    const email = clean(data.email, 200);
    const subject = clean(data.subject, 200);
    const message = clean(data.message, 5000);
    if (!name || !isEmail(email) || message.length < 10) {
      return json(400, { error: "Invalid submission." });
    }

    // 4) Deliver (never interpolate user input into email headers).
    await sendEmail({ name, email, subject, message });

    return json(200, { ok: true });
  } catch (_) {
    return json(400, { error: "Bad request." });
  }
};
