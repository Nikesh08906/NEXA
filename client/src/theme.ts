import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7dd3fc",
    },
    secondary: {
      main: "#a78bfa",
    },
    background: {
      default: "#07111f",
      paper: "rgba(10, 18, 33, 0.78)",
    },
    text: {
      primary: "#edf4ff",
      secondary: "#9fb0c6",
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: ["Inter", "system-ui", "sans-serif"].join(","),
    h1: {
      fontWeight: 800,
    },
    h2: {
      fontWeight: 700,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
});

