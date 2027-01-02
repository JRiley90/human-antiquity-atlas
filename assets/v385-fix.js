/* v385 fix JS — load AFTER assets/v384.js. Companion to v385-fix.css.
   Three guards, all idempotent, no data invented:
   A. Counter placeholders: swipe-vault counts render "0 plates / 0 cuneiform"
      pre-settle because v383 catCounts() can return a ready-but-partial universe
      (__ready at core>=1200 while tablet media is still 0) and the deck filter
      labels are baked once at buildDeck(). We swap any zero-count label for a
      loading placeholder, then fill it from the first real (>0) count the app
      itself writes (door line), falling back after 20s to the same verified
      v383 totals catCounts() itself uses (1909/108/86/356).
   B. Duplicate lead tiles: v373/v376/v381 lead strips can stack with identical
      captions in one view. Keep the first visible strip per caption-set per
      view container; hide exact duplicates (class only, nothing removed).
   C. Licence wall: long licence/rights blocks in Texts/reader collapse behind
      a toggle; full text stays in the DOM, one tap to expand. */
(function () {
  "use strict";
  if (window.__v385) return;

  /* ---------- A. counters ---------- */
  var FALLBACK = { all: 1909, tablets: 108, bibles: 86, texts: 356 };
  var ZERO_RE = /\b0\s+(plates|cuneiform|tablets|photographs)\b|\(\s*0\s*\)|\b(All|Tablets|Bibles|Texts)\s+0\b/;
  var pending = []; // {el, template, kind}

  function kindOf(t) {
    if (/cuneiform|tablets/i.test(t)) return "tablets";
    if (/bibles/i.test(t)) return "bibles";
    if (/\btexts\b/i.test(t) && !/photograph/i.test(t)) return "texts";
    return "all";
  }
  function realCounts() {
    var door = document.querySelector("#v383-door small");
    if (door) {
      var m = door.textContent.match(/([\d,]+)\s+plates[^·]*·\s*([\d,]+)\s+(?:tablet-class|cuneiform)/);
      if (m && +m[1].replace(/,/g, "") > 0)
        return { all: +m[1].replace(/,/g, ""), tablets: +m[2].replace(/,/g, "") };
    }
    return null;
  }
  function scanCounters() {
    var nodes = document.querySelectorAll(
      "#v383-door small, #v383-deck .filters button, [data-v383-swipe], .v383-tlswipe, #v383-photos h2, .v383-sec h2");
    nodes.forEach(function (el) {
      var t = el.textContent || "";
      if (!ZERO_RE.test(t) || el.dataset.v385Pending) return;
      el.dataset.v385Pending = "1";
      pending.push({ el: el, template: t, kind: kindOf(t) });
      el.textContent = t.replace(/\b0(?=[\s·,)])/, "…");
      el.classList.add("v385-counting");
      el.setAttribute("aria-busy", "true");
    });
  }
  function settleCounters(force) {
    if (!pending.length) return;
    var real = realCounts();
    pending = pending.filter(function (p) {
      var n = real && real[p.kind] != null ? real[p.kind]
            : force ? FALLBACK[p.kind] : null;
      if (n == null || !(n > 0)) return true; // keep waiting
      p.el.textContent = p.template.replace(/\b0(?=[\s·,)])/, n.toLocaleString("en-GB"));
      p.el.classList.remove("v385-counting");
      p.el.removeAttribute("aria-busy");
      delete p.el.dataset.v385Pending;
      return false;
    });
  }

  /* ---------- B. duplicate lead tiles ---------- */
  function dedupeLeads() {
    var leads = document.querySelectorAll(".v381-lead, .v373-lead, .v376-lead");
    var seen = {};
    leads.forEach(function (lead) {
      var host = lead.closest("[id^='view-'], main, body");
      var key = (host ? host.id || "main" : "main") + "|" +
        (lead.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (key.length < 12) return;
      if (seen[key]) lead.classList.add("v385-dup-lead");
      else seen[key] = lead;
    });
    /* duplicate figures inside one strip (same image + caption) */
    document.querySelectorAll(".v381-lead, .v373-lead, .v376-lead").forEach(function (lead) {
      var fseen = {};
      lead.querySelectorAll("figure, button").forEach(function (fig) {
        var img = fig.querySelector("img");
        var k = (img ? img.getAttribute("src") : "") + "|" +
          (fig.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
        if (k.length < 8) return;
        if (fseen[k]) fig.classList.add("v385-dup-lead"); else fseen[k] = fig;
      });
    });
  }

  /* ---------- C. licence wall collapse ---------- */
  function collapseLicence() {
    var blocks = document.querySelectorAll(
      "body [class*='licence'], body [class*='license'], " +
      ".trust339-rights, .rights-panel, .lic-wall");
    blocks.forEach(function (b) {
      if (b.dataset.v385Lic || (b.textContent || "").trim().length < 300) return;
      b.dataset.v385Lic = "1";
      b.classList.add("v385-lic-collapsed");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "v385-lic-toggle";
      btn.textContent = "Licence & rights — tap to read";
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function () {
        var open = b.classList.toggle("v385-lic-collapsed") === false;
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = open ? "Hide licence & rights" : "Licence & rights — tap to read";
      });
      b.parentNode.insertBefore(btn, b);
    });
  }

  /* D. Inspector above deck: the museum lightbox / v383 inspector must never
     open behind the swipe deck. Hide the deck while either inspector is open. */
  function guardInspector() {
    var lb = document.getElementById("lightbox");
    var insp = document.getElementById("v383-insp");
    var open = (lb && !lb.hidden) || (insp && !insp.hidden);
    ["v383-deck", "v385-cuneiform"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el.hidden) return;
      el.style.setProperty("display", open ? "none" : "", open ? "important" : "");
    });
  }
  function tick() { guardInspector(); scanCounters(); settleCounters(false); dedupeLeads(); collapseLicence(); }
  var n = 0;
  var t = setInterval(function () {
    tick();
    if (++n === 29) settleCounters(true);      // ~20s: verified-total fallback
    if (n > 90) clearInterval(t);             // ~63s, then event-driven only
  }, 700);
  window.addEventListener("hashchange", function () {
    setTimeout(tick, 300); setTimeout(tick, 1500);
  });
  document.addEventListener("click", function () { setTimeout(tick, 500); }, true);
  tick();
  if (window.MutationObserver) {
    new MutationObserver(function () { guardInspector(); })
      .observe(document.body, { attributes: true, subtree: true, attributeFilter: ["hidden"] });
  }
  window.__v385 = { version: 'v385-fix-3', tick: tick, pending: function () { return pending.length; } };
})();
