"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { EASE } from "./motion";

// Géométrie de la colonne de gauche (doit suivre .kn-src et .kn-left dans le CSS).
const CARD = 72;
const GAP = 12;

type Src = { name: string; meta: string; tag?: string; icon: React.ReactNode };

const SOURCES: Src[] = [
  {
    name: "Vos dossiers",
    meta: "Drive, SharePoint, NAS · 5 762 fichiers",
    icon: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  },
  {
    name: "Registres et carnets",
    meta: "Cave, verger, lots · 612 fichiers",
    icon: <path d="M6 3h12v18H6zM9 7h6M9 11h6M9 15h4" />,
  },
  {
    name: "Messagerie",
    meta: "Outlook, IMAP · 18 430 e-mails",
    icon: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  },
  {
    name: "Réglementaire",
    meta: "Composée pour vous · AOP, IGP, UE",
    tag: "Ajoutée par Cambium Labs",
    icon: <path d="M4 20V6l8-3 8 3v14M8 20v-8M12 20v-8M16 20v-8M3 20h18" />,
  },
  {
    name: "Scientifique",
    meta: "Sur demande · publications",
    tag: "Ajoutée par Cambium Labs",
    icon: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />,
  },
];

const TEAMS: { name: string; access: string; icons: React.ReactNode[] }[] = [
  {
    name: "Direction",
    access: "Direction",
    icons: [<path key="a" d="M15 8a4 4 0 1 0 0 8M7 11h7M7 13h7" />, <path key="b" d="M6 3h9l3 3v15H6zM9 12h6M9 16h4" />],
  },
  {
    name: "Qualité",
    access: "Qualité, direction",
    icons: [<path key="a" d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />, <path key="b" d="M5 7l2 2 3-3M5 15l2 2 3-3M13 8h6M13 16h6" />],
  },
  {
    name: "Chai et production",
    access: "Toute l'équipe",
    icons: [<path key="a" d="M7 3h10l1 4v10l-1 4H7l-1-4V7zM6 9h12M6 15h12" />, <path key="b" d="M12 21c-4 0-7-3-7-7 0-6 7-11 7-11s7 5 7 11c0 4-3 7-7 7z" />],
  },
  {
    name: "R&D",
    access: "R&D, qualité",
    icons: [<path key="a" d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" />, <path key="b" d="M4 20V4M4 20h16M8 16l4-5 3 3 4-6" />],
  },
];

function Icon({ children, size = 20 }: { children: React.ReactNode; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/** Point lumineux qui circule le long d'une ligne (coordonnées en %). */
function Dot({ from, to, delay, run, color }: { from: [number, number]; to: [number, number]; delay: number; run: boolean; color: string }) {
  if (!run) return null;
  return (
    <motion.span
      className="kn-dot"
      style={{ background: color }}
      initial={{ left: `${from[0]}%`, top: `${from[1]}%`, opacity: 0 }}
      animate={{ left: [`${from[0]}%`, `${to[0]}%`], top: [`${from[1]}%`, `${to[1]}%`], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 2.2, delay, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
    />
  );
}

export function Knowledge() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -120px 0px" });
  const seen = useInView(ref, { once: true, margin: "0px 0px -120px 0px" });
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const run = inView && !paused && !reduce;

  const total = SOURCES.length * CARD + (SOURCES.length - 1) * GAP;
  const ys = SOURCES.map((_, i) => ((i * (CARD + GAP) + CARD / 2) / total) * 100);
  const outs = [18, 39, 61, 82];

  return (
    <div className="kn" ref={ref}>
      <div className="kn-left">
        {SOURCES.map((s, i) => (
          <motion.div
            className="kn-src"
            key={s.name}
            initial={{ opacity: 0, x: -16 }}
            animate={seen ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
          >
            <span className="kn-ico">
              <Icon>{s.icon}</Icon>
            </span>
            <span className="kn-txt">
              <b>{s.name}</b>
              <small>{s.meta}</small>
            </span>
            {s.tag ? (
              <span className="kn-tag" title={s.tag} aria-label={s.tag}>
                <Icon size={12}>
                  <path d="M12 5v14M5 12h14" strokeWidth="2.6" />
                </Icon>
              </span>
            ) : (
              <motion.span
                className="kn-ok"
                initial={{ scale: 0 }}
                animate={seen ? { scale: 1 } : {}}
                transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.6 + i * 0.15 }}
                aria-label="Synchronisé"
              >
                <Icon size={12}>
                  <path d="M5 12l5 5 9-10" strokeWidth="2.6" />
                </Icon>
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>

      <div className="kn-mid" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {ys.map((y) => (
            <line key={`i${y}`} x1="0" y1={y} x2="50" y2="50" />
          ))}
          {outs.map((y) => (
            <line key={`o${y}`} x1="50" y1="50" x2="100" y2={y} />
          ))}
        </svg>
        {ys.map((y, i) => (
          <Dot key={`di${i}`} from={[0, y]} to={[50, 50]} delay={i * 0.45} run={run} color={i >= 3 ? "var(--forest)" : "#1fa463"} />
        ))}
        {outs.map((y, i) => (
          <Dot key={`do${i}`} from={[50, 50]} to={[100, y]} delay={1.2 + i * 0.5} run={run} color="var(--lime2)" />
        ))}
        <motion.div
          className="kn-hub"
          animate={run ? { boxShadow: ["0 0 0 0 rgba(198,244,50,.5)", "0 0 0 14px rgba(198,244,50,0)"] } : {}}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        >
          <span className="kn-hub-bar" />
          <span className="kn-hub-cite">1</span>
        </motion.div>
      </div>

      <div className="kn-right">
        <div className="kn-head">
          <b>Votre base de connaissances</b>
          <small>Partagée, mais cloisonnée par équipe</small>
        </div>
        <div className="kn-teams">
          {TEAMS.map((t, ti) => (
            <div className="kn-team" key={t.name}>
              <h4>{t.name}</h4>
              <div className="kn-team-icons">
                {t.icons.map((ic, k) => (
                  <span className={`kn-ti t${ti}`} key={k}>
                    <Icon size={14}>{ic}</Icon>
                  </span>
                ))}
              </div>
              {[60, 85, 45].map((w, k) => (
                <motion.i
                  key={k}
                  className="kn-sk"
                  style={{ width: `${w}%` }}
                  initial={{ scaleX: 0 }}
                  animate={seen ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.6, ease: EASE, delay: 1 + ti * 0.15 + k * 0.08 }}
                />
              ))}
              <span className="kn-access">
                <Icon size={12}>
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </Icon>
                {t.access}
              </span>
            </div>
          ))}
        </div>
      </div>

      {!reduce && (
        <button className="kn-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Relancer l'animation" : "Mettre l'animation en pause"}>
          <Icon size={14}>{paused ? <path d="M7 4l13 8-13 8z" fill="currentColor" /> : <path d="M8 5v14M16 5v14" strokeWidth="2.6" />}</Icon>
        </button>
      )}
    </div>
  );
}
