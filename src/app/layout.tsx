import type { Metadata } from "next";
import {
  Hind_Guntur,
  Inter,
  Mallanna,
  Noto_Sans_Telugu,
  Playfair_Display,
  Poppins,
} from "next/font/google";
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
  subsets: ["latin", "telugu"],
  weight: "400",
  variable: "--font-mallanna",
});

const hindGuntur = Hind_Guntur({
  subsets: ["latin", "telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-guntur",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["latin", "telugu"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-noto-telugu",
});

export const metadata: Metadata = {
  title: {
    default: "మాల మహానాడు — సమాజ సాధికారత",
    template: "%s | మాల మహానాడు",
  },
  description:
    "మాల మహానాడు (రిజి. 2377/1997) — గౌరవంతో ఎదుగుదాం, శక్తితో నడిపిద్దాం. తెలంగాణ మరియు ఆంధ్రప్రదేశ్ వ్యాప్తంగా నాయకత్వం, డిజిటల్ సభ్యత్వం, ఫిర్యాదుల పరిష్కారం మరియు ప్రజా సంక్షేమ వేదిక.",
  icons: {
    icon: "/sites/malamahanadu/favicon.svg",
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
        {children}
      </body>
    </html>
  );
}
