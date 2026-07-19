import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/auth";
import { issueSession } from "@/lib/tokens";
import { apiError, handleUnexpectedError, tooManyRequests } from "@/lib/api";
import { loginSchema, parseBody } from "@/lib/validation";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limited = rateLimit(`login:${ip}`, 10, 5 * 60_000);
    if (!limited.ok) {
      await logAudit("auth.rate_limited", { ip, metadata: { route: "login" } });
      return tooManyRequests(limited.retryAfter);
    }

    const { email, password } = await parseBody(req, loginSchema);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await verifyPassword(password, user.password))) {
      await logAudit("auth.login.failure", { ip, metadata: { email } });
      return apiError("Identifiants invalides.", 401);
    }

    await issueSession({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    await logAudit("auth.login.success", { userId: user.id, ip });

    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    return handleUnexpectedError("auth/login", error);
  }
}
