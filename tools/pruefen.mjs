// Prüft die Artikeldateien. Aufruf: node tools/pruefen.mjs [kapitel-id ...]
// Ohne Angabe werden alle Kapitel geprüft. Endet mit Fehlercode, wenn etwas nicht stimmt.
import { KATEGORIEN, ARTIKEL } from '../js/data.js';

const nur = process.argv.slice(2);
const FELDER = ['kurz', 'brauchst', 'schritte', 'abschnitte', 'achtung', 'tipp'];
const AB_FELDER = ['titel', 'text', 'punkte', 'schritte', 'tabelle'];
let fehler = 0;
const melde = (wo, was) => { fehler++; console.log(`FEHLER  ${wo}: ${was}`); };
const istText = (v) => typeof v === 'string' && v.trim().length > 0;
const istListe = (v) => Array.isArray(v) && v.length > 0 && v.every(istText);

for (const kat of KATEGORIEN) {
  if (nur.length && !nur.includes(kat.id)) continue;
  const slugs = kat.themen.map((t) => t.slug);
  const da = Object.keys(ARTIKEL).filter((k) => k.startsWith(kat.id + '/')).map((k) => k.split('/')[1]);
  for (const s of da) if (!slugs.includes(s)) melde(`${kat.id}/${s}`, `unbekannter Schlüssel. Erlaubt: ${slugs.join(', ')}`);
  const fehlen = slugs.filter((s) => !da.includes(s));
  for (const s of da.filter((x) => slugs.includes(x))) {
    const wo = `${kat.id}/${s}`;
    const a = ARTIKEL[wo];
    if (/ß/.test(JSON.stringify(a))) melde(wo, 'enthält ß (Schweizer Schreibweise: ss)');
    for (const f of Object.keys(a)) if (!FELDER.includes(f)) melde(wo, `unbekanntes Feld «${f}»`);
    if (!istText(a.kurz)) melde(wo, 'kurz fehlt');
    else if (a.kurz.length > 240) melde(wo, `kurz ist zu lang (${a.kurz.length} > 240 Zeichen)`);
    if (!a.schritte && !a.abschnitte) melde(wo, 'braucht schritte oder abschnitte');
    for (const f of ['brauchst', 'schritte', 'achtung']) if (f in a && !istListe(a[f])) melde(wo, `${f} muss eine Liste aus Texten sein`);
    if ('tipp' in a && !istText(a.tipp)) melde(wo, 'tipp muss Text sein');
    if ('abschnitte' in a) {
      if (!Array.isArray(a.abschnitte) || !a.abschnitte.length) melde(wo, 'abschnitte muss eine Liste sein');
      else a.abschnitte.forEach((ab, i) => {
        const w = `${wo} abschnitt ${i + 1}`;
        for (const f of Object.keys(ab)) if (!AB_FELDER.includes(f)) melde(w, `unbekanntes Feld «${f}»`);
        if (!istText(ab.titel)) melde(w, 'titel fehlt');
        else if (ab.titel.length > 40) melde(w, 'titel zu lang (max. 40 Zeichen)');
        if (!ab.text && !ab.punkte && !ab.schritte && !ab.tabelle) melde(w, 'ist leer');
        if ('text' in ab && !istText(ab.text)) melde(w, 'text muss Text sein');
        for (const f of ['punkte', 'schritte']) if (f in ab && !istListe(ab[f])) melde(w, `${f} muss eine Liste aus Texten sein`);
        if (ab.tabelle) {
          const t = ab.tabelle;
          if (!istListe(t.kopf) || !Array.isArray(t.zeilen) || !t.zeilen.every((r) => Array.isArray(r) && r.length === t.kopf.length && r.every((z) => typeof z === 'string')))
            melde(w, 'tabelle braucht kopf (Liste) und zeilen (Listen gleicher Länge aus Texten)');
          else if (t.kopf.length > 4) melde(w, 'tabelle hat mehr als 4 Spalten, das passt nicht aufs Handy');
        }
      });
    }
  }
  console.log(`${kat.id.padEnd(13)} ${da.length}/${slugs.length} Artikel${fehlen.length ? '  – fehlt: ' + fehlen.join(', ') : ''}`);
}
console.log(fehler ? `\n${fehler} Fehler` : '\nAlles in Ordnung');
process.exit(fehler ? 1 : 0);
