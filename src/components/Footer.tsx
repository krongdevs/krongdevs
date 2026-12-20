import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  MessageSquareCode,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { KrongBrand } from "@/components/KrongLogo";
import { projects as staticProjects } from "@/data/projects";
import { siteConfig, type NavItem } from "@/data/site";
import { cn } from "@/lib/utils";

const FRAMED_FOOTER_NAV: NavItem[] = [
  { label: "Home", href: "#framed-top" },
  { label: "Projects", href: "#projects" },
  { label: "Architecture", href: "#framed-why" },
  { label: "Team", href: "#framed-team" },
  { label: "FAQ", href: "#framed-faq" },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#070B14]";

const LINK_FOCUS_RING = `rounded-sm ${FOCUS_RING}`;

export interface FooterProjectLink {
  id: string;
  name: string;
  websiteUrl?: string | null;
  githubUrl: string;
}

interface FooterProps {
  projects?: FooterProjectLink[];
  variant?: "classic" | "framed";
  onSwitchTheme?: () => void;
  homePrefix?: boolean;
}

export function Footer({
  projects = staticProjects,
  variant = "classic",
  onSwitchTheme,
  homePrefix = false,
}: FooterProps) {
  const isFramed = variant === "framed";
  const resolveAnchor = (href: string) => {
    if (!homePrefix) return href;
    if (href === "#") return "/";
    return href.startsWith("#") ? `/${href}` : href;
  };
  const topHref = resolveAnchor(isFramed ? "#framed-top" : "#");
  const navItems = (isFramed ? FRAMED_FOOTER_NAV : siteConfig.navItems).map(
    (item) => ({
      ...item,
      href: resolveAnchor(item.href),
    })
  );

  const content = (
    <>
      {/* Subtle amber accent hairline along the top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/45 to-transparent"
      />

      <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-12">
        {/* Brand & Mission */}
        <div className="col-span-2 space-y-4 sm:col-span-3 lg:col-span-6">
          <a
            href={topHref}
            aria-label={`${siteConfig.name} home`}
            className={cn("group inline-flex items-center", LINK_FOCUS_RING)}
          >
            <KrongBrand size="sm" />
          </a>

          <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {siteConfig.description}
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <span>Built in {siteConfig.location}</span>
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href={siteConfig.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KrongDevs on GitHub"
              className={cn(
                "inline-flex h-9 items-center gap-2 border px-3.5 text-xs font-medium transition-all",
                isFramed
                  ? "rounded-full border-slate-200 bg-slate-100/80 text-slate-700 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
                  : "rounded-lg border-slate-200/90 bg-white/80 text-slate-700 hover:border-amber-500/45 hover:bg-amber-50 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-amber-400/35 dark:hover:bg-amber-500/10 dark:hover:text-amber-300",
                FOCUS_RING
              )}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={siteConfig.communityUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KrongDevs Community Discussions"
              className={cn(
                "inline-flex h-9 items-center gap-2 border px-3.5 text-xs font-medium transition-all",
                isFramed
                  ? "rounded-full border-slate-200 bg-slate-100/80 text-slate-700 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
                  : "rounded-lg border-slate-200/90 bg-white/80 text-slate-700 hover:border-amber-500/45 hover:bg-amber-50 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-amber-400/35 dark:hover:bg-amber-500/10 dark:hover:text-amber-300",
                FOCUS_RING
              )}
            >
              <MessageSquareCode className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span>Discussions</span>
            </a>
          </div>
        </div>

        {/* Navigation Column */}
        <nav
          aria-label="Footer navigation"
          className="col-span-1 lg:col-span-2"
        >
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-slate-100">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "inline-block text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-300",
                    LINK_FOCUS_RING
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Projects Column */}
        <div className="col-span-1 lg:col-span-2">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-slate-100">
            Projects
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {projects.map((project) => (
              <li key={project.id}>
                <a
                  href={project.websiteUrl ?? project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-300",
                    LINK_FOCUS_RING
                  )}
                >
                  <span>{project.name}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-600 dark:text-slate-500 dark:group-hover:text-amber-400"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources Column */}
        <div className="col-span-2 sm:col-span-1 lg:col-span-2">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-900 dark:text-slate-100">
            Resources
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href={siteConfig.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-300",
                  LINK_FOCUS_RING
                )}
              >
                <span>Open Source</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-600 dark:text-slate-500 dark:group-hover:text-amber-400"
                  aria-hidden="true"
                />
              </a>
            </li>
            <li>
              <a
                href={siteConfig.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-300",
                  LINK_FOCUS_RING
                )}
              >
                <span>{siteConfig.license}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-600 dark:text-slate-500 dark:group-hover:text-amber-400"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Utility Bar */}
      <div className="mt-10 flex flex-col gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-white/[0.08] dark:text-slate-400 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. Released under the{" "}
            <a
              href={siteConfig.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "font-mono text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-amber-700 hover:decoration-amber-500/60 dark:text-slate-300 dark:decoration-white/20 dark:hover:text-amber-300",
                LINK_FOCUS_RING
              )}
            >
              {siteConfig.license}
            </a>
            .
          </p>
          <span
            aria-hidden="true"
            className="hidden h-3 w-px bg-slate-200 dark:bg-white/10 sm:inline-block"
          />
          <Link
            href="/privacy"
            className={cn(
              "transition-colors hover:text-amber-700 dark:hover:text-amber-300",
              LINK_FOCUS_RING
            )}
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className={cn(
              "transition-colors hover:text-amber-700 dark:hover:text-amber-300",
              LINK_FOCUS_RING
            )}
          >
            Terms &amp; Conditions
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={siteConfig.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "font-mono text-slate-500 transition-colors hover:text-amber-700 dark:text-slate-400 dark:hover:text-amber-300",
              LINK_FOCUS_RING
            )}
          >
            github.com/krongdevs
          </a>

          {isFramed && onSwitchTheme && (
            <button
              type="button"
              onClick={onSwitchTheme}
              className="inline-flex h-8 items-center rounded-full border border-slate-200 bg-slate-100/80 px-3.5 text-xs font-medium text-slate-700 transition-colors outline-none focus:outline-none focus-visible:outline-none hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-amber-400/50 dark:hover:text-amber-300 cursor-pointer"
            >
              Switch to Classic
            </button>
          )}

          <a
            href={topHref}
            aria-label="Back to top"
            className={cn(
              "inline-flex h-8 items-center gap-1 border px-3.5 text-xs font-medium transition-all",
              isFramed
                ? "rounded-full border-slate-200 bg-slate-100/80 text-slate-700 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
                : "rounded-lg border-slate-200/90 bg-white/80 text-slate-700 hover:border-amber-500/45 hover:bg-amber-50 hover:text-amber-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-amber-400/35 dark:hover:bg-amber-500/10 dark:hover:text-amber-300",
              FOCUS_RING
            )}
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );

  if (isFramed) {
    return (
      <footer className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[26px] border border-slate-200/90 bg-white/90 px-6 py-10 shadow-lg shadow-slate-900/5 backdrop-blur-md sm:px-10 sm:py-12 dark:border-white/[0.08] dark:bg-[#0B111E]/95 dark:shadow-[0_24px_70px_-28px_rgba(0,0,0,0.8)]">
          {content}
        </div>
      </footer>
    );
  }

  return (
    <footer className="relative z-10 overflow-hidden border-t border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-white/10 dark:bg-[#050810]/85">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {content}
      </div>
    </footer>
  );
}
