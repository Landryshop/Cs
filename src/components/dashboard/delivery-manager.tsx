"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DeliveryStatus, DeliveryType } from "@prisma/client";
import {
  DELIVERY_STATUS_FLOW,
  DELIVERY_STATUS_LABELS,
  DELIVERY_TYPE_LABELS,
} from "@/lib/delivery";

export type ManagedDelivery = {
  id: string;
  type: DeliveryType;
  status: DeliveryStatus;
  recipientName: string | null;
  address: string | null;
  city: string | null;
  phone: string | null;
  carrier: string | null;
  trackingNumber: string | null;
  onlineUrl: string | null;
  note: string | null;
};

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-orange focus:outline-none";

export function DeliveryManager({
  orderId,
  delivery,
}: {
  orderId: string;
  delivery: ManagedDelivery | null;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [type, setType] = useState<DeliveryType>(delivery?.type ?? "HOME");
  const [status, setStatus] = useState<DeliveryStatus>(
    delivery?.status ?? "PENDING"
  );
  const [fields, setFields] = useState({
    recipientName: delivery?.recipientName ?? "",
    address: delivery?.address ?? "",
    city: delivery?.city ?? "",
    phone: delivery?.phone ?? "",
    carrier: delivery?.carrier ?? "",
    trackingNumber: delivery?.trackingNumber ?? "",
    onlineUrl: delivery?.onlineUrl ?? "",
    note: delivery?.note ?? "",
    eventNote: "",
    location: "",
  });

  function set(key: keyof typeof fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  async function createDelivery() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/staff/deliveries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ orderId, type }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Échec de la création.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    if (!delivery) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/staff/deliveries/${delivery.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          type,
          status,
          recipientName: fields.recipientName || null,
          address: fields.address || null,
          city: fields.city || null,
          phone: fields.phone || null,
          carrier: fields.carrier || null,
          trackingNumber: fields.trackingNumber || null,
          onlineUrl: fields.onlineUrl || null,
          note: fields.note || null,
          eventNote: fields.eventNote || null,
          location: fields.location || null,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Échec de l'enregistrement.");
      setOpen(false);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inattendue.");
    } finally {
      setBusy(false);
    }
  }

  if (!delivery) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={type}
          onChange={(e) => setType(e.target.value as DeliveryType)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        >
          <option value="HOME">{DELIVERY_TYPE_LABELS.HOME}</option>
          <option value="ONLINE">{DELIVERY_TYPE_LABELS.ONLINE}</option>
        </select>
        <button onClick={createDelivery} disabled={busy} className="btn-orange">
          Créer la livraison
        </button>
        {error ? (
          <span className="text-sm font-medium text-red-600">{error}</span>
        ) : null}
      </div>
    );
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50"
      >
        Gérer la livraison
      </button>
    );
  }

  return (
    <div className="mt-4 space-y-4 rounded-lg border border-slate-200 p-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium text-navy">Type</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as DeliveryType)}
            className={inputClass}
          >
            <option value="HOME">{DELIVERY_TYPE_LABELS.HOME}</option>
            <option value="ONLINE">{DELIVERY_TYPE_LABELS.ONLINE}</option>
          </select>
        </label>
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium text-navy">Statut</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as DeliveryStatus)}
            className={inputClass}
          >
            {DELIVERY_STATUS_FLOW[type].map((s) => (
              <option key={s} value={s}>
                {DELIVERY_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {type === "HOME" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field
            label="Destinataire"
            value={fields.recipientName}
            onChange={(v) => set("recipientName", v)}
          />
          <Field
            label="Téléphone"
            value={fields.phone}
            onChange={(v) => set("phone", v)}
          />
          <Field
            label="Adresse"
            value={fields.address}
            onChange={(v) => set("address", v)}
          />
          <Field
            label="Ville"
            value={fields.city}
            onChange={(v) => set("city", v)}
          />
          <Field
            label="Transporteur"
            value={fields.carrier}
            onChange={(v) => set("carrier", v)}
          />
          <Field
            label="N° de suivi"
            value={fields.trackingNumber}
            onChange={(v) => set("trackingNumber", v)}
          />
        </div>
      ) : (
        <Field
          label="Lien du livrable (URL)"
          value={fields.onlineUrl}
          onChange={(v) => set("onlineUrl", v)}
        />
      )}

      <Field
        label="Note interne"
        value={fields.note}
        onChange={(v) => set("note", v)}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field
          label="Événement de suivi (note)"
          value={fields.eventNote}
          onChange={(v) => set("eventNote", v)}
        />
        <Field
          label="Localisation (suivi)"
          value={fields.location}
          onChange={(v) => set("location", v)}
        />
      </div>

      <div className="flex items-center gap-3">
        <button onClick={save} disabled={busy} className="btn-orange">
          {busy ? "Enregistrement…" : "Enregistrer"}
        </button>
        <button
          onClick={() => setOpen(false)}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-50"
        >
          Annuler
        </button>
        {error ? (
          <span className="text-sm font-medium text-red-600">{error}</span>
        ) : null}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col text-sm">
      <span className="mb-1 font-medium text-navy">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </label>
  );
}
