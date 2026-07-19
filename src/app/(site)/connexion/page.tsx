"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiLock, FiMail, FiArrowRight } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const espace = params.get("espace");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error || "Une erreur est survenue.");
      return;
    }
    router.push(data.role === "CLIENT" ? "/espace-client" : "/espace-staff");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="card p-8">
        <h2 className="font-heading text-2xl font-bold text-navy">Connexion</h2>
        <p className="mt-1 text-sm text-slate-500">
          {espace === "staff"
            ? "Accédez à votre espace staff."
            : "Accédez à votre espace client."}
        </p>

        {error && (
          <div className="mt-4 rounded-md bg-red-50 px-4 py-2.5 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-navy">
              Email
            </span>
            <div className="flex items-center rounded-md border border-slate-200 px-3 focus-within:border-brand-orange">
              <FiMail className="text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-2 py-2.5 text-sm focus:outline-none"
                placeholder="vous@exemple.com"
              />
            </div>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-navy">
              Mot de passe
            </span>
            <div className="flex items-center rounded-md border border-slate-200 px-3 focus-within:border-brand-orange">
              <FiLock className="text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent px-2 py-2.5 text-sm focus:outline-none"
                placeholder="••••••••"
              />
            </div>
          </label>
          <button
            type="submit"
            disabled={loading}
            className="btn-orange w-full"
          >
            {loading ? "Connexion..." : "Se connecter"} <FiArrowRight />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Pas encore de compte ?{" "}
          <Link href="/inscription" className="font-semibold text-brand-orange">
            Créer un compte
          </Link>
        </p>

        <div className="mt-6 rounded-lg bg-navy-50 p-4 text-xs text-slate-500">
          <p className="font-semibold text-navy">Comptes de démonstration</p>
          <p className="mt-1">Client : client@demo.cs / demo1234</p>
          <p>Staff : staff@demo.cs / demo1234</p>
        </div>
      </div>
    </div>
  );
}

export default function ConnexionPage() {
  return (
    <>
      <PageHero title="Connexion" breadcrumb={[{ label: "Connexion" }]} />
      <div className="container-cs py-16">
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </div>
    </>
  );
}
