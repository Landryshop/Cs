import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { parseBody, productUpdateSchema } from "@/lib/validation";
import { logAudit } from "@/lib/audit";
import { getClientIp } from "@/lib/rate-limit";
import type { Prisma } from "@prisma/client";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const body = await parseBody(req, productUpdateSchema);
    const data: Prisma.ProductUpdateInput = {};
    if (body.name !== undefined) data.name = body.name;
    if (body.description !== undefined) data.description = body.description;
    if (body.price !== undefined) data.price = body.price;
    if (body.stock !== undefined) data.stock = body.stock;
    if (body.categoryId !== undefined)
      data.category = { connect: { id: body.categoryId } };
    if (body.brand !== undefined) data.brand = body.brand || null;
    if (body.image !== undefined) data.image = body.image || null;
    if (body.featured !== undefined) data.featured = body.featured;

    const product = await prisma.product.update({
      where: { id: params.id },
      data,
    });

    await logAudit("product.update", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { productId: params.id },
    });

    return NextResponse.json({ ok: true, product });
  } catch (error) {
    return handleUnexpectedError("staff/products/[id]:PATCH", error);
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await requireStaff();
    if (!session) return apiError("Non autorisé.", 403);

    const orderItems = await prisma.orderItem.count({
      where: { productId: params.id },
    });
    if (orderItems > 0) {
      return apiError(
        "Impossible de supprimer : ce produit est lié à des commandes.",
        400
      );
    }

    await prisma.product.delete({ where: { id: params.id } });

    await logAudit("product.delete", {
      userId: session.id,
      ip: getClientIp(_req),
      metadata: { productId: params.id },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleUnexpectedError("staff/products/[id]:DELETE", error);
  }
}
