import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/auth";
import { apiError, handleUnexpectedError } from "@/lib/api";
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
    } = await req.json();

    if (!name || !categoryId || price == null) {
      return apiError("Nom, catégorie et prix sont requis.", 400);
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
  } catch (error) {
    return handleUnexpectedError("staff/products:POST", error);
  }
}
