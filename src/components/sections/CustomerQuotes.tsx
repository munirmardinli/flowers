"use client";

import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { PageViewProps } from "@/modular/types";
import { PageContainer } from "@/components/ui/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getVisibleQuotes } from "@/lib/reviews";

const CYCLE_MS = 6000;

function initials(name: string) {
  return name
    .replace(/[„“"]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function quoted(text: string) {
  const clean = text.replace(/^[„“"']+|[“”"']+$/g, "").trim();
  return `"${clean}"`;
}

function subscribeMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerMotionSnapshot() {
  return false;
}

export function CustomerQuotes({ locale, dict }: PageViewProps) {
  const quotes = getVisibleQuotes(locale);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useSyncExternalStore(subscribeMotion, getMotionSnapshot, getServerMotionSnapshot);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef(0);
  const startedRef = useRef<number | null>(null);

  function syncPaused() {
    const node = rootRef.current;
    if (!node) return;
    setPaused(node.matches(":hover") || node.contains(document.activeElement));
  }

  useEffect(() => {
    const sync = () => {
      const node = rootRef.current;
      if (!node) return;
      setPaused(node.matches(":hover") || node.contains(document.activeElement));
    };
    window.addEventListener("pointerup", sync);
    window.addEventListener("keyup", sync);
    return () => {
      window.removeEventListener("pointerup", sync);
      window.removeEventListener("keyup", sync);
    };
  }, []);

  useEffect(() => {
    if (quotes.length < 2 || paused || reduceMotion) return;

    let frame = 0;
    const tick = (now: number) => {
      if (startedRef.current == null) startedRef.current = now;
      const elapsed = elapsedRef.current + (now - startedRef.current);
      const next = Math.min(1, elapsed / CYCLE_MS);
      setProgress(next);
      if (next >= 1) {
        elapsedRef.current = 0;
        startedRef.current = null;
        setProgress(0);
        setIndex((current) => (current + 1) % quotes.length);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      if (startedRef.current != null) {
        elapsedRef.current += performance.now() - startedRef.current;
        startedRef.current = null;
      }
    };
  }, [paused, quotes.length, index, reduceMotion]);

  if (quotes.length === 0) return null;

  const current = quotes[index] ?? quotes[0];
  const remaining = Math.max(1, Math.ceil(((1 - progress) * CYCLE_MS) / 1000));
  const timelineLabel = reduceMotion
    ? `${index + 1} / ${quotes.length}`
    : paused
      ? dict.home.quotesPaused
      : dict.home.quotesNextIn.replace("{seconds}", String(remaining));

  function show(next: number) {
    const last = quotes.length;
    elapsedRef.current = 0;
    startedRef.current = null;
    setProgress(0);
    setIndex(((next % last) + last) % last);
  }

  return (
    <PageContainer sx={{ py: { xs: 2, md: 4 }, pb: { xs: 6, md: 9 } }}>
      <SectionHeading title={dict.home.quotesTitle} lead={dict.home.quotesLead} />
      <Box
        ref={rootRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={dict.home.quotesLabel}
        tabIndex={0}
        onMouseEnter={syncPaused}
        onMouseLeave={syncPaused}
        onFocus={syncPaused}
        onBlur={() => window.requestAnimationFrame(syncPaused)}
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
              {quoted(current.quote)}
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

        {quotes.length > 1 ? (
          <Box sx={{ mt: 2.5 }}>
            <Stack
              direction="row"
              spacing={0.75}
              role="progressbar"
              aria-label={dict.home.quotesProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              aria-valuetext={timelineLabel}
            >
              {quotes.map((item, itemIndex) => {
                const fill = itemIndex < index ? 1 : itemIndex === index ? (reduceMotion ? 1 : progress) : 0;
                return (
                  <Box
                    key={item.author}
                    sx={{
                      flex: 1,
                      height: 6,
                      borderRadius: "999px",
                      bgcolor: "divider",
                      overflow: "hidden",
                    }}
                  >
                    <Box
                      sx={{
                        width: `${fill * 100}%`,
                        height: "100%",
                        borderRadius: "999px",
                        bgcolor: "primary.main",
                      }}
                    />
                  </Box>
                );
              })}
            </Stack>
            <Typography color="text.secondary" sx={{ mt: 1, fontSize: 13 }}>
              {timelineLabel}
            </Typography>
          </Box>
        ) : null}

        <Stack direction="row" sx={{ mt: 2, alignItems: "center", justifyContent: "flex-end" }}>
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
