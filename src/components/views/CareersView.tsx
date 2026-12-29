import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { PageViewProps } from "@/modular/types";
import { Breadcrumbs } from "@/components/sections/Breadcrumbs";
import { PageHero } from "@/components/sections/PageHero";
import { Surface } from "@/components/ui/Surface";
import { business } from "@/lib/site";

export function CareersView({ locale, dict }: PageViewProps) {
  return (
    <>
      <Breadcrumbs locale={locale} dict={dict} items={[{ label: dict.nav.careers }]} />
      <PageHero
        title={dict.careers.title}
        lead={dict.careers.lead}
        image="/images/shop.jpg"
        imageAlt={dict.careers.title}
      />
      <Container maxWidth="md" sx={{ py: { xs: 5, md: 8 } }}>
        <Section title={dict.careers.tasksTitle} items={dict.careers.tasks} />
        <Section title={dict.careers.profileTitle} items={dict.careers.profile} />
        <Section title={dict.careers.offerTitle} items={dict.careers.offer} />
        <Surface>
          <Typography sx={{ mb: 3 }}>{dict.careers.extra}</Typography>
          <Button
            variant="contained"
            href={`mailto:${business.email}?subject=${encodeURIComponent(dict.careers.title)}`}
          >
            {dict.careers.apply}
          </Button>
        </Surface>
      </Container>
    </>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <Surface sx={{ mb: 2.5 }}>
      <Typography variant="h4" component="h2" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      <Box component="ul" sx={{ m: 0, pl: 0, listStyle: "none", display: "grid", gap: 1 }}>
        {items.map((item) => (
          <Box key={item} component="li" sx={{ px: 1.5, py: 1, borderRadius: "12px", bgcolor: "action.hover" }}>
            {item}
          </Box>
        ))}
      </Box>
    </Surface>
  );
}
