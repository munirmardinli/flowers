import Box from "@mui/material/Box";
import type { Dictionary } from "@/modular/types";

interface SkipLinksProps {
  dict: Dictionary;
}

const skipSx = {
  position: "absolute",
  left: 12,
  top: -48,
  zIndex: 2000,
  bgcolor: "background.paper",
  color: "text.primary",
  px: 1.5,
  py: 1,
  borderRadius: "8px",
  textDecoration: "none",
  "&:focus": {
    top: 12,
  },
} as const;

export function SkipLinks({ dict }: SkipLinksProps) {
  return (
    <>
      <Box component="a" href="#main" sx={skipSx}>
        {dict.nav.skipMain}
      </Box>
      <Box component="a" href="#navigation" sx={skipSx}>
        {dict.nav.skipNav}
      </Box>
      <Box component="a" href="#footer" sx={skipSx}>
        {dict.nav.skipFooter}
      </Box>
    </>
  );
}
