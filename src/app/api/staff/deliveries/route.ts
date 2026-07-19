import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { deliveryCreateSchema, parseBody } from "@/lib/validation";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const { orderId, type } = await parseBody(req, deliveryCreateSchema);

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { delivery: true },
    });
    if (!order) return apiError("Commande introuvable.", 404);
    if (order.delivery) {
      return apiError("Une livraison existe déjà pour cette commande.", 409);
    }

    const delivery = await prisma.delivery.create({
      data: {
        orderId,
        type,
        status: "PENDING",
        events: {
          create: { status: "PENDING", note: "Livraison créée." },
        },
      },
    });

    await logAudit("delivery.create", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { deliveryId: delivery.id, orderId, type },
    });

    return NextResponse.json({ ok: true, delivery });
  } catch (error) {
    return handleUnexpectedError("staff/deliveries:POST", error);
  }
}
