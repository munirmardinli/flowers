"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { useMemo, type ReactNode } from "react";
import { ColorModeProvider, useColorMode } from "@/components/providers/ColorModeProvider";
import { createAppTheme, type ThemeFonts } from "@/lib/theme";

interface ThemeRegistryProps {
  children: ReactNode;
  fonts: ThemeFonts;
}

function ThemedApp({
  children,
  fonts,
}: {
  children: ReactNode;
  fonts: ThemeFonts;
}) {
  const { mode } = useColorMode();
  const theme = useMemo(() => createAppTheme(mode, fonts), [mode, fonts]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}

export function ThemeRegistry({ children, fonts }: ThemeRegistryProps) {
  return (
    <AppRouterCacheProvider>
      <ColorModeProvider>
        <ThemedApp fonts={fonts}>{children}</ThemedApp>
      </ColorModeProvider>
    </AppRouterCacheProvider>
  );
}
