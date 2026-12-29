import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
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
        <Container
          maxWidth="lg"
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "flex-end",
            pb: { xs: 4, md: 6 },
          }}
        >
          <Box sx={{ maxWidth: 760, color: "hero.text" }}>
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
            <Typography variant="h2" component="h1">
              {title}
            </Typography>
            {lead ? (
              <Typography sx={{ mt: 2, fontSize: 18, opacity: 0.9, maxWidth: 640 }}>
                {lead}
              </Typography>
            ) : null}
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ pt: { xs: 5, md: 8 }, pb: { xs: 2, md: 3 } }}>
      <Container maxWidth="lg">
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
        <Typography variant="h2" component="h1" sx={{ maxWidth: 820 }}>
          {title}
        </Typography>
        {lead ? (
          <Typography sx={{ mt: 2, maxWidth: 720, color: "text.secondary", fontSize: 18 }}>
            {lead}
          </Typography>
        ) : null}
      </Container>
    </Box>
  );
}
