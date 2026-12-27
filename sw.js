// Stromstand – Offline-Cache. Bei jedem Update VERSION erhöhen.
const VERSION = 'stromstand-v18';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './hilfe.html', './datenschutz.html', './impressum.html', './nutzungsbedingungen.html', './anbieter.js', './werbung.html', './icon-32.png', './erinnerung.ics', './erinnerung-wasser.ics'];
const RUNTIME = 'stromstand-ocr-2';   // Texterkennung: große Dateien, erst bei Bedarf laden und dann behalten
const OCR = /\/(tesseract[\w.-]*\.js|worker\.min\.js|eng\.traineddata\.gz)$/;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('stromstand') && k !== VERSION && k !== RUNTIME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin && OCR.test(url.pathname)) {           // einmal laden, dann offline aus dem Cache
    e.respondWith(caches.open(RUNTIME).then(async c => (await c.match(req)) || fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; })));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    return res || (req.mode === 'navigate' ? cache.match('./index.html') : Response.error());
  }));
});
