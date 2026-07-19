"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";

export default function InscriptionPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Une erreur est survenue.");
      return;
    }
    router.push("/espace-client");
    router.refresh();
  }

  const field =
    "w-full rounded-md border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none";

  return (
    <>
      <PageHero
        title="Créer un compte"
        breadcrumb={[{ label: "Inscription" }]}
      />
      <div className="container-cs py-16">
        <div className="mx-auto max-w-lg card p-8">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Rejoignez COMPUTING SERVICES
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Créez votre espace client pour suivre vos commandes et devis.
          </p>

          {error && (
            <div className="mt-4 rounded-md bg-red-50 px-4 py-2.5 text-sm text-red-600">
              {error}
            </div>
          )}

          <form
            onSubmit={submit}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <label className="block sm:col-span-2">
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
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-medium text-navy">
                Entreprise
              </span>
              <input
                value={form.company}
                onChange={set("company")}
                className={field}
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-sm font-medium text-navy">
                Mot de passe *
              </span>
              <input
                type="password"
                required
                value={form.password}
                onChange={set("password")}
                className={field}
                placeholder="8 caractères min., une lettre et un chiffre"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="btn-orange sm:col-span-2"
            >
              {loading ? "Création..." : "Créer mon compte"} <FiArrowRight />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Déjà un compte ?{" "}
            <Link href="/connexion" className="font-semibold text-brand-orange">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
