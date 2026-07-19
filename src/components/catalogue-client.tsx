"use client";

import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { ProductCard, type ProductCardData } from "./product-card";

type Category = { id: string; name: string; slug: string };

export function CatalogueClient({
  products,
  categories,
}: {
  products: (ProductCardData & { categoryId: string })[];
  categories: Category[];
}) {
  const [active, setActive] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (active === "all" || p.categoryId === active) &&
        p.name.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "price-asc")
      list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc")
      list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name")
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, active, query, sort]);

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6">
        <div className="card p-5">
          <h3 className="font-heading text-sm font-bold uppercase text-navy">
            Catégories
          </h3>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <button
                onClick={() => setActive("all")}
                className={`w-full rounded-md px-3 py-2 text-left transition ${
                  active === "all"
                    ? "bg-brand-orange text-white"
                    : "text-slate-600 hover:bg-navy-50"
                }`}
              >
                Tous les produits
              </button>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => setActive(c.id)}
                  className={`w-full rounded-md px-3 py-2 text-left transition ${
                    active === c.id
                      ? "bg-brand-orange text-white"
                      : "text-slate-600 hover:bg-navy-50"
                  }`}
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex w-full items-center rounded-md border border-slate-200 px-3 sm:max-w-sm">
            <FiSearch className="text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un produit..."
              className="w-full bg-transparent px-2 py-2.5 text-sm focus:outline-none"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
          >
            <option value="recent">Plus récents</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="name">Nom (A-Z)</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-xl bg-navy-50 p-10 text-center text-slate-500">
            Aucun produit ne correspond à votre recherche.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
