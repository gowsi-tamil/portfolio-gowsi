"use client";

import { useEffect, useState } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { HeroUIProvider } from "@heroui/react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material/styles";

function MuiBridge({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = !mounted || resolvedTheme !== "light";
  const theme = createTheme({
    palette: { mode: dark ? "dark" : "light", primary: { main: "#7c5cff" } },
    shape: { borderRadius: 14 },
    typography: { fontFamily: "var(--font-inter), system-ui, sans-serif" },
  });
  return <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <HeroUIProvider>
          <MuiBridge>{children}</MuiBridge>
        </HeroUIProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
