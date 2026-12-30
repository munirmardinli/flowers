import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
import Typography from "@mui/material/Typography";
import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Gallery } from "@/components/sections/Gallery";
import { PageHero } from "@/components/sections/PageHero";
import { Surface } from "@/components/ui/Surface";

export function AboutView({ locale, dict }: PageViewProps) {
  return (
    <>
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.about }]} />
      <PageHero
        title={dict.about.title}
        lead={dict.about.lead}
        image="/images/shop.jpg"
        imageAlt={dict.about.title}
      />
      <PageContainer sx={{ py: { xs: 5, md: 8 } }}>
        <Surface sx={{ mb: 4 }}>
          {dict.about.body.map((paragraph) => (
            <Typography key={paragraph} sx={{ mb: 2, fontSize: 18 }} color="text.secondary">
              {paragraph}
            </Typography>
          ))}
        </Surface>
        <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
          {dict.about.valuesTitle}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          }}
        >
          {dict.about.values.map((value) => (
            <Surface key={value.title}>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {value.title}
              </Typography>
              <Typography color="text.secondary">{value.text}</Typography>
            </Surface>
          ))}
        </Box>
      </PageContainer>
      <Gallery
        title={dict.home.galleryTitle}
        images={dict.gallery}
        copy={dict.galleryUi}
      />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
