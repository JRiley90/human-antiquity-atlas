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
