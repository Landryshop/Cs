import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { toCsv, csvResponse } from "@/lib/csv";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";

export async function GET(req: Request) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: true, items: true },
    });

    const rows = orders.map((o) => [
      o.reference,
      o.createdAt.toISOString(),
      o.user.name,
      o.user.email,
      o.status,
      o.items.reduce((sum, it) => sum + it.quantity, 0),
      o.total.toFixed(2),
    ]);

    await logAudit("export.orders", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { count: orders.length },
    });

    return csvResponse(
      `commandes-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(
        ["Référence", "Date", "Client", "Email", "Statut", "Articles", "Total"],
        rows
      )
    );
  } catch (error) {
    return handleUnexpectedError("staff/exports/orders:GET", error);
  }
}
