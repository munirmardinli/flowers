import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { PageViewProps } from "@/modular/types";
import { LinkButton } from "@/components/ui/LinkButton";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CustomerQuotes } from "@/components/sections/CustomerQuotes";
import { FaqSection } from "@/components/sections/FaqSection";
import { Gallery } from "@/components/sections/Gallery";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { JsonLd } from "@/lib/JsonLd";
import { getViewHref } from "@/lib/view";
import { faqJsonLd } from "@/lib/schema";
import { flowerServiceIds, moreServiceIds } from "@/lib/service-groups";

export function HomeView({ locale, dict }: PageViewProps) {
  const flowerServices = dict.services.filter((service) =>
    flowerServiceIds.includes(service.id),
  );
  const moreServices = dict.services.filter((service) =>
    moreServiceIds.includes(service.id),
  );

  return (
    <>
      <JsonLd data={faqJsonLd(dict)} />
      <Box sx={{ position: "relative", height: { xs: 560, md: 720 }, overflow: "hidden" }}>
        <Box
          component="picture"
          sx={{
            display: "block",
            height: "100%",
            "& img": { objectFit: "cover" },
          }}
        >
          <source
            media="(max-width: 900px)"
            srcSet="/images/hero-lcp-800.webp"
            type="image/webp"
          />
          <source srcSet="/images/hero-lcp-1600.webp" type="image/webp" />
          <Box
            component="img"
            src="/images/hero-lcp-1600.webp"
            alt={dict.home.galleryTitle}
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            sx={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(105deg, rgba(14,11,18,0.82) 0%, rgba(14,11,18,0.38) 58%, rgba(14,11,18,0.18) 100%)",
          }}
        />
        <PageContainer
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box sx={{ maxWidth: 680, color: "hero.text" }}>
            <Typography
              sx={{
                letterSpacing: "0.18em",
                mb: 1.5,
                color: "hero.accent",
                fontWeight: 700,
                fontSize: 12,
                textTransform: "uppercase",
              }}
            >
              {dict.home.heroEyebrow}
            </Typography>
            <Typography variant="h1" component="h1" sx={{ mb: 2, fontSize: { xs: 42, md: 68 } }}>
              {dict.home.heroTitle}
            </Typography>
            <Typography sx={{ fontSize: { xs: 18, md: 21 }, mb: 3.5, opacity: 0.92, maxWidth: 560 }}>
              {dict.home.heroLead}
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <LinkButton href={getViewHref(locale, "services")} variant="contained">
                {dict.home.heroPrimary}
              </LinkButton>
              <LinkButton
                href={getViewHref(locale, "contact")}
                variant="outlined"
                sx={{ color: "hero.text", borderColor: "rgba(255,255,255,0.7)" }}
              >
                {dict.home.heroSecondary}
              </LinkButton>
            </Stack>
          </Box>
        </PageContainer>
      </Box>

      <PageContainer sx={{ py: { xs: 4, md: 6 } }}>
        <Typography variant="h3" component="h2" sx={{ mb: 2, width: "100%" }}>
          {dict.home.introTitle}
        </Typography>
        {dict.home.introBody.map((paragraph) => (
          <Typography
            key={paragraph}
            color="text.secondary"
            sx={{ mb: 2, fontSize: 18, lineHeight: 1.75, width: "100%" }}
          >
            {paragraph}
          </Typography>
        ))}
      </PageContainer>

      <CustomerQuotes locale={locale} dict={dict} />

      <ServiceGrid
        locale={locale}
        title={dict.home.flowersTitle}
        categoryLabel={dict.home.flowersTitle}
        services={flowerServices}
        moreLabel={dict.home.moreLabel}
        columns={2}
      />
      <ServiceGrid
        locale={locale}
        title={dict.home.moreTitle}
        categoryLabel={dict.home.moreTitle}
        services={moreServices}
        moreLabel={dict.home.moreLabel}
        columns={2}
      />
      <Gallery
        title={dict.home.galleryTitle}
        lead={dict.home.galleryLead}
        images={dict.gallery}
        copy={dict.galleryUi}
      />
      <FaqSection
        title={dict.home.faqTitle}
        lead={dict.home.faqLead}
        items={dict.faqs}
      />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
