"use client";

import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { useColorMode } from "@/components/providers/ColorModeProvider";

interface ThemeToggleProps {
  lightLabel: string;
  darkLabel: string;
}

export function ThemeToggle({ lightLabel, darkLabel }: ThemeToggleProps) {
  const { mode, toggleMode } = useColorMode();
  const label = mode === "light" ? darkLabel : lightLabel;

  return (
    <Tooltip title={label}>
      <IconButton
        onClick={toggleMode}
        color="inherit"
        aria-label={label}
        aria-pressed={mode === "dark"}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          color: "primary.main",
        }}
      >
        {mode === "light" ? (
          <DarkModeRoundedIcon fontSize="small" />
        ) : (
          <LightModeRoundedIcon fontSize="small" />
        )}
      </IconButton>
    </Tooltip>
  );
}
