import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SESSION_COOKIE = "erp_session";

// Paths that require a session. Exclude login sub-routes.
const PROTECTED_PREFIXES = ["/admin", "/manager", "/user"];
const PUBLIC_EXACT = new Set(["/admin/login", "/manager/login", "/user/login"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_EXACT.has(pathname)) return NextResponse.next();

  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
  if (!isProtected) return NextResponse.next();

  const session = request.cookies.get(SESSION_COOKIE)?.value;
  if (session) return NextResponse.next();

  // Send unauthenticated users to the correct login portal per prefix.
  const target = pathname.startsWith("/admin")
    ? "/admin/login"
    : pathname.startsWith("/user")
      ? "/user/login"
      : "/login";
  const loginUrl = new URL(target, request.url);
  loginUrl.searchParams.set("redirect", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/manager/:path*", "/user/:path*"],
};
