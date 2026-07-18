import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySession(token) : null;

  const isClientArea = pathname.startsWith("/espace-client");
  const isStaffArea = pathname.startsWith("/espace-staff");

  if (!session) {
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
