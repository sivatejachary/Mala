import {
  getSessionFromRequest,
  isAdminMfaConfigured,
  parseCookies,
  POLL_COOKIE_NAME,
  verifyPollVoteCookie,
} from "@/lib/server/auth";
import { jsonOk } from "@/lib/server/http";
import { getPublicBootstrapSnapshot } from "@/lib/server/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Combined public portal bootstrap endpoint so first-load state (gallery, poll,
 * CMS overrides, session flag, and visitor count) hydrates in a single roundtrip.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const trackVisit = searchParams.get("visit") === "1";

  const cookies = parseCookies(request);
  const [session, snapshot] = await Promise.all([
    getSessionFromRequest(request),
    getPublicBootstrapSnapshot(trackVisit),
  ]);
  const votedOption = await verifyPollVoteCookie(
    cookies[POLL_COOKIE_NAME],
    snapshot.poll.version ?? 1,
    new Set(snapshot.poll.options.map((o) => o.id)),
  );

  return jsonOk(
    {
      items: snapshot.items,
      poll: {
        ...snapshot.poll,
        votedOption,
      },
      authenticated: Boolean(session),
      mfaEnabled: isAdminMfaConfigured(),
      overrides: snapshot.overrides,
      visitors: snapshot.visitors,
    },
    200,
    { privateNoStore: true },
  );
}
