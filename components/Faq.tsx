"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EASE } from "./motion";

const QA = [
  [
    "Mes documents servent-ils à entraîner une IA ?",
    "Non. Les modèles Mistral sont utilisés sous clause de non-conservation : vos questions et vos documents ne sont ni gardés ni utilisés pour entraîner un modèle.",
  ],
  [
    "Où sont hébergées mes données ?",
    "Dans l'Union européenne, chez un hébergeur européen. Un contrat de sous-traitance RGPD (DPA) est signé avec chaque client.",
  ],
  [
    "Pouvez-vous fournir des documents que nous n'avons pas ?",
    "Oui. Nous composons pour vous des bibliothèques spécialisées : textes réglementaires, cahiers des charges, publications techniques et scientifiques. Une recherche ciblée dans la littérature scientifique peut être ajoutée sur demande.",
  ],
  [
    "Tous mes collègues verront-ils tous les documents ?",
    "Non. Les droits sont définis par rôle : chacun ne voit que ce qu'il voit déjà dans vos outils, ou ce que vous décidez avec nous. Les marges, les données R&D ou les dossiers RH restent réservés aux personnes concernées.",
  ],
  [
    "Quels types de documents sont pris en charge ?",
    "PDF, Word, Excel, PowerPoint, e-mails, images et scans. Les tableaux complexes et les formules scientifiques sont lus par reconnaissance de caractères (OCR).",
  ],
  [
    "Que se passe-t-il si la réponse n'est pas dans mes documents ?",
    "L'assistant l'indique clairement au lieu d'inventer. Ces questions sans réponse sont suivies : elles montrent les documents qui manquent.",
  ],
  [
    "Faut-il déplacer nos fichiers ou changer d'outils ?",
    "Non. L'assistant se connecte à vos sources existantes et suit leurs mises à jour. Vos équipes l'utilisent depuis un navigateur.",
  ],
  [
    "Que deviennent mes données à la fin du contrat ?",
    "Elles vous sont restituées sur demande, puis supprimées de nos serveurs.",
  ],
];

export function Faq() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div>
      {QA.map(([q, a], i) => {
        const on = open.has(i);
        return (
          <div className="qa" key={q}>
            <h3>
              <button aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => toggle(i)}>
                {q}
                <motion.i
                  className="chev"
                  initial={false}
                  animate={{ rotate: on ? -135 : 45, y: on ? 5 : 1 }}
                  transition={{ duration: 0.25 }}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`faq-${i}`}
                  className="ans"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
