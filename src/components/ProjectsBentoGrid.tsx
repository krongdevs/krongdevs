"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Fingerprint,
  KeyRound,
  Lock,
  ShieldCheck,
  Workflow,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { GitHubIcon } from "@/components/BrandIcons";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects, type NokorProject } from "@/data/projects";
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
  const [selectedDocsProject, setSelectedDocsProject] =
    React.useState<NokorProject | null>(null);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const handleCopyQuickstart = async (command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCmd(true);
      toast.success("Quickstart command copied", { description: command });
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      toast.error("Failed to copy command");
    }
  };

  React.useEffect(() => {
    if (!selectedDocsProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDocsProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDocsProject]);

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
              Flagship Ecosystem
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Open-Source Building Blocks
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Production-ready infrastructure engineered with clean boundaries, zero vendor
            lock-in, and Khmer heritage naming.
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
                      <p className="mt-4 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                        {project.description}
                      </p>

                      {/* Featured AngkorGate Architectural Preview Panel */}
                      {isFeatured && (
                        <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#060A13]/85 p-4">
                          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                            <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                              <KeyRound className="h-3.5 w-3.5 text-amber-400" />
                              auth-gateway · capabilities
                            </span>
                            <span className="font-mono text-[11px] text-emerald-400">
                              /account ready
                            </span>
                          </div>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {project.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Footer: Stack Tags & Links */}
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
                        <button
                          type="button"
                          onClick={() => setSelectedDocsProject(project)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-amber-400/25 bg-amber-500/10 px-3 text-xs font-medium text-amber-300 transition-colors hover:border-amber-400/50 hover:bg-amber-500/20 cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Docs</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Quickstart & Architecture Docs Modal */}
      <AnimatePresence>
        {selectedDocsProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedDocsProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-docs-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0A101F] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-amber-400">
                    {selectedDocsProject.category}
                  </span>
                  <h3
                    id="project-docs-title"
                    className="mt-1 text-xl font-bold text-slate-50"
                  >
                    {selectedDocsProject.name}{" "}
                    {selectedDocsProject.khmerName && (
                      <span className="text-amber-300 font-medium">
                        ({selectedDocsProject.khmerName})
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {selectedDocsProject.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDocsProject(null)}
                  aria-label="Close quickstart documentation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-white/10 bg-[#060A13] p-3.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Quickstart</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyQuickstart(selectedDocsProject.quickstartCommand)
                      }
                      className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 cursor-pointer"
                    >
                      {copiedCmd ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <code className="mt-2 block overflow-x-auto font-mono text-xs text-slate-100">
                    $ {selectedDocsProject.quickstartCommand}
                  </code>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Architecture Note
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {selectedDocsProject.architectureNote}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Capabilities
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {selectedDocsProject.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-white/10 pt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedDocsProject(null)}
                >
                  Close
                </Button>
                <a
                  href={selectedDocsProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="sm">
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Open Repository
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
