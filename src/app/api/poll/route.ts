import { NextResponse } from "next/server";
import { parseCookies, POLL_COOKIE_NAME } from "@/lib/server/auth";
import {
  buildCookieOptions,
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import {
  clearAdminPoll,
  getPollState,
  incrementPollVote,
  resetPollVotes,
  saveAdminPoll,
} from "@/lib/server/repositories";
import type { PollConfigState } from "@/types/malamahanadu";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function resolveVotedOptionFromCookie(
  rawCookie: string | undefined,
  poll: PollConfigState,
): string | null {
  if (!rawCookie) return null;
  const pollVersion = String(poll.version ?? 1);
  let optionId = rawCookie;
  if (rawCookie.includes(":")) {
    const colonIdx = rawCookie.indexOf(":");
    const cookieVer = rawCookie.slice(0, colonIdx);
    if (cookieVer !== pollVersion) return null;
    optionId = rawCookie.slice(colonIdx + 1);
  } else if (pollVersion !== "1") {
    return null;
  }
  return poll.options.some((o) => o.id === optionId) ? optionId : null;
}

export async function GET(request: Request) {
  const cookies = parseCookies(request);
  const poll = getPollState();
  const votedOption = resolveVotedOptionFromCookie(
    cookies[POLL_COOKIE_NAME],
    poll,
  );

  return jsonOk({
    ...poll,
    votedOption,
  });
}

export async function POST(request: Request) {
  const poll = getPollState();
  if (!poll.active) {
    return jsonError("Polling is currently closed.", 400);
  }

  const cookies = parseCookies(request);
  const existingVote = resolveVotedOptionFromCookie(
    cookies[POLL_COOKIE_NAME],
    poll,
  );
  if (existingVote) {
    return jsonOk({
      ...poll,
      votedOption: existingVote,
      alreadyVoted: true,
    });
  }

  const body = await parseJsonBody<{ optionId?: unknown }>(request);
  if (!body || typeof body.optionId !== "string" || !body.optionId.trim()) {
    return jsonError("optionId is required.", 400);
  }

  const chosenId = body.optionId.trim();
  const updated = incrementPollVote(chosenId);
  if (!updated) {
    return jsonError("Poll option not found or poll closed.", 404);
  }

  const nextState = getPollState();
  const cookieVal = `${nextState.version ?? 1}:${chosenId}`;
  const response = jsonOk({
    ...nextState,
    votedOption: chosenId,
  });
  response.cookies.set(
    POLL_COOKIE_NAME,
    cookieVal,
    buildCookieOptions(request, 60 * 60 * 24 * 365, false),
  );
  return response;
}

export async function PUT(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const body = await parseJsonBody<{
    question?: unknown;
    questionTe?: unknown;
    active?: unknown;
    options?: { id?: unknown; label?: unknown; labelEn?: unknown }[];
    resetVotes?: unknown;
  }>(request);
  if (!body) return jsonError("Invalid JSON request body.", 400);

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

  const nextState = saveAdminPoll({
    question: question || questionTe,
    questionTe: questionTe || question,
    active: body.active !== false,
    options: validOptions,
    resetVotes: Boolean(body.resetVotes),
  });

  const response = jsonOk({ ...nextState, votedOption: null });
  if (body.resetVotes) {
    response.cookies.delete(POLL_COOKIE_NAME);
  }
  return response;
}

export async function DELETE(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("mode");

  const nextState =
    mode === "reset" ? resetPollVotes() : clearAdminPoll();

  const response = jsonOk({ ...nextState, votedOption: null });
  response.cookies.delete(POLL_COOKIE_NAME);
  return response;
}
