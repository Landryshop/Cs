import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { Testimonials, type TestimonialData } from "./testimonials";

export type ProjectData = {
  id: string;
  title: string;
  category: string;
  image?: string | null;
};

export function RealisationsAndTestimonials({
  projects,
  testimonials,
}: {
  projects: ProjectData[];
  testimonials: TestimonialData[];
}) {
  return (
    <section className="bg-navy-50/60 py-16">
      <div className="container-cs grid gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold uppercase text-navy">
              Nos réalisations
            </h2>
            <Link
              href="/realisations"
              className="flex items-center gap-1 text-sm font-semibold text-brand-orange"
            >
              Voir plus <FiArrowRight />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {projects.map((p) => (
              <div key={p.id} className="card overflow-hidden">
                <div
                  className="aspect-[4/3] bg-navy-900 bg-cover bg-center"
                  style={
                    p.image
                      ? { backgroundImage: `url('${p.image}')` }
                      : undefined
                  }
                />
                <div className="p-3">
                  <h3 className="font-heading text-xs font-bold text-navy">
                    {p.title}
                  </h3>
                  <p className="text-[11px] text-slate-500">{p.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold uppercase text-navy">
              Ils nous font confiance
            </h2>
            <Link
              href="/realisations#temoignages"
              className="flex items-center gap-1 text-sm font-semibold text-brand-orange"
            >
              Voir tous les témoignages <FiArrowRight />
            </Link>
          </div>
          <div className="mt-6">
            <Testimonials testimonials={testimonials} />
          </div>
        </div>
      </div>
    </section>
  );
}
