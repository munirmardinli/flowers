import type { Dictionary, Locale, ServiceContent } from "@/modular/types";
import { getVisibleSocialLinks } from "@/lib/footer";
import { SITE_AUTHOR, SITE_AUTHOR_URL, SITE_URL, business } from "@/lib/site";
import { getViewHref } from "@/lib/view";

function absolute(path: string): string {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export function floristJsonLd(locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: business.name,
    image: `${SITE_URL}/images/hero-shop.jpg`,
    url: SITE_URL,
    telephone: "+4952415057815",
    email: business.email,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      postalCode: business.postalCode,
      addressLocality: business.city,
      addressRegion: business.region,
      addressCountry: business.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.latitude,
      longitude: business.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:30",
      },
    ],
    areaServed: {
      "@type": "City",
      name: "Gütersloh",
    },
    description: dict.home.seo.description,
    inLanguage: locale,
    creator: {
      "@type": "Person",
      name: SITE_AUTHOR,
      url: SITE_AUTHOR_URL,
    },
    ...(getVisibleSocialLinks().length > 0
      ? { sameAs: getVisibleSocialLinks().map((item) => item.url) }
      : {}),
  };
}

export function faqJsonLd(dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function serviceJsonLd(
  locale: Locale,
  service: ServiceContent,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seo.description,
    provider: {
      "@type": "Florist",
      name: business.name,
    },
    areaServed: "Gütersloh",
    url: absolute(getViewHref(locale, service.id)),
    image: `${SITE_URL}${service.image}`,
  };
}

export function serviceBreadcrumbs(
  locale: Locale,
  dict: Dictionary,
  service: ServiceContent,
) {
  return breadcrumbJsonLd([
    { name: dict.breadcrumbs.home, path: getViewHref(locale, "home") },
    { name: dict.nav.services, path: getViewHref(locale, "services") },
    { name: service.title, path: getViewHref(locale, service.id) },
  ]);
}
