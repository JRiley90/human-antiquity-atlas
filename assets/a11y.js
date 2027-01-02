/* Atlas v339 Lane 18 — accessibility additive layer. Load LAST, defer,
   after v338-fix.js. Idempotent, no network, no storage, never throws.
   Fixes what static templates cannot: academic overlay focus/Escape,
   role=button keyboard activation, decorative SVG, missing alt/labels,
   heading order, map canvas role. Existing traps/handlers keep priority:
   every handler here skips defaultPrevented events. */
(function () {
  "use strict";
  if (window.__atlasA11y) return;
  var stats = { altFixed: 0, svgHidden: 0, labelsFixed: 0, dialogsManaged: 0,
                focusReturned: 0, tablistDemoted: 0, unlabelledFlagged: 0 };
  window.__atlasA11y = stats;
  function safe(fn) { try { fn(); } catch (e) { /* a11y layer must never break boot */ } }
  function visible(el) {
    return !!el && !el.closest("[hidden]") && el.getClientRects().length > 0;
  }
  function focusables(root) {
    return Array.prototype.filter.call(
      root.querySelectorAll("a[href],button:not([disabled]),input:not([disabled]),select,textarea,summary,[tabindex]:not([tabindex='-1'])"),
      function (el) { return el.getClientRects().length > 0; });
  }

  /* ---- One polite announcer (existing live regions keep their jobs) ---- */
  var announcer = null;
  function announce(msg) {
    safe(function () {
      if (!announcer) {
        announcer = document.createElement("div");
        announcer.className = "a11y-sr-only";
        announcer.setAttribute("role", "status");
        announcer.setAttribute("aria-live", "polite");
        document.body.appendChild(announcer);
      }
      announcer.textContent = "";
      setTimeout(function () { announcer.textContent = msg; }, 30);
    });
  }
  window.__atlasAnnounce = announce;

  /* ---- Heading order: 'Newly added' h2 precedes hero h1 in DOM.
     Interim additive fix: sr-only h1 first inside main. Proper fix
     (integrator, REPORT.md) is reordering/renumbering in index.html. ---- */
  safe(function () {
    var main = document.getElementById("main");
    if (main && !document.getElementById("a11y-h1")) {
      var h = document.createElement("h1");
      h.id = "a11y-h1"; h.className = "a11y-sr-only";
      h.textContent = "The Antiquity Compendium: The Old World Vault (Omnia Antiqua)";
      main.insertBefore(h, main.firstChild);
      /* Record view carries its own visible h1 (the record title, first
         in #view-detail): the site h1 stands down while it is shown so
         the page never presents two h1s, and returns on other views. */
      var detail = document.getElementById("view-detail");
      var syncRecordH1 = function () {
        var on = !!(detail && !detail.hidden &&
                    detail.querySelector(".detail-head h1"));
        h.hidden = on;
        h.style.display = on ? "none" : "";
        if (on) h.setAttribute("aria-hidden", "true");
        else h.removeAttribute("aria-hidden");
      };
      if (detail) new MutationObserver(syncRecordH1).observe(detail, {
        childList: true, attributes: true, attributeFilter: ["hidden"] });
      window.addEventListener("hashchange", function () {
        setTimeout(syncRecordH1, 60); });
      syncRecordH1();
    }
  });

  /* ---- Dialog manager: initial focus + return focus for every
     aria-modal surface (academic overlay had neither). Records the
     opener on pointer/key activation before the surface opens. ---- */
  var openers = new WeakMap(), wasVisible = new WeakMap(), lastActivator = null;
  document.addEventListener("pointerdown", function (e) {
    var t = e.target.closest && e.target.closest("button,a,[role='button'],summary");
    if (t) lastActivator = t;
  }, true);
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && document.activeElement &&
        document.activeElement !== document.body) lastActivator = document.activeElement;
  }, true);

  function topmostModal() {
    var cands = document.querySelectorAll("[aria-modal='true']"), dlg = null;
    for (var i = 0; i < cands.length; i++) if (visible(cands[i])) dlg = cands[i];
    return dlg;
  }
  function scanDialogs() {
    document.querySelectorAll("[aria-modal='true']").forEach(function (dlg) {
      var now = visible(dlg), before = !!wasVisible.get(dlg);
      if (now && !before) {
        stats.dialogsManaged++;
        if (lastActivator && !dlg.contains(lastActivator)) openers.set(dlg, lastActivator);
        if (dlg.classList.contains("lightbox")) { /* owns focus + trap */ }
        else if (!dlg.contains(document.activeElement)) {
          /* Prefer heading (SR reads title, then content) for the academic
             overlay; elsewhere first focusable matches existing behaviour. */
          var head = dlg.id === "academic-overlay" ? dlg.querySelector("h2,h3") : null;
          if (head) { head.setAttribute("tabindex", "-1"); head.focus({ preventScroll: true }); }
          else { var f = focusables(dlg); if (f.length) f[0].focus({ preventScroll: true }); }
        }
      } else if (now && before && dlg.id === "academic-overlay" &&
                 document.activeElement === document.body && document.hasFocus()) {
        /* Tab re-render replaces innerHTML and drops focus to body. */
        var h = dlg.querySelector("h2,h3");
        if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
      } else if (!now && before) {
        var opener = openers.get(dlg);
        var ae = document.activeElement;
        if (opener && opener.isConnected && (!ae || ae === document.body || dlg.contains(ae))) {
          opener.focus({ preventScroll: true }); stats.focusReturned++;
        }
        openers.delete(dlg);
      }
      wasVisible.set(dlg, now);
    });
  }

  /* Backup Tab trap + academic Escape. Bubble phase + defaultPrevented
     check means v338-fix/app.js traps always win; this only acts if
     they did not (e.g. future removal, or the academic overlay). */
  document.addEventListener("keydown", function (e) {
    if (e.defaultPrevented) return;
    if (e.key === "Escape") {
      var ac = document.getElementById("academic-overlay");
      if (ac && visible(ac)) {
        var close = ac.querySelector("#ac-close");
        if (close) { e.preventDefault(); close.click(); }
      }
      return;
    }
    if (e.key !== "Tab") return;
    var dlg = topmostModal();
    if (!dlg || dlg.classList.contains("lightbox")) return; /* lightbox owns its trap */
    var f = focusables(dlg);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1], inside = dlg.contains(document.activeElement);
    if (!inside) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---- role=button keyboard activation (graph nodes/edges, lab photo
     figure). Native controls excluded; tl-row already handles keys and
     preventDefaults, so it is never double-activated. ---- */
  function roleButtonTarget(e) {
    var t = e.target.closest && e.target.closest("[role='button']");
    if (!t || /^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(t.tagName)) return null;
    return t;
  }
  document.addEventListener("keydown", function (e) {
    if (e.defaultPrevented) return;
    var t = roleButtonTarget(e); if (!t) return;
    if (e.key === "Enter") { e.preventDefault(); t.click(); }
    else if (e.key === " ") { e.preventDefault(); } /* stop scroll; activate on keyup */
  });
  document.addEventListener("keyup", function (e) {
    if (e.defaultPrevented || e.key !== " ") return;
    var t = roleButtonTarget(e); if (t) { e.preventDefault(); t.click(); }
  });

  /* ---- Runtime repairs for dynamic DOM ---- */
  function repair(root) {
    safe(function () {
      var scope = root && root.querySelectorAll ? root : document;
      var self = scope !== document && scope.matches ? scope : null;
      function all(sel) {
        var list = Array.prototype.slice.call(scope.querySelectorAll(sel));
        if (self && self.matches(sel)) list.unshift(self);
        return list;
      }
      /* Missing alt: caption/title-derived, else decorative empty.
         Never invent a description, never use the filename. */
      all("img:not([alt])").forEach(function (img) {
        var cap = img.getAttribute("data-caption") || img.getAttribute("title") || "";
        img.setAttribute("alt", cap ? cap.split(". ")[0].slice(0, 200) : "");
        img.setAttribute("data-a11y-alt-fixed", "1"); stats.altFixed++;
      });
      /* Decorative SVG: hide icon svg inside named controls and bare svg
         with no title; NEVER hide svg containing focusable nodes
         (graph) or an explicit role/label. */
      all("svg:not([aria-hidden])").forEach(function (svg) {
        if (svg.getAttribute("role") || svg.getAttribute("aria-label")) return;
        if (svg.querySelector("[tabindex],[role='button'],a[href]")) return;
        if (svg.querySelector("title")) return;
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false"); stats.svgHidden++;
      });
      /* Icon-only controls: label from title if present, else flag
         (counted in __atlasA11y) rather than inventing a name. */
      all("button,a[href]").forEach(function (el) {
        if (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby")) return;
        if ((el.textContent || "").trim()) return;
        var img = el.querySelector("img[alt]");
        if (img && img.getAttribute("alt").trim()) return;
        var title = el.getAttribute("title");
        if (title) { el.setAttribute("aria-label", title); stats.labelsFixed++; }
        else if (!el.hasAttribute("data-a11y-unlabelled")) {
          el.setAttribute("data-a11y-unlabelled", "1"); stats.unlabelledFlagged++;
        }
      });
      /* Form controls with only a placeholder: promote it to a name
         (last resort; visible label remains the integrator fix). */
      all("input,select,textarea").forEach(function (el) {
        if (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby")) return;
        if (el.id && document.querySelector("label[for='" + el.id + "']")) return;
        if (el.closest("label")) return;
        var name = el.getAttribute("placeholder") || el.getAttribute("title");
        if (name) { el.setAttribute("aria-label", name); stats.labelsFixed++; }
      });
      /* Academic tablist misuse: no tabpanels, no arrow keys. Demote to
         a labelled group of toggle-like buttons with aria-current. */
      all(".ac-tabs[role='tablist']").forEach(function (nav) {
        nav.removeAttribute("role");
        nav.setAttribute("role", "group");
        nav.setAttribute("aria-label", "Evidence Explorer sections");
        nav.querySelectorAll("[role='tab']").forEach(function (b) {
          b.removeAttribute("role");
          if (b.getAttribute("aria-selected") === "true") b.setAttribute("aria-current", "true");
          b.removeAttribute("aria-selected");
        });
        stats.tablistDemoted++;
      });
      /* Map canvas: role=application traps SR browse mode. Group keeps
         the descriptive label + arrow-key pan; TalkBack/VoiceOver owed. */
      var mc = document.getElementById("map-canvas");
      if (mc && mc.getAttribute("role") === "application") mc.setAttribute("role", "group");
    });
  }

  /* Scoped repairs: only added subtrees are rescanned (the card grid is
     thousands of nodes); attribute changes only re-check dialogs. */
  var pendingRoots = [], pendingDialogs = false, scheduled = false;
  function schedule() {
    if (scheduled) return; scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      var roots = pendingRoots; pendingRoots = [];
      roots.forEach(function (r) { if (r.isConnected) repair(r); });
      if (pendingDialogs) { pendingDialogs = false; scanDialogs(); }
    });
  }
  safe(function () {
    repair(document); scanDialogs();
    new MutationObserver(function (records) {
      records.forEach(function (rec) {
        if (rec.type === "attributes") { pendingDialogs = true; return; }
        rec.addedNodes.forEach(function (n) {
          if (n.nodeType === 1) { pendingRoots.push(n); pendingDialogs = true; }
        });
      });
      schedule();
    }).observe(document.body, {
      childList: true, subtree: true,
      attributes: true, attributeFilter: ["hidden", "class"]
    });
  });
})();

/* Atlas v344 Lane 3 — modal stacking / loading states / z-index / focus.
   STAGED ONLY. Integrator: append verbatim to END of assets/a11y.js
   (existing file, no new file/script tag; a11y.js already defers after
   v338-fix.js/lane11.js/lane14.js). Idempotent, no network/storage,
   never throws. Does not edit any existing handler: it arbitrates in
   the capture phase so ONE Escape / ONE Tab trap acts on the visually
   topmost modal only. */
(function () {
  "use strict";
  if (window.__atlasLane3Modal) return;
  var stats = { escArbitrated: 0, tabTrapped: 0, focusPulled: 0,
                busyMarked: 0, scrollLocked: 0 };
  window.__atlasLane3Modal = stats;
  function safe(fn) { try { fn(); } catch (e) {} }

  /* ---- 1. Z-index scale repair (injected last, wins ties) ----
     Documented scale after this patch:
       60-90   in-page chrome (bottomnav 60 via v338-fix, pin-preview)
       112     topbar        118  non-modal popovers (gloss/tour/plaques)
       125     sheet         130  inspector/toast   135 lightbox
       140     expanded map/lightbox   145 academic overlay (modal)
       400     lane14 overlay          2000 boot veil
       2100    skip-link (focused)     9999-10001 lane dialogs
     Fixes: lightbox was z1000 (v338-fix runtime style) normally but
     z140 when .expanded (higher specificity) — expanding DROPPED it
     under academic 145 / shard-plaques 240 / lane14 400. Skip-link
     was 1000 despite a11y.css claiming "above boot veil" (2000).
     Non-modal gloss-card/tour sat at 130 = inspector, shard-plaques
     at 240 over sheets/lightbox. */
  safe(function () {
    if (document.getElementById("lane3-modal-style")) return;
    var s = document.createElement("style");
    s.id = "lane3-modal-style";
    s.textContent =
      ".lightbox{z-index:135}" +
      ".lightbox.expanded,.lightbox.fs-fixed{z-index:140}" +
      ".skip-link:focus,.skip-link:focus-visible{z-index:2100}" +
      ".gloss-card,.tour,.shard-plaques{z-index:118}" +
      "@media (prefers-reduced-motion:reduce){.boot-veil{transition:none}}";
    document.head.appendChild(s);
  });

  function visible(el) {
    return !!el && !el.closest("[hidden]") && el.getClientRects().length > 0;
  }
  function focusables(root) {
    return Array.prototype.filter.call(
      root.querySelectorAll("a[href],button:not([disabled]),input:not([disabled]),select,textarea,summary,[tabindex]:not([tabindex='-1'])"),
      function (el) { return el.getClientRects().length > 0; });
  }
  /* Effective z: highest positioned ancestor-or-self z-index (sheet
     panel inherits .sheet 125; #l11-card inherits #l11-dlg 10001).
     Native <dialog open> is in the top layer: always above z-index. */
  function effZ(el) {
    if (el.tagName === "DIALOG" && el.open) return Infinity;
    var z = 0, n = el;
    while (n && n !== document.body) {
      var cs = getComputedStyle(n);
      if (cs.position !== "static" && cs.zIndex !== "auto")
        z = Math.max(z, parseInt(cs.zIndex, 10) || 0);
      n = n.parentElement;
    }
    return z;
  }
  /* Open-order stamp breaks z ties by recency, not DOM order (the
     v338-fix/a11y traps pick last-in-DOM, which is wrong when a
     10001 dialog precedes a 145 overlay in the DOM). */
  var seq = 0, seen = new WeakMap();
  function modals() {
    var out = [];
    document.querySelectorAll("dialog[open],[aria-modal='true']").forEach(function (d) {
      if (!visible(d)) { seen.delete(d); return; }
      if (!seen.has(d)) seen.set(d, ++seq);
      out.push(d);
    });
    return out;
  }
  function topmost() {
    var best = null, bz = -1, bs = -1;
    modals().forEach(function (d) {
      var z = effZ(d), s = seen.get(d) || 0;
      if (z > bz || (z === bz && s > bs)) { best = d; bz = z; bs = s; }
    });
    return best;
  }
  window.__atlasTopModal = topmost; /* integrator/gate probe */

  function closeTop(d) {
    /* Prefer the surface's own close control so its focus-return,
       scroll-unlock and state cleanup run exactly as designed. */
    var btn = d.querySelector(
      "#l11-close,#t339-close,#c25-close,#b326-close,#l14-close,#ac-close," +
      ".insp-close,.sheet-close,[data-close],[aria-label^='Close']");
    if (!btn) d.querySelectorAll("button").forEach(function (b) {
      if (!btn && /^\s*Close\b/.test(b.textContent || "")) btn = b;
    });
    if (btn) { btn.click(); return true; }
    if (d.tagName === "DIALOG" && d.open) { d.close(); return true; }
    var host = d.closest(".sheet,.inspector,.ac-wrap,.l14-overlay,[id$='-dlg']") || d;
    host.hidden = true; host.classList.remove("open");
    return true;
  }

  /* ---- 2. Escape: close ONLY the topmost modal ----
     Before: app.js global Escape closed source+charter+sheets+tour+
     playback at once, and lane11/teacher339/c25/b326/a11y(academic)
     each had their own document Escape with no stopPropagation —
     one press collapsed the whole stack. Capture phase runs first;
     stopPropagation keeps every legacy handler out of this press.
     With no modal open we do nothing, so map/graph/tour Escape
     behaviour is untouched. Native dialog: stop propagation but do
     NOT preventDefault, so the browser cancel closes only it. */
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    var top = topmost();
    if (!top) return;
    e.stopPropagation();
    if (top.tagName === "DIALOG" && top.open) { stats.escArbitrated++; return; }
    e.preventDefault();
    stats.escArbitrated++;
    closeTop(top);
  }, true);

  /* ---- 3. Tab: trap in the VISUALLY topmost modal ----
     Capture + stopPropagation pre-empts the DOM-order traps in
     v338-fix.js/a11y.js only when they would pick a different
     surface; lightbox keeps its own trap when it is topmost.
     Window-capture registration is load-bearing: v338-fix's trap is
     document-capture and registered earlier, so a document-capture
     arbiter would see its (wrong-surface) preventDefault first —
     verified in the lane harness before this change. */
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || e.defaultPrevented) return;
    var top = topmost();
    if (!top || top.classList.contains("lightbox")) return;
    if (top.tagName === "DIALOG" && top.open) return; /* native trap */
    var f = focusables(top);
    e.stopPropagation();
    if (!f.length) { e.preventDefault(); return; }
    var first = f[0], last = f[f.length - 1], ae = document.activeElement;
    if (!top.contains(ae)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); stats.tabTrapped++; }
    else if (e.shiftKey && ae === first) { e.preventDefault(); last.focus(); stats.tabTrapped++; }
    else if (!e.shiftKey && ae === last) { e.preventDefault(); first.focus(); stats.tabTrapped++; }
    /* mid-list Tab: stopPropagation above already prevents the
       legacy traps re-deciding; default movement stays in-dialog. */
  }, true);

  /* ---- 4. Focus guard: focus landing outside the topmost modal
     (stale opener restore, innerHTML re-render, programmatic open)
     is pulled back in. Skip-link and toast Undo stay reachable. ---- */
  window.addEventListener("focusin", function (e) {
    var t = e.target;
    if (!t || t === document.body) return;
    if (t.closest && t.closest(".skip-link,.toast")) return;
    var top = topmost();
    if (!top || top.contains(t)) return;
    if (top.tagName === "DIALOG" && top.open) return;
    var f = focusables(top);
    if (f.length) { stats.focusPulled++; f[0].focus({ preventScroll: true }); }
  }, true);

  /* ---- 5. Loading states: dialog "Loading…" gets announced ----
     lane11/teacher339/c25/b326/academic/chronology open with a bare
     <p>Loading…</p>: no role=status, no aria-busy, so SR users hear
     the dialog title then silence until content swaps. Mark busy
     while a loading node is the dialog's content; clear on swap.
     Also: boot veil is role=status yet contains focusable buttons
     and stays tabbable through its 500ms .done fade — inert it. */
  function markLoading(root) {
    (root.querySelectorAll ? root : document)
      .querySelectorAll("dialog[open],[aria-modal='true']").forEach(function (d) {
        if (!visible(d)) return;
        var load = null;
        d.querySelectorAll("p,div").forEach(function (n) {
          if (!load && n.children.length === 0 &&
              /^\s*Loading\b/.test(n.textContent || "")) load = n;
        });
        if (load) {
          if (!load.getAttribute("role")) load.setAttribute("role", "status");
          if (d.getAttribute("aria-busy") !== "true") {
            d.setAttribute("aria-busy", "true"); stats.busyMarked++;
          }
        } else if (d.getAttribute("aria-busy") === "true" &&
                   d.getAttribute("data-lane3-busy") === "1") {
          d.removeAttribute("aria-busy");
        }
        if (load) d.setAttribute("data-lane3-busy", "1");
      });
    var veil = document.getElementById("boot-veil");
    if (veil) {
      veil.setAttribute("aria-busy", veil.classList.contains("done") ? "false" : "true");
      if (veil.classList.contains("done") || veil.classList.contains("failed")) {
        if (veil.classList.contains("done")) {
          veil.setAttribute("aria-hidden", "true");
          try { veil.inert = true; } catch (e) {}
        }
      }
    }
  }

  /* ---- 6. Scroll lock for modals that never locked ----
     Sheets/inspector/charter/lightbox lock via app.js lockScroll;
     lane11/teacher339/c25/b326/academic/lane14 do not, so the page
     scrolls behind them on a phone. Own the lock only when we set
     it; never clear a lock app.js set. ---- */
  var weLocked = false;
  function syncScroll() {
    var any = modals().length > 0;
    if (any && document.body.style.overflow !== "hidden") {
      document.body.style.overflow = "hidden";
      weLocked = true; stats.scrollLocked++;
    } else if (!any && weLocked) {
      document.body.style.overflow = "";
      weLocked = false;
    }
  }

  safe(function () {
    markLoading(document); syncScroll();
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () {
        pending = false;
        safe(function () { markLoading(document); syncScroll(); });
      });
    }).observe(document.body, {
      childList: true, subtree: true,
      attributes: true, attributeFilter: ["hidden", "class", "open"]
    });
  });
})();


/* Atlas v344 Lane8 phone patch JS — append END of assets/a11y.js (no new
   file/tag). Idempotent, never throws. Fixes:
   L8-J1 More>System Health opens Charter at top; health panel below fold.
         Scroll it into view so the tapped thing is what user sees.
   L8-J2 Academic/charter overlay survives hash navigation (record deep link
         lands under stale overlay). Close overlays on hashchange to record. */
(function(){try{
 if(window.__atlasLane8Phone)return;window.__atlasLane8Phone=1;
 document.addEventListener('click',function(e){
   var b=e.target.closest&&e.target.closest('[data-more="health"]');if(!b)return;
   setTimeout(function(){try{
     var p=document.querySelector('#cpanel-health:not([hidden])')||document.getElementById('sys-health');
     if(p)p.scrollIntoView({block:'start'});
   }catch(_){}},350);
 },true);
 window.addEventListener('hashchange',function(){try{
   if(!/^#\/record\//.test(location.hash))return;
   ['academic-overlay','charter'].forEach(function(id){
     var o=document.getElementById(id);if(!o||o.hidden)return;
     var c=o.querySelector('[id$="-close"],button');if(c)c.click();else o.hidden=true;
   });
 }catch(_){}});
}catch(_){}})();

;(function(){function lock(){var o=[...document.querySelectorAll('.sheet')].some(function(e){var s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&e.getBoundingClientRect().height>0});document.documentElement.style.overflow=o?'hidden':'';document.body.style.overflow=o?'hidden':''}new MutationObserver(lock).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class','style','hidden']});setInterval(lock,500);lock()})();
