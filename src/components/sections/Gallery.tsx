"use client";

import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useRef, useState, type KeyboardEvent } from "react";
import type { GalleryCopy, GalleryImage } from "@/modular/types";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface GalleryProps {
  title: string;
  lead?: string;
  images: GalleryImage[];
  copy: GalleryCopy;
}

export function Gallery({ title, lead, images, copy }: GalleryProps) {
  const [active, setActive] = useState(0);
  const regionRef = useRef<HTMLDivElement>(null);
  const current = images[active];

  if (!current) return null;

  function show(index: number) {
    const last = images.length - 1;
    if (index < 0) {
      setActive(last);
      return;
    }
    if (index > last) {
      setActive(0);
      return;
    }
    setActive(index);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      show(active + 1);
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      show(active - 1);
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      setActive(images.length - 1);
    }
  }

  return (
    <PageContainer sx={{ py: { xs: 6, md: 9 } }}>
      <SectionHeading title={title} lead={lead} />
      <Box
        ref={regionRef}
        role="region"
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label={title}
        onKeyDown={onKeyDown}
        sx={{
          borderRadius: "32px",
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          backdropFilter: "blur(16px)",
          outline: "none",
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 3,
          },
        }}
      >
        <Box sx={{ position: "relative" }}>
          <MediaImage
            src={current.src}
            alt={current.alt}
            height={{ xs: 240, md: 420 }}
            sizes="(max-width: 900px) 100vw, 1100px"
          />
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, transparent 55%, rgba(20,15,18,0.72) 100%)",
              pointerEvents: "none",
            }}
          />
          <Stack
            direction="row"
            spacing={1}
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
            }}
          >
            <IconButton
              aria-label={copy.prev}
              onClick={() => show(active - 1)}
              sx={{
                bgcolor: "rgba(20,15,18,0.55)",
                color: "hero.text",
                "&:hover": { bgcolor: "primary.main", color: "primary.contrastText" },
              }}
            >
              <ChevronLeftRoundedIcon />
            </IconButton>
            <IconButton
              aria-label={copy.next}
              onClick={() => show(active + 1)}
              sx={{
                bgcolor: "rgba(20,15,18,0.55)",
                color: "hero.text",
                "&:hover": { bgcolor: "primary.main", color: "primary.contrastText" },
              }}
            >
              <ChevronRightRoundedIcon />
            </IconButton>
          </Stack>
          <Box sx={{ position: "absolute", left: { xs: 16, md: 28 }, right: 16, bottom: 20 }}>
            <Typography sx={{ color: "hero.accent", fontWeight: 700, letterSpacing: "0.14em", fontSize: 12 }}>
              {copy.counter
                .replace("{current}", String(active + 1))
                .replace("{total}", String(images.length))}
            </Typography>
            <Typography sx={{ color: "hero.text", fontSize: { xs: 16, md: 20 }, fontWeight: 600 }}>
              {current.alt}
            </Typography>
          </Box>
          <Box
            aria-live="polite"
            sx={{
              position: "absolute",
              width: 1,
              height: 1,
              overflow: "hidden",
              clip: "rect(0 0 0 0)",
            }}
          >
            {current.alt}
          </Box>
        </Box>
        <Box
          role="list"
          aria-label={title}
          sx={{
            display: "flex",
            gap: 1.25,
            p: 1.5,
            overflowX: "auto",
          }}
        >
          {images.map((image, index) => {
            const selected = index === active;
            return (
              <Box
                key={image.src}
                role="listitem"
                component="button"
                type="button"
                aria-label={image.alt}
                aria-current={selected ? "true" : undefined}
                onClick={() => setActive(index)}
                sx={{
                  p: 0,
                  border: "2px solid",
                  borderColor: selected ? "primary.main" : "transparent",
                  borderRadius: "16px",
                  overflow: "hidden",
                  flex: "0 0 auto",
                  width: { xs: 84, md: 112 },
                  cursor: "pointer",
                  bgcolor: "transparent",
                  opacity: selected ? 1 : 0.72,
                  transition: "opacity 180ms ease, border-color 180ms ease, transform 180ms ease",
                  "&:hover": {
                    opacity: 1,
                    borderColor: "primary.main",
                    transform: "translateY(-2px)",
                  },
                  "&:focus-visible": {
                    outline: "2px solid",
                    outlineColor: "primary.main",
                    outlineOffset: 2,
                  },
                }}
              >
                <MediaImage
                  src={image.src}
                  alt=""
                  height={{ xs: 64, md: 78 }}
                  sizes="112px"
                />
              </Box>
            );
          })}
        </Box>
      </Box>
    </PageContainer>
  );
}
