"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { EASE } from "./motion";

const VIDEO_SRC = "/videos/cambium-labs-demo.mp4";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3.5l15 8.5-15 8.5z" fill="#0d2b1f" />
    </svg>
  );
}

/**
 * Vidéo de démo du haut de page : lue en boucle sans le son dès l'arrivée,
 * puis avec le son et les contrôles quand on clique sur « Regarder avec le son ».
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [withSound, setWithSound] = useState(false);
  const [paused, setPaused] = useState(false);

  // Parallaxe au défilement : le cadre recule légèrement, l'image glisse plus lentement que la page.
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.7", "end start"] });
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const innerY = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);
  const innerScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  // Lecture auto, sauf si l'utilisateur demande de réduire les animations.
  // Avec cacheComponents, la page est masquée (Activity) et non démontée :
  // on met en pause en quittant la page, on reprend en revenant.
  useLayoutEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Sans lecture auto, le bouton « Regarder avec le son » reste le point d'entrée.
    if (!reduce && !withSound) v.play().catch(() => setPaused(true));
    return () => v.pause();
  }, [withSound]);

  const playWithSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.loop = false;
    v.currentTime = 0;
    setWithSound(true);
    setPaused(false);
    v.play().catch(() => {});
  };

  return (
    <motion.div
      ref={box}
      className="hero-video"
      style={{ scale: frameScale }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: 0.25 }}
    >
      <motion.video
        // Avec le son, les contrôles natifs doivent rester entiers : pas de parallaxe interne.
        style={withSound ? undefined : { y: innerY, scale: innerScale }}
        ref={ref}
        src={VIDEO_SRC}
        muted
        loop
        playsInline
        preload="auto"
        controls={withSound}
        onPause={() => !withSound && setPaused(true)}
        onPlay={() => setPaused(false)}
        aria-label="Démonstration de Cambium Labs"
      />
      <AnimatePresence>
        {!withSound && (
          <motion.button
            className={paused ? "bigplay" : "soundbtn"}
            key={paused ? "big" : "sound"}
            onClick={playWithSound}
            aria-label={paused ? "Lire la vidéo de démonstration" : undefined}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            {paused ? (
              <PlayIcon />
            ) : (
              <>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                  <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <span className="sb-label">Regarder avec le son</span>
              </>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
