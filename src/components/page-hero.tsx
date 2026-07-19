import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

export function PageHero({
  title,
  subtitle,
  breadcrumb,
}: {
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/hero-building.svg')" }}
      />
      <div className="relative container-cs py-14">
        <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-slate-300">{subtitle}</p>
        )}
        <nav className="mt-4 flex items-center gap-1 text-sm text-slate-400">
          <Link href="/" className="hover:text-brand-orange">
            Accueil
          </Link>
          {breadcrumb?.map((b) => (
            <span key={b.label} className="flex items-center gap-1">
              <FiChevronRight className="text-xs" />
              {b.href ? (
                <Link href={b.href} className="hover:text-brand-orange">
                  {b.label}
                </Link>
              ) : (
                <span className="text-brand-orange">{b.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
