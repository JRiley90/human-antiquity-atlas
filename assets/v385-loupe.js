/* v385 loupe/pinch layer — load AFTER assets/v383.js (defer order preserved).
 *
 * Why a layer: v383's inspector gestures have four faults Jake hit on his phone.
 *  1. Loupe did not magnify what was under it: it used the <img> element box
 *     (width/height:100%, object-fit:contain) as if it were the painted image,
 *     so letterboxed photographs got the wrong fraction and a stretched
 *     background; percentage background-position also never centres the point.
 *  2. The lens was pointer-events:none — not draggable; on touch, moving it
 *     fought the swipe/pan handler underneath.
 *  3. Pinch scaled about the card centre, with no pan clamp and no pointer
 *     capture, so fingers slid off and the image could be lost off-stage.
 *  4. Double-tap reset translation, zooming to the centre, not the tap point;
 *     the Loupe button rendered with default (dim) button colours.
 *
 * This layer owns inspector gestures via capture-phase listeners on #v383-insp
 * (stopPropagation keeps v383's stage handlers out; nav/close/fullscreen/read
 * buttons still pass through). State is reset whenever v383 swaps the image
 * (swipe buttons, arrow keys, reopening), observed on #v383-icard.
 *
 * Hi-res: core media items carry data-hires (app.js hiResUrlFor: Wikimedia
 * 1920px rendition / museum IIIF full-size / Met original). On first zoom or
 * loupe we progressively swap to the highest lawful source: a 3200px Wikimedia
 * thumb is tried first when the pattern matches, then data-hires; the swap
 * only lands after a successful preload, so a missing rendition never breaks
 * the picture. Pack-slice images (data-pk / data-rp blob URLs) and local
 * .webp plates have no larger lawful source in the package — the slice/file
 * itself is the best pixels available and is used as-is.
 */
(function () {
  "use strict";
  var MIN = 1, MAX = 6, DOUBLE_TAP = 2.5, LOUPE_MAG = 2.5, STEP = 1.45;

  var insp = null, stage = null, card = null, lens = null, lensImg = null,
      lensTag = null, bar = null, pctEl = null, loupeBtns = [];
  var S = { scale: 1, tx: 0, ty: 0, loupe: false, lensX: 0, lensY: 0,
            hiresState: "idle", hiresUrl: "" };
  var pointers = new Map();
  var gesture = null;      // {kind:'pinch'|'pan'|'swipe'|'lens', ...}
  var lastTap = { t: 0, x: 0, y: 0 };

  function img() { return card ? card.querySelector("img") : null; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  /* Painted (object-fit:contain) rect of the image inside the stage at
     scale 1, translation 0. Card fills the stage; img fills the card. */
  function painted() {
    var sr = stage.getBoundingClientRect(), im = img();
    var nw = (im && im.naturalWidth) || 4, nh = (im && im.naturalHeight) || 3;
    var k = Math.min(sr.width / nw, sr.height / nh);
    var w = nw * k, h = nh * k;
    return { stageW: sr.width, stageH: sr.height, left: sr.left, top: sr.top,
             x: (sr.width - w) / 2, y: (sr.height - h) / 2, w: w, h: h,
             naturalW: nw, naturalH: nh };
  }
  /* stage-relative point -> image fraction (0..1 across the painted image) */
  function fractionAt(px, py, p) {
    return { fx: ((px - S.tx) / S.scale - p.x) / p.w,
             fy: ((py - S.ty) / S.scale - p.y) / p.h };
  }
  function clampPan(p) {
    p = p || painted();
    var w = p.w * S.scale, h = p.h * S.scale;
    // centre when smaller than the stage, never leave a gap when larger
    S.tx = w <= p.stageW ? (p.stageW - w) / 2 - p.x * S.scale
                         : clamp(S.tx, p.stageW - (p.x + p.w) * S.scale, -p.x * S.scale);
    S.ty = h <= p.stageH ? (p.stageH - h) / 2 - p.y * S.scale
                         : clamp(S.ty, p.stageH - (p.y + p.h) * S.scale, -p.y * S.scale);
  }
  function apply(animate) {
    clampPan();
    card.classList.toggle("v385-anim", !!animate);
    card.style.transform =
      "translate(" + S.tx + "px," + S.ty + "px) scale(" + S.scale + ")";
    insp.classList.toggle("v385-zoomed", S.scale > 1.01);
    if (pctEl) pctEl.textContent = Math.round(S.scale * 100) + "%";
    if (S.loupe) placeLens();
  }
  /* Zoom to newScale keeping the image point under (px,py) under (px,py). */
  function zoomAt(px, py, newScale, animate) {
    var p = painted(), f = fractionAt(px, py, p);
    S.scale = clamp(newScale, MIN, MAX);
    S.tx = px - (p.x + f.fx * p.w) * S.scale;
    S.ty = py - (p.y + f.fy * p.h) * S.scale;
    if (S.scale <= 1.001) { S.scale = 1; S.tx = 0; S.ty = 0; }
    if (S.scale > 1.01) upgradeHiRes();
    apply(animate);
  }
  function reset(animate) {
    S.scale = 1; S.tx = 0; S.ty = 0; apply(animate);
  }

  /* ---------- progressive hi-res ---------- */
  function hiResCandidates(im) {
    var out = [], hi = im.getAttribute("data-hires") || "";
    if (hi) {
      // Wikimedia thumb renditions can be asked wider — same lawful file.
      var m = hi.match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/[^/]+\/thumb\/.+\/)(\d+)px-([^/]+)$/);
      if (m && +m[2] < 3200) out.push(m[1] + "3200px-" + m[3]);
      out.push(hi);
    }
    return out;
  }
  function upgradeHiRes() {
    var im = img(); if (!im || S.hiresState !== "idle") return;
    var cands = hiResCandidates(im);
    if (!cands.length) { S.hiresState = "best-available"; return; }
    S.hiresState = "loading";
    (function tryNext(i) {
      if (i >= cands.length) { S.hiresState = "failed-keep-current"; return; }
      var probe = new Image();
      probe.referrerPolicy = "no-referrer";
      probe.onload = function () {
        var cur = img();
        S.hiresState = "loaded"; S.hiresUrl = cands[i];
        if (cur === im && (im.currentSrc || im.src) !== cands[i]) {
          im.decoding = "async"; im.fetchPriority = "high";
          im.src = cands[i];           // only after preload: no flash, no break
        }
        if (S.loupe) placeLens();
      };
      probe.onerror = function () { tryNext(i + 1); };
      probe.src = cands[i];
    })(0);
  }

  /* ---------- loupe lens (true magnification, draggable) ---------- */
  function lensSize() { return lens ? lens.offsetWidth : 190; }
  function placeLens() {
    if (!lens || !S.loupe) return;
    var p = painted(), im = img(); if (!im) return;
    var d = lensSize(), r = d / 2;
    S.lensX = clamp(S.lensX, 0, p.stageW);
    S.lensY = clamp(S.lensY, 0, p.stageH);
    lens.style.left = (S.lensX - r) + "px";
    lens.style.top = (S.lensY - r) + "px";
    var f = fractionAt(S.lensX, S.lensY, p);
    /* Background is the painted image magnified LOUPE_MAG beyond what is on
       screen now; pixel size in exact px (never %), aspect from the painted
       rect so nothing stretches. Source: hi-res when it has landed. */
    var bgW = p.w * S.scale * LOUPE_MAG, bgH = p.h * S.scale * LOUPE_MAG;
    var src = S.hiresUrl || im.currentSrc || im.src || "";
    if (src) lensImg.style.backgroundImage = 'url("' + src.replace(/"/g, "%22") + '")';
    lensImg.style.backgroundSize = bgW + "px " + bgH + "px";
    lensImg.style.backgroundPosition =
      (r - f.fx * bgW) + "px " + (r - f.fy * bgH) + "px";
    lensTag.textContent = (Math.round(S.scale * LOUPE_MAG * 10) / 10) + "×";
    lens.dataset.fx = f.fx.toFixed(4); lens.dataset.fy = f.fy.toFixed(4);
    lens.dataset.bgW = Math.round(bgW); lens.dataset.bgH = Math.round(bgH);
  }
  function setLoupe(on, atX, atY) {
    S.loupe = !!on;
    lens.hidden = !S.loupe;
    loupeBtns.forEach(function (b) {
      b.classList.toggle("on", S.loupe);
      b.setAttribute("aria-pressed", S.loupe ? "true" : "false");
    });
    if (S.loupe) {
      upgradeHiRes();
      var p = painted();
      S.lensX = (typeof atX === "number") ? atX : p.stageW / 2;
      S.lensY = (typeof atY === "number") ? atY : p.stageH / 2;
      placeLens();
    }
  }

  /* ---------- gestures (Pointer Events, capture phase) ---------- */
  function stagePoint(e) {
    var r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function isControl(e) {
    return e.target.closest && e.target.closest("button,a,input,select,.v385-zoombar");
  }
  function onDown(e) {
    if (isControl(e)) return;                    // buttons keep working
    e.stopPropagation(); e.preventDefault();
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    var pt = stagePoint(e);
    pointers.set(e.pointerId, pt);
    insp.classList.add("v385-grabbing");
    if (S.loupe && pointers.size === 1) {
      gesture = { kind: "lens" };
      S.lensX = pt.x; S.lensY = pt.y; placeLens();
      return;
    }
    if (pointers.size === 2) {
      var a = Array.from(pointers.values());
      gesture = { kind: "pinch",
        d0: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1,
        scale0: S.scale,
        mid0: { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 } };
      gesture.f = fractionAt(gesture.mid0.x, gesture.mid0.y, painted());
      upgradeHiRes();
    } else if (pointers.size === 1) {
      gesture = { kind: S.scale > 1.01 ? "pan" : "swipe",
                  x0: pt.x, y0: pt.y, tx0: S.tx, ty0: S.ty,
                  t0: performance.now(), moved: 0 };
    }
  }
  function onMove(e) {
    if (!pointers.has(e.pointerId)) return;
    e.stopPropagation(); e.preventDefault();
    var pt = stagePoint(e);
    pointers.set(e.pointerId, pt);
    if (!gesture) return;
    if (gesture.kind === "lens") { S.lensX = pt.x; S.lensY = pt.y; placeLens(); return; }
    if (gesture.kind === "pinch" && pointers.size >= 2) {
      var a = Array.from(pointers.values()).slice(0, 2);
      var d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1;
      var mid = { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 };
      var p = painted();
      S.scale = clamp(gesture.scale0 * d / gesture.d0, MIN, MAX);
      // anchored image point stays under the (moving) midpoint: pinch + pan
      S.tx = mid.x - (p.x + gesture.f.fx * p.w) * S.scale;
      S.ty = mid.y - (p.y + gesture.f.fy * p.h) * S.scale;
      if (S.scale <= 1.001) { S.scale = 1; }
      apply(false);
      return;
    }
    var dx = pt.x - gesture.x0, dy = pt.y - gesture.y0;
    gesture.moved = Math.max(gesture.moved, Math.hypot(dx, dy));
    if (gesture.kind === "pan") {
      S.tx = gesture.tx0 + dx; S.ty = gesture.ty0 + dy; apply(false);
    } else if (gesture.kind === "swipe" && Math.abs(dx) > 8 &&
               Math.abs(dx) > Math.abs(dy)) {
      card.classList.remove("v385-anim");
      card.style.transform = "translateX(" + dx * 0.55 + "px)";  // follow, resisted
    }
  }
  function onUp(e) {
    if (!pointers.has(e.pointerId)) return;
    e.stopPropagation(); e.preventDefault();
    var pt = stagePoint(e);
    pointers.delete(e.pointerId);
    if (pointers.size === 0) insp.classList.remove("v385-grabbing");
    if (!gesture) return;
    if (gesture.kind === "pinch") {
      if (pointers.size === 1) {           // one finger left: hand over to pan
        var rest = Array.from(pointers.values())[0];
        gesture = { kind: S.scale > 1.01 ? "pan" : "swipe",
                    x0: rest.x, y0: rest.y, tx0: S.tx, ty0: S.ty,
                    t0: performance.now(), moved: 99 };
      } else if (pointers.size === 0) {
        gesture = null;
        if (S.scale <= 1.01) reset(true); else apply(true);
      }
      return;
    }
    if (pointers.size > 0) return;
    var g = gesture; gesture = null;
    if (g.kind === "lens") return;
    var dx = pt.x - g.x0, dy = pt.y - g.y0;
    var dt = performance.now() - g.t0;
    if (g.moved < 12 && dt < 350) {                    // tap -> maybe double
      var now = performance.now();
      if (now - lastTap.t < 380 &&
          Math.hypot(pt.x - lastTap.x, pt.y - lastTap.y) < 48) {
        lastTap.t = 0;
        if (S.scale > 1.01) reset(true);
        else zoomAt(pt.x, pt.y, DOUBLE_TAP, true);    // zoom AT the tap
      } else {
        lastTap = { t: now, x: pt.x, y: pt.y };
        apply(true);
      }
      return;
    }
    if (g.kind === "swipe") {
      if (S.scale <= 1.01 && Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        var btn = insp.querySelector(dx < 0 ? "#v383-inext" : "#v383-iprev");
        reset(false);
        if (btn) btn.click();                          // v383 swaps the image
      } else apply(true);                              // snap back
    } else apply(true);                                // pan settle / clamp
  }
  function onWheel(e) {
    if (isControl(e)) return;
    e.stopPropagation(); e.preventDefault();
    var pt = stagePoint(e);
    var factor = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018));
    zoomAt(pt.x, pt.y, S.scale * factor, false);
  }

  /* ---------- build / enhance ---------- */
  function buildBar() {
    bar = document.createElement("div");
    bar.className = "v385-zoombar";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Zoom controls");
    bar.innerHTML =
      '<button type="button" data-v385="out" aria-label="Zoom out">−</button>' +
      '<span class="v385-pct" aria-live="polite">100%</span>' +
      '<button type="button" data-v385="in" aria-label="Zoom in">+</button>' +
      '<button type="button" data-v385="reset">Reset</button>' +
      '<button type="button" data-v385="loupe" aria-pressed="false">Loupe</button>';
    stage.appendChild(bar);
    pctEl = bar.querySelector(".v385-pct");
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      e.stopPropagation();
      var p = painted(), cx = p.stageW / 2, cy = p.stageH / 2;
      var act = b.getAttribute("data-v385");
      if (act === "in") zoomAt(cx, cy, S.scale * STEP, true);
      else if (act === "out") zoomAt(cx, cy, S.scale / STEP, true);
      else if (act === "reset") reset(true);
      else if (act === "loupe") setLoupe(!S.loupe);
    });
    loupeBtns.push(bar.querySelector('[data-v385="loupe"]'));
  }
  function enhance(root) {
    if (!root || root.__v385) return;
    insp = root; root.__v385 = true;
    stage = insp.querySelector("#v383-stage");
    card = insp.querySelector("#v383-icard");
    if (!stage || !card) return;

    lens = document.createElement("div");
    lens.className = "v385-lens"; lens.hidden = true;
    lens.setAttribute("aria-label", "Magnifying loupe — drag to move");
    lens.innerHTML = '<div class="v385-lens-img"></div>' +
                     '<span class="v385-lens-tag">2.5×</span>';
    stage.appendChild(lens);
    lensImg = lens.querySelector(".v385-lens-img");
    lensTag = lens.querySelector(".v385-lens-tag");
    buildBar();

    var oldLoupe = insp.querySelector("#v383-loupe");
    if (oldLoupe) {
      loupeBtns.push(oldLoupe);
      oldLoupe.addEventListener("click", function (e) {
        e.stopPropagation(); e.preventDefault(); setLoupe(!S.loupe);
      }, true);
    }
    // capture phase on the inspector: v383's stage handlers never see these
    insp.addEventListener("pointerdown", onDown, true);
    insp.addEventListener("pointermove", onMove, true);
    insp.addEventListener("pointerup", onUp, true);
    insp.addEventListener("pointercancel", onUp, true);
    insp.addEventListener("wheel", onWheel, { capture: true, passive: false });
    insp.addEventListener("dblclick", function (e) {
      if (isControl(e)) return;
      e.stopPropagation(); e.preventDefault();   // mouse double-click = double-tap
      var pt = stagePoint(e);
      if (S.scale > 1.01) reset(true); else zoomAt(pt.x, pt.y, DOUBLE_TAP, true);
    }, true);
    insp.addEventListener("contextmenu", function (e) {
      if (!isControl(e)) e.preventDefault();     // long-press must not hijack pinch
    }, true);
    window.addEventListener("resize", function () { if (!insp.hidden) apply(false); });

    /* v383 swaps the image (buttons/arrows/reopen): reset our state, keep
       the loupe on/off choice, refresh the lens source. */
    new MutationObserver(function () {
      S.scale = 1; S.tx = 0; S.ty = 0;
      S.hiresState = "idle"; S.hiresUrl = "";
      pointers.clear(); gesture = null;
      var im = img();
      if (im && !im.complete) im.addEventListener("load", function () {
        apply(false); if (S.loupe) placeLens();
      }, { once: true });
      apply(false);
      var h = insp.querySelector(".plaque .hint");
      if (h) h.textContent =
        "Swipe for next · pinch or double-tap to zoom · drag to pan · Loupe magnifies, drag the lens";
      if (S.loupe) { upgradeHiRes(); placeLens(); }
    }).observe(card, { childList: true });

    var hint = insp.querySelector(".plaque .hint");
    if (hint) hint.textContent =
      "Swipe for next · pinch or double-tap to zoom · drag to pan · Loupe magnifies, drag the lens";
    apply(false);
  }

  function watch() {
    var el = document.getElementById("v383-insp");
    if (el) { enhance(el); return; }
    new MutationObserver(function (m, obs) {
      var found = document.getElementById("v383-insp");
      if (found) { obs.disconnect(); enhance(found); }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", watch);
  else watch();

  window.__v385 = { state: S, reset: reset, setLoupe: setLoupe,
                    zoomAt: zoomAt, painted: painted, enhance: enhance };
})();
