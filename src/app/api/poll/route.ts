import { parseCookies, POLL_COOKIE_NAME } from "@/lib/server/auth";
import {
  buildCookieOptions,
  jsonError,
  jsonOk,
  parseJsonBody,
} from "@/lib/server/http";
import { incrementPollVote, listPollOptions } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const cookies = parseCookies(request);
  const votedOption = cookies[POLL_COOKIE_NAME] || null;
  return jsonOk({
    options: listPollOptions(),
    votedOption,
  });
}

export async function POST(request: Request) {
  const cookies = parseCookies(request);
  const existingVote = cookies[POLL_COOKIE_NAME];
  if (existingVote) {
    return jsonOk({
      options: listPollOptions(),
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
    return jsonError("Poll option not found.", 404);
  }

  const response = jsonOk({
    options: updated,
    votedOption: body.optionId.trim(),
  });
  response.cookies.set(
    POLL_COOKIE_NAME,
    body.optionId.trim(),
    buildCookieOptions(request, 60 * 60 * 24 * 365, false),
  );
  return response;
}
