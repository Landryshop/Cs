import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { issueSession } from "@/lib/tokens";
import { apiError, handleUnexpectedError, tooManyRequests } from "@/lib/api";
import { parseBody, registerSchema } from "@/lib/validation";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limited = rateLimit(`register:${ip}`, 5, 60 * 60_000);
    if (!limited.ok) {
      await logAudit("auth.rate_limited", {
        ip,
        metadata: { route: "register" },
      });
      return tooManyRequests(limited.retryAfter);
    }

    const { name, email, password, phone, company } = await parseBody(
      req,
      registerSchema
    );

    let user;
    try {
      user = await prisma.user.create({
        data: {
          name,
          email,
          phone,
          company,
          password: await hashPassword(password),
          role: "CLIENT",
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        return apiError("Un compte existe déjà avec cet email.", 409);
      }
      throw error;
    }

    await issueSession({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    await logAudit("auth.register", { userId: user.id, ip });

    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    return handleUnexpectedError("auth/register", error);
  }
}
