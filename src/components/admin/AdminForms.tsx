"use client";

import * as React from "react";
import {
  Blocks,
  Check,
  Container,
  Cpu,
  Database,
  Fingerprint,
  GitBranch,
  Globe,
  HelpCircle,
  Layers,
  Lock,
  Package,
  Plus,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ECOSYSTEM_ICONS,
  PILLAR_ICONS,
  PROJECT_ICONS,
  PROJECT_STATUSES,
  slugify,
} from "@/lib/validation";
import type {
  DynamicEcosystemItem,
  DynamicFaqItem,
  DynamicFeaturePillar,
  DynamicProject,
  DynamicTeamMember,
} from "@/lib/queries";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-amber-500/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/15 dark:border-white/10 dark:bg-[#060A13] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-amber-400/60 dark:focus:bg-[#080E1B] dark:focus:ring-amber-400/15";

const labelClass =
  "block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5";

const sectionCardClass =
  "rounded-xl border border-slate-200 bg-slate-50/80 p-4 space-y-4 dark:border-white/[0.08] dark:bg-white/[0.02]";

const PROJECT_ICON_MAP: Record<
  string,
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

const PILLAR_ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  server: Server,
  "git-branch": GitBranch,
  "shield-check": ShieldCheck,
};

const ECOSYSTEM_ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  container: Container,
  package: Package,
  blocks: Blocks,
  layers: Layers,
};

function ModalShell({
  title,
  subtitle,
  icon,
  maxWidth = "max-w-2xl",
  formId,
  submitLabel,
  saving = false,
  footerHint,
  danger = false,
  onConfirm,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  maxWidth?: string;
  formId?: string;
  submitLabel?: string;
  saving?: boolean;
  footerHint?: string;
  danger?: boolean;
  onConfirm?: () => void;
  onClose: () => void;
  children: React.ReactNode;
}) {
  React.useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={cn(
          "relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#0A101F] dark:shadow-[0_24px_80px_rgba(0,0,0,0.75)]",
          maxWidth
        )}
      >
        {/* Fixed Header */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6 dark:border-white/10 dark:bg-[#0B1221]">
          <div className="flex min-w-0 items-center gap-3.5">
            {icon && (
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:border-amber-400/25 dark:text-amber-400">
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
                {title}
              </h2>
              {subtitle && (
                <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-400">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-white/20 dark:hover:bg-white/[0.1] dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {children}
        </div>

        {/* Fixed Footer */}
        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:border-white/10 dark:bg-[#080D19]">
          <p className="text-[11px] text-slate-500">
            {footerHint ?? "Changes sync immediately with Neon PostgreSQL."}
          </p>
          <div className="flex items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-9 px-4 text-xs"
            >
              Cancel
            </Button>
            {formId ? (
              <Button
                type="submit"
                form={formId}
                disabled={saving}
                className="h-9 px-5 text-xs font-semibold"
              >
                {saving ? "Saving..." : submitLabel}
              </Button>
            ) : onConfirm ? (
              <Button
                type="button"
                onClick={onConfirm}
                disabled={saving}
                className={cn(
                  "h-9 px-5 text-xs font-semibold",
                  danger && "bg-red-600 text-white hover:bg-red-500"
                )}
              >
                {saving ? "Removing..." : submitLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="mb-4 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-700 dark:text-red-200">
      {message}
    </div>
  );
}

function SectionHeading({
  title,
  meta,
}: {
  title: string;
  meta?: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 pb-2 dark:border-white/[0.06]">
      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300/90">
        {title}
      </span>
      {meta && <span className="font-mono text-[10px] text-slate-500">{meta}</span>}
    </div>
  );
}

function TagChipInput({
  label,
  values,
  onChange,
  placeholder,
}: {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  placeholder: string;
}) {
  const [draft, setDraft] = React.useState("");

  const addDraft = (raw: string) => {
    const items = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (items.length === 0) return;
    const merged = [...values];
    for (const item of items) {
      if (!merged.includes(item)) merged.push(item);
    }
    onChange(merged);
    setDraft("");
  };

  return (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-300 bg-white dark:border-white/10 dark:bg-[#060A13] p-2 focus-within:border-amber-400/60 focus-within:ring-2 focus-within:ring-amber-400/15">
        {values.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:border-amber-400/25 dark:bg-amber-500/10 dark:text-amber-200"
          >
            {tag}
            <button
              type="button"
              onClick={() => onChange(values.filter((v) => v !== tag))}
              className="text-amber-700/80 hover:text-amber-900 dark:text-amber-300/70 dark:hover:text-amber-200 cursor-pointer"
              aria-label={`Remove ${tag}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <div className="flex min-w-[140px] flex-1 items-center gap-1">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addDraft(draft);
              } else if (e.key === "Backspace" && !draft && values.length > 0) {
                onChange(values.slice(0, -1));
              }
            }}
            onBlur={() => addDraft(draft)}
            placeholder={values.length === 0 ? placeholder : "Add tag..."}
            className="w-full bg-transparent px-1.5 py-1 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          {draft.trim() && (
            <button
              type="button"
              onClick={() => addDraft(draft)}
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-500/20 text-amber-700 hover:bg-amber-500/30 dark:text-amber-300 cursor-pointer"
              aria-label="Add tag"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
      <p className="mt-1 text-[10px] text-slate-500">
        Press Enter or comma to add chips.
      </p>
    </div>
  );
}

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function ProjectFormModal({
  item,
  saving,
  error,
  onClose,
  onSubmit,
}: {
  item: DynamicProject | null;
  saving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (payload: Record<string, unknown>) => void;
}) {
  const formId = "project-editor-form";
  const [name, setName] = React.useState(item?.name ?? "");
  const [slug, setSlug] = React.useState(item?.slug ?? "");
  const [slugTouched, setSlugTouched] = React.useState(Boolean(item));
  const [khmerName, setKhmerName] = React.useState(item?.khmerName ?? "");
  const [category, setCategory] = React.useState(item?.category ?? "");
  const [filterTag, setFilterTag] = React.useState(item?.filterTag ?? "");
  const [icon, setIcon] = React.useState<string>(item?.icon ?? "shield");
  const [status, setStatus] = React.useState<string>(item?.status ?? "Active");
  const [featured, setFeatured] = React.useState(Boolean(item?.featured));
  const [tagline, setTagline] = React.useState(item?.tagline ?? "");
  const [description, setDescription] = React.useState(item?.description ?? "");
  const [stack, setStack] = React.useState<string[]>(item?.stack ?? []);
  const [featuresText, setFeaturesText] = React.useState(
    (item?.features ?? []).join("\n")
  );
  const [websiteUrl, setWebsiteUrl] = React.useState(item?.websiteUrl ?? "");
  const [githubUrl, setGithubUrl] = React.useState(item?.githubUrl ?? "");
  const [sortOrder, setSortOrder] = React.useState(item?.sortOrder ?? 0);

  const featuresList = splitLines(featuresText);
  const SelectedIcon = PROJECT_ICON_MAP[icon] ?? ShieldCheck;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      slug: slug || slugify(name),
      khmerName: khmerName || null,
      category,
      filterTag,
      icon,
      status,
      featured,
      tagline,
      description,
      stack,
      features: featuresList,
      websiteUrl: websiteUrl || null,
      githubUrl,
      sortOrder: Number(sortOrder) || 0,
    });
  };

  return (
    <ModalShell
      title={item ? `Edit ${item.name}` : "Create Project"}
      subtitle={
        item
          ? `Slug: /${item.slug} · Update showcase details and highlights.`
          : "Add a new open-source infrastructure tool to the showcase."
      }
      icon={<SelectedIcon className="h-5 w-5" />}
      maxWidth="max-w-5xl"
      formId={formId}
      submitLabel={item ? "Save Changes" : "Create Project"}
      saving={saving}
      footerHint="Required fields are marked with *. Press Esc to close."
      onClose={onClose}
    >
      <ErrorBanner message={error} />

      <form
        id={formId}
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 lg:grid-cols-12"
      >
        {/* Left: Structured Form Sections */}
        <div className="space-y-4 lg:col-span-7">
          {/* Identity */}
          <div className={sectionCardClass}>
            <SectionHeading title="Identity" meta="Core naming" />
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Project Name *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (!slugTouched) setSlug(slugify(e.target.value));
                  }}
                  placeholder="AngkorGate"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Slug *</label>
                <input
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(e.target.value);
                  }}
                  placeholder="angkorgate"
                  className={cn(inputClass, "font-mono text-xs")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Khmer Name</label>
                <input
                  value={khmerName}
                  onChange={(e) => setKhmerName(e.target.value)}
                  placeholder="បន្ទាយ"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Category *</label>
                <input
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="CI/CD Automation"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Filter Pill *</label>
                <input
                  required
                  value={filterTag}
                  onChange={(e) => setFilterTag(e.target.value)}
                  placeholder="CI/CD"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Appearance & Status */}
          <div className={sectionCardClass}>
            <SectionHeading title="Appearance & Status" meta="Icon · state · order" />

            <div>
              <label className={labelClass}>Project Icon</label>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {PROJECT_ICONS.map((key) => {
                  const Icon = PROJECT_ICON_MAP[key] ?? ShieldCheck;
                  const active = icon === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setIcon(key)}
                      title={key}
                      className={cn(
                        "flex h-10 flex-col items-center justify-center rounded-xl border transition-all cursor-pointer",
                        active
                          ? "border-amber-500/60 bg-amber-500/15 text-amber-700 shadow-sm dark:border-amber-400/60 dark:bg-amber-500/20 dark:text-amber-300 dark:shadow-[0_0_16px_-6px_rgba(245,158,11,0.7)]"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-[#060A13] dark:text-slate-400 dark:hover:border-white/25 dark:hover:text-slate-200"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <label className={labelClass}>Status</label>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-300 bg-white dark:border-white/10 dark:bg-[#060A13] p-1">
                  {PROJECT_STATUSES.map((s) => {
                    const active = status === s;
                    const dotColor =
                      s === "In Development"
                        ? "bg-amber-400"
                        : s === "Beta"
                          ? "bg-sky-400"
                          : "bg-emerald-400";
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatus(s)}
                        className={cn(
                          "inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap",
                          active
                            ? "bg-white text-slate-900 shadow-sm dark:bg-white/[0.1] dark:text-white"
                            : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                        )}
                      >
                        <span className={cn("h-1.5 w-1.5 rounded-full", dotColor)} />
                        <span>{s === "In Development" ? "In Dev" : s}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-4">
                <label className={labelClass}>Sort Order</label>
                <input
                  type="number"
                  min={0}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                  className={cn(inputClass, "font-mono")}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFeatured((prev) => !prev)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all cursor-pointer",
                featured
                  ? "border-amber-400/45 bg-amber-500/12"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-white/10 dark:bg-[#060A13] dark:hover:border-white/20"
              )}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles
                  className={cn(
                    "h-4 w-4",
                    featured ? "text-amber-600 dark:text-amber-400" : "text-slate-500"
                  )}
                />
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Featured Flagship Banner
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Display as the wide split hero card in Bento layout
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "relative inline-flex h-5 w-9 shrink-0 rounded-full border transition-colors",
                  featured
                    ? "border-amber-400/60 bg-amber-500/30"
                    : "border-slate-300 bg-slate-200 dark:border-white/15 dark:bg-white/[0.06]"
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-3.5 w-3.5 rounded-full transition-transform",
                    featured
                      ? "translate-x-4 bg-amber-400"
                      : "translate-x-0.5 bg-slate-400"
                  )}
                />
              </span>
            </button>
          </div>

          {/* Content & Highlights */}
          <div className={sectionCardClass}>
            <SectionHeading title="Content & Highlights" />

            <div>
              <label className={labelClass}>Tagline *</label>
              <input
                required
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="One Gateway. Every Identity."
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Description *</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what this project does..."
                className={inputClass}
              />
            </div>

            <TagChipInput
              label="Tech Stack"
              values={stack}
              onChange={setStack}
              placeholder="Next.js, NestJS, PostgreSQL..."
            />

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className={cn(labelClass, "mb-0")}>
                  Key Features (one per line)
                </label>
                <span className="font-mono text-[10px] font-medium text-amber-700 dark:text-amber-400/90">
                  {featuresList.length} item(s)
                </span>
              </div>
              <textarea
                rows={4}
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                placeholder={"OAuth 2.0, OIDC & centralized SSO\nPasskeys / WebAuthn (FIDO2)"}
                className={inputClass}
              />
            </div>
          </div>

          {/* Links */}
          <div className={sectionCardClass}>
            <SectionHeading title="Links" meta="Public destinations" />
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Website URL</label>
                <input
                  type="url"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://example.krongdevs.org"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>GitHub URL *</label>
                <input
                  required
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/krongdevs/project"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Sticky Live Card Preview */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-0 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Live Card Preview
              </span>
              {featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:border-amber-400/30 dark:text-amber-300">
                  <Sparkles className="h-2.5 w-2.5" />
                  Flagship
                </span>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-amber-50/50 via-white to-slate-50 p-5 shadow-md dark:border-white/10 dark:from-[#0E172B] dark:via-[#091020] dark:to-[#060A13] dark:shadow-xl">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:border-amber-400/25 dark:text-amber-400">
                    <SelectedIcon className="h-4.5 w-4.5" />
                  </span>
                  <span className="truncate font-mono text-[11px] text-slate-600 dark:text-slate-400">
                    {category || "Category Name"}
                  </span>
                </div>
                <Badge
                  variant={status === "Active" ? "success" : "dev"}
                  className="shrink-0 font-mono text-[10px]"
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      status === "In Development"
                        ? "bg-amber-400"
                        : status === "Beta"
                          ? "bg-sky-400"
                          : "bg-emerald-400"
                    )}
                  />
                  {status}
                </Badge>
              </div>

              <div className="mt-4">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    {name || "Project Name"}
                  </h3>
                  {khmerName && (
                    <span className="text-sm font-medium text-amber-700 dark:text-amber-300/90">
                      ({khmerName})
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                  {tagline || "Your concise project tagline"}
                </p>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300/90">
                {description ||
                  "Write a short summary explaining what this open-source tool solves."}
              </p>

              {featuresList.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-3.5 dark:border-white/[0.06]">
                  {featuresList.slice(0, 4).map((feat, idx) => (
                    <li
                      key={`${feat}-${idx}`}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              {stack.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-center gap-2 border-t border-slate-200 pt-3.5 dark:border-white/[0.08]">
                {websiteUrl && (
                  <span className="inline-flex h-8 flex-1 items-center justify-center rounded-lg border border-amber-500/35 bg-amber-500/12 text-[11px] font-semibold text-amber-800 dark:border-amber-400/35 dark:text-amber-300">
                    Visit Website
                  </span>
                )}
                <span className="inline-flex h-8 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
                  GitHub
                </span>
              </div>
            </div>

            {filterTag && (
              <p className="text-center font-mono text-[10px] text-slate-500">
                Appears under filter pill{" "}
                <span className="text-amber-700 dark:text-amber-300">{filterTag}</span>
              </p>
            )}
          </div>
        </div>
      </form>
    </ModalShell>
  );
}

export function TeamFormModal({
  item,
  saving,
  error,
  onClose,
  onSubmit,
}: {
  item: DynamicTeamMember | null;
  saving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (payload: Record<string, unknown>) => void;
}) {
  const formId = "team-editor-form";
  const [name, setName] = React.useState(item?.name ?? "");
  const [handle, setHandle] = React.useState(item?.handle ?? "");
  const [role, setRole] = React.useState(item?.role ?? "");
  const [bio, setBio] = React.useState(item?.bio ?? "");
  const [location, setLocation] = React.useState(item?.location ?? "");
  const [avatarUrl, setAvatarUrl] = React.useState(item?.avatarUrl ?? "");
  const [githubUrl, setGithubUrl] = React.useState(item?.githubUrl ?? "");
  const [focusAreas, setFocusAreas] = React.useState<string[]>(
    item?.focusAreas ?? []
  );
  const [sortOrder, setSortOrder] = React.useState(item?.sortOrder ?? 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      name,
      handle,
      role,
      bio,
      location: location || null,
      avatarUrl: avatarUrl || null,
      githubUrl,
      focusAreas,
      sortOrder: Number(sortOrder) || 0,
    });
  };

  return (
    <ModalShell
      title={item ? `Edit ${item.name}` : "Add Team Member"}
      subtitle="Displayed in the People Behind KrongDevs section."
      icon={<Users className="h-5 w-5" />}
      formId={formId}
      submitLabel={item ? "Save Changes" : "Add Member"}
      saving={saving}
      onClose={onClose}
    >
      <ErrorBanner message={error} />
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <div className={sectionCardClass}>
          <SectionHeading title="Profile" />
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>GitHub Handle *</label>
              <input
                required
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="whospiko"
                className={cn(inputClass, "font-mono text-xs")}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Role *</label>
            <input
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Core Maintainer · DevOps Engineer"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Bio *</label>
            <textarea
              required
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div className={sectionCardClass}>
          <SectionHeading title="Links & Focus Areas" />
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label className={labelClass}>Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Cambodia"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Avatar URL / Path</label>
              <input
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="/team/whospiko.jpg"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Sort Order</label>
              <input
                type="number"
                min={0}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className={cn(inputClass, "font-mono")}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>GitHub URL *</label>
            <input
              required
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username"
              className={inputClass}
            />
          </div>
          <TagChipInput
            label="Focus Areas"
            values={focusAreas}
            onChange={setFocusAreas}
            placeholder="Full-Stack, DevOps, Security"
          />
        </div>
      </form>
    </ModalShell>
  );
}

export function PillarFormModal({
  item,
  saving,
  error,
  onClose,
  onSubmit,
}: {
  item: DynamicFeaturePillar | null;
  saving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (payload: Record<string, unknown>) => void;
}) {
  const formId = "pillar-editor-form";
  const [title, setTitle] = React.useState(item?.title ?? "");
  const [key, setKey] = React.useState(item?.key ?? "");
  const [keyTouched, setKeyTouched] = React.useState(Boolean(item));
  const [description, setDescription] = React.useState(item?.description ?? "");
  const [iconName, setIconName] = React.useState<string>(
    item?.iconName ?? "server"
  );
  const [meta, setMeta] = React.useState(item?.meta ?? "");
  const [sortOrder, setSortOrder] = React.useState(item?.sortOrder ?? 0);

  const SelectedIcon = PILLAR_ICON_MAP[iconName] ?? Server;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      key: key || slugify(title),
      title,
      description,
      iconName,
      meta,
      sortOrder: Number(sortOrder) || 0,
    });
  };

  return (
    <ModalShell
      title={item ? `Edit "${item.title}"` : "Add Engineering Pillar"}
      subtitle="Displayed in the Why KrongDevs section."
      icon={<SelectedIcon className="h-5 w-5" />}
      formId={formId}
      submitLabel={item ? "Save Changes" : "Add Pillar"}
      saving={saving}
      onClose={onClose}
    >
      <ErrorBanner message={error} />
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <div className={sectionCardClass}>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Title *</label>
              <input
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!keyTouched) setKey(slugify(e.target.value));
                }}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Unique Key *</label>
              <input
                required
                value={key}
                onChange={(e) => {
                  setKeyTouched(true);
                  setKey(e.target.value);
                }}
                className={cn(inputClass, "font-mono text-xs")}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Icon</label>
            <div className="grid grid-cols-3 gap-2">
              {PILLAR_ICONS.map((icon) => {
                const Icon = PILLAR_ICON_MAP[icon] ?? Server;
                const active = iconName === icon;
                return (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setIconName(icon)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-medium transition-all cursor-pointer",
                      active
                        ? "border-amber-500/60 bg-amber-500/15 text-amber-800 dark:border-amber-400/60 dark:bg-amber-500/20 dark:text-amber-200"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-[#060A13] dark:text-slate-400 dark:hover:border-white/25"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{icon}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className={labelClass}>Description *</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className={labelClass}>Meta Footer *</label>
              <input
                required
                value={meta}
                onChange={(e) => setMeta(e.target.value)}
                placeholder="docker · k3s · helm"
                className={cn(inputClass, "font-mono text-xs")}
              />
            </div>
            <div>
              <label className={labelClass}>Sort Order</label>
              <input
                type="number"
                min={0}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className={cn(inputClass, "font-mono")}
              />
            </div>
          </div>
        </div>
      </form>
    </ModalShell>
  );
}

export function EcosystemFormModal({
  item,
  saving,
  error,
  onClose,
  onSubmit,
}: {
  item: DynamicEcosystemItem | null;
  saving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (payload: Record<string, unknown>) => void;
}) {
  const formId = "ecosystem-editor-form";
  const [label, setLabel] = React.useState(item?.label ?? "");
  const [key, setKey] = React.useState(item?.key ?? "");
  const [keyTouched, setKeyTouched] = React.useState(Boolean(item));
  const [badge, setBadge] = React.useState(item?.badge ?? "");
  const [iconName, setIconName] = React.useState<string>(
    item?.iconName ?? "container"
  );
  const [sortOrder, setSortOrder] = React.useState(item?.sortOrder ?? 0);

  const SelectedIcon = ECOSYSTEM_ICON_MAP[iconName] ?? Container;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      key: key || slugify(label),
      label,
      badge,
      iconName,
      sortOrder: Number(sortOrder) || 0,
    });
  };

  return (
    <ModalShell
      title={item ? `Edit "${item.label}"` : "Add Ecosystem Item"}
      subtitle="Displayed in the Ecosystem & Distribution strip."
      icon={<SelectedIcon className="h-5 w-5" />}
      formId={formId}
      submitLabel={item ? "Save Changes" : "Add Item"}
      saving={saving}
      onClose={onClose}
    >
      <ErrorBanner message={error} />
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <div className={sectionCardClass}>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Label *</label>
              <input
                required
                value={label}
                onChange={(e) => {
                  setLabel(e.target.value);
                  if (!keyTouched) setKey(slugify(e.target.value));
                }}
                placeholder="ghcr.io/krongdevs/*"
                className={cn(inputClass, "font-mono text-xs")}
              />
            </div>
            <div>
              <label className={labelClass}>Unique Key *</label>
              <input
                required
                value={key}
                onChange={(e) => {
                  setKeyTouched(true);
                  setKey(e.target.value);
                }}
                className={cn(inputClass, "font-mono text-xs")}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Icon</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {ECOSYSTEM_ICONS.map((icon) => {
                const Icon = ECOSYSTEM_ICON_MAP[icon] ?? Container;
                const active = iconName === icon;
                return (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setIconName(icon)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-medium transition-all cursor-pointer",
                      active
                        ? "border-amber-500/60 bg-amber-500/15 text-amber-800 dark:border-amber-400/60 dark:bg-amber-500/20 dark:text-amber-200"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-[#060A13] dark:text-slate-400 dark:hover:border-white/25"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{icon}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className={labelClass}>Badge *</label>
              <input
                required
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="Container Registry"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Sort Order</label>
              <input
                type="number"
                min={0}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className={cn(inputClass, "font-mono")}
              />
            </div>
          </div>
        </div>
      </form>
    </ModalShell>
  );
}

export function FaqFormModal({
  item,
  saving,
  error,
  onClose,
  onSubmit,
}: {
  item: DynamicFaqItem | null;
  saving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (payload: Record<string, unknown>) => void;
}) {
  const formId = "faq-editor-form";
  const [question, setQuestion] = React.useState(item?.question ?? "");
  const [answer, setAnswer] = React.useState(item?.answer ?? "");
  const [sortOrder, setSortOrder] = React.useState(item?.sortOrder ?? 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      question,
      answer,
      sortOrder: Number(sortOrder) || 0,
    });
  };

  return (
    <ModalShell
      title={item ? "Edit FAQ" : "Add FAQ"}
      subtitle="Shown in the Frequently Asked Questions section & JSON-LD schema."
      icon={<HelpCircle className="h-5 w-5" />}
      formId={formId}
      submitLabel={item ? "Save Changes" : "Add FAQ"}
      saving={saving}
      onClose={onClose}
    >
      <ErrorBanner message={error} />
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <div className={sectionCardClass}>
          <div>
            <label className={labelClass}>Question *</label>
            <input
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Answer *</label>
            <textarea
              required
              rows={5}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="max-w-[160px]">
            <label className={labelClass}>Sort Order</label>
            <input
              type="number"
              min={0}
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className={cn(inputClass, "font-mono")}
            />
          </div>
        </div>
      </form>
    </ModalShell>
  );
}

export function ConfirmDeleteModal({
  label,
  deleting,
  onClose,
  onConfirm,
}: {
  label: string;
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <ModalShell
      title="Confirm Removal"
      subtitle="This action permanently deletes the record from PostgreSQL."
      maxWidth="max-w-md"
      submitLabel="Remove"
      saving={deleting}
      danger
      footerHint="This cannot be undone."
      onConfirm={onConfirm}
      onClose={onClose}
    >
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Are you sure you want to remove{" "}
        <span className="font-semibold text-slate-900 dark:text-white">{label}</span> from your
        KrongDevs database?
      </p>
    </ModalShell>
  );
}
