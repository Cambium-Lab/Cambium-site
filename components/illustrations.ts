// Vignettes SVG des secteurs, dans le style du brand board :
// forêt #0d2b1f, lime #c6f432, brume #f4f7f0 ; une fiche document avec passage surligné
// et pastille de citation, plus un motif propre à chaque secteur. Étiquettes en Geist Mono.
// Les id de motifs sont préfixés par vignette : ces SVG sont insérés côte à côte dans la page.

const W = 320;
const H = 200;
const FOREST = "#0d2b1f";
const FOREST2 = "#164430";
const LIME = "#c6f432";
const MIST = "#f4f7f0";
const LINE = "#e3e9e0";
const MUTE = "#5b6860";

const thumb = (c: string) =>
  `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${c}</svg>`;

const mono = (x: number, y: number, t: string, fill = MUTE, size = 8) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" style="font-family:var(--mono),ui-monospace,monospace;letter-spacing:.02em">${t}</text>`;

/** Pastille de citation : carré forêt, chiffre lime. */
const chip = (x: number, y: number, n = 1) =>
  `<rect x="${x}" y="${y}" width="14" height="14" rx="3.5" fill="${FOREST}"/>` +
  `<text x="${x + 7}" y="${y + 10.2}" text-anchor="middle" font-size="9" font-weight="600" fill="${LIME}" style="font-family:var(--sans),system-ui,sans-serif">${n}</text>`;

/** Fiche document : en-tête mono, lignes de texte, un passage surligné, une pastille. */
const doc = (x: number, y: number, w: number, h: number, label: string, hl = 2) => {
  const rows = Math.max(3, Math.floor((h - 44) / 11));
  let lines = "";
  for (let i = 0; i < rows; i++) {
    const ly = y + 30 + i * 11;
    const lw = (w - 24) * (i === rows - 1 ? 0.55 : i % 3 === 1 ? 0.88 : 1);
    lines +=
      i === hl
        ? `<rect x="${x + 10}" y="${ly - 2}" width="${w - 20}" height="8" rx="2" fill="${LIME}"/>`
        : `<rect x="${x + 12}" y="${ly}" width="${lw}" height="4" rx="2" fill="${LINE}"/>`;
  }
  return (
    `<rect x="${x}" y="${y + 5}" width="${w}" height="${h}" rx="9" fill="${FOREST}" opacity=".10"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#fff"/>` +
    mono(x + 12, y + 17, label) +
    lines +
    chip(x + w - 24, y + h - 22)
  );
};

const dots = (id: string, color: string) =>
  `<defs><pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="${color}"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;

const grid = (id: string, color: string) =>
  `<defs><pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="${color}" stroke-width="1"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;

/* 0 · BTP et bureaux d'études : plan coté + extrait de CCTP */
const btp =
  `<rect width="${W}" height="${H}" fill="${MIST}"/>` +
  grid("g-btp", "#e1e8dc") +
  `<g fill="none" stroke="${FOREST}" stroke-width="2" stroke-linejoin="round">` +
  `<path d="M36 170V78l58-34 58 34v92"/><path d="M24 170h150"/>` +
  `<rect x="54" y="96" width="22" height="20" rx="2"/><rect x="112" y="96" width="22" height="20" rx="2"/>` +
  `<rect x="54" y="130" width="22" height="20" rx="2"/><path d="M112 170v-40h22v40"/></g>` +
  `<rect x="113" y="97" width="20" height="18" rx="1.5" fill="${LIME}"/>` +
  `<g stroke="${LIME}" stroke-width="2" fill="none"><path d="M36 184h116"/><path d="M36 179v10M152 179v10"/></g>` +
  `<g stroke="${FOREST}" stroke-width="1" stroke-dasharray="3 3"><path d="M134 106h52"/></g>` +
  doc(186, 34, 112, 132, "CCTP · art. 4.2", 3);

/* 1 · R&D et instituts techniques : résultats d'essais, un point qui ressort */
const bars = [36, 52, 30, 76, 46];
const rd =
  `<rect width="${W}" height="${H}" fill="${MIST}"/>` +
  dots("d-rd", "#cfd9c9") +
  `<rect x="26" y="37" width="172" height="134" rx="10" fill="${FOREST}" opacity=".10"/>` +
  `<rect x="26" y="32" width="172" height="134" rx="10" fill="#fff"/>` +
  mono(40, 50, "Essais_2024.pdf · p. 7") +
  `<path d="M42 148H184M42 64V148" stroke="${LINE}" stroke-width="1.5"/>` +
  bars
    .map((h, i) =>
      i === 3
        ? `<rect x="${54 + i * 26}" y="${148 - h}" width="16" height="${h}" rx="3" fill="${LIME}" stroke="${FOREST}" stroke-width="1.5"/>`
        : `<rect x="${54 + i * 26}" y="${148 - h}" width="16" height="${h}" rx="3" fill="${FOREST2}"/>`,
    )
    .join("") +
  `<rect x="176" y="62" width="122" height="84" rx="10" fill="${FOREST}"/>` +
  mono(188, 80, "Réponse", "#a3bcab") +
  `<rect x="188" y="90" width="96" height="4" rx="2" fill="#eef6e6" opacity=".85"/>` +
  `<rect x="188" y="100" width="60" height="8" rx="2" fill="${LIME}"/>` +
  `<rect x="188" y="114" width="80" height="4" rx="2" fill="#eef6e6" opacity=".55"/>` +
  `<rect x="276" y="124" width="14" height="14" rx="3.5" fill="${LIME}"/>` +
  `<text x="283" y="134.2" text-anchor="middle" font-size="9" font-weight="600" fill="${FOREST}" style="font-family:var(--sans),system-ui,sans-serif">1</text>`;
/* 2 · Cabinets de conseil : livrables passés en éventail */
const conseil =
  `<rect width="${W}" height="${H}" fill="${FOREST}"/>` +
  dots("d-cs", "#244d38") +
  `<g transform="rotate(-9 110 110)"><rect x="52" y="40" width="112" height="140" rx="9" fill="${FOREST2}"/></g>` +
  `<g transform="rotate(-3 120 110)"><rect x="66" y="36" width="112" height="140" rx="9" fill="#dfe7da"/></g>` +
  `<rect x="82" y="30" width="116" height="144" rx="9" fill="#fff"/>` +
  mono(94, 47, "Étude_2023 · p. 31") +
  `<circle cx="120" cy="88" r="20" fill="none" stroke="${LINE}" stroke-width="9"/>` +
  `<circle cx="120" cy="88" r="20" fill="none" stroke="${LIME}" stroke-width="9" stroke-dasharray="44 126" transform="rotate(-90 120 88)"/>` +
  `<rect x="150" y="74" width="36" height="4" rx="2" fill="${LINE}"/><rect x="150" y="84" width="28" height="4" rx="2" fill="${LINE}"/><rect x="150" y="94" width="32" height="4" rx="2" fill="${LINE}"/>` +
  `<rect x="94" y="122" width="92" height="4" rx="2" fill="${LINE}"/>` +
  `<rect x="92" y="132" width="96" height="8" rx="2" fill="${LIME}"/>` +
  `<rect x="94" y="146" width="64" height="4" rx="2" fill="${LINE}"/>` +
  chip(174, 154) +
  `<rect x="214" y="58" width="86" height="34" rx="17" fill="none" stroke="${LIME}" stroke-width="1.5"/>` +
  mono(228, 79, "3 livrables", LIME, 9) +
  `<rect x="214" y="104" width="86" height="34" rx="17" fill="${FOREST2}"/>` +
  mono(228, 125, "2019 → 2024", "#a3bcab", 9);

/* 3 · Agroalimentaire et filières : parcelles en rangs + cahier des charges */
const agro =
  `<rect width="${W}" height="${H}" fill="${FOREST}"/>` +
  `<path d="M0 92C80 80 200 80 320 90V200H0Z" fill="${FOREST2}"/>` +
  [0, 1, 2, 3, 4, 5, 6]
    .map((i) => {
      const t = i / 6;
      const xb = -80 + t * 480;
      const xt = 120 + t * 80;
      return `<path d="M${xt} 88L${xb} 200" stroke="${i % 2 ? LIME : "#2f6b4b"}" stroke-width="${i % 2 ? 1.6 : 6}" stroke-linecap="round" opacity="${i % 2 ? 0.9 : 1}"/>`;
    })
    .join("") +
  `<g fill="none" stroke="${LIME}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="M52 66C52 42 70 28 96 26C96 52 80 66 52 66Z"/><path d="M52 66L80 40"/></g>` +
  doc(188, 22, 112, 128, "Cahier des charges", 2);

export const SECTOR_THUMBS = [btp, rd, conseil, agro].map(thumb);
