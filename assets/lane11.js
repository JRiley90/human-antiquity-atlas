/* Lane 11 (v339 staged): In brief strip, FAQ, Basics primer, 2-minute Today.
   Additive, deferred, boot-safe: nothing fetches until a record opens or a
   button is tapped. Generic mechanics only (summary strip, glossary cards,
   daily card) — all wording original, all numbers derived from the core
   index at runtime, no counts hardcoded. No blue; 44px targets; 390px-safe.
   Today reuses best326's exact pool + date seed so both cards always name
   the same record; verify.mjs asserts that parity against best326.js. */
(function () {
"use strict";
var WINGS = ["Civilisation", "Discovery", "Humans", "Technology", "Texts", "Unresolved"]; /* core-index collections order; asserted by verify.mjs */
var GRADE_LINE = {
  ESTABLISHED: "the strongest label here: the claim is backed by at least two counted sources and nothing solid contradicts it",
  STRONGLY_SUPPORTED: "well backed, but short of the top label — often one strong counted source, or support that is not fully independent",
  PROVISIONAL: "a working label: some evidence, not yet enough to lean on",
  DISPUTED: "experts or sources disagree, and the disagreement itself is part of the record",
  HYPOTHESIS: "an idea put forward to be tested, not a finding",
  UNKNOWN: "the Atlas does not have a graded answer for this yet",
  RETRACTED: "withdrawn — kept visible so the correction is on the record",
  SUPERSEDED: "replaced by a newer account — kept so you can see what changed"
};
var BASICS = [
  ["BCE and CE", /\b(BCE|CE|BC|AD)\b/, "Years count backwards before year 1 (BCE, \"before the common era\") and forwards after it (CE). There is no year zero: 1 BCE is followed by 1 CE. So 2,500 BCE is about four and a half thousand years ago, and a bigger BCE number means earlier."],
  ["Stratigraphy", /stratigraph/i, "Digging reads the ground like a layer cake. Layers build up over time, so — unless something has disturbed them — lower layers were laid down earlier than the ones above. Which layer an object sat in is often the first clue to its age."],
  ["Context and in situ", /\b(in situ|context)\b/i, "An object's context is exactly where it was found: its layer, what lay beside it, what cut through it. \"In situ\" means still in its original place. A beautiful object with no recorded context tells us far less than a plain one found in place."],
  ["Radiocarbon dating", /radiocarbon|carbon-14|14C/i, "Living things take in a rare form of carbon, carbon-14, which decays at a steady rate after death. Measuring how much is left estimates when the organism died. It works on once-living material — bone, wood, charcoal, seed — and reaches back roughly 50,000 years."],
  ["Calibration", /calibrat/i, "A raw radiocarbon measurement is not yet a calendar date, because the amount of carbon-14 in the air has varied over time. Calibration converts the measurement using records of known age, such as tree rings, and gives a date range rather than a single year."],
  ["Other dating methods", /\b(AMS|OSL|ESR|argon|luminescence|dendrochronology|tree-ring)/i, "Different materials need different clocks. AMS counts carbon-14 atoms directly, so tiny samples suffice. OSL dates when mineral grains last saw daylight. ESR and argon-argon dating suit much older material. Tree rings (dendrochronology) can pin timber to a single year."],
  ["Decipherment", /decipher|undeciphered/i, "Decipherment is working out how an unknown writing system maps to sounds, words or meanings. Until a script is deciphered, its signs can be catalogued by shape but not read — any claimed reading is a hypothesis until it predicts new texts correctly."],
  ["Provenance", /provenance/i, "Provenance is an object's documented history: where it was found, who held it, how it reached a museum or a page. A gap in that chain is a warning sign — the object may be looted, misattributed, or both."],
  ["Typology", /typolog/i, "Typology groups objects by shape and style — this rim, that handle — and orders the groups by how forms change over time. It can date a layer roughly, but styles can linger, revive or travel, so it is a guide, not a clock."],
  ["Terminus dates", /terminus/i, "A terminus post quem is the earliest a thing can be (\"after this date\") — a coin in a wall means the wall was built after the coin was minted. A terminus ante quem is the latest it can be. Together they bracket a date without pretending to pinpoint it."],
  ["Peer review and preprints", /peer.review|preprint/i, "Peer review means independent specialists checked a paper before publication — a filter, not a guarantee. A preprint is shared before that check. The Atlas labels which is which, because a headline from an unchecked draft deserves less weight."]
];
var FAQ = [
  ["What do the evidence grades mean?", null], /* filled with live counts */
  ["Where do the sources come from?", "Every claim in a record points at the sources behind it, and each source says what it establishes. Background references are labelled as background and never counted toward a grade. If a claim rests on a single counted source, it cannot carry the top label."],
  ["Why do some records have no photograph?", "A photograph is only shown when it is an exact, lawful image of the thing itself, with its licence recorded. Where no such image exists, the Atlas shows an honest plate or nothing rather than a similar-looking substitute — a wrong picture is worse than none."],
  ["Why are some records undated or unplaced?", "Because the evidence does not securely give a date or a point on the map. Undated records are never given invented dates, and unlocated records are never guessed onto the map. The gap is stated, not papered over."],
  ["What happens when something here is wrong?", "Corrections stay visible. A claim that is withdrawn is marked Retracted, one replaced by a newer account is marked Superseded, and demotions carry their reason and date. Nothing is quietly deleted to make the Atlas look tidier than the evidence is."],
  ["Is this finished or provisional?", "Provisional, and it says so. Records grow as sources are checked; grades move in both directions. Treat any single label as the current state of the checking, not the last word."]
];

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function yr(y) { return y == null ? "date not securely known" : y < 0 ? Math.abs(y).toLocaleString("en-GB") + " BCE" : y + " CE"; }
function span(r) { return yr(r.dating_start) + (r.dating_end != null && r.dating_end !== r.dating_start ? " – " + yr(r.dating_end) : ""); }
function gradeLabel(g) { return String(g || "").replace(/_/g, " "); }
function wingLabel(r, core) {
  var c = (core && core.collections && core.collections[r.collection]) || WINGS[r.collection] || "Atlas";
  return c.charAt(0).toUpperCase() + c.slice(1);
}

var coreP = null;
function loadCore() {
  if (coreP) return coreP;
  if (window.__atlasCritic25 && window.__atlasCritic25.loadCore) { coreP = window.__atlasCritic25.loadCore(); return coreP; }
  coreP = fetch("assets/data/atlas-core-index.json?v=" + (window.__ATLAS_BUILD_ID || ""))
    .then(function (r) { return r.json(); })
    .then(function (d) {
      var cols = d.columns;
      var core = { counts: d.counts, classes: d.classes, collections: d.collections,
        records: d.records.map(function (row) { var o = {}; cols.forEach(function (c, i) { o[c] = row[i]; }); o.gradeName = d.classes[o.grade]; return o; }) };
      core.byId = {}; core.records.forEach(function (r) { core.byId[r.id] = r; });
      return core;
    });
  return coreP;
}

/* ---------- dialog (own overlay; never touches best326's) ---------- */
var dlg, bodyEl, titleEl, lastFocus = null, timerId = null;
function ensureDlg() {
  if (dlg) return;
  var st = document.createElement("style");
  st.textContent =
    ".l11-btn{min-height:44px;padding:10px 14px;border-radius:10px;border:1px solid rgba(200,170,90,.65);background:#2a2115;color:#f3ead8;cursor:pointer;font-size:15px;display:inline-flex;align-items:center;gap:6px}" +
    ".l11-btn:focus-visible{outline:3px solid #e8c877;outline-offset:2px}" +
    ".l11-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}" +
    "#l11-dlg{position:fixed;inset:0;z-index:10001;background:rgba(0,0,0,.74);display:flex;align-items:flex-end;justify-content:center;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px));box-sizing:border-box}" +
    "#l11-card{background:#171410;color:#f3ead8;width:min(680px,100%);max-height:calc(100dvh - 72px - max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));overflow:auto;overscroll-behavior:contain;border-radius:16px 16px 0 0;padding:18px 18px calc(28px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));line-height:1.55;box-sizing:border-box}" +
    "#l11-card h2{margin:0 96px 10px 0;font-size:21px;overflow-wrap:anywhere}#l11-card a{color:#e8c877}#l11-close{float:right;margin:0 0 8px 12px}" +
    ".l11-item{border-top:1px solid rgba(200,170,90,.3);padding:10px 0}.l11-muted{opacity:.85;font-size:14px}" +
    ".l11-chip{display:inline-block;border:1px solid rgba(200,170,90,.65);border-radius:999px;padding:2px 10px;font-size:13px;font-weight:700;margin:0 6px 6px 0}" +
    ".l11-meter{height:8px;background:#3a2f1e;border-radius:99px;overflow:hidden;margin:8px 0}.l11-meter i{display:block;height:100%;background:#c9a45c}" +
    "#l11-inbrief{margin:12px 0;padding:12px;border:1px solid rgba(200,170,90,.55);border-radius:14px;background:linear-gradient(160deg,#241c12,#171410);color:#f3ead8;box-sizing:border-box;max-width:100%}" +
    "#l11-inbrief h3{margin:0 0 6px;font-size:15px;letter-spacing:.08em;text-transform:uppercase;color:#e8c877}" +
    "#l11-inbrief p{margin:0 0 8px;overflow-wrap:anywhere}" +
    "@media(prefers-reduced-motion:reduce){#l11-dlg *{transition:none!important}}";
  document.head.appendChild(st);
  dlg = document.createElement("div"); dlg.id = "l11-dlg"; dlg.hidden = true;
  dlg.innerHTML = '<div id="l11-card" role="dialog" aria-modal="true" aria-labelledby="l11-title"><button class="l11-btn" id="l11-close">Close</button><h2 id="l11-title"></h2><div id="l11-body"></div></div>';
  document.body.appendChild(dlg);
  bodyEl = dlg.querySelector("#l11-body"); titleEl = dlg.querySelector("#l11-title");
  dlg.querySelector("#l11-close").addEventListener("click", closeDlg);
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) closeDlg();
    var a = e.target.closest && e.target.closest("a[href^='#/record/']"); if (a) closeDlg();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !dlg.hidden) closeDlg(); });
}
function openDlg(t, h) { ensureDlg(); stopTimer(); lastFocus = document.activeElement; titleEl.textContent = t; bodyEl.innerHTML = h; dlg.hidden = false; dlg.querySelector("#l11-close").focus(); }
function closeDlg() { stopTimer(); if (dlg) dlg.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

/* ---------- FAQ + Basics ---------- */
function openFaq() {
  openDlg("Questions, answered plainly", "<p>Loading…</p>");
  loadCore().then(function (core) {
    var counts = {};
    core.records.forEach(function (r) { counts[r.gradeName] = (counts[r.gradeName] || 0) + 1; });
    var grades = "<p>Every record and every claim carries one label. The label is about the evidence, not about how interesting the thing is:</p>" +
      core.classes.map(function (g) {
        return "<div class='l11-item'><span class='l11-chip'>" + esc(gradeLabel(g)) + "</span> " +
          esc(GRADE_LINE[g] || "") + ". <span class='l11-muted'>" + (counts[g] || 0).toLocaleString("en-GB") + " records carry this label today.</span></div>";
      }).join("");
    openDlg("Questions, answered plainly", FAQ.map(function (q) {
      return "<div class='l11-item'><strong>" + esc(q[0]) + "</strong>" + (q[1] ? "<p>" + esc(q[1]) + "</p>" : grades) + "</div>";
    }).join("") + "<div class='l11-row'><button class='l11-btn' data-l11='basics'>Basics primer</button></div>");
  }).catch(function () { openDlg("Questions, answered plainly", "<p>Could not load the record index just now — the Atlas itself is unchanged. Try again in a moment.</p>"); });
}
function openBasics(term) {
  var list = term ? BASICS.filter(function (b) { return b[0] === term; }) : BASICS;
  openDlg(term ? "Basics: " + term : "Basics, in plain English",
    "<p class='l11-muted'>Short primers for the words the Atlas uses. No prior knowledge assumed.</p>" +
    list.map(function (b) { return "<div class='l11-item'><strong>" + esc(b[0]) + "</strong><p>" + esc(b[2]) + "</p></div>"; }).join("") +
    (term ? "<div class='l11-row'><button class='l11-btn' data-l11='basics'>All basics</button></div>" : ""));
}

/* ---------- In brief strip on the record view ---------- */
/* Record-specific by construction: the lead is this record's own summary
   (first sentences, capped) and up to two of its own claim statements,
   grade-labelled, read from the settled dossier DOM. No templated prose:
   wing/date/grade/count appear only as factual chips. If the settled
   record carries no summary or claim text, the brief says so and states
   only recorded facts — nothing is written to fill the gap. */
function briefClean(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
function briefNorm(s) { return briefClean(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
function briefCap(s, max) {
  s = briefClean(s);
  if (s.length <= max) return s;
  var cut = s.slice(0, max), i = cut.lastIndexOf(" ");
  if (i > max * 0.6) cut = cut.slice(0, i);
  return cut.replace(/[,;:]+$/, "") + "…";
}
function briefSentences(s) {
  /* Protect abbreviations/decimals so "c. 2,500 BCE" and "2.3 km" do not
     split mid-sentence; restore after splitting. */
  var p = briefClean(s)
    .replace(/\b(c|ca|Dr|Mr|Mrs|Ms|St|vs|No|Fig|e\.g|i\.e)\./g, "$1\u0001")
    .replace(/(\d)\.(\d)/g, "$1\u0001$2");
  var parts = p.match(/[^.!?]+(?:[.!?]+["'”)]?|$)/g) || [];
  return parts.map(function (x) { return briefClean(x.replace(/\u0001/g, ".")); })
    .filter(function (x) { return x.length > 1; });
}
function briefLead(summary) {
  var out = "", ss = briefSentences(summary);
  for (var i = 0; i < ss.length && out.length < 180 && i < 2; i++)
    out = out ? out + " " + ss[i] : ss[i];
  return briefCap(out, 340);
}
function briefOverlap(a, b) {
  var A = {}, B = {}, inter = 0, n = 0;
  briefNorm(a).split(" ").forEach(function (w) { if (w) A[w] = 1; });
  briefNorm(b).split(" ").forEach(function (w) { if (w) B[w] = 1; });
  Object.keys(A).forEach(function (w) { n++; if (B[w]) inter++; });
  var union = n + Object.keys(B).length - inter;
  return union ? inter / union : 0;
}
function recordBriefParts(host) {
  var sumEl = host.querySelector(".detail-summary");
  var lead = sumEl ? briefLead(sumEl.textContent) : "";
  var claims = [], seen = lead ? [lead] : [];
  var stmts = host.querySelectorAll(".claim .stmt");
  for (var i = 0; i < stmts.length && claims.length < 2; i++) {
    var stmt = briefClean(stmts[i].textContent);
    if (stmt.length < 40) continue;
    var art = stmts[i].closest ? stmts[i].closest(".claim") : null;
    var badge = art ? art.querySelector(".badge") : null;
    var grade = badge ? briefClean(badge.textContent) : "";
    if (/^(UNKNOWN|RETRACTED|SUPERSEDED)$/i.test(grade.replace(/ /g, "_"))) continue;
    var dup = seen.some(function (s) {
      return briefNorm(s).indexOf(briefNorm(stmt).slice(0, 60)) > -1 ||
             briefOverlap(s, stmt) > 0.75;
    });
    if (dup) continue;
    claims.push({ grade: grade, text: briefCap(stmt, 240) });
    seen.push(stmt);
  }
  return { lead: lead, claims: claims };
}
function inBriefHtml(r, core, host) {
  var parts = recordBriefParts(host);
  var body;
  if (parts.lead || parts.claims.length) {
    body = (parts.lead ? "<p>" + esc(parts.lead) + "</p>" : "") +
      parts.claims.map(function (c) {
        return "<p>" + (c.grade ? "<span class='l11-chip'>" + esc(c.grade) + "</span> " : "") +
          esc(c.text) + "</p>";
      }).join("");
  } else { /* honest fallback: recorded facts only, gap stated */
    body = "<p>No summary or claim text is available for <strong>" + esc(r.title) +
      "</strong> in this view yet, so this brief states only its recorded facts: " +
      esc(wingLabel(r, core)) + " wing, " + esc(span(r)) + ", evidence label " +
      esc(gradeLabel(r.gradeName)) + ", " + r.claim_count + " claim" +
      (r.claim_count === 1 ? "" : "s") + ". Nothing has been written to fill the gap.</p>";
  }
  var found = BASICS.filter(function (b) { return b[1].test(host.textContent || ""); });
  return "<h3>In brief · 30 seconds</h3>" + body +
    "<span class='l11-chip'>" + esc(wingLabel(r, core)) + "</span><span class='l11-chip'>" + esc(span(r)) + "</span>" +
    "<span class='l11-chip'>" + esc(gradeLabel(r.gradeName)) + "</span><span class='l11-chip'>" + r.claim_count + " claims</span>" +
    (found.length ? "<div class='l11-row'><span class='l11-muted'>Basics in this record:</span>" +
      found.map(function (b) { return "<button class='l11-btn' data-l11-term='" + esc(b[0]) + "'>" + esc(b[0]) + "</button>"; }).join("") + "</div>" : "") +
    "<div class='l11-row'><button class='l11-btn' data-l11='faq'>What do the grades mean?</button>" +
    "<button class='l11-btn' data-l11='basics'>Basics primer</button></div>";
}
var briefFor = null;
function mountInBrief() {
  var m = (location.hash || "").match(/^#\/record\/([^?]+)/);
  var host = document.getElementById("view-detail");
  if (!m || !host || host.hidden) return;
  var id = decodeURIComponent(m[1]);
  if (briefFor === id && document.getElementById("l11-inbrief")) return;
  /* Settled dossier only: the loading shell carries a truncated summary
     snippet and no claims, so briefing from it would be snippet-deep.
     The host MutationObserver retries when the settled render lands. */
  if (!host.querySelector(".detail-actions-strip")) return;
  loadCore().then(function (core) {
    var r = core.byId[id]; if (!r) return;
    var now = (location.hash || "").match(/^#\/record\/([^?]+)/);
    if (!now || decodeURIComponent(now[1]) !== id) return; /* navigated away */
    var head = host.querySelector(".detail-head");
    if (!head || host.hidden || !host.querySelector(".detail-actions-strip")) return;
    var old = document.getElementById("l11-inbrief"); if (old) old.remove();
    var box = document.createElement("section");
    box.id = "l11-inbrief"; box.setAttribute("aria-label", "In brief: 30-second summary");
    box.innerHTML = inBriefHtml(r, core, host);
    head.insertAdjacentElement("afterend", box);
    briefFor = id;
  }).catch(function () { /* strip is additive; record view stands without it */ });
}

/* ---------- 2-minute Today (same record as best326's daily) ---------- */
function todayStr() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
function complete(id) { /* identical keys/semantics to best326 complete(): one shared streak, never double-counted */
  var s = store("atlas-best326-streak") || { days: [] };
  if (s.days.indexOf(todayStr()) < 0) s.days.push(todayStr());
  store("atlas-best326-streak", s);
  var rev = store("atlas-best326-review") || {};
  if (!rev[id]) rev[id] = { due: Date.now() + 864e5, step: 0 };
  store("atlas-best326-review", rev);
  return s.days.length;
}
function openToday2() {
  openDlg("Today in Deep Time — 2 minutes", "<p>Loading…</p>");
  Promise.all([loadCore(), fetch("assets/today-claims.json?v=" + (window.__ATLAS_BUILD_ID || "")).then(function (r) { return r.ok ? r.json() : { records: {} }; }).catch(function () { return { records: {} }; })])
  .then(function (res) {
    var core = res[0], claims = res[1].records || {};
    var pool = core.records.filter(function (r) { return (r.gradeName === "ESTABLISHED" || r.gradeName === "STRONGLY_SUPPORTED") && r.claim_count >= 8 && r.source_count >= 3; });
    var seed = 0, t = todayStr();
    for (var i = 0; i < t.length; i++) seed = (seed * 31 + t.charCodeAt(i)) >>> 0;
    var r = pool[seed % pool.length];
    var three = claims[r.id];
    var claimsHtml;
    if (three && three.length === 3) {
      claimsHtml = three.map(function (c, i) {
        return "<div class='l11-item'><span class='l11-chip'>" + (i + 1) + " · " + esc(gradeLabel(c[0])) + "</span><p>" + esc(c[1]) + "</p></div>";
      }).join("");
    } else { /* honest fallback: derived claim-grade breakdown, no invented claim text */
      var dist = (r.claim_dist || []).map(function (n, i) { return n ? gradeLabel(core.classes[i]) + " " + n : null; }).filter(Boolean).join(" · ");
      claimsHtml = "<div class='l11-item'><p>This record has fewer than three claims at Provisional or above, so none are cherry-picked here. Its " +
        r.claim_count + " claims break down as: " + esc(dist) + ". Open the record to read them with their sources.</p></div>";
    }
    openDlg("Today in Deep Time — 2 minutes",
      "<p class='l11-muted'>One record, three claims, one question. Same record as Today's discovery — this is the slower, deeper pass. The bar is a guide, not a test.</p>" +
      "<div class='l11-meter' aria-hidden='true'><i id='l11-tbar' style='width:0%'></i></div><p class='l11-muted' id='l11-tlabel'>0:00 of 2:00</p>" +
      "<p><strong>" + esc(r.title) + "</strong><br><span class='l11-muted'>" + esc(wingLabel(r, core)) + " wing · " + esc(span(r)) + " · " + r.claim_count + " claims</span></p>" +
      claimsHtml +
      "<p><strong>One question:</strong> before you open it — what evidence label does the record itself carry?</p><div class='l11-row'>" +
      core.classes.map(function (g) { return "<button class='l11-btn' data-l11-predict='" + esc(g) + "'>" + esc(gradeLabel(g)) + "</button>"; }).join("") +
      "</div><div id='l11-today-out'></div>");
    var t0 = Date.now();
    timerId = setInterval(function () {
      var bar = document.getElementById("l11-tbar"), lab = document.getElementById("l11-tlabel");
      if (!bar || !lab) { stopTimer(); return; }
      var s = Math.min(120, Math.floor((Date.now() - t0) / 1000));
      bar.style.width = (s / 120 * 100) + "%";
      lab.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") + " of 2:00" + (s >= 120 ? " — take as long as you like from here." : "");
      if (s >= 120) stopTimer();
    }, 1000);
    bodyEl.querySelectorAll("[data-l11-predict]").forEach(function (b) {
      b.addEventListener("click", function () {
        var ok = b.getAttribute("data-l11-predict") === r.gradeName;
        var n = complete(r.id);
        document.getElementById("l11-today-out").innerHTML =
          "<p>" + (ok ? "Correct." : "Not quite — and that gap is the lesson.") + " Label: <strong>" + esc(gradeLabel(r.gradeName)) + "</strong> — " + esc(GRADE_LINE[r.gradeName] || "") + ".</p>" +
          "<p><a href='#/record/" + encodeURIComponent(r.id) + "'>Open the full record →</a></p>" +
          "<p class='l11-muted'>✓ Completed · " + n + " discovery day" + (n === 1 ? "" : "s") + " · saved to Fading review for tomorrow.</p>";
      });
    });
  }).catch(function () { openDlg("Today in Deep Time — 2 minutes", "<p>Could not load today's record just now — the Atlas itself is unchanged. Try again in a moment.</p>"); });
}

/* ---------- home buttons (into best326's card; no duplicate card) ---------- */
function mountHome() {
  var card = document.getElementById("b326-card-home");
  if (!card || document.getElementById("l11-home-row")) return;
  var row = document.createElement("div");
  row.className = "l11-row"; row.id = "l11-home-row";
  row.innerHTML = "<button class='l11-btn' data-l11='today2'>Today in 2 minutes</button>" +
    "<button class='l11-btn' data-l11='faq'>Questions</button>" +
    "<button class='l11-btn' data-l11='basics'>Basics</button>";
  card.appendChild(row);
}

document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-l11],[data-l11-term]");
  if (!b) return;
  var term = b.getAttribute("data-l11-term");
  if (term) { openBasics(term); return; }
  var a = b.getAttribute("data-l11");
  if (a === "faq") openFaq(); else if (a === "basics") openBasics(); else if (a === "today2") openToday2();
});
window.addEventListener("hashchange", function () { setTimeout(mountInBrief, 350); });
function init() {
  ensureDlg(); mountHome(); mountInBrief();
  new MutationObserver(function () { mountHome(); mountInBrief(); }).observe(document.body, { childList: true, subtree: false });
  var host = document.getElementById("view-detail");
  if (host) new MutationObserver(function () { if (!document.getElementById("l11-inbrief")) mountInBrief(); }).observe(host, { childList: true });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 1000); });
else setTimeout(init, 1000);
window.__atlasLane11 = { faq: openFaq, basics: openBasics, today2: openToday2, inBrief: mountInBrief };
})();
