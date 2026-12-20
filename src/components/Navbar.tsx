"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, /* Settings2, */ X } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { KrongBrand } from "@/components/KrongLogo";
import { HomeThemeToggle } from "@/components/HomeThemeContext";
import { ColorModeToggle } from "@/components/ColorModeContext";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#070B14]/80 dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          : "border-b border-slate-200/50 bg-white/60 backdrop-blur-md dark:border-white/[0.05] dark:bg-[#070B14]/55"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo + Wordmark */}
        <Link
          href="#"
          className="group flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded-lg"
          aria-label="KrongDevs home"
        >
          <KrongBrand priority />
        </Link>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex h-9 shrink-0 items-center gap-0.5 rounded-lg border border-slate-200/90 bg-white/80 p-1 dark:border-white/10 dark:bg-white/[0.03]"
        >
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex h-full items-center whitespace-nowrap rounded-md px-3 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-slate-50"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Color Mode + Theme Switch + Manage Link + GitHub Link + Get Started CTA */}
        <div className="hidden lg:flex items-center gap-2">
          <ColorModeToggle />
          <HomeThemeToggle variant="classic" />

          {/* Admin dashboard button disabled
          <Link
            href="/kd-console-9m4p"
            title="Manage Content"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/80 px-2.5 lg:px-3 text-xs font-medium text-slate-700 transition-all hover:border-amber-500/45 hover:bg-amber-50 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-amber-400/35 dark:hover:bg-amber-500/10 dark:hover:text-amber-300"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Manage</span>
          </Link>
          */}

          <a
            href={siteConfig.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View KrongDevs on GitHub"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200/90 bg-white/80 px-2.5 lg:px-3 text-xs font-medium text-slate-700 transition-all hover:border-amber-500/45 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-amber-400/35 dark:hover:bg-white/[0.07]"
          >
            <GitHubIcon className="h-4 w-4 text-slate-600 dark:text-slate-300" />
            <span className="hidden lg:inline">GitHub</span>
          </a>

          <a href="#projects">
            <Button size="sm" className="h-9 px-4 text-xs font-semibold">
              Get Started
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ColorModeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.08]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#070B14]/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {siteConfig.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-amber-700 dark:text-slate-200 dark:hover:bg-white/[0.06] dark:hover:text-amber-300"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3 dark:border-white/10">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Appearance
                </span>
                <ColorModeToggle variant="segmented" />
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3 dark:border-white/10">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Home Theme
                </span>
                <HomeThemeToggle variant="classic" />
              </div>

              <div className="mt-2 flex items-center gap-2 pt-1">
                {/* Admin dashboard button disabled
                <Link
                  href="/kd-console-9m4p"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex flex-1 h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                >
                  <Settings2 className="h-4 w-4" />
                  <span>Manage</span>
                </Link>
                */}
                <a
                  href={siteConfig.githubOrgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="#projects"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1"
                >
                  <Button className="w-full h-10 text-xs font-semibold">
                    Get Started
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
