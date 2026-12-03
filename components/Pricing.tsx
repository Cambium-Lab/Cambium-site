"use client";

import { animate, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE } from "./motion";

const CASES = [
  { id: "be", label: "Une cidrerie ou une PME agroalimentaire", meta: "≈ 5 000 pages · 10 utilisateurs", setup: 1500, sub: 250 },
  { id: "rd", label: "Une coopérative, un institut ou une interprofession", meta: "≈ 30 000 pages · 40 utilisateurs", setup: 3500, sub: 600 },
];

const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR").replace(/\s/g, " ") + " €";

/** Montant qui défile vers sa nouvelle valeur quand on change d'exemple. */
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
  const c = CASES[sel];

  return (
    <>
      <div className="plan-switch" role="radiogroup" aria-label="Exemple de tarif">
        {CASES.map((x, i) => (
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

      <div className="plans">
        <motion.div className="plan main" whileHover={{ y: -4 }}>
          <div className="plan-step">1 · Au démarrage</div>
          <h3>Mise en place et pilote</h3>
          <div className="big">
            <Amount value={c.setup} />
          </div>
          <div className="unit">HT, payé une fois · de 1 500 à 3 500 € selon le volume</div>
          <ul>
            <li>Cadrage : sources, rôles et droits d&apos;accès</li>
            <li>Connexion des sources, indexation</li>
            <li>Choix de vos bibliothèques réglementaires et scientifiques</li>
            <li>Formation et bilan chiffré à 30 jours</li>
          </ul>
        </motion.div>

        <div className="plan-then" aria-hidden="true">
          <span>puis</span>
          <svg viewBox="0 0 24 24">
            <path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <motion.div className="plan" whileHover={{ y: -4 }}>
          <div className="plan-step">2 · Au quotidien</div>
          <h3>Abonnement</h3>
          <div className="big">
            <Amount value={c.sub} />
            <span className="per"> / mois</span>
          </div>
          <div className="unit">HT, tout compris · de 250 à 600 € selon le volume</div>
          <ul>
            <li>Hébergement UE et modèles Mistral</li>
            <li>Mise à jour de vos documents et des bibliothèques</li>
            <li>Suivi de la qualité des réponses</li>
            <li>Support inclus</li>
          </ul>
        </motion.div>
      </div>

      <div className="custom">
        <div>
          <b>Plus de 30 000 pages, une instance dédiée ou des archives papier à numériser ?</b>
          <span>Projets collectifs aussi : fédérations, interprofessions. Tarif sur devis.</span>
        </div>
        <a className="btn pri" href="#contact">
          Nous contacter
        </a>
      </div>
      <p className="note" style={{ marginTop: 14 }}>
        Le prix dépend du volume de documents, du nombre de sources et d&apos;utilisateurs, et du quota de
        questions.
      </p>
    </>
  );
}
