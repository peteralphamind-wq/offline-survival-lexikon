// Zeichnungen: Tiere halten, Tierische Produkte. Aufbau siehe BILDER.md.
// Die SVG werden aus kleinen Bausteinen zusammengesetzt, damit Schrift, Pfeile und Farben überall gleich sind.
const M = 'var(--muted)';
const A = 'var(--accent)';
const G1 = 'var(--g1)';
const G2 = 'var(--g2)';
const G3 = 'var(--g3)';
const G4 = 'var(--g4)';
const svg = (h, s) => `<svg viewBox="0 0 340 ${h}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
// Text. o.a: Anker (start, middle, end), o.f: Grösse, o.b: fett, o.m: gedämpft, o.r: Drehwinkel
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.f || 13}" stroke="none" fill="${o.m ? M : 'currentColor'}" text-anchor="${o.a || 'middle'}"${o.b ? ' font-weight="700"' : ''}${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${s}</text>`;
const spitze = (x1, y1, x2, y2) => {
  const w = Math.atan2(y2 - y1, x2 - x1);
  const p = (d) => `${(x2 - 7 * Math.cos(w + d)).toFixed(1)} ${(y2 - 7 * Math.sin(w + d)).toFixed(1)}`;
  return `M${p(0.5)}L${x2} ${y2}L${p(-0.5)}`;
};
// Pfeil und Masspfeil (zwei Spitzen)
const pf = (x1, y1, x2, y2, c = M) => `<path d="M${x1} ${y1}L${x2} ${y2}${spitze(x1, y1, x2, y2)}" stroke="${c}" stroke-width="2"/>`;
const mass = (x1, y1, x2, y2, c = M) => `<path d="M${x1} ${y1}L${x2} ${y2}${spitze(x1, y1, x2, y2)}${spitze(x2, y2, x1, y1)}" stroke="${c}" stroke-width="1.5"/>`;
// Rechteck. o.c: Farbe, o.fo: Deckkraft der Füllung (0 = leer), o.rx: Eckenradius, o.sw: Strichdicke, o.d: gestrichelt
const re = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 4}" stroke="${o.s || o.c || 'currentColor'}" stroke-width="${o.sw ?? 2}"${o.fo ? ` fill="${o.c || 'currentColor'}" fill-opacity="${o.fo}"` : ''}${o.d ? ' stroke-dasharray="5 5"' : ''}/>`;
const li = (d, o = {}) => `<path d="${d}"${o.c ? ` stroke="${o.c}"` : ''}${o.sw ? ` stroke-width="${o.sw}"` : ''}${o.d ? ' stroke-dasharray="5 5"' : ''}${o.f ? ` fill="${o.f}"` : ''}${o.fo ? ` fill-opacity="${o.fo}"` : ''}/>`;
const monate = (y, x0 = 20, b = 25) => 'JFMAMJJASOND'.split('').map((m, i) => t(x0 + b * i + b / 2, y, m, { m: 1 })).join('');
const raster = (y1, y2, x0 = 20, b = 25) => li(Array.from({ length: 13 }, (_, i) => `M${x0 + b * i} ${y1}L${x0 + b * i} ${y2}`).join(''), { c: 'var(--line)', sw: 1 });

export default [
  // ---------- Tiere halten ----------
  {
    wo: 'tiere/huehner',
    nach: 'Stall und Auslauf',
    titel: 'Hühnerstall im Schnitt: Die Sitzstange liegt höher als das Legenest, oben zieht feuchte Luft ab, die Klappe ist abends zu und der Zaun reicht 30 cm in den Boden.',
    alt: 'Schnitt durch einen Hühnerstall: links das Legenest am Boden, rechts höher die Sitzstange von 4 bis 5 cm Breite, unter dem Dach eine Lüftung, an der Wand eine Schiebeklappe, daneben ein Zaun, der 30 cm tief eingegraben ist',
    svg: svg(258,
      li('M10 184L330 184', { c: M, sw: 1.5 })
      + li('M40 184L40 78M200 150L200 66M30 82L212 56')
      + pf(182, 64, 226, 50, A) + t(232, 44, 'Lüftung oben', { a: 'start' })
      + re(50, 142, 42, 30, { c: G1, fo: 0.18 }) + li('M54 172L54 184M88 172L88 184', { sw: 2 }) + t(71, 162, 'Nest')
      + li('M92 142L132 142', { c: M, sw: 1.5, d: 1 }) + mass(126, 140, 126, 116) + t(120, 133, 'höher', { a: 'end' })
      + li('M140 184L140 120', { sw: 2 }) + re(133, 108, 14, 11, { c: G2, fo: 0.3, rx: 3 })
      + t(140, 100, 'Sitzstange') + t(152, 131, '4–5 cm', { a: 'start', m: 1 })
      + re(196, 118, 8, 32, { c: A, fo: 0.4, rx: 2 }) + pf(214, 122, 214, 148, A)
      + t(224, 124, 'Klappe:', { a: 'start' }) + t(224, 140, 'abends zu', { a: 'start' })
      + li('M300 104L300 184', { sw: 2 }) + li('M300 184L300 212', { c: A, sw: 3 })
      + li('M294 112L306 124M294 128L306 140M294 144L306 156M294 160L306 172', { c: M, sw: 1.5 })
      + t(300, 96, 'Zaun') + mass(288, 187, 288, 212) + t(280, 205, '30 cm tief', { a: 'end' })
      + t(20, 234, 'Stange: 20–25 cm Platz pro Huhn', { a: 'start', m: 1 })
      + t(20, 251, 'Ein Nest für 4–5 Hennen', { a: 'start', m: 1 })),
  },
  {
    wo: 'tiere/huehner',
    nach: 'Kennzahlen',
    titel: 'Platz für vier Hühner im Grundriss: 1 m² Stall genügt für die Nacht, im Auslauf braucht es 10 m² pro Huhn, damit das Gras bleibt.',
    alt: 'Massstäblicher Grundriss: ein kleines Quadrat von 1 Quadratmeter als Stall für vier Hühner neben einem grossen Rechteck von 8 auf 5 Metern, also 40 Quadratmeter Auslauf; darunter der Tagesbedarf pro Huhn',
    svg: svg(212,
      t(20, 18, 'Beispiel: 4 Hühner', { a: 'start', b: 1 })
      + re(104, 34, 208, 130, { c: G2, fo: 0.15 }) + re(78, 86, 26, 26, { c: G1, fo: 0.35, rx: 2 })
      + t(208, 94, 'Auslauf 40 m²', { b: 1, f: 14 }) + t(208, 112, '10 m² pro Huhn', { m: 1 })
      + t(70, 96, 'Stall', { a: 'end' }) + t(70, 112, '1 m²', { a: 'end' })
      + t(208, 28, '8 m', { m: 1 }) + t(318, 103, '5 m', { a: 'start', m: 1 })
      + t(20, 186, 'Pro Huhn am Tag: 110–130 g Futter,', { a: 'start' })
      + t(20, 203, '2–3 dl Wasser, im Sommer 5 dl', { a: 'start' })),
  },
  {
    wo: 'tiere/enten-und-gaense',
    nach: 'Stall, Platz und Wasser',
    titel: 'Platz im gleichen Massstab: Der Stall ist klein, die Gänseweide gross. Im Wasser müssen Enten und Gänse den ganzen Kopf eintauchen können.',
    alt: 'Oben ein massstäblicher Flächenvergleich: grosses Quadrat für 100 Quadratmeter Weide pro Gans, daneben winzige Quadrate für 1 Quadratmeter Stall pro Gans und einen halben pro Ente. Unten eine Ente, die den Kopf ganz in eine Wanne mit Wasser taucht',
    svg: svg(270,
      re(20, 14, 120, 120, { c: G2, fo: 0.15 }) + t(80, 66, 'Weide', { b: 1, f: 14 }) + t(80, 84, '100 m²') + t(80, 101, 'pro Gans', { m: 1 })
      + re(160, 40, 12, 12, { c: G1, fo: 0.45, rx: 1, sw: 1.5 }) + t(182, 51, 'Stall: 1 m² pro Gans', { a: 'start' })
      + re(162, 80, 8.5, 8.5, { c: G1, fo: 0.45, rx: 1, sw: 1.5 }) + t(182, 89, 'Stall: ½ m² pro Ente', { a: 'start' })
      + t(160, 124, 'gleicher Massstab', { a: 'start', m: 1 })
      + li('M10 250L330 250', { c: M, sw: 1.5 })
      + li('M30 196L36 250L116 250L122 196') + li('M33 212L119 212L116 248L36 248Z', { c: G3, sw: 1, f: G3, fo: 0.25 })
      + '<ellipse cx="164" cy="200" rx="34" ry="19" fill="currentColor" stroke="none"/>'
      + li('M192 190L206 180L198 200Z', { f: 'currentColor', sw: 1 })
      + li('M138 196Q112 190 104 222', { sw: 11 })
      + '<circle cx="102" cy="228" r="9" fill="currentColor" stroke="none"/>'
      + li('M95 232L80 240L92 222Z', { c: G1, f: G1, sw: 1.5 })
      + li('M158 218L158 250L150 250M172 218L172 250L164 250', { c: G1, sw: 2.5 })
      + t(216, 196, 'Ganzer Kopf', { a: 'start' }) + t(216, 213, 'muss eintauchen.', { a: 'start' })
      + t(216, 236, 'Wannenwasser', { a: 'start', m: 1 }) + t(216, 253, 'täglich wechseln', { a: 'start', m: 1 })
      + li('M10 152L330 152', { c: 'var(--line)', sw: 1 })),
  },
  {
    wo: 'tiere/schafe',
    nach: 'Pflege durchs Jahr',
    titel: 'Das Schafjahr im Überblick: Decken im Herbst, Lammen und Schur im Frühling, im Winter Heu. Die Monate verschieben sich je nach Höhe und Rasse.',
    alt: 'Monatsband von Januar bis Dezember: Heu von November bis April, Weide von Mai bis Oktober, Lammen im März und April, Schur im Mai, Decken im Oktober und November mit rund 150 Tagen Tragzeit bis zum Lammen, Lämmer schlachten im Herbst',
    svg: svg(212,
      raster(28, 178) + monate(20)
      + re(20, 34, 100, 20, { c: A, fo: 0.3, rx: 3, sw: 1.5 }) + re(120, 34, 150, 20, { c: G2, fo: 0.3, rx: 3, sw: 1.5 }) + re(270, 34, 50, 20, { c: A, fo: 0.3, rx: 3, sw: 1.5 })
      + t(70, 49, 'Heu') + t(195, 49, 'Weide') + t(295, 49, 'Heu')
      + re(70, 68, 50, 20, { c: G1, fo: 0.45, rx: 3, sw: 1.5 }) + t(127, 83, 'Lammen', { a: 'start' })
      + re(245, 68, 50, 20, { c: G4, fo: 0.45, rx: 3, sw: 1.5 }) + t(238, 83, 'Decken', { a: 'end' })
      + li('M270 90L270 102L320 102', { c: M, sw: 2 }) + li('M20 102L95 102L95 91' + spitze(95, 102, 95, 91), { c: M, sw: 2 })
      + t(182, 107, 'trächtig rund 150 Tage', { m: 1 })
      + re(120, 120, 25, 20, { c: G3, fo: 0.45, rx: 3, sw: 1.5 }) + t(152, 135, 'Schur, wenn frostfrei', { a: 'start' })
      + re(220, 150, 75, 20, { c: 'var(--danger)', fo: 0.3, rx: 3, sw: 1.5 }) + t(213, 165, 'Lämmer schlachten', { a: 'end' })
      + t(20, 200, 'Klauen schneiden: 2- bis 3-mal im Jahr', { a: 'start', m: 1 })),
  },
  {
    wo: 'tiere/ziegen',
    nach: 'Stall und Zaun',
    titel: 'Ziegen brauchen einen trockenen Unterstand mit erhöhtem Liegeplatz und einen straffen Zaun von mindestens 1,2 m. Was am Zaun steht, wird zur Treppe.',
    alt: 'Ansicht: links ein offener Unterstand mit Pultdach, Stroh und einem Podest als Liegeplatz; rechts ein Zaun mit vier Drähten, 1,2 Meter hoch; eine Kiste direkt am Zaun ist durchgestrichen',
    svg: svg(226,
      li('M10 190L330 190', { c: M, sw: 1.5 })
      + li('M30 190L30 96M22 92L156 112M146 111L146 190')
      + li('M36 186Q42 178 48 186Q54 178 60 186Q66 178 72 186Q78 178 84 186Q90 178 96 186Q102 178 108 186Q114 178 120 186Q126 178 132 186Q138 178 142 186', { c: A, sw: 2 })
      + li('M40 152L92 152M46 152L46 182M86 152L86 182', { sw: 3 }) + t(66, 145, 'Podest')
      + t(90, 62, 'Unterstand', { b: 1 }) + t(90, 79, 'trocken, zugfrei, Stroh', { m: 1 })
      + t(90, 210, 'ab 2 m² pro Ziege', { m: 1 })
      + li('M186 190L186 100M246 190L246 100M306 190L306 100', { sw: 3 })
      + li('M186 108L306 108M186 132L306 132M186 156L306 156M186 178L306 178', { c: M, sw: 1.5 })
      + t(246, 90, 'Zaun, straff')
      + mass(320, 100, 320, 190) + t(334, 145, 'mind. 1,2 m', { r: -90 })
      + re(200, 164, 30, 26, { c: 'var(--danger)', rx: 2 }) + li('M196 160L234 194M234 160L196 194', { c: 'var(--danger)', sw: 2.5 })
      + t(246, 210, 'Kiste = Treppe')),
  },
];
