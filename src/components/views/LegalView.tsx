import { PageContainer } from "@/components/ui/PageContainer";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { Surface } from "@/components/ui/Surface";

interface LegalViewProps {
  locale: Locale;
  dict: Dictionary;
  kind: "imprint" | "privacy";
}

export function LegalView({ locale, dict, kind }: LegalViewProps) {
  const content = kind === "imprint" ? dict.imprint : dict.privacy;
  const navLabel = kind === "imprint" ? dict.nav.imprint : dict.nav.privacy;

  return (
    <>
      <PageHero title={content.title} />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: navLabel }]} />
      <PageContainer sx={{ py: { xs: 5, md: 7 } }}>
        {content.sections.map((section) => (
          <BoxSection key={section.heading} heading={section.heading} paragraphs={section.paragraphs} />
        ))}
      </PageContainer>
    </>
  );
}

function BoxSection({
  heading,
  paragraphs,
}: {
  heading: string;
  paragraphs: string[];
}) {
  return (
    <Surface sx={{ mb: 2 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
        {heading}
      </Typography>
      {paragraphs.map((paragraph) => (
        <Typography
          key={paragraph}
          color="text.secondary"
          sx={{ mb: 1.5, whiteSpace: "pre-line" }}
        >
          {paragraph}
        </Typography>
      ))}
    </Surface>
  );
}
