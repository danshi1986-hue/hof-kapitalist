/* RELEASE-REGEL: Bei jeder neuen Version alle drei Werte gemeinsam heben:
   (1) VERSION-Konstante in app.js, (2) Datei version.json, (3) dieser Cache-Name. */
const CACHE = 'chantis-hofkapitalist-v4.5';
const DATEIEN = [
  './',
  'index.html',
  'style.css',
  'logik.js',
  'app.js',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
/* „Jetzt aktualisieren“-Knopf der App: wartenden Worker sofort übernehmen lassen. */
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  /* version.json steuert die Update-Erkennung (v4.3) und muss IMMER frisch
     aus dem Netz kommen – nie aus dem Cache beantworten, sonst versteckt der
     Zwischenspeicher neue Versionen (der v4.1→v4.2-Fehler). */
  try { if (new URL(e.request.url).pathname.endsWith('/version.json')) return; } catch (err) { /* dann normal weiter */ }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      const kopie = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, kopie)).catch(() => {});
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
