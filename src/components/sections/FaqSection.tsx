"use client";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import type { FaqItem } from "@/modular/types";
import { PageContainer } from "@/components/ui/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FaqSectionProps {
  title?: string;
  lead?: string;
  items: FaqItem[];
}

export function FaqSection({ title, lead, items }: FaqSectionProps) {
  const [expanded, setExpanded] = useState<string | false>(false);

  return (
    <PageContainer sx={{ py: { xs: 4, md: 6 } }}>
      {title ? <SectionHeading title={title} lead={lead} /> : null}
      <Box
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: "20px",
          overflow: "hidden",
          bgcolor: "background.paper",
        }}
      >
        {items.map((item, index) => {
          const open = expanded === item.id;
          return (
            <Accordion
              key={item.id}
              disableGutters
              elevation={0}
              expanded={open}
              onChange={(_, next) => setExpanded(next ? item.id : false)}
              sx={{
                bgcolor: open ? "action.hover" : "background.paper",
                "&:before": { display: "none" },
                borderBottom: index === items.length - 1 ? "none" : "1px solid",
                borderColor: "divider",
              }}
            >
              <AccordionSummary
                expandIcon={
                  open ? (
                    <RemoveRoundedIcon sx={{ color: "primary.main" }} />
                  ) : (
                    <AddRoundedIcon sx={{ color: "primary.main" }} />
                  )
                }
                aria-controls={`${item.id}-content`}
                id={`${item.id}-header`}
                sx={{
                  px: { xs: 2, md: 2.5 },
                  minHeight: 64,
                  "& .MuiAccordionSummary-content": { my: 1.5, alignItems: "center", gap: 1.5 },
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "8px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: 13,
                    fontWeight: 800,
                    color: open ? "primary.contrastText" : "primary.main",
                    bgcolor: open ? "primary.main" : "action.selected",
                  }}
                >
                  {index + 1}
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: { xs: 16, md: 17 } }}>
                  {item.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails
                id={`${item.id}-content`}
                sx={{ px: { xs: 2, md: 2.5 }, pb: 2.5, pt: 0 }}
              >
                <Typography color="text.secondary" sx={{ pl: { xs: 0, sm: 5.5 }, fontSize: 16, lineHeight: 1.6 }}>
                  {item.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Box>
    </PageContainer>
  );
}
