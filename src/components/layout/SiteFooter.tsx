import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale } from "@/modular/types";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { NavLink } from "@/components/ui/NavLink";
import { getViewHref } from "@/lib/view";
import { business } from "@/lib/site";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  return (
    <Box
      id="footer"
      component="footer"
      sx={{
        color: "inverse.contrastText",
        mt: 4,
        pt: 6,
        pb: 4,
        bgcolor: "inverse.main",
      }}
    >
      <PageContainer>
        <Box
          sx={{
            display: "grid",
            gap: 4,
            gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr 1fr 1fr" },
            p: { xs: 3, md: 4 },
            borderRadius: "28px",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "inverse.main",
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ mb: 1 }}>
              {dict.brand.name}
            </Typography>
            <Typography sx={{ opacity: 0.8, mb: 2 }}>{dict.brand.claim}</Typography>
            <Typography>{business.street}</Typography>
            <Typography>
              {business.postalCode} {business.city}
            </Typography>
            <Link href={business.phoneHref} color="inherit" underline="hover">
              {business.phoneDisplay}
            </Link>
            <Box>
              <Link href={`mailto:${business.email}`} color="inherit" underline="hover">
                {business.email}
              </Link>
            </Box>
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700, mb: 1 }}>{dict.nav.services}</Typography>
            <Stack spacing={0.5}>
              {dict.services.map((service) => (
                <NavLink
                  key={service.id}
                  href={getViewHref(locale, service.id)}
                  color="inherit"
                  underline="hover"
                >
                  {service.title}
                </NavLink>
              ))}
            </Stack>
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700, mb: 1 }}>{dict.footer.visit}</Typography>
            <Stack spacing={0.5}>
              <NavLink href={getViewHref(locale, "about")} color="inherit">
                {dict.nav.about}
              </NavLink>
              <NavLink href={getViewHref(locale, "faq")} color="inherit">
                {dict.nav.faq}
              </NavLink>
              <NavLink href={getViewHref(locale, "news")} color="inherit">
                {dict.nav.news}
              </NavLink>
              <NavLink href={getViewHref(locale, "careers")} color="inherit">
                {dict.nav.careers}
              </NavLink>
              <NavLink href={getViewHref(locale, "contact")} color="inherit">
                {dict.nav.contact}
              </NavLink>
            </Stack>
          </Box>
          <OpeningHours dict={dict} inverted />
        </Box>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mt: 4, pt: 2 }}
        >
          <Typography variant="body2" sx={{ opacity: 0.75 }}>
            © {new Date().getFullYear()} {business.name}. {dict.footer.rights}
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <NavLink href={getViewHref(locale, "imprint")} color="inherit">
            {dict.nav.imprint}
          </NavLink>
          <NavLink href={getViewHref(locale, "privacy")} color="inherit">
            {dict.nav.privacy}
          </NavLink>
        </Stack>
      </PageContainer>
    </Box>
  );
}
