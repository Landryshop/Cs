import { notFound } from "next/navigation";
import Link from "next/link";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";
import { PageHero } from "@/components/page-hero";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";

export default async function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await prisma.article.findUnique({
    where: { slug: params.slug },
  });
  if (!article) notFound();

  return (
    <>
      <PageHero
        title={article.title}
        breadcrumb={[
          { label: "Actualités", href: "/actualites" },
          { label: article.title },
        ]}
      />
      <div className="container-cs py-14">
        <Link
          href="/actualites"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-brand-orange"
        >
          <FiArrowLeft /> Retour aux actualités
        </Link>
        <article className="mx-auto max-w-3xl">
          <p className="flex items-center gap-1.5 text-sm text-slate-400">
            <FiCalendar /> {formatDate(article.createdAt)}
          </p>
          <div
            className="mt-6 aspect-video rounded-2xl bg-navy-900 bg-cover bg-center"
            style={
              article.image
                ? { backgroundImage: `url('${article.image}')` }
                : undefined
            }
          />
          <div className="prose prose-slate mt-8 max-w-none">
            {article.content.split("\n\n").map((para, i) => (
              <p key={i} className="mb-4 leading-relaxed text-slate-600">
                {para}
              </p>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
