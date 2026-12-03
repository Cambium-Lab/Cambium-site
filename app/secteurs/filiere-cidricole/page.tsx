import type { Metadata } from "next";
import Link from "next/link";
import * as motion from "motion/react-client";
import { EASE, Item, Reveal, Stagger } from "@/components/motion";
import { Orchard } from "@/components/Orchard";

export const metadata: Metadata = {
  title: "Filière cidricole",
  description:
    "Cahiers des charges des appellations, itinéraires techniques, registres de cave, audits : l'assistant répond à partir de vos documents et cite l'article ou la page.",
};

const QUESTIONS = [
  ["Quelle est la teneur minimale en sucre exigée pour notre pommeau ?", "Cahier des charges de l'appellation, article cité"],
  ["Qu'avions-nous fait au verger après la grêle de 2019 ?", "Carnets de verger et comptes rendus internes"],
  ["Quels fûts ont été remplis en 2015, et avec quelles eaux-de-vie ?", "Registres de cave"],
  ["Quelles preuves avons-nous pour l'exigence 4.3 de ce client ?", "Procédures HACCP, analyses, référentiels IFS ou BRC"],
  ["Quand le cahier des charges a-t-il changé sur ce point, et pourquoi ?", "Archives des décisions, avis de l'INAO"],
  ["Qu'ont montré nos essais sur la clarification enzymatique ?", "Comptes rendus d'essais, publications techniques"],
];

const ACTORS = [
  ["Producteurs fermiers et artisans", "Un appui réglementaire et technique au quotidien", "Cahiers des charges AOP et IGP, étiquetage, fiches techniques"],
  ["Distilleries et maisons de calvados", "Mémoire de cave, traçabilité des lots, préparation des audits", "Registres de cave, analyses, historiques de millésimes"],
  ["Cidreries", "Réponses rapides aux cahiers des charges clients, GMS et export", "Procédures qualité, fiches produits, référentiels"],
  ["Coopératives", "Une base de connaissance partagée pour adhérents et techniciens", "Itinéraires techniques, variétés, conseils de taille"],
  ["Interprofessions, ODG, instituts", "Veille réglementaire, réponses aux adhérents, archives des décisions", "Textes réglementaires, plans de contrôle, essais"],
];

export default function FiliereCidricole() {
  return (
    <main id="cidricole">
      <section className="band">
        <div className="wrap hero">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="crumbs">
              <Link href="/">Cambium Labs</Link> · Secteurs · Filière cidricole
            </div>
            <h1>La mémoire de votre cidrerie, en une question.</h1>
            <p className="lede">
              Cahiers des charges des appellations, itinéraires techniques, registres de cave, audits :
              l&apos;assistant répond à partir de vos documents et cite l&apos;article ou la page.
            </p>
            <a className="btn pri" href="#contact">
              Nous contacter
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          >
            <Orchard />
          </motion.div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="pre">Ce que vos équipes demandent déjà</div>
            <h2>Des questions précises, des réponses sourcées.</h2>
          </Reveal>
          <Stagger className="qs" gap={0.07}>
            {QUESTIONS.map(([q, src]) => (
              <Item key={q}>
                <q>{q}</q>
                <span>{src}</span>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap">
          <Reveal>
            <h2>Pour chaque acteur de la filière.</h2>
          </Reveal>
          <Reveal className="scroll">
            <table className="stack">
              <thead>
                <tr>
                  <th>Qui</th>
                  <th>Ce que l&apos;assistant apporte</th>
                  <th>Documents utilisés</th>
                </tr>
              </thead>
              <tbody>
                {ACTORS.map(([who, what, docs]) => (
                  <tr key={who}>
                    <td data-l="Qui">
                      <b>{who}</b>
                    </td>
                    <td data-l="Apport">{what}</td>
                    <td data-l="Documents">{docs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Stagger className="trio" gap={0.1}>
            <Item>
              <h3>Une base filière mutualisée</h3>
              <p>
                Pour les structures collectives : les textes communs partagés entre adhérents, plus un
                espace privé par entreprise.
              </p>
            </Item>
            <Item>
              <h3>Transmettre le savoir-faire</h3>
              <p>Ce que savent les anciens reste accessible aux nouveaux salariés et aux repreneurs.</p>
            </Item>
            <Item>
              <h3>Des secrets bien gardés</h3>
              <p>
                Recettes et assemblages restent cloisonnés : un technicien de verger ne voit pas
                forcément les prix.
              </p>
            </Item>
          </Stagger>
        </div>
      </section>

      <section className="band">
        <Reveal
          className="wrap"
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))",
            alignItems: "center",
          }}
        >
          <div>
            <h2>Rencontrons-nous au SIVAL.</h2>
            <p className="lede">
              Venez poser vos propres questions à l&apos;assistant, en direct sur des cahiers des charges
              d&apos;appellations.
            </p>
            <p className="note">
              Angers, janvier 2027.
            </p>
          </div>
          <div>
            <a className="btn pri" href="#contact">
              Nous contacter
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
