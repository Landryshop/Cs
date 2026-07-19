import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function main() {
  console.log("🌱 Seeding database...");

  // Clean
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.message.deleteMany();
  await prisma.quote.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.project.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.article.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash("demo1234", 10);

  const client = await prisma.user.create({
    data: {
      name: "Jean-Pierre Mukendi",
      email: "client@demo.cs",
      phone: "+243 810 000 111",
      company: "Groupe Excellence",
      password,
      role: "CLIENT",
    },
  });

  await prisma.user.create({
    data: {
      name: "Sarah Kalala",
      email: "staff@demo.cs",
      phone: "+243 820 000 222",
      password,
      role: "STAFF",
    },
  });

  await prisma.user.create({
    data: {
      name: "Admin CS",
      email: "admin@demo.cs",
      password,
      role: "ADMIN",
    },
  });

  const categoriesData = [
    { name: "Ordinateurs & Portables", icon: "laptop" },
    { name: "Composants & Périphériques", icon: "cpu" },
    { name: "Réseaux & Sécurité", icon: "wifi" },
    { name: "Impression & Consommables", icon: "printer" },
    { name: "Logiciels & Licences", icon: "code" },
    { name: "Accessoires", icon: "mouse" },
  ];

  const categories = await Promise.all(
    categoriesData.map((c) =>
      prisma.category.create({
        data: { name: c.name, slug: slugify(c.name), icon: c.icon },
      })
    )
  );

  const cat = (name: string) => categories.find((c) => c.name === name)!.id;

  const products = [
    {
      name: "Ordinateur portable Dell Latitude 5540",
      price: 1250,
      stock: 12,
      brand: "Dell",
      category: "Ordinateurs & Portables",
      featured: true,
      description:
        'Ordinateur portable professionnel Intel Core i7, 16 Go RAM, 512 Go SSD, écran 15,6" Full HD. Idéal pour les professionnels exigeants.',
    },
    {
      name: "PC de bureau HP EliteDesk 800 G9",
      price: 980,
      stock: 8,
      brand: "HP",
      category: "Ordinateurs & Portables",
      featured: true,
      description:
        "Station de travail compacte et puissante, Intel Core i5, 16 Go RAM, 1 To SSD. Parfaite pour les entreprises.",
    },
    {
      name: 'MacBook Pro 14" M3',
      price: 2100,
      stock: 5,
      brand: "Apple",
      category: "Ordinateurs & Portables",
      featured: true,
      description:
        "Puce Apple M3, 18 Go de mémoire unifiée, 512 Go SSD. Performance et autonomie exceptionnelles.",
    },
    {
      name: 'Écran Dell UltraSharp 27" 4K',
      price: 520,
      stock: 15,
      brand: "Dell",
      category: "Composants & Périphériques",
      description:
        "Moniteur 27 pouces résolution 4K UHD, USB-C, couleurs précises pour créatifs et bureautique.",
    },
    {
      name: "Disque SSD Samsung 1 To NVMe",
      price: 110,
      stock: 40,
      brand: "Samsung",
      category: "Composants & Périphériques",
      featured: true,
      description:
        "SSD ultra-rapide interface PCIe NVMe, vitesses jusqu'à 7000 Mo/s. Boostez votre machine.",
    },
    {
      name: "Barrette mémoire Corsair 16 Go DDR4",
      price: 65,
      stock: 30,
      brand: "Corsair",
      category: "Composants & Périphériques",
      description:
        "Module RAM 16 Go DDR4 3200 MHz haute performance pour gaming et applications lourdes.",
    },
    {
      name: "Routeur Cisco RV340 VPN",
      price: 320,
      stock: 6,
      brand: "Cisco",
      category: "Réseaux & Sécurité",
      description:
        "Routeur VPN Gigabit double WAN pour PME, sécurité renforcée et connexions fiables.",
    },
    {
      name: "Switch TP-Link 24 ports Gigabit",
      price: 145,
      stock: 10,
      brand: "TP-Link",
      category: "Réseaux & Sécurité",
      description:
        "Commutateur 24 ports Gigabit non manageable, plug & play pour votre réseau d'entreprise.",
    },
    {
      name: "Pare-feu Fortinet FortiGate 40F",
      price: 650,
      stock: 4,
      brand: "Fortinet",
      category: "Réseaux & Sécurité",
      featured: true,
      description:
        "Solution de sécurité réseau nouvelle génération, protection avancée contre les menaces.",
    },
    {
      name: "Imprimante HP LaserJet Pro M404dn",
      price: 280,
      stock: 9,
      brand: "HP",
      category: "Impression & Consommables",
      description:
        "Imprimante laser monochrome recto-verso automatique, rapide et économique.",
    },
    {
      name: "Toner HP 26A noir authentique",
      price: 85,
      stock: 25,
      brand: "HP",
      category: "Impression & Consommables",
      description:
        "Cartouche de toner d'origine haute qualité pour impressions nettes et durables.",
    },
    {
      name: "Imprimante multifonction Canon i-SENSYS",
      price: 340,
      stock: 0,
      brand: "Canon",
      category: "Impression & Consommables",
      description:
        "Multifonction laser couleur : impression, copie, numérisation et fax pour le bureau.",
    },
    {
      name: "Microsoft 365 Business Standard (1 an)",
      price: 150,
      stock: 100,
      brand: "Microsoft",
      category: "Logiciels & Licences",
      featured: true,
      description:
        "Suite bureautique complète : Word, Excel, PowerPoint, Teams, 1 To OneDrive par utilisateur.",
    },
    {
      name: "Windows 11 Pro - Licence",
      price: 199,
      stock: 50,
      brand: "Microsoft",
      category: "Logiciels & Licences",
      description:
        "Licence authentique Windows 11 Professionnel pour un poste de travail sécurisé.",
    },
    {
      name: "Antivirus Bitdefender GravityZone (5 postes)",
      price: 120,
      stock: 35,
      brand: "Bitdefender",
      category: "Logiciels & Licences",
      description:
        "Protection professionnelle multi-appareils contre virus, ransomwares et menaces web.",
    },
    {
      name: "Clavier & souris sans fil Logitech MK540",
      price: 45,
      stock: 60,
      brand: "Logitech",
      category: "Accessoires",
      description:
        "Ensemble clavier-souris sans fil confortable et fiable, longue autonomie.",
    },
    {
      name: "Casque Jabra Evolve2 40",
      price: 130,
      stock: 18,
      brand: "Jabra",
      category: "Accessoires",
      description:
        "Casque professionnel USB avec réduction de bruit, idéal pour les appels et le télétravail.",
    },
    {
      name: "Onduleur APC Back-UPS 650VA",
      price: 95,
      stock: 14,
      brand: "APC",
      category: "Accessoires",
      description:
        "Onduleur de secours protégeant vos équipements contre les coupures et surtensions.",
    },
  ];

  for (const p of products) {
    await prisma.product.create({
      data: {
        name: p.name,
        slug: slugify(p.name),
        description: p.description,
        price: p.price,
        stock: p.stock,
        brand: p.brand,
        featured: p.featured ?? false,
        categoryId: cat(p.category),
      },
    });
  }

  // A sample order for the demo client
  const someProducts = await prisma.product.findMany({ take: 2 });
  await prisma.order.create({
    data: {
      reference: "CMD-DEMO001",
      userId: client.id,
      status: "CONFIRMED",
      total: someProducts.reduce((s, p) => s + p.price, 0),
      items: {
        create: someProducts.map((p) => ({
          productId: p.id,
          quantity: 1,
          unitPrice: p.price,
        })),
      },
      delivery: {
        create: {
          type: "HOME",
          status: "IN_TRANSIT",
          recipientName: client.name,
          address: "57 Boulevard du 30 Juin, Gombe",
          city: "Kinshasa",
          phone: client.phone,
          carrier: "CS Express",
          trackingNumber: "CSX-DEMO-0001",
          events: {
            create: [
              { status: "PENDING", note: "Commande reçue." },
              { status: "PREPARING", note: "Préparation du colis." },
              {
                status: "SHIPPED",
                note: "Colis remis au transporteur.",
                location: "Entrepôt Kinshasa",
              },
              {
                status: "IN_TRANSIT",
                note: "Colis en cours d'acheminement.",
                location: "Kinshasa",
              },
            ],
          },
        },
      },
    },
  });

  await prisma.quote.create({
    data: {
      reference: "DEV-DEMO001",
      name: client.name,
      email: client.email,
      phone: client.phone,
      service: "Solutions Digitales",
      details:
        "Nous souhaitons développer une application mobile de gestion pour notre équipe terrain.",
      budget: "5 000 - 10 000 USD",
      status: "IN_REVIEW",
      userId: client.id,
    },
  });

  await prisma.message.createMany({
    data: [
      {
        userId: client.id,
        subject: "Question sur ma commande",
        body: "Bonjour, quand ma commande CMD-DEMO001 sera-t-elle livrée ?",
        fromStaff: false,
      },
      {
        userId: client.id,
        subject: "Re: Question sur ma commande",
        body: "Bonjour, votre commande est confirmée et sera livrée sous 48h. Merci !",
        fromStaff: true,
      },
    ],
  });

  const projects = [
    {
      title: "Plateforme E-commerce",
      category: "Solution complète",
      summary:
        "Développement d'une boutique en ligne complète avec paiement intégré et gestion de stock.",
    },
    {
      title: "Application Mobile",
      category: "Gestion des interventions",
      summary:
        "Application mobile de suivi des interventions terrain pour une équipe technique.",
    },
    {
      title: "ERP sur mesure",
      category: "Solution de gestion intégrée",
      summary:
        "Mise en place d'un ERP personnalisé pour la gestion globale d'une entreprise.",
    },
    {
      title: "Site Web Institutionnel",
      category: "Organisation internationale",
      summary:
        "Refonte complète du site web d'une organisation internationale.",
    },
    {
      title: "Infrastructure Réseau",
      category: "Déploiement & sécurité",
      summary:
        "Déploiement d'une infrastructure réseau sécurisée pour un siège d'entreprise.",
    },
    {
      title: "Migration Cloud",
      category: "Cloud & infogérance",
      summary:
        "Migration des services d'une PME vers le cloud avec supervision continue.",
    },
  ];
  for (const p of projects) await prisma.project.create({ data: p });

  const testimonials = [
    {
      name: "Jean-Pierre M.",
      role: "Directeur Général, Groupe Excellence",
      content:
        "Grâce à COMPUTING SERVICES SARL, nous avons digitalisé l'ensemble de nos processus et gagné en efficacité. Une équipe professionnelle, réactive et à l'écoute.",
      rating: 5,
    },
    {
      name: "Marie K.",
      role: "Responsable IT, Banque Horizon",
      content:
        "Un partenaire fiable pour tous nos besoins informatiques. Les délais sont respectés et la qualité est au rendez-vous.",
      rating: 5,
    },
    {
      name: "Patrick L.",
      role: "Gérant, Import Global SARL",
      content:
        "Leur service import-export nous a fait gagner un temps précieux. Je recommande vivement leurs prestations.",
      rating: 5,
    },
    {
      name: "Grace T.",
      role: "Directrice, ONG Avenir",
      content:
        "De la conception à la livraison, un accompagnement de A à Z remarquable. Merci pour votre professionnalisme.",
      rating: 5,
    },
  ];
  for (const t of testimonials) await prisma.testimonial.create({ data: t });

  const articles = [
    {
      title: "5 raisons de digitaliser votre entreprise en 2025",
      excerpt:
        "La transformation digitale n'est plus une option. Découvrez pourquoi il est urgent de franchir le pas.",
      content:
        "La transformation digitale est devenue un impératif stratégique pour toutes les entreprises, quelle que soit leur taille.\n\nAutomatiser vos processus vous permet de gagner en productivité et de réduire les erreurs. Vos équipes se concentrent sur les tâches à forte valeur ajoutée.\n\nUne présence digitale forte améliore votre visibilité et votre relation client. Enfin, la donnée devient un véritable levier de décision.\n\nChez COMPUTING SERVICES, nous vous accompagnons à chaque étape de cette transformation.",
    },
    {
      title: "Cybersécurité : les bonnes pratiques essentielles",
      excerpt:
        "Protégez votre entreprise contre les menaces croissantes avec ces recommandations simples et efficaces.",
      content:
        "Les cyberattaques se multiplient et touchent désormais toutes les organisations.\n\nMettez à jour régulièrement vos systèmes, utilisez des mots de passe forts et activez l'authentification à deux facteurs.\n\nFormez vos collaborateurs à reconnaître les tentatives de phishing. Sauvegardez vos données de manière régulière et sécurisée.\n\nNos experts en cybersécurité réalisent des audits complets pour identifier et corriger vos vulnérabilités.",
    },
    {
      title: "Comment bien choisir son matériel informatique",
      excerpt:
        "Ordinateurs, réseaux, périphériques : nos conseils pour investir intelligemment.",
      content:
        "Choisir le bon matériel informatique est essentiel pour la performance de votre entreprise.\n\nDéfinissez d'abord vos besoins réels : usage bureautique, création, calcul intensif. Privilégiez la fiabilité et le support après-vente.\n\nPensez à l'évolutivité de vos équipements pour accompagner votre croissance.\n\nNotre catalogue propose une sélection de matériel professionnel des plus grandes marques, avec conseil et garantie inclus.",
    },
  ];
  for (const a of articles)
    await prisma.article.create({ data: { ...a, slug: slugify(a.title) } });

  console.log("✅ Seed terminé.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
