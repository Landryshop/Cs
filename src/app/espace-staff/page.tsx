import Link from "next/link";
import {
  FiBox,
  FiShoppingBag,
  FiDollarSign,
  FiFileText,
  FiUsers,
  FiAlertTriangle,
  FiArrowRight,
} from "react-icons/fi";
import { prisma } from "@/lib/prisma";
import { DashHeader, StatCard, StatusBadge } from "@/components/dashboard/ui";
import { formatPrice, formatDate } from "@/lib/format";

export default async function StaffDashboard() {
  const [
    productCount,
    orderCount,
    revenue,
    pendingQuotes,
    clientCount,
    lowStock,
    recentOrders,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.quote.count({ where: { status: { in: ["NEW", "IN_REVIEW"] } } }),
    prisma.user.count({ where: { role: "CLIENT" } }),
    prisma.product.findMany({
      where: { stock: { lte: 5 } },
      orderBy: { stock: "asc" },
      take: 5,
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { user: true, items: true },
    }),
  ]);

  return (
    <>
      <DashHeader
        title="Tableau de bord"
        subtitle="Vue d'ensemble de l'activité de COMPUTING SERVICES."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={FiDollarSign}
          label="Chiffre d'affaires"
          value={formatPrice(revenue._sum.total ?? 0)}
          accent="green"
        />
        <StatCard
          icon={FiShoppingBag}
          label="Commandes"
          value={orderCount}
          accent="blue"
        />
        <StatCard
          icon={FiBox}
          label="Produits en catalogue"
          value={productCount}
          accent="orange"
        />
        <StatCard
          icon={FiFileText}
          label="Devis en attente"
          value={pendingQuotes}
          accent="orange"
        />
        <StatCard
          icon={FiUsers}
          label="Clients"
          value={clientCount}
          accent="blue"
        />
        <StatCard
          icon={FiAlertTriangle}
          label="Stocks faibles"
          value={lowStock.length}
          accent="green"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-navy">
              Dernières commandes
            </h2>
            <Link
              href="/espace-staff/commandes"
              className="flex items-center gap-1 text-sm font-semibold text-brand-orange"
            >
              Tout voir <FiArrowRight />
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              Aucune commande.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
                    <th className="pb-3">Réf.</th>
                    <th className="pb-3">Client</th>
                    <th className="pb-3">Date</th>
                    <th className="pb-3">Total</th>
                    <th className="pb-3">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((o) => (
                    <tr key={o.id} className="border-b border-slate-50">
                      <td className="py-3 font-semibold text-navy">
                        {o.reference}
                      </td>
                      <td className="py-3 text-slate-500">{o.user.name}</td>
                      <td className="py-3 text-slate-500">
                        {formatDate(o.createdAt)}
                      </td>
                      <td className="py-3 font-semibold">
                        {formatPrice(o.total)}
                      </td>
                      <td className="py-3">
                        <StatusBadge status={o.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-navy">
              Alertes stock
            </h2>
            <Link
              href="/espace-staff/produits"
              className="flex items-center gap-1 text-sm font-semibold text-brand-orange"
            >
              Gérer <FiArrowRight />
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">
              Tous les stocks sont bons.
            </p>
          ) : (
            <ul className="space-y-3">
              {lowStock.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between rounded-lg bg-navy-50 p-3"
                >
                  <span className="text-sm font-medium text-navy">
                    {p.name}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      p.stock === 0
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {p.stock} en stock
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
