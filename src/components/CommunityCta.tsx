"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MessageSquareCode } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export function CommunityCta() {
  return (
    <section id="community" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-100/90 px-6 py-12 text-center shadow-xl shadow-slate-900/5 sm:px-12 sm:py-16 dark:border-white/10 dark:from-[#0E1629]/90 dark:to-[#080D18]/95 dark:shadow-2xl"
        >
          {/* Ambient radial highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-[95px]"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-800 dark:border-amber-400/25 dark:text-amber-300">
              Open Source · Community Driven
            </span>

            <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
              Built in the Open. Shaped by Engineers.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Star our repositories, report issues, inspect RFCs, or ship your first
              pull request. Every line of KrongDevs infrastructure is built transparently
              with the global developer community.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href={siteConfig.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto font-semibold">
                  <GitHubIcon className="h-4 w-4" />
                  Contribute on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </a>

              <a
                href={siteConfig.communityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto font-medium"
                >
                  <MessageSquareCode className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  Join Community
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
