import Link from "next/link";
import * as motion from "motion/react-client";
import { CambiumLogo } from "./CambiumLogo";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./motion";

export function Contact() {
  return (
    <section className="band close" id="contact">
      <Reveal className="wrap">
        <h2>Vos documents ont déjà les réponses.</h2>
        <p className="lede">
          Dites-nous quels documents vous font perdre du temps. Nous revenons vers vous sous 48 h
          ouvrées.
        </p>
        <ContactForm />
        <p className="mail">
          <a href="mailto:contact@cambium-labs.fr">contact@cambium-labs.fr</a>
        </p>
      </Reveal>
    </section>
  );
}

const COLUMNS: { title: string; links: [string, string][] }[] = [
  { title: "Produit", links: [["/#produit", "Fonctionnalités"], ["/#bibliotheques", "Bibliothèques"], ["/#methode", "Méthode"], ["/#securite", "Sécurité"], ["/#gains", "Temps gagné"], ["/#tarifs", "Tarifs"], ["/#faq", "Questions fréquentes"]] },
  { title: "Secteurs", links: [["/#secteurs", "R&D et instituts"], ["/#secteurs", "Cabinets de conseil"], ["/#secteurs", "BTP et bureaux d'études"], ["/secteurs/filiere-cidricole", "Agroalimentaire"]] },
  { title: "Société", links: [["#contact", "Contact"], ["/mentions-legales", "Mentions légales"], ["/confidentialite", "Confidentialité"]] },
];

export function Footer() {
  return (
    <footer className="site-foot">
      {/* Rangée de points décoratifs au-dessus de l'encoche */}
      <motion.div
        className="foot-dots"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      />
      <div className="foot-card">
        <svg className="foot-notch" viewBox="0 0 600 52" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H600L530 52H70Z" />
        </svg>

        <div className="foot-top">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <Link className="foot-logo" href="/" aria-label="Cambium Labs, accueil">
              <CambiumLogo />
            </Link>
          </motion.div>
          <p>Un assistant IA sur vos documents, qui cite toujours sa source. Hébergé en Europe.</p>
        </div>

        <nav className="foot-cols" aria-label="Plan du site">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <b>{c.title}</b>
              {c.links.map(([href, label]) =>
                href.startsWith("#") ? (
                  <a key={label} href={href}>{label}</a>
                ) : (
                  <Link key={label} href={href}>{label}</Link>
                ),
              )}
            </div>
          ))}
        </nav>

        <div className="foot-bar">
          <span>Rennes, Bretagne</span>
          <span>© 2026 Cambium Labs · <a href="mailto:contact@cambium-labs.fr">contact@cambium-labs.fr</a></span>
          <span className="foot-eu"><i aria-hidden="true" />Hébergé dans l&apos;Union européenne</span>
        </div>
      </div>
    </footer>
  );
}
