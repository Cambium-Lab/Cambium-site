import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { ScrollProgress } from "./motion";

const NAV = [
  ["/#produit", "Produit"],
  ["/#bibliotheques", "Bibliothèques"],
  ["/#securite", "Sécurité"],
  ["/#tarifs", "Tarifs"],
  ["/#secteurs", "Secteurs"],
  ["/#faq", "FAQ"],
] as const;

export function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Cambium Labs, accueil">
          Cambium Labs
        </Link>
        <nav aria-label="Navigation principale">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <a className="btn pri cta" href="#contact">
          Nous contacter
        </a>
        <MobileMenu links={NAV} />
      </div>
      <ScrollProgress />
    </header>
  );
}
