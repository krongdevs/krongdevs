"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, Star, X } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { NokorBrand } from "@/components/NokorLogo";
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

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[#070B14]/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          : "border-b border-white/[0.05] bg-[#070B14]/55 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo + Wordmark */}
        <Link
          href="#"
          className="group flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded-lg"
          aria-label="Nokor Labs home"
        >
          <NokorBrand priority />
        </Link>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1"
        >
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-slate-50"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: GitHub Star Badge + Get Started CTA */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href={siteConfig.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View Nokor Labs on GitHub (${siteConfig.starCount} stars)`}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-slate-200 transition-all hover:border-amber-400/35 hover:bg-white/[0.07]"
          >
            <GitHubIcon className="h-4 w-4 text-slate-300" />
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 font-mono text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {siteConfig.starCount}
            </span>
          </a>

          <a href="#projects">
            <Button size="sm" className="h-9 px-4 text-xs font-semibold">
              Get Started
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#070B14]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {siteConfig.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-amber-300"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
                <a
                  href={siteConfig.githubOrgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 h-10 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-slate-200"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <span className="inline-flex items-center gap-1 font-mono text-amber-300">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {siteConfig.starCount}
                  </span>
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
