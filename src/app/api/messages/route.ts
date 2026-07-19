import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { messageSchema, parseBody } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return apiError("Non autorisé.", 401);
    }

    const { subject, body, userId } = await parseBody(req, messageSchema);

    const isStaff = session.role !== "CLIENT";
    const targetUserId = isStaff ? userId : session.id;

    if (!targetUserId) {
      return apiError("Destinataire manquant.", 400);
    }

    const message = await prisma.message.create({
      data: {
        userId: targetUserId,
        subject: subject || "Message",
        body,
        fromStaff: isStaff,
      },
    });

    return NextResponse.json({ ok: true, message });
  } catch (error) {
    return handleUnexpectedError("messages", error);
  }
}
