import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleUnexpectedError } from "@/lib/api";
import { contactSchema, parseBody } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const { name, email, phone, subject, message } = await parseBody(
      req,
      contactSchema
    );

    await prisma.contact.create({
      data: { name, email, phone, subject, message },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleUnexpectedError("contact", error);
  }
}
