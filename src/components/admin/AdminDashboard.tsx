"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Database,
  ExternalLink,
  FolderGit2,
  GitCommitVertical,
  HelpCircle,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LayoutList,
  LayoutTemplate,
  List,
  Pencil,
  Plus,
  Presentation,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import {
  useAngkorGate,
  useAuthFetch,
  UserButton,
} from "@angkorgate/nextjs";
import { KrongLogoMark } from "@/components/KrongLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { hasAdminDeleteAccess } from "@/lib/auth";
import {
  ConfirmDeleteModal,
  EcosystemFormModal,
  FaqFormModal,
  PillarFormModal,
  ProjectFormModal,
  TeamFormModal,
} from "@/components/admin/AdminForms";
import { LayoutDesigner } from "@/components/admin/LayoutDesigner";
import { AdminThemeToggle } from "@/components/admin/AdminThemeToggle";
import { ColorModeToggle } from "@/components/ColorModeContext";
import { StudioAdminDashboard } from "@/components/admin/StudioAdminDashboard";
import {
  ADMIN_THEME_COOKIE,
  ADMIN_THEME_STORAGE_KEY,
  DEFAULT_ADMIN_THEME,
  type AdminTheme,
} from "@/lib/admin-theme";
import type {
  DynamicEcosystemItem,
  DynamicFaqItem,
  DynamicFeaturePillar,
  DynamicProject,
  DynamicTeamMember,
  SiteDataBundle,
} from "@/lib/queries";
import type { ShowcaseLayoutInput } from "@/lib/validation";
import { cn } from "@/lib/utils";

type TabId =
  | "overview"
  | "projects"
  | "layout"
  | "team"
  | "pillars"
  | "ecosystem"
  | "faqs";

type CrudTabId = Exclude<TabId, "overview" | "layout">;

const NAV_ITEMS: Array<{
  id: TabId;
  label: string;
  endpoint?: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", endpoint: "/api/projects", icon: FolderGit2 },
  { id: "layout", label: "Layout", endpoint: "/api/layout", icon: LayoutTemplate },
  { id: "team", label: "Team", endpoint: "/api/team", icon: Users },
  { id: "pillars", label: "Pillars", endpoint: "/api/pillars", icon: Layers },
  { id: "ecosystem", label: "Ecosystem", endpoint: "/api/ecosystem", icon: Boxes },
  { id: "faqs", label: "FAQs", endpoint: "/api/faqs", icon: HelpCircle },
];

const CRUD_TABS: Array<{
  id: CrudTabId;
  label: string;
  singular: string;
  endpoint: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "projects", label: "Projects", singular: "Project", endpoint: "/api/projects", icon: FolderGit2 },
  { id: "team", label: "Team", singular: "Member", endpoint: "/api/team", icon: Users },
  { id: "pillars", label: "Pillars", singular: "Pillar", endpoint: "/api/pillars", icon: Layers },
  { id: "ecosystem", label: "Ecosystem", singular: "Item", endpoint: "/api/ecosystem", icon: Boxes },
  { id: "faqs", label: "FAQs", singular: "FAQ", endpoint: "/api/faqs", icon: HelpCircle },
];

const STATUS_CYCLE = ["Active", "Beta", "In Development"] as const;

function MiniSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-label={label}
      aria-pressed={checked}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer",
        checked
          ? "border-amber-500/60 dark:border-amber-400/60 bg-amber-500/25"
          : "border-slate-200/90 dark:border-white/15 bg-slate-200/80 dark:bg-white/[0.06]"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 rounded-full transition-transform",
          checked
            ? "translate-x-5.5 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.65)]"
            : "translate-x-1 bg-slate-400"
        )}
      />
    </button>
  );
}

function persistAdminTheme(theme: AdminTheme) {
  try {
    localStorage.setItem(ADMIN_THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage errors
  }
  try {
    document.cookie = `${ADMIN_THEME_COOKIE}=${theme}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // ignore cookie errors
  }
}

function syncAdminThemeUrlParam(theme: AdminTheme) {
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

export function AdminDashboard({
  initialData,
  initialTheme = DEFAULT_ADMIN_THEME,
}: {
  initialData: SiteDataBundle;
  initialTheme?: AdminTheme;
}) {
  const authFetch = useAuthFetch();
  const { hasAnyRole, hasAnyPermission } = useAngkorGate();
  const canDelete = hasAdminDeleteAccess({ hasAnyRole, hasAnyPermission });
  const [theme, setThemeState] = React.useState<AdminTheme>(initialTheme);
  const [data, setData] = React.useState<SiteDataBundle>(initialData);

  const handleThemeChange = React.useCallback((next: AdminTheme) => {
    setThemeState(next);
    persistAdminTheme(next);
    syncAdminThemeUrlParam(next);
  }, []);

  React.useEffect(() => {
    persistAdminTheme(initialTheme);
  }, [initialTheme]);

  React.useEffect(() => {
    document.documentElement.dataset.adminTheme = theme;
  }, [theme]);
  const [activeTab, setActiveTab] = React.useState<TabId>("overview");
  const [selectedSection, setSelectedSection] =
    React.useState<CrudTabId>("projects");
  const [search, setSearch] = React.useState("");
  const [refreshing, setRefreshing] = React.useState(false);

  const [modalTab, setModalTab] = React.useState<CrudTabId | null>(null);
  const [modalMode, setModalMode] = React.useState<"create" | "edit" | null>(null);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = React.useState<{
    tab: CrudTabId;
    id: string;
    label: string;
  } | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const [toast, setToast] = React.useState<string | null>(null);

  const showToast = React.useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  }, []);

  const refreshTab = React.useCallback(async (tab: Exclude<TabId, "overview">) => {
    const endpoint = NAV_ITEMS.find((t) => t.id === tab)!.endpoint!;
    const res = await fetch(endpoint, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to refresh records.");
    const rows = await res.json();

    setData((prev) => {
      if (tab === "projects") return { ...prev, projects: rows };
      if (tab === "layout") return { ...prev, showcaseLayout: rows };
      if (tab === "team") return { ...prev, teamMembers: rows };
      if (tab === "pillars") return { ...prev, featurePillars: rows };
      if (tab === "ecosystem") return { ...prev, ecosystemItems: rows };
      return { ...prev, faqs: rows };
    });
  }, []);

  const refreshAll = async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        refreshTab("projects"),
        refreshTab("layout"),
        refreshTab("team"),
        refreshTab("pillars"),
        refreshTab("ecosystem"),
        refreshTab("faqs"),
      ]);
      showToast("Synced with Neon PostgreSQL");
    } catch {
      showToast("Failed to sync data");
    } finally {
      setRefreshing(false);
    }
  };

  const patchQuickLayout = async (patch: Partial<ShowcaseLayoutInput>) => {
    const next = { ...data.showcaseLayout, ...patch };
    setData((prev) => ({ ...prev, showcaseLayout: next }));
    try {
      const res = await authFetch("/api/layout", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (!res.ok) throw new Error();
      const saved = await res.json();
      setData((prev) => ({ ...prev, showcaseLayout: saved }));
      showToast("Layout updated live");
    } catch {
      showToast("Failed to update layout");
      await refreshTab("layout").catch(() => {});
    }
  };

  const openCreate = (tab: CrudTabId) => {
    setFormError(null);
    setEditingId(null);
    setModalTab(tab);
    setModalMode("create");
  };

  const openEdit = (tab: CrudTabId, id: string) => {
    setFormError(null);
    setEditingId(id);
    setModalTab(tab);
    setModalMode("edit");
  };

  const closeModal = () => {
    setModalMode(null);
    setModalTab(null);
    setEditingId(null);
    setFormError(null);
  };

  const handleSave = async (payload: Record<string, unknown>) => {
    if (!modalTab) return;
    const endpoint = CRUD_TABS.find((t) => t.id === modalTab)!.endpoint;
    const isEdit = modalMode === "edit" && editingId;
    const url = isEdit ? `${endpoint}/${editingId}` : endpoint;
    const method = isEdit ? "PATCH" : "POST";

    setSaving(true);
    setFormError(null);

    try {
      const res = await authFetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        setFormError(json.error ?? "Failed to save record.");
        return;
      }

      await refreshTab(modalTab);
      closeModal();
      showToast(isEdit ? "Changes saved" : "Created successfully");
    } catch {
      setFormError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    const endpoint = CRUD_TABS.find((t) => t.id === deleteTarget.tab)!.endpoint;

    setDeleting(true);
    try {
      const res = await authFetch(`${endpoint}/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        showToast(json.error ?? "Failed to remove record");
        return;
      }
      await refreshTab(deleteTarget.tab);
      setDeleteTarget(null);
      showToast("Removed from database");
    } catch {
      showToast("Network error while removing");
    } finally {
      setDeleting(false);
    }
  };

  const toggleProjectFeatured = async (project: DynamicProject) => {
    try {
      const res = await authFetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !project.featured }),
      });
      if (res.ok) {
        await refreshTab("projects");
        showToast(
          !project.featured
            ? `${project.name} set as flagship`
            : `${project.name} set to standard`
        );
      }
    } catch {
      showToast("Failed to update flagship state");
    }
  };

  const cycleProjectStatus = async (project: DynamicProject) => {
    const idx = STATUS_CYCLE.indexOf(
      project.status as (typeof STATUS_CYCLE)[number]
    );
    const nextStatus = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
    try {
      const res = await authFetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        await refreshTab("projects");
        showToast(`${project.name} → ${nextStatus}`);
      }
    } catch {
      showToast("Failed to update status");
    }
  };

  const counts: Record<CrudTabId, number> = {
    projects: data.projects.length,
    team: data.teamMembers.length,
    pillars: data.featurePillars.length,
    ecosystem: data.ecosystemItems.length,
    faqs: data.faqs.length,
  };

  const activeProjectsCount = data.projects.filter(
    (p) => p.status === "Active"
  ).length;
  const inProgressCount = data.projects.length - activeProjectsCount;
  const categoryCount = new Set(data.projects.map((p) => p.filterTag)).size;
  const flagshipProject =
    data.projects.find((p) => p.featured) ?? data.projects[0] ?? null;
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

  const editingProject: DynamicProject | null =
    modalTab === "projects" && editingId
      ? (data.projects.find((p) => p.id === editingId) ?? null)
      : null;
  const editingTeam: DynamicTeamMember | null =
    modalTab === "team" && editingId
      ? (data.teamMembers.find((m) => m.id === editingId) ?? null)
      : null;
  const editingPillar: DynamicFeaturePillar | null =
    modalTab === "pillars" && editingId
      ? (data.featurePillars.find((p) => p.id === editingId) ?? null)
      : null;
  const editingEcosystem: DynamicEcosystemItem | null =
    modalTab === "ecosystem" && editingId
      ? (data.ecosystemItems.find((i) => i.id === editingId) ?? null)
      : null;
  const editingFaq: DynamicFaqItem | null =
    modalTab === "faqs" && editingId
      ? (data.faqs.find((f) => f.id === editingId) ?? null)
      : null;

  const isCrudTab = activeTab !== "overview" && activeTab !== "layout";
  const currentCrudMeta = CRUD_TABS.find((t) => t.id === activeTab);
  const selectedSectionMeta = CRUD_TABS.find((t) => t.id === selectedSection)!;

  return (
    <>
    {theme === "studio" ? (
      <StudioAdminDashboard
        data={data}
        theme={theme}
        onThemeChange={handleThemeChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        search={search}
        setSearch={setSearch}
        refreshing={refreshing}
        onRefreshAll={refreshAll}
        onPatchQuickLayout={patchQuickLayout}
        onLayoutSaved={(saved) => {
          setData((prev) => ({ ...prev, showcaseLayout: saved }));
          showToast("Layout saved & published");
        }}
        onOpenCreate={openCreate}
        onOpenEdit={openEdit}
        onRequestDelete={setDeleteTarget}
        onToggleProjectFeatured={toggleProjectFeatured}
        onCycleProjectStatus={cycleProjectStatus}
        canDelete={canDelete}
      />
    ) : (
    <div className="min-h-screen w-full bg-slate-100 dark:bg-[#050811] text-slate-900 dark:text-slate-50 flex flex-col md:flex-row">
      {/* Left Slim Vertical Icon Rail */}
      <aside className="flex shrink-0 flex-row items-center justify-between gap-2 border-b border-slate-200/90 dark:border-white/[0.08] bg-slate-100 dark:bg-[#04070E] px-3 py-2.5 md:sticky md:top-0 md:h-screen md:w-[68px] md:flex-col md:border-b-0 md:border-r md:px-0 md:py-4">
          {/* Brand */}
          <Link
            href="/"
            title="Back to KrongDevs"
            className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform hover:scale-105"
          >
            <KrongLogoMark className="h-8 w-8" />
          </Link>

          {/* Primary Navigation Icons */}
          <nav
            aria-label="Admin sections"
            className="flex flex-row items-center gap-1 overflow-x-auto md:flex-col md:gap-2"
          >
            {NAV_ITEMS.map((item) => {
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
                    if (item.id !== "overview" && item.id !== "layout") {
                      setSelectedSection(item.id);
                    }
                    setSearch("");
                  }}
                  className={cn(
                    "relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all cursor-pointer",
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

          {/* Bottom Utility Icons + Avatar */}
          <div className="hidden md:flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={refreshAll}
              disabled={refreshing}
              title="Sync with Neon PostgreSQL"
              aria-label="Sync database"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 dark:text-slate-400 transition-colors hover:bg-slate-200/80 hover:dark:bg-white/[0.07] hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
            >
              <RefreshCw
                className={cn("h-4 w-4", refreshing && "animate-spin")}
              />
            </button>
            <Link
              href="/"
              title="View live website"
              aria-label="View live website"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 dark:text-slate-400 transition-colors hover:bg-slate-200/80 hover:dark:bg-white/[0.07] hover:text-slate-950 dark:hover:text-slate-100"
            >
              <ExternalLink className="h-4 w-4" />
            </Link>
            <div
              title={primaryMember ? primaryMember.name : "KrongDevs Admin"}
              className="relative mt-1 h-9 w-9 overflow-hidden rounded-full border border-amber-500/45 dark:border-amber-400/40 bg-amber-500/15"
            >
              {primaryMember?.avatarUrl ? (
                <Image
                  src={primaryMember.avatarUrl}
                  alt={primaryMember.name}
                  width={36}
                  height={36}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300">
                  KD
                </span>
              )}
            </div>
          </div>
        </aside>

        {/* Main Bento Workspace */}
        <main className="flex-1 min-w-0 flex flex-col gap-3.5 p-3 sm:p-4 lg:p-5 bg-slate-50 dark:bg-[#080D19]/90">
          {activeTab === "overview" ? (
            <>
              {/* TOP ROW: Big Hero Showcase (~8 col) + Sections Switcher (~4 col) */}
              <div className="grid flex-1 grid-cols-1 gap-3.5 lg:grid-cols-12">
                {/* Hero Showcase Card (mirrors the big room preview with floating pills) */}
                <section className="relative overflow-hidden rounded-[22px] border border-slate-200/90 dark:border-white/10 bg-gradient-to-br from-amber-50/70 via-white to-slate-100/90 dark:from-[#111B33] dark:via-[#0B1222] dark:to-[#060A13] p-5 sm:p-6 lg:col-span-8 flex flex-col justify-between min-h-[290px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-krong-grid opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_70%_30%,#000_20%,transparent_100%)]"
                  />

                  {/* Top Pills Bar */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-slate-100 dark:bg-[#050811]/75 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300 backdrop-blur-md">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live · Neon DB
                    </span>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <ColorModeToggle className="rounded-full" />
                      <AdminThemeToggle
                        theme={theme}
                        onChange={handleThemeChange}
                        variant="dark"
                        className="mr-1"
                      />
                      <UserButton afterSignOutUrl="/" showRoles />
                      {[
                        { label: "Projects", value: counts.projects },
                        { label: "Team", value: counts.team },
                        { label: "Pillars", value: counts.pillars },
                        { label: "FAQs", value: counts.faqs },
                      ].map((stat) => (
                        <span
                          key={stat.label}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100 dark:bg-[#050811]/70 px-3 py-1 text-[11px] backdrop-blur-md"
                        >
                          <span className="text-slate-600 dark:text-slate-400">{stat.label}</span>
                          <span className="font-mono font-bold text-slate-900 dark:text-slate-50">
                            {stat.value}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Featured Flagship Spotlight Content */}
                  {flagshipProject ? (
                    <div className="relative z-10 mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                      <div className="max-w-xl">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 dark:border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300">
                            <Sparkles className="h-2.5 w-2.5" />
                            Flagship Project
                          </span>
                          <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                            {flagshipProject.category}
                          </span>
                        </div>
                        <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                          {flagshipProject.name}
                          {flagshipProject.khmerName && (
                            <span className="ml-2.5 text-xl font-medium text-amber-700 dark:text-amber-300/90">
                              ({flagshipProject.khmerName})
                            </span>
                          )}
                        </h1>
                        <p className="mt-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                          {flagshipProject.tagline}
                        </p>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                          {flagshipProject.description}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <Button
                          size="sm"
                          onClick={() =>
                            openEdit("projects", flagshipProject.id)
                          }
                          className="h-9 gap-1.5 rounded-full px-4 text-xs font-semibold"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </Button>
                        <a
                          href={flagshipProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200/90 dark:border-white/15 bg-slate-200/80 dark:bg-white/[0.06] px-4 text-xs font-medium text-slate-900 dark:text-slate-100 backdrop-blur-md transition-colors hover:bg-slate-200 dark:hover:bg-white/[0.12]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="relative z-10 mt-8">
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                        Welcome to KrongDevs CMS
                      </h1>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        Create your first project to spotlight it here.
                      </p>
                    </div>
                  )}
                </section>

                {/* Right Sections Rail Card (mirrors the "Rooms" switcher + CTA) */}
                <section className="flex flex-col justify-between rounded-[22px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-5 lg:col-span-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        Sections
                      </h2>
                      <button
                        type="button"
                        onClick={refreshAll}
                        title="Sync all sections"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                      >
                        <RefreshCw
                          className={cn(
                            "h-3.5 w-3.5",
                            refreshing && "animate-spin"
                          )}
                        />
                      </button>
                    </div>

                    <div className="mt-4 space-y-2">
                      {CRUD_TABS.map((section) => {
                        const Icon = section.icon;
                        const active = selectedSection === section.id;
                        return (
                          <button
                            key={section.id}
                            type="button"
                            onClick={() => setSelectedSection(section.id)}
                            onDoubleClick={() => setActiveTab(section.id)}
                            className={cn(
                              "flex w-full items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all cursor-pointer",
                              active
                                ? "border-amber-500/45 dark:border-amber-400/40 bg-slate-200/80 dark:bg-white/[0.09] shadow-[0_8px_24px_-12px_rgba(245,158,11,0.5)]"
                                : "border-transparent bg-slate-100/80 dark:bg-white/[0.02] hover:border-slate-200/90 hover:dark:border-white/10 hover:bg-slate-100/80 hover:dark:bg-white/[0.05]"
                            )}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={cn(
                                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors",
                                  active
                                    ? "bg-amber-400 text-[#070B14]"
                                    : "bg-slate-200/80 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300"
                                )}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                                  {section.label}
                                </p>
                                <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                                  {counts[section.id]} record
                                  {counts[section.id] === 1 ? "" : "s"}
                                </p>
                              </div>
                            </div>

                            <span
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveTab(section.id);
                              }}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-amber-700 dark:hover:text-amber-300"
                              title={`Open ${section.label}`}
                            >
                              <ChevronRight className="h-4 w-4" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openCreate(selectedSection)}
                    className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-4 text-xs font-bold uppercase tracking-wider text-[#070B14] transition-all hover:bg-amber-300 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Add {selectedSectionMeta.singular}
                  </button>
                </section>
              </div>

              {/* BOTTOM ROW: 3 Bento Control Cards */}
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-12 lg:min-h-[340px]">
                {/* Bottom-Left: Project Catalog Card + 3 Stat Pills */}
                <section className="flex flex-col justify-between rounded-[22px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-5 lg:col-span-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        Project Catalog
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        Quick edit or toggle flagship banner
                      </p>
                    </div>
                    <MiniSwitch
                      checked={data.showcaseLayout.showFeaturedBanner}
                      onChange={() =>
                        patchQuickLayout({
                          showFeaturedBanner:
                            !data.showcaseLayout.showFeaturedBanner,
                        })
                      }
                      label="Toggle flagship banner"
                    />
                  </div>

                  <div className="mt-4 space-y-2">
                    {data.projects.slice(0, 3).map((project) => (
                      <div
                        key={project.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 dark:border-white/[0.07] bg-slate-50 dark:bg-[#060A13]/80 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {project.name}
                            </span>
                            {project.featured && (
                              <Sparkles className="h-3 w-3 shrink-0 text-amber-600 dark:text-amber-400" />
                            )}
                          </div>
                          <p className="truncate font-mono text-[10px] text-slate-600 dark:text-slate-400">
                            {project.filterTag} · {project.status}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEdit("projects", project.id)}
                            className="inline-flex h-7 items-center gap-1 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-2.5 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-amber-400/40 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                            Edit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 3 Pill Metrics matching the bottom of the Bedroom card */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      { label: "Active", value: activeProjectsCount },
                      { label: "Dev / Beta", value: inProgressCount },
                      { label: "Tags", value: categoryCount },
                    ].map((pill) => (
                      <div
                        key={pill.label}
                        className="flex items-center gap-2.5 rounded-2xl border border-slate-200/90 dark:border-white/[0.07] bg-slate-50 dark:bg-[#060A13] px-3 py-2"
                      >
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400/15 font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                          {pill.value}
                        </span>
                        <span className="truncate text-[11px] text-slate-600 dark:text-slate-400">
                          {pill.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Bottom-Center: Dark Accent Layout Control Card (mirrors the Smart Lamp card) */}
                <section className="flex flex-col justify-between rounded-[22px] border border-amber-400/20 bg-slate-100 dark:bg-[#050811] p-5 lg:col-span-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        Showcase Layout
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        Instant live homepage styling
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("layout")}
                      className="inline-flex h-7 items-center gap-1 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.05] px-2.5 text-[11px] font-medium text-amber-700 dark:text-amber-300 hover:bg-amber-500/15 cursor-pointer"
                    >
                      Designer
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Mode Pills (7 layouts) */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      { id: "bento", label: "Bento", icon: Sparkles },
                      { id: "grid", label: "Grid", icon: LayoutGrid },
                      { id: "list", label: "List", icon: List },
                      { id: "spotlight", label: "Spotlight", icon: Presentation },
                      { id: "magazine", label: "Magazine", icon: LayoutList },
                      { id: "timeline", label: "Timeline", icon: GitCommitVertical },
                      { id: "deck", label: "Deck", icon: LayoutTemplate },
                    ].map((mode) => {
                      const Icon = mode.icon;
                      const active =
                        data.showcaseLayout.layoutMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() =>
                            patchQuickLayout({
                              layoutMode:
                                mode.id as ShowcaseLayoutInput["layoutMode"],
                            })
                          }
                          className={cn(
                            "flex flex-col items-center gap-1.5 rounded-2xl border py-2.5 text-[11px] font-semibold transition-all cursor-pointer",
                            active
                              ? "border-amber-500/60 dark:border-amber-400/60 bg-amber-400 text-[#070B14]"
                              : "border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Category Filter Toggle */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/90 dark:border-white/[0.08] pt-3.5">
                    <div>
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        Category Filters
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Show filter pills on showcase
                      </p>
                    </div>
                    <MiniSwitch
                      checked={data.showcaseLayout.showFilters}
                      onChange={() =>
                        patchQuickLayout({
                          showFilters: !data.showcaseLayout.showFilters,
                        })
                      }
                      label="Toggle category filters"
                    />
                  </div>

                  {/* Thick Slider Pill for Max Key Features */}
                  <div className="mt-4 rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.05] px-4 py-2.5 flex items-center gap-3">
                    <Sparkles className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <input
                      type="range"
                      min={1}
                      max={8}
                      value={data.showcaseLayout.maxFeatures}
                      onChange={(e) =>
                        patchQuickLayout({ maxFeatures: Number(e.target.value) })
                      }
                      aria-label="Max key features"
                      className="flex-1 accent-amber-400"
                    />
                    <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300 w-7 text-right">
                      {data.showcaseLayout.maxFeatures}x
                    </span>
                  </div>
                </section>

                {/* Bottom-Right: Circular Readiness Ring Card (mirrors the Speakers dial card) */}
                <section className="flex flex-col justify-between rounded-[22px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-5 lg:col-span-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        Live Health
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        Active projects ratio
                      </p>
                    </div>
                    <MiniSwitch
                      checked={data.showcaseLayout.showSearch}
                      onChange={() =>
                        patchQuickLayout({
                          showSearch: !data.showcaseLayout.showSearch,
                        })
                      }
                      label="Toggle always show search"
                    />
                  </div>

                  {/* SVG Progress Ring */}
                  <div className="my-4 flex flex-col items-center justify-center">
                    <div className="relative h-28 w-28">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="7"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 42}`}
                          strokeDashoffset={`${
                            2 * Math.PI * 42 * (1 - activePercent / 100)
                          }`}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                          {activePercent}%
                        </span>
                        <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
                          {activeProjectsCount}/{data.projects.length} active
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Circular Action Controls */}
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={refreshAll}
                      title="Sync database"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:border-amber-400/40 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                    >
                      <RefreshCw
                        className={cn(
                          "h-4 w-4",
                          refreshing && "animate-spin"
                        )}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => openCreate("projects")}
                      title="Create new project"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-[#070B14] shadow-[0_0_24px_-6px_rgba(251,191,36,0.7)] hover:bg-amber-300 cursor-pointer"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                    <Link
                      href="/"
                      title="View live website"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:border-amber-400/40 hover:text-amber-700 dark:hover:text-amber-300"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </div>
                </section>
              </div>
            </>
          ) : (
            /* Sub-view Panel (Projects / Layout / Team / Pillars / Ecosystem / FAQs) */
            <div className="flex-1 rounded-[22px] border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B1221] p-5 sm:p-6">
              <div className="flex flex-col gap-4 border-b border-slate-200/90 dark:border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    <Database className="h-3 w-3" />
                    <span>KrongDevs CMS</span>
                  </div>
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
                    onChange={handleThemeChange}
                    variant="dark"
                  />
                  <UserButton afterSignOutUrl="/" showRoles />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("overview")}
                    className="h-9 gap-1.5 rounded-full text-xs"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    Overview
                  </Button>
                  {isCrudTab && currentCrudMeta && (
                    <Button
                      size="sm"
                      onClick={() => openCreate(currentCrudMeta.id)}
                      className="h-9 gap-1.5 rounded-full px-4 text-xs font-semibold"
                    >
                      <Plus className="h-4 w-4" />
                      New {currentCrudMeta.singular}
                    </Button>
                  )}
                </div>
              </div>

              {activeTab === "layout" ? (
                <div className="mt-5">
                  <LayoutDesigner
                    projects={data.projects}
                    initialLayout={data.showcaseLayout}
                    onSaved={(saved) => {
                      setData((prev) => ({ ...prev, showcaseLayout: saved }));
                      showToast("Layout saved & published");
                    }}
                  />
                </div>
              ) : (
                <div className="mt-5 space-y-4">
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

                  <div className="space-y-3">
                    {activeTab === "projects" &&
                      (filteredProjects.length === 0 ? (
                        <EmptyState
                          label="projects"
                          onAdd={() => openCreate("projects")}
                        />
                      ) : (
                        filteredProjects.map((project) => (
                          <div
                            key={project.id}
                            className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50 dark:bg-[#060A13]/85 p-4 transition-colors hover:border-amber-400/30 lg:flex-row lg:items-center lg:justify-between"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">
                                  {project.name}
                                </h3>
                                {project.khmerName && (
                                  <span className="text-sm text-amber-700 dark:text-amber-300/90">
                                    ({project.khmerName})
                                  </span>
                                )}
                                <Badge
                                  variant="secondary"
                                  className="font-mono text-[10px]"
                                >
                                  {project.filterTag}
                                </Badge>
                                <button
                                  type="button"
                                  onClick={() => cycleProjectStatus(project)}
                                  title="Click to cycle status"
                                  className="cursor-pointer"
                                >
                                  <Badge
                                    variant={
                                      project.status === "Active"
                                        ? "success"
                                        : "dev"
                                    }
                                    className="font-mono text-[10px]"
                                  >
                                    {project.status}
                                  </Badge>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleProjectFeatured(project)}
                                  className={cn(
                                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] transition-colors cursor-pointer",
                                    project.featured
                                      ? "border-amber-500/45 dark:border-amber-400/40 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                      : "border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.03] text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200"
                                  )}
                                >
                                  <Sparkles className="h-2.5 w-2.5" />
                                  {project.featured ? "Flagship" : "Standard"}
                                </button>
                              </div>
                              <p className="mt-1 text-xs text-amber-700 dark:text-amber-400/90">
                                {project.tagline}
                              </p>
                              <p className="mt-1 line-clamp-1 text-xs text-slate-600 dark:text-slate-400">
                                {project.description}
                              </p>
                              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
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
                                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25 hover:text-slate-950 dark:hover:text-white"
                                title="Open GitHub"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                              <RowActions
                                onEdit={() => openEdit("projects", project.id)}
                                onDelete={
                                  canDelete
                                    ? () =>
                                        setDeleteTarget({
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
                        <EmptyState
                          label="team members"
                          onAdd={() => openCreate("team")}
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
                                <Badge
                                  variant="secondary"
                                  className="font-mono text-[10px]"
                                >
                                  @{member.handle}
                                </Badge>
                              </div>
                              <p className="mt-0.5 text-xs text-amber-600 dark:text-amber-400">
                                {member.role}
                              </p>
                              <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                                {member.bio}
                              </p>
                            </div>
                            <RowActions
                              onEdit={() => openEdit("team", member.id)}
                              onDelete={
                                canDelete
                                  ? () =>
                                      setDeleteTarget({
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
                        <EmptyState
                          label="pillars"
                          onAdd={() => openCreate("pillars")}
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
                                <Badge
                                  variant="secondary"
                                  className="font-mono text-[10px]"
                                >
                                  {pillar.iconName}
                                </Badge>
                              </div>
                              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                                {pillar.description}
                              </p>
                              <p className="mt-1.5 font-mono text-[11px] text-amber-700 dark:text-amber-300/80">
                                {pillar.meta}
                              </p>
                            </div>
                            <RowActions
                              onEdit={() => openEdit("pillars", pillar.id)}
                              onDelete={
                                canDelete
                                  ? () =>
                                      setDeleteTarget({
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
                        <EmptyState
                          label="ecosystem items"
                          onAdd={() => openCreate("ecosystem")}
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
                                <Badge variant="secondary" className="text-[10px]">
                                  {item.badge}
                                </Badge>
                              </div>
                              <p className="mt-1 font-mono text-[11px] text-slate-500">
                                key: {item.key} · icon: {item.iconName} · order:{" "}
                                {item.sortOrder}
                              </p>
                            </div>
                            <RowActions
                              onEdit={() => openEdit("ecosystem", item.id)}
                              onDelete={
                                canDelete
                                  ? () =>
                                      setDeleteTarget({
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
                        <EmptyState
                          label="FAQs"
                          onAdd={() => openCreate("faqs")}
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
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                {faq.answer}
                              </p>
                            </div>
                            <RowActions
                              onEdit={() => openEdit("faqs", faq.id)}
                              onDelete={
                                canDelete
                                  ? () =>
                                      setDeleteTarget({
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
            </div>
          )}
        </main>
    </div>
    )}

      {/* Create / Edit Modals */}
      {modalMode && modalTab === "projects" && (
        <ProjectFormModal
          item={editingProject}
          saving={saving}
          error={formError}
          onClose={closeModal}
          onSubmit={handleSave}
        />
      )}
      {modalMode && modalTab === "team" && (
        <TeamFormModal
          item={editingTeam}
          saving={saving}
          error={formError}
          onClose={closeModal}
          onSubmit={handleSave}
        />
      )}
      {modalMode && modalTab === "pillars" && (
        <PillarFormModal
          item={editingPillar}
          saving={saving}
          error={formError}
          onClose={closeModal}
          onSubmit={handleSave}
        />
      )}
      {modalMode && modalTab === "ecosystem" && (
        <EcosystemFormModal
          item={editingEcosystem}
          saving={saving}
          error={formError}
          onClose={closeModal}
          onSubmit={handleSave}
        />
      )}
      {modalMode && modalTab === "faqs" && (
        <FaqFormModal
          item={editingFaq}
          saving={saving}
          error={formError}
          onClose={closeModal}
          onSubmit={handleSave}
        />
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <ConfirmDeleteModal
          label={deleteTarget.label}
          deleting={deleting}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-amber-500/40 dark:border-amber-400/35 bg-slate-50 dark:bg-[#0D1527]/95 px-4 py-2 text-xs font-medium text-amber-900 dark:text-amber-200 shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}

function RowActions({
  onEdit,
  onDelete,
}: {
  onEdit: () => void;
  onDelete?: () => void;
}) {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onEdit}
        className="h-8 gap-1.5 rounded-full px-3 text-xs"
      >
        <Pencil className="h-3.5 w-3.5" />
        Edit
      </Button>
      {onDelete && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onDelete}
          className="h-8 gap-1.5 rounded-full border-red-500/25 px-3 text-xs text-red-700 dark:text-red-300 hover:border-red-500/50 hover:bg-red-500/15 hover:text-red-200"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove
        </Button>
      )}
    </div>
  );
}

function EmptyState({
  label,
  onAdd,
}: {
  label: string;
  onAdd: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200/90 dark:border-white/15 bg-slate-100/80 dark:bg-white/[0.015] p-10 text-center">
      <p className="text-sm text-slate-600 dark:text-slate-400">No {label} found.</p>
      <Button
        size="sm"
        onClick={onAdd}
        className="mt-4 gap-1.5 rounded-full px-4"
      >
        <Plus className="h-3.5 w-3.5" />
        Add first item
      </Button>
    </div>
  );
}
