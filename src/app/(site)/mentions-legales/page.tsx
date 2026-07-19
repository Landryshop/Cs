import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata = { title: "Mentions légales" };

export default function MentionsPage() {
  return (
    <>
      <PageHero
        title="Mentions légales"
        breadcrumb={[{ label: "Mentions légales" }]}
      />
      <div className="container-cs py-14">
        <div className="prose prose-slate mx-auto max-w-3xl">
          <h2>Éditeur du site</h2>
          <p>
            {site.legalName}
            <br />
            {site.address}
            <br />
            Téléphone : {site.phone}
            <br />
            Email : {site.email}
          </p>
          <h2>Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus présents sur ce site (textes, images,
            logos) est la propriété exclusive de {site.legalName}, sauf mention
            contraire. Toute reproduction est interdite sans autorisation
            préalable.
          </p>
          <h2>Hébergement</h2>
          <p>
            Ce site est hébergé par un prestataire d&apos;hébergement
            professionnel garantissant la disponibilité et la sécurité des
            données.
          </p>
        </div>
      </div>
    </>
  );
}
