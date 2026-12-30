import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded";
import Box from "@mui/material/Box";
import MuiBreadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import type { Dictionary, Locale } from "@/modular/types";
import { PageContainer } from "@/components/ui/PageContainer";
import { NavLink } from "@/components/ui/NavLink";
import { getViewHref } from "@/lib/view";

interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  locale: Locale;
  dict: Dictionary;
  items: Crumb[];
  trailing?: ReactNode;
}

const crumbLinkSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.5,
  color: "primary.main",
  fontWeight: 600,
  fontSize: 14,
  textDecoration: "none",
  borderRadius: "8px",
  px: 0.5,
  py: 0.25,
  "&:hover": {
    bgcolor: "action.hover",
    textDecoration: "underline",
  },
} as const;

export function Breadcrumbs({ locale, dict, items, trailing }: BreadcrumbsProps) {
  return (
    <Box sx={{ pt: 1.5, pb: trailing ? 0.5 : 0 }}>
      <PageContainer>
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "stretch", md: "center" },
            justifyContent: "space-between",
            gap: 1.5,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
        <Box
          sx={{
            display: "inline-flex",
            maxWidth: "100%",
            px: 1.5,
            py: 1,
            borderRadius: "14px",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <MuiBreadcrumbs
            aria-label={dict.breadcrumbs.label}
            separator={<NavigateNextRoundedIcon fontSize="small" sx={{ color: "text.secondary" }} />}
            sx={{
              "& .MuiBreadcrumbs-ol": { flexWrap: "wrap", rowGap: 0.5 },
              "& .MuiBreadcrumbs-li": { display: "inline-flex", alignItems: "center" },
            }}
          >
            <NavLink href={getViewHref(locale, "home")} sx={crumbLinkSx}>
              <HomeRoundedIcon sx={{ fontSize: 18 }} />
              {dict.breadcrumbs.home}
            </NavLink>
            {items.map((item, index) => {
              const isLast = index === items.length - 1;
              if (item.href && !isLast) {
                return (
                  <NavLink key={item.label} href={item.href} sx={crumbLinkSx}>
                    {item.label}
                  </NavLink>
                );
              }
              return (
                <Typography
                  key={item.label}
                  aria-current="page"
                  sx={{
                    color: "text.primary",
                    fontWeight: 700,
                    fontSize: 14,
                    px: 0.5,
                  }}
                >
                  {item.label}
                </Typography>
              );
            })}
          </MuiBreadcrumbs>
        </Box>
        {trailing}
        </Box>
      </PageContainer>
    </Box>
  );
}
