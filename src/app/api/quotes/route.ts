import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  const { name, email, phone, service, details, budget } = await req.json();

  if (!name || !email || !service || !details) {
    return NextResponse.json(
      { error: "Merci de remplir les champs obligatoires." },
      { status: 400 }
    );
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
}
