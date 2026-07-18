import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata = { title: "Conditions générales d'utilisation" };

export default function CguPage() {
  return (
    <>
      <PageHero
        title="Conditions générales d'utilisation"
        breadcrumb={[{ label: "CGU" }]}
      />
      <div className="container-cs py-14">
        <div className="prose prose-slate mx-auto max-w-3xl">
          <h2>Objet</h2>
          <p>
            Les présentes conditions générales régissent l&apos;utilisation du site et des
            services proposés par {site.legalName}.
          </p>
          <h2>Commandes</h2>
          <p>
            Toute commande passée via la boutique est soumise à confirmation par notre
            équipe. Les prix sont indiqués en dollars américains (USD).
          </p>
          <h2>Devis</h2>
          <p>
            Les demandes de devis sont gratuites et sans engagement. Une proposition
            personnalisée vous est adressée sous 24h.
          </p>
          <h2>Responsabilité</h2>
          <p>
            {site.legalName} s&apos;engage à fournir des services de qualité mais ne
            saurait être tenue responsable en cas de force majeure.
          </p>
        </div>
      </div>
    </>
  );
}
