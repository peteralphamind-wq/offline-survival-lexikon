// Zeichnungen, Nachtrag nach der Abnahme (fleisch). Aufbau siehe BILDER.md.
// Nüchterne Schemas: Lage der Schlagstelle, Schnittführung, Aufhängen. Bausteine wie in hof.js.
const M = 'var(--muted)';
const A = 'var(--accent)';
const D = 'var(--danger)';
const G1 = 'var(--g1)';
const G3 = 'var(--g3)';
const svg = (h, s) => `<svg viewBox="0 0 340 ${h}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
// Text. o.a: Anker, o.f: Grösse, o.b: fett, o.m: gedämpft
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.f || 13}" stroke="none" fill="${o.m ? M : 'currentColor'}" text-anchor="${o.a || 'middle'}"${o.b ? ' font-weight="700"' : ''}>${s}</text>`;
const spitze = (x1, y1, x2, y2) => {
  const w = Math.atan2(y2 - y1, x2 - x1);
  const p = (d) => `${(x2 - 8 * Math.cos(w + d)).toFixed(1)} ${(y2 - 8 * Math.sin(w + d)).toFixed(1)}`;
  return `M${p(0.5)}L${x2} ${y2}L${p(-0.5)}`;
};
const pf = (x1, y1, x2, y2, c = M, sw = 2) => `<path d="M${x1} ${y1}L${x2} ${y2}${spitze(x1, y1, x2, y2)}" stroke="${c}" stroke-width="${sw}"/>`;
const re = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 4}" stroke="${o.c || 'currentColor'}" stroke-width="${o.sw ?? 2}"${o.fo ? ` fill="${o.c || 'currentColor'}" fill-opacity="${o.fo}"` : ''}/>`;
const li = (d, o = {}) => `<path d="${d}"${o.c ? ` stroke="${o.c}"` : ''}${o.sw ? ` stroke-width="${o.sw}"` : ''}${o.d ? ` stroke-dasharray="${o.d === 1 ? '5 5' : o.d}"` : ''}${o.f ? ` fill="${o.f}"` : ''}${o.fo ? ` fill-opacity="${o.fo}"` : ''}/>`;
const g = (x, y, s, k = 1) => `<g transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ''}">${s}</g>`;
// Kreuz für eine Stelle, Nummer im Kreis
const kreuz = (x, y, c = A) => `<path d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x - 6} ${y + 6}L${x + 6} ${y - 6}" stroke="${c}" stroke-width="3.5"/>`;
const nr = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"/>${t(x, y + 4.5, n, { b: 1 })}`;

// Kopf von Schaf oder Ziege von der Seite, Nase links (um 150 breit, 140 hoch)
const kopf = (horn) => li('M22 86C30 72 52 56 70 46C80 38 92 32 104 34C116 36 130 44 150 50M22 86C18 94 22 104 32 106C50 110 70 108 86 106C98 106 104 118 110 138')
  + '<circle cx="66" cy="64" r="3" fill="currentColor" stroke="none"/>' + li('M24 98L40 96', { sw: 1.5 })
  + li('M110 50C122 48 134 54 138 66C126 68 114 62 110 50Z', { sw: 2, f: 'var(--surface)' })
  + (horn ? li('M88 39C84 20 92 6 112 2C106 12 102 24 103 35', { sw: 2.5, f: 'currentColor', fo: 0.15 }) : '')
  + li('M96 108L110 72', { c: D, sw: 3, d: '2 7' });

// Hängender Tierkörper an den Hinterbeinen, Mitte bei x = 0, Spreizholz bei y = 0, reicht bis y = 205
const haengend = (o = {}) => (o.ohneSeil ? '' : li('M0 0L0 -30', { sw: 2 }) + li('M-60 -34L60 -34', { sw: 6, c: M }))
  + li('M-58 0L58 0', { sw: 5, c: G1 })
  + li('M-50 -22L-48 4C-50 28 -44 50 -37 70C-41 100 -37 140 -27 166L-35 198L-27 200L-19 176C-16 186 -12 194 -10 204L10 204C12 194 16 186 19 176L27 200L35 198L27 166C37 140 41 100 37 70C44 50 50 28 48 4L50 -22L42 -22L40 4C36 22 20 40 0 54C-20 40 -36 22 -40 4L-42 -22Z', { f: 'currentColor', fo: 0.07 });
const hautschnitte = li('M-49 10L-39 10M39 10L49 10M-40 12C-34 28 -18 44 0 56C18 44 34 28 40 12M0 56L0 200M-30 186L-10 160M30 186L10 160', { c: A, sw: 2.5, d: '6 5' });

// Eimer (30 breit, 34 hoch) mit Füllung
const eimer = (x, y, c) => li(`M${x} ${y}L${x + 4} ${y + 34}L${x + 26} ${y + 34}L${x + 30} ${y}Z`, { f: c, fo: 0.3 }) + li(`M${x} ${y}C${x + 4} ${y - 14} ${x + 26} ${y - 14} ${x + 30} ${y}`, { sw: 1.5, c: M });
const dampf = (x, y) => li(`M${x} ${y}q-4 -5 0 -10M${x + 9} ${y}q-4 -5 0 -10M${x + 18} ${y}q-4 -5 0 -10`, { c: M, sw: 1.5 });
const kasten = (x, y, w, h, z, o = {}) => re(x, y, w, h, { c: o.c || M, sw: o.c ? 2 : 1.5, fo: o.c ? 0.14 : 0 }) + z.map((s, i) => t(x + w / 2, y + h / 2 + 4.5 - (z.length - 1) * 8 + i * 16, s, { b: i === 0 && o.b })).join('');

export default [
  {
    wo: 'tierprodukte/schaf-ziege-und-schwein-schlachten',
    nach: 'Betäuben: die Schlagstelle',
    titel: 'Schlagstelle bei Schaf und Ziege: ohne Hörner der höchste Punkt des Kopfes, Schlag senkrecht zur Kehle hin. Mit Hörnern und bei allen Ziegen direkt hinter den Hörnern, Schlag zum Kinn hin. Schema, kein Abbild.',
    alt: 'Zwei Köpfe von der Seite. Links ohne Hörner: Kreuz auf dem höchsten Punkt des Kopfes, Pfeil senkrecht nach unten Richtung Kehle. Rechts mit Hörnern: Kreuz direkt hinter dem Hornansatz, Pfeil schräg nach vorn unten Richtung Kinn. An beiden Hälsen eine rote gepunktete Linie gleich hinter dem Kiefer für den Halsschnitt',
    svg: svg(250,
      t(80, 16, 'Ohne Hörner', { b: 1 }) + t(256, 16, 'Mit Hörnern, alle Ziegen', { b: 1 })
      + g(6, 50, kopf(0) + li('M101 40L92 100', { c: A, sw: 1.5, d: 1 }) + pf(104, -12, 102, 24, A, 3) + kreuz(102, 33))
      + t(100, 34, 'höchster Punkt', { a: 'end' }) + t(60, 180, 'Richtung Kehle', { m: 1 })
      + g(180, 50, kopf(1) + li('M108 42L40 100', { c: A, sw: 1.5, d: 1 }) + pf(146, 8, 120, 30, A, 3) + kreuz(113, 36))
      + t(262, 40, 'direkt hinter', { a: 'end' }) + t(262, 56, 'den Hörnern', { a: 'end' }) + t(226, 180, 'Richtung Kinn', { m: 1 })
      + li('M20 212L52 212', { c: D, sw: 3, d: '2 7' }) + t(62, 216, 'Halsschnitt sofort danach: gleich hinter', { a: 'start' })
      + t(62, 233, 'dem Kiefer, von Ohr zu Ohr bis auf die Wirbel', { a: 'start' })),
  },
  {
    wo: 'tierprodukte/schaf-ziege-und-schwein-schlachten',
    nach: 'Aufhängen',
    titel: 'Aufhängen und Abziehen: Das Spreizholz steckt über dem Sprunggelenk zwischen Sehne und Knochen. Die gestrichelten Schnitte gehen nur durch die Haut, danach wird das Fell nach unten abgezogen.',
    alt: 'Tierkörper hängt kopfüber an den Hinterbeinen an einem Spreizholz unter einem Balken. Gestrichelte Linien zeigen die Hautschnitte: rund um beide Hinterbeine, an der Innenseite der Schenkel zur Mitte und in der Mittellinie bis zum Hals. Daneben vergrössert das Sprunggelenk: Das Holz steckt im Schlitz zwischen Sehne und Knochen',
    svg: svg(290,
      g(96, 56, haengend() + hautschnitte)
      + t(96, 14, 'Balken oder Ast', { m: 1 })
      + nr(30, 66, 1) + nr(64, 104, 2) + nr(118, 176, 3)
      + '<circle cx="262" cy="74" r="54" stroke="var(--muted)" stroke-width="1.5"/>'
      + li('M158 56L208 66', { c: M, sw: 1.5, d: 1 })
      + li('M240 26L246 98M258 24L261 98', { sw: 2.5 }) + li('M286 30C282 60 282 90 290 118', { sw: 5 })
      + '<ellipse cx="273" cy="76" rx="8" ry="11" fill="var(--g1)" fill-opacity="0.5" stroke="var(--g1)" stroke-width="2.5"/>'
      + t(250, 112, 'Knochen', { f: 12 }) + t(300, 50, 'Sehne', { a: 'start', f: 12 }) + t(262, 146, 'Holz im Schlitz zwischen', { f: 12 }) + t(262, 161, 'Sehne und Knochen', { f: 12 })
      + nr(182, 190, 1) + t(198, 195, 'rundum einschneiden', { a: 'start' })
      + nr(182, 216, 2) + t(198, 221, 'innen am Schenkel', { a: 'start' })
      + nr(182, 242, 3) + t(198, 247, 'Mittellinie bis Hals', { a: 'start' })
      + t(172, 266, 'Schneide nach aussen,', { a: 'start', m: 1 }) + t(172, 282, 'nur durch die Haut', { a: 'start', m: 1 })
      + t(96, 276, 'Hals', { m: 1, f: 12 })),
  },
  {
    wo: 'tierprodukte/schaf-ziege-und-schwein-schlachten',
    nach: 'Ausweiden im Hängen',
    titel: 'Ausweiden im Hängen, immer in dieser Reihenfolge: Enddarm zubinden, Bauch von oben nach unten öffnen, Därme und Mägen in die Wanne, zuletzt Herz und Lunge.',
    alt: 'Abgezogener Tierkörper hängt kopfüber, darunter eine Wanne. Vier Nummern: 1 oben zwischen den Hinterbeinen der Enddarm, 2 ein Pfeil in der Mittellinie von oben nach unten, 3 in der Bauchmitte Därme und Mägen, 4 unten im Brustkorb Herz und Lunge',
    svg: svg(300,
      g(84, 50, haengend()
        + li('M-28 96L28 96', { c: M, sw: 1.5, d: 1 })
        + '<ellipse cx="0" cy="118" rx="24" ry="30" fill="var(--g1)" fill-opacity="0.22" stroke="var(--g1)" stroke-width="1.5"/><ellipse cx="0" cy="170" rx="16" ry="12" fill="var(--danger)" fill-opacity="0.22" stroke="var(--danger)" stroke-width="1.5"/>'
        + li('M-26 152C-10 144 10 144 26 152', { c: M, sw: 2 }))
      + pf(84, 106, 84, 142, A, 3)
      + nr(84, 94, 1) + nr(112, 124, 2) + nr(84, 170, 3) + nr(84, 220, 4)
      + li('M40 270L48 294L120 294L128 270Z', { f: 'currentColor', fo: 0.1 }) + t(84, 287, 'Wanne', { m: 1, f: 12 })
      + nr(166, 40, 1) + t(182, 37, 'Enddarm umschneiden,', { a: 'start' }) + t(182, 53, 'herausziehen, zubinden', { a: 'start' })
      + nr(166, 96, 2) + t(182, 93, 'Bauch von oben nach', { a: 'start' }) + t(182, 109, 'unten, zwei Finger', { a: 'start' }) + t(182, 125, 'führen die Klinge', { a: 'start' })
      + nr(166, 166, 3) + t(182, 163, 'Därme und Mägen', { a: 'start' }) + t(182, 179, 'herausrollen, Galle weg', { a: 'start' })
      + nr(166, 222, 4) + t(182, 219, 'Zwerchfell durch,', { a: 'start' }) + t(182, 235, 'Herz und Lunge heraus', { a: 'start' })
      + t(182, 270, 'Nichts anschneiden,', { a: 'start', m: 1 }) + t(182, 286, 'was Kot oder Galle hält', { a: 'start', m: 1 })),
  },
  {
    wo: 'tierprodukte/schaf-ziege-und-schwein-schlachten',
    nach: 'Schwein betäuben und stechen',
    titel: 'Schwein: Die Schlagstelle liegt auf der Mitte der Stirn einen Fingerbreit über der Augenlinie. Gestochen wird in die Grube vor dem Brustbein, die Messerspitze zum Schwanz hin. Schema.',
    alt: 'Links ein Schweinekopf von vorn mit gestrichelter Linie durch beide Augen und einem Kreuz knapp darüber auf der Mittellinie. Rechts das Schwein von der Seite: ein Kreuz an der Unterseite des Halses direkt vor dem Brustbein, ein Pfeil zeigt von dort schräg nach hinten Richtung Schwanz',
    svg: svg(244,
      t(76, 16, 'Schlagstelle', { b: 1 }) + t(250, 16, 'Stichstelle', { b: 1 })
      + li('M36 86C36 50 116 50 116 86C116 116 102 146 94 160L58 160C50 146 36 116 36 86Z')
      + li('M44 66L28 34L62 56M108 66L124 34L90 56', { sw: 2 })
      + '<ellipse cx="76" cy="162" rx="21" ry="13" fill="var(--surface)" stroke-width="2"/><circle cx="69" cy="162" r="2.5" fill="currentColor" stroke="none"/><circle cx="83" cy="162" r="2.5" fill="currentColor" stroke="none"/>'
      + '<circle cx="56" cy="100" r="3.5" fill="currentColor" stroke="none"/><circle cx="96" cy="100" r="3.5" fill="currentColor" stroke="none"/>'
      + li('M22 100L130 100', { c: M, sw: 1.5, d: 1 }) + kreuz(76, 86)
      + t(76, 196, '1 Fingerbreit über', {}) + t(76, 212, 'der Augenlinie, Mitte', {})
      + li('M166 100L166 116M166 100C180 94 192 80 208 76L214 56L226 78C252 66 296 64 334 70M166 116C182 122 196 124 208 128C222 132 232 142 238 154L236 196L250 196L254 160C280 168 310 168 334 164')
      + '<circle cx="194" cy="94" r="3" fill="currentColor" stroke="none"/>'
      + li('M240 152L306 104', { c: A, sw: 1.5, d: 1 }) + pf(196, 184, 228, 161, A, 3) + kreuz(234, 150)
      + t(262, 216, 'Grube vor dem Brustbein,', {}) + t(262, 232, 'Tier liegt auf der Seite', { m: 1 }) + t(296, 96, 'zum Schwanz', { m: 1 })),
  },
  {
    wo: 'tierprodukte/schaf-ziege-und-schwein-schlachten',
    nach: 'Schwein brühen und schaben',
    titel: 'Brühwasser ohne Thermometer: drei Teile sprudelnd kochendes Wasser auf zwei Teile kaltes geben rund 60 bis 65 Grad.',
    alt: 'Drei dampfende Eimer mit kochendem Wasser plus zwei Eimer mit kaltem Wasser ergeben eine Wanne Brühwasser. Darunter die Fingerprobe: rasch durchziehen geht, drinlassen nicht',
    svg: svg(176,
      [10, 46, 82].map((x) => eimer(x, 42, G1) + dampf(x + 6, 26)).join('') + t(112, 100, '3 Teile kochend', { a: 'end' })
      + t(128, 66, '+', { f: 20, b: 1 })
      + [144, 180].map((x) => eimer(x, 42, G3)).join('') + t(176, 100, '2 Teile kalt')
      + pf(218, 60, 240, 60, A, 2.5)
      + li('M248 40L256 78L322 78L330 40Z', { f: A, fo: 0.2 }) + t(289, 64, '60–65 °C', { b: 1 }) + t(289, 100, 'Brühwasser')
      + t(170, 132, 'Fingerprobe: zwei-, dreimal rasch durchziehen geht,') + t(170, 149, 'drinlassen geht nicht.')
      + t(170, 169, 'Gehen die Borsten beim Zupfen leicht aus: schaben.', { m: 1 })),
  },
  {
    wo: 'tierprodukte/schaf-ziege-und-schwein-schlachten',
    nach: 'Ein Tier erlösen',
    titel: 'Entscheidungsweg bei einem leidenden Tier: Kannst du nicht heilen, erlöst du es am gleichen Tag. Ob das Fleisch essbar ist, hängt davon ab, ob das Tier vorher gesund war.',
    alt: 'Ablauf mit Pfeilen: Tier leidet. Frage: heilen oder lindern möglich? Ja: pflegen und täglich neu entscheiden. Nein: heute erlösen, betäuben und sofort entbluten. Frage: war es bis zum Unfall gesund? Ja: sofort ausweiden, Organe prüfen, essen. Nein: nicht essen, tief vergraben',
    svg: svg(286,
      kasten(30, 6, 280, 40, ['Tier leidet', 'Bein gebrochen, liegt fest, frisst nicht'], { b: 1 })
      + pf(170, 46, 170, 60) + kasten(80, 62, 180, 30, ['Heilen oder lindern möglich?'])
      + pf(80, 77, 52, 100) + t(58, 80, 'ja', { m: 1 }) + kasten(6, 104, 110, 40, ['pflegen, täglich', 'neu entscheiden'])
      + pf(220, 92, 220, 106) + t(236, 103, 'nein', { m: 1, a: 'start' })
      + kasten(130, 108, 204, 40, ['Heute erlösen', 'betäuben, sofort entbluten'], { c: A, b: 1 })
      + pf(232, 148, 232, 162) + kasten(100, 164, 234, 30, ['War es bis zum Unfall gesund?'])
      + pf(150, 194, 100, 222) + t(112, 204, 'ja', { m: 1 }) + kasten(6, 226, 170, 54, ['sofort ausweiden,', 'Organe prüfen,', 'dann essen'])
      + pf(280, 194, 280, 224) + t(292, 212, 'nein', { m: 1, a: 'start' }) + kasten(190, 226, 144, 54, ['nicht essen:', 'hüfttief vergraben', 'oder verbrennen'], { c: D })),
  },
  {
    wo: 'tierprodukte/schlachtung-schritt-fuer-schritt',
    nach: 'Huhn',
    titel: 'Huhn betäuben: an den Beinen halten, der Kopf liegt auf dem Hackstock, ein kräftiger Schlag mit dem Rundholz auf den Hinterkopf. Sofort danach der Schnitt direkt unter dem Kiefer. Schema.',
    alt: 'Huhn hängt an den Beinen gehalten kopfüber, der Kopf liegt auf einem Hackstock. Ein Rundholz zeigt mit Pfeil auf den Hinterkopf, dort ein Kreuz. Eine rote gepunktete Linie am Hals direkt beim Kopf zeigt den Schnitt',
    svg: svg(232,
      re(50, 180, 150, 46, { fo: 0.08 }) + t(125, 210, 'Hackstock', { m: 1 })
      + '<circle cx="236" cy="22" r="13" fill="var(--surface)" stroke-width="2"/>' + t(256, 27, 'Hand hält', { a: 'start' }) + t(256, 43, 'beide Beine', { a: 'start' })
      + li('M232 34L212 70M240 34L224 74', { sw: 2.5, c: G1 })
      + li('M240 84L264 76M242 94L268 94M238 104L262 112', { sw: 2 })
      + li('M226 66C250 86 244 124 216 140C196 150 172 144 164 128C156 108 176 72 226 66Z', { f: 'currentColor', fo: 0.07 })
      + li('M232 84C220 96 204 120 196 138', { sw: 1.5, c: M })
      + li('M170 122C154 136 138 148 122 158M166 140C152 152 138 164 124 174')
      + '<ellipse cx="110" cy="168" rx="15" ry="10" fill="var(--surface)" stroke-width="2.5"/>' + li('M97 171L80 175L98 163', { sw: 2 }) + '<circle cx="105" cy="167" r="2" fill="currentColor" stroke="none"/>'
      + li('M131 142L143 172', { c: D, sw: 3.5, d: '2 7' })
      + li('M34 58L88 130', { sw: 8, c: G1 }) + pf(94, 112, 110, 150, A, 3) + kreuz(114, 158)
      + t(8, 28, 'Rundholz: ein Schlag', { a: 'start' }) + t(8, 44, 'auf den Hinterkopf', { a: 'start' })
      + li('M226 152L258 152', { c: D, sw: 3.5, d: '2 7' }) + t(226, 174, 'Schnitt direkt', { a: 'start' }) + t(226, 190, 'unter dem Kiefer,', { a: 'start' }) + t(226, 206, 'sofort danach', { a: 'start' })),
  },
  {
    wo: 'tierprodukte/schlachtung-schritt-fuer-schritt',
    nach: 'Huhn',
    titel: 'Huhn ausnehmen: erst am Hals Kropf und Luftröhre lösen, dann hinten quer einschneiden und die Kloake umschneiden, dann mit der Hand den Rippen entlang hineingreifen und alles in einem Zug herausziehen.',
    alt: 'Gerupftes Huhn auf dem Rücken, Hals links, Beine rechts oben. Nummer 1 am Hals, Nummer 2 ein gestrichelter Querschnitt zwischen Brustbeinspitze und Kloake samt Kreis um die Kloake, Nummer 3 ein Pfeil von hinten in den Körper nach vorn',
    svg: svg(252,
      li('M66 92C90 56 190 46 236 70C262 84 262 116 236 130C190 154 90 144 66 108C60 102 60 98 66 92Z', { f: 'currentColor', fo: 0.07 })
      + li('M66 92L34 90M66 108L34 110M34 90L34 110') + li('M96 100L206 100', { sw: 1.5, c: M })
      + li('M226 74C244 52 262 42 282 36M240 82C258 64 274 54 292 50', { sw: 2.5 }) + li('M282 36L292 50', { sw: 2.5 })
      + li('M228 126C246 146 264 156 284 162M240 118C258 134 276 144 294 148', { sw: 2.5 }) + li('M284 162L294 148', { sw: 2.5 })
      + li('M120 62C108 50 92 46 80 50M120 138C108 150 92 154 80 150', { sw: 2, c: M })
      + li('M44 100L78 100', { c: A, sw: 2.5, d: '6 5' }) + nr(40, 70, 1)
      + li('M222 84L222 116', { c: A, sw: 2.5, d: '6 5' }) + '<circle cx="244" cy="100" r="8" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="4 4"/>' + nr(222, 60, 2)
      + pf(312, 100, 262, 100, A, 3) + li('M214 100L150 100', { c: A, sw: 2, d: 1 }) + nr(320, 78, 3)
      + t(150, 86, 'Brustbein', { m: 1, f: 12 })
      + nr(22, 184, 1) + t(38, 189, 'Hals: Kropf und Luftröhre lösen', { a: 'start' })
      + nr(22, 208, 2) + t(38, 213, 'quer einschneiden, Kloake umschneiden', { a: 'start' })
      + nr(22, 232, 3) + t(38, 237, 'hineingreifen, alles in einem Zug heraus', { a: 'start' })),
  },
  {
    wo: 'tierprodukte/schlachtung-schritt-fuer-schritt',
    nach: 'Huhn: nur mit Beil und Hackstock',
    titel: 'Hackstock von oben: Der Hals liegt zwischen zwei Nägeln, ein leichter Zug an den Beinen streckt ihn. Der Hieb fällt direkt hinter dem Kopf.',
    alt: 'Runder Hackstock von oben gesehen mit zwei Nägeln. Der Hals des Huhns liegt zwischen den Nägeln, der Kopf links davon. Eine rote gepunktete Linie quer über den Hals direkt hinter dem Kopf zeigt den Hieb. Ein Pfeil am Körper zeigt den Zug an den Beinen nach rechts',
    svg: svg(200,
      '<circle cx="120" cy="100" r="72" fill="currentColor" fill-opacity="0.07" stroke-width="2"/>'
      + li('M96 94C130 92 170 90 214 86M96 106C130 108 170 110 214 114')
      + '<ellipse cx="84" cy="100" rx="14" ry="10" fill="var(--surface)" stroke-width="2.5"/>' + li('M70 96L56 100L70 104', { sw: 2 }) + '<circle cx="80" cy="97" r="2" fill="currentColor" stroke="none"/>'
      + li('M214 86C240 64 300 64 322 84C334 96 334 104 322 116C300 136 240 136 214 114', { f: 'currentColor', fo: 0.07 })
      + '<circle cx="136" cy="82" r="5" fill="currentColor" stroke="none"/><circle cx="136" cy="118" r="5" fill="currentColor" stroke="none"/>'
      + li('M106 66L106 134', { c: D, sw: 3.5, d: '2 7' })
      + pf(250, 150, 310, 150, A, 3)
      + t(150, 72, '2 Nägel', { a: 'start' }) + t(106, 54, 'Hieb', { b: 1 }) + t(120, 192, 'Hackstock von oben', { m: 1 }) + t(268, 104, 'Körper', { m: 1 })
      + t(280, 172, 'an den Beinen', {}) + t(280, 188, 'ziehen', {})),
  },
  {
    wo: 'tierprodukte/schlachtung-schritt-fuer-schritt',
    nach: 'Kaninchen',
    titel: 'Kaninchen: Die Schlagstelle liegt auf dem Hinterkopf direkt hinter den Ohren. Sofort danach der Halsschnitt unter dem Kiefer. Schema.',
    alt: 'Kopf und Vorderkörper eines Kaninchens von der Seite. Ein Kreuz direkt hinter dem Ansatz der Ohren, ein Pfeil zeigt von oben hinten darauf. Eine rote gepunktete Linie am Hals unter dem Kiefer zeigt den Schnitt',
    svg: svg(202,
      li('M40 108C50 90 70 80 90 80M40 108C36 116 40 124 50 126C66 130 80 130 92 132C106 136 118 146 126 160L126 186M112 88C132 96 160 100 196 96C230 92 262 110 276 150')
      + li('M88 80C82 54 86 28 98 10C108 28 108 58 102 84M100 84C100 60 108 36 122 22C128 40 124 66 112 88', { f: 'var(--surface)' })
      + '<circle cx="68" cy="100" r="3.5" fill="currentColor" stroke="none"/>' + li('M42 116L52 114', { sw: 1.5 })
      + li('M94 134L104 96', { c: D, sw: 3, d: '2 7' })
      + pf(166, 52, 130, 84, A, 3) + kreuz(123, 91)
      + t(174, 44, 'Schlag direkt hinter', { a: 'start' }) + t(174, 60, 'den Ohren', { a: 'start' })
      + li('M150 178L182 178', { c: D, sw: 3, d: '2 7' }) + t(190, 174, 'Halsschnitt unter', { a: 'start' }) + t(190, 190, 'dem Kiefer, sofort', { a: 'start' })),
  },
  {
    wo: 'tierprodukte/schlachtung-schritt-fuer-schritt',
    nach: 'Kaninchen',
    titel: 'Fell abziehen beim Kaninchen: rund um die Läufe einschneiden, innen an den Schenkeln bis zum After auftrennen, dann das Fell wie einen Pullover nach unten ziehen.',
    alt: 'Zwei kopfüber hängende Kaninchenkörper. Links mit gestrichelten Schnitten rund um die Hinterläufe und an der Innenseite der Schenkel bis zur Mitte. Rechts ist das Fell bis zur Körpermitte nach unten gezogen, Pfeile zeigen nach unten',
    svg: svg(250,
      g(78, 46, haengend({ ohneSeil: 1 }) + li('M-49 10L-39 10M39 10L49 10M-40 12C-34 28 -18 44 0 56C18 44 34 28 40 12', { c: A, sw: 3, d: '6 5' }), 0.8)
      + nr(22, 62, 1) + nr(78, 110, 2)
      + g(250, 46, haengend({ ohneSeil: 1 })
        + li('M-46 112C-30 104 -14 118 0 108C14 118 30 104 46 112L42 200C30 226 -30 226 -42 200Z', { f: 'var(--surface)', sw: 2 })
        + li('M-46 112C-30 104 -14 118 0 108C14 118 30 104 46 112L42 200C30 226 -30 226 -42 200Z', { f: 'currentColor', fo: 0.28, sw: 2 }), 0.8)
      + pf(196, 110, 196, 160, A, 3) + pf(304, 110, 304, 160, A, 3) + nr(250, 96, 3)
      + t(78, 236, 'Schnitte', { m: 1 }) + t(250, 246, 'Fell nach unten ziehen', { m: 1 })
      + t(164, 22, 'an zwei Nägeln oder am Spreizholz aufhängen', { m: 1, f: 12 })),
  },
  {
    wo: 'tierprodukte/wurst-und-poekeln',
    nach: 'Wiegen ohne Waage',
    titel: 'Balkenwaage aus Stab und Schnur: Ein Liter Wasser wiegt ein Kilo. Hängt der Stab waagrecht, ist das Fleisch gleich schwer wie das Wasser.',
    alt: 'Ein Stab hängt in der Mitte an einer Schnur. Am linken Ende hängt ein Stück Fleisch, am rechten Ende gleich weit von der Mitte eine Flasche mit einem Liter Wasser. Darunter: ein gestrichener Esslöffel Salz wiegt rund 15 Gramm, ein Teelöffel rund 5 Gramm',
    svg: svg(232,
      li('M130 10L210 10', { sw: 5, c: M }) + li('M170 10L170 44', { sw: 2 })
      + li('M40 46L300 46', { sw: 6, c: G1 })
      + li('M60 46L60 86M280 46L280 78', { sw: 2 })
      + li('M44 96C40 82 80 80 78 98C84 120 74 140 58 140C40 140 36 118 44 96Z', { f: D, fo: 0.25 })
      + li('M272 78L288 78L288 90C298 96 298 104 298 110L298 150L262 150L262 110C262 104 262 96 272 90Z') + li('M263 112L297 112L297 149L263 149Z', { f: G3, fo: 0.35, c: G3, sw: 1 })
      + li('M64 30L166 30M174 30L276 30', { c: M, sw: 1.5 }) + li('M64 26L64 34M166 26L166 34M174 26L174 34M276 26L276 34', { c: M, sw: 1.5 })
      + t(115, 24, 'gleich lang', { m: 1, f: 12 }) + t(225, 24, 'gleich lang', { m: 1, f: 12 })
      + t(60, 160, 'Fleisch') + t(280, 168, '1 Liter Wasser') + t(280, 185, '= 1 Kilo', { b: 1 })
      + t(170, 110, 'Stab waagrecht:') + t(170, 127, 'gleich schwer', { b: 1 })
      + t(170, 208, '1 gestrichener Esslöffel Salz: rund 15 g') + t(170, 225, '1 gestrichener Teelöffel: rund 5 g', { m: 1 })),
  },
  {
    wo: 'tierprodukte/kaese-und-joghurt',
    nach: 'Wärme ohne Thermometer',
    titel: 'Drei Wärmestufen beim Käsen, die du mit der Hand unterscheidest: neutral am Handgelenk fürs Lab, badewarm für Bruch und Quark, deutlich warm für Joghurt.',
    alt: 'Balken von kühl nach warm mit drei Marken: 32 Grad, am Handgelenk weder warm noch kalt, für das Lab. 38 bis 40 Grad, badewarm, für Bruch und Quark. 42 bis 45 Grad, deutlich warm, Finger zehn Sekunden, für Joghurt',
    svg: svg(178,
      re(16, 44, 308, 14, { c: M, sw: 1.5, rx: 7 })
      + li('M24 51L96 51', { c: G3, sw: 8 }) + li('M110 51L214 51', { c: G1, sw: 8, }) + li('M228 51L316 51', { c: D, sw: 8 })
      + li('M60 40L60 66M170 40L170 66M280 40L280 66', { sw: 2.5 })
      + t(60, 26, '32 °C', { b: 1, f: 15 }) + t(170, 26, '38–40 °C', { b: 1, f: 15 }) + t(280, 26, '42–45 °C', { b: 1, f: 15 })
      + t(60, 88, 'am Handgelenk') + t(60, 104, 'weder warm') + t(60, 120, 'noch kalt')
      + t(170, 88, 'badewarm:') + t(170, 104, 'die Hand bleibt') + t(170, 120, 'gern drin')
      + t(280, 88, 'deutlich warm:') + t(280, 104, 'Finger gut') + t(280, 120, '10 Sekunden')
      + li('M16 136L324 136', { c: 'var(--line)', sw: 1 })
      + t(60, 160, 'Lab einrühren', { b: 1 }) + t(170, 160, 'Bruch, Quark', { b: 1 }) + t(280, 160, 'Joghurt', { b: 1 })),
  },
  // ==R2-HOF-START==
  {
    wo: 'tierprodukte/kaese-und-joghurt',
    nach: 'Lab selber gewinnen',
    titel: 'Die vier Mägen beim Milchlamm oder Gitzi: Der Labmagen ist der letzte und der grösste, voll geronnener Milch. Am Eingang und am Ausgang abschneiden. Schema.',
    alt: 'Kette von links nach rechts: Speiseröhre, drei kleine Vormägen (1 Pansen, 2 Netzmagen, 3 Blättermagen), dann der grosse, längliche Labmagen (4), gefüllt mit geronnener Milch, danach der dünne Darm. Zwei gestrichelte Linien vor und nach dem Labmagen zeigen, wo abgeschnitten wird',
    svg: svg(212,
      t(170, 18, 'Milchlamm oder Gitzi, 2 bis 4 Wochen alt', { m: 1 })
      + li('M8 62L40 84', { sw: 4 }) + t(8, 52, 'Speiseröhre', { a: 'start', f: 12, m: 1 })
      + '<ellipse cx="60" cy="100" rx="24" ry="20" fill="currentColor" fill-opacity="0.08"/>' + t(60, 105, '1', { b: 1 })
      + '<ellipse cx="98" cy="84" rx="12" ry="11" fill="currentColor" fill-opacity="0.08"/>' + t(98, 89, '2', { b: 1 })
      + '<ellipse cx="126" cy="102" rx="14" ry="13" fill="currentColor" fill-opacity="0.08"/>' + t(126, 107, '3', { b: 1 })
      + `<ellipse cx="204" cy="104" rx="56" ry="30" fill="${A}" fill-opacity="0.3" stroke="${A}"/>` + t(204, 100, '4 Labmagen', { b: 1 }) + t(204, 116, 'geronnene Milch', { f: 12 })
      + li('M81 90L88 88M108 90L115 95M139 104L148 104', { sw: 3 })
      + li('M260 104Q270 88 280 104T300 104T320 104L334 96', { sw: 3 }) + t(300, 132, 'Darm', { f: 12, m: 1 })
      + li('M144 70L144 138M262 74L262 134', { c: D, sw: 2.5, d: '6 5' })
      + t(203, 50, 'hier abschneiden') + pf(160, 54, 147, 68, D) + pf(246, 54, 259, 72, D)
      + t(12, 164, '1 Pansen, 2 Netzmagen, 3 Blättermagen: noch klein', { a: 'start', f: 12 })
      + t(12, 182, '4 Labmagen: der grösste, direkt vor dem Darm', { a: 'start', b: 1 })
      + t(12, 202, 'Beim erwachsenen Tier ist der Pansen der grösste.', { a: 'start', f: 12, m: 1 })),
  },
  // ==R2-HOF-ENDE==
];
