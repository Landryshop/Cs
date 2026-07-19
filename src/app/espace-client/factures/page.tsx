import { FiCreditCard, FiDownload } from "react-icons/fi";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashHeader, StatusBadge } from "@/components/dashboard/ui";
import { formatPrice, formatDate } from "@/lib/format";

export default async function ClientInvoicesPage() {
  const session = await getSession();
  if (!session) return null;

  const orders = await prisma.order.findMany({
    where: {
      userId: session.id,
      status: { in: ["CONFIRMED", "SHIPPED", "DELIVERED"] },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <DashHeader
        title="Mes factures"
        subtitle="Les factures de vos commandes confirmées."
      />
      {orders.length === 0 ? (
        <div className="card p-10 text-center">
          <FiCreditCard className="mx-auto text-4xl text-slate-300" />
          <p className="mt-3 text-slate-500">Aucune facture disponible.</p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
                <th className="p-4">Facture</th>
                <th className="p-4">Date</th>
                <th className="p-4">Montant</th>
                <th className="p-4">Statut</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-slate-50">
                  <td className="p-4 font-semibold text-navy">
                    FA-{o.reference.replace("CMD-", "")}
                  </td>
                  <td className="p-4 text-slate-500">
                    {formatDate(o.createdAt)}
                  </td>
                  <td className="p-4 font-semibold">{formatPrice(o.total)}</td>
                  <td className="p-4">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="p-4">
                    <button className="inline-flex items-center gap-1 text-sm font-semibold text-brand-orange">
                      <FiDownload /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
