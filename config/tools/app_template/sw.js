/* EdgeTX Switcher Config: keeps the tool available when the local server is stopped.
   Network first (an updated index.html is picked up when the server runs), cached copy otherwise. */
const CACHE = 'edgetx-switcher-config';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
/* older caches of the tool (other names) are removed: only this one is kept */
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  /* voice/: 15 MB that change only with the version of the editor: once read, taken from this device (the thread carries the version in its address) */
  if (/\/voice\//.test(new URL(req.url).pathname)){ e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; }))); return; }
  e.respondWith(fetch(req, {cache: 'no-store'}).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, {ignoreSearch: true}).then((r) => r || (/\/docs\//.test(new URL(req.url).pathname) ? Response.error() : caches.match('index.html')))));   /* a page of the manuals never read before is not the editor */
});
