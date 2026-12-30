import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/lib/JsonLd";
import { faqJsonLd } from "@/lib/schema";

export function FaqView({ locale, dict }: PageViewProps) {
  return (
    <>
      <JsonLd data={faqJsonLd(dict)} />
      <PageHero title={dict.faqPage.title} lead={dict.faqPage.lead} />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.faq }]} />
      <FaqSection items={dict.faqs} />
    </>
  );
}
