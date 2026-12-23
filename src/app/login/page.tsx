import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getAdminPath } from "@/lib/admin-path";
import { LoginRedirectClient } from "@/components/auth/LoginRedirectClient";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to KrongDevs Admin Console via AngkorGate IAM.",
  robots: {
    index: false,
    follow: false,
  },
};

async function DynamicLogin() {
  await connection();
  return <LoginRedirectClient defaultRedirect={getAdminPath()} />;
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4 text-sm text-slate-600 dark:text-slate-300">
          Loading AngkorGate sign-in...
        </main>
      }
    >
      <DynamicLogin />
    </Suspense>
  );
}
