"use client";

import { animate, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "./motion";

// Grille tarifaire publique : 03_Cambium_Labs_Grille_Tarifaire_Site_Web.xlsx (onglet « Grille Tarifaire Publique »).

const BILLING = [
  { id: "an", label: "Engagement annuel", meta: "Facturé à l'année · −17 %" },
  { id: "mois", label: "Sans engagement", meta: "Facturé au mois" },
];

const OFFERS = [
  {
    name: "Essentiel",
    who: "Petites structures, bureaux d'études, jeunes entreprises",
    price: [450, 540],
    entry: "Pilote de 60 jours à 3 000 € HT, déductible, ou mise en route à 1 500 € HT",
    features: [
      "Jusqu'à 5 utilisateurs",
      "5 000 documents · 25 Go",
      "Google Drive, Outlook et Gmail",
      "Réponses citées à la page exacte",
      "Droits d'accès par dossier",
      "Cloud souverain en France, espace étanche",
      "Support par e-mail sous 1 jour ouvré",
    ],
  },
  {
    name: "R&D Pro",
    who: "PME, laboratoires et équipes R&D",
    price: [790, 950],
    entry: "Pilote de 60 jours à 3 000 € HT, entièrement déduit de la 1re année",
    features: [
      "Jusqu'à 20 utilisateurs",
      "25 000 documents · 150 Go",
      "En plus : SharePoint, NAS et ERP",
      "Tableaux, scans et formules lus",
      "Alertes sur les résultats contradictoires",
      "Droits synchronisés avec vos outils",
      "Instance isolée en France, sans conservation par Mistral",
      "Support prioritaire, prise en main en visio",
    ],
    main: true,
  },
  {
    name: "Souverain & ETI",
    who: "ETI, coopératives, instituts techniques",
    price: [1490, 1790],
    entry: "Intégration sur mesure de 5 000 à 15 000 € HT",
    features: [
      "Utilisateurs illimités",
      "100 000 documents et plus",
      "En plus : connecteurs LIMS et ERP sur mesure",
      "Vocabulaire métier dédié, niveaux de preuve",
      "SSO (SAML, OIDC), journaux d'audit, droits fins",
      "Cloud dédié en France ou sur vos serveurs",
      "Interlocuteur dédié, disponibilité garantie à 99,5 %",
    ],
  },
];

const MODULES: [string, string, string][] = [
  ["Réglementation phytosanitaire", "Base E-Phy et textes phyto, tenus à jour", "250 € / mois"],
  ["Veille PAC et normes agro et bio", "Règles PAC, cahiers des charges, normes", "200 € / mois"],
  ["Littérature scientifique et brevets", "Publications et brevets de votre domaine · R&D Pro et Souverain", "300 € / mois"],
  ["Volume supplémentaire", "+10 000 documents et +50 Go", "120 € / mois"],
  ["Hébergement dédié ou sur site", "Cloud privé en France ou vos serveurs · R&D Pro et Souverain", "+20 %"],
];

const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/\s/g, " ") + " €";

/** Montant qui défile vers sa nouvelle valeur quand on change de facturation. */
function Amount({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || prev.current === value) return;
    const c = animate(prev.current, value, { duration: 0.6, ease: EASE, onUpdate: (v) => (el.textContent = fmt(v)) });
    prev.current = value;
    return () => c.stop();
  }, [value]);
  return <span ref={ref}>{fmt(value)}</span>;
}

export function Pricing() {
  const [sel, setSel] = useState(0);

  return (
    <>
      <div className="plan-switch bill" role="radiogroup" aria-label="Facturation">
        {BILLING.map((x, i) => (
          <button
            key={x.id}
            role="radio"
            aria-checked={i === sel}
            onClick={() => setSel(i)}
            className={i === sel ? "on" : undefined}
          >
            {i === sel && (
              <motion.span className="plan-pill" layoutId="plan-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
            )}
            <span className="plan-label">{x.label}</span>
            <small>{x.meta}</small>
          </button>
        ))}
      </div>

      <div className="plans3">
        {OFFERS.map((o) => (
          <motion.div key={o.name} className={o.main ? "plan main" : "plan"} whileHover={{ y: -4 }}>
            <div className="plan-step">
              {o.name}
              {o.main && <span className="plan-tag">Recommandée</span>}
            </div>
            <p className="plan-who">{o.who}</p>
            <div className="big">
              <Amount value={o.price[sel]} />
              <span className="per"> / mois</span>
            </div>
            <div className="unit">HT · {sel === 0 ? "engagement annuel, facturé à l'année" : "sans engagement"}</div>
            <p className="plan-entry">{o.entry}</p>
            <ul>
              {o.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="modules">
        <div className="modules-head">
          <h3>Modules complémentaires</h3>
          <p>À ajouter à n&apos;importe quelle offre, sauf mention contraire. Prix HT.</p>
        </div>
        <ul>
          {MODULES.map(([name, desc, price]) => (
            <li key={name}>
              <div>
                <b>{name}</b>
                <span>{desc}</span>
              </div>
              <strong>{price}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="custom">
        <div>
          <b>Des archives papier à numériser, ou un projet collectif ?</b>
          <span>Fédérations, interprofessions, réseaux d&apos;adhérents : tarif sur devis.</span>
        </div>
        <a className="btn pri" href="#contact">
          Nous contacter
        </a>
      </div>
    </>
  );
}
