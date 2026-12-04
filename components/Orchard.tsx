"use client";

import { motion } from "motion/react";
import { EASE } from "./motion";

// Illustration de la page filière, dans le style du brand board :
// verger géométrique en rangs sur fond forêt, et une réponse citée posée dessus.

const W = 560;
const H = 420;
const FOREST = "#0d2b1f";
const FOREST2 = "#164430";
const LIME = "#c6f432";
const LINE = "#e3e9e0";
const MUTE = "#5b6860";
const MONO = { fontFamily: "var(--mono), ui-monospace, monospace" };

type Tree = { x: number; y: number; r: number; tone: string; fruit: boolean };

// Trois rangs qui s'éloignent : plus petits, plus sombres, plus serrés vers l'horizon.
const ROWS = [
  { y: 268, r: 15, n: 11, tone: "#1a4a33" },
  { y: 318, r: 22, n: 8, tone: "#22603f" },
  { y: 388, r: 32, n: 6, tone: "#2c744c" },
];
const TREES: Tree[] = ROWS.flatMap((row, ri) =>
  Array.from({ length: row.n }, (_, i) => ({
    x: ((i + 0.5 + (ri % 2) * 0.35) * W) / row.n,
    y: row.y,
    r: row.r,
    tone: row.tone,
    fruit: (i + ri) % 3 === 0,
  })),
);

export function Orchard() {
  return (
    <div className="frame">
      <div className="orch" aria-hidden="true">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMaxYMid slice">
          <defs>
            <pattern id="orch-dots" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="#244d38" />
            </pattern>
          </defs>
          <rect width={W} height={H} fill={FOREST} />
          <rect width={W} height={H} fill="url(#orch-dots)" />
          <path d={`M0 250C140 236 420 236 ${W} 248V${H}H0Z`} fill={FOREST2} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M0 ${282 + i * 52}C180 ${270 + i * 52} 380 ${270 + i * 52} ${W} ${280 + i * 52}`} stroke="#1f5a3d" strokeWidth="1.5" fill="none" />
          ))}

          {TREES.map((t, i) => (
            <motion.g
              key={i}
              style={{ transformOrigin: `${t.x}px ${t.y + t.r}px` }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 + i * 0.03 }}
            >
              <rect x={t.x - t.r * 0.08} y={t.y} width={t.r * 0.16} height={t.r * 0.9} rx={t.r * 0.06} fill="#0a2418" />
              <circle cx={t.x} cy={t.y - t.r * 0.2} r={t.r} fill={t.tone} />
              {t.fruit && (
                <>
                  <circle cx={t.x - t.r * 0.35} cy={t.y - t.r * 0.1} r={t.r * 0.13} fill={LIME} />
                  <circle cx={t.x + t.r * 0.3} cy={t.y - t.r * 0.5} r={t.r * 0.13} fill={LIME} />
                </>
              )}
            </motion.g>
          ))}

          {/* Page source, derrière la réponse */}
          <motion.g
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
          >
            <g transform="rotate(-5 150 120)">
              <rect x="56" y="40" width="190" height="190" rx="10" fill="#dfe7da" />
              <text x="72" y="62" fontSize="9" fill={MUTE} style={MONO}>
                Cahier des charges · art. 7
              </text>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <rect key={i} x="72" y={78 + i * 14} width={i % 3 === 2 ? 100 : 156} height="5" rx="2.5" fill="#c9d4c3" />
              ))}
              <rect x="70" y="117" width="160" height="10" rx="2" fill={LIME} opacity=".55" />
            </g>
          </motion.g>

          {/* Réponse citée */}
          <motion.g
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
          >
            <rect x="214" y="70" width="300" height="160" rx="12" fill={FOREST} opacity=".35" transform="translate(0 8)" />
            <rect x="214" y="70" width="300" height="160" rx="12" fill="#fff" />
            <text x="234" y="96" fontSize="10" fill={MUTE} style={MONO}>
              « Teneur minimale en sucre exigée ? »
            </text>
            <rect x="234" y="112" width="250" height="6" rx="3" fill={LINE} />
            <motion.rect
              x="232"
              y="126"
              height="12"
              rx="3"
              fill={LIME}
              initial={{ width: 0 }}
              animate={{ width: 210 }}
              transition={{ duration: 0.8, ease: "easeInOut", delay: 1.4 }}
            />
            <rect x="234" y="148" width="230" height="6" rx="3" fill={LINE} />
            <rect x="234" y="162" width="150" height="6" rx="3" fill={LINE} />
            <line x1="234" y1="186" x2="494" y2="186" stroke={LINE} />
            {[1, 2].map((n, i) => (
              <g key={n} transform={`translate(${234 + i * 118} 198)`}>
                <rect width="110" height="20" rx="5" fill="none" stroke={LINE} />
                <rect x="4" y="3" width="14" height="14" rx="3.5" fill={FOREST} />
                <text x="11" y="13.4" textAnchor="middle" fontSize="9" fontWeight="600" fill={LIME} style={{ fontFamily: "var(--sans)" }}>
                  {n}
                </text>
                <text x="24" y="13.5" fontSize="8.5" fill={MUTE} style={MONO}>
                  {n === 1 ? "Cahier_AOP · p. 4" : "Fiche_tech · p. 2"}
                </text>
              </g>
            ))}
          </motion.g>
        </svg>
      </div>
    </div>
  );
}
