import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Dictionary, Locale, ServiceViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/sections/PageHero";
import { CheckList } from "@/components/ui/CheckList";
import { NavLink } from "@/components/ui/NavLink";
import { PageContainer } from "@/components/ui/PageContainer";
import { JsonLd } from "@/lib/JsonLd";
import { serviceBreadcrumbs, serviceJsonLd } from "@/lib/schema";
import { serviceIcons } from "@/lib/service-icons";
import {
  getServiceGroup,
  serviceGroupAnchors,
} from "@/lib/service-groups";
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

  const related = dict.services.filter((item) => item.id !== service.id);
  const group = getServiceGroup(service.id);
  const categoryLabel =
    group === "more" ? dict.home.moreTitle : dict.home.flowersTitle;
  const servicesHref = `${getViewHref(locale, "services")}#${serviceGroupAnchors[group]}`;

  return (
    <>
      <JsonLd data={serviceJsonLd(locale, service)} />
      <JsonLd data={serviceBreadcrumbs(locale, dict, service)} />
      <PageHero
        eyebrow={categoryLabel}
        title={service.title}
        lead={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
      />
      <Breadcrumbs
        locale={locale}
        dict={dict}
        items={[
          { label: dict.nav.services, href: getViewHref(locale, "services") },
          { label: categoryLabel, href: servicesHref },
          { label: service.title },
        ]}
      />
      <PageContainer sx={{ py: { xs: 3.5, md: 5.5 } }}>
        <Box
          sx={{
            display: "grid",
            gap: { xs: 4, md: 6 },
            gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.45fr) minmax(240px, 0.7fr)" },
            alignItems: "start",
          }}
        >
          <Box>
            {service.sections.map((section, index) => (
              <Box
                key={section.heading}
                sx={{
                  pb: index === service.sections.length - 1 ? 0 : { xs: 4, md: 5 },
                  mb: index === service.sections.length - 1 ? 0 : { xs: 4, md: 5 },
                  borderBottom:
                    index === service.sections.length - 1 ? "none" : "1px solid",
                  borderColor: "divider",
                }}
              >
                <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
                  {section.heading}
                </Typography>
                {section.paragraphs.map((paragraph) => (
                  <Typography
                    key={paragraph}
                    color="text.secondary"
                    sx={{ mb: 2, fontSize: 18, lineHeight: 1.75, maxWidth: 680 }}
                  >
                    {paragraph}
                  </Typography>
                ))}
                {section.bullets ? <CheckList items={section.bullets} /> : null}
              </Box>
            ))}
          </Box>

          <Box
            component="aside"
            aria-label={dict.servicesPage.relatedTitle}
            sx={{
              position: { md: "sticky" },
              top: { md: 148 },
              pt: { md: 0.5 },
            }}
          >
            <Typography
              sx={{
                mb: 2,
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontSize: 12,
              }}
            >
              {dict.servicesPage.relatedTitle}
            </Typography>
            <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
              {related.map((item) => {
                const Icon = serviceIcons[item.id];
                return (
                  <Box
                    key={item.id}
                    component="li"
                    sx={{
                      borderBottom: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <NavLink
                      href={getViewHref(locale, item.id)}
                      underline="none"
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.25,
                        py: 1.35,
                        color: "text.primary",
                        borderRadius: "8px",
                        "&:hover": {
                          color: "primary.main",
                          bgcolor: "action.hover",
                        },
                      }}
                    >
                      <Box
                        aria-hidden
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "10px",
                          display: "grid",
                          placeItems: "center",
                          color: "primary.main",
                          bgcolor: "action.hover",
                          flexShrink: 0,
                        }}
                      >
                        <Icon sx={{ fontSize: 18 }} />
                      </Box>
                      <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
                    </NavLink>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>
      </PageContainer>
      <CtaBanner locale={locale} dict={dict} />
    </>
  );
}
