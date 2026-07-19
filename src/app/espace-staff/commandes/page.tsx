import { prisma } from "@/lib/prisma";
import { DashHeader } from "@/components/dashboard/ui";
import { StatusSelect } from "@/components/dashboard/status-select";
import { formatPrice, formatDate } from "@/lib/format";

export default async function StaffOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true, items: { include: { product: true } } },
  });

  return (
    <>
      <DashHeader
        title="Commandes"
        subtitle="Gérez et mettez à jour le statut des commandes."
      />
      {orders.length === 0 ? (
        <div className="card p-10 text-center text-slate-500">
          Aucune commande.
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
                    {o.user.name} — {o.user.email} — {formatDate(o.createdAt)}
                  </p>
                </div>
                <StatusSelect id={o.id} current={o.status} type="orders" />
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
