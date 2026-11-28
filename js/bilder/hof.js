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
const gitter = (xs, y1, y2) => li(xs.map((x) => `M${x} ${y1}L${x} ${y2}`).join(''), { c: 'var(--line)', sw: 1 });
const raster = (y1, y2, x0 = 20, b = 25) => li(Array.from({ length: 13 }, (_, i) => `M${x0 + b * i} ${y1}L${x0 + b * i} ${y2}`).join(''), { c: 'var(--line)', sw: 1 });

// Station eines Ablaufs: Nummer, Bildzeichen (um den Ursprung gezeichnet, 50 hoch), Zeilen (erste fett)
const st = (cx, y, n, bild, z) => `<circle cx="${cx - 36}" cy="${y + 8}" r="9" stroke="var(--accent)" stroke-width="1.5"/>${t(cx - 36, y + 12.5, n, { f: 12, b: 1 })}<g transform="translate(${cx} ${y})">${bild}</g>${z.map((x, i) => t(cx, y + 70 + i * 16, x, i ? { m: 1 } : { b: 1 })).join('')}`;
const weiter = (cx, y, d = 110) => pf(cx + 30, y + 28, cx + d - 52, y + 28);
// Milch und Käsemasse: currentColor mit wenig Deckkraft, damit sie hell wie dunkel als helle Fläche lesbar bleibt
const fl = (d, c = 'currentColor', o = 0.32) => `<path d="${d}" fill="${c}" fill-opacity="${o}" stroke="none"/>`;
const topf = (inhalt = '') => `${inhalt}<path d="M-18 16L-18 38Q-18 42 -14 42L14 42Q18 42 18 38L18 16ZM-18 22L-24 22M18 22L24 22"/>`;
const imTopf = (y, c, o) => fl(`M-17 ${y}L-17 38Q-17 41 -14 41L14 41Q17 41 17 38L17 ${y}Z`, c, o);
const flamme = '<path d="M-12 53L-8 47L-4 53L0 47L4 53L8 47L12 53" stroke="var(--g1)" stroke-width="2"/>';
const dampf = '<path d="M-8 10Q-12 6 -8 2M0 10Q-4 6 0 2M8 10Q4 6 8 2" stroke="var(--muted)" stroke-width="1.5"/>';
const glas = (inhalt = '') => `${inhalt}<path d="M-11 12L-11 42Q-11 46 -7 46L7 46Q11 46 11 42L11 12Z"/><path d="M-13 8L13 8" stroke-width="4"/>`;
const imGlas = (y, c, o) => fl(`M-10 ${y}L10 ${y}L10 42Q10 45 7 45L-7 45Q-10 45 -10 42Z`, c, o);
const schale = (inhalt = '') => `${inhalt}<path d="M-25 18L-19 44L19 44L25 18"/>`;
const inSchale = (y, c, o) => { const d = 25 - (y - 18) * 6 / 26; return fl(`M${-d} ${y}L-19 44L19 44L${d} ${y}Z`, c, o); };
const wolke = () => '<path d="M-16 40Q-27 40 -24 29Q-27 18 -14 18Q-12 8 0 10Q10 4 16 14Q27 14 24 27Q28 40 16 40Z" fill="currentColor" fill-opacity="0.2" stroke-width="2"/>';
const uhr = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="var(--surface)" stroke-width="1.5"/><path d="M${x} ${y - 4}L${x} ${y}L${x + 3} ${y + 2}" stroke-width="1.5"/>`;

export default [
  // ---------- Tiere halten ----------
  {
    wo: 'tiere/huehner',
    nach: 'Stall und Auslauf',
    titel: 'Hühnerstall im Schnitt: Die Sitzstange liegt höher als das Legenest, oben zieht feuchte Luft ab, die Klappe ist abends zu und der Zaun reicht 30 cm in den Boden.',
    alt: 'Schnitt durch einen Hühnerstall: links das Legenest am Boden, rechts höher die Sitzstange von 4 bis 5 cm Breite, unter dem Dach eine Lüftung, an der Wand eine Schiebeklappe, daneben ein Zaun, der 30 cm tief eingegraben ist',
    svg: svg(258,
      li('M10 184L330 184', { c: M, sw: 1.5 })
      + li('M40 184L40 78M200 150L200 76M30 82L212 56')
      + pf(168, 78, 234, 60, A) + t(240, 58, 'Lüftung oben', { a: 'start' })
      + re(50, 142, 42, 30, { c: G1, fo: 0.18 }) + li('M54 172L54 184M88 172L88 184', { sw: 2 }) + t(71, 162, 'Nest')
      + li('M92 142L122 142', { c: M, sw: 1.5, d: 1 }) + mass(112, 140, 112, 116) + t(106, 133, 'höher', { a: 'end' })
      + li('M132 184L132 120', { sw: 2 }) + re(125, 108, 14, 11, { c: G2, fo: 0.3, rx: 3 })
      + t(132, 100, 'Sitzstange') + t(145, 131, '4–5 cm', { a: 'start', m: 1 })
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
      + li('M10 250L204 250', { c: M, sw: 1.5 })
      + li('M30 196L36 250L116 250L122 196') + li('M33 212L119 212L116 248L36 248Z', { c: G3, sw: 1, f: G3, fo: 0.25 })
      + '<ellipse cx="164" cy="200" rx="34" ry="19" fill="currentColor" stroke="none"/>'
      + li('M192 190L204 183L198 200Z', { f: 'currentColor', sw: 1 })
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
  {
    wo: 'tiere/rinder',
    nach: 'Kennzahlen',
    titel: 'Was eine Kuh am Tag braucht und gibt: Das Wasser allein sind fünf bis zehn Eimer, die jemand tragen muss.',
    alt: 'Mengenbild: links zehn Eimer zu je zehn Litern für 50 bis 100 Liter Wasser und darunter 60 bis 80 Kilo Gras oder 15 bis 20 Kilo Heu, in der Mitte eine Kuh, rechts ein bis anderthalb Eimer für 10 bis 15 Liter Milch',
    svg: svg(214,
      t(64, 18, 'Wasser', { b: 1 })
      + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const x = 14 + (i % 5) * 20, y = 28 + Math.floor(i / 5) * 24; return li(`M${x} ${y}L${x + 3} ${y + 17}L${x + 13} ${y + 17}L${x + 16} ${y}Z`, { c: G3, sw: 1.5, f: G3, fo: i < 5 ? 0.6 : 0.15 }); }).join('')
      + t(64, 92, '50–100 l', {}) + t(64, 108, '5–10 Eimer', { m: 1 })
      + re(22, 126, 84, 12, { c: G2, fo: 0.4, rx: 2, sw: 1.5 }) + t(64, 156, 'Gras 60–80 kg', {}) + t(64, 172, 'oder Heu 15–20 kg', { m: 1 })
      + pf(118, 60, 134, 82) + pf(118, 132, 134, 112)
      + li('M140 148L240 148', { c: M, sw: 1.5 })
      + '<g fill="currentColor" stroke="none"><rect x="154" y="78" width="76" height="40" rx="14"/><path d="M158 80L146 74L134 80L128 96Q128 102 136 102L146 100L160 108Z"/><path d="M146 76L152 66L154 78Z"/><rect x="160" y="110" width="8" height="38" rx="2"/><rect x="173" y="110" width="8" height="38" rx="2"/><rect x="206" y="110" width="8" height="38" rx="2"/><rect x="218" y="110" width="8" height="38" rx="2"/></g>'
      + '<ellipse cx="197" cy="121" rx="9" ry="7" fill="var(--g1)" stroke="none"/>'
      + li('M229 88Q236 98 233 120', { sw: 2.5 })
      + pf(240, 100, 256, 100)
      + t(292, 66, 'Milch', { b: 1 })
      + li('M268 78L271 95L281 95L284 78Z', { sw: 1.5, f: 'currentColor', fo: 0.32 }) + li('M296 78L299 95L309 95L312 78Z', { sw: 1.5 }) + li('M297.5 87L310.5 87L309 95L299 95Z', { sw: 1, f: 'currentColor', fo: 0.32 })
      + t(292, 116, '10–15 l') + t(292, 132, 'nur mit Gras', { m: 1 }) + t(292, 148, 'und Heu', { m: 1 })
      + t(20, 200, 'Winter: 3–4 t Heu pro Kuh. Land: rund 1 ha.', { a: 'start' })),
  },
  {
    wo: 'tiere/rinder',
    nach: 'Kalben und Melken',
    titel: 'Der Jahreskreis der Kuh: nach dem Kalben rund zehn Monate melken, zwei Monate trocken stehen. Damit jedes Jahr ein Kalb kommt, muss sie rund drei Monate nach dem Kalben wieder trächtig sein.',
    alt: 'Zeitband über zwölf Monate von einem Kalb zum nächsten: oben zehn Monate melken und zwei Monate trocken, darunter gut neun Monate Tragzeit, die im dritten Monat beginnt',
    svg: svg(176,
      t(14, 18, 'Kalb', { a: 'start', b: 1 }) + t(326, 18, 'nächstes Kalb', { a: 'end', b: 1 })
      + '<circle cx="20" cy="31" r="5" fill="var(--accent)" stroke="none"/><circle cx="320" cy="31" r="5" fill="var(--accent)" stroke="none"/>'
      + raster(40, 108, 20, 25)
      + re(20, 44, 250, 22, { c: G3, fo: 0.35, rx: 3, sw: 1.5 }) + t(145, 60, 'melken: rund 10 Monate')
      + re(270, 44, 50, 22, { c: M, fo: 0.25, rx: 3, sw: 1.5 }) + t(295, 59, 'trocken', { f: 12 })
      + re(95, 76, 225, 22, { c: G4, fo: 0.35, rx: 3, sw: 1.5 }) + t(207, 92, 'trächtig: gut 9 Monate') + t(88, 92, 'decken', { a: 'end' })
      + [0, 3, 6, 9, 12].map((m) => t(20 + m * 25, 124, m, { m: 1 })).join('')
      + t(170, 142, 'Monate nach dem Kalben', { m: 1 })
      + t(170, 166, 'Melken: zweimal täglich, etwa alle 12 Stunden')),
  },
  {
    wo: 'tiere/schweine',
    nach: 'Lohnt es sich für dich?',
    titel: 'Der einfachste Weg zum Schwein: zwei Ferkel im Frühling, fünf bis sieben Monate Mast, schlachten im Spätherbst, wenn es kalt genug ist.',
    alt: 'Monatsband mit einem ansteigenden Keil: im April zwei Ferkel von 25 Kilo, Mast über fünf bis sieben Monate, im November Schlachtung bei 100 Kilo',
    svg: svg(196,
      raster(28, 132) + monate(20)
      + li('M95 132L95 112L270 52L270 132Z', { c: G1, sw: 2, f: G1, fo: 0.3 })
      + li('M20 132L320 132', { c: M, sw: 1.5 })
      + t(92, 104, '25 kg', { b: 1 }) + t(272, 44, '100 kg', { b: 1 })
      + t(196, 122, 'Mast 5–7 Monate')
      + t(92, 150, '2 Ferkel holen') + t(92, 166, 'im Frühling', { m: 1 })
      + t(270, 150, 'schlachten') + t(270, 166, 'im Spätherbst', { m: 1 })
      + t(20, 187, 'Futter: 2–3 kg Getreide oder Ersatz am Tag', { a: 'start', m: 1 })),
  },
  {
    wo: 'tiere/schweine',
    nach: 'Stall und Auslauf',
    titel: 'Schweineauslauf im Grundriss: Strohnest in der Hütte, Kotecke weit davon entfernt, Suhle und Schatten für heisse Tage, Wasser immer da. Der Zaun ist aus Brettern oder Stangen und unten eingegraben; Stromdrähte gehen nur mit eigenem Strom.',
    alt: 'Grundriss eines mit Brettern oder Stangen eingezäunten Auslaufs: oben links die Hütte mit Strohnest, oben rechts die Kotecke, unten links eine Suhle, unten rechts Trog und Wasser',
    svg: svg(204,
      re(20, 14, 300, 160, { rx: 6, d: 1, c: M })
      + re(30, 26, 92, 70, { c: A, fo: 0.2 }) + t(76, 50, 'Hütte', { b: 1 }) + t(76, 67, 'Strohnest') + t(76, 84, '1 m² je Tier', { m: 1 })
      + re(250, 26, 60, 50, { c: M, fo: 0.25 }) + t(280, 56, 'Kotecke')
      + mass(128, 62, 244, 62) + t(186, 54, 'weit auseinander', { m: 1 })
      + '<ellipse cx="82" cy="136" rx="50" ry="24" fill="var(--g3)" fill-opacity="0.25" stroke="var(--g3)" stroke-width="2"/>' + t(82, 133, 'Suhle', { b: 1 }) + t(82, 149, 'ab 25 °C', { m: 1 })
      + t(140, 140, 'und Schatten', { a: 'start' })
      + re(240, 118, 70, 14, { rx: 2 }) + t(275, 110, 'Trog')
      + '<circle cx="298" cy="154" r="9" fill="var(--g3)" fill-opacity="0.5" stroke="var(--g3)" stroke-width="2"/>' + t(283, 159, 'Wasser', { a: 'end' })
      + t(20, 194, 'Zaun: Bretter oder Stangen, unten eingegraben', { a: 'start', m: 1 })),
  },
  {
    wo: 'tiere/kaninchen',
    nach: 'Nachwuchs',
    titel: 'Vom Decken bis zum Schlachten: 31 Tage Tragzeit, mit drei Wochen aus dem Nest, mit sechs bis acht Wochen absetzen, mit zehn bis zwölf Wochen die Geschlechter trennen.',
    alt: 'Zeitstrahl: Decken, nach 31 Tagen der Wurf, drei Wochen später verlassen die Jungen das Nest, mit sechs bis acht Wochen absetzen, mit zehn bis zwölf Wochen Böcke und Häsinnen trennen, mit drei bis fünf Monaten schlachtreif bei 2,5 bis 3 Kilo',
    svg: svg(176,
      pf(20, 92, 328, 92)
      + re(20, 86, 48, 12, { c: G4, fo: 0.5, rx: 2, sw: 1.5 }) + t(44, 116, '31 Tage', { m: 1 })
      + t(14, 74, 'Decken', { a: 'start' })
      + li('M68 58L68 84M100 100L100 126M145 72L145 84M189 100L189 126M260 72L260 84', { c: M, sw: 1.5 })
      + '<circle cx="68" cy="92" r="6" fill="var(--g1)" stroke="none"/>' + t(68, 50, 'Wurf', { b: 1 })
      + '<circle cx="100" cy="92" r="4" fill="currentColor" stroke="none"/>' + t(92, 140, '3 Wochen:') + t(92, 156, 'aus dem Nest', { m: 1 })
      + re(134, 86, 22, 12, { c: G2, fo: 0.6, rx: 2, sw: 1.5 }) + t(145, 48, '6–8 Wochen:') + t(145, 64, 'absetzen', { m: 1 })
      + re(178, 86, 22, 12, { c: G3, fo: 0.6, rx: 2, sw: 1.5 }) + t(198, 140, '10–12 Wochen:') + t(198, 156, 'Böcke trennen', { m: 1 })
      + re(211, 86, 99, 12, { c: 'var(--danger)', fo: 0.4, rx: 2, sw: 1.5 }) + t(258, 32, '3–5 Monate:') + t(258, 48, 'schlachtreif,', { m: 1 }) + t(258, 64, '2,5–3 kg', { m: 1 })),
  },
  {
    wo: 'tiere/kaninchen',
    nach: 'Stall und Gehege',
    titel: 'Freigehege im Schnitt: Das Gitter reicht 50 cm in den Boden und das Gehege ist oben zu. So gräbt sich kein Kaninchen hinaus und kein Fuchs hinein.',
    alt: 'Schnitt durch ein Freigehege: seitliche Gitter, die 50 cm unter die Erde reichen, eine Abdeckung oben, innen ein Versteck und ein erhöhtes Brett',
    svg: svg(206,
      li('M10 136L330 136', { c: M, sw: 1.5 })
      + li('M64 60L64 136M276 60L276 136M64 60L276 60', { d: 1, sw: 2 })
      + li('M64 136L64 186M276 136L276 186', { c: A, sw: 3.5 })
      + t(170, 48, 'oben abgedeckt')
      + re(76, 98, 56, 38, { c: G1, fo: 0.2 }) + li('M98 136L98 118Q104 110 110 118L110 136', { sw: 2 }) + t(104, 90, 'Versteck')
      + li('M188 112L244 112M196 112L196 136M236 112L236 136', { sw: 3 }) + t(216, 102, 'Brett')
      + mass(50, 139, 50, 186) + t(42, 167, '50 cm', { a: 'end' })
      + t(170, 166, 'Gitter eingraben')
      + t(170, 200, 'Stroh, Schatten, Äste zum Nagen', { m: 1 })),
  },
  {
    wo: 'tiere/bienen',
    nach: 'Standort und Kasten',
    titel: 'Bienenkasten im Schnitt: unten der Brutraum, darüber der Honigraum, den du im Frühling aufsetzt. Der Kasten steht 30 bis 50 cm über dem Boden, das Flugloch zeigt nach Südosten, eine Hecke zwei Meter davor lenkt die Bienen nach oben.',
    alt: 'Schnitt durch einen Bienenkasten auf einem Gestell: von oben nach unten Deckel, Honigraum mit Waben, Brutraum mit Brutnest, Boden mit Flugloch; 30 bis 50 cm über dem Boden; zwei Meter vor dem Flugloch eine Hecke',
    svg: svg(246,
      li('M6 214L334 214', { c: M, sw: 1.5 })
      + re(104, 22, 112, 12, { rx: 2, c: 'currentColor', fo: 0.25 })
      + re(110, 34, 100, 46, { rx: 1 }) + li([0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${121 + i * 11} 41L${121 + i * 11} 74`).join(''), { c: A, sw: 4 })
      + re(110, 80, 100, 64, { rx: 1 }) + li([0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${121 + i * 11} 87L${121 + i * 11} 138`).join(''), { c: M, sw: 4 })
      + '<ellipse cx="160" cy="116" rx="34" ry="20" fill="var(--g1)" fill-opacity="0.45" stroke="var(--g1)" stroke-width="1.5"/>'
      + re(106, 144, 108, 10, { rx: 2, c: 'currentColor', fo: 0.25 }) + li('M106 152L88 156', { sw: 3 })
      + li('M122 154L122 214M198 154L198 214', { sw: 3 })
      + li('M216 28L230 28M210 56L230 56M210 112L230 112M214 149L230 149', { c: M, sw: 1.5 })
      + t(234, 32, 'Deckel', { a: 'start' }) + t(234, 60, 'Honigraum', { a: 'start' }) + t(234, 116, 'Brutraum', { a: 'start' }) + t(234, 153, 'Boden', { a: 'start' })
      + mass(226, 160, 226, 212) + t(234, 191, '30–50 cm', { a: 'start' })
      + re(12, 96, 18, 118, { c: G2, fo: 0.35, rx: 8 }) + t(8, 86, 'Hecke', { a: 'start' })
      + pf(102, 146, 62, 74, A)
      + t(72, 176, 'Flugloch') + t(72, 192, 'nach Südost', { m: 1 })
      + mass(32, 226, 104, 226) + t(68, 242, '2 m')),
  },
  {
    wo: 'tiere/bienen',
    nach: 'Das Bienenjahr',
    titel: 'Das Bienenjahr als Monatsband: Die Arbeit gegen die Varroamilbe (rot) ist so wichtig wie die Honigernte. Sie geht ohne Säure: Drohnenbrut ausschneiden, Ableger bilden, Brutpause. Ameisen- und Oxalsäure kommen nur dazu, falls du noch welche hast.',
    alt: 'Monatsband: Februar und März Reinigungsflug und Gewicht prüfen, April und Mai Honigraum aufsetzen, April bis Juni Drohnenbrut ausschneiden, Mai und Juni Schwarmkontrolle alle sieben bis neun Tage und Ableger bilden, Juni und Juli Honig ernten, Ende Juli und August Brutpause und Vorrat sichern, September schwache Völker vereinigen, November und Dezember Ruhe. Fusszeile: Ameisen- und Oxalsäure nur, falls noch vorhanden',
    svg: svg(292,
      raster(28, 246) + monate(20)
      + re(45, 34, 50, 16, { c: G3, fo: 0.45, rx: 3, sw: 1.5 }) + t(101, 47, 'Reinigungsflug, Gewicht prüfen', { a: 'start' })
      + re(95, 60, 50, 16, { c: G2, fo: 0.45, rx: 3, sw: 1.5 }) + t(151, 73, 'Honigraum aufsetzen', { a: 'start' })
      + re(95, 86, 75, 16, { c: 'var(--danger)', fo: 0.45, rx: 3, sw: 1.5 }) + t(176, 99, 'Drohnenbrut schneiden', { a: 'start' })
      + re(120, 112, 50, 16, { c: G4, fo: 0.45, rx: 3, sw: 1.5 }) + t(176, 125, 'Schwarmkontrolle', { a: 'start' }) + t(176, 141, 'alle 7–9 Tage, Ableger', { a: 'start', m: 1 })
      + re(145, 152, 50, 16, { c: A, fo: 0.5, rx: 3, sw: 1.5 }) + t(201, 165, 'Honig ernten', { a: 'start' })
      + re(188, 178, 32, 16, { c: 'var(--danger)', fo: 0.45, rx: 3, sw: 1.5 }) + t(182, 191, 'Brutpause, Vorrat sichern', { a: 'end' })
      + re(220, 204, 25, 16, { c: 'var(--danger)', fo: 0.45, rx: 3, sw: 1.5 }) + t(214, 217, 'Schwache Völker vereinigen', { a: 'end' })
      + re(270, 230, 50, 16, { c: G3, fo: 0.45, rx: 3, sw: 1.5 }) + t(264, 243, 'In Ruhe lassen', { a: 'end' })
      + t(20, 266, 'Ameisen- und Oxalsäure nur, falls noch vorhanden:', { a: 'start', m: 1, f: 12 })
      + t(20, 282, 'August, September und im Winter ohne Brut', { a: 'start', m: 1, f: 12 })),
  },
  // ---------- Tierische Produkte ----------
  {
    wo: 'tierprodukte/milch-verarbeiten',
    nach: 'Schritt für Schritt',
    titel: 'Der Weg der Milch: sauber melken, abseihen, zum Trinken einmal aufkochen, sofort kühlen und im Brunnen oder Bach kalt stellen.',
    alt: 'Ablauf in fünf Stationen: 1 melken und die ersten Strahlen ansehen, 2 durch ein sauberes Tuch abseihen, 3 einmal aufkochen, bis die Milch hochsteigt, 4 in kaltem fliessendem Wasser kühlen, 5 im Brunnentrog oder Bach kalt stellen: unter 5 Grad hält sie roh zwei bis drei Tage, abgekocht drei bis fünf Tage',
    svg: svg(246,
      st(60, 10, 1, '<path d="M-15 12L-11 44L11 44L15 12Z"/><path d="M-15 12Q0 -10 15 12" stroke-width="1.5"/>' + fl('M-13.3 26L-11 44L11 44L13.3 26Z'), ['Melken', 'erste Strahlen', 'ansehen'])
      + weiter(60, 10)
      + st(170, 10, 2, '<path d="M-13 26L-13 46L13 46L13 26"/><path d="M-20 20Q0 40 20 20" stroke="var(--accent)"/><path d="M0 2L0 24" stroke-width="4"/><path d="M0 36L0 41" stroke-width="2"/>', ['Abseihen', 'durch sauberes', 'Tuch'])
      + weiter(170, 10)
      + st(280, 10, 3, topf(imTopf(24)) + dampf + flamme, ['Aufkochen', 'einmal, bis sie', 'hochsteigt'])
      + st(100, 130, 4, '<path d="M-26 22L-22 46L22 46L26 22"/>' + fl('M-24.5 31L-22 46L22 46L24.5 31Z', G3, 0.4) + '<path d="M-9 8L-9 38L9 38L9 8Z" fill="var(--surface)"/>' + fl('M-8 18L8 18L8 37L-8 37Z'), ['Sofort kühlen', 'zugedeckt in kaltes,', 'fliessendes Wasser'])
      + pf(136, 158, 196, 158)
      + st(250, 130, 5, glas(imGlas(20)), ['Im Brunnen lagern', 'unter 5 °C: roh 2–3,', 'abgekocht 3–5 Tage'])),
  },
  {
    wo: 'tierprodukte/kaese-und-joghurt',
    nach: 'Joghurt',
    titel: 'Joghurt ist eine Frage der Temperatur: aufkochen, auf 42 bis 45 Grad abkühlen, Joghurt einrühren und 6 bis 10 Stunden warm und ruhig halten.',
    alt: 'Temperaturverlauf über die Zeit: Die Kurve steigt zum Aufkochen, bleibt ein paar Minuten heiss, fällt auf 42 bis 45 Grad, dort wird Joghurt eingerührt, bleibt 6 bis 10 Stunden auf dieser Höhe und fällt am Ende beim Kühlstellen',
    svg: svg(190,
      li('M26 16L26 152L326 152' + spitze(26, 152, 326, 152), { c: M, sw: 1.5 }) + t(15, 86, 'Temperatur', { m: 1, r: -90 })
      + re(140, 94, 130, 9, { c: G1, fo: 0.35, rx: 2, sw: 0 })
      + li('M34 138L70 30L100 30L140 98L270 98L312 140', { c: G1, sw: 3 })
      + t(110, 28, 'aufkochen, ein paar', { a: 'start' }) + t(110, 44, 'Minuten heiss halten', { a: 'start' })
      + t(210, 86, '42–45 °C', { b: 1, f: 14 }) + t(212, 120, '6–10 Stunden warm,') + t(212, 136, 'nicht rühren')
      + li('M140 104L140 160', { c: M, sw: 1.5 }) + '<circle cx="140" cy="98" r="5" fill="var(--g1)" stroke="none"/>'
      + t(34, 176, '1–2 EL Joghurt pro Liter einrühren', { a: 'start' })
      + t(330, 76, 'kühl stellen', { a: 'end' }) + li('M300 82L300 122', { c: M, sw: 1.5 })),
  },
  {
    wo: 'tierprodukte/kaese-und-joghurt',
    nach: 'Einfacher Labkäse',
    titel: 'Labkäse in sechs Stationen: Milch dicklegen, Bruch schneiden, warm rühren, formen und pressen, salzen und im Keller reifen lassen.',
    alt: 'Ablauf in sechs Stationen: 1 Milch auf 32 Grad erwärmen und Lab einrühren, 2 30 bis 45 Minuten stehen lassen bis schnittfest, 3 in haselnussgrosse Würfel schneiden, 4 auf 38 bis 40 Grad erwärmen und 20 bis 30 Minuten rühren, 5 in die Form schöpfen, beschweren und wenden, 6 salzen und bei 10 bis 15 Grad reifen',
    svg: svg(246,
      st(60, 10, 1, topf(imTopf(22)) + flamme + fl('M0 0Q-6 9 0 12Q6 9 0 0Z', A, 1), ['32 °C', 'Milch erwärmen,', 'Lab einrühren'])
      + weiter(60, 10)
      + st(170, 10, 2, topf(imTopf(22)) + uhr(16, 8), ['30–45 Minuten', 'stehen lassen,', 'bis schnittfest'])
      + weiter(170, 10)
      + st(280, 10, 3, topf(imTopf(22)) + '<path d="M-9 22L-9 41M0 22L0 41M9 22L9 41M-17 31L17 31" stroke-width="1.5"/><path d="M6 2L10 16" stroke-width="3"/>', ['Schneiden', 'Würfel wie', 'Haselnüsse'])
      + st(60, 130, 4, topf(imTopf(22, G2, 0.3)) + '<g fill="currentColor" stroke="none"><circle cx="-10" cy="30" r="2.5"/><circle cx="-3" cy="36" r="2.5"/><circle cx="5" cy="29" r="2.5"/><circle cx="11" cy="36" r="2.5"/><circle cx="-9" cy="37" r="2.5"/><circle cx="0" cy="28" r="2.5"/></g><path d="M12 26L22 2" stroke-width="2"/>' + flamme, ['38–40 °C', '20–30 Minuten', 'sanft rühren'])
      + weiter(60, 130)
      + st(170, 130, 5, fl('M-15 24L15 24L15 45L-15 45Z') + '<path d="M-16 20L-16 46L16 46L16 20"/><ellipse cx="0" cy="15" rx="12" ry="8" fill="var(--muted)" stroke="none"/><path d="M-20 38L-25 44M20 38L25 44" stroke="var(--g3)" stroke-width="2"/>', ['Formen', 'beschweren,', 'oft wenden'])
      + weiter(170, 130)
      + st(280, 130, 6, '<rect x="-19" y="22" width="38" height="20" rx="7" fill="var(--accent)" fill-opacity="0.5" stroke="var(--accent)" stroke-width="2"/><path d="M-26 46L26 46" stroke-width="3"/>', ['Salzen, reifen', 'im Keller bei', '10–15 °C'])),
  },
  {
    wo: 'tierprodukte/butter-und-sahne',
    nach: 'Schritt für Schritt',
    titel: 'Von der Milch zur Butter: Rahm aufsteigen lassen, abschöpfen, bei Kellertemperatur schütteln, Buttermilch abgiessen und die Butter kalt waschen.',
    alt: 'Ablauf in fünf Stationen: 1 Milch 12 bis 24 Stunden kühl stehen lassen, 2 Rahm abschöpfen und auf 12 bis 15 Grad bringen, 3 im halb vollen Glas 10 bis 30 Minuten schütteln, 4 Buttermilch abgiessen, 5 Butter mit kaltem Wasser waschen und kneten, bis das Wasser klar bleibt',
    svg: svg(246,
      st(60, 10, 1, schale(inSchale(20, A, 1) + inSchale(27, 'var(--surface)', 1) + inSchale(27)), ['12–24 Stunden', 'Milch kühl', 'stehen lassen'])
      + weiter(60, 10)
      + st(170, 10, 2, schale(inSchale(24)) + '<ellipse cx="2" cy="20" rx="9" ry="4" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.5"/><path d="M9 17L24 0" stroke="var(--accent)" stroke-width="2.5"/>', ['Abschöpfen', 'Rahm auf', '12–15 °C bringen'])
      + weiter(170, 10)
      + st(280, 10, 3, '<g transform="rotate(-18 0 28)">' + glas(imGlas(29, A, 0.6)) + '</g><path d="M-24 14Q-30 27 -24 40M26 12Q32 25 26 38" stroke="var(--muted)" stroke-width="1.5"/>', ['Schütteln', 'Glas halb voll,', '10–30 Minuten'])
      + st(100, 130, 4, glas(imGlas(30, 'currentColor', 0.2)) + '<g fill="var(--accent)" stroke="none"><circle cx="-4" cy="27" r="4"/><circle cx="4" cy="30" r="4"/><circle cx="-2" cy="34" r="4"/></g>', ['Buttermilch', 'abgiessen und', 'aufheben'])
      + pf(136, 158, 196, 158)
      + st(250, 130, 5, schale(inSchale(26, G3, 0.35)) + '<rect x="-11" y="22" width="22" height="14" rx="4" fill="var(--accent)" stroke="none"/>', ['Waschen, kneten', 'kaltes Wasser, bis', 'es klar bleibt'])),
  },
  {
    wo: 'tierprodukte/butter-und-sahne',
    nach: 'Womit du rechnen kannst',
    titel: 'Mengen im Verhältnis: Aus zehn Litern Kuhmilch wird rund ein Liter Rahm und daraus etwa 300 bis 400 g Butter.',
    alt: 'Zehn Literflaschen Milch, ein Pfeil zu einer Flasche Rahm, ein Pfeil zu einem kleinen Butterstück von 300 bis 400 Gramm',
    svg: svg(140,
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const x = 22 + (i % 5) * 19, y = 14 + Math.floor(i / 5) * 40; return fl(`M${x} ${y + 8}L${x + 13} ${y + 8}L${x + 13} ${y + 32}L${x} ${y + 32}Z`) + li(`M${x} ${y + 3}L${x} ${y + 32}L${x + 13} ${y + 32}L${x + 13} ${y + 3}`, { sw: 1.5 }); }).join('')
      + pf(124, 52, 150, 52)
      + fl('M164 42L177 42L177 66L164 66Z', A, 0.9) + li('M164 37L164 66L177 66L177 37', { sw: 1.5 })
      + pf(196, 52, 222, 52)
      + '<rect x="258" y="57" width="16" height="9" rx="2" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.5"/>'
      + t(66, 112, '10 l Kuhmilch') + t(170, 112, '1 l Rahm') + t(266, 112, '300–400 g Butter')
      + t(170, 132, 'Ziegenmilch rahmt viel schlechter auf.', { m: 1 })),
  },
  {
    wo: 'tierprodukte/schlachtung-schritt-fuer-schritt',
    nach: 'Der feste Grundsatz',
    titel: 'Der Ablauf ist bei jedem Tier gleich. Zwischen Betäuben und Entbluten darf keine Pause sein, und am Schluss muss das Fleisch sofort in die Kühle.',
    alt: 'Ablauf in sieben Schritten untereinander: vorbereiten, Tier ruhig holen, betäuben, entbluten, rupfen oder enthäuten, ausweiden, kühlen. Betäuben und Entbluten sind mit einer Klammer verbunden: ohne Pause',
    svg: svg(262,
      [['Vorbereiten', 'Platz, Messer, Wasser'], ['Ruhig holen', 'einzeln, ohne Hetze'], ['Betäuben', 'Bewusstsein sofort weg'], ['Entbluten', 'der Blutverlust tötet'], ['Rupfen, häuten', 'brühen bei 60–65 °C'], ['Ausweiden', 'Darm, Galle heil lassen'], ['Kühlen', 'abspülen, sofort kühl stellen']]
        .map(([a, b], i) => re(14, 8 + i * 36, 282, 26, i === 2 || i === 3 ? { c: A, fo: 0.15 } : { c: M, sw: 1.5 }) + t(30, 26 + i * 36, i + 1, { b: 1 }) + t(46, 26 + i * 36, a, { a: 'start', b: 1 }) + t(288, 26 + i * 36, b, { a: 'end', m: 1 }) + (i < 6 ? li(`M155 ${35 + i * 36}L155 ${43 + i * 36}`, { c: M, sw: 2 }) : '')).join('')
      + li('M302 93L310 93L310 129L302 129', { c: A, sw: 2.5 }) + t(328, 111, 'ohne Pause', { r: -90, b: 1 })),
  },
  {
    wo: 'tierprodukte/schlachtung-schritt-fuer-schritt',
    nach: 'Kühlen und prüfen',
    titel: 'Kühlgrenzen nach dem Schlachten: Fleisch höchstens 7 Grad, Geflügel und Kaninchen höchstens 4 Grad, Innereien höchstens 3 Grad.',
    alt: 'Thermometer mit einer Skala von 0 bis 10 Grad und drei Marken: 7 Grad für Fleisch, 4 Grad für Geflügel und Kaninchen, 3 Grad für Innereien',
    svg: svg(232,
      re(48, 16, 16, 172, { rx: 8 }) + '<circle cx="56" cy="200" r="15" fill="var(--g3)" stroke="currentColor" stroke-width="2"/>'
      + fl('M51 132L61 132L61 190L51 190Z', G3, 1) + fl('M51 116L61 116L61 132L51 132Z', G3, 0.6) + fl('M51 68L61 68L61 116L51 116Z', G3, 0.3)
      + li('M36 180L46 180M36 100L46 100M36 20L46 20M40 164L46 164M40 148L46 148M40 132L46 132M40 116L46 116M40 84L46 84M40 68L46 68M40 52L46 52M40 36L46 36', { c: M, sw: 1.5 })
      + t(30, 185, '0', { a: 'end', m: 1 }) + t(30, 105, '5', { a: 'end', m: 1 }) + t(30, 25, '10', { a: 'end', m: 1 }) + t(8, 62, '°C', { a: 'start', m: 1 })
      + t(96, 30, 'Höchstens so warm:', { a: 'start', m: 1 })
      + li('M66 68L92 68', { c: A, sw: 2 }) + t(98, 73, '7 °C', { a: 'start', b: 1, f: 15 }) + t(140, 73, 'Fleisch', { a: 'start' })
      + li('M66 116L80 116L92 106', { c: A, sw: 2 }) + t(98, 111, '4 °C', { a: 'start', b: 1, f: 15 }) + t(140, 111, 'Geflügel, Kaninchen', { a: 'start' })
      + li('M66 132L80 132L92 142', { c: A, sw: 2 }) + t(98, 147, '3 °C', { a: 'start', b: 1, f: 15 }) + t(140, 147, 'Innereien', { a: 'start' })
      + t(98, 190, 'Ohne Kühlung: nur bei Kälte', { a: 'start', m: 1 }) + t(98, 207, 'schlachten oder am gleichen', { a: 'start', m: 1 }) + t(98, 224, 'Tag verarbeiten', { a: 'start', m: 1 })),
  },
  {
    wo: 'tierprodukte/zerlegung-und-fleischteile',
    nach: 'Welches Stück wofür?',
    titel: 'Schema eines Vierbeiners: Wo ein Stück sitzt, bestimmt, wie du es zubereitest. Zarte Stücke vom Rücken kurz braten, alles mit viel Sehne lange sieden.',
    alt: 'Schematische Seitenansicht eines Vierbeiners mit farbigen Zonen: Kopf, Hals, Schulter, Brust, Rücken mit dem innen liegenden Filet, Bauch, Keule, Haxen, Füsse und Schwanz; darunter eine Legende, welches Stück wie zubereitet wird',
    svg: svg(296,
      '<g transform="translate(-12 0)"><g stroke-width="1.5">'
      + li('M84 60Q66 52 54 68L34 82Q30 92 40 94L62 98Q76 102 86 94ZM70 58L74 44L82 58', { f: 'var(--surface-2)' })
      + li('M84 60L104 52L104 108L86 94Z', { f: G2, fo: 0.4 })
      + li('M104 52Q120 47 136 47L136 94L104 94Z', { f: G2, fo: 0.4 })
      + li('M104 94L136 94L136 138Q116 138 104 124Z', { f: G4, fo: 0.4 })
      + li('M136 47Q190 42 240 50L240 94L136 94Z', { f: G1, fo: 0.45 })
      + li('M136 94L240 94L240 136Q190 146 136 138Z', { f: G4, fo: 0.4 })
      + li('M240 50Q282 52 290 90Q292 120 276 136L240 136Z', { f: G3, fo: 0.4 })
      + li('M112 134L128 138L126 162L114 162ZM252 136L272 136L268 162L256 162Z', { f: M, fo: 0.45 })
      + li('M114 162L126 162L126 176L110 176ZM256 162L268 162L268 176L252 176Z', { f: 'var(--surface-2)' })
      + '</g>'
      + li('M289 82Q302 78 300 90Q298 98 306 96', { c: M, sw: 3 })
      + li('M168 86L234 86', { sw: 1.5, d: 1 }) + t(200, 78, 'Filet (innen)', { f: 12 })
      + li('M94 30L94 52M124 30L122 46M196 30L196 42M268 30L268 50', { c: M, sw: 1.2 })
      + t(40, 40, 'Kopf') + t(88, 24, 'Hals') + t(132, 24, 'Schulter') + t(196, 24, 'Rücken') + t(268, 24, 'Keule')
      + t(100, 154, 'Brust', { a: 'end' }) + t(190, 164, 'Bauch') + t(278, 154, 'Haxe', { a: 'start' }) + t(274, 176, 'Fuss', { a: 'start' }) + t(348, 116, 'Schwanz', { a: 'end' }) + '</g>'
      + [[G1, 0.45, 'Filet, Rücken: kurz braten'], [G3, 0.4, 'Keule: Braten, trocknen, pökeln'], [G2, 0.4, 'Schulter, Hals: schmoren, Wurst'], [G4, 0.4, 'Brust, Bauch: sieden, Speck'], [M, 0.45, 'Haxen, Schwanz: lange sieden, Brühe'], ['var(--surface-2)', 1, 'Kopf, Füsse: Sulz, Brühe']]
        .map(([c, o, x], i) => `<rect x="20" y="${191 + i * 17}" width="14" height="11" rx="2" fill="${c}" fill-opacity="${o}" stroke="currentColor" stroke-width="1"/>` + t(42, 201 + i * 17, x, { a: 'start' })).join('')),
  },
  {
    wo: 'tierprodukte/wurst-und-poekeln',
    nach: 'Salzmengen im Überblick',
    titel: 'Salz pro Kilo Fleisch: Je länger etwas ungekühlt halten soll, desto mehr Salz braucht es. Wiegen statt schätzen.',
    alt: 'Balkendiagramm auf einer Skala von 0 bis 50 Gramm Salz pro Kilo Fleisch: Bratwurst und Kochwurst 18 bis 20 Gramm, Rohwurst 26 bis 30 Gramm, Speck und Rohschinken 35 bis 50 Gramm',
    svg: svg(200,
      gitter([30, 86, 142, 198, 254, 310], 14, 148)
      + [['Bratwurst, Kochwurst: 18–20 g', 18, 20, G2], ['Rohwurst: 26–30 g', 26, 30, G1], ['Speck, Rohschinken: 35–50 g', 35, 50, G4]]
        .map(([x, a, b, c], i) => t(30, 28 + i * 44, x, { a: 'start' }) + re(30, 35 + i * 44, a * 5.6, 14, { c, fo: 0.15, rx: 2, sw: 0 }) + re(30 + a * 5.6, 35 + i * 44, Math.max((b - a) * 5.6, 4), 14, { c, fo: 0.8, rx: 2, sw: 1.5 })).join('')
      + li('M30 148L310 148', { c: M, sw: 1.5 })
      + [0, 10, 20, 30, 40, 50].map((g) => t(30 + g * 5.6, 164, g, { m: 1 })).join('')
      + t(30, 186, 'g Salz pro kg Fleisch. Lake: 80–120 g pro Liter.', { a: 'start', m: 1 })),
  },
  {
    wo: 'tierprodukte/wurst-und-poekeln',
    nach: 'Speck und Schinken trocken pökeln',
    titel: 'Trocken pökeln: gesalzene Stücke eng schichten, Schwarte nach unten, kühl stellen. Die Zeit im Salz richtet sich nach der Dicke.',
    alt: 'Oben ein Gefäss im Schnitt mit drei Lagen Fleisch, die Schwarte jeweils unten, am Boden die entstandene Lake; daneben die Angaben 40 Gramm Salz pro Kilo, 2 bis 5 Grad, alle zwei bis drei Tage umschichten. Unten eine Wochenskala: flacher Speck 2 bis 3 Wochen, Schinken 4 bis 6 Wochen',
    svg: svg(250,
      fl('M26 84L132 84L132 128L26 128Z', G3, 0.3)
      + [0, 1, 2].map((i) => re(32, 46 + i * 27, 94, 20, { c: G1, fo: 0.4, rx: 5, sw: 1.5 }) + li(`M36 ${66 + i * 27}L122 ${66 + i * 27}`, { c: A, sw: 4 })).join('')
      + li('M24 30L24 130L134 130L134 30', { sw: 3 }) + li('M16 24L142 24', { sw: 4 })
      + t(150, 40, '40 g Salz pro kg', { a: 'start', b: 1 }) + t(150, 57, 'rundum einreiben', { a: 'start', m: 1 })
      + t(150, 80, 'kühl: 2–5 °C', { a: 'start', b: 1 }) + t(150, 97, 'alle 2–3 Tage umschichten', { a: 'start', m: 1 })
      + li('M136 120L148 120', { c: A, sw: 2 }) + t(152, 124, 'Schwarte unten, Lake', { a: 'start' })
      + gitter([40, 85, 130, 175, 220, 265, 310], 150, 212)
      + t(40, 162, 'Flacher Speck: 2–3 Wochen', { a: 'start' }) + re(40, 167, 90, 10, { c: G1, fo: 0.15, rx: 2, sw: 0 }) + re(130, 167, 45, 10, { c: G1, fo: 0.8, rx: 2, sw: 1.5 })
      + t(40, 194, 'Schinken, dicke Stücke: 4–6 Wochen', { a: 'start' }) + re(40, 199, 180, 10, { c: G4, fo: 0.15, rx: 2, sw: 0 }) + re(220, 199, 90, 10, { c: G4, fo: 0.8, rx: 2, sw: 1.5 })
      + li('M40 212L310 212', { c: M, sw: 1.5 })
      + [0, 1, 2, 3, 4, 5, 6].map((w) => t(40 + w * 45, 228, w, { m: 1 })).join('')
      + t(40, 245, 'Wochen im Salz: 1 Woche pro 2,5 cm Dicke', { a: 'start', m: 1 })),
  },
  {
    wo: 'tierprodukte/trockenfleisch-und-biltong',
    nach: 'Schritt für Schritt',
    titel: 'Trockenfleisch auf dem sicheren Weg: dünn schneiden, salzen, kurz durchgaren und dann einzeln hängend trocknen, bis ein Streifen beim Biegen reisst.',
    alt: 'Ablauf in fünf Stationen: 1 mageres Fleisch in höchstens einen halben Zentimeter dicke Streifen schneiden, 2 mit 20 bis 30 Gramm Salz pro Kilo salzen, 3 durchgaren bis 71 Grad im Kern, 4 einzeln aufhängen und bei 55 bis 70 Grad oder im Wind trocknen, 5 fertig, wenn der Streifen beim Biegen reisst',
    svg: svg(246,
      st(60, 10, 1, [-16, -5, 6].map((x) => `<rect x="${x}" y="10" width="7" height="36" rx="2" fill="var(--g1)" fill-opacity="0.6" stroke="var(--g1)" stroke-width="1.5"/>`).join('') + '<path d="M20 6L24 30L20 30Z" fill="currentColor" stroke-width="1.5"/><path d="M20 30L21 44" stroke-width="3.5"/>', ['Schneiden', 'mager, höchstens', '½ cm dick'])
      + weiter(60, 10)
      + st(170, 10, 2, [-14, -3, 8].map((x) => `<rect x="${x}" y="16" width="7" height="30" rx="2" fill="var(--g1)" fill-opacity="0.6" stroke="var(--g1)" stroke-width="1.5"/>`).join('') + '<g fill="currentColor" stroke="none"><circle cx="-12" cy="4" r="1.6"/><circle cx="-4" cy="9" r="1.6"/><circle cx="3" cy="3" r="1.6"/><circle cx="10" cy="8" r="1.6"/><circle cx="16" cy="2" r="1.6"/><circle cx="-18" cy="10" r="1.6"/></g>', ['Salzen', '20–30 g pro kg,', 'kühl ziehen'])
      + weiter(170, 10)
      + st(280, 10, 3, topf(imTopf(24, G3, 0.4)) + dampf + flamme, ['Durchgaren', '71 °C im Kern,', 'bis grau'])
      + st(100, 130, 4, '<path d="M-22 8L38 8" stroke-width="2"/>' + [-18, -3, 12, 27].map((x) => `<rect x="${x}" y="8" width="8" height="36" rx="2" fill="var(--g1)" fill-opacity="0.6" stroke="var(--g1)" stroke-width="1.5"/>`).join(''), ['Trocknen', 'einzeln, bei 55–70 °C', 'oder im Wind, im Schatten'])
      + pf(144, 158, 196, 158)
      + st(250, 130, 5, '<path d="M-24 42Q-16 16 -3 12M3 12Q16 16 24 42" stroke="var(--g1)" stroke-width="7"/><path d="M-3 4L0 9L3 4M0 14L0 20" stroke-width="1.5"/>', ['Fertig', 'reisst beim Biegen,', 'bricht faserig'])),
  },
  {
    wo: 'tierprodukte/haeute-gerben',
    nach: 'Schritt für Schritt',
    titel: 'Hirngerbung in sechs Stationen. Für Pelz fällt die Aschenlauge weg, und der Hirnbrei kommt nur auf die Fleischseite.',
    alt: 'Ablauf in sechs Stationen: 1 Haut abziehen und gleich verarbeiten oder einsalzen, 2 über einem Stamm entfleischen, 3 zwei bis fünf Tage in Aschenlauge legen und Haare abschaben, 4 Hirnbrei einmassieren und über Nacht ruhen lassen, 5 weich arbeiten, bis die Haut ganz trocken ist, 6 über schwelender Glut räuchern, bis sie gelbbraun ist',
    svg: svg(264,
      st(60, 10, 1, '<path d="M-14 6L-6 10L6 10L14 6L19 14L12 20L12 32L19 40L13 47L5 43L-5 43L-13 47L-19 40L-12 32L-12 20L-19 14Z" fill="var(--g1)" fill-opacity="0.4" stroke-width="2"/>', ['Haut abziehen', 'sofort weiter', 'oder einsalzen'])
      + weiter(60, 10)
      + st(170, 10, 2, '<path d="M-20 44L20 10" stroke="var(--muted)" stroke-width="10"/><path d="M-6 30L18 9" stroke="var(--g1)" stroke-width="5"/><path d="M-14 22L-2 36" stroke-width="3"/>' + pf(-12, 18, -22, 30, 'currentColor'), ['Entfleischen', 'über dem Stamm,', 'stumpfe Klinge'])
      + weiter(170, 10)
      + st(280, 10, 3, schale(inSchale(26, M, 0.5)) + '<path d="M-12 36Q0 28 12 36" stroke="var(--g1)" stroke-width="4"/><g fill="var(--muted)" stroke="none"><circle cx="-8" cy="8" r="1.8"/><circle cx="0" cy="13" r="1.8"/><circle cx="7" cy="6" r="1.8"/><circle cx="-2" cy="3" r="1.8"/></g>', ['Aschenlauge', '2–5 Tage, dann', 'Haare abschaben'])
      + st(60, 130, 4, '<path d="M-14 6L-6 10L6 10L14 6L19 14L12 20L12 32L19 40L13 47L5 43L-5 43L-13 47L-19 40L-12 32L-12 20L-19 14Z" fill="var(--g1)" fill-opacity="0.4" stroke-width="2"/><ellipse cx="0" cy="27" rx="7" ry="9" fill="var(--accent)" stroke="none"/>', ['Hirnbrei', 'einmassieren,', 'über Nacht'])
      + weiter(60, 130)
      + st(170, 130, 5, '<rect x="-13" y="14" width="26" height="24" rx="4" fill="var(--g1)" fill-opacity="0.4" stroke-width="2"/>' + pf(0, 12, 0, 1, 'currentColor') + pf(0, 40, 0, 51, 'currentColor') + pf(-15, 26, -25, 26, 'currentColor') + pf(15, 26, 25, 26, 'currentColor'), ['Weich arbeiten', 'ziehen, dehnen,', 'bis ganz trocken'])
      + weiter(170, 130)
      + st(280, 130, 6, '<path d="M0 0L-15 32L15 32Z" fill="var(--g1)" fill-opacity="0.4" stroke-width="2"/><path d="M-5 44Q-9 40 -5 36M5 44Q1 40 5 36" stroke="var(--muted)" stroke-width="1.5"/><ellipse cx="0" cy="49" rx="9" ry="2.5" fill="var(--accent)" stroke="none"/>', ['Räuchern', 'nur Rauch, bis', 'gelbbraun'])
      + t(170, 256, 'Für Pelz: Station 3 auslassen', { m: 1 })),
  },
  {
    wo: 'tierprodukte/wolle-scheren-und-verarbeiten',
    nach: 'Kämmen und spinnen',
    titel: 'Vom Schaf zum Garn: scheren, Vlies säubern, ohne Bewegung waschen, kämmen, spinnen und zwei Fäden zusammen zwirnen.',
    alt: 'Ablauf in sechs Stationen: 1 scheren im Frühling an einem trockenen Tag, 2 Vlies von Kot, Stroh und Filz säubern, 3 in gut handwarmem Wasser waschen, ohne zu rühren, 4 kämmen, bis alle Fasern in eine Richtung liegen, 5 mit der Spindel spinnen, 6 zwei Fäden in Gegenrichtung zwirnen',
    svg: svg(246,
      st(60, 10, 1, '<path d="M-13 4L9 32M13 4L-9 32"/><circle cx="-12" cy="38" r="6"/><circle cx="12" cy="38" r="6"/>', ['Scheren', 'im Frühling, an', 'trockenem Tag'])
      + weiter(60, 10)
      + st(170, 10, 2, wolke() + '<g fill="var(--g1)" stroke="none"><circle cx="27" cy="12" r="2.2"/><circle cx="24" cy="3" r="2.2"/><circle cx="17" cy="6" r="2.2"/></g>', ['Vlies säubern', 'Kot, Stroh, Filz', 'wegzupfen'])
      + weiter(170, 10)
      + st(280, 10, 3, `<g transform="translate(0 2) scale(0.62)">${wolke()}</g>` + schale(inSchale(24, G3, 0.4)), ['Waschen', 'gut handwarm,', 'nicht rühren'])
      + st(60, 130, 4, '<rect x="-26" y="12" width="24" height="22" rx="2"/><path d="M-14 34L-14 48" stroke-width="4"/><path d="M-20 18L-8 18M-20 23L-8 23M-20 28L-8 28" stroke-width="1.5" stroke-dasharray="1 3"/><path d="M2 16L28 16M2 23L28 23M2 30L28 30" stroke="var(--accent)" stroke-width="2"/>', ['Kämmen', 'alle Fasern in', 'eine Richtung'])
      + weiter(60, 130)
      + st(170, 130, 5, `<g transform="translate(0 -3) scale(0.42)">${wolke()}</g>` + '<path d="M0 12L0 20" stroke="var(--accent)" stroke-width="2"/><path d="M0 20L0 50"/><ellipse cx="0" cy="31" rx="5" ry="8" fill="var(--accent)" stroke="none"/><ellipse cx="0" cy="42" rx="11" ry="3.5" fill="currentColor" stroke="none"/>', ['Spinnen', 'Spindel dreht', 'Fasern zu Garn'])
      + weiter(170, 130)
      + st(280, 130, 6, '<path d="M-24 26Q-16 12 -8 26Q0 40 8 26Q16 12 24 26" stroke="var(--accent)"/><path d="M-24 26Q-16 40 -8 26Q0 12 8 26Q16 40 24 26"/>', ['Zwirnen', '2 Fäden, in', 'Gegenrichtung'])),
  },
  {
    wo: 'tierprodukte/federn-und-daunen',
    nach: 'Welche Feder wofür?',
    titel: 'Drei Sorten, drei Haufen: Schwungfedern mit festem Kiel, kleine weiche Deckfedern und Daunen ohne festen Kiel. Schon beim Rupfen sortieren.',
    alt: 'Drei Federn nebeneinander: links eine lange Schwungfeder mit festem Kiel für Pfeile, Schreibkiel, Pinsel und Besen; in der Mitte eine kleine, weiche Deckfeder für Kissen und Polster; rechts ein flauschiges Daunenbüschel ohne festen Kiel für Decken, Jacken und Schlafsack',
    svg: svg(242,
      li('M60 12Q80 40 78 92Q76 118 62 128Q52 112 50 88Q48 40 60 12Z', { sw: 2, f: 'currentColor', fo: 0.15 }) + li('M60 12L62 150', { sw: 2.5 })
      + li('M61 44L74 34M61 62L77 52M62 80L78 70M62 98L76 90M61 50L52 42M61 70L51 62M62 90L52 82M62 108L56 102', { c: M, sw: 1.2 })
      + li('M170 74Q192 84 188 108Q182 126 170 128Q158 126 152 108Q148 84 170 74Z', { sw: 2, f: 'currentColor', fo: 0.15 }) + li('M170 74L170 146', { sw: 2 })
      + li('M170 92L184 86M170 106L186 100M170 92L156 86M170 106L154 100M170 132L180 138M170 132L160 138M170 138L178 146M170 138L162 146', { c: M, sw: 1.2 })
      + li('M280 140Q250 120 246 92M280 140Q262 112 264 84M280 140Q278 108 280 80M280 140Q296 112 298 84M280 140Q310 120 314 94M280 140Q254 132 244 114M280 140Q306 132 316 116M280 140Q270 110 272 90M280 140Q290 110 290 90', { sw: 1.3 })
      + t(60, 170, 'Schwungfeder', { b: 1 }) + t(170, 170, 'Deckfeder', { b: 1 }) + t(280, 170, 'Daune', { b: 1 })
      + t(60, 186, 'fester Kiel', { m: 1 }) + t(170, 186, 'klein, weich', { m: 1 }) + t(280, 186, 'ohne festen Kiel', { m: 1 })
      + t(60, 206, 'Pfeile, Schreib-') + t(60, 222, 'kiel, Pinsel, Besen')
      + t(170, 206, 'Kissen, Polster,') + t(170, 222, 'Auflagen')
      + t(280, 206, 'Decken, Jacken,') + t(280, 222, 'Schlafsack')),
  },
  {
    wo: 'tierprodukte/federn-und-daunen',
    nach: 'Pfeile befiedern',
    titel: 'Pfeil befiedern: drei gespaltene Schwungfedern vom gleichen Flügel, eine Handbreit lang, in gleichen Abständen rund um das Schaftende.',
    alt: 'Links das Ende eines Pfeils von der Seite mit Federn von einer Handbreit Länge, rechts der Schaft von hinten gesehen mit drei Federn im gleichen Abstand',
    svg: svg(150,
      li('M14 60L226 60', { sw: 4 }) + li('M226 54L226 66', { sw: 2.5 })
      + li('M120 58L136 34L204 34L212 58Z', { f: G3, fo: 0.4, sw: 2 }) + li('M120 62L132 72L206 72L212 62Z', { f: G3, fo: 0.25, sw: 2 })
      + li('M112 60L120 60M212 60L218 60', { c: A, sw: 6 })
      + mass(120, 90, 212, 90) + t(166, 108, 'eine Handbreit')
      + '<circle cx="286" cy="58" r="6" fill="currentColor" stroke="none"/>'
      + li('M286 50L286 22M293 62L317 76M279 62L255 76', { c: G3, sw: 3.5 })
      + t(286, 108, 'gleiche Abstände')
      + t(170, 138, 'Drei Schwungfedern vom gleichen Flügel', { m: 1 })),
  },
  {
    wo: 'tierprodukte/knochen-und-mark-nutzen',
    nach: 'Schritt für Schritt',
    titel: 'Kochzeit für Knochenbrühe: Je grösser das Tier, desto länger. Immer nur leise sieden, Gemüse und Salz erst in der letzten Stunde.',
    alt: 'Balkendiagramm auf einer Skala von 0 bis 12 Stunden: Geflügel 2 bis 4 Stunden, Schwein, Schaf und Wild 4 bis 6 Stunden, Rind 6 bis 12 Stunden',
    svg: svg(204,
      gitter([34, 80, 126, 172, 218, 264, 310], 14, 148)
      + [['Geflügel: 2–4 Stunden', 2, 4, G2], ['Schwein, Schaf, Wild: 4–6 Stunden', 4, 6, G1], ['Rind: 6–12 Stunden', 6, 12, G4]]
        .map(([x, a, b, c], i) => t(34, 28 + i * 44, x, { a: 'start' }) + re(34, 35 + i * 44, a * 23, 14, { c, fo: 0.15, rx: 2, sw: 0 }) + re(34 + a * 23, 35 + i * 44, (b - a) * 23, 14, { c, fo: 0.8, rx: 2, sw: 1.5 })).join('')
      + li('M34 148L310 148', { c: M, sw: 1.5 })
      + [0, 2, 4, 6, 8, 10, 12].map((h) => t(34 + h * 23, 164, h, { m: 1 })).join('')
      + t(34, 184, 'Stunden leise sieden, nicht wallend kochen', { a: 'start', m: 1 })),
  },
  {
    wo: 'tierprodukte/innereien-verwerten',
    nach: 'Zuerst prüfen',
    titel: 'Jedes Organ zuerst ansehen: Gesundes wird gekühlt und in ein bis zwei Tagen durchgegart gegessen, Verändertes kommt weg.',
    alt: 'Entscheidungsweg: Organ am Schlachttag prüfen. Links: glatt, glänzend, gleichmässige Farbe, dann kühlen und in ein bis zwei Tagen durchgegart essen. Rechts: Knoten, Eiter, Blasen, Würmer, übler Geruch oder stark vergrössert, dann wegwerfen; sind mehrere Organe verändert, ist das ganze Tier verdächtig',
    svg: svg(262,
      re(66, 8, 208, 28, { c: M, sw: 1.5 }) + t(170, 27, 'Organ am Schlachttag prüfen', { b: 1 })
      + pf(120, 38, 92, 60) + pf(220, 38, 248, 60)
      + re(14, 64, 150, 76, { c: G2, fo: 0.15 }) + t(89, 84, 'Gesund', { b: 1 }) + t(89, 102, 'glatt, glänzend,') + t(89, 118, 'gleichmässige Farbe,') + t(89, 134, 'ohne Knoten')
      + re(176, 64, 150, 76, { c: 'var(--danger)', fo: 0.15 }) + t(251, 84, 'Verändert', { b: 1 }) + t(251, 102, 'Knoten, Eiter, Blasen,') + t(251, 118, 'Würmer, übler Geruch,') + t(251, 134, 'stark vergrössert')
      + pf(89, 142, 89, 160) + pf(251, 142, 251, 160)
      + re(14, 164, 150, 46, { c: G2 }) + t(89, 184, 'Kühlen, in 1–2 Tagen', { b: 1 }) + t(89, 201, 'durchgegart essen', { b: 1 })
      + re(176, 164, 150, 30, { c: 'var(--danger)' }) + t(251, 184, 'Wegwerfen', { b: 1 })
      + pf(251, 196, 251, 212)
      + re(176, 216, 150, 40, { c: 'var(--danger)', d: 1 }) + t(251, 233, 'Mehrere Organe:') + t(251, 249, 'ganzes Tier verdächtig')),
  },
  {
    wo: 'tierprodukte/innereien-verwerten',
    nach: 'Leber richtig behandeln',
    titel: 'Schema der Leber: Die grünliche Gallenblase mit etwas Lebergewebe grosszügig wegschneiden, ohne sie anzustechen. Sonst schmeckt alles bitter.',
    alt: 'Schematische Leber mit der kleinen grünen Gallenblase am unteren Rand; eine gestrichelte Linie zeigt den Schnitt, der die Gallenblase mit etwas Lebergewebe abtrennt',
    svg: svg(222,
      li('M44 70Q60 26 134 32Q204 26 252 58Q272 80 242 108Q204 134 154 122Q104 138 62 120Q32 102 44 70Z', { f: 'var(--danger)', fo: 0.3, sw: 2 })
      + li('M154 122Q146 88 162 56', { c: M, sw: 1.5 })
      + '<ellipse cx="172" cy="130" rx="9" ry="17" fill="var(--g2)" fill-opacity="0.85" stroke="var(--g2)" stroke-width="2" transform="rotate(-14 172 130)"/>'
      + li('M146 126Q150 94 174 96Q196 100 194 122', { c: A, sw: 2.5, d: 1 })
      + t(92, 82, 'Leber', { b: 1, f: 15 })
      + li('M184 138L206 148', { c: M, sw: 1.5 }) + t(210, 152, 'Gallenblase:', { a: 'start' }) + t(210, 168, 'nicht anstechen', { a: 'start', m: 1 })
      + li('M144 118L126 144', { c: M, sw: 1.5 }) + t(132, 158, 'Schnitt: mit etwas', { a: 'end' }) + t(132, 174, 'Leber wegschneiden', { a: 'end', m: 1 })
      + t(20, 198, 'Fingerdicke Scheiben kurz und heiss braten,', { a: 'start', m: 1 }) + t(20, 214, 'erst am Schluss salzen.', { a: 'start', m: 1 })),
  },
];
