import { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { services } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Nos services",
  description:
    "Découvrez les 8 domaines d'expertise de COMPUTING SERVICES SARL.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Nos services"
        subtitle="Huit domaines d'expertise pour accompagner votre entreprise à chaque étape."
        breadcrumb={[{ label: "Services" }]}
      />
      <div className="container-cs py-14">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ slug, title, icon: Icon, short }) => (
            <Link
              key={slug}
              href={`/services/${slug}`}
              className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-lg"
            >
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-navy-50 text-2xl text-brand-blue transition group-hover:bg-brand-orange group-hover:text-white">
                <Icon />
              </span>
              <h3 className="font-heading text-lg font-bold text-navy">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-slate-500">{short}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-orange">
                En savoir plus <FiArrowRight />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
