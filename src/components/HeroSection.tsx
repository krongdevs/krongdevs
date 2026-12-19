"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Check, Copy, Sparkles, Terminal } from "lucide-react";
import { toast } from "sonner";
import { GitHubIcon } from "@/components/BrandIcons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.heroCommand);
      setCopied(true);
      toast.success("Container pull command copied", {
        description: siteConfig.heroCommand,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy to clipboard");
    }
  };

  return (
    <section className="relative overflow-hidden pt-20 pb-20 sm:pt-28 sm:pb-28">
      {/* Ambient radial gold & slate glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-amber-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-1/2 h-[300px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="inline-flex justify-center"
        >
          <Badge
            variant="default"
            className="gap-2 border-amber-400/25 bg-amber-500/[0.08] px-3.5 py-1 text-xs font-medium text-amber-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Open-Source Infrastructure · MIT Licensed</span>
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="mt-7 text-4xl font-bold tracking-tight text-slate-50 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.08]"
        >
          Simplicity in{" "}
          <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
            Infrastructure.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          {siteConfig.description}
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <a href="#projects" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto font-semibold">
              Explore Projects
              <ArrowDownRight className="h-4 w-4" />
            </Button>
          </a>
          <a
            href={siteConfig.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto font-medium"
            >
              <GitHubIcon className="h-4 w-4" />
              View on GitHub
            </Button>
          </a>
        </motion.div>

        {/* Interactive Terminal / Copyable Command Snippet */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: "easeOut" }}
          className="mx-auto mt-10 max-w-xl"
        >
          <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0B1120]/90 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-colors hover:border-amber-400/30">
            {/* Terminal Chrome Header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/50" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Terminal className="h-3 w-3 text-amber-400" />
                ghcr.io · quickstart
              </span>
            </div>

            {/* Command Line Row */}
            <div className="flex items-center justify-between gap-3 px-4 py-3.5 text-left">
              <div className="flex min-w-0 items-center gap-2.5 overflow-x-auto font-mono text-xs sm:text-sm">
                <span className="select-none text-amber-400">$</span>
                <code className="whitespace-nowrap text-slate-100">
                  {siteConfig.heroCommand}
                </code>
              </div>

              <button
                type="button"
                onClick={handleCopyCommand}
                aria-label="Copy Docker pull command"
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs font-medium text-slate-300 transition-all hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-300 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
