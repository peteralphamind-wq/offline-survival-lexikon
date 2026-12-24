// Service Worker: legt beim ersten Besuch alles auf dem Gerät ab.
// Bei jeder Änderung an der App die Version hochzählen, dann holen sich die Geräte die neue Fassung.
const VERSION = 'lexikon-v27';
const DATEIEN = [
  './',
  'index.html',
  'css/app.css',
  'js/app.js',
  'js/data.js',
  'js/icons.js',
  'js/kompass.js',
  'js/gebet.js',
  'js/bilder/handwerk.js',
  'js/bilder/pflanzen.js',
  'js/bilder/zeichen.js',
  'js/bilder/grundlagen.js',
  'js/bilder/garten.js',
  'js/bilder/hof.js',
  'js/bilder/vorrat.js',
  'js/bilder/gesundheit.js',
  'js/bilder/miteinander.js',
  'js/inhalt/wasser.js',
  'js/inhalt/anbau.js',
  'js/inhalt/tiere.js',
  'js/inhalt/tierprodukte.js',
  'js/inhalt/vorrat.js',
  'js/inhalt/feuer.js',
  'js/inhalt/jagd.js',
  'js/inhalt/wild.js',
  'js/inhalt/energie.js',
  'js/bilder/energie.js',
  'js/bilder/fotos.js',
  'js/bilder/n-medizin.js',
  'js/bilder/n-grund.js',
  'js/inhalt/nachtrag-grund.js',
  'js/inhalt/nachtrag-medizin.js',
  'js/inhalt/nachtrag-dauer.js',
  'js/bilder/n-anbau.js',
  'js/bilder/n-wild.js',
  'js/bilder/n-tiere.js',
  'js/bilder/n-fleisch.js',
  'js/bilder/n-vorrat.js',
  'js/bilder/n-jagd.js',
  'js/bilder/n-erste.js',
  'js/bilder/n-dauer.js',
  'fotos/liste.json',
  'js/inhalt/unterschlupf.js',
  'js/inhalt/medizin.js',
  'js/inhalt/werkzeug.js',
  'js/inhalt/orientierung.js',
  'js/inhalt/psyche.js',
  'js/inhalt/signale.js',
  'js/inhalt/wetter.js',
  'js/inhalt/seele.js',
  'js/inhalt/recht.js',
  'js/inhalt/kalender.js',
  'js/inhalt/nachbarn.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then(async (c) => {
      // Am Zwischenspeicher des Browsers vorbei holen, sonst landet die alte Fassung im neuen Speicher.
      await c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })));
      // Fotos einzeln nachladen: Fehlt eines, läuft die App trotzdem.
      const fotos = await fetch('fotos/liste.json').then((r) => r.json()).catch(() => []);
      await Promise.all(fotos.map((f) => c.add(f).catch(() => {})));
    }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Zuerst vom Gerät, im Hintergrund auffrischen, falls gerade Netz da ist.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const treffer = await cache.match(req, { ignoreSearch: true });
      const frisch = fetch(req)
        .then((res) => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => null);
      if (treffer) {
        e.waitUntil(frisch);
        return treffer;
      }
      return (await frisch) || (await cache.match('index.html')) || Response.error();
    })
  );
});
