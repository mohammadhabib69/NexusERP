"use client";

import { useEffect, useState } from "react";

interface Theme {
  background: string;
  foreground: string;
}

const themes: Record<string, Theme> = {
  light: {
    background: "248 248 250",
    foreground: "15 15 16",
  },
  dark: {
    background: "15 15 16",
    foreground: "249 249 249",
  },
};

function getThemeAttribute(): string {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light") return stored;
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
  return "light";
}

function applyTheme(theme: string) {
  const t = themes[theme] ?? themes.light;
  document.documentElement.style.setProperty("--background", t.background);
  document.documentElement.style.setProperty("--foreground", t.foreground);
}

export function ThemeScript() {
  // This renders a script tag that runs before React hydration
  // to prevent flash of wrong theme
  const script = `
    (function() {
      var theme = localStorage.getItem('theme');
      if (!theme) {
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      var t = theme === 'dark'
        ? { background: '15 15 16', foreground: '249 249 249' }
        : { background: '248 248 250', foreground: '15 15 16' };
      document.documentElement.style.setProperty('--background', t.background);
      document.documentElement.style.setProperty('--foreground', t.foreground);
    })();
  `;

  // Return a script element - this runs synchronously before React hydration
  // Using dangerouslySetInnerHTML to avoid React parsing issues
  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}

export function useThemeState() {
  const [theme, setThemeState] = useState<string>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    const initial = stored ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setThemeState(initial);
    applyTheme(initial);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      const stored = localStorage.getItem("theme");
      if (!stored) {
        const newTheme = e.matches ? "dark" : "light";
        setThemeState(newTheme);
        applyTheme(newTheme);
      }
    };
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const setTheme = (newTheme: string) => {
    setThemeState(newTheme);
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  };

  return { theme, setTheme, mounted };
}