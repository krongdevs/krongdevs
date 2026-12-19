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
import { Badge } from "@/components/ui/badge";
import {
  projects,
  type NokorProject,
  type ProjectIconKey,
} from "@/data/projects";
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
  return <Icon className="h-5 w-5 text-amber-400" />;
}

function StatusBadge({ status }: { status: NokorProject["status"] }) {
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
}: {
  websiteUrl?: string;
  githubUrl: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", compact ? "" : "w-full")}>
      {websiteUrl && (
        <a
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-500/12 px-3.5 text-xs font-semibold text-amber-300 transition-all hover:border-amber-400/60 hover:bg-amber-500/20",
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
          "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 text-xs font-medium text-slate-200 transition-all hover:border-white/25 hover:bg-white/[0.08]",
          !compact && (websiteUrl ? "shrink-0" : "flex-1")
        )}
      >
        <GitHubIcon className="h-3.5 w-3.5" />
        <span>GitHub</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
      </a>
    </div>
  );
}

function getAdaptiveGridClass(count: number): string {
  if (count <= 1) return "grid-cols-1";
  if (count === 2 || count === 4) return "grid-cols-1 md:grid-cols-2";
  return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
}

export function ProjectsBentoGrid() {
  const [activeFilter, setActiveFilter] = React.useState<string>("All");
  const [searchQuery, setSearchQuery] = React.useState<string>("");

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
  }, []);

  const showSearch = projects.length >= 6;

  const filteredProjects = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter =
        activeFilter === "All" || p.filterTag === activeFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, searchQuery]);

  const featuredProject =
    activeFilter === "All" && !searchQuery.trim()
      ? filteredProjects.find((p) => p.featured)
      : undefined;

  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  return (
    <section id="projects" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Open-Source Showcase
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Projects by Nokor Labs
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-400">
              Explore our open-source infrastructure tools—each project ships with its
              own dedicated website and repository.
            </p>
          </div>

          {/* Dynamic Category Filter Pills (+ search automatically when catalog grows >= 6) */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {showSearch && (
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter projects..."
                  aria-label="Filter open-source projects"
                  className="h-9 w-full rounded-lg border border-white/10 bg-white/[0.04] pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none sm:w-44"
                />
              </div>
            )}

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-1"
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
                      "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                      selected
                        ? "bg-amber-500/15 text-amber-300 shadow-[inset_0_0_0_1px_rgba(251,191,36,0.35)]"
                        : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-200"
                    )}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={cn(
                        "font-mono text-[10px]",
                        selected ? "text-amber-300/90" : "text-slate-500"
                      )}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Featured Flagship Banner (horizontal split — zero wasted vertical space) */}
        <AnimatePresence mode="popLayout">
          {featuredProject && (
            <motion.div
              key={`featured-${featuredProject.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-8"
            >
              <SpotlightCard className="bg-gradient-to-br from-[#0E172B]/95 via-[#091020]/95 to-[#070B14]/95">
                <article className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8">
                  {/* Left: Project Identity, Description & Links */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10">
                          <ProjectIcon icon={featuredProject.icon} />
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-300">
                          <Sparkles className="h-3 w-3" />
                          Flagship
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {featuredProject.category}
                        </span>
                        <StatusBadge status={featuredProject.status} />
                      </div>

                      <div className="mt-5">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h3 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                            {featuredProject.name}
                          </h3>
                          {featuredProject.khmerName && (
                            <span className="text-base font-medium text-amber-300/90 leading-normal">
                              ({featuredProject.khmerName})
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-medium text-amber-400">
                          {featuredProject.tagline}
                        </p>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                        {featuredProject.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {featuredProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <ProjectActions
                        websiteUrl={featuredProject.websiteUrl}
                        githubUrl={featuredProject.githubUrl}
                        compact
                      />
                    </div>
                  </div>

                  {/* Right: Concise Feature Highlights Panel */}
                  <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#060A13]/85 p-5">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Key Features
                      </span>
                      <span className="font-mono text-[11px] text-amber-400/90">
                        {featuredProject.features.length} highlights
                      </span>
                    </div>
                    <ul className="mt-4 space-y-3">
                      {featuredProject.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-snug text-slate-200"
                        >
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-amber-400/20 bg-amber-500/10">
                            <Check className="h-3 w-3 text-amber-400" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Balanced Uniform Grid for Remaining / Filtered Projects */}
        {gridProjects.length > 0 ? (
          <div
            className={cn(
              "grid gap-5",
              featuredProject ? "mt-5" : "mt-8",
              getAdaptiveGridClass(gridProjects.length)
            )}
          >
            {gridProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="h-full"
              >
                <SpotlightCard className="h-full">
                  <article className="flex h-full flex-col p-6">
                    {/* Top Row: Icon + Category + Status */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10">
                          <ProjectIcon icon={project.icon} />
                        </span>
                        <span className="truncate font-mono text-xs font-medium text-slate-400">
                          {project.category}
                        </span>
                      </div>
                      <StatusBadge status={project.status} />
                    </div>

                    {/* Title & Tagline */}
                    <div className="mt-5">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-xl font-bold tracking-tight text-slate-50">
                          {project.name}
                        </h3>
                        {project.khmerName && (
                          <span className="text-sm font-medium text-amber-300/90 leading-normal">
                            ({project.khmerName})
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-amber-400/95">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                      {project.description}
                    </p>

                    {/* Concise Features */}
                    <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-[13px]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Pinned Footer: Stack Row + Direct Action Links */}
                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 border-t border-white/[0.08] pt-4">
                        <ProjectActions
                          websiteUrl={project.websiteUrl}
                          githubUrl={project.githubUrl}
                        />
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        ) : (
          !featuredProject && (
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
              <p className="text-sm text-slate-400">
                No matching projects found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("All");
                  setSearchQuery("");
                }}
                className="mt-3 text-xs font-medium text-amber-300 hover:underline cursor-pointer"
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
