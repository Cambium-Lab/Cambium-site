# Maquette Axiome Labs, version 5 (3 décembre 2026)

Fichier : `axiome-labs-maquette-v5.html`. C'est un seul fichier autonome, qui regroupe le HTML, le CSS et le JS.
Maquette en ligne : https://claude.ai/artifact/KPgSCz2tFT61BGcZi1xYHR

## Pages
- Accueil : `<main id="home">`.
- Page secteur cidricole : `<main id="cidricole">`. Elle s'affiche avec l'ancre `#filiere-cidricole`, gérée par la fonction `route()` du script. En Next.js, elle devient une vraie route, par exemple `/secteurs/filiere-cidricole`.
- Le formulaire de contact (`#contact`) et le pied de page sont communs aux deux pages.

## Charte
- Police : Geist pour les titres et le texte, Geist Mono pour les détails techniques (Google Fonts, ou `geist` sur npm).
- Couleurs : vert forêt `#0d2b1f`, citron `#c6f432`, fond `#ffffff`, encre `#0b1a12`. Les variables CSS sont définies dans `:root`, avec un mode sombre via `light-dark()`.
- Titres en Geist 400, interlettrage de -0,045 à -0,055 em. Boutons en pilule, tous libellés « Nous contacter ».

## Sections de l'accueil, dans l'ordre
1. Haut de page : titre et lecteur vidéo. L'aperçu de la vidéo est une maquette HTML de l'assistant.
2. Sources connectées et 4 chiffres clés.
3. Fonctionnalités : accordéon à 4 onglets avec un aperçu qui change.
4. Cas d'usage CCTP, sur fond forêt, avec vidéo.
5. Cas d'usage recherche bibliographique, avec vidéo.
6. Méthode en 4 étapes. Les illustrations isométriques sont générées en JS par la fonction `cube()`.
7. Journée type de 8 h à 18 h et 3 comparaisons avant / après.
8. Sécurité, sur fond forêt.
9. Tarifs et exemples.
10. Secteurs en cartes à vignettes. Les vignettes sont des SVG générés en JS.
11. Témoignage, fictif pour l'instant.
12. FAQ.
13. Formulaire de contact. Pied de page avec « Axiome Labs » en lettres géantes.

## À remplacer avant la mise en ligne (étiquettes « Provisoire »)
- Les 3 vidéos de démo. Les emplacements portent la mention « Vidéo à intégrer ».
- Les gains chiffrés : ce sont des estimations, pas des mesures.
- Le témoignage client, qui est fictif.
- L'adresse e-mail de contact et la mention « Rennes, Bretagne ».
- La liste des connecteurs : n'afficher que ceux qui sont livrés.
- Les dates du SIVAL.
- Le bandeau « Maquette de travail » en haut de page, à retirer.

## Portage Next.js (fait le 3 décembre 2026)
- `app/page.tsx` : accueil. `app/secteurs/filiere-cidricole/page.tsx` : page secteur, qui remplace l'ancre `#filiere-cidricole`.
- `app/layout.tsx` : polices Geist et Geist Mono (`next/font`), bandeau de maquette, en-tête, contact et pied de page communs.
- `app/globals.css` : la charte de la maquette. Les polices passent par `--sans` et `--mono`.
- `components/` : `motion.tsx` (Reveal, Stagger, CountUp, barre de lecture), `HeroVideo.tsx`, `Features.tsx`, `Faq.tsx`, `ContactForm.tsx`, `Orchard.tsx`, `illustrations.ts`.
- Animations : `motion` (le nouveau nom de framer-motion), avec `import { motion } from "motion/react"`. « Réduire les animations » est respecté.
- Vidéo de démo : `public/videos/axiome-labs-demo.mp4` (1 min), dans le haut de page. Les 2 vidéos de cas d'usage restent à intégrer.
- Formulaire de contact : `app/actions.ts` envoie la demande à `contact@` via Resend. Variables à définir chez l'hébergeur : `RESEND_API_KEY` et `Domain`.
