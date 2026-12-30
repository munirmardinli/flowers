"use client";

import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Link from "next/link";
import type { Locale } from "@/modular/types";
import { useSite } from "@/components/providers/SiteProvider";
import { LOCALE_STORAGE_KEY, getViewHref } from "@/lib/view";

interface LanguageSwitchProps {
  locale: Locale;
  label: string;
}

export function LanguageSwitch({ locale, label }: LanguageSwitchProps) {
  const { view } = useSite();
  const nextLocale = locale === "de" ? "en" : "de";
  const href = getViewHref(nextLocale, view ?? "home");

  return (
    <Tooltip title={label}>
      <IconButton
        component={Link}
        href={href}
        color="inherit"
        aria-label={label}
        onClick={() => {
          window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
        }}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          color: "primary.main",
        }}
      >
        <TranslateRoundedIcon fontSize="small" />
      </IconButton>
    </Tooltip>
  );
}
