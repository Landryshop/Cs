# COMPUTING SERVICES SARL — Plateforme web fullstack

Site vitrine et plateforme commerciale de **COMPUTING SERVICES SARL** : boutique de
matériels et services informatiques, espace client, espace staff et gestion de stock.

> _La technologie au service de votre croissance._

## Fonctionnalités

- **Site vitrine** fidèle à la charte graphique (accueil, à propos, services, réalisations, actualités, contact).
- **8 domaines d'expertise** : Informatique & IT, Agence de Voyages, Import-Export, Imprimerie, Immobilier, Papeterie & Mobilier, Conseil & Accompagnement, Solutions Digitales.
- **Boutique / Catalogue** : produits, filtres par catégorie, recherche, tri, panier et commande.
- **Demande de devis** en ligne et formulaire de contact.
- **Espace Clients** : tableau de bord, suivi des commandes, devis, factures, messagerie, profil.
- **Espace Staff** : tableau de bord, **gestion de stock complète (CRUD produits)**, gestion des commandes et devis, liste des clients, messagerie.
- **Authentification** par sessions JWT sécurisées (cookies httpOnly), rôles `CLIENT` / `STAFF` / `ADMIN`.

## Stack technique

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Prisma ORM](https://www.prisma.io/) + PostgreSQL
- Auth maison (JWT via `jose`, hash `bcryptjs`)
- Icônes `react-icons`

## Démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer l'environnement (renseigner DATABASE_URL PostgreSQL)
cp .env.example .env

# Astuce : PostgreSQL local via Docker
# docker run -d --name cs-pg -e POSTGRES_USER=cs -e POSTGRES_PASSWORD=cs \
#   -e POSTGRES_DB=cs -p 5432:5432 postgres:16

# 3. Créer la base et appliquer les migrations
npx prisma migrate deploy   # ou: npx prisma migrate dev

# 4. Remplir la base avec des données de démonstration
npm run db:seed

# 5. Lancer le serveur de développement
npm run dev
```

Le site est disponible sur http://localhost:3000

## Comptes de démonstration

| Rôle   | Email          | Mot de passe |
| ------ | -------------- | ------------ |
| Client | client@demo.cs | demo1234     |
| Staff  | staff@demo.cs  | demo1234     |
| Admin  | admin@demo.cs  | demo1234     |

## Scripts

| Commande           | Description                               |
| ------------------ | ----------------------------------------- |
| `npm run dev`      | Serveur de développement                  |
| `npm run build`    | Build de production                       |
| `npm run start`    | Serveur de production                     |
| `npm run lint`     | Analyse ESLint                            |
| `npm run db:seed`  | Insère les données de démonstration       |
| `npm run db:reset` | Réinitialise la base puis relance le seed |

## Structure

```
src/
  app/
    (site)/          # Pages publiques (header + footer)
    espace-client/   # Espace client protégé
    espace-staff/    # Espace staff protégé
    api/             # Routes API (auth, orders, quotes, contact, staff...)
  components/        # Composants UI (header, footer, home, dashboard...)
  lib/               # prisma, auth/session, données services, utils
prisma/
  schema.prisma      # Modèle de données
  seed.ts            # Données de démonstration
```
