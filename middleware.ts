import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = process.env.ADMIN_SESSION_TOKEN || "shree-hari-admin";
  const isLoggedIn = request.cookies.get("admin_session")?.value === token;
  const isLoginPage = request.nextUrl.pathname === "/admin/login";

  if (request.nextUrl.pathname.startsWith("/admin") && !isLoginPage && !isLoggedIn) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (isLoginPage && isLoggedIn) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
