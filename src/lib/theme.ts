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
    logo: {
      blush: string;
      ink: string;
    };
    footer: {
      bg: string;
      text: string;
      muted: string;
      border: string;
    };
  }
  interface PaletteOptions {
    inverse?: PaletteOptions["primary"];
    hero?: {
      text?: string;
      accent?: string;
      overlay?: string;
    };
    logo?: {
      blush?: string;
      ink?: string;
    };
    footer?: {
      bg?: string;
      text?: string;
      muted?: string;
      border?: string;
    };
  }
}

const defaultFonts: ThemeFonts = {
  sans: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
};

const logoBlush = "#E4B8C8";
const logoInk = "#1A1214";

export const themeColors = {
  light: "#F8F1F4",
  dark: "#140F12",
} as const;

export function createAppTheme(
  mode: PaletteMode,
  fonts: ThemeFonts = defaultFonts,
) {
  const light = mode === "light";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: light ? "#8E4A62" : logoBlush,
        dark: light ? "#6E354A" : "#C9899E",
        light: light ? logoBlush : "#F3D5DF",
        contrastText: light ? "#FFF8FA" : logoInk,
      },
      secondary: {
        main: light ? logoInk : logoBlush,
        contrastText: light ? "#FFF8FA" : logoInk,
      },
      background: {
        default: light ? themeColors.light : themeColors.dark,
        paper: light ? "rgba(255,248,250,0.86)" : "rgba(32,24,28,0.86)",
      },
      text: {
        primary: light ? logoInk : "#F8F1F4",
        secondary: light ? "#5C4A52" : "#D4BCC6",
      },
      divider: light ? "rgba(26,18,20,0.1)" : "rgba(228,184,200,0.16)",
      inverse: {
        main: light ? logoInk : "#21181C",
        contrastText: "#F8F1F4",
      },
      hero: {
        text: "#FFF8FA",
        accent: logoBlush,
        overlay: "rgba(20,15,18,0.78)",
      },
      logo: {
        blush: logoBlush,
        ink: logoInk,
      },
      footer: {
        bg: "#120D10",
        text: "#F8F1F4",
        muted: "rgba(248,241,244,0.78)",
        border: "rgba(228,184,200,0.18)",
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
            transition:
              "background-color 180ms ease, color 180ms ease, border-color 180ms ease, transform 180ms ease",
            "&:hover": {
              boxShadow: "none",
              transform: "translateY(-1px)",
            },
          },
          contained: {
            "&:hover": {
              backgroundColor: light ? "#6E354A" : "#F3D5DF",
            },
          },
          text: {
            "&:hover": {
              backgroundColor: light
                ? "rgba(228,184,200,0.38)"
                : "rgba(228,184,200,0.14)",
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            color: light ? logoInk : logoBlush,
            transition:
              "background-color 180ms ease, border-color 180ms ease, transform 180ms ease",
            "&:hover": {
              backgroundColor: light
                ? "rgba(228,184,200,0.45)"
                : "rgba(228,184,200,0.16)",
              borderColor: light ? "#8E4A62" : logoBlush,
              transform: "translateY(-1px)",
            },
          },
        },
      },
      MuiSvgIcon: {
        styleOverrides: {
          root: {
            color: "inherit",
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
      MuiContainer: {
        defaultProps: {
          maxWidth: "lg",
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiToolbar: {
        styleOverrides: {
          root: {
            gap: 12,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: "16px",
            backgroundColor: light
              ? "rgba(255,248,250,0.86)"
              : "rgba(20,15,18,0.55)",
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
              ? "radial-gradient(1200px 500px at 10% -10%, rgba(228,184,200,0.55), transparent 55%), radial-gradient(900px 400px at 100% 0%, rgba(26,18,20,0.06), transparent 50%)"
              : "radial-gradient(1200px 500px at 10% -10%, rgba(228,184,200,0.18), transparent 55%), radial-gradient(900px 400px at 100% 0%, rgba(228,184,200,0.08), transparent 50%)",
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
