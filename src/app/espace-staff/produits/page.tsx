import { prisma } from "@/lib/prisma";
import { DashHeader } from "@/components/dashboard/ui";
import { ProductManager } from "@/components/dashboard/product-manager";

export default async function StaffProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: { select: { name: true } } },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <DashHeader
        title="Gestion de stock"
        subtitle="Ajoutez, modifiez et suivez vos produits et niveaux de stock."
      />
      <ProductManager products={products} categories={categories} />
    </>
  );
}
