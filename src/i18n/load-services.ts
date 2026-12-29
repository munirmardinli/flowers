import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  Locale,
  ServiceContent,
  ServiceId,
  ServiceSection,
} from "@/modular/types";

interface ServiceFrontmatter {
  id: ServiceId;
  slug: string;
  title: string;
  teaser: string;
  intro: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  ogImage: string;
  order: number;
}

const cache = new Map<Locale, ServiceContent[]>();

export function loadServices(locale: Locale): ServiceContent[] {
  const cached = cache.get(locale);
  if (cached) return cached;

  const dir = path.join(process.cwd(), "src/i18n", locale);
  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => path.join(dir, file));

  const services = files
    .map((file) => parseServiceFile(file))
    .sort((a, b) => a.order - b.order)
    .map(({ order: _order, ...service }) => service);

  cache.set(locale, services);
  return services;
}

function parseServiceFile(file: string): ServiceContent & { order: number } {
  const raw = fs.readFileSync(file, "utf8");
  const parsed = matter(raw);
  const data = parsed.data as Partial<ServiceFrontmatter>;

  const required: (keyof ServiceFrontmatter)[] = [
    "id",
    "slug",
    "title",
    "teaser",
    "intro",
    "image",
    "imageAlt",
    "seoTitle",
    "seoDescription",
    "seoKeywords",
    "ogImage",
    "order",
  ];

  for (const key of required) {
    if (data[key] === undefined || data[key] === "") {
      throw new Error(`Missing "${key}" in ${file}`);
    }
  }

  return {
    id: data.id as ServiceId,
    slug: String(data.slug),
    title: String(data.title),
    teaser: String(data.teaser),
    intro: String(data.intro),
    image: String(data.image),
    imageAlt: String(data.imageAlt),
    seo: {
      title: String(data.seoTitle),
      description: String(data.seoDescription),
      keywords: Array.isArray(data.seoKeywords)
        ? data.seoKeywords.map(String)
        : [],
      ogImage: String(data.ogImage),
    },
    sections: parseSections(parsed.content),
    order: Number(data.order),
  };
}

function parseSections(markdown: string): ServiceSection[] {
  const text = markdown.trim();
  if (!text) return [];

  return text
    .split(/^## /m)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const [headingLine, ...rest] = chunk.split("\n");
      const heading = headingLine.trim();
      const body = rest.join("\n").trim();
      const paragraphs: string[] = [];
      const bullets: string[] = [];

      for (const block of body.split(/\n\s*\n/)) {
        const lines = block
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);
        if (lines.length === 0) continue;
        if (lines.every((line) => line.startsWith("- "))) {
          bullets.push(...lines.map((line) => line.slice(2).trim()));
        } else {
          paragraphs.push(lines.join(" "));
        }
      }

      return bullets.length > 0
        ? { heading, paragraphs, bullets }
        : { heading, paragraphs };
    });
}
