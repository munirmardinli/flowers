import Box from "@mui/material/Box";

interface MediaImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  height?: number | string | Record<string, number | string>;
}

function webpSource(src: string): string | null {
  if (!/\.jpe?g($|\?)/i.test(src)) return null;
  return src.replace(/\.jpe?g(?=$|\?)/i, ".webp");
}

export function MediaImage({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 900px) 100vw, 50vw",
  height = 280,
}: MediaImageProps) {
  const webp = webpSource(src);

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height,
        overflow: "hidden",
      }}
    >
      <Box component="picture" sx={{ display: "block", width: "100%", height: "100%" }}>
        {webp ? <source srcSet={webp} type="image/webp" sizes={sizes} /> : null}
        <Box
          component="img"
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          sx={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Box>
    </Box>
  );
}
