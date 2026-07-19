import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { createSession, hashPassword } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const { name, email, password, phone, company } = await req.json();

    if (!name || !email || !password) {
      return apiError("Nom, email et mot de passe sont requis.", 400);
    }
    if (String(password).length < 6) {
      return apiError(
        "Le mot de passe doit contenir au moins 6 caractères.",
        400
      );
    }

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

    await createSession({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    return handleUnexpectedError("auth/register", error);
  }
}
