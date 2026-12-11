import type { Metadata } from "next";
import {
  Hind_Guntur,
  Inter,
  Mallanna,
  Noto_Sans_Telugu,
  Playfair_Display,
  Poppins,
} from "next/font/google";
import { SeoStructuredData } from "@/components/sites/malamahanadu/SeoStructuredData";
import {
  CORE_SEO_KEYWORDS,
  getGoogleVerificationToken,
  getSiteUrl,
} from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const mallanna = Mallanna({
  subsets: ["telugu"],
  weight: "400",
  variable: "--font-mallanna",
});

const hindGuntur = Hind_Guntur({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-guntur",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-noto-telugu",
});

const googleVerificationToken = getGoogleVerificationToken();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: "మాల మహానాడు | Mala Mahanadu",
  title: {
    default: "మాల మహానాడు — సమాజ సాధికారత | Mala Mahanadu Official",
    template: "%s | మాల మహానాడు (Mala Mahanadu)",
  },
  description:
    "మాల మహానాడు (Regd. No. 2377/1997) — గౌరవంతో ఎదుగుదాం, శక్తితో నడిపిద్దాం. జాతీయ అధ్యక్షులు జి. చెన్నయ్య & రాష్ట్ర ప్రధాన కార్యదర్శి డా. రంజిత్ కుమార్ మంద సారథ్యంలో తెలంగాణ & ఆంధ్రప్రదేశ్ మాల జాతి డేటా, డిజిటల్ ఐడీ సభ్యత్వం, 24/7 ఫిర్యాదుల ట్రాకర్ మరియు ప్రభుత్వ సంక్షేమ వేదిక.",
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: "Mala Mahanadu", url: getSiteUrl() }],
  creator: "Mala Mahanadu",
  publisher: "Mala Mahanadu",
  category: "Community & Social Justice Organization",
  alternates: {
    canonical: "/",
    languages: {
      "te-IN": "/",
      "en-IN": "/",
    },
  },
  openGraph: {
    title: "మాల మహానాడు — Mala Mahanadu Official Portal (Telangana & AP)",
    description:
      "Official community portal of Mala Mahanadu (Regd. No. 2377/1997). Digital Aadhaar Membership ID, 24/7 Grievance & Application Tracking, Awareness & Knowledge Centre, and SC Welfare Schemes.",
    url: "/",
    siteName: "మాల మహానాడు | Mala Mahanadu",
    locale: "te_IN",
    alternateLocale: ["en_IN"],
    type: "website",
    images: [
      {
        url: "/sites/malamahanadu/hero-banner-1.png",
        width: 1200,
        height: 630,
        alt: "మాల మహానాడు — Mala Mahanadu Official Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "మాల మహానాడు — Mala Mahanadu Official Portal",
    description:
      "Rising With Dignity, Leading With Strength — Digital Membership, Application Tracker & Community Knowledge Centre across Telangana & Andhra Pradesh.",
    images: ["/sites/malamahanadu/hero-banner-1.png"],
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
      {
        url: "/sites/malamahanadu/favicon.png",
        type: "image/png",
        sizes: "192x192",
      },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/sites/malamahanadu/favicon.png",
    apple: "/sites/malamahanadu/favicon.png",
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
      className={`${inter.variable} ${playfair.variable} ${poppins.variable} ${mallanna.variable} ${hindGuntur.variable} ${notoTelugu.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1a232c]">
        <SeoStructuredData />
        {children}
      </body>
    </html>
  );
}
