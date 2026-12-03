import Link from "next/link";
import * as motion from "motion/react-client";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { HeroVideo } from "@/components/HeroVideo";
import { SECTOR_THUMBS } from "@/components/illustrations";
import { Pricing as PricingPlans } from "@/components/Pricing";
import { Knowledge } from "@/components/Knowledge";
import { Steps } from "@/components/Steps";
import { CountUp, EASE, Item, Parallax, Reveal, Stagger } from "@/components/motion";

export default function Home() {
  return (
    <main id="home">
      <Hero />
      <Sources />
      <section className="band" id="produit" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="shead">
            <div className="pre">Rien à installer.</div>
            <h2>Configuré pour vous dès le premier jour.</h2>
          </Reveal>
          <Reveal>
            <Features />
          </Reveal>
        </div>
      </section>
      <Libraries />
      <Method />
      <Gains />
      <Security />
      <Pricing />
      <Sectors />
      <section className="band" id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap faq">
          <Reveal>
            <h2>Questions fréquentes</h2>
            <p className="lede">
              Une autre question ? <a href="#contact">Écrivez-nous</a>.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq />
          </Reveal>
        </div>
      </section>
    </main>
  );
}

/* ---------- 1. Haut de page ---------- */

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="line">
      <motion.span
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Hero() {
  return (
    <section className="hero-top" id="accueil">
      <Parallax className="hero-head" from={0} to={-70} fade offset={["start 0.15", "end start"]}>
        <h1>
          <Line delay={0}>
            Interrogez vos documents. Obtenez{" "}
            <span className="marker">
              la source
              <motion.i
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: "easeInOut", delay: 0.8 }}
              />
            </span>
            .
          </Line>
        </h1>
      </Parallax>
      <HeroVideo />
    </section>
  );
}

/* ---------- 2. Sources et chiffres ---------- */

const SOURCES: [string, React.ReactNode][] = [
  ["Google Drive", <path key="d" d="M8 3h8l6 10-4 7H6l-4-7z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />],
  ["SharePoint", <><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="8" cy="16" r="5" fill="currentColor" /></>],
  ["Serveur NAS", <><rect x="3" y="4" width="18" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><rect x="3" y="13" width="18" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" /></>],
  ["Zotero", <path key="z" d="M5 5h14L6 19h13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />],
  ["Outlook et IMAP", <><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" strokeWidth="1.8" /></>],
  ["Dépôt de fichiers", <path key="u" d="M12 16V4m-5 5 5-5 5 5M4 20h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />],
];

function Sources() {
  return (
    <section className="band" style={{ paddingBlock: "0 clamp(64px,9vw,120px)" }}>
      <div className="wrap">
        <Stagger className="srcs" aria-label="Sources connectées" gap={0.06}>
          {SOURCES.map(([name, icon]) => (
            <Item className="chip" key={name}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {icon}
              </svg>
              {name}
            </Item>
          ))}
        </Stagger>
        <Stagger className="stats">
          <Item>
            <CountUp to={100} suffix={" %"} />
            <span>des données hébergées dans l&apos;UE</span>
          </Item>
          <Item>
            <b>0</b>
            <span>donnée conservée par le modèle</span>
          </Item>
          <Item>
            <b>3 sem.</b>
            <span>pour une mise en service, en général</span>
          </Item>
          <Item>
            <CountUp to={1500} suffix={" €"} />
            <span>HT pour démarrer, pilote inclus</span>
          </Item>
        </Stagger>
      </div>
    </section>
  );
}

/* ---------- 3 bis. Bibliothèques spécialisées ---------- */

const PROMISES = [
  ["La mémoire de l'entreprise", "Un prix, une décision, un résultat d'essai : retrouvés en une question, même des années après."],
  ["Votre filière en plus", "Des bibliothèques réglementaires et scientifiques composées pour vous, interrogées avec vos documents."],
  ["Chacun à sa place", "Le savoir est partagé, les accès restent cloisonnés : chaque rôle ne voit que ce qui le concerne."],
];

function Libraries() {
  return (
    <section className="band" id="bibliotheques" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal>
          <h2 className="kn-title">Toute votre connaissance, au même endroit.</h2>
        </Reveal>
        <Stagger className="promises" gap={0.1}>
          {PROMISES.map(([t, d]) => (
            <Item key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </Item>
          ))}
        </Stagger>
        <Reveal delay={0.1}>
          <Knowledge />
        </Reveal>
      </div>
    </section>
  );
}


/* ---------- 6. Méthode ---------- */

function Method() {
  return (
    <section className="band" id="methode" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal>
          <h2>En service en quelques semaines.</h2>
          <p className="lede">
            Vos documents restent où ils sont. Nous les connectons, ajoutons les bibliothèques de votre
            filière et réglons l&apos;assistant avant de l&apos;ouvrir à l&apos;équipe.
          </p>
        </Reveal>
        <Steps />
      </div>
    </section>
  );
}

/* ---------- 7. Gains : durée à la main et avec l'assistant ---------- */

const GAINS = [
  { task: "Retrouver le prix fait à un client il y a 3 ans", hand: "45 min", ax: "1 min", ratio: 1 / 45, factor: "÷ 45" },
  { task: "Vérifier une exigence d'un cahier des charges AOP", hand: "30 min", ax: "2 min", ratio: 2 / 30, factor: "÷ 15" },
  { task: "Préparer un audit IFS ou BRC", hand: "2 jours", ax: "½ journée", ratio: 1 / 4, factor: "÷ 4" },
  { task: "Faire l'état de l'art sur 300 articles", hand: "5 jours", ax: "1 jour", ratio: 1 / 5, factor: "÷ 5" },
];

function Bar({ width, kind, label, delay }: { width: number; kind: "hand" | "ax"; label: string; delay: number }) {
  return (
    <div className="gbar-row">
      <motion.span
        className={`gbar ${kind}`}
        style={{ width: `${width * 100}%` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: kind === "hand" ? 1.2 : 0.5, ease: EASE, delay }}
      />
      <motion.span
        className="gval"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: delay + (kind === "hand" ? 1 : 0.4) }}
      >
        {label}
      </motion.span>
    </div>
  );
}

function Gains() {
  return (
    <section className="band" id="gains" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="ghead">
          <h2>Des heures de recherche ramenées à quelques minutes.</h2>
          <p className="lede">La même tâche, faite à la main puis avec l&apos;assistant.</p>
        </Reveal>
        <div className="glegend" aria-hidden="true">
          <span><i className="gbar hand" />À la main</span>
          <span><i className="gbar ax" />Avec Cambium Labs</span>
        </div>
        <div className="gains">
          {GAINS.map((g, i) => (
            <div
              className="grow"
              key={g.task}
              role="group"
              aria-label={`${g.task} : ${g.hand} à la main, ${g.ax} avec Cambium Labs`}
            >
              <div className="gtask">{g.task}</div>
              <div className="gbars">
                <Bar width={0.8} kind="hand" label={g.hand} delay={i * 0.12} />
                <Bar width={0.8 * g.ratio} kind="ax" label={g.ax} delay={i * 0.12 + 0.5} />
              </div>
              <div className="gfactor">{g.factor}</div>
            </div>
          ))}
        </div>
        <p className="note" style={{ marginTop: 18 }}>
          Ordres de grandeur estimés. Chaque ligne a sa propre échelle : la barre du haut représente la durée à
          la main.
        </p>
      </div>
    </section>
  );
}

/* ---------- 8. Sécurité ---------- */

const GUARANTEES: [string, string, React.ReactNode][] = [
  [
    "Cloisonné entre collègues",
    "Chaque rôle a ses droits : le technicien de verger ne voit pas les prix, le commercial ne voit pas les recettes.",
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </>,
  ],
  [
    "Hébergement 100 % UE",
    "Serveurs et stockage dans l'Union européenne. Contrat de sous-traitance RGPD (DPA) fourni.",
    <>
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <g fill="currentColor">
        {[[12, 5], [12, 19], [5, 12], [19, 12], [7, 7], [17, 17], [17, 7], [7, 17]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.3" />
        ))}
      </g>
    </>,
  ],
  [
    "Mistral, sans conservation",
    "Modèles Mistral AI sous clause Zero Data Retention : rien n'est gardé par le fournisseur.",
    <>
      <path d="M5 7h14v11H5z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.6" />
    </>,
  ],
  [
    "Entreprises isolées",
    "Chaque entreprise a son espace. Ses documents ne sont jamais visibles d'une autre, même dans une base filière partagée.",
    <>
      <rect x="2.5" y="4" width="8" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13.5" y="4" width="8" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </>,
  ],
  [
    "Citations vérifiables",
    "Chaque affirmation renvoie au passage source, pour vérifier avant de décider.",
    <>
      <path d="M5 3h10l4 4v14H5z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="8" y="11" width="9" height="3" fill="currentColor" />
    </>,
  ],
  [
    "Aucun entraînement",
    "Vos données n'entraînent aucun modèle. Restituées et supprimées en fin de contrat.",
    <>
      <path d="M6 7h12l-1.2 14H7.2z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7h16M9.5 7V4h5v3" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </>,
  ],
];

function Security() {
  return (
    <section className="band dark" id="securite">
      <div className="wrap split rev" style={{ alignItems: "start" }}>
        <Stagger className="guar media" gap={0.07}>
          {GUARANTEES.map(([title, text, icon]) => (
            <Item key={title}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {icon}
              </svg>
              <h3>{title}</h3>
              <p>{text}</p>
            </Item>
          ))}
        </Stagger>
        <Reveal>
          <div className="pre">Sécurité</div>
          <h2>Vos documents restent les vôtres.</h2>
          <p className="lede">
            Recettes, assemblages, prix clients, résultats d&apos;essais : tout est confidentiel, y compris
            entre collègues. La sécurité fait partie du produit, pas d&apos;une option.
          </p>
          <p className="limits">
            <b>Ce que l&apos;assistant ne fait pas.</b> Il peut se tromper : c&apos;est pour cela qu&apos;il
            cite toujours ses sources. Il ne remplace ni l&apos;avis d&apos;un expert, ni un conseil
            juridique.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 9. Tarifs ---------- */

function Pricing() {
  return (
    <section className="band" id="tarifs">
      <div className="wrap">
        <Reveal>
          <div className="pre">Tarifs</div>
          <h2>Des prix affichés. Un pilote pour commencer.</h2>
          <p className="lede">Choisissez l&apos;exemple le plus proche de votre situation.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <PricingPlans />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 10. Secteurs ---------- */

const SECTORS: [string, string, number][] = [
  ["R&D et instituts techniques", "Publications, comptes rendus d'essais, brevets, cahiers de laboratoire.", 1],
  ["Cabinets de conseil", "Livrables passés, études sectorielles, veille, propositions.", 2],
  ["BTP et bureaux d'études", "CCTP, DCE, normes, DTU, retours d'expérience chantier.", 0],
];

function Sectors() {
  return (
    <section className="band" id="secteurs" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal>
          <h2>Secteurs</h2>
          <p className="lede">Notre expertise : l&apos;agriculture et l&apos;agroalimentaire, à commencer par la filière cidricole.</p>
        </Reveal>
        <Stagger className="cards" gap={0.1}>
          <Item>
            <Link className="sc" href="/secteurs/filiere-cidricole">
              <div className="thumb" dangerouslySetInnerHTML={{ __html: SECTOR_THUMBS[3] }} />
              <h3>Filière cidricole</h3>
              <p>Cahiers des charges des appellations, registres de cave, audits qualité.</p>
              <span className="more">Voir la page secteur →</span>
            </Link>
          </Item>
          {SECTORS.map(([title, text, th]) => (
            <Item className="sc" key={title}>
              <div className="thumb" dangerouslySetInnerHTML={{ __html: SECTOR_THUMBS[th] }} />
              <h3>{title}</h3>
              <p>{text}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
