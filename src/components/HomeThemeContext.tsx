"use client";

import * as React from "react";
import { LayoutTemplate, Sparkles } from "lucide-react";
import {
  DEFAULT_HOME_THEME,
  HOME_THEME_COOKIE,
  HOME_THEME_STORAGE_KEY,
  type HomeTheme,
} from "@/lib/home-theme";
import { cn } from "@/lib/utils";

interface HomeThemeContextValue {
  theme: HomeTheme;
  setTheme: (next: HomeTheme) => void;
  toggleTheme: () => void;
}

const HomeThemeContext = React.createContext<HomeThemeContextValue>({
  theme: DEFAULT_HOME_THEME,
  setTheme: () => {},
  toggleTheme: () => {},
});

function persistTheme(theme: HomeTheme) {
  try {
    localStorage.setItem(HOME_THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage errors in private browsing
  }
  try {
    document.cookie = `${HOME_THEME_COOKIE}=${theme}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // ignore cookie errors
  }
}

function syncThemeUrlParam(theme: HomeTheme) {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("theme")) {
      url.searchParams.set("theme", theme);
      window.history.replaceState({}, "", url.toString());
    }
  } catch {
    // ignore URL errors
  }
}

export function HomeThemeProvider({
  initialTheme = DEFAULT_HOME_THEME,
  children,
}: {
  initialTheme?: HomeTheme;
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = React.useState<HomeTheme>(initialTheme);

  const setTheme = React.useCallback((next: HomeTheme) => {
    setThemeState(next);
    persistTheme(next);
    syncThemeUrlParam(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const toggleTheme = React.useCallback(() => {
    setThemeState((prev) => {
      const next: HomeTheme = prev === "classic" ? "framed" : "classic";
      persistTheme(next);
      syncThemeUrlParam(next);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return next;
    });
  }, []);

  // Sync cookie/localStorage when initialTheme came from SSR (?theme= param or cookie)
  React.useEffect(() => {
    persistTheme(initialTheme);
  }, [initialTheme]);

  // Keep document dataset in sync with active theme
  React.useEffect(() => {
    document.documentElement.dataset.homeTheme = theme;
  }, [theme]);

  const value = React.useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return (
    <HomeThemeContext.Provider value={value}>
      {children}
    </HomeThemeContext.Provider>
  );
}

export function useHomeTheme() {
  return React.useContext(HomeThemeContext);
}

export function HomeThemeToggle({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light" | "overlay" | "classic";
  className?: string;
}) {
  const { theme, setTheme } = useHomeTheme();
  const isClassicStyle = variant === "classic";

  return (
    <div
      role="group"
      aria-label="Switch home page theme"
      className={cn(
        "inline-flex items-center transition-colors",
        isClassicStyle
          ? "h-9 gap-1 rounded-lg border border-slate-200/90 bg-white/80 p-1 text-xs font-medium dark:border-white/10 dark:bg-white/[0.03]"
          : "gap-0.5 rounded-full border p-0.5 text-[11px] font-medium",
        !isClassicStyle &&
          (variant === "overlay"
            ? "border-white/15 bg-[#070B14]/65 backdrop-blur-md"
            : variant === "dark"
              ? "border-slate-200/90 bg-slate-100/90 dark:border-white/10 dark:bg-white/[0.04]"
              : "border-slate-200/90 bg-slate-100/90"),
        className
      )}
    >
      <button
        type="button"
        onClick={() => setTheme("classic")}
        aria-pressed={theme === "classic"}
        className={cn(
          "inline-flex items-center transition-all cursor-pointer",
          isClassicStyle
            ? "h-full gap-1.5 rounded-md px-2.5"
            : "gap-1 rounded-full px-2.5 py-1",
          theme === "classic"
            ? isClassicStyle
              ? "bg-amber-500/15 text-amber-800 shadow-sm ring-1 ring-amber-500/35 dark:bg-amber-400/15 dark:text-amber-300 dark:ring-amber-400/35"
              : variant === "overlay"
                ? "bg-amber-400/20 text-amber-300 shadow-sm ring-1 ring-amber-400/40"
                : variant === "dark"
                  ? "bg-amber-500/15 text-amber-800 shadow-sm ring-1 ring-amber-500/35 dark:bg-amber-400/20 dark:text-amber-300 dark:ring-amber-400/40"
                  : "bg-slate-900 text-white shadow-sm"
            : isClassicStyle
              ? "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              : variant === "overlay"
                ? "text-white/80 hover:text-white"
                : variant === "dark"
                  ? "text-slate-600 hover:text-slate-900 dark:text-white/75 dark:hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
        )}
      >
        <Sparkles className={isClassicStyle ? "h-3.5 w-3.5" : "h-3 w-3"} />
        <span>Classic</span>
      </button>
      <button
        type="button"
        onClick={() => setTheme("framed")}
        aria-pressed={theme === "framed"}
        className={cn(
          "inline-flex items-center transition-all cursor-pointer",
          isClassicStyle
            ? "h-full gap-1.5 rounded-md px-2.5"
            : "gap-1 rounded-full px-2.5 py-1",
          theme === "framed"
            ? isClassicStyle
              ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950"
              : variant === "light"
                ? "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200"
                : variant === "overlay"
                  ? "bg-white text-slate-950 shadow-sm"
                  : "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200 dark:ring-0"
            : isClassicStyle
              ? "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
              : variant === "overlay"
                ? "text-white/80 hover:text-white"
                : variant === "dark"
                  ? "text-slate-600 hover:text-slate-900 dark:text-white/75 dark:hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
        )}
      >
        <LayoutTemplate className={isClassicStyle ? "h-3.5 w-3.5" : "h-3 w-3"} />
        <span>Framed</span>
      </button>
    </div>
  );
}
