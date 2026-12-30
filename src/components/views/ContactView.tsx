import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { PageContainer } from "@/components/ui/PageContainer";
import Typography from "@mui/material/Typography";
import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { ContactForm } from "@/components/sections/ContactForm";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { PageHero } from "@/components/sections/PageHero";
import { Surface } from "@/components/ui/Surface";
import { business } from "@/lib/site";

export function ContactView({ locale, dict }: PageViewProps) {
  return (
    <>
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.contact }]} />
      <PageHero title={dict.contact.title} lead={dict.contact.lead} />
      <PageContainer sx={{ py: { xs: 4, md: 7 } }}>
        <Box
          sx={{
            display: "grid",
            gap: 3,
            gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.1fr" },
          }}
        >
          <Surface
            sx={{
              bgcolor: "inverse.main",
              color: "inverse.contrastText",
              borderColor: "transparent",
            }}
          >
            <Typography variant="h5" sx={{ mb: 2 }}>
              {dict.brand.name}
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>{dict.contact.addressLabel}</Typography>
            <Typography sx={{ mb: 2, opacity: 0.88 }}>
              {business.street}
              <br />
              {business.postalCode} {business.city}
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>{dict.contact.phoneLabel}</Typography>
            <Typography sx={{ mb: 2 }}>
              <a href={business.phoneHref}>{business.phoneDisplay}</a>
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>{dict.contact.emailLabel}</Typography>
            <Typography sx={{ mb: 2 }}>
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </Typography>
            <OpeningHours dict={dict} inverted />
            <Typography sx={{ mt: 2, mb: 2, opacity: 0.78 }}>
              {dict.contact.hoursNote}
            </Typography>
            <Button
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              sx={{ color: "hero.text", borderColor: "rgba(255,255,255,0.5)" }}
            >
              {dict.contact.directions}
            </Button>
            <Typography variant="body2" sx={{ mt: 1 }}>
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
                {dict.contact.mapLabel}
              </a>
            </Typography>
          </Surface>
          <Surface>
            <ContactForm copy={dict.form} />
          </Surface>
        </Box>
      </PageContainer>
    </>
  );
}
