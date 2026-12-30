import type { MetadataRoute } from "next";
import { getDictionary } from "@/i18n";
import { business } from "@/lib/site";
import { themeColors } from "@/lib/theme";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const dict = getDictionary("de");

  return {
    name: dict.home.seo.title,
    short_name: business.name,
    description: dict.home.seo.description,
    start_url: "/?local=de",
    scope: "/",
    display: "standalone",
    background_color: themeColors.light,
    theme_color: themeColors.light,
    lang: "de",
    dir: "ltr",
    orientation: "portrait-primary",
    categories: ["shopping", "lifestyle"],
    icons: [
      {
        src: "/favicon/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/favicon/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
