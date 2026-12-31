/* Lane 13 v339: journey checkpoints + learner state dashboard.
   Additive deferred layer. Extends, never duplicates, the existing systems:
   - best326 journeys/streak/fading review (atlas-best326-*)
   - critic25 trails/saved/evidence quiz (atlas-c25-*)
   - v334/v338 learn card, resume and atlasProgress export/import
   New state lives in ONE extra key (atlas-lane13-learner-v1): seen records,
   checkpoint answers, quiz streak, journey completion times, last stop.
   Everything is on-device localStorage only. No account, no network calls
   of its own (record data comes from the already-loaded core index via
   __atlasCritic25.loadCore on user tap), no tracking.
   Boot: no fetch, no dialog; observers + one dashboard section only. */
(function () {
  "use strict";

  /* Canonical journeys = best326's three (same slugs/stops v338 resume
     uses). Critic25 trails overlap these stops, so checkpoints attach to
     journeys only; trails are counted in the dashboard, not re-asked. */
  var JOURNEYS = [
    ["first-cities", "First cities & writing",
      ["uruk", "sumerian-king-list", "epic-of-gilgamesh-standard-babylonian",
       "rosetta-stone", "linear-b-ventris-decipherment"]],
    ["pyramids", "Pyramids & power",
      ["ancient-egypt-old-kingdom", "saqqara-step-pyramid-djoser",
       "great-pyramid-of-khufu", "pyramid-of-khafre", "pyramid-texts-unas"]],
    ["mysteries", "Mysteries, honestly",
      ["phaistos-disc", "linear-a-script", "indus-script-decipherment-claims",
       "voynich-manuscript", "indus-valley-harappan-civilisation"]]
  ];
  var TRAILS = [ /* critic25, for counting only */
    ["first-writing", ["uruk", "sumerian-king-list",
      "epic-of-gilgamesh-standard-babylonian", "rosetta-stone",
      "linear-b-ventris-decipherment"]],
    ["pyramids", ["ancient-egypt-old-kingdom", "saqqara-step-pyramid-djoser",
      "great-pyramid-of-khufu", "pyramid-of-khafre",
      "bent-pyramid-sneferu", "pyramid-texts-unas"]],
    ["undeciphered", ["phaistos-disc", "linear-a-script",
      "indus-script-decipherment-claims", "voynich-manuscript",
      "indus-valley-harappan-civilisation"]]
  ];
  var CLASSES = ["ESTABLISHED", "STRONGLY_SUPPORTED", "PROVISIONAL",
    "DISPUTED", "HYPOTHESIS", "UNKNOWN", "RETRACTED", "SUPERSEDED"];
  var KEYS = {
    learner: "atlas-lane13-learner-v1",
    journeys: "atlas-best326-journeys",
    streak: "atlas-best326-streak",
    review: "atlas-best326-review",
    trails: "atlas-c25-trails",
    saved: "atlas-c25-saved",
    savedSearches: "atlas-lane5-saved-searches"
  };
  var SEEN_CAP = 2000;

  /* ---------- pure logic (Node-testable) ---------- */

  function label(g) { return String(g || "").replace(/_/g, " ").toLowerCase()
    .replace(/^./, function (c) { return c.toUpperCase(); }); }

  /* Deterministic distractors around a true count. */
  function countOptions(trueN, seed) {
    var opts = [trueN], steps = [1, 2, 3, 5, 8], i, v;
    for (i = 0; i < steps.length && opts.length < 4; i++) {
      v = trueN + steps[(seed + i) % steps.length] * (i % 2 ? -1 : 1);
      if (v >= 0 && opts.indexOf(v) < 0) opts.push(v);
    }
    v = trueN + 1;
    while (opts.length < 4) { if (opts.indexOf(v) < 0) opts.push(v); v++; }
    /* stable shuffle by seed so the answer is not always first */
    return opts.map(function (n, i) { return [(seed * 7 + i * 3) % 11, n]; })
      .sort(function (a, b) { return a[0] - b[0]; })
      .map(function (p) { return String(p[1]); });
  }

  /* Checkpoint question derived ONLY from the record's own claim data
     (claim_count / claim_dist / source_count from the core index).
     claim_dist[i] = number of claims carrying CLASSES[i] (trailing
     zeros trimmed in the index). Returns null if data cannot support
     an honest question — caller then shows no checkpoint, never a
     guessed one. */
  function checkpointQuestion(rec, journeyIdx, stopIdx) {
    if (!rec || !(rec.claim_count > 0)) return null;
    var dist = CLASSES.map(function (_, i) {
      return (rec.claim_dist && rec.claim_dist[i]) || 0; });
    var seed = journeyIdx * 5 + stopIdx;
    var kind = seed % 3, q = null, i;

    if (kind === 0) { /* which label do most claims carry? */
      var top = -1, topN = -1, tie = false;
      dist.forEach(function (n, idx) {
        if (n > topN) { topN = n; top = idx; tie = false; }
        else if (n === topN && n > 0) tie = true;
      });
      if (top >= 0 && !tie && topN > 0) {
        var opts = [CLASSES[top]];
        for (i = 1; i < CLASSES.length && opts.length < 4; i++) {
          var c = CLASSES[(top + i * 2 + seed) % CLASSES.length];
          if (opts.indexOf(c) < 0) opts.push(c);
        }
        q = { kind: "most-claims",
          text: "This record rests on " + rec.claim_count +
            " claims. Which evidence label do most of those claims carry?",
          options: opts.map(label), answer: label(CLASSES[top]),
          why: topN + " of its " + rec.claim_count + " claims are labelled " +
            label(CLASSES[top]) + "." };
      }
    }
    if (!q && kind !== 2) { /* how many claims carry label X? */
      var pick = -1;
      for (i = 0; i < CLASSES.length; i++) {
        var idx = (seed + i) % CLASSES.length;
        if (dist[idx] > 0 && dist[idx] < rec.claim_count) { pick = idx; break; }
      }
      if (pick >= 0) q = { kind: "claim-count",
        text: "Of this record's " + rec.claim_count +
          " claims, how many are labelled " + label(CLASSES[pick]) + "?",
        options: countOptions(dist[pick], seed),
        answer: String(dist[pick]),
        why: dist[pick] + " of " + rec.claim_count + " claims are labelled " +
          label(CLASSES[pick]) + " — the rest carry other labels, shown " +
          "claim by claim in the record." };
    }
    if (!q) { /* sources behind the claims */
      if (!(rec.source_count > 0)) return null;
      q = { kind: "source-count",
        text: "This record's " + rec.claim_count +
          " claims rest on how many sources?",
        options: countOptions(rec.source_count, seed + 2),
        answer: String(rec.source_count),
        why: rec.claim_count + " claims from " + rec.source_count +
          " sources. More claims than sources is normal — one source " +
          "can support several claims." };
    }
    q.stopId = rec.id;
    return q;
  }

  function emptyLearner() {
    return { v: 1, seen: {}, checkpoints: {},
      quiz: { streak: 0, best: 0, answered: 0, correct: 0, lastAt: 0 },
      journeysDone: {}, lastStop: null };
  }
  function isId(s) { return typeof s === "string" &&
    /^[a-z0-9][a-z0-9-]{0,120}$/.test(s); }
  function num(n, cap) { n = +n; return isFinite(n) && n >= 0 ?
    Math.min(Math.floor(n), cap || 1e9) : 0; }

  function sanitizeLearner(raw) {
    var out = emptyLearner();
    if (!raw || typeof raw !== "object") return out;
    var seen = raw.seen && typeof raw.seen === "object" ? raw.seen : {};
    Object.keys(seen).filter(isId)
      .sort(function (a, b) { return num(seen[b], 9e15) - num(seen[a], 9e15); })
      .slice(0, SEEN_CAP)
      .forEach(function (id) { out.seen[id] = num(seen[id], 9e15); });
    var cp = raw.checkpoints && typeof raw.checkpoints === "object" ?
      raw.checkpoints : {};
    JOURNEYS.forEach(function (j) {
      var src = cp[j[0]] && typeof cp[j[0]] === "object" ? cp[j[0]] : {};
      j[2].forEach(function (stopId) {
        var e = src[stopId];
        if (e && typeof e === "object") {
          if (!out.checkpoints[j[0]]) out.checkpoints[j[0]] = {};
          out.checkpoints[j[0]][stopId] = {
            passed: !!e.passed, attempts: num(e.attempts, 9999),
            at: num(e.at, 9e15) };
        }
      });
    });
    var q = raw.quiz && typeof raw.quiz === "object" ? raw.quiz : {};
    out.quiz = { streak: num(q.streak, 99999), best: num(q.best, 99999),
      answered: num(q.answered, 999999), correct: num(q.correct, 999999),
      lastAt: num(q.lastAt, 9e15) };
    if (out.quiz.correct > out.quiz.answered)
      out.quiz.correct = out.quiz.answered;
    if (out.quiz.best < out.quiz.streak) out.quiz.best = out.quiz.streak;
    var jd = raw.journeysDone && typeof raw.journeysDone === "object" ?
      raw.journeysDone : {};
    JOURNEYS.forEach(function (j) {
      if (jd[j[0]]) out.journeysDone[j[0]] = num(jd[j[0]], 9e15); });
    var ls = raw.lastStop;
    if (ls && typeof ls === "object" && isId(ls.stopId)) {
      var known = JOURNEYS.some(function (j) {
        return j[0] === ls.journey && j[2].indexOf(ls.stopId) >= 0; });
      if (known) out.lastStop = { journey: ls.journey, stopId: ls.stopId,
        index: num(ls.index, 99), at: num(ls.at, 9e15) };
    }
    return out;
  }

  /* Merge, never blind-overwrite (same rule as v334 mergeProgress). */
  function mergeLearner(cur, inc) {
    var a = sanitizeLearner(cur), b = sanitizeLearner(inc), out = emptyLearner();
    [a, b].forEach(function (s) {
      Object.keys(s.seen).forEach(function (id) {
        out.seen[id] = Math.max(out.seen[id] || 0, s.seen[id]); });
      Object.keys(s.checkpoints).forEach(function (slug) {
        if (!out.checkpoints[slug]) out.checkpoints[slug] = {};
        Object.keys(s.checkpoints[slug]).forEach(function (stopId) {
          var e = s.checkpoints[slug][stopId],
              o = out.checkpoints[slug][stopId];
          out.checkpoints[slug][stopId] = o ? {
            passed: o.passed || e.passed,
            attempts: Math.max(o.attempts, e.attempts),
            at: Math.max(o.at, e.at) } : e;
        });
      });
      Object.keys(s.journeysDone).forEach(function (slug) {
        out.journeysDone[slug] = out.journeysDone[slug] ?
          Math.min(out.journeysDone[slug], s.journeysDone[slug]) :
          s.journeysDone[slug]; });
    });
    /* quiz totals: take the larger record of work, streak from newer */
    var newer = b.quiz.lastAt >= a.quiz.lastAt ? b.quiz : a.quiz;
    out.quiz = { streak: newer.streak,
      best: Math.max(a.quiz.best, b.quiz.best),
      answered: Math.max(a.quiz.answered, b.quiz.answered),
      correct: Math.max(a.quiz.correct, b.quiz.correct),
      lastAt: Math.max(a.quiz.lastAt, b.quiz.lastAt) };
    out.lastStop = (b.lastStop && (!a.lastStop ||
      b.lastStop.at >= a.lastStop.at)) ? b.lastStop : a.lastStop;
    return sanitizeLearner(out);
  }

  /* Same merge rules as v334 for the pre-existing progress shape, plus
     critic25 trails/saved which the v334 export did not carry. */
  function mergeProgress(cur, inc) {
    cur = cur || {}; inc = inc || {};
    var out = { journeys: {}, streak: { days: [] }, review: {},
      saved: [], trails: {}, savedRecords: [] };
    [cur.journeys, inc.journeys].forEach(function (j) {
      Object.keys(j || {}).forEach(function (id) {
        if (j[id] && isId(id)) out.journeys[id] = true; }); });
    [cur.trails, inc.trails].forEach(function (t) {
      Object.keys(t || {}).forEach(function (k) {
        if (t[k] && /^[a-z-]+:[a-z0-9-]+$/.test(k)) out.trails[k] = true; }); });
    var days = {};
    [cur.streak, inc.streak].forEach(function (s) {
      ((s && s.days) || []).forEach(function (d) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) days[d] = true; }); });
    out.streak.days = Object.keys(days).sort();
    [cur.review, inc.review].forEach(function (r) {
      Object.keys(r || {}).forEach(function (id) {
        var e = r[id];
        if (isId(id) && e && isFinite(+e.due) &&
            (!out.review[id] || +e.due > +out.review[id].due))
          out.review[id] = { due: +e.due, step: num(e.step, 999) }; }); });
    var seenQ = {};
    [].concat(cur.saved || [], inc.saved || []).forEach(function (q) {
      q = String(q || "").trim();
      if (q.length >= 2 && q.length <= 120 && !seenQ[q.toLowerCase()] &&
          out.saved.length < 12) {
        seenQ[q.toLowerCase()] = true; out.saved.push(q); } });
    [].concat(cur.savedRecords || [], inc.savedRecords || [])
      .forEach(function (id) {
        if (isId(id) && out.savedRecords.indexOf(id) < 0 &&
            out.savedRecords.length < 500) out.savedRecords.push(id); });
    return out;
  }

  function journeyState(slug, prog, learner) {
    var j = null;
    JOURNEYS.forEach(function (x) { if (x[0] === slug) j = x; });
    if (!j) return null;
    var stops = j[2].map(function (id, i) {
      var cp = learner && learner.checkpoints[slug] &&
        learner.checkpoints[slug][id];
      return { id: id, index: i, done: !!(prog && prog[id]),
        checkpointPassed: !!(cp && cp.passed) };
    });
    var done = stops.filter(function (s) { return s.done; }).length;
    var next = null;
    stops.forEach(function (s) { if (!next && !s.done) next = s; });
    return { slug: slug, title: j[1], stops: stops, done: done,
      total: stops.length, complete: done === stops.length, next: next };
  }

  function dashboardStats(snap, now) {
    /* snap: {learner, journeys, streak, review, trails, savedRecords} */
    var learner = sanitizeLearner(snap.learner);
    var js = JOURNEYS.map(function (j) {
      return journeyState(j[0], snap.journeys || {}, learner); });
    var trailsDone = TRAILS.filter(function (t) {
      return t[1].every(function (s) {
        return snap.trails && snap.trails[t[0] + ":" + s]; }); }).length;
    var due = 0, nextDue = null;
    Object.keys(snap.review || {}).forEach(function (id) {
      var e = snap.review[id];
      if (e && isFinite(+e.due)) {
        if (+e.due <= now) due++;
        else if (nextDue === null || +e.due < nextDue) nextDue = +e.due;
      } });
    var checkpointsPassed = 0, checkpointsTotal = 0;
    js.forEach(function (j) { j.stops.forEach(function (s) {
      checkpointsTotal++; if (s.checkpointPassed) checkpointsPassed++; }); });
    return {
      seen: Object.keys(learner.seen).length,
      journeys: js,
      journeysDone: js.filter(function (j) { return j.complete; }).length,
      stopsDone: js.reduce(function (n, j) { return n + j.done; }, 0),
      stopsTotal: js.reduce(function (n, j) { return n + j.total; }, 0),
      trailsDone: trailsDone, trailsTotal: TRAILS.length,
      checkpointsPassed: checkpointsPassed,
      checkpointsTotal: checkpointsTotal,
      quiz: learner.quiz,
      discoveryDays: ((snap.streak && snap.streak.days) || []).length,
      fadingDue: due, fadingNextDue: nextDue,
      fadingTracked: Object.keys(snap.review || {}).length,
      savedRecords: (snap.savedRecords || []).length,
      lastStop: learner.lastStop
    };
  }

  var api = { JOURNEYS: JOURNEYS, TRAILS: TRAILS, KEYS: KEYS,
    checkpointQuestion: checkpointQuestion, sanitizeLearner: sanitizeLearner,
    mergeLearner: mergeLearner, mergeProgress: mergeProgress,
    journeyState: journeyState, dashboardStats: dashboardStats,
    emptyLearner: emptyLearner };
  if (typeof window !== "undefined") window.__atlasLane13 = api;
  if (typeof document === "undefined") return; /* Node test harness */

  /* ---------- DOM layer ---------- */

  function store(k, v) {
    try {
      if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null");
      if (v === null) { localStorage.removeItem(k); return null; }
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function esc(s) { return String(s == null ? "" : s)
    .replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function today() { var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") +
      "-" + String(d.getDate()).padStart(2, "0"); }
  function learner() { return sanitizeLearner(store(KEYS.learner)); }
  function saveLearner(l) { store(KEYS.learner, sanitizeLearner(l)); }

  function snapshot() {
    return { learner: learner(), journeys: store(KEYS.journeys) || {},
      streak: store(KEYS.streak) || { days: [] },
      review: store(KEYS.review) || {}, trails: store(KEYS.trails) || {},
      savedRecords: store(KEYS.saved) || [],
      saved: store(KEYS.savedSearches) || [] };
  }

  /* Mark a stop complete through the SAME stores best326 uses, so the
     streak day and fading-review entry behave exactly as a manual
     checkbox tick does (best326 complete() is not exported). */
  function completeStop(stopId) {
    var prog = store(KEYS.journeys) || {};
    prog[stopId] = true; store(KEYS.journeys, prog);
    var s = store(KEYS.streak) || { days: [] };
    if (!Array.isArray(s.days)) s.days = [];
    if (s.days.indexOf(today()) < 0) s.days.push(today());
    store(KEYS.streak, s);
    var rev = store(KEYS.review) || {};
    if (!rev[stopId]) rev[stopId] = { due: Date.now() + 864e5, step: 0 };
    store(KEYS.review, rev);
    stampJourneyCompletion(prog);
  }
  function stampJourneyCompletion(prog) {
    var l = learner(), changed = false;
    JOURNEYS.forEach(function (j) {
      var st = journeyState(j[0], prog, l);
      if (st.complete && !l.journeysDone[j[0]]) {
        l.journeysDone[j[0]] = Date.now(); changed = true; }
      if (!st.complete && l.journeysDone[j[0]]) {
        delete l.journeysDone[j[0]]; changed = true; }
    });
    if (changed) saveLearner(l);
  }

  /* ----- seen records (hash only; no fetch, no tracking) ----- */
  function noteSeen() {
    var m = (location.hash || "").match(/^#\/record\/([a-z0-9-]+)/);
    if (!m) return;
    var l = learner();
    if (Date.now() - (l.seen[m[1]] || 0) < 60000) return;
    l.seen[m[1]] = Date.now();
    var ids = Object.keys(l.seen);
    if (ids.length > SEEN_CAP) {
      ids.sort(function (a, b) { return l.seen[a] - l.seen[b]; })
        .slice(0, ids.length - SEEN_CAP)
        .forEach(function (id) { delete l.seen[id]; });
    }
    saveLearner(l);
  }

  /* ----- quiz streak: observe the existing quiz + daily prediction.
     Correctness is read from the verdict those panels already print;
     each question element counts once. ----- */
  var countedQuiz = new WeakSet();
  function noteQuizAnswer(correct) {
    var l = learner(), q = l.quiz;
    q.answered++; if (correct) { q.correct++; q.streak++; }
    else q.streak = 0;
    if (q.streak > q.best) q.best = q.streak;
    q.lastAt = Date.now(); saveLearner(l); renderDashboard();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest &&
      e.target.closest("[data-quiz],[data-b326-predict]");
    if (!b || countedQuiz.has(b)) return;
    countedQuiz.add(b);
    setTimeout(function () {
      var out = document.getElementById("c25-quiz-out") ||
        document.getElementById("b326-daily-out");
      if (!out) return;
      var t = out.textContent || "";
      if (/^\s*Correct\./.test(t)) noteQuizAnswer(true);
      else if (/^\s*Not quite/.test(t)) noteQuizAnswer(false);
    }, 60);
  }, true);

  /* ----- styles: cream/gold/brown only, 44px targets, 390px-safe ----- */
  function injectStyle() {
    if (document.getElementById("l13-style")) return;
    var st = document.createElement("style"); st.id = "l13-style";
    st.textContent =
      ".l13-dash{margin-top:12px;border-top:1px solid rgba(200,170,90,.4);" +
      "padding-top:10px;box-sizing:border-box;max-width:100%}" +
      ".l13-dash h3{font-size:16px;margin:0 0 6px;color:#f7efdb}" +
      ".l13-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));" +
      "gap:8px;margin:8px 0}" +
      ".l13-stat{border:1px solid rgba(200,170,90,.35);border-radius:10px;" +
      "padding:8px 10px;min-width:0;overflow-wrap:anywhere}" +
      ".l13-stat b{display:block;font-size:20px;color:#e8c877}" +
      ".l13-stat span{font-size:13px;opacity:.9}" +
      ".l13-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}" +
      ".l13-btn{min-height:44px;padding:10px 14px;border-radius:10px;" +
      "border:1px solid #8a6d3f;background:#2a2115;color:#f3ead8;" +
      "cursor:pointer;font:inherit;font-size:15px;max-width:100%;" +
      "overflow-wrap:anywhere;text-align:left;display:inline-flex;" +
      "align-items:center;text-decoration:none}" +
      ".l13-btn:focus-visible,.l13-dot:focus-visible{outline:3px solid " +
      "#e8c877;outline-offset:2px}" +
      ".l13-primary{background:#c9a45c;color:#241c12;border-color:#c9a45c;" +
      "font-weight:800}" +
      ".l13-dots{display:flex;flex-wrap:wrap;gap:2px;margin:4px 0}" +
      ".l13-dot{min-width:44px;min-height:44px;border:0;background:none;" +
      "cursor:pointer;color:#8a6d3f;font-size:20px;line-height:1;padding:0}" +
      ".l13-dot[aria-current='step']{color:#f7efdb;text-decoration:underline}" +
      ".l13-dot.done{color:#c9a45c}" +
      ".l13-cp{border:1px solid rgba(200,170,90,.45);border-radius:10px;" +
      "padding:10px;margin:8px 0;box-sizing:border-box;max-width:100%}" +
      ".l13-muted{opacity:.88;font-size:14px;line-height:1.45}" +
      "@media(prefers-reduced-motion:reduce){.l13-dash *{transition:none!important}}";
    document.head.appendChild(st);
  }

  var statusEl = null;
  function announce(msg) {
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      statusEl.style.cssText = "position:absolute;width:1px;height:1px;" +
        "overflow:hidden;clip:rect(0 0 0 0)";
      document.body.appendChild(statusEl);
    }
    statusEl.textContent = msg;
  }

  function dotsHTML(st) {
    return "<div class='l13-dots' role='list' aria-label='" +
      esc(st.title) + " progress: " + st.done + " of " + st.total +
      " stops complete'>" + st.stops.map(function (s) {
        var cur = st.next && st.next.id === s.id;
        return "<button type='button' class='l13-dot" +
          (s.done ? " done" : "") + "' data-l13-dot='" + esc(st.slug) +
          ":" + esc(s.id) + "'" + (cur ? " aria-current='step'" : "") +
          " aria-label='Stop " + (s.index + 1) + " of " + st.total +
          (s.done ? ", complete" : cur ? ", next stop" : ", not yet") +
          (s.checkpointPassed ? ", checkpoint passed" : "") + "'>" +
          (s.done ? "●" : cur ? "◉" : "○") + "</button>";
      }).join("") + "</div>";
  }

  /* ----- learner dashboard inside the existing Continue & learn card.
     v338 refreshLearn() replaces that card's innerHTML, so re-inject
     idempotently via observer; never fight it. ----- */
  function statHTML(value, labelText) {
    return "<div class='l13-stat'><b>" + esc(value) + "</b><span>" +
      esc(labelText) + "</span></div>";
  }
  function dashboardHTML() {
    var snap = snapshot(), s = dashboardStats(snap, Date.now());
    var streakRun = 0;
    if (window.__atlasLane5v335 && window.__atlasLane5v335.streakRun)
      streakRun = window.__atlasLane5v335.streakRun(
        (snap.streak.days || []), today());
    var resume = null;
    s.journeys.forEach(function (j) { if (!resume && j.next && j.done > 0)
      resume = j; });
    if (!resume) s.journeys.forEach(function (j) {
      if (!resume && j.next) resume = j; });
    var nextDueText = s.fadingDue ? s.fadingDue + " due now" :
      s.fadingNextDue ? "next " +
        new Date(s.fadingNextDue).toLocaleDateString("en-GB") : "none due";
    return "<h3>Your learning on this device</h3>" +
      "<p class='l13-muted'>Stored only in this browser, on this device. " +
      "No account, nothing is sent anywhere, and there is no tracking. " +
      "Export keeps a file you control; reset deletes it here.</p>" +
      "<div class='l13-grid'>" +
      statHTML(s.seen, "records seen") +
      statHTML(s.journeysDone + " of " + s.journeys.length,
        "journeys complete (" + s.stopsDone + "/" + s.stopsTotal + " stops)") +
      statHTML(s.checkpointsPassed + " of " + s.checkpointsTotal,
        "checkpoints passed") +
      statHTML(s.quiz.streak + " in a row",
        "evidence questions — best " + s.quiz.best + ", " +
        s.quiz.correct + "/" + s.quiz.answered + " right") +
      statHTML(streakRun ? streakRun + "-day run" : s.discoveryDays + " days",
        "discovery days (" + s.discoveryDays + " total)") +
      statHTML(nextDueText, "fading discoveries (" + s.fadingTracked +
        " being kept fresh)") +
      statHTML(s.trailsDone + " of " + s.trailsTotal, "guided trails complete") +
      statHTML(s.savedRecords, "saved records") +
      "</div>" +
      s.journeys.map(function (j) {
        return "<div><strong>" + esc(j.title) + "</strong> " +
          "<span class='l13-muted'>" + (j.complete ?
            "✓ complete" : j.done + "/" + j.total +
            (j.next ? " — next stop " + (j.next.index + 1) : "")) +
          "</span>" + dotsHTML(j) + "</div>";
      }).join("") +
      "<div class='l13-row'>" +
      (resume && resume.next ?
        "<a class='l13-btn l13-primary' href='#/record/" +
        encodeURIComponent(resume.next.id) + "' data-l13-resume='" +
        esc(resume.slug) + ":" + esc(resume.next.id) + "'>Resume " +
        esc(resume.title) + " — stop " + (resume.next.index + 1) +
        " of " + resume.total + "</a>" :
        "<span class='l13-muted'>All journeys complete. Fading review " +
        "keeps them fresh.</span>") +
      "<button type='button' class='l13-btn' data-l13='export'>" +
      "Export my learning (JSON)</button>" +
      "<label class='l13-btn'>Import learning" +
      "<input type='file' accept='application/json,.json' hidden " +
      "data-l13-import></label>" +
      "<button type='button' class='l13-btn' data-l13='reset'>" +
      (resetArmed ? "Tap again to delete learning progress on " +
        "this device (saved records and searches are kept)" :
        "Reset learning progress") + "</button>" +
      "</div><div data-l13-msg class='l13-muted' role='status'>" +
      esc(lastMsg) + "</div>";
  }

  function renderDashboard() {
    var card = document.getElementById("lane5-learn");
    if (!card) return;
    injectStyle();
    var dash = card.querySelector(".l13-dash");
    if (!dash) {
      dash = document.createElement("section");
      dash.className = "l13-dash";
      dash.setAttribute("aria-label", "Your learning on this device");
      card.appendChild(dash);
    }
    var html = dashboardHTML();
    /* compare against cached source, not dash.innerHTML: browser
       serialization normalizes quotes, so that never matches and the
       mutation observer would re-render forever. */
    if (dash.__l13html !== html) { dash.__l13html = html;
      dash.innerHTML = html; }
  }

  var lastMsg = "";
  function setMsg(text) {
    lastMsg = text; /* survives dashboard re-renders */
    var m = document.querySelector("[data-l13-msg]");
    if (m) m.textContent = text;
    announce(text);
  }

  function exportLearning() {
    var snap = snapshot();
    var payload = { atlasLearner: 1, exported: new Date().toISOString(),
      learner: snap.learner,
      progress: { journeys: snap.journeys, streak: snap.streak,
        review: snap.review, saved: snap.saved, trails: snap.trails,
        savedRecords: snap.savedRecords } };
    var blob = new Blob([JSON.stringify(payload, null, 2)],
      { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "atlas-learning.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    setMsg("Exported. That file is yours — importing it on another " +
      "device merges it with what is already there.");
  }

  function importLearning(file) {
    if (!file) return;
    if (file.size > 524288) {
      setMsg("That file is too large to be Atlas learning — nothing changed.");
      return;
    }
    file.text().then(function (text) {
      var data = null;
      try { data = JSON.parse(text); } catch (e) { data = null; }
      var isLearner = data && data.atlasLearner === 1;
      var isLegacy = data && data.atlasProgress === 1 && data.progress;
      if (!isLearner && !isLegacy) {
        setMsg("That is not an Atlas learning file — nothing was changed.");
        return;
      }
      var snap = snapshot();
      var prog = mergeProgress(
        { journeys: snap.journeys, streak: snap.streak, review: snap.review,
          saved: snap.saved, trails: snap.trails,
          savedRecords: snap.savedRecords },
        data.progress || {});
      store(KEYS.journeys, prog.journeys);
      store(KEYS.streak, prog.streak);
      store(KEYS.review, prog.review);
      store(KEYS.savedSearches, prog.saved);
      store(KEYS.trails, prog.trails);
      store(KEYS.saved, prog.savedRecords);
      if (isLearner) saveLearner(mergeLearner(snap.learner, data.learner));
      stampJourneyCompletion(prog.journeys);
      renderDashboard();
      setMsg("Learning imported and merged — nothing you already had " +
        "was removed.");
    }, function () { setMsg("That file could not be read — nothing changed."); });
  }

  var resetArmed = false, resetTimer = null;
  function resetLearning(btn) {
    if (!resetArmed) {
      resetArmed = true;
      renderDashboard(); /* armed label is part of rendered state */
      resetTimer = setTimeout(function () {
        resetArmed = false; renderDashboard(); }, 8000);
      return;
    }
    clearTimeout(resetTimer); resetArmed = false;
    [KEYS.learner, KEYS.journeys, KEYS.streak, KEYS.review, KEYS.trails]
      .forEach(function (k) { store(k, null); });
    renderDashboard();
    setMsg("Learning progress deleted from this device. Saved records " +
      "and saved searches were kept.");
  }

  /* ----- journey checkpoints inside the best326 journeys dialog ----- */
  var coreP = null;
  function loadCore() {
    if (coreP) return coreP;
    if (window.__atlasCritic25 && window.__atlasCritic25.loadCore)
      coreP = window.__atlasCritic25.loadCore();
    else coreP = Promise.reject(new Error("core index unavailable"));
    return coreP;
  }

  function enhanceJourneysDialog() {
    var title = document.getElementById("b326-title");
    var body = document.getElementById("b326-body");
    if (!title || !body || title.textContent !== "Five-minute journeys")
      return;
    if (body.querySelector(".l13-cp-zone")) return;
    injectStyle();
    var prog = store(KEYS.journeys) || {}, l = learner();
    var zone = document.createElement("div");
    zone.className = "l13-cp-zone";
    zone.innerHTML =
      "<p class='l13-muted'>Checkpoints: one question per stop, drawn " +
      "from that record's own claims. Answering correctly completes " +
      "the stop and adds it to fading review, exactly like ticking " +
      "its box. Progress stays on this device.</p>" +
      JOURNEYS.map(function (j, ji) {
        var st = journeyState(j[0], prog, l);
        return "<div class='l13-cp'><strong>" + esc(j[1]) + "</strong> " +
          "<span class='l13-muted'>" + (st.complete ?
            "✓ journey complete" : st.done + "/" + st.total +
            " stops — resume at stop " + (st.next.index + 1)) + "</span>" +
          dotsHTML(st) +
          st.stops.map(function (s) {
            return "<div class='l13-row'><span class='l13-muted' " +
              "style='align-self:center'>Stop " + (s.index + 1) +
              (s.done ? " ✓" : "") + "</span>" +
              "<button type='button' class='l13-btn' data-l13-cp='" +
              ji + ":" + s.index + "'>" +
              (s.checkpointPassed ? "Checkpoint passed — try again" :
                "Checkpoint question") + "</button>" +
              (st.next && st.next.id === s.id && !st.complete ?
                "<a class='l13-btn l13-primary' href='#/record/" +
                encodeURIComponent(s.id) + "' data-l13-resume='" +
                esc(j[0]) + ":" + esc(s.id) + "'>Resume here</a>" : "") +
              "</div><div data-l13-cp-out='" + ji + ":" + s.index +
              "'></div>";
          }).join("") + "</div>";
      }).join("");
    body.appendChild(zone);
  }

  function openCheckpoint(ji, si, out) {
    var j = JOURNEYS[ji], stopId = j[2][si];
    var l = learner();
    l.lastStop = { journey: j[0], stopId: stopId, index: si,
      at: Date.now() };
    saveLearner(l);
    out.innerHTML = "<p class='l13-muted'>Loading this record's claims…</p>";
    loadCore().then(function (core) {
      var rec = core.byId && core.byId[stopId];
      var q = rec && checkpointQuestion(rec, ji, si);
      if (!q) {
        out.innerHTML = "<p class='l13-muted'>No honest checkpoint can " +
          "be drawn from this record's claim data, so none is asked. " +
          "Open the record and tick the stop when you have read it.</p>";
        return;
      }
      out.innerHTML = "<div class='l13-cp'><p><strong>Checkpoint — " +
        esc(rec.title) + "</strong></p><p>" + esc(q.text) + "</p>" +
        "<div class='l13-row'>" + q.options.map(function (o) {
          return "<button type='button' class='l13-btn' data-l13-answer='" +
            esc(o) + "'>" + esc(o) + "</button>"; }).join("") +
        "</div><div data-l13-verdict></div></div>";
      out.querySelectorAll("[data-l13-answer]").forEach(function (b) {
        b.addEventListener("click", function () {
          var correct = b.getAttribute("data-l13-answer") === q.answer;
          var ll = learner();
          if (!ll.checkpoints[j[0]]) ll.checkpoints[j[0]] = {};
          var e = ll.checkpoints[j[0]][stopId] ||
            { passed: false, attempts: 0, at: 0 };
          e.attempts++; e.at = Date.now();
          if (correct) e.passed = true;
          ll.checkpoints[j[0]][stopId] = e;
          saveLearner(ll);
          var verdict = out.querySelector("[data-l13-verdict]");
          if (correct) {
            completeStop(stopId);
            var cb = document.querySelector(
              "[data-b326-stop='" + stopId + "']");
            if (cb) cb.checked = true;
            verdict.innerHTML = "<p>✓ Correct. " + esc(q.why) +
              "</p><p class='l13-muted'>Stop complete — it returns in " +
              "fading review tomorrow. <a href='#/record/" +
              encodeURIComponent(stopId) + "'>Open the record</a></p>";
            renderDashboard();
          } else {
            verdict.innerHTML = "<p>Not quite. " + esc(q.why) +
              "</p><p class='l13-muted'>No penalty and no streak lost — " +
              "open the record, then try again. " +
              "<a href='#/record/" + encodeURIComponent(stopId) +
              "'>Open the record</a></p>";
          }
          out.querySelectorAll("[data-l13-answer]").forEach(function (x) {
            x.disabled = true; });
        });
      });
    }, function () {
      out.innerHTML = "<p class='l13-muted'>The record index could not " +
        "be loaded, so no checkpoint is asked rather than guessing.</p>";
    });
  }

  /* ----- wiring ----- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(
      "[data-l13],[data-l13-cp],[data-l13-dot],[data-l13-resume]");
    if (!t) return;
    if (t.hasAttribute("data-l13-cp")) {
      var p = t.getAttribute("data-l13-cp").split(":");
      var out = document.querySelector(
        "[data-l13-cp-out='" + t.getAttribute("data-l13-cp") + "']");
      if (out) openCheckpoint(+p[0], +p[1], out);
    } else if (t.hasAttribute("data-l13-dot")) {
      var d = t.getAttribute("data-l13-dot").split(":");
      var slug = d[0], stopId = d[1], idx = -1;
      JOURNEYS.forEach(function (j) {
        if (j[0] === slug) idx = j[2].indexOf(stopId); });
      var ll = learner();
      ll.lastStop = { journey: slug, stopId: stopId, index: idx,
        at: Date.now() };
      saveLearner(ll);
      location.hash = "#/record/" + encodeURIComponent(stopId);
    } else if (t.hasAttribute("data-l13-resume")) {
      var r = t.getAttribute("data-l13-resume").split(":");
      var l2 = learner(), ridx = -1;
      JOURNEYS.forEach(function (j) {
        if (j[0] === r[0]) ridx = j[2].indexOf(r[1]); });
      l2.lastStop = { journey: r[0], stopId: r[1], index: ridx,
        at: Date.now() };
      saveLearner(l2); /* link itself navigates */
    } else if (t.getAttribute("data-l13") === "export") exportLearning();
    else if (t.getAttribute("data-l13") === "reset") resetLearning(t);
  });
  document.addEventListener("change", function (e) {
    if (e.target.matches && e.target.matches("[data-l13-import]")) {
      importLearning(e.target.files && e.target.files[0]);
      e.target.value = "";
    }
    /* manual stop tick: keep completion stamps + dashboard honest */
    if (e.target.matches && e.target.matches("[data-b326-stop]")) {
      setTimeout(function () {
        stampJourneyCompletion(store(KEYS.journeys) || {});
        renderDashboard();
      }, 30);
    }
  });
  window.addEventListener("hashchange", function () {
    noteSeen(); renderDashboard();
  });

  function init() {
    noteSeen();
    stampJourneyCompletion(store(KEYS.journeys) || {});
    renderDashboard();
    enhanceJourneysDialog();
    var scheduled = false;
    var mo = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(function () {
        scheduled = false;
        renderDashboard(); enhanceJourneysDialog();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
