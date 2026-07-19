export const site = {
  name: "COMPUTING SERVICES",
  legalName: "COMPUTING SERVICES SARL",
  tagline: "La technologie au service de votre croissance",
  description:
    "Votre partenaire de confiance pour la transformation digitale et le développement de vos projets.",
  address: "57 Boulevard du 30 Juin, Gombe, Kinshasa - RDC",
  phone: "+243 814 863 000",
  email: "contact@computing-services.fr",
  website: "www.computing-services.fr",
  socials: {
    facebook: "#",
    linkedin: "#",
    instagram: "#",
    youtube: "#",
    tiktok: "#",
  },
};

export const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Informatique & IT", href: "/services/informatique-it" },
      { label: "Agence de Voyages", href: "/services/agence-de-voyages" },
      { label: "Import-Export", href: "/services/import-export" },
      { label: "Imprimerie", href: "/services/imprimerie" },
      { label: "Immobilier", href: "/services/immobilier" },
      { label: "Papeterie & Mobilier", href: "/services/papeterie-mobilier" },
      {
        label: "Conseil & Accompagnement",
        href: "/services/conseil-accompagnement",
      },
      { label: "Solutions Digitales", href: "/services/solutions-digitales" },
    ],
  },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Nos Réalisations", href: "/realisations" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "+100", label: "Projets réalisés" },
  { value: "+200", label: "Clients satisfaits" },
  { value: "+500", label: "Commandes livrées" },
  { value: "15", label: "Pays couverts" },
  { value: "24/7", label: "Support disponible" },
  { value: "8", label: "Domaines d'expertise" },
];
