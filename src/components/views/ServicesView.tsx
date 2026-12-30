import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { ServiceGroupNav } from "@/components/sections/ServiceGroupNav";
import {
  flowerServiceIds,
  moreServiceIds,
  serviceGroupAnchors,
} from "@/lib/service-groups";
import { getViewHref } from "@/lib/view";

export function ServicesView({ locale, dict }: PageViewProps) {
  const flowerServices = dict.services.filter((service) =>
    flowerServiceIds.includes(service.id),
  );
  const moreServices = dict.services.filter((service) =>
    moreServiceIds.includes(service.id),
  );
  const servicesHref = getViewHref(locale, "services");

  return (
    <>
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.services }]} />
      <PageHero title={dict.servicesPage.title} lead={dict.servicesPage.lead} />
      <ServiceGroupNav
        items={[
          {
            id: serviceGroupAnchors.flowers,
            href: `${servicesHref}#${serviceGroupAnchors.flowers}`,
            label: dict.home.flowersTitle,
          },
          {
            id: serviceGroupAnchors.more,
            href: `${servicesHref}#${serviceGroupAnchors.more}`,
            label: dict.home.moreTitle,
          },
        ]}
      />
      <ServiceGrid
        locale={locale}
        id={serviceGroupAnchors.flowers}
        eyebrow={dict.nav.services}
        title={dict.home.flowersTitle}
        categoryLabel={dict.home.flowersTitle}
        services={flowerServices}
        moreLabel={dict.home.moreLabel}
        columns={2}
      />
      <ServiceGrid
        locale={locale}
        id={serviceGroupAnchors.more}
        title={dict.home.moreTitle}
        categoryLabel={dict.home.moreTitle}
        services={moreServices}
        moreLabel={dict.home.moreLabel}
      />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
