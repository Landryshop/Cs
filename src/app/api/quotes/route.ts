import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { handleUnexpectedError } from "@/lib/api";
import { parseBody, quoteSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const { name, email, phone, service, details, budget } = await parseBody(
      req,
      quoteSchema
    );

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
