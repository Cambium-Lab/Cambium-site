import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur et propriété intellectuelle du site Cambium Labs.",
};

// Les champs entre crochets sont à compléter avant la mise en ligne.
export default function MentionsLegales() {
  return (
    <main id="mentions-legales">
      <section className="band">
        <div className="wrap legal">
          <div className="crumbs">
            <Link href="/">Cambium Labs</Link> · Mentions légales
          </div>
          <h1>Mentions légales</h1>

          <h2>Éditeur du site</h2>
          <p>
            Cambium Labs, [forme juridique] au capital de [montant] €<br />
            Siège social : [adresse]<br />
            RCS [ville] [numéro] · SIRET [numéro] · TVA intracommunautaire [numéro]<br />
            Directeur de la publication : [prénom nom]<br />
            Contact : <a href="mailto:contact@cambium-labs.fr">contact@cambium-labs.fr</a>
          </p>

          <h2>Hébergement</h2>
          <p>
            [Nom de l&apos;hébergeur], [adresse], [téléphone ou site web].
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, visuels, logos et vidéos de ce site appartiennent à Cambium Labs, sauf mention
            contraire. Toute reproduction sans autorisation écrite est interdite.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Le traitement de vos données est décrit dans notre{" "}
            <Link href="/confidentialite">politique de confidentialité</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
