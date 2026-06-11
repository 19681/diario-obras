const CACHE_NAME = 'pipo-obras-v1';
const assets = ['gestion.html', 'manifest.json'];

// Instala la app y guarda los archivos en caché
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// Permite que la app funcione sin internet
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});