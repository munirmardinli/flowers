import type { Locale, ServiceId } from "@/modular/types";

const deServiceSlugs: Record<ServiceId, string> = {
  wedding: "ihre-hochzeit",
  corporate: "firmenevents",
  hotel: "hoteldekorationen",
  funeral: "trauerfloristik",
  birthday: "geburtstage",
  everyday: "blumen-einfach-nur-so",
  chandelier: "kristallleuchter",
  decor: "dekorationen",
};

const enServiceSlugs: Record<ServiceId, string> = {
  wedding: "weddings",
  corporate: "corporate-events",
  hotel: "hotel-floristry",
  funeral: "funeral-flowers",
  birthday: "birthdays",
  everyday: "flowers-just-because",
  chandelier: "crystal-chandeliers",
  decor: "decorations",
};

export const serviceIds: ServiceId[] = [
  "wedding",
  "corporate",
  "hotel",
  "funeral",
  "birthday",
  "everyday",
  "chandelier",
  "decor",
];

export function getServiceIdBySlug(
  locale: Locale,
  slug: string,
): ServiceId | undefined {
  const map = locale === "de" ? deServiceSlugs : enServiceSlugs;
  return (Object.keys(map) as ServiceId[]).find((id) => map[id] === slug);
}
