"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/modular/types";
import { useSite } from "@/components/providers/SiteProvider";
import { LOCALE_STORAGE_KEY, getViewHref } from "@/lib/view";

interface LanguageSwitchProps {
  locale: Locale;
  label: string;
  languageDe: string;
  languageEn: string;
}

const options: { locale: Locale; flag: string; code: string; nameKey: "languageDe" | "languageEn" }[] = [
  { locale: "de", flag: "🇩🇪", code: "DE", nameKey: "languageDe" },
  { locale: "en", flag: "🇬🇧", code: "EN", nameKey: "languageEn" },
];

function canHover() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function LanguageSwitch({
  locale,
  label,
  languageDe,
  languageEn,
}: LanguageSwitchProps) {
  const { view } = useSite();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const names = { languageDe, languageEn };
  const current = options.find((option) => option.locale === locale) ?? options[0];

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <Box
      ref={rootRef}
      sx={{ position: "relative" }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && canHover()) setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && canHover()) setOpen(false);
      }}
    >
      <Button
        type="button"
        color="inherit"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          setOpen((value) => (canHover() ? true : !value));
        }}
        sx={{
          minWidth: 0,
          px: 1.25,
          py: 0.75,
          border: "1px solid",
          borderColor: open ? "primary.main" : "divider",
          bgcolor: "background.paper",
          color: "text.primary",
          fontWeight: 700,
          gap: 0.75,
          "&:hover": {
            borderColor: "primary.main",
            bgcolor: "action.hover",
          },
        }}
      >
        <Box component="span" aria-hidden sx={{ fontSize: 18, lineHeight: 1 }}>
          {current.flag}
        </Box>
        {current.code}
      </Button>
      <Box
        id={menuId}
        role="menu"
        aria-label={label}
        sx={{
          position: "absolute",
          top: "100%",
          right: 0,
          pt: 0.75,
          display: open ? "block" : "none",
          zIndex: 20,
        }}
      >
        <Stack
          spacing={0.5}
          sx={{
            minWidth: 168,
            p: 0.75,
            borderRadius: "16px",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
            boxShadow: "0 16px 36px rgba(20,15,18,0.16)",
          }}
        >
          {options.map((option) => {
            const selected = option.locale === locale;
            return (
              <Button
                key={option.locale}
                component={Link}
                href={getViewHref(option.locale, view ?? "home")}
                role="menuitem"
                aria-current={selected ? "true" : undefined}
                onClick={() => {
                  window.localStorage.setItem(LOCALE_STORAGE_KEY, option.locale);
                  setOpen(false);
                }}
                sx={{
                  justifyContent: "flex-start",
                  gap: 1,
                  color: "text.primary",
                  fontWeight: selected ? 700 : 500,
                  bgcolor: selected ? "action.hover" : "transparent",
                  border: "1px solid",
                  borderColor: selected ? "primary.main" : "transparent",
                  "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: "action.hover",
                  },
                }}
              >
                <Box component="span" aria-hidden sx={{ fontSize: 18, lineHeight: 1 }}>
                  {option.flag}
                </Box>
                {option.code}
                <Box component="span" sx={{ color: "text.secondary", fontWeight: 500 }}>
                  {names[option.nameKey]}
                </Box>
              </Button>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
