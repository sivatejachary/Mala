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
  "districtPresidents",
  "visionMission",
  "digitalMovement",
  "coreActivities",
  "knowledgeCentre",
  "googleForms",
  "ads",
]);

export async function GET() {
  return jsonOk({ overrides: getCmsOverrides() });
}

export async function PUT(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const body = await parseJsonBody<{
    locale?: string;
    section?: string;
    data?: unknown;
  }>(request);
  if (!body) return jsonError("Invalid JSON body.", 400);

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

  const overrides = upsertCmsSection(locale, section, body.data);
  return jsonOk({ overrides });
}

export async function DELETE(request: Request) {
  const auth = requireAdmin(request);
  if (auth instanceof NextResponse) return auth;

  const body = await parseJsonBody<{
    locale?: string;
    section?: string;
  }>(request);
  if (!body) return jsonError("Invalid JSON body.", 400);

  const locale = body.locale as PortalLocale;
  const section = body.section as CmsSectionKey;
  if (!ALLOWED_LOCALES.has(locale)) {
    return jsonError("Invalid locale specified.", 400);
  }
  if (!ALLOWED_SECTIONS.has(section)) {
    return jsonError("Invalid CMS section key.", 400);
  }

  const overrides = resetCmsSection(locale, section);
  return jsonOk({ overrides });
}
