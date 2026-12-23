"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { sanitizeRedirectTo, useAngkorGate } from "@angkorgate/nextjs";
import { KrongLogoMark } from "@/components/KrongLogo";

export function LoginRedirectClient({
  defaultRedirect,
}: {
  defaultRedirect: string;
}) {
  const { signIn, error } = useAngkorGate();
  const searchParams = useSearchParams();
  const [dismissedQueryError, setDismissedQueryError] = useState(false);

  const redirectTo = sanitizeRedirectTo(
    searchParams.get("redirect"),
    defaultRedirect
  );
  const queryError =
    searchParams.get("error_description") || searchParams.get("error");
  const activeError = error || (!dismissedQueryError ? queryError : null);

  useEffect(() => {
    if (!queryError) {
      void signIn(redirectTo);
    }
  }, [queryError, redirectTo, signIn]);

  if (activeError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4 py-12 text-[var(--foreground)]">
        <div className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200/90 bg-white/90 p-7 text-center shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#0B1221]/90">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-lg font-bold tracking-tight">
              AngkorGate Sign-In Error
            </h1>
            <p className="text-sm text-red-600 dark:text-red-400">
              {activeError}
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setDismissedQueryError(true);
                void signIn(redirectTo);
              }}
              className="inline-flex h-10 items-center justify-center rounded-full bg-amber-400 px-5 text-xs font-bold text-[#070B14] transition-colors hover:bg-amber-300 cursor-pointer"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-slate-200/90 bg-slate-100/80 px-5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200"
            >
              Back Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4 py-12 text-[var(--foreground)]">
      <div className="w-full max-w-sm space-y-4 rounded-2xl border border-slate-200/90 bg-white/90 p-7 text-center shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#0B1221]/90">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10">
          <KrongLogoMark className="h-7 w-7" />
        </div>
        <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <Loader2 className="h-4 w-4 animate-spin text-amber-500" />
          <span>Redirecting to AngkorGate IAM...</span>
        </div>
        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          OIDC Authorization Code + PKCE
        </p>
      </div>
    </main>
  );
}
