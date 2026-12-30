import { PageContainer } from "@/components/ui/PageContainer";
import Typography from "@mui/material/Typography";
import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { Surface } from "@/components/ui/Surface";

export function NewsView({ locale, dict }: PageViewProps) {
  return (
    <>
      <PageHero title={dict.newsPage.title} lead={dict.newsPage.lead} />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.news }]} />
      <PageContainer sx={{ py: { xs: 5, md: 7 } }}>
        {dict.news.map((item) => (
          <Surface key={item.id} sx={{ mb: 2 }}>
            <Typography variant="overline" color="primary">
              {item.date}
            </Typography>
            <Typography variant="h4" component="h2" sx={{ mb: 1 }}>
              {item.title}
            </Typography>
            {item.body.map((line) => (
              <Typography key={line} sx={{ mb: 0.5 }}>
                {line}
              </Typography>
            ))}
          </Surface>
        ))}
      </PageContainer>
    </>
  );
}
