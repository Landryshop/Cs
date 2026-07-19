import Link from "next/link";
import {
  FiArrowRight,
  FiPhone,
  FiFileText,
  FiInfo,
  FiTool,
  FiMoreHorizontal,
  FiSend,
} from "react-icons/fi";
import { LogoMark } from "@/components/logo";

const heroStats = [
  { value: "+100", label: "Projets réalisés" },
  { value: "+200", label: "Clients satisfaits" },
  { value: "15", label: "Pays couverts" },
  { value: "24/7", label: "Support disponible" },
];

const chatOptions = [
  { icon: FiFileText, label: "Demander un devis" },
  { icon: FiInfo, label: "Informations sur nos services" },
  { icon: FiTool, label: "Assistance technique" },
  { icon: FiMoreHorizontal, label: "Autres demandes" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(120deg, rgba(5,15,36,0.95), rgba(11,31,68,0.7)), url('/images/hero-building.svg')",
        }}
      />
      <div className="relative container-cs grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-24">
        <div className="animate-fade-up">
          <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl">
            VOTRE PARTENAIRE
            <br /> DE CONFIANCE POUR LA
            <br /> TRANSFORMATION{" "}
            <span className="text-brand-orange">DIGITALE</span> ET BIEN PLUS
          </h1>
          <p className="mt-5 max-w-xl text-slate-300">
            Des solutions innovantes et intégrées pour accompagner les
            entreprises, organisations et particuliers vers le succès.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/services" className="btn-orange">
              DÉCOUVRIR NOS SERVICES <FiArrowRight />
            </Link>
            <Link href="/contact" className="btn-outline">
              NOUS CONTACTER <FiPhone />
            </Link>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label}>
                <div className="font-heading text-2xl font-extrabold text-brand-orange">
                  {s.value}
                </div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chatbot card */}
        <div className="animate-fade-up rounded-2xl border border-white/10 bg-navy-900/80 p-5 shadow-2xl backdrop-blur">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/10 p-2">
              <LogoMark className="h-8 w-8" />
            </div>
            <div>
              <p className="font-heading font-semibold">Bonjour ! 👋</p>
              <p className="text-sm text-slate-300">
                Comment pouvons-nous vous aider aujourd&apos;hui ?
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {chatOptions.map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex w-full items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-left text-sm transition hover:border-brand-orange hover:bg-white/10"
              >
                <Icon className="text-brand-orange" /> {label}
              </button>
            ))}
          </div>
          <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-blue px-4 py-3 text-sm font-semibold">
            Discuter maintenant <FiSend />
            <span className="ml-1 h-2 w-2 rounded-full bg-green-400" />
          </button>
          <p className="mt-3 text-center text-[11px] text-slate-500">
            Chatbot propulsé par{" "}
            <span className="text-brand-orange">CS AI</span>
          </p>
        </div>
      </div>
    </section>
  );
}
