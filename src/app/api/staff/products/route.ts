import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { slugify } from "@/lib/slug";

async function requireStaff() {
  const session = await getSession();
  if (!session || session.role === "CLIENT") return null;
  return session;
}

export async function POST(req: Request) {
  const session = await requireStaff();
  if (!session)
    return NextResponse.json({ error: "Non autorisé." }, { status: 403 });

  const {
    name,
    description,
    price,
    stock,
    categoryId,
    brand,
    image,
    featured,
  } = await req.json();

  if (!name || !categoryId || price == null) {
    return NextResponse.json(
      { error: "Nom, catégorie et prix sont requis." },
      { status: 400 }
    );
  }

  let slug = slugify(name);
  const existing = await prisma.product.findUnique({ where: { slug } });
  if (existing) slug = `${slug}-${Date.now().toString(36)}`;

  const product = await prisma.product.create({
    data: {
      name,
      slug,
      description: description || "",
      price: Number(price),
      stock: Number(stock) || 0,
      categoryId,
      brand: brand || null,
      image: image || null,
      featured: Boolean(featured),
    },
  });

  return NextResponse.json({ ok: true, product });
}
