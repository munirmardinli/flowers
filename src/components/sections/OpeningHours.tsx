import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Dictionary } from "@/modular/types";
import { openingHours } from "@/lib/site";

interface OpeningHoursProps {
  dict: Dictionary;
  inverted?: boolean;
}

export function OpeningHours({ dict, inverted = false }: OpeningHoursProps) {
  return (
    <Box>
      <Typography
        sx={{ fontWeight: 700, mb: 1, color: inverted ? "inherit" : "text.primary" }}
      >
        {dict.hours.title}
      </Typography>
      <Stack spacing={0.5}>
        {openingHours.map((entry) => (
          <Stack
            key={entry.dayKey}
            direction="row"
            sx={{ justifyContent: "space-between", gap: 2 }}
          >
            <Typography variant="body2">{dict.hours.days[entry.dayKey]}</Typography>
            <Typography variant="body2">
              {entry.open && entry.close
                ? `${entry.open} – ${entry.close}`
                : dict.hours.closed}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
