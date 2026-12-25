/* PW NEET Timetable offline cache (relative paths, GitHub Pages subpath safe). */
const CACHE = "pw-neet-tt-v10";
const CORE = ["./", "./index.html", "./manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      for (const url of CORE) {
        try { await cache.add(new Request(url, { cache: "reload" })); } catch (e) { /* ignore */ }
      }
      // Precache hashed build assets referenced by index.html
      try {
        const res = await fetch("./index.html", { cache: "reload" });
        const html = await res.text();
        const assets = [...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map((m) => m[1]);
        for (const a of assets) { try { await cache.add(a); } catch (e) { /* ignore */ } }
      } catch (e) { /* offline install */ }
    }).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    // Network first so new releases show up; fall back to cached app shell offline.
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("./index.html", copy));
        return res;
      }).catch(() => caches.match("./index.html", { ignoreVary: true }).then((r) => r || caches.match("./", { ignoreVary: true }))),
    );
    return;
  }
  // Cache first for static assets (JS, CSS, wasm, workers), refresh in background.
  event.respondWith(
    caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    }),
  );
});
