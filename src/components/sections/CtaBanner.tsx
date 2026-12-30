import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale } from "@/modular/types";
import { PageContainer } from "@/components/ui/PageContainer";
import { LinkButton } from "@/components/ui/LinkButton";
import { business } from "@/lib/site";
import { getViewHref } from "@/lib/view";

interface CtaBannerProps {
  locale: Locale;
  dict: Dictionary;
}

export function CtaBanner({ locale, dict }: CtaBannerProps) {
  const callLabel = `${dict.nav.call} ${business.phoneDisplay}`;

  return (
    <Box sx={{ py: { xs: 3, md: 4 } }}>
      <PageContainer>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) auto" },
            gap: { xs: 3, md: 6 },
            alignItems: "center",
            p: { xs: 3, md: 5 },
            borderRadius: "28px",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
            backgroundImage: (theme) =>
              theme.palette.mode === "dark"
                ? "radial-gradient(420px 180px at 100% 0%, rgba(228,184,200,0.16), transparent 70%)"
                : "radial-gradient(420px 180px at 100% 0%, rgba(228,184,200,0.45), transparent 70%)",
          }}
        >
          <Box>
            <Typography
              sx={{
                mb: 1,
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontSize: 12,
              }}
            >
              {dict.brand.tagline}
            </Typography>
            <Typography variant="h3" component="h2" sx={{ mb: 1.5, maxWidth: 560 }}>
              {dict.cta.title}
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 560, fontSize: 18, lineHeight: 1.7 }}>
              {dict.cta.text}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2.5, alignItems: "center", color: "text.primary" }}>
              <PlaceOutlinedIcon sx={{ color: "primary.main" }} />
              <Typography sx={{ fontWeight: 600 }}>
                {business.street}, {business.postalCode} {business.city}
              </Typography>
            </Stack>
          </Box>
          <Stack
            spacing={1}
            sx={{
              justifySelf: { md: "end" },
              width: { xs: "100%", md: 220 },
            }}
          >
            <Button
              component="a"
              href={business.phoneHref}
              variant="contained"
              size="small"
              startIcon={<PhoneRoundedIcon sx={{ fontSize: 18 }} />}
              aria-label={callLabel}
              sx={{ px: 1.75, py: 0.75 }}
            >
              {business.phoneDisplay}
            </Button>
            <LinkButton
              href={getViewHref(locale, "contact")}
              variant="outlined"
              size="small"
              sx={{ px: 1.75, py: 0.75 }}
            >
              {dict.cta.button}
            </LinkButton>
          </Stack>
        </Box>
      </PageContainer>
    </Box>
  );
}
