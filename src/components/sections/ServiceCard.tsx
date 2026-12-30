import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import type { Locale, ServiceContent } from "@/modular/types";
import { MediaImage } from "@/components/ui/MediaImage";
import { serviceIcons } from "@/lib/service-icons";
import { getViewHref } from "@/lib/view";

interface ServiceCardProps {
  locale: Locale;
  service: ServiceContent;
  moreLabel: string;
  categoryLabel?: string;
}

export function ServiceCard({
  locale,
  service,
  moreLabel,
  categoryLabel,
}: ServiceCardProps) {
  const Icon = serviceIcons[service.id];

  return (
    <Box
      component={Link}
      href={getViewHref(locale, service.id)}
      aria-label={`${service.title}: ${moreLabel}`}
      sx={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
        height: "100%",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          borderRadius: "28px",
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          backdropFilter: "blur(16px)",
          transition:
            "transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease",
          "&:hover": {
            transform: "translateY(-6px)",
            borderColor: "primary.main",
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? "0 24px 50px rgba(228,184,200,0.16)"
                : "0 24px 50px rgba(142,74,98,0.16)",
          },
          "&:hover img": {
            transform: "scale(1.05)",
          },
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 3,
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            flex: "none",
            "& img": { transition: "transform 500ms ease" },
          }}
        >
          <MediaImage
            src={service.image}
            alt={service.imageAlt}
            height={{ xs: 210, md: 230 }}
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              top: 16,
              left: 16,
              width: 46,
              height: 46,
              borderRadius: "16px",
              display: "grid",
              placeItems: "center",
              bgcolor: "background.paper",
              color: "primary.main",
              border: "1px solid",
              borderColor: "logo.blush",
              boxShadow: "0 10px 24px rgba(20,15,18,0.18)",
            }}
          >
            <Icon />
          </Box>
        </Box>
        <Box
          sx={{
            p: { xs: 2.5, md: 2.5 },
            display: "flex",
            flexDirection: "column",
            gap: 1.25,
            flex: 1,
            justifyContent: "center",
          }}
        >
          {categoryLabel ? (
            <Typography
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontSize: 12,
              }}
            >
              {categoryLabel}
            </Typography>
          ) : null}
          <Typography
            variant="h5"
            component="h3"
            sx={{ color: "text.primary" }}
          >
            {service.title}
          </Typography>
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
