import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface CheckListProps {
  items: string[];
}

export function CheckList({ items }: CheckListProps) {
  return (
    <Box
      component="ul"
      sx={{
        m: 0,
        p: 0,
        listStyle: "none",
        display: "grid",
        gap: 1.5,
      }}
    >
      {items.map((item) => (
        <Box
          key={item}
          component="li"
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: 1.5,
          }}
        >
          <Box
            aria-hidden
            sx={{
              mt: "2px",
              width: 26,
              height: 26,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
              bgcolor: "logo.blush",
              color: "logo.ink",
            }}
          >
            <CheckRoundedIcon sx={{ fontSize: 16 }} />
          </Box>
          <Typography sx={{ fontSize: 17, lineHeight: 1.55, color: "text.primary" }}>
            {item}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
