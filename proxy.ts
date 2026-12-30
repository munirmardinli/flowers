import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DEFAULT_LOCALE = "de";

const PAGE_PATHS: Record<string, string> = {
  home: "home",
  services: "services",
  "unsere-leistungen": "services",
  about: "about",
  "uber-uns": "about",
  contact: "contact",
  kontakt: "contact",
  careers: "careers",
  stellenangebot: "careers",
  faq: "faq",
  imprint: "imprint",
  impressum: "imprint",
  privacy: "privacy",
  datenschutzerklarung: "privacy",
  news: "news",
  aktuelles: "news",
};

const SERVICE_PATHS: Record<string, string> = {
  wedding: "wedding",
  "ihre-hochzeit": "wedding",
  weddings: "wedding",
  corporate: "corporate",
  firmenevents: "corporate",
  "corporate-events": "corporate",
  hotel: "hotel",
  hoteldekorationen: "hotel",
  "hotel-floristry": "hotel",
  funeral: "funeral",
  trauerfloristik: "funeral",
  "funeral-flowers": "funeral",
  birthday: "birthday",
  geburtstage: "birthday",
  birthdays: "birthday",
  everyday: "everyday",
  "blumen-einfach-nur-so": "everyday",
  "flowers-just-because": "everyday",
  chandelier: "chandelier",
  kristallleuchter: "chandelier",
  "crystal-chandeliers": "chandelier",
  decor: "decor",
  dekorationen: "decor",
  decorations: "decor",
};

const ALLOWED_HOSTS = allowedHosts();

export function proxy(request: NextRequest) {
  const host = requestHost(request);
  if (shouldBlockHost(host)) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const legacyHref = legacyPathToHref(request);
  if (legacyHref) {
    return NextResponse.redirect(new URL(legacyHref, request.url), 308);
  }

  const response = NextResponse.next();
  applySecurityHeaders(response);
  return response;
}

function allowedHosts(): Set<string> {
  const hosts = new Set([
    "localhost",
    "127.0.0.1",
    "::1",
    "blumenknorr.de",
    "www.blumenknorr.de",
    "aldo.mardinli.dev",
    "www.aldo.mardinli.dev",
  ]);

  const siteHost = hostnameFromSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (siteHost) {
    hosts.add(siteHost);
    if (!siteHost.startsWith("www.")) {
      hosts.add(`www.${siteHost}`);
    }
  }

  return hosts;
}

function hostnameFromSiteUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = value.includes("://")
      ? new URL(value)
      : new URL(`https://${value}`);
    return url.hostname.toLowerCase();
  } catch {
    return null;
  }
}

function requestHost(request: NextRequest): string {
  const raw = (request.headers.get("host") ?? request.nextUrl.host)
    .trim()
    .toLowerCase();
  if (raw.startsWith("[")) {
    const end = raw.indexOf("]");
    return end > 0 ? raw.slice(1, end) : raw;
  }
  return raw.split(":")[0] ?? "";
}

function shouldBlockHost(host: string): boolean {
  if (process.env.NODE_ENV !== "production") return false;
  if (!host) return true;
  return !ALLOWED_HOSTS.has(host);
}

function legacyPathToHref(request: NextRequest): string | null {
  const segments = request.nextUrl.pathname
    .split("/")
    .map((segment) => segment.trim().toLowerCase())
    .filter(Boolean);

  if (segments.length === 0) return null;
  if (segments.some((segment) => segment.includes("."))) return null;

  let locale = readLocale(request);
  if (segments[0] === "de" || segments[0] === "en") {
    locale = segments[0];
    segments.shift();
  }

  if (segments.length !== 1) return null;

  const view = PAGE_PATHS[segments[0]] ?? SERVICE_PATHS[segments[0]];
  if (!view || view === "home") {
    return view === "home" ? `/?local=${locale}` : null;
  }

  return `/?local=${locale}&q=${view}`;
}

function readLocale(request: NextRequest): "de" | "en" {
  const value =
    request.nextUrl.searchParams.get("local") ??
    request.nextUrl.searchParams.get("locale");
  return value === "en" ? "en" : DEFAULT_LOCALE;
}

function applySecurityHeaders(response: NextResponse) {
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );
  response.headers.set("X-DNS-Prefetch-Control", "on");
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon|images|feed.xml|sitemap.xml|robots.txt|manifest.webmanifest).*)",
  ],
};
