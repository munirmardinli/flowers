import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale, SocialKey } from "@/modular/types";
import { OpeningHours } from "@/components/sections/OpeningHours";
import { NavLink } from "@/components/ui/NavLink";
import { PageContainer } from "@/components/ui/PageContainer";
import { footerConfig, getVisibleSocialLinks } from "@/lib/footer";
import { SITE_AUTHOR_URL, business } from "@/lib/site";
import { getViewHref } from "@/lib/view";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

const socialIcons: Record<SocialKey, typeof FacebookRoundedIcon> = {
  facebook: FacebookRoundedIcon,
  instagram: InstagramIcon,
};

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const socialLinks = getVisibleSocialLinks();

  return (
    <Box
      id="footer"
      component="footer"
      sx={{
        color: "footer.text",
        mt: 2.5,
        pt: 4,
        pb: 3,
        bgcolor: "footer.bg",
        borderTop: "1px solid",
        borderColor: "footer.border",
      }}
    >
      <PageContainer>
        <Box
          sx={{
            display: "grid",
            gap: 4,
            gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr 1fr 1fr" },
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ mb: 1, color: "footer.text" }}>
              {dict.brand.name}
            </Typography>
            <Typography sx={{ color: "footer.muted", mb: 2 }}>{dict.brand.claim}</Typography>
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
            {socialLinks.length > 0 ? (
              <Box sx={{ mt: 2.5 }}>
                <Typography
                  sx={{
                    mb: 1.25,
                    color: "logo.blush",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontSize: 12,
                  }}
                >
                  {footerConfig.socialTitle[locale]}
                </Typography>
                <Stack direction="row" spacing={1}>
                  {socialLinks.map((item) => {
                    const Icon = socialIcons[item.key];
                    return (
                      <Tooltip key={item.key} title={item.value}>
                        <IconButton
                          component="a"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.value}
                          sx={{
                            width: 44,
                            height: 44,
                            color: "footer.text",
                            border: "1px solid",
                            borderColor: "footer.border",
                            "&:hover": {
                              color: "logo.ink",
                              bgcolor: "logo.blush",
                              borderColor: "logo.blush",
                            },
                          }}
                        >
                          <Icon />
                        </IconButton>
                      </Tooltip>
                    );
                  })}
                </Stack>
              </Box>
            ) : null}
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
          sx={{
            mt: 4,
            pt: 2,
            borderTop: "1px solid",
            borderColor: "footer.border",
          }}
        >
          <Box>
            <Typography variant="body2" sx={{ color: "footer.muted" }}>
              © {new Date().getFullYear()} {business.name}. {dict.footer.rights}
            </Typography>
            <Typography variant="body2" sx={{ color: "footer.muted", mt: 0.5 }}>
              <Link
                href={SITE_AUTHOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                sx={{
                  color: "inherit",
                  "&:hover": { color: "logo.blush" },
                }}
              >
                {dict.footer.createdBy}
              </Link>
            </Typography>
          </Box>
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
