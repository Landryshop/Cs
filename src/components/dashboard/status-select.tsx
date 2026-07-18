"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function StatusSelect({
  id,
  current,
  type,
}: {
  id: string;
  current: string;
  type: "orders" | "quotes";
}) {
  const router = useRouter();
  const [value, setValue] = useState(current);
  const [saving, setSaving] = useState(false);

  const options =
    type === "orders"
      ? [
          ["PENDING", "En attente"],
          ["CONFIRMED", "Confirmée"],
          ["SHIPPED", "Expédiée"],
          ["DELIVERED", "Livrée"],
          ["CANCELLED", "Annulée"],
        ]
      : [
          ["NEW", "Nouvelle"],
          ["IN_REVIEW", "En étude"],
          ["SENT", "Envoyé"],
          ["ACCEPTED", "Accepté"],
          ["REJECTED", "Refusé"],
        ];

  async function change(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value;
    setValue(next);
    setSaving(true);
    await fetch(`/api/staff/${type}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setSaving(false);
    router.refresh();
  }

  return (
    <select
      value={value}
      onChange={change}
      disabled={saving}
      className="rounded-md border border-slate-200 px-2 py-1.5 text-xs font-semibold focus:border-brand-orange focus:outline-none"
    >
      {options.map(([v, label]) => (
        <option key={v} value={v}>
          {label}
        </option>
      ))}
    </select>
  );
}
