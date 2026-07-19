import { redirect } from "next/navigation";
import { DashboardSidebar, type NavItem } from "@/components/dashboard/sidebar";
import { getSession } from "@/lib/auth";

const items: NavItem[] = [
  { label: "Tableau de bord", href: "/espace-client", icon: "grid" },
  { label: "Mes commandes", href: "/espace-client/commandes", icon: "bag" },
  { label: "Mes livraisons", href: "/espace-client/livraisons", icon: "truck" },
  { label: "Mes devis", href: "/espace-client/devis", icon: "file" },
  { label: "Mes factures", href: "/espace-client/factures", icon: "card" },
  { label: "Messagerie", href: "/espace-client/messagerie", icon: "message" },
  { label: "Mon profil", href: "/espace-client/profil", icon: "user" },
];

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/connexion?espace=client");

  return (
    <div className="flex min-h-screen flex-col bg-navy-50/40 lg:flex-row">
      <DashboardSidebar items={items} user={session} accent="blue" />
      <div className="flex-1 overflow-x-hidden p-5 lg:p-8">{children}</div>
    </div>
  );
}
