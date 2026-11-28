// Service Worker: legt beim ersten Besuch alles auf dem Gerät ab.
// Bei jeder Änderung an der App die Version hochzählen, dann holen sich die Geräte die neue Fassung.
const VERSION = 'lexikon-v1';
const DATEIEN = [
  './',
  'index.html',
  'css/app.css',
  'js/app.js',
  'js/data.js',
  'js/icons.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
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
