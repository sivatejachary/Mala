import type { MetadataRoute } from "next";
import { SITE_ASSETS } from "@/lib/malamahanadu-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "మాల మహానాడు — Mala Mahanadu",
    short_name: "మాల మహానాడు",
    description:
      "Mala Mahanadu (Regd. No. 2377/1997) — Empowering the Mala community across Telangana & Andhra Pradesh with Digital ID membership, 24/7 support tracking, and SC welfare resources.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0747a6",
    lang: "te",
    icons: [
      {
        src: SITE_ASSETS.favicon,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: SITE_ASSETS.logo,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
