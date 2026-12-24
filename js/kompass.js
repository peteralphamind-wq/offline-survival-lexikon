// Kompass mit zwei Anzeigen: Norden und Gebetsrichtung (Mekka).
// Braucht kein Netz: Die Richtung kommt vom Magnetsensor des Handys, der Standort vom GPS oder von Hand.
import { icon } from './icons.js';
import { gebetszeiten, WEISEN } from './gebet.js';

const KAABA = { lat: 21.4225, lon: 39.8262 };
// Solange kein Standort bekannt ist, wird von der Mitte der Schweiz aus gerechnet.
const ERSATZ_ORT = { lat: 46.8, lon: 8.23, name: 'Mitte der Schweiz', ungefaehr: true };
const ORTE = [
  ['Zürich', 47.38, 8.54], ['Bern', 46.95, 7.45], ['Basel', 47.56, 7.59], ['Genf', 46.2, 6.15],
  ['Lausanne', 46.52, 6.63], ['Luzern', 47.05, 8.31], ['St. Gallen', 47.42, 9.37], ['Chur', 46.85, 9.53],
  ['Lugano', 46.0, 8.95], ['Sitten', 46.23, 7.36], ['Brig', 46.32, 7.99], ['Innsbruck', 47.27, 11.39],
  ['München', 48.14, 11.58], ['Wien', 48.21, 16.37], ['Mailand', 45.46, 9.19], ['Lyon', 45.76, 4.84],
];

const rad = (g) => (g * Math.PI) / 180;
const grad = (r) => (r * 180) / Math.PI;
const norm = (g) => ((g % 360) + 360) % 360;

// Kurs entlang des kürzesten Wegs auf der Kugel, von Norden im Uhrzeigersinn.
export function richtungNach(von, ziel) {
  const dl = rad(ziel.lon - von.lon);
  const y = Math.sin(dl);
  const x = Math.cos(rad(von.lat)) * Math.tan(rad(ziel.lat)) - Math.sin(rad(von.lat)) * Math.cos(dl);
  return norm(grad(Math.atan2(y, x)));
}

export function distanzKm(a, b) {
  const dp = rad(b.lat - a.lat);
  const dl = rad(b.lon - a.lon);
  const h = Math.sin(dp / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dl / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

const HIMMEL = ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'];
const KURZ = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'];
const himmel = (g, liste = HIMMEL) => liste[Math.round(norm(g) / 45) % 8];

function lesen(key, ersatz) {
  try { const v = localStorage.getItem('osl.' + key); return v ? JSON.parse(v) : ersatz; } catch (_) { return ersatz; }
}
function schreiben(key, wert) {
  try { localStorage.setItem('osl.' + key, JSON.stringify(wert)); } catch (_) { /* läuft auch ohne Speicher */ }
}

const k = {
  modus: ['nord', 'mekka', 'gebet'].includes(lesen('kompass', 'nord')) ? lesen('kompass', 'nord') : 'nord',
  gebet: { weise: 'mwl', hanafi: false, ...lesen('gebet', {}) },
  gebetOffen: false,   // Einstellungen der Rechenweise aufgeklappt
  takt: null,          // Uhr für die Anzeige «in … Minuten»
  ort: lesen('ort', null),
  kurs: null,          // wohin die Oberkante des Handys zeigt, in Grad
  gedreht: 0,          // aufsummierter Drehwinkel der Rose, damit sie nie den langen Weg nimmt
  mitte: 0,            // Zwischenstufe: glättet die Sprünge des Sensors, bevor die Rose folgt
  trifft: false,       // steht man gerade in Richtung Mekka (mit Spielraum, damit die Anzeige nicht flackert)
  ziel: 0,             // dorthin will die Rose; der Sensor setzt das Ziel, die Rose gleitet nach
  bild: null,          // laufende Animation
  zuletzt: 0,          // Zeit des letzten Bildes
  textZeit: 0,         // Zeit der letzten Textanzeige
  sensor: 'warten',    // warten | fragen | laeuft | fehlt | verweigert
  ortStatus: '',       // '' | 'sucht' | Fehlertext
  ortWahl: false,
  laeuft: false,
  uhr: null,
};

const ort = () => k.ort || ERSATZ_ORT;
const mekkaKurs = () => richtungNach(ort(), KAABA);

function rose() {
  let striche = '';
  for (let g = 0; g < 360; g += 10) {
    const lang = g % 90 === 0 ? 16 : g % 30 === 0 ? 11 : 6;
    striche += `<path d="M150 ${22}v${lang}" transform="rotate(${g} 150 150)" stroke-width="${g % 30 === 0 ? 2.5 : 1.5}"/>`;
  }
  const buchstaben = [['N', 0], ['O', 90], ['S', 180], ['W', 270]].map(([b, g]) =>
    `<text x="150" y="64" transform="rotate(${g} 150 150)" text-anchor="middle" font-size="${b === 'N' ? 28 : 22}" font-weight="800" stroke="none" fill="${b === 'N' ? 'var(--danger)' : 'currentColor'}">${b}</text>`).join('');
  const zahlen = [30, 60, 120, 150, 210, 240, 300, 330].map((g) =>
    `<text x="150" y="58" transform="rotate(${g} 150 150)" text-anchor="middle" font-size="13" font-weight="600" stroke="none" fill="var(--muted)">${g}</text>`).join('');
  // Zeichen für Mekka: ein kleiner Würfel mit Band am Rand der Rose, dazu eine Linie von der Mitte aus.
  const mekka = k.modus === 'mekka' ? `<g transform="rotate(${mekkaKurs().toFixed(1)} 150 150)">
      <path d="M150 150V96" stroke="var(--accent)" stroke-width="3" stroke-dasharray="2 7"/>
      <path d="M150 70l12 22h-24z" fill="var(--accent)" stroke="var(--accent)"/>
      <rect x="136" y="2" width="28" height="24" rx="3" fill="var(--bg)" stroke="var(--accent)" stroke-width="2.5"/>
      <path d="M136 10h28" stroke="var(--accent)" stroke-width="2.5"/>
    </g>` : '';
  return `<svg viewBox="-6 -18 312 330" role="img" aria-label="Kompassrose" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path d="M150 -14l11 20h-22z" fill="currentColor" stroke="none"/>
    <g id="k-rose" style="transform-origin:150px 150px;transform:rotate(${(-k.gedreht).toFixed(1)}deg)">
      <circle cx="150" cy="150" r="140" stroke="var(--line)" stroke-width="2" fill="var(--surface)"/>
      ${striche}${zahlen}${buchstaben}
      <path d="M150 150l-9-0 9-62 9 62z" fill="var(--danger)" stroke="none" opacity="${k.modus === 'mekka' ? 0.35 : 1}"/>
      <path d="M150 150l-9 0 9 62 9-62z" fill="var(--muted)" stroke="none" opacity=".35"/>
      ${mekka}
      <circle cx="150" cy="150" r="5" fill="var(--bg)" stroke="currentColor" stroke-width="2"/>
    </g>
  </svg>`;
}

function anzeige() {
  const q = mekkaKurs();
  if (k.kurs === null) {
    if (k.modus === 'mekka') return { gross: `${Math.round(q)}°`, klein: `Mekka liegt im ${himmel(q)}`, gut: false };
    return { gross: '–', klein: 'Norden ist auf der Rose oben', gut: false };
  }
  if (k.modus === 'nord') return { gross: `${Math.round(k.kurs) % 360}° ${himmel(k.kurs, KURZ)}`, klein: `Du schaust nach ${himmel(k.kurs)}`, gut: false };
  const ab = ((q - k.kurs + 540) % 360) - 180; // positiv: Mekka liegt rechts
  // Einmal getroffen, bleibt die Anzeige stehen, bis man deutlich daneben ist.
  k.trifft = Math.abs(ab) <= (k.trifft ? 7 : 4);
  if (k.trifft) return { gross: 'Richtung stimmt', klein: `Du schaust nach Mekka (${Math.round(q)}°, ${himmel(q)})`, gut: true };
  return { gross: `${Math.round(Math.abs(ab))}° nach ${ab > 0 ? 'rechts' : 'links'}`, klein: `Dreh dich, bis der Würfel oben beim Pfeil steht`, gut: false };
}

function sensorHinweis() {
  if (k.sensor === 'fragen') return `<button class="knopf" data-kompass="start">${icon('orientierung')}Kompass einschalten</button>
    <p class="klein">Dein Handy fragt einmal, ob die App den Bewegungssensor benutzen darf.</p>`;
  if (k.sensor === 'verweigert') return `<p>Der Zugriff auf den Sensor wurde abgelehnt. Lade die Seite neu und erlaube ihn, oder schalte ihn in den Einstellungen des Browsers wieder ein.</p>`;
  if (k.sensor === 'fehlt') return `<p>Dieses Gerät meldet keinen Kompass-Sensor. Die Rose steht darum still, mit Norden oben.</p>
    ${k.modus === 'mekka' ? `<p class="klein">Mit einem gewöhnlichen Kompass: Dreh die Skala auf ${Math.round(mekkaKurs())} Grad und geh in diese Richtung.</p>` : ''}`;
  if (k.sensor === 'warten') return `<p class="klein">Der Sensor wird gesucht …</p>`;
  return `<p class="klein">Halt das Handy flach wie einen Teller. Springt die Nadel, beschreib mit dem Handy ein paar Mal eine liegende Acht und geh weg von Metall, Autos und Stromleitungen.</p>`;
}

function ortStatusUndWahl() {
  const status = k.ortStatus === 'sucht' ? '<p class="klein">Standort wird bestimmt … Unter freiem Himmel geht es am schnellsten.</p>'
    : k.ortStatus ? `<p class="klein">${k.ortStatus}</p>` : '';
  const wahl = k.ortWahl ? `<div class="k-orte">${ORTE.map(([n], i) => `<button data-kompass="ort" data-nr="${i}">${n}</button>`).join('')}</div>
    <form class="k-hand" data-kompass-form>
      <label>Breite<input name="lat" inputmode="decimal" placeholder="46.95" autocomplete="off"></label>
      <label>Länge<input name="lon" inputmode="decimal" placeholder="7.45" autocomplete="off"></label>
      <button class="knopf leise" type="submit">Übernehmen</button>
    </form>
    <p class="klein">Breite und Länge in Grad mit Punkt, wie sie auf einer Karte am Rand stehen. Südlich des Äquators und westlich von Greenwich mit Minus.</p>` : '';
  return status + wahl;
}

function ortKarte() {
  const o = ort();
  const q = mekkaKurs();
  const km = Math.round(distanzKm(o, KAABA) / 10) * 10;
  const name = o.name ? o.name : `${Math.abs(o.lat).toFixed(2)}° ${o.lat >= 0 ? 'Nord' : 'Süd'}, ${Math.abs(o.lon).toFixed(2)}° ${o.lon >= 0 ? 'Ost' : 'West'}`;
  return `<section class="karte">
    <p><b>Gerechnet ab: ${name}</b>${o.ungefaehr ? ' (ungefähr)' : ''}</p>
    <p class="klein">Mekka liegt von hier ${Math.round(q)} Grad vom Norden aus im Uhrzeigersinn, also im ${himmel(q)}, rund ${km} Kilometer weit weg.</p>
    ${o.ungefaehr ? '<p class="klein">Innerhalb der Schweiz ändert sich die Richtung nur um wenige Grad. Genauer wird es mit deinem Standort.</p>' : ''}
    <div class="k-knoepfe">
      <button class="knopf leise" data-kompass="gps">Meinen Standort bestimmen</button>
      <button class="knopf leise" data-kompass="wahl">${k.ortWahl ? 'Auswahl schliessen' : 'Ort selbst wählen'}</button>
    </div>
    ${ortStatusUndWahl()}
  </section>`;
}

const GEBETE = [['fajr', 'Fadschr'], ['aufgang', 'Sonnenaufgang'], ['dhuhr', 'Dhuhr'], ['asr', 'Asr'], ['maghrib', 'Maghrib'], ['isha', 'Ischa']];
const tagVon = (d) => ({ jahr: d.getFullYear(), monat: d.getMonth() + 1, tag: d.getDate() });
const uhr = (d) => (d ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : '–');

function dauer(ms) {
  const min = Math.max(1, Math.round(ms / 60000));
  if (min < 60) return `in ${min} Min.`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `in ${h} Std. ${m} Min.` : `in ${h} Std.`;
}

function datumZeile(jetzt) {
  let zeile = jetzt.toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long' });
  try {
    // Islamisches Datum, wo das Gerät den Kalender kennt. Er kann vom gesichteten Mond um einen Tag abweichen.
    const h = new Intl.DateTimeFormat('de-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(jetzt);
    if (/\d/.test(h) && !/^\d+\.\s*\d+\./.test(h)) zeile += ` · ${h.replace(/\s*AH$/, '')}`;
  } catch (_) { /* dann nur das gewohnte Datum */ }
  return zeile;
}

function gebetTeil() {
  const jetzt = new Date();
  const o = ort();
  const heute = gebetszeiten(tagVon(jetzt), o, k.gebet.weise, k.gebet.hanafi);
  const morgen = gebetszeiten(tagVon(new Date(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate() + 1)), o, k.gebet.weise, k.gebet.hanafi);
  // Das nächste Gebet: das erste, das noch kommt; nach Ischa das Fadschr von morgen. Der Sonnenaufgang ist kein Gebet.
  const kommend = GEBETE.filter(([key]) => key !== 'aufgang').find(([key]) => heute[key] && heute[key] > jetzt);
  const naechstes = kommend ? { key: kommend[0], name: kommend[1], zeit: heute[kommend[0]], morgen: false }
    : morgen.fajr ? { key: 'fajr', name: 'Fadschr', zeit: morgen.fajr, morgen: true } : null;
  const name = o.name ? o.name : `${Math.abs(o.lat).toFixed(2)}° ${o.lat >= 0 ? 'N' : 'S'}, ${Math.abs(o.lon).toFixed(2)}° ${o.lon >= 0 ? 'O' : 'W'}`;
  const w = WEISEN[k.gebet.weise] || WEISEN.mwl;
  const zeilen = GEBETE.map(([key, titel]) => {
    const dran = naechstes && !naechstes.morgen && naechstes.key === key;
    const vorbei = heute[key] && heute[key] <= jetzt;
    return `<li class="${dran ? 'dran' : ''}${key === 'aufgang' ? ' neben' : ''}${vorbei ? ' vorbei' : ''}"><span>${titel}</span><time>${uhr(heute[key])}</time></li>`;
  }).join('');
  const einstellungen = k.gebetOffen ? `<div class="g-wahl">
      <p class="klein"><b>Rechenweise</b></p>
      ${Object.entries(WEISEN).map(([id, x]) => `<button data-kompass="weise" data-wert="${id}" aria-pressed="${k.gebet.weise === id}"><b>${x.name}</b><small>${x.kurz}</small></button>`).join('')}
      <p class="klein"><b>Asr</b></p>
      <div class="wahl" role="group" aria-label="Asr">
        <button data-kompass="asr" data-wert="standard" aria-pressed="${!k.gebet.hanafi}">Schafi, Maliki, Hanbali</button>
        <button data-kompass="asr" data-wert="hanafi" aria-pressed="${k.gebet.hanafi}">Hanafi</button>
      </div>
      <p class="klein">Die Rechenweise legt fest, wie tief die Sonne für Fadschr und Ischa unter dem Horizont steht. Nimm die, nach der deine Moschee rechnet; im Zweifel bleib bei der Muslimischen Weltliga.</p>
    </div>` : '';
  return `<section class="g-karte" id="g-karte">
      <header>
        <p class="g-ort">${name}${o.ungefaehr ? ' (ungefähr)' : ''}</p>
        <p class="g-datum">${datumZeile(jetzt)}</p>
      </header>
      ${naechstes ? `<div class="g-naechstes"><span>Als Nächstes</span><b>${naechstes.name}</b><time>${uhr(naechstes.zeit)}</time><em id="g-bis">${naechstes.morgen ? 'morgen früh, ' : ''}${dauer(naechstes.zeit - jetzt)}</em></div>` : ''}
      <ul class="g-liste">${zeilen}</ul>
      <p class="g-fuss">${w.name}${k.gebet.hanafi ? ', Asr nach Hanafi' : ''}${heute.angepasst ? ' · Fadschr und Ischa für helle Sommernächte angepasst' : ''}</p>
    </section>
    <section class="karte">
      ${o.ungefaehr ? '<p class="klein">Gerechnet ab der Mitte der Schweiz. Mit deinem Standort stimmen die Zeiten auf die Minute für deinen Ort.</p>' : ''}
      <div class="k-knoepfe">
        <button class="knopf leise" data-kompass="gps">Meinen Standort bestimmen</button>
        <button class="knopf leise" data-kompass="wahl">${k.ortWahl ? 'Auswahl schliessen' : 'Ort selbst wählen'}</button>
        <button class="knopf leise" data-kompass="gebet-wahl">${k.gebetOffen ? 'Rechenweise schliessen' : 'Rechenweise ändern'}</button>
      </div>
      ${ortStatusUndWahl()}${einstellungen}
    </section>
    <section class="karte">
      <p class="klein">Die Zeiten werden auf dem Handy aus dem Sonnenstand gerechnet, ohne Netz, und in der Uhrzeit deines Handys gezeigt. Stell also Uhr und Datum richtig. Gegenüber dem Kalender einer Moschee können sie um wenige Minuten abweichen, weil jede Gemeinde etwas anders rundet und Sicherheitsminuten dazugibt.</p>
    </section>`;
}

function inhalt() {
  const umschalter = `<div class="wahl" role="group" aria-label="Anzeige">
      <button data-kompass="modus" data-wert="nord" aria-pressed="${k.modus === 'nord'}">Norden</button>
      <button data-kompass="modus" data-wert="mekka" aria-pressed="${k.modus === 'mekka'}">Mekka</button>
      <button data-kompass="modus" data-wert="gebet" aria-pressed="${k.modus === 'gebet'}">Gebetszeiten</button>
    </div>`;
  if (k.modus === 'gebet') return umschalter + gebetTeil();
  const a = anzeige();
  return `${umschalter}
    <div class="k-bild${a.gut ? ' gut' : ''}" id="k-bild">${rose()}</div>
    <p class="k-gross" id="k-gross" aria-live="polite">${a.gross}</p>
    <p class="k-klein" id="k-klein">${a.klein}</p>
    <section class="karte">${sensorHinweis()}</section>
    ${k.modus === 'mekka' ? ortKarte() : ''}
    <section class="karte">
      <p class="klein">Der Handykompass zeigt zum magnetischen Norden. Der liegt bei uns ein paar Grad neben dem Norden der Karte, und der Sensor selbst schwankt um einige Grad. Für den Weg und fürs Gebet reicht das; für genaue Peilung nimm Karte und Gelände dazu, siehe «Orientierung».</p>
      <p class="klein">Der Kompass braucht kein Netz. Den Standort holt das Handy vom Satelliten, das geht auch im Flugmodus, dauert draussen aber manchmal ein paar Minuten.</p>
    </section>`;
}

export function kompassHtml() {
  return `<div class="kopf oben"><h1>Kompass</h1><p class="sub">Norden, die Richtung nach Mekka und die Gebetszeiten.</p></div><div id="kompass">${inhalt()}</div>`;
}

function neu() {
  const el = document.getElementById('kompass');
  if (el) el.innerHTML = inhalt();
}

// Nur Rose und Zahlen nachführen, damit Knöpfe und Eingabefelder nicht bei jeder Bewegung neu entstehen.
function zeigeText() {
  const g = document.getElementById('k-gross');
  if (!g) return;
  const a = anzeige();
  const kl = document.getElementById('k-klein');
  if (g.textContent !== a.gross) g.textContent = a.gross;
  if (kl.textContent !== a.klein) kl.textContent = a.klein;
  document.getElementById('k-bild').classList.toggle('gut', a.gut);
}

// Die Rose gleitet bei jedem Bild ein Stück auf das Ziel zu. So dreht sie gleichmässig,
// auch wenn der Sensor nur ein paar Mal pro Sekunde und in Sprüngen meldet.
function bild(jetzt) {
  k.bild = requestAnimationFrame(bild);
  const dt = Math.min(0.1, (jetzt - (k.zuletzt || jetzt)) / 1000);
  k.zuletzt = jetzt;
  if (k.kurs === null) return;
  // Zwei Stufen hintereinander: Die Rose läuft weich an und bremst weich ab, statt jedem Sprung nachzuzucken.
  const f = 1 - Math.exp(-dt / 0.13);
  k.mitte += (k.ziel - k.mitte) * f;
  const rest = k.mitte - k.gedreht;
  if (Math.abs(rest) > 0.01 || Math.abs(k.ziel - k.mitte) > 0.01) {
    k.gedreht += rest * f;
    k.kurs = norm(k.gedreht);
    const r = document.getElementById('k-rose');
    if (r) r.style.transform = `rotate(${(-k.gedreht).toFixed(2)}deg)`;
  }
  // Die Zahlen nur einige Male pro Sekunde wechseln, sonst flimmern sie.
  if (jetzt - k.textZeit > 250) { k.textZeit = jetzt; zeigeText(); }
}

function bildschirmWinkel() {
  const w = (screen.orientation && typeof screen.orientation.angle === 'number') ? screen.orientation.angle : (window.orientation || 0);
  return w || 0;
}

function beiBewegung(e) {
  let kurs = null;
  if (typeof e.webkitCompassHeading === 'number' && e.webkitCompassHeading >= 0) kurs = e.webkitCompassHeading;       // iPhone
  else if ((e.absolute || e.type === 'deviceorientationabsolute') && typeof e.alpha === 'number') kurs = 360 - e.alpha; // Android
  if (kurs === null) return;
  kurs = norm(kurs + bildschirmWinkel());
  if (k.kurs === null) {
    // Erste Meldung: ohne Schwung direkt hinstellen.
    k.ziel = kurs; k.mitte = kurs; k.gedreht = kurs; k.kurs = kurs;
  } else {
    // Immer den kurzen Weg drehen; Zittern unter einem Viertelgrad bleibt weg.
    const schritt = ((kurs - norm(k.ziel) + 540) % 360) - 180;
    if (Math.abs(schritt) > 0.6) k.ziel += schritt;
  }
  if (k.sensor !== 'laeuft') { k.sensor = 'laeuft'; neu(); }
}

function horche() {
  if (!k.laeuft) {
    k.laeuft = true;
    window.addEventListener('deviceorientationabsolute', beiBewegung, true);
    window.addEventListener('deviceorientation', beiBewegung, true);
    k.zuletzt = 0;
    k.bild = requestAnimationFrame(bild);
  }
  clearTimeout(k.uhr);
  k.uhr = setTimeout(() => { if (k.sensor === 'warten') { k.sensor = 'fehlt'; neu(); } }, 2500);
}

export function kompassAn() {
  if (!k.takt) k.takt = setInterval(takt, 30000);
  if (typeof DeviceOrientationEvent === 'undefined') { k.sensor = 'fehlt'; neu(); return; }
  // iPhone und neuere Browser geben den Sensor erst nach einem Antippen frei. Zugehört wird trotzdem sofort:
  // Wo keine Erlaubnis nötig ist, läuft der Kompass dann von selbst los.
  const mitFrage = typeof DeviceOrientationEvent.requestPermission === 'function';
  if (k.sensor !== 'verweigert') k.sensor = mitFrage ? 'fragen' : 'warten';
  horche();
  neu();
}

function takt() {
  if (k.modus === 'gebet' && !k.ortWahl && !k.gebetOffen && document.getElementById('g-karte')) neu();
}

export function kompassAus() {
  clearInterval(k.takt); k.takt = null;
  if (!k.laeuft) return;
  k.laeuft = false;
  clearTimeout(k.uhr);
  cancelAnimationFrame(k.bild);
  window.removeEventListener('deviceorientationabsolute', beiBewegung, true);
  window.removeEventListener('deviceorientation', beiBewegung, true);
  k.kurs = null;
}

function setzeOrt(o) {
  k.ort = o;
  k.ortStatus = '';
  k.ortWahl = false;
  schreiben('ort', o);
  neu();
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-kompass]');
  if (!b) return;
  const was = b.dataset.kompass;
  if (was === 'modus') {
    k.modus = ['mekka', 'gebet'].includes(b.dataset.wert) ? b.dataset.wert : 'nord';
    schreiben('kompass', k.modus);
    neu();
  } else if (was === 'start') {
    DeviceOrientationEvent.requestPermission().then((antwort) => {
      if (antwort === 'granted') { k.sensor = 'warten'; horche(); } else k.sensor = 'verweigert';
      neu();
    }).catch(() => { k.sensor = 'verweigert'; neu(); });
  } else if (was === 'gebet-wahl') {
    k.gebetOffen = !k.gebetOffen;
    neu();
  } else if (was === 'weise') {
    if (WEISEN[b.dataset.wert]) k.gebet.weise = b.dataset.wert;
    schreiben('gebet', k.gebet);
    neu();
  } else if (was === 'asr') {
    k.gebet.hanafi = b.dataset.wert === 'hanafi';
    schreiben('gebet', k.gebet);
    neu();
  } else if (was === 'wahl') {
    k.ortWahl = !k.ortWahl;
    neu();
  } else if (was === 'ort') {
    const [name, lat, lon] = ORTE[Number(b.dataset.nr)];
    setzeOrt({ lat, lon, name });
  } else if (was === 'gps') {
    if (!navigator.geolocation) { k.ortStatus = 'Dieses Gerät gibt keinen Standort heraus. Wähl den Ort selbst.'; k.ortWahl = true; neu(); return; }
    k.ortStatus = 'sucht';
    neu();
    navigator.geolocation.getCurrentPosition(
      (p) => setzeOrt({ lat: p.coords.latitude, lon: p.coords.longitude, name: '' }),
      (f) => {
        k.ortStatus = f.code === 1 ? 'Der Standort wurde nicht freigegeben. Wähl den Ort selbst oder erlaub den Zugriff in den Einstellungen.'
          : 'Kein Standort gefunden. Geh ins Freie und versuch es nochmals, oder wähl den Ort selbst.';
        k.ortWahl = true;
        neu();
      },
      { enableHighAccuracy: false, timeout: 60000, maximumAge: 3600000 },
    );
  }
});

document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-kompass-form]');
  if (!f) return;
  e.preventDefault();
  const zahl = (s) => Number(String(s).trim().replace(',', '.'));
  const lat = zahl(f.lat.value);
  const lon = zahl(f.lon.value);
  if (!f.lat.value.trim() || !f.lon.value.trim() || !Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    k.ortStatus = 'Das sind keine gültigen Zahlen. Breite zwischen -90 und 90, Länge zwischen -180 und 180.';
    neu();
    return;
  }
  setzeOrt({ lat, lon, name: '' });
});
