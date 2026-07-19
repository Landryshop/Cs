import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata = { title: "Politique de confidentialité" };

export default function ConfidentialitePage() {
  return (
    <>
      <PageHero
        title="Politique de confidentialité"
        breadcrumb={[{ label: "Confidentialité" }]}
      />
      <div className="container-cs py-14">
        <div className="prose prose-slate mx-auto max-w-3xl">
          <h2>Collecte des données</h2>
          <p>
            {site.legalName} collecte uniquement les données nécessaires au
            traitement de vos demandes (nom, email, téléphone, commandes et
            devis).
          </p>
          <h2>Utilisation des données</h2>
          <p>
            Vos données sont utilisées pour la gestion de votre compte, le suivi
            de vos commandes et devis, et la communication relative à nos
            services. Elles ne sont jamais revendues à des tiers.
          </p>
          <h2>Sécurité</h2>
          <p>
            Nous protégeons vos données avec les plus hauts standards de
            sécurité, dont le chiffrement des mots de passe et des connexions.
          </p>
          <h2>Vos droits</h2>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification et de
            suppression de vos données. Contactez-nous à {site.email} pour toute
            demande.
          </p>
        </div>
      </div>
    </>
  );
}
