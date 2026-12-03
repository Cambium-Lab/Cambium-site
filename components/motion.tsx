"use client";

import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";
import { useEffect, useRef } from "react";

export const EASE = [0.2, 0.7, 0.2, 1] as const;

/** Respecte « réduire les animations » du système pour toutes les animations Motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Apparition au défilement : fondu et léger glissement vers le haut. */
export function Reveal({
  delay = 0,
  y = 24,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...props}
    />
  );
}

const stagger = {
  hidden: {},
  show: (gap: number = 0.08) => ({ transition: { staggerChildren: gap } }),
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Conteneur dont les enfants <Item> apparaissent les uns après les autres. */
export function Stagger({
  gap = 0.08,
  ...props
}: HTMLMotionProps<"div"> & { gap?: number }) {
  return (
    <motion.div
      variants={stagger}
      custom={gap}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      {...props}
    />
  );
}

export function Item(props: HTMLMotionProps<"div">) {
  return <motion.div variants={item} {...props} />;
}

/** Compteur animé jusqu'à `to`, formaté à la française (espaces fines). */
export function CountUp({
  to,
  suffix = "",
  duration = 1.4,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const fmt = (n: number) =>
    Math.round(n).toLocaleString("fr-FR").replace(/\s/g, " ") + suffix;

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.textContent = fmt(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => (el.textContent = fmt(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, to]);

  // Rendu serveur : valeur finale, pour le référencement et sans JS.
  return <b ref={ref}>{fmt(to)}</b>;
}

/**
 * Parallaxe : l'élément glisse de `from` à `to` pixels pendant qu'il traverse l'écran.
 * `fade` atténue l'élément quand il sort par le haut.
 */
export function Parallax({
  from = 40,
  to = -40,
  fade = false,
  offset = ["start end", "end start"],
  style,
  ...props
}: HTMLMotionProps<"div"> & {
  from?: number;
  to?: number;
  fade?: boolean;
  offset?: NonNullable<Parameters<typeof useScroll>[0]>["offset"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);
  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, fade ? 0.6 : 1, fade ? 0 : 1]);
  return <motion.div ref={ref} style={{ ...style, y, opacity }} {...props} />;
}

/** Fine barre citron sous l'en-tête, qui suit la progression de lecture. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}
