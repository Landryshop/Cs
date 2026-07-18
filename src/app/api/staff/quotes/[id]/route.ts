import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const allowed = ["NEW", "IN_REVIEW", "SENT", "ACCEPTED", "REJECTED"];

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getSession();
  if (!session || session.role === "CLIENT") {
    return NextResponse.json({ error: "Non autorisé." }, { status: 403 });
  }

  const { status } = await req.json();
  if (!allowed.includes(status)) {
    return NextResponse.json({ error: "Statut invalide." }, { status: 400 });
  }

  await prisma.quote.update({
    where: { id: params.id },
    data: { status },
  });

  return NextResponse.json({ ok: true });
}
