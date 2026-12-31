/* Atlas v339 Lane 16 — Map & Time: duration bands / play sweep /
   semantic zoom / layers (wing · grade · photo).
   Additive, deferred, single-file drop-in (lane5 pattern): no package
   file is edited by this lane. It works with the existing app.js /
   map.js globals (RECORDS, mapState, cam, setMapYear, stopPlay,
   yearToPos/posToYear, AtlasFlatMap.flatProject) and only wraps two
   app functions, guarded + idempotent, to make the photo layer real:
   visibleRecordsAtCursor (post-filter) and mapFilterSignature
   (cache key must see the photo mode, or refreshMap would serve a
   stale pin list). Everything else is new DOM beside existing DOM.
   Palette: bronze / olive / gold only — no blue, no teal.
   Boot cost: zero until app globals + hosts exist (poll, then stop);
   no work at cold boot, nothing on the home view. */
(function () {
  "use strict";

  /* ================= pure core (headless-tested) ================= */

  var WINGS = ["civilisation", "humans", "discovery", "technology", "texts", "unresolved"];
  var WING_LABEL = {
    civilisation: "Civilisations", humans: "Ancient humans", discovery: "Discoveries",
    technology: "Tools & technology", texts: "Texts & scripts", unresolved: "Unresolved archive"
  };
  /* bronze/olive/gold family only (existing COLL_COLOR technology
     orange is deliberately not reused here). */
  var WING_COLOR = {
    civilisation: "#C9A227", humans: "#7A8B3D", discovery: "#B08D57",
    technology: "#8A5A2B", texts: "#A67C2E", unresolved: "#8A7D6B"
  };
  var GRADES = [
    { key: "established", label: "Established" },
    { key: "strong", label: "Strongly supported" },
    { key: "caution", label: "Disputed / provisional / superseded" },
    { key: "retracted", label: "Retracted" }
  ];

  /* A record's dated span(s): every dating with a start year becomes
     [start, end||start]; overlapping/touching intervals merge, so a
     long-lived record reads as one honest band, never as a point and
     never as several double-counted bars. Undated => [] (disclosed
     by callers, never plotted as a span). */
  function recordSpans(r) {
    var iv = [];
    ((r && r.datings) || []).forEach(function (d) {
      if (!d || d.start_year == null) return;
      var s = +d.start_year, e = d.end_year != null ? +d.end_year : s;
      if (!isFinite(s) || !isFinite(e)) return;
      if (e < s) { var t = s; s = e; e = t; }
      iv.push([s, e]);
    });
    iv.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var out = [];
    iv.forEach(function (p) {
      var last = out[out.length - 1];
      if (last && p[0] <= last[1]) { if (p[1] > last[1]) last[1] = p[1]; }
      else out.push([p[0], p[1]]);
    });
    return out;
  }

  function spanSummary(records) {
    var s = { total: 0, dated: 0, undated: 0, pointOnly: 0, multiSpan: 0, spans: 0 };
    (records || []).forEach(function (r) {
      s.total++;
      var sp = recordSpans(r);
      if (!sp.length) { s.undated++; return; }
      s.dated++; s.spans += sp.length;
      if (sp.length > 1) s.multiSpan++;
      if (sp.every(function (p) { return p[0] === p[1]; })) s.pointOnly++;
    });
    return s;
  }

  /* Semantic zoom tiers. Cluster radius + geo-label gates mirror the
     shipped app.js values (clusterRadiusPx 28/26/20/0, ocean >=2.2,
     country >=3.2, cluster dissolve >=4) so the readout never lies
     about what the canvas is doing; pin-name labels are the new
     layer and only appear once pins have room to carry them. */
  function tierForZoom(s) {
    s = +s || 1;
    if (s < 1.4) return { key: "world", label: "World view", clusterPx: 28, geo: "none", pinLabelCap: 0,
      note: "clusters merge crowded pins — zoom in for names" };
    if (s < 2.2) return { key: "continental", label: "Continental view", clusterPx: 26, geo: "none", pinLabelCap: 0,
      note: "clusters still merge crowded pins — zoom in for names" };
    if (s < 3.2) return { key: "regional", label: "Regional view", clusterPx: 20, geo: "ocean", pinLabelCap: 6,
      note: "ocean names and the clearest pin names appear" };
    if (s < 4) return { key: "local", label: "Local view", clusterPx: 20, geo: "ocean+country", pinLabelCap: 10,
      note: "country and pin names appear; clusters are dissolving" };
    return { key: "site", label: "Site view", clusterPx: 0, geo: "ocean+country", pinLabelCap: 14,
      note: "clusters dissolved — every pin stands alone" };
  }

  /* Play sweep in slider-position space (the era-anchor scale), so
     7M years of deep time and the last 3,000 years both get screen
     time. Pure stepper: advance(dtMs) -> {pos, done}. */
  var SWEEP_BASE_MS = 24000; /* full 0->1 sweep at 1x */
  function createSweep(fromPos, speed) {
    var pos = Math.max(0, Math.min(1, +fromPos || 0));
    var rate = (speed > 0 ? speed : 1) / SWEEP_BASE_MS; /* pos per ms */
    return {
      pos: function () { return pos; },
      setSpeed: function (v) { if (v > 0) rate = v / SWEEP_BASE_MS; },
      advance: function (dtMs) {
        pos = Math.min(1, pos + rate * Math.max(0, dtMs || 0));
        return { pos: pos, done: pos >= 1 };
      }
    };
  }
  /* Reduced-motion play: one era anchor per tap, no animation.
     Anchors mirror app.js ERA_ANCHORS positions. */
  var ERA_POS = [0, 0.18, 0.38, 0.58, 0.72, 0.82, 0.90, 0.96, 1];
  function nextAnchorPos(pos) {
    for (var i = 0; i < ERA_POS.length; i++) if (ERA_POS[i] > pos + 1e-9) return ERA_POS[i];
    return null; /* at today: caller wraps to 0 explicitly */
  }

  /* Photo predicate factory: deps injected so the logic is testable
     and so we reuse the app's own visibility rules (visibleMedia
     honours PHOTO_WITHHELD / suppress lists; RECORD_PHOTOS is the
     exact-photo registry). Cached per record id + media length, so
     library hydration (media arrays growing) invalidates naturally. */
  function makeHasPhoto(deps) {
    var cache = {};
    return function hasPhoto(r) {
      if (!r) return false;
      var n = (r.media || []).length;
      var hit = cache[r.id];
      if (hit && hit.n === n) return hit.v;
      var v = false;
      try { v = !!(deps.visibleMedia && deps.visibleMedia(r).length); } catch (e) { v = false; }
      if (!v && deps.recordPhotos && deps.recordPhotos[r.id] &&
          !(deps.withheld && deps.withheld[r.id])) v = true;
      cache[r.id] = { n: n, v: v };
      return v;
    };
  }
  function photoMatch(mode, has) {
    if (mode === "with") return !!has;
    if (mode === "without") return !has;
    return true; /* "all" */
  }
  function filterByPhoto(list, mode, hasPhoto) {
    if (mode === "all" || !list) return list;
    return list.filter(function (r) { return photoMatch(mode, hasPhoto(r)); });
  }
  function photoCounts(records, hasPhoto) {
    var c = { total: 0, with: 0, without: 0 };
    (records || []).forEach(function (r) {
      c.total++;
      if (hasPhoto(r)) c.with++; else c.without++;
    });
    return c;
  }

  /* Pin-label placement: greedy, cap + collision boxes, in the order
     given (caller sorts selected first, then by title for stability).
     Pure geometry — the DOM overlay is a thin shell over this. */
  function placeLabels(cands, cap, stageW, stageH) {
    var placed = [], boxes = [];
    for (var i = 0; i < cands.length && placed.length < cap; i++) {
      var c = cands[i];
      var w = Math.min(150, 14 + c.title.length * 6.2), h = 18;
      var x = c.x + 10, y = c.y - h / 2;
      if (x + w > stageW - 4) x = c.x - 10 - w;         /* flip west */
      if (x < 4 || y < 4 || y + h > stageH - 4) continue;
      var clash = false;
      for (var j = 0; j < boxes.length; j++) {
        var b = boxes[j];
        if (x < b.x + b.w + 4 && x + w + 4 > b.x && y < b.y + b.h + 3 && y + h + 3 > b.y) { clash = true; break; }
      }
      if (clash) continue;
      boxes.push({ x: x, y: y, w: w, h: h });
      placed.push({ id: c.id, title: c.title, x: x, y: y, w: w });
    }
    return placed;
  }

  var core = {
    WINGS: WINGS, WING_LABEL: WING_LABEL, WING_COLOR: WING_COLOR, GRADES: GRADES,
    recordSpans: recordSpans, spanSummary: spanSummary, tierForZoom: tierForZoom,
    createSweep: createSweep, nextAnchorPos: nextAnchorPos, ERA_POS: ERA_POS,
    makeHasPhoto: makeHasPhoto, photoMatch: photoMatch,
    filterByPhoto: filterByPhoto, photoCounts: photoCounts, placeLabels: placeLabels
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = core; return; }
  if (typeof window === "undefined" || typeof document === "undefined") return;

  /* ================= browser shell ================= */

  var photoMode = "all";           /* all | with | without */
  var hasPhoto = null;             /* built once app globals exist */
  var spansCache = null, spansCacheN = -1;
  var sweep = null, sweepSpeed = 1, sweepToken = 0, lastApply = 0, lastTs = 0;
  var mounted = false;

  function g(name) { try { return window[name]; } catch (e) { return undefined; } }
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function ready() {
    return Array.isArray(g("RECORDS")) && g("mapState") &&
      typeof g("setMapYear") === "function" && typeof g("yearToPos") === "function" &&
      document.getElementById("map-timebar") && document.getElementById("t-slider");
  }
  function located() {
    return g("RECORDS").filter(function (r) {
      return r.place && r.place.latitude != null && r.place.longitude != null;
    });
  }
  function spansById() {
    var recs = g("RECORDS");
    if (spansCache && spansCacheN === recs.length) return spansCache;
    spansCache = {}; spansCacheN = recs.length;
    recs.forEach(function (r) { spansCache[r.id] = recordSpans(r); });
    return spansCache;
  }
  /* Records the bands describe: located + passing the wing/grade/
     lens/photo layers (era is the cursor line, not a filter here —
     the whole point of a band is seeing spans the cursor has not
     reached yet). */
  function bandRecords() {
    var ms = g("mapState");
    return located().filter(function (r) {
      if (ms && ms.filter) {
        if (ms.filter.collections && !ms.filter.collections[r.collection]) return false;
        if (typeof g("classMatch") === "function" && !g("classMatch")(r)) return false;
        if (typeof g("lensMatch") === "function" && !g("lensMatch")(r)) return false;
      }
      return photoMatch(photoMode, hasPhoto(r));
    });
  }

  var CSS = [
    ".l16-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}",
    ".l16-btn{min-height:44px;padding:8px 14px;border-radius:999px;cursor:pointer;font:inherit;font-weight:700;",
    "border:1px solid var(--bronze-dim,#8A6D3F);background:var(--bg-surface,#FFF8EA);color:var(--ink,#241C12)}",
    ".l16-btn[aria-pressed=\"true\"]{background:#C9A227;border-color:#8A6D3F;color:#241C12}",
    ".l16-btn[aria-pressed=\"false\"]{opacity:.72}",
    ".l16-speed{flex:1 1 60px}",
    ".l16-note{font-size:13px;line-height:1.45;margin:4px 0;color:var(--ink2,#5A4A33)}",
    ".l16-bands{width:100%;height:64px;display:block;border:1px solid var(--bronze-dim,#8A6D3F);",
    "border-radius:10px;background:var(--bg-subtle,#F3EAD2)}",
    ".l16-tier{position:absolute;left:10px;bottom:10px;z-index:6;pointer-events:none;max-width:calc(100% - 20px);",
    "background:rgba(24,20,15,.88);color:#EDE7D8;border:1px solid rgba(201,162,39,.65);border-radius:999px;",
    "padding:6px 12px;font-size:12.5px;font-weight:700;line-height:1.3}",
    ".l16-pinlabel{position:absolute;z-index:5;pointer-events:none;white-space:nowrap;overflow:hidden;",
    "text-overflow:ellipsis;background:rgba(24,20,15,.82);color:#EDE7D8;border:1px solid rgba(176,141,87,.7);",
    "border-radius:6px;padding:1px 6px;font-size:11.5px;font-weight:700;line-height:16px;height:18px;box-sizing:border-box}",
    ".l16-layers h4{margin:14px 0 4px}",
    ".l16-count{font-variant-numeric:tabular-nums;opacity:.85;margin-left:4px}"
  ].join("");

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---- (1) duration bands ---- */
  function drawBands(canvas, xFn, clip) {
    var recs = bandRecords(), spans = spansById();
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = canvas.clientWidth || 340, H = 64;
    if (canvas.width !== Math.round(W * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = H * dpr; }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var rowH = H / WINGS.length, drawn = 0, offScale = 0;
    recs.forEach(function (r) {
      var row = WINGS.indexOf(r.collection);
      if (row < 0) return;
      var y = row * rowH + rowH / 2;
      ctx.fillStyle = WING_COLOR[r.collection] || "#B08D57";
      (spans[r.id] || []).forEach(function (p) {
        var s = p[0], e = p[1];
        if (clip) {
          if (e < clip[0] || s > clip[1]) { offScale++; return; }
          s = Math.max(s, clip[0]); e = Math.min(e, clip[1]);
        }
        var x0 = xFn(s) * W, x1 = xFn(e) * W;
        /* a true point dating still gets a visible 3px tick, and the
           caption says point-only records are ticks, not spans */
        ctx.globalAlpha = 0.75;
        ctx.fillRect(x0, y - 1.6, Math.max(3, x1 - x0), 3.2);
        drawn++;
      });
    });
    ctx.globalAlpha = 1;
    /* era-range shading + cursor, map strip only (clip==null) */
    var ms = g("mapState");
    if (!clip && ms) {
      var ytp = g("yearToPos");
      if (ms.eraRange) {
        ctx.fillStyle = "rgba(201,162,39,.20)";
        var ax = ytp(ms.eraRange[0]) * W, bx = ytp(ms.eraRange[1]) * W;
        ctx.fillRect(ax, 0, Math.max(2, bx - ax), H);
      } else if (!ms.allEras && ms.year != null) {
        ctx.fillStyle = "#6E4E1B";
        ctx.fillRect(ytp(ms.year) * W - 1, 0, 2, H);
      }
    }
    return { records: recs, spansDrawn: drawn, offScale: offScale };
  }
  function bandCaption(recs, extra) {
    var s = spanSummary(recs);
    return "Duration bands — one row per wing, each mark is a record's dated span (merged where datings overlap), not a point: " +
      s.dated.toLocaleString("en-GB") + " dated of " + s.total.toLocaleString("en-GB") +
      " pinned records in the current layers" +
      (s.pointOnly ? "; " + s.pointOnly + " carry a single-year dating and show as ticks" : "") +
      "; " + s.undated.toLocaleString("en-GB") +
      " undated pinned records have no span to draw and are never given one" +
      (extra || "") + ".";
  }

  /* ---- (2) play sweep ---- */
  function sweepBtn() { return document.getElementById("l16-sweep"); }
  function setSweepLabel() {
    var b = sweepBtn(); if (!b) return;
    var ms = g("mapState");
    var playing = !!(sweep && ms && ms.playing);
    b.setAttribute("aria-pressed", playing ? "true" : "false");
    b.textContent = reducedMotion()
      ? "Step through eras ▸"
      : (playing ? "❚❚ Pause sweep" : (sweep ? "▶ Resume sweep" : "▶ Play — sweep the years"));
  }
  function stopSweep(announce) {
    sweepToken++;
    var ms = g("mapState");
    if (ms && ms.playing && typeof g("stopPlay") === "function") g("stopPlay")();
    if (announce) status(announce);
    setSweepLabel();
  }
  function status(msg) {
    var s = document.getElementById("l16-status");
    if (s) s.textContent = msg;
  }
  function startSweep() {
    var ms = g("mapState");
    if (typeof g("stopPlay") === "function") g("stopPlay")(); /* era-step play off first */
    if (!sweep || sweep.pos() >= 1) {
      var from = (ms.allEras || ms.pos == null || ms.pos >= 1) ? 0 : ms.pos;
      sweep = createSweep(from, sweepSpeed);
    }
    sweep.setSpeed(sweepSpeed);
    ms.playing = true;               /* gestures/slider/Esc call stopPlay -> cancels our rAF */
    var token = ++sweepToken;
    lastTs = 0; lastApply = 0;
    status("Sweeping through deep time at " + sweepSpeed + "×. Pause any time; dragging the map or slider stops the sweep.");
    setSweepLabel();
    function frame(ts) {
      if (token !== sweepToken || !ms.playing) { setSweepLabel(); return; }
      if (!lastTs) lastTs = ts;
      var r = sweep.advance(ts - lastTs);
      lastTs = ts;
      if (ts - lastApply >= 90 || r.done) {          /* ~11 refreshes/s, not 60 */
        lastApply = ts;
        g("setMapYear")(g("posToYear")(r.pos));
      }
      if (r.done) {
        sweep = null;
        stopSweep("Sweep finished at today. Press Play to sweep again from 7,000,000 BCE.");
        return;
      }
      ms.rafId = requestAnimationFrame(frame);
    }
    ms.rafId = requestAnimationFrame(frame);
  }
  function stepEraAnchor() {
    var ms = g("mapState");
    if (typeof g("stopPlay") === "function") g("stopPlay")();
    var cur = ms.allEras ? 0 : (ms.pos || 0);
    var next = nextAnchorPos(cur);
    if (next == null) next = 0;
    g("setMapYear")(g("posToYear")(next));
    status("Stepped to " + (document.getElementById("t-year") || {}).textContent +
      ". Reduced motion is on, so eras step one tap at a time instead of animating.");
    setSweepLabel();
  }

  /* ---- (4) layers: photo filter wrap + unified panel ---- */
  function installPhotoWrap() {
    if (window.__atlasLane16Wrapped) return;
    window.__atlasLane16Wrapped = true;
    var origVisible = g("visibleRecordsAtCursor");
    var origSig = g("mapFilterSignature");
    if (typeof origVisible === "function") {
      window.visibleRecordsAtCursor = function () {
        var lists = origVisible();
        if (photoMode !== "all" && lists) {
          /* filter copies: the app reuses its pooled arrays */
          lists = {
            shown: filterByPhoto(lists.shown.slice(), photoMode, hasPhoto),
            hiddenDated: filterByPhoto(lists.hiddenDated.slice(), photoMode, hasPhoto),
            undated: filterByPhoto(lists.undated.slice(), photoMode, hasPhoto)
          };
        }
        return lists;
      };
    }
    if (typeof origSig === "function") {
      window.mapFilterSignature = function () { return origSig() + "|photo:" + photoMode; };
    }
  }
  function setPhotoMode(mode) {
    photoMode = mode;
    document.querySelectorAll("[data-l16-photo]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-l16-photo") === mode ? "true" : "false");
    });
    if (typeof g("refreshMap") === "function") g("refreshMap")();
    refreshAll(true);
  }
  /* Wing/grade counts come from the app's own filterCounts (the same
     numbers its chips show); photo counts are computed over located
     records passing wing+grade+lens, era-independent, and labelled. */
  function layerCounts() {
    /* Era-independent, each dimension counted against the other two
       layers + lens, so wing/grade/photo brackets reconcile with
       each other. (The app's own chips stay era-aware; the panel
       note says which is which.) */
    var ms = g("mapState");
    var collections = {}, legend = {};
    WINGS.forEach(function (w) { collections[w] = 0; });
    GRADES.forEach(function (gr) { legend[gr.key] = 0; });
    var groupOf = typeof g("classGroupOf") === "function" ? g("classGroupOf") : function () { return "caution"; };
    var pool = [];
    located().forEach(function (r) {
      if (typeof g("lensMatch") === "function" && !g("lensMatch")(r)) return;
      var wingOn = !(ms && ms.filter && ms.filter.collections && !ms.filter.collections[r.collection]);
      var gradeOn = !(ms && ms.filter && ms.filter.classes && !ms.filter.classes[groupOf(r.summary_classification)]);
      var photoOn = photoMatch(photoMode, hasPhoto(r));
      if (gradeOn && photoOn && collections[r.collection] != null) collections[r.collection]++;
      if (wingOn && photoOn) legend[groupOf(r.summary_classification)]++;
      if (wingOn && gradeOn) pool.push(r);
    });
    return { collections: collections, legend: legend,
             photo: photoCounts(pool, hasPhoto), shown: (ms && ms.shownList || []).length };
  }

  /* ---- (3) semantic zoom overlay ---- */
  var labelPool = [];
  function refreshZoomOverlay() {
    var stage = document.getElementById("map-stage");
    var tierEl = document.getElementById("l16-tier");
    if (!stage || !tierEl) return;
    var cam = g("cam"), ms = g("mapState");
    var tier = tierForZoom(cam ? cam.s : 1);
    tierEl.textContent = tier.label + " — " + tier.note;
    var canvas = document.getElementById("map-canvas");
    var host = document.getElementById("l16-labels");
    if (!host) return;
    if (!canvas || !tier.pinLabelCap || !window.AtlasFlatMap || !ms) {
      labelPool.forEach(function (d) { d.style.display = "none"; });
      return;
    }
    var sr = stage.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
    var ox = cr.left - sr.left, oy = cr.top - sr.top;
    var sel = g("selPinId");
    /* Singles only, from the app's own hit list: a pin inside a
       cluster medallion must not wear a name label at a position
       where no pin is drawn. Fallback: shownList projection. */
    var hits = g("hitItems");
    var cands = (Array.isArray(hits) && hits.length)
      ? hits.filter(function (h) { return (h.kind === "pin" || h.kind === "spider") && h.rec; })
          .map(function (h) { return { id: h.rec.id, title: h.rec.title, x: h.x, y: h.y, sel: h.rec.id === sel }; })
      : (ms.shownList || []).map(function (r) {
          var p = window.AtlasFlatMap.flatProject(r.place.longitude, r.place.latitude);
          return { id: r.id, title: r.title, x: p.x, y: p.y, sel: r.id === sel };
        });
    cands = cands.filter(function (c) {
      return c.x >= 0 && c.y >= 0 && c.x <= cr.width && c.y <= cr.height;
    }).sort(function (a, b) {
      return (b.sel - a.sel) || (a.title < b.title ? -1 : 1);
    });
    var placed = placeLabels(cands, tier.pinLabelCap, cr.width, cr.height);
    placed.forEach(function (p, i) {
      var d = labelPool[i];
      if (!d) { d = el("div", "l16-pinlabel"); host.appendChild(d); labelPool[i] = d; }
      d.style.display = "";
      d.style.left = (ox + p.x) + "px";
      d.style.top = (oy + p.y) + "px";
      d.style.width = p.w + "px";
      if (d.textContent !== p.title) d.textContent = p.title;
    });
    for (var i = placed.length; i < labelPool.length; i++) labelPool[i].style.display = "none";
  }

  /* ---- mount + refresh ---- */
  var lastSig = "";
  function signature() {
    var ms = g("mapState"), cam = g("cam");
    return [photoMode, ms && ms.year, ms && ms.eraKey, ms && ms.allEras,
      ms && ms.filterCounts && ms.filterCounts.shown,
      cam && Math.round(cam.s * 20), cam && Math.round(cam.lng * 2), cam && Math.round(cam.lat * 2),
      g("tlScale"), g("RECORDS") && g("RECORDS").length,
      document.getElementById("view-map") && !document.getElementById("view-map").hidden,
      document.getElementById("view-timeline") && !document.getElementById("view-timeline").hidden,
      (document.getElementById("l16-bands-map") || {}).clientWidth,
      (document.getElementById("l16-bands-tl") || {}).clientWidth
    ].join("|");
  }
  function refreshAll(force) {
    var sig = signature();
    if (!force && sig === lastSig) return;
    lastSig = sig;
    var mapCanvas = document.getElementById("l16-bands-map");
    if (mapCanvas && !document.getElementById("view-map").hidden) {
      var out = drawBands(mapCanvas, g("yearToPos"), null);
      var cap = document.getElementById("l16-bands-map-cap");
      if (cap) cap.textContent = bandCaption(out.records);
    }
    var tlCanvas = document.getElementById("l16-bands-tl");
    if (tlCanvas && !document.getElementById("view-timeline").hidden) {
      var sc = (g("SCALES") || {})[g("tlScale")] || { min: -7000000, max: 2026 };
      var xFn = function (y) {
        var t = Math.sign(y - sc.min) * Math.pow(Math.abs(y - sc.min), 0.42);
        var tmax = Math.sign(sc.max - sc.min) * Math.pow(Math.abs(sc.max - sc.min), 0.42);
        return Math.max(0, Math.min(1, t / tmax));
      };
      var out2 = drawBands(tlCanvas, xFn, [sc.min, sc.max]);
      var cap2 = document.getElementById("l16-bands-tl-cap");
      if (cap2) cap2.textContent = bandCaption(out2.records,
        out2.offScale ? "; " + out2.offScale + " spans fall outside this scale and are clipped from the strip (rows below still list their records)" : "");
    }
    /* layers panel counts + mirror states */
    var counts = layerCounts(), ms = g("mapState");
    document.querySelectorAll("[data-l16-wing]").forEach(function (b) {
      var k = b.getAttribute("data-l16-wing");
      var on = !(ms && ms.filter && ms.filter.collections && !ms.filter.collections[k]);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      var c = b.querySelector(".l16-count");
      if (c) c.textContent = counts.collections[k] != null ? "(" + counts.collections[k] + ")" : "";
    });
    document.querySelectorAll("[data-l16-grade]").forEach(function (b) {
      var k = b.getAttribute("data-l16-grade");
      var on = !(ms && ms.filter && ms.filter.classes && !ms.filter.classes[k]);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      var c = b.querySelector(".l16-count");
      if (c) c.textContent = counts.legend[k] != null ? "(" + counts.legend[k] + ")" : "";
    });
    document.querySelectorAll("[data-l16-photo]").forEach(function (b) {
      var k = b.getAttribute("data-l16-photo");
      b.setAttribute("aria-pressed", photoMode === k ? "true" : "false");
      var c = b.querySelector(".l16-count");
      if (c) c.textContent = "(" + (k === "all" ? counts.photo.total :
        k === "with" ? counts.photo.with : counts.photo.without) + ")";
    });
    var shownEl = document.getElementById("l16-shown");
    if (shownEl) shownEl.textContent = counts.shown.toLocaleString("en-GB") +
      " pins shown now (wing + grade + photo + era combined). Bracket counts are located records passing the other two layers, before the era cursor — the era chips above carry the era-aware counts.";
    refreshZoomOverlay();
    setSweepLabel();
  }

  function mount() {
    if (mounted || !ready()) return false;
    mounted = true;
    hasPhoto = makeHasPhoto({
      visibleMedia: g("visibleMedia"), recordPhotos: g("RECORD_PHOTOS"), withheld: g("PHOTO_WITHHELD")
    });
    installPhotoWrap();
    var style = el("style"); style.textContent = CSS; document.head.appendChild(style);

    /* Play sweep + bands, inside the existing Map & Time bar */
    var bar = document.getElementById("map-timebar");
    var playRow = el("div", "l16-row");
    var sweepButton = el("button", "l16-btn"); sweepButton.id = "l16-sweep"; sweepButton.type = "button";
    sweepButton.setAttribute("aria-pressed", "false");
    sweepButton.addEventListener("click", function () {
      if (reducedMotion()) { stepEraAnchor(); return; }
      var ms = g("mapState");
      if (sweep && ms.playing) { stopSweep("Sweep paused. Press Resume to carry on from here."); return; }
      startSweep();
    });
    playRow.appendChild(sweepButton);
    [0.5, 1, 2, 4].forEach(function (v) {
      var b = el("button", "l16-btn l16-speed", v + "×");
      b.type = "button"; b.setAttribute("data-l16-speed", v);
      b.setAttribute("aria-pressed", v === 1 ? "true" : "false");
      b.setAttribute("aria-label", "Sweep speed " + v + " times");
      b.addEventListener("click", function () {
        sweepSpeed = v;
        if (sweep) sweep.setSpeed(v);
        document.querySelectorAll("[data-l16-speed]").forEach(function (x) {
          x.setAttribute("aria-pressed", +x.getAttribute("data-l16-speed") === v ? "true" : "false");
        });
      });
      playRow.appendChild(b);
    });
    var statusEl = el("p", "l16-note"); statusEl.id = "l16-status";
    statusEl.setAttribute("role", "status"); statusEl.setAttribute("aria-live", "polite");
    if (reducedMotion()) statusEl.textContent =
      "Reduced motion is on: Play steps era by era, one tap at a time, instead of animating.";
    var bandsMap = el("canvas", "l16-bands"); bandsMap.id = "l16-bands-map";
    bandsMap.setAttribute("role", "img");
    bandsMap.setAttribute("aria-label", "Duration bands for pinned records, one row per wing, aligned with the deep-time slider");
    var bandsMapCap = el("p", "l16-note"); bandsMapCap.id = "l16-bands-map-cap";
    var slider = document.getElementById("t-slider");
    slider.parentNode.insertBefore(playRow, slider);
    slider.parentNode.insertBefore(statusEl, slider);
    slider.parentNode.insertBefore(bandsMap, slider.nextSibling);
    slider.parentNode.insertBefore(bandsMapCap, bandsMap.nextSibling);

    /* Timeline bands strip above the rows (rows already carry
       per-dating bars; this is the record-span overview + undated
       disclosure for the selected scale). */
    var tlWrap = document.querySelector("#view-timeline .tl-wrap");
    if (tlWrap && !document.getElementById("l16-bands-tl")) {
      var bandsTl = el("canvas", "l16-bands"); bandsTl.id = "l16-bands-tl";
      bandsTl.setAttribute("role", "img");
      bandsTl.setAttribute("aria-label", "Duration bands overview for pinned records on the selected timeline scale, one row per wing");
      var bandsTlCap = el("p", "l16-note"); bandsTlCap.id = "l16-bands-tl-cap";
      tlWrap.parentNode.insertBefore(bandsTl, tlWrap);
      tlWrap.parentNode.insertBefore(bandsTlCap, tlWrap);
    }

    /* Semantic-zoom tier chip + pin-label overlay on the stage */
    var stage = document.getElementById("map-stage");
    if (stage && !document.getElementById("l16-tier")) {
      var tier = el("div", "l16-tier"); tier.id = "l16-tier";
      tier.setAttribute("aria-hidden", "true");
      var labels = el("div"); labels.id = "l16-labels";
      labels.setAttribute("aria-hidden", "true");
      stage.appendChild(labels);
      stage.appendChild(tier);
    }

    /* Unified layers panel in the existing Layers sheet. Wing/grade
       buttons click through to the app's own chips (single source of
       truth, no duplicate state); photo is this lane's layer. */
    var sheet = document.getElementById("map-layers-sheet");
    if (sheet && !document.getElementById("l16-layers")) {
      var panel = el("div", "l16-layers"); panel.id = "l16-layers";
      panel.appendChild(el("h4", null, "Layers — wing · grade · photo"));
      var shown = el("p", "l16-note"); shown.id = "l16-shown"; panel.appendChild(shown);
      function group(title, items, attr, onPick) {
        panel.appendChild(el("p", "l16-note", title));
        var row = el("div", "l16-row");
        items.forEach(function (it) {
          var b = el("button", "l16-btn");
          b.type = "button"; b.setAttribute(attr, it.key);
          b.setAttribute("aria-pressed", "true");
          b.appendChild(document.createTextNode(it.label));
          b.appendChild(el("span", "l16-count"));
          b.addEventListener("click", function () { onPick(it.key); });
          row.appendChild(b);
        });
        panel.appendChild(row);
      }
      group("Wing (collection)", WINGS.map(function (w) {
        return { key: w, label: WING_LABEL[w] };
      }), "data-l16-wing", function (k) {
        var chip = document.querySelector('[data-mcoll="' + k + '"]');
        if (chip) chip.click();
        refreshAll(true);
      });
      group("Evidence grade", GRADES, "data-l16-grade", function (k) {
        var chip = document.querySelector('[data-class-group="' + k + '"]');
        if (chip) chip.click();
        refreshAll(true);
      });
      group("Photograph", [
        { key: "all", label: "All pins" },
        { key: "with", label: "With a photo" },
        { key: "without", label: "No photo yet" }
      ], "data-l16-photo", setPhotoMode);
      sheet.appendChild(panel);
    }

    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      var onMq = function () {
        if (reducedMotion() && sweep) { sweep = null; stopSweep("Reduced motion turned on — sweep stopped; eras now step one tap at a time."); }
        setSweepLabel();
      };
      if (mq.addEventListener) mq.addEventListener("change", onMq);
    }
    window.addEventListener("resize", function () { refreshAll(true); });
    /* Cheap signature poll (400ms, visible tab + map/timeline only):
       catches era, filter, zoom and hydration changes without
       hooking every app path. No per-frame DOM work. */
    setInterval(function () {
      if (document.hidden) return;
      var mv = document.getElementById("view-map");
      var tv = document.getElementById("view-timeline");
      if ((!mv || mv.hidden) && (!tv || tv.hidden)) return;
      refreshAll(false);
    }, 400);
    refreshAll(true);
    return true;
  }

  var tries = 0;
  var boot = setInterval(function () {
    if (mount() || ++tries > 120) clearInterval(boot); /* ~60s, then give up quietly */
  }, 500);
  if (document.readyState !== "loading") mount();

  window.__atlasLane16 = {
    core: core,
    photoMode: function () { return photoMode; },
    setPhotoMode: setPhotoMode,
    tier: function () { var c = g("cam"); return tierForZoom(c ? c.s : 1); },
    refresh: function () { refreshAll(true); }
  };
})();
