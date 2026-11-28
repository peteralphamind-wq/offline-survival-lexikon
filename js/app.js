import { GRUPPEN, KATEGORIEN, ARTIKEL, NOTFALL, NOTRUF } from './data.js';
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
  const art = ARTIKEL[key];
  return `<li><a class="zeile" href="#/k/${key}">
    ${nr ? `<span class="zahl">${nr}</span>` : `<span class="wappen" style="${farbe(kat)}">${icon(kat.icon)}</span>`}
    <span class="txt"><b>${esc(thema.name)} ${art && art.beispiel ? '<span class="pille">Beispiel</span>' : ''}</b>${mitKat ? `<small>${esc(kat.titel)}</small>` : ''}</span>
    ${zustand.gemerkt.includes(key) ? icon('merken', 'gemerkt') : ''}${icon('weiter', 'pfeil')}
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
    ${icon('notfall')}
    <div><b>Notfall</b><span>Die wichtigsten Handgriffe, sofort</span></div>
    ${icon('weiter', 'pfeil')}
  </a>

  ${z ? `<a class="weiter" href="#/k/${zustand.zuletzt}">
    <span class="wappen" style="${farbe(z.kat)}">${icon(z.kat.icon)}</span>
    <div><small>Weiterlesen</small><b>${esc(z.thema.name)}</b></div>
    ${icon('weiter')}
  </a>` : ''}

  ${GRUPPEN.map((g) => `
  <section class="gruppe">
    <h2>${esc(g.name)}</h2>
    <p>${esc(g.text)}</p>
    <div class="kacheln">
      ${KATEGORIEN.filter((k) => k.gruppe === g.id).map((k) => `
      <a class="kachel" href="#/k/${k.id}" style="${farbe(k)}">
        <span class="nr">${k.nr}</span>
        <span class="wappen">${icon(k.icon)}</span>
        <span><b>${esc(k.name)}</b><small>${anzahl(k.themen.length)}</small></span>
      </a>`).join('')}
    </div>
  </section>`).join('')}

  <p class="fuss">Kein Konto. Kein Netz nötig.<br>Alles bleibt auf deinem Gerät.</p>`;
}

function kategorie(kat) {
  return `
  ${leiste('#/', 'Lexikon')}
  <div class="kopf" style="${farbe(kat)}">
    <div class="marke"><span class="wappen">${icon(kat.icon)}</span>Kapitel ${kat.nr}</div>
    <h1>${esc(kat.titel)}</h1>
    <p class="sub">${anzahl(kat.themen.length)}</p>
  </div>
  ${kat.hinweis ? `<div class="notiz">${icon('lampe')}<p>${esc(kat.hinweis)}</p></div>` : ''}
  <ul class="liste">
    ${kat.themen.map((t, i) => themaZeile(kat, t, { nr: String(i + 1).padStart(2, '0') })).join('')}
  </ul>`;
}

const schritte = (liste) => `<ol class="schritte">${liste.map((s) => `<li><span>${esc(s)}</span></li>`).join('')}</ol>`;

function abschnitt(ab) {
  let h = `<h2 class="label">${esc(ab.titel)}</h2>`;
  if (ab.text) h += `<p class="text">${esc(ab.text)}</p>`;
  if (ab.punkte) h += `<ul class="punkte">${ab.punkte.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;
  if (ab.schritte) h += schritte(ab.schritte);
  if (ab.tabelle) {
    h += `<div class="tabelle"><table><thead><tr>${ab.tabelle.kopf.map((z) => `<th>${esc(z)}</th>`).join('')}</tr></thead>
      <tbody>${ab.tabelle.zeilen.map((r) => `<tr>${r.map((z) => `<td>${esc(z)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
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
    if (a.schritte) inhalt += `<h2 class="label">Schritt für Schritt</h2>${schritte(a.schritte)}`;
    for (const ab of a.abschnitte || []) inhalt += abschnitt(ab);
    if (a.achtung) inhalt += `<h2 class="label">Achtung</h2><div class="achtung">${icon('notfall')}<ul>${a.achtung.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
    if (a.tipp) inhalt += `<h2 class="label">Tipp</h2><div class="notiz">${icon('lampe')}<p>${esc(a.tipp)}</p></div>`;
  } else {
    if (thema.punkte) inhalt += `<h2 class="label">Darum geht es</h2><ul class="punkte">${thema.punkte.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;
    inhalt += `<div class="leer">${icon('stift')}<b>Dieser Eintrag wird noch geschrieben</b>
      <p>Der Platz ist reserviert. Sobald der Text da ist, findest du ihn genau hier, auch ohne Netz.</p></div>`;
  }

  return `
  ${leiste(`#/k/${kat.id}`, `<b>${esc(kat.name)}</b>`, merkKnopf)}
  <article style="${farbe(kat)}">
    <div class="kopf">
      <h1>${esc(thema.name)}</h1>
      ${a && a.beispiel ? '<p class="sub"><span class="pille">Beispiel</span> So sieht ein fertiger Eintrag aus.</p>' : ''}
    </div>
    ${inhalt}
  </article>
  <nav class="blaettern" aria-label="Weitere Themen">
    ${davor ? `<a href="#/k/${kat.id}/${davor.slug}"><small>Zurück</small><b>${esc(davor.name)}</b></a>` : ''}
    ${danach ? `<a class="vor" href="#/k/${kat.id}/${danach.slug}"><small>Weiter</small><b>${esc(danach.name)}</b></a>` : ''}
  </nav>`;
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
    return `<div class="leer">${icon('suche')}<b>Nichts gefunden für «${esc(q)}»</b>
      <p>Probier ein kürzeres Wort, zum Beispiel nur «Feuer» statt «Feuer machen».</p></div>`;
  }
  return `<h2 class="label">${liste.length === 1 ? '1 Treffer' : liste.length + ' Treffer'}</h2>
  <ul class="liste">${liste.map((e) => themaZeile(e.kat, e.thema, { mitKat: true })).join('')}</ul>`;
}

function suche() {
  return `
  <div class="kopf" style="padding-top:calc(env(safe-area-inset-top) + 22px)"><h1>Suche</h1></div>
  <div class="suchfeld" style="margin-top:12px">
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
  <div class="kopf" style="padding-top:calc(env(safe-area-inset-top) + 22px)">
    <h1>Gemerkt</h1>
    <p class="sub">${liste.length ? 'Deine Einträge, mit einem Griff zur Hand.' : 'Hier landet, was du schnell wiederfinden willst.'}</p>
  </div>
  ${liste.length
    ? `<ul class="liste">${liste.map((e) => themaZeile(e.kat, e.thema, { mitKat: true })).join('')}</ul>`
    : `<div class="leer">${icon('merken')}<b>Noch nichts gemerkt</b>
        <p>Tipp in einem Eintrag oben rechts auf das Lesezeichen. Dann liegt er hier bereit.</p></div>`}`;
}

function notfall() {
  return `
  <div class="kopf" style="padding-top:calc(env(safe-area-inset-top) + 22px)">
    <h1>Notfall</h1>
    <p class="sub">Erst durchatmen. Dann einen Schritt nach dem anderen.</p>
  </div>
  <h2 class="label">Wenn du Netz hast: anrufen</h2>
  <div class="notrufe">
    ${NOTRUF.map((n) => `<a href="tel:${n.nr}" aria-label="${n.name} anrufen, ${n.nr}"><b>${n.nr}</b><small>${n.name}</small></a>`).join('')}
  </div>
  <h2 class="label">Ohne Netz: selber handeln</h2>
  <ul class="liste">
    ${NOTFALL.map((n, i) => {
      const e = themaVon(`${n.kat}/${n.slug}`);
      return `<li><a class="zeile rot" href="#/k/${n.kat}/${n.slug}">
        <span class="zahl">${i + 1}</span>
        <span class="txt"><b>${esc(n.label)}</b><small>${esc(e.kat.titel)}</small></span>
        ${icon('weiter', 'pfeil')}
      </a></li>`;
    }).join('')}
  </ul>`;
}

function wahl(name, optionen) {
  const aktuell = zustand.einstellungen[name];
  return `<div class="wahl" role="group">${optionen.map(([wert, text]) =>
    `<button data-setze="${name}" data-wert="${wert}" aria-pressed="${aktuell === wert}">${text}</button>`).join('')}</div>`;
}

function einstellungen() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let installieren;
  if (istInstalliert()) {
    installieren = `<p>${icon('haken')} Das Lexikon ist auf deinem Gerät installiert.</p>`;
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
  <p class="fuss" style="margin-top:10px;text-align:left">Dunkel schont den Akku. Hell liest sich besser in der Sonne.</p>

  <h2 class="label">Schriftgrösse</h2>
  ${wahl('schrift', [['normal', 'Normal'], ['gross', 'Gross'], ['sehr-gross', 'Sehr gross']])}

  <h2 class="label">Auf dem Handy behalten</h2>
  <div class="karte">${installieren}</div>

  <h2 class="label">Offline</h2>
  <div class="karte">
    <p class="status ${zustand.offlineBereit ? 'ok' : ''}">${zustand.offlineBereit ? 'Alles ist auf deinem Gerät gespeichert.' : 'Wird beim ersten Öffnen mit Netz gespeichert.'}</p>
    <p class="klein">Kein Konto, kein Login, keine Auswertung. Was du dir merkst, bleibt auf diesem Gerät.</p>
  </div>`;
}

function nichtGefunden() {
  return `${leiste('#/', 'Lexikon')}
  <div class="leer">${icon('orientierung')}<b>Hier ist nichts</b><p>Diese Seite gibt es nicht. Geh zurück zum Lexikon.</p></div>`;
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
    `<li><a href="${href}" class="${ic === 'notfall' ? 'rot' : ''}" ${href === aktiv ? 'aria-current="page"' : ''}>${icon(ic)}<span>${text}</span></a></li>`).join('')}</ul>`;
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
