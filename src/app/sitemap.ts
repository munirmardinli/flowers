import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { serviceIds } from "@/lib/paths";
import { getViewHref, type ViewKey } from "@/lib/view";
import type { PageKey } from "@/modular/types";

export const dynamic = "force-static";

const pages: PageKey[] = [
  "home",
  "services",
  "about",
  "contact",
  "careers",
  "faq",
  "imprint",
  "privacy",
  "news",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const views: ViewKey[] = [...pages, ...serviceIds];
  return (["de", "en"] as const).flatMap((locale) =>
    views.map((view) => ({
      url: `${SITE_URL}${getViewHref(locale, view)}`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: view === "home" ? "weekly" : "monthly",
      priority: view === "home" ? (locale === "de" ? 1 : 0.9) : 0.7,
    })),
  );
}
