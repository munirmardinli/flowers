import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/lib/JsonLd";
import { faqJsonLd } from "@/lib/schema";

export function FaqView({ locale, dict }: PageViewProps) {
  return (
    <>
      <JsonLd data={faqJsonLd(dict)} />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.faq }]} />
      <PageHero title={dict.faqPage.title} lead={dict.faqPage.lead} />
      <FaqSection items={dict.faqs} />
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
