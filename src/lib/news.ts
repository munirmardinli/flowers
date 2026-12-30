import type { Locale, NewsItem } from "@/modular/types";

export function todayIso(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isNewsCurrent(item: NewsItem, today: string): boolean {
  return item.validUntil >= today;
}

export function splitNews(items: NewsItem[], today: string) {
  const current: NewsItem[] = [];
  const archive: NewsItem[] = [];

  for (const item of items) {
    if (isNewsCurrent(item, today)) current.push(item);
    else archive.push(item);
  }

  return { current, archive };
}

function localeTag(locale: Locale): string {
  return locale === "de" ? "de-DE" : "en-GB";
}

function parseIsoDate(iso: string): Date {
  return new Date(`${iso}T00:00:00`);
}

export function formatNewsMonth(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTag(locale), {
    month: "long",
    year: "numeric",
  }).format(parseIsoDate(iso));
}

export function formatNewsDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTag(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parseIsoDate(iso));
}
