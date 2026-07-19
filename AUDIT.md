# Rapport d'audit — COMPUTING SERVICES SARL

_Phase 1 (audit uniquement, aucune modification appliquée)._

## 0. Remarque préalable sur le dépôt

- Le dépôt indiqué dans le prompt, `https://github.com/Landryshop/COMPUTING.git`, est **vide** (aucun commit, aucune branche).
- Le code réel de la plateforme se trouve dans **`https://github.com/Landryshop/Cs`** (PR #1 « feat: plateforme web fullstack COMPUTING SERVICES SARL »).
- **Cet audit porte sur `Landryshop/Cs`.** Merci de confirmer où doivent aller les futures évolutions (voir question en fin de rapport).

## 1. Vue d'ensemble de l'architecture

- **Stack** : Next.js 14 (App Router) + TypeScript strict, Tailwind CSS, Prisma ORM + **SQLite**, auth maison (JWT `jose`, `bcryptjs`), `react-icons`.
- **Organisation** globalement saine et lisible :
  - `src/app/(site)` — pages publiques (vitrine, catalogue, devis, contact, connexion/inscription).
  - `src/app/espace-client` / `espace-staff` — espaces protégés.
  - `src/app/api` — routes API (auth, orders, quotes, contact, messages, profile, staff/\*).
  - `src/components` — composants UI (home, dashboard, header/footer, cart…).
  - `src/lib` — `prisma`, `auth`/`session`, `format`, `slug`, `site`, `services-data`.
  - `prisma/` — `schema.prisma`, 1 migration `init`, `seed.ts`.
- **Modèle de données** cohérent : `User`, `Category`, `Product`, `Order`/`OrderItem`, `Quote`, `Message`, `Service`, `Project`, `Testimonial`, `Article`, `Contact`, enums `Role`/`OrderStatus`/`QuoteStatus`.

**Points forts** : structure claire, séparation site/espaces/API, `tsconfig` strict, singleton Prisma correct, transaction utilisée pour la création de commande + décrément de stock, cookie de session `httpOnly`/`sameSite`, contrôle de rôle en middleware.

## 2. Sécurité (priorité la plus haute)

| #   | Sévérité     | Constat                                                                                                                                                                                                   | Fichier                                      |
| --- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| S1  | **Critique** | `AUTH_SECRET` a un **fallback en dur** (`"computing-services-dev-secret-change-me"`). Si la variable manque en production, les JWT sont signés avec un secret public → falsification de session possible. | `src/lib/session.ts:3-5`                     |
| S2  | **Élevée**   | **Aucun rate limiting / anti-brute force** sur `login`, `register`, `contact`, `quotes`.                                                                                                                  | `api/auth/*`, `api/contact`, `api/quotes`    |
| S3  | **Élevée**   | **Aucune validation de schéma** (pas de Zod). Les corps de requête sont déstructurés bruts ; `product PATCH` utilise `Record<string, unknown>` et écrit des champs non typés.                             | toutes les routes `api/*`                    |
| S4  | **Moyenne**  | **Aucun en-tête de sécurité** (CSP, HSTS, X-Frame-Options, X-Content-Type-Options…). Pas d'équivalent Helmet dans `next.config.mjs`.                                                                      | `next.config.mjs`                            |
| S5  | **Moyenne**  | **Aucune protection CSRF** explicite pour les mutations (le `sameSite: lax` aide mais ne couvre pas tout).                                                                                                | global                                       |
| S6  | **Moyenne**  | **Pas de gestion d'erreurs** dans les routes : ex. `orders` fait `throw new Error("Produit introuvable")` sans `try/catch` → 500 non maîtrisé ; aucune route ne normalise ses erreurs.                    | `api/orders`, `api/quotes`, `api/contact`, … |
| S7  | **Moyenne**  | **JWT longue durée (7 j) sans refresh token ni rotation ni révocation**. Déconnexion supprime le cookie mais le token reste valide s'il a fuité.                                                          | `src/lib/session.ts`, `src/lib/auth.ts`      |
| S8  | **Faible**   | Politique de mot de passe faible (min 6 caractères, pas de complexité).                                                                                                                                   | `api/auth/register`, `api/profile`           |
| S9  | **Faible**   | `register` : vérification d'unicité d'email puis `create` **non atomique** (race condition) ; il faut s'appuyer sur la contrainte unique + `try/catch` (P2002).                                           | `api/auth/register`                          |
| S10 | **Faible**   | **Aucun journal d'audit / logs** des actions sensibles (connexions, changements de statut, CRUD produits).                                                                                                | global                                       |
| S11 | Info         | `messages` (staff) accepte un `userId` cible sans vérifier son existence.                                                                                                                                 | `api/messages`                               |

> Injection SQL : couverte par Prisma (requêtes paramétrées). XSS : React échappe par défaut ; à surveiller si `dangerouslySetInnerHTML` est introduit (aucun usage détecté actuellement).

## 3. Doublons & code mort

- **Duplication** : la fonction `requireStaff()` est définie **deux fois** (`api/staff/products/route.ts` et `api/staff/products/[id]/route.ts`). Le même contrôle est aussi **réécrit à la main** dans `api/staff/orders/[id]` et `api/staff/quotes/[id]`.
  → À factoriser dans un helper unique `lib/auth` (ex. `requireRole()`).
- **Listes de statuts dupliquées** : `allowed = [...]` répété dans `staff/orders/[id]` et `staff/quotes/[id]`, alors que les enums Prisma existent déjà.
- Pas de code mort évident détecté dans `src/lib` (tous les modules sont référencés). À reconfirmer après mise en place du lint en CI.

## 4. Performances

- **SQLite** : convient au dev mais **pas adapté à la production** (écritures concurrentes limitées) → cible Phase 4 : PostgreSQL.
- **Index manquants** sur les clés étrangères fréquemment filtrées : `Product.categoryId`, `Order.userId`, `OrderItem.orderId`/`productId`, `Message.userId`, `Quote.userId`. À ajouter (`@@index`).
- **Aucune stratégie de cache** (ni `revalidate`, ni cache applicatif) sur les pages de contenu (services, réalisations, articles).
- Pas de squelettes de chargement / streaming ; risque de requêtes N+1 à vérifier dans les pages dashboard.

## 5. Qualité & organisation

- **Aucun test** (unitaire / intégration / E2E), **aucune CI/CD**, **aucun hook pre-commit** (`.husky`/`.pre-commit-config.yaml` absents), **pas de Prettier** configuré.
- ESLint présent (`next/core-web-vitals` + `next/typescript`) mais non exécuté automatiquement.
- `README` correct ; pas d'`AGENTS.md` ni de documentation d'architecture.
- Gestion des erreurs et validation non centralisées (voir S3/S6).

## 6. Plan d'exécution proposé (par petites étapes, sans rien casser)

Ordre recommandé, chaque étape = une PR isolée, validée avant la suivante :

1. **Socle qualité** (non-invasif) : Prettier + scripts lint/format + CI GitHub Actions (lint + build) + pre-commit. _Aucune fonctionnalité touchée._
2. **Sécurité rapide, faible risque** : en-têtes de sécurité (`next.config` headers), suppression du fallback `AUTH_SECRET` (échec explicite si absent), `try/catch` + réponses d'erreur normalisées, factorisation de `requireRole`.
3. **Validation Zod** progressive sur les routes API (schémas par endpoint) + politique mot de passe + fix race condition `register`.
4. **Rate limiting** + journal d'audit + logs structurés.
5. **Base de données** : index Prisma d'abord (compatibles SQLite), puis migration PostgreSQL (Phase 4) avec plan de migration des données.
6. **Refresh token / rotation JWT** (Phase 3, plus impactant → options présentées avant code).
7. **Fonctionnalités Enterprise** puis **UX/PWA** (Phases 5-6), une par une.

## 7. Question à valider avant de continuer

1. **Dépôt cible** : je travaille sur `Landryshop/Cs`. Les PR doivent-elles être ouvertes sur `Cs`, ou faut-il d'abord **pousser le code existant vers `Landryshop/COMPUTING`** (aujourd'hui vide) ?
2. Puis-je démarrer par **l'étape 1 (socle qualité : Prettier + CI + pre-commit)**, sans risque pour l'existant ?
