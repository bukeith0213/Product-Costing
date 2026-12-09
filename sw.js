const CACHE_NAME = 'product-costing-v1';
const ASSETS = [
  '/Product-Costing/',
  '/Product-Costing/index.html',
  '/Product-Costing/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
