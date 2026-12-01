import { canStore, isImmutableAsset } from './sw-policy.js'

const CACHE = 'net-one-shell-v3'

const SHELL = [
  '/favicon.svg',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE)
    await Promise.all(SHELL.map(async (path) => {
      try {
        await cache.add(path)
      } catch {
        // One missing icon must not stop the worker from installing.
      }
    }))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

async function store(cache, url, response) {
  if (!canStore(response)) return
  // Navigation requests cannot be used as cache keys.
  await cache.put(new Request(url.href, { method: 'GET' }), response.clone())
}

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode !== 'navigate' && isImmutableAsset(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE)
      const cached = await cache.match(url.href)
      if (cached) return cached
      const response = await fetch(request)
      await store(cache, url, response)
      return response
    })())
    return
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE)
    try {
      const response = await fetch(request)
      await store(cache, url, response)
      return response
    } catch {
      const cached = await cache.match(url.href)
      if (cached) return cached
      if (request.mode === 'navigate') {
        const home = await cache.match('/')
        if (home) return home
      }
      throw new Error('offline')
    }
  })())
})
