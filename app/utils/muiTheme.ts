import { createTheme, ThemeOptions } from "@mui/material/styles";

export const createAppTheme = (darkMode: boolean) => {
  const themeOptions: ThemeOptions = {
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#6366f1",
        light: "#818cf8",
        dark: "#4f46e5",
      },
      secondary: {
        main: "#ec4899",
        light: "#f472b6",
        dark: "#db2777",
      },
      background: {
        default: darkMode ? "#0a0e27" : "#f5f7fa",
        paper: darkMode ? "#1e293b" : "#ffffff",
      },
      text: {
        primary: darkMode ? "#e2e8f0" : "#1e293b",
        secondary: darkMode ? "#94a3b8" : "#64748b",
      },
    },
    typography: {
      fontFamily:
        'var(--font-inter), Inter,  sans-serif',
      button: {
        textTransform: "none",
      },
    },
    shape: {
      borderRadius: 8,
    },
  };

  return createTheme(themeOptions);
};
