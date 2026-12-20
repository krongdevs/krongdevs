import { Suspense } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { StructuredData } from "@/components/StructuredData";
import { HomePageShell } from "@/components/HomePageShell";
import { HOME_THEME_COOKIE, parseHomeTheme } from "@/lib/home-theme";
import { getSiteDataBundle } from "@/lib/queries";

function HomePageSkeleton() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-[#070B14] dark:text-slate-50">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200/80 dark:bg-white/[0.06]" />
        <div className="mt-8 h-64 animate-pulse rounded-3xl border border-slate-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03]" />
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="h-56 animate-pulse rounded-2xl border border-slate-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03]" />
          <div className="h-56 animate-pulse rounded-2xl border border-slate-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03]" />
        </div>
      </div>
    </div>
  );
}

async function DynamicHomeContent({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>;
}) {
  await connection();
  const [bundle, cookieStore, resolvedSearchParams] = await Promise.all([
    getSiteDataBundle(),
    cookies(),
    searchParams,
  ]);

  const rawParam = Array.isArray(resolvedSearchParams.theme)
    ? resolvedSearchParams.theme[0]
    : resolvedSearchParams.theme;

  const initialTheme = parseHomeTheme(
    rawParam === "framed" || rawParam === "classic"
      ? rawParam
      : cookieStore.get(HOME_THEME_COOKIE)?.value
  );

  return (
    <>
      <StructuredData
        projects={bundle.projects}
        teamMembers={bundle.teamMembers}
        faqs={bundle.faqs}
      />
      <HomePageShell data={bundle} initialTheme={initialTheme} />
    </>
  );
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<HomePageSkeleton />}>
      <DynamicHomeContent searchParams={searchParams} />
    </Suspense>
  );
}
