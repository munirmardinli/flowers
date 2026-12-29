import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import type { Locale, ServiceContent } from "@/modular/types";
import { MediaImage } from "@/components/ui/MediaImage";
import { getViewHref } from "@/lib/view";

interface ServiceCardProps {
  locale: Locale;
  service: ServiceContent;
  moreLabel: string;
  featured?: boolean;
}

export function ServiceCard({
  locale,
  service,
  moreLabel,
  featured = false,
}: ServiceCardProps) {
  return (
    <Box
      component={Link}
      href={getViewHref(locale, service.id)}
      sx={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          borderRadius: "28px",
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          backdropFilter: "blur(16px)",
          transition: "transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease",
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "0 18px 40px rgba(0,0,0,0.28)"
              : "0 18px 40px rgba(22,18,28,0.06)",
          "&:hover": {
            transform: "translateY(-6px)",
            borderColor: "primary.main",
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? "0 28px 60px rgba(196,181,253,0.18)"
                : "0 28px 60px rgba(124,58,237,0.16)",
          },
          "&:hover img": {
            transform: "scale(1.06)",
          },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <Box
            sx={{
              overflow: "hidden",
              "& img": { transition: "transform 500ms ease" },
            }}
          >
            <MediaImage
              src={service.image}
              alt={service.imageAlt}
              height={featured ? { xs: 240, md: 360 } : { xs: 220, md: 250 }}
              sizes={featured ? "(max-width: 900px) 100vw, 66vw" : "(max-width: 900px) 100vw, 33vw"}
            />
          </Box>
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, transparent 35%, rgba(14,11,18,0.72) 100%)",
            }}
          />
          <Typography
            variant={featured ? "h3" : "h5"}
            component="h3"
            sx={{
              position: "absolute",
              left: 20,
              right: 20,
              bottom: 16,
              color: "hero.text",
            }}
          >
            {service.title}
          </Typography>
        </Box>
        <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", gap: 1.5, flexGrow: 1 }}>
          <Typography color="text.secondary" sx={{ flexGrow: 1 }}>
            {service.teaser}
          </Typography>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              color: "primary.main",
              fontWeight: 700,
            }}
          >
            {moreLabel}
            <ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
