import Link from "next/link";
import { FiMapPin, FiPhone, FiMail, FiGlobe, FiSend } from "react-icons/fi";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { Logo } from "./logo";
import { navLinks } from "@/lib/site";
import type { SiteSettings } from "@/lib/settings";

const services = navLinks.find((l) => l.label === "Services")?.children ?? [];

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-navy-950 text-slate-300">
      {/* CTA band */}
      <div className="bg-brand-orange">
        <div className="container-cs flex flex-col items-center justify-between gap-6 py-8 lg:flex-row">
          <div>
            <h3 className="font-heading text-2xl font-extrabold text-white">
              VOUS AVEZ UN PROJET ?
            </h3>
            <p className="font-heading text-2xl font-extrabold text-navy">
              PARLONS-EN DÈS MAINTENANT !
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-white/90">
            <span>Réponse rapide sous 24h</span>
            <span>Devis gratuit et personnalisé</span>
            <span>Accompagnement de A à Z</span>
          </div>
          <a
            href={`tel:${settings.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-3 rounded-lg bg-navy px-6 py-3 text-white"
          >
            <FiPhone className="text-2xl" />
            <span>
              <span className="block font-heading text-lg font-bold">
                {settings.phone}
              </span>
              <span className="text-xs">CONTACTEZ-NOUS</span>
            </span>
          </a>
        </div>
      </div>

      <div className="container-cs grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo
            variant="light"
            logoUrl={settings.logoUrl}
            name={settings.name}
          />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {settings.description} Ensemble, construisons un avenir durable et
            prospère.
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { icon: FaFacebookF, href: settings.socials.facebook },
              { icon: FaLinkedinIn, href: settings.socials.linkedin },
              { icon: FaInstagram, href: settings.socials.instagram },
              { icon: FaYoutube, href: settings.socials.youtube },
              { icon: FaTiktok, href: settings.socials.tiktok },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition hover:bg-brand-orange"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 font-heading text-sm font-bold uppercase tracking-wide text-white">
            Liens rapides
          </h4>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-brand-orange">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 font-heading text-sm font-bold uppercase tracking-wide text-white">
            Nos services
          </h4>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:text-brand-orange">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 font-heading text-sm font-bold uppercase tracking-wide text-white">
            Contactez-nous
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <FiMapPin className="mt-0.5 shrink-0 text-brand-orange" />{" "}
              {settings.address}
            </li>
            <li className="flex gap-2">
              <FiPhone className="mt-0.5 shrink-0 text-brand-orange" />{" "}
              {settings.phone}
            </li>
            <li className="flex gap-2">
              <FiMail className="mt-0.5 shrink-0 text-brand-orange" />{" "}
              {settings.email}
            </li>
            <li className="flex gap-2">
              <FiGlobe className="mt-0.5 shrink-0 text-brand-orange" />{" "}
              {settings.website}
            </li>
          </ul>
          <h4 className="mb-3 mt-6 font-heading text-sm font-bold uppercase tracking-wide text-white">
            Newsletter
          </h4>
          <form className="flex overflow-hidden rounded-md bg-white/10">
            <input
              type="email"
              placeholder="Votre email"
              className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
            <button
              className="flex items-center bg-brand-orange px-3 text-white"
              aria-label="S'abonner"
            >
              <FiSend />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-cs flex flex-col items-center justify-between gap-3 py-5 text-xs text-slate-400 md:flex-row">
          <span>
            © {new Date().getFullYear()} {settings.legalName} - Tous droits
            réservés.
          </span>
          <div className="flex gap-5">
            <Link href="/mentions-legales" className="hover:text-brand-orange">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-brand-orange">
              Politique de confidentialité
            </Link>
            <Link href="/cgu" className="hover:text-brand-orange">
              Conditions générales d&apos;utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
