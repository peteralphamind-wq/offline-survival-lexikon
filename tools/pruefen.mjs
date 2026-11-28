// Prüft die Artikeldateien. Aufruf: node tools/pruefen.mjs [kapitel-id ...]
// Ohne Angabe werden alle Kapitel geprüft. Endet mit Fehlercode, wenn etwas nicht stimmt.
import { KATEGORIEN, ARTIKEL, BILDER } from '../js/data.js';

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
// Zeichnungen
const ERLAUBTE_FARBEN = /^(none|currentColor|var\(--(text|muted|accent|danger|g1|g2|g3|g4|surface|surface-2|bg|line)\))$/;
let lose = 0;
BILDER.forEach((b, i) => {
  const w = `bild ${i + 1} (${b.wo || '?'} – ${b.titel || '?'})`;
  if (nur.length && !nur.includes('bilder') && !nur.includes((b.wo || '').split('/')[0])) return;
  for (const f of Object.keys(b)) if (!['wo', 'nach', 'titel', 'alt', 'svg'].includes(f)) melde(w, `unbekanntes Feld «${f}»`);
  if (!ARTIKEL[b.wo]) { melde(w, 'wo zeigt auf keinen Artikel (kapitel-id/slug)'); return; }
  for (const f of ['titel', 'alt', 'svg']) if (!istText(b[f])) melde(w, `${f} fehlt`);
  if (!istText(b.svg)) return;
  if (/ß/.test(b.titel + b.alt + b.svg)) melde(w, 'enthält ß');
  if (!/^<svg [^>]*viewBox="0 0 \d+ \d+"/.test(b.svg) || !b.svg.trim().endsWith('</svg>')) melde(w, 'svg muss mit <svg viewBox="0 0 B H" ...> beginnen und mit </svg> enden');
  if (/<script|<image|<foreignObject|href=|style=|<style|\son\w+=/i.test(b.svg)) melde(w, 'svg darf kein script, image, foreignObject, href, style oder on…-Attribut enthalten');
  for (const m of b.svg.matchAll(/\b(?:fill|stroke)="([^"]*)"/g)) if (!ERLAUBTE_FARBEN.test(m[1])) melde(w, `Farbe «${m[1]}» nicht erlaubt (nur none, currentColor oder var(--…) laut BILDER.md)`);
  for (const m of b.svg.matchAll(/font-size="([\d.]+)"/g)) if (+m[1] < 12) melde(w, `Schrift ${m[1]} zu klein (mindestens 12)`);
  if (b.svg.length > 12000) melde(w, `svg zu gross (${b.svg.length} Zeichen, höchstens 12000)`);
  const a = ARTIKEL[b.wo];
  const titel = [...(a.abschnitte || []).map((x) => x.titel), ...(a.schritte ? ['Schritt für Schritt'] : [])];
  if (!b.nach || !titel.includes(b.nach)) { lose++; console.log(`HINWEIS ${w}: «nach» passt zu keinem Abschnitt, Bild landet am Artikelende. Titel dort: ${titel.join(' | ')}`); }
});
// Abdeckung: Welche Artikel haben noch keine Zeichnung?
for (const kat of KATEGORIEN) {
  if (nur.length && !nur.includes('bilder') && !nur.includes(kat.id)) continue;
  const ohne = kat.themen.filter((t) => !BILDER.some((b) => b.wo === `${kat.id}/${t.slug}`)).map((t) => t.slug);
  if (ohne.length) console.log(`OHNE BILD ${kat.id}: ${ohne.join(', ')}`);
}
console.log(`zeichnungen   ${BILDER.length} Stück${lose ? `, ${lose} ohne passenden Abschnitt` : ''}`);
console.log(fehler ? `\n${fehler} Fehler` : '\nAlles in Ordnung');
process.exit(fehler ? 1 : 0);
