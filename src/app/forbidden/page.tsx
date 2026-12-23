"use client";

import Link from "next/link";
import { ShieldOff } from "lucide-react";
import { SignOutButton, useAngkorGate } from "@angkorgate/nextjs";
import {
  ADMIN_ACCESS_PERMISSIONS,
  ADMIN_ACCESS_ROLES,
} from "@/lib/auth";

export default function ForbiddenPage() {
  const { user, isSignedIn } = useAngkorGate();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4 py-12 text-[var(--foreground)]">
      <div className="w-full max-w-lg space-y-5 rounded-2xl border border-slate-200/90 bg-white/95 p-7 text-center shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#0B1221]/95">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/15 text-amber-600 dark:text-amber-400">
          <ShieldOff className="h-6 w-6" />
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
            403 · Access Restricted
          </p>
          <h1 className="text-xl font-bold tracking-tight">
            Admin Permission Required
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Your AngkorGate account does not hold one of the required KrongDevs
            roles to access the admin console.
          </p>
        </div>

        {isSignedIn && user && (
          <div className="rounded-xl border border-slate-200/90 bg-slate-50 px-4 py-3 text-left text-xs dark:border-white/10 dark:bg-[#060A13]">
            <p className="text-slate-500 dark:text-slate-400">
              Signed in as{" "}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {user.email || user.name || user.id}
              </span>
            </p>
            <p className="mt-1 text-slate-500 dark:text-slate-400">
              Assigned roles:{" "}
              <span className="font-mono text-slate-800 dark:text-slate-200">
                {user.roles.length > 0 ? user.roles.join(", ") : "none"}
              </span>
            </p>
            {user.permissions.length > 0 && (
              <p className="mt-1 text-slate-500 dark:text-slate-400">
                Assigned permissions:{" "}
                <span className="font-mono text-slate-800 dark:text-slate-200">
                  {user.permissions.join(", ")}
                </span>
              </p>
            )}
          </div>
        )}

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-left dark:border-white/[0.08] dark:bg-white/[0.02]">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Required Roles or Permissions (any)
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {ADMIN_ACCESS_ROLES.map((role) => (
              <span
                key={role}
                className="rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300"
              >
                {role}
              </span>
            ))}
            {ADMIN_ACCESS_PERMISSIONS.map((perm) => (
              <span
                key={perm}
                className="rounded-full border border-slate-300/80 bg-slate-200/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300"
              >
                {perm}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          {isSignedIn ? (
            <SignOutButton
              postLogoutRedirectUri="/"
              className="inline-flex h-10 items-center justify-center rounded-full bg-amber-400 px-5 text-xs font-bold text-[#070B14] transition-colors hover:bg-amber-300 cursor-pointer"
            >
              Sign Out &amp; Switch Account
            </SignOutButton>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-10 items-center justify-center rounded-full bg-amber-400 px-5 text-xs font-bold text-[#070B14] transition-colors hover:bg-amber-300"
            >
              Sign In
            </Link>
          )}
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-slate-200/90 bg-slate-100/80 px-5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
