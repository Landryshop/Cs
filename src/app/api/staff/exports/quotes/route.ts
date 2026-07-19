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

    const quotes = await prisma.quote.findMany({
      orderBy: { createdAt: "desc" },
    });

    const rows = quotes.map((q) => [
      q.reference,
      q.createdAt.toISOString(),
      q.name,
      q.email,
      q.service,
      q.budget ?? "",
      q.status,
    ]);

    await logAudit("export.quotes", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { count: quotes.length },
    });

    return csvResponse(
      `devis-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(
        ["Référence", "Date", "Nom", "Email", "Service", "Budget", "Statut"],
        rows
      )
    );
  } catch (error) {
    return handleUnexpectedError("staff/exports/quotes:GET", error);
  }
}
