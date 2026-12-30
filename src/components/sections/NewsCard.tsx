import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale, NewsItem } from "@/modular/types";
import { CheckList } from "@/components/ui/CheckList";
import { MediaImage } from "@/components/ui/MediaImage";
import { Surface } from "@/components/ui/Surface";
import { formatNewsDate } from "@/lib/news";

interface NewsCardProps {
  item: NewsItem;
  locale: Locale;
  dict: Dictionary;
  archived?: boolean;
}

export function NewsCard({ item, locale, dict, archived = false }: NewsCardProps) {
  return (
    <Surface
      id={item.id}
      sx={{
        p: 0,
        overflow: "hidden",
        height: "100%",
      }}
    >
      <MediaImage
        src={item.image}
        alt={item.imageAlt}
        height={{ xs: 200, md: 240 }}
        sizes="(max-width: 900px) 100vw, 640px"
      />
      <Box sx={{ p: { xs: 2.25, md: 2.75 } }}>
        <Chip
          label={archived ? dict.newsPage.archiveBadge : dict.newsPage.currentBadge}
          size="small"
          sx={{
            mb: 1.25,
            fontWeight: 700,
            bgcolor: archived ? "action.hover" : "logo.blush",
            color: archived ? "text.primary" : "logo.ink",
          }}
        />
        <Typography variant="h4" component="h3" sx={{ mb: 1 }}>
          {item.title}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 1.5, fontSize: 16 }}>
          {item.teaser}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 2, color: "text.secondary" }}>
          <CalendarMonthRoundedIcon sx={{ fontSize: 18, color: "primary.main" }} />
          <Typography sx={{ fontSize: 14 }}>
            {formatNewsDate(item.published, locale)}
          </Typography>
        </Box>
        <Typography sx={{ mb: 0.5, fontSize: 14, color: "text.secondary" }}>
          {dict.newsPage.publishedBy} {item.author}
        </Typography>
        <Typography sx={{ mb: 2, fontSize: 14, color: "text.secondary" }}>
          {dict.newsPage.validUntil} {formatNewsDate(item.validUntil, locale)}
        </Typography>
        {item.paragraphs.map((paragraph) => (
          <Typography key={paragraph} sx={{ mb: 1.5, fontSize: 16 }}>
            {paragraph}
          </Typography>
        ))}
        {item.bullets.length > 0 ? <CheckList items={item.bullets} /> : null}
      </Box>
    </Surface>
  );
}
