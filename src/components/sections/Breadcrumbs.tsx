import MuiBreadcrumbs from "@mui/material/Breadcrumbs";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale } from "@/modular/types";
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
}

export function Breadcrumbs({ locale, dict, items }: BreadcrumbsProps) {
  return (
    <Container maxWidth="lg" sx={{ pt: 2 }}>
      <MuiBreadcrumbs aria-label="breadcrumb">
        <NavLink href={getViewHref(locale, "home")} underline="hover">
          {dict.breadcrumbs.home}
        </NavLink>
        {items.map((item) =>
          item.href ? (
            <NavLink key={item.label} href={item.href} underline="hover">
              {item.label}
            </NavLink>
          ) : (
            <Typography key={item.label} color="text.primary">
              {item.label}
            </Typography>
          ),
        )}
      </MuiBreadcrumbs>
    </Container>
  );
}
