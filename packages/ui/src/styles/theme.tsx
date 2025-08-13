import React, { createContext, useContext } from "react";

type Theme = { radius: number; spacing: number };
const ThemeCtx = createContext<Theme>({ radius: 8, spacing: 8 });

export function ThemeProvider({ children }: React.PropsWithChildren) {
  return <ThemeCtx.Provider value={{ radius: 8, spacing: 8 }}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  return useContext(ThemeCtx);
}
