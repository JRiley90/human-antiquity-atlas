/* Atlas v339 lane19 — Teacher pack (staged, additive, lazy).
   Printable lesson sheets generated in-app from existing Atlas records:
   a journey/trail, the teacher's saved records on this device, or a
   hand-picked record set (max 8). Claim statements are reproduced
   verbatim with their Atlas evidence grades; objectives and discussion
   questions are original Atlas templates derived from the grades and
   claim types actually present — no copied lesson content, no invented
   curriculum codes or alignment claims. Photos are credited, never
   reproduced, so no image licence is silently relied on.
   Boot-safe: this file is lazy-loaded by the stub on first tap only;
   it fetches nothing until the builder opens (core index) or a pack is
   generated (only the collection shards + sources the pack needs). */
(function () {
"use strict";

/* ---------- pure helpers (unit-tested in Node, no DOM needed) ---------- */
var GRADES = {
  ESTABLISHED: "Established — settled by strong, checked evidence from more than one source.",
  STRONGLY_SUPPORTED: "Strongly supported — good evidence agrees, but it is not beyond all doubt.",
  PROVISIONAL: "Provisional — a working reading; evidence is thin or still being checked.",
  DISPUTED: "Disputed — serious positions disagree; both sides are shown, not hidden.",
  HYPOTHESIS: "Hypothesis — an idea to test, not a finding.",
  UNKNOWN: "Unknown — we do not know yet, and we say so.",
  RETRACTED: "Retracted — once claimed, since withdrawn; kept so the error is visible.",
  SUPERSEDED: "Superseded — replaced by a better account; kept for the trail."
};
var GRADE_SHORT = {};
Object.keys(GRADES).forEach(function (k) { GRADE_SHORT[k] = GRADES[k].split(" — ")[0]; });
var CLAIM_TYPES = {
  primary_evidence: "What was found (primary evidence)",
  researcher_inference: "What researchers infer",
  inference: "What researchers infer",
  dating_assertion: "Dating claim",
  dispute: "A point of disagreement",
  uncertainty: "An open uncertainty",
  attribution: "Who or what it is attributed to"
};
/* Existing journeys/trails, unioned from app.js JOURNEYS (camera tours),
   best326.js JOURNEYS and critic25.js TRAILS. Stop sets that differ are
   kept as separate choices and labelled by stop count; identical sets
   appear once. No new journey is invented here. */
var JOURNEYS = [
  { id: "origins", name: "Out of Africa — the human story", origin: "Atlas journey",
    stops: ["lucy-australopithecus-afarensis", "laetoli-footprints", "jebel-irhoud", "denisova-cave-denisovans"] },
  { id: "rivers", name: "River civilisations", origin: "Atlas journey",
    stops: ["uruk", "mohenjo-daro", "great-pyramid-of-khufu", "caral-supe-norte-chico"] },
  { id: "monuments", name: "First monuments", origin: "Atlas journey",
    stops: ["gobekli-tepe", "saqqara-step-pyramid-djoser", "stonehenge", "machu-picchu"] },
  { id: "scripts", name: "Unlocking ancient scripts", origin: "Atlas journey",
    stops: ["epic-of-gilgamesh-standard-babylonian", "rosetta-stone", "linear-b-ventris-decipherment", "dead-sea-scrolls"] },
  { id: "first-cities", name: "First cities & writing", origin: "Guided trail",
    stops: ["uruk", "sumerian-king-list", "epic-of-gilgamesh-standard-babylonian", "rosetta-stone", "linear-b-ventris-decipherment"] },
  { id: "pyramids-5", name: "Pyramids & power (5 stops)", origin: "Guided trail",
    stops: ["ancient-egypt-old-kingdom", "saqqara-step-pyramid-djoser", "great-pyramid-of-khufu", "pyramid-of-khafre", "pyramid-texts-unas"] },
  { id: "pyramids-6", name: "Pyramids of Egypt (6 stops)", origin: "Guided trail",
    stops: ["ancient-egypt-old-kingdom", "saqqara-step-pyramid-djoser", "great-pyramid-of-khufu", "pyramid-of-khafre", "bent-pyramid-sneferu", "pyramid-texts-unas"] },
  { id: "mysteries", name: "Mysteries, honestly / Undeciphered (5 stops)", origin: "Guided trail",
    stops: ["phaistos-disc", "linear-a-script", "indus-script-decipherment-claims", "voynich-manuscript", "indus-valley-harappan-civilisation"] }
];
var MAX_RECORDS = 8, MAX_CLAIMS = 6;
var AGE_BANDS = {
  younger: "Younger learners — shorter sentences, teacher-led discussion",
  older: "Older learners — fuller wording, independent work",
  general: "Adult / general readers"
};

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function yr(y) { if (y == null) return "date not securely known"; return y < 0 ? Math.abs(y) + " BCE" : y + " CE"; }
function span(r) {
  if (!r || r.dating_start == null) return "date not securely known";
  return yr(r.dating_start) + (r.dating_end != null && r.dating_end !== r.dating_start ? " – " + yr(r.dating_end) : "");
}
function gradeLabel(g) { return GRADES[g] || ("Grade not recorded (" + String(g || "missing") + ") — treat as unchecked."); }
function gradeShort(g) { return GRADE_SHORT[g] || "Grade not recorded"; }

/* Saved sets that already exist on-device. There is no "board" feature
   in v338; the nearest honest equivalents are these three lists. */
function savedIdsFrom(store) {
  var out = [], seen = {};
  function add(ids) {
    (ids || []).forEach(function (id) {
      if (typeof id === "string" && id && !seen[id]) { seen[id] = 1; out.push(id); }
    });
  }
  function parse(key) { try { return JSON.parse(store.getItem(key) || "null"); } catch (e) { return null; } }
  var rl = parse("atlas-reading-list"); if (rl && Array.isArray(rl.ids)) add(rl.ids);
  var c25 = parse("atlas-c25-saved"); if (Array.isArray(c25)) add(c25);
  var prefs = parse("haa-prefs-v1"); if (prefs && Array.isArray(prefs.bookmarks)) add(prefs.bookmarks);
  return out;
}

/* Key-claim selection: deterministic and disclosed on the sheet.
   Up to 6 per record, chosen to show the evidence honestly rather than
   cherry-pick the strongest: settled findings first, then dating, then
   inference, then — always, when they exist — a disputed, unknown or
   hypothesis claim, so learners see what is NOT settled. Original
   claim order is kept inside each group; statements are verbatim. */
function selectKeyClaims(claims, cap) {
  cap = cap || MAX_CLAIMS;
  var all = (claims || []).map(function (cl, i) { return { cl: cl, i: i }; });
  function pick(test, n, chosen) {
    var got = 0;
    for (var k = 0; k < all.length && got < n; k++) {
      if (chosen[all[k].i] || !test(all[k].cl)) continue;
      chosen[all[k].i] = 1; got++;
    }
  }
  var chosen = {};
  pick(function (c) { return c.evidence_classification === "ESTABLISHED" && c.claim_type === "primary_evidence"; }, 2, chosen);
  pick(function (c) { return c.evidence_classification === "STRONGLY_SUPPORTED" && c.claim_type === "primary_evidence"; }, 2, chosen);
  pick(function (c) { return c.claim_type === "dating_assertion"; }, 1, chosen);
  pick(function (c) { return c.claim_type === "researcher_inference" || c.claim_type === "inference"; }, 1, chosen);
  pick(function (c) { return c.evidence_classification === "DISPUTED" || c.claim_type === "dispute"; }, 1, chosen);
  pick(function (c) { return c.evidence_classification === "UNKNOWN" || c.evidence_classification === "HYPOTHESIS" || c.claim_type === "uncertainty"; }, 1, chosen);
  /* fill any remaining places in original order */
  for (var k = 0; k < all.length && Object.keys(chosen).length < cap; k++) chosen[all[k].i] = 1;
  /* if the honesty picks pushed us over the cap, drop fillers from the
     end of the settled groups first — never drop a contested claim */
  var idx = Object.keys(chosen).map(Number).sort(function (a, b) { return a - b; });
  while (idx.length > cap) {
    var drop = -1;
    for (var j = idx.length - 1; j >= 0; j--) {
      var g = all[idx[j]].cl.evidence_classification;
      if (g === "ESTABLISHED" || g === "STRONGLY_SUPPORTED") { drop = j; break; }
    }
    if (drop < 0) drop = idx.length - 1;
    idx.splice(drop, 1);
  }
  return idx.map(function (i) { return all[i].cl; });
}

function objectivesFor(records, band) {
  var titles = records.map(function (r) { return r.title; });
  var list = titles.length > 3 ? titles.slice(0, 3).join(", ") + " and " + (titles.length - 3) + " more"
                               : titles.join(", ");
  if (band === "younger") return [
    "Say what was actually found at each place, in your own words: " + list + ".",
    "Sort each claim into “we are sure”, “we think so” and “we do not know yet”, using its evidence label.",
    "Point to the source behind one claim and say what it shows."
  ];
  if (band === "older") return [
    "Distinguish primary evidence from researcher inference across: " + list + ".",
    "Use the evidence grades to judge how far each key claim can be trusted, and say what would raise or lower its grade.",
    "Trace at least one claim back to its named source and assess what that source does and does not establish."
  ];
  return [
    "Separate what was found from what is inferred, across: " + list + ".",
    "Read evidence grades critically: settled, supported, provisional, disputed, hypothesis and unknown are different promises.",
    "Follow claims to their sources and judge the gap between a source and the claim built on it."
  ];
}

/* Discussion questions derived only from grades/types/dates present.
   Each carries an honest teacher note: where there is no single right
   answer, it says so instead of inventing an answer key. */
function questionsFor(record, keyClaims, band) {
  var qs = [], young = band === "younger";
  function first(test) { for (var i = 0; i < keyClaims.length; i++) if (test(keyClaims[i])) return i + 1; return 0; }
  var nEst = first(function (c) { return c.evidence_classification === "ESTABLISHED"; });
  var nDis = first(function (c) { return c.evidence_classification === "DISPUTED" || c.claim_type === "dispute"; });
  var nUnk = first(function (c) { return c.evidence_classification === "UNKNOWN" || c.evidence_classification === "HYPOTHESIS" || c.claim_type === "uncertainty"; });
  var nInf = first(function (c) { return c.claim_type === "researcher_inference" || c.claim_type === "inference"; });
  var nDat = first(function (c) { return c.claim_type === "dating_assertion"; });
  if (nEst) qs.push({
    q: young ? "Claim " + nEst + " has the strongest label, Established. What makes it safe to trust?"
             : "Claim " + nEst + " is labelled Established. What evidence would have to change before that label should fall?",
    note: "Point learners to the claim's named sources. Established means strong, checked evidence from more than one source — it is still revisable if new evidence arrives." });
  if (nInf) qs.push({
    q: young ? "Claim " + nInf + " is something researchers worked out, not something they found. How can you tell?"
             : "Claim " + nInf + " is researcher inference, not primary evidence. Which found facts does it rest on, and where could the reasoning break?",
    note: "There may be more than one defensible reading. Credit answers that name the underlying evidence; do not mark the inference itself as a found fact." });
  if (nDat) qs.push({
    q: young ? "How do we know the date in claim " + nDat + "? Is it exact, or a range?"
             : "Claim " + nDat + " is a dating claim (" + span(record) + "). How secure is that date, and what method or source carries it?",
    note: "Accept a range where the record gives a range. An exact year claimed from a range is a wrong answer, however confident it sounds." });
  if (nDis) qs.push({
    q: young ? "Claim " + nDis + " is Disputed — experts disagree. What are the two sides?"
             : "Claim " + nDis + " is labelled Disputed. State both positions fairly, then say what new evidence would settle it.",
    note: "No single correct answer exists while the claim is disputed. Mark the fairness and evidence-handling, not the side chosen. Do not present either side as settled." });
  if (nUnk) qs.push({
    q: young ? "Claim " + nUnk + " is something we do not know yet. What could we look for to find out?"
             : "Claim " + nUnk + " is unknown or only a hypothesis. What observation or find would test it, and what result would count against it?",
    note: "“We do not know yet” is a correct, complete answer here. A confident story with no evidence behind it is not." });
  if (!qs.length) qs.push({
    q: young ? "Which claim on this sheet are we most sure about? Which are we least sure about?"
             : "Rank this record's key claims from most to least secure using their grades. Where do you disagree with a grade, and why?",
    note: "Judge the reasoning from grades and sources. The Atlas grades are AI-audited, not peer-reviewed, so a reasoned disagreement is legitimate." });
  return qs.slice(0, 4);
}

function licenceFlag(code) {
  var c = String(code || "").toUpperCase();
  if (!c) return "Licence not recorded — do not copy this image.";
  if (/(^|[^A-Z])NC([^A-Z]|$)/.test(c)) return "Non-commercial terms (" + code + ") — not reproduced here; check the source page before any classroom copying.";
  if (/(^|[^A-Z])ND([^A-Z]|$)/.test(c)) return "No-derivatives terms (" + code + ") — not reproduced here; do not crop or alter.";
  if (/(^|[^A-Z])SA([^A-Z]|$)/.test(c)) return "Share-alike (" + code + ") — if you reuse it, credit as shown and share alike.";
  return "Licence as recorded: " + code + " — credit as shown if you reuse it.";
}
function tierLabel(t) {
  return t === "peer_reviewed" ? "Journal / reference publisher (label only)"
       : t === "primary_institutional" ? "Institutional publisher (label only)"
       : t === "community_hub" ? "Background reference — not counted towards any grade"
       : "Other publisher (label only)";
}

/* pack: {title, origin, generated, build, band, includeNotes,
   records:[{id,title,grade,collection,modern_country,dating_start,
   dating_end,summary,claims(all),keyClaims,media:[...]}],
   sources:{id:{title,institution_or_publisher,year,doi,url,source_tier}}}
   Returns print-ready HTML. Source numbering is pack-wide. */
function buildPackHTML(pack) {
  var srcNum = {}, srcOrder = [];
  pack.records.forEach(function (r) {
    r.keyClaims.forEach(function (cl) {
      (cl.source_links || []).forEach(function (l) {
        if (l && l.source_id && !srcNum[l.source_id]) { srcNum[l.source_id] = srcOrder.length + 1; srcOrder.push(l.source_id); }
      });
    });
  });
  var h = "";
  h += '<article class="t339-sheet">';
  h += '<header class="t339-cover"><p class="t339-kicker">The Antiquity Compendium: The Old World Vault (Omnia Antiqua) — teacher pack</p>';
  h += "<h1>" + esc(pack.title) + "</h1>";
  h += '<p class="t339-meta">' + esc(pack.origin) + " · " + pack.records.length +
       (pack.records.length === 1 ? " record" : " records") + " · " + esc(AGE_BANDS[pack.band] || AGE_BANDS.general) +
       "<br>Generated " + esc(pack.generated) + " from Atlas build " + esc(pack.build || "not recorded") +
       ". Claim wording and grades are the Atlas's own, reproduced as recorded.</p>";
  h += '<div class="t339-honesty"><strong>Read this first (teacher).</strong> ' +
    "This sheet is curriculum-neutral: it claims no alignment with any syllabus, exam board or curriculum code, " +
    "and the age-band wording only changes how questions are phrased — it does not filter the content. " +
    "Preview every record before classroom use; ancient-world material can include death, burial and violence. " +
    "The Atlas is AI-audited, not peer-reviewed; no independent scholar has refereed it. " +
    "Grades are promises about evidence, not decoration: disputed and unknown claims have no single right answer, " +
    "and the teacher notes say so where that applies. No dataset reuse licence has been set by the owner; " +
    "underlying sources and photographs keep their own licences (credited at the end, images not reproduced).</div>";
  h += "<h2>Learning objectives</h2><ol>" +
    objectivesFor(pack.records, pack.band).map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ol>";
  h += "<h2>How to read the evidence labels</h2><ul class=\"t339-grades\">" +
    Object.keys(GRADES).map(function (k) { return "<li><strong>" + esc(gradeShort(k)) + "</strong> — " + esc(GRADES[k].split(" — ").slice(1).join(" — ")) + "</li>"; }).join("") +
    "</ul></header>";

  pack.records.forEach(function (r, ri) {
    h += '<section class="t339-record"><h2>' + (ri + 1) + ". " + esc(r.title) + "</h2>";
    h += '<p class="t339-meta"><strong>Record evidence label:</strong> ' + esc(gradeLabel(r.grade)) +
         "<br><strong>Dating:</strong> " + esc(span(r)) +
         " · <strong>Place (modern):</strong> " + esc(r.modern_country || "not securely known") +
         (r.collection ? " · <strong>Collection:</strong> " + esc(r.collection) : "") +
         "<br><strong>Full record:</strong> " + esc(pack.baseUrl || "") + "#/record/" + esc(r.id) + "</p>";
    if (r.summary) h += '<p class="t339-summary">' + esc(r.summary) + "</p>";
    h += "<h3>Key claims (" + r.keyClaims.length + " of " + (r.claims ? r.claims.length : r.keyClaims.length) +
         " on the full record)</h3>";
    h += '<p class="t339-meta">Chosen to show the evidence honestly — settled findings, dating and inference, ' +
         "and a disputed or unknown claim where one exists — not cherry-picked. Wording is verbatim.</p><ol class=\"t339-claims\">";
    r.keyClaims.forEach(function (cl) {
      var refs = (cl.source_links || []).filter(function (l) { return l && srcNum[l.source_id]; })
        .map(function (l) { return "[S" + srcNum[l.source_id] + "]"; }).join(" ");
      h += "<li><p>" + esc(cl.statement) + "</p>" +
           '<p class="t339-claimmeta"><strong>' + esc(gradeShort(cl.evidence_classification)) + "</strong> · " +
           esc(CLAIM_TYPES[cl.claim_type] || String(cl.claim_type || "claim type not recorded").replace(/_/g, " ")) +
           (refs ? " · Sources " + esc(refs) : " · <strong>No source link recorded for this claim — treat with caution.</strong>") +
           "</p></li>";
    });
    h += "</ol>";
    var qs = questionsFor(r, r.keyClaims, pack.band);
    h += "<h3>Discussion questions</h3><ol>" + qs.map(function (x) { return "<li>" + esc(x.q) + "</li>"; }).join("") + "</ol>";
    if (pack.includeNotes) {
      h += '<div class="t339-notes"><h3>Teacher notes — answer honesty</h3><ol>' +
        qs.map(function (x) { return "<li>" + esc(x.note) + "</li>"; }).join("") + "</ol>" +
        "<p>Where a claim above is Disputed, Unknown or Hypothesis, there is no answer key: " +
        "credit evidence-handling, and correct any answer that states it as settled fact.</p></div>";
    }
    h += "</section>";
  });

  h += '<section class="t339-end"><h2>Sources</h2>';
  if (!srcOrder.length) h += "<p>No sources are linked from the key claims in this pack — an honest gap; check the full records before teaching from it.</p>";
  h += "<ol class=\"t339-sources\">" + srcOrder.map(function (id) {
    var s = (pack.sources || {})[id];
    if (!s) return "<li>[S" + srcNum[id] + "] Source record " + esc(id) + " could not be loaded — check the full Atlas record.</li>";
    return "<li>[S" + srcNum[id] + "] " + esc(s.citation_byline ? s.citation_byline + ". " : "") +
      "<strong>" + esc(s.title || "Title not recorded") + "</strong>" +
      (s.institution_or_publisher ? " — " + esc(s.institution_or_publisher) : "") +
      (s.year ? " (" + esc(s.year) + ")" : "") +
      "<br>" + esc(tierLabel(s.source_tier)) +
      (s.doi ? " · DOI " + esc(s.doi) : "") +
      (s.url ? "<br>" + esc(s.url) : "") + "</li>";
  }).join("") + "</ol>";
  h += "<p class=\"t339-meta\">Source tiers are labels, not proof of independence. Background references are not counted towards any grade. " +
       "Opening/verification status is as recorded in the Atlas; where it says not recorded, it has not been checked for this sheet.</p>";

  h += "<h2>Photograph credits &amp; licences</h2>" +
    "<p>Images are <strong>not reproduced</strong> in this pack. View them on the full record; " +
    "if you copy one into your own material, follow its licence and credit exactly as shown.</p>";
  var anyMedia = false;
  pack.records.forEach(function (r) {
    (r.media || []).forEach(function (m) {
      anyMedia = true;
      h += '<div class="t339-credit"><strong>' + esc(r.title) + ":</strong> " + esc(m.caption || "Caption not recorded") +
        "<br>Credit: " + esc(m.media_source || "not recorded") +
        "<br>" + esc(licenceFlag(m.licence_code)) +
        (m.share_alike_required ? " Share-alike required as recorded." : "") +
        (m.source_url ? "<br>Source page: " + esc(m.source_url) : "") +
        (m.licence_url ? "<br>Licence: " + esc(m.licence_url) : "") + "</div>";
    });
    if (!r.media || !r.media.length)
      h += '<div class="t339-credit"><strong>' + esc(r.title) + ":</strong> no photograph credited on this record in the pack data — an honest gap, never a generic stand-in.</div>";
  });
  if (!anyMedia) h += "<p>No credited photographs in this pack.</p>";
  h += '<p class="t339-meta">Generated from existing Atlas records only. Objectives and questions are original Atlas templates ' +
       "derived from the grades and claim types present; no external lesson content was copied. " +
       "Record ids: " + esc(pack.records.map(function (r) { return r.id; }).join(", ")) + ".</p>";
  h += "</section></article>";
  return h;
}

/* ---------- dictpack unpack (same format academic.js reads) ---------- */
function unpack(o) {
  var keys = o.$keys || [], enums = o.$enums || {};
  function tr(v) {
    if (Array.isArray(v)) return v.map(tr);
    if (v && typeof v === "object") {
      var out = {};
      Object.keys(v).forEach(function (k) {
        var nk = /^\$\d+$/.test(k) ? keys[+k.slice(1)] : k, val = v[k];
        if (enums[nk] && typeof val === "number") val = enums[nk][val];
        out[nk] = tr(val);
      });
      return out;
    }
    return v;
  }
  return tr(o.$data);
}

/* ---------- browser layer ---------- */
var BUILD = (typeof window !== "undefined" && window.__ATLAS_BUILD_ID) || "unknown";
var core = null, coreP = null, shardCache = {}, sourcesP = null;
var selected = []; /* [{id,title}] in pack order */
var band = "general", includeNotes = true;

function fetchJ(u) {
  return fetch(u + "?v=" + encodeURIComponent(BUILD)).then(function (r) {
    if (!r.ok) throw new Error(u + " " + r.status); return r.json();
  });
}
function loadCore() {
  if (core) return Promise.resolve(core);
  if (coreP) return coreP;
  coreP = fetchJ("assets/data/atlas-core-index.json").then(function (d) {
    var cols = d.columns;
    core = { collections: d.collections, classes: d.classes, byId: {},
      records: d.records.map(function (row) {
        var o = {}; cols.forEach(function (c, i) { o[c] = row[i]; });
        o.gradeName = d.classes[o.grade]; o.collectionName = d.collections[o.collection];
        return o;
      }) };
    core.records.forEach(function (r) { core.byId[r.id] = r; });
    return core;
  });
  return coreP;
}
function loadShard(coll) {
  if (!shardCache[coll]) shardCache[coll] = fetchJ("assets/data/atlas-records-" + coll + ".json").then(unpack);
  return shardCache[coll];
}
function loadSources() {
  if (!sourcesP) sourcesP = fetchJ("assets/data/atlas-sources.json").then(function (raw) {
    var blk = unpack(raw), sd = blk.source_dictionaries || {}, out = {};
    Object.keys(blk.sources || {}).forEach(function (id) {
      var s = blk.sources[id];
      ["source_tier", "licence_name"].forEach(function (k) {
        if (typeof s[k] === "number" && sd[k]) s[k] = sd[k][s[k]];
      });
      out[id] = s;
    });
    return out;
  });
  return sourcesP;
}

var CSS =
".t339-btn{min-height:44px;padding:10px 14px;border-radius:10px;border:1px solid rgba(200,170,90,.6);background:#241f16;color:#f3ead8;cursor:pointer;font-size:15px}" +
".t339-btn:focus-visible,#t339-card input:focus-visible,#t339-card select:focus-visible{outline:3px solid #e8c877;outline-offset:2px}" +
"#t339-dlg{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px));box-sizing:border-box}" +
"#t339-card{background:#171410;color:#f3ead8;width:min(760px,100%);max-height:calc(100dvh - 56px - max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));overflow:auto;overscroll-behavior:contain;border-radius:16px 16px 0 0;padding:18px 18px calc(28px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));line-height:1.5;box-sizing:border-box}" +
"#t339-card h2{margin:0 96px 10px 0;font-size:21px;line-height:1.25;overflow-wrap:anywhere}#t339-close{float:right;margin:0 0 8px 12px}" +
".t339-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.t339-muted{opacity:.85;font-size:14px}" +
"#t339-card select,#t339-card input[type=search]{min-height:44px;flex:1 1 200px;max-width:100%;border-radius:10px;padding:10px;font-size:16px;box-sizing:border-box}" +
".t339-sel{border-top:1px solid rgba(200,170,90,.3);padding:8px 0;display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
".t339-sel span{flex:1 1 160px;overflow-wrap:anywhere}.t339-sel button{min-height:44px;min-width:44px}" +
".t339-sheet{background:#fffdf6;color:#1c1710;border-radius:12px;padding:20px 18px;margin-top:12px;overflow-wrap:anywhere}" +
".t339-sheet h1{font-size:26px;line-height:1.2;margin:4px 0 8px}.t339-sheet h2{font-size:20px;margin:22px 0 8px}" +
".t339-sheet h3{font-size:16px;margin:16px 0 6px}.t339-kicker{letter-spacing:.08em;text-transform:uppercase;font-size:12px;color:#6b5426;margin:0}" +
".t339-meta{font-size:14px;color:#4a3f2c}.t339-honesty{border:2px solid #8a6d2f;background:#f7efdb;padding:12px;border-radius:10px;margin:12px 0}" +
".t339-notes{border:1px dashed #8a6d2f;background:#fbf6e9;padding:10px 14px;border-radius:10px;margin-top:12px}" +
".t339-claimmeta{font-size:14px;color:#4a3f2c;margin:2px 0 10px}.t339-credit{border-top:1px solid #d8c9a3;padding:8px 0;font-size:14px}" +
".t339-sheet li{margin-bottom:6px}.t339-sources li{overflow-wrap:anywhere}" +
"@media(prefers-reduced-motion:reduce){#t339-dlg *{transition:none!important;animation:none!important}}" +
"@media print{@page{size:A4;margin:16mm 14mm}" +
"body>*{display:none!important}#t339-dlg{display:block!important;position:static;background:#fff;padding:0}" +
"#t339-card{background:#fff;color:#000;width:100%;max-height:none;overflow:visible;border-radius:0;padding:0}" +
"#t339-card>h2,#t339-close,.t339-screen{display:none!important}" +
".t339-sheet{background:#fff;color:#000;border-radius:0;padding:0;margin:0;font-size:11pt;line-height:1.45}" +
".t339-sheet h1{font-size:22pt}.t339-sheet h2{font-size:15pt}.t339-record{page-break-before:always}" +
".t339-end{page-break-before:always}.t339-notes,.t339-honesty{page-break-inside:avoid}" +
".t339-claims li,.t339-sources li,.t339-credit{page-break-inside:avoid}" +
"a{color:#000;text-decoration:none}}";

var dlg = null, bodyEl = null, titleEl = null, lastFocus = null;
function ensureDlg() {
  if (dlg) return;
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  dlg = document.createElement("div"); dlg.id = "t339-dlg"; dlg.hidden = true;
  dlg.innerHTML = '<div id="t339-card" role="dialog" aria-modal="true" aria-labelledby="t339-title">' +
    '<button class="t339-btn" id="t339-close" aria-label="Close teacher pack">Close</button>' +
    '<h2 id="t339-title"></h2><div id="t339-body"></div></div>';
  document.body.appendChild(dlg);
  bodyEl = dlg.querySelector("#t339-body"); titleEl = dlg.querySelector("#t339-title");
  dlg.querySelector("#t339-close").addEventListener("click", closeDlg);
  dlg.addEventListener("click", function (e) { if (e.target === dlg) closeDlg(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dlg && !dlg.hidden) closeDlg(); });
}
function openDlg(title, html) {
  ensureDlg(); lastFocus = document.activeElement;
  titleEl.textContent = title; bodyEl.innerHTML = html; dlg.hidden = false;
  dlg.querySelector("#t339-close").focus();
}
function closeDlg() { if (dlg) dlg.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }

function setSelected(ids) {
  selected = [];
  ids.slice(0, MAX_RECORDS).forEach(function (id) {
    var r = core && core.byId[id];
    if (r && !selected.some(function (s) { return s.id === id; })) selected.push({ id: id, title: r.title });
  });
}
function builderHTML(msg) {
  var saved = savedIdsFrom(window.localStorage);
  var h = '<div class="t339-screen">';
  h += "<p>Build a printable lesson sheet from existing Atlas records. " +
    "Curriculum-neutral — no syllabus or curriculum-code alignment is claimed. " +
    "Claim wording and grades are reproduced as recorded; disputed and unknown claims keep their honest labels.</p>";
  if (msg) h += '<p role="status"><strong>' + esc(msg) + "</strong></p>";
  h += '<label>Start from a journey or guided trail<br><span class="t339-row">' +
    '<select id="t339-journey" aria-label="Journey or guided trail">' +
    JOURNEYS.map(function (j) { return '<option value="' + esc(j.id) + '">' + esc(j.name) + " — " + j.stops.length + " records</option>"; }).join("") +
    '</select><button class="t339-btn" id="t339-use-journey">Use this journey</button></span></label>';
  h += '<div class="t339-row"><button class="t339-btn" id="t339-use-saved">Use my saved records (' + saved.length + ' on this device)</button></div>' +
    '<p class="t339-muted">Saved means your reading list / saved records on this device. There is no separate board to pick from.</p>';
  h += '<label>Or add records one by one (max ' + MAX_RECORDS + ')<br><span class="t339-row">' +
    '<input type="search" id="t339-q" aria-label="Search records to add" placeholder="Search record titles">' +
    '<button class="t339-btn" id="t339-search">Search</button></span></label><div id="t339-hits"></div>';
  h += "<h3>In this pack (" + selected.length + " of " + MAX_RECORDS + ")</h3>";
  if (!selected.length) h += '<p class="t339-muted">Nothing chosen yet — pick a journey, your saved records, or search above.</p>';
  h += selected.map(function (s, i) {
    return '<div class="t339-sel"><span>' + (i + 1) + ". " + esc(s.title) + "</span>" +
      '<button class="t339-btn" data-t339-up="' + i + '" aria-label="Move up">↑</button>' +
      '<button class="t339-btn" data-t339-down="' + i + '" aria-label="Move down">↓</button>' +
      '<button class="t339-btn" data-t339-del="' + i + '" aria-label="Remove">Remove</button></div>';
  }).join("");
  h += '<label>Wording for<br><span class="t339-row"><select id="t339-band" aria-label="Age-band wording">' +
    Object.keys(AGE_BANDS).map(function (k) {
      return '<option value="' + k + '"' + (k === band ? " selected" : "") + ">" + esc(AGE_BANDS[k]) + "</option>";
    }).join("") + "</select></span></label>" +
    '<p class="t339-muted">Wording only — content is not filtered by age. Preview before classroom use.</p>';
  h += '<label class="t339-row"><input type="checkbox" id="t339-notes"' + (includeNotes ? " checked" : "") +
    ' style="min-width:44px;min-height:44px"> Include teacher notes (answer honesty)</label>';
  h += '<div class="t339-row"><button class="t339-btn" id="t339-generate">Generate printable pack</button></div>' +
    '<p class="t339-muted">Generating loads the record data for your chosen records (several MB the first time, then cached). ' +
    "Nothing is uploaded; the sheet is built on this device.</p></div><div id=\"t339-out\"></div>";
  return h;
}
function wireBuilder() {
  function refresh(msg) { bodyEl.innerHTML = builderHTML(msg); wireBuilder(); }
  var uj = document.getElementById("t339-use-journey");
  if (uj) uj.addEventListener("click", function () {
    var id = document.getElementById("t339-journey").value;
    var j = JOURNEYS.filter(function (x) { return x.id === id; })[0];
    if (j) { setSelected(j.stops); refresh("Journey loaded: " + j.name + " (" + selected.length + " records)."); }
  });
  var us = document.getElementById("t339-use-saved");
  if (us) us.addEventListener("click", function () {
    var ids = savedIdsFrom(window.localStorage);
    if (!ids.length) { refresh("No saved records on this device yet — save records first, or pick a journey."); return; }
    setSelected(ids);
    refresh(ids.length > MAX_RECORDS
      ? "Loaded the first " + MAX_RECORDS + " of " + ids.length + " saved records (pack limit). Remove or reorder below."
      : "Loaded " + selected.length + " saved records.");
  });
  var search = document.getElementById("t339-search");
  function doSearch() {
    var q = document.getElementById("t339-q").value.trim().toLowerCase();
    var hits = document.getElementById("t339-hits");
    if (!q) { hits.innerHTML = "<p>Type part of a record title first.</p>"; return; }
    var found = core.records.filter(function (r) { return r.title.toLowerCase().indexOf(q) > -1; }).slice(0, 10);
    hits.innerHTML = found.length ? found.map(function (r) {
      return '<div class="t339-sel"><span>' + esc(r.title) + ' <span class="t339-muted">(' + esc(gradeShort(r.gradeName)) + ")</span></span>" +
        '<button class="t339-btn" data-t339-add="' + esc(r.id) + '">Add</button></div>';
    }).join("") : "<p>No record title matches that. Try fewer words.</p>";
    hits.querySelectorAll("[data-t339-add]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-t339-add");
        if (selected.length >= MAX_RECORDS) { refresh("Pack is full (" + MAX_RECORDS + " records). Remove one first."); return; }
        if (!selected.some(function (s) { return s.id === id; })) selected.push({ id: id, title: core.byId[id].title });
        refresh("Added " + core.byId[id].title + ".");
      });
    });
  }
  if (search) search.addEventListener("click", doSearch);
  var qEl = document.getElementById("t339-q");
  if (qEl) qEl.addEventListener("keydown", function (e) { if (e.key === "Enter") doSearch(); });
  bodyEl.querySelectorAll("[data-t339-del]").forEach(function (b) {
    b.addEventListener("click", function () { selected.splice(+b.getAttribute("data-t339-del"), 1); refresh(); });
  });
  bodyEl.querySelectorAll("[data-t339-up]").forEach(function (b) {
    b.addEventListener("click", function () {
      var i = +b.getAttribute("data-t339-up"); if (i > 0) { var t = selected[i - 1]; selected[i - 1] = selected[i]; selected[i] = t; } refresh();
    });
  });
  bodyEl.querySelectorAll("[data-t339-down]").forEach(function (b) {
    b.addEventListener("click", function () {
      var i = +b.getAttribute("data-t339-down");
      if (i < selected.length - 1) { var t = selected[i + 1]; selected[i + 1] = selected[i]; selected[i] = t; } refresh();
    });
  });
  var gen = document.getElementById("t339-generate");
  if (gen) gen.addEventListener("click", function () {
    band = document.getElementById("t339-band").value;
    includeNotes = document.getElementById("t339-notes").checked;
    if (!selected.length) { refresh("Choose at least one record first."); return; }
    generate();
  });
}

function generate() {
  var out = document.getElementById("t339-out");
  out.innerHTML = "<p role=\"status\">Loading record data and building your sheet…</p>";
  var colls = {};
  selected.forEach(function (s) { colls[core.byId[s.id].collectionName] = 1; });
  Promise.all(Object.keys(colls).map(loadShard).concat([loadSources()])).then(function (parts) {
    var sources = parts[parts.length - 1], shards = parts.slice(0, -1);
    var byId = {};
    shards.forEach(function (blk) {
      var md = blk.media_dictionaries || {};
      (blk.records || []).forEach(function (rec) { byId[rec.id] = { claims: rec.claims || [] }; });
      Object.keys(blk.detail || {}).forEach(function (id) {
        if (!byId[id]) byId[id] = { claims: [] };
        var det = blk.detail[id]; byId[id].summary = det.summary || "";
        byId[id].media = (det.media || []).map(function (m) {
          var o = {}; Object.keys(m).forEach(function (k) { o[k] = m[k]; });
          ["asset_type", "licence_code", "licence_url"].forEach(function (k) {
            if (typeof o[k] === "number" && md[k]) o[k] = md[k][o[k]];
          });
          return o;
        });
      });
    });
    var records = selected.map(function (s) {
      var c = core.byId[s.id], d = byId[s.id] || { claims: [], media: [] };
      return { id: s.id, title: c.title, grade: c.gradeName, collection: c.collectionName,
        modern_country: c.modern_country, dating_start: c.dating_start, dating_end: c.dating_end,
        summary: d.summary || "", claims: d.claims, keyClaims: selectKeyClaims(d.claims), media: d.media || [] };
    });
    var missing = records.filter(function (r) { return !r.claims.length; });
    var pack = { title: records.length === 1 ? records[0].title + " — lesson sheet"
                                              : "Lesson pack: " + records.map(function (r) { return r.title; }).slice(0, 2).join(" · ") + (records.length > 2 ? " · …" : ""),
      origin: "Generated in the Atlas from " + records.length + " chosen record" + (records.length === 1 ? "" : "s"),
      generated: new Date().toISOString().slice(0, 10), build: BUILD, band: band,
      includeNotes: includeNotes, records: records, sources: sources,
      baseUrl: location.origin + location.pathname };
    out.innerHTML = (missing.length
        ? '<p role="status"><strong>Honest gap:</strong> no claims loaded for ' +
          esc(missing.map(function (r) { return r.title; }).join(", ")) + " — the sheet says so rather than inventing content.</p>" : "") +
      '<div class="t339-row t339-screen"><button class="t339-btn" id="t339-print">Print / save as PDF</button>' +
      '<span class="t339-muted">Preview below is the sheet itself. Teacher notes print with it unless unticked above.</span></div>' +
      buildPackHTML(pack);
    document.getElementById("t339-print").addEventListener("click", function () { window.print(); });
    out.scrollIntoView({ block: "start" });
  }).catch(function (e) {
    out.innerHTML = "<p>Could not load the record data (" + esc(e.message) +
      "). Nothing was generated; your selection is kept above — try again when back online.</p>";
  });
}

function open(opts) {
  opts = opts || {};
  openDlg("Teacher pack — printable lesson sheets", "<p>Loading the Atlas index…</p>");
  loadCore().then(function () {
    if (opts.recordId && core.byId[opts.recordId]) setSelected([opts.recordId]);
    else if (opts.journeyId) {
      var j = JOURNEYS.filter(function (x) { return x.id === opts.journeyId; })[0];
      if (j) setSelected(j.stops);
    } else if (opts.saved) setSelected(savedIdsFrom(window.localStorage));
    bodyEl.innerHTML = builderHTML(opts.recordId ? "Starting from this record — add more, or generate as-is." : "");
    wireBuilder();
  }).catch(function (e) {
    bodyEl.innerHTML = "<p>Could not load the Atlas index (" + esc(e.message) + "). The rest of the Atlas is unchanged.</p>";
  });
}

/* Entry points once loaded: a button in the record tools bar and in
   Saved / More when those panels exist. The stub owns the footer
   button and the first lazy load. */
function injectButtons() {
  var bar = document.getElementById("c25-record-tools");
  if (bar && !bar.querySelector("[data-t339-open]")) {
    var m = location.hash.match(/^#\/record\/([^?]+)/);
    var b = document.createElement("button");
    b.className = "t339-btn"; b.textContent = "Teacher pack";
    b.setAttribute("data-t339-open", m ? decodeURIComponent(m[1]) : "");
    bar.querySelector(".c25-row") && bar.querySelector(".c25-row").appendChild(b);
  }
}
if (typeof document !== "undefined") {
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-t339-open]");
    if (b) open({ recordId: b.getAttribute("data-t339-open") || undefined });
  });
  if (typeof MutationObserver !== "undefined" && document.body)
    new MutationObserver(injectButtons).observe(document.body, { childList: true, subtree: false });
}

var api = { version: "v339-lane19", open: open, journeys: JOURNEYS, grades: GRADES,
  ageBands: AGE_BANDS, maxRecords: MAX_RECORDS, css: CSS,
  pure: { esc: esc, span: span, gradeLabel: gradeLabel, gradeShort: gradeShort,
    savedIdsFrom: savedIdsFrom, selectKeyClaims: selectKeyClaims,
    objectivesFor: objectivesFor, questionsFor: questionsFor,
    licenceFlag: licenceFlag, buildPackHTML: buildPackHTML, unpack: unpack } };
if (typeof window !== "undefined") window.__atlasTeacher339 = api;
if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
