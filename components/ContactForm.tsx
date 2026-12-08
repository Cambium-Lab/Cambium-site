"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, useTransition } from "react";
import { sendContact } from "@/app/actions";

export function ContactForm() {
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  // onSubmit plutôt que `action` : React viderait le formulaire même en cas d'erreur.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setMsg(null);
    startTransition(async () => {
      try {
        const result = await sendContact(data);
        if (result.ok) form.reset();
        setMsg(result.message);
      } catch {
        // Réseau coupé, ou page ouverte avant un nouveau déploiement.
        setMsg("L'envoi a échoué. Rechargez la page ou écrivez-nous à contact@cambium-labs.fr.");
      }
    });
  };

  return (
    <form className="contact" method="post" noValidate onSubmit={onSubmit}>
      <label>
        Nom
        <input name="nom" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        Entreprise
        <input name="entreprise" autoComplete="organization" maxLength={150} required />
      </label>
      <label className="full">
        E-mail professionnel
        <input name="email" type="email" autoComplete="email" maxLength={254} required />
      </label>
      <label className="full">
        Message
        <textarea name="message" rows={4} maxLength={5000} />
      </label>
      {/* Champ piège contre les robots, voir app/actions.ts */}
      <input name="site_web" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <div className="full">
        <motion.button className="btn pri" type="submit" disabled={pending} whileTap={{ scale: 0.97 }}>
          {pending ? "Envoi en cours…" : "Nous contacter"}
        </motion.button>
      </div>
      <div className="full" role="status" aria-live="polite">
        <AnimatePresence mode="wait">
          {msg && (
            <motion.div
              key={msg}
              className="okmsg"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {msg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
