"use client";

import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import { useEffect } from "react";
import { PageContainer } from "@/components/ui/PageContainer";

interface ServiceGroupNavProps {
  items: { href: string; label: string; id: string }[];
}

export function ServiceGroupNav({ items }: ServiceGroupNavProps) {
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return (
    <PageContainer sx={{ pt: { xs: 3, md: 4 } }}>
      <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", rowGap: 1 }}>
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            underline="none"
            onClick={(event) => {
              event.preventDefault();
              window.history.replaceState(null, "", item.href);
              document.getElementById(item.id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              px: 1.75,
              py: 0.85,
              borderRadius: 999,
              border: "1px solid",
              borderColor: "divider",
              color: "text.primary",
              fontWeight: 700,
              "&:hover": {
                borderColor: "primary.main",
                bgcolor: "action.hover",
                color: "primary.main",
              },
            }}
          >
            <Box component="span">{item.label}</Box>
          </Link>
        ))}
      </Stack>
    </PageContainer>
  );
}
