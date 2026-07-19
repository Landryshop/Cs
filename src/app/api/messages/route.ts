import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const { subject, body, userId } = await req.json();
  if (!body) {
    return NextResponse.json({ error: "Message vide." }, { status: 400 });
  }

  const isStaff = session.role !== "CLIENT";
  const targetUserId = isStaff ? userId : session.id;

  if (!targetUserId) {
    return NextResponse.json(
      { error: "Destinataire manquant." },
      { status: 400 }
    );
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
}
