"use client";

import * as React from "react";
import {
  Columns2,
  Columns3,
  Eye,
  GitCommitVertical,
  LayoutGrid,
  LayoutList,
  LayoutTemplate,
  List,
  Presentation,
  RotateCcw,
  Save,
  Sparkles,
  Square,
} from "lucide-react";
import { ProjectsBentoGrid } from "@/components/ProjectsBentoGrid";
import { Button } from "@/components/ui/button";
import { useAuthFetch } from "@angkorgate/nextjs";
import type { DynamicProject } from "@/lib/queries";
import {
  DEFAULT_SHOWCASE_LAYOUT,
  type ShowcaseLayoutInput,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#070B14]/70 dark:hover:border-white/20 cursor-pointer"
    >
      <div>
        <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{label}</p>
        <p className="text-xs text-slate-600 dark:text-slate-400">{description}</p>
      </div>
      <span
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 rounded-full border transition-colors",
          checked
            ? "border-amber-500/60 bg-amber-500/25 dark:border-amber-400/60 dark:bg-amber-500/30"
            : "border-slate-300 bg-slate-200 dark:border-white/15 dark:bg-white/[0.06]"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4.5 w-4.5 rounded-full transition-transform",
            checked
              ? "translate-x-5 bg-amber-500 dark:bg-amber-400"
              : "translate-x-0.5 bg-slate-500 dark:bg-slate-400"
          )}
        />
      </span>
    </button>
  );
}

export function LayoutDesigner({
  projects,
  initialLayout,
  onSaved,
}: {
  projects: DynamicProject[];
  initialLayout: ShowcaseLayoutInput;
  onSaved: (saved: ShowcaseLayoutInput) => void;
}) {
  const authFetch = useAuthFetch();
  const [draft, setDraft] = React.useState<ShowcaseLayoutInput>(initialLayout);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(initialLayout);

  const update = <K extends keyof ShowcaseLayoutInput>(
    key: K,
    value: ShowcaseLayoutInput[K]
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await authFetch("/api/layout", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error ?? "Failed to save layout.");
        return;
      }
      onSaved(json);
    } catch {
      setError("Network error while saving layout.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setDraft(DEFAULT_SHOWCASE_LAYOUT);
  };

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-[#070B14]/70">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
            Showcase Layout Designer
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Customize how your projects display on the homepage. Changes preview
            live below before saving to Neon PostgreSQL.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="h-9 gap-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Default
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleSave}
            disabled={saving || !isDirty}
            className="h-9 gap-1.5 text-xs"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : isDirty ? "Save Layout" : "Saved"}
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      {/* Controls Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Layout Mode, Columns & Density */}
        <div className="space-y-5 lg:col-span-6">
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Layout Mode
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                { id: "bento", label: "Bento", sub: "Flagship + grid", icon: Sparkles },
                { id: "grid", label: "Grid", sub: "Uniform cards", icon: LayoutGrid },
                { id: "list", label: "List", sub: "Horizontal rows", icon: List },
                { id: "spotlight", label: "Spotlight", sub: "Tabbed hero", icon: Presentation },
                { id: "magazine", label: "Magazine", sub: "Alternating rows", icon: LayoutList },
                { id: "timeline", label: "Timeline", sub: "Roadmap rail", icon: GitCommitVertical },
                { id: "deck", label: "Deck", sub: "Glass bento deck", icon: LayoutTemplate },
              ].map((option) => {
                const Icon = option.icon;
                const active = draft.layoutMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      update(
                        "layoutMode",
                        option.id as ShowcaseLayoutInput["layoutMode"]
                      )
                    }
                    className={cn(
                      "flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer",
                      active
                        ? "border-amber-500/50 bg-amber-500/15 text-amber-900 dark:border-amber-400/50 dark:text-amber-200"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#070B14]/70 dark:text-slate-300 dark:hover:border-white/25"
                    )}
                  >
                    <Icon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span className="mt-2 text-xs font-semibold">
                      {option.label}
                    </span>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400">
                      {option.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Grid Columns
            </p>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: "auto", label: "Auto", icon: Sparkles },
                { id: "1", label: "1 Col", icon: Square },
                { id: "2", label: "2 Col", icon: Columns2 },
                { id: "3", label: "3 Col", icon: Columns3 },
              ].map((col) => {
                const Icon = col.icon;
                const active = draft.gridColumns === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    disabled={draft.layoutMode !== "bento" && draft.layoutMode !== "grid"}
                    onClick={() =>
                      update(
                        "gridColumns",
                        col.id as ShowcaseLayoutInput["gridColumns"]
                      )
                    }
                    className={cn(
                      "flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-xs font-medium transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-40",
                      active
                        ? "border-amber-500/50 bg-amber-500/15 text-amber-900 dark:border-amber-400/50 dark:text-amber-200"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#070B14]/70 dark:text-slate-300 dark:hover:border-white/25"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{col.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Card Density
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(["detailed", "compact"] as const).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => update("cardStyle", style)}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-xs font-medium capitalize transition-all cursor-pointer",
                      draft.cardStyle === style
                        ? "border-amber-500/50 bg-amber-500/15 text-amber-900 dark:border-amber-400/50 dark:text-amber-200"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#070B14]/70 dark:text-slate-300 dark:hover:border-white/25"
                    )}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Max Key Features
                </p>
                <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                  {draft.maxFeatures}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                value={draft.maxFeatures}
                disabled={!draft.showFeatures}
                onChange={(e) => update("maxFeatures", Number(e.target.value))}
                className="w-full accent-amber-400 disabled:opacity-40"
              />
            </div>
          </div>
        </div>

        {/* Right: Element Visibility Toggles */}
        <div className="space-y-2.5 lg:col-span-6">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Display Elements
          </p>
          <ToggleRow
            label="Flagship Featured Banner"
            description="Show the wide split hero card for featured projects in Bento mode"
            checked={draft.showFeaturedBanner}
            onChange={(v) => update("showFeaturedBanner", v)}
          />
          <ToggleRow
            label="Category Filter Pills"
            description="Show All / Identity / CI/CD / Security filter tabs"
            checked={draft.showFilters}
            onChange={(v) => update("showFilters", v)}
          />
          <ToggleRow
            label="Always Show Search Bar"
            description="Keep the project search input visible regardless of project count"
            checked={draft.showSearch}
            onChange={(v) => update("showSearch", v)}
          />
          <ToggleRow
            label="Tech Stack Tags"
            description="Display technology pills on each project card"
            checked={draft.showStack}
            onChange={(v) => update("showStack", v)}
          />
          <ToggleRow
            label="Key Features Checklist"
            description="Show feature highlights panel and card checklists"
            checked={draft.showFeatures}
            onChange={(v) => update("showFeatures", v)}
          />
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div className="rounded-2xl border border-dashed border-amber-500/40 bg-slate-50 p-4 sm:p-6 dark:border-amber-400/30 dark:bg-[#050811]">
        <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/[0.08]">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-300">
            <Eye className="h-3.5 w-3.5" />
            <span>Live Preview</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            {draft.layoutMode} · {draft.gridColumns} col · {draft.cardStyle}
          </span>
        </div>

        <ProjectsBentoGrid projects={projects} layout={draft} preview />
      </div>
    </div>
  );
}
