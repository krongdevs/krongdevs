import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { KrongBrand } from "@/components/KrongLogo";
import { ColorModeToggle } from "@/components/ColorModeContext";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/data/site";

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalPageLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  activePage: "privacy" | "terms";
  sections: LegalSection[];
}

export function LegalPageLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  activePage,
  sections,
}: LegalPageLayoutProps) {
  const otherPage =
    activePage === "privacy"
      ? {
          href: "/terms",
          label: "Terms & Conditions",
          description: "Read the rules and open-source licensing terms for KrongDevs.",
          icon: FileText,
        }
      : {
          href: "/privacy",
          label: "Privacy Policy",
          description: "Learn how KrongDevs handles data on our site and self-hosted tools.",
          icon: ShieldCheck,
        };

  const OtherIcon = otherPage.icon;

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      {/* Subtle engineering grid + ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-krong-grid opacity-60 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(245,158,11,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(245,158,11,0.12),transparent_70%)]"
      />

      {/* Sticky minimalist header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#070B14]/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
            aria-label={`${siteConfig.name} home`}
          >
            <KrongBrand priority />
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/80 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-amber-500/45 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-amber-400/35 dark:hover:text-amber-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
            <ColorModeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          {/* Page Header */}
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300">
              {activePage === "privacy" ? (
                <ShieldCheck className="h-3.5 w-3.5" />
              ) : (
                <FileText className="h-3.5 w-3.5" />
              )}
              <span>{badge}</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
              {title}
            </h1>

            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span>Last updated: {lastUpdated}</span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={siteConfig.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-amber-700 hover:underline dark:text-amber-300"
              >
                {siteConfig.license}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Two-column layout: TOC + Content */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
            {/* Table of Contents */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="card-glass rounded-2xl p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  On this page
                </p>
                <nav aria-label="Document sections" className="mt-3 space-y-1.5">
                  {sections.map((section, idx) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-600 transition-colors hover:bg-amber-500/10 hover:text-amber-800 dark:text-slate-400 dark:hover:bg-amber-400/10 dark:hover:text-amber-300"
                    >
                      <span className="font-mono text-[11px] text-slate-400 group-hover:text-amber-600 dark:text-slate-500 dark:group-hover:text-amber-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{section.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Legal Sections */}
            <article className="space-y-8">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="card-glass scroll-mt-24 rounded-2xl p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 font-mono text-xs font-semibold text-amber-700 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-5 space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-[15px] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:text-slate-700 dark:[&_li]:text-slate-300 [&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-slate-100 [&_a]:font-medium [&_a]:text-amber-700 [&_a]:underline [&_a]:decoration-amber-500/40 [&_a]:underline-offset-2 hover:[&_a]:text-amber-600 dark:[&_a]:text-amber-300 dark:hover:[&_a]:text-amber-200 [&_code]:rounded [&_code]:border [&_code]:border-slate-200 [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_code]:text-slate-800 dark:[&_code]:border-white/10 dark:[&_code]:bg-white/[0.06] dark:[&_code]:text-slate-200">
                    {section.content}
                  </div>
                </section>
              ))}

              {/* Cross-link card to companion legal doc */}
              <Link
                href={otherPage.href}
                className="group card-glass flex items-center justify-between gap-4 rounded-2xl p-6 transition-all hover:border-amber-500/40 dark:hover:border-amber-400/35"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300">
                    <OtherIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Related Document
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-slate-900 group-hover:text-amber-700 dark:text-slate-100 dark:group-hover:text-amber-300">
                      {otherPage.label}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {otherPage.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-600 dark:text-slate-500 dark:group-hover:text-amber-400" />
              </Link>
            </article>
          </div>
        </div>
      </main>

      <Footer homePrefix />
    </div>
  );
}
