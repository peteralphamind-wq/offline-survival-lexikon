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
      + li('M268 78L271 95L281 95L284 78Z', { sw: 1.5, f: 'currentColor', fo: 0.75 }) + li('M296 78L299 95L309 95L312 78Z', { sw: 1.5 }) + li('M297.5 87L310.5 87L309 95L299 95Z', { sw: 1, f: 'currentColor', fo: 0.75 })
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
      + t(92, 150, '2 Ferkel kaufen') + t(92, 166, 'im Frühling', { m: 1 })
      + t(270, 150, 'schlachten') + t(270, 166, 'im Spätherbst', { m: 1 })
      + t(20, 187, 'Futter: 2–3 kg Getreide oder Ersatz am Tag', { a: 'start', m: 1 })),
  },
  {
    wo: 'tiere/schweine',
    nach: 'Stall und Auslauf',
    titel: 'Schweineauslauf im Grundriss: Strohnest in der Hütte, Kotecke weit davon entfernt, Suhle und Schatten für heisse Tage, Wasser immer da.',
    alt: 'Grundriss eines eingezäunten Auslaufs: oben links die Hütte mit Strohnest, oben rechts die Kotecke, unten links eine Suhle, unten rechts Trog und Wasser',
    svg: svg(204,
      re(20, 14, 300, 160, { rx: 6, d: 1, c: M })
      + re(30, 26, 92, 70, { c: A, fo: 0.2 }) + t(76, 50, 'Hütte', { b: 1 }) + t(76, 67, 'Strohnest') + t(76, 84, '1 m² je Tier', { m: 1 })
      + re(250, 26, 60, 50, { c: M, fo: 0.25 }) + t(280, 56, 'Kotecke')
      + mass(128, 62, 244, 62) + t(186, 54, 'weit auseinander', { m: 1 })
      + '<ellipse cx="82" cy="136" rx="50" ry="24" fill="var(--g3)" fill-opacity="0.25" stroke="var(--g3)" stroke-width="2"/>' + t(82, 133, 'Suhle', { b: 1 }) + t(82, 149, 'ab 25 °C', { m: 1 })
      + t(140, 140, 'und Schatten', { a: 'start' })
      + re(240, 118, 70, 14, { rx: 2 }) + t(275, 110, 'Trog')
      + '<circle cx="298" cy="154" r="9" fill="var(--g3)" fill-opacity="0.5" stroke="var(--g3)" stroke-width="2"/>' + t(283, 159, 'Wasser', { a: 'end' })
      + t(20, 194, 'Zaun: Stromdrähte auf Knöchel- und Kniehöhe', { a: 'start', m: 1 })),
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
      + '<circle cx="100" cy="92" r="4" fill="currentColor" stroke="none"/>' + t(98, 140, '3 Wochen:') + t(98, 156, 'aus dem Nest', { m: 1 })
      + re(134, 86, 22, 12, { c: G2, fo: 0.6, rx: 2, sw: 1.5 }) + t(145, 48, '6–8 Wochen:') + t(145, 64, 'absetzen', { m: 1 })
      + re(178, 86, 22, 12, { c: G3, fo: 0.6, rx: 2, sw: 1.5 }) + t(192, 140, '10–12 Wochen:') + t(192, 156, 'Böcke trennen', { m: 1 })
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
      + pf(102, 146, 46, 72, A)
      + t(72, 176, 'Flugloch') + t(72, 192, 'nach Südost', { m: 1 })
      + mass(32, 226, 104, 226) + t(68, 242, '2 m')),
  },
  {
    wo: 'tiere/bienen',
    nach: 'Das Bienenjahr',
    titel: 'Das Bienenjahr als Monatsband: Die drei Varroa-Behandlungen (rot) sind so wichtig wie die Honigernte.',
    alt: 'Monatsband: Februar und März Reinigungsflug und Gewicht prüfen, April und Mai Honigraum aufsetzen, Mai und Juni Schwarmkontrolle alle sieben bis neun Tage, Juni und Juli Honig ernten, Ende Juli und August Varroa behandeln und auffüttern, September zweite Varroa-Behandlung, November und Dezember Oxalsäure und Ruhe',
    svg: svg(232,
      raster(28, 222) + monate(20)
      + re(45, 34, 50, 16, { c: G3, fo: 0.45, rx: 3, sw: 1.5 }) + t(101, 47, 'Reinigungsflug, Gewicht prüfen', { a: 'start' })
      + re(95, 60, 50, 16, { c: G2, fo: 0.45, rx: 3, sw: 1.5 }) + t(151, 73, 'Honigraum aufsetzen', { a: 'start' })
      + re(120, 86, 50, 16, { c: G4, fo: 0.45, rx: 3, sw: 1.5 }) + t(176, 99, 'Schwarmkontrolle', { a: 'start' }) + t(176, 115, 'alle 7–9 Tage', { a: 'start', m: 1 })
      + re(145, 126, 50, 16, { c: A, fo: 0.5, rx: 3, sw: 1.5 }) + t(201, 139, 'Honig ernten', { a: 'start' })
      + re(188, 152, 32, 16, { c: 'var(--danger)', fo: 0.45, rx: 3, sw: 1.5 }) + t(182, 165, 'Varroa behandeln, auffüttern', { a: 'end' })
      + re(220, 178, 25, 16, { c: 'var(--danger)', fo: 0.45, rx: 3, sw: 1.5 }) + t(214, 191, '2. Varroa-Behandlung', { a: 'end' })
      + re(270, 204, 50, 16, { c: 'var(--danger)', fo: 0.45, rx: 3, sw: 1.5 }) + t(264, 217, 'Oxalsäure, dann Ruhe', { a: 'end' })),
  },
];
