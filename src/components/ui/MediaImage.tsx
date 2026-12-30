import Image from "next/image";
import Box from "@mui/material/Box";

interface MediaImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  height?: number | string | Record<string, number | string>;
}

export function MediaImage({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 900px) 100vw, 50vw",
  height = 280,
}: MediaImageProps) {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height,
        overflow: "hidden",
        "& img": { objectFit: "cover" },
      }}
    >
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} decoding="async" />
    </Box>
  );
}
