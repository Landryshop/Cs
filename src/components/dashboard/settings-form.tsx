"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type TextField = { key: string; label: string; type?: string };

const generalFields: TextField[] = [
  { key: "site.name", label: "Nom du site" },
  { key: "site.legalName", label: "Raison sociale" },
  { key: "site.tagline", label: "Slogan" },
  { key: "site.address", label: "Adresse" },
  { key: "site.phone", label: "Téléphone" },
  { key: "site.email", label: "Email", type: "email" },
  { key: "site.website", label: "Site web" },
];

const socialFields: TextField[] = [
  { key: "social.facebook", label: "Facebook (URL)" },
  { key: "social.linkedin", label: "LinkedIn (URL)" },
  { key: "social.instagram", label: "Instagram (URL)" },
  { key: "social.youtube", label: "YouTube (URL)" },
  { key: "social.tiktok", label: "TikTok (URL)" },
];

const bannerFields: TextField[] = [
  { key: "banner.text", label: "Texte de la bannière" },
  { key: "banner.link", label: "Lien de la bannière (URL)" },
];

export function SettingsForm({
  initial,
  logoUrl,
  faviconUrl,
  bannerEnabled: initialBannerEnabled,
}: {
  initial: Record<string, string>;
  logoUrl: string | null;
  faviconUrl: string | null;
  bannerEnabled: boolean;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [bannerEnabled, setBannerEnabled] = useState(initialBannerEnabled);
  const [status, setStatus] = useState<{
    type: "ok" | "error";
    message: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const logoRef = useRef<HTMLInputElement>(null);
  const faviconRef = useRef<HTMLInputElement>(null);

  function set(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const fd = new FormData();
      for (const [key, value] of Object.entries(values)) fd.set(key, value);
      fd.set("banner.enabled", bannerEnabled ? "true" : "false");
      const logo = logoRef.current?.files?.[0];
      if (logo) fd.set("logoFile", logo);
      const favicon = faviconRef.current?.files?.[0];
      if (favicon) fd.set("faviconFile", favicon);

      const res = await fetch("/api/staff/settings", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Échec de l'enregistrement.");
      }
      setStatus({ type: "ok", message: "Paramètres enregistrés." });
      router.refresh();
    } catch (err) {
      setStatus({
        type: "error",
        message: err instanceof Error ? err.message : "Erreur inattendue.",
      });
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-orange focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <section className="card p-5">
        <h2 className="mb-4 font-heading text-lg font-bold text-navy">
          Général
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {generalFields.map((f) => (
            <label key={f.key} className="flex flex-col text-sm">
              <span className="mb-1 font-medium text-navy">{f.label}</span>
              <input
                type={f.type ?? "text"}
                value={values[f.key] ?? ""}
                onChange={(e) => set(f.key, e.target.value)}
                className={inputClass}
              />
            </label>
          ))}
        </div>
        <label className="mt-4 flex flex-col text-sm">
          <span className="mb-1 font-medium text-navy">Description</span>
          <textarea
            rows={3}
            value={values["site.description"] ?? ""}
            onChange={(e) => set("site.description", e.target.value)}
            className={inputClass}
          />
        </label>
      </section>

      <section className="card p-5">
        <h2 className="mb-4 font-heading text-lg font-bold text-navy">
          Réseaux sociaux
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {socialFields.map((f) => (
            <label key={f.key} className="flex flex-col text-sm">
              <span className="mb-1 font-medium text-navy">{f.label}</span>
              <input
                type="text"
                value={values[f.key] ?? ""}
                onChange={(e) => set(f.key, e.target.value)}
                className={inputClass}
              />
            </label>
          ))}
        </div>
      </section>

      <section className="card p-5">
        <h2 className="mb-4 font-heading text-lg font-bold text-navy">
          Bannière d&apos;annonce
        </h2>
        <label className="mb-4 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={bannerEnabled}
            onChange={(e) => setBannerEnabled(e.target.checked)}
            className="h-4 w-4"
          />
          <span className="font-medium text-navy">Afficher la bannière</span>
        </label>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {bannerFields.map((f) => (
            <label key={f.key} className="flex flex-col text-sm">
              <span className="mb-1 font-medium text-navy">{f.label}</span>
              <input
                type="text"
                value={values[f.key] ?? ""}
                onChange={(e) => set(f.key, e.target.value)}
                className={inputClass}
              />
            </label>
          ))}
        </div>
      </section>

      <section className="card p-5">
        <h2 className="mb-4 font-heading text-lg font-bold text-navy">
          Logo &amp; favicon
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <span className="mb-2 block text-sm font-medium text-navy">
              Logo
            </span>
            {logoUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={logoUrl}
                alt="Logo actuel"
                className="mb-2 h-12 w-auto object-contain"
              />
            ) : (
              <p className="mb-2 text-xs text-slate-400">
                Logo par défaut (aucun fichier).
              </p>
            )}
            <input
              ref={logoRef}
              type="file"
              accept="image/*"
              className="text-sm"
            />
          </div>
          <div>
            <span className="mb-2 block text-sm font-medium text-navy">
              Favicon
            </span>
            {faviconUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={faviconUrl}
                alt="Favicon actuel"
                className="mb-2 h-10 w-10 object-contain"
              />
            ) : (
              <p className="mb-2 text-xs text-slate-400">
                Favicon par défaut (aucun fichier).
              </p>
            )}
            <input
              ref={faviconRef}
              type="file"
              accept="image/*,.ico"
              className="text-sm"
            />
          </div>
        </div>
      </section>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={saving} className="btn-orange">
          {saving ? "Enregistrement…" : "Enregistrer les modifications"}
        </button>
        {status ? (
          <span
            className={
              status.type === "ok"
                ? "text-sm font-medium text-green-600"
                : "text-sm font-medium text-red-600"
            }
          >
            {status.message}
          </span>
        ) : null}
      </div>
    </form>
  );
}
