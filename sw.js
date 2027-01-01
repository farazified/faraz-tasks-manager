/* Keeps the app opening without a connection. Tasks are never cached here. FILES and BUILD are
   filled in by vite.config.ts. */
const CACHE = 'focus-e987b39d8c8e'
const FILES = ["./","assets/index-YMJrRWOd.js","assets/WebApp-CfNmnLHt.js","assets/jsx-runtime-QtymfJMM.js","assets/WebApp-CS-vtzEO.css","apple-touch-icon.png","favicon.svg","icon-192.png","icon-512.png","manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith('focus-') && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  if (request.mode === 'navigate') {
    // The newest version when online, the saved one when offline or slow.
    event.respondWith(
      fetch(request, { signal: AbortSignal.timeout(4000) })
        .then((response) => (response.ok ? response : Promise.reject(new Error('bad response'))))
        .catch(() => caches.match('./', { ignoreSearch: true })),
    )
    return
  }
  event.respondWith(caches.match(request).then((hit) => hit ?? fetch(request)))
})
