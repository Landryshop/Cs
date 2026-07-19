import Link from "next/link";
import { FiFileText } from "react-icons/fi";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashHeader, StatusBadge } from "@/components/dashboard/ui";
import { formatDate } from "@/lib/format";

export default async function ClientQuotesPage() {
  const session = await getSession();
  if (!session) return null;

  const quotes = await prisma.quote.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <DashHeader
        title="Mes devis"
        subtitle="Retrouvez toutes vos demandes de devis."
        action={
          <Link href="/devis" className="btn-orange">
            Nouvelle demande
          </Link>
        }
      />
      {quotes.length === 0 ? (
        <div className="card p-10 text-center">
          <FiFileText className="mx-auto text-4xl text-slate-300" />
          <p className="mt-3 text-slate-500">Aucune demande de devis.</p>
          <Link href="/devis" className="btn-orange mt-5">
            Demander un devis
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {quotes.map((q) => (
            <div key={q.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-heading font-bold text-navy">
                    {q.reference}
                  </p>
                  <p className="text-xs text-slate-500">
                    {q.service} — {formatDate(q.createdAt)}
                  </p>
                </div>
                <StatusBadge status={q.status} />
              </div>
              <p className="mt-3 text-sm text-slate-600">{q.details}</p>
              {q.budget && (
                <p className="mt-2 text-xs text-slate-400">
                  Budget estimé : {q.budget}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
