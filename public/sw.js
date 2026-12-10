/* AETHOS service worker — public app shell only. Never cache API or account data. */
const CACHE_PREFIX = 'aethos-pwa-';
const CACHE_VERSION = 'v1';
const SHELL_CACHE = `${CACHE_PREFIX}${CACHE_VERSION}`;
const APP_SHELL = ['/', '/index.html', '/manifest.json', '/aethos-icon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== SHELL_CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function isPrivateOrApiRequest(request, url) {
  return request.method !== 'GET'
    || request.headers.has('authorization')
    || url.origin !== self.location.origin
    || url.pathname.startsWith('/api/')
    || url.pathname.startsWith('/__/')
    || url.pathname.includes('firestore')
    || url.pathname.includes('identitytoolkit')
    || url.pathname.includes('securetoken');
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (isPrivateOrApiRequest(request, url)) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match('/index.html');
          return cachedPage || new Response('AETHOS is offline. Reconnect and try again.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        })
    );
    return;
  }

  // Cache only static same-origin build assets and public images/fonts.
  const isStaticAsset = ['script', 'style', 'image', 'font'].includes(request.destination)
    || /\.[a-f0-9]{8,}\.(js|css)$/i.test(url.pathname);

  if (!isStaticAsset) return;

  event.respondWith(
    caches.match(request).then(async (cached) => {
      if (cached) return cached;
      try {
        const response = await fetch(request);
        const cacheControl = response.headers.get('Cache-Control') || '';
        if (response.ok && response.type === 'basic' && !/private|no-store/i.test(cacheControl)) {
          const copy = response.clone();
          const cache = await caches.open(SHELL_CACHE);
          await cache.put(request, copy);
        }
        return response;
      } catch {
        return new Response('', { status: 504, statusText: 'Offline' });
      }
    })
  );
});
