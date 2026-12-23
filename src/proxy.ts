import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { angkorgateMiddleware } from "@angkorgate/nextjs/server";
import { getAdminPath } from "@/lib/admin-path";
import {
  ADMIN_ACCESS_ROLES,
  ANGKORGATE_COOKIE_PREFIX,
  DEFAULT_ANGKORGATE_CLIENT_ID,
  DEFAULT_ANGKORGATE_URL,
} from "@/lib/auth";

const adminPath = getAdminPath();

const authMiddleware = angkorgateMiddleware({
  protectedRoutes:
    adminPath === "/admin"
      ? ["/admin", "/admin/*"]
      : [adminPath, `${adminPath}/*`, "/admin", "/admin/*"],
  publicRoutes: [
    "/",
    "/privacy",
    "/terms",
    "/login",
    "/callback",
    "/forbidden",
    "/robots.txt",
    "/sitemap.xml",
    "/manifest.webmanifest",
  ],
  loginPath: "/login",
  callbackPath: "/callback",
  afterSignInPath: adminPath,
  baseUrl:
    process.env.ANGKORGATE_URL?.trim() ||
    process.env.NEXT_PUBLIC_ANGKORGATE_URL?.trim() ||
    DEFAULT_ANGKORGATE_URL,
  clientId:
    process.env.ANGKORGATE_CLIENT_ID?.trim() ||
    process.env.NEXT_PUBLIC_ANGKORGATE_CLIENT_ID?.trim() ||
    DEFAULT_ANGKORGATE_CLIENT_ID,
  cookiePrefix: ANGKORGATE_COOKIE_PREFIX,
  afterAuth(auth, request) {
    if (
      auth.isProtectedRoute &&
      auth.isAuthenticated &&
      !auth.hasAnyRole(ADMIN_ACCESS_ROLES)
    ) {
      return NextResponse.redirect(new URL("/forbidden", request.url));
    }
  },
});

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    adminPath !== "/admin" &&
    (pathname === "/admin" || pathname.startsWith("/admin/"))
  ) {
    // Block direct access to the internal /admin route when a custom path is active
    const notFoundUrl = request.nextUrl.clone();
    notFoundUrl.pathname = "/__not-found__";
    return NextResponse.rewrite(notFoundUrl, { status: 404 });
  }

  const response = await authMiddleware(request);

  // Rewrite the custom admin path to the internal /admin App Router page after auth passes
  if (
    adminPath !== "/admin" &&
    (pathname === adminPath || pathname.startsWith(`${adminPath}/`)) &&
    response.headers.get("x-middleware-next") === "1"
  ) {
    const rewriteUrl = request.nextUrl.clone();
    const suffix = pathname.slice(adminPath.length);
    rewriteUrl.pathname = `/admin${suffix}`;

    const forwardedCookie = response.headers.get("x-middleware-request-cookie");
    const requestHeaders = new Headers(request.headers);
    if (forwardedCookie) {
      requestHeaders.set("cookie", forwardedCookie);
    }

    const rewritten = NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });

    const setCookies = response.headers.getSetCookie?.() ?? [];
    for (const cookieHeader of setCookies) {
      rewritten.headers.append("set-cookie", cookieHeader);
    }

    return rewritten;
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|css|js|txt|xml|webmanifest)$).*)",
  ],
};
