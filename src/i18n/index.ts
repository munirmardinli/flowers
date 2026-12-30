import type {
  Dictionary,
  DictionaryBase,
  Locale,
  ServiceContent,
  ServiceId,
} from "@/modular/types";
import { de } from "./de";
import { en } from "./en";
import { loadNews } from "./load-news";
import { loadServices } from "./load-services";

const dictionaries: Record<Locale, DictionaryBase> = { de, en };

export function getDictionary(locale: Locale): Dictionary {
  return {
    ...dictionaries[locale],
    services: loadServices(locale),
    news: loadNews(locale),
  };
}

export function getDictionaries(): Record<Locale, Dictionary> {
  return {
    de: getDictionary("de"),
    en: getDictionary("en"),
  };
}

export function getService(
  locale: Locale,
  id: ServiceId,
): ServiceContent | undefined {
  return getDictionary(locale).services.find((service) => service.id === id);
}
