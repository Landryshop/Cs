import Link from "next/link";
import {
  FiShoppingBag,
  FiFileText,
  FiDollarSign,
  FiArrowRight,
} from "react-icons/fi";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashHeader, StatCard, StatusBadge } from "@/components/dashboard/ui";
import { formatPrice, formatDate } from "@/lib/format";

export default async function ClientDashboard() {
  const session = await getSession();
  if (!session) return null;

  const [orders, quotesCount, spent] = await Promise.all([
    prisma.order.findMany({
      where: { userId: session.id },
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { items: true },
    }),
    prisma.quote.count({ where: { userId: session.id } }),
    prisma.order.aggregate({
      where: { userId: session.id },
      _sum: { total: true },
    }),
  ]);

  const ordersCount = await prisma.order.count({
    where: { userId: session.id },
  });

  return (
    <>
      <DashHeader
        title={`Bonjour, ${session.name.split(" ")[0]} 👋`}
        subtitle="Voici un aperçu de votre activité."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={FiShoppingBag}
          label="Commandes"
          value={ordersCount}
          accent="blue"
        />
        <StatCard
          icon={FiFileText}
          label="Devis demandés"
          value={quotesCount}
          accent="orange"
        />
        <StatCard
          icon={FiDollarSign}
          label="Total dépensé"
          value={formatPrice(spent._sum.total ?? 0)}
          accent="green"
        />
      </div>

      <div className="mt-8 card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-navy">
            Dernières commandes
          </h2>
          <Link
            href="/espace-client/commandes"
            className="flex items-center gap-1 text-sm font-semibold text-brand-orange"
          >
            Tout voir <FiArrowRight />
          </Link>
        </div>
        {orders.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            Vous n&apos;avez pas encore passé de commande.{" "}
            <Link href="/catalogue" className="font-semibold text-brand-orange">
              Voir le catalogue
            </Link>
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
                  <th className="pb-3">Référence</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Articles</th>
                  <th className="pb-3">Total</th>
                  <th className="pb-3">Statut</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-slate-50">
                    <td className="py-3 font-semibold text-navy">
                      {o.reference}
                    </td>
                    <td className="py-3 text-slate-500">
                      {formatDate(o.createdAt)}
                    </td>
                    <td className="py-3 text-slate-500">{o.items.length}</td>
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
    </>
  );
}
