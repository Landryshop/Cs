"use client";

import Link from "next/link";
import { FiShoppingCart, FiCheck } from "react-icons/fi";
import { useState } from "react";
import { useCart } from "./cart-context";
import { formatPrice } from "@/lib/format";

export type ProductCardData = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image?: string | null;
  stock: number;
  brand?: string | null;
  category?: { name: string } | null;
};

export function ProductCard({ product }: { product: ProductCardData }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function add() {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  const out = product.stock <= 0;

  return (
    <div className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/catalogue/${product.slug}`} className="block">
        <div className="relative aspect-square bg-gradient-to-br from-navy-50 to-slate-100">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-heading text-4xl font-extrabold text-navy/20">
              CS
            </div>
          )}
          {product.brand && (
            <span className="absolute left-3 top-3 rounded bg-navy-950/80 px-2 py-0.5 text-[10px] font-semibold text-white">
              {product.brand}
            </span>
          )}
          {out && (
            <span className="absolute right-3 top-3 rounded bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white">
              Rupture
            </span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        {product.category && (
          <span className="text-[11px] font-medium uppercase tracking-wide text-brand-orange">
            {product.category.name}
          </span>
        )}
        <Link href={`/catalogue/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 font-heading text-sm font-bold text-navy hover:text-brand-orange">
            {product.name}
          </h3>
        </Link>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-heading text-lg font-extrabold text-navy">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={add}
            disabled={out}
            className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-orange text-white transition hover:bg-brand-orange-dark disabled:cursor-not-allowed disabled:bg-slate-300"
            aria-label="Ajouter au panier"
          >
            {added ? <FiCheck /> : <FiShoppingCart />}
          </button>
        </div>
      </div>
    </div>
  );
}
