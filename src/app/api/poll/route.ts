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

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const cookies = parseCookies(request);
  const poll = getPollState();
  const cookieVote = cookies[POLL_COOKIE_NAME] || null;
  const votedOption =
    cookieVote && poll.options.some((o) => o.id === cookieVote)
      ? cookieVote
      : null;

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
  const existingVote = cookies[POLL_COOKIE_NAME];
  if (existingVote && poll.options.some((o) => o.id === existingVote)) {
    return jsonOk({
      ...poll,
      votedOption: existingVote,
      alreadyVoted: true,
    });
  }

  const body = await parseJsonBody<{ optionId?: string }>(request);
  if (!body?.optionId) {
    return jsonError("optionId is required.", 400);
  }

  const updated = incrementPollVote(body.optionId.trim());
  if (!updated) {
    return jsonError("Poll option not found or poll closed.", 404);
  }

  const nextState = getPollState();
  const response = jsonOk({
    ...nextState,
    votedOption: body.optionId.trim(),
  });
  response.cookies.set(
    POLL_COOKIE_NAME,
    body.optionId.trim(),
    buildCookieOptions(request, 60 * 60 * 24 * 365, false),
  );
  return response;
}

export async function PUT(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const body = await parseJsonBody<{
    question?: string;
    questionTe?: string;
    active?: boolean;
    options?: { id?: string; label?: string }[];
    resetVotes?: boolean;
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
