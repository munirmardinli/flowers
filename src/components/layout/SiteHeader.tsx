"use client";

import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary, Locale, PageKey, ServiceId } from "@/modular/types";
import { useSite } from "@/components/providers/SiteProvider";
import { CallButton } from "@/components/ui/CallButton";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { PageContainer } from "@/components/ui/PageContainer";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getViewHref, isHomePath } from "@/lib/view";
import { business } from "@/lib/site";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

function navButtonSx(active: boolean) {
  return {
    whiteSpace: "nowrap" as const,
    fontWeight: active ? 700 : 500,
    border: "1px solid",
    borderColor: active ? "primary.main" : "transparent",
    bgcolor: active ? "action.hover" : "transparent",
    px: 1.5,
    "&:hover": {
      borderColor: "primary.main",
      bgcolor: "action.hover",
    },
  };
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const pathname = usePathname();
  const { view } = useSite();
  const [open, setOpen] = useState(false);
  const onSite = isHomePath(pathname);

  const links: { page: PageKey; label: string }[] = [
    { page: "home", label: dict.nav.home },
    { page: "services", label: dict.nav.services },
    { page: "about", label: dict.nav.about },
    { page: "faq", label: dict.nav.faq },
    { page: "careers", label: dict.nav.careers },
    { page: "contact", label: dict.nav.contact },
  ];

  const servicesActive =
    onSite &&
    (view === "services" ||
      dict.services.some((service) => service.id === (view as ServiceId)));

  const isActive = (page: PageKey) =>
    page === "services" ? servicesActive : onSite && view === page;
  const callLabel = `${dict.nav.call} ${business.phoneDisplay}`;

  return (
    <AppBar
      id="navigation"
      position="static"
      elevation={0}
      sx={{
        color: "text.primary",
        backdropFilter: "blur(18px)",
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(20,15,18,0.82)"
            : "rgba(248,241,244,0.86)",
      }}
    >
      <PageContainer>
        <Toolbar
          disableGutters
          sx={{ gap: 1.5, minHeight: { xs: 72, md: 84 } }}
        >
          <Box
            component={Link}
            href={getViewHref(locale, "home")}
            aria-label={dict.brand.name}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              textDecoration: "none",
              minWidth: 0,
              borderRadius: "16px",
              px: 0.5,
              py: 0.5,
              border: "1px solid",
              borderColor: onSite && view === "home" ? "primary.main" : "transparent",
              transition: "border-color 180ms ease, background-color 180ms ease",
              "&:hover": {
                borderColor: "primary.main",
                bgcolor: "action.hover",
              },
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 54,
                borderRadius: "14px",
                overflow: "hidden",
                flexShrink: 0,
                border: "2px solid",
                borderColor: "primary.main",
                boxShadow: (theme) =>
                  `0 0 0 2px ${theme.palette.mode === "dark" ? "rgba(228,184,200,0.28)" : "rgba(142,74,98,0.18)"}`,
              }}
            >
              <Image
                src="/images/logo.jpg"
                alt=""
                width={48}
                height={54}
              />
            </Box>
            <Box sx={{ display: { xs: "none", md: "block" }, minWidth: 0 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.1 }}>
                {dict.brand.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
                {dict.brand.tagline}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Stack
            component="nav"
            aria-label={dict.nav.main}
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center" }}
          >
            {links.map((item) => (
              <Button
                key={item.page}
                component={Link}
                href={getViewHref(locale, item.page)}
                color="inherit"
                aria-current={isActive(item.page) ? "page" : undefined}
                sx={navButtonSx(isActive(item.page))}
              >
                {item.label}
              </Button>
            ))}
            <ThemeToggle lightLabel={dict.nav.themeLight} darkLabel={dict.nav.themeDark} />
            <LanguageSwitch
              locale={locale}
              label={dict.nav.language}
              languageDe={dict.nav.languageDe}
              languageEn={dict.nav.languageEn}
            />
            <CallButton label={callLabel} />
          </Stack>

          <Box sx={{ display: { xs: "flex", lg: "none" }, alignItems: "center", gap: 0.75 }}>
            <ThemeToggle lightLabel={dict.nav.themeLight} darkLabel={dict.nav.themeDark} />
            <LanguageSwitch
              locale={locale}
              label={dict.nav.language}
              languageDe={dict.nav.languageDe}
              languageEn={dict.nav.languageEn}
            />
            <CallButton label={callLabel} />
            <IconButton
              aria-label={dict.nav.menu}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(true)}
              color="inherit"
              sx={{ border: "1px solid", borderColor: "divider", color: "primary.main" }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </PageContainer>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 320,
              bgcolor: "background.default",
              backgroundImage: "none",
            },
          },
        }}
      >
        <Box
          id="mobile-navigation"
          sx={{ width: 320, p: 3 }}
          component="nav"
          aria-label={dict.nav.main}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            {dict.brand.name}
          </Typography>
          <Stack spacing={1}>
            {links.map((item) => (
              <Button
                key={item.page}
                component={Link}
                href={getViewHref(locale, item.page)}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.page) ? "page" : undefined}
                sx={{ justifyContent: "flex-start", ...navButtonSx(isActive(item.page)) }}
              >
                {item.label}
              </Button>
            ))}
            <Box sx={{ pt: 1 }}>
              <CallButton label={callLabel} />
            </Box>
          </Stack>
        </Box>
      </Drawer>
    </AppBar>
  );
}
