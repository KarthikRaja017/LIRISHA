import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const NOINDEX_PREFIXES = ["/admin", "/portal", "/login", "/api/"];

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  // Set basic security headers
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  const pathname = request.nextUrl.pathname;
  if (NOINDEX_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(prefix))) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
