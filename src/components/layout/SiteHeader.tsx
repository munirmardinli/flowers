"use client";

import MenuIcon from "@mui/icons-material/Menu";
import PhoneIcon from "@mui/icons-material/Phone";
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
import { useState } from "react";
import type { Dictionary, Locale, PageKey } from "@/modular/types";
import { useSite } from "@/components/providers/SiteProvider";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getViewHref } from "@/lib/view";
import { business } from "@/lib/site";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const { view } = useSite();
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);

  const links: { page: PageKey; label: string }[] = [
    { page: "home", label: dict.nav.home },
    { page: "about", label: dict.nav.about },
    { page: "faq", label: dict.nav.faq },
    { page: "news", label: dict.nav.news },
    { page: "careers", label: dict.nav.careers },
    { page: "contact", label: dict.nav.contact },
  ];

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
            ? "rgba(14,11,18,0.78)"
            : "rgba(244,240,247,0.78)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1.5, minHeight: { xs: 72, md: 84 } }}>
          <Box
            component={Link}
            href={getViewHref(locale, "home")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              textDecoration: "none",
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 54,
                borderRadius: "14px",
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <Image
                src="/images/logo.jpg"
                alt={dict.brand.name}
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
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center" }}
          >
            <Button
              component={Link}
              href={getViewHref(locale, "home")}
              color="inherit"
              sx={{ whiteSpace: "nowrap", fontWeight: view === "home" ? 700 : 500 }}
            >
              {dict.nav.home}
            </Button>
            <Button
              color="inherit"
              onClick={(event) => setAnchor(event.currentTarget)}
              aria-haspopup="menu"
              sx={{
                fontWeight:
                  view === "services" || dict.services.some((service) => service.id === view)
                    ? 700
                    : 500,
              }}
            >
              {dict.nav.services}
            </Button>
            <Menu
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
              }}
            >
              <MenuItem
                component={Link}
                href={getViewHref(locale, "services")}
                onClick={() => setAnchor(null)}
              >
                {dict.nav.services}
              </MenuItem>
              {dict.services.map((service) => (
                <MenuItem
                  key={service.id}
                  component={Link}
                  href={getViewHref(locale, service.id)}
                  onClick={() => setAnchor(null)}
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
                sx={{
                  fontWeight: view === item.page ? 700 : 500,
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Button>
            ))}
            <ThemeToggle lightLabel={dict.nav.themeLight} darkLabel={dict.nav.themeDark} />
            <LanguageSwitch locale={locale} label={dict.nav.language} />
            <Button
              component="a"
              href={business.phoneHref}
              variant="contained"
              startIcon={<PhoneIcon />}
            >
              {dict.nav.call}
            </Button>
          </Stack>

          <Box sx={{ display: { xs: "flex", lg: "none" }, alignItems: "center", gap: 0.75 }}>
            <ThemeToggle lightLabel={dict.nav.themeLight} darkLabel={dict.nav.themeDark} />
            <LanguageSwitch locale={locale} label={dict.nav.language} />
            <IconButton
              aria-label={dict.nav.menu}
              onClick={() => setOpen(true)}
              color="inherit"
              sx={{ border: "1px solid", borderColor: "divider" }}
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
        <Box sx={{ width: 320, p: 3 }} role="navigation">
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
                sx={{ justifyContent: "flex-start" }}
              >
                {item.label}
              </Button>
            ))}
            <Button
              component={Link}
              href={getViewHref(locale, "services")}
              onClick={() => setOpen(false)}
              sx={{ justifyContent: "flex-start" }}
            >
              {dict.nav.services}
            </Button>
            {dict.services.map((service) => (
              <Button
                key={service.id}
                component={Link}
                href={getViewHref(locale, service.id)}
                onClick={() => setOpen(false)}
                sx={{ justifyContent: "flex-start", pl: 3 }}
              >
                {service.title}
              </Button>
            ))}
            <Button
              component="a"
              href={business.phoneHref}
              variant="contained"
              startIcon={<PhoneIcon />}
            >
              {business.phoneDisplay}
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </AppBar>
  );
}
