import type { NextRequest } from "next/server";
import {
  requireAuth,
  withAngkorGateAuth,
  type AngkorGateRouteContext,
} from "@angkorgate/nextjs/server";
import { getAdminPath } from "@/lib/admin-path";
import {
  ADMIN_ACCESS_ROLES,
  ADMIN_DELETE_ROLES,
  ADMIN_WRITE_ROLES,
  ANGKORGATE_COOKIE_PREFIX,
  DEFAULT_ANGKORGATE_CLIENT_ID,
  DEFAULT_ANGKORGATE_URL,
} from "@/lib/auth";

export function getAngkorGateServerConfig() {
  return {
    baseUrl:
      process.env.ANGKORGATE_URL?.trim() ||
      process.env.NEXT_PUBLIC_ANGKORGATE_URL?.trim() ||
      DEFAULT_ANGKORGATE_URL,
    clientId:
      process.env.ANGKORGATE_CLIENT_ID?.trim() ||
      process.env.NEXT_PUBLIC_ANGKORGATE_CLIENT_ID?.trim() ||
      DEFAULT_ANGKORGATE_CLIENT_ID,
    cookiePrefix: ANGKORGATE_COOKIE_PREFIX,
  };
}

/**
 * Enforces an authenticated AngkorGate session with at least one KrongDevs CMS role
 * before rendering Server Component admin routes.
 */
export async function requireAdminAuth() {
  const { baseUrl, clientId, cookiePrefix } = getAngkorGateServerConfig();
  return requireAuth({
    baseUrl,
    clientId,
    cookiePrefix,
    loginPath: "/login",
    redirectTo: getAdminPath(),
    anyRole: ADMIN_ACCESS_ROLES,
    forbiddenRedirectTo: "/forbidden",
  });
}

/**
 * Wraps mutating API routes (POST, PATCH) requiring authenticated AngkorGate JWT/session
 * with KRONGDEVS_SUPER_ADMIN, KRONGDEVS_ADMIN, or KRONGDEVS_EDITOR role.
 */
export function withAdminWriteAuth<TParams = Record<string, string | string[]>>(
  handler: (
    request: NextRequest,
    context: AngkorGateRouteContext<TParams>
  ) => Response | Promise<Response>
) {
  const { baseUrl, clientId, cookiePrefix } = getAngkorGateServerConfig();
  return withAngkorGateAuth<TParams>(handler, {
    baseUrl,
    clientId,
    cookiePrefix,
    anyRole: ADMIN_WRITE_ROLES,
  });
}

/**
 * Wraps destructive API routes (DELETE) requiring KRONGDEVS_SUPER_ADMIN or KRONGDEVS_ADMIN role.
 */
export function withAdminDeleteAuth<TParams = Record<string, string | string[]>>(
  handler: (
    request: NextRequest,
    context: AngkorGateRouteContext<TParams>
  ) => Response | Promise<Response>
) {
  const { baseUrl, clientId, cookiePrefix } = getAngkorGateServerConfig();
  return withAngkorGateAuth<TParams>(handler, {
    baseUrl,
    clientId,
    cookiePrefix,
    anyRole: ADMIN_DELETE_ROLES,
  });
}
