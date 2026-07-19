"use client";

import Link from "next/link";
import {
  FiTrash2,
  FiMinus,
  FiPlus,
  FiArrowRight,
  FiShoppingCart,
} from "react-icons/fi";
import { useCart } from "@/components/cart-context";
import { PageHero } from "@/components/page-hero";
import { formatPrice } from "@/lib/format";

export default function PanierPage() {
  const { items, updateQuantity, removeItem, total, count } = useCart();

  return (
    <>
      <PageHero title="Mon panier" breadcrumb={[{ label: "Panier" }]} />
      <div className="container-cs py-14">
        {items.length === 0 ? (
          <div className="mx-auto max-w-md text-center">
            <FiShoppingCart className="mx-auto text-5xl text-slate-300" />
            <h2 className="mt-4 font-heading text-xl font-bold text-navy">
              Votre panier est vide
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Parcourez notre catalogue et ajoutez des produits.
            </p>
            <Link href="/catalogue" className="btn-orange mt-6">
              Voir le catalogue <FiArrowRight />
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="card flex items-center gap-4 p-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-navy-50">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-heading text-xl font-extrabold text-navy/20">
                        CS
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-sm font-bold text-navy">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <div className="flex items-center rounded-md border border-slate-200">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-9 w-9 items-center justify-center text-navy hover:text-brand-orange"
                      aria-label="Diminuer"
                    >
                      <FiMinus />
                    </button>
                    <span className="w-9 text-center text-sm font-bold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-9 w-9 items-center justify-center text-navy hover:text-brand-orange"
                      aria-label="Augmenter"
                    >
                      <FiPlus />
                    </button>
                  </div>
                  <div className="w-24 text-right font-heading font-bold text-navy">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-slate-400 hover:text-red-500"
                    aria-label="Retirer"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>

            <div className="card h-fit p-6">
              <h3 className="font-heading text-lg font-bold text-navy">
                Récapitulatif
              </h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Articles ({count})</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Livraison</span>
                  <span className="text-green-600">Sur devis</span>
                </div>
                <div className="my-3 border-t border-slate-100" />
                <div className="flex justify-between font-heading text-lg font-extrabold text-navy">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <Link href="/commande" className="btn-orange mt-6 w-full">
                Passer la commande <FiArrowRight />
              </Link>
              <Link
                href="/catalogue"
                className="mt-3 block text-center text-sm text-slate-500 hover:text-brand-orange"
              >
                Continuer mes achats
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
