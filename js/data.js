// Inhalt des Lexikons. Alles liegt lokal in dieser Datei – kein Server, kein Konto.
// Kapitel und Themen stehen hier, die Artikeltexte in js/inhalt/.
import wasser from './inhalt/wasser.js';
import anbau from './inhalt/anbau.js';
import tiere from './inhalt/tiere.js';
import tierprodukte from './inhalt/tierprodukte.js';
import vorrat from './inhalt/vorrat.js';
import feuer from './inhalt/feuer.js';
import jagd from './inhalt/jagd.js';
import wild from './inhalt/wild.js';
import unterschlupf from './inhalt/unterschlupf.js';
import medizin from './inhalt/medizin.js';
import werkzeug from './inhalt/werkzeug.js';
import orientierung from './inhalt/orientierung.js';
import psyche from './inhalt/psyche.js';
import signale from './inhalt/signale.js';
import wetter from './inhalt/wetter.js';
import seele from './inhalt/seele.js';
import recht from './inhalt/recht.js';
import kalender from './inhalt/kalender.js';
import nachbarn from './inhalt/nachbarn.js';
import energie from './inhalt/energie.js';
import nachtragGrund from './inhalt/nachtrag-grund.js';
import nachtragMedizin from './inhalt/nachtrag-medizin.js';
import nachtragDauer from './inhalt/nachtrag-dauer.js';
import bilderHandwerk from './bilder/handwerk.js';
import bilderPflanzen from './bilder/pflanzen.js';
import bilderZeichen from './bilder/zeichen.js';
import bilderGrundlagen from './bilder/grundlagen.js';
import bilderGarten from './bilder/garten.js';
import bilderHof from './bilder/hof.js';
import bilderVorrat from './bilder/vorrat.js';
import bilderGesundheit from './bilder/gesundheit.js';
import bilderMiteinander from './bilder/miteinander.js';
import bilderEnergie from './bilder/energie.js';
import bilderFotos from './bilder/fotos.js';
import bilderNAnbau from './bilder/n-anbau.js';
import bilderNWild from './bilder/n-wild.js';
import bilderNTiere from './bilder/n-tiere.js';
import bilderNFleisch from './bilder/n-fleisch.js';
import bilderNVorrat from './bilder/n-vorrat.js';
import bilderNJagd from './bilder/n-jagd.js';
import bilderNErste from './bilder/n-erste.js';
import bilderNDauer from './bilder/n-dauer.js';
import bilderNMedizin from './bilder/n-medizin.js';
import bilderNGrund from './bilder/n-grund.js';

export function slug(text) {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const GRUPPEN = [
  { id: 'g1', name: 'Zuerst überleben', text: 'Was dich die ersten Tage trägt' },
  { id: 'g2', name: 'Essen sichern', text: 'Sammeln, anbauen, halten, haltbar machen' },
  { id: 'g3', name: 'Draussen zurechtfinden', text: 'Werkzeug, Wege, Wetter, Energie' },
  { id: 'g4', name: 'Kopf und Gemeinschaft', text: 'Damit du nicht allein durchmusst' },
];

const roh = [
  {
    id: 'wasser', nr: '01', gruppe: 'g1', icon: 'wasser',
    name: 'Wasser', titel: 'Wasser',
    themen: ['Auffinden und Sammeln', 'Filtern und Reinigen', 'Kochen', 'Solar-Destillation', 'Lagern und Transportieren'],
  },
  {
    id: 'anbau', nr: '02', gruppe: 'g2', icon: 'anbau',
    name: 'Anbau', titel: 'Nahrung anbauen',
    hinweis: 'Zu jeder Pflanze: Giessrhythmus je Klima, Boden-pH-Wert und woran du gutes Gelände erkennst.',
    themen: [
      'Kartoffeln', 'Wurzelgemüse', 'Blattgemüse', 'Hülsenfrüchte', 'Kräuter und Gewürze',
      'Pilze züchten', 'Saatgut aufbewahren', 'Fruchtbarkeit des Bodens',
      'Wie viel Land für wie viele Leute', 'Neues Beet und Setzlinge', 'Getreide', 'Kürbis, Mais, Zwiebeln und Co.', 'Obstbäume und Beeren', 'Öl und Fett aus Pflanzen',
      {
        name: 'Insekten essen',
        punkte: ['Erkennen und sicheres Sammeln', 'Parasiten entfernen durch Kochen oder Braten', 'Haltbar machen: trocknen, zu Mehl vermahlen'],
      },
    ],
  },
  {
    id: 'tiere', nr: '03', gruppe: 'g2', icon: 'tiere',
    name: 'Tiere halten', titel: 'Tiere halten',
    themen: ['Hühner', 'Enten und Gänse', 'Schafe', 'Ziegen', 'Rinder', 'Schweine', 'Kaninchen', 'Bienen', 'Heu machen', 'Melken von Hand', 'Geburt und Klauenpflege'],
  },
  {
    id: 'tierprodukte', nr: '04', gruppe: 'g2', icon: 'tierprodukte',
    name: 'Tierprodukte', titel: 'Tierische Produkte',
    themen: [
      'Milch verarbeiten', 'Käse und Joghurt', 'Butter und Sahne', 'Schlachtung Schritt für Schritt', 'Schaf, Ziege und Schwein schlachten',
      'Zerlegung und Fleischteile', 'Wurst und Pökeln', 'Trockenfleisch und Biltong', 'Häute gerben',
      'Wolle scheren und verarbeiten', 'Federn und Daunen', 'Knochen und Mark nutzen', 'Innereien verwerten',
    ],
  },
  {
    id: 'vorrat', nr: '05', gruppe: 'g2', icon: 'vorrat',
    name: 'Haltbar machen', titel: 'Konservierung und Lagerung',
    hinweis: 'Zu jedem Lebensmittel: wie es über den Winter oder länger hält.',
    themen: [
      'Einkochen', 'Trocknen', 'Fermentieren', 'Räuchern', 'Salzen', 'Wurzelkeller und Lehmgruben',
      'Vorrat für den Winter stapeln', 'Temperatur konstant halten',
      'Brot und Brei', 'Essig und Most', 'Salz: Bedarf und Herkunft', 'Temperatur schätzen ohne Thermometer',
    ],
  },
  {
    id: 'feuer', nr: '06', gruppe: 'g1', icon: 'feuer',
    name: 'Feuer', titel: 'Feuer',
    themen: [
      'Feuerstellen bauen', 'Zunder und Anzündhilfen', 'Holzarten und Brennwert', 'Feuerbögen und Feuerdrills',
      'Kohle und Glut erhalten', 'Kochen auf dem Feuer', 'Heizen in Unterkünften', 'Signalfeuer', 'Brandschutz',
    ],
  },
  {
    id: 'jagd', nr: '07', gruppe: 'g2', icon: 'jagd',
    name: 'Fallen & Jagd', titel: 'Fallen und Jagd',
    themen: [
      'Fallenarten nach Tier', 'Schlingen und Drückfallen', 'Köder und Duftstoffe', 'Fallenstellen und Tarnung',
      'Fallen kontrollieren', 'Jagd ohne Gewehr', 'Fallenrecht und Ethik',
      'Reh, Hirsch und Gämse', 'Wildschwein', 'Hase, Murmeltier und Kleinwild', 'Wild aufbrechen und verwerten', 'Fischen',
    ],
  },
  {
    id: 'unterschlupf', nr: '08', gruppe: 'g1', icon: 'unterschlupf',
    name: 'Unterschlupf', titel: 'Unterschlupf bauen',
    themen: ['Die ersten 24 Stunden', 'Standortwahl', 'Notunterschlupf', 'Langzeitunterkunft', 'Dach und Isolierung', 'Türen und Fenster', 'Schlafplätze', 'Hygiene im Lager', 'Seife und Lauge'],
  },
  {
    id: 'medizin', nr: '09', gruppe: 'g1', icon: 'medizin',
    name: 'Medizin', titel: 'Heilpflanzen und Medizin',
    themen: [
      'Erste Hilfe ohne Werkzeug', 'Wunden und Blutungen', 'Fieber und Entzündung', 'Verdauung und Magen', 'Atemwege',
      'Schmerzmittel aus der Natur', 'Salben und Umschläge', 'Giftpflanzen erkennen',
      'Kälte, Hitze und Bisse', 'Haut, Augen und Ungeziefer', 'Hausapotheke aus alten Beständen', 'Geburt und Neugeborenes',
    ],
  },
  {
    id: 'werkzeug', nr: '10', gruppe: 'g3', icon: 'werkzeug',
    name: 'Werkzeug', titel: 'Ausrüstung und Werkzeug',
    themen: ['Messer und Klingen', 'Seile und Bindungen', 'Behälter und Gefässe', 'Werkzeug aus Holz und Stein', 'Kleidung nähen und flicken', 'Schuhe aus Leder', 'Kleidung für Kälte und Nässe',
      'Axt, Beil und Säge', 'Schnur, Seil und Körbe', 'Tragen, Schlitten und Karren', 'Schmieden und Metall richten'],
  },
  {
    id: 'orientierung', nr: '11', gruppe: 'g3', icon: 'orientierung',
    name: 'Orientierung', titel: 'Orientierung',
    themen: ['Karte ohne Elektronik', 'Kompass und Magnetnadel', 'Sterne und Sonne', 'Spuren lesen', 'Geländeanalyse', 'Notfall-Signale', 'Verirrt: was jetzt', 'Lawinen, Eis und Wasser'],
  },
  {
    id: 'psyche', nr: '12', gruppe: 'g4', icon: 'psyche',
    name: 'Psyche & Gruppe', titel: 'Psychologie und Gemeinschaft',
    themen: ['Alleinsein aushalten', 'Gruppenbildung', 'Konflikte lösen', 'Wissen weitergeben', 'Rituale und Hoffnung', 'Abschied und Bestattung'],
  },
  {
    id: 'signale', nr: '13', gruppe: 'g3', icon: 'signale',
    name: 'Signale', titel: 'Notfallkommunikation',
    themen: ['Spiegel-Signale', 'Trillerpfeife und Reichweite', 'Moos als Warnfarbe', 'Rauchzeichen-Muster', 'Verständigung ohne Sprache'],
  },
  {
    id: 'wetter', nr: '14', gruppe: 'g3', icon: 'wetter',
    name: 'Wetter', titel: 'Wetterkunde ohne Instrumente',
    themen: ['Wolkenformen lesen', 'Windrichtung und Luftdruck', 'Barometer aus einer Flasche', 'Tierverhalten als Wetterindikator', 'Saisonale Vorhersagen'],
  },
  {
    id: 'seele', nr: '15', gruppe: 'g4', icon: 'seele',
    name: 'Seelische Erste Hilfe', titel: 'Psychologische Notfallversorgung',
    themen: ['Schock erkennen und behandeln', 'Panikattacken beruhigen', 'Trauma nach Unfällen', 'Langeweile und Isolation vorbeugen', 'Mentale Stärke aufbauen'],
  },
  {
    id: 'recht', nr: '16', gruppe: 'g4', icon: 'recht',
    name: 'Früheres Recht', titel: 'Früheres Recht und was davon bleibt',
    hinweis: 'So war es in der Schweiz geregelt, solange es Behörden gab. Der Sinn dahinter gilt weiter: Wild, Wald und Tiere schonen. Im Ernstfall zählt, was in den anderen Kapiteln steht.',
    themen: ['Schweiz: Jagdrecht und Fallen', 'Feuer im Wald – Verbote und Ausnahmen', 'Wildpflanzen sammeln – was ist erlaubt', 'Tierschutzgesetze bei Schlachtung'],
  },
  {
    id: 'kalender', nr: '17', gruppe: 'g2', icon: 'kalender',
    name: 'Jetzt essen', titel: 'Jetzt essen: der Saisonkalender',
    themen: ['Alpenraum: Anbau- und Erntezeiten', 'Frühling, Sommer, Herbst, Winter', 'Was wann gesammelt und geerntet wird', 'Vorbereitungszeiten vor dem Winter',
      'Das erste Jahr: Essen vor der ersten Ernte', 'Essbare Wildpflanzen erkennen'],
  },
  {
    id: 'nachbarn', nr: '18', gruppe: 'g4', icon: 'nachbarn',
    name: 'Nachbarschaft', titel: 'Soziale Infrastruktur',
    themen: ['Vertrauen zu Nachbarn aufbauen', 'Austausch ohne Geheimnisverrat', 'Gegenseitige Hilfe organisieren', 'Wissen lokal weitergeben', 'Netzwerk ohne digitale Spuren'],
  },
  {
    id: 'energie', nr: '19', gruppe: 'g3', icon: 'energie',
    name: 'Energie', titel: 'Energie selbst erzeugen',
    hinweis: 'Strom gibt es nur noch, wenn du ihn selbst machst. Vieles geht aber auch ganz ohne: mit Wasser, Wind, Feuer und Muskelkraft.',
    themen: [
      'Strom verstehen: Volt, Ampere, Watt', 'Wasserrad bauen', 'Windrad bauen', 'Generator aus alten Motoren', 'Dynamo selbst wickeln',
      'Batterien laden und pflegen', 'Leitungen, Sicherungen und Sicherheit', 'Kraft ohne Strom: Mühle, Säge, Pumpe', 'Licht ohne Steckdose', 'Dieses Handy am Leben halten',
    ],
  },
];

export const KATEGORIEN = roh.map((k) => ({
  ...k,
  themen: k.themen.map((t) => {
    const thema = typeof t === 'string' ? { name: t } : t;
    return { ...thema, slug: slug(thema.name) };
  }),
}));

// Die Artikel liegen pro Kapitel in js/inhalt/<kapitel-id>.js. Aufbau siehe INHALT.md.
const INHALT = { wasser, anbau, tiere, tierprodukte, vorrat, feuer, jagd: { ...jagd, ...wild }, unterschlupf, medizin, werkzeug, orientierung, psyche, signale, wetter, seele, recht, kalender, nachbarn, energie };
export const ARTIKEL = {};
for (const [kat, artikel] of Object.entries(INHALT)) {
  for (const [slug, a] of Object.entries(artikel)) ARTIKEL[`${kat}/${slug}`] = a;
}
// Nachträge: Schlüssel dort bereits voll als 'kapitel-id/slug'.
for (const nachtrag of [nachtragGrund, nachtragMedizin, nachtragDauer]) Object.assign(ARTIKEL, nachtrag);

// Zeichnungen: Liste aus { wo: 'kapitel/slug', nach: 'Abschnittstitel', titel, alt, svg }. Aufbau siehe BILDER.md.
export const BILDER = [...bilderHandwerk, ...bilderPflanzen, ...bilderZeichen, ...bilderGrundlagen, ...bilderGarten, ...bilderHof, ...bilderVorrat, ...bilderGesundheit, ...bilderMiteinander, ...bilderEnergie, ...bilderFotos, ...bilderNAnbau, ...bilderNWild, ...bilderNTiere, ...bilderNFleisch, ...bilderNVorrat, ...bilderNJagd, ...bilderNErste, ...bilderNDauer, ...bilderNMedizin, ...bilderNGrund];

// Notfall-Seite. kat/thema = Artikel, ab = Abschnittstitel (springt direkt dorthin), tun = das Wichtigste in einem Satz.
const notfallEintrag = ([kat, thema, ab, label, tun]) => ({ kat, slug: slug(thema), ab, label, tun });
export const NOTFALL = [
  ['medizin', 'Erste Hilfe ohne Werkzeug', 'Schritt für Schritt', 'Reagiert nicht, atmet nicht', 'Auf harten Boden legen. Mitte der Brust drücken: 5 bis 6 cm tief, knapp zweimal pro Sekunde. Nicht aufhören.'],
  ['medizin', 'Erste Hilfe ohne Werkzeug', 'Kinder und Ertrunkene', 'Kind oder Ertrunkener atmet nicht', 'Zuerst 5 Mal beatmen, dann 30 Mal drücken und 2 Mal beatmen, immer im Wechsel.'],
  ['medizin', 'Erste Hilfe ohne Werkzeug', 'Verschluckt, bekommt keine Luft', 'Verschluckt, bekommt keine Luft', '5 kräftige Schläge zwischen die Schulterblätter, dann 5 Stösse in den Oberbauch. Abwechseln.'],
  ['medizin', 'Wunden und Blutungen', 'Schritt für Schritt', 'Blutet stark', 'Mit Stoff fest draufdrücken, mindestens 10 Minuten, nicht nachschauen.'],
  ['medizin', 'Erste Hilfe ohne Werkzeug', 'Stabile Seitenlage', 'Bewusstlos, atmet aber', 'Auf die Seite drehen, Kopf nach hinten, Mund nach unten. Dabeibleiben.'],
  ['medizin', 'Kälte, Hitze und Bisse', 'Unterkühlt: was du tust', 'Unterkühlt', 'Aus Wind und Nässe, trocken einpacken, wärmen. Wer nicht mehr zittert: kaum bewegen.'],
  ['medizin', 'Giftpflanzen erkennen', 'Bei Verdacht auf Vergiftung', 'Etwas Giftiges gegessen', 'Reste aus dem Mund, Pflanze aufheben, nicht zum Erbrechen bringen.'],
  ['medizin', 'Erste Hilfe ohne Werkzeug', 'Verbrennung', 'Verbrannt', '10 bis 15 Minuten mit kühlem Wasser übergiessen, kein Eis. Blasen nicht öffnen.'],
  ['medizin', 'Erste Hilfe ohne Werkzeug', 'Schienen und Verbände', 'Knochen gebrochen', 'Ruhig stellen und schienen, über beide Gelenke. Finger und Zehen prüfen: warm, rosa, Gefühl?'],
  ['medizin', 'Geburt und Neugeborenes', 'Starke Blutung nach der Geburt', 'Geburt: sie blutet stark', 'Gebärmutter durch die Bauchdecke fest reiben, Kind an die Brust.'],
  ['medizin', 'Kälte, Hitze und Bisse', 'Bienen- und Wespenstich', 'Stich: schwillt zu, bekommt kaum Luft', 'Aufrecht hinsetzen, beruhigen, Notfallmittel suchen, falls vorhanden.'],
  ['medizin', 'Kälte, Hitze und Bisse', 'Schlangenbiss', 'Schlangenbiss', 'Ruhig halten, Arm oder Bein schienen. Nicht aussaugen, nicht abbinden.'],
  ['feuer', 'Heizen in Unterkünften', 'Bei Verdacht sofort', 'Kopfweh und Schwindel am Ofen', 'Sofort alle an die frische Luft. Das ist Kohlenmonoxid.'],
  ['seele', 'Schock erkennen und behandeln', 'Kreislaufschock behandeln', 'Blass, kalt, schwacher Puls', 'Hinlegen, warm halten, Blutung suchen und stoppen.'],
  ['seele', 'Panikattacken beruhigen', 'Schritt für Schritt', 'Panik', 'Länger ausatmen als einatmen: 4 ein, 6 aus.'],
  ['seele', 'Trauma nach Unfällen', 'Wenn jemand nicht mehr leben will', 'Will nicht mehr leben', 'Direkt fragen, dableiben, nicht allein lassen. Auch nachts.'],
].map(notfallEintrag);

export const ERSTE_STUNDEN = [
  ['unterschlupf', 'Die ersten 24 Stunden', null, 'Wo fange ich an?', 'Die Reihenfolge für den ersten Tag'],
  ['unterschlupf', 'Notunterschlupf', null, 'Schutz für die Nacht', 'Zuerst Wärme, dann alles andere'],
  ['feuer', 'Zunder und Anzündhilfen', null, 'Feuer machen', 'Vom Zunder bis zum armdicken Holz'],
  ['wasser', 'Kochen', null, 'Wasser trinkbar machen', 'Sprudelnd aufkochen genügt'],
  ['orientierung', 'Verirrt: was jetzt', null, 'Verirrt', 'Stehen bleiben, überlegen, markieren'],
  ['orientierung', 'Notfall-Signale', null, 'Andere Menschen erreichen', '6 Zeichen pro Minute, 1 Minute Pause'],
  ['energie', 'Dieses Handy am Leben halten', null, 'Dieses Handy am Leben halten', 'Flugmodus, dunkel stellen, das Wichtigste auf Papier abschreiben'],
  ['wetter', 'Wolkenformen lesen', 'Gewitter in den Bergen', 'Gewitter', 'Weg von Grat und Gipfel, Füsse zusammen, klein machen.'],
  ['orientierung', 'Lawinen, Eis und Wasser', 'Verschüttete suchen ohne Gerät', 'Lawine: jemand ist verschüttet', 'Sofort suchen und graben. Jede Minute zählt.'],
  ['orientierung', 'Lawinen, Eis und Wasser', 'Ins Eis eingebrochen', 'Ins Eis eingebrochen', 'Flach hinlegen, zum Ufer robben, dorthin, woher du kamst.'],
].map(notfallEintrag);

export const TIER_IN_NOT = [
  ['tiere', 'Geburt und Klauenpflege', 'Wann und wie du eingreifst', 'Geburt stockt', 'Erst warten und schauen, dann mit sauberer, eingefetteter Hand nachfühlen.'],
  ['tiere', 'Geburt und Klauenpflege', 'Unterkühlt oder verwaist', 'Lamm oder Gitzi kalt und schlaff', 'Frisch geboren: trocken reiben, wärmen, dann erste Milch. Schon Stunden alt: zuerst warme Milch, wenn es schluckt, dann wärmen.'],
  ['tiere', 'Schafe', 'Krank erkennen, Fehler vermeiden', 'Linke Flanke prall wie eine Trommel', 'Vorn höher stellen, bewegen, Öl eingeben: Schaf und Ziege eine halbe Tasse, Kuh einen halben Liter. Es eilt.'],
  ['tiere', 'Schafe', 'Maden, Durchfall, Wunden: was du tust', 'Maden, Durchfall oder Wunde', 'Wolle wegschneiden, auswaschen, Tier absondern.'],
  ['tierprodukte', 'Schaf, Ziege und Schwein schlachten', 'Ein Tier erlösen', 'Ein Tier erlösen', 'Wenn es nicht mehr aufsteht und leidet: ruhig, schnell, sicher.'],
].map(notfallEintrag);
