import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, hashPassword, createSession } from "@/lib/auth";

export async function PATCH(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const { name, phone, company, password } = await req.json();

  const data: {
    name?: string;
    phone?: string | null;
    company?: string | null;
    password?: string;
  } = {};
  if (name) data.name = name;
  if (phone !== undefined) data.phone = phone;
  if (company !== undefined) data.company = company;
  if (password) {
    if (String(password).length < 6) {
      return NextResponse.json(
        { error: "Le mot de passe doit contenir au moins 6 caractères." },
        { status: 400 }
      );
    }
    data.password = await hashPassword(password);
  }

  const user = await prisma.user.update({
    where: { id: session.id },
    data,
  });

  await createSession({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });

  return NextResponse.json({ ok: true });
}
