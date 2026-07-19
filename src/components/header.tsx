"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  FiChevronDown,
  FiMapPin,
  FiPhone,
  FiMail,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiUser,
  FiArrowRight,
} from "react-icons/fi";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { Logo } from "./logo";
import { navLinks } from "@/lib/site";
import type { SiteSettings } from "@/lib/settings";
import { useCart } from "./cart-context";
import type { SessionPayload } from "@/lib/auth";

export function Header({
  session,
  settings,
}: {
  session: SessionPayload | null;
  settings: SiteSettings;
}) {
  const pathname = usePathname();
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const accountHref =
    session?.role === "CLIENT"
      ? "/espace-client"
      : session
        ? "/espace-staff"
        : "/connexion";

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="hidden bg-navy-950 text-slate-200 lg:block">
        <div className="container-cs flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <FiMapPin className="text-brand-orange" /> {settings.address}
            </span>
            <span className="flex items-center gap-1.5">
              <FiPhone className="text-brand-orange" /> {settings.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <FiMail className="text-brand-orange" /> {settings.email}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a
              href={settings.socials.facebook}
              aria-label="Facebook"
              className="hover:text-brand-orange"
            >
              <FaFacebookF />
            </a>
            <a
              href={settings.socials.linkedin}
              aria-label="LinkedIn"
              className="hover:text-brand-orange"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={settings.socials.instagram}
              aria-label="Instagram"
              className="hover:text-brand-orange"
            >
              <FaInstagram />
            </a>
            <a
              href={settings.socials.youtube}
              aria-label="YouTube"
              className="hover:text-brand-orange"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="container-cs flex h-20 items-center justify-between gap-4">
          <Logo logoUrl={settings.logoUrl} name={settings.name} />

          <nav className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href} className="group relative">
                  <button className="flex items-center gap-1 rounded px-3 py-2 font-heading text-sm font-medium text-navy hover:text-brand-orange">
                    {link.label}
                    <FiChevronDown className="text-xs transition group-hover:rotate-180" />
                  </button>
                  <div className="invisible absolute left-0 top-full w-64 translate-y-2 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-navy-50 hover:text-brand-orange"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded px-3 py-2 font-heading text-sm font-medium hover:text-brand-orange ${
                    pathname === link.href ? "text-brand-orange" : "text-navy"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/panier"
              className="relative flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-navy hover:border-brand-orange hover:text-brand-orange"
              aria-label="Panier"
            >
              <FiShoppingCart />
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-orange px-1 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>
            <Link
              href={accountHref}
              className="hidden h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-navy hover:border-brand-orange hover:text-brand-orange sm:flex"
              aria-label="Mon espace"
            >
              <FiUser />
            </Link>
            <Link href="/devis" className="btn-orange hidden md:inline-flex">
              DEMANDER UN DEVIS <FiArrowRight />
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-navy xl:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-b border-slate-100 bg-white xl:hidden">
          <nav className="container-cs flex flex-col py-3">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.href}>
                  <button
                    onClick={() => setServicesOpen((v) => !v)}
                    className="flex w-full items-center justify-between py-2 font-heading text-sm font-medium text-navy"
                  >
                    {link.label}
                    <FiChevronDown
                      className={`transition ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {servicesOpen && (
                    <div className="ml-3 flex flex-col border-l border-slate-100 pl-3">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="py-2 text-sm text-slate-600 hover:text-brand-orange"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 font-heading text-sm font-medium text-navy hover:text-brand-orange"
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="/devis"
              onClick={() => setMobileOpen(false)}
              className="btn-orange mt-3"
            >
              DEMANDER UN DEVIS <FiArrowRight />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
