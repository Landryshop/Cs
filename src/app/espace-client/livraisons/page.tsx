import Link from "next/link";
import { FiTruck, FiExternalLink } from "react-icons/fi";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashHeader, StatusBadge } from "@/components/dashboard/ui";
import { DeliveryTimeline } from "@/components/dashboard/delivery-timeline";
import { DELIVERY_TYPE_LABELS } from "@/lib/delivery";
import { formatDate } from "@/lib/format";

export default async function ClientDeliveriesPage() {
  const session = await getSession();
  if (!session) return null;

  const deliveries = await prisma.delivery.findMany({
    where: { order: { userId: session.id } },
    orderBy: { updatedAt: "desc" },
    include: {
      order: true,
      events: { orderBy: { createdAt: "desc" } },
    },
  });

  return (
    <>
      <DashHeader
        title="Mes livraisons"
        subtitle="Suivez l'acheminement de vos commandes et livrables."
      />
      {deliveries.length === 0 ? (
        <div className="card p-10 text-center">
          <FiTruck className="mx-auto text-4xl text-slate-300" />
          <p className="mt-3 text-slate-500">Aucune livraison en cours.</p>
          <Link href="/catalogue" className="btn-orange mt-5">
            Voir le catalogue
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {deliveries.map((d) => (
            <div key={d.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="font-heading font-bold text-navy">
                    {d.order.reference}
                  </p>
                  <p className="text-xs text-slate-500">
                    {DELIVERY_TYPE_LABELS[d.type]} · {formatDate(d.createdAt)}
                  </p>
                </div>
                <StatusBadge status={d.status} />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="text-sm text-slate-600">
                  {d.type === "HOME" ? (
                    <ul className="space-y-1">
                      {d.recipientName ? (
                        <li>
                          <span className="text-slate-400">Destinataire :</span>{" "}
                          {d.recipientName}
                        </li>
                      ) : null}
                      {d.address ? (
                        <li>
                          <span className="text-slate-400">Adresse :</span>{" "}
                          {d.address}
                          {d.city ? `, ${d.city}` : ""}
                        </li>
                      ) : null}
                      {d.carrier ? (
                        <li>
                          <span className="text-slate-400">Transporteur :</span>{" "}
                          {d.carrier}
                        </li>
                      ) : null}
                      {d.trackingNumber ? (
                        <li>
                          <span className="text-slate-400">N° de suivi :</span>{" "}
                          <span className="font-medium">
                            {d.trackingNumber}
                          </span>
                        </li>
                      ) : null}
                    </ul>
                  ) : (
                    <div>
                      {d.onlineUrl ? (
                        <a
                          href={d.onlineUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 text-brand-orange hover:underline"
                        >
                          Accéder au livrable <FiExternalLink />
                        </a>
                      ) : (
                        <p className="text-slate-400">
                          Le livrable sera disponible ici.
                        </p>
                      )}
                    </div>
                  )}
                  {d.note ? (
                    <p className="mt-3 text-slate-500">{d.note}</p>
                  ) : null}
                </div>

                <div>
                  <h3 className="mb-3 text-sm font-semibold text-navy">
                    Suivi
                  </h3>
                  <DeliveryTimeline events={d.events} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
