import Link from "next/link";
import {
  FiShoppingBag,
  FiBox,
  FiFileText,
  FiFile,
  FiDownload,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { DashHeader } from "@/components/dashboard/ui";

type ExportCard = {
  title: string;
  description: string;
  href: string;
  icon: IconType;
  download?: boolean;
  cta: string;
};

const exports: ExportCard[] = [
  {
    title: "Commandes",
    description:
      "Toutes les commandes avec client, statut et total (CSV Excel).",
    href: "/api/staff/exports/orders",
    icon: FiShoppingBag,
    download: true,
    cta: "Télécharger CSV",
  },
  {
    title: "Produits & stock",
    description: "Catalogue complet avec prix, stock et valeur (CSV Excel).",
    href: "/api/staff/exports/products",
    icon: FiBox,
    download: true,
    cta: "Télécharger CSV",
  },
  {
    title: "Devis",
    description:
      "Demandes de devis avec service, budget et statut (CSV Excel).",
    href: "/api/staff/exports/quotes",
    icon: FiFileText,
    download: true,
    cta: "Télécharger CSV",
  },
  {
    title: "Rapport d'activité (PDF)",
    description:
      "Synthèse imprimable des indicateurs clés à enregistrer en PDF.",
    href: "/espace-staff/exports/rapport",
    icon: FiFile,
    cta: "Ouvrir le rapport",
  },
];

export default function ExportsPage() {
  return (
    <>
      <DashHeader
        title="Exports & rapports"
        subtitle="Exportez vos données au format Excel (CSV) ou générez un rapport PDF."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {exports.map((e) => {
          const Icon = e.icon;
          return (
            <div key={e.title} className="card flex flex-col p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
                  <Icon className="text-xl" />
                </span>
                <h2 className="font-heading text-lg font-bold text-navy">
                  {e.title}
                </h2>
              </div>
              <p className="mb-5 flex-1 text-sm text-slate-500">
                {e.description}
              </p>
              {e.download ? (
                <a
                  href={e.href}
                  download
                  className="btn-orange inline-flex w-fit items-center gap-2"
                >
                  <FiDownload /> {e.cta}
                </a>
              ) : (
                <Link
                  href={e.href}
                  className="btn-orange inline-flex w-fit items-center gap-2"
                >
                  <FiFile /> {e.cta}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
