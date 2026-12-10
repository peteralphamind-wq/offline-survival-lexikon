import { kompassHtml, kompassAn, kompassAus } from './kompass.js';
import { GRUPPEN, KATEGORIEN, ARTIKEL, BILDER, NOTFALL, ERSTE_STUNDEN, TIER_IN_NOT, slug } from './data.js';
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

  <nav class="einstiege" aria-label="Wo anfangen">
    <a href="#/k/unterschlupf/die-ersten-24-stunden"><b>Wo fange ich an?</b><small>Die ersten 24 Stunden</small></a>
    <a href="#/k/kalender/was-wann-gesammelt-und-geerntet-wird"><b>Was kann ich jetzt essen?</b><small>Nach Jahreszeit</small></a>
    <a href="#/k/kalender/fruehling-sommer-herbst-winter"><b>Was ist jetzt zu tun?</b><small>Arbeit im Jahreslauf</small></a>
  </nav>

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
      ${KATEGORIEN.filter((k) => k.gruppe === g.id).sort((x, y) => (x.id === 'recht') - (y.id === 'recht')).map((k) => `
      <a class="kachel" href="#/k/${k.id}" style="${farbe(k)}">
        <span class="nr">${k.nr}</span>
        <span class="wappen">${icon(k.icon)}</span>
        <span class="name"><b>${esc(k.name)}</b><small>${anzahl(k.themen.length)}</small></span>
      </a>`).join('')}
    </div>
  </section>`).join('')}

  <p class="fuss">Kein Konto. Kein Netz nötig.<br>Alles bleibt auf deinem Gerät.<br><a class="verweis" href="#/k/energie/dieses-handy-am-leben-halten">Dieses Handy am Leben halten</a></p>`;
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

// Verweise: «Titel eines Themas» wird zum Link auf diesen Artikel.
const THEMA_NACH_NAME = new Map(KATEGORIEN.flatMap((k) => k.themen.map((t) => [t.name, `${k.id}/${t.slug}`])));
for (const k of KATEGORIEN) for (const n of [k.titel, k.name]) if (!THEMA_NACH_NAME.has(n)) THEMA_NACH_NAME.set(n, k.id);
function txt(s) {
  return esc(s).replace(/«([^«»]{2,70})»/g, (alles, name) => {
    const ziel = THEMA_NACH_NAME.get(name.replace(/&amp;/g, '&'));
    return ziel ? `<a class="verweis" href="#/k/${ziel}">«${name}»</a>` : alles;
  });
}
const anker = (titel) => 'ab-' + slug(titel);

const schritte = (liste) => `<ol class="schritte">${liste.map((s) => `<li><span>${txt(s)}</span></li>`).join('')}</ol>`;

// Kurzes Stichwort vor einem Doppelpunkt («Faustregel: …») fett setzen: so lassen sich lange Listen überfliegen.
function punkt(text) {
  const m = /^([^:.!?«»]{2,60}):\s/.exec(text);
  return m ? `<b>${esc(m[1])}:</b> ${txt(text.slice(m[0].length))}` : txt(text);
}
const punkte = (liste) => `<ul class="punkte">${liste.map((p) => `<li>${punkt(p)}</li>`).join('')}</ul>`;

function tabelle(t) {
  // data-kopf: auf schmalen Bildschirmen wird jede Zeile zu einem Block mit beschrifteten Werten (siehe app.css).
  // Das gilt für 4 Spalten immer, für 3 Spalten, wenn lange Zellen drinstehen.
  const n = t.kopf.length;
  const laengste = Math.max(0, ...t.zeilen.flat().map((z) => String(z).length));
  const stapel = n >= 4 || (n === 3 && laengste > 28);
  return `<div class="tabelle t${n} ${stapel ? 'stapel' : ''}"><table><thead><tr>${t.kopf.map((z) => `<th scope="col">${esc(z)}</th>`).join('')}</tr></thead>
    <tbody>${t.zeilen.map((r) => `<tr>${r.map((z, i) => `<td data-kopf="${esc(t.kopf[i] || '')}">${txt(z)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

const fotoQuelle = (b) => `Foto: ${esc(b.autor)}, ${esc(b.lizenz)}, Wikimedia Commons`;
const bild = (b) => b.foto
  ? `<figure class="bild foto"><img src="${esc(b.foto)}" alt="${esc(b.alt)}" loading="lazy" decoding="async"><figcaption>${txt(b.titel)}<small>${fotoQuelle(b)}</small></figcaption></figure>`
  : `<figure class="bild">${b.svg.replace('<svg ', `<svg role="img" aria-label="${esc(b.alt)}" `)}<figcaption>${txt(b.titel)}</figcaption></figure>`;

function abschnitt(ab, bilder = []) {
  let h = `<h2 class="titel" id="${anker(ab.titel)}">${esc(ab.titel)}</h2>`;
  if (ab.text) h += `<p class="text">${txt(ab.text)}</p>`;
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
    inhalt += `<p class="kurz">${txt(a.kurz)}</p>`;
    // Sprungmarken: in langen Artikeln direkt zum Abschnitt.
    const marken = [...(a.schritte ? ['Schritt für Schritt'] : []), ...(a.abschnitte || []).map((ab) => ab.titel), ...(a.achtung ? ['Achtung'] : [])];
    if (marken.length >= 4) inhalt += `<nav class="marken" aria-label="Inhalt dieses Artikels">${marken.map((m) => `<button data-springe="${anker(m)}">${esc(m)}</button>`).join('')}</nav>`;
    if (a.brauchst) inhalt += `<h2 class="label">Das brauchst du</h2><ul class="chips">${a.brauchst.map((s) => `<li>${txt(s)}</li>`).join('')}</ul>`;
    if (a.schritte) inhalt += `<h2 class="titel" id="${anker('Schritt für Schritt')}">Schritt für Schritt</h2>${schritte(a.schritte)}`;
    // Zeichnungen stehen beim Abschnitt mit passendem Titel, «Schritt für Schritt» bei den Schritten, alle übrigen am Schluss.
    const bilder = BILDER.filter((b) => b.wo === key);
    const titel = (a.abschnitte || []).map((ab) => ab.titel);
    if (a.schritte) inhalt += bilder.filter((b) => b.nach === 'Schritt für Schritt').map(bild).join('');
    for (const ab of a.abschnitte || []) inhalt += abschnitt(ab, bilder.filter((b) => b.nach === ab.titel));
    const rest = bilder.filter((b) => !titel.includes(b.nach) && !(a.schritte && b.nach === 'Schritt für Schritt'));
    if (rest.length) inhalt += `<h2 class="titel">Zeichnungen</h2>${rest.map(bild).join('')}`;
    if (a.achtung) inhalt += `<aside class="hinweis achtung" id="${anker('Achtung')}"><h2>${icon('notfall')}Achtung</h2><ul>${a.achtung.map((s) => `<li>${txt(s)}</li>`).join('')}</ul></aside>`;
    if (a.tipp) inhalt += `<aside class="hinweis tipp"><h2>${icon('lampe')}Tipp</h2><p>${txt(a.tipp)}</p></aside>`;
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

// Suche: Titel und Stichworte zählen am meisten, dann «Kurz gesagt», Abschnittstitel, zuletzt der Fliesstext.
// Wortanfänge schlagen Wortmitten, damit «Ei» nicht «weiter» trifft.
const worte = (s) => ' ' + flach(s).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const SUCH_INDEX = KATEGORIEN.flatMap((kat) =>
  kat.themen.map((thema) => {
    const a = ARTIKEL[`${kat.id}/${thema.slug}`];
    const rest = a ? [...(a.schritte || []), ...(a.achtung || []), a.tipp || '', ...(a.brauchst || []),
      ...(a.abschnitte || []).flatMap((ab) => [ab.text || '', ...(ab.punkte || []), ...(ab.schritte || []), ...(ab.tabelle ? ab.tabelle.zeilen.flat() : [])])].join(' ') : '';
    return {
      kat, thema,
      titel: worte(thema.name),
      stich: worte([...(a && a.stichworte ? a.stichworte : []), kat.name, kat.titel].join(' , ')),
      kurz: worte(a ? a.kurz : (thema.punkte || []).join(' ')),
      abschnitte: (a && a.abschnitte ? a.abschnitte : []).map((ab) => ({ titel: ab.titel, w: worte(ab.titel) })),
      rest: worte(rest),
      gewicht: kat.id === 'recht' ? 0.3 : 1,
    };
  })
);

function bewerte(e, ws, phrase) {
  let punkte = 0;
  let abschnitt = null;
  for (const w of ws) {
    // Kurze Wörter zählen nur als ganzes Wort («Ei» soll nicht «Einkochen» treffen).
    const anfang = w.length <= 3 ? ' ' + w + ' ' : ' ' + w;
    let p = 0;
    // Ein Titel aus einem einzigen Wort («Schafe») schlägt den Sammeltitel («Schaf, Ziege und Schwein schlachten»).
    const einWort = e.titel.trim().indexOf(' ') < 0;
    if (einWort && w.length >= 4 && e.titel.includes(' ' + w)) p = 110;
    else if (e.titel.includes(anfang + ' ')) p = 100;
    else if (e.titel.includes(anfang)) p = 70;
    else if (e.stich.includes(' ' + w + ' ')) p = 66;
    else if (e.stich.includes(anfang)) p = 60;
    else if (w.length >= 4 && e.titel.includes(w)) p = 35;
    else {
      const ab = e.abschnitte.find((x) => x.w.includes(anfang));
      if (ab) { p = 30; abschnitt = abschnitt || ab.titel; }
      else if (e.kurz.includes(anfang)) p = 22;
      else if (e.rest.includes(anfang)) p = 6;
      else if (w.length >= 4 && (e.kurz.includes(w) || e.stich.includes(w))) p = 5;
      else if (w.length >= 5 && e.rest.includes(w)) p = 2;
      else return null;
    }
    punkte += p;
  }
  if (ws.length > 1) {
    if (e.titel.includes(phrase) || e.stich.includes(phrase)) punkte += 150;
    else {
      const ab = e.abschnitte.find((x) => x.w.includes(phrase));
      if (ab) { punkte += 90; abschnitt = ab.titel; }
      else if (e.kurz.includes(phrase)) punkte += 40;
      else if (e.rest.includes(phrase)) punkte += 15;
    }
  }
  // Bei Gleichstand gewinnt der Artikel, in dem die Wörter am häufigsten vorkommen.
  const alles = e.titel + e.kurz + e.rest + e.abschnitte.map((x) => x.w).join('');
  const haeufig = ws.reduce((n, w) => n + Math.min(20, alles.split(' ' + w).length - 1), 0);
  return { ...e, punkte: punkte * e.gewicht + haeufig * 0.5, abschnitt };
}

function treffer(frage) {
  const ws = worte(frage).trim().split(' ').filter(Boolean);
  if (!ws.length) return [];
  const suche = (liste) => SUCH_INDEX.map((e) => bewerte(e, liste, ' ' + liste.join(' '))).filter(Boolean)
    .sort((a, b) => b.punkte - a.punkte).slice(0, 30);
  let liste = suche(ws);
  // Nichts gefunden: mit gekürzten Wörtern nochmals (fängt Endungen auf) ...
  if (!liste.length) liste = suche(ws.map((w) => (w.length >= 6 ? w.slice(0, Math.max(4, w.length - 2)) : w)));
  // ... und dann mit dem ähnlichsten bekannten Wort (fängt Tippfehler auf).
  if (!liste.length) {
    const ersatz = ws.map((w) => aehnlichstes(w) || w);
    if (ersatz.join(' ') !== ws.join(' ')) liste = suche(ersatz);
  }
  return liste;
}

// Wortschatz aus Titeln, Stichworten und Abschnittstiteln für die Tippfehler-Korrektur.
const WORTSCHATZ = [...new Set(SUCH_INDEX.flatMap((e) => (e.titel + e.stich + e.abschnitte.map((x) => x.w).join(' ')).split(' ')).filter((w) => w.length >= 4))];
function abstand(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let vor = Array.from({ length: b.length + 1 }, (_, i) => i);
  let vorvor = null;
  for (let i = 1; i <= a.length; i++) {
    const zeile = [i];
    let klein = i;
    for (let j = 1; j <= b.length; j++) {
      zeile[j] = Math.min(vor[j] + 1, zeile[j - 1] + 1, vor[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      // Zwei vertauschte Nachbarbuchstaben («feiber») zählen als ein Fehler.
      if (vorvor && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) zeile[j] = Math.min(zeile[j], vorvor[j - 2] + 1);
      klein = Math.min(klein, zeile[j]);
    }
    if (klein > max && (!vorvor || Math.min(...vor) > max)) return max + 1;
    vorvor = vor;
    vor = zeile;
  }
  return vor[b.length];
}
function aehnlichstes(w) {
  if (w.length < 4) return null;
  const max = w.length >= 8 ? 2 : 1;
  let best = null;
  let bestD = max + 1;
  for (const v of WORTSCHATZ) {
    // Auch Wortanfänge vergleichen: «kartofeln» gegen «kartoffeln».
    const d = Math.min(abstand(w, v, max), v.length > w.length ? abstand(w, v.slice(0, w.length + 1), max) : max + 1);
    if (d < bestD) { bestD = d; best = v; }
  }
  return best;
}

function trefferZeile(e) {
  const key = `${e.kat.id}/${e.thema.slug}`;
  const ziel = e.abschnitt ? `${key}/${slug(e.abschnitt)}` : key;
  return `<li><a class="zeile" href="#/k/${ziel}">
    <span class="wappen" style="${farbe(e.kat)}">${icon(e.kat.icon)}</span>
    <span class="txt"><b>${esc(e.thema.name)}</b><small>${e.abschnitt ? 'Abschnitt: ' + esc(e.abschnitt) : esc(e.kat.titel)}</small></span>
    ${icon('weiter', 'pfeil')}
  </a></li>`;
}

function suchErgebnis() {
  const q = zustand.suche.trim();
  if (!q) {
    return `<h2 class="label">Oft gebraucht</h2>
    <div class="vorschlaege">${['Durst', 'Hunger', 'kalt', 'Blut', 'Fieber', 'verirrt', 'essen', 'Feuer'].map((w) => `<button data-vorschlag="${w}">${w}</button>`).join('')}</div>`;
  }
  const liste = treffer(q);
  if (!liste.length) {
    return `<div class="leer">${leerBild('suche')}<b>Nichts gefunden für «${esc(q)}»</b>
      <p>Probier ein kürzeres Wort, zum Beispiel nur «Feuer» statt «Feuer machen».</p></div>`;
  }
  // Passt die Eingabe auf ein ganzes Kapitel («Wasser», «Feuer»), steht das Kapitel zuoberst.
  const ws = worte(q).trim().split(' ').filter(Boolean);
  const kapitel = KATEGORIEN.filter((k) => ws.every((w) => worte(k.name + ' ' + k.titel).includes(' ' + w + ' '))).slice(0, 2);
  const kapitelZeilen = kapitel.map((k) => `<li><a class="zeile" href="#/k/${k.id}">
    <span class="wappen" style="${farbe(k)}">${icon(k.icon)}</span>
    <span class="txt"><b>${esc(k.titel)}</b><small>Ganzes Kapitel, ${anzahl(k.themen.length)}</small></span>
    ${icon('weiter', 'pfeil')}
  </a></li>`).join('');
  return `<h2 class="label">${liste.length === 1 ? '1 Treffer' : liste.length + ' Treffer'}</h2>
  <ul class="liste">${kapitelZeilen}${liste.map(trefferZeile).join('')}</ul>`;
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

function notfallListe(liste, rot) {
  return `<ul class="liste">${liste.map((n, i) => {
    const e = themaVon(`${n.kat}/${n.slug}`);
    if (!e) return '';
    const ziel = n.ab ? `${n.kat}/${n.slug}/${slug(n.ab)}` : `${n.kat}/${n.slug}`;
    return `<li><a class="zeile ${rot ? 'rot' : ''}" href="#/k/${ziel}" aria-label="${i + 1}. ${esc(n.label)}">
      <span class="zahl">${i + 1}</span>
      <span class="txt"><b>${esc(n.label)}</b><small>${esc(n.tun || e.thema.name)}</small></span>
      ${icon('weiter', 'pfeil')}
    </a></li>`;
  }).join('')}</ul>`;
}

function notfall() {
  return `
  <div class="kopf oben">
    <h1>Notfall</h1>
    <p class="sub">Erst durchatmen. Dann ein Schritt nach dem anderen.</p>
  </div>
  <h2 class="label">Jemand ist in Gefahr</h2>
  ${notfallListe(NOTFALL, true)}
  <h2 class="label">Die ersten Stunden draussen</h2>
  ${notfallListe(ERSTE_STUNDEN, false)}
  <h2 class="label">Ein Tier ist in Not</h2>
  ${notfallListe(TIER_IN_NOT, false)}`;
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
  ['#/kompass', 'Kompass', 'orientierung'],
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
  } else if (teile[0] === 'k' && (teile.length === 3 || teile.length === 4) && themaVon(`${teile[1]}/${teile[2]}`)) {
    const { kat, thema } = themaVon(`${teile[1]}/${teile[2]}`);
    html = artikel(kat, thema);
    titel = thema.name;
    zustand.zuletzt = `${kat.id}/${thema.slug}`;
    schreiben('zuletzt', zustand.zuletzt);
  } else if (pfad === '/suche') {
    html = suche(); tab = '#/suche'; titel = 'Suche';
  } else if (pfad === '/gemerkt') {
    html = gemerkt(); tab = '#/gemerkt'; titel = 'Gemerkt';
  } else if (pfad === '/kompass') {
    html = kompassHtml(); tab = '#/kompass'; titel = 'Kompass';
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
  const y = gleich ? window.scrollY : (zurueck || ausVerlauf) ? zustand.scroll[pfad] || 0 : 0;

  view.innerHTML = `<div class="${gleich ? '' : 'page'}">${html}</div>`;
  zeichneTabs(tab);
  document.title = titel === 'Survival-Lexikon' ? titel : `${titel} · Survival-Lexikon`;
  window.scrollTo(0, y);
  document.querySelectorAll('.lupe').forEach((l) => l.remove());
  if (teile[0] === 'k' && teile.length === 4 && !gleich && !ausVerlauf) {
    const ziel = document.getElementById('ab-' + teile[3]);
    if (ziel) ziel.scrollIntoView();
  }
  // Der Kompass hört nur auf den Sensor, solange seine Seite offen ist.
  if (pfad === '/kompass') { if (!gleich) kompassAn(); } else kompassAus();
  beimScrollen();
  // Marke im Verlauf: Nur ein Eintrag, der schon einmal gezeigt wurde, ist ein echtes «Zurück».
  try { if (!(history.state && history.state.lupe)) history.replaceState({ besucht: true }, ''); } catch (_) {}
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
  const sprung = e.target.closest('[data-springe]');
  if (sprung) {
    const ziel = document.getElementById(sprung.dataset.springe);
    if (ziel) ziel.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return;
  }
  const gross = e.target.closest('.lupe');
  if (gross) { if (history.state && history.state.lupe) history.back(); else gross.remove(); return; }
  const fig = e.target.closest('figure.bild');
  if (fig && !e.target.closest('a')) {
    const lupe = document.createElement('div');
    lupe.className = 'lupe';
    lupe.setAttribute('role', 'dialog');
    lupe.setAttribute('aria-label', 'Bild vergrössert. Antippen zum Schliessen.');
    lupe.innerHTML = `<p>Antippen zum Schliessen</p><div class="lupe-innen">${fig.outerHTML}</div>`;
    document.body.appendChild(lupe);
    try { history.pushState({ lupe: true }, ''); } catch (_) { /* geht auch ohne */ }
    return;
  }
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

// Zurück-Taste: schliesst zuerst ein vergrössertes Bild; sonst merken wir uns, dass es ein Zurück war (Scrollposition).
let ausVerlauf = false;
window.addEventListener('popstate', (e) => {
  const lupe = document.querySelector('.lupe');
  if (lupe) lupe.remove();
  // Chromium meldet popstate auch beim Antippen eines Links; ein neuer Eintrag hat aber noch keine Marke.
  ausVerlauf = !!(e.state && e.state.besucht);
  setTimeout(() => { ausVerlauf = false; }, 0);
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
  // Neue Fassung: sobald sie fertig auf dem Gerät liegt, einmal neu laden, damit sie sofort zu sehen ist.
  const hatteFassung = !!navigator.serviceWorker.controller;
  let neuGeladen = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hatteFassung || neuGeladen) return;
    neuGeladen = true;
    try { sessionStorage.setItem('osl.nachladen', String(window.scrollY)); } catch (_) {}
    location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
    // Auch nachsehen, wenn die App aus dem Hintergrund wieder nach vorn kommt (installierte Apps laden sonst selten neu).
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  }).catch(() => {});
  // Den Browser bitten, die gespeicherten Daten nicht von sich aus wegzuräumen.
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  navigator.serviceWorker.ready.then(() => {
    zustand.offlineBereit = true;
    if (letzterPfad !== '/suche') route();
  });
}

wendeEinstellungenAn();
route();
// Nach dem Neuladen wegen einer neuen Fassung an derselben Stelle weiterlesen.
try {
  const y = sessionStorage.getItem('osl.nachladen');
  if (y !== null) { sessionStorage.removeItem('osl.nachladen'); window.scrollTo(0, Number(y) || 0); }
} catch (_) {}
