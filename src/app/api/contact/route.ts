import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleUnexpectedError, tooManyRequests } from "@/lib/api";
import { contactSchema, parseBody } from "@/lib/validation";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const limited = rateLimit(`contact:${getClientIp(req)}`, 5, 10 * 60_000);
    if (!limited.ok) return tooManyRequests(limited.retryAfter);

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
