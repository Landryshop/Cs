import {
  FiDollarSign,
  FiShoppingBag,
  FiTrendingUp,
  FiFileText,
  FiUsers,
  FiArchive,
} from "react-icons/fi";
import { getAnalytics } from "@/lib/analytics";
import { DashHeader, StatCard } from "@/components/dashboard/ui";
import { BarChart, BreakdownBars } from "@/components/dashboard/charts";
import { formatPrice } from "@/lib/format";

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

export default async function AnalyticsPage() {
  const data = await getAnalytics(12);

  return (
    <>
      <DashHeader
        title="Tableau de bord analytique"
        subtitle="Indicateurs clés de performance sur les 12 derniers mois."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={FiDollarSign}
          label="Chiffre d'affaires"
          value={formatPrice(data.totalRevenue)}
          accent="green"
        />
        <StatCard
          icon={FiShoppingBag}
          label="Commandes"
          value={data.orderCount}
          accent="blue"
        />
        <StatCard
          icon={FiTrendingUp}
          label="Panier moyen"
          value={formatPrice(data.averageOrderValue)}
          accent="orange"
        />
        <StatCard
          icon={FiFileText}
          label="Taux de conversion devis"
          value={`${data.conversionRate.toFixed(1)} %`}
          accent="orange"
        />
        <StatCard
          icon={FiUsers}
          label="Clients"
          value={data.clientCount}
          accent="blue"
        />
        <StatCard
          icon={FiArchive}
          label="Valeur du stock"
          value={formatPrice(data.stockValue)}
          accent="green"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="card p-6">
          <h2 className="mb-1 font-heading text-lg font-bold text-navy">
            Chiffre d&apos;affaires mensuel
          </h2>
          <p className="mb-6 text-sm text-slate-500">
            Revenu réalisé (commandes hors annulées).
          </p>
          <BarChart
            data={data.monthly.map((m) => ({
              label: m.label,
              value: m.revenue,
              hint: `${formatPrice(m.revenue)} · ${m.orders} cmd`,
            }))}
            format="price"
          />
        </div>

        <div className="card p-6">
          <h2 className="mb-1 font-heading text-lg font-bold text-navy">
            Volume de commandes
          </h2>
          <p className="mb-6 text-sm text-slate-500">
            Nombre de commandes par mois.
          </p>
          <BarChart
            data={data.monthly.map((m) => ({
              label: m.label,
              value: m.orders,
            }))}
          />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card p-6">
          <h2 className="mb-4 font-heading text-lg font-bold text-navy">
            Commandes par statut
          </h2>
          <BreakdownBars
            items={data.ordersByStatus.map((s) => ({
              label: orderStatusLabels[s.status] ?? s.status,
              value: s.count,
              color: "bg-brand-blue",
            }))}
          />
        </div>

        <div className="card p-6">
          <h2 className="mb-4 font-heading text-lg font-bold text-navy">
            Devis par statut
          </h2>
          <BreakdownBars
            items={data.quotesByStatus.map((s) => ({
              label: quoteStatusLabels[s.status] ?? s.status,
              value: s.count,
              color: "bg-brand-orange",
            }))}
          />
        </div>

        <div className="card p-6">
          <h2 className="mb-4 font-heading text-lg font-bold text-navy">
            Meilleures ventes
          </h2>
          {data.topProducts.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">
              Aucune vente enregistrée.
            </p>
          ) : (
            <ul className="space-y-3">
              {data.topProducts.map((p, i) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-50 text-xs font-bold text-navy">
                      {i + 1}
                    </span>
                    <span className="truncate font-medium text-navy">
                      {p.name}
                    </span>
                  </span>
                  <span className="whitespace-nowrap text-right">
                    <span className="font-semibold text-navy">
                      {formatPrice(p.revenue)}
                    </span>
                    <span className="ml-1 text-xs text-slate-400">
                      ({p.quantity})
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <MiniStat label="Unités en stock" value={data.stockUnits} />
        <MiniStat label="Références en rupture" value={data.outOfStockCount} />
        <MiniStat label="Stocks faibles" value={data.lowStockCount} />
        <MiniStat label="Devis acceptés" value={data.acceptedQuotes} />
      </div>
    </>
  );
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="card p-4 text-center">
      <div className="font-heading text-xl font-extrabold text-navy">
        {value.toLocaleString("fr-FR")}
      </div>
      <div className="mt-1 text-xs text-slate-500">{label}</div>
    </div>
  );
}
