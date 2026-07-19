import { getAnalytics } from "@/lib/analytics";
import { getSiteSettings } from "@/lib/settings";
import { getSession } from "@/lib/auth";
import { logAudit } from "@/lib/audit";
import { PrintButton } from "@/components/dashboard/print-button";
import { formatPrice, formatDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

const orderStatusLabels: Record<string, string> = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  SHIPPED: "Expédiée",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
};

const quoteStatusLabels: Record<string, string> = {
  NEW: "Nouvelle",
  IN_REVIEW: "En étude",
  SENT: "Envoyé",
  ACCEPTED: "Accepté",
  REJECTED: "Refusé",
};

export default async function ReportPage() {
  const [data, settings, session] = await Promise.all([
    getAnalytics(12),
    getSiteSettings(),
    getSession(),
  ]);
  await logAudit("report.view", { userId: session?.id });

  const kpis = [
    { label: "Chiffre d'affaires", value: formatPrice(data.totalRevenue) },
    { label: "Commandes", value: String(data.orderCount) },
    { label: "Panier moyen", value: formatPrice(data.averageOrderValue) },
    { label: "Clients", value: String(data.clientCount) },
    {
      label: "Taux de conversion devis",
      value: `${data.conversionRate.toFixed(1)} %`,
    },
    { label: "Valeur du stock", value: formatPrice(data.stockValue) },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <a
          href="/espace-staff/exports"
          className="text-sm font-semibold text-brand-orange"
        >
          ← Retour aux exports
        </a>
        <PrintButton />
      </div>

      <div className="card p-8 print:border-0 print:p-0 print:shadow-none">
        <header className="mb-8 border-b border-slate-200 pb-6">
          <h1 className="font-heading text-2xl font-extrabold text-navy">
            {settings.legalName}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Rapport d&apos;activité — {settings.address}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Généré le {formatDateTime(new Date())}
          </p>
        </header>

        <section className="mb-8">
          <h2 className="mb-4 font-heading text-lg font-bold text-navy">
            Indicateurs clés (12 derniers mois)
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {kpis.map((k) => (
              <div
                key={k.label}
                className="rounded-lg border border-slate-200 p-4"
              >
                <div className="font-heading text-xl font-extrabold text-navy">
                  {k.value}
                </div>
                <div className="mt-1 text-xs text-slate-500">{k.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 font-heading text-lg font-bold text-navy">
            Chiffre d&apos;affaires mensuel
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
                <th className="py-2">Mois</th>
                <th className="py-2">Commandes</th>
                <th className="py-2 text-right">CA</th>
              </tr>
            </thead>
            <tbody>
              {data.monthly.map((m) => (
                <tr key={m.key} className="border-b border-slate-100">
                  <td className="py-2 text-slate-600">{m.label}</td>
                  <td className="py-2 text-slate-600">{m.orders}</td>
                  <td className="py-2 text-right font-semibold text-navy">
                    {formatPrice(m.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="grid gap-8 sm:grid-cols-2">
          <section>
            <h2 className="mb-3 font-heading text-lg font-bold text-navy">
              Commandes par statut
            </h2>
            <ul className="space-y-1 text-sm">
              {data.ordersByStatus.map((s) => (
                <li key={s.status} className="flex justify-between">
                  <span className="text-slate-600">
                    {orderStatusLabels[s.status] ?? s.status}
                  </span>
                  <span className="font-semibold text-navy">{s.count}</span>
                </li>
              ))}
              {data.ordersByStatus.length === 0 && (
                <li className="text-slate-400">Aucune donnée.</li>
              )}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-heading text-lg font-bold text-navy">
              Devis par statut
            </h2>
            <ul className="space-y-1 text-sm">
              {data.quotesByStatus.map((s) => (
                <li key={s.status} className="flex justify-between">
                  <span className="text-slate-600">
                    {quoteStatusLabels[s.status] ?? s.status}
                  </span>
                  <span className="font-semibold text-navy">{s.count}</span>
                </li>
              ))}
              {data.quotesByStatus.length === 0 && (
                <li className="text-slate-400">Aucune donnée.</li>
              )}
            </ul>
          </section>
        </div>

        <section className="mt-8">
          <h2 className="mb-3 font-heading text-lg font-bold text-navy">
            Meilleures ventes
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
                <th className="py-2">Produit</th>
                <th className="py-2">Quantité</th>
                <th className="py-2 text-right">CA</th>
              </tr>
            </thead>
            <tbody>
              {data.topProducts.map((p) => (
                <tr key={p.id} className="border-b border-slate-100">
                  <td className="py-2 text-slate-600">{p.name}</td>
                  <td className="py-2 text-slate-600">{p.quantity}</td>
                  <td className="py-2 text-right font-semibold text-navy">
                    {formatPrice(p.revenue)}
                  </td>
                </tr>
              ))}
              {data.topProducts.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-4 text-center text-slate-400">
                    Aucune vente enregistrée.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        <footer className="mt-10 border-t border-slate-200 pt-4 text-center text-xs text-slate-400">
          {settings.legalName} — {settings.phone} — {settings.email}
        </footer>
      </div>
    </div>
  );
}
