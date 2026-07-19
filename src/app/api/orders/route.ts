import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

function reference() {
  return "CMD-" + Date.now().toString(36).toUpperCase();
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { error: "Vous devez être connecté." },
      { status: 401 }
    );
  }

  const { items } = (await req.json()) as {
    items: { id: string; quantity: number }[];
  };

  if (!items || items.length === 0) {
    return NextResponse.json({ error: "Le panier est vide." }, { status: 400 });
  }

  const products = await prisma.product.findMany({
    where: { id: { in: items.map((i) => i.id) } },
  });

  const lineItems = items.map((i) => {
    const product = products.find((p) => p.id === i.id);
    if (!product) throw new Error("Produit introuvable");
    return { product, quantity: i.quantity };
  });

  for (const li of lineItems) {
    if (li.quantity > li.product.stock) {
      return NextResponse.json(
        { error: `Stock insuffisant pour ${li.product.name}.` },
        { status: 400 }
      );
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

  return NextResponse.json({ ok: true, reference: order.reference });
}
