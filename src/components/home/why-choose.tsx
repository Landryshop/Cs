import {
  FiAward,
  FiShield,
  FiZap,
  FiTrendingUp,
  FiHeart,
} from "react-icons/fi";

const reasons = [
  {
    icon: FiAward,
    title: "Expertise reconnue",
    text: "Une équipe d'experts qualifiés et expérimentés.",
  },
  {
    icon: FiShield,
    title: "Qualité garantie",
    text: "Des services de haute qualité et conformes aux standards.",
  },
  {
    icon: FiZap,
    title: "Réactivité & Disponibilité",
    text: "Une équipe disponible 24h/7j pour vous accompagner.",
  },
  {
    icon: FiTrendingUp,
    title: "Solutions innovantes",
    text: "Des technologies modernes pour des résultats performants.",
  },
  {
    icon: FiHeart,
    title: "Transparence & Confiance",
    text: "Des relations basées sur l'éthique, la transparence et la confiance.",
  },
];

export function WhyChoose() {
  return (
    <section className="bg-white py-16">
      <div className="container-cs">
        <h2 className="section-title">
          POURQUOI <span className="text-brand-orange">NOUS CHOISIR ?</span>
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col items-start gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-950 text-2xl text-brand-orange">
                <Icon />
              </span>
              <h3 className="font-heading text-sm font-bold text-navy">
                {title}
              </h3>
              <p className="text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
