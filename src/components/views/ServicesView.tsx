"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import {
  flowerServiceIds,
  moreServiceIds,
  serviceGroupAnchors,
} from "@/lib/service-groups";
import { getViewHref } from "@/lib/view";

type ServiceFilter = "all" | "flowers" | "more";

function filterFromHash(hash: string): ServiceFilter {
  if (hash === serviceGroupAnchors.flowers) return "flowers";
  if (hash === serviceGroupAnchors.more) return "more";
  return "all";
}

export function ServicesView({ locale, dict }: PageViewProps) {
  const flowerServices = dict.services.filter((service) =>
    flowerServiceIds.includes(service.id),
  );
  const moreServices = dict.services.filter((service) =>
    moreServiceIds.includes(service.id),
  );
  const servicesHref = getViewHref(locale, "services");
  const [filter, setFilter] = useState<ServiceFilter>("all");

  useEffect(() => {
    const syncFromHash = () => {
      setFilter(filterFromHash(window.location.hash.replace("#", "")));
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  function applyFilter(next: ServiceFilter) {
    setFilter(next);
    const hash =
      next === "flowers"
        ? `#${serviceGroupAnchors.flowers}`
        : next === "more"
          ? `#${serviceGroupAnchors.more}`
          : "";
    window.history.replaceState(null, "", `${servicesHref}${hash}`);
  }

  const filters: { id: ServiceFilter; label: string }[] = [
    { id: "all", label: dict.servicesPage.filterAll },
    { id: "flowers", label: dict.home.flowersTitle },
    { id: "more", label: dict.home.moreTitle },
  ];

  return (
    <>
      <PageHero title={dict.servicesPage.title} lead={dict.servicesPage.lead} />
      <Breadcrumbs
        locale={locale}
        dict={dict}
        items={[{ label: dict.nav.services }]}
        trailing={
          <Box
            role="group"
            aria-label={dict.servicesPage.filterLabel}
            sx={{
              display: "flex",
              justifyContent: { xs: "flex-start", md: "flex-end" },
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {filters.map((item) => {
              const selected = filter === item.id;
              return (
                <Button
                  key={item.id}
                  type="button"
                  onClick={() => applyFilter(item.id)}
                  aria-pressed={selected}
                  sx={{
                    px: 1.75,
                    py: 0.85,
                    borderRadius: 999,
                    border: "1px solid",
                    borderColor: selected ? "primary.main" : "divider",
                    bgcolor: selected ? "action.hover" : "background.paper",
                    color: selected ? "primary.main" : "text.primary",
                    fontWeight: 700,
                    "&:hover": {
                      borderColor: "primary.main",
                      bgcolor: "action.hover",
                      color: "primary.main",
                    },
                  }}
                >
                  {item.label}
                </Button>
              );
            })}
          </Box>
        }
      />
      {filter !== "more" ? (
        <ServiceGrid
          locale={locale}
          id={serviceGroupAnchors.flowers}
          title={dict.home.flowersTitle}
          categoryLabel={dict.home.flowersTitle}
          services={flowerServices}
          moreLabel={dict.home.moreLabel}
          columns={2}
        />
      ) : null}
      {filter !== "flowers" ? (
        <ServiceGrid
          locale={locale}
          id={serviceGroupAnchors.more}
          title={dict.home.moreTitle}
          categoryLabel={dict.home.moreTitle}
          services={moreServices}
          moreLabel={dict.home.moreLabel}
          columns={2}
        />
      ) : null}
    </>
  );
}
