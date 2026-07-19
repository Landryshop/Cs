import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { orderStatusSchema, parseBody } from "@/lib/validation";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const { status } = await parseBody(req, orderStatusSchema);

    await prisma.order.update({
      where: { id: params.id },
      data: { status },
    });

    await logAudit("order.status_update", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { orderId: params.id, status },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleUnexpectedError("staff/orders/[id]:PATCH", error);
  }
}
