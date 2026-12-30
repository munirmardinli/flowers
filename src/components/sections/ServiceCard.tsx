import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import CakeRoundedIcon from "@mui/icons-material/CakeRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import LightRoundedIcon from "@mui/icons-material/LightRounded";
import LocalFloristRoundedIcon from "@mui/icons-material/LocalFloristRounded";
import SpaRoundedIcon from "@mui/icons-material/SpaRounded";
import WeekendRoundedIcon from "@mui/icons-material/WeekendRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import type { Locale, ServiceContent, ServiceId } from "@/modular/types";
import { MediaImage } from "@/components/ui/MediaImage";
import { getViewHref } from "@/lib/view";

interface ServiceCardProps {
  locale: Locale;
  service: ServiceContent;
  moreLabel: string;
  featured?: boolean;
}

const serviceIcons: Record<ServiceId, typeof FavoriteRoundedIcon> = {
  wedding: FavoriteRoundedIcon,
  corporate: BusinessCenterRoundedIcon,
  hotel: HotelRoundedIcon,
  funeral: SpaRoundedIcon,
  birthday: CakeRoundedIcon,
  everyday: LocalFloristRoundedIcon,
  chandelier: LightRoundedIcon,
  decor: WeekendRoundedIcon,
};

export function ServiceCard({
  locale,
  service,
  moreLabel,
  featured = false,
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
          flexDirection: featured ? { xs: "column", md: "row" } : "column",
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
            flex: featured ? { md: "1.15 1 0" } : "none",
            "& img": { transition: "transform 500ms ease" },
          }}
        >
          <MediaImage
            src={service.image}
            alt={service.imageAlt}
            height={featured ? { xs: 240, md: 340 } : { xs: 210, md: 230 }}
            sizes={
              featured
                ? "(max-width: 900px) 100vw, 58vw"
                : "(max-width: 900px) 100vw, 33vw"
            }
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
            p: { xs: 2.5, md: featured ? 3.5 : 2.5 },
            display: "flex",
            flexDirection: "column",
            gap: 1.25,
            flex: featured ? { md: "0.85 1 0" } : 1,
            justifyContent: "center",
          }}
        >
          <Typography
            variant={featured ? "h4" : "h5"}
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
