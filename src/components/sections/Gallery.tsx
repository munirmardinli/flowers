import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import type { GalleryImage } from "@/modular/types";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface GalleryProps {
  title: string;
  lead?: string;
  images: GalleryImage[];
}

export function Gallery({ title, lead, images }: GalleryProps) {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
      <SectionHeading title={title} lead={lead} />
      <Box
        sx={{
          display: "grid",
          gap: 1.5,
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          gridAutoRows: { xs: 140, md: 180 },
        }}
      >
        {images.map((image, index) => (
          <Box
            key={image.src}
            sx={{
              borderRadius: "22px",
              overflow: "hidden",
              gridColumn: index === 0 ? { xs: "span 2", md: "span 2" } : "auto",
              gridRow: index === 0 ? { xs: "span 2", md: "span 2" } : "auto",
              "& img": { transition: "transform 500ms ease" },
              "&:hover img": { transform: "scale(1.05)" },
            }}
          >
            <MediaImage
              src={image.src}
              alt={image.alt}
              height="100%"
              sizes={index === 0 ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"}
            />
          </Box>
        ))}
      </Box>
    </Container>
  );
}
