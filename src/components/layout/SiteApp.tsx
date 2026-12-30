"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useSyncExternalStore } from "react";
import type { Dictionary, Locale } from "@/modular/types";
import { NewsBar } from "@/components/layout/NewsBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteProvider } from "@/components/providers/SiteProvider";
import { HomeView } from "@/components/views/HomeView";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageContainer } from "@/components/ui/PageContainer";
import { SkipLinks } from "@/components/ui/SkipLinks";
import { JsonLd } from "@/lib/JsonLd";
import { splitNews, todayIso } from "@/lib/news";
import { floristJsonLd } from "@/lib/schema";
import {
  LOCALE_STORAGE_KEY,
  getViewHref,
  isLocale,
  readLocaleParam,
  resolveView,
  searchParamsFromUrl,
  firstParam,
  type ViewKey,
} from "@/lib/view";

const ServicesView = dynamic(() =>
  import("@/components/views/ServicesView").then((mod) => mod.ServicesView),
);
const AboutView = dynamic(() =>
  import("@/components/views/AboutView").then((mod) => mod.AboutView),
);
const ContactView = dynamic(() =>
  import("@/components/views/ContactView").then((mod) => mod.ContactView),
);
const CareersView = dynamic(() =>
  import("@/components/views/CareersView").then((mod) => mod.CareersView),
);
const FaqView = dynamic(() =>
  import("@/components/views/FaqView").then((mod) => mod.FaqView),
);
const NewsView = dynamic(() =>
  import("@/components/views/NewsView").then((mod) => mod.NewsView),
);
const LegalView = dynamic(() =>
  import("@/components/views/LegalView").then((mod) => mod.LegalView),
);
const ServiceDetailView = dynamic(() =>
  import("@/components/views/ServiceDetailView").then((mod) => mod.ServiceDetailView),
);

interface SiteAppProps {
  dictionaries: Record<Locale, Dictionary>;
}

interface SiteFrameProps {
  dictionaries: Record<Locale, Dictionary>;
  locale: Locale;
  view: ViewKey | null;
  syncDocument?: boolean;
}

function subscribeLocale(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function readStoredLocale(): Locale | null {
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return isLocale(stored) ? stored : null;
}

function getServerLocale(): Locale | null {
  return null;
}

function getDocumentTitle(
  dict: Dictionary,
  locale: Locale,
  view: ViewKey | null,
): string {
  if (!view) {
    return locale === "de"
      ? "Seite nicht gefunden | Blumen Knorr"
      : "Page not found | Blumen Knorr";
  }

  const service = dict.services.find((item) => item.id === view);
  if (service) return service.seo.title;

  switch (view) {
    case "home":
      return dict.home.seo.title;
    case "services":
      return dict.servicesPage.seo.title;
    case "about":
      return dict.about.seo.title;
    case "contact":
      return dict.contact.seo.title;
    case "careers":
      return dict.careers.seo.title;
    case "faq":
      return dict.faqPage.seo.title;
    case "imprint":
      return dict.imprint.seo.title;
    case "privacy":
      return dict.privacy.seo.title;
    case "news":
      return dict.newsPage.seo.title;
    default:
      return dict.home.seo.title;
  }
}

function SiteFrame({
  dictionaries,
  locale,
  view,
  syncDocument = true,
}: SiteFrameProps) {
  const dict = dictionaries[locale];
  const today = useSyncExternalStore(
    () => () => undefined,
    todayIso,
    todayIso,
  );
  const currentNews = splitNews(dict.news ?? [], today).current[0];

  useEffect(() => {
    if (!syncDocument) return;
    document.documentElement.lang = locale;
    document.title = getDocumentTitle(dict, locale, view);
  }, [dict, locale, syncDocument, view]);

  return (
    <SiteProvider locale={locale} view={view} dict={dict}>
      <SkipLinks dict={dict} />
      <JsonLd data={floristJsonLd(locale, dict)} />
      <Box sx={{ position: "sticky", top: 0, zIndex: 1100 }}>
        {currentNews ? (
          <NewsBar locale={locale} dict={dict} item={currentNews} />
        ) : null}
        <SiteHeader locale={locale} dict={dict} />
      </Box>
      <Box component="main" id="main">
        <ActiveView locale={locale} dict={dict} view={view} />
      </Box>
      <SiteFooter locale={locale} dict={dict} />
    </SiteProvider>
  );
}

function ActiveView({
  locale,
  dict,
  view,
}: {
  locale: Locale;
  dict: Dictionary;
  view: ViewKey | null;
}) {
  if (!view) {
    return (
      <PageContainer sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h3" component="h1" sx={{ mb: 2 }}>
          {locale === "de" ? "Seite nicht gefunden" : "Page not found"}
        </Typography>
        <LinkButton href={getViewHref(locale, "home")} variant="contained">
          {locale === "de" ? "Zur Startseite" : "Back home"}
        </LinkButton>
      </PageContainer>
    );
  }

  const props = { locale, dict };

  switch (view) {
    case "home":
      return <HomeView {...props} />;
    case "services":
      return <ServicesView {...props} />;
    case "about":
      return <AboutView {...props} />;
    case "contact":
      return <ContactView {...props} />;
    case "careers":
      return <CareersView {...props} />;
    case "faq":
      return <FaqView {...props} />;
    case "news":
      return <NewsView {...props} />;
    case "imprint":
      return <LegalView {...props} kind="imprint" />;
    case "privacy":
      return <LegalView {...props} kind="privacy" />;
    default:
      return <ServiceDetailView {...props} serviceId={view} />;
  }
}

function SiteAppLive({ dictionaries }: SiteAppProps) {
  const params = searchParamsFromUrl(useSearchParams());
  const paramLocale = readLocaleParam(params);
  const q = firstParam(params.q);
  const storedLocale = useSyncExternalStore(
    subscribeLocale,
    readStoredLocale,
    getServerLocale,
  );

  const locale = paramLocale ?? storedLocale ?? "de";
  const view = useMemo(() => resolveView(q, locale), [q, locale]);

  useEffect(() => {
    if (!paramLocale) {
      const stored = readStoredLocale();
      if (stored && stored !== locale) return;
    }
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale, paramLocale]);

  return (
    <SiteFrame dictionaries={dictionaries} locale={locale} view={view} />
  );
}

export function SiteApp(props: SiteAppProps) {
  return (
    <Suspense
      fallback={
        <SiteFrame
          dictionaries={props.dictionaries}
          locale="de"
          view="home"
          syncDocument={false}
        />
      }
    >
      <SiteAppLive {...props} />
    </Suspense>
  );
}
