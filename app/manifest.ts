import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "uiora",
    short_name: "uiora",
    description:
      "Open-source React components distributed as source through a shadcn registry.",
    start_url: "/en",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#171717",
    lang: "en",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
