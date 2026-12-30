"use client";

import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect, useState } from "react";
import type { PageViewProps } from "@/modular/types";
import { PageContainer } from "@/components/ui/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getVisibleQuotes } from "@/lib/reviews";

function initials(name: string) {
  return name
    .replace(/[„“"]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function CustomerQuotes({ locale, dict }: PageViewProps) {
  const quotes = getVisibleQuotes(locale);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (quotes.length < 2 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % quotes.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, quotes.length]);

  if (quotes.length === 0) return null;

  const current = quotes[index] ?? quotes[0];

  function show(next: number) {
    const last = quotes.length;
    setIndex(((next % last) + last) % last);
  }

  return (
    <PageContainer sx={{ py: { xs: 2, md: 4 }, pb: { xs: 6, md: 9 } }}>
      <SectionHeading title={dict.home.quotesTitle} lead={dict.home.quotesLead} />
      <Box
        role="region"
        aria-roledescription="carousel"
        aria-label={dict.home.quotesLabel}
        tabIndex={0}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            show(index + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            show(index - 1);
          }
        }}
        sx={{
          p: { xs: 2, md: 3 },
          borderRadius: "28px",
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Box
          component="figure"
          sx={{
            m: 0,
            display: "grid",
            gap: { xs: 2, md: 3 },
            gridTemplateColumns: { xs: "1fr", sm: "112px 1fr" },
            alignItems: "start",
            minHeight: { md: 180 },
          }}
        >
          <Box
            aria-hidden
            sx={{
              width: 96,
              height: 96,
              borderRadius: "22px",
              display: "grid",
              placeItems: "center",
              bgcolor: "logo.blush",
              color: "logo.ink",
              fontWeight: 700,
              fontSize: 28,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            {initials(current.author)}
          </Box>
          <Box>
            <Typography component="blockquote" sx={{ m: 0, fontSize: { xs: 20, md: 26 }, lineHeight: 1.45 }}>
              “{current.quote}”
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2, alignItems: "center", flexWrap: "wrap" }}>
              <Typography
                component="figcaption"
                sx={{
                  px: 1.25,
                  py: 0.35,
                  borderRadius: "999px",
                  bgcolor: "action.hover",
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                {current.author}
              </Typography>
              <Typography color="text.secondary" sx={{ fontSize: 14 }}>
                {current.rating}/5 · {current.date}
              </Typography>
            </Stack>
          </Box>
        </Box>
        <Stack direction="row" sx={{ mt: 2.5, alignItems: "center", justifyContent: "space-between" }}>
          <Stack direction="row" spacing={0.75} aria-hidden>
            {quotes.map((item, itemIndex) => (
              <Box
                key={item.author}
                sx={{
                  width: itemIndex === index ? 18 : 8,
                  height: 8,
                  borderRadius: "999px",
                  bgcolor: itemIndex === index ? "primary.main" : "divider",
                }}
              />
            ))}
          </Stack>
          <Stack direction="row" spacing={1}>
            <IconButton
              aria-label={dict.home.quotesPrev}
              onClick={() => show(index - 1)}
              sx={{ border: "1px solid", borderColor: "divider" }}
            >
              <ChevronLeftRoundedIcon />
            </IconButton>
            <IconButton
              aria-label={dict.home.quotesNext}
              onClick={() => show(index + 1)}
              sx={{ border: "1px solid", borderColor: "divider" }}
            >
              <ChevronRightRoundedIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Box>
    </PageContainer>
  );
}
