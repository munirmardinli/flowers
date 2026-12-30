import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale, NewsItem } from "@/modular/types";

interface NewsFrontmatter {
  id: string;
  title: string;
  teaser: string;
  author: string;
  published: string;
  validUntil: string;
  image: string;
  imageAlt: string;
}

export function loadNews(locale: Locale): NewsItem[] {
  const dir = path.join(process.cwd(), "src/i18n", locale, "news");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => parseNewsFile(path.join(dir, file)))
    .sort((a, b) => b.published.localeCompare(a.published));
}

function parseNewsFile(file: string): NewsItem {
  const raw = fs.readFileSync(file, "utf8");
  const parsed = matter(raw);
  const data = parsed.data as Partial<NewsFrontmatter>;
  const required: (keyof NewsFrontmatter)[] = [
    "id",
    "title",
    "teaser",
    "author",
    "published",
    "validUntil",
    "image",
    "imageAlt",
  ];

  for (const key of required) {
    if (data[key] === undefined || data[key] === "") {
      throw new Error(`Missing "${key}" in ${file}`);
    }
  }

  const { paragraphs, bullets } = parseNewsBody(parsed.content);

  return {
    id: String(data.id),
    title: String(data.title),
    teaser: String(data.teaser),
    author: String(data.author),
    published: String(data.published),
    validUntil: String(data.validUntil),
    image: String(data.image),
    imageAlt: String(data.imageAlt),
    paragraphs,
    bullets,
  };
}

function parseNewsBody(markdown: string): {
  paragraphs: string[];
  bullets: string[];
} {
  const paragraphs: string[] = [];
  const bullets: string[] = [];

  for (const block of markdown.trim().split(/\n\s*\n/)) {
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

  return { paragraphs, bullets };
}
