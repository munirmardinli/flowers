import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
import type { Locale, ServiceContent } from "@/modular/types";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ServiceGridProps {
  locale: Locale;
  eyebrow?: string;
  title?: string;
  lead?: string;
  services: ServiceContent[];
  moreLabel: string;
  featured?: boolean;
}

export function ServiceGrid({
  locale,
  eyebrow,
  title,
  lead,
  services,
  moreLabel,
  featured = false,
}: ServiceGridProps) {
  return (
    <PageContainer sx={{ py: { xs: 6, md: 9 } }}>
      {title ? (
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} />
      ) : null}
      <Box
        sx={{
          display: "grid",
          gap: 2.5,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "1fr 1fr",
            md: featured ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
          },
        }}
      >
        {services.map((service) => {
          const isFeatured = featured && service.id === services[0]?.id;
          return (
            <Box
              key={service.id}
              sx={{
                minWidth: 0,
                gridColumn: {
                  xs: "auto",
                  sm: isFeatured ? "1 / -1" : "auto",
                  md: featured && isFeatured ? "1 / -1" : "auto",
                },
              }}
            >
              <ServiceCard
                locale={locale}
                service={service}
                moreLabel={moreLabel}
                featured={isFeatured}
              />
            </Box>
          );
        })}
      </Box>
    </PageContainer>
  );
}
