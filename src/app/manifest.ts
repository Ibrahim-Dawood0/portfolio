import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ibrahim Dawood · إبراهيم داود — Software Engineer",
    short_name: "Ibrahim Dawood",
    description:
      "Bilingual portfolio of Ibrahim Dawood (إبراهيم داود): Offline-first Flutter Mobile, Desktop POS, Web, and AI-powered systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#090D10",
    theme_color: "#090D10",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
