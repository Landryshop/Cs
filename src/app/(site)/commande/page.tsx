"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { useCart } from "@/components/cart-context";
import { PageHero } from "@/components/page-hero";
import { formatPrice } from "@/lib/format";

export default function CommandePage() {
  const { items, total, count, clear } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  async function placeOrder() {
    setLoading(true);
    setError("");
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.status === 401) {
      router.push("/connexion");
      return;
    }
    if (!res.ok) {
      setError(data.error || "Une erreur est survenue.");
      return;
    }
    setReference(data.reference);
    clear();
  }

  if (reference) {
    return (
      <>
        <PageHero
          title="Commande confirmée"
          breadcrumb={[{ label: "Commande" }]}
        />
        <div className="container-cs py-16">
          <div className="mx-auto max-w-md text-center">
            <FiCheckCircle className="mx-auto text-6xl text-green-500" />
            <h2 className="mt-4 font-heading text-2xl font-bold text-navy">
              Merci !
            </h2>
            <p className="mt-2 text-slate-500">
              Votre commande <strong>{reference}</strong> a bien été
              enregistrée. Notre équipe vous contactera pour la confirmation et
              la livraison.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/espace-client/commandes" className="btn-orange">
                Suivre ma commande <FiArrowRight />
              </Link>
              <Link href="/catalogue" className="btn-blue">
                Continuer
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Finaliser la commande"
        breadcrumb={[{ label: "Commande" }]}
      />
      <div className="container-cs py-14">
        {items.length === 0 ? (
          <div className="mx-auto max-w-md text-center">
            <p className="text-slate-500">Votre panier est vide.</p>
            <Link href="/catalogue" className="btn-orange mt-6">
              Voir le catalogue
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="card p-6">
              <h3 className="font-heading text-lg font-bold text-navy">
                Votre commande
              </h3>
              <div className="mt-4 divide-y divide-slate-100">
                {items.map((i) => (
                  <div
                    key={i.id}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <span>
                      {i.name}{" "}
                      <span className="text-slate-400">× {i.quantity}</span>
                    </span>
                    <span className="font-semibold">
                      {formatPrice(i.price * i.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                En validant, votre commande est transmise à notre équipe qui
                vous contactera pour le paiement et la livraison.
              </p>
            </div>

            <div className="card h-fit p-6">
              <h3 className="font-heading text-lg font-bold text-navy">
                Total
              </h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Articles ({count})</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="my-3 border-t border-slate-100" />
                <div className="flex justify-between font-heading text-lg font-extrabold text-navy">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              {error && (
                <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}
              <button
                onClick={placeOrder}
                disabled={loading}
                className="btn-orange mt-6 w-full"
              >
                {loading ? "Traitement..." : "Confirmer la commande"}{" "}
                <FiArrowRight />
              </button>
              <p className="mt-3 text-center text-xs text-slate-400">
                Vous devez être connecté pour commander.
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
