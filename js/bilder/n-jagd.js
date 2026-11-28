// Zeichnungen, Nachtrag nach der Abnahme (jagd). Aufbau siehe BILDER.md.
// Kleine Helfer, damit die Zeichnungen lesbar bleiben. Heraus kommt reines SVG nach den Regeln in BILDER.md.
const S = (h, inhalt) => `<svg viewBox="0 0 340 ${h}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${inhalt}</svg>`;
// Text: x, y, Inhalt, Ausrichtung, Farbe, fett
const T = (x, y, s, a = 'middle', f = 'currentColor', fett = false) => `<text x="${x}" y="${y}" font-size="13" stroke="none" fill="${f}" text-anchor="${a}"${fett ? ' font-weight="700"' : ''}>${s}</text>`;
// Hinweislinie mit Punkt am Ziel
const L = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--muted)" stroke-width="1.2"/><circle cx="${x2}" cy="${y2}" r="1.8" fill="var(--muted)" stroke="none"/>`;
// Pfeil von (x1,y1) nach (x2,y2)
const A = (x1, y1, x2, y2, farbe = 'currentColor', w = 2.5, strich = '') => {
  const w0 = Math.atan2(y2 - y1, x2 - x1);
  const p = (d) => `${(x2 - 7 * Math.cos(w0 + d)).toFixed(1)} ${(y2 - 7 * Math.sin(w0 + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${farbe}" stroke-width="${w}"${strich ? ` stroke-dasharray="${strich}"` : ''}/><path d="M${p(0.5)}L${x2} ${y2}L${p(-0.5)}" stroke="${farbe}" stroke-width="${w}"/>`;
};
// Kleiner Fisch als Zeichen: Mitte x,y, Länge l, r = 1 Kopf rechts, -1 Kopf links
const F = (x, y, l = 30, r = 1, extra = '') => {
  const a = l / 2;
  const h = l / 4.4;
  return `<path d="M${x + r * a} ${y}Q${x} ${y - h * 2} ${x - r * a * 0.55} ${y}Q${x} ${y + h * 2} ${x + r * a} ${y}ZM${x - r * a * 0.55} ${y}L${x - r * a} ${y - h}L${x - r * a} ${y + h}Z" stroke-width="2" ${extra}/><circle cx="${x + r * a * 0.6}" cy="${y - 1}" r="1.2" fill="currentColor" stroke="none"/>`;
};
// Grosser Fisch von der Seite, Kopf links (für Töten und Ausnehmen)
const FISCH = '<path d="M30 100C60 62 150 56 220 84L262 92L300 66L292 100L300 134L262 108L220 116C150 144 60 138 30 100Z" fill="currentColor" fill-opacity="0.08"/><path d="M130 66L150 54L178 70M140 133L150 150L162 131M206 121L214 140L228 114M100 112L118 124L112 108" stroke-width="2"/><circle cx="62" cy="90" r="5" stroke-width="2"/><circle cx="62" cy="90" r="1.6" fill="currentColor" stroke="none"/><path d="M40 106L52 104" stroke-width="2"/>';
const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

export default [
  {
    wo: 'jagd/fallenarten-nach-tier',
    nach: 'Kastenfalle bauen',
    titel: 'Kastenfalle für den Marder mit Massen, Seitenwand weggelassen. Die Tür läuft vorne zwischen den Leisten, das Dach beginnt erst dahinter. Unten der Auslöser gross: Das Gewicht der Tür zieht das Stellholz nach oben, seine Kerbe hakt unter der Dachkante. Zieht das Tier am Köder, rutscht die Kerbe ab und die Tür fällt.',
    alt: 'Seitenansicht einer Kastenfalle aus Brettern: vorne die hochgezogene Falltür zwischen zwei Paar Führungsleisten, die innen an den Seitenwänden sitzen und über die Kiste hinausragen, das Dach beginnt erst hinter den Leisten, auf dem Dach eine Stütze, etwa so hoch wie die Kiste, mit einem Hebel wie eine Wippe. Der Hebel steht schräg: vorn hoch über den Leisten, hinten tiefer, aber noch über dem Dach. Vorne hängt die Tür am Hebel, ihre Unterkante steht auf der Höhe der Dachunterseite, hinten führt eine Schnur zum Stellholz, das durch ein Loch im Dach in die Kiste ragt und unten den Köder trägt. Die Rückwand ist ein Gitter. Masse: innen 20 mal 20 Zentimeter, Länge 80 bis 100 Zentimeter für den Marder, 50 Zentimeter für die Ratte. Darunter vergrössert der Auslöser: Die Kerbe im Stellholz hakt unter der Kante des Dachbretts, die Schnur zieht nach oben.',
    svg: S(328,
      '<g transform="translate(0 12)"><path d="M10 150L330 150" stroke="var(--muted)" stroke-width="1.5"/>'
      + '<path d="M86 96L255 96M269 96L292 96M68 147L292 147" stroke-width="4"/>'
      + '<path d="M290 100L290 144" stroke-width="2" stroke-dasharray="2 5"/><path d="M284 100L284 144" stroke-width="2" stroke-dasharray="2 5"/>'
      + '<path d="M70 145L70 28M82 145L82 28" stroke="var(--muted)" stroke-width="2.5"/><rect x="66" y="23" width="8" height="6" rx="1" fill="var(--muted)" stroke="var(--muted)" stroke-width="1.5"/>'
      + '<rect x="73" y="98" width="6" height="47" rx="2" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 4"/>'
      + '<rect x="73" y="28" width="6" height="68" rx="2" fill="var(--accent)" fill-opacity="0.55" stroke="var(--accent)" stroke-width="2"/>'
      + '<path d="M170 94L170 44M163 35L170 44L177 35" stroke-width="3"/><path d="M75 20.8L266 55.4" stroke-width="3"/>'
      + '<path d="M76 21L76 28M262 55L262 80" stroke-width="1.8"/>'
      + '<path d="M259 80L265 80L265 128L255 128L255 99L259 99Z" fill="currentColor" fill-opacity="0.3" stroke-width="1.8"/><circle cx="260" cy="134" r="5" fill="var(--g1)" stroke="none"/>'
      + A(52, 100, 52, 140, 'var(--accent)')
      + T(28, 48, 'Falltür') + L(48, 50, 73, 56)
      + T(130, 12, 'Hebel, schräg') + L(124, 16, 124, 28)
      + T(162, 64, 'Stütze,', 'end') + T(162, 80, 'kistenhoch', 'end')
      + T(272, 72, 'Schnur', 'start')
      + T(238, 116, 'Loch', 'end') + L(241, 110, 256, 99)
      + T(96, 128, 'innen 20 × 20 cm', 'start')
      + T(298, 126, 'Gitter', 'start')
      + T(8, 170, 'Führungsleisten', 'start') + L(64, 158, 70, 140)
      + T(250, 170, 'Stellholz mit Köder') + L(262, 158, 262, 141)
      + '<path d="M68 186L292 186M68 181L68 191M292 181L292 191" stroke="var(--muted)" stroke-width="1.5"/>'
      + T(180, 204, 'Länge: Marder 80 bis 100 cm, Ratte 50 cm')
      + '<path d="M6 216L334 216" stroke="var(--line)" stroke-width="1"/>'
      + T(8, 238, 'Der Auslöser:', 'start', 'var(--muted)')
      + '<rect x="60" y="256" width="70" height="12" fill="var(--surface-2)" stroke-width="2"/><rect x="148" y="256" width="50" height="12" fill="var(--surface-2)" stroke-width="2"/>'
      + '<path d="M132 240L142 240L142 302L124 302L124 269L132 269Z" fill="currentColor" fill-opacity="0.3" stroke-width="2"/>'
      + A(137, 238, 137, 224, 'var(--accent)')
      + '<circle cx="116" cy="298" r="5" fill="var(--g1)" stroke="none"/>' + A(108, 298, 90, 298, 'var(--g1)')
      + T(150, 234, 'Schnur zieht nach oben', 'start')
      + T(8, 266, 'Dach', 'start')
      + T(150, 288, 'Kerbe hakt unter die Kante', 'start') + L(147, 284, 128, 271)
      + T(8, 302, 'Tier zieht', 'start')
      + T(150, 306, 'rutscht ab: Tür fällt', 'start', 'var(--accent)', true) + '</g>'),
  },
  {
    wo: 'jagd/fallenarten-nach-tier',
    nach: 'Kastenfalle bauen',
    titel: 'Die Türführung. Links von vorn: Die vier Leisten sitzen innen an den Seitenwänden und ragen über die Kiste hinaus, die Tür hängt dazwischen, ein Querholz hält die vorderen Leisten oben zusammen. Rechts von oben, ohne Dach: Die Tür läuft im Spalt zwischen dem vorderen und dem hinteren Leistenpaar.',
    alt: 'Zwei Zeichnungen. Links die Kastenfalle von vorn: ein Kasten aus Brettern, innen links und rechts je eine senkrechte Leiste, die vom Boden bis weit über das Dach reicht, oben verbindet ein Querholz die beiden. Zwischen den Leisten hängt die hochgezogene Falltür an einer Schnur, gestrichelt ist ihre Lage, wenn sie gefallen ist. Rechts der Blick von oben auf das vordere Ende ohne Dach: An jeder Seitenwand sitzen innen zwei Leisten hintereinander, im Spalt dazwischen steckt die Tür quer über die ganze Breite. Das Dach beginnt erst hinter den hinteren Leisten.',
    svg: S(232,
      T(86, 16, 'von vorn', 'middle', 'var(--muted)') + T(256, 16, 'von oben, ohne Dach', 'middle', 'var(--muted)')
      + '<path d="M10 196L164 196" stroke="var(--muted)" stroke-width="1.5"/>'
      + '<rect x="40" y="122" width="92" height="74" stroke-width="3"/><rect x="47" y="129" width="78" height="60" stroke-width="1.5"/>'
      + '<rect x="47" y="42" width="7" height="147" fill="var(--muted)" fill-opacity="0.45" stroke-width="1.8"/><rect x="118" y="42" width="7" height="147" fill="var(--muted)" fill-opacity="0.45" stroke-width="1.8"/>'
      + '<rect x="56" y="52" width="60" height="68" fill="var(--accent)" fill-opacity="0.45" stroke="var(--accent)" stroke-width="2"/>'
      + '<rect x="56" y="131" width="60" height="57" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="3 4"/>'
      + '<path d="M86 52L86 28" stroke-width="1.8"/><rect x="43" y="37" width="86" height="7" rx="1" fill="var(--surface-2)" stroke-width="1.8"/>' + T(2, 62, 'Quer-', 'start') + T(2, 77, 'holz', 'start') + L(30, 53, 45, 44) + A(86, 84, 86, 112, 'var(--accent)')
      + T(142, 32, 'Schnur', 'start') + L(139, 28, 88, 31)
      + T(142, 78, 'Tür', 'start') + L(140, 74, 114, 74)
      + T(4, 216, 'Leisten innen, links und rechts', 'start') + L(30, 204, 50, 180)
      + '<path d="M210 62L334 62M210 150L334 150" stroke-width="5"/>'
      + '<rect x="212" y="66" width="10" height="12" fill="var(--muted)" fill-opacity="0.45" stroke-width="1.8"/><rect x="212" y="134" width="10" height="12" fill="var(--muted)" fill-opacity="0.45" stroke-width="1.8"/>'
      + '<rect x="236" y="66" width="10" height="12" fill="var(--muted)" fill-opacity="0.45" stroke-width="1.8"/><rect x="236" y="134" width="10" height="12" fill="var(--muted)" fill-opacity="0.45" stroke-width="1.8"/>'
      + '<rect x="225" y="67" width="8" height="78" fill="var(--accent)" fill-opacity="0.45" stroke="var(--accent)" stroke-width="2"/>'
      + '<path d="M250 66L250 146" stroke-width="2" stroke-dasharray="5 4"/>'
      + A(204, 110, 182, 110, 'var(--muted)', 1.8) + T(192, 98, 'vorn', 'middle', 'var(--muted)')
      + T(292, 100, 'ab hier') + T(292, 116, 'Dach') + L(270, 104, 252, 104)
      + T(229, 38, 'Tür im Spalt') + L(229, 42, 229, 66)
      + T(262, 186, 'zwei Leisten je Seite') + L(242, 172, 241, 147) + L(222, 172, 217, 147)
      + T(334, 54, 'Seitenwand', 'end', 'var(--muted)')),
  },
  {
    wo: 'jagd/fallenarten-nach-tier',
    nach: 'Der Stülpkorb',
    titel: 'Stülpkorb: Der umgedrehte Korb steht auf einem Stöckchen. Steht der Vogel ganz hinten bei den Körnern, reisst du das Stöckchen an der Schnur weg.',
    alt: 'Seitenansicht: Ein umgedrehter Korb liegt mit einer Kante am Boden, die andere Kante ruht auf einem unterarmlangen Stöckchen. Auf dem Korb liegt ein Stein. Unter dem Korb, hinten bei der Kante am Boden, liegen Körner, ein Vogel pickt daran. Vom Fuss des Stöckchens läuft eine Schnur am Boden nach links zum Versteck, 15 bis 20 Schritte weit.',
    svg: S(206,
      '<path d="M10 160L330 160" stroke="var(--muted)" stroke-width="1.5"/>'
      + '<path d="M140 90L181 40L285 100L262 160Z" fill="var(--surface-2)"/>'
      + '<path d="M154 73L270 140M168 56L278 120M176 111L213 58M215 133L250 80" stroke-width="1.3" stroke="var(--muted)"/>'
      + '<ellipse cx="238" cy="60" rx="14" ry="8" transform="rotate(30 238 60)" fill="var(--muted)" fill-opacity="0.5" stroke-width="2"/>'
      + '<path d="M141 92L141 160" stroke-width="3.5"/>'
      + '<path d="M141 154L44 154" stroke="var(--accent)" stroke-width="2"/>' + A(44, 154, 14, 154, 'var(--accent)')
      + '<ellipse cx="205" cy="150" rx="11" ry="7" fill="currentColor" fill-opacity="0.15" stroke-width="2"/><circle cx="216" cy="143" r="4" stroke-width="2"/><path d="M220 144L226 147M194 149L186 145M203 157L203 160M209 157L209 160" stroke-width="2"/>'
      + reihe(5, (i) => `<circle cx="${226 + i * 6}" cy="${157 - (i % 2) * 2}" r="1.8" fill="var(--g1)" stroke="none"/>`)
      + reihe(3, (i) => `<circle cx="${160 + i * 14}" cy="158" r="1.8" fill="var(--g1)" stroke="none"/>`)
      + T(300, 30, 'Stein') + L(288, 34, 248, 56)
      + T(96, 40, 'umgedrehter') + T(96, 56, 'Korb') + L(122, 52, 170, 62)
      + T(66, 106, 'Stütze,') + T(66, 122, 'unterarmlang') + L(112, 116, 138, 124)
      + T(254, 182, 'Körner ganz hinten') + L(240, 170, 238, 161)
      + T(10, 182, 'Schnur zum Versteck,', 'start') + T(10, 198, '15 bis 20 Schritte', 'start')),
  },
  {
    wo: 'jagd/schlingen-und-drueckfallen',
    nach: 'Schlinge für Hasen',
    titel: 'Schlinge für den Feldhasen am Wechsel, von vorn gesehen: Die Schlaufe ist so weit wie deine Hand lang, ihre Unterkante hängt rund 15 cm über dem Boden. Sie steht quer über dem Pfad, eine Astgabel hält sie offen, das Drahtende ist an einem festen Pflock verankert. Zweige links und rechts lenken das Tier hinein.',
    alt: 'Ansicht entlang eines schmalen Pfads: In der Mitte hängt eine runde Schlaufe aus doppelt genommenem, verdrilltem Draht, 15 bis 18 Zentimeter weit, ihre Unterkante rund 15 Zentimeter über dem Boden, so hoch wie eine Faust mit aufgestelltem Daumen. Für das kleinere Wildkaninchen: faustgross und vier Finger über dem Boden. Eine kleine Astgabel stützt sie von unten. Der Draht läuft von einer kleinen Öse oben an der Schlaufe nach links zu einem daumendicken Pflock. Links und rechts des Pfads stecken Zweige im Boden.',
    svg: S(250,
      '<path d="M10 196L330 196" stroke="var(--muted)" stroke-width="1.5"/>'
      + '<rect x="120" y="197" width="100" height="8" fill="var(--muted)" fill-opacity="0.3" stroke="none"/>'
      + '<path d="M66 62L66 196" stroke-width="7" opacity="0.55"/>'
      + '<path d="M149 90L70 80M62 77L70 77M62 83L70 83" stroke="var(--accent)" stroke-width="2.5"/>'
      + '<circle cx="170" cy="116" r="30" stroke="var(--accent)" stroke-width="3"/><circle cx="149" cy="94" r="3.5" stroke="var(--accent)" stroke-width="2"/>'
      + '<path d="M196 196L196 140M188 131L196 140L204 131" stroke="var(--muted)" stroke-width="2"/>'
      + '<path d="M112 196L98 112M112 196L110 102M112 196L122 114M236 196L228 110M236 196L240 100M236 196L250 114" stroke="var(--g2)" stroke-width="2"/>'
      + '<path d="M170 149L170 193M166 153L170 149L174 153M166 189L170 193L174 189" stroke-width="1.5"/>'
      + '<path d="M146 116L194 116M150 112L146 116L150 120M190 112L194 116L190 120" stroke-width="1.5"/>'
      + T(170, 18, 'Feldhase: Schlaufe 15 bis 18 cm weit')
      + T(6, 40, 'Pflock,', 'start') + T(6, 56, 'daumendick', 'start')
      + T(152, 60, 'Draht doppelt', 'start') + L(160, 64, 124, 85)
      + T(296, 70, 'Zweige') + T(296, 86, 'lenken')
      + T(296, 150, 'Astgabel') + T(296, 166, 'stützt') + L(266, 156, 204, 146)
      + T(170, 222, 'Unterkante 15 cm über dem Boden')
      + T(170, 242, 'Wildkaninchen: faustgross, 4 Finger hoch', 'middle', 'var(--muted)')),
  },
  {
    wo: 'jagd/schlingen-und-drueckfallen',
    nach: 'Einfacher: die Eimerfalle',
    titel: 'Eimerfalle im Schnitt: Die Maus läuft über das Brett auf die Dose, die Dose dreht sich auf dem Draht, die Maus fällt in den leeren Eimer.',
    alt: 'Schnitt durch einen Eimer: Quer über die Öffnung ist ein Draht gespannt, auf dem eine Dose mit Köder frei dreht. Von links führt ein Brett als Rampe vom Boden zum Eimerrand, darauf läuft eine Maus. Ein Pfeil zeigt, dass sie von der Dose in den Eimer fällt. Der Eimer ist knietief, glatt und ohne Wasser.',
    svg: S(232,
      '<path d="M10 200L330 200" stroke="var(--muted)" stroke-width="1.5"/>'
      + '<path d="M150 80L160 200L240 200L250 80" stroke-width="3"/>'
      + '<path d="M22 200L148 82" stroke-width="5" opacity="0.5"/>'
      + '<path d="M142 80L258 80" stroke-width="1.8"/>'
      + '<rect x="178" y="68" width="44" height="24" rx="4" fill="var(--surface-2)"/><circle cx="200" cy="64" r="4.5" fill="var(--g1)" stroke="none"/>'
      + '<path d="M229 68A14 14 0 0 1 229 93" stroke="var(--accent)" stroke-width="2"/><path d="M235 90L229 93L229 86" stroke="var(--accent)" stroke-width="2"/>'
      + '<ellipse cx="92" cy="128" rx="12" ry="6.5" transform="rotate(-43 92 128)" fill="currentColor" fill-opacity="0.2" stroke-width="2"/><circle cx="103" cy="117" r="4" stroke-width="2"/><path d="M83 137Q72 142 68 152" stroke-width="1.5"/>'
      + A(200, 100, 200, 134, 'var(--accent)', 2.5, '5 4')
      + T(200, 156, 'fällt hinein', 'middle', 'var(--accent)', true)
      + T(8, 96, 'Brett als', 'start') + T(8, 112, 'Rampe', 'start')
      + T(200, 44, 'Dose mit Köder, dreht frei')
      + T(264, 76, 'Draht', 'start')
      + T(200, 222, 'Eimer knietief, glatt, ohne Wasser')),
  },
  {
    wo: 'jagd/wild-aufbrechen-und-verwerten',
    nach: 'Hals und Becken im Bild',
    titel: 'Hals: Vorne liegt die harte, geriffelte Luftröhre, dahinter die weiche Speiseröhre. Beide unter dem Kehlkopf quer durchtrennen, dann die Speiseröhre lösen und verknoten. Schema.',
    alt: 'Zwei Bilder untereinander. Oben der geöffnete Hals, Kinn links, Brust rechts: der Kehlkopf als Knoten, daran die geriffelte Luftröhre und dahinter die glatte Speiseröhre. Eine rote gestrichelte Linie zeigt den Schnitt quer durch beide Röhren dicht unter dem Kehlkopf. Unten: die abgetrennte Speiseröhre ist von der Luftröhre gelöst und hat einen Knoten.',
    svg: S(252,
      T(8, 18, '1  Beide Röhren quer durchtrennen', 'start', 'currentColor', true)
      + '<ellipse cx="92" cy="64" rx="16" ry="13" fill="var(--surface-2)"/>'
      + '<rect x="106" y="56" width="186" height="16" rx="4" fill="var(--surface-2)" stroke-width="2"/>'
      + reihe(17, (i) => `<path d="M${118 + i * 10} 57L${118 + i * 10} 71" stroke-width="1.3"/>`)
      + '<path d="M78 85L292 85" stroke="var(--g1)" stroke-width="9" opacity="0.7"/>'
      + '<path d="M113 46L113 98" stroke="var(--danger)" stroke-width="3" stroke-dasharray="6 5"/>'
      + T(64, 44, 'Kehlkopf')
      + T(206, 46, 'Luftröhre: hart, geriffelt')
      + T(140, 112, 'Speiseröhre: weich, dahinter', 'start', 'var(--g1)')
      + T(98, 112, 'Schnitt', 'middle', 'var(--danger)', true)
      + T(8, 72, 'Kinn', 'start', 'var(--muted)') + T(334, 69, 'Brust', 'end', 'var(--muted)')
      + '<path d="M6 126L334 126" stroke="var(--line)" stroke-width="1"/>'
      + T(8, 146, '2  Speiseröhre lösen und verknoten', 'start', 'currentColor', true)
      + '<rect x="150" y="166" width="142" height="16" rx="4" fill="var(--surface-2)" stroke-width="2"/>'
      + reihe(13, (i) => `<path d="M${162 + i * 10} 167L${162 + i * 10} 181" stroke-width="1.3"/>`)
      + '<path d="M292 196L206 200C186 202 172 192 178 182C184 172 198 180 192 192C186 204 160 210 132 212" stroke="var(--g1)" stroke-width="8" opacity="0.7"/>'
      + T(96, 178, 'Luftröhre', 'middle', 'var(--muted)')
      + T(170, 240, 'Knoten: So läuft nichts aus dem Magen.') + L(182, 228, 184, 206)),
  },
  {
    wo: 'jagd/wild-aufbrechen-und-verwerten',
    nach: 'Hals und Becken im Bild',
    titel: 'Becken, Tier auf dem Rücken, Blick zwischen die Keulen. Links: Der Schnitt geht bis auf den Knochen, genau in der Mitte liegt die Naht. Rechts: Ist sie getrennt und sind die Keulen auseinandergedrückt, liegen Enddarm und Blase frei. Schema.',
    alt: 'Zwei Bilder nebeneinander. Links zwei Keulen, dazwischen der Beckenknochen mit einer rot gestrichelten Linie in der Mitte, die vom Bauchschnitt her über die Naht läuft, darunter der After. Rechts sind die beiden Knochenhälften auseinandergedrückt, dazwischen läuft der Enddarm zum After, darauf liegt die blau gezeichnete Blase. Um den After ist ein rot gestrichelter Kreis gezogen, zwei Pfeile zeigen, wo der Blasenhals zugedrückt wird.',
    svg: S(250,
      T(85, 18, '1  Naht suchen', 'middle', 'currentColor', true)
      + '<ellipse cx="46" cy="120" rx="30" ry="62" transform="rotate(-12 46 120)" fill="currentColor" fill-opacity="0.1"/><ellipse cx="124" cy="120" rx="30" ry="62" transform="rotate(12 124 120)" fill="currentColor" fill-opacity="0.1"/>'
      + '<rect x="70" y="78" width="30" height="62" rx="9" fill="var(--surface-2)" stroke-width="2"/>'
      + '<path d="M85 32L85 140" stroke="var(--danger)" stroke-width="3" stroke-dasharray="6 5"/>'
      + '<circle cx="85" cy="164" r="6" stroke-width="2"/>'
      + T(85, 216, 'Knochennaht genau') + T(85, 232, 'in der Mitte') + L(64, 204, 82, 128)
      + '<path d="M170 10L170 240" stroke="var(--line)" stroke-width="1"/>'
      + T(255, 18, '2  Getrennt und offen', 'middle', 'currentColor', true)
      + '<ellipse cx="206" cy="122" rx="27" ry="60" transform="rotate(-20 206 122)" fill="currentColor" fill-opacity="0.1"/><ellipse cx="304" cy="122" rx="27" ry="60" transform="rotate(20 304 122)" fill="currentColor" fill-opacity="0.1"/>'
      + '<rect x="222" y="82" width="12" height="54" rx="5" fill="var(--surface-2)" stroke-width="2"/><rect x="276" y="82" width="12" height="54" rx="5" fill="var(--surface-2)" stroke-width="2"/>'
      + '<rect x="250" y="56" width="10" height="104" rx="5" fill="var(--muted)" fill-opacity="0.4" stroke-width="1.8"/>'
      + '<path d="M255 120C240 112 238 84 255 78C272 84 270 112 255 120Z" fill="var(--g3)" fill-opacity="0.5" stroke="var(--g3)" stroke-width="2"/>'
      + A(236, 126, 248, 122, 'var(--accent)', 2) + A(274, 126, 262, 122, 'var(--accent)', 2)
      + '<circle cx="255" cy="166" r="5" stroke-width="2"/><circle cx="255" cy="166" r="13" stroke="var(--danger)" stroke-width="2.5" stroke-dasharray="5 4"/>'
      + T(304, 46, 'Blase', 'middle', 'var(--g3)', true) + L(294, 50, 264, 90)
      + T(210, 46, 'Enddarm') + L(226, 50, 251, 64)
      + T(255, 216, 'Blasenhals zudrücken,') + T(255, 232, 'After rund umschneiden')),
  },
  {
    wo: 'jagd/wild-aufbrechen-und-verwerten',
    nach: 'Organe prüfen',
    titel: 'Leber im Vergleich. Links gesund: glatt, glänzend, braunrot, mit scharfem Rand. Rechts krank: geschwollen, mit vielen weissen oder gelben Knoten. Schema, kein Foto: Im Zweifel gilt die Tabelle.',
    alt: 'Zwei Lebern nebeneinander. Die linke ist glatt mit einem Glanzstreifen und scharfem Rand, beschriftet mit gesund. Die rechte ist dicker und rundlicher und mit vielen gelblichen Punkten übersät, beschriftet mit nicht essen.',
    svg: S(186,
      T(90, 22, 'gesund', 'middle', 'var(--g2)', true) + T(262, 22, 'nicht essen', 'middle', 'var(--danger)', true)
      + '<path d="M26 74C36 44 108 36 150 54C162 60 158 80 142 94C112 114 60 118 34 102C24 94 20 86 26 74Z" fill="var(--danger)" fill-opacity="0.35"/>'
      + '<path d="M92 46L96 78" stroke-width="1.5" opacity="0.6"/>'
      + '<path d="M196 72C204 36 284 28 326 54C338 64 334 88 316 102C284 124 228 126 204 108C192 98 190 86 196 72Z" fill="var(--danger)" fill-opacity="0.35"/>'
      + [[220, 70, 4], [240, 56, 3], [262, 66, 4.5], [286, 54, 3], [306, 72, 4], [230, 92, 3.5], [254, 100, 4], [280, 88, 3], [300, 98, 3.5], [246, 78, 2.5], [272, 108, 3], [214, 100, 2.5], [318, 86, 2.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--accent)" stroke="none"/>`).join('')
      + T(90, 140, 'glatt, glänzend,') + T(90, 156, 'braunrot, Rand scharf')
      + T(262, 140, 'viele gelbe Knoten,') + T(262, 156, 'geschwollen, Eiter')
      + T(170, 180, 'Schema, kein Foto', 'middle', 'var(--muted)')),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Welcher Fisch wo',
    titel: 'Wo der Fisch im Bach steht, von oben gesehen: im ruhigen Wasser hinter dem Stein, unter dem unterspülten Ufer und im tiefen Becken unter einem Absturz. Immer mit dem Kopf gegen die Strömung.',
    alt: 'Ein Bach von oben, die Strömung läuft von links nach rechts. Hinter einem grossen Stein steht ein Fisch im Strömungsschatten. Am unteren Ufer steht ein Fisch unter einer überhängenden Uferkante. Rechts fällt das Wasser über eine Stufe in ein tiefes Becken, darin steht ein weiterer Fisch. Alle Fische schauen bachaufwärts.',
    svg: S(244,
      '<path d="M0 44Q90 34 170 44T340 42L340 176Q250 186 170 176T0 178Z" fill="var(--g3)" fill-opacity="0.12" stroke="none"/>'
      + '<path d="M0 44Q90 34 170 44T340 42M0 178Q90 170 170 176T340 176" stroke="var(--muted)" stroke-width="2"/><path d="M146 176Q190 212 234 178Z" fill="var(--g3)" fill-opacity="0.12" stroke="none"/>'
      + '<path d="M146 176Q190 212 234 178" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 4"/>'
      + A(12, 64, 50, 64, 'var(--g3)') + T(58, 68, 'Strömung', 'start', 'var(--g3)', true)
      + '<ellipse cx="108" cy="112" rx="18" ry="15" fill="var(--muted)" fill-opacity="0.5"/>'
      + F(150, 112, 34, -1) + F(190, 180, 30, -1)
      + '<path d="M246 48Q252 80 246 110T248 174M254 60L262 60M254 100L262 100M254 150L262 150" stroke="var(--g3)" stroke-width="2"/>'
      + '<ellipse cx="296" cy="110" rx="32" ry="46" fill="var(--g3)" fill-opacity="0.25" stroke="none"/>' + F(296, 112, 34, -1)
      + T(140, 24, 'hinter dem Stein') + L(146, 28, 150, 102)
      + T(288, 24, 'tiefes Becken') + L(292, 28, 296, 100)
      + T(190, 216, 'unter dem unterspülten Ufer') + L(190, 204, 190, 188)
      + T(170, 236, 'Kopf immer gegen die Strömung', 'middle', 'var(--muted)')),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Schnur und Haken selber machen',
    titel: 'Haken selber machen: links aus Nadel oder Draht gebogen, in der Mitte ein Dorn am Zweigstück. Rechts die fertige Angel: Schwimmer, Gewicht, Haken im Köder.',
    alt: 'Drei Zeichnungen. Links ein Haken aus Draht mit kleiner Öse oben und engem Bogen unten, der Bogen ist so weit wie der kleine Fingernagel. In der Mitte ein kurzes Zweigstück mit einem schräg abstehenden Dorn, die Schnur ist oben in einer Kerbe festgebunden. Rechts eine Schnur im Wasser: an der Oberfläche ein Schwimmer, darunter ein kleines Gewicht und zuunterst der Haken im Köder.',
    svg: S(216,
      T(60, 20, 'Nadel oder Draht') + T(178, 20, 'Dorn am Zweig')
      + '<circle cx="40" cy="42" r="5" stroke-width="2.5"/><path d="M40 47L40 118A16 16 0 0 0 72 118L72 92" stroke-width="3"/>'
      + '<path d="M40 146L72 146M40 141L40 151M72 141L72 151" stroke="var(--muted)" stroke-width="1.5"/>'
      + T(8, 170, 'so weit wie der', 'start') + T(8, 186, 'kleine Fingernagel', 'start')
      + '<path d="M176 56L176 116" stroke-width="7" opacity="0.6"/><path d="M178 104L202 70" stroke-width="3.5"/>'
      + '<path d="M176 30L176 56M170 60L182 60M170 65L182 65" stroke="var(--accent)" stroke-width="2"/>'
      + T(178, 140, 'Schnur in') + T(178, 156, 'der Kerbe')
      + '<rect x="238" y="72" width="100" height="134" fill="var(--g3)" fill-opacity="0.1" stroke="none"/><path d="M238 72L338 72" stroke="var(--g3)" stroke-width="2"/>'
      + '<path d="M300 30L300 176" stroke-width="1.5"/><ellipse cx="300" cy="70" rx="5" ry="10" fill="var(--g1)" stroke-width="1.5"/>'
      + '<circle cx="300" cy="146" r="4.5" fill="currentColor" stroke="none"/>'
      + '<path d="M300 176L300 190A6 6 0 0 0 312 190L312 182" stroke-width="2"/><path d="M296 184Q292 192 300 196Q310 200 314 190" stroke="var(--g1)" stroke-width="3.5"/>'
      + T(290, 62, 'Schwimmer', 'end') + T(290, 150, 'Gewicht', 'end') + T(290, 190, 'Haken im', 'end') + T(290, 206, 'Köder', 'end')),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Schnur und Haken selber machen',
    titel: 'Knoten an der Öse, locker gezeichnet: Das Ende geht durch die Öse, fünfmal um die Schnur und zurück durch die kleine Schlaufe direkt an der Öse. Nass machen, langsam festziehen.',
    alt: 'Ein Haken mit Öse links, die Schnur kommt von rechts. Das farbig gezeichnete Schnurende läuft durch die Öse, wickelt sich fünfmal um die Schnur und führt in einem Bogen zurück durch die kleine Schlaufe gleich neben der Öse.',
    svg: S(170,
      '<circle cx="64" cy="80" r="7" stroke-width="3"/><path d="M57 80L24 80A12 12 0 0 0 24 104L40 104" stroke-width="3"/>'
      + '<path d="M71 80L334 80" stroke-width="2.2"/>'
      + '<path d="M69 75Q86 64 104 68" stroke="var(--accent)" stroke-width="2.5"/>'
      + reihe(5, (i) => `<path d="M${104 + i * 26} 68L${116 + i * 26} 92" stroke="var(--accent)" stroke-width="2.5"/>` + (i < 4 ? `<path d="M${116 + i * 26} 92L${130 + i * 26} 68" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="2 4"/>` : ''))
      + '<path d="M220 92Q246 96 246 70Q246 42 204 42L112 42Q88 42 88 66L88 108" stroke="var(--accent)" stroke-width="2.5"/><path d="M83 100L88 108L93 100" stroke="var(--accent)" stroke-width="2.5"/>'
      + T(8, 134, '1  durch die Öse', 'start')
      + T(160, 28, '2  fünfmal um die Schnur')
      + T(124, 118, '3  zurück durch die', 'start') + T(124, 134, 'Schlaufe an der Öse', 'start')
      + T(300, 70, 'Schnur') + T(170, 160, 'nass machen, langsam festziehen', 'middle', 'var(--muted)')),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Legeleine',
    titel: 'Legeleine im Schnitt: Die Hauptschnur liegt vom Pflock am Ufer bis zum Stein gestreckt am Grund. Alle Armlängen hängt eine kurze Seitenschnur mit beködertem Haken.',
    alt: 'Schnitt durch ein Gewässer: Links am Ufer steckt ein Pflock, daran ist die Hauptschnur gebunden. Sie läuft die Uferböschung hinunter und am Grund entlang bis zu einem Stein rechts. Von der Hauptschnur gehen drei kurze Seitenschnüre mit je einem Haken und Köder ab, eine Armlänge auseinander und je zwei Handbreit lang.',
    svg: S(226,
      '<path d="M72 52L340 52L340 180L134 180Z" fill="var(--g3)" fill-opacity="0.1" stroke="none"/><path d="M76 52L338 52" stroke="var(--g3)" stroke-width="2"/>'
      + '<path d="M0 42L68 42L134 180L340 180L340 192L0 192Z" fill="var(--muted)" fill-opacity="0.18" stroke="none"/><path d="M4 42L68 42L134 180L336 180" stroke="var(--muted)" stroke-width="2"/>'
      + '<path d="M54 18L54 46" stroke-width="5"/>'
      + '<path d="M54 34L72 46L136 172L296 172" stroke="var(--accent)" stroke-width="2"/>'
      + '<ellipse cx="304" cy="170" rx="12" ry="9" fill="var(--muted)" fill-opacity="0.6"/>'
      + [170, 215, 260].map((x) => `<path d="M${x} 172L${x + 16} 150" stroke="var(--accent)" stroke-width="1.5"/><path d="M${x + 16} 150L${x + 16} 142A4 4 0 0 1 ${x + 24} 142L${x + 24} 146" stroke-width="2"/><circle cx="${x + 20}" cy="139" r="3" fill="var(--g1)" stroke="none"/>`).join('')
      + '<path d="M170 200L215 200M170 195L170 205M215 195L215 205" stroke="var(--muted)" stroke-width="1.5"/>'
      + T(192, 220, 'Abstand: eine Armlänge')
      + T(24, 30, 'Pflock')
      + T(112, 78, 'Hauptschnur', 'start')
      + T(268, 100, 'Seitenschnur,') + T(268, 116, 'zwei Handbreit') + L(270, 122, 270, 156)
      + T(306, 148, 'Stein')),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Reuse aus Weidenruten',
    titel: 'Reuse aus Weidenruten im Schnitt: Der Trichter hat gleich viele Ruten wie der Korb, überall nur eine Fingerbreite Abstand. Der Fisch schwimmt durch den Trichter hinein, die freien Rutenspitzen federn hinter ihm zusammen. Geleert wird hinten, wo die Spitzen zugebunden sind.',
    alt: 'Schnitt durch einen langen, nach hinten spitz zulaufenden Korb aus Ruten, rund einen Meter lang. Vorne ein Reifen von 30 Zentimetern, in der Mitte einer von 20, hinten einer von 10 Zentimetern, die Spitzen sind zugebunden. Im Eingang steckt ein Trichter aus ebenso vielen dünnen Ruten, dicht an dicht, dessen Loch faustweit ist und dessen Spitzen frei bleiben. Ein Fisch schwimmt von links auf den Trichter zu, ein zweiter ist schon im Korb, daneben liegen ein Stein und der Köder.',
    svg: S(240,
      reihe(9, (i) => { const y = [50, 62, 76, 89, 100, 111, 124, 138, 150][i]; return `<path d="M60 ${y}Q200 ${100 + (y - 100) * 0.82} 304 100" stroke-width="1.6"/>`; })
      + '<ellipse cx="60" cy="100" rx="9" ry="51" stroke-width="3"/><ellipse cx="162" cy="100" rx="6" ry="35" stroke-width="3"/><ellipse cx="250" cy="100" rx="4" ry="16" stroke-width="3"/>'
      + '<path d="M300 94L300 106M305 94L305 106" stroke="var(--accent)" stroke-width="2.5"/><path d="M306 100L322 92M306 100L323 100M306 100L322 108" stroke-width="1.6"/>'
      + reihe(8, (i) => { const y = [51, 62, 76, 89, 111, 124, 138, 149][i]; return `<path d="M60 ${y}L126 ${(93 + (y - 51) / 7).toFixed(1)}" stroke="var(--g1)" stroke-width="2"/>`; })
      + F(22, 100, 30, 1) + A(40, 100, 54, 100, 'var(--muted)', 1.8)
      + F(196, 96, 34, 1)
      + '<ellipse cx="214" cy="116" rx="9" ry="5" fill="var(--muted)" fill-opacity="0.6" stroke-width="1.8"/><circle cx="232" cy="110" r="4" fill="var(--g1)" stroke="none"/>'
      + T(52, 24, 'Reifen 30 cm') + L(58, 28, 60, 46)
      + T(162, 24, '20 cm') + L(162, 28, 162, 62)
      + T(250, 24, '10 cm') + L(250, 28, 250, 82)
      + T(336, 146, 'zugebunden,', 'end') + T(336, 162, 'hier leeren', 'end') + L(304, 134, 303, 109)
      + T(8, 180, 'Trichter: so viele Ruten wie der Korb,', 'start') + T(8, 196, 'Loch faustweit, Spitzen frei', 'start') + L(112, 168, 122, 106)
      + '<path d="M60 212L304 212M60 207L60 217M304 207L304 217" stroke="var(--muted)" stroke-width="1.5"/>'
      + T(182, 232, 'Länge rund 1 m: ein Arm und eine Hand')),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Fischzaun, Steinwehr und Netz',
    titel: 'Steinwehr von oben: Zwei Mauern laufen bachabwärts als V zusammen. In der Lücke liegt die Reuse, hier mit der Öffnung bachaufwärts. Du treibst die Fische von oben hinein.',
    alt: 'Ein Bach von oben, die Strömung läuft von links nach rechts. Von beiden Ufern laufen zwei Reihen Steine schräg bachabwärts aufeinander zu. An der Spitze des V bleibt eine Lücke, darin liegt eine Reuse mit der Öffnung nach links. Drei Fische schwimmen nach rechts auf die Lücke zu, ein Pfeil von links zeigt, woher getrieben wird.',
    svg: S(216,
      '<rect x="0" y="40" width="340" height="130" fill="var(--g3)" fill-opacity="0.12" stroke="none"/><path d="M0 40L340 40M0 170L340 170" stroke="var(--muted)" stroke-width="2"/>'
      + A(8, 58, 34, 58, 'var(--g3)') + T(40, 62, 'Strömung', 'start', 'var(--g3)', true)
      + reihe(10, (i) => `<circle cx="${120 + i * 12.6}" cy="${47 + i * 5.2}" r="6.5" fill="var(--muted)" fill-opacity="0.55" stroke-width="1.8"/><circle cx="${120 + i * 12.6}" cy="${163 - i * 5.2}" r="6.5" fill="var(--muted)" fill-opacity="0.55" stroke-width="1.8"/>`)
      + '<path d="M240 94L240 116M240 94L296 105L240 116M258 98L258 112M276 101L276 109" stroke="var(--accent)" stroke-width="2"/>'
      + F(150, 100, 26, 1) + F(184, 112, 26, 1) + F(196, 92, 24, 1)
      + A(22, 112, 100, 106, 'var(--accent)', 2.5, '6 5')
      + T(8, 136, 'von oben her', 'start', 'var(--accent)') + T(8, 152, 'treiben', 'start', 'var(--accent)')
      + T(100, 192, 'Steinmauern als V,') + T(100, 208, 'handbreit über Wasser')
      + T(336, 192, 'Reuse in der Lücke,', 'end') + T(336, 208, 'Öffnung bachaufwärts', 'end') + L(262, 180, 258, 114)),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Fischspeer',
    titel: 'Fischspeer: links die Spitze mit vier gespreizten Zinken. Rechts, warum du tiefer zielst: Das Wasser knickt den Blick, der Fisch steht tiefer und näher, als er aussieht.',
    alt: 'Links eine Speerspitze: Das Stangenende ist in vier Zinken gespalten, darüber eine feste Wicklung, zwei kleine Hölzchen spreizen die Zinken. Rechts ein Schnitt durchs Wasser: Vom Auge führt eine gerade gestrichelte Linie zu einem gestrichelt gezeichneten Fisch, beschriftet mit scheinbar: so sieht man ihn. Der wirkliche Fisch steht tiefer und näher. Ein Pfeil zeigt den Stoss unter den scheinbaren Fisch.',
    svg: S(232,
      '<path d="M60 14L60 108" stroke-width="6" opacity="0.6"/>'
      + '<path d="M54 104L66 104M54 109L66 109M54 114L66 114" stroke="var(--accent)" stroke-width="2.5"/>'
      + '<path d="M58 116L38 190M59 116L53 196M61 116L67 196M62 116L82 190" stroke-width="3"/>'
      + '<path d="M48 144L72 144" stroke="var(--g1)" stroke-width="3.5"/><circle cx="60" cy="154" r="3" fill="var(--g1)" stroke="none"/>'
      + T(76, 108, 'Wicklung', 'start')
      + T(88, 144, 'Spreiz-', 'start') + T(88, 160, 'hölzchen', 'start')
      + T(62, 210, 'vier Zinken,') + T(62, 226, 'handlang')
      + '<path d="M150 10L150 222" stroke="var(--line)" stroke-width="1"/>'
      + '<rect x="160" y="88" width="176" height="100" fill="var(--g3)" fill-opacity="0.12" stroke="none"/><path d="M160 88L336 88" stroke="var(--g3)" stroke-width="2"/><path d="M160 188L336 188" stroke="var(--muted)" stroke-width="1.5"/>'
      + '<circle cx="172" cy="34" r="5" stroke-width="2"/><circle cx="173" cy="35" r="1.6" fill="currentColor" stroke="none"/>' + T(182, 26, 'Auge', 'start')
      + '<path d="M176 38L282 136" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>'
      + F(288, 138, 34, -1, 'stroke="var(--muted)" stroke-dasharray="3 3"')
      + F(262, 166, 34, -1, 'fill="currentColor" fill-opacity="0.2"')
      + A(196, 42, 252, 156, 'var(--accent)')
      + T(336, 110, 'scheinbar', 'end', 'var(--muted)')
      + T(336, 171, 'wirklich', 'end')
      + T(248, 214, 'Ziel unter den Fisch', 'middle', 'var(--accent)', true)),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Eisfischen',
    titel: 'Eisfischen im Schnitt: nur auf mindestens 15 cm klarem Eis, nie allein. Am Schilf und an Einläufen ist das Eis dünn. Die Stange liegt griffbereit, die zweite Person steht mit dem Seil am Ufer.',
    alt: 'Schnitt durch einen zugefrorenen See. Links das Ufer mit Schilf, dort ist das Eis dünn. Am Ufer steht eine Person mit einem Seil. Auf dem dicken Eis steht eine zweite Person an einem kleinen Loch und hält eine Schnur, die bis knapp über den Grund reicht. Neben ihr liegt eine lange Stange auf dem Eis. Unter dem Eis schwimmen Fische. Das Eis ist mit mindestens 15 Zentimeter klarem Eis bemasst.',
    svg: S(250,
      '<path d="M50 92L340 92L340 216L120 216Z" fill="var(--g3)" fill-opacity="0.1" stroke="none"/>'
      + '<path d="M0 90L50 90L120 216L340 216L340 228L0 228Z" fill="var(--muted)" fill-opacity="0.18" stroke="none"/><path d="M4 90L50 90L120 216L336 216" stroke="var(--muted)" stroke-width="2"/>'
      + '<path d="M50 90L210 90L210 106L110 106L60 96Z" fill="var(--g3)" fill-opacity="0.4" stroke="var(--g3)" stroke-width="2"/><path d="M226 90L338 90L338 106L226 106Z" fill="var(--g3)" fill-opacity="0.4" stroke="var(--g3)" stroke-width="2"/>'
      + '<path d="M58 92L56 64M66 94L66 58M74 94L77 66M82 96L86 72" stroke="var(--g2)" stroke-width="2"/>'
      + '<circle cx="24" cy="54" r="6" stroke-width="2"/><path d="M24 60L24 78M24 78L18 90M24 78L30 90M24 66L36 70" stroke-width="2"/><circle cx="40" cy="73" r="4.5" stroke="var(--g1)" stroke-width="2"/>'
      + '<circle cx="182" cy="44" r="6" stroke-width="2"/><path d="M182 50L182 72M182 72L175 90M182 72L189 90M182 56L204 60" stroke-width="2"/>'
      + '<path d="M204 60L218 54M218 54L218 196" stroke-width="1.5"/><path d="M218 196A4 4 0 0 0 226 196" stroke-width="2"/><circle cx="218" cy="198" r="2.5" fill="var(--g1)" stroke="none"/>'
      + '<path d="M104 86L170 86" stroke="var(--g1)" stroke-width="3.5"/>'
      + F(270, 190, 26, -1) + F(300, 176, 24, -1) + F(296, 202, 22, -1)
      + '<path d="M318 76L318 88M314 84L318 88L322 84M318 120L318 108M314 112L318 108L322 112" stroke-width="1.5"/>'
      + T(4, 20, 'nie allein:', 'start', 'currentColor', true) + T(4, 36, 'Seil am Ufer', 'start')
      + T(336, 20, 'Schilf, Einlauf, Steg: Eis dünn', 'end', 'var(--danger)', true) + L(128, 26, 84, 78)
      + T(136, 78, 'Stange')
      + T(232, 62, 'Loch: zwei', 'start') + T(232, 78, 'Hände breit', 'start')
      + T(336, 136, 'mindestens 15 cm', 'end') + T(336, 152, 'klares Eis', 'end')
      + T(208, 176, 'Köder knapp', 'end') + T(208, 192, 'über Grund', 'end')),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Töten und ausnehmen',
    titel: 'Töten in zwei Schritten: zuerst der Schlag von oben knapp hinter den Augen, dann den Kiemendeckel anheben und die roten Kiemen dahinter durchschneiden. Schema.',
    alt: 'Ein Fisch von der Seite, Kopf links. Ein roter Pfeil zeigt von oben auf den Kopf knapp hinter dem Auge: die Stelle für den Schlag. Hinter dem bogenförmigen Kiemendeckel sind die Kiemen rot angedeutet, eine rot gestrichelte Linie zeigt den Schnitt durch die Kiemen.',
    svg: S(196,
      FISCH
      + '<path d="M92 72Q106 100 92 128" stroke-width="2.5"/>'
      + '<path d="M80 82Q88 100 80 118M74 86Q80 100 74 114" stroke="var(--danger)" stroke-width="1.5" opacity="0.7"/>'
      + '<path d="M87 76Q99 100 87 124" stroke="var(--danger)" stroke-width="3" stroke-dasharray="6 5"/>'
      + A(78, 32, 78, 68, 'var(--danger)', 3)
      + T(8, 22, '1  Schlag knapp hinter den Augen', 'start', 'var(--danger)', true)
      + A(92, 164, 90, 134, 'var(--danger)', 2)
      + T(8, 184, '2  Kiemen unter dem Deckel durchschneiden', 'start', 'var(--danger)', true)
      + T(196, 44, 'Kiemendeckel', 'start', 'var(--muted)') + L(192, 42, 99, 84)),
  },
  {
    wo: 'jagd/fischen',
    nach: 'Töten und ausnehmen',
    titel: 'Ausnehmen: Der Schnitt läuft vom After flach nach vorn bis zwischen die Kiemen. Die Eingeweide ziehst du nach hinten heraus, die grüne Galle bleibt ganz. Zuletzt den dunklen Blutstreifen am Rückgrat auskratzen. Schema.',
    alt: 'Zwei Fische untereinander, Kopf links. Oben zeigt eine rot gestrichelte Linie mit Pfeil den Bauchschnitt vom After vor der hintersten Bauchflosse nach vorn zum Kopf. Unten ist die Bauchhöhle offen, die Eingeweide mit Leber und grüner Gallenblase hängen darunter heraus, oben in der Bauchhöhle liegt am Rückgrat ein dunkelroter Streifen.',
    svg: S(294,
      T(8, 18, '3  Vom After flach nach vorn schneiden', 'start', 'currentColor', true)
      + `<g transform="translate(20 -8) scale(0.85)">${FISCH}<path d="M92 72Q106 100 92 128" stroke-width="2"/><path d="M200 118C160 130 122 132 98 124" stroke="var(--danger)" stroke-width="3.5" stroke-dasharray="6 5"/><path d="M106 120L98 124L105 130" stroke="var(--danger)" stroke-width="3.5"/><circle cx="203" cy="118" r="4.5" fill="var(--danger)" stroke="none"/></g>`
      + T(232, 128, 'After') + L(222, 118, 195, 95)
      + '<path d="M6 138L334 138" stroke="var(--line)" stroke-width="1"/>'
      + T(8, 156, '4  Eingeweide nach hinten herausziehen', 'start', 'currentColor', true)
      + `<g transform="translate(20 122) scale(0.85)">${FISCH}<path d="M92 72Q106 100 92 128" stroke-width="2"/><path d="M100 118C130 98 180 98 204 114C180 134 128 136 100 118Z" fill="var(--surface)" stroke-width="2"/><path d="M110 112C140 102 174 102 196 111" stroke="var(--danger)" stroke-width="4.5"/></g>`
      + '<g transform="translate(40 16)"><path d="M120 232C104 246 108 268 130 268C150 270 176 262 178 250C180 240 168 232 160 228" fill="var(--muted)" fill-opacity="0.3" stroke-width="2"/><ellipse cx="146" cy="250" rx="16" ry="8" fill="var(--danger)" fill-opacity="0.35" stroke-width="1.5"/><circle cx="126" cy="256" r="5.5" fill="var(--g2)" stroke="var(--g2)" stroke-width="1.5"/></g>'
      + T(8, 268, 'Galle (grün)', 'start') + T(8, 284, 'nicht zerdrücken', 'start') + L(128, 274, 160, 272)
      + T(336, 258, '5  Blutstreifen', 'end') + T(336, 274, 'auskratzen', 'end') + L(250, 246, 190, 217)),
  },
];
