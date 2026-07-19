import { prisma } from "@/lib/prisma";
import { DashHeader } from "@/components/dashboard/ui";
import { formatPrice, formatDate } from "@/lib/format";

export default async function StaffClientsPage() {
  const clients = await prisma.user.findMany({
    where: { role: "CLIENT" },
    orderBy: { createdAt: "desc" },
    include: {
      orders: { select: { total: true } },
      _count: { select: { orders: true, quotes: true } },
    },
  });

  return (
    <>
      <DashHeader title="Clients" subtitle="Liste des clients enregistrés." />
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
              <th className="p-4">Client</th>
              <th className="p-4">Contact</th>
              <th className="p-4">Entreprise</th>
              <th className="p-4">Commandes</th>
              <th className="p-4">Devis</th>
              <th className="p-4">Total</th>
              <th className="p-4">Inscrit le</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-b border-slate-50">
                <td className="p-4 font-semibold text-navy">{c.name}</td>
                <td className="p-4 text-slate-500">
                  {c.email}
                  {c.phone ? <div className="text-xs">{c.phone}</div> : null}
                </td>
                <td className="p-4 text-slate-500">{c.company || "—"}</td>
                <td className="p-4">{c._count.orders}</td>
                <td className="p-4">{c._count.quotes}</td>
                <td className="p-4 font-semibold">
                  {formatPrice(c.orders.reduce((s, o) => s + o.total, 0))}
                </td>
                <td className="p-4 text-slate-500">
                  {formatDate(c.createdAt)}
                </td>
              </tr>
            ))}
            {clients.length === 0 && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-slate-400">
                  Aucun client.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
