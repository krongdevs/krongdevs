import { Suspense } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { StructuredData } from "@/components/StructuredData";
import { HomePageShell } from "@/components/HomePageShell";
import { ClassicHomeSkeleton } from "@/components/ClassicHomeSkeleton";
import { FramedHomeSkeleton } from "@/components/framed/FramedHomeSkeleton";
import {
  HOME_THEME_COOKIE,
  parseHomeTheme,
  type HomeTheme,
} from "@/lib/home-theme";
import { getSiteDataBundle } from "@/lib/queries";

async function DynamicHomeContent({
  initialTheme,
}: {
  initialTheme: HomeTheme;
}) {
  const bundle = await getSiteDataBundle();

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

async function ThemeAwareHomeLoader({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>;
}) {
  await connection();
  const [cookieStore, resolvedSearchParams] = await Promise.all([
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
    <Suspense
      fallback={
        initialTheme === "classic" ? (
          <ClassicHomeSkeleton />
        ) : (
          <FramedHomeSkeleton />
        )
      }
    >
      <DynamicHomeContent initialTheme={initialTheme} />
    </Suspense>
  );
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<FramedHomeSkeleton />}>
      <ThemeAwareHomeLoader searchParams={searchParams} />
    </Suspense>
  );
}
