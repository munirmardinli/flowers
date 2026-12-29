import Box, { type BoxProps } from "@mui/material/Box";

export function Surface({ sx, ...props }: BoxProps) {
  return (
    <Box
      {...props}
      sx={{
        p: { xs: 2.5, md: 3.5 },
        borderRadius: "28px",
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        backdropFilter: "blur(18px)",
        boxShadow: "0 24px 60px rgba(22, 18, 28, 0.08)",
        ...sx,
      }}
    />
  );
}
