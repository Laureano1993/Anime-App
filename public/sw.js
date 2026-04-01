const CACHE_NAME = 'anime-app-v1';
const assets = [
  '/',
  '/index.html',
  '/src/main.ts', // O tu archivo JS principal
  '/style.css'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});