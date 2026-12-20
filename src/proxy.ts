import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DEFAULT_ADMIN_PATH = "/kd-console-9m4p";

function getAdminPath(): string {
  const raw = process.env.ADMIN_PATH?.trim();
  if (!raw) return DEFAULT_ADMIN_PATH;
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  const normalized = withSlash.replace(/\/+$/, "");
  return normalized || DEFAULT_ADMIN_PATH;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const adminPath = getAdminPath();

  if (adminPath !== "/admin") {
    // Block direct access to the default /admin route when a custom path is active
    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      const notFoundUrl = request.nextUrl.clone();
      notFoundUrl.pathname = "/__not-found__";
      return NextResponse.rewrite(notFoundUrl, { status: 404 });
    }

    // Rewrite the custom admin path to the internal /admin App Router page
    if (pathname === adminPath || pathname.startsWith(`${adminPath}/`)) {
      const rewriteUrl = request.nextUrl.clone();
      const suffix = pathname.slice(adminPath.length);
      rewriteUrl.pathname = `/admin${suffix}`;
      return NextResponse.rewrite(rewriteUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|css|js|txt|xml|webmanifest)$).*)",
  ],
};
