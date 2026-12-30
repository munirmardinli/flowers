import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";

export function ServicesView({ locale, dict }: PageViewProps) {
  const flowerServices = dict.services.filter((service) =>
    ["wedding", "corporate", "hotel", "funeral", "birthday", "everyday"].includes(
      service.id,
    ),
  );
  const moreServices = dict.services.filter((service) =>
    ["chandelier", "decor"].includes(service.id),
  );

  return (
    <>
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.services }]} />
      <PageHero title={dict.servicesPage.title} lead={dict.servicesPage.lead} />
      <ServiceGrid
        locale={locale}
        eyebrow={dict.nav.services}
        title={dict.home.flowersTitle}
        services={flowerServices}
        moreLabel={dict.home.moreLabel}
        featured
      />
      <ServiceGrid
        locale={locale}
        title={dict.home.moreTitle}
        services={moreServices}
        moreLabel={dict.home.moreLabel}
      />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
