import { NextResponse } from "next/server";
import { destroySession, getSession } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  const session = await getSession();
  await destroySession();
  if (session) {
    await logAudit("auth.logout", {
      userId: session.id,
      ip: getClientIp(req),
    });
  }
  return NextResponse.json({ ok: true });
}
