"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// Le formulaire n'envoie rien pour l'instant.
// À relier à une messagerie (Server Action, API d'envoi d'e-mails…) avant la mise en ligne.
export function ContactForm() {
  const [msg, setMsg] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nom = String(data.get("nom") ?? "").trim();
    const mail = String(data.get("email") ?? "").trim();
    if (!nom || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) {
      setMsg("Merci d'indiquer votre nom et une adresse e-mail valide.");
      return;
    }
    setMsg(
      `Merci ${nom}. L'envoi en ligne arrive bientôt : en attendant, écrivez-nous à contact@cambium-labs.fr.`,
    );
  };

  return (
    <form className="contact" noValidate onSubmit={onSubmit}>
      <label>
        Nom
        <input name="nom" autoComplete="name" required />
      </label>
      <label>
        Entreprise
        <input name="entreprise" autoComplete="organization" required />
      </label>
      <label className="full">
        E-mail professionnel
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="full">
        Message
        <textarea name="message" rows={4} />
      </label>
      <div className="full">
        <motion.button className="btn pri" type="submit" whileTap={{ scale: 0.97 }}>
          Nous contacter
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
