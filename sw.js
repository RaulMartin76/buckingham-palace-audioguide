const CACHE_NAME = 'buckingham-guide-v5';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/data.js',
  './js/audio.js',
  './js/map.js',
  './js/app.js',
  './icons/icon.svg',
  './audio/es/1.mp3', './audio/es/2.mp3', './audio/es/3.mp3', './audio/es/4.mp3',
  './audio/es/5.mp3', './audio/es/6.mp3', './audio/es/7.mp3', './audio/es/8.mp3',
  './audio/es/9.mp3', './audio/es/10.mp3', './audio/es/11.mp3', './audio/es/12.mp3', './audio/es/13.mp3',
  './audio/en/1.mp3', './audio/en/2.mp3', './audio/en/3.mp3', './audio/en/4.mp3',
  './audio/en/5.mp3', './audio/en/6.mp3', './audio/en/7.mp3', './audio/en/8.mp3',
  './audio/en/9.mp3', './audio/en/10.mp3', './audio/en/11.mp3', './audio/en/12.mp3', './audio/en/13.mp3'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
