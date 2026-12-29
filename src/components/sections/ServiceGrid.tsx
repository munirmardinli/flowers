import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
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
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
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
            md: featured ? "repeat(6, 1fr)" : "repeat(3, 1fr)",
          },
        }}
      >
        {services.map((service, index) => {
          const isFeatured = featured && index === 0;
          return (
            <Box
              key={service.id}
              sx={{
                minWidth: 0,
                gridColumn: {
                  xs: "auto",
                  sm: isFeatured ? "1 / -1" : "auto",
                  md: featured
                    ? isFeatured
                      ? "span 4"
                      : index === 1
                        ? "span 2"
                        : "span 2"
                    : "span 1",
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
    </Container>
  );
}
