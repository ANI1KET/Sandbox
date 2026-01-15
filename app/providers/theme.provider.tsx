// "use client";

// import * as React from "react";
// import { ThemeProvider as NextThemesProvider } from "next-themes";

// export function ThemeProvider({
//   children,
//   ...props
// }: React.ComponentProps<typeof NextThemesProvider>) {
//   return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
// }

"use client";

import {
  useTheme as useNextTheme,
  ThemeProvider as NextThemesProvider,
} from "next-themes";
import { createContext, useContext, useEffect, useState, useMemo } from "react";

import { themes } from "@/configs/theme.config";

type ThemeProviderProps = {
  defaultTheme?: string;
  children: React.ReactNode;
};

type ThemeProviderState = {
  theme: string;
  themes: typeof themes;
  setTheme: (theme: string) => void;
};

const ThemeProviderContext = createContext<ThemeProviderState>({
  theme: "green",
  themes: themes,
  setTheme: () => null,
});

const ThemeWrapper = ({
  children,
  defaultTheme = "green",
}: ThemeProviderProps) => {
  const { resolvedTheme: mode } = useNextTheme();
  const [theme, setTheme] = useState<string>(defaultTheme);

  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.remove(...themes.map((theme) => theme.name));
    root.classList.add(theme);

    const selectedTheme = themes.find((t) => t.name === theme);

    if (selectedTheme) {
      const vars =
        mode === "dark"
          ? selectedTheme.cssVars.dark
          : selectedTheme.cssVars.light;
      Object.entries(vars).forEach(([key, value]) => {
        root.style.setProperty(key, value);
      });
    }
  }, [theme, mode]);

  const contextValue = useMemo(
    () => ({
      theme,
      themes,
      setTheme,
    }),
    [theme, setTheme]
  );

  return (
    <ThemeProviderContext.Provider value={contextValue}>
      {children}
    </ThemeProviderContext.Provider>
  );
};

export function ThemeProvider({
  children,
  defaultTheme = "green",
  ...props
}: Readonly<ThemeProviderProps>) {
  return (
    <NextThemesProvider
      enableSystem
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
      {...props}
    >
      <ThemeWrapper defaultTheme={defaultTheme}>{children}</ThemeWrapper>
    </NextThemesProvider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider");

  return context;
};
