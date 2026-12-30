import type { Metadata } from "next";
import type { Locale, MetadataInput, PageKey, ServiceId } from "@/modular/types";
import { getDictionary, getService } from "@/i18n";
import { SITE_AUTHOR, SITE_AUTHOR_URL, SITE_URL, business } from "@/lib/site";
import { getCanonicalPath, getViewHref } from "@/lib/view";

function absolute(path: string): string {
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export function buildMetadata({
  locale,
  page,
  serviceId,
}: MetadataInput): Metadata {
  const dict = getDictionary(locale);
  const service = serviceId ? getService(locale, serviceId) : undefined;
  const seo = service?.seo ?? getPageSeo(locale, page);
  const view = serviceId ?? page;
  const path = getCanonicalPath(locale, view);
  const dePath = getCanonicalPath("de", view);
  const enPath = getCanonicalPath("en", view);

  return {
    metadataBase: new URL(SITE_URL),
    title: seo.title,
    description: seo.description,
    keywords: [
      ...seo.keywords,
      SITE_AUTHOR,
      locale === "de" ? "erstellt von Munir Mardinli" : "created by Munir Mardinli",
    ],
    authors: [{ name: SITE_AUTHOR, url: SITE_AUTHOR_URL }],
    creator: SITE_AUTHOR,
    alternates: {
      canonical: absolute(path),
      languages: {
        de: absolute(dePath),
        en: absolute(enPath),
        "x-default": absolute(dePath),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "de" ? "de_DE" : "en_GB",
      url: absolute(path),
      siteName: business.name,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: seo.ogImage,
          alt: dict.brand.name,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function getPageSeo(locale: Locale, page: PageKey) {
  const dict = getDictionary(locale);
  switch (page) {
    case "home":
      return dict.home.seo;
    case "services":
      return dict.servicesPage.seo;
    case "about":
      return dict.about.seo;
    case "contact":
      return dict.contact.seo;
    case "careers":
      return dict.careers.seo;
    case "faq":
      return dict.faqPage.seo;
    case "imprint":
      return dict.imprint.seo;
    case "privacy":
      return dict.privacy.seo;
    case "news":
      return dict.newsPage.seo;
  }
}

export function floristJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Florist",
    name: business.name,
    image: `${SITE_URL}/images/og.webp`,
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
  };
}

export function faqJsonLd(locale: Locale) {
  const dict = getDictionary(locale);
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
  locale: Locale,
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

export function serviceJsonLd(locale: Locale, serviceId: ServiceId) {
  const service = getService(locale, serviceId);
  if (!service) return null;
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
    url: absolute(getViewHref(locale, serviceId)),
    image: `${SITE_URL}${service.image}`,
  };
}
