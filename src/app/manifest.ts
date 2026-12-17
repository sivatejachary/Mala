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
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-96.png",
        sizes: "96x96",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-144.png",
        sizes: "144x144",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
