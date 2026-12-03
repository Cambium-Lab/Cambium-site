"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EASE } from "./motion";

type Apple = { cx: number; cy: number; red: boolean };
type Tree = { x: number; y: number; k: number; apples: Apple[] };

/** Verger de la page secteur : redessiné à la taille du cadre, arbres et pommes animés. */
export function Orchard() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ W: number; H: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      if (W) setSize((s) => (s && s.W === W && s.H === H ? s : { W, H }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const trees = useMemo(() => {
    if (!size) return [];
    const { W, H } = size;
    let seed = 7;
    const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const make = (x: number, y: number, k: number): Tree => {
      const apples: Apple[] = [];
      for (let i = 0; i < 7; i++) {
        const a = r() * 6.28;
        const d = r() * 22 * k;
        apples.push({ cx: x + Math.cos(a) * d, cy: y - 18 * k + Math.sin(a) * d * 0.8, red: r() < 0.5 });
      }
      return { x, y, k, apples };
    };
    const out: Tree[] = [];
    const n = Math.max(3, Math.round(W / 120));
    for (let i = 0; i < n; i++) out.push(make(((i + 0.5) * W) / n, H * 0.64, 0.95));
    const m = Math.max(2, Math.round(W / 190));
    for (let i = 0; i < m; i++) out.push(make(((i + 0.5) * W) / m + 20, H * 0.88, 1.6));
    return out;
  }, [size]);

  return (
    <div className="frame">
      <div className="orch" ref={ref} aria-hidden="true">
        {size && (
          <svg viewBox={`0 0 ${size.W} ${size.H}`} preserveAspectRatio="none">
            <defs>
              <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#c6f432" />
                <stop offset="1" stopColor="#8fd45a" />
              </linearGradient>
            </defs>
            <rect width={size.W} height={size.H} fill="url(#sky)" />
            <Hills W={size.W} H={size.H} />
            {trees.map((t, i) => (
              <motion.g
                key={i}
                style={{ transformOrigin: `${t.x}px ${t.y + 30 * t.k}px` }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 180, damping: 16, delay: 0.3 + i * 0.08 }}
              >
                <rect x={t.x - 3 * t.k} y={t.y - 4 * t.k} width={6 * t.k} height={34 * t.k} rx={2 * t.k} fill="#5a3a22" />
                <circle cx={t.x} cy={t.y - 18 * t.k} r={26 * t.k} fill="#4f9a45" />
                <circle cx={t.x - 14 * t.k} cy={t.y - 10 * t.k} r={16 * t.k} fill="#62b04f" />
                <circle cx={t.x + 12 * t.k} cy={t.y - 28 * t.k} r={15 * t.k} fill="#86c95a" />
                {t.apples.map((a, j) => (
                  <motion.circle
                    key={j}
                    cx={a.cx}
                    cy={a.cy}
                    r={3.4 * t.k}
                    fill={a.red ? "#e2342b" : "#ffd23f"}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{ transformOrigin: `${a.cx}px ${a.cy}px` }}
                    transition={{ duration: 0.3, delay: 0.9 + i * 0.08 + j * 0.04 }}
                  />
                ))}
              </motion.g>
            ))}
            <Card W={size.W} H={size.H} />
          </svg>
        )}
      </div>
    </div>
  );
}

function Hills({ W, H }: { W: number; H: number }) {
  return (
    <>
      <path d={`M0 ${H * 0.62} Q${W * 0.3} ${H * 0.5} ${W * 0.6} ${H * 0.6} T${W} ${H * 0.55} V${H} H0Z`} fill="#2f7a4a" />
      <path d={`M0 ${H * 0.75} Q${W * 0.4} ${H * 0.66} ${W} ${H * 0.74} V${H} H0Z`} fill="#1d5235" />
    </>
  );
}

/** Carte « réponse citée » posée sur le verger. */
function Card({ W, H }: { W: number; H: number }) {
  const bx = W * 0.58;
  const by = H * 0.1;
  const bw = Math.min(170, W * 0.32);
  const bh = bw * 0.62;
  return (
    <motion.g
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: 1.2 }}
    >
      <g transform={`translate(${bx} ${by})`}>
        <rect width={bw} height={bh} rx="6" fill="#fff" />
        <rect x="10" y="12" width={bw * 0.55} height="7" rx="3" fill="#dfe6da" />
        <motion.rect
          x="10"
          y="26"
          height="9"
          rx="2"
          fill="#c6f432"
          initial={{ width: 0 }}
          animate={{ width: bw - 20 }}
          transition={{ duration: 0.8, ease: "easeInOut", delay: 1.7 }}
        />
        <rect x="10" y="42" width={bw * 0.7} height="7" rx="3" fill="#dfe6da" />
        <rect x="10" y={bh - 22} width="22" height="14" rx="3" fill="#0d2b1f" />
        <text
          x="21"
          y={bh - 11.5}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          style={{ fontFamily: "var(--sans)" }}
          fill="#c6f432"
        >
          1
        </text>
      </g>
    </motion.g>
  );
}
