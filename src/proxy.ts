import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "mg_session";
const SESSION_DAYS = 30;

/**
 * A fast, optimistic check: send people without a session cookie to the login
 * page. The real permission checks happen next to the data (src/lib/server/auth.ts).
 *
 * It also keeps the cookie alive while someone is active. The database decides
 * whether a session is still valid; this only stops the browser dropping the
 * cookie 30 days after login.
 */
export function proxy(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }
  const res = NextResponse.next();
  if (request.method === "GET") {
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production" && !process.env.SITE_URL?.startsWith("http://"),
      sameSite: "lax",
      path: "/",
      expires: new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000),
    });
  }
  return res;
}

export const config = {
  matcher: ["/portal/:path*", "/admin/:path*"],
};
