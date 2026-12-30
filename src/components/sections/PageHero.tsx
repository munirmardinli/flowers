import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
import Typography from "@mui/material/Typography";
import { MediaImage } from "@/components/ui/MediaImage";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
}: PageHeroProps) {
  if (image && imageAlt) {
    return (
      <Box sx={{ position: "relative", minHeight: { xs: 360, md: 480 } }}>
        <MediaImage
          src={image}
          alt={imageAlt}
          height={{ xs: 360, md: 480 }}
          sizes="100vw"
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(14,11,18,0.78) 0%, rgba(14,11,18,0.35) 70%, rgba(14,11,18,0.2) 100%)",
          }}
        />
        <PageContainer
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "flex-end",
            pb: { xs: 4, md: 6 },
          }}
        >
          <Box sx={{ width: "100%", color: "hero.text" }}>
            {eyebrow ? (
              <Typography
                sx={{
                  mb: 1,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "hero.accent",
                }}
              >
                {eyebrow}
              </Typography>
            ) : null}
            <Typography variant="h2" component="h1" sx={{ whiteSpace: { md: "nowrap" } }}>
              {title}
            </Typography>
            {lead ? (
              <Typography sx={{ mt: 2, fontSize: 18, opacity: 0.9, width: "100%" }}>
                {lead}
              </Typography>
            ) : null}
          </Box>
        </PageContainer>
      </Box>
    );
  }

  return (
    <Box sx={{ pt: { xs: 4, md: 6 }, pb: { xs: 1, md: 1.5 } }}>
      <PageContainer>
        {eyebrow ? (
          <Typography
            sx={{
              color: "primary.main",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              fontSize: 12,
              mb: 1,
            }}
          >
            {eyebrow}
          </Typography>
        ) : null}
        <Typography variant="h2" component="h1" sx={{ width: "100%", whiteSpace: { md: "nowrap" } }}>
          {title}
        </Typography>
        {lead ? (
          <Typography sx={{ mt: 2, width: "100%", color: "text.secondary", fontSize: 18 }}>
            {lead}
          </Typography>
        ) : null}
      </PageContainer>
    </Box>
  );
}
