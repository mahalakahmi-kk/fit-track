const CACHE_NAME = 'fittrack-v3';
const ASSETS = [
  './',
  'index.html',
  'dashboard.html',
  'workouts.html',
  'assistant.html',
  'bmi.html',
  'progress.html',
  'nutrition.html',
  'coach.html',
  'settings.html',
  'css/style.css',
  'css/mobile.css',
  'js/auth.js',
  'manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting(); // Force the wait to end
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request).catch(() => caches.match('index.html'));
    })
  );
});
