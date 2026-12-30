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
import { PageContainer } from "@/components/ui/PageContainer";
import { business } from "@/lib/site";

export function CareersView({ locale, dict }: PageViewProps) {
  return (
    <>
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.careers }]} />
      <PageHero title={dict.careers.title} lead={dict.careers.lead} />
      <PageContainer sx={{ py: { xs: 4, md: 6 } }}>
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
            <JobSection title={dict.careers.tasksTitle} items={dict.careers.tasks} />
            <JobSection title={dict.careers.profileTitle} items={dict.careers.profile} />
            <JobSection title={dict.careers.offerTitle} items={dict.careers.offer} />

            <Divider sx={{ my: 3 }} />
            <Typography sx={{ mb: 0 }}>{dict.careers.extra}</Typography>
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

function JobSection({ title, items }: { title: string; items: string[] }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 1.25 }}>
        {title}
      </Typography>
      <Box component="ul" sx={{ m: 0, pl: 2.5, display: "grid", gap: 0.75 }}>
        {items.map((item) => (
          <Box key={item} component="li">
            <Typography>{item}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
