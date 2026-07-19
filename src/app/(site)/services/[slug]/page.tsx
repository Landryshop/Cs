import { notFound } from "next/navigation";
import Link from "next/link";
import { FiCheck, FiArrowRight } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { services, getService } from "@/lib/services-data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  return { title: service?.title ?? "Service" };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getService(params.slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <>
      <PageHero
        title={service.title}
        subtitle={service.short}
        breadcrumb={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />
      <div className="container-cs py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-navy-950 text-3xl text-brand-orange">
              <Icon />
            </span>
            <h2 className="mt-6 font-heading text-2xl font-bold text-navy">
              Un service pensé pour votre réussite
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              {service.description}
            </p>

            <h3 className="mt-8 font-heading text-lg font-bold text-navy">
              Ce que nous proposons
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 rounded-lg bg-navy-50 p-3 text-sm"
                >
                  <FiCheck className="text-brand-orange" /> {f}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit card bg-navy-950 p-6 text-white">
            <h3 className="font-heading text-lg font-bold">
              Intéressé par ce service ?
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Demandez un devis gratuit et personnalisé. Notre équipe vous
              répond sous 24h.
            </p>
            <Link href="/devis" className="btn-orange mt-5 w-full">
              Demander un devis <FiArrowRight />
            </Link>
            <Link href="/contact" className="btn-outline mt-3 w-full">
              Nous contacter
            </Link>
          </aside>
        </div>

        <div className="mt-14">
          <h3 className="section-title">Autres services</h3>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {services
              .filter((s) => s.slug !== service.slug)
              .slice(0, 4)
              .map(({ slug, title, icon: I }) => (
                <Link
                  key={slug}
                  href={`/services/${slug}`}
                  className="card group flex flex-col items-start p-4 transition hover:border-brand-orange/40 hover:shadow-lg"
                >
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-brand-blue group-hover:bg-brand-orange group-hover:text-white">
                    <I />
                  </span>
                  <span className="font-heading text-sm font-bold text-navy">
                    {title}
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}
