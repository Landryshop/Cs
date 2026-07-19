"use client";

import { useState } from "react";
import { FiShoppingCart, FiMinus, FiPlus, FiCheck } from "react-icons/fi";
import { useCart } from "./cart-context";

export function AddToCart({
  product,
}: {
  product: {
    id: string;
    name: string;
    price: number;
    image?: string | null;
    stock: number;
  };
}) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const out = product.stock <= 0;

  function add() {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-md border border-slate-200">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="flex h-11 w-11 items-center justify-center text-navy hover:text-brand-orange"
          aria-label="Diminuer"
        >
          <FiMinus />
        </button>
        <span className="w-10 text-center font-heading font-bold">{qty}</span>
        <button
          onClick={() => setQty((q) => q + 1)}
          className="flex h-11 w-11 items-center justify-center text-navy hover:text-brand-orange"
          aria-label="Augmenter"
        >
          <FiPlus />
        </button>
      </div>
      <button
        onClick={add}
        disabled={out}
        className="btn-orange disabled:bg-slate-300"
      >
        {added ? (
          <>
            Ajouté <FiCheck />
          </>
        ) : (
          <>
            Ajouter au panier <FiShoppingCart />
          </>
        )}
      </button>
    </div>
  );
}
