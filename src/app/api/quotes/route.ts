import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { handleUnexpectedError, tooManyRequests } from "@/lib/api";
import { parseBody, quoteSchema } from "@/lib/validation";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { logAudit } from "@/lib/audit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limited = rateLimit(`quote:${ip}`, 5, 10 * 60_000);
    if (!limited.ok) return tooManyRequests(limited.retryAfter);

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

    await logAudit("quote.create", {
      userId: session?.id ?? null,
      ip,
      metadata: { reference: quote.reference, service },
    });

    return NextResponse.json({ ok: true, reference: quote.reference });
  } catch (error) {
    return handleUnexpectedError("quotes", error);
  }
}
