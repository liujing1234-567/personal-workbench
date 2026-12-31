// Service Worker - 离线缓存
const CACHE_NAME = 'workbench-v6-20261231-1658';
const ASSETS = [
  './',
  './index.html',
  './manifest.json?v=20261231-1658',
  './css/style.css?v=20261231-1658',
  './data/seed.js?v=20261231-1658',
  './js/store.js?v=20261231-1658',
  './js/voice.js?v=20261231-1658',
  './js/tasks.js?v=20261231-1658',
  './js/topics.js?v=20261231-1658',
  './js/inspiration.js?v=20261231-1658',
  './js/finance.js?v=20261231-1658',
  './js/publish.js?v=20261231-1658',
  './js/config.js?v=20261231-1658',
  './js/sync.js?v=20261231-1658',
  './js/app.js?v=20261231-1658',
  './icons/icon-192.png?v=20261231-1658',
  './icons/icon-512.png?v=20261231-1658'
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
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});