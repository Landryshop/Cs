import type { IconType } from "react-icons";

export function DashHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-navy">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  icon: Icon,
  label,
  value,
  accent = "orange",
}: {
  icon: IconType;
  label: string;
  value: string | number;
  accent?: "orange" | "blue" | "green";
}) {
  const colors = {
    orange: "bg-brand-orange/10 text-brand-orange",
    blue: "bg-brand-blue/10 text-brand-blue",
    green: "bg-green-100 text-green-600",
  };
  return (
    <div className="card flex items-center gap-4 p-5">
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[accent]}`}
      >
        <Icon className="text-xl" />
      </span>
      <div>
        <div className="font-heading text-2xl font-extrabold text-navy">
          {value}
        </div>
        <div className="text-sm text-slate-500">{label}</div>
      </div>
    </div>
  );
}

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700",
  CONFIRMED: "bg-blue-100 text-blue-700",
  SHIPPED: "bg-indigo-100 text-indigo-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
  NEW: "bg-amber-100 text-amber-700",
  IN_REVIEW: "bg-blue-100 text-blue-700",
  SENT: "bg-indigo-100 text-indigo-700",
  ACCEPTED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
  PREPARING: "bg-blue-100 text-blue-700",
  IN_TRANSIT: "bg-indigo-100 text-indigo-700",
  OUT_FOR_DELIVERY: "bg-cyan-100 text-cyan-700",
  AVAILABLE_ONLINE: "bg-teal-100 text-teal-700",
};

const statusLabels: Record<string, string> = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  SHIPPED: "Expédiée",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
  NEW: "Nouvelle",
  IN_REVIEW: "En étude",
  SENT: "Envoyé",
  ACCEPTED: "Accepté",
  REJECTED: "Refusé",
  PREPARING: "En préparation",
  IN_TRANSIT: "En transit",
  OUT_FOR_DELIVERY: "En cours de livraison",
  AVAILABLE_ONLINE: "Disponible en ligne",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        statusStyles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {statusLabels[status] || status}
    </span>
  );
}
