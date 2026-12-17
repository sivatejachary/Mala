import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Inter,
  Noto_Sans_Telugu,
  Poppins,
} from "next/font/google";
import { SeoStructuredData } from "@/components/sites/malamahanadu/SeoStructuredData";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";
import {
  CORE_SEO_KEYWORDS,
  getGoogleVerificationToken,
  getSiteUrl,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-noto-telugu",
});

const googleVerificationToken = getGoogleVerificationToken();

export const viewport: Viewport = {
  themeColor: "#0747a6",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: "Mala Mahanadu (మాల మహానాడు)",
  title: {
    default: "మాల మహానాడు — Mala Mahanadu Official | MalaMahanadu",
    template: "%s | మాల మహానాడు — Mala Mahanadu (MalaMahanadu)",
  },
  description:
    "Official Mala Mahanadu (మాల మహానాడు / MalaMahanadu, Regd. No. 2377/1997) portal for Telangana & Andhra Pradesh — Digital Membership ID, SC welfare schemes, G. Chennaiah & Dr. Ranjith Kumar Manda leadership, and 24/7 Mala community support.",
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: "Mala Mahanadu", url: getSiteUrl() }],
  creator: "Mala Mahanadu",
  publisher: "Mala Mahanadu",
  category: "Community & Social Justice Organization",
  other: {
    copyright: "© 1997–2026 Mala Mahanadu (Regd. No. 2377/1997). All Rights Reserved.",
    "content-owner": "Mala Mahanadu National Committee",
    "msapplication-TileColor": "#0747a6",
    "msapplication-TileImage": "/icon-144.png",
    "msapplication-config": "/browserconfig.xml",
  },
  openGraph: {
    title: "మాల మహానాడు — Mala Mahanadu Official | MalaMahanadu (TS & AP)",
    description:
      "Official Mala Mahanadu (మాల మహానాడు / MalaMahanadu, Regd. 2377/1997) portal. Digital Membership ID, 24/7 Grievance & Application Tracking, Knowledge Centre, and SC Welfare Schemes across Telangana & Andhra Pradesh.",
    url: "/",
    siteName: "Mala Mahanadu (మాల మహానాడు)",
    locale: "te_IN",
    alternateLocale: ["en_IN"],
    type: "website",
    images: [
      {
        url: SITE_ASSETS.heroBannerPrimary,
        width: 1024,
        height: 576,
        alt: "Mala Mahanadu (మాల మహానాడు / MalaMahanadu) Official Banner",
      },
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "Mala Mahanadu (మాల మహానాడు) Official Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "మాల మహానాడు — Mala Mahanadu Official | MalaMahanadu",
    description:
      "Official Mala Mahanadu portal — Digital Membership ID, SC Welfare Schemes, Application Tracker & Community Knowledge Centre across Telangana & Andhra Pradesh.",
    images: [SITE_ASSETS.heroBannerPrimary],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerificationToken
    ? { verification: { google: googleVerificationToken } }
    : {}),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-144.png", type: "image/png", sizes: "144x144" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-16.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        url: "/apple-touch-icon-precomposed.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="te"
      className={`${inter.variable} ${poppins.variable} ${notoTelugu.variable} h-full`}
    >
      <head>
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#1a232c]">
        <Script id="mm-scroll-top-on-refresh" strategy="beforeInteractive">
          {`(function(){try{if('scrollRestoration'in window.history){window.history.scrollRestoration='manual';}var e=window.performance&&performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];var isReload=e&&e.type==='reload';if(isReload&&window.location.hash){window.history.replaceState(null,'',window.location.pathname+window.location.search);}if(isReload||!window.location.hash){window.scrollTo(0,0);}}catch(_){}})();`}
        </Script>
        <SeoStructuredData />
        {children}
      </body>
    </html>
  );
}
