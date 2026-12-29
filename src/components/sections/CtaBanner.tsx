import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale } from "@/modular/types";
import { LinkButton } from "@/components/ui/LinkButton";
import { getViewHref } from "@/lib/view";

interface CtaBannerProps {
  locale: Locale;
  dict: Dictionary;
}

export function CtaBanner({ locale, dict }: CtaBannerProps) {
  return (
    <Box sx={{ py: { xs: 4, md: 6 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            px: { xs: 3, md: 8 },
            py: { xs: 5, md: 7 },
            borderRadius: "32px",
            textAlign: "center",
            color: "hero.text",
            background: (theme) =>
              `radial-gradient(800px 240px at 20% 0%, rgba(255,255,255,0.18), transparent 50%), linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 48%, ${theme.palette.secondary.main} 120%)`,
            boxShadow: (theme) => `0 30px 70px ${theme.palette.primary.main}47`,
          }}
        >
          <Typography variant="h3" component="h2" sx={{ mb: 1.5 }}>
            {dict.cta.title}
          </Typography>
          <Typography sx={{ mb: 3, opacity: 0.92, maxWidth: 640, mx: "auto" }}>
            {dict.cta.text}
          </Typography>
          <LinkButton
            href={getViewHref(locale, "contact")}
            variant="contained"
            sx={{
              bgcolor: "common.white",
              color: "inverse.main",
              "&:hover": { bgcolor: "grey.100" },
            }}
          >
            {dict.cta.button}
          </LinkButton>
        </Box>
      </Container>
    </Box>
  );
}
