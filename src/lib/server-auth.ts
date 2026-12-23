import { NextResponse, type NextRequest } from "next/server";
import { redirect } from "next/navigation";
import {
  requireAuth,
  withAngkorGateAuth,
  type AngkorGateRouteContext,
} from "@angkorgate/nextjs/server";
import { getAdminPath } from "@/lib/admin-path";
import {
  ANGKORGATE_COOKIE_PREFIX,
  DEFAULT_ANGKORGATE_CLIENT_ID,
  DEFAULT_ANGKORGATE_URL,
  hasAdminAccess,
  hasAdminDeleteAccess,
  hasAdminWriteAccess,
  type RbacChecker,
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
 * Enforces an authenticated AngkorGate session with either a KrongDevs role
 * or centralized permission before rendering Server Component admin routes.
 */
export async function requireAdminAuth() {
  const { baseUrl, clientId, cookiePrefix } = getAngkorGateServerConfig();
  const session = await requireAuth({
    baseUrl,
    clientId,
    cookiePrefix,
    loginPath: "/login",
    redirectTo: getAdminPath(),
  });

  if (!hasAdminAccess(session)) {
    redirect("/forbidden");
  }

  return session;
}

function withAdminRbacAuth<TParams = Record<string, string | string[]>>(
  checkAccess: (rbac: RbacChecker) => boolean,
  handler: (
    request: NextRequest,
    context: AngkorGateRouteContext<TParams>
  ) => Response | Promise<Response>
) {
  const { baseUrl, clientId, cookiePrefix } = getAngkorGateServerConfig();
  return withAngkorGateAuth<TParams>(
    async (request, context) => {
      if (!checkAccess(context)) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      return handler(request, context);
    },
    {
      baseUrl,
      clientId,
      cookiePrefix,
    }
  );
}

/**
 * Wraps mutating API routes (POST, PATCH) requiring KrongDevs write role or permission.
 */
export function withAdminWriteAuth<TParams = Record<string, string | string[]>>(
  handler: (
    request: NextRequest,
    context: AngkorGateRouteContext<TParams>
  ) => Response | Promise<Response>
) {
  return withAdminRbacAuth<TParams>(hasAdminWriteAccess, handler);
}

/**
 * Wraps destructive API routes (DELETE) requiring KrongDevs delete role or permission.
 */
export function withAdminDeleteAuth<TParams = Record<string, string | string[]>>(
  handler: (
    request: NextRequest,
    context: AngkorGateRouteContext<TParams>
  ) => Response | Promise<Response>
) {
  return withAdminRbacAuth<TParams>(hasAdminDeleteAccess, handler);
}
