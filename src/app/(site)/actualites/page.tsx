import { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Actualités",
  description:
    "Les dernières actualités et articles de COMPUTING SERVICES SARL.",
};

export default async function ActualitesPage() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <PageHero
        title="Actualités"
        subtitle="Restez informé de nos dernières nouvelles, projets et conseils."
        breadcrumb={[{ label: "Actualités" }]}
      />
      <div className="container-cs py-14">
        {articles.length === 0 ? (
          <p className="rounded-xl bg-navy-50 p-10 text-center text-slate-500">
            Aucun article pour le moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.id}
                href={`/actualites/${a.slug}`}
                className="card group overflow-hidden"
              >
                <div
                  className="aspect-video bg-navy-900 bg-cover bg-center"
                  style={
                    a.image
                      ? { backgroundImage: `url('${a.image}')` }
                      : undefined
                  }
                />
                <div className="p-5">
                  <p className="flex items-center gap-1.5 text-xs text-slate-400">
                    <FiCalendar /> {formatDate(a.createdAt)}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-bold text-navy group-hover:text-brand-orange">
                    {a.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-500">
                    {a.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-orange">
                    Lire l&apos;article <FiArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
