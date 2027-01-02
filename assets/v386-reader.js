/* v386-reader — Jake P0 2 Jan 2027. Load AFTER v385-cuneiform.js (last layer).
   1. Continuous-scroll reader: harvests every v383 page into ONE flowing
      scroll column (progress bar + % + jump menu + Top). No Next/Previous,
      no swipe-to-page. Works for every reader source (catalogue lines,
      bundled texts) because it reads the pages v383 itself rendered —
      no second data path, no text invented or dropped.
   2. Single layer, no ghosting: only the top overlay is visible/interactive;
      everything under it is inert + aria-hidden + visibility:hidden.
   3. Duplicate captions hidden (exact normalised duplicates only).
   Original Prev/Next buttons stay in the DOM hidden: v383 showRPage()
   dereferences them, so removing them would throw on the next open. */
(function () {
  "use strict";
  if (window.__v386reader) return;

  var OVERLAY_IDS = ["v383-reader", "lightbox", "v383-insp", "v383-deck", "v385-cuneiform"];
  var saved = new Map(); /* el -> {inert, aria, under} */

  function isOpen(el) {
    return el && !el.hidden && getComputedStyle(el).display !== "none";
  }
  function topOverlay() {
    for (var i = 0; i < OVERLAY_IDS.length; i++) {
      var el = document.getElementById(OVERLAY_IDS[i]);
      if (isOpen(el)) return el;
    }
    return null;
  }

  /* ---------- single layer: inert background ---------- */
  function applyStack() {
    var top = topOverlay();
    document.body.classList.toggle("v386-lock", !!top);
    Array.prototype.forEach.call(document.body.children, function (el) {
      var under = !!top && el !== top && !el.contains(top);
      if (under) {
        if (!saved.has(el)) saved.set(el, {
          inert: !!el.inert,
          aria: el.getAttribute("aria-hidden"),
          under: el.classList.contains("v386-under")
        });
        try { el.inert = true; } catch (e) {}
        el.setAttribute("aria-hidden", "true");
        /* Only overlays get visibility:hidden (kills ghost text); the page
           itself stays painted under the opaque top layer but inert. */
        if (OVERLAY_IDS.indexOf(el.id) >= 0) el.classList.add("v386-under");
      } else if (saved.has(el)) {
        var s = saved.get(el); saved.delete(el);
        try { el.inert = s.inert; } catch (e) {}
        if (s.aria === null) el.removeAttribute("aria-hidden");
        else el.setAttribute("aria-hidden", s.aria);
        if (!s.under) el.classList.remove("v386-under");
      }
    });
    return top;
  }

  /* ---------- duplicate captions ---------- */
  function norm(t) { return (t || "").replace(/\s+/g, " ").trim().toLowerCase(); }
  var CAP_SEL = "figcaption,.cap,.caption,.lb-cap,.lb-credit,.v385-note," +
    ".plaque > p,.plaque > small,.lb-plaque > p,.lb-plaque > small";
  function dedupeCaptions(root) {
    if (!root || !root.querySelectorAll) return 0;
    var hidden = 0, seen = {};
    /* Headings/titles count as the first occurrence: a caption repeating
       the title word-for-word is a duplicate, not information. */
    root.querySelectorAll("h2,h3,.plaque > b,.lb-plaque > b").forEach(function (h) {
      var k = norm(h.textContent); if (k.length >= 8) seen[k] = 1;
    });
    root.querySelectorAll(CAP_SEL).forEach(function (el) {
      if (el.classList.contains("v386-dup-caption")) return;
      var k = norm(el.textContent);
      if (k.length < 8) return;
      if (seen[k]) { el.classList.add("v386-dup-caption"); hidden++; }
      else seen[k] = 1;
    });
    return hidden;
  }
  function dedupeAll() {
    ["v385-cuneiform", "v383-deck", "v383-insp", "lightbox"].forEach(function (id) {
      dedupeCaptions(document.getElementById(id));
    });
  }

  /* ---------- continuous-scroll reader ---------- */
  var harvesting = false, suppress = false, bound = false;

  function pageCount(reader) {
    var m = (reader.querySelector("#v383-rnum") || {}).textContent || "";
    var mm = m.match(/Page\s+(\d+)\s+of\s+(\d+)/);
    return mm ? { cur: +mm[1], total: +mm[2] } : null;
  }
  function isLoading(pageEl) {
    var t = norm(pageEl.textContent);
    return t.indexOf("loading the actual text") === 0 ||
           t.indexOf("loading") === 0 && t.length < 80;
  }

  function buildFlow(reader, pages) {
    var pageEl = reader.querySelector("#v383-rpage");
    var total = pages.length;
    var html = '<div class="v386-flow">';
    pages.forEach(function (p, i) {
      if (i > 0) {
        var label = i === total - 1 ? "Edition, licence and source"
                                     : "Part " + (i + 1) + " of " + (total - 1);
        html += '<div class="v386-mark" aria-hidden="true">' + label + "</div>";
      }
      var body = p;
      if (i === total - 1) {
        /* The licence page carries its own "Edition, licence and source"
           scope heading — the part marker already says it. Drop the
           duplicate, keep every licence line. */
        var tmp = document.createElement("div"); tmp.innerHTML = p;
        var sc = tmp.querySelector(".scope");
        if (sc && norm(sc.textContent).indexOf("edition") === 0) sc.remove();
        body = tmp.innerHTML;
      }
      html += '<section class="v386-sec" id="v386-sec-' + i + '">' + body + "</section>";
    });
    html += "</div>";
    suppress = true;
    pageEl.innerHTML = html;
    pageEl.scrollTop = 0;
    suppress = false;
    reader.dataset.v386Flow = String(total);
    buildFoot(reader, total);
    updateProgress(reader);
  }

  function buildFoot(reader, total) {
    var foot = reader.querySelector(".rfoot");
    if (!foot) return;
    var jump = foot.querySelector(".v386-jump");
    if (!jump) {
      jump = document.createElement("select");
      jump.className = "v386-jump";
      jump.setAttribute("aria-label", "Jump to part of the text");
      var top = document.createElement("button");
      top.type = "button"; top.className = "v386-top"; top.textContent = "↑ Top";
      top.addEventListener("click", function () {
        var p = reader.querySelector("#v383-rpage");
        if (p) p.scrollTo({ top: 0, behavior: "smooth" });
      });
      jump.addEventListener("change", function () {
        var sec = reader.querySelector("#v386-sec-" + jump.value);
        var p = reader.querySelector("#v383-rpage");
        if (sec && p) p.scrollTo({ top: sec.offsetTop - 8, behavior: "smooth" });
      });
      foot.appendChild(jump); foot.appendChild(top);
    }
    /* Jump options: every part, thinned if the text is very long. */
    var step = total > 81 ? Math.ceil((total - 1) / 80) : 1, opts = "";
    for (var i = 0; i < total - 1; i += step)
      opts += '<option value="' + i + '">Jump: Part ' + (i + 1) + " of " + (total - 1) + "</option>";
    opts += '<option value="' + (total - 1) + '">Jump: Edition &amp; licence</option>';
    jump.innerHTML = opts; jump.value = "0";
  }

  function updateProgress(reader) {
    var p = reader.querySelector("#v383-rpage");
    if (!p) return;
    var max = p.scrollHeight - p.clientHeight;
    var pct = max > 0 ? Math.min(100, Math.round(p.scrollTop / max * 100)) : 100;
    var bar = reader.querySelector("#v383-rprog");
    if (bar) bar.style.width = pct + "%";
    var num = reader.querySelector("#v383-rnum");
    if (num) num.textContent = "Scroll · " + pct + "%";
    /* Keep the jump menu showing the part being read. */
    var jump = reader.querySelector(".v386-jump");
    if (jump && reader.dataset.v386Flow) {
      var secs = p.querySelectorAll(".v386-sec"), cur = 0;
      for (var i = 0; i < secs.length; i++)
        if (secs[i].offsetTop <= p.scrollTop + p.clientHeight * 0.4) cur = i;
      if (pct >= 99) cur = secs.length - 1;
      var best = jump.options[0];
      for (var j = 0; j < jump.options.length; j++)
        if (+jump.options[j].value <= cur) best = jump.options[j];
      if (best && document.activeElement !== jump) jump.value = best.value;
    }
  }

  function harvest(reader) {
    if (harvesting) return;
    var pageEl = reader.querySelector("#v383-rpage");
    var prev = reader.querySelector("#v383-rprev");
    var next = reader.querySelector("#v383-rnext");
    var pc = pageCount(reader);
    if (!pageEl || !prev || !next || !pc || pc.total < 1) return;
    if (isLoading(pageEl)) return; /* real text replaces this; observer re-fires */
    if (reader.querySelector(".v386-flow") &&
        +reader.dataset.v386Flow === pc.total) return;
    harvesting = true;
    var cover = document.createElement("div");
    cover.className = "v386-prep";
    cover.textContent = "Preparing the full text to scroll…";
    reader.appendChild(cover);
    /* Rewind to page 1, then walk forward collecting every page. Chunked
       so a very long text never freezes the phone. */
    var guard = 0;
    while (!prev.disabled && guard++ < 5000) prev.click();
    var pages = [pageEl.innerHTML];
    (function step() {
      var n = 0;
      while (!next.disabled && n++ < 120 && pages.length < 5000) {
        next.click(); pages.push(pageEl.innerHTML);
      }
      if (!next.disabled && pages.length < 5000) {
        cover.textContent = "Preparing the full text to scroll… " +
          pages.length + " of " + pc.total;
        requestAnimationFrame(step); return;
      }
      cover.remove(); harvesting = false;
      buildFlow(reader, pages);
    })();
  }

  function bindReader(reader) {
    if (bound || !reader) return; bound = true;
    var pageEl = reader.querySelector("#v383-rpage");
    var last = 0, trail = 0;
    if (pageEl) pageEl.addEventListener("scroll", function () {
      var now = Date.now();
      if (now - last >= 80) { last = now; updateProgress(reader); return; }
      clearTimeout(trail);
      trail = setTimeout(function () { last = Date.now(); updateProgress(reader); }, 90);
    }, { passive: true });
    /* Keys scroll the flow; Left/Right must not page (v383 listens on
       document, so capture + stopPropagation). Esc closes via v383. */
    reader.addEventListener("keydown", function (e) {
      if (!pageEl) return;
      var h = pageEl.clientHeight * 0.9, handled = true;
      if (e.key === "ArrowDown") pageEl.scrollBy({ top: 90 });
      else if (e.key === "ArrowUp") pageEl.scrollBy({ top: -90 });
      else if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ")
        pageEl.scrollBy({ top: h, behavior: "smooth" });
      else if (e.key === "ArrowLeft" || e.key === "PageUp")
        pageEl.scrollBy({ top: -h, behavior: "smooth" });
      else if (e.key === "Home") pageEl.scrollTo({ top: 0, behavior: "smooth" });
      else if (e.key === "End") pageEl.scrollTo({ top: pageEl.scrollHeight, behavior: "smooth" });
      else handled = false;
      if (handled) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    /* Horizontal swipe no longer turns a page; vertical scroll is native. */
    var sx = null, sy = null;
    reader.addEventListener("touchstart", function (e) {
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true, capture: true });
    reader.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      var dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        e.preventDefault(); e.stopPropagation();
      }
    }, { passive: false, capture: true });
  }

  /* ---------- watch: overlays open/close, reader content swaps ---------- */
  var tickQueued = false;
  function tick() {
    tickQueued = false;
    applyStack(); dedupeAll();
    var reader = document.getElementById("v383-reader");
    if (reader && isOpen(reader)) { bindReader(reader); harvest(reader); }
  }
  function queue() {
    if (tickQueued) return; tickQueued = true;
    requestAnimationFrame(tick);
  }
  if (window.MutationObserver) {
    new MutationObserver(function (muts) {
      if (suppress || harvesting) return;
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (muts[i].attributeName === "hidden" ||
            (t && t.id === "v383-rpage") ||
            (t && t.closest && t.closest("#v385-cuneiform,#v383-deck,#v383-insp,#lightbox"))) {
          queue(); return;
        }
      }
    }).observe(document.body, {
      attributes: true, attributeFilter: ["hidden"], subtree: true, childList: true
    });
  }
  document.addEventListener("click", function () { setTimeout(queue, 60); }, true);
  window.addEventListener("hashchange", function () { setTimeout(queue, 120); });
  queue();

  window.__v386reader = {
    version: "v386-reader-1",
    tick: tick,
    top: function () { var t = topOverlay(); return t && t.id; },
    dedupeCaptions: dedupeCaptions
  };
})();
