/* Cache-first service worker so the course opens offline after the first visit. */
const CACHE = 'deutsch-v19';
const ASSETS = [
  './',
  './index.html',
  './style.css?v=19',
  './data-a1.js',
  './data-a1b.js',
  './data-a1-extra.js',
  './exam-a1.js',
  './data-a2.js',
  './data-a2b.js',
  './data-a2-extra.js',
  './exam-a2.js',
  './data-b1.js',
  './data-b1b.js',
  './data-b1-extra.js',
  './exam-b1.js',
  './data-b2.js',
  './data-b2b.js',
  './data-b2-extra.js',
  './exam-b2.js',
  './data-c1.js',
  './data-c1b.js',
  './data-c1-extra.js',
  './exam-c1.js',
  './data-c2.js',
  './data-c2b.js',
  './data-c2-extra.js',
  './exam-c2.js',
  './data-diagnostic.js',
  './course.js',
  './app.js?v=19',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
