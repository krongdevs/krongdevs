"use client";

import * as React from "react";
// import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Blocks,
  ChevronDown,
  Container,
  Cpu,
  Database,
  Fingerprint,
  GitBranch,
  Globe,
  Lock,
  Layers,
  MapPin,
  Menu,
  MessageSquareCode,
  Package,
  Play,
  Server,
  // Settings2,
  Shield,
  ShieldCheck,
  Terminal,
  Workflow,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { KrongLogoMark } from "@/components/KrongLogo";
import { Footer } from "@/components/Footer";
import { HomeThemeToggle, useHomeTheme } from "@/components/HomeThemeContext";
import { ColorModeToggle } from "@/components/ColorModeContext";
import { ProjectsBentoGrid } from "@/components/ProjectsBentoGrid";
import { siteConfig } from "@/data/site";
import type { ProjectIconKey } from "@/data/projects";
import type {
  DynamicEcosystemItem,
  DynamicFaqItem,
  DynamicFeaturePillar,
  DynamicProject,
  DynamicTeamMember,
  SiteDataBundle,
} from "@/lib/queries";
import { cn } from "@/lib/utils";

/** Matches active canvas background token so cutout notches blend seamlessly */
const FRAME_BG = "var(--background)";

const PROJECT_ICONS: Record<
  ProjectIconKey,
  React.ComponentType<{ className?: string }>
> = {
  fingerprint: Fingerprint,
  workflow: Workflow,
  lock: Lock,
  shield: Shield,
  terminal: Terminal,
  cpu: Cpu,
  globe: Globe,
  database: Database,
};

const PILLAR_ICONS: Record<
  DynamicFeaturePillar["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  server: Server,
  "git-branch": GitBranch,
  "shield-check": ShieldCheck,
};

const ECOSYSTEM_ICONS: Record<
  DynamicEcosystemItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  container: Container,
  package: Package,
  blocks: Blocks,
  layers: Layers,
};

interface HeroSlide {
  id: string;
  indexLabel: string;
  headlineLines: [string, string, string];
  cardTitle: string;
  cardDescription: string;
  cardCtaLabel: string;
  cardCtaHref: string;
  cardExternal?: boolean;
  actionLabel: string;
  objectPosition: string;
}

function buildHeroSlides(projects: DynamicProject[]): HeroSlide[] {
  const baseSlide: HeroSlide = {
    id: "overview",
    indexLabel: "01",
    headlineLines: ["INFRASTRUCTURE", "THAT GOES BEYOND", "COMPLEXITY"],
    cardTitle: "EXPLORE KRONGDEVS",
    cardDescription:
      "Self-hosted, open-source identity, CI/CD, and zero-knowledge security tools crafted in Phnom Penh for modern engineering teams.",
    cardCtaLabel: "Explore Projects",
    cardCtaHref: "#projects",
    actionLabel: "WATCH OVERVIEW",
    objectPosition: "center 46%",
  };

  const projectSlides: HeroSlide[] = projects.slice(0, 3).map((project, idx) => {
    const words = project.tagline
      .replace(/\.$/, "")
      .toUpperCase()
      .split(/\s+/)
      .filter(Boolean);

    const line1 = project.name.toUpperCase();
    const line2 = words.slice(0, 2).join(" ") || "BUILT FOR TEAMS";
    const line3 = words.slice(2, 5).join(" ") || project.filterTag.toUpperCase();

    return {
      id: project.id,
      indexLabel: String(idx + 2).padStart(2, "0"),
      headlineLines: [line1, line2, line3],
      cardTitle: `${project.name.toUpperCase()}${project.khmerName ? ` · ${project.khmerName}` : ""}`,
      cardDescription: project.description,
      cardCtaLabel: `Explore ${project.name}`,
      cardCtaHref: project.websiteUrl ?? project.githubUrl,
      cardExternal: true,
      actionLabel: "WATCH OVERVIEW",
      objectPosition:
        idx === 0 ? "58% 44%" : idx === 1 ? "42% 48%" : "50% 42%",
    };
  });

  return [baseSlide, ...projectSlides];
}

function NotchFilletTopRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
    >
      <path d="M0 0 A28 28 0 0 1 28 28 L28 0 Z" fill={FRAME_BG} />
    </svg>
  );
}

function NotchFilletBottomLeft({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
    >
      <path d="M0 0 A28 28 0 0 0 28 28 L0 28 Z" fill={FRAME_BG} />
    </svg>
  );
}

function OverviewModal({
  open,
  onClose,
  projects,
}: {
  open: boolean;
  onClose: () => void;
  projects: DynamicProject[];
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="KrongDevs Overview"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 text-slate-900 shadow-2xl sm:p-8 dark:border-white/10 dark:from-[#0E1629] dark:to-[#070B14] dark:text-slate-50"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-amber-500/15 blur-[90px]"
            />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-300">
                  KrongDevs · Overview
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Simplicity in{" "}
                  <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-amber-400 dark:to-yellow-200">
                    Infrastructure.
                  </span>
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close overview modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:border-amber-500/40 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-amber-400/40 dark:hover:text-amber-300 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="relative mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Built in {siteConfig.location}, KrongDevs crafts sovereign,
              MIT-licensed DevOps and security platforms inspired by Khmer
              heritage. Run everything on Docker, k3s, Helm, or bare metal with
              zero vendor lock-in.
            </p>

            <div className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {projects.slice(0, 3).map((project, i) => {
                const Icon = PROJECT_ICONS[project.icon] ?? Shield;
                return (
                  <a
                    key={project.id}
                    href={project.websiteUrl ?? project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-amber-500/40 hover:bg-amber-50/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-amber-400/40 dark:hover:bg-amber-500/[0.06]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                        <span className="font-mono text-[10px] text-slate-500">
                          0{i + 1}
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {project.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.tagline}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                      Open
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
              <a
                href={siteConfig.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 transition-colors hover:text-amber-700 dark:text-slate-300 dark:hover:text-amber-300"
              >
                <GitHubIcon className="h-4 w-4" />
                github.com/krongdevs
              </a>
              <a
                href="#projects"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-xs font-semibold text-[#070B14] transition-colors hover:bg-amber-300"
              >
                Browse All Projects
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const FRAMED_NAV_ITEMS = [
  { label: "Home", href: "#framed-top" },
  { label: "Projects", href: "#projects" },
  { label: "Architecture", href: "#framed-why" },
  { label: "Team", href: "#framed-team" },
];

export function FramedHomePage({ data }: { data: SiteDataBundle }) {
  const {
    projects,
    teamMembers,
    featurePillars,
    ecosystemItems,
    faqs,
    showcaseLayout,
  } = data;
  const { setTheme } = useHomeTheme();

  const slides = React.useMemo(() => buildHeroSlides(projects), [projects]);
  const [activeSlideIndex, setActiveSlideIndex] = React.useState(0);
  const [overviewOpen, setOverviewOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [openFaqId, setOpenFaqId] = React.useState<string | null>(
    faqs[0]?.id ?? null
  );

  const activeSlide = slides[activeSlideIndex] ?? slides[0];

  const totalTechCount = React.useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.stack.forEach((s) => set.add(s)));
    return Math.max(set.size, ecosystemItems.length);
  }, [projects, ecosystemItems]);

  const stats = [
    { value: `${projects.length}+`, label: "Open-Source Tools" },
    { value: `${totalTechCount}+`, label: "Core Technologies" },
    { value: "100%", label: "MIT & Self-Hosted" },
  ];

  // Auto-advance hero slides gently every 9 seconds when overview modal is closed
  React.useEffect(() => {
    if (overviewOpen || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % slides.length);
    }, 9000);
    return () => window.clearInterval(id);
  }, [overviewOpen, slides.length]);

  // Close mobile menu on Escape
  React.useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  const progressFraction =
    slides.length > 1 ? (activeSlideIndex + 1) / slides.length : 1;

  return (
    <div
      id="framed-top"
      className="relative min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 selection:bg-amber-500/25 selection:text-amber-900 dark:bg-[#070B14] dark:text-slate-50 dark:selection:text-amber-200"
    >
      {/* Subtle Classic KrongDevs grid & ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-krong-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_65%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 z-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[130px]"
      />

      {/* ══════════════════════════════════════════════════════════════════
          HERO VIEWPORT — Full-Screen Framed Cutout Design
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative z-10 w-full p-2 sm:p-3 lg:p-3.5">
        {/* Single clean rounded hero viewport — outline covers Chromium rounded-clip bleed */}
        <div className="relative isolate flex min-h-[calc(100svh-1rem)] sm:min-h-[calc(100svh-1.5rem)] lg:min-h-[calc(100svh-1.75rem)] w-full flex-col justify-between overflow-hidden rounded-[22px] sm:rounded-[26px] bg-slate-50 outline-2 -outline-offset-1 outline-slate-50 shadow-[0_24px_70px_-28px_rgba(15,23,42,0.22)] transition-colors duration-300 dark:bg-[#070B14] dark:outline-[#070B14] dark:shadow-[0_28px_90px_-30px_rgba(0,0,0,0.85)]">
            {/* Full-bleed background image — daylight in light mode, moody night in dark mode */}
            <div className="absolute inset-0 z-0 overflow-hidden rounded-[22px] sm:rounded-[26px]">
              <Image
                src="/images/angkor-thom-light-hq.jpg"
                alt="South Gate of Angkor Thom, Siem Reap, Cambodia"
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) calc(100vw - 28px), (min-width: 640px) calc(100vw - 24px), calc(100vw - 16px)"
                className="block dark:hidden object-cover contrast-[1.06] saturate-[1.06] transition-all duration-1000 ease-out will-change-transform"
                style={{
                  objectPosition: activeSlide.objectPosition,
                  transform: `scale(${1.02 + activeSlideIndex * 0.025})`,
                }}
              />
              <Image
                src="/images/angkor-wat-dark-hq.jpg"
                alt="Angkor Wat sunrise reflection, Siem Reap, Cambodia"
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) calc(100vw - 28px), (min-width: 640px) calc(100vw - 24px), calc(100vw - 16px)"
                className="hidden dark:block object-cover contrast-[1.06] saturate-[1.04] transition-all duration-1000 ease-out will-change-transform"
                style={{
                  objectPosition: activeSlide.objectPosition,
                  transform: `scale(${1.02 + activeSlideIndex * 0.025})`,
                }}
              />
              {/* Tight left-side text scrim only — keeps full temple & water texture crystal clear */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[62%] bg-gradient-to-r from-slate-50/70 via-slate-50/24 to-transparent dark:from-[#070B14]/72 dark:via-[#070B14]/22 to-transparent"
              />
              {/* Subtle top-edge nav readability strip */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-slate-50/42 to-transparent dark:from-[#070B14]/42 dark:to-transparent"
              />
            </div>

            {/* ── TOP-RIGHT INVERTED CORNER NOTCH (Desktop lg+) ── */}
            <div className="hidden lg:flex absolute top-0 right-0 z-40 items-center gap-2.5 rounded-bl-[28px] bg-slate-50 pl-4 pb-3.5 pr-1.5 pt-1.5 shadow-[-10px_10px_28px_-12px_rgba(15,23,42,0.12)] transition-colors duration-200 dark:bg-[#070B14] dark:shadow-[-12px_12px_32px_-12px_rgba(0,0,0,0.75)]">
              {/* Concave fillets linking notch smoothly to top & right frame edges */}
              <NotchFilletTopRight className="absolute top-0 -left-7" />
              <NotchFilletTopRight className="absolute -bottom-7 right-0" />

              {/* 3 circular icon buttons matching Showcase Deck style */}
              <a
                href={siteConfig.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KrongDevs GitHub"
                title="GitHub"
                className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-700 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.16)] transition-all hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/[0.14] dark:bg-[#10182A] dark:text-slate-200 dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <a
                href={siteConfig.communityUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KrongDevs Community Discussions"
                title="Community"
                className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-700 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.16)] transition-all hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/[0.14] dark:bg-[#10182A] dark:text-slate-200 dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
              >
                <MessageSquareCode className="h-4 w-4" />
              </a>

              {/* Admin dashboard button disabled
              <Link
                href="/kd-console-9m4p"
                aria-label="Manage Content"
                title="Admin Dashboard"
                className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-700 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.16)] transition-all hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/[0.14] dark:bg-[#10182A] dark:text-slate-200 dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-amber-400/50 dark:hover:text-amber-300"
              >
                <Settings2 className="h-4 w-4" />
              </Link>
              */}

              {/* Pill CTA with Classic Amber circular arrow badge */}
              <a
                href="#projects"
                className="group relative z-50 inline-flex h-10 items-center gap-3 rounded-full border border-slate-200/90 bg-white pl-4 pr-1 text-xs font-semibold text-slate-900 shadow-[0_8px_22px_-6px_rgba(15,23,42,0.18)] transition-all hover:border-amber-500/50 hover:bg-slate-50 dark:border-white/[0.14] dark:bg-[#10182A] dark:text-slate-100 dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:border-amber-400/50 dark:hover:bg-[#152038]"
              >
                <span>Explore Now</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-[#070B14] transition-transform duration-300 group-hover:scale-105 group-hover:bg-amber-300">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>

            {/* ── TOP-LEFT NAVIGATION (Inside Hero Canvas) ── */}
            <header className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7 lg:px-10 lg:pt-8">
              <div className="flex items-center gap-7 lg:gap-10">
                <a
                  href="#framed-top"
                  className="group inline-flex items-center gap-2.5 focus-visible:outline-none"
                  aria-label="KrongDevs home"
                >
                  <KrongLogoMark
                    size={34}
                    priority
                    className="h-9 w-9 rounded-xl ring-amber-400/25"
                  />
                  <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-50 lg:sr-only">
                    krong<span className="text-amber-600 dark:text-amber-400">devs</span>
                  </span>
                </a>

                <nav
                  aria-label="Framed navigation"
                  className="hidden md:flex items-center gap-6 lg:gap-8"
                >
                  {FRAMED_NAV_ITEMS.map((item, idx) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "relative py-1.5 text-[13px] font-medium tracking-wide transition-colors",
                        idx === 0
                          ? "text-amber-700 dark:text-amber-300"
                          : "text-slate-700 hover:text-slate-950 dark:text-slate-300/80 dark:hover:text-slate-50"
                      )}
                    >
                      {item.label}
                      {idx === 0 && (
                        <span className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-amber-500 dark:bg-amber-400" />
                      )}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Mobile Menu Trigger */}
              <div className="flex items-center gap-2 lg:hidden">
                <ColorModeToggle className="rounded-full backdrop-blur-md" />
                <HomeThemeToggle
                  variant="dark"
                  className="hidden sm:inline-flex backdrop-blur-md"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/75 text-slate-800 backdrop-blur-md dark:border-white/15 dark:bg-[#070B14]/60 dark:text-slate-100"
                >
                  {mobileMenuOpen ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <Menu className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Desktop Theme Toggle positioned cleanly before the top-right notch */}
              <div className="hidden lg:flex items-center gap-2 pr-[340px]">
                <ColorModeToggle className="rounded-full backdrop-blur-md" />
                <HomeThemeToggle variant="dark" className="backdrop-blur-md" />
              </div>
            </header>

            {/* Mobile dropdown menu */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-x-4 top-20 z-40 rounded-2xl border border-white/10 bg-[#070B14]/95 p-4 text-slate-50 backdrop-blur-xl lg:hidden"
                >
                  <div className="flex flex-col gap-1">
                    {FRAMED_NAV_ITEMS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-amber-300"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                    <div className="flex items-center gap-2">
                      <ColorModeToggle variant="segmented" />
                      <HomeThemeToggle variant="overlay" />
                    </div>
                    <div className="flex items-center gap-2">
                      {/* Admin dashboard button disabled
                      <Link
                        href="/kd-console-9m4p"
                        onClick={() => setMobileMenuOpen(false)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-xs font-medium text-slate-200 hover:border-amber-400/40"
                      >
                        <Settings2 className="h-3.5 w-3.5" />
                        Admin
                      </Link>
                      */}
                      <a
                        href={siteConfig.githubOrgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200"
                      >
                        <GitHubIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── CENTER ROW: Headline (Left) + Vertical Slide Rail (Right) ── */}
            <div className="relative z-20 flex flex-1 items-center justify-between gap-6 px-5 py-10 sm:px-8 lg:px-12">
              <div className="max-w-3xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h1 className="text-[2.15rem] font-semibold uppercase leading-[1.06] tracking-[0.01em] text-slate-900 drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)] dark:text-slate-50 dark:drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]">
                      <span className="block">{activeSlide.headlineLines[0]}</span>
                      <span className="block">{activeSlide.headlineLines[1]}</span>
                      <span className="block bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-amber-400 dark:to-yellow-200">
                        {activeSlide.headlineLines[2]}
                      </span>
                    </h1>
                  </motion.div>
                </AnimatePresence>

                {/* Circular Play / Overview Trigger matching Image 1 & 2 */}
                <div className="mt-8 flex items-center gap-4 sm:mt-10">
                  <button
                    type="button"
                    onClick={() => setOverviewOpen(true)}
                    className="group inline-flex items-center gap-4 focus-visible:outline-none cursor-pointer"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/60 bg-amber-500/10 text-amber-700 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-amber-500 group-hover:bg-amber-400 group-hover:text-[#070B14] dark:border-amber-400/60 dark:bg-amber-500/[0.08] dark:text-amber-300 dark:group-hover:border-amber-300">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </span>
                    <span className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-slate-900 backdrop-blur-sm transition-colors group-hover:border-amber-500/40 group-hover:text-amber-700 dark:border-white/10 dark:bg-[#070B14]/60 dark:text-slate-100 dark:group-hover:border-amber-400/40 dark:group-hover:text-amber-300">
                      {activeSlide.actionLabel}
                    </span>
                  </button>
                </div>
              </div>

              {/* Right-Side Vertical Progress Indicator (01 ── 04) */}
              {slides.length > 1 && (
                <div
                  className="hidden sm:flex flex-col items-center gap-3 pr-1 lg:pr-2"
                  aria-label="Hero slide indicator"
                >
                  <button
                    type="button"
                    onClick={() => setActiveSlideIndex(0)}
                    className="font-mono text-[11px] font-medium text-amber-700 transition-opacity hover:opacity-80 dark:text-amber-300 cursor-pointer"
                  >
                    {activeSlide.indexLabel}
                  </button>

                  <div className="relative flex h-36 lg:h-44 w-6 flex-col items-center justify-center">
                    <div className="relative h-full w-[2px] overflow-hidden rounded-full bg-slate-900/15 dark:bg-white/15">
                      <motion.div
                        className="absolute top-0 left-0 right-0 rounded-full bg-gradient-to-b from-amber-500 to-amber-600 dark:from-amber-300 dark:to-amber-500"
                        animate={{
                          height: `${Math.max(progressFraction * 100, 18)}%`,
                        }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                      />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-between py-1">
                      {slides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setActiveSlideIndex(idx)}
                          aria-label={`Show slide ${s.indexLabel}: ${s.cardTitle}`}
                          title={s.cardTitle}
                          className="h-5 w-6 cursor-pointer"
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveSlideIndex(slides.length - 1)}
                    className="font-mono text-[11px] font-medium text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-300 cursor-pointer"
                  >
                    {String(slides.length).padStart(2, "0")}
                  </button>
                </div>
              )}
            </div>

            {/* ── BOTTOM ROW: Stats Notch (Left) + Frosted Glass Card (Right) ── */}
            <div className="relative z-20 flex flex-col gap-4 px-5 pb-5 sm:px-8 sm:pb-7 lg:flex-row lg:items-end lg:justify-end lg:px-10 lg:pb-8">
              {/* Mobile/Tablet stats bar (stacked cleanly inside hero) */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/90 px-5 py-3.5 text-slate-900 shadow-lg backdrop-blur-md lg:hidden dark:border-white/10 dark:bg-[#0D1424]/90 dark:text-slate-50">
                {stats.map((stat) => (
                  <div key={stat.label} className="min-w-[80px]">
                    <p className="text-lg font-bold tracking-tight text-amber-600 dark:text-amber-300">
                      {stat.value}
                    </p>
                    <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Floating Frosted-Glass Feature Card (Bottom-Right) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="card-glass w-full lg:max-w-[340px] rounded-[22px] p-5 sm:p-6 text-slate-900 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.18),0_0_0_1px_rgba(255,255,255,0.75)_inset] dark:text-slate-50 backdrop-blur-xl"
                >
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">
                    {activeSlide.cardTitle}
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300/85">
                    {activeSlide.cardDescription}
                  </p>
                  <a
                    href={activeSlide.cardCtaHref}
                    target={activeSlide.cardExternal ? "_blank" : undefined}
                    rel={
                      activeSlide.cardExternal
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/12 px-4 text-xs font-semibold text-amber-800 transition-all hover:border-amber-500 hover:bg-amber-400 hover:text-[#070B14] dark:border-amber-400/35 dark:bg-amber-500/[0.08] dark:text-amber-200 dark:hover:border-amber-300"
                  >
                    {activeSlide.cardCtaLabel}
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ── BOTTOM-LEFT INVERTED CORNER NOTCH (Desktop lg+) ── */}
            <div className="hidden lg:block absolute bottom-0 left-0 z-40 rounded-tr-[32px] bg-slate-50 pr-4 pt-3.5 pb-1.5 pl-1.5 shadow-[10px_-10px_28px_-12px_rgba(15,23,42,0.12)] transition-colors duration-200 dark:bg-[#070B14] dark:shadow-[12px_-12px_32px_-12px_rgba(0,0,0,0.75)]">
              {/* Concave fillets linking notch smoothly to left & bottom frame edges */}
              <NotchFilletBottomLeft className="absolute -top-7 left-0" />
              <NotchFilletBottomLeft className="absolute bottom-0 -right-7" />

              {/* Elevated floating stats pill (Image 3) */}
              <div className="relative z-50 flex items-center divide-x divide-slate-200/85 rounded-full border border-slate-200/90 bg-white px-2 py-3.5 shadow-[0_14px_34px_-8px_rgba(15,23,42,0.2),0_4px_12px_-2px_rgba(15,23,42,0.08)] ring-1 ring-white/80 dark:divide-white/[0.08] dark:border-white/[0.14] dark:bg-[#10182A] dark:shadow-[0_18px_44px_-10px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.05),inset_0_1px_0_rgba(255,255,255,0.09)] dark:ring-0">
                {stats.map((stat) => (
                  <div key={stat.label} className="px-6 first:pl-6 last:pr-6">
                    <p className="text-[1.2rem] font-bold leading-none tracking-tight text-amber-600 dark:text-amber-300">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[10.5px] font-medium whitespace-nowrap text-slate-600 dark:text-slate-300/80">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          PROJECTS SHOWCASE — Synced Directly with Dashboard Layout Designer
      ══════════════════════════════════════════════════════════════════ */}
      <div className="relative z-10">
        <ProjectsBentoGrid projects={projects} layout={showcaseLayout} wide />
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          ARCHITECTURE & ECOSYSTEM — Framed Glass Panel
      ══════════════════════════════════════════════════════════════════ */}
      <section
        id="framed-why"
        className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 sm:pb-20 scroll-mt-8"
      >
        <div className="relative overflow-hidden rounded-[26px] border border-slate-200/90 bg-white/90 p-6 text-slate-900 shadow-lg shadow-slate-900/5 sm:p-10 lg:p-12 dark:border-white/[0.08] dark:bg-[#0B111E]/95 dark:text-slate-50 dark:shadow-[0_24px_70px_-28px_rgba(0,0,0,0.8)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-1/4 h-64 w-96 rounded-full bg-amber-500/12 blur-[110px]"
          />

          <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-300">
                02 · Principles & Ecosystem
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight sm:text-4xl">
                Engineered for calm operations.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Clean architectures designed to run predictably across Docker,
              k3s, Helm, and bare-metal clusters.
            </p>
          </div>

          <div className="relative mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {featurePillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.iconName] ?? Server;
              return (
                <div
                  key={pillar.id}
                  className="rounded-[22px] border border-slate-200 bg-slate-50/80 p-6 transition-colors hover:border-amber-500/40 hover:bg-amber-50/30 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-amber-400/35 dark:hover:bg-white/[0.05]"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/25 dark:text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-amber-700/80 dark:text-amber-300/70">
                    {pillar.meta}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Ecosystem strip */}
          <div className="relative mt-8 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-white/10">
            {ecosystemItems.map((item) => {
              const Icon = ECOSYSTEM_ICONS[item.iconName] ?? Container;
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/80 px-4 py-3.5 transition-colors hover:border-amber-500/35 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-amber-400/30"
                >
                  <Icon className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.badge}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          TEAM & FAQ — Classic Glass Cards
      ══════════════════════════════════════════════════════════════════ */}
      <section
        id="framed-team"
        className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-16 sm:px-6 lg:px-8 sm:pb-20 scroll-mt-8"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Team Members */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-amber-600 dark:text-amber-400">
              03 · People
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Crafted in Phnom Penh.
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Meet the builders maintaining KrongDevs infrastructure in the open.
            </p>

            <div className="mt-7 space-y-4">
              {teamMembers.map((member: DynamicTeamMember) => (
                <div
                  key={member.id}
                  className="card-glass flex flex-col gap-4 rounded-[24px] p-5 sm:flex-row sm:items-start"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0D1424]">
                    {member.avatarUrl ? (
                      <Image
                        src={member.avatarUrl}
                        alt={member.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm font-bold text-amber-700 dark:text-amber-300">
                        {member.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                          {member.name}
                        </h3>
                        <p className="text-xs font-medium text-amber-700 dark:text-amber-300/90">
                          {member.role}
                        </p>
                      </div>
                      <a
                        href={member.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {member.bio}
                    </p>
                    {member.location && (
                      <p className="mt-2.5 inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <MapPin className="h-3 w-3 text-amber-600/80 dark:text-amber-400/70" />
                        {member.location}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: FAQ Accordion */}
          <div id="framed-faq" className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-amber-600 dark:text-amber-400">
              04 · Questions
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Frequently asked.
            </h2>

            <div className="card-glass mt-7 divide-y divide-slate-200/80 rounded-[24px] px-6 dark:divide-white/[0.08]">
              {faqs.map((faq: DynamicFaqItem) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400",
                          isOpen && "rotate-180 text-amber-600 dark:text-amber-400"
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-6 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          FOOTER — Closing Classic Frame
      ══════════════════════════════════════════════════════════════════ */}
      <Footer
        variant="framed"
        projects={projects}
        onSwitchTheme={() => setTheme("classic")}
      />

      <OverviewModal
        open={overviewOpen}
        onClose={() => setOverviewOpen(false)}
        projects={projects}
      />
    </div>
  );
}
