/* Atlas offline shell — lane6-v337 template.
   patch.py stamps BUILD and SHELL_CORE from index.html so build id and
   fix-layer filename can never drift from the shipped page.
   CORE (boot shell + core index) is precached. Lazy doors (map/lab/
   academic) are NOT precached: they runtime-cache on first online open,
   so precaching never defeats their lazy loading and a first visit on
   metered data does not download them unasked. Build-stamped URLs are
   cache-first (they cannot change); unstamped are stale-while-revalidate.
   Navigations: network raced against 3.5s, then cached shell.
   .pack archive shards: network-only, honest 504 offline (range
   slices cannot be Cache-API stored).
   Big data shards the user actually opened are kept in their own
   capped data cache, so an opened collection still opens offline.
   Original files the user actually zoomed to are kept, capped, so a
   plate sharpened online still sharpens offline; renditions are
   left to the HTTP cache and never evict originals. */
var BUILD = "v5.24.0-v386";
var SHELL_CACHE = "atlas-shell-" + BUILD;
var RUNTIME_CACHE = "atlas-runtime-" + BUILD;
var IMAGE_CACHE = "atlas-images-" + BUILD;
var HIRES_CACHE = "atlas-hires-" + BUILD;
var DATA_CACHE = "atlas-data-" + BUILD;
/* lane6-v338: no "./" entry — it is the same document as index.html
   and precaching both downloaded the shell twice at install. The
   navigation handler falls back to the cached index.html. */
var SHELL_CORE = [
  "index.html",
  "assets/data/atlas-core-index.json?v=v5.24.0-v386",
  "assets/app.js?v=v5.24.0-v386",
  "assets/v338-fix.js?v=v5.24.0-v386",
  "assets/v383.js?v=v5.24.0-v386",
  "assets/v383.css?v=v5.24.0-v386",
  "assets/v384.js?v=v5.24.0-v386",
  "assets/v385-cuneiform.css?v=v5.24.0-v386",
  "assets/v385-cuneiform.js?v=v5.24.0-v386",
  "assets/v385-loupe.css?v=v5.24.0-v386",
  "assets/v385-loupe.js?v=v5.24.0-v386",
  "assets/v385-fix.css?v=v5.24.0-v386",
  "assets/v385-fix.js?v=v5.24.0-v386",
  "assets/atlas-split-loader.js?v=v5.24.0-v386",
  "assets/v384.css?v=v5.24.0-v386",
  "assets/v386-router.css?v=v5.24.0-v386",
  "assets/v386-router.js?v=v5.24.0-v386",
  "assets/v386-truth.css?v=v5.24.0-v386",
  "assets/v386-truth.js?v=v5.24.0-v386",
  "assets/v386-reader.css?v=v5.24.0-v386",
  "assets/v386-reader.js?v=v5.24.0-v386",
  "assets/logo-golden-valley.webp",
  "icon.webp"
];
var KEEP = {};
KEEP[SHELL_CACHE] = 1; KEEP[RUNTIME_CACHE] = 1; KEEP[IMAGE_CACHE] = 1; KEEP[HIRES_CACHE] = 1;
KEEP[DATA_CACHE] = 1;
/* Entry caps AND byte caps: 30 entries can hide 6 MB shards and blow
   quota silently, after which offline quietly stops working. */
var CAPS = {};
CAPS[RUNTIME_CACHE] = { entries: 30, bytes: 12 * 1024 * 1024 };
CAPS[IMAGE_CACHE] = { entries: 40, bytes: 20 * 1024 * 1024 };
CAPS[HIRES_CACHE] = { entries: 8, bytes: 64 * 1024 * 1024 };
CAPS[DATA_CACHE] = { entries: 10, bytes: 24 * 1024 * 1024 };
var BIG_DATA = /assets\/data\/atlas-(records|sources|reader|cuneiform|vlwl|media-lazy)/;

self.addEventListener("install", function (e) {
  /* No skipWaiting: a new build must not activate mid-session and delete
     the old caches under a page still lazy-loading old-?v= doors. The
     update applies on next visit; the offline dialog reports it. */
  e.waitUntil(
    caches.open(SHELL_CACHE).then(function (c) {
      return Promise.all(SHELL_CORE.map(function (u) {
        return c.add(u).catch(function () { /* counted by status check */ });
      }));
    })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      /* lane6-v338: caches are origin-wide (a user GitHub Pages
         origin hosts other projects too) — delete only Atlas caches
         from older builds, never another project's. */
      return Promise.all(ks.filter(function (k) {
        return k.indexOf("atlas-") === 0 && !KEEP[k];
      })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Verified-install status: the dialog must never claim success from
   reg.active alone — a partial shell still activates. */
self.addEventListener("message", function (e) {
  if (!e.data || e.data.type !== "ATLAS_SHELL_STATUS") return;
  var port = e.ports && e.ports[0];
  caches.open(SHELL_CACHE).then(function (c) { return c.keys(); }).then(function (ks) {
    /* lane6-v337: match the full path suffix, never the basename —
       a cached assets/lab.js must not count as assets/app.js saved. */
    var have = ks.map(function (r) {
      var u = new URL(r.url);
      return u.pathname + u.search;
    });
    var missing = SHELL_CORE.filter(function (u) {
      var clean = u.replace(/^\.\//, "");
      if (clean === "" || clean === "index.html") {
        return !have.some(function (h) { return /(^|\/)index\.html(\?|$)/.test(h) || /\/$/.test(h); });
      }
      return !have.some(function (h) {
        return h === "/" + clean || h.slice(-(clean.length + 1)) === "/" + clean;
      });
    });
    var msg = { type: "ATLAS_SHELL_STATUS", build: BUILD,
      saved: SHELL_CORE.length - missing.length,
      total: SHELL_CORE.length, missing: missing };
    if (port) port.postMessage(msg);
    else if (e.source) e.source.postMessage(msg);
  }).catch(function () {
    if (port) port.postMessage({ type: "ATLAS_SHELL_STATUS", build: BUILD, saved: 0, total: SHELL_CORE.length, missing: SHELL_CORE.slice() });
  });
});

function trim(cacheName) {
  var cap = CAPS[cacheName] || { entries: 30, bytes: 12 * 1024 * 1024 };
  return caches.open(cacheName).then(function (c) {
    return c.keys().then(function (ks) {
      /* lane6-v337: sizes from content-length headers first. The old
         trim cloned and measured EVERY cached blob on every put —
         with a 64 MB hi-res cache that re-read megabytes to store
         one file. Blob measurement is now only the fallback for
         headerless entries when the entry cap is already exceeded. */
      var overEntries = ks.length > cap.entries;
      var sizes = ks.map(function (k) {
        return c.match(k).then(function (r) {
          if (!r) return 0;
          var len = Number(r.headers.get("content-length")) || 0;
          if (len || !overEntries) return len;
          return r.clone().blob().then(function (b) { return b.size; }).catch(function () { return 0; });
        }).catch(function () { return 0; });
      });
      return Promise.all(sizes).then(function (sz) {
        var total = sz.reduce(function (a, b) { return a + b; }, 0);
        var jobs = [], i = 0;
        while (i < ks.length && (ks.length - i > cap.entries || total > cap.bytes)) {
          total -= sz[i]; jobs.push(c.delete(ks[i])); i++;
        }
        return Promise.all(jobs);
      });
    });
  }).catch(function () {});
}

function offline504() {
  return new Response("Offline — this part of the Atlas is not saved on this device.",
    { status: 504, headers: { "Content-Type": "text/plain" } });
}

function putAndTrim(cacheName, request, response) {
  /* lane6-v338: 206 partial and other non-200 responses must never
     be stored as if they were the whole file. */
  if (response.status !== 200) return Promise.resolve();
  var copy = response.clone();
  return caches.open(cacheName).then(function (c) {
    return c.put(request, copy);
  }).then(function () { return trim(cacheName); }).catch(function () {});
}

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var u;
  try { u = new URL(e.request.url); } catch (err) { return; }

  /* Cross-origin hi-res: keep only files the user actually fetched
     for zoom/loupe, capped — offline zoom then still uses the
     original, not the bundled thumbnail. Wikimedia serves CORS *;
     Met originals are attempted the same way and only cached when
     the response is a readable CORS response (opaque responses are
     never stored: they carry huge quota padding and cannot be
     verified). Everything else cross-origin passes through. */
  if (u.origin !== location.origin) {
    /* lane6-v338: only the inspector's fetch() (destination "") is
       intercepted, and only for ORIGINAL files. Card <img> loads and
       warm-up preloads pass through to the HTTP cache untouched, and
       renditions (width=, /thumb/, sized IIIF, museum web/mobile
       variants) are never stored here — storing the 1,920px rendition
       AND the original burned two of the eight hi-res slots per
       plate, so "up to 8 originals kept" was really about four. */
    if (e.request.destination !== "") return;
    var isRendition = u.searchParams.has("width")
      || /\/thumb\//.test(u.pathname)
      || /\/full\/(?:\^?(?:\d+,|,\d+|pct:[\d.]+))\//.test(u.pathname)
      || /\/(?:web-large|web-additional|web-small|mobile-large|mobile-small)\//i.test(u.pathname);
    if (isRendition) return;
    var isIIIF = /\/full\/(?:\^?(?:max|full))\/[^/]+\/[^/]+\.(?:jpg|png|webp)$/i
      .test(u.pathname);
    var isImageFile = /\.(?:jpe?g|png|webp|gif|avif)$/i.test(u.pathname)
      || /\/Special:FilePath\//i.test(u.pathname);
    if (!isIIIF && !isImageFile) return;
    e.respondWith(
      caches.match(e.request, { cacheName: HIRES_CACHE }).then(function (cached) {
        if (cached) return cached;
        return fetch(e.request).then(function (r) {
          if (r.ok && (r.type === "cors" || r.type === "basic")) {
            e.waitUntil(putAndTrim(HIRES_CACHE, e.request, r));
          }
          return r;
        });
      })
    );
    return;
  }

  if (/\.pack($|\?)/.test(u.pathname)) {
    e.respondWith(fetch(e.request).catch(function () { return offline504(); }));
    return;
  }

  if (e.request.mode === "navigate") {
    e.respondWith(
      Promise.race([fetch(e.request),
        new Promise(function (_, rej) { setTimeout(rej, 3500); })])
      .then(function (r) {
        if (r.ok) {
          /* lane6-v338: cache the navigation response only if it is
             THIS build's shell. Caching a newer build's index.html
             under this build's cache names left offline visitors
             with a shell whose stamped assets were never precached
             — the old shell would have booted, the new one cannot.
             A newer build arrives through its own service worker. */
          var copy = r.clone();
          e.waitUntil(copy.text().then(function (txt) {
            if (txt.indexOf(BUILD) < 0) return null;
            var hdrs = { "Content-Type": "text/html; charset=utf-8" };
            try { r.headers.forEach(function (v, k) {
              if (!/^(content-encoding|content-length|transfer-encoding)$/i.test(k)) hdrs[k] = v;
            }); } catch (err) {}
            return caches.open(SHELL_CACHE).then(function (c) {
              return c.put("index.html", new Response(txt, { headers: hdrs }));
            });
          }).catch(function () {}));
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
    var stamped = u.searchParams.get("v") === BUILD;
    /* lane6-v338: big data shards get their own capped cache instead
       of never being kept — an opened collection must still open
       offline, and shard bytes must not evict the lazy doors. */
    var cacheName = isImage ? IMAGE_CACHE
      : BIG_DATA.test(u.pathname) ? DATA_CACHE : RUNTIME_CACHE;
    e.respondWith(
      caches.match(e.request).then(function (cached) {
        /* Build-stamped files cannot change within a build, and
           bundled images are versioned by the cache name itself:
           cache-first for both. The old stale-while-revalidate
           refetched every unstamped image in the background on
           every visit. Unstamped code/data still revalidates. */
        if (cached && (stamped || isImage)) return cached;
        var network = fetch(e.request).then(function (r) {
          if (r.ok) e.waitUntil(putAndTrim(cacheName, e.request, r));
          return r;
        }).catch(function () { return cached || offline504(); });
        return cached || network;
      })
    );
    return;
  }

  e.respondWith(
    fetch(e.request).then(function (r) {
      if (r.ok) e.waitUntil(putAndTrim(RUNTIME_CACHE, e.request, r));
      return r;
    }).catch(function () {
      return caches.match(e.request).then(function (m) { return m || offline504(); });
    })
  );
});
