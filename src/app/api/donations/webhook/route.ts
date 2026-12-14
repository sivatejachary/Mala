import crypto from "node:crypto";
import { safeEqualText } from "@/lib/server/auth";
import { withTransaction } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import { logSecurityEvent } from "@/lib/server/security-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_WEBHOOK_BYTES = 128 * 1024;
const MAX_TIMESTAMP_SKEW_SEC = 300;

interface PaymentWebhookPayload {
  eventId?: unknown;
  event?: unknown;
  paymentId?: unknown;
  referenceId?: unknown;
  amountPaise?: unknown;
  amount?: unknown;
  currency?: unknown;
  status?: unknown;
}

function verifyHmacSignature(secret: string, rawBody: string, headerSig: string): boolean {
  const cleanSig = headerSig.trim().replace(/^sha256=/i, "");
  if (!/^[0-9a-f]{64}$/i.test(cleanSig)) return false;
  const expectedHex = crypto
    .createHmac("sha256", secret)
    .update(rawBody, "utf8")
    .digest("hex");
  return safeEqualText(cleanSig.toLowerCase(), expectedHex);
}

/**
 * Authenticated, replay-safe payment gateway webhook handler.
 * Fails closed (503) if PAYMENT_WEBHOOK_SECRET is not configured, verifies HMAC-SHA256
 * signatures, enforces timestamp tolerance, blocks duplicate event/payment IDs atomically,
 * and validates paid amount server-side against the stored donation record.
 */
export async function POST(request: Request) {
  const webhookSecret = process.env.PAYMENT_WEBHOOK_SECRET?.trim();
  if (!webhookSecret || webhookSecret.length < 16) {
    return jsonError("Payment webhook signing is not configured on the server.", 503);
  }

  const rl = await consumeRateLimit(request, {
    name: "donation-webhook",
    maxAttempts: 60,
    windowMs: 60_000,
    blockDurationMs: 5 * 60_000,
  });
  if (!rl.allowed) {
    return jsonError("Webhook rate limit exceeded.", 429, {
      "Retry-After": String(rl.retryAfterSec),
    });
  }

  const rawBody = await request.text();
  if (!rawBody || Buffer.byteLength(rawBody, "utf8") > MAX_WEBHOOK_BYTES) {
    return jsonError("Invalid or oversized webhook payload.", 400);
  }

  const sigHeader =
    request.headers.get("x-razorpay-signature") ||
    request.headers.get("x-webhook-signature") ||
    "";

  if (!verifyHmacSignature(webhookSecret, rawBody, sigHeader)) {
    await logSecurityEvent({
      eventType: "AUTH_FAILURE",
      severity: "critical",
      route: "/api/donations/webhook",
      request,
      detail: "Rejected donation webhook with invalid HMAC signature",
    });
    return jsonError("Invalid webhook signature.", 401);
  }

  const tsHeader = request.headers.get("x-webhook-timestamp")?.trim();
  if (tsHeader) {
    const tsSec = Number.parseInt(tsHeader, 10);
    const nowSec = Math.floor(Date.now() / 1000);
    if (!Number.isFinite(tsSec) || Math.abs(nowSec - tsSec) > MAX_TIMESTAMP_SKEW_SEC) {
      await logSecurityEvent({
        eventType: "AUTH_FAILURE",
        severity: "high",
        route: "/api/donations/webhook",
        request,
        detail: "Rejected expired or future-skewed donation webhook timestamp",
      });
      return jsonError("Webhook timestamp expired or invalid.", 401);
    }
  }

  let body: PaymentWebhookPayload;
  try {
    body = JSON.parse(rawBody) as PaymentWebhookPayload;
  } catch {
    return jsonError("Invalid JSON webhook payload.", 400);
  }

  const eventId = typeof body.eventId === "string" ? body.eventId.trim() : "";
  const paymentId = typeof body.paymentId === "string" ? body.paymentId.trim() : "";
  const referenceId =
    typeof body.referenceId === "string" ? body.referenceId.trim().toUpperCase() : "";
  const currency = typeof body.currency === "string" ? body.currency.trim().toUpperCase() : "INR";
  const status = typeof body.status === "string" ? body.status.trim().toLowerCase() : "captured";

  if (
    !eventId ||
    !paymentId ||
    !referenceId ||
    !/^[a-zA-Z0-9_-]{6,80}$/.test(eventId) ||
    !/^[a-zA-Z0-9_-]{6,80}$/.test(paymentId) ||
    !/^MM-DON-\d{4}-\d+$/.test(referenceId) ||
    currency !== "INR"
  ) {
    return jsonError("Malformed payment webhook payload fields.", 400);
  }

  const paidRupees =
    typeof body.amountPaise === "number" && Number.isInteger(body.amountPaise)
      ? body.amountPaise / 100
      : typeof body.amount === "number" && Number.isInteger(body.amount)
        ? body.amount
        : -1;

  if (!Number.isInteger(paidRupees) || paidRupees < 1) {
    return jsonError("Invalid integer INR payment amount in webhook.", 400);
  }

  const outcome = await withTransaction(async (client) => {
    await client.query("SELECT pg_advisory_xact_lock(23772004)");

    const dedupeKey = `${eventId}:${paymentId}`;
    const logRes = await client.query<{ payload_json: string }>(
      "SELECT payload_json FROM site_content WHERE locale = 'global' AND section = 'processed_payment_webhooks' LIMIT 1",
    );
    let processed: string[] = [];
    if (logRes.rows[0]?.payload_json) {
      try {
        const parsed = JSON.parse(logRes.rows[0].payload_json) as { ids?: unknown };
        if (Array.isArray(parsed.ids)) {
          processed = parsed.ids.filter((v): v is string => typeof v === "string");
        }
      } catch {
        processed = [];
      }
    }

    if (processed.includes(dedupeKey) || processed.some((k) => k.endsWith(`:${paymentId}`))) {
      return { kind: "duplicate" as const };
    }

    const donRes = await client.query<{ id: string; amount: string | number; status: string }>(
      "SELECT id, amount, status FROM donations WHERE UPPER(reference_id) = $1 FOR UPDATE LIMIT 1",
      [referenceId],
    );
    const donation = donRes.rows[0];
    if (!donation) {
      return { kind: "not_found" as const };
    }

    const expectedAmount = Number(donation.amount);
    if (paidRupees !== expectedAmount) {
      return {
        kind: "amount_mismatch" as const,
        expectedAmount,
        paidRupees,
      };
    }

    if (status === "captured" || status === "paid" || status === "verified") {
      await client.query(
        "UPDATE donations SET status = 'verified' WHERE id = $1",
        [donation.id],
      );
    }

    const nextProcessed = [...processed.slice(-199), dedupeKey];
    await client.query(
      `INSERT INTO site_content (locale, section, payload_json, updated_at)
       VALUES ('global', 'processed_payment_webhooks', $1, $2)
       ON CONFLICT (locale, section)
       DO UPDATE SET payload_json = EXCLUDED.payload_json, updated_at = EXCLUDED.updated_at`,
      [JSON.stringify({ ids: nextProcessed }), new Date().toISOString()],
    );

    return { kind: "verified" as const, id: donation.id };
  });

  if (outcome.kind === "duplicate") {
    return jsonError("Webhook event or payment ID already processed (replay rejected).", 409);
  }
  if (outcome.kind === "not_found") {
    return jsonError("Matching donation reference not found.", 404);
  }
  if (outcome.kind === "amount_mismatch") {
    await logSecurityEvent({
      eventType: "AUTH_FAILURE",
      severity: "critical",
      route: "/api/donations/webhook",
      request,
      detail: `Rejected webhook amount mismatch for ${referenceId}`,
    });
    return jsonError("Webhook payment amount does not match donation record.", 400);
  }

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/donations/webhook",
    request,
    detail: `Verified payment webhook for donation ${referenceId}`,
  });

  return jsonOk({ received: true, referenceId, status: "verified" }, 200, {
    privateNoStore: true,
  });
}
