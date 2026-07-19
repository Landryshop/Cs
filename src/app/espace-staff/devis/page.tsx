import { prisma } from "@/lib/prisma";
import { DashHeader } from "@/components/dashboard/ui";
import { StatusSelect } from "@/components/dashboard/status-select";
import { formatDate } from "@/lib/format";

export default async function StaffQuotesPage() {
  const quotes = await prisma.quote.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <DashHeader
        title="Devis"
        subtitle="Traitez les demandes de devis des clients et prospects."
      />
      {quotes.length === 0 ? (
        <div className="card p-10 text-center text-slate-500">
          Aucune demande de devis.
        </div>
      ) : (
        <div className="space-y-4">
          {quotes.map((q) => (
            <div key={q.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-heading font-bold text-navy">
                    {q.reference} — {q.service}
                  </p>
                  <p className="text-xs text-slate-500">
                    {q.name} — {q.email}
                    {q.phone ? ` — ${q.phone}` : ""} — {formatDate(q.createdAt)}
                  </p>
                </div>
                <StatusSelect id={q.id} current={q.status} type="quotes" />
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
