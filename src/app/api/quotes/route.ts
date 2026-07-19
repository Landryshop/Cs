import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const { name, email, phone, service, details, budget } = await req.json();

    if (!name || !email || !service || !details) {
      return apiError("Merci de remplir les champs obligatoires.", 400);
    }

    const session = await getSession();

    const quote = await prisma.quote.create({
      data: {
        reference: "DEV-" + Date.now().toString(36).toUpperCase(),
        name,
        email,
        phone,
        service,
        details,
        budget,
        userId: session?.id ?? null,
      },
    });

    return NextResponse.json({ ok: true, reference: quote.reference });
  } catch (error) {
    return handleUnexpectedError("quotes", error);
  }
}
