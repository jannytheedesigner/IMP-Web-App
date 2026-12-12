import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Integrated Music Platform",
    short_name: "IMP",
    description:
      "Discover Malawian music, artists and culture with the Integrated Music Platform.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#1d5d3d",
    theme_color: "#1d5d3d",
    icons: [
      {
        src: "/pwa-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/pwa-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
