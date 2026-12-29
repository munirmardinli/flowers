import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeRegistry } from "@/components/providers/ThemeRegistry";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ locale: "de", page: "home" });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Blumen Knorr Aktuelles"
          href="/feed.xml"
        />
      </head>
      <body>
        <ThemeRegistry
          fonts={{
            sans: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
            serif: 'Georgia, "Times New Roman", serif',
          }}
        >
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
