import type { BusinessHours, BusinessInfo } from "@/modular/types";

export const SITE_URL = "https://www.blumenknorr.de";
export const SITE_AUTHOR = "Munir Mardinli";
export const SITE_AUTHOR_URL = "https://munir.mardinli.dev";

export const business: BusinessInfo = {
  name: "Blumen Knorr",
  legalName: "Blumen Knorr",
  owner: "Jörg Knorr",
  street: "Feuerbornstraße 22",
  postalCode: "33330",
  city: "Gütersloh",
  region: "Nordrhein-Westfalen",
  country: "Deutschland",
  countryCode: "DE",
  phoneDisplay: "05241 5057815",
  phoneHref: "tel:+4952415057815",
  email: "info@blumenknorr.de",
  vatId: "DE126831370",
  website: SITE_URL,
  mapsUrl:
    "https://www.openstreetmap.org/search?query=Feuerbornstra%C3%9Fe%2022%2C%2033330%20G%C3%BCtersloh",
  latitude: 51.9066,
  longitude: 8.3785,
};

export const openingHours: BusinessHours[] = [
  { dayKey: "mon", open: null, close: null },
  { dayKey: "tue", open: "09:00", close: "14:00" },
  { dayKey: "wed", open: "09:00", close: "14:00" },
  { dayKey: "thu", open: "09:00", close: "14:00" },
  { dayKey: "fri", open: "09:00", close: "18:00" },
  { dayKey: "sat", open: "09:00", close: "13:30" },
  { dayKey: "sun", open: null, close: null },
];
