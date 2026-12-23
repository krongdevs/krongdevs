"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Boxes,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { UserButton } from "@angkorgate/nextjs";
import { KrongLogoMark } from "@/components/KrongLogo";
import { LayoutDesigner } from "@/components/admin/LayoutDesigner";
import { AdminThemeToggle } from "@/components/admin/AdminThemeToggle";
import { ColorModeToggle } from "@/components/ColorModeContext";
import {
  ADMIN_CRUD_TABS,
  ADMIN_NAV_ITEMS,
  type AdminCrudTabId,
  type AdminTabId,
} from "@/components/admin/admin-types";
import type { AdminTheme } from "@/lib/admin-theme";
import type { DynamicProject, SiteDataBundle } from "@/lib/queries";
import type { ShowcaseLayoutInput } from "@/lib/validation";
import { cn } from "@/lib/utils";

const LAYOUT_MODE_CHIPS: Array<{
  id: ShowcaseLayoutInput["layoutMode"];
  label: string;
}> = [
  { id: "bento", label: "BENTO" },
  { id: "grid", label: "GRID" },
  { id: "list", label: "LIST" },
  { id: "spotlight", label: "SPOTLIGHT" },
  { id: "magazine", label: "MAGAZINE" },
  { id: "timeline", label: "TIMELINE" },
  { id: "deck", label: "DECK" },
];

export interface StudioAdminDashboardProps {
  data: SiteDataBundle;
  theme: AdminTheme;
  onThemeChange: (next: AdminTheme) => void;
  activeTab: AdminTabId;
  setActiveTab: (tab: AdminTabId) => void;
  search: string;
  setSearch: (value: string) => void;
  refreshing: boolean;
  onRefreshAll: () => void;
  onPatchQuickLayout: (patch: Partial<ShowcaseLayoutInput>) => void;
  onLayoutSaved: (saved: ShowcaseLayoutInput) => void;
  onOpenCreate: (tab: AdminCrudTabId) => void;
  onOpenEdit: (tab: AdminCrudTabId, id: string) => void;
  onRequestDelete: (target: {
    tab: AdminCrudTabId;
    id: string;
    label: string;
  }) => void;
  onToggleProjectFeatured: (project: DynamicProject) => void;
  onCycleProjectStatus: (project: DynamicProject) => void;
  canDelete: boolean;
}

export function StudioAdminDashboard({
  data,
  theme,
  onThemeChange,
  activeTab,
  setActiveTab,
  search,
  setSearch,
  refreshing,
  onRefreshAll,
  onPatchQuickLayout,
  onLayoutSaved,
  onOpenCreate,
  onOpenEdit,
  onRequestDelete,
  onToggleProjectFeatured,
  onCycleProjectStatus,
  canDelete,
}: StudioAdminDashboardProps) {
  const counts: Record<AdminCrudTabId, number> = {
    projects: data.projects.length,
    team: data.teamMembers.length,
    pillars: data.featurePillars.length,
    ecosystem: data.ecosystemItems.length,
    faqs: data.faqs.length,
  };

  const activeProjectsCount = data.projects.filter(
    (p) => p.status === "Active"
  ).length;
  const activePercent =
    data.projects.length > 0
      ? Math.round((activeProjectsCount / data.projects.length) * 100)
      : 0;

  const primaryMember = data.teamMembers[0];

  const q = search.trim().toLowerCase();
  const filteredProjects = data.projects.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.filterTag.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );
  const filteredTeam = data.teamMembers.filter(
    (m) =>
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.handle.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q)
  );
  const filteredPillars = data.featurePillars.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.meta.toLowerCase().includes(q)
  );
  const filteredEcosystem = data.ecosystemItems.filter(
    (i) =>
      !q ||
      i.label.toLowerCase().includes(q) ||
      i.badge.toLowerCase().includes(q)
  );
  const filteredFaqs = data.faqs.filter(
    (f) =>
      !q ||
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q)
  );

  const isCrudTab = activeTab !== "overview" && activeTab !== "layout";
  const currentCrudMeta = ADMIN_CRUD_TABS.find((t) => t.id === activeTab);

  const overviewSections: Array<{
    id: AdminCrudTabId;
    label: string;
    singular: string;
    count: number;
    meta: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: "projects",
      label: "Projects",
      singular: "Project",
      count: counts.projects,
      meta: `${activeProjectsCount} active`,
      icon: FolderGit2,
    },
    {
      id: "team",
      label: "Team",
      singular: "Member",
      count: counts.team,
      meta: "Contributors",
      icon: Users,
    },
    {
      id: "pillars",
      label: "Pillars",
      singular: "Pillar",
      count: counts.pillars,
      meta: "Highlights",
      icon: Layers,
    },
    {
      id: "ecosystem",
      label: "Ecosystem",
      singular: "Item",
      count: counts.ecosystem,
      meta: "Integrations",
      icon: Boxes,
    },
    {
      id: "faqs",
      label: "FAQs",
      singular: "FAQ",
      count: counts.faqs,
      meta: "Questions",
      icon: HelpCircle,
    },
  ];

  const flagshipProject =
    data.projects.find((p) => p.featured) ?? data.projects[0] ?? null;

  return (
    <div className="min-h-screen w-full bg-slate-100 dark:bg-[#050811] text-slate-900 dark:text-slate-50 flex flex-col gap-3 p-3 sm:p-4 md:flex-row md:gap-3.5 lg:h-screen lg:overflow-hidden">
      {/* LEFT FLOATING PILL RAIL */}
      <aside className="flex shrink-0 flex-row items-center justify-between gap-2 md:w-[68px] md:flex-col md:justify-start md:gap-3">
        {/* Top circular brand button */}
        <Link
          href="/"
          title="KrongDevs Home"
          aria-label="Back to KrongDevs"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] shadow-lg transition-transform hover:scale-105 hover:border-amber-400/40 md:h-14 md:w-14"
        >
          <KrongLogoMark className="h-7 w-7 md:h-8 md:w-8" />
        </Link>

        {/* Main vertical pill rail */}
        <div className="flex flex-1 flex-row items-center justify-between gap-1 overflow-x-auto rounded-full border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] px-2 py-1.5 shadow-lg md:w-full md:flex-col md:overflow-visible md:px-0 md:py-3">
          <nav
            aria-label="Studio admin sections"
            className="flex flex-row items-center gap-1 md:flex-col md:gap-1.5"
          >
            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.label}
                  aria-label={item.label}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSearch("");
                  }}
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all cursor-pointer md:h-10 md:w-10",
                    active
                      ? "bg-amber-400 text-[#070B14] shadow-[0_0_20px_-4px_rgba(251,191,36,0.75)]"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/80 hover:dark:bg-white/[0.07] hover:text-slate-950 dark:hover:text-slate-100"
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </button>
              );
            })}
          </nav>

          {/* Bottom utility icons inside the pill rail */}
          <div className="hidden md:flex flex-col items-center gap-1.5 pt-4">
            <button
              type="button"
              onClick={onRefreshAll}
              disabled={refreshing}
              title="Sync with Neon PostgreSQL"
              aria-label="Sync database"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-slate-400 transition-colors hover:bg-slate-200/80 hover:dark:bg-white/[0.07] hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
            >
              <RefreshCw
                className={cn("h-4 w-4", refreshing && "animate-spin")}
              />
            </button>
            <Link
              href="/"
              title="View live website"
              aria-label="View live website"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-600 dark:text-slate-400 transition-colors hover:bg-slate-200/80 hover:dark:bg-white/[0.07] hover:text-slate-950 dark:hover:text-slate-100"
            >
              <ExternalLink className="h-4 w-4" />
            </Link>
            <div
              title={primaryMember ? primaryMember.name : "KrongDevs Admin"}
              className="relative mt-1 h-10 w-10 overflow-hidden rounded-full border border-amber-500/45 dark:border-amber-400/40 bg-amber-500/15"
            >
              {primaryMember?.avatarUrl ? (
                <Image
                  src={primaryMember.avatarUrl}
                  alt={primaryMember.name}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  KD
                </span>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* CENTER + RIGHT MAIN AREA */}
      <div className="flex flex-1 min-w-0 min-h-0 flex-col gap-3.5">
        {activeTab === "overview" ? (
          <motion.div
            initial={{ opacity: 0.9, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex flex-1 min-w-0 min-h-0 flex-col gap-3.5 overflow-y-auto pr-0.5"
          >
            {/* TOP BAR: Clear Title, Live Status, Search, Theme Toggle, Primary CTA */}
            <header className="flex flex-col gap-3 rounded-[24px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    Admin Overview
                  </h1>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Manage projects, content, and live showcase layout.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-slate-100 dark:bg-[#050811]/75 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live · Neon DB
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 sm:w-56 sm:flex-initial">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter projects..."
                    aria-label="Filter projects"
                    className="h-9 w-full rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13] pl-9 pr-8 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <ColorModeToggle className="rounded-full" />
                  <AdminThemeToggle
                    theme={theme}
                    onChange={onThemeChange}
                    variant="dark"
                  />
                  <UserButton afterSignOutUrl="/" showRoles />
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCreate("projects")}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-amber-400 px-4 text-xs font-bold text-[#070B14] shadow-[0_0_20px_-6px_rgba(251,191,36,0.75)] transition-colors hover:bg-amber-300 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Project
                </button>
              </div>
            </header>

            {/* ROW 1: 5 Clear Section KPI / Jump Cards */}
            <section
              aria-label="Content sections"
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
            >
              {overviewSections.map((section) => {
                const Icon = section.icon;
                return (
                  <div
                    key={section.id}
                    className="group flex flex-col justify-between rounded-[22px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-4 transition-colors hover:border-amber-400/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab(section.id);
                          setSearch("");
                        }}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/12 text-amber-700 dark:text-amber-300 transition-colors group-hover:bg-amber-400 group-hover:text-[#070B14] cursor-pointer"
                        title={`Open ${section.label}`}
                        aria-label={`Open ${section.label}`}
                      >
                        <Icon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenCreate(section.id)}
                        title={`Add ${section.singular}`}
                        aria-label={`Add ${section.singular}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 transition-colors hover:border-amber-400/50 hover:bg-amber-400 hover:text-[#070B14] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab(section.id);
                        setSearch("");
                      }}
                      className="mt-4 flex items-end justify-between gap-2 text-left cursor-pointer"
                    >
                      <div>
                        <p className="font-mono text-2xl font-bold leading-none text-slate-900 dark:text-slate-50">
                          {section.count}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {section.label}
                        </p>
                        <p className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
                          {section.meta}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300" />
                    </button>
                  </div>
                );
              })}
            </section>

            {/* ROW 2: Balanced 2-Column Workspace (Projects Manager + Controls) */}
            <div className="grid flex-1 min-h-0 grid-cols-1 gap-3.5 lg:grid-cols-12">
              {/* LEFT: Flagship Strip + All Projects Quick Manager */}
              <section className="flex flex-col gap-3.5 lg:col-span-8 min-h-0">
                {/* Compact Flagship Spotlight Card */}
                {flagshipProject && (
                  <div className="relative overflow-hidden rounded-[24px] border border-amber-500/30 dark:border-amber-400/25 bg-gradient-to-br from-amber-50/75 via-white to-slate-100/90 dark:from-[#131F3A] dark:via-[#0C1427] dark:to-[#070B14] p-5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-500/15 blur-3xl"
                    />
                    <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 dark:border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                            <Sparkles className="h-2.5 w-2.5" />
                            Flagship Spotlight
                          </span>
                          <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                            {flagshipProject.category}
                          </span>
                        </div>
                        <h2 className="mt-2 truncate text-2xl font-bold text-slate-900 dark:text-white">
                          {flagshipProject.name}
                          {flagshipProject.khmerName && (
                            <span className="ml-2 text-base font-medium text-amber-700 dark:text-amber-300/90">
                              ({flagshipProject.khmerName})
                            </span>
                          )}
                        </h2>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-700 dark:text-slate-300">
                          {flagshipProject.tagline} — {flagshipProject.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenEdit("projects", flagshipProject.id)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-full bg-amber-400 px-3.5 text-xs font-bold text-[#070B14] hover:bg-amber-300 cursor-pointer"
                        >
                          <Pencil className="h-3 w-3" />
                          Edit
                        </button>
                        <a
                          href={flagshipProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-200/90 dark:border-white/15 bg-slate-200/80 dark:bg-white/[0.06] px-3.5 text-xs font-medium text-slate-900 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-white/[0.12]"
                        >
                          GitHub
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {/* Projects Quick List (1-click Edit / Status / Flagship) */}
                <div className="flex flex-1 min-h-0 flex-col rounded-[24px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/90 dark:border-white/[0.08]">
                    <div>
                      <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                        Projects{" "}
                        <span className="ml-1 font-mono text-xs font-normal text-slate-600 dark:text-slate-400">
                          ({filteredProjects.length})
                        </span>
                      </h2>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        Click a status badge to cycle, or star to set as flagship.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("projects")}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300 hover:border-amber-400/40 cursor-pointer"
                    >
                      Manage all
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-1">
                    {filteredProjects.length === 0 ? (
                      <StudioEmptyState
                        label="projects"
                        onAdd={() => onOpenCreate("projects")}
                      />
                    ) : (
                      filteredProjects.map((project) => (
                        <div
                          key={project.id}
                          className="flex flex-col gap-2.5 rounded-2xl border border-slate-200/90 dark:border-white/[0.07] bg-slate-50 dark:bg-[#060A13]/85 px-4 py-3 transition-colors hover:border-amber-400/30 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
                                {project.name}
                              </span>
                              <span className="rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                                {project.filterTag}
                              </span>
                              <button
                                type="button"
                                onClick={() => onCycleProjectStatus(project)}
                                title="Click to cycle status"
                                className={cn(
                                  "rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold cursor-pointer",
                                  project.status === "Active"
                                    ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                    : "border-amber-500/40 dark:border-amber-400/35 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                )}
                              >
                                {project.status}
                              </button>
                            </div>
                            <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-400">
                              {project.tagline}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onToggleProjectFeatured(project)}
                              title={
                                project.featured
                                  ? "Remove flagship status"
                                  : "Set as flagship"
                              }
                              aria-label={
                                project.featured
                                  ? `Unstar ${project.name}`
                                  : `Set ${project.name} as flagship`
                              }
                              className={cn(
                                "inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer",
                                project.featured
                                  ? "border-amber-400 bg-amber-400 text-[#070B14]"
                                  : "border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 hover:border-amber-400/40 hover:text-amber-700 dark:hover:text-amber-300"
                              )}
                            >
                              <Sparkles className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenEdit("projects", project.id)}
                              className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-400/45 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                            >
                              <Pencil className="h-3 w-3" />
                              Edit
                            </button>
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Open GitHub"
                              aria-label={`Open ${project.name} on GitHub`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/25 hover:text-slate-950 dark:hover:text-white"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </section>

              {/* RIGHT: Quick Actions + Layout Controls + Health */}
              <aside className="flex flex-col gap-3.5 lg:col-span-4">
                {/* Quick Create Actions */}
                <section className="rounded-[24px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-5">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-50">
                    Quick Add
                  </h2>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                    Create a new record without switching tabs.
                  </p>
                  <div className="mt-3.5 grid grid-cols-2 gap-2">
                    {[
                      { id: "projects" as const, label: "Project", icon: FolderGit2 },
                      { id: "team" as const, label: "Member", icon: Users },
                      { id: "pillars" as const, label: "Pillar", icon: Layers },
                      { id: "faqs" as const, label: "FAQ", icon: HelpCircle },
                    ].map((action) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.id}
                          type="button"
                          onClick={() => onOpenCreate(action.id)}
                          className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13] px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                        >
                          <Icon className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                          <span>+ {action.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Live Showcase Layout Controls */}
                <StudioLayoutCard
                  layout={data.showcaseLayout}
                  onPatch={onPatchQuickLayout}
                  onOpenDesigner={() => setActiveTab("layout")}
                />

                {/* Project Readiness / Quick Utilities */}
                <section className="rounded-[24px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-50">
                        Live Health
                      </h2>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        {activeProjectsCount} of {data.projects.length} projects active
                      </p>
                    </div>
                    <span className="font-mono text-lg font-bold text-amber-700 dark:text-amber-300">
                      {activePercent}%
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-amber-400 transition-all duration-300"
                      style={{ width: `${activePercent}%` }}
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onRefreshAll}
                      disabled={refreshing}
                      className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-amber-400/45 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                    >
                      <RefreshCw
                        className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
                      />
                      Sync DB
                    </button>
                    <Link
                      href="/"
                      className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-amber-400/45 hover:text-amber-700 dark:hover:text-amber-300"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Site
                    </Link>
                  </div>
                </section>
              </aside>
            </div>
          </motion.div>
        ) : (
          /* SUB-VIEW WORKSPACE (Projects / Layout / Team / Pillars / Ecosystem / FAQs) */
          <main className="flex flex-1 min-w-0 flex-col overflow-y-auto rounded-[28px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-5 text-slate-900 dark:text-slate-50 sm:p-6">
            <div className="flex flex-col gap-4 border-b border-slate-200/90 dark:border-white/[0.08] pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  <Sparkles className="h-3 w-3" />
                  KrongDevs Studio CMS
                </span>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  {activeTab === "layout"
                    ? "Showcase Layout Designer"
                    : currentCrudMeta?.label}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <ColorModeToggle className="rounded-full" />
                <AdminThemeToggle
                  theme={theme}
                  onChange={onThemeChange}
                  variant="dark"
                />
                <UserButton afterSignOutUrl="/" showRoles />
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200/90 dark:border-white/15 bg-slate-100/80 dark:bg-white/[0.04] px-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:bg-white/[0.1] cursor-pointer"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  Overview
                </button>
                {isCrudTab && currentCrudMeta && (
                  <button
                    type="button"
                    onClick={() => onOpenCreate(currentCrudMeta.id)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-amber-400 px-4 text-xs font-bold text-[#070B14] transition-colors hover:bg-amber-300 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    New {currentCrudMeta.singular}
                  </button>
                )}
              </div>
            </div>

            {activeTab === "layout" ? (
              <div className="mt-5">
                <LayoutDesigner
                  projects={data.projects}
                  initialLayout={data.showcaseLayout}
                  onSaved={onLayoutSaved}
                />
              </div>
            ) : (
              <div className="mt-5 flex-1 space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600 dark:text-slate-400" />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={`Search ${activeTab}...`}
                      className="h-10 w-full rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13] pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:border-amber-400/50 focus:outline-none"
                    />
                  </div>
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                    {activeTab === "projects"
                      ? filteredProjects.length
                      : activeTab === "team"
                        ? filteredTeam.length
                        : activeTab === "pillars"
                          ? filteredPillars.length
                          : activeTab === "ecosystem"
                            ? filteredEcosystem.length
                            : filteredFaqs.length}{" "}
                    record(s)
                  </span>
                </div>

                <div className="space-y-2.5">
                  {activeTab === "projects" &&
                    (filteredProjects.length === 0 ? (
                      <StudioEmptyState
                        label="projects"
                        onAdd={() => onOpenCreate("projects")}
                      />
                    ) : (
                      filteredProjects.map((project) => (
                        <div
                          key={project.id}
                          className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13]/85 p-4 transition-colors hover:border-amber-400/30 lg:flex-row lg:items-center lg:justify-between"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <FolderGit2 className="h-4 w-4 text-amber-600 dark:text-amber-400/80" />
                              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                                {project.name}
                              </h3>
                              {project.khmerName && (
                                <span className="text-sm text-amber-700 dark:text-amber-300/90">
                                  ({project.khmerName})
                                </span>
                              )}
                              <span className="rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-200/80 dark:bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:text-slate-300">
                                {project.filterTag}
                              </span>
                              <button
                                type="button"
                                onClick={() => onCycleProjectStatus(project)}
                                title="Click to cycle status"
                                className={cn(
                                  "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold cursor-pointer",
                                  project.status === "Active"
                                    ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                    : "border-amber-500/40 dark:border-amber-400/35 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                )}
                              >
                                {project.status}
                              </button>
                              <button
                                type="button"
                                onClick={() => onToggleProjectFeatured(project)}
                                className={cn(
                                  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold cursor-pointer",
                                  project.featured
                                    ? "border-amber-500/60 dark:border-amber-400/60 bg-amber-400 text-[#070B14]"
                                    : "border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100"
                                )}
                              >
                                <Sparkles className="h-2.5 w-2.5" />
                                {project.featured ? "Flagship" : "Standard"}
                              </button>
                            </div>
                            <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-400/90">
                              {project.tagline}
                            </p>
                            <p className="mt-0.5 line-clamp-1 text-xs text-slate-600 dark:text-slate-400">
                              {project.description}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:text-slate-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Open GitHub"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25 hover:text-slate-950 dark:hover:text-white"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                            <StudioRowActions
                              onEdit={() => onOpenEdit("projects", project.id)}
                              onDelete={
                                canDelete
                                  ? () =>
                                      onRequestDelete({
                                        tab: "projects",
                                        id: project.id,
                                        label: project.name,
                                      })
                                  : undefined
                              }
                            />
                          </div>
                        </div>
                      ))
                    ))}

                  {activeTab === "team" &&
                    (filteredTeam.length === 0 ? (
                      <StudioEmptyState
                        label="team members"
                        onAdd={() => onOpenCreate("team")}
                      />
                    ) : (
                      filteredTeam.map((member) => (
                        <div
                          key={member.id}
                          className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13]/85 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                                {member.name}
                              </h3>
                              <span className="rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-200/80 dark:bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                                @{member.handle}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-amber-600 dark:text-amber-400">
                              {member.role}
                            </p>
                            <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                              {member.bio}
                            </p>
                          </div>
                          <StudioRowActions
                            onEdit={() => onOpenEdit("team", member.id)}
                            onDelete={
                              canDelete
                                ? () =>
                                    onRequestDelete({
                                      tab: "team",
                                      id: member.id,
                                      label: member.name,
                                    })
                                : undefined
                            }
                          />
                        </div>
                      ))
                    ))}

                  {activeTab === "pillars" &&
                    (filteredPillars.length === 0 ? (
                      <StudioEmptyState
                        label="pillars"
                        onAdd={() => onOpenCreate("pillars")}
                      />
                    ) : (
                      filteredPillars.map((pillar) => (
                        <div
                          key={pillar.id}
                          className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13]/85 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                                {pillar.title}
                              </h3>
                              <span className="rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-200/80 dark:bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                                {pillar.iconName}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                              {pillar.description}
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-amber-700 dark:text-amber-300/80">
                              {pillar.meta}
                            </p>
                          </div>
                          <StudioRowActions
                            onEdit={() => onOpenEdit("pillars", pillar.id)}
                            onDelete={
                              canDelete
                                ? () =>
                                    onRequestDelete({
                                      tab: "pillars",
                                      id: pillar.id,
                                      label: pillar.title,
                                    })
                                : undefined
                            }
                          />
                        </div>
                      ))
                    ))}

                  {activeTab === "ecosystem" &&
                    (filteredEcosystem.length === 0 ? (
                      <StudioEmptyState
                        label="ecosystem items"
                        onAdd={() => onOpenCreate("ecosystem")}
                      />
                    ) : (
                      filteredEcosystem.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13]/85 p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-mono text-sm font-bold text-slate-900 dark:text-slate-50">
                                {item.label}
                              </h3>
                              <span className="rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-200/80 dark:bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:text-slate-300">
                                {item.badge}
                              </span>
                            </div>
                            <p className="mt-1 font-mono text-[11px] text-slate-500">
                              key: {item.key} · icon: {item.iconName} · order:{" "}
                              {item.sortOrder}
                            </p>
                          </div>
                          <StudioRowActions
                            onEdit={() => onOpenEdit("ecosystem", item.id)}
                            onDelete={
                              canDelete
                                ? () =>
                                    onRequestDelete({
                                      tab: "ecosystem",
                                      id: item.id,
                                      label: item.label,
                                    })
                                : undefined
                            }
                          />
                        </div>
                      ))
                    ))}

                  {activeTab === "faqs" &&
                    (filteredFaqs.length === 0 ? (
                      <StudioEmptyState
                        label="FAQs"
                        onAdd={() => onOpenCreate("faqs")}
                      />
                    ) : (
                      filteredFaqs.map((faq) => (
                        <div
                          key={faq.id}
                          className="flex flex-col gap-3 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13]/85 p-4 sm:flex-row sm:items-start sm:justify-between"
                        >
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                              {faq.question}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                              {faq.answer}
                            </p>
                          </div>
                          <StudioRowActions
                            onEdit={() => onOpenEdit("faqs", faq.id)}
                            onDelete={
                              canDelete
                                ? () =>
                                    onRequestDelete({
                                      tab: "faqs",
                                      id: faq.id,
                                      label: faq.question,
                                    })
                                : undefined
                            }
                          />
                        </div>
                      ))
                    ))}
                </div>
              </div>
            )}
          </main>
        )}
      </div>
    </div>
  );
}

/**
 * Pill-chip card styled with the Classic navy & gold palette.
 */
function StudioLayoutCard({
  layout,
  onPatch,
  onOpenDesigner,
}: {
  layout: ShowcaseLayoutInput;
  onPatch: (patch: Partial<ShowcaseLayoutInput>) => void;
  onOpenDesigner: () => void;
}) {
  const toggleChips: Array<{
    key: "showFeaturedBanner" | "showFilters" | "showSearch";
    label: string;
    active: boolean;
  }> = [
    {
      key: "showFeaturedBanner",
      label: "BANNER",
      active: layout.showFeaturedBanner,
    },
    {
      key: "showFilters",
      label: "FILTERS",
      active: layout.showFilters,
    },
    {
      key: "showSearch",
      label: "SEARCH",
      active: layout.showSearch,
    },
  ];

  return (
    <section className="flex flex-col justify-between rounded-[28px] border border-amber-400/20 bg-white dark:bg-[#0B1221] p-5 text-slate-900 dark:text-slate-50 shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-50">
          Choose Layout
        </h2>
        <button
          type="button"
          onClick={onOpenDesigner}
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300 transition-colors hover:bg-amber-500/15 cursor-pointer"
        >
          Designer
          <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>

      {/* 3x3 Outlined Pill Chip Matrix matching Image 2 layout with Classic colors */}
      <div className="mt-3.5 grid grid-cols-3 gap-2">
        {LAYOUT_MODE_CHIPS.map((chip) => {
          const active = layout.layoutMode === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => onPatch({ layoutMode: chip.id })}
              className={cn(
                "inline-flex h-8 items-center justify-center rounded-full border px-2 text-[10px] font-bold tracking-wide transition-all cursor-pointer",
                active
                  ? "border-amber-400 bg-amber-400 text-[#070B14] shadow-[0_0_16px_-4px_rgba(251,191,36,0.65)]"
                  : "border-slate-200/90 dark:border-white/15 bg-slate-100/80 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 hover:border-amber-400/45 hover:text-slate-950 dark:hover:text-white"
              )}
            >
              {chip.label}
            </button>
          );
        })}

        {toggleChips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            onClick={() => onPatch({ [chip.key]: !chip.active })}
            className={cn(
              "inline-flex h-8 items-center justify-center rounded-full border px-2 text-[10px] font-bold tracking-wide transition-all cursor-pointer",
              chip.active
                ? "border-amber-400 bg-amber-400 text-[#070B14] shadow-[0_0_16px_-4px_rgba(251,191,36,0.65)]"
                : "border-slate-200/90 dark:border-white/15 bg-slate-100/80 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 hover:border-amber-400/45 hover:text-slate-950 dark:hover:text-white"
            )}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Bottom dot/pill bar controlling maxFeatures (1..8) */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-1"
          role="group"
          aria-label="Max key features"
        >
          {Array.from({ length: 8 }).map((_, idx) => {
            const value = idx + 1;
            const active = layout.maxFeatures === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => onPatch({ maxFeatures: value })}
                title={`Max ${value} feature${value === 1 ? "" : "s"}`}
                aria-label={`Set max features to ${value}`}
                className={cn(
                  "h-1.5 rounded-full transition-all cursor-pointer",
                  active
                    ? "w-5 bg-amber-400"
                    : value < layout.maxFeatures
                      ? "w-2 bg-amber-400/45"
                      : "w-2 bg-slate-200/90 dark:bg-white/15 hover:bg-white/35"
                )}
              />
            );
          })}
        </div>
        <span className="font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
          {layout.maxFeatures}x features
        </span>
      </div>
    </section>
  );
}

function StudioRowActions({
  onEdit,
  onDelete,
}: {
  onEdit: () => void;
  onDelete?: () => void;
}) {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={onEdit}
        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-200/90 dark:border-white/15 bg-slate-100/80 dark:bg-white/[0.04] px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-amber-400/45 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
      >
        <Pencil className="h-3.5 w-3.5" />
        Edit
      </button>
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3 text-xs font-semibold text-red-700 dark:text-red-300 transition-colors hover:border-red-500/50 hover:bg-red-500/20 hover:text-red-200 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove
        </button>
      )}
    </div>
  );
}

function StudioEmptyState({
  label,
  onAdd,
}: {
  label: string;
  onAdd: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200/90 dark:border-white/15 bg-slate-100/80 dark:bg-white/[0.015] p-10 text-center">
      <p className="text-sm text-slate-600 dark:text-slate-400">No {label} found.</p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-amber-400 px-4 text-xs font-bold text-[#070B14] hover:bg-amber-300 cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" />
        Add first item
      </button>
    </div>
  );
}
