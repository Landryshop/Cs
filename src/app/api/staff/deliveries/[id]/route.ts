import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { deliveryUpdateSchema, parseBody } from "@/lib/validation";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const existing = await prisma.delivery.findUnique({
      where: { id: params.id },
    });
    if (!existing) return apiError("Livraison introuvable.", 404);

    const body = await parseBody(req, deliveryUpdateSchema);

    const data: Prisma.DeliveryUpdateInput = {};
    if (body.type !== undefined) data.type = body.type;
    if (body.status !== undefined) data.status = body.status;
    if (body.recipientName !== undefined)
      data.recipientName = body.recipientName;
    if (body.address !== undefined) data.address = body.address;
    if (body.city !== undefined) data.city = body.city;
    if (body.phone !== undefined) data.phone = body.phone;
    if (body.carrier !== undefined) data.carrier = body.carrier;
    if (body.trackingNumber !== undefined)
      data.trackingNumber = body.trackingNumber;
    if (body.onlineUrl !== undefined) data.onlineUrl = body.onlineUrl;
    if (body.note !== undefined) data.note = body.note;

    // A status change is recorded as a tracking event visible to the client.
    const statusChanged =
      body.status !== undefined && body.status !== existing.status;
    if (statusChanged) {
      data.events = {
        create: {
          status: body.status!,
          note: body.eventNote ?? null,
          location: body.location ?? null,
        },
      };
    }

    const delivery = await prisma.delivery.update({
      where: { id: params.id },
      data,
    });

    await logAudit("delivery.update", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: {
        deliveryId: delivery.id,
        status: delivery.status,
        statusChanged,
      },
    });

    return NextResponse.json({ ok: true, delivery });
  } catch (error) {
    return handleUnexpectedError("staff/deliveries/[id]:PATCH", error);
  }
}
