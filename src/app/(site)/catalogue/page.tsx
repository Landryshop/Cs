import { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { CatalogueClient } from "@/components/catalogue-client";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Boutique de matériels et services informatiques : ordinateurs, réseaux, périphériques et bien plus.",
};

export default async function CataloguePage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: { select: { name: true } } },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <PageHero
        title="Catalogue"
        subtitle="Découvrez notre sélection de matériels et services informatiques pour équiper votre entreprise."
        breadcrumb={[{ label: "Catalogue" }]}
      />
      <div className="container-cs py-14">
        <CatalogueClient products={products} categories={categories} />
      </div>
    </>
  );
}
