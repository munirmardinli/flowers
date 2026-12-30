import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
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
      <PageContainer>
        <Box
          sx={{
            px: { xs: 3, md: 8 },
            py: { xs: 5, md: 7 },
            borderRadius: "32px",
            textAlign: "center",
            color: "hero.text",
            background: (theme) =>
              `radial-gradient(800px 240px at 20% 0%, rgba(228,184,200,0.28), transparent 50%), linear-gradient(135deg, ${theme.palette.logo.ink} 0%, ${theme.palette.primary.dark} 70%, ${theme.palette.primary.main} 120%)`,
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
      </PageContainer>
    </Box>
  );
}
