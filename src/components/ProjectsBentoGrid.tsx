"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Fingerprint,
  Globe,
  Lock,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

function ProjectIcon({ slug }: { slug: string }) {
  switch (slug) {
    case "angkorgate":
      return <Fingerprint className="h-5 w-5 text-amber-400" />;
    case "cheybuild":
      return <Workflow className="h-5 w-5 text-amber-400" />;
    case "bonteay":
      return <Lock className="h-5 w-5 text-amber-400" />;
    default:
      return <ShieldCheck className="h-5 w-5 text-amber-400" />;
  }
}

export function ProjectsBentoGrid() {
  return (
    <section id="projects" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Open-Source Showcase
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Projects by Nokor Labs
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Explore our open-source infrastructure tools—each with its own dedicated
            website and repository.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((project, index) => {
            const isFeatured = Boolean(project.featured);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={cn(
                  isFeatured
                    ? "md:col-span-2 lg:col-span-7 lg:row-span-2"
                    : "lg:col-span-5"
                )}
              >
                <SpotlightCard
                  className={cn(
                    "h-full",
                    isFeatured
                      ? "bg-gradient-to-br from-[#0D1528]/95 via-[#090F1E]/95 to-[#070B14]/95"
                      : ""
                  )}
                >
                  <article className="flex h-full flex-col justify-between p-6 sm:p-8">
                    <div>
                      {/* Top Metadata Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10">
                            <ProjectIcon slug={project.slug} />
                          </span>
                          <span className="font-mono text-xs font-medium text-slate-400">
                            {project.category}
                          </span>
                        </div>

                        <Badge
                          variant={
                            project.status === "In Development" ? "dev" : "success"
                          }
                          className="font-mono text-[11px]"
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              project.status === "In Development"
                                ? "bg-amber-400 animate-pulse"
                                : "bg-emerald-400"
                            )}
                          />
                          {project.status}
                        </Badge>
                      </div>

                      {/* Title & Tagline */}
                      <div className="mt-6">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h3
                            className={cn(
                              "font-bold tracking-tight text-slate-50",
                              isFeatured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                            )}
                          >
                            {project.name}
                          </h3>
                          {project.khmerName && (
                            <span className="text-base font-medium text-amber-300/90 leading-normal">
                              ({project.khmerName})
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-medium text-amber-400/95">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="mt-3.5 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                        {project.description}
                      </p>

                      {/* Concise Feature Highlights */}
                      <ul
                        className={cn(
                          "mt-5 gap-2.5",
                          isFeatured
                            ? "grid grid-cols-1 sm:grid-cols-2 rounded-xl border border-white/[0.08] bg-[#060A13]/75 p-4"
                            : "space-y-2"
                        )}
                      >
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
                    </div>

                    {/* Footer: Stack Tags & Direct Project Links */}
                    <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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

                      <div className="flex items-center gap-2 shrink-0">
                        {project.websiteUrl && (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 text-xs font-medium text-amber-300 transition-colors hover:border-amber-400/55 hover:bg-amber-500/20"
                          >
                            <Globe className="h-3.5 w-3.5" />
                            <span>Website</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3 w-3 text-slate-400" />
                        </a>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
