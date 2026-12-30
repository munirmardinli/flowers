import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { business } from "@/lib/site";

interface CallButtonProps {
  label: string;
  inverted?: boolean;
}

export function CallButton({ label, inverted = false }: CallButtonProps) {
  return (
    <Tooltip title={label}>
      <IconButton
        component="a"
        href={business.phoneHref}
        aria-label={label}
        sx={{
          width: 46,
          height: 46,
          color: inverted ? "inverse.main" : "primary.contrastText",
          bgcolor: inverted ? "hero.text" : "primary.main",
          border: "1px solid",
          borderColor: inverted ? "hero.text" : "primary.main",
          "&:hover": {
            bgcolor: inverted ? "logo.blush" : "primary.dark",
            borderColor: inverted ? "logo.blush" : "primary.dark",
          },
        }}
      >
        <PhoneRoundedIcon />
      </IconButton>
    </Tooltip>
  );
}
