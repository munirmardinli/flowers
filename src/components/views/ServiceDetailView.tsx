import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale, ServiceViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { Surface } from "@/components/ui/Surface";
import { JsonLd } from "@/lib/JsonLd";
import { serviceBreadcrumbs, serviceJsonLd } from "@/lib/schema";
import { getViewHref } from "@/lib/view";

interface ServiceDetailViewProps extends Omit<ServiceViewProps, "dict"> {
  dict: Dictionary;
  locale: Locale;
}

export function ServiceDetailView({
  locale,
  dict,
  serviceId,
}: ServiceDetailViewProps) {
  const service = dict.services.find((item) => item.id === serviceId);
  if (!service) return null;

  return (
    <>
      <JsonLd data={serviceJsonLd(locale, service)} />
      <JsonLd data={serviceBreadcrumbs(locale, dict, service)} />
      <Breadcrumbs
        locale={locale}
        dict={dict}
        items={[
          { label: dict.nav.services, href: getViewHref(locale, "services") },
          { label: service.title },
        ]}
      />
      <PageHero
        title={service.title}
        lead={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
      />
      <PageContainer sx={{ py: { xs: 5, md: 8 } }}>
        {service.sections.map((section) => (
          <Surface key={section.heading} sx={{ mb: 2.5 }}>
            <Typography variant="h4" component="h2" sx={{ mb: 1.5 }}>
              {section.heading}
            </Typography>
            {section.paragraphs.map((paragraph) => (
              <Typography key={paragraph} color="text.secondary" sx={{ mb: 1.5, fontSize: 18 }}>
                {paragraph}
              </Typography>
            ))}
            {section.bullets ? (
              <Box
                component="ul"
                sx={{
                  m: 0,
                  pl: 0,
                  listStyle: "none",
                  display: "grid",
                  gap: 1,
                }}
              >
                {section.bullets.map((bullet) => (
                  <Box
                    key={bullet}
                    component="li"
                    sx={{
                      px: 1.5,
                      py: 1,
                      borderRadius: "12px",
                      bgcolor: "action.hover",
                    }}
                  >
                    {bullet}
                  </Box>
                ))}
              </Box>
            ) : null}
          </Surface>
        ))}
      </PageContainer>
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
