import type { MetadataRoute } from "next";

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
        src: "/sites/malamahanadu/favicon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/sites/malamahanadu/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
