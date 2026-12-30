import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { CheckList } from "@/components/ui/CheckList";
import { PageContainer } from "@/components/ui/PageContainer";
import { business } from "@/lib/site";

export function CareersView({ locale, dict }: PageViewProps) {
  const sections = [
    { title: dict.careers.tasksTitle, items: dict.careers.tasks },
    { title: dict.careers.profileTitle, items: dict.careers.profile },
    { title: dict.careers.offerTitle, items: dict.careers.offer },
  ];

  return (
    <>
      <PageHero title={dict.careers.title} lead={dict.careers.lead} />
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.careers }]} />
      <PageContainer sx={{ py: { xs: 3, md: 4.5 } }}>
        <Card
          variant="outlined"
          sx={{
            borderRadius: "16px",
            borderColor: "divider",
            bgcolor: "background.paper",
            boxShadow: "none",
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            {sections.map((section) => (
              <Box key={section.title} sx={{ mb: 3.5 }}>
                <Typography variant="h5" component="h2" sx={{ mb: 1.75 }}>
                  {section.title}
                </Typography>
                <CheckList items={section.items} />
              </Box>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography sx={{ mb: 0, width: "100%" }}>{dict.careers.extra}</Typography>
          </CardContent>
          <CardActions sx={{ px: { xs: 3, md: 4 }, pb: { xs: 3, md: 4 }, pt: 0 }}>
            <Button
              variant="contained"
              href={`mailto:${business.email}?subject=${encodeURIComponent(dict.careers.title)}`}
            >
              {dict.careers.apply}
            </Button>
          </CardActions>
        </Card>
      </PageContainer>
    </>
  );
}
