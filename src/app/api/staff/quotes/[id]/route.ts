import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { parseBody, quoteStatusSchema } from "@/lib/validation";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const { status } = await parseBody(req, quoteStatusSchema);

    await prisma.quote.update({
      where: { id: params.id },
      data: { status },
    });

    await logAudit("quote.status_update", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { quoteId: params.id, status },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleUnexpectedError("staff/quotes/[id]:PATCH", error);
  }
}
