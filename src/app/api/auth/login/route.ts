import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, verifyPassword } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { loginSchema, parseBody } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const { email, password } = await parseBody(req, loginSchema);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await verifyPassword(password, user.password))) {
      return apiError("Identifiants invalides.", 401);
    }

    await createSession({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    return handleUnexpectedError("auth/login", error);
  }
}
