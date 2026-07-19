import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiError, handleUnexpectedError } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const { name, email, phone, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return apiError("Merci de remplir tous les champs obligatoires.", 400);
    }

    await prisma.contact.create({
      data: { name, email, phone, subject, message },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleUnexpectedError("contact", error);
  }
}
