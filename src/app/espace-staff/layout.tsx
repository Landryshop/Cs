import { redirect } from "next/navigation";
import { DashboardSidebar, type NavItem } from "@/components/dashboard/sidebar";
import { getSession } from "@/lib/auth";

const items: NavItem[] = [
  { label: "Tableau de bord", href: "/espace-staff", icon: "grid" },
  { label: "Analytique", href: "/espace-staff/analytique", icon: "chart" },
  {
    label: "Exports & rapports",
    href: "/espace-staff/exports",
    icon: "download",
  },
  { label: "Gestion de stock", href: "/espace-staff/produits", icon: "box" },
  { label: "Commandes", href: "/espace-staff/commandes", icon: "bag" },
  { label: "Livraisons", href: "/espace-staff/livraisons", icon: "truck" },
  { label: "Devis", href: "/espace-staff/devis", icon: "file" },
  { label: "Clients", href: "/espace-staff/clients", icon: "users" },
  { label: "Messages", href: "/espace-staff/messages", icon: "message" },
];

const adminItems: NavItem[] = [
  {
    label: "Paramètres du site",
    href: "/espace-staff/parametres",
    icon: "settings",
  },
  {
    label: "Journal d'activité",
    href: "/espace-staff/activite",
    icon: "activity",
  },
];

export default async function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/connexion?espace=staff");
  if (session.role === "CLIENT") redirect("/espace-client");

  const navItems = session.role === "ADMIN" ? [...items, ...adminItems] : items;

  return (
    <div className="flex min-h-screen flex-col bg-navy-50/40 lg:flex-row">
      <DashboardSidebar items={navItems} user={session} accent="orange" />
      <div className="flex-1 overflow-x-hidden p-5 lg:p-8">{children}</div>
    </div>
  );
}
