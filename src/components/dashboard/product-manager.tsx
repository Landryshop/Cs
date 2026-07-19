"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiSearch } from "react-icons/fi";
import { formatPrice } from "@/lib/format";

type Category = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  brand: string | null;
  image: string | null;
  featured: boolean;
  categoryId: string;
  category: { name: string };
};

const empty = {
  name: "",
  description: "",
  price: "",
  stock: "",
  brand: "",
  image: "",
  categoryId: "",
  featured: false,
};

export function ProductManager({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<typeof empty>({
    ...empty,
    categoryId: categories[0]?.id ?? "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  function openCreate() {
    setEditing(null);
    setForm({ ...empty, categoryId: categories[0]?.id ?? "" });
    setError("");
    setOpen(true);
  }

  function openEdit(p: Product) {
    setEditing(p.id);
    setForm({
      name: p.name,
      description: p.description,
      price: String(p.price),
      stock: String(p.stock),
      brand: p.brand ?? "",
      image: p.image ?? "",
      categoryId: p.categoryId,
      featured: p.featured,
    });
    setError("");
    setOpen(true);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const url = editing
      ? `/api/staff/products/${editing}`
      : "/api/staff/products";
    const res = await fetch(url, {
      method: editing ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error || "Erreur.");
    setOpen(false);
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm("Supprimer ce produit ?")) return;
    const res = await fetch(`/api/staff/products/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) return alert(data.error || "Erreur.");
    router.refresh();
  }

  const field =
    "w-full rounded-md border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none";

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex w-full items-center rounded-md border border-slate-200 bg-white px-3 sm:max-w-xs">
          <FiSearch className="text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher..."
            className="w-full bg-transparent px-2 py-2.5 text-sm focus:outline-none"
          />
        </div>
        <button onClick={openCreate} className="btn-orange">
          <FiPlus /> Ajouter un produit
        </button>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
              <th className="p-4">Produit</th>
              <th className="p-4">Catégorie</th>
              <th className="p-4">Prix</th>
              <th className="p-4">Stock</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-slate-50">
                <td className="p-4">
                  <p className="font-semibold text-navy">{p.name}</p>
                  {p.brand && (
                    <p className="text-xs text-slate-400">{p.brand}</p>
                  )}
                </td>
                <td className="p-4 text-slate-500">{p.category.name}</td>
                <td className="p-4 font-semibold">{formatPrice(p.price)}</td>
                <td className="p-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      p.stock === 0
                        ? "bg-red-100 text-red-700"
                        : p.stock <= 5
                          ? "bg-amber-100 text-amber-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => openEdit(p)}
                      className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-navy hover:border-brand-orange hover:text-brand-orange"
                      aria-label="Modifier"
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      onClick={() => remove(p.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-red-500 hover:border-red-500"
                      aria-label="Supprimer"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">
                  Aucun produit.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-navy">
                {editing ? "Modifier le produit" : "Nouveau produit"}
              </h3>
              <button onClick={() => setOpen(false)} aria-label="Fermer">
                <FiX />
              </button>
            </div>
            {error && (
              <div className="mb-4 rounded-md bg-red-50 px-4 py-2.5 text-sm text-red-600">
                {error}
              </div>
            )}
            <form onSubmit={submit} className="grid grid-cols-2 gap-4">
              <label className="col-span-2 block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Nom *
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                />
              </label>
              <label className="col-span-2 block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Description
                </span>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className={field}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Prix (USD) *
                </span>
                <input
                  required
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className={field}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Stock
                </span>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className={field}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Catégorie *
                </span>
                <select
                  value={form.categoryId}
                  onChange={(e) =>
                    setForm({ ...form, categoryId: e.target.value })
                  }
                  className={field}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Marque
                </span>
                <input
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  className={field}
                />
              </label>
              <label className="col-span-2 block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Image (URL)
                </span>
                <input
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className={field}
                  placeholder="https://..."
                />
              </label>
              <label className="col-span-2 flex items-center gap-2 text-sm text-navy">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                Produit mis en avant
              </label>
              <div className="col-span-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md border border-slate-200 px-5 py-2.5 text-sm font-semibold text-navy"
                >
                  Annuler
                </button>
                <button type="submit" disabled={loading} className="btn-orange">
                  {loading ? "..." : editing ? "Enregistrer" : "Créer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
