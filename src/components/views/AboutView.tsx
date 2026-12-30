import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import HandymanRoundedIcon from "@mui/icons-material/HandymanRounded";
import WeekendRoundedIcon from "@mui/icons-material/WeekendRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { Gallery } from "@/components/sections/Gallery";
import { PageHero } from "@/components/sections/PageHero";
import { PageContainer } from "@/components/ui/PageContainer";

const valueIcons = [HandymanRoundedIcon, WeekendRoundedIcon, FavoriteRoundedIcon];

export function AboutView({ locale, dict }: PageViewProps) {
  return (
    <>
      <PageHero
        title={dict.about.title}
        lead={dict.about.lead}
        image="/images/shop.webp"
        imageAlt={dict.about.title}
      />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.about }]} />
      <PageContainer sx={{ py: { xs: 3.5, md: 5.5 } }}>
        <Box sx={{ width: "100%", mb: { xs: 3.5, md: 5 } }}>
          {dict.about.body.map((paragraph) => (
            <Typography
              key={paragraph}
              color="text.secondary"
              sx={{ mb: 2, fontSize: 18, lineHeight: 1.75, width: "100%" }}
            >
              {paragraph}
            </Typography>
          ))}
        </Box>
        <Typography variant="h4" component="h2" sx={{ mb: 3, whiteSpace: { md: "nowrap" } }}>
          {dict.about.valuesTitle}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gap: { xs: 3, md: 4 },
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          }}
        >
          {dict.about.values.map((value, index) => {
            const Icon = valueIcons[index] ?? FavoriteRoundedIcon;
            return (
              <Box
                key={value.title}
                sx={{
                  height: "100%",
                  p: { xs: 2.5, md: 3 },
                  borderRadius: "24px",
                  border: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper",
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    width: 46,
                    height: 46,
                    mb: 1.5,
                    borderRadius: "16px",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: "logo.blush",
                    color: "logo.ink",
                  }}
                >
                  <Icon />
                </Box>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {value.title}
                </Typography>
                <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {value.text}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </PageContainer>
      <Gallery
        title={dict.home.galleryTitle}
        images={dict.gallery}
        copy={dict.galleryUi}
      />
    </>
  );
}
