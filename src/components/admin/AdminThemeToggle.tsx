"use client";

import * as React from "react";
import { LayoutGrid, Sparkles } from "lucide-react";
import type { AdminTheme } from "@/lib/admin-theme";
import { cn } from "@/lib/utils";

export function AdminThemeToggle({
  theme,
  onChange,
  variant = "dark",
  className,
}: {
  theme: AdminTheme;
  onChange: (next: AdminTheme) => void;
  variant?: "dark" | "studio";
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Switch admin dashboard theme"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border p-0.5 text-[11px] font-medium transition-colors",
        variant === "dark"
          ? "border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/[0.04]"
          : "border-black/10 bg-neutral-100",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onChange("classic")}
        aria-pressed={theme === "classic"}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all cursor-pointer",
          theme === "classic"
            ? variant === "dark"
              ? "bg-amber-500/15 text-amber-800 shadow-sm ring-1 ring-amber-500/35 dark:bg-amber-400/20 dark:text-amber-300 dark:ring-amber-400/40"
              : "bg-neutral-950 text-white shadow-sm"
            : variant === "dark"
              ? "text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white"
              : "text-neutral-600 hover:text-neutral-950"
        )}
      >
        <Sparkles className="h-3 w-3" />
        <span>Classic</span>
      </button>
      <button
        type="button"
        onClick={() => onChange("studio")}
        aria-pressed={theme === "studio"}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 transition-all cursor-pointer",
          theme === "studio"
            ? variant === "studio"
              ? "bg-neutral-950 text-white shadow-sm"
              : "bg-white text-neutral-950 shadow-sm ring-1 ring-slate-200 dark:ring-0"
            : variant === "dark"
              ? "text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white"
              : "text-neutral-600 hover:text-neutral-950"
        )}
      >
        <LayoutGrid className="h-3 w-3" />
        <span>Studio</span>
      </button>
    </div>
  );
}
