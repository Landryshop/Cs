"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  FiLogOut,
  FiMenu,
  FiX,
  FiHome,
  FiGrid,
  FiShoppingBag,
  FiFileText,
  FiCreditCard,
  FiMessageSquare,
  FiUser,
  FiBox,
  FiUsers,
  FiActivity,
  FiSettings,
  FiTruck,
  FiBarChart2,
  FiDownload,
} from "react-icons/fi";
import type { IconType } from "react-icons";
import { Logo } from "@/components/logo";

const iconMap: Record<string, IconType> = {
  grid: FiGrid,
  bag: FiShoppingBag,
  file: FiFileText,
  card: FiCreditCard,
  message: FiMessageSquare,
  user: FiUser,
  box: FiBox,
  users: FiUsers,
  activity: FiActivity,
  settings: FiSettings,
  truck: FiTruck,
  chart: FiBarChart2,
  download: FiDownload,
};

export type NavItem = {
  label: string;
  href: string;
  icon: keyof typeof iconMap;
};

export function DashboardSidebar({
  items,
  user,
  accent,
}: {
  items: NavItem[];
  user: { name: string; email: string; role: string };
  accent: "blue" | "orange";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const accentBg = accent === "orange" ? "bg-brand-orange" : "bg-brand-blue";

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  const nav = (
    <nav className="flex h-full flex-col">
      <div className="border-b border-white/10 p-5">
        <Logo variant="light" />
      </div>
      <div className="flex items-center gap-3 border-b border-white/10 p-5">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-full ${accentBg} font-heading font-bold text-white`}
        >
          {user.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-bold text-white">
            {user.name}
          </p>
          <p className="truncate text-xs text-slate-400">{user.email}</p>
        </div>
      </div>
      <ul className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map(({ label, href, icon }) => {
          const Icon = iconMap[icon];
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                  active
                    ? `${accentBg} font-semibold text-white`
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                <Icon /> {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="space-y-1 border-t border-white/10 p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/10"
        >
          <FiHome /> Retour au site
        </Link>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/10"
        >
          <FiLogOut /> Déconnexion
        </button>
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white p-4 lg:hidden">
        <Logo />
        <button
          onClick={() => setOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200"
          aria-label="Ouvrir le menu"
        >
          <FiMenu />
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 bg-navy-950 lg:block">{nav}</aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 bg-navy-950">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 text-white"
              aria-label="Fermer"
            >
              <FiX />
            </button>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}
