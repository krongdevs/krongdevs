import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { KrongBrand } from "@/components/KrongLogo";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050810]/90">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Left: Brand & Short Bio */}
          <div className="max-w-sm space-y-3">
            <a href="#" className="group inline-flex items-center">
              <KrongBrand size="sm" />
            </a>
            <p className="text-sm leading-relaxed text-slate-400">
              Open-source DevOps, security, and cloud infrastructure. Built in{" "}
              <span className="text-slate-200">{siteConfig.location}</span>.
            </p>
          </div>

          {/* Right: Quick Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            {projects.map((project) => (
              <a
                key={project.id}
                href={project.websiteUrl ?? project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-amber-300"
              >
                <span>{project.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
              </a>
            ))}
            <a
              href={siteConfig.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-amber-300"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.07] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. Released under the{" "}
            <span className="font-mono text-slate-300">{siteConfig.license}</span>.
          </p>
          <p className="font-mono text-slate-500">github.com/krongdevs</p>
        </div>
      </div>
    </footer>
  );
}
