import {
  getSessionFromRequest,
  isAdminMfaConfigured,
  parseCookies,
  POLL_COOKIE_NAME,
} from "@/lib/server/auth";
import { jsonOk } from "@/lib/server/http";
import {
  getCmsOverrides,
  getPollState,
  getVisitorCount,
  incrementVisitorCount,
  listGalleryItems,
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
    if (rawCookie.slice(0, colonIdx) !== pollVersion) return null;
    optionId = rawCookie.slice(colonIdx + 1);
  } else if (pollVersion !== "1") {
    return null;
  }
  return poll.options.some((o) => o.id === optionId) ? optionId : null;
}

/**
 * Combined public portal bootstrap endpoint so first-load state (gallery, poll,
 * CMS overrides, session flag, and visitor count) hydrates in a single roundtrip.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const trackVisit = searchParams.get("visit") === "1";

  const cookies = parseCookies(request);
  const poll = await getPollState();
  const votedOption = resolveVotedOptionFromCookie(
    cookies[POLL_COOKIE_NAME],
    poll,
  );
  const [session, visitors, items, overrides] = await Promise.all([
    getSessionFromRequest(request),
    trackVisit ? incrementVisitorCount() : getVisitorCount(),
    listGalleryItems(),
    getCmsOverrides(),
  ]);

  return jsonOk(
    {
      items,
      poll: {
        ...poll,
        votedOption,
      },
      authenticated: Boolean(session),
      mfaEnabled: isAdminMfaConfigured(),
      overrides,
      visitors,
    },
    200,
    { privateNoStore: true },
  );
}
