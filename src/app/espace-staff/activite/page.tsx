import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listAuditActions, listAuditLogs } from "@/lib/audit";
import { DashHeader } from "@/components/dashboard/ui";
import { formatDateTime } from "@/lib/format";

const actionLabels: Record<string, string> = {
  "auth.login.success": "Connexion réussie",
  "auth.login.failure": "Échec de connexion",
  "auth.register": "Inscription",
  "auth.logout": "Déconnexion",
  "auth.rate_limited": "Limite de tentatives atteinte",
  "auth.token.refresh": "Rafraîchissement de session",
  "auth.token.reuse_detected": "Réutilisation de token détectée",
  "order.create": "Commande créée",
  "quote.create": "Devis créé",
  "product.create": "Produit créé",
  "product.update": "Produit modifié",
  "product.delete": "Produit supprimé",
  "order.status_update": "Statut de commande modifié",
  "quote.status_update": "Statut de devis modifié",
  "profile.update": "Profil mis à jour",
  "settings.update": "Paramètres du site modifiés",
  "delivery.create": "Livraison créée",
  "delivery.update": "Livraison mise à jour",
  "export.orders": "Export des commandes",
  "export.products": "Export des produits",
  "export.quotes": "Export des devis",
  "report.view": "Consultation du rapport",
};

function label(action: string): string {
  return actionLabels[action] ?? action;
}

function isSensitive(action: string): boolean {
  return (
    action === "auth.login.failure" ||
    action === "auth.rate_limited" ||
    action === "auth.token.reuse_detected"
  );
}

function buildHref(action: string | undefined, page: number): string {
  const params = new URLSearchParams();
  if (action) params.set("action", action);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/espace-staff/activite?${qs}` : "/espace-staff/activite";
}

export default async function ActivityLogPage({
  searchParams,
}: {
  searchParams: { action?: string; page?: string };
}) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") redirect("/espace-staff");

  const action = searchParams.action || undefined;
  const page = Number(searchParams.page) || 1;

  const [{ rows, total, page: current, pageCount }, actions] =
    await Promise.all([listAuditLogs({ action, page }), listAuditActions()]);

  return (
    <>
      <DashHeader
        title="Journal d'activité"
        subtitle={`${total} événement${total > 1 ? "s" : ""} enregistré${
          total > 1 ? "s" : ""
        }.`}
      />

      <form
        method="get"
        className="card mb-6 flex flex-wrap items-end gap-4 p-5"
      >
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium text-navy">Type d&apos;action</span>
          <select
            name="action"
            defaultValue={action ?? ""}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="">Toutes les actions</option>
            {actions.map((a) => (
              <option key={a} value={a}>
                {label(a)}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn-orange">
          Filtrer
        </button>
        {action ? (
          <Link
            href="/espace-staff/activite"
            className="text-sm text-slate-500 underline"
          >
            Réinitialiser
          </Link>
        ) : null}
      </form>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase text-slate-400">
              <th className="p-4">Date</th>
              <th className="p-4">Action</th>
              <th className="p-4">Utilisateur</th>
              <th className="p-4">IP</th>
              <th className="p-4">Détails</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-slate-50 align-top">
                <td className="whitespace-nowrap p-4 text-slate-500">
                  {formatDateTime(row.createdAt)}
                </td>
                <td className="p-4">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      isSensitive(row.action)
                        ? "bg-red-100 text-red-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {label(row.action)}
                  </span>
                </td>
                <td className="p-4">
                  {row.user ? (
                    <div>
                      <div className="font-medium text-navy">
                        {row.user.name}
                      </div>
                      <div className="text-xs text-slate-400">
                        {row.user.email}
                      </div>
                    </div>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
                <td className="whitespace-nowrap p-4 text-slate-500">
                  {row.ip || "—"}
                </td>
                <td className="max-w-xs p-4 text-xs text-slate-500">
                  {row.metadata ? (
                    <code className="break-words">{row.metadata}</code>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-slate-400">
                  Aucun événement.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {pageCount > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-slate-500">
            Page {current} / {pageCount}
          </span>
          <div className="flex gap-2">
            {current > 1 && (
              <Link
                href={buildHref(action, current - 1)}
                className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-50"
              >
                Précédent
              </Link>
            )}
            {current < pageCount && (
              <Link
                href={buildHref(action, current + 1)}
                className="rounded-lg border border-slate-200 px-4 py-2 hover:bg-slate-50"
              >
                Suivant
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
