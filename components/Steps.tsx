"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { EASE } from "./motion";

const L = "#c6f432";

/** Cube isométrique (reprise de la fonction cube() de la maquette). */
function Cube({ x, y, s, h, fill }: { x: number; y: number; s: number; h: number; fill?: string }) {
  return (
    <>
      <path d={`M${x} ${y}L${x + s} ${y + s / 2}L${x} ${y + s}L${x - s} ${y + s / 2}Z`} fill={fill ?? "var(--bg)"} />
      <path d={`M${x - s} ${y + s / 2}L${x} ${y + s}L${x} ${y + s + h}L${x - s} ${y + s / 2 + h}Z`} fill={fill ?? "var(--zone)"} />
      <path d={`M${x} ${y + s}L${x + s} ${y + s / 2}L${x + s} ${y + s / 2 + h}L${x} ${y + s + h}Z`} fill={fill ?? "var(--bg)"} />
    </>
  );
}

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 240 150" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" fill="none">
        {children}
      </g>
    </svg>
  );
}

const loop = { repeat: Infinity, ease: "easeInOut" } as const;

/** 1. Cadrage : la couche citron (ce qui compte pour vous) sort de la pile et y revient. */
function Cadrage() {
  return (
    <Svg>
      <Cube x={120} y={82} s={56} h={7} />
      <Cube x={120} y={68} s={56} h={7} />
      <motion.g animate={{ x: [0, 26, 26, 0], y: [0, -13, -13, 0] }} transition={{ ...loop, duration: 4, times: [0, 0.3, 0.7, 1] }}>
        <Cube x={120} y={54} s={56} h={7} fill={L} />
      </motion.g>
      <Cube x={120} y={40} s={56} h={7} />
    </Svg>
  );
}

/** 2. Connexion : les données circulent des sources vers le bloc central. */
function Connexion() {
  return (
    <Svg>
      <motion.path
        d="M60 60L120 92M180 60L120 92M120 34L120 92"
        strokeDasharray="3 4"
        animate={{ strokeDashoffset: [0, -14] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 0.8 }}
      />
      <Cube x={60} y={36} s={22} h={20} />
      <Cube x={180} y={36} s={22} h={20} />
      <Cube x={120} y={10} s={22} h={20} />
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ ...loop, duration: 2.4 }}>
        <Cube x={120} y={72} s={30} h={28} fill={L} />
      </motion.g>
    </Svg>
  );
}

/** 3. Indexation : une vague parcourt les documents, un par un. */
function Indexation() {
  const cells: { x: number; y: number; i: number }[] = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) cells.push({ x: 120 + (c - r) * 30, y: 24 + (c + r) * 15, i: c + r });
  const step = 0.28;
  const cycle = 5 * step + 1.2;
  return (
    <Svg>
      {cells.map(({ x, y, i }) => (
        <g key={`${x}-${y}`}>
          <Cube x={x} y={y} s={26} h={14} />
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.9, delay: i * step, repeat: Infinity, repeatDelay: cycle - 0.9, ease: "easeInOut" }}
          >
            <Cube x={x} y={y} s={26} h={14} fill={L} />
          </motion.g>
        </g>
      ))}
    </Svg>
  );
}

/** 4. Ouverture : la réponse se surligne, l'utilisateur la lit. */
function Ouverture() {
  return (
    <Svg>
      <path d="M40 62L130 17L200 52L110 97Z" fill="var(--bg)" />
      <path d="M40 62L110 97L110 107L40 72Z" fill="var(--zone)" />
      <path d="M110 97L200 52L200 62L110 107Z" fill="var(--bg)" />
      <path d="M75 62L125 37M86 70L141 43" />
      <motion.path
        d="M100 74L150 49"
        stroke={L}
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 3.2, times: [0, 0.35, 0.85, 1], repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ ...loop, duration: 3.2 }}>
        <circle cx="172" cy="96" r="10" fill="var(--bg)" />
        <path d="M154 132c3-13 10-19 18-19s15 6 18 19" fill="var(--bg)" />
      </motion.g>
    </Svg>
  );
}

const STEPS = [
  { title: "Cadrage", text: "Vos sources, vos équipes et qui doit voir quoi. Nous choisissons ensemble les bibliothèques utiles à votre activité.", when: "Semaine 1", Ill: Cadrage },
  { title: "Connexion", text: "Vous autorisez l'accès à vos sources. Les droits d'accès existants sont repris tels quels.", when: "Semaine 1", Ill: Connexion },
  { title: "Indexation et réglage", text: "Lecture des documents, scans et tableaux compris. Ajout des bibliothèques choisies et réglage sur le vocabulaire de votre métier.", when: "Semaine 2", Ill: Indexation },
  { title: "Ouverture", text: "Formation d'une heure, mise en service pour l'équipe, puis bilan chiffré à 30 jours.", when: "Semaine 3", Ill: Ouverture },
];

const list = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

export function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  // La ligne citron avance avec le défilement, d'une étape à l'autre.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      ref={ref}
      className="steps"
      variants={list}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
    >
      <motion.div className="steps-line" style={{ scaleX }} aria-hidden="true" />
      {STEPS.map(({ title, text, when, Ill }, i) => (
        <motion.div className="step" key={title} variants={item}>
          <div className="num">{i + 1}</div>
          <h3>{title}</h3>
          <div className="ill">
            <Ill />
          </div>
          <p>{text}</p>
          <div className="when">{when}</div>
        </motion.div>
      ))}
    </motion.div>
  );
}
