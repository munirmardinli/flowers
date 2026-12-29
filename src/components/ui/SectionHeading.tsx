import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Box sx={{ mb: { xs: 3, md: 4 }, textAlign: align, maxWidth: align === "center" ? 720 : 760, mx: align === "center" ? "auto" : 0 }}>
      {eyebrow ? (
        <Typography
          sx={{
            mb: 1,
            color: "primary.main",
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            fontSize: 12,
          }}
        >
          {eyebrow}
        </Typography>
      ) : null}
      <Typography variant="h3" component="h2">
        {title}
      </Typography>
      {lead ? (
        <Typography color="text.secondary" sx={{ mt: 1.5, fontSize: 18 }}>
          {lead}
        </Typography>
      ) : null}
    </Box>
  );
}
