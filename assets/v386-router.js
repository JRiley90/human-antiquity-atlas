/* v386 Lane A patch layer — load FIRST in <head>, before
   assets/atlas-split-loader.js and every inline boot script.
   Companion: v386-router.css. Staging only; edits nothing existing.

   Why head-first: the #/cuneiform deep-link is not broken in the cuneiform
   layer, it is rewritten underneath it. The inline v370 router runs
   setInterval(120ms): if ROUTES[current] and the hash is not "#/"+current
   (record/text excepted) it replaceState()s the hash to the current route —
   "home" on cold load. The v368 router and v381 bootRoute whitelist also
   do not know "cuneiform". By the time the deferred v385-cuneiform.js
   routes (700ms tick), the hash is already #/home. A patch loaded after
   v385 cannot recover a hash that is already gone, so this layer installs
   a history guard before any boot script runs.

   What it does
   1. Router guard + back stack. While the cuneiform route is intended
      (cold deep-link or section open), programmatic history rewrites to
      any other plain route are blocked (counted in __v386.stats).
      Intentional navigation (trusted nav click, Escape, Close, browser
      Back/Forward) is always allowed. Cold load builds a real stack:
      [#/home] -> [#/cuneiform] -> [#/cuneiform/<id>], so Back returns
      detail -> list -> Home, and Forward re-enters. (Base is Home, not
      Texts: the app routers rewrite an in-session #/texts hash to the
      current route, and activating Texts pushState-truncates the
      forward stack — both proven in the harness.) Synthetic (untrusted)
      nav clicks — the late-boot layers that synthetically click Home —
      are blocked while the section is intended.
   2. Faster data, verified contract. v385 loadData() fetches 5,528,150
      bytes (photos + atlas-cuneiform-full + atlas-reader-index) and
      blocks the list on all of it. This layer intercepts ONLY v385's own
      two big fetches (identified by caller stack; every other consumer
      of those files is untouched) and serves them from one slim index
      (assets/data/atlas-cuneiform-v386-index.json, 664,727 bytes) whose
      counts are validated (841 + 8,815 = 9,656; 18 pictured + 11 plates)
      and whose sha256 is checked against the single data manifest
      (assets/data/atlas-cuneiform-v386-manifest.json) before use.
      Any contract failure falls back to the original full fetch — slower,
      never wrong. Detail lines load on tap from 16 hashed shards
      (fnv1a32(id) % 16), each sha256-checked against the manifest.
      Cold detail deep-links (#/cuneiform/<id>) deliberately pass through
      to the full data so v385 renders them itself, unchanged.
      Prefetch: immediately on a cuneiform deep-link; on door
      hover/touchstart/focus/pointerdown (delegated, doors are built
      late); on idle only when the connection is not save-data/2g.
      Index/detail filenames match the service worker's existing
      BIG_DATA pattern, so opened data runtime-caches for offline.
   3. Version/cache truth. The manifest carries the build stamp it was
      generated for; if window.__ATLAS_BUILD_ID disagrees, the slim path
      refuses and falls back (stats.versionMismatch). __v386.truth()
      reports build id, manifest build, cache names and contract state.
   4. Zero counts never show. Count labels that would read 0 (door line,
      deck filters, cuneiform count cells) are swapped for a null
      skeleton ("…", aria-busy) until a real non-zero count lands.
   5. Overlay discipline. While a modal overlay (cuneiform / deck /
      inspector / reader) is open, everything behind the topmost overlay
      is inert, focus is kept inside, and the overlays size to 100dvh
      (CSS). Left-edge swipe in a detail goes Back (browser back-gesture
      equivalent inside the section); Escape/Close use the history stack.
   6. Gesture lock. Pinch on the inspector locks out swipe/click/loupe
      toggling until both fingers lift plus a short click-suppression
      window; iOS gesturestart is prevented; swipe-follow translation is
      clamped to stage bounds so a card can never be dragged off-stage.

   Honesty: no data is invented anywhere in this layer. Slim rows and
   detail shards are verbatim derivations of the package data (see
   data/build_slim_index.py asserts); gaps stay gaps; the 18 exact
   photographs and 11 honest plates (v386 lane B). */
(function () {
  "use strict";
  if (window.__v386) return;

  var BASE = window.__V386_BASE || "";
  /* Derive the app base from this script's own URL (…/assets/v386-router.js)
     so data paths work under a project subpath (GitHub Pages) too. */
  try {
    var cs0 = document.currentScript;
    if (!BASE && cs0 && cs0.src) {
      var path0 = new URL(cs0.src).pathname;
      var marker = "assets/v386-router.js";
      if (path0.slice(-marker.length) === marker)
        BASE = path0.slice(0, path0.length - marker.length);
    }
  } catch (e) {}
  /* The patch script tag carries ?v=<build> (same stamp as every other
     asset), so the build is known in <head> before the inline script
     that sets window.__ATLAS_BUILD_ID has run. */
  var SCRIPT_BUILD = null;
  try {
    var cs = document.currentScript;
    if (cs && cs.src) {
      var q = new URL(cs.src).searchParams.get("v");
      if (q) SCRIPT_BUILD = q;
    }
  } catch (e) {}
  function pageBuild() { return window.__ATLAS_BUILD_ID || SCRIPT_BUILD; }
  var INDEX_URL = BASE + "assets/data/atlas-cuneiform-v386-index.json";
  var MANIFEST_URL = BASE + "assets/data/atlas-cuneiform-v386-manifest.json";
  var PHOTOS_URL = BASE + "assets/data/v385-cuneiform-photos.json";
  var DETAIL_URL = function (n) {
    return BASE + "assets/data/atlas-cuneiform-v386-detail-" +
      (n < 10 ? "0" : "") + n + ".json";
  };
  var EXPECT = { full: 841, catalogue: 8815, total: 9656, pictured: 18, plates: 11 };

  var stats = {
    version: "v386-router-1", mode: "list-slim",
    blockedRewrites: 0, blockedSyntheticNav: 0, shimServed: 0,
    fallbacks: 0, contractFailures: 0, versionMismatch: 0,
    prefetches: 0, detailShardsLoaded: 0, zeroCountsMasked: 0,
    gestureLocks: 0, swipeClamps: 0, backReturns: 0,
    detailRenders: 0, stubOverwrites: 0, tileLensRenders: 0,
    hiresSwaps: 0, duplicateOverlaysRemoved: 0
  };

  function parseRoute(hash) {
    var m = (hash || "").match(/^#\/cuneiform(?:\/([A-Za-z0-9_.-]+))?$/);
    return m ? { id: m[1] || null } : null;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(n) { return Number(n).toLocaleString("en-GB"); }
  function fnv1a32(text) {
    var h = 0x811c9dc5;
    for (var i = 0; i < text.length; i++) {
      /* Math.imul: plain * overflows 2^53 and loses low bits, which
         silently put ids in the wrong shard (found by the harness). */
      h = Math.imul(h ^ (text.charCodeAt(i) & 0xff), 0x01000193) >>> 0;
    }
    return h;
  }

  /* ---------------- router state + history guard ---------------- */
  var bootRoute = parseRoute(location.hash);
  var intended = !!bootRoute;          // cuneiform route is the user's intent
  var bootDetail = !!(bootRoute && bootRoute.id);
  if (bootDetail) stats.mode = "boot-detail-full";
  var stackDepth = 0;                  // entries we pushed above the base
  var allowUntil = 0;                  // intentional-navigation window
  var internal = false;                // our own history writes
  var detailRenderedFor = null;        // id the patch detail last rendered
  var lastHash = location.hash || "";

  function writeHistory(method, state, url) {
    internal = true;
    try { origHistory[method].call(history, state, "", url); }
    catch (e) { /* sandboxed frames may refuse; in-memory state still tracks */ }
    internal = false;
  }
  var origHistory = {
    pushState: history.pushState, replaceState: history.replaceState
  };
  function targetHash(url) {
    if (url == null) return null;                 // no-URL push keeps hash
    try { return new URL(String(url), location.href).hash || ""; }
    catch (e) { return null; }
  }
  function allowedFamily(h) {
    return /^#\/cuneiform(\/|$)/.test(h) || /^#\/text\//.test(h) ||
           /^#\/record\//.test(h) || /^#\/swipe(\/|$)/.test(h);
  }
  function guard(method) {
    return function (state, title, url) {
      var h = targetHash(url);
      if (intended && !internal && Date.now() > allowUntil && h !== null &&
          !allowedFamily(h)) {
        stats.blockedRewrites++;
        if (stats.blockedRewrites <= 3 && window.console)
          console.warn("[v386] blocked route rewrite to", h || "(no hash)",
                       "while #/cuneiform is intended");
        return undefined;
      }
      return origHistory[method].apply(history, arguments);
    };
  }
  try {
    history.pushState = guard("pushState");
    history.replaceState = guard("replaceState");
  } catch (e) { /* history not writable: route sync below still runs */ }

  /* Cold deep-link: build the back stack before boot scripts read the
     hash. Base is Home (stable under the app routers), then list, then
     detail. The visible URL ends exactly where the user landed. */
  if (bootRoute) {
    writeHistory("replaceState", { v386: "base" }, "#/home");
    writeHistory("pushState", { v386: "section" }, "#/cuneiform");
    stackDepth = 1;
    if (bootRoute.id) {
      writeHistory("pushState", { v386: "detail", id: bootRoute.id },
                   "#/cuneiform/" + bootRoute.id);
      stackDepth = 2;
    }
  }

  function sectionEl() { return document.getElementById("v385-cuneiform"); }
  function sectionOpen() {
    var s = sectionEl(); return !!(s && !s.hidden);
  }
  function hideSection() {
    var s = sectionEl();
    if (s) s.hidden = true;
    detailRenderedFor = null;
    if (!document.querySelector("#v383-deck:not([hidden]), #v383-insp:not([hidden]), #v383-reader:not([hidden])"))
      document.body.style.overflow = "";
  }
  function allowNav(ms) { allowUntil = Date.now() + (ms || 10000); }

  /* ---------------- verified slim data ---------------- */
  var origFetch = window.fetch ? window.fetch.bind(window) : null;
  var manifestP = null, indexP = null, photosP = null, shardCache = {};
  var manifest = null, indexData = null, contractOk = null;

  function buildQuery() {
    return "?v=" + encodeURIComponent(pageBuild() || "v386");
  }
  function sha256Hex(buf) {
    if (!window.crypto || !crypto.subtle) return Promise.resolve(null);
    return crypto.subtle.digest("SHA-256", buf).then(function (d) {
      return Array.from(new Uint8Array(d)).map(function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
    }).catch(function () { return null; });
  }
  function loadManifest() {
    if (!manifestP) {
      manifestP = origFetch(MANIFEST_URL + buildQuery())
        .then(function (r) { if (!r.ok) throw new Error("manifest " + r.status); return r.json(); })
        .then(function (m) {
          manifest = m;
          var buildId = pageBuild();
          if (m.build && buildId && m.build !== buildId) {
            stats.versionMismatch++;
            if (window.console) console.warn(
              "[v386] data manifest build", m.build, "!= page build", buildId,
              "- slim path refused, falling back to full data");
          }
          return m;
        });
    }
    return manifestP;
  }
  function manifestEntry(file) {
    if (!manifest || !manifest.outputs) return null;
    for (var i = 0; i < manifest.outputs.length; i++)
      if (manifest.outputs[i].file === file) return manifest.outputs[i];
    return null;
  }
  function loadIndex() {
    if (!indexP) {
      indexP = loadManifest().then(function (m) {
        if (m.build && pageBuild() && m.build !== pageBuild())
          throw new Error("version mismatch");
        return origFetch(INDEX_URL + buildQuery());
      }).then(function (r) {
        if (!r.ok) throw new Error("index " + r.status);
        return r.arrayBuffer();
      }).then(function (buf) {
        var entry = manifestEntry("atlas-cuneiform-v386-index.json");
        return sha256Hex(buf).then(function (hex) {
          if (entry && hex && hex !== entry.sha256)
            throw new Error("index sha256 mismatch");
          var data = JSON.parse(new TextDecoder().decode(buf));
          var c = data.counts || {};
          var ok = c.full === EXPECT.full && c.catalogue === EXPECT.catalogue &&
                   c.total === EXPECT.total && c.pictured === EXPECT.pictured &&
                   c.plates === EXPECT.plates &&
                   data.items && data.items.length === EXPECT.full &&
                   data.catalogue && data.catalogue.rows &&
                   data.catalogue.rows.length === EXPECT.catalogue;
          contractOk = !!ok;
          if (!ok) throw new Error("index count contract failed");
          indexData = data;
          return data;
        });
      }).catch(function (e) {
        stats.contractFailures++;
        indexP = null;               // a later retry may succeed
        throw e;
      });
    }
    return indexP;
  }
  function loadPhotos() {
    if (!photosP) {
      photosP = origFetch(PHOTOS_URL + buildQuery())
        .then(function (r) { if (!r.ok) throw new Error("photos " + r.status); return r.json(); })
        .catch(function (e) { photosP = null; throw e; });
    }
    return photosP;
  }
  function loadDetailShard(id) {
    var n = fnv1a32(id) % 16;
    if (!shardCache[n]) {
      shardCache[n] = loadManifest().then(function () {
        return origFetch(DETAIL_URL(n) + buildQuery());
      }).then(function (r) {
        if (!r.ok) throw new Error("detail shard " + r.status);
        return r.arrayBuffer();
      }).then(function (buf) {
        var entry = manifestEntry("atlas-cuneiform-v386-detail-" +
                                  (n < 10 ? "0" : "") + n + ".json");
        return sha256Hex(buf).then(function (hex) {
          if (entry && hex && hex !== entry.sha256)
            throw new Error("detail shard sha256 mismatch");
          stats.detailShardsLoaded++;
          return JSON.parse(new TextDecoder().decode(buf));
        });
      }).catch(function (e) { delete shardCache[n]; throw e; });
    }
    return shardCache[n];
  }

  /* Expand the slim index into the exact shapes v385 loadData consumes.
     Stub lines preserve line count and the transliteration / English /
     gloss presence flags, so counts, badges and the gaps filter are
     identical to the full-data render. Detail never renders from stubs:
     card taps are intercepted below and served from a verified shard,
     and a MutationObserver replaces any stub detail v385 renders. */
  function expandFull(data) {
    return { kind: "v386_slim_full", items: data.items.map(function (r) {
      var lines = new Array(r[8]);
      for (var k = 0; k < r[8]; k++)
        lines[k] = [String(k + 1),
                    k === 0 && r[9] ? "…" : null,
                    k === 0 && r[10] ? "…" : null,
                    k === 0 && r[11] ? "…" : null];
      return { id: r[0], coll: r[1], des: r[2], per: r[3], prov: r[4],
               english_kind: r[5], status_token: r[6], kind_label: r[7],
               lines: lines };
    }) };
  }
  function expandReader(data) {
    var cat = data.catalogue;
    return { kind: "v386_slim_reader", entries: cat.rows.map(function (r, i) {
      return [r[0], r[1], r[2], null, null, r[3], null, null, null,
              cat.periodDict[cat.periodIdx[i]], cat.provDict[cat.provIdx[i]]];
    }) };
  }
  function jsonResponse(obj) {
    return new Response(JSON.stringify(obj),
      { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (origFetch) {
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input
              : (input && input.url) || "";
      var isFull = /atlas-cuneiform-full\.json/.test(url);
      var isReader = /atlas-reader-index\.json/.test(url);
      if ((isFull || isReader) && !bootDetail) {
        /* Only v385's own loadData is served slim. Every other consumer
           of these files (app/lab/academic/v383) gets the real file. */
        var stack = "";
        try { stack = new Error().stack || ""; } catch (e) {}
        if (/v385-cuneiform\.js/.test(stack)) {
          return loadIndex().then(function (data) {
            stats.shimServed++;
            return jsonResponse(isFull ? expandFull(data) : expandReader(data));
          }).catch(function () {
            stats.fallbacks++;
            return origFetch(input, init);
          });
        }
      }
      return origFetch(input, init);
    };
  }

  /* ---------------- prefetch ---------------- */
  var prefetched = false;
  function prefetch(reason) {
    if (prefetched || bootDetail) return;
    prefetched = true;
    stats.prefetches++;
    stats.prefetchReason = reason;
    loadIndex().catch(function () {});
    loadPhotos().catch(function () {});
  }
  if (bootRoute && !bootDetail) prefetch("deep-link");
  ["pointerover", "touchstart", "focusin", "pointerdown"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      if (e.target && e.target.closest &&
          e.target.closest(".v385-door, .v385-alldoor"))
        prefetch("door-" + ev);
    }, { capture: true, passive: true });
  });
  function idlePrefetch() {
    var c = navigator.connection || {};
    if (c.saveData) return;
    if (c.effectiveType && /^(slow-)?2g$/.test(c.effectiveType)) return;
    if (document.visibilityState !== "visible") return;
    prefetch("idle");
  }
  if (window.requestIdleCallback)
    requestIdleCallback(idlePrefetch, { timeout: 5000 });
  else setTimeout(idlePrefetch, 3500);

  /* ---------------- patch detail (verified shard) ---------------- */
  function photoFor(id) {
    return loadPhotos().then(function (p) {
      var items = p.items || [];
      for (var i = 0; i < items.length; i++)
        if (items[i].photo && items[i].readerId === id) return items[i];
      return null;
    }).catch(function () { return null; });
  }
  function badgesHtml(it) {
    var tr = (it.lines || []).some(function (l) { return l && l[1]; });
    var en = it.english_kind !== "catalogue" &&
             (it.lines || []).some(function (l) { return l && l[2]; });
    var gl = (it.lines || []).some(function (l) { return l && l[3]; });
    return '<span class="v385-badges">'
      + (tr ? '<span class="v385-badge">Transliteration</span>'
            : '<span class="v385-badge gap">No transliteration held</span>')
      + (en ? '<span class="v385-badge">English</span>'
            : '<span class="v385-badge gap">No English held</span>')
      + (gl ? '<span class="v385-badge">Word gloss</span>' : '')
      + '<span class="v385-badge">' + fmt((it.lines || []).length) + ' lines</span></span>';
  }
  function renderDetail(id) {
    var sec = sectionEl();
    if (!sec) return;
    var body = sec.querySelector("#v385-body");
    if (!body) return;
    detailRenderedFor = id;
    stats.detailRenders++;
    stats.lastDetail = 'pending:' + id;
    body.innerHTML = '<p class="v385-loading v386-skeleton" aria-busy="true">'
      + 'Loading this tablet…</p>';
    sec.scrollTop = 0;
    stats.lastDetail = 'awaiting:' + id;
    Promise.all([loadDetailShard(id), photoFor(id)]).then(function (res) {
      if (detailRenderedFor !== id || !sectionOpen()) { stats.lastDetail = 'skipped:' + detailRenderedFor + '/' + sectionOpen(); return; }
      var shard = res[0], p = res[1];
      var it = null;
      (shard.items || []).forEach(function (x) { if (x.id === id) it = x; });
      if (!it) { openInReader(id); return; }
      var lines = it.lines || [];
      var rows = lines.map(function (l) {
        var tr = l[1], en = it.english_kind === "catalogue" ? null : l[2],
            gl = l[3], surf = l[4];
        return '<tr><td class="no">' + esc(l[0] || "") + '</td><td>'
          + (surf ? '<span class="surf">' + esc(surf) + '</span>' : "")
          + (tr ? '<span class="tr">' + esc(tr) + '</span>'
                : '<span class="v385-gap">No transliteration held for this line.</span>')
          + (en ? '<span class="en">' + esc(en) + '</span>'
                : '<span class="v385-gap">No English held for this line — shown as a gap, never invented.</span>')
          + (gl ? '<span class="gl">' + esc(gl) + '</span>' : "")
          + '</td></tr>';
      }).join("");
      body.innerHTML = '<div class="v385-detail" data-v386-detail="' + esc(id) + '">'
        + '<button type="button" class="v385-btn" id="v385-back">‹ All tablets</button>'
        + '<h3>' + esc(it.des) + '</h3>'
        + (p ? '<img class="hero" id="v385-hero" src="' + esc(BASE + p.photo.image_url)
              + '" alt="' + esc(p.photo.caption || it.des) + '" title="Tap to inspect">'
              + '<p class="v385-note">' + esc(p.photo.caption || "")
              + ' Tap the photograph to inspect it closely.</p>'
             : '<div class="v385-honest"><span class="ini" aria-hidden="true">'
              + esc((it.des || "C").charAt(0)) + '</span><b>Honest plate</b>'
              + '<small>No exact lawful photograph of this tablet is held here; another tablet is never substituted.</small></div>')
        + '<p class="v385-meta">'
        + (it.per ? '<b>Period:</b> ' + esc(it.per) + '<br>' : "")
        + (it.prov ? '<b>Provenance:</b> ' + esc(it.prov) + '<br>' : "")
        + (it.medium_script ? '<b>Medium &amp; script:</b> ' + esc(it.medium_script) + '<br>' : "")
        + (it.genre ? '<b>Genre:</b> ' + esc(it.genre) + '<br>' : "")
        + (it.witness ? '<b>Witness:</b> ' + esc(it.witness) + '<br>' : "")
        + '<b>Decipherment status:</b> '
        + esc(it.status_token || it.kind_label || "As labelled in the held edition") + '<br>'
        + (it.kind_label ? esc(it.kind_label) + '<br>' : "")
        + (it.complete ? esc(it.complete) : "") + '</p>'
        + badgesHtml(it)
        + '<div class="v385-actions">'
        + '<button type="button" class="v385-btn" id="v385-reader">Open in the reader</button>'
        + (p ? '<button type="button" class="v385-btn" id="v385-inspect">Inspect photograph</button>' : "")
        + '</div>'
        + (lines.length
            ? '<h3>Transliteration &amp; translation, line by line</h3>'
              + '<table class="v385-lines"><tbody>' + rows + '</tbody></table>'
            : '<p class="v385-note">Catalogue entry only — no edition lines are held for this tablet in the app. '
              + 'That gap is stated, not filled.</p>')
        + '<div class="v385-lic"><b>Source &amp; licence</b><br>'
        + esc(it.source || "") + (it.attribution ? '<br>' + esc(it.attribution) : "")
        + (it.licence_text ? '<br>' + esc(it.licence_text) : "")
        + (it.lic ? '<br>Licence: ' + esc(it.lic) : "")
        + (it.url ? '<br><a href="' + esc(it.url) + '" target="_blank" rel="noopener">Source edition ↗</a>' : "")
        + (p && p.photo.attribution ? '<br>Photograph: ' + esc(p.photo.attribution)
             + (p.photo.licence ? ' · ' + esc(p.photo.licence) : "") : "")
        + '</div></div>';
      var back = body.querySelector("#v385-back");
      if (back) back.addEventListener("click", function () { goBack(); });
      var reader = body.querySelector("#v385-reader");
      if (reader) reader.addEventListener("click", function () { openInReader(id); });
      var hero = body.querySelector("#v385-hero");
      if (hero) hero.addEventListener("click", function () { inspectPhoto(p); });
      var insp = body.querySelector("#v385-inspect");
      if (insp) insp.addEventListener("click", function () { inspectPhoto(p); });
      sec.scrollTop = 0;
      stats.lastDetail = 'rendered:' + id;
    }).catch(function (err) {
      stats.lastDetail = 'error:' + (err && err.message);
      if (detailRenderedFor !== id) return;
      body.innerHTML = '<p class="v385-note">This tablet could not be loaded. '
        + 'Check your connection and try again — nothing has been lost.</p>'
        + '<button type="button" class="v385-btn v385-big" id="v386-retry">Try again</button>';
      var r = body.querySelector("#v386-retry");
      if (r) r.addEventListener("click", function () { renderDetail(id); });
    });
  }
  function inspectPhoto(p) {
    if (p && window.__v383 && window.__v383.openInspectorAtItem) {
      try { window.__v383.openInspectorAtItem({ key: "tab:" + p.origIndex }); return; }
      catch (e) {}
    }
    if (window.__v383 && window.__v383.openDeck) window.__v383.openDeck("tablets");
  }
  function openInReader(id) {
    if (window.__v383 && window.__v383.openTextById) {
      window.__v383.openTextById(id); return;
    }
    if (window.__atlasOpenText) window.__atlasOpenText({ openId: id });
  }

  /* ---------------- route sync / back stack ---------------- */
  function goBack() {
    if (stackDepth > 0) { stats.backReturns++; history.back(); }
    else {
      allowNav(); intended = false; hideSection();
      writeHistory("replaceState", null, "#/home");
    }
  }
  function closeSectionViaStack() {
    if (stackDepth > 1) { stats.backReturns++; history.go(-stackDepth); }
    else goBack();
  }
  function sync() {
    var hash = location.hash || "";
    var route = parseRoute(hash);
    if (route) {
      intended = true;
      if (hash !== lastHash) {
        /* Forward/back within the family: recompute depth from the route
           when arriving by popstate (our pushes keep it exact otherwise). */
        if (route.id) stackDepth = Math.max(stackDepth, 2);
        else if (stackDepth > 1 && lastHash.indexOf("#/cuneiform/") === 0)
          stackDepth = 1;
      }
      var api = window.__v385cuneiform;
      if (route.id) {
        if (!sectionOpen() && api) api.open(route.id);
        if (!bootDetail && detailRenderedFor !== route.id && sectionOpen())
          renderDetail(route.id);
      } else {
        detailRenderedFor = null;
        if (!sectionOpen() && api) api.open(null);
        else if (sectionOpen() && api &&
                 document.querySelector("#v385-body .v385-detail"))
          api.open(null);            // back from detail: re-render the list
      }
    } else if (intended || sectionOpen()) {
      if (/^#\/(text|record|swipe)\//.test(hash)) {
        /* Reader/record/deck above the section: keep it open underneath,
           Back returns to the cuneiform hash and sync re-shows it. */
      } else {
        intended = false;
        stackDepth = 0;
        if (sectionOpen()) hideSection();
      }
    }
    lastHash = hash;
  }
  /* Synchronous, and registered in <head> before the app's own popstate
     handler: intended must be set before that handler can rewrite the
     hash away from a Forward navigation back into the section. */
  window.addEventListener("popstate", sync);
  window.addEventListener("hashchange", sync);

  /* v385 loads deferred; poll briefly so a cold deep-link opens even if
     its own 700ms route tick is beaten by something else. */
  var polls = 0;
  var poll = setInterval(function () {
    if (window.__v385cuneiform) { sync(); clearInterval(poll); }
    else if (++polls > 150) clearInterval(poll);
  }, 100);

  /* ---------------- click / key interception ---------------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    /* Synthetic nav clicks (late boot layers clicking Home) never yank
       the reader out of an intended cuneiform route. */
    if (!e.isTrusted && intended && Date.now() > allowUntil &&
        t.closest("[data-bnav], [data-nav]")) {
      e.preventDefault(); e.stopPropagation();
      stats.blockedSyntheticNav++;
      return;
    }
    /* Close: use the stack, never v385's replaceState to #/texts. */
    if (t.closest("#v385-close")) {
      e.preventDefault(); e.stopPropagation();
      closeSectionViaStack();
      return;
    }
    /* Detail back (v385-rendered detail): stack, not replaceState. */
    if (t.closest("#v385-back") && stackDepth > 0 &&
        !t.closest("[data-v386-detail]")) {
      e.preventDefault(); e.stopPropagation();
      goBack();
      return;
    }
    /* Card / honest-plate tap in slim mode: push a detail entry and
       render from the verified shard (v385 would render stub lines). */
    var opener = t.closest("[data-v385-open]");
    if (opener && !bootDetail && sectionOpen()) {
      var id = opener.getAttribute("data-v385-open");
      if (id) {
        e.preventDefault(); e.stopPropagation();
        prefetch("detail-tap");
        if (location.hash !== "#/cuneiform/" + id) {
          writeHistory("pushState", { v386: "detail", id: id },
                       "#/cuneiform/" + id);
          stackDepth = 2;
          lastHash = location.hash;
        }
        renderDetail(id);
        return;
      }
    }
    /* Door tap: record intent; v385 pushes the section entry itself. */
    if (t.closest(".v385-door, .v385-alldoor")) {
      intended = true;
      if (stackDepth === 0) stackDepth = 1;
      prefetch("door-click");
      return;
    }
    /* Trusted navigation away: allow rewrites, close the section. */
    var nav = t.closest("[data-bnav], [data-nav], a[href^='#/']");
    if (nav && e.isTrusted) {
      var href = nav.getAttribute && nav.getAttribute("href");
      if (!href || !/^#\/cuneiform/.test(href)) {
        allowNav();
        if (intended && !t.closest("#v385-cuneiform")) {
          intended = false; stackDepth = 0;
          if (sectionOpen()) hideSection();
        }
      }
    }
  }, true);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sectionOpen() &&
        !document.querySelector("#v383-insp:not([hidden]), #v383-deck:not([hidden]), #v383-reader:not([hidden])")) {
      e.preventDefault(); e.stopPropagation();
      closeSectionViaStack();
    }
  }, true);

  /* Left-edge swipe inside a detail = Back (in-section back gesture).
     Starts within 24px of the left edge, travels >80px right, mostly
     horizontal. The rail/list scroll and inspector pinch are untouched. */
  var edgeStart = null;
  document.addEventListener("pointerdown", function (e) {
    edgeStart = (sectionOpen() && detailRenderedFor && e.clientX <= 24)
      ? { x: e.clientX, y: e.clientY } : null;
  }, { capture: true, passive: true });
  document.addEventListener("pointerup", function (e) {
    if (!edgeStart) return;
    var dx = e.clientX - edgeStart.x, dy = e.clientY - edgeStart.y;
    edgeStart = null;
    if (dx > 80 && Math.abs(dx) > Math.abs(dy) * 2) goBack();
  }, { capture: true, passive: true });

  /* ---------------- zero-count null skeleton ---------------- */
  var ZERO_COUNT = /\b0\s+(plates|cuneiform|tablets|photographs|texts)\b|\(\s*0\s*\)|\b(All|Tablets|Bibles|Texts)\s+0\b/;
  function maskZeroCounts(root) {
    var nodes = (root || document).querySelectorAll(
      "[data-v385-door-count], #v383-door small, #v383-deck .filters button, " +
      "#v385-cuneiform .v385-count b");
    nodes.forEach(function (el) {
      var text = el.textContent || "";
      if (!ZERO_COUNT.test(text) || el.dataset.v386Skeleton) return;
      el.dataset.v386Skeleton = "1";
      el.setAttribute("aria-busy", "true");
      el.classList.add("v386-skeleton");
      el.textContent = text.replace(/\b0(?=[\s·,)])/, "…");
      stats.zeroCountsMasked++;
    });
  }

  /* ---------------- overlay inert + focus discipline ---------------- */
  var OVERLAYS = ["v383-reader", "v383-insp", "v383-deck", "v385-cuneiform"];
  function topOverlay() {
    for (var i = 0; i < OVERLAYS.length; i++) {
      var el = document.getElementById(OVERLAYS[i]);
      if (el && !el.hidden && getComputedStyle(el).display !== "none")
        return el;
    }
    return null;
  }
  function applyInert() {
    var top = topOverlay();
    if (!document.body) return;
    Array.prototype.forEach.call(document.body.children, function (child) {
      if (child === top || child.tagName === "SCRIPT" ||
          child.tagName === "STYLE" || child.tagName === "LINK") {
        if (child.inert) child.inert = false;
        return;
      }
      /* Sheets/menus are body children too: inert behind a modal is the
         point. The top overlay itself is never inert. */
      child.inert = !!top;
    });
    document.documentElement.classList.toggle("v386-modal-open", !!top);
  }
  document.addEventListener("focusin", function (e) {
    var top = topOverlay();
    if (top && !top.contains(e.target)) {
      var btn = top.querySelector("button:not([disabled])");
      if (btn) btn.focus({ preventScroll: true });
    }
  }, true);

  /* ---------------- gesture lock + swipe bounds ---------------- */
  var inspPointers = new Set(), pinchLocked = false, suppressClickUntil = 0;
  document.addEventListener("pointerdown", function (e) {
    var insp = document.getElementById("v383-insp");
    if (!insp || insp.hidden || !insp.contains(e.target)) return;
    inspPointers.add(e.pointerId);
    if (inspPointers.size >= 2 && !pinchLocked) {
      pinchLocked = true;
      stats.gestureLocks++;
      insp.classList.add("v386-gesture-lock");
    }
  }, true);
  function pointerEnd(e) {
    if (!inspPointers.has(e.pointerId)) return;
    inspPointers.delete(e.pointerId);
    if (pinchLocked && inspPointers.size === 0) {
      pinchLocked = false;
      suppressClickUntil = Date.now() + 350;
      var insp = document.getElementById("v383-insp");
      if (insp) insp.classList.remove("v386-gesture-lock");
    }
  }
  document.addEventListener("pointerup", pointerEnd, true);
  document.addEventListener("pointercancel", pointerEnd, true);
  document.addEventListener("click", function (e) {
    var insp = document.getElementById("v383-insp");
    if (insp && !insp.hidden && insp.contains(e.target) &&
        Date.now() < suppressClickUntil &&
        !e.target.closest("button, a")) {
      e.preventDefault(); e.stopPropagation();
    }
  }, true);
  ["gesturestart", "gesturechange", "gestureend"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var insp = document.getElementById("v383-insp");
      if (insp && !insp.hidden) e.preventDefault();
    }, { passive: false });
  });

  /* Swipe-follow clamp: the loupe layer translates the card with the
     finger (dx * 0.55, unbounded). Clamp any scale-1 translateX on the
     inspector/deck card to ±45% of the stage width. */
  var clamping = false;
  function clampSwipe(card) {
    if (clamping || !card || !card.style) return;
    var m = (card.style.transform || "").match(
      /^translateX\((-?[\d.]+)px\)$/);
    if (!m) return;
    var stage = card.closest("#v383-stage, #v383-deck, .stage");
    var w = stage ? stage.getBoundingClientRect().width : window.innerWidth;
    var limit = w * 0.45, x = parseFloat(m[1]);
    if (Math.abs(x) <= limit) return;
    clamping = true;
    card.style.transform = "translateX(" + (x > 0 ? limit : -limit) + "px)";
    stats.swipeClamps++;
    clamping = false;
  }

  /* ---------------- observers ---------------- */
  var lastMask = 0;
  function watch() {
    if (!document.body) return;
    new MutationObserver(function (mutations) {
      var needInert = false, needMask = false, stubCheck = false;
      mutations.forEach(function (mu) {
        if (mu.type === "attributes" && mu.attributeName === "hidden")
          needInert = true;
        if (mu.type === "attributes" && mu.attributeName === "style")
          clampSwipe(mu.target);
        if (mu.type === "childList") {
          needMask = true;
          var sec = sectionEl();
          if (sec && (mu.target === sec || sec.contains(mu.target)))
            stubCheck = true;
        }
      });
      /* Zero-count masking is throttled: boot mutates the DOM constantly
         and a full-document scan per batch would starve the main thread. */
      if (needMask && Date.now() - lastMask > 600) {
        lastMask = Date.now();
        maskZeroCounts(document);
      }
      if (stubCheck) {
        /* Stub-detail guard: v385 rendered a detail from slim stubs
           (its route tick beats us) — replace with the shard render. */
        var route = parseRoute(location.hash);
        if (route && route.id && !bootDetail && sectionOpen() &&
            document.querySelector("#v385-body .v385-detail:not([data-v386-detail])")) {
          /* Even if we already rendered this id: v385's route tick can
             overwrite the shard render with a stub detail afterwards.
             Its internal detailId is then set, so it will not repeat. */
          stats.stubOverwrites++;
          detailRenderedFor = null;
          renderDetail(route.id);
        }
      }
      if (needInert) applyInert();
    }).observe(document.body, {
      childList: true, subtree: true,
      attributes: true, attributeFilter: ["hidden", "style"]
    });
    maskZeroCounts(document);
    applyInert();
    /* If v385 closeSection() is called programmatically, its replaceState
       to #/texts is guard-blocked and the section hides with a cuneiform
       hash. Treat hidden-while-intended as an intentional close. */
    var secWatch = setInterval(function () {
      var sec = sectionEl();
      if (!sec) return;
      if (intended && sec.hidden && parseRoute(location.hash) &&
          !document.querySelector("#v383-insp:not([hidden])") &&
          window.__v385cuneiform && polls > 5) {
        /* Only after the section has been open once: track via dataset. */
        if (sec.dataset.v386WasOpen) {
          intended = false; stackDepth = 0; allowNav();
          writeHistory("replaceState", null, "#/home");
          delete sec.dataset.v386WasOpen;
        }
      }
      if (!sec.hidden) sec.dataset.v386WasOpen = "1";
    }, 500);
    setTimeout(function () { clearInterval(secWatch); }, 120000);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", watch);
  else watch();


  /* ---------------- true hi-res tile loupe + pinch sharpening ----------
     Jake's video P0: loupe distorted/pixely, pinch would not zoom the
     picture, duplicate zoom bars/captions bled over the image, counter
     truncated, zoom % changed without the image scaling.
     Lane B staged 725 natural-resolution tiles (512px pyramid s1/s2/s4)
     for the exact tablets; data/atlas-cuneiform-v386-tiles.json carries
     the 15 primary, aspect-verified (<=1% error) entries that match a
     current v385 photograph. The loupe renders those tiles at natural
     resolution, aspect locked by construction (explicit tile w/h from
     natural tile dims), magnification capped so display px per natural
     px never exceeds 1 — no upscale, no pixelation, no distortion.
     Pinch zoom swaps the inspector image to the staged hi-res file
     (same aspect) once scale > 1, so the picture itself sharpens. */
  var TILES_URL = BASE + "assets/data/atlas-cuneiform-v386-tiles.json";
  var tilesP = null, tileEntries = null, currentTileEntry = null;
  var tilePool = {};
  function loadTiles() {
    if (!tilesP) {
      tilesP = origFetch(TILES_URL + buildQuery())
        .then(function (r) { if (!r.ok) throw new Error("tiles " + r.status); return r.json(); })
        .then(function (d) {
          if (d.build && pageBuild() && d.build !== pageBuild())
            throw new Error("tiles build mismatch");
          tileEntries = d.entries || [];
          return tileEntries;
        })
        .catch(function (e) { tilesP = null; tileEntries = []; throw e; });
    }
    return tilesP;
  }
  function matchTileEntry(img) {
    if (!img || !tileEntries) return null;
    var srcs = [img.currentSrc || "", img.src || "",
                img.getAttribute("data-hires") || ""];
    for (var i = 0; i < tileEntries.length; i++) {
      var bases = [tileEntries[i].currentFile.split("/").pop(),
                   (tileEntries[i].imageFile || "").split("/").pop()];
      for (var j = 0; j < srcs.length; j++)
        for (var k = 0; k < bases.length; k++)
          if (srcs[j] && bases[k] && srcs[j].indexOf(bases[k]) >= 0) return tileEntries[i];
    }
    return null;
  }
  function inspectorImg() {
    var insp = document.getElementById("v383-insp");
    return insp ? insp.querySelector("#v383-icard img") : null;
  }
  function refreshTileEntry() {
    var img = inspectorImg();
    if (!img) return;
    loadTiles().then(function () {
      var m = matchTileEntry(img);
      if (m) currentTileEntry = m;
      else if (img.dataset.v386HiresFor) { /* keep entry across our swap */ }
      else currentTileEntry = null;
      renderTileLens();
      maybeSwapHires();
    }).catch(function () {});
  }
  function maybeSwapHires() {
    var img = inspectorImg(), e = currentTileEntry;
    if (!img || !e || !window.__v385 || !window.__v385.state) return;
    if (window.__v385.state.scale <= 1.01) return;
    if (img.dataset.v386HiresFor === e.currentFile) return;
    var url = BASE + "assets/hires/" + e.imageFile.split("/").pop();
    var probe = new Image();
    probe.onload = function () {
      var cur = inspectorImg();
      if (cur === img && currentTileEntry === e) {
        img.dataset.v386HiresFor = e.currentFile;
        img.src = url;               // same aspect: no distortion
        stats.hiresSwaps++;
        stats.hiresNatural = e.naturalWidth + "x" + e.naturalHeight;
      }
    };
    probe.src = url;
  }
  function renderTileLens() {
    var insp = document.getElementById("v383-insp");
    if (!insp || insp.hidden) return;
    var lens = insp.querySelector(".v385-lens");
    if (!lens || lens.hidden) return;
    var e = currentTileEntry;
    var layer = lens.querySelector(".v386-tile-layer");
    var lensImg = lens.querySelector(".v385-lens-img");
    if (!e || !window.__v385 || !window.__v385.painted) {
      if (layer) layer.style.display = "none";
      if (lensImg) lensImg.style.visibility = "";
      return;
    }
    var fx = parseFloat(lens.dataset.fx), fy = parseFloat(lens.dataset.fy);
    if (!isFinite(fx) || !isFinite(fy)) return;
    var p = window.__v385.painted();
    var scale = window.__v385.state.scale;
    /* display px per natural px in the lens, capped at 1 (never upscale
       beyond natural resolution — that is the pixelation Jake saw) */
    var z = p.w * scale * 2.5 / e.naturalWidth;
    var capped = z > 1;
    if (capped) z = 1;
    var sf = z > 0.5 ? 1 : (z > 0.25 ? 2 : 4);
    var level = null;
    e.levels.forEach(function (l) { if (l.scaleFactor === sf) level = l; });
    if (!level) level = e.levels[0];
    sf = level.scaleFactor;
    if (!layer) {
      layer = document.createElement("div");
      layer.className = "v386-tile-layer";
      lens.insertBefore(layer, lens.querySelector(".v385-lens-tag"));
    }
    layer.style.display = "";
    if (lensImg) lensImg.style.visibility = "hidden";
    var d = lens.offsetWidth, r = d / 2;
    var cxNat = fx * e.naturalWidth, cyNat = fy * e.naturalHeight;
    var halfNat = r / z;
    var x0 = Math.max(0, Math.floor((cxNat - halfNat) / (512 * sf)));
    var x1 = Math.min(level.cols - 1,
                      Math.floor((cxNat + halfNat) / (512 * sf)));
    var y0 = Math.max(0, Math.floor((cyNat - halfNat) / (512 * sf)));
    var y1 = Math.min(level.rows - 1,
                      Math.floor((cyNat + halfNat) / (512 * sf)));
    var seen = {}, count = 0;
    for (var tx = x0; tx <= x1; tx++) {
      for (var ty = y0; ty <= y1; ty++) {
        var key = level.template + "|" + tx + "|" + ty;
        seen[key] = true; count++;
        var tile = tilePool[key];
        if (!tile) {
          tile = document.createElement("img");
          tile.className = "v386-tile";
          tile.alt = "";
          tile.decoding = "async";
          tile.src = BASE + "assets/" +
            level.template.replace("{x}", tx).replace("{y}", ty);
          tilePool[key] = tile;
        }
        if (tile.parentNode !== layer) layer.appendChild(tile);
        var tileNatW = Math.min(512, level.width - tx * 512) * sf;
        var tileNatH = Math.min(512, level.height - ty * 512) * sf;
        tile.style.width = (tileNatW * z) + "px";
        tile.style.height = (tileNatH * z) + "px";
        tile.style.left = (r - (cxNat - tx * 512 * sf) * z) + "px";
        tile.style.top = (r - (cyNat - ty * 512 * sf) * z) + "px";
        tile.dataset.natW = tileNatW; tile.dataset.natH = tileNatH;
      }
    }
    Array.prototype.forEach.call(layer.querySelectorAll(".v386-tile"),
      function (tile) {
        var keep = false;
        for (var k in seen) if (tilePool[k] === tile) keep = true;
        if (!keep) tile.remove();
      });
    var tag = lens.querySelector(".v385-lens-tag");
    var trueMag = scale * (z * e.naturalWidth / (p.w * scale));
    if (tag) tag.textContent = (Math.round(trueMag * 10) / 10) + "×";
    stats.tileLensRenders++;
    stats.tileLensTiles = count;
    stats.tileLensEntry = e.work + " " + (e.tablet || "");
    stats.tileLensZ = Math.round(z * 1000) / 1000;
    stats.tileLensCapped = capped;
    stats.tileLensLevel = sf;
  }
  /* Duplicate zoom bars / captions + overlay bleed guard: one zoom bar,
     one plaque, no repeated caption blocks inside the inspector/deck. */
  function dedupeOverlays() {
    ["v383-insp", "v383-deck"].forEach(function (id) {
      var root = document.getElementById(id);
      if (!root) return;
      [".v385-zoombar", ".plaque"].forEach(function (sel) {
        var nodes = root.querySelectorAll(sel);
        for (var i = 1; i < nodes.length; i++) {
          nodes[i].remove();
          stats.duplicateOverlaysRemoved++;
        }
      });
      var plaque = root.querySelector(".plaque");
      if (plaque) {
        var seenText = {};
        Array.prototype.forEach.call(
          plaque.querySelectorAll("p, small, b"), function (el) {
            var t = (el.textContent || "").replace(/\s+/g, " ").trim();
            if (t.length < 24) return;
            if (seenText[t]) { el.remove(); stats.duplicateOverlaysRemoved++; }
            else seenText[t] = true;
          });
      }
    });
  }
  var lastDedupe = 0;
  function watchInspector() {
    if (!document.body) return;
    new MutationObserver(function (mutations) {
      var insp = document.getElementById("v383-insp");
      if (!insp) return;
      var relevant = false;
      mutations.forEach(function (mu) {
        if (mu.target === insp || insp.contains(mu.target)) relevant = true;
      });
      if (!relevant) return;
      if (Date.now() - lastDedupe > 800) {
        lastDedupe = Date.now();
        dedupeOverlays();
      }
      if (!insp.hidden) { refreshTileEntry(); renderTileLens(); }
    }).observe(document.body, {
      childList: true, subtree: true, attributes: true,
      attributeFilter: ["hidden", "style", "data-fx", "data-fy", "src"]
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", watchInspector);
  else watchInspector();

  /* ---------------- truth / diagnostics ---------------- */
  function truth() {
    var out = {
      version: stats.version,
      pageBuildId: pageBuild(),
      manifestBuild: manifest ? (manifest.build || null) : null,
      contractOk: contractOk,
      counts: indexData ? indexData.counts : null,
      expected: EXPECT,
      mode: stats.mode,
      stats: stats
    };
    if (window.caches && caches.keys) {
      return caches.keys().then(function (names) {
        out.caches = names;
        out.cacheBuilds = names.map(function (n) {
          var m = n.match(/atlas-[a-z]+-(.+)$/);
          return m ? m[1] : n;
        }).filter(function (v, i, a) { return a.indexOf(v) === i; });
        return out;
      }).catch(function () { return out; });
    }
    return Promise.resolve(out);
  }

  window.__v386 = {
    version: stats.version, stats: stats, sync: sync, prefetch: prefetch,
    renderDetail: renderDetail, truth: truth,
    loadIndex: loadIndex, loadManifest: loadManifest,
    loadDetailShard: loadDetailShard, loadPhotos: loadPhotos, photoFor: photoFor,
    intended: function () { return intended; },
    stackDepth: function () { return stackDepth; }
  };
})();
