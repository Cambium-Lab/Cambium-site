import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Comment Cambium Labs traite les données personnelles collectées sur ce site.",
};

// Les champs entre crochets sont à compléter avant la mise en ligne.
// Ne concerne que le site vitrine : le traitement des documents clients relève du contrat et du DPA.
export default function Confidentialite() {
  return (
    <main id="confidentialite">
      <section className="band">
        <div className="wrap legal">
          <div className="crumbs">
            <Link href="/">Cambium Labs</Link> · Confidentialité
          </div>
          <h1>Politique de confidentialité</h1>
          <p className="note">Dernière mise à jour : [date]</p>

          <h2>Responsable du traitement</h2>
          <p>
            Cambium Labs, [adresse]. Contact :{" "}
            <a href="mailto:contact@cambium-labs.fr">contact@cambium-labs.fr</a>.
          </p>

          <h2>Données collectées</h2>
          <p>
            Uniquement ce que vous saisissez dans le formulaire de contact : nom, entreprise, adresse e-mail
            et message. Ce site ne dépose pas de cookie de mesure d&apos;audience ni de publicité.
          </p>

          <h2>Finalité et base légale</h2>
          <p>
            Répondre à votre demande et, si vous le souhaitez, vous présenter nos offres. Base légale :
            votre demande (mesures précontractuelles) et notre intérêt légitime à y répondre.
          </p>

          <h2>Durée de conservation</h2>
          <p>
            Trois ans à compter de notre dernier échange, sauf relation contractuelle en cours.
          </p>

          <h2>Destinataires et hébergement</h2>
          <p>
            Vos données sont réservées à l&apos;équipe Cambium Labs et hébergées dans l&apos;Union
            européenne. Elles ne sont ni vendues ni cédées. Sous-traitants : [hébergeur, service
            d&apos;envoi d&apos;e-mails].
          </p>

          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander l&apos;accès à vos données, leur rectification, leur effacement, leur
            portabilité, ou vous opposer à leur traitement, en écrivant à{" "}
            <a href="mailto:contact@cambium-labs.fr">contact@cambium-labs.fr</a>. Vous pouvez aussi saisir
            la CNIL (cnil.fr).
          </p>

          <h2>Documents de nos clients</h2>
          <p>
            Les documents que nos clients connectent à l&apos;assistant sont traités selon leur contrat et
            l&apos;accord de sous-traitance RGPD (DPA) qui l&apos;accompagne : hébergement dans l&apos;UE,
            aucune conservation par le modèle, aucun entraînement.
          </p>
        </div>
      </section>
    </main>
  );
}
