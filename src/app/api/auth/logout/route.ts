import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { destroySession, getSession } from "@/lib/auth";
import { REFRESH_COOKIE } from "@/lib/session";
import { clearRefreshCookie, revokeRefreshTokenByRaw } from "@/lib/tokens";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const session = await getSession();

  const refresh = cookies().get(REFRESH_COOKIE)?.value;
  if (refresh) await revokeRefreshTokenByRaw(refresh);

  await destroySession();
  clearRefreshCookie();

  if (session) {
    await logAudit("auth.logout", {
      userId: session.id,
      ip: getClientIp(req),
    });
  }
  return NextResponse.json({ ok: true });
}
