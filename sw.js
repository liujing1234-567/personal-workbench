// Service Worker - 离线缓存
const CACHE_NAME = 'workbench-v3-20261231';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './data/seed.js',
  './js/store.js',
  './js/voice.js',
  './js/tasks.js',
  './js/topics.js',
  './js/inspiration.js',
  './js/finance.js',
  './js/publish.js',
  './js/config.js',
  './js/sync.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});