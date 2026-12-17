import crypto from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";

const ADMIN_COOKIE_NAME = "mm_admin_session";

const SENSITIVE_PATH_PATTERNS: RegExp[] = [
  /(^|\/)\.env(\.|$)/i,
  /(^|\/)\.git(\/|$)/i,
  /(^|\/)\.(htaccess|htpasswd|ds_store)$/i,
  /^\/(data|docs|scripts|scratch|backups|node_modules|\.vscode|\.vercel)(\/|$)/i,
  /^\/(package\.json|package-lock\.json|tsconfig(\.[^/]+)?\.json|tsconfig\.tsbuildinfo|next\.config\.(ts|js|mjs)|eslint\.config\.(mjs|js|ts)|postcss\.config\.(mjs|js)|\.gitignore|\.env\.example|Dockerfile(\.[^/]+)?|docker-compose\.yml)$/i,
  /^\/(SECURITY[^/]*\.md|FINAL_SECURITY[^/]*\.md|SECRET_ROTATION[^/]*\.md|FIREWALL_CONFIGURATION\.md|AUTHENTICATION_TEST_REPORT\.md|DATA_PRIVACY_REPORT\.md|FINAL_DEPLOYMENT_REPORT\.md|VULNERABILITIES_REPORT\.md|ANTI_CLONING_REPORT\.md|PERFORMANCE_REPORT\.md|API_TEST_RESULTS\.md|PRODUCTION_READINESS\.md|AGENTS\.md|CLAUDE\.md|README\.md|CHANGELOG\.md|CONTRIBUTING\.md)$/i,
  /^\/(wp-admin|wp-login\.php|xmlrpc\.php|wp-content|wp-includes|phpinfo)(\/|$)/i,
  /\.(sqlite|sqlite3|db|db-wal|db-shm|bak|sql|log|map|yml|yaml|ini|pem|key|crt|pfx|sh|ps1)$/i,
];

const ALLOWLISTED_CRAWLER_RE =
  /(googlebot|google-inspectiontool|google-favicon|adsbot-google|mediapartners-google|bingbot|duckduckbot|applebot|slurp|yandex|facebookexternalhit|whatsapp|twitterbot|linkedinbot|telegrambot|discordbot|slackbot)/i;

const AI_CRAWLER_UA_RE =
  /(gptbot|chatgpt-user|ccbot|google-extended|claudebot|anthropic-ai|bytespider|amazonbot|omgilibot|perplexitybot|meta-externalagent|diffbot)/i;

const SCANNER_OR_CLONER_UA_RE =
  /(sqlmap|nikto|gobuster|ffuf|nuclei|dirbuster|masscan|zgrab|nessus|openvas|acunetix|w3af|havij|scrapy|httrack|webcopier|teleport|offline explorer|sitegrabber|blackwidow)/i;

const HOTLINK_PROTECTED_PREFIXES = ["/images/", "/videos/", "/sites/"];

interface EdgeRateEntry {
  count: number;
  resetAt: number;
  blockedUntil: number;
}

const edgeRateBuckets = new Map<string, EdgeRateEntry>();
const EDGE_BURST_WINDOW_MS = 10_000;
const EDGE_PAGE_BURST_MAX = 300;
const EDGE_API_BURST_MAX = 60;
const EDGE_BURST_BLOCK_MS = 15_000;

function extractClientIp(request: NextRequest): string {
  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp.slice(0, 64);
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp.slice(0, 64);
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded.slice(0, 64);
  return "127.0.0.1";
}

function hashEdgeIp(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 12);
}

function emitProxySecurityLog(
  eventType: string,
  severity: "warn" | "high",
  route: string,
  ipHash: string,
  detail: string,
): void {
  console.warn(
    JSON.stringify({
      tag: severity === "high" ? "SECURITY_ALERT" : "SECURITY_EVENT",
      eventType,
      severity,
      route,
      ipHash,
      detail,
      createdAt: new Date().toISOString(),
    }),
  );
}

function isAllowedHotlinkReferer(refererRaw: string | null): boolean {
  if (!refererRaw) return false;
  try {
    const host = new URL(refererRaw).hostname.toLowerCase();
    return (
      host === "malamahanadu.org" ||
      host === "www.malamahanadu.org" ||
      host === "mala-nu.vercel.app" ||
      /^mala-[a-z0-9-]+-shiva-s-projects27\.vercel\.app$/.test(host) ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.endsWith("google.com") ||
      host.endsWith("google.co.in") ||
      host.endsWith("bing.com") ||
      host.endsWith("facebook.com") ||
      host.endsWith("whatsapp.com") ||
      host === "t.co" ||
      host.endsWith("twitter.com") ||
      host.endsWith("x.com") ||
      host.endsWith("linkedin.com")
    );
  } catch {
    return false;
  }
}

function getExpectedEdgeSessionVersion(): string {
  const envVer = process.env.ADMIN_SESSION_VERSION?.trim() || "1";
  const credSource =
    process.env.ADMIN_PASSWORD_HASH?.trim() ||
    (process.env.NODE_ENV === "production" ? "unconfigured" : process.env.ADMIN_PASSWORD?.trim() || "unconfigured");
  return crypto
    .createHash("sha256")
    .update(`${envVer}:${credSource}`, "utf8")
    .digest("hex")
    .slice(0, 16);
}

function verifyProxyAdminCookie(rawToken: string | undefined): boolean {
  if (!rawToken) return false;
  const parts = rawToken.split(".");
  if (parts.length !== 2) return false;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return false;

  const envSecret = process.env.SESSION_SECRET?.trim();
  const minLen = process.env.NODE_ENV === "production" ? 32 : 16;
  if (!envSecret || envSecret.length < minLen) {
    return false;
  }

  const expectedSig = crypto
    .createHmac("sha256", envSecret)
    .update(encoded)
    .digest("base64url");
  const a = crypto.createHash("sha256").update(sig, "utf8").digest();
  const b = crypto.createHash("sha256").update(expectedSig, "utf8").digest();
  if (!crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as {
      sub?: string;
      role?: string;
      exp?: number;
      jti?: string;
      ver?: string;
      kind?: "env" | "db";
    };
    const nowSec = Math.floor(Date.now() / 1000);
    if (
      !decoded.sub ||
      decoded.role !== "admin" ||
      !decoded.jti ||
      !decoded.ver ||
      typeof decoded.exp !== "number" ||
      decoded.exp <= nowSec
    ) {
      return false;
    }
    if (decoded.kind !== "db") {
      const expectedVer = getExpectedEdgeSessionVersion();
      const verA = crypto.createHash("sha256").update(String(decoded.ver), "utf8").digest();
      const verB = crypto.createHash("sha256").update(expectedVer, "utf8").digest();
      return crypto.timingSafeEqual(verA, verB);
    }
    return /^[0-9a-f]{16}$/i.test(decoded.ver);
  } catch {
    return false;
  }
}

function checkEdgeBurstLimit(
  bucketKey: string,
  maxRequests: number,
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (edgeRateBuckets.size > 2000) {
    for (const [key, val] of edgeRateBuckets.entries()) {
      if (val.resetAt <= now && val.blockedUntil <= now) {
        edgeRateBuckets.delete(key);
      }
    }
  }

  const current = edgeRateBuckets.get(bucketKey);
  if (current && current.blockedUntil > now) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.blockedUntil - now) / 1000)),
    };
  }

  if (!current || current.resetAt <= now) {
    edgeRateBuckets.set(bucketKey, {
      count: 1,
      resetAt: now + EDGE_BURST_WINDOW_MS,
      blockedUntil: 0,
    });
    return { allowed: true, retryAfterSec: 0 };
  }

  current.count += 1;
  if (current.count > maxRequests) {
    current.blockedUntil = now + EDGE_BURST_BLOCK_MS;
    return {
      allowed: false,
      retryAfterSec: Math.ceil(EDGE_BURST_BLOCK_MS / 1000),
    };
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function proxy(request: NextRequest) {
  const reqHost = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    request.nextUrl.hostname
  )
    .split(",")[0]
    .trim()
    .toLowerCase();

  // Redirect unauthenticated public mirrors like mala-nu.vercel.app to canonical protected domain
  if (reqHost === "mala-nu.vercel.app") {
    const targetUrl = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      "https://www.malamahanadu.org",
    );
    return NextResponse.redirect(targetUrl, 308);
  }

  const pathname = request.nextUrl.pathname;
  const ipHash = hashEdgeIp(extractClientIp(request));
  const userAgent = request.headers.get("user-agent") || "";
  const isSearchOrSocialBot = ALLOWLISTED_CRAWLER_RE.test(userAgent);

  // 1. Sensitive file, config, backup, and internal folder probe blocking
  if (SENSITIVE_PATH_PATTERNS.some((pattern) => pattern.test(pathname))) {
    emitProxySecurityLog(
      "PATH_PROBE_BLOCKED",
      "warn",
      pathname,
      ipHash,
      "Blocked request targeting protected path or backup extension",
    );
    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  // 2. Automated vulnerability scanner, AI training crawler & bulk copier detection (preserve search/social crawlers)
  if (!isSearchOrSocialBot && (SCANNER_OR_CLONER_UA_RE.test(userAgent) || AI_CRAWLER_UA_RE.test(userAgent))) {
    emitProxySecurityLog(
      "SCRAPING_BOT_BLOCKED",
      "high",
      pathname,
      ipHash,
      "Blocked known automated scanner or site-cloning user agent",
    );
    return new NextResponse("Forbidden", {
      status: 403,
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  // 3. Cross-site media hotlink protection on public visual & video directories (keep official logo/favicon accessible)
  if (
    !isSearchOrSocialBot &&
    pathname !== "/sites/malamahanadu/favicon.png" &&
    pathname !== "/sites/malamahanadu/logo.png" &&
    HOTLINK_PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    const fetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
    const fetchMode = request.headers.get("sec-fetch-mode")?.toLowerCase();
    if (
      fetchSite === "cross-site" &&
      fetchMode !== "navigate" &&
      !isAllowedHotlinkReferer(request.headers.get("referer"))
    ) {
      emitProxySecurityLog(
        "HOTLINK_BLOCKED",
        "warn",
        pathname,
        ipHash,
        "Blocked unauthorized cross-site media hotlink",
      );
      return new NextResponse("Forbidden", {
        status: 403,
        headers: {
          "Cache-Control": "no-store",
          "Cross-Origin-Resource-Policy": "same-site",
        },
      });
    }
  }

  // 4. Excessive non-static request burst detection (separate budgets for APIs vs SSR/RSC pages)
  const isStaticAsset = /\.(jpg|jpeg|png|webp|gif|svg|ico|mp4|webm|woff2?|css|js|txt|xml)$/i.test(
    pathname,
  );
  const isApiUploadRead = pathname.startsWith("/api/uploads/");
  if (!isSearchOrSocialBot && !isStaticAsset && !isApiUploadRead) {
    const isApi = pathname.startsWith("/api/");
    const bucketKey = isApi ? `api:${ipHash}` : `page:${ipHash}`;
    const maxReq = isApi ? EDGE_API_BURST_MAX : EDGE_PAGE_BURST_MAX;
    const decision = checkEdgeBurstLimit(bucketKey, maxReq);
    if (!decision.allowed) {
      emitProxySecurityLog(
        "RATE_LIMIT_EXCEEDED",
        "warn",
        pathname,
        ipHash,
        "Temporary edge burst throttle applied",
      );
      return NextResponse.json(
        { error: "Too many requests. Please slow down briefly." },
        {
          status: 429,
          headers: {
            "Retry-After": String(decision.retryAfterSec),
            "Cache-Control": "no-store",
          },
        },
      );
    }
  }

  // 5. Server-side protection for /admin/* routes before page payload renders
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const rawCookie = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!verifyProxyAdminCookie(rawCookie)) {
      emitProxySecurityLog(
        "UNAUTHORIZED_ACCESS",
        "warn",
        pathname,
        ipHash,
        "Redirected unauthenticated /admin route access to /admin-login",
      );
      const loginUrl = new URL("/admin-login", request.url);
      const redirectRes = NextResponse.redirect(loginUrl, 307);
      if (rawCookie) {
        redirectRes.cookies.delete(ADMIN_COOKIE_NAME);
      }
      redirectRes.headers.set("Cache-Control", "no-store");
      redirectRes.headers.set("X-Robots-Tag", "noindex, nofollow");
      return redirectRes;
    }
  }

  const response = NextResponse.next();

  // Keep admin/login/API routes out of search indexes and shared caches
  if (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname.startsWith("/admin-login")
  ) {
    response.headers.set("Cache-Control", "private, no-store, max-age=0");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  } else if (pathname.startsWith("/api/")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  // Emit HSTS strictly when served over HTTPS (avoids breaking local HTTP tests)
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const isHttps = forwardedProto === "https" || request.nextUrl.protocol === "https:";
  if (isHttps) {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains",
    );
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|favicon\\.png|icon\\.png|icon-16\\.png|icon-32\\.png|icon-48\\.png|icon-96\\.png|icon-144\\.png|icon-192\\.png|icon-512\\.png|icon-maskable-512\\.png|favicon-16x16\\.png|favicon-32x32\\.png|favicon-48x48\\.png|android-chrome-192x192\\.png|android-chrome-512x512\\.png|apple-touch-icon\\.png|apple-touch-icon-precomposed\\.png|apple-touch-icon-180x180\\.png|apple-touch-icon-180x180-precomposed\\.png|browserconfig\\.xml|manifest\\.webmanifest|manifest\\.json|sites/malamahanadu/favicon\\.png|sites/malamahanadu/logo\\.png).*)",
  ],
};
