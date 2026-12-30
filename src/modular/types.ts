export type Locale = "de" | "en";

export type PageKey =
  | "home"
  | "services"
  | "about"
  | "contact"
  | "careers"
  | "faq"
  | "imprint"
  | "privacy"
  | "news";

export type ServiceId =
  | "wedding"
  | "corporate"
  | "hotel"
  | "funeral"
  | "birthday"
  | "everyday"
  | "chandelier"
  | "decor";

export interface LocalizedText {
  de: string;
  en: string;
}

export interface NavItem {
  key: PageKey | ServiceId;
  href: string;
  label: string;
}

export interface BusinessHours {
  dayKey: "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
  open: string | null;
  close: string | null;
}

export type SocialKey = "facebook" | "instagram";

export interface FooterSocialItem {
  key: SocialKey;
  value: string;
  url: string;
  visible: boolean;
}

export interface FooterConfig {
  socialTitle: LocalizedText;
  social: FooterSocialItem[];
}

export interface CustomerQuote {
  quote: LocalizedText;
  author: string;
  rating: number;
  date: LocalizedText;
  visible: boolean;
}

export interface ReviewsConfig {
  items: CustomerQuote[];
}

export interface BusinessInfo {
  name: string;
  legalName: string;
  owner: string;
  street: string;
  postalCode: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  vatId: string;
  website: string;
  mapsUrl: string;
  latitude: number;
  longitude: number;
}

export interface SeoFields {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NewsItem {
  id: string;
  title: string;
  teaser: string;
  author: string;
  published: string;
  validUntil: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  bullets: string[];
}

export interface ServiceSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ServiceContent {
  id: ServiceId;
  slug: string;
  title: string;
  teaser: string;
  intro: string;
  image: string;
  imageAlt: string;
  seo: SeoFields;
  sections: ServiceSection[];
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface GalleryCopy {
  prev: string;
  next: string;
  counter: string;
}

export interface OpeningHoursCopy {
  title: string;
  closed: string;
  days: Record<BusinessHours["dayKey"], string>;
}

export interface ContactFormCopy {
  title: string;
  intro: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  consent: string;
  submit: string;
  required: string;
  requiredField: string;
  contactRequired: string;
  contactHint: string;
  invalidEmail: string;
  invalidPhone: string;
  success: string;
  error: string;
}

export interface Dictionary {
  locale: Locale;
  htmlLang: string;
  brand: {
    name: string;
    claim: string;
    tagline: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    careers: string;
    faq: string;
    news: string;
    imprint: string;
    privacy: string;
    menu: string;
    close: string;
    language: string;
    languageDe: string;
    languageEn: string;
    themeLight: string;
    themeDark: string;
    call: string;
    skipMain: string;
    skipNav: string;
    main: string;
    skipFooter: string;
  };
  home: {
    seo: SeoFields;
    heroEyebrow: string;
    heroTitle: string;
    heroLead: string;
    heroPrimary: string;
    heroSecondary: string;
    introTitle: string;
    introBody: string[];
    quotesTitle: string;
    quotesLead: string;
    quotesPrev: string;
    quotesNext: string;
    quotesLabel: string;
    quotesProgress: string;
    quotesNextIn: string;
    quotesPaused: string;
    flowersTitle: string;
    moreTitle: string;
    galleryTitle: string;
    galleryLead: string;
    faqTitle: string;
    faqLead: string;
    newsTitle: string;
    moreLabel: string;
  };
  servicesPage: {
    seo: SeoFields;
    title: string;
    lead: string;
    relatedTitle: string;
    filterAll: string;
    filterLabel: string;
  };
  about: {
    seo: SeoFields;
    title: string;
    lead: string;
    body: string[];
    valuesTitle: string;
    values: { title: string; text: string }[];
  };
  contact: {
    seo: SeoFields;
    title: string;
    lead: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursNote: string;
    mapLabel: string;
    directions: string;
  };
  careers: {
    seo: SeoFields;
    title: string;
    lead: string;
    tasksTitle: string;
    tasks: string[];
    profileTitle: string;
    profile: string[];
    offerTitle: string;
    offer: string[];
    extra: string;
    apply: string;
  };
  faqPage: {
    seo: SeoFields;
    title: string;
    lead: string;
  };
  imprint: {
    seo: SeoFields;
    title: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  privacy: {
    seo: SeoFields;
    title: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  newsPage: {
    seo: SeoFields;
    title: string;
    lead: string;
    currentTitle: string;
    currentLead: string;
    archiveTitle: string;
    archiveLead: string;
    archiveBadge: string;
    publishedBy: string;
    publishedOn: string;
    validUntil: string;
    emptyCurrent: string;
    emptyArchive: string;
    filterMonth: string;
    filterYear: string;
    allMonths: string;
    allYears: string;
    allItems: string;
    currentBadge: string;
    sidebarCurrent: string;
    sidebarCurrentLead: string;
    sidebarArchiveLead: string;
    emptyFilter: string;
  };
  hours: OpeningHoursCopy;
  form: ContactFormCopy;
  cta: {
    title: string;
    text: string;
    button: string;
  };
  footer: {
    rights: string;
    visit: string;
    createdBy: string;
  };
  galleryUi: GalleryCopy;
  breadcrumbs: {
    home: string;
    label: string;
  };
  services: ServiceContent[];
  faqs: FaqItem[];
  news: NewsItem[];
  gallery: GalleryImage[];
}

export type DictionaryBase = Omit<Dictionary, "services" | "news">;

export interface PageViewProps {
  locale: Locale;
  dict: Dictionary;
}

export interface ServiceViewProps extends PageViewProps {
  serviceId: ServiceId;
}

export interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export interface MetadataInput {
  locale: Locale;
  page: PageKey;
  serviceId?: ServiceId;
}

export interface AlternateLinks {
  de: string;
  en: string;
}
