"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import {
  COLOR_MODE_COOKIE,
  COLOR_MODE_STORAGE_KEY,
  DEFAULT_COLOR_MODE,
  type ColorMode,
} from "@/lib/color-mode";
import { cn } from "@/lib/utils";

interface ColorModeContextValue {
  colorMode: ColorMode;
  setColorMode: (next: ColorMode) => void;
  toggleColorMode: () => void;
  mounted: boolean;
}

const ColorModeContext = React.createContext<ColorModeContextValue>({
  colorMode: DEFAULT_COLOR_MODE,
  setColorMode: () => {},
  toggleColorMode: () => {},
  mounted: false,
});

function applyColorModeToDocument(mode: ColorMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.classList.toggle("light", mode === "light");
  root.dataset.colorMode = mode;
  root.style.colorScheme = mode;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", mode === "dark" ? "#070B14" : "#F8FAFC");
  }
}

function persistColorMode(mode: ColorMode) {
  try {
    localStorage.setItem(COLOR_MODE_STORAGE_KEY, mode);
  } catch {
    // ignore storage errors in private browsing
  }
  try {
    document.cookie = `${COLOR_MODE_COOKIE}=${mode}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // ignore cookie errors
  }
}

function readClientColorMode(): ColorMode {
  if (typeof document === "undefined") return DEFAULT_COLOR_MODE;
  try {
    const stored = localStorage.getItem(COLOR_MODE_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // ignore storage errors in private browsing
  }
  const fromCookie = document.cookie.match(
    new RegExp(`(?:^|; )${COLOR_MODE_COOKIE}=(light|dark)`)
  )?.[1];
  if (fromCookie === "light" || fromCookie === "dark") return fromCookie;
  const fromDataset = document.documentElement.dataset.colorMode;
  if (fromDataset === "light" || fromDataset === "dark") return fromDataset;
  return DEFAULT_COLOR_MODE;
}

const listeners = new Set<() => void>();

function emitColorModeChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeColorMode(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === COLOR_MODE_STORAGE_KEY && (e.newValue === "light" || e.newValue === "dark")) {
      applyColorModeToDocument(e.newValue);
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const emptySubscribe = () => () => {};

export function ColorModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const colorMode = React.useSyncExternalStore(
    subscribeColorMode,
    readClientColorMode,
    () => DEFAULT_COLOR_MODE
  );
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  React.useEffect(() => {
    const mode = readClientColorMode();
    applyColorModeToDocument(mode);
    persistColorMode(mode);
  }, []);

  const setColorMode = React.useCallback((next: ColorMode) => {
    applyColorModeToDocument(next);
    persistColorMode(next);
    emitColorModeChange();
  }, []);

  const toggleColorMode = React.useCallback(() => {
    const current = readClientColorMode();
    const next: ColorMode = current === "dark" ? "light" : "dark";
    applyColorModeToDocument(next);
    persistColorMode(next);
    emitColorModeChange();
  }, []);

  const value = React.useMemo(
    () => ({ colorMode, setColorMode, toggleColorMode, mounted }),
    [colorMode, setColorMode, toggleColorMode, mounted]
  );

  return (
    <ColorModeContext.Provider value={value}>
      {children}
    </ColorModeContext.Provider>
  );
}

export function useColorMode() {
  return React.useContext(ColorModeContext);
}

export function ColorModeToggle({
  variant = "icon",
  className,
}: {
  variant?: "icon" | "segmented";
  className?: string;
}) {
  const { colorMode, setColorMode, toggleColorMode, mounted } = useColorMode();
  const isDark = !mounted || colorMode === "dark";

  if (variant === "segmented") {
    return (
      <div
        role="group"
        aria-label="Switch color mode"
        className={cn(
          "inline-flex items-center gap-0.5 rounded-full border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-medium transition-colors dark:border-white/10 dark:bg-white/[0.04]",
          className
        )}
      >
        <button
          type="button"
          onClick={() => setColorMode("light")}
          aria-pressed={mounted && colorMode === "light"}
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-all cursor-pointer",
            mounted && colorMode === "light"
              ? "bg-white text-amber-700 shadow-sm ring-1 ring-slate-200"
              : "text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white"
          )}
        >
          <Sun className="h-3 w-3" />
          <span>Light</span>
        </button>
        <button
          type="button"
          onClick={() => setColorMode("dark")}
          aria-pressed={isDark}
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-all cursor-pointer",
            isDark
              ? "bg-amber-400/20 text-amber-300 shadow-sm ring-1 ring-amber-400/40"
              : "text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white"
          )}
        >
          <Moon className="h-3 w-3" />
          <span>Dark</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        toggleColorMode();
        e.currentTarget.blur();
      }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-slate-200/90 bg-white/80 text-slate-700 transition-all outline-none focus:outline-none focus-visible:outline-none hover:border-amber-500/45 hover:bg-amber-50 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-amber-400/35 dark:hover:bg-amber-500/10 dark:hover:text-amber-300 cursor-pointer",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5" />
      ) : (
        <Moon className="h-3.5 w-3.5" />
      )}
    </button>
  );
}
