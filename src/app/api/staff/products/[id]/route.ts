import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

async function requireStaff() {
  const session = await getSession();
  if (!session || session.role === "CLIENT") return null;
  return session;
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await requireStaff();
  if (!session)
    return NextResponse.json({ error: "Non autorisé." }, { status: 403 });

  const body = await req.json();
  const data: Record<string, unknown> = {};
  if (body.name !== undefined) data.name = body.name;
  if (body.description !== undefined) data.description = body.description;
  if (body.price !== undefined) data.price = Number(body.price);
  if (body.stock !== undefined) data.stock = Number(body.stock);
  if (body.categoryId !== undefined) data.categoryId = body.categoryId;
  if (body.brand !== undefined) data.brand = body.brand || null;
  if (body.image !== undefined) data.image = body.image || null;
  if (body.featured !== undefined) data.featured = Boolean(body.featured);

  const product = await prisma.product.update({
    where: { id: params.id },
    data,
  });

  return NextResponse.json({ ok: true, product });
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const session = await requireStaff();
  if (!session)
    return NextResponse.json({ error: "Non autorisé." }, { status: 403 });

  const orderItems = await prisma.orderItem.count({
    where: { productId: params.id },
  });
  if (orderItems > 0) {
    return NextResponse.json(
      {
        error: "Impossible de supprimer : ce produit est lié à des commandes.",
      },
      { status: 400 }
    );
  }

  await prisma.product.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
