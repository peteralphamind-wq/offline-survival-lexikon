# Artikel schreiben

Jedes Kapitel hat eine Datei in `js/inhalt/<kapitel-id>.js`. Darin steht pro Thema ein Artikel, der Schlüssel ist der Slug des Themas. Welche Slugs es gibt und ob alles stimmt, zeigt:

```
node tools/pruefen.mjs <kapitel-id>
```

## Aufbau eines Artikels

```js
export default {
  'slug-des-themas': {
    kurz: 'Ein bis zwei Sätze: Worum geht es, was ist das Wichtigste? (max. 240 Zeichen)',
    brauchst: ['Material', 'Werkzeug'],                 // optional, kurze Stichworte
    schritte: ['Erster Schritt.', 'Zweiter Schritt.'],  // optional, wenn es EINE klare Anleitung gibt
    abschnitte: [                                       // optional, für alles Weitere
      { titel: 'Kurzer Titel', text: 'Fliesstext.' },
      { titel: 'Kurzer Titel', punkte: ['Punkt', 'Punkt'] },
      { titel: 'Kurzer Titel', schritte: ['Schritt', 'Schritt'] },
      { titel: 'Kurzer Titel', tabelle: { kopf: ['A', 'B'], zeilen: [['1', '2']] } },
    ],
    achtung: ['Was gefährlich ist oder schiefgehen kann.'],  // optional
    tipp: 'Ein praktischer Kniff aus der Erfahrung.',         // optional
  },
};
```

Regeln: Jeder Artikel braucht `kurz` und dazu `schritte` oder `abschnitte`. Nur reiner Text, kein HTML, kein Markdown. Tabellen höchstens 4 Spalten mit kurzen Zellen (Handybildschirm). Abschnittstitel höchstens 40 Zeichen. Andere Felder gibt es nicht.

## Umfang

Ein Artikel soll auf dem Handy in zwei bis vier Minuten gelesen sein und danach soll man es tun können. Richtwert: 3 bis 6 Abschnitte oder 5 bis 9 Schritte plus 1 bis 3 Abschnitte. Lieber konkret (Mengen, Zeiten, Masse, Temperaturen, Erkennungsmerkmale) als lang.

## Sprache

- Deutsch in Schweizer Schreibweise: immer **ss**, nie ß. Immer **du**.
- So, wie ein erfahrener Freund es dir draussen erklärt: ganze, lockere Sätze, Alltagsbilder statt Fachbegriffe («so dick wie dein Daumen», «handwarm»). Wenn ein Fachwort nötig ist, einmal kurz erklären.
- Schritte sind klar und knapp, ein Handgriff pro Schritt, das Wichtigste zuerst. Wer das liest, hat vielleicht kalte Hände und Stress.
- Der Leser ist der, der es schafft. Kein Belehren, keine Angstmache, kein Füllstoff, keine Einleitungen wie «In diesem Artikel».
- Im `tipp` darf ein bisschen Persönlichkeit und Humor stecken.

## Verlässlichkeit

Menschen verlassen sich im Ernstfall auf diese Texte, und sie können dann nichts nachschlagen.

- Nur gesichertes, breit anerkanntes Wissen. Keine erfundenen Zahlen. Wenn etwas von Umständen abhängt, sag wovon.
- Wo ein Fehler gefährlich ist (Pilze, Giftpflanzen, Arzneien, Wasser, Fleisch, Feuer in Räumen), gehört die Grenze in `achtung`: woran man merkt, dass es nicht mehr geht, und wann man Hilfe holen muss.
- Volksweisheiten, die nicht stimmen, nicht weitergeben. Wenn der Titel eines Themas auf einer wackligen Annahme beruht, schreib ehrlich, was wirklich funktioniert.
- Bezugsraum ist die Schweiz und der Alpenraum (Klima, Pflanzen, Tiere, Notrufnummern, Recht).
- Wo etwas in der Schweiz im Alltag verboten ist, kurz in `achtung` erwähnen und auf das Kapitel «Recht» verweisen. Keine Gesetzesartikel-Nummern nennen, wenn du nicht sicher bist.
