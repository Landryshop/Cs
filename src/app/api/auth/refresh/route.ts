import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { REFRESH_COOKIE } from "@/lib/session";
import { destroySession } from "@/lib/auth";
import {
  clearRefreshCookie,
  rotateRefreshToken,
  type RotateResult,
} from "@/lib/tokens";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

/** Only allow same-origin relative paths as redirect targets. */
function safeNext(value: string | null): string {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return "/";
}

async function rotate(req: Request): Promise<RotateResult> {
  const raw = cookies().get(REFRESH_COOKIE)?.value;
  if (!raw) return { status: "invalid" };

  const result = await rotateRefreshToken(raw);
  const ip = getClientIp(req);

  if (result.status === "rotated") {
    await logAudit("auth.token.refresh", { userId: result.payload.id, ip });
  } else if (result.status === "reuse") {
    await destroySession();
    clearRefreshCookie();
    await logAudit("auth.token.reuse_detected", { userId: result.userId, ip });
  } else {
    await destroySession();
    clearRefreshCookie();
  }

  return result;
}

export async function POST(req: Request) {
  try {
    const result = await rotate(req);
    if (result.status === "rotated") {
      return NextResponse.json({ ok: true, role: result.payload.role });
    }
    return apiError("Session expirée. Veuillez vous reconnecter.", 401);
  } catch (error) {
    return handleUnexpectedError("auth/refresh", error);
  }
}

export async function GET(req: Request) {
  try {
    const next = safeNext(new URL(req.url).searchParams.get("next"));
    const result = await rotate(req);
    const target = result.status === "rotated" ? next : "/connexion";
    return NextResponse.redirect(new URL(target, req.url));
  } catch (error) {
    return handleUnexpectedError("auth/refresh", error);
  }
}
