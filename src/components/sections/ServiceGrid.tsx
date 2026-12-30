import Box from "@mui/material/Box";
import { PageContainer } from "@/components/ui/PageContainer";
import type { Locale, ServiceContent } from "@/modular/types";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ServiceGridProps {
  locale: Locale;
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  categoryLabel?: string;
  services: ServiceContent[];
  moreLabel: string;
  columns?: 2 | 3;
}

export function ServiceGrid({
  locale,
  id,
  eyebrow,
  title,
  lead,
  categoryLabel,
  services,
  moreLabel,
  columns = 3,
}: ServiceGridProps) {
  return (
    <PageContainer id={id} sx={{ py: { xs: 4, md: 6 }, scrollMarginTop: 148 }}>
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
            md: `repeat(${columns}, 1fr)`,
          },
        }}
      >
        {services.map((service) => (
          <Box key={service.id} sx={{ minWidth: 0 }}>
            <ServiceCard
              locale={locale}
              service={service}
              moreLabel={moreLabel}
              categoryLabel={categoryLabel}
            />
          </Box>
        ))}
      </Box>
    </PageContainer>
  );
}
