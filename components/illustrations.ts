// Vignettes SVG des secteurs, reprises de la maquette v5.

const thumb = (c: string) =>
  `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${c}</svg>`;

export const SECTOR_THUMBS = [
  thumb(
    `<rect width="320" height="200" fill="#0d2b1f"/><g stroke="#c6f432" stroke-width="2" fill="none"><path d="M40 170V90l60-40 60 40v80M100 50v-20M140 170V110h60v60M200 110l40-30 40 30v60"/></g><g fill="#c6f432"><rect x="62" y="110" width="16" height="16"/><rect x="122" y="110" width="16" height="16" opacity=".5"/></g>`,
  ),
  thumb(
    `<rect width="320" height="200" fill="#c6f432"/><g fill="none" stroke="#0d2b1f" stroke-width="2"><path d="M130 40h40M140 40v50l-40 70h120l-40-70V40"/><circle cx="150" cy="130" r="6"/><circle cx="172" cy="142" r="4"/></g><text x="196" y="80" font-family="serif" font-style="italic" font-size="22" fill="#0d2b1f">∑</text>`,
  ),
  thumb(
    `<rect width="320" height="200" fill="#eef3e6"/><g fill="#0d2b1f"><rect x="60" y="120" width="34" height="50" rx="3"/><rect x="110" y="90" width="34" height="80" rx="3"/><rect x="160" y="60" width="34" height="110" rx="3"/></g><rect x="210" y="34" width="34" height="136" rx="3" fill="#c6f432" stroke="#0d2b1f" stroke-width="2"/>`,
  ),
  thumb(
    `<rect width="320" height="200" fill="#0d2b1f"/><path d="M0 150Q160 110 320 150V200H0Z" fill="#164430"/><rect x="156" y="104" width="8" height="50" fill="#5a3a22"/><circle cx="160" cy="92" r="34" fill="#2f7a4a"/><circle cx="142" cy="100" r="20" fill="#3d8f55"/><circle cx="178" cy="80" r="18" fill="#4fa463"/><g fill="#c6f432"><circle cx="150" cy="86" r="5"/><circle cx="172" cy="100" r="5"/><circle cx="160" cy="70" r="5"/><circle cx="138" cy="104" r="5"/></g>`,
  ),
];
