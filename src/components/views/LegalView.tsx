import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { PageContainer } from "@/components/ui/PageContainer";
import { business } from "@/lib/site";

interface LegalViewProps {
  locale: Locale;
  dict: Dictionary;
  kind: "imprint" | "privacy";
}

const labeledLine = /^([^:]{2,60}):\s+(.+)$/;
const urlPattern = /(https?:\/\/[^\s]+|www\.[^\s]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

export function LegalView({ locale, dict, kind }: LegalViewProps) {
  const content = kind === "imprint" ? dict.imprint : dict.privacy;
  const navLabel = kind === "imprint" ? dict.nav.imprint : dict.nav.privacy;

  return (
    <>
      <PageHero title={content.title} />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: navLabel }]} />
      <PageContainer sx={{ py: { xs: 3.5, md: 5 } }}>
        <Box
          component="article"
          sx={{
            width: "100%",
            display: "grid",
            gap: { xs: 3, md: 3.5 },
          }}
        >
          {content.sections.map((section) => (
            <Box key={section.heading} component="section">
              <Typography variant="h5" component="h2" sx={{ mb: 1.25 }}>
                {section.heading}
              </Typography>
              <Box sx={{ display: "grid", gap: 1.75 }}>
                {section.paragraphs.map((paragraph) => (
                  <LegalParagraph key={paragraph} text={paragraph} />
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </PageContainer>
    </>
  );
}

function LegalParagraph({ text }: { text: string }) {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length > 1 || labeledLine.test(lines[0] ?? "")) {
    return (
      <Box
        component="dl"
        sx={{
          m: 0,
          display: "grid",
          gap: 1.25,
        }}
      >
        {lines.map((line) => {
          const match = line.match(labeledLine);
          if (!match) {
            return (
              <Typography key={line} sx={{ fontSize: 17, lineHeight: 1.6 }}>
                {line}
              </Typography>
            );
          }

          return (
            <Box
              key={line}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "minmax(180px, 280px) 1fr" },
                gap: { xs: 0.25, sm: 2 },
                alignItems: "baseline",
              }}
            >
              <Typography
                component="dt"
                sx={{ color: "text.secondary", fontWeight: 600, fontSize: 15 }}
              >
                {match[1]}
              </Typography>
              <Typography component="dd" sx={{ m: 0, fontSize: 17, lineHeight: 1.6 }}>
                <LinkedText text={match[2]} />
              </Typography>
            </Box>
          );
        })}
      </Box>
    );
  }

  return (
    <Typography color="text.secondary" sx={{ fontSize: 17, lineHeight: 1.7 }}>
      <LinkedText text={text} />
    </Typography>
  );
}

function LinkedText({ text }: { text: string }) {
  const parts = text.split(urlPattern);
  return (
    <>
      {parts.map((part, index) => {
        const trimmed = part.replace(/[.,;:!?)]+$/, "");
        const suffix = part.slice(trimmed.length);
        const href = hrefFor(trimmed);
        if (!href) return <span key={`${part}-${index}`}>{part}</span>;
        return (
          <span key={`${part}-${index}`}>
            <Link
              href={href}
              color="primary"
              underline="hover"
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {trimmed}
            </Link>
            {suffix}
          </span>
        );
      })}
    </>
  );
}

function hrefFor(value: string): string | null {
  if (value.includes("@") && !value.includes(" ")) return `mailto:${value}`;
  if (value === business.phoneDisplay || value === "+49 5241 5057815") {
    return business.phoneHref;
  }
  if (/^https?:\/\//i.test(value)) return value;
  if (/^www\./i.test(value)) return `https://${value}`;
  return null;
}
