"use client";

import { useState } from "react";
import {
  FiSend,
  FiCheckCircle,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setError(data.error || "Erreur.");
    setDone(true);
  }

  const field =
    "w-full rounded-md border border-slate-200 px-3 py-2.5 text-sm focus:border-brand-orange focus:outline-none";

  const infos = [
    { icon: FiMapPin, label: "Adresse", value: site.address },
    { icon: FiPhone, label: "Téléphone", value: site.phone },
    { icon: FiMail, label: "Email", value: site.email },
    { icon: FiClock, label: "Horaires", value: "Lun - Sam : 08h00 - 18h00" },
  ];

  return (
    <>
      <PageHero
        title="Contactez-nous"
        subtitle="Une question, un projet ? Notre équipe est à votre écoute."
        breadcrumb={[{ label: "Contact" }]}
      />
      <div className="container-cs grid gap-10 py-14 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {infos.map(({ icon: Icon, label, value }) => (
            <div key={label} className="card flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-950 text-brand-orange">
                <Icon className="text-xl" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-navy">
                  {label}
                </p>
                <p className="text-sm text-slate-500">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card p-8">
          {done ? (
            <div className="py-8 text-center">
              <FiCheckCircle className="mx-auto text-6xl text-green-500" />
              <h2 className="mt-4 font-heading text-2xl font-bold text-navy">
                Message envoyé !
              </h2>
              <p className="mt-2 text-slate-500">
                Merci de nous avoir contactés. Nous vous répondrons rapidement.
              </p>
            </div>
          ) : (
            <>
              <h2 className="font-heading text-xl font-bold text-navy">
                Envoyez-nous un message
              </h2>
              {error && (
                <div className="mt-4 rounded-md bg-red-50 px-4 py-2.5 text-sm text-red-600">
                  {error}
                </div>
              )}
              <form
                onSubmit={submit}
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <label className="block">
                  <span className="mb-1 block text-sm font-medium text-navy">
                    Nom *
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
                    Sujet *
                  </span>
                  <input
                    required
                    value={form.subject}
                    onChange={set("subject")}
                    className={field}
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-sm font-medium text-navy">
                    Message *
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={set("message")}
                    className={field}
                  />
                </label>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-orange sm:col-span-2"
                >
                  {loading ? "Envoi..." : "Envoyer le message"} <FiSend />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}
