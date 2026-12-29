import { createTheme, type PaletteMode } from "@mui/material/styles";

export interface ThemeFonts {
  sans: string;
  serif: string;
}

declare module "@mui/material/styles" {
  interface Palette {
    inverse: Palette["primary"];
    hero: {
      text: string;
      accent: string;
      overlay: string;
    };
  }
  interface PaletteOptions {
    inverse?: PaletteOptions["primary"];
    hero?: {
      text?: string;
      accent?: string;
      overlay?: string;
    };
  }
}

const defaultFonts: ThemeFonts = {
  sans: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
};

export function createAppTheme(
  mode: PaletteMode,
  fonts: ThemeFonts = defaultFonts,
) {
  const light = mode === "light";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: light ? "#7c3aed" : "#c4b5fd",
        dark: light ? "#5b21b6" : "#a78bfa",
        light: light ? "#c4b5fd" : "#ddd6fe",
        contrastText: light ? "#ffffff" : "#16121c",
      },
      secondary: {
        main: light ? "#e11d48" : "#fb7185",
        contrastText: "#ffffff",
      },
      background: {
        default: light ? "#f4f0f7" : "#0e0b12",
        paper: light ? "rgba(255,255,255,0.78)" : "rgba(24,18,30,0.78)",
      },
      text: {
        primary: light ? "#16121c" : "#f6f1f8",
        secondary: light ? "#5c5466" : "#b7adc0",
      },
      divider: light ? "rgba(22,18,28,0.08)" : "rgba(246,241,248,0.1)",
      inverse: {
        main: light ? "#16121c" : "#1a1422",
        contrastText: "#f6f1f8",
      },
      hero: {
        text: "#ffffff",
        accent: "#e9d5ff",
        overlay: "rgba(14,11,18,0.78)",
      },
    },
    typography: {
      fontFamily: `${fonts.sans}, "Segoe UI", sans-serif`,
      h1: {
        fontFamily: `${fonts.serif}, Georgia, serif`,
        fontWeight: 600,
        letterSpacing: "-0.03em",
        lineHeight: 1.05,
      },
      h2: {
        fontFamily: `${fonts.serif}, Georgia, serif`,
        fontWeight: 600,
        letterSpacing: "-0.03em",
        lineHeight: 1.08,
      },
      h3: {
        fontFamily: `${fonts.serif}, Georgia, serif`,
        fontWeight: 600,
        letterSpacing: "-0.02em",
      },
      h4: {
        fontFamily: `${fonts.serif}, Georgia, serif`,
        fontWeight: 600,
      },
      h5: {
        fontFamily: `${fonts.serif}, Georgia, serif`,
        fontWeight: 600,
      },
      h6: {
        fontFamily: `${fonts.serif}, Georgia, serif`,
        fontWeight: 600,
      },
      button: {
        textTransform: "none",
        fontWeight: 600,
        letterSpacing: "0.01em",
      },
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingInline: 22,
            paddingBlock: 10,
            boxShadow: "none",
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: "28px",
            boxShadow: "none",
            backgroundImage: "none",
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: "16px",
            backgroundColor: light
              ? "rgba(255,255,255,0.72)"
              : "rgba(14,11,18,0.55)",
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: "smooth",
          },
          "*, *::before, *::after": {
            boxSizing: "border-box",
          },
          body: {
            margin: 0,
            minHeight: "100%",
            maxWidth: "100vw",
            overflowX: "hidden",
            backgroundImage: light
              ? "radial-gradient(1200px 500px at 10% -10%, rgba(124,58,237,0.14), transparent 55%), radial-gradient(900px 400px at 100% 0%, rgba(225,29,72,0.08), transparent 50%)"
              : "radial-gradient(1200px 500px at 10% -10%, rgba(124,58,237,0.28), transparent 55%), radial-gradient(900px 400px at 100% 0%, rgba(225,29,72,0.16), transparent 50%)",
            backgroundAttachment: "fixed",
          },
          a: {
            color: "inherit",
          },
          img: {
            maxWidth: "100%",
          },
        },
      },
    },
  });
}
