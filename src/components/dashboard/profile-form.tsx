"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSave } from "react-icons/fi";

export function ProfileForm({
  user,
}: {
  user: {
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
  };
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone ?? "",
    company: user.company ?? "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error || "Erreur.");
    setMessage("Profil mis à jour avec succès.");
    setForm((f) => ({ ...f, password: "" }));
    router.refresh();
  }

  const field =
    "w-full rounded-md border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none";

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      {message && (
        <div className="rounded-md bg-green-50 px-4 py-2.5 text-sm text-green-700">
          {message}
        </div>
      )}
      {error && (
        <div className="rounded-md bg-red-50 px-4 py-2.5 text-sm text-red-600">
          {error}
        </div>
      )}
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-navy">
          Nom complet
        </span>
        <input value={form.name} onChange={set("name")} className={field} />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-navy">Email</span>
        <input
          value={user.email}
          disabled
          className={`${field} bg-slate-50 text-slate-400`}
        />
      </label>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-navy">
            Téléphone
          </span>
          <input value={form.phone} onChange={set("phone")} className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-navy">
            Entreprise
          </span>
          <input
            value={form.company}
            onChange={set("company")}
            className={field}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-navy">
          Nouveau mot de passe
        </span>
        <input
          type="password"
          value={form.password}
          onChange={set("password")}
          className={field}
          placeholder="Laisser vide pour ne pas changer"
        />
      </label>
      <button type="submit" disabled={loading} className="btn-orange">
        {loading ? "Enregistrement..." : "Enregistrer"} <FiSave />
      </button>
    </form>
  );
}
