"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Database,
  Fingerprint,
  Flame,
  Globe,
  Lock,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  Workflow,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/data/site";
import type { KrongProject, ProjectIconKey } from "@/data/projects";
import type { ShowcaseLayoutInput } from "@/lib/validation";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<
  ProjectIconKey,
  React.ComponentType<{ className?: string }>
> = {
  fingerprint: Fingerprint,
  workflow: Workflow,
  lock: Lock,
  shield: ShieldCheck,
  terminal: Terminal,
  cpu: Cpu,
  globe: Globe,
  database: Database,
};

const SLIDE_ACCENTS = [
  {
    glow: "from-amber-200/45 via-amber-50/30 to-white dark:from-amber-500/20 dark:via-amber-950/15 dark:to-[#060912]",
    ring: "border-amber-500/35 shadow-[0_0_40px_-12px_rgba(245,158,11,0.3)] dark:border-amber-400/35 dark:shadow-[0_0_40px_-12px_rgba(245,158,11,0.45)]",
    iconText: "text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500 dark:bg-amber-400",
  },
  {
    glow: "from-sky-200/45 via-slate-50/40 to-white dark:from-sky-500/18 dark:via-slate-900/25 dark:to-[#060912]",
    ring: "border-sky-500/35 shadow-[0_0_40px_-12px_rgba(56,189,248,0.28)] dark:border-sky-400/35 dark:shadow-[0_0_40px_-12px_rgba(56,189,248,0.4)]",
    iconText: "text-sky-700 dark:text-sky-300",
    dot: "bg-sky-500 dark:bg-sky-400",
  },
  {
    glow: "from-emerald-200/45 via-slate-50/40 to-white dark:from-emerald-500/18 dark:via-slate-900/25 dark:to-[#060912]",
    ring: "border-emerald-500/35 shadow-[0_0_40px_-12px_rgba(52,211,153,0.28)] dark:border-emerald-400/35 dark:shadow-[0_0_40px_-12px_rgba(52,211,153,0.4)]",
    iconText: "text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500 dark:bg-emerald-400",
  },
  {
    glow: "from-amber-200/40 via-indigo-50/35 to-white dark:from-amber-400/18 dark:via-indigo-950/20 dark:to-[#060912]",
    ring: "border-amber-500/35 shadow-[0_0_40px_-12px_rgba(251,191,36,0.3)] dark:border-amber-300/35 dark:shadow-[0_0_40px_-12px_rgba(251,191,36,0.4)]",
    iconText: "text-amber-700 dark:text-amber-200",
    dot: "bg-amber-500 dark:bg-amber-300",
  },
];

function getStatusClasses(status: KrongProject["status"]) {
  if (status === "In Development") {
    return {
      dot: "bg-amber-500 animate-pulse dark:bg-amber-400",
      text: "text-amber-800 dark:text-amber-300",
      border: "border-amber-500/30 bg-amber-500/10 dark:border-amber-400/25",
    };
  }
  if (status === "Beta") {
    return {
      dot: "bg-sky-500 dark:bg-sky-400",
      text: "text-sky-800 dark:text-sky-300",
      border: "border-sky-500/30 bg-sky-500/10 dark:border-sky-400/25",
    };
  }
  return {
    dot: "bg-emerald-500 dark:bg-emerald-400",
    text: "text-emerald-800 dark:text-emerald-300",
    border: "border-emerald-500/30 bg-emerald-500/10 dark:border-emerald-400/25",
  };
}

export function ProjectsDeckShowcase({
  projects,
  allProjects,
  layout,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  preview = false,
}: {
  projects: KrongProject[];
  allProjects: KrongProject[];
  layout: ShowcaseLayoutInput;
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  preview?: boolean;
}) {
  const [slideIndex, setSlideIndex] = React.useState(0);

  const filterTags = React.useMemo(() => {
    const tags = Array.from(new Set(allProjects.map((p) => p.filterTag)));
    return ["All", ...tags];
  }, [allProjects]);

  const deckProjects = projects.length > 0 ? projects : allProjects;
  const safeIndex =
    deckProjects.length > 0 ? slideIndex % deckProjects.length : 0;
  const activeProject = deckProjects[safeIndex] ?? allProjects[0];

  // Always show a DIFFERENT project in the "Up Next" card when multiple exist
  const nextIndex =
    deckProjects.length > 1 ? (safeIndex + 1) % deckProjects.length : 0;
  const nextProject = deckProjects[nextIndex] ?? activeProject;

  // Featured/highlight project for the right-side spotlight visual
  const accent = SLIDE_ACCENTS[safeIndex % SLIDE_ACCENTS.length];
  const isCompact = layout.cardStyle === "compact";

  const handlePrev = () => {
    if (deckProjects.length <= 1) return;
    setSlideIndex(
      (prev) => (prev - 1 + deckProjects.length) % deckProjects.length
    );
  };

  const handleNext = () => {
    if (deckProjects.length <= 1) return;
    setSlideIndex((prev) => (prev + 1) % deckProjects.length);
  };

  const handleReset = () => {
    onFilterChange("All");
    onSearchChange("");
    setSlideIndex(0);
  };

  const ActiveIcon = activeProject
    ? ICON_MAP[activeProject.icon] ?? ShieldCheck
    : ShieldCheck;
  const NextIcon = nextProject
    ? ICON_MAP[nextProject.icon] ?? ShieldCheck
    : ShieldCheck;

  const activeStatus = activeProject
    ? getStatusClasses(activeProject.status)
    : getStatusClasses("Active");

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[26px] border border-slate-200/90 bg-slate-100/85 shadow-xl shadow-slate-900/5 backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#060911]/95 dark:shadow-[0_32px_90px_-34px_rgba(0,0,0,0.9)]",
        isCompact ? "p-3 sm:p-3.5" : "p-3.5 sm:p-5"
      )}
    >
      {/* Subtle architectural dot-grid + restrained amber glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:20px_20px] opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-64 w-64 rounded-full bg-amber-500/[0.08] blur-[100px]"
      />

      {/* ── ROW 1: Balanced Top Pill Bar (Brand | Search | Actions) ── */}
      <div className="relative z-10 flex flex-wrap items-center gap-2.5 lg:flex-nowrap">
        <div className="inline-flex h-10 shrink-0 items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0C1220]/90 pl-3.5 pr-4 text-xs font-semibold tracking-wide text-slate-800 dark:text-slate-100">
          <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)]" />
          <span>Showcase Deck</span>
        </div>

        {/* Always-present search pill so the top bar never has an empty void */}
        <div className="order-3 flex h-10 w-full items-center rounded-full border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0C1220]/90 pl-4 pr-1 transition-colors focus-within:border-amber-400/45 sm:order-none sm:flex-1 lg:max-w-md">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setSlideIndex(0);
            }}
            placeholder="Search projects, stack, tags..."
            aria-label="Filter projects in deck"
            className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">
            <Search className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href={siteConfig.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0C1220]/90 px-4 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-amber-500/45 hover:text-amber-700 dark:hover:border-amber-400/35 dark:hover:text-amber-300"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <span className="inline-flex h-10 items-center rounded-full border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0C1220]/90 px-3.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
            <span className="mr-1 font-semibold text-amber-700 dark:text-amber-300">
              {deckProjects.length}
            </span>
            {deckProjects.length === 1 ? "tool" : "tools"}
          </span>
        </div>
      </div>

      {/* ── ROW 2: Filter Reset Circle + Category Pills ── */}
      {layout.showFilters && (
        <div className="relative z-10 mt-3 flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            title="Reset filters & search"
            aria-label="Reset showcase filters"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0C1220]/90 text-slate-600 dark:text-slate-400 transition-colors hover:border-amber-400/40 hover:text-amber-300 cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </button>

          <div
            role="tablist"
            aria-label="Filter deck projects by category"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filterTags.map((tag) => {
              const selected = activeFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    onFilterChange(tag);
                    setSlideIndex(0);
                  }}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-all cursor-pointer",
                    selected
                      ? "border-amber-500/50 bg-amber-500/15 text-amber-800 shadow-sm dark:border-amber-400/50 dark:text-amber-200 dark:shadow-[0_0_20px_-8px_rgba(245,158,11,0.75)]"
                      : "border-slate-200 bg-white/90 dark:border-white/[0.08] dark:bg-[#0C1220]/80 text-slate-600 dark:text-slate-400 hover:border-white/20 hover:text-slate-800 dark:text-slate-100"
                  )}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── ROW 3: Signature 3-Column Bento Grid ── */}
      <div
        className={cn(
          "relative z-10 mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-12",
          preview ? "lg:min-h-[430px]" : "lg:min-h-[480px]"
        )}
      >
        {/* ╔══════════════════════════════════════════╗
            ║ LEFT: Active Project Carousel Card       ║
            ╚══════════════════════════════════════════╝ */}
        <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#090D18] p-3.5 lg:col-span-4 lg:min-h-0">
          {/* Subtle project-matched gradient glow */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 bg-gradient-to-b transition-colors duration-700",
              accent.glow
            )}
          />

          <div className="relative z-10 flex flex-1 flex-col">
            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: 14, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -14, scale: 0.98 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between rounded-[18px] border border-slate-200/90 bg-white/80 dark:border-white/[0.11] dark:bg-[#0C1220]/75 p-5 backdrop-blur-xl"
                >
                  {/* Card Top: Index + Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        {String(safeIndex + 1).padStart(2, "0")}
                        <span className="ml-1 text-xs font-normal text-slate-900 dark:text-slate-500">
                          /{String(deckProjects.length).padStart(2, "0")}
                        </span>
                      </p>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                        {activeProject.filterTag}
                      </p>
                    </div>

                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium",
                        activeStatus.border,
                        activeStatus.text
                      )}
                    >
                      <span
                        className={cn("h-1.5 w-1.5 rounded-full", activeStatus.dot)}
                      />
                      {activeProject.status}
                    </span>
                  </div>

                  {/* Card Center: Emblem + Name + Tagline */}
                  <div className="my-5 flex flex-col items-center text-center">
                    <div
                      className={cn(
                        "flex h-20 w-20 items-center justify-center rounded-[22px] border bg-white/95 dark:bg-[#080C16]/90 transition-all",
                        accent.ring
                      )}
                    >
                      <ActiveIcon className={cn("h-9 w-9", accent.iconText)} />
                    </div>

                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                      {activeProject.name}
                    </h3>
                    {activeProject.khmerName && (
                      <p className="mt-0.5 text-xs font-medium text-amber-700 dark:text-amber-300/85">
                        {activeProject.khmerName}
                      </p>
                    )}
                    <p className="mt-2 max-w-[230px] text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {activeProject.tagline}
                    </p>
                  </div>

                  {/* Card Bottom: License + Primary Launch Circle */}
                  <div className="flex items-center justify-between gap-2 border-t border-slate-200/80 dark:border-white/[0.07] pt-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-900 dark:text-slate-500">
                        MIT License
                      </span>
                    </div>
                    <a
                      href={activeProject.websiteUrl ?? activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${activeProject.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-[#070B14] shadow-[0_8px_24px_-8px_rgba(251,191,36,0.75)] transition-transform hover:scale-105 hover:bg-amber-300"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Carousel Nav Pill */}
          <div className="relative z-10 mt-3 flex items-center justify-between rounded-full border border-slate-200 bg-white/90 dark:border-white/[0.09] dark:bg-[#070B14]/85 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={handlePrev}
              disabled={deckProjects.length <= 1}
              aria-label="Previous project"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300 disabled:opacity-35 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-center gap-1.5 px-2">
              {deckProjects.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSlideIndex(i)}
                  aria-label={`Go to ${p.name}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all cursor-pointer",
                    i === safeIndex
                      ? "w-6 bg-amber-400"
                      : "w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-white/20 dark:hover:bg-white/40"
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              disabled={deckProjects.length <= 1}
              aria-label="Next project"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white transition-transform hover:scale-105 hover:bg-amber-500 hover:text-slate-950 dark:bg-slate-100 dark:text-[#070B14] dark:hover:bg-amber-300 disabled:opacity-35 cursor-pointer"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* ╔══════════════════════════════════════════╗
            ║ MIDDLE: Active Deep-Dive + Up Next Card  ║
            ╚══════════════════════════════════════════╝ */}
        <div className="flex flex-col gap-3.5 lg:col-span-5">
          {/* Top Card: Active Project Deep-Dive (proper 2-column layout, zero text overlap!) */}
          <div className="flex flex-1 flex-col justify-between rounded-[22px] border border-slate-200/90 bg-gradient-to-br from-amber-50/40 via-white to-slate-50 dark:border-white/[0.09] dark:from-[#0F172A]/90 dark:via-[#0B1120]/95 dark:to-[#070B14] p-5 sm:p-6">
            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.div
                  key={`detail-${activeProject.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                        <Flame className="h-3.5 w-3.5" />
                        Spotlight
                      </span>
                      <span className="font-mono text-[11px] text-slate-900 dark:text-slate-500">
                        {activeProject.category}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-[1.75rem]">
                      {activeProject.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-sm">
                      {activeProject.description}
                    </p>

                    {layout.showFeatures && activeProject.features.length > 0 && (
                      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {activeProject.features
                          .slice(0, Math.min(4, layout.maxFeatures))
                          .map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 dark:border-white/[0.06] dark:bg-white/[0.025] px-3 py-2 text-[11.5px] leading-snug text-slate-700 dark:text-slate-200"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                              <span>{feat}</span>
                            </li>
                          ))}
                      </ul>
                    )}
                  </div>

                  {/* Bottom Action Pills */}
                  <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 dark:border-white/[0.07] pt-4">
                    {activeProject.websiteUrl && (
                      <a
                        href={activeProject.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-amber-400 px-4 text-xs font-semibold text-[#070B14] transition-colors hover:bg-amber-300"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        <span>Visit Website</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 dark:border-white/12 dark:bg-white/[0.04] px-4 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-slate-300 hover:bg-slate-200/70 dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Source Code</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Card: "UP NEXT" Secondary Project Split Card (never duplicates left!) */}
          {nextProject && (
            <div className="grid grid-cols-1 gap-4 rounded-[22px] border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0B101D] p-5 sm:grid-cols-12 sm:items-center">
              <div className="sm:col-span-7">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300">
                  {deckProjects.length > 1 ? "Up Next" : "Featured"}
                </span>
                <h4 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-xl">
                  {nextProject.name}
                  {nextProject.khmerName && (
                    <span className="ml-2 text-xs font-medium text-amber-700 dark:text-amber-300/80">
                      ({nextProject.khmerName})
                    </span>
                  )}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                  {nextProject.tagline}
                </p>
              </div>

              <div className="relative flex min-h-[118px] flex-col items-center justify-between overflow-hidden rounded-[16px] border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100/80 dark:border-white/[0.08] dark:from-[#121B30] dark:via-[#0B1120] dark:to-[#070B14] p-3 sm:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(245,158,11,0.14),transparent_65%)]"
                />
                <div className="relative z-10 flex w-full items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {nextProject.filterTag}
                  </span>
                  <NextIcon className="h-5 w-5 text-amber-700 dark:text-amber-300" />
                </div>
                <div className="relative z-10 mt-4 flex w-full items-center justify-end gap-1.5">
                  {deckProjects.length > 1 && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex h-7 items-center rounded-full border border-white/12 bg-white/[0.05] px-2.5 text-[11px] font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300 cursor-pointer"
                    >
                      Focus
                    </button>
                  )}
                  <a
                    href={nextProject.websiteUrl ?? nextProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-7 items-center gap-1 rounded-full bg-slate-900 pl-3 pr-2 text-[11px] font-medium text-white shadow-sm transition-colors hover:bg-amber-500 hover:text-slate-950 dark:bg-white/10 dark:text-white dark:backdrop-blur-md dark:hover:bg-amber-400 dark:hover:text-[#070B14]"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ╔══════════════════════════════════════════╗
            ║ RIGHT: 3 Cohesive Glass Utility Cards    ║
            ╚══════════════════════════════════════════╝ */}
        <div className="flex flex-col gap-3.5 lg:col-span-3">
          {/* Top: Switch Project (clean dark icon circles, not random rainbow letters) */}
          <div className="rounded-[22px] border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0B101D] p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300">
                Switch Tool
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Cycle to next project"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 transition-colors hover:border-amber-400/40 hover:text-amber-300 cursor-pointer"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              {deckProjects.slice(0, 6).map((p, i) => {
                const Icon = ICON_MAP[p.icon] ?? ShieldCheck;
                const isSelected = i === safeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSlideIndex(i)}
                    title={p.name}
                    aria-label={`Select ${p.name}`}
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer",
                      isSelected
                        ? "border-amber-500/60 bg-amber-500/15 text-amber-700 shadow-sm dark:border-amber-400/70 dark:text-amber-300 dark:shadow-[0_0_16px_-6px_rgba(251,191,36,0.85)]"
                        : "border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 hover:border-white/25 hover:text-slate-800 dark:text-slate-100"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
            {activeProject && (
              <p className="mt-3 truncate text-[11px] text-slate-600 dark:text-slate-400">
                Viewing:{" "}
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {activeProject.name}
                </span>
              </p>
            )}
          </div>

          {/* Middle: Active Project Tech Stack + Real Repo Action */}
          <div className="flex flex-1 flex-col justify-between rounded-[22px] border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0B101D] p-4 sm:p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300">
                  Tech Stack
                </span>
                {activeProject && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${activeProject.name} on GitHub`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 transition-colors hover:border-amber-400/40 hover:text-amber-300"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {layout.showStack && activeProject && activeProject.stack.length > 0 ? (
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-100 dark:border-white/[0.09] dark:bg-white/[0.035] px-2.5 py-1 font-mono text-[10.5px] text-slate-700 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                  Open-source self-hosted stack under the MIT License.
                </p>
              )}
            </div>

            {activeProject && (
              <a
                href={activeProject.websiteUrl ?? activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-slate-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-amber-500 hover:text-slate-950 dark:bg-slate-100 dark:text-[#070B14] dark:hover:bg-amber-300"
              >
                <span>Open {activeProject.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Bottom: Stack Info with Sleek Dark Fanned Cards (matches KrongDevs palette) */}
          <div className="relative min-h-[132px] overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/95 dark:border-white/[0.09] dark:bg-[#0B101D] p-4 sm:p-5">
            <div className="relative z-10 flex items-start justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-700 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300">
                Deploy Ready
              </span>
              <a
                href={siteConfig.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KrongDevs GitHub Organization"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 transition-colors hover:border-amber-400/40 hover:text-amber-300"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <p className="relative z-10 mt-2.5 max-w-[140px] text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-400">
              Docker, k3s &amp; Helm ready. Zero vendor lock-in.
            </p>

            {/* Refined dark glass fanned cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-3 h-20 w-28"
            >
              <div className="absolute right-10 bottom-1 h-14 w-12 -rotate-18 rounded-xl border border-slate-200 bg-slate-100 shadow-md dark:border-white/10 dark:bg-[#111827] dark:shadow-lg" />
              <div className="absolute right-5 bottom-0 h-16 w-14 -rotate-6 rounded-xl border border-amber-500/25 bg-gradient-to-br from-slate-100 to-slate-200 shadow-lg dark:border-amber-400/25 dark:from-[#1E293B] dark:to-[#0F172A] dark:shadow-xl" />
              <div className="absolute right-0 -bottom-1 flex h-18 w-16 rotate-8 items-center justify-center rounded-xl border border-amber-500/45 bg-gradient-to-br from-amber-50 via-white to-slate-100 shadow-xl dark:border-amber-400/45 dark:from-[#162033] dark:via-[#0C1220] dark:to-[#070B14] dark:shadow-2xl">
                <ShieldCheck className="h-6 w-6 text-amber-600 dark:text-amber-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
