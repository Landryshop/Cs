import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { OrderStatus } from "@prisma/client";

const allowed = Object.values(OrderStatus) as string[];

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const { status } = await req.json();
    if (!allowed.includes(status)) {
      return apiError("Statut invalide.", 400);
    }

    await prisma.order.update({
      where: { id: params.id },
      data: { status },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleUnexpectedError("staff/orders/[id]:PATCH", error);
  }
}
