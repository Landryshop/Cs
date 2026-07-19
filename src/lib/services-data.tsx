import type { IconType } from "react-icons";
import {
  FiMonitor,
  FiTruck,
  FiPrinter,
  FiHome,
  FiUsers,
  FiCpu,
} from "react-icons/fi";
import { FaPlaneDeparture, FaChair } from "react-icons/fa";

export type ServiceItem = {
  slug: string;
  title: string;
  icon: IconType;
  short: string;
  description: string;
  features: string[];
};

export const services: ServiceItem[] = [
  {
    slug: "informatique-it",
    title: "Informatique & IT",
    icon: FiMonitor,
    short:
      "Développement web, ERP, CRM, cybersécurité, réseaux, cloud & infogérance.",
    description:
      "Nous concevons et déployons des solutions informatiques sur mesure pour digitaliser et sécuriser votre organisation, du poste de travail au cloud.",
    features: [
      "Développement web & applications métier",
      "Déploiement d'ERP & CRM",
      "Cybersécurité & audit",
      "Réseaux, cloud & infogérance",
    ],
  },
  {
    slug: "agence-de-voyages",
    title: "Agence de Voyages",
    icon: FaPlaneDeparture,
    short: "Billets, visas, séjours, assistance voyage et accompagnement.",
    description:
      "Une agence complète pour organiser vos déplacements professionnels et personnels en toute sérénité, partout dans le monde.",
    features: [
      "Billetterie nationale & internationale",
      "Assistance visa & documents",
      "Séjours & réservations hôtelières",
      "Accompagnement voyageur 24/7",
    ],
  },
  {
    slug: "import-export",
    title: "Import-Export",
    icon: FiTruck,
    short: "Sourcing, achats internationaux, logistique et dédouanement.",
    description:
      "Nous gérons votre chaîne d'approvisionnement internationale, du sourcing fournisseur jusqu'à la livraison dédouanée.",
    features: [
      "Sourcing & achats internationaux",
      "Transport & logistique",
      "Dédouanement & conformité",
      "Suivi des expéditions",
    ],
  },
  {
    slug: "imprimerie",
    title: "Imprimerie",
    icon: FiPrinter,
    short: "Impressions professionnelles tous formats et supports.",
    description:
      "Un service d'impression professionnelle de haute qualité pour tous vos supports de communication et documents.",
    features: [
      "Cartes de visite & flyers",
      "Banderoles & signalétique",
      "Documents & reliures",
      "Objets publicitaires",
    ],
  },
  {
    slug: "immobilier",
    title: "Immobilier",
    icon: FiHome,
    short:
      "Terrains, maisons, appartements, bureaux, vente, achat et investissements.",
    description:
      "Nous vous accompagnons dans tous vos projets immobiliers, de l'acquisition à la gestion locative et l'investissement.",
    features: [
      "Vente & achat de biens",
      "Location & gestion locative",
      "Terrains & bureaux",
      "Conseil en investissement",
    ],
  },
  {
    slug: "papeterie-mobilier",
    title: "Papeterie & Mobilier",
    icon: FaChair,
    short: "Fournitures de bureau, mobilier et équipements professionnels.",
    description:
      "Équipez vos espaces de travail avec notre gamme complète de fournitures, mobilier et équipements professionnels.",
    features: [
      "Fournitures de bureau",
      "Mobilier professionnel",
      "Équipements & consommables",
      "Aménagement d'espaces",
    ],
  },
  {
    slug: "conseil-accompagnement",
    title: "Conseil & Accompagnement",
    icon: FiUsers,
    short: "Stratégie, formation, finance, business plan et accompagnement.",
    description:
      "Un accompagnement stratégique pour structurer, financer et faire croître votre activité durablement.",
    features: [
      "Stratégie & business plan",
      "Formation & coaching",
      "Conseil financier",
      "Accompagnement à la croissance",
    ],
  },
  {
    slug: "solutions-digitales",
    title: "Solutions Digitales",
    icon: FiCpu,
    short:
      "Applications mobiles, e-commerce, marketing digital & intelligence artificielle.",
    description:
      "Nous créons des expériences digitales innovantes qui accélèrent votre transformation et votre visibilité.",
    features: [
      "Applications mobiles",
      "Boutiques e-commerce",
      "Marketing digital & SEO",
      "Intelligence artificielle",
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
