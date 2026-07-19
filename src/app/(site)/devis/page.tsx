"use client";

import { useState } from "react";
import { FiSend, FiCheckCircle } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { services } from "@/lib/services-data";

export default function DevisPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: services[0].title,
    budget: "",
    details: "",
  });
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set =
    (k: string) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error || "Erreur.");
    setDone(data.reference);
  }

  const field =
    "w-full rounded-md border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none";

  return (
    <>
      <PageHero
        title="Demander un devis"
        subtitle="Décrivez votre projet, nous vous répondons sous 24h avec une proposition personnalisée."
        breadcrumb={[{ label: "Devis" }]}
      />
      <div className="container-cs py-14">
        {done ? (
          <div className="mx-auto max-w-md text-center">
            <FiCheckCircle className="mx-auto text-6xl text-green-500" />
            <h2 className="mt-4 font-heading text-2xl font-bold text-navy">
              Demande envoyée !
            </h2>
            <p className="mt-2 text-slate-500">
              Votre demande de devis <strong>{done}</strong> a bien été reçue.
              Notre équipe vous contactera très prochainement.
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-2xl card p-8">
            {error && (
              <div className="mb-4 rounded-md bg-red-50 px-4 py-2.5 text-sm text-red-600">
                {error}
              </div>
            )}
            <form
              onSubmit={submit}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Nom complet *
                </span>
                <input
                  required
                  value={form.name}
                  onChange={set("name")}
                  className={field}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Email *
                </span>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={set("email")}
                  className={field}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Téléphone
                </span>
                <input
                  value={form.phone}
                  onChange={set("phone")}
                  className={field}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Service concerné *
                </span>
                <select
                  value={form.service}
                  onChange={set("service")}
                  className={field}
                >
                  {services.map((s) => (
                    <option key={s.slug}>{s.title}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Budget estimé
                </span>
                <input
                  value={form.budget}
                  onChange={set("budget")}
                  className={field}
                  placeholder="ex : 1 000 - 5 000 USD"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1 block text-sm font-medium text-navy">
                  Détails du projet *
                </span>
                <textarea
                  required
                  rows={5}
                  value={form.details}
                  onChange={set("details")}
                  className={field}
                  placeholder="Décrivez votre besoin..."
                />
              </label>
              <button
                type="submit"
                disabled={loading}
                className="btn-orange sm:col-span-2"
              >
                {loading ? "Envoi..." : "Envoyer ma demande"} <FiSend />
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
