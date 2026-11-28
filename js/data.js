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
  { id: 'g2', name: 'Essen sichern', text: 'Anbauen, halten, haltbar machen' },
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
      {
        name: 'Insekten essen',
        punkte: ['Erkennen und sicheres Sammeln', 'Parasiten entfernen durch Kochen oder Braten', 'Haltbar machen: trocknen, zu Mehl vermahlen'],
      },
    ],
  },
  {
    id: 'tiere', nr: '03', gruppe: 'g2', icon: 'tiere',
    name: 'Tiere halten', titel: 'Tiere halten',
    themen: ['Hühner', 'Enten und Gänse', 'Schafe', 'Ziegen', 'Rinder', 'Schweine', 'Kaninchen', 'Bienen'],
  },
  {
    id: 'tierprodukte', nr: '04', gruppe: 'g2', icon: 'tierprodukte',
    name: 'Tierprodukte', titel: 'Tierische Produkte',
    themen: [
      'Milch verarbeiten', 'Käse und Joghurt', 'Butter und Sahne', 'Schlachtung Schritt für Schritt',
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
      'Reh, Hirsch und Gämse', 'Wildschwein', 'Hase, Murmeltier und Kleinwild', 'Wild aufbrechen und verwerten',
    ],
  },
  {
    id: 'unterschlupf', nr: '08', gruppe: 'g1', icon: 'unterschlupf',
    name: 'Unterschlupf', titel: 'Unterschlupf bauen',
    themen: ['Standortwahl', 'Notunterschlupf', 'Langzeitunterkunft', 'Dach und Isolierung', 'Türen und Fenster', 'Schlafplätze', 'Hygiene im Lager'],
  },
  {
    id: 'medizin', nr: '09', gruppe: 'g1', icon: 'medizin',
    name: 'Medizin', titel: 'Heilpflanzen und Medizin',
    themen: [
      'Wunden und Blutungen', 'Fieber und Entzündung', 'Verdauung und Magen', 'Atemwege',
      'Schmerzmittel aus der Natur', 'Salben und Umschläge', 'Erste Hilfe ohne Werkzeug', 'Giftpflanzen erkennen',
    ],
  },
  {
    id: 'werkzeug', nr: '10', gruppe: 'g3', icon: 'werkzeug',
    name: 'Werkzeug', titel: 'Ausrüstung und Werkzeug',
    themen: ['Messer und Klingen', 'Seile und Bindungen', 'Behälter und Gefässe', 'Werkzeug aus Holz und Stein', 'Kleidung nähen und flicken', 'Schuhe aus Leder'],
  },
  {
    id: 'orientierung', nr: '11', gruppe: 'g3', icon: 'orientierung',
    name: 'Orientierung', titel: 'Orientierung',
    themen: ['Karte ohne Elektronik', 'Kompass und Magnetnadel', 'Sterne und Sonne', 'Spuren lesen', 'Geländeanalyse', 'Notfall-Signale'],
  },
  {
    id: 'psyche', nr: '12', gruppe: 'g4', icon: 'psyche',
    name: 'Psyche & Gruppe', titel: 'Psychologie und Gemeinschaft',
    themen: ['Alleinsein aushalten', 'Gruppenbildung', 'Konflikte lösen', 'Wissen weitergeben', 'Rituale und Hoffnung'],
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
    name: 'Recht', titel: 'Rechtliche Grauzonen',
    hinweis: 'Keine Anleitung für Illegales – hier stehen nur Warnungen und was erlaubt ist.',
    themen: ['Schweiz: Jagdrecht und Fallen', 'Feuer im Wald – Verbote und Ausnahmen', 'Wildpflanzen sammeln – was ist erlaubt', 'Tierschutzgesetze bei Schlachtung'],
  },
  {
    id: 'kalender', nr: '17', gruppe: 'g3', icon: 'kalender',
    name: 'Saisonkalender', titel: 'Saisonale Kalender pro Region',
    themen: ['Alpenraum: Anbau- und Erntezeiten', 'Frühling, Sommer, Herbst, Winter', 'Was wann gesammelt und geerntet wird', 'Vorbereitungszeiten vor dem Winter'],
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
      'Strom verstehen: Volt, Ampere, Watt', 'Wasserrad bauen', 'Windrad bauen', 'Generator aus alten Motoren',
      'Batterien laden und pflegen', 'Leitungen, Sicherungen und Sicherheit', 'Kraft ohne Strom: Mühle, Säge, Pumpe', 'Licht ohne Steckdose',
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

// Zeichnungen: Liste aus { wo: 'kapitel/slug', nach: 'Abschnittstitel', titel, alt, svg }. Aufbau siehe BILDER.md.
export const BILDER = [...bilderHandwerk, ...bilderPflanzen, ...bilderZeichen, ...bilderGrundlagen, ...bilderGarten, ...bilderHof, ...bilderVorrat, ...bilderGesundheit, ...bilderMiteinander, ...bilderEnergie, ...bilderFotos];

// Schnellzugriff für den Ernstfall: [Kategorie-ID, Thema, Beschriftung]
export const NOTFALL = [
  ['medizin', 'Wunden und Blutungen', 'Blutung stoppen'],
  ['seele', 'Schock erkennen und behandeln', 'Schock erkennen'],
  ['wasser', 'Kochen', 'Wasser trinkbar machen'],
  ['unterschlupf', 'Notunterschlupf', 'Notunterschlupf bauen'],
  ['feuer', 'Zunder und Anzündhilfen', 'Feuer machen'],
  ['orientierung', 'Notfall-Signale', 'Hilfe rufen ohne Netz'],
  ['seele', 'Panikattacken beruhigen', 'Panik beruhigen'],
].map(([kat, thema, label]) => ({ kat, slug: slug(thema), label }));

export const NOTRUF = [
  { nr: '112', name: 'Notruf' },
  { nr: '144', name: 'Sanität' },
  { nr: '1414', name: 'Rega' },
];
