import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { parseBody, productCreateSchema } from "@/lib/validation";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";
import { slugify } from "@/lib/slug";

export async function POST(req: Request) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const {
      name,
      description,
      price,
      stock,
      categoryId,
      brand,
      image,
      featured,
    } = await parseBody(req, productCreateSchema);

    let slug = slugify(name);
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now().toString(36)}`;

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description: description ?? "",
        price,
        stock: stock ?? 0,
        categoryId,
        brand: brand ?? null,
        image: image ?? null,
        featured: featured ?? false,
      },
    });

    await logAudit("product.create", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { productId: product.id, name: product.name },
    });

    return NextResponse.json({ ok: true, product });
  } catch (error) {
    return handleUnexpectedError("staff/products:POST", error);
  }
}
