"use client";

import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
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
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  const onSite = isHomePath(pathname);

  const links: { page: PageKey; label: string }[] = [
    { page: "home", label: dict.nav.home },
    { page: "about", label: dict.nav.about },
    { page: "faq", label: dict.nav.faq },
    { page: "news", label: dict.nav.news },
    { page: "careers", label: dict.nav.careers },
    { page: "contact", label: dict.nav.contact },
  ];

  const servicesActive =
    onSite &&
    (view === "services" ||
      dict.services.some((service) => service.id === (view as ServiceId)));

  const isActive = (page: PageKey) => onSite && view === page;
  const callLabel = `${dict.nav.call} ${business.phoneDisplay}`;

  return (
    <AppBar
      id="navigation"
      position="sticky"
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
      <Container maxWidth="lg">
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
              borderColor: isActive("home") ? "primary.main" : "transparent",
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
                border: "1px solid",
                borderColor: "logo.blush",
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
            <Button
              component={Link}
              href={getViewHref(locale, "home")}
              color="inherit"
              aria-current={isActive("home") ? "page" : undefined}
              sx={navButtonSx(isActive("home"))}
            >
              {dict.nav.home}
            </Button>
            <Button
              color="inherit"
              onClick={(event) => setAnchor(event.currentTarget)}
              aria-haspopup="menu"
              aria-expanded={Boolean(anchor)}
              aria-controls={anchor ? "services-menu" : undefined}
              sx={navButtonSx(servicesActive)}
            >
              {dict.nav.services}
            </Button>
            <Menu
              id="services-menu"
              anchorEl={anchor}
              open={Boolean(anchor)}
              onClose={() => setAnchor(null)}
              slotProps={{
                paper: {
                  sx: {
                    mt: 1,
                    borderRadius: "16px",
                    border: "1px solid",
                    borderColor: "divider",
                    backdropFilter: "blur(16px)",
                  },
                },
                list: {
                  "aria-label": dict.nav.services,
                },
              }}
            >
              <MenuItem
                component={Link}
                href={getViewHref(locale, "services")}
                onClick={() => setAnchor(null)}
                selected={onSite && view === "services"}
              >
                {dict.nav.services}
              </MenuItem>
              {dict.services.map((service) => (
                <MenuItem
                  key={service.id}
                  component={Link}
                  href={getViewHref(locale, service.id)}
                  onClick={() => setAnchor(null)}
                  selected={onSite && view === service.id}
                >
                  {service.title}
                </MenuItem>
              ))}
            </Menu>
            {links.slice(1).map((item) => (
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
            <LanguageSwitch locale={locale} label={dict.nav.language} />
            <CallButton label={callLabel} />
          </Stack>

          <Box sx={{ display: { xs: "flex", lg: "none" }, alignItems: "center", gap: 0.75 }}>
            <ThemeToggle lightLabel={dict.nav.themeLight} darkLabel={dict.nav.themeDark} />
            <LanguageSwitch locale={locale} label={dict.nav.language} />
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
      </Container>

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
            <Button
              component={Link}
              href={getViewHref(locale, "services")}
              onClick={() => setOpen(false)}
              aria-current={onSite && view === "services" ? "page" : undefined}
              sx={{ justifyContent: "flex-start", ...navButtonSx(onSite && view === "services") }}
            >
              {dict.nav.services}
            </Button>
            {dict.services.map((service) => (
              <Button
                key={service.id}
                component={Link}
                href={getViewHref(locale, service.id)}
                onClick={() => setOpen(false)}
                aria-current={onSite && view === service.id ? "page" : undefined}
                sx={{
                  justifyContent: "flex-start",
                  pl: 3,
                  ...navButtonSx(onSite && view === service.id),
                }}
              >
                {service.title}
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
