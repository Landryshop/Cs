import { Metadata } from "next";
import { FiStar } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Nos réalisations",
  description:
    "Découvrez nos projets réalisés et les témoignages de nos clients.",
};

export default async function RealisationsPage() {
  const [projects, testimonials] = await Promise.all([
    prisma.project.findMany({ orderBy: { title: "asc" } }),
    prisma.testimonial.findMany(),
  ]);

  return (
    <>
      <PageHero
        title="Nos réalisations"
        subtitle="Des projets concrets qui témoignent de notre savoir-faire."
        breadcrumb={[{ label: "Réalisations" }]}
      />
      <section className="container-cs py-14">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p.id} className="card overflow-hidden">
              <div
                className="aspect-video bg-navy-900 bg-cover bg-center"
                style={
                  p.image ? { backgroundImage: `url('${p.image}')` } : undefined
                }
              />
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-orange">
                  {p.category}
                </span>
                <h3 className="mt-1 font-heading text-lg font-bold text-navy">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500">{p.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="temoignages" className="bg-navy-50/60 py-14">
        <div className="container-cs">
          <h2 className="section-title text-center">
            Ils nous font <span className="text-brand-orange">confiance</span>
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.id} className="card p-6">
                <div className="flex gap-0.5 text-brand-orange">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FiStar key={i} className="fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 font-heading font-bold text-white">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-navy">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
