import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { PageViewProps } from "@/modular/types";
import { CallButton } from "@/components/ui/CallButton";
import { LinkButton } from "@/components/ui/LinkButton";
import { Surface } from "@/components/ui/Surface";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { Gallery } from "@/components/sections/Gallery";
import { NewsBanner } from "@/components/sections/NewsBanner";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { JsonLd } from "@/lib/JsonLd";
import { MediaImage } from "@/components/ui/MediaImage";
import { getViewHref } from "@/lib/view";
import { faqJsonLd } from "@/lib/schema";
import { business } from "@/lib/site";

export function HomeView({ locale, dict }: PageViewProps) {
  const flowerServices = dict.services.filter((service) =>
    ["wedding", "corporate", "hotel", "funeral", "birthday", "everyday"].includes(
      service.id,
    ),
  );
  const moreServices = dict.services.filter((service) =>
    ["chandelier", "decor"].includes(service.id),
  );

  return (
    <>
      <JsonLd data={faqJsonLd(dict)} />
      <Box sx={{ position: "relative", minHeight: { xs: 560, md: 720 } }}>
        <MediaImage
          src="/images/hero-shop.jpg"
          alt={dict.home.galleryTitle}
          priority
          sizes="100vw"
          height={{ xs: 560, md: 720 }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(105deg, rgba(14,11,18,0.82) 0%, rgba(14,11,18,0.38) 58%, rgba(14,11,18,0.18) 100%)",
          }}
        />
        <Container
          maxWidth="lg"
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
        </Container>
      </Box>

      {dict.news[0] ? (
        <NewsBanner locale={locale} dict={dict} item={dict.news[0]} />
      ) : null}

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: { xs: "1fr", md: "1.35fr 0.85fr" },
            alignItems: "stretch",
          }}
        >
          <Surface>
            <Typography
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontSize: 12,
              }}
            >
              {dict.brand.name}
            </Typography>
            <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
              {dict.home.introTitle}
            </Typography>
            {dict.home.introBody.map((paragraph) => (
              <Typography key={paragraph} color="text.secondary" sx={{ mb: 2, fontSize: 18 }}>
                {paragraph}
              </Typography>
            ))}
          </Surface>
          <Surface
            sx={{
              bgcolor: "inverse.main",
              color: "inverse.contrastText",
              borderColor: "transparent",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <OpeningHours dict={dict} inverted />
            <Box sx={{ mt: 3 }}>
              <Typography sx={{ opacity: 0.8 }}>
                {business.street}, {business.postalCode} {business.city}
              </Typography>
              <Box sx={{ mt: 2 }}>
                <CallButton
                  inverted
                  label={`${dict.nav.call} ${business.phoneDisplay}`}
                />
              </Box>
            </Box>
          </Surface>
        </Box>
      </Container>

      <ServiceGrid
        locale={locale}
        eyebrow={dict.nav.services}
        title={dict.home.flowersTitle}
        services={flowerServices}
        moreLabel={dict.home.moreLabel}
        featured
      />
      <ServiceGrid
        locale={locale}
        title={dict.home.moreTitle}
        services={moreServices}
        moreLabel={dict.home.moreLabel}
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
