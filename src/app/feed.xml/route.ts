import { getDictionary } from "@/i18n";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const dict = getDictionary("de");
  const items = dict.news
    .map(
      (item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${SITE_URL}/?local=de&amp;q=news</link>
      <guid>${SITE_URL}/?local=de&amp;q=news#${item.id}</guid>
      <pubDate>${new Date(`${item.published}T00:00:00`).toUTCString()}</pubDate>
      <description>${escapeXml([...item.paragraphs, ...item.bullets].join(" "))}</description>
    </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blumen Knorr – Aktuelles</title>
    <link>${SITE_URL}/?local=de&amp;q=news</link>
    <description>Neuigkeiten und Öffnungszeiten von Blumen Knorr in Gütersloh</description>
    <language>de</language>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
