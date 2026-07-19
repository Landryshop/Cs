import { Metadata } from "next";
import Link from "next/link";
import {
  FiTarget,
  FiEye,
  FiHeart,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "COMPUTING SERVICES SARL, votre partenaire de confiance pour la transformation digitale en RDC et au-delà.",
};

const values = [
  {
    icon: FiTarget,
    title: "Notre mission",
    text: "Accompagner les entreprises, organisations et particuliers vers le succès grâce à des solutions innovantes et intégrées.",
  },
  {
    icon: FiEye,
    title: "Notre vision",
    text: "Devenir le partenaire de référence de la transformation digitale et du développement multisectoriel en Afrique.",
  },
  {
    icon: FiHeart,
    title: "Nos valeurs",
    text: "Excellence, transparence, innovation et proximité guident chacune de nos actions au quotidien.",
  },
];

const commitments = [
  "Une équipe d'experts qualifiés et multidisciplinaires",
  "Des solutions sur mesure adaptées à vos besoins",
  "Un accompagnement de A à Z sur tous vos projets",
  "Un support disponible 24h/7j",
  "Des partenariats avec les leaders technologiques mondiaux",
  "Une présence dans 15 pays",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="À propos de nous"
        subtitle="COMPUTING SERVICES SARL — La technologie au service de votre croissance."
        breadcrumb={[{ label: "À propos" }]}
      />

      <section className="container-cs py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="font-heading text-sm font-bold uppercase text-brand-orange">
              Qui sommes-nous
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
              Votre partenaire de confiance
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Basée à Kinshasa, COMPUTING SERVICES SARL est une entreprise
              multisectorielle qui met la technologie et l&apos;innovation au
              service de votre croissance. De l&apos;informatique à
              l&apos;import-export, en passant par l&apos;immobilier, les
              voyages et les solutions digitales, nous couvrons huit domaines
              d&apos;expertise pour répondre à tous vos besoins.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Notre force réside dans notre capacité à proposer des solutions
              intégrées, portées par une équipe passionnée et des partenariats
              solides avec les plus grands acteurs technologiques.
            </p>
            <Link href="/contact" className="btn-orange mt-6">
              Travaillons ensemble <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="card p-6 text-center">
                <div className="font-heading text-3xl font-extrabold text-brand-orange">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-14">
        <div className="container-cs grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-950 text-xl text-brand-orange">
                <Icon />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-cs py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1 rounded-2xl bg-navy-950 p-10 text-white">
            <h3 className="font-heading text-2xl font-bold">
              Pourquoi nous faire confiance ?
            </h3>
            <p className="mt-3 text-slate-300">
              Nous nous engageons à livrer des résultats concrets et durables
              pour chacun de nos clients.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <ul className="grid grid-cols-1 gap-3">
              {commitments.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-3 rounded-lg bg-navy-50 p-4 text-sm"
                >
                  <FiCheck className="shrink-0 text-brand-orange" /> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
