// Zeichnungen, Nachtrag nach der Abnahme (tiere). Aufbau siehe BILDER.md.
const M = 'var(--muted)';
const A = 'var(--accent)';
const D = 'var(--danger)';
const G1 = 'var(--g1)';
const G2 = 'var(--g2)';
const G3 = 'var(--g3)';
const svg = (h, s) => `<svg viewBox="0 0 340 ${h}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
// Text. o.a: Anker, o.f: Grösse, o.b: fett, o.m: gedämpft
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.f || 13}" stroke="none" fill="${o.m ? M : 'currentColor'}" text-anchor="${o.a || 'middle'}"${o.b ? ' font-weight="700"' : ''}>${s}</text>`;
const spitze = (x1, y1, x2, y2) => {
  const w = Math.atan2(y2 - y1, x2 - x1);
  const p = (d) => `${(x2 - 7 * Math.cos(w + d)).toFixed(1)} ${(y2 - 7 * Math.sin(w + d)).toFixed(1)}`;
  return `M${p(0.5)}L${x2} ${y2}L${p(-0.5)}`;
};
const pf = (x1, y1, x2, y2, c = M) => `<path d="M${x1} ${y1}L${x2} ${y2}${spitze(x1, y1, x2, y2)}" stroke="${c}" stroke-width="2"/>`;
const mass = (x1, y1, x2, y2, c = M) => `<path d="M${x1} ${y1}L${x2} ${y2}${spitze(x1, y1, x2, y2)}${spitze(x2, y2, x1, y1)}" stroke="${c}" stroke-width="1.5"/>`;
const re = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 4}" stroke="${o.s || o.c || 'currentColor'}" stroke-width="${o.sw ?? 2}"${o.fo ? ` fill="${o.c || 'currentColor'}" fill-opacity="${o.fo}"` : ''}${o.d ? ' stroke-dasharray="5 5"' : ''}/>`;
// Linie/Pfad. o.c: Farbe, o.sw: Dicke, o.d: gestrichelt, o.f: Füllfarbe, o.fo: Deckkraft
const li = (d, o = {}) => `<path d="${d}"${o.c ? ` stroke="${o.c}"` : ''}${o.sw ? ` stroke-width="${o.sw}"` : ''}${o.d ? ' stroke-dasharray="5 5"' : ''}${o.f ? ` fill="${o.f}"` : ''}${o.fo ? ` fill-opacity="${o.fo}"` : ''}/>`;
const el = (cx, cy, rx, ry, o = {}) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${o.c ? ` stroke="${o.c}"` : ''}${o.sw ? ` stroke-width="${o.sw}"` : ''}${o.d ? ' stroke-dasharray="5 5"' : ''}${o.f ? ` fill="${o.f}"` : ''}${o.fo ? ` fill-opacity="${o.fo}"` : ''}${o.r ? ` transform="rotate(${o.r} ${cx} ${cy})"` : ''}/>`;
const punkt = (x, y, r = 2, c = 'currentColor') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="none"/>`;

// ---- Melkgriff: Zitze mit vier Fingern, zu = gefüllt, offen = gestrichelt ----
const zitze = (c, zu) => {
  let s = li(`M${c - 44} 34Q${c} 72 ${c + 44} 34`) + li(`M${c - 11} 53L${c - 10} 124Q${c} 138 ${c + 10} 124L${c + 11} 53`, { f: 'currentColor', fo: 0.08 });
  [62, 80, 98, 116].forEach((y, i) => {
    s += zu[i]
      ? re(c - 24, y, 48, 13, { c: A, fo: 0.6, rx: 6 })
      : re(c - 34, y, 68, 13, { c: M, rx: 6, sw: 1.5, d: 1 });
  });
  return s;
};

// ---- Lamm im Geburtsweg (Kopf rechts = Ausgang). o.kopf: 'vorn' | 'zurueck', o.bein2: 'vorn' | 'zurueck' ----
const lamm = (x, y, o = {}) => {
  let s = li(`M${x + 120} ${y + 26}Q${x + 62} ${y - 4} ${x + 14} ${y + 34}Q${x - 6} ${y + 62} ${x + 14} ${y + 90}Q${x + 62} ${y + 126} ${x + 120} ${y + 96}`, { c: M, sw: 1.5, d: 1 })
    + li(`M${x + 120} ${y + 26}L${x + 198} ${y + 34}M${x + 120} ${y + 96}L${x + 198} ${y + 88}`, { c: M, sw: 2 });
  // Rumpf, Hinterbein, Schwanz
  s += el(x + 66, y + 60, 42, 23) + li(`M${x + 40} ${y + 78}L${x + 26} ${y + 90}L${x + 46} ${y + 96}M${x + 24} ${y + 56}L${x + 16} ${y + 64}`);
  // erstes Vorderbein gestreckt
  s += li(`M${x + 98} ${y + 72}L${x + 178} ${y + 66}`, { sw: 3 }) + punkt(x + 180, y + 66, 3.5);
  if (o.bein2 === 'zurueck') s += li(`M${x + 96} ${y + 76}L${x + 80} ${y + 92}L${x + 54} ${y + 90}`, { c: D, sw: 3.5 }) + punkt(x + 52, y + 90, 3.5, D);
  else s += li(`M${x + 98} ${y + 78}L${x + 172} ${y + 73}`, { sw: 3 }) + punkt(x + 174, y + 73, 3.5);
  if (o.kopf === 'zurueck') {
    s += li(`M${x + 104} ${y + 48}Q${x + 112} ${y + 26} ${x + 92} ${y + 26}`, { c: D, sw: 3 })
      + el(x + 76, y + 30, 16, 10, { c: D, sw: 3, f: D, fo: 0.25, r: 12 }) + punkt(x + 72, y + 27, 1.8, D)
      + el(x + 136, y + 52, 16, 10, { c: M, sw: 1.5, d: 1, r: 12 });
  } else {
    s += li(`M${x + 100} ${y + 44}L${x + 122} ${y + 44}M${x + 104} ${y + 66}L${x + 124} ${y + 62}`)
      + el(x + 136, y + 52, 16, 10, { r: 12, f: 'currentColor', fo: 0.08 }) + punkt(x + 140, y + 49, 1.8) + li(`M${x + 124} ${y + 44}L${x + 118} ${y + 36}`);
  }
  return s;
};

// ---- Klaue von der Seite (cx = Mitte) ----
const klaueSeite = (cx, lang) => {
  let s = li(`M${cx - 12} 34L${cx - 16} 70M${cx + 16} 34L${cx + 14} 64`)
    + li(`M${cx - 16} 70L${cx - 20} 96L${cx + 34} 96L${cx + 14} 64`, { f: 'currentColor', fo: 0.1 })
    + li(`M${cx - 18} 70L${cx + 16} 63`, { sw: 3 })
    + li(`M${cx - 12} 66L${cx - 13} 61M${cx - 4} 64L${cx - 5} 59M${cx + 4} 63L${cx + 3} 58M${cx + 11} 61L${cx + 10} 56`, { c: M, sw: 1.5 });
  if (lang) {
    s += li(`M${cx + 28} 86L${cx + 34} 96L${cx - 20} 96L${cx - 21} 102L${cx + 46} 102Q${cx + 62} 100 ${cx + 68} 82Q${cx + 50} 90 ${cx + 28} 86Z`, { c: D, sw: 2, f: D, fo: 0.3 })
      + li(`M${cx - 30} 96L${cx + 34} 96L${cx + 26} 82`, { c: D, sw: 2, d: 1 });
  }
  return s;
};
// ---- Klaue von unten: zwei Hälften, Spitze oben ----
const klaueUnten = (cx, y, lang) => {
  const halb = (v) => `M${cx + v * 3} ${y}Q${cx + v * 30} ${y + 10} ${cx + v * 26} ${y + 50}Q${cx + v * 22} ${y + 70} ${cx + v * 3} ${y + 66}Z`;
  let s = li(halb(-1), { f: 'currentColor', fo: 0.1 }) + li(halb(1), { f: 'currentColor', fo: 0.1 });
  if (lang) {
    const lappen = (v) => `M${cx + v * 6} ${y - 6}Q${cx + v * 38} ${y + 4} ${cx + v * 32} ${y + 52}Q${cx + v * 28} ${y + 70} ${cx + v * 14} ${y + 68}Q${cx + v * 8} ${y + 46} ${cx + v * 14} ${y + 30}Q${cx + v * 16} ${y + 14} ${cx + v * 6} ${y - 6}Z`;
    s += li(lappen(-1), { c: D, sw: 2, f: D, fo: 0.3 }) + li(lappen(1), { c: D, sw: 2, f: D, fo: 0.3 });
  } else {
    const sohle = (v) => `M${cx + v * 7} ${y + 12}Q${cx + v * 20} ${y + 18} ${cx + v * 19} ${y + 48}Q${cx + v * 16} ${y + 58} ${cx + v * 7} ${y + 56}`;
    s += li(sohle(-1), { c: M, sw: 1.5 }) + li(sohle(1), { c: M, sw: 1.5 });
  }
  return s;
};

const ei = (x, y) => li(`M${x} ${y - 13}C${x + 12} ${y - 13} ${x + 9} ${y + 6} ${x} ${y + 13}C${x - 9} ${y + 6} ${x - 12} ${y - 13} ${x} ${y - 13}Z`, { sw: 2, f: 'var(--surface)' });

export default [
  // ------------------------------------------------------------------ Heu machen
  {
    wo: 'tiere/heu-machen',
    nach: 'Die Sense einstellen und führen',
    titel: 'Mähen mit der Sense: aufrecht stehen, das Blatt schleift flach am Boden und zieht im Halbkreis von rechts nach links. Pro Schwung nur eine Handbreit neues Gras.',
    alt: 'Links von der Seite: aufrechte Figur mit Sense, unterer Griff auf Hüfthöhe, Blatt flach am Boden. Rechts von oben: die Figur zieht das Blatt im Halbkreis von rechts nach links, links bleibt das gemähte Gras als Reihe liegen',
    svg: svg(240,
      t(92, 18, 'von der Seite', { m: 1 }) + t(278, 18, 'von oben', { m: 1 })
      + li('M8 204L206 204', { c: M, sw: 1.5 })
      // Figur
      + '<circle cx="62" cy="44" r="11"/>' + li('M62 55L66 124M66 124L50 202M66 124L86 202M50 202L60 202M86 202L96 202')
      + li('M63 66L68 94L84 98M63 66L76 114L104 128', { sw: 2.5 })
      // Sense: Stiel, Griffe, Blatt
      + li('M72 80L150 198', { c: A, sw: 3.5 }) + li('M84 98L76 103M104 128L96 133', { c: A, sw: 3.5 })
      + li('M150 198Q174 193 198 202', { c: A, sw: 3.5 })
      + t(96, 46, 'Rücken gerade', { a: 'start' })
      + pf(124, 112, 110, 124) + t(120, 106, 'Griff: Hüfthöhe', { a: 'start' })
      + t(150, 224, 'Blatt flach am Boden')
      // von oben: Figur schaut nach oben, Blatt startet rechts
      + li('M236 92L236 106M250 84L250 100M264 80L264 96M278 78L278 94M292 80L292 96M306 84L306 100M320 92L320 106M243 108L243 118M257 102L257 114M271 100L271 112M287 100L287 112M301 102L301 114M315 108L315 118', { c: G2, sw: 2 })
      + li('M330 172A48 48 0 0 0 234 172' + spitze(235, 160, 234, 172), { c: A, sw: 2, d: 1 })
      + li('M330 172A48 48 0 0 0 316 138', { c: A, sw: 5 })
      + li('M296 160L330 172', { c: A, sw: 3.5 })
      + li('M264 176L300 176', { sw: 7 }) + '<circle cx="282" cy="176" r="9" fill="var(--bg)"/>'
      + li('M298 174L296 160M268 172L296 160', { sw: 2.5 })
      + t(280, 44, 'Schwung von') + t(280, 60, 'rechts nach links')
      + li('M226 176Q220 186 226 196Q232 206 226 216Q220 226 226 232', { c: G2, sw: 4 })
      + t(236, 222, 'Mahd', { a: 'start' }) + t(298, 206, 'gemäht', { m: 1 })),
  },
  {
    wo: 'tiere/heu-machen',
    nach: 'Vom Gras zum Heu',
    titel: 'Drei Tage Heuwetter: Jeden Tag ausbreiten und wenden, jeden Abend vor dem Tau zusammenrechen. Eingebracht wird erst nach der Griffprobe.',
    alt: 'Tabelle mit drei Tagen und den Tageszeiten früh, Mittag, Abend. Tag 1: mähen und zetten, wenden, schwaden. Tag 2: ausbreiten, zwei- bis dreimal wenden, schwaden. Tag 3: ausbreiten, Griffprobe, einbringen',
    svg: svg(206,
      t(104, 20, 'früh', { m: 1 }) + t(196, 20, 'Mittag', { m: 1 }) + t(286, 20, 'Abend', { m: 1 })
      + [['Tag 1', 'mähen, zetten', 'wenden', 'schwaden'], ['Tag 2', 'ausbreiten', '2–3× wenden', 'schwaden'], ['Tag 3', 'ausbreiten', 'Griffprobe', 'einbringen']].map((z, i) => {
        const y = 30 + i * 48;
        return t(10, y + 24, z[0], { a: 'start', b: 1 })
          + re(60, y, 88, 38, { c: G2, fo: 0.22, sw: 1.5 }) + t(104, y + 24, z[1], { f: 12 })
          + re(152, y, 88, 38, { c: G1, fo: 0.22, sw: 1.5 }) + t(196, y + 24, z[2], { f: 12 })
          + re(244, y, 86, 38, { c: i === 2 ? A : G3, fo: i === 2 ? 0.45 : 0.22, sw: 1.5 }) + t(287, y + 24, z[3], { f: 12, b: i === 2 })
          + (i < 2 ? li(`M287 ${y + 38}L287 ${y + 43}M104 ${y + 43}L104 ${y + 48}`, { c: M, sw: 1.5 }) : '');
      }).join('')
      + t(170, 194, 'Droht Regen: angewelkt auf Gestelle hängen', { m: 1 })),
  },
  {
    wo: 'tiere/heu-machen',
    nach: 'Bei unsicherem Wetter: Gestelle',
    titel: 'Heinze und Dreibein: Das angewelkte Gras hängt locker über den Querstäben, unten bleibt es kniehoch frei, zuoberst sitzt ein Büschel als Hut.',
    alt: 'Drei Gestelle nebeneinander: ein leerer Pfahl mit drei gekreuzten Querstäben, derselbe Pfahl mit Gras beladen wie ein Kegel mit freiem Raum unten, und ein Dreibein aus drei oben zusammengebundenen Stangen mit Querstangen',
    svg: svg(232,
      li('M8 198L332 198', { c: M, sw: 1.5 })
      + t(60, 24, 'Heinze', { b: 1 }) + t(172, 24, 'beladen', { b: 1 }) + t(282, 24, 'Dreibein', { b: 1 })
      // leer
      + li('M60 198L60 44', { sw: 4 }) + li('M30 154L90 154M44 122L76 110M30 78L90 78', { sw: 3 })
      + mass(18, 156, 18, 196) + t(60, 218, 'kniehoch frei')
      // beladen
      + li('M172 198L172 44', { sw: 4 })
      + li('M134 158Q126 112 150 74Q172 40 194 74Q218 112 210 158Q172 146 134 158Z', { c: G2, sw: 2.5, f: G2, fo: 0.28 })
      + li('M150 88Q146 120 142 150M164 70Q160 110 158 146M180 70Q184 110 186 146M194 88Q198 120 202 150', { c: G2, sw: 1.5 })
      + li('M156 54Q172 38 188 54', { c: G2, sw: 3 }) + pf(220, 52, 194, 52) + t(224, 56, 'Hut', { a: 'start' })
      + t(172, 218, 'locker gehängt')
      // Dreibein
      + li('M246 198L281 50M318 198L283 50', { sw: 3.5 }) + li('M290 186L282 52', { c: M, sw: 3 })
      + li('M252 154L312 154M262 114L302 114', { sw: 3 }) + li('M276 56L288 56M277 62L287 62', { c: A, sw: 3 })
      + t(282, 218, 'oben gebunden')),
  },
  // ------------------------------------------------------------------ Melken
  {
    wo: 'tiere/melken-von-hand',
    nach: 'Bevor du anfängst',
    titel: 'Melkplatz für Ziege und Schaf: Das Tier steht auf einem kniehohen Podest, der Kopf ist fest, das Futter davor. Du sitzt und hast den Eimer unter dem Euter.',
    alt: 'Seitenansicht: Ziege auf einem Podest, Kopf zwischen zwei Latten vor einem Futtertrog, darunter ein Eimer unter dem Euter. Hinter der Ziege sitzt eine Person auf einem Schemel und greift ans Euter',
    svg: svg(226,
      li('M8 204L332 204', { c: M, sw: 1.5 })
      // Podest
      + li('M36 160L214 160', { sw: 5 }) + li('M46 160L46 204M204 160L204 204', { sw: 3 })
      + mass(22, 162, 22, 202) + t(126, 222, 'Podest kniehoch')
      // Latten und Trog
      + li('M88 60L88 160M100 60L100 160', { c: A, sw: 3 }) + li('M42 84L46 100L76 100L80 84', { c: A, sw: 3 }) + li('M61 100L61 160', { c: A, sw: 3 })
      // Ziege
      + el(142, 106, 46, 21, { f: 'currentColor', fo: 0.08 })
      + li('M110 122L108 160M122 126L122 160M168 124L172 160M182 118L186 160')
      + li('M102 96L82 78M112 88L92 70') + el(72, 72, 14, 8, { r: -20, f: 'currentColor', fo: 0.08 })
      + li('M78 64Q84 48 96 50M84 68L92 62M62 80L60 90M186 96Q194 88 192 80')
      + li('M158 126Q160 140 167 138Q176 140 177 124', { c: G1, sw: 2.5, f: G1, fo: 0.3 }) + li('M162 138L161 144M172 138L173 144', { c: G1, sw: 2.5 })
      // Eimer
      + li('M154 146L157 160L179 160L182 146', { c: G3, sw: 2.5, f: G3, fo: 0.2 })
      + pf(150, 186, 164, 164) + t(146, 192, 'Eimer', { a: 'end' })
      // Person auf Schemel
      + li('M226 176L262 176M232 176L230 204M256 176L258 204', { sw: 3 })
      + '<circle cx="222" cy="100" r="11"/>' + li('M226 111L246 170M246 170L218 168L222 204M222 204L212 204')
      + li('M228 120L204 140L180 136', { sw: 2 })
      + t(74, 34, 'Kopf fest, Futter davor') + t(276, 50, 'du sitzt seitlich') + t(276, 66, 'oder hinten')),
  },
  {
    wo: 'tiere/melken-von-hand',
    nach: 'Melken Schritt für Schritt',
    titel: 'Der Melkgriff in drei Phasen. Orange ist ein geschlossener Finger, gestrichelt ein offener. Die Hand bleibt am Ort: Die Milch wird herausgedrückt, nicht herausgezogen.',
    alt: 'Dreimal eine Zitze mit vier Fingern. Erstens: nur der oberste Finger mit dem Daumen ist geschlossen. Zweitens: alle vier Finger sind geschlossen, unten spritzt Milch heraus. Drittens: alle Finger offen, die Zitze füllt sich von oben',
    svg: svg(256,
      t(18, 26, '1', { b: 1, f: 18 }) + t(128, 26, '2', { b: 1, f: 18 }) + t(238, 26, '3', { b: 1, f: 18 })
      + t(60, 22, 'Euter', { m: 1 })
      + zitze(60, [1, 0, 0, 0]) + zitze(170, [1, 1, 1, 1]) + zitze(280, [0, 0, 0, 0])
      // 2: Reihenfolge und Milchstrahl
      + pf(206, 64, 206, 126, A) + li('M170 138L170 168M164 142L160 164M176 142L180 164', { c: G3, sw: 2.5 })
      // 3: füllt sich
      + pf(280, 40, 280, 110, G3)
      + t(60, 186, 'oben zu:', { b: 1 }) + t(60, 203, 'Daumen und') + t(60, 219, 'Zeigefinger')
      + t(170, 186, 'Finger zu,', { b: 1 }) + t(170, 203, 'einer nach') + t(170, 219, 'dem anderen')
      + t(280, 186, 'Hand auf:', { b: 1 }) + t(280, 203, 'Zitze füllt') + t(280, 219, 'sich neu')
      + li('M114 60L114 222M224 60L224 222', { c: 'var(--line)', sw: 1 })
      + t(170, 246, 'Drücken, nicht ziehen', { b: 1 })),
  },
  // ------------------------------------------------------------------ Geburt
  {
    wo: 'tiere/geburt-und-klauenpflege',
    nach: 'Normale Geburt',
    titel: 'Normallage: Zwei Vorderfüsse kommen zuerst, die Sohlen nach unten, die Nase liegt auf den Beinen. So braucht die Mutter keine Hilfe. Schema, rechts ist der Ausgang.',
    alt: 'Schema eines Lamms in der Gebärmutter von der Seite: beide Vorderbeine sind nach vorn gestreckt in den Geburtsweg, der Kopf liegt auf den Beinen, die Hinterbeine sind angewinkelt',
    svg: svg(158,
      lamm(8, 14)
      + t(220, 40, 'Normallage', { a: 'start', b: 1 }) + t(220, 60, 'Zwei Füsse voraus,', { a: 'start' }) + t(220, 76, 'Sohlen unten.', { a: 'start' }) + t(220, 92, 'Nase liegt auf', { a: 'start' }) + t(220, 108, 'den Beinen.', { a: 'start' })
      + pf(150, 140, 200, 140, A) + t(206, 144, 'Ausgang', { a: 'start' })),
  },
  {
    wo: 'tiere/geburt-und-klauenpflege',
    nach: 'Die zwei häufigsten Fehllagen',
    titel: 'Die zwei häufigsten Fehllagen. Rot ist der Teil, der falsch liegt. Du schiebst das Junge in der Wehenpause zurück und holst ihn nach vorn in die gestrichelte Lage.',
    alt: 'Oben: Lamm mit einem gestreckten Vorderbein und Kopf im Geburtsweg, das zweite Vorderbein ist rot nach hinten unter den Bauch geschlagen, ein Pfeil zeigt nach vorn. Unten: beide Vorderbeine gestreckt, der Kopf ist rot nach hinten auf die Schulter gedreht, ein Pfeil zeigt nach vorn',
    svg: svg(270,
      lamm(8, 10, { bein2: 'zurueck' })
      + li('M66 112Q120 124 170 96' + spitze(160, 106, 170, 96), { c: A, sw: 2.5 })
      + t(216, 34, 'Ein Bein zurück', { a: 'start', b: 1 }) + t(216, 54, 'Kopf zurück-', { a: 'start' }) + t(216, 70, 'schieben, Bein', { a: 'start' }) + t(216, 86, 'holen: Klaue in', { a: 'start' }) + t(216, 102, 'die hohle Hand', { a: 'start' })
      + li('M10 134L330 134', { c: 'var(--line)', sw: 1 })
      + lamm(8, 146, { kopf: 'zurueck' })
      + li('M92 162Q120 150 138 180' + spitze(136, 168, 138, 180), { c: A, sw: 2.5 })
      + t(216, 170, 'Kopf zurück', { a: 'start', b: 1 }) + t(216, 190, 'Junges zurück-', { a: 'start' }) + t(216, 206, 'schieben, Kopf', { a: 'start' }) + t(216, 222, 'fassen und nach', { a: 'start' }) + t(216, 238, 'vorn führen', { a: 'start' })),
  },
  // ------------------------------------------------------------------ Klauen
  {
    wo: 'tiere/geburt-und-klauenpflege',
    nach: 'Klauen schneiden',
    titel: 'Klaue vorher und nachher. Rot ist das Horn, das weg muss: die Schnabelspitze und die Wand, die sich über die Sohle gelegt hat. Danach läuft die Sohle gleich wie der Haarrand.',
    alt: 'Oben die Klaue von der Seite, links mit langer aufgebogener Spitze und gestrichelter Schnittlinie, rechts kurz mit ebener Sohle. Unten die Klaue von unten, links ist die Hornwand über beide Sohlenhälften gewachsen, rechts sind Wand und Sohle eben und der Spalt frei',
    svg: svg(266,
      t(86, 20, 'vorher', { b: 1 }) + t(262, 20, 'nachher', { b: 1 })
      + klaueSeite(70, 1) + klaueSeite(250, 0)
      + pf(120, 46, 92, 64) + t(124, 44, 'Haarrand', { a: 'start' })
      + li('M222 104L292 104', { c: M, sw: 1.5, d: 1 }) + t(262, 124, 'Sohle eben')
      + t(86, 124, 'Schnittlinie', {}) + li('M10 136L330 136', { c: 'var(--line)', sw: 1 })
      + t(170, 156, 'von unten', { m: 1 })
      + klaueUnten(86, 160, 1) + klaueUnten(262, 160, 0)
      + t(86, 250, 'Wand über der Sohle') + t(262, 250, 'Wand eben, Spalt frei')
      + pf(206, 196, 244, 196) + t(170, 192, 'Sohle') + t(170, 220, 'Spitze oben', { m: 1 })),
  },
  {
    wo: 'tiere/geburt-und-klauenpflege',
    nach: 'Klauen schneiden',
    titel: 'Haltegriff: Das Schaf sitzt auf dem Hintern und lehnt mit dem Rücken an deinen Beinen. Die Ziege bleibt stehen, kurz angebunden, und du winkelst den Fuss nach hinten hoch.',
    alt: 'Links eine stehende Person, vor ihr sitzt ein Schaf aufrecht auf dem Hintern, die Beine nach vorn. Rechts eine Ziege, die an einer Wand angebunden steht, ein Hinterbein ist nach hinten hochgewinkelt und wird von einer Hand gehalten',
    svg: svg(232,
      li('M8 200L332 200', { c: M, sw: 1.5 })
      // Person
      + '<circle cx="62" cy="34" r="11"/>' + li('M62 45L66 118M66 118L56 198M66 118L80 198M56 198L66 198M80 198L90 198')
      + li('M63 60L96 92L138 112', { sw: 2 })
      // Schaf sitzend
      + el(108, 146, 25, 44, { r: -14, f: 'currentColor', fo: 0.1 })
      + el(104, 86, 12, 15, { r: -14, f: 'currentColor', fo: 0.1 }) + li('M94 78L84 74M114 78L123 72') + punkt(108, 84, 1.8)
      + li('M122 116L150 108M124 126L152 122M130 172L162 162M126 184L160 184', { sw: 3 })
      + punkt(152, 107, 3.5) + punkt(154, 122, 3.5) + punkt(164, 161, 3.5) + punkt(162, 184, 3.5)
      + t(92, 220, 'Schaf sitzt, lehnt an dir')
      + li('M184 40L184 212', { c: 'var(--line)', sw: 1 })
      // Ziege an der Wand
      + li('M200 60L200 200', { sw: 5 }) + li('M202 96L222 100', { c: A, sw: 2.5 })
      + el(270, 116, 36, 18, { f: 'currentColor', fo: 0.1 })
      + li('M240 108L228 98') + el(220, 98, 11, 7, { r: -15, f: 'currentColor', fo: 0.1 }) + li('M226 92Q232 80 242 84M212 104L210 112')
      + li('M246 130L244 200M258 132L258 200M290 130L294 200', { sw: 3 })
      + li('M300 124L312 150L326 134', { c: A, sw: 3.5 }) + punkt(327, 133, 3.5, A)
      + li('M338 118L328 130', { sw: 2 })
      + t(274, 56, 'Fuss nach hinten hoch', { f: 12 }) + pf(318, 64, 322, 124)
      + t(266, 220, 'Ziege steht angebunden', { f: 12 })),
  },
  // ------------------------------------------------------------------ Hühner: Kalkwasser
  {
    wo: 'tiere/huehner',
    nach: 'Eier in Kalkwasser einlegen',
    titel: 'Eier im Kalkwassertopf: Spitze nach unten, zwei Fingerbreit Kalkwasser darüber, Deckel drauf, im Keller. Pro Liter Wasser zwei gehäufte Esslöffel gelöschter Kalk.',
    alt: 'Schnitt durch einen Topf mit Deckel: drei Lagen Eier stehen mit der Spitze nach unten, das Kalkwasser reicht über die oberste Lage, am Boden liegt ein weisser Kalksatz',
    svg: svg(214,
      re(44, 76, 122, 118, { c: G3, fo: 0.14, sw: 0, rx: 0 })
      + re(44, 184, 122, 10, { c: M, fo: 0.45, sw: 0, rx: 0 })
      + li('M42 54L42 186Q42 196 52 196L158 196Q168 196 168 186L168 54', { sw: 3.5 })
      + li('M30 42L180 42', { sw: 5 }) + li('M96 42L96 32L114 32L114 42', { sw: 3 })
      + li('M44 76L166 76', { c: G3, sw: 2.5 })
      + [166, 138, 110].map((y) => [58, 82, 105, 128, 152].map((x) => ei(x, y)).join('')).join('')
      + pf(196, 40, 184, 42) + t(200, 44, 'Deckel', { a: 'start' })
      + mass(178, 78, 178, 96) + t(190, 84, 'zwei Fingerbreit', { a: 'start' }) + t(190, 100, 'Kalkwasser', { a: 'start' })
      + pf(196, 138, 168, 138) + t(200, 136, 'Spitze nach', { a: 'start' }) + t(200, 152, 'unten', { a: 'start' })
      + pf(196, 190, 170, 190) + t(200, 194, 'Kalksatz', { a: 'start' })),
  },
  // ------------------------------------------------------------------ Bienen: Honig
  {
    wo: 'tiere/bienen',
    nach: 'Honig gewinnen ohne Schleuder',
    titel: 'Honig ohne Schleuder: Waben zerdrücken, im Tuch über einem Eimer warm abtropfen lassen. Die Reste mit Wasser schmelzen, das Wachs erstarrt oben als Scheibe.',
    alt: 'Drei Bilder: ein Topf, in dem Wabenstücke mit einem Stampfer zerdrückt werden; ein Eimer mit einem durchhängenden Tuch voll Wabenbrei, aus dem Honig tropft; ein Topf mit Wasser, auf dem eine feste Wachsscheibe schwimmt',
    svg: svg(212,
      t(18, 24, '1', { b: 1, f: 18 }) + t(128, 24, '2', { b: 1, f: 18 }) + t(238, 24, '3', { b: 1, f: 18 })
      // 1 zerdrücken
      + li('M26 92L26 152Q26 160 34 160L86 160Q94 160 94 152L94 92', { sw: 3 })
      + li('M34 150L42 140L52 148L60 138L70 148L80 140L88 150M36 134L44 126L54 134M66 130L74 122L84 132', { c: G1, sw: 2.5 })
      + li('M60 36L60 118', { sw: 4 }) + re(46, 118, 28, 10, { fo: 0.4, rx: 3 })
      + pf(76, 60, 76, 96, A)
      + t(60, 182, 'Waben', {}) + t(60, 198, 'zerdrücken')
      // 2 abtropfen
      + li('M136 92L142 160L198 160L204 92', { sw: 3 })
      + li('M134 92Q170 150 206 92Z', { c: G1, sw: 2.5, f: G1, fo: 0.4 })
      + li('M130 88L136 98M210 88L204 98', { sw: 3 })
      + li('M170 126L170 134M164 134L164 140M176 136L176 142', { c: G1, sw: 2.5 })
      + li('M141 150L199 150L198 159L142 159Z', { c: G1, sw: 0, f: G1, fo: 0.45 })
      + t(170, 74, 'Tuch', {}) + t(170, 182, 'warm abtropfen', { f: 12 }) + t(170, 198, '1 bis 2 Tage', { f: 12 })
      // 3 Wachs
      + li('M246 92L246 152Q246 160 254 160L306 160Q314 160 314 152L314 92', { sw: 3 })
      + re(248, 116, 64, 42, { c: G3, fo: 0.14, sw: 0, rx: 0 })
      + re(249, 106, 62, 10, { c: G1, fo: 0.6, sw: 2, rx: 2 })
      + pf(290, 70, 284, 102) + t(282, 62, 'Wachsscheibe')
      + t(280, 140, 'Wasser', { m: 1, f: 12 })
      + t(280, 182, 'Reste schmelzen,', { f: 12 }) + t(280, 198, 'erkalten lassen', { f: 12 })
      + li('M114 50L114 200M224 50L224 200', { c: 'var(--line)', sw: 1 })),
  },
  // ==R2-HOF-START==
  // ------------------------------------------------------------------ Nachtrag Runde 2
  {
    wo: 'tiere/heu-machen',
    nach: 'Wetzen und Dengeln',
    titel: 'Wetzen: Die Sense steht, die Hand hält das Blatt am Rücken, der nasse Stein fährt fast flach vom breiten Ende zur Spitze. Dengeln: Die Schneide liegt auf dem Eisen, der Hammer klopft einen schmalen Streifen dünn.',
    alt: 'Links Wetzen: Die Sense steht mit dem Stielende am Boden, das Blatt waagrecht auf Brusthöhe. Eine Hand hält das Blatt oben am Rücken, der Wetzstein liegt fast flach an der Schneide, ein Pfeil zeigt vom breiten Ende zur Spitze. Rechts Dengeln: Das Blatt liegt flach, die Schneide auf einem kleinen Eisen, ein Hammer schlägt auf einen schmalen, hervorgehobenen Streifen entlang der Schneide',
    svg: svg(252,
      t(86, 18, 'Wetzen', { b: 1 }) + t(256, 18, 'Dengeln', { b: 1 })
      + li('M170 28L170 214', { c: 'var(--line)', sw: 1 })
      // Wetzen: Stiel steht, Blatt waagrecht
      + li('M8 214L160 214', { c: M, sw: 1.5 })
      + li('M24 214L22 100', { sw: 4 })
      + li('M22 96Q84 66 158 88Q92 108 22 122Z', { sw: 1.5, f: 'currentColor', fo: 0.1 })
      + li('M22 96Q84 66 158 88', { sw: 4.5 })
      + el(52, 80, 15, 9, { r: -22, f: 'var(--surface)' }) + li('M42 78L40 90M49 75L47 88M56 73L55 85', { sw: 1.5 })
      + pf(60, 48, 54, 68) + t(14, 42, 'Hand hinter dem Rücken', { a: 'start', f: 12 })
      + `<rect x="78" y="97" width="48" height="11" rx="4" transform="rotate(-13 102 102)" fill="${A}" fill-opacity="0.6" stroke="${A}" stroke-width="2"/>`
      + pf(70, 136, 138, 114, A)
      + t(128, 140, 'Stein', { a: 'start', f: 12 })
      + t(22, 138, 'breites', { a: 'start', f: 12, m: 1 }) + t(22, 152, 'Ende', { a: 'start', f: 12, m: 1 }) + t(160, 78, 'Spitze', { a: 'end', f: 12, m: 1 })
      + t(96, 176, 'Stein nass, fast flach,') + t(96, 192, 'beide Seiten im Wechsel')
      // Dengeln: Blatt liegt, Schneide auf dem Eisen
      + re(238, 88, 30, 26, { fo: 0.4, rx: 2 })
      + li('M184 72Q250 44 332 66Q256 90 184 104Z', { sw: 1.5, f: 'currentColor', fo: 0.1 })
      + li('M184 72Q250 44 332 66', { sw: 4.5 })
      + li('M184 104Q256 90 332 66', { c: A, sw: 5 })
      + `<rect x="244" y="100" width="18" height="30" rx="2" transform="rotate(8 253 115)" fill="var(--surface)" stroke="currentColor" stroke-width="2.5"/>`
      + li('M255 124L318 146', { sw: 4 })
      + li('M236 98L230 92M270 96L276 90', { c: M, sw: 1.5 })
      + t(184, 60, 'Rücken', { a: 'start', f: 12, m: 1 })
      + pf(206, 136, 222, 104, A) + t(180, 150, 'Streifen so breit', { a: 'start', f: 12 }) + t(180, 164, 'wie ein Strohhalm', { a: 'start', f: 12 })
      + t(256, 186, 'leichte Schläge, dicht') + t(256, 202, 'an dicht, dann wetzen')
      + t(170, 240, 'Beim Wetzen alle Finger hinter dem Blattrücken.', { b: 1 })),
  },
  {
    wo: 'tiere/ziegen',
    nach: 'Zaun bauen und flicken',
    titel: 'Zaun für Ziegen und Schafe: Pfähle knietief und alle zwei bis drei Schritte, der Eckpfahl mit Strebe, die Drähte oder Stangen unten eng. Ohne Draht: Ruten um enger gesetzte Pfähle flechten.',
    alt: 'Oben ein Zaun von der Seite: drei Pfähle stecken 60 cm tief im Boden, Abstand zwei bis drei Schritte. Der Eckpfahl links ist mit einer schrägen Strebe gegen einen Stein abgestützt. Sieben Drähte, unten eng und oben weiter, bis 1,2 Meter Höhe. Unten ein Flechtzaun von oben gesehen: Ruten laufen abwechselnd vor und hinter den Pfählen durch',
    svg: svg(300,
      // Boden
      re(8, 150, 324, 50, { c: M, fo: 0.1, sw: 0, rx: 0 }) + li('M8 150L332 150', { c: M, sw: 1.5 })
      // Drähte: 10, 22, 35, 57, 80, 102, 120 cm (0.75 px pro cm)
      + li([142.5, 133.5, 124, 107, 90, 73.5, 60].map((y) => `M40 ${y}L300 ${y}`).join(''), { c: A, sw: 1.8 })
      // Pfähle über und unter dem Boden
      + li('M40 150L40 52', { sw: 7 }) + li('M132 150L132 56M224 150L224 56', { sw: 5 })
      + li('M40 150L40 198', { sw: 7, c: M }) + li('M132 150L132 195M224 150L224 195', { sw: 5, c: M })
      // Strebe und Stein
      + li('M44 86L92 148', { sw: 5 }) + el(100, 147, 9, 6, { f: 'currentColor', fo: 0.3 })
      + t(12, 26, 'Eckpfahl: dick, 80 cm tief,', { a: 'start' }) + t(12, 42, 'mit Strebe', { a: 'start' })
      + mass(132, 212, 224, 212) + t(178, 228, '2 bis 3 Schritte')
      + mass(246, 152, 246, 194) + t(254, 170, '60 cm tief,', { a: 'start', f: 12 }) + t(254, 184, 'bis zum Knie', { a: 'start', f: 12 })
      + mass(312, 60, 312, 148) + t(330, 40, '1,2 m', { a: 'end' }) + t(330, 54, 'Ziegen', { a: 'end', f: 12, m: 1 })
      + t(236, 138, 'unten eng', { a: 'start', f: 12 }) + t(236, 86, 'oben weiter', { a: 'start', f: 12 })
      // Flechtzaun von oben
      + t(12, 252, 'Flechtzaun von oben: Hasel- oder Weidenruten', { a: 'start', f: 12 }) + t(12, 267, 'abwechselnd vor und hinter den Pfählen', { a: 'start', f: 12 })
      + li('M14 286Q39 274 64 286T114 286T164 286T214 286T264 286T314 286', { c: G2, sw: 3 })
      + li('M14 286Q39 298 64 286T114 286T164 286T214 286T264 286T314 286', { c: A, sw: 3 })
      + [39, 89, 139, 189, 239, 289].map((x) => punkt(x, 286, 5)).join('')),
  },
  {
    wo: 'tiere/bienen',
    nach: 'Ein Volk übernehmen und erstmals öffnen',
    titel: 'Wabe lesen: oben und am Rand Honig, darunter ein Band Pollen, in der Mitte die Brut. Bucklige Deckel am Rand sind Drohnenbrut, ein hängender Zapfen ist eine Schwarmzelle. Schema.',
    alt: 'Eine Wabe im Rahmen. Oben und an den Seiten ein Bogen Honig, darunter ein schmaler Bogen Pollen, in der Mitte eine grosse Fläche Brut mit einzelnen offenen Zellen. Unten rechts ein Fleck mit grösseren, buckligen Zellen: Drohnenbrut. Am unteren Rand hängt ein Zapfen nach unten: Schwarmzelle. Darunter eine Legende mit den Merkmalen der Deckel',
    svg: svg(296,
      // Honig, Pollen, Brut als Bögen
      li('M24 34L216 34L216 176L24 176Z', { c: G1, sw: 0, f: G1, fo: 0.4 })
      + li('M36 176L36 138Q36 62 120 62Q204 62 204 138L204 176Z', { c: 'var(--g4)', sw: 0, f: 'var(--bg)' })
      + li('M36 176L36 138Q36 62 120 62Q204 62 204 138L204 176Z', { c: 'var(--g4)', sw: 0, f: 'var(--g4)', fo: 0.45 })
      + li('M52 176L52 144Q52 82 120 82Q188 82 188 144L188 176Z', { sw: 0, f: 'var(--bg)' })
      + li('M52 176L52 144Q52 82 120 82Q188 82 188 144L188 176Z', { sw: 1.5, c: M, f: 'currentColor', fo: 0.16 })
      // offene Brutzellen
      + [[96, 104], [130, 98], [112, 126], [150, 122], [78, 136], [134, 150], [98, 158], [70, 164]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--bg)" stroke="${M}" stroke-width="1.2"/>`).join('')
      // Drohnenbrut
      + li('M160 176L160 158Q174 146 188 156L188 176Z', { sw: 0, f: 'var(--bg)' })
      + li('M160 176L160 158Q174 146 188 156L188 176Z', { c: G3, sw: 1.5, f: G3, fo: 0.4 })
      + [[168, 162], [179, 160], [173, 170], [184, 169]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="${G3}" stroke-width="1.5"/>`).join('')
      // Schwarmzelle
      + li('M100 176Q97 198 106 201Q115 198 112 176Z', { c: D, sw: 2, f: D, fo: 0.45 })
      // Rahmen
      + li('M8 30L232 30', { sw: 6 }) + li('M22 32L22 208L218 208L218 32', { sw: 3 })
      // Beschriftung
      + pf(240, 46, 214, 46) + t(246, 50, 'Honig', { a: 'start', b: 1 })
      + pf(240, 76, 190, 76) + t(246, 80, 'Pollen', { a: 'start', b: 1 })
      + pf(240, 116, 180, 116) + t(246, 120, 'Brut', { a: 'start', b: 1 })
      + pf(240, 162, 192, 164) + t(246, 160, 'Drohnen-', { a: 'start', b: 1 }) + t(246, 175, 'brut', { a: 'start', b: 1 })
      + pf(240, 196, 116, 194, D) + t(246, 196, 'Schwarm-', { a: 'start', b: 1 }) + t(246, 211, 'zelle', { a: 'start', b: 1 })
      + t(120, 22, 'Wabe aus der Mitte des Volks', { m: 1, f: 12 })
      // Legende
      + t(12, 232, 'Honig: Deckel flach, hell, wächsern', { a: 'start', f: 12 })
      + t(12, 248, 'Pollen: offene Zellen, matt gelb bis braun', { a: 'start', f: 12 })
      + t(12, 264, 'Brut: Deckel bräunlich, matt, leicht gewölbt', { a: 'start', f: 12 })
      + t(12, 280, 'Schwarmzelle: hängender Zapfen, erdnussgross', { a: 'start', f: 12 })),
  },
  // ==R2-HOF-ENDE==
];
