"use client";

import { motion } from "framer-motion";
import { Blocks, Container, Layers, Package } from "lucide-react";
import type { EcosystemItem } from "@/data/site";

function TargetIcon({ iconName }: { iconName: EcosystemItem["iconName"] }) {
  switch (iconName) {
    case "container":
      return <Container className="h-4 w-4 text-amber-600 dark:text-amber-400" />;
    case "package":
      return <Package className="h-4 w-4 text-amber-600 dark:text-amber-400" />;
    case "blocks":
      return <Blocks className="h-4 w-4 text-amber-600 dark:text-amber-400" />;
    case "layers":
      return <Layers className="h-4 w-4 text-amber-600 dark:text-amber-400" />;
  }
}

export function EcosystemStrip({
  ecosystemItems,
}: {
  ecosystemItems: EcosystemItem[];
}) {
  return (
    <section id="ecosystem" className="relative py-12 sm:py-16 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 shadow-sm sm:p-7 backdrop-blur-md dark:border-white/10 dark:bg-[#0A101F]/75 dark:shadow-none"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400">
              Ecosystem & Distribution
            </p>
            <span className="text-xs text-slate-600 dark:text-slate-400">
              Standardized packaging across every KrongDevs project
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystemItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5 transition-colors hover:border-amber-500/35 hover:bg-amber-50/40 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-amber-400/25 dark:hover:bg-white/[0.04]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/20">
                  <TargetIcon iconName={item.iconName} />
                </span>
                <div className="min-w-0">
                  <div className="truncate font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.badge}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
