import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { REFRESH_COOKIE, SESSION_COOKIE, verifySession } from "@/lib/session";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySession(token) : null;

  const isClientArea = pathname.startsWith("/espace-client");
  const isStaffArea = pathname.startsWith("/espace-staff");

  if (!session) {
    // Access token missing/expired but a refresh token is present: attempt a
    // transparent refresh (DB-backed rotation runs in the Node route handler).
    if (req.cookies.get(REFRESH_COOKIE)?.value) {
      const url = req.nextUrl.clone();
      url.pathname = "/api/auth/refresh";
      url.search = "";
      url.searchParams.set("next", pathname + req.nextUrl.search);
      return NextResponse.redirect(url);
    }

    const url = req.nextUrl.clone();
    url.pathname = "/connexion";
    url.searchParams.set("espace", isStaffArea ? "staff" : "client");
    return NextResponse.redirect(url);
  }

  if (isStaffArea && session.role === "CLIENT") {
    const url = req.nextUrl.clone();
    url.pathname = "/espace-client";
    return NextResponse.redirect(url);
  }

  if (isClientArea && session.role !== "CLIENT") {
    const url = req.nextUrl.clone();
    url.pathname = "/espace-staff";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/espace-client/:path*", "/espace-staff/:path*"],
};
