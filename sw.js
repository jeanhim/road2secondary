/* ==========================================================================
   road2secondary — Service Worker (Offline App Shell + Fresh Network-First)
   ========================================================================== */

const CACHE_NAME = 'road2secondary-shell-v10';
const RUNTIME_CACHE = 'road2secondary-runtime-v10';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './css/core/base.css',
  './css/core/modals-footer.css',
  './css/core/print.css',
  './css/core/responsive.css',
  './css/tabs/dashboard.css',
  './css/tabs/practice.css',
  './css/tabs/prep.css',
  './css/tabs/profile.css',
  './css/tabs/relax.css',
  './css/tabs/schools.css',
  './css/tabs/skills.css',
  './css/tabs/wishing-well.css',
  './js/app.js',
  './js/core/backup.js',
  './js/core/events.js',
  './js/core/fallback-data.js',
  './js/core/i18n-en.js',
  './js/core/i18n.js',
  './js/core/passport.js',
  './js/core/pin-settings.js',
  './js/core/pwa.js',
  './js/core/store.js',
  './js/core/ui.js',
  './js/core/ui-primitives.js',
  './js/core/utils.js',
  './js/core/zh-convert.js',
  './js/tabs/dashboard.js',
  './js/tabs/practice.js',
  './js/tabs/prep.js',
  './js/tabs/prep-news-fallback.js',
  './js/tabs/prep-news-service.js',
  './js/tabs/profile.js',
  './js/tabs/relax.js',
  './js/tabs/schools.js',
  './js/tabs/skills.js',
  './js/tabs/wishing-well.js',
  './assets/icons/icon-192.png',
  './assets/mascots/pe-boy-basketball.webp',
  './assets/mascots/pe-boy-fistpump.webp',
  './assets/mascots/pe-boy-peace.webp',
  './assets/mascots/pe-boy-sprint.webp',
  './assets/mascots/pe-boy-trophy.webp',
  './assets/mascots/pe-girl-cheer-cute.webp',
  './assets/mascots/pe-girl-jump.webp',
  './assets/mascots/pe-girl-pompom.webp',
  './assets/mascots/pe-girl-run.webp',
  './assets/mascots/pe-pair-hug.webp',
  './assets/mascots/uniform-boy-book.webp',
  './assets/mascots/uniform-boy-carousel.webp',
  './assets/mascots/uniform-boy-magic.webp',
  './assets/mascots/uniform-boy-mic.webp',
  './assets/mascots/uniform-boy-palette.webp',
  './assets/mascots/uniform-girl-ballet.webp',
  './assets/mascots/uniform-girl-coaster.webp',
  './assets/mascots/uniform-girl-harmonica-walk.webp',
  './assets/mascots/uniform-girl-harmonica.webp',
  './assets/mascots/uniform-girl-pencil.webp',
  './assets/mascots/uniform-girl-pray.webp',
  './assets/mascots/uniform-student-interview.webp',
  './data/questions.json',
  './data/schools.json',
  './data/reading-picture.json',
  './data/daily-teacher-qa.json',
  './data/encouragements.json',
  './data/prep.json',
  './data/wishing-well-config.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(
        PRECACHE_URLS.map(url =>
          fetch(url, { cache: 'reload' }).then(res => {
            if (res && res.ok) return cache.put(url, res);
            return null;
          })
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k !== CACHE_NAME && k !== RUNTIME_CACHE)
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isNetworkFirstRequest(request, url) {
  if (request.mode === 'navigate') return true;
  const p = url.pathname;
  if (p.endsWith('.html') || p.endsWith('.js') || p.endsWith('.css') || p.endsWith('manifest.webmanifest')) {
    return true;
  }
  if (p.includes('/data/daily-news.json') || p.includes('/data/news-archive/')) {
    return true;
  }
  return false;
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (isNetworkFirstRequest(request, url)) {
    event.respondWith(
      fetch(request)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then(cache => cache.put(request, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(request).then(cached => {
            if (cached) return cached;
            if (request.mode === 'navigate') {
              return caches.match('./index.html');
            }
            return new Response('', { status: 503, statusText: 'Offline' });
          })
        )
    );
    return;
  }

  // Pure Cache-First for static media assets (versioned via CACHE_NAME bump)
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request)
          .then(res => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(RUNTIME_CACHE).then(cache => cache.put(request, copy));
            }
            return res;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    );
    return;
  }

  // Cache-First with background refresh for static JSON datasets
  event.respondWith(
    caches.match(request).then(cached => {
      const networkFetch = fetch(request)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then(cache => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => cached || new Response('', { status: 503, statusText: 'Offline' }));
      return cached || networkFetch;
    })
  );
});
