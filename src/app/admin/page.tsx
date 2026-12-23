import { Suspense } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { ADMIN_THEME_COOKIE, parseAdminTheme } from "@/lib/admin-theme";
import { requireAdminAuth } from "@/lib/server-auth";
import { getSiteDataBundle } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Admin Console",
  description:
    "Create, edit, and remove KrongDevs projects, team members, pillars, ecosystem items, and FAQs.",
  robots: {
    index: false,
    follow: false,
  },
};

function AdminSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-[#070B14] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-12 w-72 animate-pulse rounded-xl bg-slate-200/80 dark:bg-white/[0.06]" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-xl border border-slate-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03]"
            />
          ))}
        </div>
        <div className="h-96 animate-pulse rounded-2xl border border-slate-200/80 bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03]" />
      </div>
    </div>
  );
}

async function DynamicAdminContent({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>;
}) {
  await connection();
  await requireAdminAuth();
  const [initialData, cookieStore, resolvedSearchParams] = await Promise.all([
    getSiteDataBundle(),
    cookies(),
    searchParams,
  ]);

  const rawParam = Array.isArray(resolvedSearchParams.theme)
    ? resolvedSearchParams.theme[0]
    : resolvedSearchParams.theme;

  const initialTheme = parseAdminTheme(
    rawParam === "studio" || rawParam === "classic"
      ? rawParam
      : cookieStore.get(ADMIN_THEME_COOKIE)?.value
  );

  return (
    <AdminDashboard initialData={initialData} initialTheme={initialTheme} />
  );
}

export default function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <DynamicAdminContent searchParams={searchParams} />
    </Suspense>
  );
}
