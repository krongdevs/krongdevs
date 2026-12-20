"use client";

import { motion } from "framer-motion";
import { GitBranch, Server, ShieldCheck } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import type { FeaturePillar } from "@/data/site";

function PillarIcon({ iconName }: { iconName: FeaturePillar["iconName"] }) {
  switch (iconName) {
    case "server":
      return <Server className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
    case "git-branch":
      return <GitBranch className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
    case "shield-check":
      return <ShieldCheck className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
  }
}

export function WhyKrongDevs({
  featurePillars,
}: {
  featurePillars: FeaturePillar[];
}) {
  return (
    <section id="why-krongdevs" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Engineering Principles
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">
            Why KrongDevs
          </h2>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featurePillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard className="h-full">
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/20">
                      <PillarIcon iconName={pillar.iconName} />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {pillar.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-slate-200/80 pt-3.5 font-mono text-[11px] text-slate-500 dark:border-white/[0.07] dark:text-slate-400">
                    {pillar.meta}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
