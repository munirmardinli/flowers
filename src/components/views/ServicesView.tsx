import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";

export function ServicesView({ locale, dict }: PageViewProps) {
  return (
    <>
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.services }]} />
      <PageHero title={dict.servicesPage.title} lead={dict.servicesPage.lead} />
      <ServiceGrid
        locale={locale}
        services={dict.services}
        moreLabel={dict.home.moreLabel}
        featured
      />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
