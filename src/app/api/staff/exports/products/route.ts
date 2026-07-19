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

    const products = await prisma.product.findMany({
      orderBy: { name: "asc" },
      include: { category: true },
    });

    const rows = products.map((p) => [
      p.name,
      p.category.name,
      p.brand ?? "",
      p.price.toFixed(2),
      p.stock,
      (p.price * p.stock).toFixed(2),
      p.featured ? "Oui" : "Non",
    ]);

    await logAudit("export.products", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { count: products.length },
    });

    return csvResponse(
      `produits-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(
        [
          "Produit",
          "Catégorie",
          "Marque",
          "Prix",
          "Stock",
          "Valeur stock",
          "Mis en avant",
        ],
        rows
      )
    );
  } catch (error) {
    return handleUnexpectedError("staff/exports/products:GET", error);
  }
}
