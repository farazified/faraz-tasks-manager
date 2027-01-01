/* Keeps the app opening without a connection. Tasks are never cached here. FILES and BUILD are
   filled in by vite.config.ts. */
const CACHE = 'focus-8ecc28353f86'
const FILES = ["./","assets/index-XbW1q0SE.js","assets/WebApp-CxKy-BYI.js","assets/jsx-runtime-QtymfJMM.js","assets/WebApp-BXEhihFu.css","assets/inter-latin-wght-normal-mZ-sDnym.woff2","apple-touch-icon.png","favicon.svg","icon-192.png","icon-512.png","manifest.webmanifest"]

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
