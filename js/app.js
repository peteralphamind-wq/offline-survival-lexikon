import { GRUPPEN, KATEGORIEN, ARTIKEL, BILDER, NOTFALL, NOTRUF } from './data.js';
import { icon } from './icons.js';

const view = document.getElementById('view');
const tabs = document.getElementById('tabs');

/* ---------- Speicher (nur auf dem Gerät) ---------- */

function lesen(key, ersatz) {
  try {
    const v = localStorage.getItem('osl.' + key);
    return v ? JSON.parse(v) : ersatz;
  } catch (_) {
    return ersatz;
  }
}
function schreiben(key, wert) {
  try { localStorage.setItem('osl.' + key, JSON.stringify(wert)); } catch (_) { /* privater Modus: läuft trotzdem */ }
}

const zustand = {
  gemerkt: lesen('gemerkt', []),
  zuletzt: lesen('zuletzt', null),
  einstellungen: { thema: 'auto', schrift: 'normal', ...lesen('einstellungen', {}) },
  suche: '',
  offlineBereit: false,
  installFrage: null,
  scroll: {},
};

/* ---------- Helfer ---------- */

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const katVon = (id) => KATEGORIEN.find((k) => k.id === id);
const farbe = (k) => `--c:var(--${k.gruppe})`;
const anzahl = (n) => (n === 1 ? '1 Thema' : `${n} Themen`);
const hatArtikel = (kat, thema) => Boolean(ARTIKEL[`${kat.id}/${thema.slug}`]);
const leerBild = (name) => `<span class="wappen">${icon(name)}</span>`;
const flach = (s) => s.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '');
const istInstalliert = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function themaVon(key) {
  const [katId, slug] = key.split('/');
  const kat = katVon(katId);
  const thema = kat && kat.themen.find((t) => t.slug === slug);
  return thema ? { kat, thema } : null;
}

function leiste(zurueck, wo, extra = '') {
  return `<header class="bar">
    <a class="iconbtn" href="${zurueck}" aria-label="Zurück">${icon('zurueck')}</a>
    <div class="wo">${wo}</div>${extra}
  </header>`;
}

function themaZeile(kat, thema, { nr, mitKat } = {}) {
  const key = `${kat.id}/${thema.slug}`;
  const da = hatArtikel(kat, thema);
  return `<li><a class="zeile ${da ? '' : 'offen'}" href="#/k/${key}" style="${farbe(kat)}">
    ${nr ? `<span class="zahl">${nr}</span>` : `<span class="wappen">${icon(kat.icon)}</span>`}
    <span class="txt"><b>${esc(thema.name)}</b>${mitKat ? `<small>${esc(kat.titel)}</small>` : ''}</span>
    ${zustand.gemerkt.includes(key) ? icon('merken', 'gemerkt') : ''}${da ? '' : '<span class="folgt">folgt<span class="sr">: Text noch nicht geschrieben</span></span>'}${icon('weiter', 'pfeil')}
  </a></li>`;
}

/* ---------- Ansichten ---------- */

function start() {
  const z = zustand.zuletzt && themaVon(zustand.zuletzt);
  return `
  <header class="hero">
    <div>
      <h1>Survival-Lexikon</h1>
      <p class="status ${zustand.offlineBereit ? 'ok' : ''}" id="status">${zustand.offlineBereit ? 'Offline bereit' : 'Läuft auf deinem Gerät'}</p>
    </div>
    <a class="iconbtn" href="#/einstellungen" aria-label="Einstellungen">${icon('zahnrad')}</a>
  </header>

  <a class="suchknopf" href="#/suche">${icon('suche')}<span>Was suchst du?</span></a>

  <a class="alarm" href="#/notfall">
    <span class="zeichen">${icon('notfall')}</span>
    <div><b>Notfall</b><span>Die wichtigsten Handgriffe, sofort</span></div>
    ${icon('weiter', 'pfeil')}
  </a>

  ${z ? `<a class="weiter" href="#/k/${zustand.zuletzt}">
    <span class="wappen" style="${farbe(z.kat)}">${icon(z.kat.icon)}</span>
    <div><small>Weiterlesen</small><b>${esc(z.thema.name)}</b></div>
    ${icon('weiter', 'pfeil')}
  </a>` : ''}

  ${GRUPPEN.map((g) => `
  <section class="gruppe" style="--c:var(--${g.id})">
    <h2>${esc(g.name)}</h2>
    <p>${esc(g.text)}</p>
    <div class="kacheln">
      ${KATEGORIEN.filter((k) => k.gruppe === g.id).map((k) => `
      <a class="kachel" href="#/k/${k.id}" style="${farbe(k)}">
        <span class="nr">${k.nr}</span>
        <span class="wappen">${icon(k.icon)}</span>
        <span class="name"><b>${esc(k.name)}</b><small>${anzahl(k.themen.length)}</small></span>
      </a>`).join('')}
    </div>
  </section>`).join('')}

  <p class="fuss">Kein Konto. Kein Netz nötig.<br>Alles bleibt auf deinem Gerät.</p>`;
}

function kategorie(kat) {
  const alle = kat.themen.length;
  const da = kat.themen.filter((t) => hatArtikel(kat, t)).length;
  // Solange noch Texte fehlen, zeigt ein schmaler Balken den Stand. Ist alles da, verschwindet er.
  const stand = da === alle ? '' : `<p class="stand" style="--p:${Math.round((da / alle) * 100)}%"><i></i><span>${da === 0 ? 'Die Texte folgen noch' : `${da} von ${alle} geschrieben`}</span></p>`;
  return `
  ${leiste('#/', 'Lexikon')}
  <div class="kopf" style="${farbe(kat)}">
    <div class="marke"><span class="wappen">${icon(kat.icon)}</span>Kapitel ${kat.nr}</div>
    <h1>${esc(kat.titel)}</h1>
    <p class="sub">${anzahl(alle)}</p>
    ${stand}
  </div>
  ${kat.hinweis ? `<div class="notiz">${icon('lampe')}<p>${esc(kat.hinweis)}</p></div>` : ''}
  <ul class="liste">
    ${kat.themen.map((t, i) => themaZeile(kat, t, { nr: String(i + 1).padStart(2, '0') })).join('')}
  </ul>`;
}

const schritte = (liste) => `<ol class="schritte">${liste.map((s) => `<li><span>${esc(s)}</span></li>`).join('')}</ol>`;

// Kurzes Stichwort vor einem Doppelpunkt («Faustregel: …») fett setzen: so lassen sich lange Listen überfliegen.
function punkt(text) {
  const m = /^([^:.!?]{2,60}):\s/.exec(text);
  return m ? `<b>${esc(m[1])}:</b> ${esc(text.slice(m[0].length))}` : esc(text);
}
const punkte = (liste) => `<ul class="punkte">${liste.map((p) => `<li>${punkt(p)}</li>`).join('')}</ul>`;

function tabelle(t) {
  // data-kopf: auf schmalen Bildschirmen wird jede Zeile zu einem Block mit beschrifteten Werten (siehe app.css).
  // Das gilt für 4 Spalten immer, für 3 Spalten, wenn lange Zellen drinstehen.
  const n = t.kopf.length;
  const laengste = Math.max(0, ...t.zeilen.flat().map((z) => String(z).length));
  const stapel = n >= 4 || (n === 3 && laengste > 28);
  return `<div class="tabelle t${n} ${stapel ? 'stapel' : ''}"><table><thead><tr>${t.kopf.map((z) => `<th scope="col">${esc(z)}</th>`).join('')}</tr></thead>
    <tbody>${t.zeilen.map((r) => `<tr>${r.map((z, i) => `<td data-kopf="${esc(t.kopf[i] || '')}">${esc(z)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

const fotoQuelle = (b) => `Foto: ${esc(b.autor)}, ${esc(b.lizenz)}, Wikimedia Commons`;
const bild = (b) => b.foto
  ? `<figure class="bild foto"><img src="${esc(b.foto)}" alt="${esc(b.alt)}" loading="lazy" decoding="async"><figcaption>${esc(b.titel)}<small>${fotoQuelle(b)}</small></figcaption></figure>`
  : `<figure class="bild">${b.svg.replace('<svg ', `<svg role="img" aria-label="${esc(b.alt)}" `)}<figcaption>${esc(b.titel)}</figcaption></figure>`;

function abschnitt(ab, bilder = []) {
  let h = `<h2 class="titel">${esc(ab.titel)}</h2>`;
  if (ab.text) h += `<p class="text">${esc(ab.text)}</p>`;
  if (ab.punkte) h += punkte(ab.punkte);
  if (ab.schritte) h += schritte(ab.schritte);
  if (ab.tabelle) h += tabelle(ab.tabelle);
  for (const b of bilder) h += bild(b);
  return h;
}

function artikel(kat, thema) {
  const key = `${kat.id}/${thema.slug}`;
  const a = ARTIKEL[key];
  const i = kat.themen.indexOf(thema);
  const davor = kat.themen[i - 1];
  const danach = kat.themen[i + 1];
  const an = zustand.gemerkt.includes(key);

  const merkKnopf = `<button class="iconbtn ${an ? 'an' : ''}" data-merken="${key}" aria-pressed="${an}" aria-label="${an ? 'Aus Merkliste entfernen' : 'Merken'}">${icon('merken')}</button>`;

  let inhalt = '';
  if (a) {
    inhalt += `<p class="kurz">${esc(a.kurz)}</p>`;
    if (a.brauchst) inhalt += `<h2 class="label">Das brauchst du</h2><ul class="chips">${a.brauchst.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`;
    if (a.schritte) inhalt += `<h2 class="titel">Schritt für Schritt</h2>${schritte(a.schritte)}`;
    // Zeichnungen stehen beim Abschnitt mit passendem Titel, «Schritt für Schritt» bei den Schritten, alle übrigen am Schluss.
    const bilder = BILDER.filter((b) => b.wo === key);
    const titel = (a.abschnitte || []).map((ab) => ab.titel);
    if (a.schritte) inhalt += bilder.filter((b) => b.nach === 'Schritt für Schritt').map(bild).join('');
    for (const ab of a.abschnitte || []) inhalt += abschnitt(ab, bilder.filter((b) => b.nach === ab.titel));
    const rest = bilder.filter((b) => !titel.includes(b.nach) && !(a.schritte && b.nach === 'Schritt für Schritt'));
    if (rest.length) inhalt += `<h2 class="titel">Zeichnungen</h2>${rest.map(bild).join('')}`;
    if (a.achtung) inhalt += `<aside class="hinweis achtung"><h2>${icon('notfall')}Achtung</h2><ul>${a.achtung.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></aside>`;
    if (a.tipp) inhalt += `<aside class="hinweis tipp"><h2>${icon('lampe')}Tipp</h2><p>${esc(a.tipp)}</p></aside>`;
  } else {
    if (thema.punkte) inhalt += `<h2 class="label">Darum geht es</h2>${punkte(thema.punkte)}`;
    inhalt += `<div class="leer">${leerBild('stift')}<b>Dieser Eintrag wird noch geschrieben</b>
      <p>Der Platz ist reserviert. Sobald der Text da ist, findest du ihn genau hier, auch ohne Netz.</p></div>`;
  }

  return `
  ${leiste(`#/k/${kat.id}`, `<b>${esc(kat.name)}</b>`, merkKnopf)}
  <article class="artikel" style="${farbe(kat)}">
    <div class="kopf">
      <p class="spur">${icon(kat.icon)}Kapitel ${kat.nr} <span>· Thema ${i + 1} von ${kat.themen.length}</span></p>
      <h1>${esc(thema.name)}</h1>
    </div>
    ${inhalt}
  </article>
  <nav class="blaettern" aria-label="Weitere Themen">
    ${davor ? `<a href="#/k/${kat.id}/${davor.slug}">${icon('zurueck')}<span><small>Zurück</small><b>${esc(davor.name)}</b></span></a>` : ''}
    ${danach ? `<a class="vor" href="#/k/${kat.id}/${danach.slug}"><span><small>Weiter</small><b>${esc(danach.name)}</b></span>${icon('weiter')}</a>` : ''}
  </nav>
  <a class="zum-kapitel" href="#/k/${kat.id}" style="${farbe(kat)}">${icon(kat.icon)}Alle Themen in «${esc(kat.name)}»</a>`;
}

const SUCH_INDEX = KATEGORIEN.flatMap((kat) =>
  kat.themen.map((thema) => {
    const a = ARTIKEL[`${kat.id}/${thema.slug}`];
    const text = a ? [a.kurz, ...(a.schritte || []), ...(a.achtung || []), a.tipp || '', ...(a.brauchst || []),
      ...(a.abschnitte || []).flatMap((ab) => [ab.titel, ab.text || '', ...(ab.punkte || []), ...(ab.schritte || []), ...(ab.tabelle ? ab.tabelle.zeilen.flat() : [])])].join(' ') : '';
    return {
      kat, thema,
      titel: flach(thema.name),
      rest: flach([kat.titel, kat.name, ...(thema.punkte || []), text].join(' ')),
    };
  })
);

function treffer(frage) {
  const worte = flach(frage).split(/\s+/).filter(Boolean);
  if (!worte.length) return [];
  return SUCH_INDEX
    .map((e) => {
      let punkte = 0;
      for (const w of worte) {
        if (e.titel.startsWith(w)) punkte += 5;
        else if (e.titel.includes(w)) punkte += 3;
        else if (e.rest.includes(w)) punkte += 1;
        else return null;
      }
      return { ...e, punkte };
    })
    .filter(Boolean)
    .sort((a, b) => b.punkte - a.punkte)
    .slice(0, 40);
}

function suchErgebnis() {
  const q = zustand.suche.trim();
  if (!q) {
    return `<h2 class="label">Oft gebraucht</h2>
    <div class="vorschlaege">${['Wasser', 'Feuer', 'Wunden', 'Winter', 'Signale', 'Pilze'].map((w) => `<button data-vorschlag="${w}">${w}</button>`).join('')}</div>`;
  }
  const liste = treffer(q);
  if (!liste.length) {
    return `<div class="leer">${leerBild('suche')}<b>Nichts gefunden für «${esc(q)}»</b>
      <p>Probier ein kürzeres Wort, zum Beispiel nur «Feuer» statt «Feuer machen».</p></div>`;
  }
  return `<h2 class="label">${liste.length === 1 ? '1 Treffer' : liste.length + ' Treffer'}</h2>
  <ul class="liste">${liste.map((e) => themaZeile(e.kat, e.thema, { mitKat: true })).join('')}</ul>`;
}

function suche() {
  return `
  <div class="kopf oben"><h1>Suche</h1></div>
  <div class="suchfeld">
    ${icon('suche')}
    <input id="q" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false"
      placeholder="Stichwort eingeben" aria-label="Im Lexikon suchen" value="${esc(zustand.suche)}">
    <button id="q-leer" aria-label="Eingabe löschen" ${zustand.suche ? '' : 'hidden'}>${icon('x')}</button>
  </div>
  <div id="ergebnis" aria-live="polite">${suchErgebnis()}</div>`;
}

function gemerkt() {
  const liste = zustand.gemerkt.map(themaVon).filter(Boolean);
  return `
  <div class="kopf oben">
    <h1>Gemerkt</h1>
    <p class="sub">${liste.length ? 'Deine Einträge, mit einem Griff zur Hand.' : 'Hier landet, was du schnell wiederfinden willst.'}</p>
  </div>
  ${liste.length
    ? `<ul class="liste">${liste.map((e) => themaZeile(e.kat, e.thema, { mitKat: true })).join('')}</ul>`
    : `<div class="leer">${leerBild('merken')}<b>Noch nichts gemerkt</b>
        <p>Tipp in einem Eintrag oben rechts auf das Lesezeichen. Dann liegt er hier bereit.</p>
        <a class="knopf leise" href="#/">${icon('buch')}Im Lexikon stöbern</a></div>`}`;
}

function notfall() {
  return `
  <div class="kopf oben">
    <h1>Notfall</h1>
    <p class="sub">Erst durchatmen. Dann einen Schritt nach dem anderen. Niemand kommt, aber du kannst mehr, als du denkst.</p>
  </div>
  <h2 class="label">Du bist die Hilfe: das Wichtigste zuerst</h2>
  <ul class="liste">
    ${NOTFALL.map((n, i) => {
      const e = themaVon(`${n.kat}/${n.slug}`);
      return `<li><a class="zeile rot" href="#/k/${n.kat}/${n.slug}" aria-label="${i + 1}. ${esc(n.label)}">
        <span class="zahl">${i + 1}</span>
        <span class="txt"><b>${esc(n.label)}</b><small>${esc(e.kat.titel)}</small></span>
        ${icon('weiter', 'pfeil')}
      </a></li>`;
    }).join('')}
  </ul>
  <h2 class="label">Falls es noch einen Rettungsdienst gibt</h2>
  <div class="notrufe">
    ${NOTRUF.map((n) => `<a href="tel:${n.nr}" aria-label="${n.name} anrufen, ${n.nr}">${icon('telefon')}<b>${n.nr}</b><small>${n.name}</small></a>`).join('')}
  </div>
    <p class="notrufhinweis">Nur mit SIM-Karte und Empfang. In der Zeit, für die dieses Lexikon gedacht ist, antwortet dort niemand mehr: Dann zählt, was du und deine Leute selbst können.</p>`;
}

function wahl(name, optionen) {
  const aktuell = zustand.einstellungen[name];
  return `<div class="wahl" role="group" aria-label="${name === 'thema' ? 'Darstellung' : 'Schriftgrösse'}">${optionen.map(([wert, text]) =>
    `<button data-setze="${name}" data-wert="${wert}" aria-pressed="${aktuell === wert}">${text}</button>`).join('')}</div>`;
}

function einstellungen() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let installieren;
  if (istInstalliert()) {
    installieren = `<p class="mit-icon">${icon('haken')}<span>Das Lexikon ist auf deinem Gerät installiert.</span></p>`;
  } else if (zustand.installFrage) {
    installieren = `<p>Leg dir das Lexikon wie eine App auf den Startbildschirm. Danach brauchst du kein Netz mehr.</p>
      <button class="knopf" data-installieren>${icon('download')}Auf dem Handy installieren</button>`;
  } else if (ios) {
    installieren = `<p>Tipp in Safari unten auf <b>Teilen</b> und dann auf <b>Zum Home-Bildschirm</b>.</p>
      <p class="klein">Danach startet das Lexikon wie jede andere App, auch ohne Netz.</p>`;
  } else {
    installieren = `<p>Öffne das Menü deines Browsers und wähle <b>App installieren</b> oder <b>Zum Startbildschirm hinzufügen</b>.</p>
      <p class="klein">Danach startet das Lexikon wie jede andere App, auch ohne Netz.</p>`;
  }
  return `
  ${leiste('#/', 'Lexikon')}
  <div class="kopf"><h1>Einstellungen</h1></div>

  <h2 class="label">Darstellung</h2>
  ${wahl('thema', [['auto', 'Automatisch'], ['dark', 'Dunkel'], ['light', 'Hell']])}
  <p class="hilfe">Dunkel schont den Akku. Hell liest sich besser in der Sonne.</p>

  <h2 class="label">Schriftgrösse</h2>
  ${wahl('schrift', [['normal', 'Normal'], ['gross', 'Gross'], ['sehr-gross', 'Sehr gross']])}

  <h2 class="label">Auf dem Handy behalten</h2>
  <div class="karte">${installieren}</div>

  <h2 class="label">Bilder</h2>
  <div class="karte"><p>Zeichnungen und Fotos liegen auf deinem Gerät.</p><a class="knopf" href="#/quellen">Bildquellen und Lizenzen</a></div>

  <h2 class="label">Offline</h2>
  <div class="karte">
    <p class="status ${zustand.offlineBereit ? 'ok' : ''}">${zustand.offlineBereit ? 'Alles ist auf deinem Gerät gespeichert.' : 'Wird beim ersten Öffnen mit Netz gespeichert.'}</p>
    <p class="klein">Kein Konto, kein Login, keine Auswertung. Was du dir merkst, bleibt auf diesem Gerät.</p>
  </div>`;
}

function nichtGefunden() {
  return `${leiste('#/', 'Lexikon')}
  <div class="leer">${leerBild('orientierung')}<b>Hier ist nichts</b><p>Diese Seite gibt es nicht.</p>
    <a class="knopf leise" href="#/">${icon('buch')}Zurück zum Lexikon</a></div>`;
}

/* ---------- Leiste unten ---------- */

const TABS = [
  ['#/', 'Lexikon', 'buch'],
  ['#/suche', 'Suche', 'suche'],
  ['#/gemerkt', 'Gemerkt', 'merken'],
  ['#/notfall', 'Notfall', 'notfall'],
];

function zeichneTabs(aktiv) {
  tabs.innerHTML = `<ul>${TABS.map(([href, text, ic]) =>
    `<li><a href="${href}" class="${ic === 'notfall' ? 'rot' : ''}" ${href === aktiv ? 'aria-current="page"' : ''}><span class="fleck">${icon(ic)}</span><span>${text}</span></a></li>`).join('')}</ul>`;
}

/* ---------- Wegweiser ---------- */

let letzterPfad = null;

function route() {
  const pfad = location.hash.replace(/^#/, '') || '/';
  const teile = pfad.split('/').filter(Boolean).map(decodeURIComponent);
  let html;
  let tab = '#/';
  let titel = 'Survival-Lexikon';

  if (!teile.length) {
    html = start();
  } else if (teile[0] === 'k' && teile.length === 2 && katVon(teile[1])) {
    const kat = katVon(teile[1]);
    html = kategorie(kat);
    titel = kat.titel;
  } else if (teile[0] === 'k' && teile.length === 3 && themaVon(`${teile[1]}/${teile[2]}`)) {
    const { kat, thema } = themaVon(`${teile[1]}/${teile[2]}`);
    html = artikel(kat, thema);
    titel = thema.name;
    zustand.zuletzt = `${kat.id}/${thema.slug}`;
    schreiben('zuletzt', zustand.zuletzt);
  } else if (pfad === '/suche') {
    html = suche(); tab = '#/suche'; titel = 'Suche';
  } else if (pfad === '/gemerkt') {
    html = gemerkt(); tab = '#/gemerkt'; titel = 'Gemerkt';
  } else if (pfad === '/notfall') {
    html = notfall(); tab = '#/notfall'; titel = 'Notfall';
  } else if (pfad === '/einstellungen') {
    html = einstellungen(); titel = 'Einstellungen';
  } else if (pfad === '/quellen') {
    const fotos = BILDER.filter((b) => b.foto);
    html = `${leiste('#/einstellungen', 'Einstellungen')}<div class="kopf"><h1>Bildquellen</h1>
      <p class="sub">Die Zeichnungen sind für dieses Lexikon entstanden. Die ${fotos.length} Fotos stammen von Wikimedia Commons und stehen unter freien Lizenzen.</p></div>
      <ul class="quellen">${fotos.map((b) => `<li><b>${esc(b.alt)}</b><br>${esc(b.autor)} · ${esc(b.lizenz)}<br><span>${esc(b.quelle)}</span></li>`).join('')}</ul>`;
    titel = 'Bildquellen';
  } else if (pfad === '/bilder') {
    // Übersicht aller Zeichnungen zum Durchsehen; in der App nicht verlinkt.
    html = `${leiste('#/', 'Lexikon')}<div class="kopf"><h1>Zeichnungen</h1><p class="sub">${BILDER.length} Stück</p></div>` +
      BILDER.map((b) => `<p class="notrufhinweis"><a href="#/k/${b.wo}">${esc(b.wo)}</a>${b.nach ? ' › ' + esc(b.nach) : ''}</p>${bild(b)}`).join('');
    titel = 'Zeichnungen';
  } else {
    html = nichtGefunden();
  }

  // Scrollposition merken; beim Zurückgehen in die Übersicht wieder dort landen.
  if (letzterPfad !== null) zustand.scroll[letzterPfad] = window.scrollY;
  const zurueck = letzterPfad !== null && letzterPfad !== pfad && letzterPfad.startsWith(pfad === '/' ? '/k' : pfad + '/');
  const gleich = letzterPfad === pfad;
  const y = gleich ? window.scrollY : zurueck ? zustand.scroll[pfad] || 0 : 0;

  view.innerHTML = `<div class="${gleich ? '' : 'page'}">${html}</div>`;
  zeichneTabs(tab);
  document.title = titel === 'Survival-Lexikon' ? titel : `${titel} · Survival-Lexikon`;
  window.scrollTo(0, y);
  beimScrollen();
  letzterPfad = pfad;

  if (pfad === '/suche' && !gleich) {
    const q = document.getElementById('q');
    if (q && !zustand.suche) q.focus({ preventScroll: true });
  }
}

/* ---------- Bedienung ---------- */

function wendeEinstellungenAn() {
  const { thema, schrift } = zustand.einstellungen;
  const root = document.documentElement;
  if (thema === 'auto') delete root.dataset.theme; else root.dataset.theme = thema;
  if (schrift === 'normal') delete root.dataset.size; else root.dataset.size = schrift;
  const hell = thema === 'light' || (thema === 'auto' && window.matchMedia('(prefers-color-scheme: light)').matches);
  document.querySelector('meta[name="theme-color"]').content = hell ? '#f3f0e6' : '#12140f';
}

document.addEventListener('click', (e) => {
  const merk = e.target.closest('[data-merken]');
  if (merk) {
    const key = merk.dataset.merken;
    zustand.gemerkt = zustand.gemerkt.includes(key) ? zustand.gemerkt.filter((k) => k !== key) : [key, ...zustand.gemerkt];
    schreiben('gemerkt', zustand.gemerkt);
    route();
    return;
  }
  const setze = e.target.closest('[data-setze]');
  if (setze) {
    zustand.einstellungen[setze.dataset.setze] = setze.dataset.wert;
    schreiben('einstellungen', zustand.einstellungen);
    wendeEinstellungenAn();
    route();
    return;
  }
  const vorschlag = e.target.closest('[data-vorschlag]');
  if (vorschlag) {
    zustand.suche = vorschlag.dataset.vorschlag;
    route();
    return;
  }
  if (e.target.closest('#q-leer')) {
    zustand.suche = '';
    route();
    document.getElementById('q').focus();
    return;
  }
  if (e.target.closest('[data-installieren]') && zustand.installFrage) {
    zustand.installFrage.prompt();
    zustand.installFrage.userChoice.finally(() => { zustand.installFrage = null; route(); });
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id !== 'q') return;
  zustand.suche = e.target.value;
  document.getElementById('ergebnis').innerHTML = suchErgebnis();
  document.getElementById('q-leer').hidden = !zustand.suche;
});

document.addEventListener('keydown', (e) => {
  if (e.target.id === 'q' && e.key === 'Enter') e.target.blur();
});

window.addEventListener('hashchange', route);

// Feine Linie unter der Kopfleiste, sobald Inhalt darunter durchläuft.
const beimScrollen = () => document.documentElement.classList.toggle('gescrollt', window.scrollY > 4);
window.addEventListener('scroll', beimScrollen, { passive: true });
window.matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', wendeEinstellungenAn);

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  zustand.installFrage = e;
  if (location.hash === '#/einstellungen') route();
});
window.addEventListener('appinstalled', () => { zustand.installFrage = null; route(); });

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.ready.then(() => {
    zustand.offlineBereit = true;
    if (letzterPfad !== '/suche') route();
  });
}

wendeEinstellungenAn();
route();
