const CACHE_NAME = 'pawyears-__VERSION__';
const OFFLINE_FILES = __FILES__;
const allowedFiles = new Set(OFFLINE_FILES);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_FILES)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith('pawyears-') && name !== CACHE_NAME).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch {
        const cache = await caches.open(CACHE_NAME);
        const canonicalPath = path.endsWith('/index.html') ? path.slice(0, -10) : path;
        const cachedPage = await cache.match(canonicalPath) || await cache.match(`${canonicalPath}/`);
        if (cachedPage) return cachedPage;
        return new Response('This page is unavailable offline. Open a cached PawYears calculator or reconnect.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    })());
  } else if (allowedFiles.has(path) && !url.search) {
    event.respondWith((async () => {
      try {
        return await fetch(request);
      } catch {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(path)) || Response.error();
      }
    })());
  }
});
