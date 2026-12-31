/* Atlas offline shell v4.79.0-v334 (lane6 v333).
   Precache = the real boot shell, stamped by patch.py from index.html so
   build id and fix-layer filename can never drift from the shipped page.
   Navigations: network-first, shell fallback. Static assets:
   stale-while-revalidate (exact URL incl. ?v= build query, so a new build
   is never served the previous build's JS). Viewed images and data JSON:
   runtime-cached with entry caps. .pack archive shards: network-only,
   never cached piecemeal — the full archive is never force-downloaded.
   Hi-res originals are cross-origin and are not cached here. */
var BUILD = "v4.79.0-v334";
var SHELL_CACHE = "atlas-shell-" + BUILD;
var RUNTIME_CACHE = "atlas-runtime-" + BUILD;
var IMAGE_CACHE = "atlas-images-" + BUILD;
var CAP_RUNTIME = 30, CAP_IMAGES = 40;
var SHELL = [
  "./",
  "index.html",
  "assets/data/atlas-core-index.json?v=" + BUILD,
  "assets/app.js?v=" + BUILD,
  "assets/critic25.js?v=" + BUILD,
  "assets/verified313.js?v=" + BUILD,
  "assets/inspect-all.js?v=" + BUILD,
  "assets/best326.js?v=" + BUILD,
  "assets/lane5.js?v=" + BUILD,
  "assets/image-first-home.js?v=" + BUILD,
  "assets/v334-fix.js?v=" + BUILD,
  "assets/map.js?v=" + BUILD,
  "assets/lab.js?v=" + BUILD,
  "assets/lab.css?v=" + BUILD,
  "assets/academic.js?v=" + BUILD,
  "assets/logo-mark.webp",
  "icon.webp"
];
var KEEP = {};
KEEP[SHELL_CACHE] = 1; KEEP[RUNTIME_CACHE] = 1; KEEP[IMAGE_CACHE] = 1;

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(SHELL_CACHE).then(function (c) {
      /* Per-file: one missing optional layer must not sink the shell. */
      return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return !KEEP[k]; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function trim(cacheName, cap) {
  return caches.open(cacheName).then(function (c) {
    return c.keys().then(function (ks) {
      var excess = ks.length - cap, jobs = [];
      for (var i = 0; i < excess; i++) jobs.push(c.delete(ks[i]));
      return Promise.all(jobs);
    });
  }).catch(function () {});
}

function offline504() {
  return new Response("Offline — this part of the Atlas is not saved on this device.",
    { status: 504, headers: { "Content-Type": "text/plain" } });
}

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var u;
  try { u = new URL(e.request.url); } catch (err) { return; }
  if (u.origin !== location.origin) return; /* hi-res originals etc.: network as-is */

  /* Archive shards: network-only, honest 504 offline. */
  if (/\.pack($|\?)/.test(u.pathname)) {
    e.respondWith(fetch(e.request).catch(function () { return offline504(); }));
    return;
  }

  /* Navigations: fresh HTML online, cached shell offline. */
  if (e.request.mode === "navigate") {
    e.respondWith(
      Promise.race([fetch(e.request),new Promise(function(_,rej){setTimeout(rej,3500);})]).then(function (r) {
        if (r.ok) {
          var copy = r.clone();
          caches.open(SHELL_CACHE).then(function (c) { c.put("index.html", copy); });
        }
        return r;
      }).catch(function () {
        return caches.match("index.html").then(function (m) { return m || offline504(); });
      })
    );
    return;
  }

  var isImage = /\.(webp|png|jpe?g|gif|svg)$/i.test(u.pathname);
  var isStatic = /\.(js|css|json)$/i.test(u.pathname) || isImage;
  if (isStatic) {
    /* Stale-while-revalidate: instant from cache on bad signal, refreshed
       in the background. Exact-URL match (build query included). */
    e.respondWith(
      caches.match(e.request).then(function (cached) {
        var network = fetch(e.request).then(function (r) {
          if (r.ok) {
            var copy = r.clone();
            var name = isImage ? IMAGE_CACHE : RUNTIME_CACHE;
            caches.open(name).then(function (c) {
              return c.put(e.request, copy);
            }).then(function () {
              return trim(name, isImage ? CAP_IMAGES : CAP_RUNTIME);
            }).catch(function () {});
          }
          return r;
        }).catch(function () { return cached || offline504(); });
        return cached || network;
      })
    );
    return;
  }

  /* Anything else same-origin: network-first, cache fallback. */
  e.respondWith(
    fetch(e.request).then(function (r) {
      if (r.ok) {
        var copy = r.clone();
        caches.open(RUNTIME_CACHE).then(function (c) { return c.put(e.request, copy); })
          .then(function () { return trim(RUNTIME_CACHE, CAP_RUNTIME); })
          .catch(function () {});
      }
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (m) { return m || offline504(); });
    })
  );
});
