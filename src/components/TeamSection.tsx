"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/data/site";
import type { TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

function getTeamGridClass(count: number): string {
  if (count <= 2 || count === 4) return "grid-cols-1 md:grid-cols-2";
  return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TeamSection({
  teamMembers,
}: {
  teamMembers: TeamMember[];
}) {
  const showContributorInvite = teamMembers.length === 1;
  const gridCount = showContributorInvite ? 2 : teamMembers.length;

  return (
    <section id="team" className="relative py-12 sm:py-16 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Maintainers & Builders
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
              People Behind KrongDevs
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Engineers crafting open-source DevOps, identity, and security tooling in
            Cambodia.
          </p>
        </motion.div>

        <div className={cn("mt-8 grid gap-5", getTeamGridClass(gridCount))}>
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="h-full"
            >
              <SpotlightCard className="h-full">
                <article className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-amber-500/30 bg-slate-100 shadow-[0_0_24px_-6px_rgba(245,158,11,0.3)] dark:border-amber-400/30 dark:bg-slate-900 dark:shadow-[0_0_24px_-6px_rgba(245,158,11,0.35)]">
                          {member.avatarUrl ? (
                            <Image
                              src={member.avatarUrl}
                              alt={`${member.name} (@${member.handle})`}
                              width={56}
                              height={56}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center font-mono text-sm font-bold text-amber-700 dark:text-amber-300">
                              {getInitials(member.name)}
                            </span>
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                            {member.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                            {member.role}
                          </p>
                          {member.location && (
                            <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                              <MapPin className="h-3 w-3 text-slate-400 dark:text-slate-500" />
                              <span>{member.location}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <Badge
                        variant="secondary"
                        className="shrink-0 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        @{member.handle}
                      </Badge>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-col gap-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {member.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                        >
                          {area}
                        </span>
                      ))}
                    </div>

                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 px-4 text-xs font-semibold text-amber-800 transition-all hover:border-amber-500/55 hover:bg-amber-500/20 dark:border-amber-400/30 dark:text-amber-300 dark:hover:border-amber-400/55"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>github.com/{member.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}

          {showContributorInvite && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="h-full"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-6 backdrop-blur-sm transition-colors hover:border-amber-500/45 hover:bg-amber-50/30 dark:border-white/15 dark:bg-white/[0.015] dark:hover:border-amber-400/35 dark:hover:bg-white/[0.03]">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25">
                    <Users className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                    Open-Source Contributors
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Building with us? Fork a repository, open a pull request, or join
                    discussions to help shape KrongDevs infrastructure.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.07]">
                  <a
                    href={siteConfig.githubOrgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Explore KrongDevs on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
