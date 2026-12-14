import type { NextConfig } from "next";

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://res.cloudinary.com https://i.ytimg.com https://img.youtube.com https://pbs.twimg.com https://*.cdninstagram.com https://*.fbcdn.net",
  "media-src 'self' blob: https://res.cloudinary.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self' https://www.malamahanadu.org",
  "frame-src 'self' https://docs.google.com https://www.youtube.com https://www.youtube-nocookie.com https://forms.gle https://www.instagram.com https://www.facebook.com https://platform.twitter.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const NON_CSP_SECURITY_HEADERS = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-site",
  },
  {
    key: "X-Permitted-Cross-Domain-Policies",
    value: "none",
  },
  ...(process.env.VERCEL
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000; includeSubDomains",
        },
      ]
    : []),
];

const SECURITY_HEADERS = [
  {
    key: "Content-Security-Policy",
    value: CONTENT_SECURITY_POLICY,
  },
  ...NON_CSP_SECURITY_HEADERS,
];

const PUBLIC_ICON_HEADERS = [
  {
    key: "Cross-Origin-Resource-Policy",
    value: "cross-origin",
  },
  {
    key: "Cache-Control",
    value: "public, max-age=86400, stale-while-revalidate=604800",
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/((?!api/uploads/).*)",
        headers: SECURITY_HEADERS,
      },
      {
        source: "/favicon.ico",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/icon-48.png",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/icon-96.png",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/icon-192.png",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/icon-512.png",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/apple-touch-icon.png",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/manifest.webmanifest",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/sites/malamahanadu/favicon.png",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/sites/malamahanadu/logo.png",
        headers: PUBLIC_ICON_HEADERS,
      },
      {
        source: "/api/uploads/:path*",
        headers: NON_CSP_SECURITY_HEADERS,
      },
    ];
  },
};

export default nextConfig;
