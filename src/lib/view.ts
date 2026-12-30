import type { Locale, PageKey, ServiceId } from "@/modular/types";
import { getServiceIdBySlug, serviceIds } from "@/lib/paths";

export type ViewKey = PageKey | ServiceId;

export const LOCALE_STORAGE_KEY = "knorr-locale";

export type SearchParamsInput = {
  local?: string | string[];
  locale?: string | string[];
  q?: string | string[];
};

const pageKeys: PageKey[] = [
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

const localizedPages: Record<string, PageKey> = {
  "unsere-leistungen": "services",
  "uber-uns": "about",
  kontakt: "contact",
  stellenangebot: "careers",
  impressum: "imprint",
  datenschutzerklarung: "privacy",
  aktuelles: "news",
  about: "about",
  contact: "contact",
  careers: "careers",
  imprint: "imprint",
  privacy: "privacy",
  news: "news",
  services: "services",
  home: "home",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "de" || value === "en";
}

export function isViewKey(value: string | null | undefined): value is ViewKey {
  return Boolean(
    value &&
      (pageKeys.includes(value as PageKey) ||
        serviceIds.includes(value as ServiceId)),
  );
}

export function firstParam(
  value: string | string[] | undefined,
): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export function getViewHref(locale: Locale, view: ViewKey): string {
  return `/?local=${locale}&q=${view}`;
}

export function getCanonicalPath(locale: Locale, view: ViewKey): string {
  if (view === "home") return locale === "de" ? "/" : `/?local=${locale}`;
  return getViewHref(locale, view);
}

export function readLocaleParam(
  params: SearchParamsInput | Record<string, string | string[] | undefined>,
): Locale | null {
  const value =
    firstParam(params.local as string | string[] | undefined) ??
    firstParam(params.locale as string | string[] | undefined);
  return isLocale(value) ? value : null;
}

export function searchParamsFromUrl(
  searchParams: URLSearchParams,
): SearchParamsInput {
  return {
    local: searchParams.get("local") ?? undefined,
    locale: searchParams.get("locale") ?? undefined,
    q: searchParams.get("q") ?? undefined,
  };
}

export function isHomePath(pathname: string | null | undefined): boolean {
  return !pathname || pathname === "/" || pathname === "";
}

export function resolveView(
  q: string | null,
  locale: Locale,
): ViewKey | null {
  if (!q) return "home";
  if (isViewKey(q)) return q;
  if (localizedPages[q]) return localizedPages[q];
  return (
    getServiceIdBySlug(locale, q) ??
    getServiceIdBySlug("de", q) ??
    getServiceIdBySlug("en", q) ??
    null
  );
}
