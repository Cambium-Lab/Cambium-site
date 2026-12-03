"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { EASE } from "./motion";

/** Bouton « menu » et panneau de navigation pour les écrans de moins de 980 px. */
export function MobileMenu({
  links,
}: {
  links: readonly (readonly [string, string])[];
}) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  // Vrai seulement côté navigateur, sans écart d'hydratation avec le rendu serveur.
  const isClient = useSyncExternalStore(() => () => {}, () => true, () => false);

  // Échap ferme le menu ; le défilement de la page est bloqué pendant l'ouverture.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onResize = () => window.innerWidth > 980 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Avec cacheComponents, la page est masquée et non démontée : on referme en partant.
  useLayoutEffect(() => () => setOpen(false), []);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={btn}
        className="burger"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <motion.i
          animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.25 }}
        />
        <motion.i
          animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.25 }}
        />
      </button>

      {/* Rendu dans <body> : le flou de l'en-tête (backdrop-filter) piégerait un élément fixe. */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                id="mobile-menu"
                className="mmenu"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <motion.nav
                  aria-label="Navigation mobile"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: {
                      transition: {
                        staggerChildren: 0.05,
                        delayChildren: 0.08,
                      },
                    },
                  }}
                >
                  {links.map(([href, label]) => (
                    <motion.div
                      key={href}
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        show: { opacity: 1, y: 0 },
                      }}
                    >
                      <Link href={href} onClick={close}>
                        {label}
                      </Link>
                    </motion.div>
                  ))}
                </motion.nav>
                <motion.a
                  className="btn pri"
                  href="#contact"
                  onClick={close}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  Nous contacter
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
