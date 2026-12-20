"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Cpu,
  Database,
  Fingerprint,
  Globe,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProjectsDeckShowcase } from "@/components/ProjectsDeckShowcase";
import { Badge } from "@/components/ui/badge";
import type { KrongProject, ProjectIconKey } from "@/data/projects";
import {
  DEFAULT_SHOWCASE_LAYOUT,
  type ShowcaseLayoutInput,
} from "@/lib/validation";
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

function ProjectIcon({ icon }: { icon: ProjectIconKey }) {
  const Icon = ICON_MAP[icon] ?? ShieldCheck;
  return <Icon className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
}

function StatusBadge({ status }: { status: KrongProject["status"] }) {
  const isDev = status === "In Development";
  const isBeta = status === "Beta";

  return (
    <Badge
      variant={isDev || isBeta ? "dev" : "success"}
      className="font-mono text-[11px] shrink-0"
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          isDev
            ? "bg-amber-400 animate-pulse"
            : isBeta
              ? "bg-sky-400"
              : "bg-emerald-400"
        )}
      />
      {status}
    </Badge>
  );
}

function ProjectActions({
  websiteUrl,
  githubUrl,
  compact = false,
  pill = false,
}: {
  websiteUrl?: string;
  githubUrl: string;
  compact?: boolean;
  pill?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", compact ? "" : "w-full")}>
      {websiteUrl && (
        <a
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex h-9 items-center justify-center gap-1.5 border border-amber-500/35 bg-amber-500/12 text-xs font-semibold text-amber-800 transition-all hover:border-amber-500/60 hover:bg-amber-500/20 dark:border-amber-400/35 dark:text-amber-300 dark:hover:border-amber-400/60",
            pill ? "rounded-full px-4" : "rounded-lg px-3.5",
            !compact && "flex-1"
          )}
        >
          <Globe className="h-3.5 w-3.5" />
          <span>Visit Website</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex h-9 items-center justify-center gap-1.5 border border-slate-200 bg-white text-xs font-medium text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/25 dark:hover:bg-white/[0.08]",
          pill ? "rounded-full px-4" : "rounded-lg px-3.5",
          !compact && (websiteUrl ? "shrink-0" : "flex-1")
        )}
      >
        <GitHubIcon className="h-3.5 w-3.5" />
        <span>GitHub</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-slate-600 dark:text-slate-400" />
      </a>
    </div>
  );
}

function getGridClass(
  count: number,
  columns: ShowcaseLayoutInput["gridColumns"]
): string {
  if (columns === "1") return "grid-cols-1";
  if (columns === "2") return "grid-cols-1 md:grid-cols-2";
  if (columns === "3") return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  if (count <= 1) return "grid-cols-1";
  if (count === 2 || count === 4) return "grid-cols-1 md:grid-cols-2";
  return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
}

export function ProjectsBentoGrid({
  projects,
  layout = DEFAULT_SHOWCASE_LAYOUT,
  preview = false,
  wide = false,
}: {
  projects: KrongProject[];
  layout?: ShowcaseLayoutInput;
  preview?: boolean;
  /** Expand container width to match the full-screen Framed theme */
  wide?: boolean;
}) {
  const [activeFilter, setActiveFilter] = React.useState<string>("All");
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [spotlightId, setSpotlightId] = React.useState<string | null>(null);

  const filterCategories = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      counts.set(p.filterTag, (counts.get(p.filterTag) ?? 0) + 1);
    }
    return [
      { label: "All", count: projects.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, [projects]);

  const showSearchInput = layout.showSearch || projects.length >= 6;
  const effectiveFilter = layout.showFilters ? activeFilter : "All";

  const filteredProjects = React.useMemo(() => {
    const q = showSearchInput ? searchQuery.trim().toLowerCase() : "";
    return projects.filter((p) => {
      const matchesFilter =
        effectiveFilter === "All" || p.filterTag === effectiveFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [projects, effectiveFilter, searchQuery, showSearchInput]);

  const canShowFeatured =
    layout.layoutMode === "bento" &&
    layout.showFeaturedBanner &&
    effectiveFilter === "All" &&
    !(showSearchInput && searchQuery.trim());

  const featuredProject = canShowFeatured
    ? filteredProjects.find((p) => p.featured)
    : undefined;

  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  const isCompact = layout.cardStyle === "compact";
  const isListMode = layout.layoutMode === "list";
  const isSpotlightMode = layout.layoutMode === "spotlight";
  const isMagazineMode = layout.layoutMode === "magazine";
  const isTimelineMode = layout.layoutMode === "timeline";
  const isDeckMode = layout.layoutMode === "deck";
  const activeSpotlightProject =
    filteredProjects.find((p) => p.id === spotlightId) ??
    filteredProjects[0] ??
    null;

  return (
    <section
      id={preview ? undefined : "projects"}
      className={cn(
        "relative",
        preview ? "py-2" : "py-16 sm:py-24 scroll-mt-20"
      )}
    >
      <div
        className={cn(
          "mx-auto",
          preview
            ? "w-full"
            : wide
              ? "w-full max-w-[1600px] px-4 sm:px-6 lg:px-8"
              : "max-w-6xl px-4 sm:px-6 lg:px-8"
        )}
      >
        {/* Section Header + Filter Bar */}
        <motion.div
          initial={preview ? false : { opacity: 0, y: 12 }}
          whileInView={preview ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400">
              {wide ? "01 · Open-Source Showcase" : "Open-Source Showcase"}
            </p>
            <h2
              className={cn(
                "mt-2 font-bold tracking-tight text-slate-900 dark:text-slate-50",
                preview ? "text-xl sm:text-2xl" : "text-2xl sm:text-4xl"
              )}
            >
              Projects by KrongDevs
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Explore our open-source infrastructure tools—each project ships with its
              own dedicated website and repository.
            </p>
          </div>

          {/* Dynamic Category Filter Pills + optional Search (Deck renders its own inline bar) */}
          {!isDeckMode && (
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            {showSearchInput && (
              <div className="relative shrink-0">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects..."
                  aria-label="Filter open-source projects"
                  className={cn(
                    "h-9 w-full border border-slate-200/90 pl-9 pr-3.5 text-xs text-slate-900 placeholder:text-slate-400 transition-colors focus:border-amber-500/50 focus:outline-none dark:border-white/10 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-amber-400/50 sm:w-44",
                    wide
                      ? "h-10 rounded-full bg-white/90 shadow-sm backdrop-blur-xl dark:bg-[#0A101F]/85 dark:shadow-none"
                      : "rounded-lg bg-white/80 dark:bg-white/[0.03]"
                  )}
                />
              </div>
            )}

            {layout.showFilters && (
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className={cn(
                  "inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto border border-slate-200/90 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:border-white/10",
                  wide
                    ? "rounded-full bg-white/90 shadow-sm backdrop-blur-xl dark:bg-[#0A101F]/85 dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
                    : "h-9 rounded-lg bg-white/80 dark:bg-white/[0.03]"
                )}
              >
                {filterCategories.map((cat) => {
                  const selected = activeFilter === cat.label;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveFilter(cat.label)}
                      className={cn(
                        "relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium transition-colors cursor-pointer",
                        wide
                          ? "gap-2 rounded-full px-3.5 py-1.5"
                          : "h-full rounded-md px-2.5",
                        selected
                          ? "text-amber-800 dark:text-amber-300"
                          : wide
                            ? "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                            : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId={
                            preview
                              ? "project-filter-pill-preview"
                              : "project-filter-pill"
                          }
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className={cn(
                            "absolute inset-0 shadow-sm",
                            wide
                              ? "rounded-full border border-amber-500/40 bg-amber-500/15 dark:border-amber-400/40 dark:bg-amber-500/18 dark:shadow-[0_0_18px_-6px_rgba(245,158,11,0.75)]"
                              : "rounded-md bg-amber-500/15 ring-1 ring-amber-500/35 dark:bg-amber-400/15 dark:ring-amber-400/35"
                          )}
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                      <span
                        className={cn(
                          "relative z-10 inline-flex h-4.5 min-w-[18px] items-center justify-center px-1.5 font-mono text-[10px] font-semibold transition-colors",
                          wide ? "rounded-full" : "rounded",
                          selected
                            ? "bg-amber-500/20 text-amber-800 dark:bg-amber-400/25 dark:text-amber-200"
                            : "bg-slate-200/80 text-slate-600 dark:bg-white/[0.06] dark:text-slate-400"
                        )}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          )}
        </motion.div>

        {/* Featured Flagship Banner */}
        <AnimatePresence mode="popLayout">
          {featuredProject && (
            <motion.div
              key={`featured-${featuredProject.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-8"
            >
              <SpotlightCard className="bg-gradient-to-br from-amber-50/50 via-white to-slate-50/90 dark:from-[#0E172B]/95 dark:via-[#091020]/95 dark:to-[#070B14]/95">
                <article
                  className={cn(
                    "grid grid-cols-1 gap-6",
                    isCompact ? "p-5" : "p-6 sm:p-8",
                    layout.showFeatures ? "lg:grid-cols-12 lg:items-center lg:gap-8" : ""
                  )}
                >
                  {/* Left: Project Identity, Description & Links */}
                  <div
                    className={cn(
                      layout.showFeatures ? "lg:col-span-7" : "",
                      "flex flex-col justify-between"
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25">
                          <ProjectIcon icon={featuredProject.icon} />
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:text-amber-300">
                          <Sparkles className="h-3 w-3" />
                          Flagship
                        </span>
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                          {featuredProject.category}
                        </span>
                        <StatusBadge status={featuredProject.status} />
                      </div>

                      <div className={isCompact ? "mt-3.5" : "mt-5"}>
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
                            {featuredProject.name}
                          </h3>
                          {featuredProject.khmerName && (
                            <span className="text-base font-medium text-amber-700 dark:text-amber-300/90 leading-normal">
                              ({featuredProject.khmerName})
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                          {featuredProject.tagline}
                        </p>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-[15px]">
                        {featuredProject.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-slate-200/80 dark:border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
                      {layout.showStack && (
                        <div className="flex flex-wrap gap-1.5">
                          {featuredProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      <ProjectActions
                        websiteUrl={featuredProject.websiteUrl}
                        githubUrl={featuredProject.githubUrl}
                        compact
                        pill={wide}
                      />
                    </div>
                  </div>

                  {/* Right: Concise Feature Highlights Panel */}
                  {layout.showFeatures && featuredProject.features.length > 0 && (
                    <div className="lg:col-span-5 rounded-xl border border-slate-200/90 bg-slate-50/90 p-5 dark:border-white/[0.08] dark:bg-[#060A13]/85">
                      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.06] pb-3">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          Key Features
                        </span>
                        <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400/90">
                          {Math.min(featuredProject.features.length, layout.maxFeatures)}{" "}
                          highlights
                        </span>
                      </div>
                      <ul className="mt-4 space-y-3">
                        {featuredProject.features
                          .slice(0, layout.maxFeatures)
                          .map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm leading-snug text-slate-700 dark:text-slate-200"
                            >
                              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/20">
                                <Check className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </article>
              </SpotlightCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Remaining / Filtered Projects: Deck, Spotlight, Magazine, Timeline, List, or Adaptive Grid */}
        {isDeckMode ? (
          <div className="mt-8">
            <ProjectsDeckShowcase
              projects={filteredProjects}
              allProjects={projects}
              layout={layout}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              preview={preview}
            />
          </div>
        ) : gridProjects.length > 0 ? (
          isSpotlightMode && activeSpotlightProject ? (
            <div className={cn("space-y-4", featuredProject ? "mt-5" : "mt-8")}>
              {/* Interactive Project Switcher Pills */}
              <div className="flex flex-wrap gap-2">
                {filteredProjects.map((project) => {
                  const selected = project.id === activeSpotlightProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSpotlightId(project.id)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
                        selected
                          ? "border-amber-500/50 bg-amber-500/15 text-amber-800 shadow-sm dark:border-amber-400/50 dark:text-amber-200 dark:shadow-[0_0_20px_-8px_rgba(245,158,11,0.7)]"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
                      )}
                    >
                      <ProjectIcon icon={project.icon} />
                      <span>{project.name}</span>
                      {project.khmerName && (
                        <span className="text-[11px] text-amber-700 dark:text-amber-300/80">
                          ({project.khmerName})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Dramatic Focused Hero Card */}
              <SpotlightCard className="bg-gradient-to-br from-amber-50/50 via-white to-slate-50/90 dark:from-[#101A32]/95 dark:via-[#091020]/95 dark:to-[#060A13]/95">
                <article
                  className={cn(
                    "grid grid-cols-1 gap-6",
                    isCompact ? "p-5" : "p-6 sm:p-8",
                    layout.showFeatures && activeSpotlightProject.features.length > 0
                      ? "lg:grid-cols-12 lg:items-center lg:gap-8"
                      : ""
                  )}
                >
                  <div
                    className={cn(
                      layout.showFeatures && activeSpotlightProject.features.length > 0
                        ? "lg:col-span-7"
                        : "",
                      "flex flex-col justify-between"
                    )}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25">
                          <ProjectIcon icon={activeSpotlightProject.icon} />
                        </span>
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                          {activeSpotlightProject.category}
                        </span>
                        <StatusBadge status={activeSpotlightProject.status} />
                      </div>
                      <h3 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
                        {activeSpotlightProject.name}
                        {activeSpotlightProject.khmerName && (
                          <span className="ml-2.5 text-lg font-medium text-amber-700 dark:text-amber-300/90">
                            ({activeSpotlightProject.khmerName})
                          </span>
                        )}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                        {activeSpotlightProject.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-[15px]">
                        {activeSpotlightProject.description}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-col gap-4 border-t border-slate-200/80 dark:border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
                      {layout.showStack && (
                        <div className="flex flex-wrap gap-1.5">
                          {activeSpotlightProject.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                      <ProjectActions
                        websiteUrl={activeSpotlightProject.websiteUrl}
                        githubUrl={activeSpotlightProject.githubUrl}
                        compact
                        pill={wide}
                      />
                    </div>
                  </div>
                  {layout.showFeatures && activeSpotlightProject.features.length > 0 && (
                    <div className="lg:col-span-5 rounded-xl border border-slate-200/90 bg-slate-50/90 p-5 dark:border-white/[0.08] dark:bg-[#060A13]/85">
                      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.06] pb-3">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          Key Features
                        </span>
                        <span className="font-mono text-[11px] text-amber-700 dark:text-amber-400/90">
                          {Math.min(activeSpotlightProject.features.length, layout.maxFeatures)}{" "}
                          highlights
                        </span>
                      </div>
                      <ul className="mt-4 space-y-3">
                        {activeSpotlightProject.features
                          .slice(0, layout.maxFeatures)
                          .map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm leading-snug text-slate-700 dark:text-slate-200"
                            >
                              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/20">
                                <Check className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </article>
              </SpotlightCard>
            </div>
          ) : isMagazineMode ? (
            <div className={cn("space-y-5", featuredProject ? "mt-5" : "mt-8")}>
              {gridProjects.map((project, index) => {
                const reverse = index % 2 === 1;
                return (
                  <SpotlightCard key={project.id}>
                    <article
                      className={cn(
                        "grid grid-cols-1 gap-6",
                        isCompact ? "p-5" : "p-6 sm:p-8",
                        layout.showFeatures && project.features.length > 0
                          ? "lg:grid-cols-12 lg:items-center lg:gap-8"
                          : ""
                      )}
                    >
                      <div
                        className={cn(
                          layout.showFeatures && project.features.length > 0
                            ? "lg:col-span-7"
                            : "",
                          reverse && "lg:order-2"
                        )}
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25">
                            <ProjectIcon icon={project.icon} />
                          </span>
                          <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                            0{index + 1} · {project.category}
                          </span>
                          <StatusBadge status={project.status} />
                        </div>
                        <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                          {project.name}
                          {project.khmerName && (
                            <span className="ml-2 text-base font-medium text-amber-700 dark:text-amber-300/90">
                              ({project.khmerName})
                            </span>
                          )}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                          {project.tagline}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                          {project.description}
                        </p>
                        <div className="mt-5 flex flex-col gap-3 border-t border-slate-200/80 dark:border-white/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
                          {layout.showStack && (
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                          <ProjectActions
                            websiteUrl={project.websiteUrl}
                            githubUrl={project.githubUrl}
                            compact
                            pill={wide}
                          />
                        </div>
                      </div>
                      {layout.showFeatures && project.features.length > 0 && (
                        <div
                          className={cn(
                            "lg:col-span-5 rounded-xl border border-slate-200/90 bg-slate-50/90 p-5 dark:border-white/[0.08] dark:bg-[#060A13]/85",
                            reverse && "lg:order-1"
                          )}
                        >
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200/80 dark:border-white/[0.06] pb-2.5">
                            Highlights
                          </p>
                          <ul className="mt-3.5 space-y-2.5">
                            {project.features
                              .slice(0, layout.maxFeatures)
                              .map((feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                                >
                                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                  <span>{feature}</span>
                                </li>
                              ))}
                          </ul>
                        </div>
                      )}
                    </article>
                  </SpotlightCard>
                );
              })}
            </div>
          ) : isTimelineMode ? (
            <div className={cn("relative pl-7 sm:pl-9", featuredProject ? "mt-6" : "mt-9")}>
              {/* Vertical rail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-amber-500/60 via-slate-300 to-transparent dark:from-amber-400/60 dark:via-white/15"
              />
              <div className="space-y-5">
                {gridProjects.map((project) => {
                  const dotColor =
                    project.status === "In Development"
                      ? "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)]"
                      : project.status === "Beta"
                        ? "bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                        : "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.85)]";
                  return (
                    <div key={project.id} className="relative">
                      <span
                        className={cn(
                          "absolute -left-[22px] sm:-left-[26px] top-6 h-3 w-3 rounded-full ring-4 ring-slate-50 dark:ring-[#070B14]",
                          dotColor
                        )}
                      />
                      <SpotlightCard>
                        <article className={isCompact ? "p-4 sm:p-5" : "p-6"}>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25">
                                <ProjectIcon icon={project.icon} />
                              </span>
                              <div>
                                <div className="flex flex-wrap items-baseline gap-2">
                                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                                    {project.name}
                                  </h3>
                                  {project.khmerName && (
                                    <span className="text-sm text-amber-700 dark:text-amber-300/90">
                                      ({project.khmerName})
                                    </span>
                                  )}
                                </div>
                                <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                                  {project.category}
                                </p>
                              </div>
                            </div>
                            <StatusBadge status={project.status} />
                          </div>
                          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300/90">
                            <span className="font-medium text-amber-600 dark:text-amber-400">
                              {project.tagline}
                            </span>{" "}
                            — {project.description}
                          </p>
                          {layout.showFeatures && project.features.length > 0 && (
                            <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {project.features
                                .slice(0, layout.maxFeatures)
                                .map((feature) => (
                                  <li
                                    key={feature}
                                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                                  >
                                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                            </ul>
                          )}
                          <div className="mt-4 flex flex-col gap-3 border-t border-slate-200/80 dark:border-white/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
                            {layout.showStack && (
                              <div className="flex flex-wrap gap-1.5">
                                {project.stack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                            <ProjectActions
                              websiteUrl={project.websiteUrl}
                              githubUrl={project.githubUrl}
                              compact
                              pill={wide}
                            />
                          </div>
                        </article>
                      </SpotlightCard>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : isListMode ? (
            <div className={cn("space-y-4", featuredProject ? "mt-5" : "mt-8")}>
              {gridProjects.map((project) => (
                <SpotlightCard key={project.id}>
                  <article
                    className={cn(
                      "flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between",
                      isCompact ? "p-4" : "p-6"
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25">
                          <ProjectIcon icon={project.icon} />
                        </span>
                        <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                          {project.name}
                        </h3>
                        {project.khmerName && (
                          <span className="text-sm font-medium text-amber-700 dark:text-amber-300/90">
                            ({project.khmerName})
                          </span>
                        )}
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                          {project.category}
                        </span>
                        <StatusBadge status={project.status} />
                      </div>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300/90">
                        <span className="font-medium text-amber-600 dark:text-amber-400">
                          {project.tagline}
                        </span>{" "}
                        — {project.description}
                      </p>
                      {layout.showFeatures && project.features.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                          {project.features
                            .slice(0, layout.maxFeatures)
                            .map((feature) => (
                              <li
                                key={feature}
                                className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300"
                              >
                                <Check className="h-3 w-3 text-amber-600 dark:text-amber-400" />
                                <span>{feature}</span>
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex flex-col items-start gap-3 lg:items-end shrink-0">
                      {layout.showStack && (
                        <div className="flex flex-wrap gap-1.5 lg:justify-end">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                      <ProjectActions
                        websiteUrl={project.websiteUrl}
                        githubUrl={project.githubUrl}
                        compact
                        pill={wide}
                      />
                    </div>
                  </article>
                </SpotlightCard>
              ))}
            </div>
          ) : (
            <div
              className={cn(
                "grid gap-5",
                featuredProject ? "mt-5" : "mt-8",
                getGridClass(gridProjects.length, layout.gridColumns)
              )}
            >
              {gridProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full">
                    <article
                      className={cn(
                        "flex h-full flex-col",
                        isCompact ? "p-4 sm:p-5" : "p-6"
                      )}
                    >
                      {/* Top Row: Icon + Category + Status */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25">
                            <ProjectIcon icon={project.icon} />
                          </span>
                          <span className="truncate font-mono text-xs font-medium text-slate-600 dark:text-slate-400">
                            {project.category}
                          </span>
                        </div>
                        <StatusBadge status={project.status} />
                      </div>

                      {/* Title & Tagline */}
                      <div className={isCompact ? "mt-3.5" : "mt-5"}>
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                            {project.name}
                          </h3>
                          {project.khmerName && (
                            <span className="text-sm font-medium text-amber-700 dark:text-amber-300/90 leading-normal">
                              ({project.khmerName})
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-amber-700 dark:text-amber-400/95">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Description */}
                      <p
                        className={cn(
                          "mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90",
                          isCompact && "line-clamp-2"
                        )}
                      >
                        {project.description}
                      </p>

                      {/* Features */}
                      {layout.showFeatures && project.features.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-slate-200/80 dark:border-white/[0.06] pt-4">
                          {project.features
                            .slice(0, layout.maxFeatures)
                            .map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[13px]"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                <span>{feature}</span>
                              </li>
                            ))}
                        </ul>
                      )}

                      {/* Pinned Footer: Stack Row + Direct Action Links */}
                      <div className="mt-auto pt-5">
                        {layout.showStack && project.stack.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        <div
                          className={cn(
                            "border-t border-slate-200/80 dark:border-white/[0.08] pt-4",
                            layout.showStack && project.stack.length > 0 && "mt-4"
                          )}
                        >
                          <ProjectActions
                            websiteUrl={project.websiteUrl}
                            githubUrl={project.githubUrl}
                            pill={wide}
                          />
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          )
        ) : (
          !featuredProject && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center dark:border-white/10 dark:bg-white/[0.02]">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No matching projects found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("All");
                  setSearchQuery("");
                }}
                className="mt-3 text-xs font-medium text-amber-700 hover:underline cursor-pointer dark:text-amber-300"
              >
                Reset filters
              </button>
            </div>
          )
        )}
      </div>
    </section>
  );
}
