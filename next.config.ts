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
    key: "Access-Control-Allow-Origin",
    value: "*",
  },
  {
    key: "Cache-Control",
    value: "public, max-age=86400, stale-while-revalidate=604800",
  },
];

const PUBLIC_ICON_PATHS = [
  "/favicon.ico",
  "/favicon.png",
  "/icon.png",
  "/icon-16.png",
  "/icon-32.png",
  "/icon-48.png",
  "/icon-96.png",
  "/icon-144.png",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-512.png",
  "/favicon-16x16.png",
  "/favicon-32x32.png",
  "/favicon-48x48.png",
  "/android-chrome-192x192.png",
  "/android-chrome-512x512.png",
  "/apple-touch-icon.png",
  "/apple-touch-icon-precomposed.png",
  "/apple-touch-icon-180x180.png",
  "/apple-touch-icon-180x180-precomposed.png",
  "/browserconfig.xml",
  "/manifest.webmanifest",
  "/manifest.json",
  "/sites/malamahanadu/favicon.png",
  "/sites/malamahanadu/logo.png",
];

const ICON_FALLBACK_REWRITES = [
  { source: "/favicon.png", destination: "/icon-192.png" },
  { source: "/icon.png", destination: "/icon-192.png" },
  { source: "/apple-touch-icon-precomposed.png", destination: "/apple-touch-icon.png" },
  { source: "/apple-touch-icon-180x180.png", destination: "/apple-touch-icon.png" },
  { source: "/apple-touch-icon-180x180-precomposed.png", destination: "/apple-touch-icon.png" },
  { source: "/favicon-16x16.png", destination: "/icon-16.png" },
  { source: "/favicon-32x32.png", destination: "/icon-32.png" },
  { source: "/favicon-48x48.png", destination: "/icon-48.png" },
  { source: "/android-chrome-192x192.png", destination: "/icon-192.png" },
  { source: "/android-chrome-512x512.png", destination: "/icon-512.png" },
  { source: "/manifest.json", destination: "/manifest.webmanifest" },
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
  async rewrites() {
    return {
      afterFiles: ICON_FALLBACK_REWRITES,
    };
  },
  async headers() {
    return [
      {
        source: "/((?!api/uploads/).*)",
        headers: SECURITY_HEADERS,
      },
      ...PUBLIC_ICON_PATHS.map((source) => ({
        source,
        headers: PUBLIC_ICON_HEADERS,
      })),
      {
        source: "/sites/malamahanadu/:file*.webp",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/api/uploads/:path*",
        headers: NON_CSP_SECURITY_HEADERS,
      },
    ];
  },
};

export default nextConfig;
