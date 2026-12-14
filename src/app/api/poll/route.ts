import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  parseCookies,
  POLL_COOKIE_NAME,
  signPollVoteCookie,
  verifyPollVoteCookie,
} from "@/lib/server/auth";
import {
  buildCookieOptions,
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
  requireSameOrigin,
} from "@/lib/server/http";
import { consumeRateLimit } from "@/lib/server/rate-limit";
import {
  clearAdminPoll,
  getPollState,
  incrementPollVote,
  resetPollVotes,
  saveAdminPoll,
} from "@/lib/server/repositories";
import { logSecurityEvent } from "@/lib/server/security-log";
import type { PollConfigState } from "@/types/malamahanadu";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function resolveVotedOptionFromCookie(
  rawCookie: string | undefined,
  poll: PollConfigState,
): Promise<string | null> {
  const validIds = new Set(poll.options.map((o) => o.id));
  return verifyPollVoteCookie(rawCookie, poll.version ?? 1, validIds);
}

export async function GET(request: Request) {
  const cookies = parseCookies(request);
  const poll = await getPollState();
  const votedOption = await resolveVotedOptionFromCookie(
    cookies[POLL_COOKIE_NAME],
    poll,
  );

  return jsonOk(
    {
      ...poll,
      votedOption,
    },
    200,
    { privateNoStore: true },
  );
}

export async function POST(request: Request) {
  const csrfErr = await requireSameOrigin(request);
  if (csrfErr) return csrfErr;

  const userAgent = (request.headers.get("user-agent") || "").trim();
  if (!userAgent) {
    return jsonError("Invalid request client.", 400);
  }

  const rl = await consumeRateLimit(request, {
    name: "poll-vote",
    maxAttempts: 12,
    windowMs: 60_000,
    blockDurationMs: 5 * 60_000,
  });
  if (!rl.allowed) {
    return jsonError("Too many poll requests. Please try again shortly.", 429, {
      "Retry-After": String(rl.retryAfterSec),
    });
  }

  const poll = await getPollState();
  if (!poll.active) {
    return jsonError("Polling is currently closed.", 400);
  }

  const cookies = parseCookies(request);
  const existingVote = await resolveVotedOptionFromCookie(
    cookies[POLL_COOKIE_NAME],
    poll,
  );
  if (existingVote) {
    return jsonOk(
      {
        ...poll,
        votedOption: existingVote,
        alreadyVoted: true,
      },
      200,
      { privateNoStore: true },
    );
  }

  // Server-side per-client fingerprint + poll version limit to stop cookie-cleared bot vote manipulation
  const uaFingerprint = crypto
    .createHash("sha256")
    .update(userAgent.toLowerCase())
    .digest("hex")
    .slice(0, 12);
  const voteGuard = await consumeRateLimit(
    request,
    {
      name: `poll-cast-v${poll.version ?? 1}`,
      maxAttempts: 2,
      windowMs: 24 * 60 * 60_000,
      blockDurationMs: 24 * 60 * 60_000,
    },
    uaFingerprint,
  );
  if (!voteGuard.allowed) {
    await logSecurityEvent({
      eventType: "RATE_LIMIT_EXCEEDED",
      severity: "warn",
      route: "/api/poll",
      request,
      detail: `Blocked repeated vote attempt for poll v${poll.version ?? 1}`,
    });
    return jsonError(
      "A vote from this device or network has already been recorded for this poll.",
      429,
      { "Retry-After": String(voteGuard.retryAfterSec) },
    );
  }

  const parsed = await parseJsonBody<{ optionId?: unknown }>(request, 8 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);
  const body = parsed.data;
  if (typeof body.optionId !== "string" || !body.optionId.trim()) {
    return jsonError("optionId is required.", 400);
  }

  const chosenId = body.optionId.trim().slice(0, 80);
  const updated = await incrementPollVote(chosenId);
  if (!updated) {
    return jsonError("Poll option not found or poll closed.", 404);
  }

  const nextState = await getPollState();
  const cookieVal = await signPollVoteCookie(nextState.version ?? 1, chosenId);
  const response = jsonOk(
    {
      ...nextState,
      votedOption: chosenId,
    },
    200,
    { privateNoStore: true },
  );
  response.cookies.set(
    POLL_COOKIE_NAME,
    cookieVal,
    buildCookieOptions(request, 60 * 60 * 24 * 365, true, "lax"),
  );
  return response;
}

export async function PUT(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const parsed = await parseJsonBody<{
    question?: unknown;
    questionTe?: unknown;
    active?: unknown;
    options?: { id?: unknown; label?: unknown; labelEn?: unknown }[];
    resetVotes?: unknown;
  }>(request, 32 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);
  const body = parsed.data;

  const question = typeof body.question === "string" ? body.question.trim() : "";
  const questionTe =
    typeof body.questionTe === "string" ? body.questionTe.trim() : "";
  if (!question && !questionTe) {
    return jsonError("Poll question is required.", 400);
  }

  const rawOptions = Array.isArray(body.options) ? body.options : [];
  const validOptions = rawOptions
    .map((o, idx) => ({
      id: typeof o?.id === "string" && o.id.trim() ? o.id.trim() : `opt-${idx + 1}`,
      label: typeof o?.label === "string" ? o.label.trim() : "",
      labelEn: typeof o?.labelEn === "string" ? o.labelEn.trim() : "",
    }))
    .filter((o) => o.label.length > 0);

  if (validOptions.length < 2) {
    return jsonError("At least 2 poll options are required.", 400);
  }

  const nextState = await saveAdminPoll({
    question: question || questionTe,
    questionTe: questionTe || question,
    active: body.active !== false,
    options: validOptions,
    resetVotes: Boolean(body.resetVotes),
  });

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/poll",
    request,
    detail: `Updated poll by ${auth.username} (${validOptions.length} options)`,
  });

  const response = jsonOk({ ...nextState, votedOption: null }, 200, {
    privateNoStore: true,
  });
  if (body.resetVotes) {
    response.cookies.delete(POLL_COOKIE_NAME);
  }
  return response;
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("mode");

  const nextState =
    mode === "reset" ? await resetPollVotes() : await clearAdminPoll();

  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/poll",
    request,
    detail: `${mode === "reset" ? "Reset votes" : "Cleared poll"} by ${auth.username}`,
  });

  const response = jsonOk({ ...nextState, votedOption: null }, 200, {
    privateNoStore: true,
  });
  response.cookies.delete(POLL_COOKIE_NAME);
  return response;
}
