const FRAME_BG = "var(--background)";

function NotchFilletTopRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className={`pointer-events-none select-none ${className ?? ""}`}
    >
      <path d="M0 0 A28 28 0 0 1 28 28 L28 0 Z" fill={FRAME_BG} />
    </svg>
  );
}

function NotchFilletBottomLeft({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      className={`pointer-events-none select-none ${className ?? ""}`}
    >
      <path d="M0 0 A28 28 0 0 0 28 28 L0 28 Z" fill={FRAME_BG} />
    </svg>
  );
}

export function FramedHomeSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading KrongDevs"
      className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070B14] dark:text-slate-50"
    >
      {/* Subtle grid & ambient amber glow matching FramedHomePage */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-krong-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_65%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 z-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[130px]"
      />

      {/* ── HERO VIEWPORT SKELETON ── */}
      <section className="relative z-10 w-full p-2 sm:p-3 lg:p-3.5">
        <div className="relative isolate flex min-h-[calc(100svh-1rem)] w-full flex-col justify-between overflow-hidden rounded-[22px] bg-slate-200/70 outline-2 -outline-offset-1 outline-slate-50 shadow-[0_24px_70px_-28px_rgba(15,23,42,0.16)] sm:min-h-[calc(100svh-1.5rem)] sm:rounded-[26px] lg:min-h-[calc(100svh-1.75rem)] dark:bg-[#0B1222] dark:outline-[#070B14] dark:shadow-[0_28px_90px_-30px_rgba(0,0,0,0.85)]">
          {/* Ambient hero backdrop gradient shimmer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 animate-pulse bg-gradient-to-br from-slate-200/90 via-slate-100/70 to-amber-100/40 dark:from-[#0E172A] dark:via-[#0A1020] dark:to-[#181512]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 z-0 w-[62%] bg-gradient-to-r from-slate-50/75 via-slate-50/25 to-transparent dark:from-[#070B14]/75 dark:via-[#070B14]/25 to-transparent"
          />

          {/* ── TOP-RIGHT INVERTED CORNER NOTCH (Desktop lg+) ── */}
          <div className="hidden lg:flex absolute top-0 right-0 z-40 items-center gap-2.5 rounded-bl-[28px] bg-slate-50 pl-4 pb-3.5 pr-1.5 pt-1.5 shadow-[-10px_10px_28px_-12px_rgba(15,23,42,0.12)] dark:bg-[#070B14] dark:shadow-[-12px_12px_32px_-12px_rgba(0,0,0,0.75)]">
            <NotchFilletTopRight className="absolute top-0 -left-7" />
            <NotchFilletTopRight className="absolute -bottom-7 right-0" />

            <div className="h-10 w-10 animate-pulse rounded-full border border-slate-200/90 bg-white dark:border-white/[0.12] dark:bg-[#10182A]" />
            <div className="h-10 w-10 animate-pulse rounded-full border border-slate-200/90 bg-white dark:border-white/[0.12] dark:bg-[#10182A]" />
            <div className="flex h-10 items-center gap-3 rounded-full border border-slate-200/90 bg-white pl-4 pr-1 dark:border-white/[0.12] dark:bg-[#10182A]">
              <div className="h-2.5 w-20 animate-pulse rounded-full bg-slate-200 dark:bg-white/[0.1]" />
              <div className="h-8 w-8 animate-pulse rounded-full bg-amber-400/50 dark:bg-amber-400/35" />
            </div>
          </div>

          {/* ── TOP-LEFT HEADER SKELETON ── */}
          <header className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7 lg:px-10 lg:pt-8">
            <div className="flex items-center gap-7 lg:gap-10">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 animate-pulse rounded-xl bg-slate-300/80 dark:bg-white/[0.1]" />
                <div className="h-4 w-20 animate-pulse rounded-md bg-slate-300/70 dark:bg-white/[0.08] lg:hidden" />
              </div>

              <div className="hidden md:flex items-center gap-6 lg:gap-8">
                <div className="h-3 w-12 animate-pulse rounded-full bg-amber-500/45 dark:bg-amber-400/35" />
                <div className="h-3 w-14 animate-pulse rounded-full bg-slate-300/80 dark:bg-white/[0.1]" />
                <div className="h-3 w-16 animate-pulse rounded-full bg-slate-300/80 dark:bg-white/[0.1]" />
                <div className="h-3 w-12 animate-pulse rounded-full bg-slate-300/80 dark:bg-white/[0.1]" />
              </div>
            </div>

            {/* Mobile right actions */}
            <div className="flex items-center gap-2 lg:hidden">
              <div className="h-9 w-9 animate-pulse rounded-full bg-white/80 dark:bg-white/[0.08]" />
              <div className="hidden sm:block h-9 w-36 animate-pulse rounded-full bg-white/80 dark:bg-white/[0.08]" />
              <div className="h-10 w-10 animate-pulse rounded-full bg-white/80 dark:bg-white/[0.08]" />
            </div>

            {/* Desktop toggle pills before top-right notch */}
            <div className="hidden lg:flex items-center gap-2 pr-[290px]">
              <div className="h-9 w-9 animate-pulse rounded-full border border-slate-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.06]" />
              <div className="h-9 w-36 animate-pulse rounded-full border border-slate-200/80 bg-white/70 dark:border-white/10 dark:bg-white/[0.06]" />
            </div>
          </header>

          {/* ── CENTER ROW: Headline + Vertical Slide Rail ── */}
          <div className="relative z-20 flex flex-1 items-center justify-between gap-6 px-5 py-10 sm:px-8 lg:px-12">
            <div className="w-full max-w-3xl">
              <div className="space-y-3 sm:space-y-4">
                <div className="h-9 w-[72%] animate-pulse rounded-xl bg-slate-300/85 sm:h-12 lg:h-14 xl:h-16 dark:bg-white/[0.1]" />
                <div className="h-9 w-[86%] animate-pulse rounded-xl bg-slate-300/75 sm:h-12 lg:h-14 xl:h-16 dark:bg-white/[0.08]" />
                <div className="h-9 w-[54%] animate-pulse rounded-xl bg-amber-400/40 sm:h-12 lg:h-14 xl:h-16 dark:bg-amber-400/25" />
              </div>

              {/* Circular Play / Overview Trigger */}
              <div className="mt-8 flex items-center gap-4 sm:mt-10">
                <div className="h-12 w-12 animate-pulse rounded-full border border-amber-500/40 bg-amber-500/15 dark:border-amber-400/35 dark:bg-amber-500/10" />
                <div className="h-7 w-36 animate-pulse rounded-full border border-slate-200/80 bg-white/75 dark:border-white/10 dark:bg-[#070B14]/60" />
              </div>
            </div>

            {/* Right-Side Vertical Progress Indicator */}
            <div className="hidden sm:flex flex-col items-center gap-3 pr-1 lg:pr-2">
              <div className="h-3 w-5 animate-pulse rounded bg-amber-500/45 dark:bg-amber-400/35" />
              <div className="relative h-36 w-[2px] overflow-hidden rounded-full bg-slate-900/15 lg:h-44 dark:bg-white/15">
                <div className="h-1/4 w-full animate-pulse rounded-full bg-amber-500/70 dark:bg-amber-400/60" />
              </div>
              <div className="h-3 w-5 animate-pulse rounded bg-slate-300/80 dark:bg-white/[0.1]" />
            </div>
          </div>

          {/* ── BOTTOM ROW: Mobile Stats + Floating Frosted Card ── */}
          <div className="relative z-20 flex flex-col gap-4 px-5 pb-5 sm:px-8 sm:pb-7 lg:flex-row lg:items-end lg:justify-end lg:px-10 lg:pb-8">
            {/* Mobile/Tablet stats bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/85 px-5 py-3.5 shadow-lg backdrop-blur-md lg:hidden dark:border-white/10 dark:bg-[#0D1424]/90">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="min-w-[80px] space-y-1.5">
                  <div className="h-5 w-12 animate-pulse rounded bg-amber-500/40 dark:bg-amber-400/30" />
                  <div className="h-2.5 w-20 animate-pulse rounded-full bg-slate-200 dark:bg-white/[0.08]" />
                </div>
              ))}
            </div>

            {/* Floating Frosted-Glass Feature Card (Bottom-Right) */}
            <div className="card-glass w-full rounded-[22px] p-5 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.16),0_0_0_1px_rgba(255,255,255,0.65)_inset] backdrop-blur-xl sm:p-6 lg:max-w-[340px]">
              <div className="h-3 w-36 animate-pulse rounded-full bg-amber-500/45 dark:bg-amber-400/30" />
              <div className="mt-3.5 space-y-2">
                <div className="h-2.5 w-full animate-pulse rounded-full bg-slate-300/75 dark:bg-white/[0.09]" />
                <div className="h-2.5 w-[88%] animate-pulse rounded-full bg-slate-300/70 dark:bg-white/[0.08]" />
                <div className="h-2.5 w-[64%] animate-pulse rounded-full bg-slate-300/60 dark:bg-white/[0.06]" />
              </div>
              <div className="mt-5 h-10 w-full animate-pulse rounded-full border border-amber-500/30 bg-amber-500/15 dark:border-amber-400/25 dark:bg-amber-500/10" />
            </div>
          </div>

          {/* ── BOTTOM-LEFT INVERTED CORNER NOTCH (Desktop lg+) ── */}
          <div className="hidden lg:block absolute bottom-0 left-0 z-40 rounded-tr-[32px] bg-slate-50 pr-4 pt-3.5 pb-1.5 pl-1.5 shadow-[10px_-10px_28px_-12px_rgba(15,23,42,0.12)] dark:bg-[#070B14] dark:shadow-[12px_-12px_32px_-12px_rgba(0,0,0,0.75)]">
            <NotchFilletBottomLeft className="absolute -top-7 left-0" />
            <NotchFilletBottomLeft className="absolute bottom-0 -right-7" />

            <div className="relative z-50 flex items-center divide-x divide-slate-200/85 rounded-full border border-slate-200/90 bg-white px-2 py-3.5 shadow-[0_14px_34px_-8px_rgba(15,23,42,0.2),0_4px_12px_-2px_rgba(15,23,42,0.08)] ring-1 ring-white/80 dark:divide-white/[0.08] dark:border-white/[0.14] dark:bg-[#10182A] dark:shadow-[0_18px_44px_-10px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.05),inset_0_1px_0_rgba(255,255,255,0.09)] dark:ring-0">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="space-y-1.5 px-6">
                  <div className="h-5 w-12 animate-pulse rounded bg-amber-500/40 dark:bg-amber-400/30" />
                  <div className="h-2.5 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-white/[0.08]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BELOW-THE-FOLD PROJECTS SECTION SKELETON ── */}
      <section className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5">
            <div className="h-3 w-28 animate-pulse rounded-full bg-amber-500/40 dark:bg-amber-400/30" />
            <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200/90 dark:bg-white/[0.08]" />
          </div>
          <div className="h-4 w-72 max-w-full animate-pulse rounded-full bg-slate-200/70 dark:bg-white/[0.06]" />
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-56 animate-pulse rounded-2xl border border-slate-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03]"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
