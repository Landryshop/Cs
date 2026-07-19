import { notFound } from "next/navigation";
import Link from "next/link";
import { FiCheck, FiTruck, FiShield, FiArrowLeft } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { category: true },
  });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, NOT: { id: product.id } },
    take: 3,
    include: { category: { select: { name: true } } },
  });

  return (
    <>
      <PageHero
        title={product.name}
        breadcrumb={[
          { label: "Catalogue", href: "/catalogue" },
          { label: product.category.name },
        ]}
      />
      <div className="container-cs py-14">
        <Link
          href="/catalogue"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-brand-orange"
        >
          <FiArrowLeft /> Retour au catalogue
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="card flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-br from-navy-50 to-slate-100">
            {product.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-heading text-7xl font-extrabold text-navy/20">
                CS
              </span>
            )}
          </div>

          <div>
            <span className="text-sm font-medium uppercase tracking-wide text-brand-orange">
              {product.category.name}
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold text-navy">
              {product.name}
            </h1>
            {product.brand && (
              <p className="mt-1 text-sm text-slate-500">
                Marque : {product.brand}
              </p>
            )}
            <p className="mt-4 font-heading text-3xl font-extrabold text-navy">
              {formatPrice(product.price)}
            </p>
            <p className="mt-2 text-sm">
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-1 text-green-600">
                  <FiCheck /> En stock ({product.stock} disponibles)
                </span>
              ) : (
                <span className="text-red-500">Rupture de stock</span>
              )}
            </p>
            <p className="mt-5 leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-8">
              <AddToCart product={product} />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg bg-navy-50 p-4 text-sm">
                <FiTruck className="text-xl text-brand-orange" />
                <span>Livraison rapide à Kinshasa et en RDC</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-navy-50 p-4 text-sm">
                <FiShield className="text-xl text-brand-orange" />
                <span>Garantie et support technique inclus</span>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="section-title">Produits similaires</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
