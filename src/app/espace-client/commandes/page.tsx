import Link from "next/link";
import { FiShoppingBag } from "react-icons/fi";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashHeader, StatusBadge } from "@/components/dashboard/ui";
import { formatPrice, formatDate } from "@/lib/format";

export default async function ClientOrdersPage() {
  const session = await getSession();
  if (!session) return null;

  const orders = await prisma.order.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "desc" },
    include: { items: { include: { product: true } } },
  });

  return (
    <>
      <DashHeader
        title="Mes commandes"
        subtitle="Suivez l'état de vos commandes."
      />
      {orders.length === 0 ? (
        <div className="card p-10 text-center">
          <FiShoppingBag className="mx-auto text-4xl text-slate-300" />
          <p className="mt-3 text-slate-500">Aucune commande pour le moment.</p>
          <Link href="/catalogue" className="btn-orange mt-5">
            Voir le catalogue
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="font-heading font-bold text-navy">
                    {o.reference}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDate(o.createdAt)}
                  </p>
                </div>
                <StatusBadge status={o.status} />
              </div>
              <div className="mt-4 divide-y divide-slate-50">
                {o.items.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <span>
                      {it.product.name}{" "}
                      <span className="text-slate-400">× {it.quantity}</span>
                    </span>
                    <span className="font-semibold">
                      {formatPrice(it.unitPrice * it.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-end border-t border-slate-100 pt-3 font-heading font-bold text-navy">
                Total : {formatPrice(o.total)}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
