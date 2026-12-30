import { PageContainer } from "@/components/ui/PageContainer";
import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { Surface } from "@/components/ui/Surface";

export function ContactView({ locale, dict }: PageViewProps) {
  return (
    <>
      <PageHero title={dict.contact.title} lead={dict.contact.lead} />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.contact }]} />
      <PageContainer sx={{ py: { xs: 3, md: 5 } }}>
        <Surface>
          <ContactForm copy={dict.form} />
        </Surface>
      </PageContainer>
    </>
  );
}
