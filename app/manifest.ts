import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KRAMA — Studio Teknologi Digital & Solusi AI",
    short_name: "KRAMA",
    description:
      "Studio teknologi digital Indonesia untuk website, aplikasi bisnis, dan solusi berbasis AI.",
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#080808",
    icons: [
      {
        src: "/brand/krama-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/krama-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
