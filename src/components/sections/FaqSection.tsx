import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import type { FaqItem } from "@/modular/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FaqSectionProps {
  title?: string;
  lead?: string;
  items: FaqItem[];
}

export function FaqSection({ title, lead, items }: FaqSectionProps) {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 9 } }}>
      {title ? <SectionHeading title={title} lead={lead} /> : null}
      {items.map((item) => (
        <Accordion
          key={item.id}
          disableGutters
          elevation={0}
          sx={{
            mb: 1.25,
            borderRadius: "18px !important",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
            backdropFilter: "blur(14px)",
            "&:before": { display: "none" },
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ fontWeight: 650 }}>{item.question}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary">{item.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Container>
  );
}
