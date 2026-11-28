// Alle Symbole als Inline-SVG: nichts wird nachgeladen.
// Raster 24 × 24, Strich 1.8, runde Enden. Neue Symbole bitte im selben Strich zeichnen.
const P = {
  // Kategorien
  wasser: '<path d="M12 3s6 6.2 6 10.6a6 6 0 0 1-12 0C6 9.2 12 3 12 3z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.4"/>',
  anbau: '<path d="M12 21v-8"/><path d="M12 13c0-3.6-2.6-6-7.5-6 0 4 2.6 6 7.5 6z"/><path d="M12 16c0-3 2.2-5.5 7.5-5.5 0 3.6-2.6 5.5-7.5 5.5z"/>',
  tiere: '<path d="M7.8 8.8h8.4l-.6 7a3.6 3.6 0 0 1-7.2 0z"/><path d="M7.9 9.8 3.8 9c0 2.2 1.5 3.5 4.3 3.5M16.1 9.8l4.1-.8c0 2.2-1.5 3.5-4.3 3.5"/><path d="M8.8 8.8C7.2 7.7 6.5 6 7 4M15.2 8.8C16.8 7.7 17.5 6 17 4"/><path d="M10.8 16.4h.01M13.2 16.4h.01"/>',
  tierprodukte: '<path d="M2.8 11.2 13.6 4.6c4 .4 6.8 3 7.6 6.6v7.6H2.8z"/><path d="M2.8 11.2h18.4"/><circle cx="8.2" cy="15" r="1.5"/><path d="M13 11.2a2 2 0 0 0 4 0"/>',
  vorrat: '<path d="M8 3h8v3H8z"/><path d="M7 6h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M5 11h14M5 16h14"/>',
  feuer: '<path d="M12 3c1 3.6 5.5 5.6 5.5 10.8a5.5 5.5 0 0 1-11 0c0-2.1 1-3.7 2.2-4.8.3 1.6 1 2.4 2 2.8C10.4 9.2 11 5.6 12 3z"/>',
  jagd: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
  unterschlupf: '<path d="M2.5 20 12 4l9.5 16z"/><path d="M9 20l3-6 3 6"/>',
  medizin: '<path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/>',
  werkzeug: '<g transform="rotate(40 12 12)"><path d="M9.6 2.2v19.6"/><path d="M9.6 5.2h3.4l5-2.4c1.5 3.3 1.5 6.7 0 10l-5-2.4H9.6"/></g>',
  orientierung: '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/>',
  psyche: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  signale: '<circle cx="12" cy="12" r="1.5"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  wetter: '<path d="M7.4 20.2a3.9 3.9 0 0 1-.5-7.77A5.2 5.2 0 0 1 17 13.5a3.4 3.4 0 0 1-.4 6.7z"/><path d="M12.7 7.3a3.5 3.5 0 1 1 6.6 2.1"/><path d="M16 1.7v1.2M22.3 8.1h-1.2M20.5 3.6l-.9.9M11.5 3.6l.9.9"/>',
  seele: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M5.6 5.6l3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.5 14.5l-3.9 3.9"/>',
  recht: '<path d="M12 4v16M7.5 20h9M5 7h14"/><path d="M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
  kalender: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
  nachbarn: '<circle cx="8.5" cy="8" r="3"/><path d="M2.5 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.2a5 5 0 0 1 5 5.8"/>',
  energie: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
  // Bedienung
  buch: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 21H20v-3"/>',
  suche: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5l-4.5-4.5"/>',
  merken: '<path d="M6.5 3.5h11v17L12 16.5l-5.5 4z"/>',
  notfall: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.2h.01"/>',
  zurueck: '<path d="M15 5l-7 7 7 7"/>',
  weiter: '<path d="M9 5l7 7-7 7"/>',
  zahnrad: '<path d="M3.5 8h8.5M17.5 8h3M3.5 16h3M12 16h8.5"/><circle cx="14.7" cy="8" r="2.6"/><circle cx="9.3" cy="16" r="2.6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  haken: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  telefon: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>',
  stift: '<path d="M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19z"/><path d="M14 6.5l3.5 3.5"/>',
  lampe: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.3 1-1.8A6 6 0 0 0 12 3z"/>',
  download: '<path d="M12 3.5v12M7 11l5 5 5-5M4.5 20.5h15"/>',
};

export function icon(name, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ''}</svg>`;
}
