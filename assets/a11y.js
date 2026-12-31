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
      h.textContent = "The Ancient History Cyclopedia Atlas";
      main.insertBefore(h, main.firstChild);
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
