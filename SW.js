const CACHE_NAME = 'pwa-firebase-poo';
const urlsToCache = [
  '/',
  '/index.html',
  '/register.html',
  '/profile.html',
  '/style.css',
  '/app.js',
  '/icons/web-app-manifest-192x192',
  '/icons/web-app-manifest-512x512'  
];

self.addEventListener("install", event => {
  console.log("Service Worker instalado.");

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log("Arquivos adicionados ao cache.");
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

self.addEventListener("activate", event => {
  console.log("Service Worker ativado.");

  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log("Cache antigo removido:", key);
            return caches.delete(key);
          }
        })
      )
    )
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
       
        if (response) return response;

       
        return fetch(event.request).catch(() => caches.match("/offline.html"));
      })
  );
});