import reviewsJson from "@/data/reviews.json";
import type { CustomerQuote, Locale, ReviewsConfig } from "@/modular/types";

export const reviewsConfig = reviewsJson as ReviewsConfig;

export interface VisibleQuote {
  quote: string;
  author: string;
  rating: number;
  date: string;
}

export function getVisibleQuotes(locale: Locale): VisibleQuote[] {
  return reviewsConfig.items
    .filter((item: CustomerQuote) => item.visible && item.quote[locale].trim().length > 0)
    .map((item) => ({
      quote: item.quote[locale].trim(),
      author: item.author.trim(),
      rating: item.rating,
      date: item.date[locale].trim(),
    }));
}
