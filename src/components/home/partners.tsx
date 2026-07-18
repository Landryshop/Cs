const partners = [
  "Microsoft",
  "aws",
  "DELL",
  "cisco",
  "Google Cloud",
  "Fortinet",
  "vmware",
  "Lenovo",
];

export function Partners() {
  return (
    <section className="bg-white py-12">
      <div className="container-cs">
        <p className="text-center font-heading text-sm font-bold uppercase tracking-wide text-brand-orange">
          Nos partenaires technologiques
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((p) => (
            <span
              key={p}
              className="font-heading text-xl font-bold text-slate-400 grayscale transition hover:text-navy hover:grayscale-0"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
