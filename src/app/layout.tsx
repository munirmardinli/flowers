import type { Metadata, Viewport } from "next";
import { Suspense, type ReactNode } from "react";
import { ThemeRegistry } from "@/components/providers/ThemeRegistry";
import { buildMetadata } from "@/lib/seo";
import { themeColors } from "@/lib/theme";

export const metadata: Metadata = buildMetadata({ locale: "de", page: "home" });

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const localeLangScript = `(function(){var key="knorr-locale";function lang(){try{var params=new URLSearchParams(location.search);var query=params.get("local")||params.get("locale");if(query==="de"||query==="en")return query;return localStorage.getItem(key)==="en"?"en":"de";}catch(e){return"de";}}function apply(){var next=lang();if(document.documentElement.lang!==next)document.documentElement.lang=next;}apply();new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});var push=history.pushState;var replace=history.replaceState;history.pushState=function(){var result=push.apply(this,arguments);apply();return result;};history.replaceState=function(){var result=replace.apply(this,arguments);apply();return result;};addEventListener("popstate",apply);})();`;
  return (
    <html
      lang="de"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      dir="ltr"
      id="root"
      prefix="og: http://ogp.me/ns#"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeLangScript }} />
        <link
          rel="icon"
          type="image/png"
          href="/favicon/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="robots" href="/robots.txt" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link
          rel="preload"
          as="image"
          href="/images/hero-lcp-800.webp"
          type="image/webp"
          media="(max-width: 900px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-lcp-1600.webp"
          type="image/webp"
          media="(min-width: 901px)"
          fetchPriority="high"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Blumen Knorr Aktuelles"
          href="/feed.xml"
        />
      </head>
      <body>
        <Suspense>
          <ThemeRegistry
            fonts={{
              sans: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
              serif: 'Georgia, "Times New Roman", serif',
            }}
          >
            {children}
          </ThemeRegistry>
        </Suspense>
      </body>
    </html>
  );
}
