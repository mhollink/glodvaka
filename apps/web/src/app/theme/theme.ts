import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#FFAD40",
      light: "#FFD085",
      dark: "#C87925",
      contrastText: "#151311",
    },
    secondary: {
      main: "#C98B68",
      light: "#E4B49A",
      dark: "#996247",
      contrastText: "#151311",
    },
    success: {
      main: "#89B88B",
    },
    warning: {
      main: "#E3C06A",
    },
    error: {
      main: "#DC7874",
    },
    info: {
      main: "#83B2D3",
    },
    background: {
      default: "#151311",
      paper: "#211E1B",
    },
    text: {
      primary: "#F1E8DC",
      secondary: "#B5A89A",
      disabled: "#80766C",
    },
    divider: "#403830",
    action: {
      hover: "rgba(255, 173, 64, 0.06)",
      selected: "rgba(255, 173, 64, 0.12)",
      focus: "rgba(255, 173, 64, 0.18)",
    },
  },

  shape: {
    borderRadius: 10,
  },

  typography: {
    fontFamily: [
      "system-ui",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "sans-serif",
    ].join(","),

    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 650,
    },
    h6: {
      fontWeight: 650,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  components: {
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },

    MuiAlert: {
      defaultProps: {
        variant: "outlined",
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },

    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 6,
          borderRadius: 6,
        },
        bar: {
          borderRadius: 6,
        },
      },
    },
  },
});
