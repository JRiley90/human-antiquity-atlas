/* Atlas v339 Lane 20 — Connected: Recorded vs Derived.
   Boot-safe: no fetch, no work at load beyond a MutationObserver on
   #view-detail; computation runs only when a dossier is open and the
   sources shard (which carries ATLAS.relationships) has landed.
   DERIVED links are computed client-side from fields already in the
   bundle (modern country, wing, dated window, shared source authority).
   They are NEVER added to ATLAS.relationships, never counted in any
   relationship total, never drawn in the graph, and are labelled
   DERIVED with their reasons. Sharing a country/wing/era/authority is
   not evidence of historical contact. */
(function () {
  "use strict";
  var CAP = 8;               /* derived rows shown, hard cap */
  var PER_WING_CAP = 3;      /* diversity: max derived rows from one wing */
  var AUTHORITY_DF_MAX = 40; /* shared authority only if specific (<=40 sources cite it) */
  var GENERIC_AUTHORITY = /^(wikipedia|wikimedia|encyclopaedia britannica|not recorded|pubmed|researchgate|academia\.edu|sciencedirect|doi resolver|edgepedia|world history encyclopedia|cambridge\.org)/i;
  var WING_LABEL = { civilisation: "Civilisation", humans: "Ancient humans", discovery: "Discovery",
                     technology: "Tools & technology", texts: "Text & script", unresolved: "Unresolved" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* "United Kingdom (England)" -> "united kingdom"; multi/held/unknown -> null */
  function normCountry(c) {
    if (!c) return null;
    var s = String(c).split(";")[0].replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
    if (!s || /^(multiple|unknown|various|global)/.test(s) || s.indexOf(",") > -1) return null;
    return s;
  }
  function windowOf(r) {
    var d = (r.datings && r.datings[0]) || r.dating || null;
    if (!d || d.start_year == null) return null;
    return [d.start_year, d.end_year != null ? d.end_year : d.start_year];
  }
  function eraOverlap(a, b) { /* returns overlap years or 0 */
    var wa = windowOf(a), wb = windowOf(b);
    if (!wa || !wb) return 0;
    var lo = Math.max(wa[0], wb[0]), hi = Math.min(wa[1], wb[1]);
    return hi >= lo ? hi - lo + 1 : 0;
  }
  function recordedNeighbours(id, rels) {
    var out = {}, n = 0;
    (rels || []).forEach(function (e) {
      if (e.evidence_classification === "RETRACTED") return;
      if (e.source_record_id === id) { out[e.target_record_id] = 1; n++; }
      else if (e.target_record_id === id) { out[e.source_record_id] = 1; n++; }
    });
    return { ids: out, edges: n };
  }
  /* authorities: {recordId: {institution:1}} built only from loaded claims;
     df: {institution: sourceCount}. Both optional. */
  function derivedFor(record, records, rels, authorities, df) {
    var rec = recordedNeighbours(record.id, rels);
    var myCountry = normCountry(record.place && record.place.modern_country);
    var myAuth = (authorities && authorities[record.id]) || null;
    var scored = [];
    records.forEach(function (o) {
      if (o.id === record.id || rec.ids[o.id]) return; /* never re-derive a recorded neighbour */
      var reasons = [], score = 0;
      var oc = normCountry(o.place && o.place.modern_country);
      if (myCountry && oc && oc === myCountry) {
        score += 3; reasons.push("same modern country (" + (o.place.modern_country || "").split(";")[0].replace(/\s*\([^)]*\)\s*/g, "").trim() + ")");
      }
      var ov = eraOverlap(record, o);
      if (ov > 0) {
        var wa = windowOf(record), wb = windowOf(o);
        var span = Math.max(1, Math.min(wa[1] - wa[0] + 1, wb[1] - wb[0] + 1));
        score += 1 + Math.min(2, 2 * ov / span); /* tight overlap ranks above a glancing one */
        reasons.push("dated windows overlap");
      }
      if (o.collection && o.collection === record.collection) {
        score += 1; reasons.push("same wing (" + (WING_LABEL[o.collection] || o.collection) + ")");
      }
      if (myAuth && authorities[o.id]) {
        var shared = Object.keys(myAuth).filter(function (inst) {
          return authorities[o.id][inst] && !GENERIC_AUTHORITY.test(inst) &&
                 (!df || (df[inst] || 0) <= AUTHORITY_DF_MAX);
        });
        if (shared.length) { score += 4; reasons.push("shared source authority (" + shared[0] + ")"); }
      }
      /* Gate: at least two independent signals AND a place/authority anchor
         (same modern country or shared source authority). Era+wing alone is
         generic resemblance and never surfaces; same-wing alone never does. */
      var anchored = reasons.some(function (r) { return r.indexOf("same modern country") === 0 || r.indexOf("shared source authority") === 0; });
      if (anchored && reasons.length >= 2) scored.push({ record: o, score: score, reasons: reasons });
    });
    scored.sort(function (a, b) {
      return b.score - a.score || (b.record.claim_count || 0) - (a.record.claim_count || 0) ||
             String(a.record.title).localeCompare(String(b.record.title));
    });
    var out = [], perWing = {};
    for (var i = 0; i < scored.length && out.length < CAP; i++) {
      var w = scored[i].record.collection || "?";
      if ((perWing[w] || 0) >= PER_WING_CAP) continue;
      perWing[w] = (perWing[w] || 0) + 1;
      out.push(scored[i]);
    }
    return { derived: out, candidates: scored.length, recordedEdges: rec.edges };
  }
  function buildAuthorities(records, sources) {
    var auth = {}, df = {};
    Object.keys(sources || {}).forEach(function (sid) {
      var inst = sources[sid] && sources[sid].institution_or_publisher;
      if (inst) df[inst] = (df[inst] || 0) + 1;
    });
    records.forEach(function (r) {
      if (!r.claims) return; /* wing shard not loaded yet: no authority signal, honestly absent */
      var set = {};
      r.claims.forEach(function (c) {
        (c.source_links || []).forEach(function (sl) {
          var s = sources && sources[sl.source_id || sl];
          if (s && s.institution_or_publisher) set[s.institution_or_publisher] = 1;
        });
      });
      if (Object.keys(set).length) auth[r.id] = set;
    });
    return { authorities: auth, df: df };
  }
  function yearLabel(y) { return y < 0 ? Math.abs(y).toLocaleString("en-GB") + " BCE" : (y === 0 ? "1 BCE" : y + " CE"); }
  function sectionHtml(record, result) {
    var h = '<section class="claim-group lane20-connected" data-lane20="' + esc(record.id) + '" aria-label="Connected records">'
      + "<h3>Connected</h3>"
      + '<h4 class="lane20-sub">Recorded relationships</h4>';
    if (result.recordedEdges > 0) {
      h += "<p>" + result.recordedEdges + " recorded relationship" + (result.recordedEdges === 1 ? "" : "s")
        + " held in the Atlas data for this record — shown in full under “Related audited records” with type, grade, rationale and source.</p>";
    } else {
      h += "<p>No recorded relationships yet for this record. That is a gap in the Atlas data, not a claim that it stood alone — and no link is invented to fill it.</p>";
    }
    h += '<h4 class="lane20-sub">Derived links <span class="lane20-badge">DERIVED — not evidence</span></h4>'
      + "<p>Computed on this device from fields already in the Atlas (modern country, wing, dated window, shared source authority). "
      + "A derived link is a reading suggestion only: it is not a recorded relationship, not evidence of contact, influence or resemblance, "
      + "and it is never counted in the Atlas relationship totals or drawn in the connections graph.</p>";
    if (!result.derived.length) {
      h += "<p>No derived links pass the two-signal, place-or-authority-anchored gate for this record.</p>";
    } else {
      h += '<div class="lane20-list">' + result.derived.map(function (d) {
        var w = windowOf(d.record);
        var meta = [WING_LABEL[d.record.collection] || d.record.collection,
                    d.record.place && d.record.place.modern_country,
                    w ? yearLabel(w[0]) + (w[1] !== w[0] ? " – " + yearLabel(w[1]) : "") : null]
                   .filter(Boolean).join(" · ");
        return '<button type="button" class="lane20-row" data-lane20-open="' + esc(d.record.id) + '">'
          + '<span class="lane20-badge">DERIVED</span>'
          + '<span class="lane20-title">' + esc(d.record.title) + "</span>"
          + '<span class="lane20-meta">' + esc(meta) + "</span>"
          + '<span class="lane20-why">Why shown: ' + esc(d.reasons.join(" · ")) + "</span></button>";
      }).join("") + "</div>"
      + "<p>Showing " + result.derived.length + " of " + result.candidates
      + " derived candidates, ranked by signal strength and capped at " + CAP + " (max " + PER_WING_CAP + " per wing).</p>";
    }
    return h + "</section>";
  }
  var CSS = ".lane20-connected{box-sizing:border-box;max-width:100%}"
    + ".lane20-sub{margin:14px 0 4px}"
    + ".lane20-badge{display:inline-block;border:1px dashed var(--line,#8a7a5c);border-radius:999px;"
    + "padding:1px 8px;font-size:.72em;letter-spacing:.06em;vertical-align:middle;white-space:nowrap}"
    + ".lane20-list{display:flex;flex-direction:column;gap:8px;margin:10px 0}"
    + ".lane20-row{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;"
    + "box-sizing:border-box;min-height:44px;padding:10px 12px;text-align:left;cursor:pointer;"
    + "background:transparent;color:inherit;border:1px dashed var(--line,#8a7a5c);border-radius:8px;font:inherit}"
    + ".lane20-title{font-weight:600;overflow-wrap:anywhere}"
    + ".lane20-meta,.lane20-why{font-size:.88em;opacity:.85;overflow-wrap:anywhere}";

  function currentId() {
    var m = /^#\/record\/([^?]+)/.exec(location.hash || "");
    return m ? decodeURIComponent(m[1]) : null;
  }
  function render() {
    var host = document.getElementById("view-detail");
    if (!host || host.hidden) return;
    var id = currentId();
    if (!id || !window.ATLAS || !window.ATLAS.records) return;
    var record = null;
    for (var i = 0; i < window.ATLAS.records.length; i++)
      if (window.ATLAS.records[i].id === id) { record = window.ATLAS.records[i]; break; }
    if (!record) return; /* overlay records keep their own detail view */
    var existing = host.querySelector("[data-lane20]");
    if (existing && existing.getAttribute("data-lane20") === id) return;
    if (!window.ATLAS.relationships || !window.ATLAS.relationships.length) {
      /* Recorded edges arrive with the sources shard; never call a record
         an orphan before they land. */
      if (window.__atlasGate && window.__atlasGate.awaitSources)
        window.__atlasGate.awaitSources(function () { render(); });
      return;
    }
    if (!document.getElementById("lane20-css")) {
      var st = document.createElement("style"); st.id = "lane20-css"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var built = buildAuthorities(window.ATLAS.records, window.ATLAS.sources || {});
    var result = derivedFor(record, window.ATLAS.records, window.ATLAS.relationships,
                            built.authorities, built.df);
    var tmp = document.createElement("div");
    tmp.innerHTML = sectionHtml(record, result);
    var node = tmp.firstChild;
    /* Anchor after the existing Related audited records group; else before
       Nearby sites; else at the end of the dossier. */
    var anchor = null, before = null;
    host.querySelectorAll(".claim-group > h3").forEach(function (h3) {
      if (/Related audited records/.test(h3.textContent)) anchor = h3.parentNode;
      if (/Nearby sites/.test(h3.textContent)) before = h3.parentNode;
    });
    if (existing) existing.parentNode.removeChild(existing);
    if (anchor && anchor.nextSibling) host.insertBefore(node, anchor.nextSibling);
    else if (anchor) host.appendChild(node);
    else if (before) host.insertBefore(node, before);
    else host.appendChild(node);
    node.querySelectorAll("[data-lane20-open]").forEach(function (b) {
      b.addEventListener("click", function () {
        location.hash = "#/record/" + b.getAttribute("data-lane20-open");
      });
    });
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { derivedFor: derivedFor, recordedNeighbours: recordedNeighbours,
                       normCountry: normCountry, eraOverlap: eraOverlap,
                       buildAuthorities: buildAuthorities, sectionHtml: sectionHtml, CAP: CAP };
    return;
  }
  var host = document.getElementById("view-detail");
  if (host && typeof MutationObserver !== "undefined") {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      setTimeout(function () { pending = false; try { render(); } catch (e) {} }, 60);
    }).observe(host, { childList: true });
  }
  window.addEventListener("hashchange", function () { setTimeout(function () { try { render(); } catch (e) {} }, 120); });
})();
;
/* ===== folded identity341.js (v343 single-script) ===== */
/* Atlas v341 Epigraphic Astrolabe — guarded composition/decoration only */

/* ===== homepage/home.js ===== */
/* Atlas v341 homepage composition — reorder existing rooms only.
   Moves nodes (handlers travel with them), sets wayfinding eyebrows,
   creates no content, fetches nothing. Guarded + idempotent; retries
   while the async v338-fix layers mount (<=8s). Load after v338-fix.js. */
(function () {
  "use strict";
  try {
    if (window.__atlasV341Home) return;
    window.__atlasV341Home = true;

    function railBlock(host, headingText, containerId) {
      var box = document.getElementById(containerId);
      if (!box || box.parentNode !== host) return null;
      var nodes = [box], el = box.previousElementSibling, guard = 0;
      while (el && guard++ < 4) {
        if (el.classList && el.classList.contains("rail-sub")) { nodes.unshift(el); el = el.previousElementSibling; continue; }
        if (el.classList && el.classList.contains("rail-h") &&
            el.textContent.indexOf(headingText) > -1) { nodes.unshift(el); break; }
        return null; /* unexpected neighbour: do not guess */
      }
      return nodes.length > 1 ? nodes : null;
    }

    var composedOnce = false;
    function compose() {
      var host = document.getElementById("view-explore");
      if (!host) return false;
      var chamber = document.getElementById("image-first-home");
      var hero = host.querySelector(":scope > .hero");
      var journeys = document.getElementById("journeys-wrap");
      var newly = document.getElementById("v330-new");
      var anchor = document.getElementById("opened-wrap") ||
                   document.getElementById("filterbar");
      if (!chamber || !hero || !anchor || anchor.parentNode !== host) return false;

      var wings = railBlock(host, "six wings", "wings");
      var featured = railBlock(host, "Featured records", "hero-strip");
      var epistemic = railBlock(host, "evidence by its state", "epistemic-wings");
      var era = railBlock(host, "Browse by era", "era-bands");
      if (!wings || !featured || !epistemic || !era || !journeys) return false;

      /* #v330-new's own layer re-inserts it after the chamber until it
         is filled; only move it once filled, else keep retrying. */
      var newlyReady = newly && newly.parentNode === host &&
                       !newly.hasAttribute("data-lane6-placeholder");

      /* Never yank the page from under a visitor who has scrolled. */
      if ((window.scrollY || 0) > 400) return true;

      var seq = [];
      if (!composedOnce) {
        seq.push([chamber], [hero], wings, featured, [journeys], epistemic, era);
        composedOnce = true;
      }
      if (newlyReady) seq.push([newly]);
      seq.forEach(function (block) {
        block.forEach(function (node) { host.insertBefore(node, anchor); });
      });

      var labels = [
        [chamber, "I · The chamber"],
        [hero, "II · The inscription"],
        [wings[0], "III · The six wings"],
        [featured[0], "IV · The gallery"],
        [journeys.querySelector(".rail-h") || journeys, "V · Journeys"],
        [epistemic[0], "VI · The instruments"],
        [era[0], "VI · The instruments"]
      ];
      if (newlyReady) labels.push([newly, "VII · New arrivals"]);
      labels.forEach(function (pair) {
        if (pair[0] && pair[0].getAttribute("data-obs") !== pair[1]) {
          pair[0].setAttribute("data-obs", pair[1]);
        }
      });
      document.body.classList.add("v341-home");
      return newlyReady; /* keep retrying until newly-added lands */
    }

    var started = Date.now();
    (function attempt() {
      var done = false;
      try { done = compose(); } catch (e) { done = false; }
      if (!done && Date.now() - started < 8000) setTimeout(attempt, 250);
    })();
  } catch (e) { /* leave the Atlas exactly as it was */ }
})();


/* ===== sections/sections.js ===== */
/* Atlas v341 — SECTIONS lane decoration.
   Safe node decoration ONLY: adds section classes + one aria-hidden eyebrow
   per record card, derived from data already on the card. No fetching, no
   storage, no event handling, no text changes to existing nodes, no
   reordering. Every step is guarded and idempotent; if anything here
   fails, the Atlas renders exactly as v339 (sections.css still styles
   wing doors / filters / badges / plates without this file).

   Why this file exists: v339 renderCards() emits
     <article class="card"> … <span class="coll-tag">Discovery</span> …
   with NO collection data attribute, and wing-*.html pages carry no body
   class at all. Section personality per card/page is therefore impossible
   in pure CSS. Derivation sources, all already printed on the node:
     - collection  <- .coll-tag text (exact COLL_LABEL strings from app.js)
     - rock art    <- record slug (data-open) + card title phrases only
                      ("rock art", "petroglyph", "cave paintings", …);
                      summary/caption text is deliberately NOT searched,
                      so a record that merely mentions rock art is not
                      dressed as one. Dataset/archive/manuscript records
                      about rock art are excluded.
     - site/placed <- .meta coordinate line renderCards printed
                      ("12.3456, -1.2345" vs "Coordinates: none recorded…")
     - grid gait   <- pressed #coll-chips chip (data-coll / aria-pressed)
     - wing page   <- location.pathname (wing-discovery.html etc.)
   Eyebrow text is the section's purpose label; it duplicates the section
   name already in .coll-tag, so it is aria-hidden. */
(function () {
  "use strict";
  if (window.__atlasSections) return; /* double-include guard */

  var COLL_BY_TAG = {
    "Civilisation": "civilisation",
    "Discovery": "discovery",
    "Ancient humans": "humans",
    "Tools & technology": "technology",
    "Text & script": "texts",
    "Unresolved": "unresolved"
  };
  var EYEBROW = {
    civilisation: "Civilisation profile",
    discovery: "Museum presentation",
    humans: "Ancient humans",
    technology: "Tools & technology",
    texts: "Texts & scripts",
    unresolved: "Unresolved — assessed honestly",
    "rock-art": "Rock art"
  };
  /* Wing-page eyebrow: purpose + the wing's own subtitle as written in
     renderWingFronts() (app.js). No new claims about any record. */
  var WING_PAGE = {
    civilisation: "Immersive profiles · Empires, cities and the first states",
    discovery: "Museum presentation · Sites and finds, as excavated",
    humans: "Ancient humans · Our species and its extinct kin",
    technology: "Tools & technology · Tools, machines and engineering",
    texts: "Texts & scripts · Scripts, tablets and inscriptions",
    unresolved: "Unresolved · Assessed honestly, left open"
  };
  var ROCK_ART = /\b(rock[- ]art|petroglyphs?|pictographs?|cave paintings?|cave art|hand stencils?|rock paintings?|rock engravings?|rock carvings?|painted shelters?|parietal art)\b/i;
  var ROCK_ART_EXCLUDE = /\b(dataset|archive|manuscripts?)\b/i;
  var COORDS = /^-?\d+\.\d{4},\s-?\d+\.\d{4}$/;
  var NO_COORDS = /^Coordinates:\s*none recorded/i;

  function isRockArt(slug, title) {
    var hay = String(slug || "").replace(/-/g, " ") + " " + String(title || "");
    return ROCK_ART.test(hay) && !ROCK_ART_EXCLUDE.test(hay);
  }
  function textOf(el) { return el ? String(el.textContent || "").trim() : ""; }

  function decorateCard(card) {
    if (!card || card.getAttribute("data-sec-done")) return;
    card.setAttribute("data-sec-done", "1");
    var tag = textOf(card.querySelector(".coll-tag"));
    var coll = COLL_BY_TAG[tag] || "";
    var open = card.querySelector(".card-open[data-open]");
    var slug = open ? open.getAttribute("data-open") : "";
    var title = textOf(open);
    var rock = isRockArt(slug, title);

    if (coll) {
      card.classList.add("sec-" + coll);
      card.setAttribute("data-sec", coll);
    }
    if (rock) card.classList.add("sec-rock-art");

    /* Sites overlay: mark the coordinate line renderCards already printed. */
    var metaSpans = card.querySelectorAll(".meta > span");
    for (var i = 0; i < metaSpans.length; i++) {
      var t = textOf(metaSpans[i]);
      if (COORDS.test(t)) {
        metaSpans[i].classList.add("sec-coords");
        card.classList.add("sec-site");
      } else if (NO_COORDS.test(t)) {
        metaSpans[i].classList.add("sec-no-coords");
      }
    }

    /* Eyebrow label strip under the photograph / plate. */
    var label = rock ? EYEBROW["rock-art"] : (coll ? EYEBROW[coll] : "");
    var top = card.querySelector(".card-top");
    if (label && top && !card.querySelector(".sec-eyebrow")) {
      var eye = document.createElement("span");
      eye.className = "sec-eyebrow";
      eye.setAttribute("aria-hidden", "true");
      eye.textContent = label;
      top.parentNode.insertBefore(eye, top);
    }
  }

  /* Rails/featured tiles carry slug + title but no collection text, so
     only the rock-art overlay is honestly derivable there. */
  function decorateTile(tile) {
    if (!tile || tile.getAttribute("data-sec-done")) return;
    tile.setAttribute("data-sec-done", "1");
    if (isRockArt(tile.getAttribute("data-open"), textOf(tile))) {
      tile.classList.add("sec-rock-art");
    }
  }

  function decorateGrid() {
    var grid = document.getElementById("cards");
    if (!grid) return;
    var pressed = document.querySelector(
      '#coll-chips .chip[aria-pressed="true"][data-coll]');
    var coll = pressed ? pressed.getAttribute("data-coll") : "";
    var want = (coll && coll !== "all") ? "sec-filter-" + coll : "";
    if (grid.getAttribute("data-sec-filter") === want) return;
    grid.setAttribute("data-sec-filter", want);
    ["civilisation", "discovery", "humans", "technology", "texts", "unresolved"]
      .forEach(function (c) {
        grid.classList.toggle("sec-filter-" + c, want === "sec-filter-" + c);
      });
  }

  function decorateWingPage() {
    var m = /wing-(civilisation|discovery|humans|technology|texts|unresolved)\.html$/
      .exec(String(location.pathname || ""));
    if (!m || !document.body) return;
    var coll = m[1];
    document.body.classList.add("sec-page", "sec-page-" + coll);
    var h1 = document.querySelector("h1");
    if (h1 && !document.querySelector(".sec-page-eyebrow")) {
      var eye = document.createElement("p");
      eye.className = "sec-page-eyebrow";
      eye.setAttribute("aria-hidden", "true");
      eye.textContent = WING_PAGE[coll];
      h1.parentNode.insertBefore(eye, h1);
    }
    document.querySelectorAll("li > a[href]").forEach(function (a) {
      var li = a.parentNode;
      if (!li || li.getAttribute("data-sec-done")) return;
      li.setAttribute("data-sec-done", "1");
      var href = a.getAttribute("href") || "";
      var slug = href.split("/record/")[1] || "";
      if (isRockArt(slug, textOf(a))) li.classList.add("sec-rock-art");
    });
  }

  function decorate() {
    try {
      document.querySelectorAll("#view-explore .card:not([data-sec-done])")
        .forEach(function (c) { try { decorateCard(c); } catch (e) { /* one card never blocks the rest */ } });
      document.querySelectorAll(
        "#view-explore .minicard:not([data-sec-done])," +
        "#view-explore .hstrip-tile:not([data-sec-done])")
        .forEach(function (t) { try { decorateTile(t); } catch (e) { /* ditto */ } });
      decorateGrid();
      decorateWingPage();
    } catch (e) { /* decoration is optional; the Atlas must never break for it */ }
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    var run = function () { scheduled = false; decorate(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    else setTimeout(run, 50);
  }

  function start() {
    decorate();
    /* Cards/rails/wing doors are re-rendered by app.js on filter, search,
       pagination and photo hydration; observe and decorate new nodes.
       Our own eyebrow insertions retrigger this once, then every node is
       marked data-sec-done and the pass is a no-op — no loop. */
    try {
      var root = document.getElementById("view-explore") || document.body;
      if (root && window.MutationObserver) {
        new MutationObserver(schedule).observe(root, {
          childList: true, subtree: true,
          attributes: true, attributeFilter: ["aria-pressed"]
        });
      }
    } catch (e) { /* static decoration above still stands */ }
  }

  window.__atlasSections = { version: "v341-sections-1", decorate: decorate };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();


/* ===== record-texts/record.js ===== */
/* Atlas v341 — RECORD+TEXTS lane, guarded annotation only.
 *
 * What this does (and nothing else):
 *   1. Tags each .fact placard in #view-detail with data-r341-kicker naming
 *      the museum question it answers (Made / Found / Held), derived from
 *      its existing <h4> text. "Held" is added only where the placard
 *      already records a holding institution — never invented.
 *   2. Tags background-reference source rows with data-r341-bg="1" (rows
 *      after the existing "Background reference (not counted for grade)"
 *      label inside the same .src-links), so counted vs background is
 *      legible as a ledger distinction, not just a sentence.
 *   3. Tags reader lines with data-r341-layer (translation / gloss /
 *      transliteration / gap) from the classes already on their children.
 *
 * What it never does: change text, move nodes, add/remove elements,
 * touch handlers, focus, scroll, hash, or storage. Every step is
 * idempotent (re-running sets the same attributes), wrapped in try/catch,
 * and the observer only watches the three lane roots, debounced to one
 * animation frame. If anything is missing, it silently does nothing and
 * record.css nth-child / :has() fallbacks carry the design alone.
 * Load defer, after app.js; safe to load before lab.js mounts.
 */
(function () {
  "use strict";
  if (window.__atlasRecord341) return;
  window.__atlasRecord341 = 1;

  var KICKERS = {
    "What was discovered": "Found — what",
    "Where": "Found — where",
    "Excavation context": "Found — context",
    "Discovery": "Found — when",
    "Materials": "Made — material"
  };

  function tagFacts(root) {
    var facts = root.querySelectorAll("#view-detail .factgrid .fact");
    for (var i = 0; i < facts.length; i++) {
      var fact = facts[i];
      if (fact.getAttribute("data-r341-kicker")) continue;
      var h = fact.querySelector("h4");
      var kicker = h ? KICKERS[(h.textContent || "").trim()] : null;
      if (!kicker) continue;
      /* Held joins the kicker only on evidence already on the placard. */
      if (/Holding institution as recorded:/.test(fact.textContent || "")) {
        kicker = kicker + " · Held";
      }
      fact.setAttribute("data-r341-kicker", kicker);
    }
  }

  function tagBackgroundSources(root) {
    var lists = root.querySelectorAll(
      "#view-detail .src-links, #view-texts .src-links");
    for (var i = 0; i < lists.length; i++) {
      var seenLabel = false;
      var items = lists[i].querySelectorAll(":scope > .src-item");
      for (var j = 0; j < items.length; j++) {
        var item = items[j];
        if (!seenLabel && item.querySelector(":scope > small")) {
          seenLabel = true;
          continue;
        }
        if (seenLabel && !item.getAttribute("data-r341-bg")) {
          item.setAttribute("data-r341-bg", "1");
        }
      }
    }
  }

  function tagReaderLines(root) {
    var lines = root.querySelectorAll("#view-lab .lab-fc-line");
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (line.getAttribute("data-r341-layer")) continue;
      var layer = line.querySelector(".lab-fc-none") ? "gap"
        : line.querySelector(".lab-fc-gloss") ? "gloss"
        : line.querySelector(".lab-fc-en") ? "translation"
        : line.querySelector(".lab-fc-sound") ? "transliteration"
        : null;
      if (layer) line.setAttribute("data-r341-layer", layer);
    }
  }

  function run() {
    try {
      /* Cheap exit: nothing untagged on screen, nothing to do. */
      if (!document.querySelector(
        "#view-detail .fact:not([data-r341-kicker])," +
        "#view-detail .src-item, #view-texts .src-item," +
        "#view-lab .lab-fc-line:not([data-r341-layer])")) return;
      tagFacts(document);
      tagBackgroundSources(document);
      tagReaderLines(document);
    } catch (e) { /* annotation is an enhancement; never break the Atlas */ }
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    /* Debounced, not per-frame: dossier/reader renders mutate in bursts. */
    setTimeout(function () { queued = false; run(); }, 250);
  }

  function start() {
    run();
    if (!window.MutationObserver || !document.body) return;
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var t = mutations[i].target;
        if (t && t.closest && t.closest("#view-detail, #view-texts, #view-lab")) {
          queue();
          return;
        }
      }
    });
    /* childList only: our own attribute writes cannot retrigger this. */
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();


/* ===== map-timeline/map.js ===== */
/* Atlas v341 — MAP + TIMELINE lane styling hooks (map.js)
   OPTIONAL companion to this lane's map.css. Styling hooks ONLY:
   - sets data-v341-zoom="world|region|site" on #map-stage (read-only
     camera snapshot via the existing __ATLAS_MAP_DEBUG__.getCamera()),
   - sets data-v341-scale on #view-timeline from the pressed scale button,
   - sets --v341-fill (%) on the three era/year sliders for track fill.
   No data, pin, coordinate, count or camera changes. No fetch, no timers,
   no observers, nothing at boot beyond one guarded listener registration.
   Safe to load defer, before or after app.js: all DOM reads happen inside
   event handlers. Idempotent. */
(function () {
  "use strict";
  if (window.__atlasV341MapHooks) return;
  window.__atlasV341MapHooks = true;

  function sliderFill(el) {
    try {
      if (!el || el.type !== "range") return;
      var min = parseFloat(el.min), max = parseFloat(el.max), v = parseFloat(el.value);
      if (!isFinite(min) || !isFinite(max) || !isFinite(v) || max <= min) return;
      var pct = Math.max(0, Math.min(100, (v - min) / (max - min) * 100));
      el.style.setProperty("--v341-fill", pct.toFixed(1) + "%");
    } catch (e) { /* styling only — never break the Atlas */ }
  }

  function zoomBand() {
    try {
      var stage = document.getElementById("map-stage");
      if (!stage) return;
      var dbg = window.__ATLAS_MAP_DEBUG__;
      if (!dbg || typeof dbg.getCamera !== "function") return;
      var cam = dbg.getCamera();
      if (!cam || typeof cam.s !== "number" || !isFinite(cam.s)) return;
      /* cam.s zoom range is [1,12] (getCamera zoomRange); bands are
         presentational only and mirror cluster→pin reading distance. */
      var band = cam.s < 2.6 ? "world" : (cam.s < 6 ? "region" : "site");
      if (stage.getAttribute("data-v341-zoom") !== band) {
        stage.setAttribute("data-v341-zoom", band);
      }
    } catch (e) { /* styling only */ }
  }

  function scaleBand() {
    try {
      var view = document.getElementById("view-timeline");
      if (!view) return;
      var pressed = view.querySelector('.tl-scale button[data-scale][aria-pressed="true"]');
      var scale = pressed ? pressed.getAttribute("data-scale") : null;
      if (scale && view.getAttribute("data-v341-scale") !== scale) {
        view.setAttribute("data-v341-scale", scale);
      }
    } catch (e) { /* styling only */ }
  }

  function syncAll() {
    sliderFill(document.getElementById("t-slider"));
    sliderFill(document.getElementById("tl-range"));
    sliderFill(document.getElementById("b326-year"));
    zoomBand();
    scaleBand();
  }

  /* Delegated, passive where possible; rAF-throttled so pan/zoom gestures
     never pay for styling work per touchmove. */
  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    var run = function () { queued = false; syncAll(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    else run();
  }

  document.addEventListener("input", function (e) {
    var id = e.target && e.target.id;
    if (id === "t-slider" || id === "tl-range" || id === "b326-year") {
      sliderFill(e.target);
    }
  }, true);
  document.addEventListener("click", queue, true);
  document.addEventListener("pointerup", queue, true);
  document.addEventListener("touchend", queue, { capture: true, passive: true });
  document.addEventListener("wheel", queue, { capture: true, passive: true });
  document.addEventListener("keyup", queue, true);
})();


/* Atlas v346 WOW motion (appended to lane20-connected.js — no extra
   script tag). Transform/opacity only, IO-gated, reduced-motion off.
   Content is visible by default; this script only enhances. */
(function () {
  "use strict";
  var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = mq.matches;
  var root = document.documentElement;

  /* gold scroll-progress thread (functional indicator) */
  var bar = document.createElement("div");
  bar.id = "v346-progress"; bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = "scaleX(" + p + ")";
      heroParallax();
    });
  }

  /* hero parallax: independent `translate` property so it composes
     with the Ken Burns transform animation; clamped, hero-only. */
  var hero = null, heroVisible = true;
  function heroParallax() {
    if (reduced || !hero || !heroVisible) return;
    var r = hero.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    var centre = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
    var py = Math.max(-16, Math.min(16, centre * -28));
    hero.style.setProperty("--v346-py", py.toFixed(1) + "px");
  }

  if (reduced) { window.addEventListener("scroll", onScroll, { passive: true }); onScroll(); return; }
  root.classList.add("v346-motion");
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- scroll reveals with capped stagger ---------- */
  var SEL = "#view-explore .rail-h,#view-explore .rail-sub,#v330-new,.hero," +
    ".hstrip-tile,.wing,.ewing,.jcard,.minicard,.v330-card,#cards .card," +
    "#hero-stats,.textcard,#view-detail .factgrid,#view-detail .claim-group";
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("v346-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }) : null;

  function scan() { return; /* v360: legacy reveal off — one motion system in index */
    if (!io) return;
    var nodes = document.querySelectorAll(SEL);
    var perParent = new WeakMap();
    nodes.forEach(function (el) {
      if (el.dataset.v346) return;
      el.dataset.v346 = "1";
      var parent = el.parentElement || document.body;
      var i = perParent.get(parent) || 0;
      perParent.set(parent, i + 1);
      el.style.setProperty("--v346-i", String(i % 6));
      el.classList.add("v346-reveal");
      io.observe(el);
    });
  }
  scan();
  /* watchdog: anything already in the viewport must never stay hidden */
  setTimeout(function () {
    document.querySelectorAll(".v346-reveal:not(.v346-in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("v346-in");
    });
  }, 2600);
  var scanQueued = false;
  new MutationObserver(function () {
    if (scanQueued) return; scanQueued = true;
    setTimeout(function () { scanQueued = false; scan(); if (!document.querySelector('.v346-motion-toggle')) heroWired = false; wireHero(); }, 350);
  }).observe(document.body, { childList: true, subtree: true });

  /* ---------- animated counters: final values exact & honest ---------- */
  function animateCounter(b) {
    if (b.dataset.v346Counted) return;
    var finalText = b.textContent.trim();
    var m = finalText.match(/^([\d,]+)(.*)$/);
    if (!m) return;
    var target = parseInt(m[1].replace(/,/g, ""), 10);
    if (!isFinite(target) || target <= 0) return;
    b.dataset.v346Counted = "1";
    b.setAttribute("aria-label", finalText);
    var suffix = m[2] || "", dur = 1150, t0 = null;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var eased = 1 - Math.pow(2, -10 * p); /* easeOutExpo */
      if (p >= 1) { b.textContent = finalText; return; }
      b.textContent = Math.round(target * eased).toLocaleString("en-GB") + suffix;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var stats = document.getElementById("hero-stats");
  if (stats && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          stats.querySelectorAll(".stat b").forEach(animateCounter);
          cio.disconnect();
        }
      });
    }, { threshold: 0.35 });
    cio.observe(stats);
  }

  /* ---------- view enter transitions (enter-only; router hides) ---------- */
  var lastView = null;
  function viewEnter() {
    var v = document.querySelector(".view:not([hidden])");
    if (!v || v === lastView) return;
    lastView = v;
    v.classList.remove("v346-enter");
    void v.offsetWidth; /* restart animation */
    v.classList.add("v346-enter");
    setTimeout(function () { v.classList.remove("v346-enter"); }, 500);
  }
  window.addEventListener("hashchange", function () { setTimeout(viewEnter, 60); });
  new MutationObserver(function () { viewEnter(); })
    .observe(document.body, { attributes: true, attributeFilter: ["hidden"], subtree: true });

  /* ---------- hero: pause off-screen/hidden + pause control + caption fade ---------- */
  var heroWired = false;
  function wireHero() {
    hero = document.getElementById("image-first-home");
    var stage = hero && hero.querySelector(".hcar-stage");
    if (!hero || !stage || heroWired) { heroParallax(); return; }
    heroWired = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        heroVisible = es[0].isIntersecting;
        root.classList.toggle("v346-hero-paused", !heroVisible || document.hidden);
      }, { rootMargin: "120px" }).observe(stage);
    }
    document.addEventListener("visibilitychange", function () {
      root.classList.toggle("v346-hero-paused", document.hidden || !heroVisible);
    });
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "v346-motion-toggle";
    btn.textContent = "Pause motion"; btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var paused = root.classList.toggle("v346-hero-paused");
      btn.textContent = paused ? "Play motion" : "Pause motion";
      btn.setAttribute("aria-pressed", String(paused));
    });
    stage.appendChild(btn);
    var title = document.getElementById("hslide-title");
    var cap = hero.querySelector("#hero-photo figcaption");
    if (title && cap) {
      new MutationObserver(function () {
        cap.classList.remove("v346-cap-swap"); void cap.offsetWidth;
        cap.classList.add("v346-cap-swap");
      }).observe(title, { childList: true, characterData: true, subtree: true });
    }
    heroParallax();
  }
  wireHero();
  onScroll();

  /* live reduced-motion toggle: stop everything, reveal all */
  if (mq.addEventListener) mq.addEventListener("change", function (e) {
    if (!e.matches) return;
    reduced = true;
    root.classList.remove("v346-motion");
    root.classList.add("v346-hero-paused");
    document.querySelectorAll(".v346-reveal").forEach(function (el) { el.classList.add("v346-in"); });
    document.querySelectorAll("#hero-stats .stat b").forEach(function (b) {
      if (b.getAttribute("aria-label")) b.textContent = b.getAttribute("aria-label");
    });
  });
})();



/* Atlas v348 — animated parts everywhere (appended to
   lane20-connected.js, no extra script tag). Jake approved v347
   charcoal/gold direction and asked for other animated parts too.
   Transform/opacity only, IO-gated, reduced-motion off, content
   visible by default, watchdog reveals anything in viewport. */
(function () {
  "use strict";
  var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (mq.matches) return;
  var root = document.documentElement;
  root.classList.add("v348-motion");

  /* ---- cinematic reveals across every section ---- */
  var SEL = [
    /* home / wings / records */
    ".wing,.ewing,#cards .card,.jcard,.minicard,.v330-card,.hstrip-tile",
    "#view-detail .factgrid,#view-detail .claim-group,#view-detail .detail-hero,#view-detail .record-hero",
    /* map / timeline / graph */
    ".map-tools,.map-legend-strip,.map-filterbar,.map-register>*",
    "#view-timeline .era-count,#view-timeline .tl-row,#view-timeline .jumpbar>*",
    "#graph-names li,#graph-listview li,.lg-item,#graph-legend-filter>*",
    /* texts / lab / plates */
    ".textcard,#texts-list>*,#tx-wings>*",
    "#view-lab [class*='lab-'][class*='card'],#lab-mount>*",
    "#view-photos figure,.plate-grid figure",
    /* search / sources / updates / assistant / claims */
    "#view-sources li,#view-updates li,#view-claims li,#view-listed li",
    ".tour-step,.charter-tabpanel,.prefrow"
  ].join(",");
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("v348-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" }) : null;

  function scan() { return; /* v360: legacy reveal off — one motion system in index */
    if (!io) return;
    var perParent = new WeakMap();
    document.querySelectorAll(SEL).forEach(function (el) {
      if (el.dataset.v348 || el.dataset.v346) return;
      /* never hide interactive chrome already on screen at boot */
      el.dataset.v348 = "1";
      var parent = el.parentElement || document.body;
      var i = perParent.get(parent) || 0;
      perParent.set(parent, i + 1);
      el.style.setProperty("--v348-i", String(i % 8));
      el.classList.add("v348-reveal");
      if (i % 4 === 1) el.classList.add("v348-from-l");
      else if (i % 4 === 3) el.classList.add("v348-from-r");
      else if (el.matches("figure,.detail-hero,.record-hero")) el.classList.add("v348-from-zoom");
      io.observe(el);
    });
  }
  scan();
  /* watchdog: nothing in the viewport may stay hidden */
  function watchdog() {
    document.querySelectorAll(".v348-reveal:not(.v348-in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("v348-in");
    });
  }
  setTimeout(watchdog, 2400);
  var scanQueued = false;
  new MutationObserver(function () {
    if (scanQueued) return; scanQueued = true;
    setTimeout(function () { scanQueued = false; scan(); watchdog(); }, 320);
  }).observe(document.body, { childList: true, subtree: true });

  /* ---- directional view transitions ---- */
  var ORDER = ["view-explore","view-map","view-timeline","view-graph","view-texts","view-lab","view-photos","view-detail","view-listed","view-assistant","view-claims","view-sources","view-updates"];
  var lastIdx = null, lastView = null;
  function viewEnter() {
    var v = document.querySelector(".view:not([hidden])");
    if (!v || v === lastView) return;
    var idx = ORDER.indexOf(v.id);
    var cls = "v348-enter-fade";
    if (lastIdx !== null && idx !== -1) cls = idx > lastIdx ? "v348-enter-fwd" : "v348-enter-back";
    lastView = v; if (idx !== -1) lastIdx = idx;
    v.classList.remove("v348-enter-fwd","v348-enter-back","v348-enter-fade");
    void v.offsetWidth;
    v.classList.add(cls);
    setTimeout(function () { v.classList.remove(cls); scan(); watchdog(); }, 700);
  }
  window.addEventListener("hashchange", function () { setTimeout(viewEnter, 60); });
  new MutationObserver(function () { viewEnter(); })
    .observe(document.body, { attributes: true, attributeFilter: ["hidden"], subtree: true });
  viewEnter();

  /* ---- animated counters beyond hero stats (exact finals) ---- */
  function animateCounter(el) {
    if (el.dataset.v348Counted) return;
    var finalText = el.textContent.trim();
    var m = finalText.match(/^([\d,]+)(.*)$/);
    if (!m) return;
    var target = parseInt(m[1].replace(/,/g, ""), 10);
    if (!isFinite(target) || target < 20) return;
    el.dataset.v348Counted = "1";
    el.setAttribute("aria-label", finalText);
    var suffix = m[2] || "", dur = 1000, t0 = null;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      if (p >= 1) { el.textContent = finalText; return; }
      var eased = 1 - Math.pow(2, -10 * p);
      el.textContent = Math.round(target * eased).toLocaleString("en-GB") + suffix;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { animateCounter(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    function scanCounters() {
      document.querySelectorAll(".coll-count,.era-count,.count-line b,.wing-count,.ewing-count")
        .forEach(function (el) { if (!el.dataset.v348Seen) { el.dataset.v348Seen = "1"; cio.observe(el); } });
    }
    scanCounters();
    setInterval(scanCounters, 3000);
  }

  /* ---- map era label flip + timeline readout tick on change ---- */
  function watchText(id, cls) {
    var el = document.getElementById(id);
    if (!el) return;
    var last = el.textContent;
    new MutationObserver(function () {
      if (el.textContent === last) return;
      last = el.textContent;
      el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    }).observe(el, { childList: true, characterData: true, subtree: true });
  }
  watchText("map-era-label", "v348-flip");
  document.querySelectorAll(".time-read").forEach(function (el, i) {
    if (!el.id) el.id = "v348-time-read-" + i;
    watchText(el.id, "v348-tick");
  });

  /* ---- tactile swipe: gold edge glow while a rail is being swiped ---- */
  document.addEventListener("touchstart", function (e) {
    var rail = e.target.closest && e.target.closest(".jrail,.minirail,.hero-strip");
    if (rail) rail.style.boxShadow = "inset 0 -2px 0 rgba(196,147,43,.65)";
  }, { passive: true });
  document.addEventListener("touchend", function () {
    document.querySelectorAll(".jrail,.minirail,.hero-strip").forEach(function (r) { r.style.boxShadow = ""; });
  }, { passive: true });

  /* ---- live reduced-motion toggle: stop, reveal all ---- */
  if (mq.addEventListener) mq.addEventListener("change", function (e) {
    if (!e.matches) return;
    root.classList.remove("v348-motion");
    document.querySelectorAll(".v348-reveal").forEach(function (el) { el.classList.add("v348-in"); });
  });
})();

(function(){ // v349 ancient motion — OFF in v360 (one motion system)
  return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;                       // static temple, all visible
  document.documentElement.classList.add('v349-motion');
  var SEL = '.card,.textcard,.ewing,.record-card,.v330-card,.claim,' +
            '.l13-stat,.stat,.tl-row,.lab-at-row,.search-results>*';
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(!e.isIntersecting) return;
      e.target.classList.add('v349-in'); io.unobserve(e.target);
      e.target.addEventListener('transitionend',function h(){
        e.target.style.willChange=''; e.target.removeEventListener('transitionend',h);});
    });},{rootMargin:'0px 0px -6% 0px'});
  function scan(root){ (root||document).querySelectorAll(SEL).forEach(function(el,i){
    if (el.dataset.v349) return; el.dataset.v349=1;
    el.classList.add('v349-rise');
    el.style.setProperty('--i', Math.min(i%8,7));
    el.style.willChange='opacity,transform'; io.observe(el); }); }
  scan();
  // headings chisel in on view change; views rise as one slab
  var mo = new MutationObserver(function(){ clearTimeout(mo._t);
    mo._t=setTimeout(function(){ scan();
      document.querySelectorAll('h1,h2').forEach(function(h){
        if(!h.dataset.v349c){h.dataset.v349c=1;h.classList.add('v349-chisel');}});
    },180); });
  mo.observe(document.body,{childList:true,subtree:true});
  setTimeout(function(){ document.querySelectorAll('.v349-rise:not(.v349-in)')
    .forEach(function(el){ el.classList.add('v349-in'); }); },2400); // watchdog
  // dust: desktop 22 motes, phone 8, none on save-data; CSS does the moving
  if (!(navigator.connection && navigator.connection.saveData)){
    var n = innerWidth<760 ? 8 : 22, d=document.createElement('div');
    d.className='v349-dust'; d.setAttribute('aria-hidden','true');
    for(var k=0;k<n;k++){ var m=document.createElement('i');
      m.style.left=(Math.random()*100)+'%'; m.style.top=(18+Math.random()*76)+'%';
      m.style.animationDuration=(9+Math.random()*10)+'s';
      m.style.animationDelay=(-Math.random()*12)+'s'; d.appendChild(m); }
    document.body.appendChild(d);
    document.addEventListener('visibilitychange',function(){
      d.style.display=document.hidden?'none':''; });
  }
})();

/* v349 integrator guards: visibility pause, lite, will-change cleanup */
(function(){try{
 if((navigator.connection&&navigator.connection.saveData)||(navigator.hardwareConcurrency||8)<=2)
   document.documentElement.classList.add('v349-lite');
 document.addEventListener('visibilitychange',function(){
   document.documentElement.classList.toggle('v349-off',document.hidden);});
 document.addEventListener('transitionend',function(e){
   if(e.target&&e.target.style)e.target.style.willChange='';},true);
}catch(e){}})();

/* v360: literal count patchers / interval rewriters deleted here.
   Counts come from the one generated truth in index.html (window.__V367). */
