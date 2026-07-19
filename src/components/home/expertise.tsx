import Link from "next/link";
import {
  FiArrowRight,
  FiShield,
  FiClipboard,
  FiFileText,
  FiClock,
  FiMessageSquare,
  FiGrid,
  FiSettings,
  FiUsers,
  FiBarChart2,
} from "react-icons/fi";
import { services } from "@/lib/services-data";

export function Expertise() {
  return (
    <section className="bg-white py-16">
      <div className="container-cs grid gap-10 lg:grid-cols-[1.35fr_1fr]">
        {/* Domains */}
        <div>
          <h2 className="section-title">
            NOS DOMAINES{" "}
            <span className="text-brand-orange">D&apos;EXPERTISE</span>
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ slug, title, icon: Icon, short }) => (
              <Link
                key={slug}
                href={`/services/${slug}`}
                className="card group flex flex-col p-4 transition hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-lg"
              >
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-navy-50 text-xl text-brand-blue transition group-hover:bg-brand-orange group-hover:text-white">
                  <Icon />
                </span>
                <h3 className="font-heading text-sm font-bold text-navy">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {short}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex justify-center lg:justify-start">
            <Link href="/services" className="btn-blue">
              VOIR TOUS NOS SERVICES <FiArrowRight />
            </Link>
          </div>
        </div>

        {/* Admin access */}
        <div className="rounded-2xl bg-navy-950 p-6 text-white">
          <h2 className="font-heading text-xl font-bold">
            ACCÈS ESPACE{" "}
            <span className="text-brand-orange">D&apos;ADMINISTRATION</span>
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            Gérez efficacement vos activités en toute simplicité.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-white/5 p-4">
              <div className="flex items-center gap-2 font-heading font-bold">
                <FiUsers className="text-brand-blue" /> ESPACE CLIENTS
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <FiClipboard className="text-brand-blue" /> Suivi de commandes
                </li>
                <li className="flex items-center gap-2">
                  <FiFileText className="text-brand-blue" /> Demandes de devis
                </li>
                <li className="flex items-center gap-2">
                  <FiClock className="text-brand-blue" /> Historique & factures
                </li>
                <li className="flex items-center gap-2">
                  <FiMessageSquare className="text-brand-blue" /> Messagerie
                </li>
              </ul>
              <Link
                href="/connexion?espace=client"
                className="mt-4 block rounded-md bg-brand-blue py-2.5 text-center text-sm font-semibold"
              >
                SE CONNECTER
              </Link>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <div className="flex items-center gap-2 font-heading font-bold">
                <FiUsers className="text-brand-orange" /> ESPACE STAFF
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <FiGrid className="text-brand-orange" /> Tableau de bord
                </li>
                <li className="flex items-center gap-2">
                  <FiSettings className="text-brand-orange" /> Gestion des
                  projets
                </li>
                <li className="flex items-center gap-2">
                  <FiUsers className="text-brand-orange" /> Utilisateurs & rôles
                </li>
                <li className="flex items-center gap-2">
                  <FiBarChart2 className="text-brand-orange" /> Rapports &
                  analyses
                </li>
              </ul>
              <Link
                href="/connexion?espace=staff"
                className="mt-4 block rounded-md bg-brand-orange py-2.5 text-center text-sm font-semibold"
              >
                SE CONNECTER
              </Link>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-xl bg-white/5 p-4">
            <FiShield className="mt-0.5 text-2xl text-brand-orange" />
            <div>
              <p className="font-heading font-bold">SÉCURISÉ & CONFIDENTIEL</p>
              <p className="text-sm text-slate-300">
                Vos données sont protégées avec les plus hauts standards de
                sécurité.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
