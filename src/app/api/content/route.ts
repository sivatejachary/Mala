import { NextResponse } from "next/server";
import {
  jsonError,
  jsonOk,
  parseJsonBody,
  requireAdmin,
} from "@/lib/server/http";
import {
  getCmsOverrides,
  resetCmsSection,
  upsertCmsSection,
} from "@/lib/server/repositories";
import { logSecurityEvent } from "@/lib/server/security-log";
import { validateCmsSectionPayload } from "@/lib/server/validators";
import type { CmsSectionKey, PortalLocale } from "@/types/malamahanadu";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_LOCALES = new Set<PortalLocale>(["te", "en"]);
const ALLOWED_SECTIONS = new Set<CmsSectionKey>([
  "newsArticles",
  "governmentSchemes",
  "regionalInitiatives",
  "tickerHeadlines",
  "heroSlides",
  "keyLeaders",
  "importantPersons",
  "districtPresidents",
  "visionMission",
  "digitalMovement",
  "coreActivities",
  "knowledgeCentre",
  "googleForms",
  "ads",
]);

export async function GET() {
  return jsonOk({ overrides: await getCmsOverrides() });
}

export async function PUT(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const parsed = await parseJsonBody<{
    locale?: string;
    section?: string;
    data?: unknown;
  }>(request, 600 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);
  const body = parsed.data;

  const locale = body.locale as PortalLocale;
  const section = body.section as CmsSectionKey;
  if (!ALLOWED_LOCALES.has(locale)) {
    return jsonError("Invalid locale specified.", 400);
  }
  if (!ALLOWED_SECTIONS.has(section)) {
    return jsonError("Invalid CMS section key.", 400);
  }
  const check = validateCmsSectionPayload(section, body.data);
  if (!check.ok) {
    return jsonError(check.error, 400);
  }

  const overrides = await upsertCmsSection(locale, section, body.data);
  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/content",
    request,
    detail: `Updated CMS section ${locale}/${section} by ${auth.username}`,
  });
  return jsonOk({ overrides }, 200, { privateNoStore: true });
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const parsed = await parseJsonBody<{
    locale?: string;
    section?: string;
  }>(request, 16 * 1024);
  if (!parsed.ok) return jsonError(parsed.error, parsed.status);
  const body = parsed.data;

  const locale = body.locale as PortalLocale;
  const section = body.section as CmsSectionKey;
  if (!ALLOWED_LOCALES.has(locale)) {
    return jsonError("Invalid locale specified.", 400);
  }
  if (!ALLOWED_SECTIONS.has(section)) {
    return jsonError("Invalid CMS section key.", 400);
  }

  const overrides = await resetCmsSection(locale, section);
  await logSecurityEvent({
    eventType: "ADMIN_ACTION",
    severity: "info",
    route: "/api/content",
    request,
    detail: `Reset CMS section ${locale}/${section} by ${auth.username}`,
  });
  return jsonOk({ overrides }, 200, { privateNoStore: true });
}
