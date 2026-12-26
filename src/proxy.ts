import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "mg_session";
const SESSION_DAYS = 30;

// While the "Coming soon" page is up, only these still answer: the server's health check, Razorpay's
// payment messages, and the files the "Coming soon" page and link previews need.
const OPEN_WHILE_COMING_SOON =
  /^\/(api\/health|api\/razorpay\/webhook|coming-soon\/.+|images\/opt\/brand-logo-\d+\.webp|icon\.svg|apple-icon\.png|opengraph-image\.png|robots\.txt)$/;

/**
 * COMING_SOON=true hides the whole site behind public/coming-soon/index.html.
 * docker-compose.yml sets it, so it is on for DigitalOcean only; Vercel never sets it and shows the site.
 */
function comingSoon(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (OPEN_WHILE_COMING_SOON.test(pathname)) return NextResponse.next();
  // Temporary, so search engines keep the real addresses. 303 turns a sent form into a normal page visit.
  if (pathname !== "/") {
    const isRead = request.method === "GET" || request.method === "HEAD";
    return NextResponse.redirect(new URL("/", request.url), isRead ? 307 : 303);
  }
  return NextResponse.rewrite(new URL("/coming-soon/index.html", request.url));
}

/**
 * A fast, optimistic check: send people without a session cookie to the login
 * page. The real permission checks happen next to the data (src/lib/server/auth.ts).
 *
 * It also keeps the cookie alive while someone is active. The database decides
 * whether a session is still valid; this only stops the browser dropping the
 * cookie 30 days after login.
 */
export function proxy(request: NextRequest) {
  if (process.env.COMING_SOON === "true") return comingSoon(request);
  if (!/^\/(portal|admin)(\/|$)/.test(request.nextUrl.pathname)) return NextResponse.next();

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
  // Everything except the site's own scripts and styles, because "Coming soon" covers every page.
  matcher: ["/((?!_next/static).*)"],
};
