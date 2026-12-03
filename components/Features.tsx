"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { EASE } from "./motion";

const FEATURES = [
  {
    title: "Retrouver une information en une question",
    text: "Un prix, un volume, une date dans un dossier vieux de plusieurs années : la réponse arrive avec le passage exact, surligné.",
  },
  {
    title: "Tableaux, scans et formules",
    text: "Les PDF scannés, les tableaux de résultats d'essais et les formules sont lus et deviennent interrogeables.",
  },
  {
    title: "Cloisonné entre collègues",
    text: "Chacun ne voit que ce que son rôle lui permet de voir : le technicien n'accède pas aux prix, le commercial pas aux recettes.",
  },
  {
    title: "Vos documents et nos bibliothèques",
    text: "Vos dossiers internes, complétés par des bibliothèques réglementaires et scientifiques composées pour votre activité.",
  },
];

const rows = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const row = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
};

function Preview({ i }: { i: number }) {
  if (i === 0)
    return (
      <>
        <div className="wt">
          <span>« Quel prix avions-nous fait aux Vergers du Couesnon en 2023 ? »</span>
          <span>1 recherche</span>
        </div>
        <div className="wb">
          <div>
            En 2023, <b>18 400 bouteilles</b> de cidre brut à <b>2,35 € HT</b> la bouteille{" "}
            <span className="cite">1</span>, avec une révision du prix prévue chaque année au 1er mars{" "}
            <span className="cite">2</span>.
          </div>
          <div className="page" style={{ flex: "none" }}>
            <p style={{ margin: 0, fontSize: 13 }}>
              Article 5. Prix. Pour la campagne 2023, le prix est fixé à{" "}
              <motion.mark
                initial={{ backgroundSize: "0% 100%" }}
                animate={{ backgroundSize: "100% 100%" }}
                transition={{ duration: 0.9, ease: "easeInOut", delay: 0.3 }}
              >
                2,35 € HT par bouteille de 75 cl, pour un volume prévisionnel de 18 400 bouteilles
              </motion.mark>
              . Ce prix est révisable chaque année …
            </p>
          </div>
          <div className="ex">Contrat_cadre_2023_Vergers_Couesnon.pdf · p. 4 · art. 5 (exemple fictif)</div>
        </div>
      </>
    );
  if (i === 1)
    return (
      <>
        <div className="wt">
          <span>Rapport_essais_2024_scan.pdf</span>
          <span>p. 7</span>
        </div>
        <div className="wb">
          <div className="scroll" style={{ margin: 0 }}>
            <table className="mt">
              <thead>
                <tr>
                  <th>Essai</th>
                  <th>Dose (mg/L)</th>
                  <th>Turbidité (NTU)</th>
                </tr>
              </thead>
              <motion.tbody variants={rows} initial="hidden" animate="show">
                <motion.tr variants={row}>
                  <td>Témoin</td>
                  <td className="n">0</td>
                  <td className="n">42,0</td>
                </motion.tr>
                <motion.tr variants={row} className="hit">
                  <td>Enzyme A</td>
                  <td className="n">20</td>
                  <td className="n">6,8</td>
                </motion.tr>
                <motion.tr variants={row}>
                  <td>Enzyme B</td>
                  <td className="n">20</td>
                  <td className="n">11,3</td>
                </motion.tr>
              </motion.tbody>
            </table>
          </div>
          <div className="fx">
            η = (T<sub>0</sub> − T) / T<sub>0</sub> = 0,84
          </div>
          <div className="ex">
            Tableau et formule lus sur un scan, puis cités dans la réponse (exemple fictif)
          </div>
        </div>
      </>
    );
  if (i === 2) return <Roles />;
  return (
    <>
      <div className="wt">
        <span>Sources interrogées</span>
        <span>Mises à jour automatiques</span>
      </div>
      <motion.div className="wb" style={{ gap: 0 }} variants={rows} initial="hidden" animate="show">
        {[
          ["Vos dossiers (Drive, SharePoint, NAS)", "5 762 fichiers", "À jour"],
          ["Registres de cave et carnets de verger", "612 fichiers", null],
          ["Bibliothèque réglementaire de la filière", "Cahiers des charges AOP et IGP, textes UE", "À jour"],
          ["Littérature scientifique, sur demande", "Publications techniques, recherche ciblée", "Connectée"],
        ].map(([n, c, s]) => (
          <motion.div key={n} variants={row} className="wr">
            <div>
              {n}
              <small>{c}</small>
            </div>
            {s ? <span className="pill ok">{s}</span> : <Indexing />}
          </motion.div>
        ))}
        <div className="ex" style={{ marginTop: 10 }}>
          Volumes d&apos;exemple
        </div>
      </motion.div>
    </>
  );
}

const ROLES = ["Technicien de verger", "Direction"] as const;
const DOCS: [string, string, boolean, boolean][] = [
  ["Cahier_des_charges_AOP_Pommeau.pdf", "Réglementaire", true, true],
  ["Carnet_de_verger_2025.xlsx", "Production", true, true],
  ["Grille_tarifaire_clients_2027.xlsx", "Commercial", false, true],
  ["Assemblages_et_recettes.pdf", "Chai", false, true],
];

/** Même entreprise, deux collègues : chacun ne voit que ses documents. */
function Roles() {
  const [r, setR] = useState(0);
  return (
    <>
      <div className="wt">
        <span>Vue de :</span>
        <span className="roles" role="radiogroup" aria-label="Profil">
          {ROLES.map((name, i) => (
            <button key={name} role="radio" aria-checked={i === r} onClick={() => setR(i)}>
              {i === r && <motion.span className="role-pill" layoutId="role-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span>{name}</span>
            </button>
          ))}
        </span>
      </div>
      <motion.div className="wb" style={{ gap: 0 }} variants={rows} initial="hidden" animate="show">
        {DOCS.map(([f, d, tech, dir]) => {
          const ok = r === 0 ? tech : dir;
          return (
            <motion.div key={f} variants={row} className="wr">
              <motion.div animate={{ opacity: ok ? 1 : 0.4 }} transition={{ duration: 0.3 }}>
                {f}
                <small>{d}</small>
              </motion.div>
              <span className={ok ? "pill ok" : "pill no"}>{ok ? "Accessible" : "Masqué"}</span>
            </motion.div>
          );
        })}
        <div className="ex" style={{ marginTop: 10 }}>Droits repris de vos outils, réglables par rôle (exemple fictif)</div>
      </motion.div>
    </>
  );
}

/** Pastille « Indexation » dont le pourcentage progresse. */
function Indexing() {
  return (
    <motion.span
      className="pill"
      initial={{ opacity: 0.6 }}
      animate={{ opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    >
      Indexation 82 %
    </motion.span>
  );
}

export function Features() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = FEATURES.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % n
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="split">
      <div className="media">
        <div className="frame">
          <div className="win" id="fview" role="tabpanel" aria-labelledby={`ft-${active}`} aria-live="polite">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <Preview i={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <div className="acc" role="tablist" aria-label="Fonctionnalités" aria-orientation="vertical">
        {FEATURES.map((f, i) => {
          const on = i === active;
          return (
            <button
              key={f.title}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`ft-${i}`}
              className="fi"
              role="tab"
              aria-selected={on}
              aria-controls="fview"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <b>
                {f.title}
                <motion.i
                  className="chev"
                  initial={false}
                  animate={{ rotate: on ? -135 : 45, y: on ? 4 : 0 }}
                  transition={{ duration: 0.25 }}
                />
              </b>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    className="desc"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <span>{f.text}</span>
                    <motion.i
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </div>
  );
}
