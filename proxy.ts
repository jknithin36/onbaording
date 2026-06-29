import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const publicPaths = ["/login", "/signup", "/verify-email", "/api/auth"];
  const isPublic = publicPaths.some((p) => pathname.startsWith(p));

  const sessionToken = request.cookies.get("better-auth.session_token")?.value;

  if (!isPublic && !sessionToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Public assets must bypass authentication so Next's image optimizer can
  // fetch the original file without being redirected to the login page.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
