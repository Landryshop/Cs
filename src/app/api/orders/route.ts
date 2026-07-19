import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
import { orderSchema, parseBody } from "@/lib/validation";
import { getClientIp } from "@/lib/rate-limit";
import { logAudit } from "@/lib/audit";

function reference() {
  return "CMD-" + Date.now().toString(36).toUpperCase();
}

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return apiError("Vous devez être connecté.", 401);
    }

    const { items } = await parseBody(req, orderSchema);

    const products = await prisma.product.findMany({
      where: { id: { in: items.map((i) => i.id) } },
    });

    const lineItems: {
      product: (typeof products)[number];
      quantity: number;
    }[] = [];
    for (const i of items) {
      const product = products.find((p) => p.id === i.id);
      if (!product) {
        return apiError("Produit introuvable.", 400);
      }
      lineItems.push({ product, quantity: i.quantity });
    }

    for (const li of lineItems) {
      if (li.quantity > li.product.stock) {
        return apiError(`Stock insuffisant pour ${li.product.name}.`, 400);
      }
    }

    const total = lineItems.reduce(
      (sum, li) => sum + li.product.price * li.quantity,
      0
    );

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          reference: reference(),
          userId: session.id,
          total,
          status: "PENDING",
          items: {
            create: lineItems.map((li) => ({
              productId: li.product.id,
              quantity: li.quantity,
              unitPrice: li.product.price,
            })),
          },
          delivery: {
            create: {
              type: "HOME",
              status: "PENDING",
              events: {
                create: { status: "PENDING", note: "Commande reçue." },
              },
            },
          },
        },
      });
      for (const li of lineItems) {
        await tx.product.update({
          where: { id: li.product.id },
          data: { stock: { decrement: li.quantity } },
        });
      }
      return created;
    });

    await logAudit("order.create", {
      userId: session.id,
      ip: getClientIp(req),
      metadata: { reference: order.reference, total },
    });

    return NextResponse.json({ ok: true, reference: order.reference });
  } catch (error) {
    return handleUnexpectedError("orders", error);
  }
}
