import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashHeader, StatusBadge } from "@/components/dashboard/ui";
import { DeliveryTimeline } from "@/components/dashboard/delivery-timeline";
import { DeliveryManager } from "@/components/dashboard/delivery-manager";
import { DELIVERY_TYPE_LABELS } from "@/lib/delivery";
import { formatDate } from "@/lib/format";

export default async function StaffDeliveriesPage() {
  const session = await getSession();
  if (!session || session.role === "CLIENT") return null;

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: true,
      delivery: { include: { events: { orderBy: { createdAt: "desc" } } } },
    },
  });

  return (
    <>
      <DashHeader
        title="Livraisons"
        subtitle="Gérez les livraisons à domicile (produits) et en ligne (services), et mettez à jour le suivi client."
      />
      {orders.length === 0 ? (
        <div className="card p-10 text-center text-slate-500">
          Aucune commande à livrer.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => {
            const d = o.delivery;
            return (
              <div key={o.id} className="card p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="font-heading font-bold text-navy">
                      {o.reference}
                    </p>
                    <p className="text-xs text-slate-500">
                      {o.user.name} · {formatDate(o.createdAt)}
                      {d ? ` · ${DELIVERY_TYPE_LABELS[d.type]}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {d ? <StatusBadge status={d.status} /> : null}
                    <DeliveryManager
                      orderId={o.id}
                      delivery={
                        d
                          ? {
                              id: d.id,
                              type: d.type,
                              status: d.status,
                              recipientName: d.recipientName,
                              address: d.address,
                              city: d.city,
                              phone: d.phone,
                              carrier: d.carrier,
                              trackingNumber: d.trackingNumber,
                              onlineUrl: d.onlineUrl,
                              note: d.note,
                            }
                          : null
                      }
                    />
                  </div>
                </div>
                {d ? (
                  <div className="mt-4">
                    <h3 className="mb-3 text-sm font-semibold text-navy">
                      Historique de suivi
                    </h3>
                    <DeliveryTimeline events={d.events} />
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-slate-400">
                    Aucune livraison associée à cette commande.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
