# Artikel schreiben

Jedes Kapitel hat eine Datei in `js/inhalt/<kapitel-id>.js`. Darin steht pro Thema ein Artikel, der Schlüssel ist der Slug des Themas. Welche Slugs es gibt und ob alles stimmt, zeigt:

```
node tools/pruefen.mjs <kapitel-id>
```

## Die Welt, für die wir schreiben

Das Lexikon ist ein Survival-Kit für eine Zeit ohne Technik. Stell dir beim Schreiben vor: Es gibt keinen Rettungsdienst, kein Spital, keine Apotheke, kein Telefonnetz, keinen Laden, keine Behörde und keinen Strom aus der Steckdose. Wer das liest, ist mit seiner Familie oder einer kleinen Gruppe auf sich gestellt. Strom gibt es nur, wenn man ihn selbst erzeugt (Kapitel «Energie»).

- Die Lösung heisst nie «ruf 144» oder «geh zum Arzt». Schreib, was man selbst tun kann, woran man erkennt, ob es besser oder schlechter wird, und sag ehrlich, wo die Grenze ist («ohne Operation kannst du hier nur …»). Keine falsche Hoffnung, keine Panik.
- Statt «Arzt» oder «Fachperson»: «die erfahrenste Person, die ihr habt» (Hebamme, Pflegende, Bäuerin, Jäger). Wissen in der Gruppe ist die neue Infrastruktur.
- Keine Notrufnummern, keine Ämter, keine Produkte, die man kaufen muss. Wenn etwas früher aus dem Laden kam (Javelwasser, Schraubglas, Draht, Lichtmaschine): als «falls du noch welches hast» behandeln und zeigen, wie es ohne geht oder was man aus alten Geräten ausbauen kann.
- Einzige Ausnahme, weil die App heute schon benutzt wird: In den Kapiteln «Medizin» und «Seelische Erste Hilfe» darf bei lebensbedrohlichen Zuständen EIN kurzer Satz in `achtung` stehen: «Gibt es noch ärztliche Hilfe: sofort holen.» Mehr nicht.
- Keine improvisierte Chirurgie. Medikamenten-Dosierungen stehen nur an einer Stelle (Hausapotheke: Schmerzmittel, Kinderdosis, Antibiotika-Tabelle), jede mit Quelle in `FACHPRUEFUNG.md`; andere Artikel verweisen dorthin und nennen keine eigenen Dosen. Was nur eine Operation oder ein Antibiotikum retten kann, wird als das benannt, was es ist.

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
    stichworte: ['melken', 'Euter', 'Milch holen'],          // optional: Wörter, die jemand in Not in die Suche tippt und die im Titel fehlen
  },
};
```

Regeln: Jeder Artikel braucht `kurz` und dazu `schritte` oder `abschnitte`. Nur reiner Text, kein HTML, kein Markdown. Tabellen höchstens 4 Spalten mit kurzen Zellen (Handybildschirm). Abschnittstitel höchstens 40 Zeichen. Andere Felder gibt es nicht. Verweise auf andere Artikel schreibst du als «Titel des Themas» in Guillemets, genau wie das Thema heisst: Die App macht daraus einen Link.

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
- Wo ein Fehler gefährlich ist (Pilze, Giftpflanzen, Arzneien, Wasser, Fleisch, Feuer in Räumen), gehört die Grenze in `achtung`: woran man merkt, dass es nicht mehr geht, und was dann noch bleibt.
- Volksweisheiten, die nicht stimmen, nicht weitergeben. Wenn der Titel eines Themas auf einer wackligen Annahme beruht, schreib ehrlich, was wirklich funktioniert.
- Bezugsraum ist die Schweiz und der Alpenraum (Klima, Pflanzen, Tiere, Gelände).
- Recht steht im Kapitel «Recht» (was in normalen Zeiten gilt). In den anderen Kapiteln höchstens ein kurzer Satz in `achtung` dort, wo es um Jagd, Fallen und Schlachten geht. Keine Gesetzesartikel-Nummern.
