/* ConceptBook service worker — offline app shell + runtime cache.
   Bump CACHE_VERSION whenever core files change so old caches are cleaned. */
const CACHE_VERSION = "conceptbook-v38";
const CORE_CACHE = CACHE_VERSION + "-core";
const RUNTIME_CACHE = CACHE_VERSION + "-runtime";

const CORE_FILES = [
  "./",
  "./index.html",
  "./style.css?v=38",
  "./data.js?v=38",
  "./script.js?v=38",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then((cache) => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CORE_CACHE && key !== RUNTIME_CACHE)
            .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

/* Stale-while-revalidate: serve cache instantly, refresh in background. */
function staleWhileRevalidate(event) {
  return caches.open(RUNTIME_CACHE).then((cache) =>
    cache.match(event.request).then((cached) => {
      const network = fetch(event.request).then((response) => {
        if (response && (response.ok || response.type === "opaque")) {
          cache.put(event.request, response.clone());
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;

  /* Page navigations: network first, offline fallback to cached index. */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match("./index.html").then((cached) => cached || caches.match("./"))
      )
    );
    return;
  }

  /* Book content files: cache as students open them, work offline after. */
  if (sameOrigin && url.pathname.includes("/content/") && url.pathname.endsWith(".js")) {
    event.respondWith(staleWhileRevalidate(event));
    return;
  }

  /* Core files (any ?v= version): stale-while-revalidate. */
  if (sameOrigin && /\/(index\.html|style\.css|data\.js|script\.js|manifest\.webmanifest|icon-(192|512)\.png)$/.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(event));
    return;
  }

  /* CDN scripts (Firebase SDK): stale-while-revalidate so login shell loads offline. */
  if (!sameOrigin && url.hostname === "www.gstatic.com") {
    event.respondWith(staleWhileRevalidate(event));
    return;
  }

  /* Everything else (Firestore/Auth APIs etc.): network only, never cached. */
});
