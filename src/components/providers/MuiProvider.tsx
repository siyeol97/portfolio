"use client";

import theme from "@/modules/mui/theme";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

const colorSchemeConfig = {
  defaultMode: "system" as const,
  modeStorageKey: "portfolio-mui-mode",
  colorSchemeStorageKey: "portfolio-mui-color-scheme",
};

interface Props {
  children: ReactNode;
}

export default function MuiProvider({ children }: Props) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme} {...colorSchemeConfig}>
        <InitColorSchemeScript attribute="class" {...colorSchemeConfig} />
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
