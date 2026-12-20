export function ClassicHomeSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading KrongDevs"
      className="relative flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-[#070B14] dark:text-slate-50"
    >
      {/* Subtle architectural grid backdrop matching Classic theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-krong-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_65%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 z-0 h-[360px] w-[680px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]"
      />

      {/* Sticky Navbar Skeleton */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/60 backdrop-blur-md dark:border-white/[0.05] dark:bg-[#070B14]/55">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand logo + wordmark */}
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-200/90 dark:bg-white/[0.09]" />
            <div className="h-4 w-24 animate-pulse rounded-md bg-slate-200/80 dark:bg-white/[0.08]" />
          </div>

          {/* Center: Nav links pill */}
          <div className="hidden lg:flex h-9 items-center gap-2 rounded-lg border border-slate-200/90 bg-white/80 px-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="h-2.5 w-12 animate-pulse rounded-full bg-slate-200 dark:bg-white/[0.08]" />
            <div className="h-2.5 w-14 animate-pulse rounded-full bg-slate-200 dark:bg-white/[0.08]" />
            <div className="h-2.5 w-16 animate-pulse rounded-full bg-slate-200 dark:bg-white/[0.08]" />
            <div className="h-2.5 w-10 animate-pulse rounded-full bg-slate-200 dark:bg-white/[0.08]" />
          </div>

          {/* Right: Toggles + GitHub + CTA */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="h-9 w-9 animate-pulse rounded-lg border border-slate-200/90 bg-white/80 dark:border-white/10 dark:bg-white/[0.04]" />
            <div className="h-9 w-36 animate-pulse rounded-lg border border-slate-200/90 bg-white/80 dark:border-white/10 dark:bg-white/[0.04]" />
            <div className="h-9 w-20 animate-pulse rounded-lg border border-slate-200/90 bg-white/80 dark:border-white/10 dark:bg-white/[0.04]" />
            <div className="h-9 w-28 animate-pulse rounded-lg bg-amber-400/50 dark:bg-amber-400/35" />
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="h-9 w-9 animate-pulse rounded-lg bg-slate-200/80 dark:bg-white/[0.06]" />
            <div className="h-9 w-9 animate-pulse rounded-lg bg-slate-200/80 dark:bg-white/[0.06]" />
          </div>
        </div>
      </header>

      {/* Main Content Skeleton */}
      <main className="relative z-10 flex-1">
        {/* Centered Hero Skeleton */}
        <section className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28 lg:px-8">
          <div className="h-7 w-56 animate-pulse rounded-full border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/20 dark:bg-amber-400/10" />
          <div className="mt-7 space-y-3 w-full max-w-3xl flex flex-col items-center">
            <div className="h-11 w-[82%] animate-pulse rounded-xl bg-slate-200/90 sm:h-14 dark:bg-white/[0.09]" />
            <div className="h-11 w-[62%] animate-pulse rounded-xl bg-amber-400/35 sm:h-14 dark:bg-amber-400/20" />
          </div>
          <div className="mt-6 space-y-2 w-full max-w-2xl flex flex-col items-center">
            <div className="h-3.5 w-[90%] animate-pulse rounded-full bg-slate-200/80 dark:bg-white/[0.06]" />
            <div className="h-3.5 w-[68%] animate-pulse rounded-full bg-slate-200/70 dark:bg-white/[0.05]" />
          </div>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <div className="h-11 w-36 animate-pulse rounded-lg bg-amber-400/50 dark:bg-amber-400/35" />
            <div className="h-11 w-36 animate-pulse rounded-lg border border-slate-200/90 bg-white/80 dark:border-white/10 dark:bg-white/[0.04]" />
          </div>
        </section>

        {/* Projects Bento Grid Skeleton */}
        <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="h-60 animate-pulse rounded-2xl border border-slate-200/80 bg-white/80 md:col-span-2 dark:border-white/[0.08] dark:bg-white/[0.03]" />
            <div className="h-56 animate-pulse rounded-2xl border border-slate-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03]" />
            <div className="h-56 animate-pulse rounded-2xl border border-slate-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03]" />
          </div>
        </section>
      </main>
    </div>
  );
}
