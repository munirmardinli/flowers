import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale, NewsItem } from "@/modular/types";
import { LinkButton } from "@/components/ui/LinkButton";
import { getViewHref } from "@/lib/view";

interface NewsBannerProps {
  locale: Locale;
  dict: Dictionary;
  item: NewsItem;
}

export function NewsBanner({ locale, dict, item }: NewsBannerProps) {
  return (
    <Box sx={{ py: { xs: 2, md: 3 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            px: { xs: 2.5, md: 4 },
            py: { xs: 2.5, md: 3 },
            borderRadius: "28px",
            color: "hero.text",
            background: (theme) =>
              `linear-gradient(120deg, ${theme.palette.inverse.main} 0%, ${theme.palette.primary.dark} 55%, ${theme.palette.primary.main} 140%)`,
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? "0 24px 50px rgba(0,0,0,0.28)"
                : "0 24px 50px rgba(22,18,28,0.18)",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{ alignItems: { md: "center" }, justifyContent: "space-between" }}
          >
            <Box>
              <Typography
                sx={{
                  color: "hero.accent",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontSize: 12,
                }}
              >
                {dict.home.newsTitle}
              </Typography>
              <Typography variant="h5" component="h2">
                {item.title}
              </Typography>
              <Typography sx={{ opacity: 0.85 }}>{item.body[0]}</Typography>
            </Box>
            <LinkButton
              href={getViewHref(locale, "news")}
              variant="contained"
              color="secondary"
            >
              {dict.nav.news}
            </LinkButton>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
