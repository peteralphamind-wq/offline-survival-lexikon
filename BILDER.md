# Zeichnungen

Zeichnungen sind Inline-SVG und liegen in `js/bilder/*.js`. Sie werden mit der App auf dem Gerät gespeichert und brauchen kein Netz. Alle Zeichnungen auf einen Blick: in der App die Adresse `#/bilder` öffnen.

## Aufbau

```js
export default [
  {
    wo: 'werkzeug/seile-und-bindungen',   // Artikel: kapitel-id/slug
    nach: 'Palstek',                       // Titel des Abschnitts, bei dem das Bild steht («Schritt für Schritt» für die Schrittliste)
    titel: 'Palstek: Das lose Ende geht durchs Auge, hinter dem festen Strang herum und zurück.',  // Bildunterschrift
    alt: 'Zeichnung eines Palsteks mit beschriftetem Auge, festem Strang und losem Ende',          // für Vorleseprogramme
    svg: '<svg viewBox="0 0 340 220" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">…</svg>',
  },
];
```

Passt `nach` zu keinem Abschnittstitel, landet das Bild am Artikelende unter «Zeichnungen». `node tools/pruefen.mjs bilder` meldet das als Hinweis und prüft das Format.

## Regeln für das SVG

- Beginnt mit `<svg viewBox="0 0 B H" …>`, Breite 340, Höhe 140 bis 300. Keine `width`/`height`-Attribute.
- Farben nur über Attribute `fill` und `stroke`, und nur: `none`, `currentColor`, `var(--text)`, `var(--muted)`, `var(--accent)`, `var(--danger)`, `var(--g1)` (orange), `var(--g2)` (grün), `var(--g3)` (blau), `var(--g4)` (violett), `var(--surface)`, `var(--surface-2)`, `var(--bg)`, `var(--line)`. So stimmen die Bilder im hellen und im dunklen Modus. Abstufungen über `fill-opacity` / `opacity`.
- Kein `style`, kein `<style>`, kein `<image>`, kein `<script>`, keine Links, keine externen Schriften.
- Beschriftung mit `<text>`: `font-size` mindestens 12 (besser 13 bis 14), `stroke="none"`, `fill="currentColor"` oder `var(--muted)`. Kurze Wörter, Schweizer Schreibweise (ss).
- Strichzeichnung, klar und sparsam: Linien 2 bis 3 dick, wenige Flächen. Lieber ein Merkmal deutlich als alles ein bisschen.
- Höchstens 12 000 Zeichen pro Bild, im Normalfall deutlich unter 5000: Alle Bilder werden beim Start der App geladen.

## Ehrlichkeit

Eine Zeichnung, die etwas Falsches zeigt, ist schlimmer als keine. Jede Zeichnung wird gerendert und angeschaut, bevor sie bleibt. Bei Pflanzen sind es Schemas der Unterscheidungsmerkmale, keine Bestimmungsbilder; das steht in der Bildunterschrift.

## Abdeckung

Jeder Artikel soll mindestens eine Zeichnung oder Darstellung haben, die beim Verstehen hilft. `node tools/pruefen.mjs bilder` listet unter «OHNE BILD» die Artikel, denen noch eine fehlt. Was sich nicht zeichnen lässt (Recht, Psyche, Gemeinschaft), bekommt ein Schaubild: Ablauf mit Pfeilen, Entscheidungsweg, Zeitstrahl, Vergleich, Mengen im Verhältnis.

Die Dateien sind nach Kapiteln aufgeteilt: `grundlagen` (Wasser, Feuer, Unterschlupf), `garten` (Anbau, Kalender, Wetter), `hof` (Tiere, Tierprodukte), `vorrat` (Haltbar machen, Jagd, Werkzeug), `gesundheit` (Medizin, Seele, Psyche), `miteinander` (Nachbarschaft, Recht, Orientierung, Signale). `handwerk`, `pflanzen` und `zeichen` enthalten die ersten, themenübergreifenden Zeichnungen.

## Fotos

Für Pflanzen und Tiere, bei denen ein echtes Bild mehr hilft als eine Zeichnung, gibt es Fotos von Wikimedia Commons. Sie liegen als JPEG in `fotos/` (640 px breit, höchstens 160 kB) und stehen in `js/bilder/fotos.js`:

```js
{
  wo: 'medizin/giftpflanzen-erkennen',
  nach: 'Wald und Hecke',
  titel: 'Tollkirsche: einzelne glänzend schwarze Beere im fünfzackigen Kelch.',
  alt: 'Tollkirsche (Atropa belladonna), Beere im Kelch',
  foto: 'fotos/tollkirsche-beere.jpg',
  autor: 'Name wie auf Commons angegeben',
  lizenz: 'CC BY-SA 4.0',
  quelle: 'https://commons.wikimedia.org/wiki/File:…',
}
```

- Nur Lizenzen Public domain, CC0, CC BY und CC BY-SA. Autor, Lizenz und Commons-Seite sind Pflicht; die App zeigt sie unter dem Bild und gesammelt unter «Bildquellen».
- Nach jeder Änderung `node tools/fotoliste.mjs` laufen lassen (aktualisiert `fotos/liste.json` für den Offline-Speicher).
- Ein Foto zeigt eine einzelne Pflanze an einem Tag. Es hilft beim Wiedererkennen, ersetzt aber nie die Merkmale im Text. Ein falsch beschriftetes Foto ist gefährlich: Jedes Bild wird angeschaut und mit den Merkmalen im Artikel verglichen, bevor es bleibt.
