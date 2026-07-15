"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Theme = "night" | "day";

type ThemeContextValue = {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
  label: string;
  modeHint: string;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "atlas-theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("night");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Theme | null;
    const initial = saved === "day" || saved === "night" ? saved : "night";
    setThemeState(initial);
    document.documentElement.setAttribute("data-theme", initial);
    setReady(true);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.setAttribute("data-theme", t);
    window.localStorage.setItem(STORAGE_KEY, t);
  }, []);

  const toggle = useCallback(() => {
    setTheme(theme === "night" ? "day" : "night");
  }, [setTheme, theme]);

  const value = useMemo(
    () => ({
      theme,
      toggle,
      setTheme,
      label: theme === "night" ? "Ночь · фокус" : "День · план",
      modeHint:
        theme === "night"
          ? "Глубокая работа и концентрация"
          : "Обзор, план и спокойная навигация",
    }),
    [theme, toggle, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        style={{
          opacity: ready ? 1 : 0,
          transition: ready ? "opacity 0.2s ease" : "none",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
