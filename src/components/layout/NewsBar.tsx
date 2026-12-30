import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale, NewsItem } from "@/modular/types";
import { PageContainer } from "@/components/ui/PageContainer";
import { NavLink } from "@/components/ui/NavLink";
import { getViewHref } from "@/lib/view";

interface NewsBarProps {
  locale: Locale;
  dict: Dictionary;
  item: NewsItem;
}

export function NewsBar({ locale, dict, item }: NewsBarProps) {
  return (
    <Box
      id="news"
      role="region"
      aria-label={dict.nav.news}
      sx={{
        bgcolor: "logo.ink",
        color: "hero.text",
        borderBottom: "1px solid",
        borderColor: "logo.blush",
      }}
    >
      <PageContainer>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 1, sm: 2 }}
          sx={{
            py: 1.15,
            alignItems: { sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", minWidth: 0 }}>
            <CampaignRoundedIcon sx={{ color: "logo.blush", flexShrink: 0 }} />
            <Typography
              sx={{
                color: "logo.blush",
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontSize: 12,
                flexShrink: 0,
              }}
            >
              {dict.nav.news}
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                minWidth: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: { xs: "normal", sm: "nowrap" },
              }}
            >
              {item.title}
            </Typography>
          </Stack>
          <NavLink
            href={getViewHref(locale, "news")}
            underline="hover"
            sx={{
              color: "logo.blush",
              fontWeight: 700,
              whiteSpace: "nowrap",
              alignSelf: { xs: "flex-start", sm: "center" },
              ml: { xs: 4.25, sm: 0 },
            }}
          >
            {dict.home.moreLabel}
          </NavLink>
        </Stack>
      </PageContainer>
    </Box>
  );
}
