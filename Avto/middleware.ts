import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const isProtected =
    request.nextUrl.pathname.startsWith("/dashboard") ||
    request.nextUrl.pathname.startsWith("/results") ||
    request.nextUrl.pathname.startsWith("/quiz") ||
    request.nextUrl.pathname.startsWith("/simulation") ||
    request.nextUrl.pathname.startsWith("/admin");
  const session = request.cookies.get("rrgp_session")?.value;
  if (isProtected && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/results/:path*", "/quiz/:path*", "/simulation/:path*", "/admin/:path*"]
};
