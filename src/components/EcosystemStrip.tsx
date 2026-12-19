"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Blocks, Check, Container, Copy, Package, Terminal } from "lucide-react";
import { toast } from "sonner";
import { ecosystemTargets, type EcosystemTarget } from "@/data/site";
import { cn } from "@/lib/utils";

function TargetIcon({ iconName }: { iconName: EcosystemTarget["iconName"] }) {
  switch (iconName) {
    case "container":
      return <Container className="h-4 w-4" />;
    case "package":
      return <Package className="h-4 w-4" />;
    case "blocks":
      return <Blocks className="h-4 w-4" />;
    case "terminal":
      return <Terminal className="h-4 w-4" />;
  }
}

export function EcosystemStrip() {
  const [activeId, setActiveId] = React.useState<string>(ecosystemTargets[0].id);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const activeTarget =
    ecosystemTargets.find((t) => t.id === activeId) ?? ecosystemTargets[0];

  const handleCopy = async (target: EcosystemTarget) => {
    try {
      await navigator.clipboard.writeText(target.snippet);
      setCopiedId(target.id);
      toast.success(`${target.snippetLabel} copied`, {
        description: target.snippet,
      });
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      toast.error("Failed to copy snippet");
    }
  };

  return (
    <section
      id="stack"
      className="relative py-16 sm:py-20 scroll-mt-20"
    >
      {/* Secondary anchor for Docs navigation */}
      <div id="docs" className="scroll-mt-24" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-white/10 bg-[#0A101F]/80 p-6 sm:p-8 backdrop-blur-md"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
                Registry & Deployment Architecture
              </p>
              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                Built for Modern Cloud & Self-Hosted Workflows
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">
              Select a target to inspect quickstart
            </span>
          </div>

          {/* Horizontal Interactive Ecosystem Row */}
          <div
            role="tablist"
            aria-label="Nokor Labs ecosystem targets"
            className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {ecosystemTargets.map((target) => {
              const isSelected = target.id === activeId;
              return (
                <button
                  key={target.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(target.id)}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-amber-400/50 bg-amber-500/10 text-slate-50 shadow-[0_0_24px_-8px_rgba(245,158,11,0.45)]"
                      : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.05]"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                        isSelected
                          ? "border-amber-400/35 bg-amber-500/15 text-amber-300"
                          : "border-white/10 bg-white/[0.04] text-slate-400"
                      )}
                    >
                      <TargetIcon iconName={target.iconName} />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-mono text-xs font-semibold">
                        {target.label}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {target.badge}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Details & Copyable Snippet Bar */}
          <div
            role="tabpanel"
            className="mt-4 flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-[#060A13]/90 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-amber-300">
                  {activeTarget.snippetLabel}
                </span>
                <span className="text-xs text-slate-500">·</span>
                <span className="text-xs text-slate-400">
                  {activeTarget.badge}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                {activeTarget.summary}
              </p>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 sm:max-w-md">
              <code className="overflow-x-auto whitespace-nowrap font-mono text-xs text-slate-100">
                $ {activeTarget.snippet}
              </code>
              <button
                type="button"
                onClick={() => handleCopy(activeTarget)}
                aria-label={`Copy ${activeTarget.snippetLabel} command`}
                className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/[0.05] px-2 text-[11px] font-medium text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300 cursor-pointer"
              >
                {copiedId === activeTarget.id ? (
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
