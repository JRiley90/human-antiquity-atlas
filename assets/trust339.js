/* Atlas v339 lane6 — Cite this record / Rights & licences / Trust.
   Lazy asset: loaded by the inline stub on first record open or first
   Cite/Rights/Trust tap, never at boot (protects boot gzip).
   Honesty rules baked in: no invented contact address, no peer-review
   claim, source-opened status stated per collection, licence counts
   computed from the v338 package with denominators kept separate. */
(function () {
  "use strict";
  if (window.__atlasTrust339) return;

  var BUILD = window.__ATLAS_BUILD_ID || "build not stated";
  var LABELS = { ESTABLISHED: "Established", STRONGLY_SUPPORTED: "Strongly supported",
    PROVISIONAL: "Provisional", DISPUTED: "Disputed", HYPOTHESIS: "Hypothesis",
    UNKNOWN: "Unknown", RETRACTED: "Retracted", SUPERSEDED: "Superseded" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function gradeLabel(g) {
    if (!g) return "";
    var map = window.CLASS_LABEL || LABELS;
    return map[g] || LABELS[g] || String(g).replace(/_/g, " ").toLowerCase()
      .replace(/^./, function (c) { return c.toUpperCase(); });
  }
  function dataPack() {
    var el = document.getElementById("foot-pack");
    var m = el && /Data pack v([\d.]+)/.exec(el.textContent || "");
    return m ? m[1] : "";
  }
  function recordIdFromHash() {
    var m = /^#\/record\/([^?&#]+)/.exec(location.hash || "");
    return m ? decodeURIComponent(m[1]) : "";
  }
  function todayGB() {
    try {
      return new Date().toLocaleDateString("en-GB",
        { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return new Date().toISOString().slice(0, 10); }
  }

  /* Record facts from the live page/data only. Main-collection records
     resolve via window.byId; newly-added overlay records resolve from
     their dialog (title + grade pill). Nothing is invented: a missing
     grade is stated as not shown, never guessed. */
  function recordInfo() {
    var id = recordIdFromHash();
    var r = (window.byId && id) ? window.byId[id] : null;
    var detail = document.getElementById("view-detail");
    var dlg = document.getElementById("v330-dialog");
    var info = { id: id, title: "", grade: "", cautious: "", claims: null };
    if (r) {
      info.title = r.title || "";
      info.grade = gradeLabel(r.grade || r.summary_classification);
      info.cautious = gradeLabel(r.summary_classification);
      info.claims = (r.claims || []).length || null;
    }
    if (!info.title && detail && !detail.hidden) {
      var h = detail.querySelector(".detail-head h2, h2");
      if (h) info.title = h.textContent.trim();
    }
    if (dlg && dlg.open) {
      var dh = dlg.querySelector("h2, h3");
      if (dh && !info.title) info.title = dh.textContent.trim();
      if (!info.grade) {
        var pill = dlg.querySelector(".v330-grade, [class*='grade']");
        var txt = pill ? pill.textContent.trim() : "";
        var m = /(Established|Strongly supported|Provisional|Disputed|Hypothesis|Unknown|Retracted|Superseded)/i
          .exec(txt || (dlg.textContent || ""));
        if (m) info.grade = m[1].replace(/^./, function (c) { return c.toUpperCase(); });
      }
    }
    if (!info.grade && detail && !detail.hidden) {
      var gp = detail.querySelector(".grade-pair");
      var gm = gp && /Record grade:\s*([A-Za-z ]+?)(?:\s{2,}|Most cautious|$)/.exec(gp.textContent || "");
      if (gm) info.grade = gm[1].trim();
    }
    return info;
  }

  function citeText(info) {
    info = info || recordInfo();
    var pack = dataPack();
    var url = location.origin + location.pathname +
      (info.id ? "#/record/" + encodeURIComponent(info.id) : location.hash);
    var lines = [];
    lines.push("J. Riley, \u201C" + (info.title || "Untitled record") +
      ".\u201D The Ancient History Cyclopedia Atlas, build " + BUILD +
      (pack ? " (data pack v" + pack + ")" : "") + ".");
    var bits = [];
    if (info.id) bits.push("Record " + info.id);
    bits.push("Record grade: " + (info.grade || "not shown in the record dialog"));
    if (info.cautious && info.cautious !== info.grade)
      bits.push("most cautious primary-evidence claim: " + info.cautious);
    if (info.claims) bits.push(info.claims + " classified claims");
    lines.push(bits.join(" \u00B7 ") + ".");
    lines.push(url + " (accessed " + todayGB() + ").");
    lines.push("AI-assisted, not peer-reviewed: grades are the Atlas's own " +
      "classifications \u2014 cite the underlying sources named in the record " +
      "for any claim you rely on.");
    return lines.join("\n");
  }

  function copyText(text, statusEl) {
    function done() { if (statusEl) statusEl.textContent = "Copied."; }
    function fail() {
      if (statusEl) statusEl.textContent =
        "Copy did not work here \u2014 select the text and copy it manually.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? done() : fail(); }
      catch (e) { fail(); }
      document.body.removeChild(ta);
    }
  }

  /* ---------- Cite panel inside the record dialog/detail ---------- */
  function citePanelHtml() {
    return '<h3>Cite this record</h3>' +
      '<p class="trust339-status">Copyable citation \u2014 author, ' +
      'build, record grade, link and accessed date included.</p>' +
      '<textarea class="trust339-cite-text" readonly rows="5" ' +
      'aria-label="Citation for this record"></textarea>' +
      '<div class="trust339-row">' +
      '<button type="button" class="trust339-btn trust339-btn-primary" ' +
      'data-trust339-copy>Copy citation</button>' +
      '<button type="button" class="trust339-btn" data-trust339-open="rights">' +
      'Rights &amp; licences</button>' +
      '<button type="button" class="trust339-btn" data-trust339-open="trust">' +
      'How grades &amp; trust work</button></div>' +
      '<p class="trust339-status" role="status" aria-live="polite"></p>';
  }
  function refreshPanel(panel) {
    var info = recordInfo();
    panel.setAttribute("data-trust339-for", info.id || info.title || "");
    var ta = panel.querySelector(".trust339-cite-text");
    if (ta) ta.value = citeText(info);
  }
  function ensurePanel(host, anchor) {
    if (!host) return;
    var panel = host.querySelector(":scope > .trust339-panel") ||
      host.querySelector(".trust339-panel");
    if (!panel) {
      panel = document.createElement("section");
      panel.className = "trust339-panel";
      panel.setAttribute("aria-label", "Cite this record");
      panel.innerHTML = citePanelHtml();
      if (anchor && anchor.parentNode === host) anchor.after(panel);
      else if (anchor && anchor.parentNode) anchor.after(panel);
      else host.appendChild(panel);
    }
    refreshPanel(panel);
  }
  function insertCitePanels() {
    var detail = document.getElementById("view-detail");
    if (detail && !detail.hidden && detail.querySelector(".detail-actions")) {
      ensurePanel(detail, detail.querySelector(".detail-actions"));
    }
    var dlg = document.getElementById("v330-dialog");
    if (dlg && dlg.open) {
      var body = dlg.querySelector(".v330-body") || dlg;
      ensurePanel(body, body.querySelector("h2, h3"));
    }
  }

  /* ---------- Rights & Trust dialog ---------- */
  var RIGHTS_HTML =
    '<h4>Image licences \u2014 counted, denominators kept separate</h4>' +
    '<p>Counts below were computed from the v338 package (build ' + esc(BUILD) +
    ' is what you are reading; recount on every build). Unlike totals are ' +
    'never merged into one headline number.</p>' +
    '<table class="trust339-table"><thead><tr><th scope="col">Main collection: ' +
    'counted record media</th><th scope="col">Count</th></tr></thead><tbody>' +
    '<tr><td>Shown \u2014 core media 1,235 + record photographs 350</td><td>1,585</td></tr>' +
    '<tr><td>Suppressed, licence/source not yet proven (honest plate shown instead): ' +
    '12 core + 56 record photographs with no licence recorded</td><td>68</td></tr>' +
    '<tr><td>Withheld (Madjedbebe)</td><td>1</td></tr>' +
    '<tr><td>Non-commercial licence, not displayed here (Singa cranium)</td><td>1</td></tr>' +
    '<tr><td><strong>Total counted record media</strong></td><td><strong>1,655</strong></td></tr>' +
    '</tbody></table>' +
    '<p class="trust339-note">Honest discrepancy, stated plainly: the footer and ' +
    'data manifest still say \u201C1,641 shown + 12 suppressed\u201D. That counts the 56 ' +
    'empty-licence record photographs before they were suppressed at display. ' +
    'What a reader actually sees is 1,585 shown and 68 suppressed, as above; ' +
    'the footer wording is owed the same correction.</p>' +
    '<table class="trust339-table"><thead><tr><th scope="col">Licence family of ' +
    'shown main-collection images</th><th scope="col">Core media</th>' +
    '<th scope="col">Record photos</th></tr></thead><tbody>' +
    '<tr><td>Public domain / CC0</td><td>412</td><td>119</td></tr>' +
    '<tr><td>No known copyright restrictions (not public domain, not CC0)</td><td>0</td><td>1</td></tr>' +
    '<tr><td>CC BY (attribution)</td><td>213</td><td>49</td></tr>' +
    '<tr><td>CC BY-SA (attribution, share-alike)</td><td>609</td><td>181</td></tr>' +
    '<tr><td>GODL-India</td><td>1</td><td>0</td></tr>' +
    '<tr><td><strong>Shown total</strong></td><td><strong>1,235</strong></td>' +
    '<td><strong>350</strong></td></tr></tbody></table>' +
    '<ul>' +
    '<li><strong>Separate denominators, not added in:</strong> 20 non-commercial ' +
    'tablet photographs are not displayed here either (of 36 photographed tablet ' +
    'rows; 16 lawful tablet photographs are shown). Texts-wing photographs are ' +
    'counted separately (160). The 95 newly added records carry 53 exact images ' +
    'and 42 honest plates per the v338 build record; their licence breakdown has ' +
    'not yet been reconciled into this table, so the credit and licence beside ' +
    'each image govern.</li>' +
    '<li><strong>Non-commercial (NC) and No-Derivatives (ND) material is not ' +
    'displayed in this package.</strong> Where such an image exists, an honest ' +
    'plate links to its source page instead. No ND-licence image is in the shown ' +
    'counts above. If you find NC or ND material displayed, that is an error \u2014 ' +
    'please report it (below).</li>' +
    '<li>Share-alike (CC BY-SA) photographs form a layer that can be switched ' +
    'off from the Explore controls.</li>' +
    '<li>Map coastlines and rivers: Natural Earth (public domain). Timeline ' +
    'periods: PeriodO (CC0). Ancient texts: Perseus, CDLI/ORACC/ePSD2 and the ' +
    'translations named in the reader.</li>' +
    '<li>One generic picture credit remains \u2014 the Shanidar photograph, whose ' +
    'source names no author; every other incomplete credit is labelled ' +
    'incomplete beside its image.</li></ul>' +
    '<h4>Reusing Atlas text and data</h4>' +
    '<p><strong>The dataset licence is not yet set by the owner.</strong> This page ' +
    'grants no reuse licence over the Atlas text, grades or dataset, and the ' +
    'export button does not change that. Individual images keep their own ' +
    'licences, shown beside each image \u2014 those terms, not this page, govern ' +
    'image reuse. Until a dataset licence is published here, treat reuse beyond ' +
    'ordinary quotation with citation as not yet permitted.</p>' +
    '<h4>Takedown and corrections \u2014 contact route</h4>' +
    '<p class="trust339-note"><strong>No public contact inbox is published yet.</strong> ' +
    'That is a gap, stated plainly rather than papered over with an invented ' +
    'address. The in-app corrections ledger and report composer (below) record ' +
    'errors inside the Atlas, but nothing typed there is sent anywhere. ' +
    'Publishing a real contact route is owed before this Atlas is promoted ' +
    'publicly; until then, rights holders and readers can prepare the notice ' +
    'below so it can be sent the moment a route exists.</p>' +
    '<div class="trust339-template" id="trust339-takedown">Subject: Atlas rights / correction notice\n' +
    'Record or page URL: \nImage or claim concerned: \n' +
    'Your basis (rights holder / source showing the error): \n' +
    'Requested action (remove, re-credit, correct): \n' +
    'Evidence link (licence page, DOI or source): </div>' +
    '<div class="trust339-row"><button type="button" class="trust339-btn" ' +
    'data-trust339-copy-template>Copy this notice template</button>' +
    '<button type="button" class="trust339-btn" data-trust339-corrections>' +
    'Open corrections ledger &amp; report composer</button></div>' +
    '<p class="trust339-status" role="status" aria-live="polite"></p>';

  var TRUST_HTML =
    '<h4>How the grades work</h4>' +
    '<p>Every claim carries one of eight evidence classifications. Nothing is ' +
    'promoted to historical fact because an AI says so.</p><ul>' +
    '<li><strong>Established</strong> \u2014 directly observed in physical or textual ' +
    'evidence, against at least two counted (non-background) sources. A single ' +
    'counted source caps a claim at Strongly supported. Independence between ' +
    'counted sources is not assessed, so two is a floor, not independence.</li>' +
    '<li><strong>Strongly supported</strong> \u2014 backed by counted sources beyond a ' +
    'single background reference, short of direct observation of every element.</li>' +
    '<li><strong>Provisional</strong> \u2014 published and plausible, resting on limited ' +
    'data, a single study, or methods still being tested.</li>' +
    '<li><strong>Disputed</strong> \u2014 qualified researchers actively disagree; ' +
    'competing positions sit side by side, none promoted over the others.</li>' +
    '<li><strong>Hypothesis</strong> \u2014 consistent with some evidence, not yet ' +
    'tested or confirmed.</li>' +
    '<li><strong>Unknown</strong> \u2014 the evidence held does not settle it; recorded ' +
    'as open, never filled in with a plausible story.</li>' +
    '<li><strong>Retracted</strong> \u2014 formally withdrawn; preserved in quarantine, ' +
    'labelled, so the correction stays part of the record.</li>' +
    '<li><strong>Superseded</strong> \u2014 replaced by later, better-supported work; ' +
    'kept visible so the history can be traced.</li></ul>' +
    '<p>Each record shows two figures, never merged: the <strong>record grade</strong> ' +
    '(the record as a whole) and the <strong>most cautious primary-evidence ' +
    'claim</strong>, so one fragile claim cannot hide behind a confident headline. ' +
    'Background references are labelled, listed last, and never counted for any ' +
    'grade; background-only claims are quarantined with their confidence grade ' +
    'withdrawn.</p>' +
    '<h4>Source-opened rule \u2014 stated exactly</h4>' +
    '<p>For the <strong>main collection</strong>, claims were checked against cited ' +
    'sources, but whether each source was opened is <strong>not recorded</strong> \u2014 so ' +
    'no \u201Copened and verified\u201D claim is made for it. The <strong>newly added ' +
    'records</strong> were built source-opened: each claim was written from a source ' +
    'opened in that work, with a pinpoint. A source being peer-reviewed or ' +
    'institutional is a publisher label only; it does not mean the Atlas was ' +
    'peer-reviewed.</p>' +
    '<h4>AI-assisted \u2014 honest disclosure</h4>' +
    '<p>Research, grading and checking in this Atlas are <strong>AI-assisted inside ' +
    'this project</strong> (architecture and research operations included). Review ' +
    'status: <strong>AI-audited, not peer-reviewed. No independent scholar has ' +
    'refereed this collection</strong>, and no credentials are claimed for it. ' +
    'Screenshot and interface audits check that screens follow the Atlas\u2019s own ' +
    'labelling rules and that totals reconcile; they do not validate claim ' +
    'grades. If independent review ever happens, who reviewed what, and when, ' +
    'will be listed here. Scripts classified as undeciphered stay locked: no ' +
    'translation is offered or generated.</p>' +
    '<h4>Corrections</h4>' +
    '<p>Corrections are append-only, old to new, in the academic layer; a wrong ' +
    'correction is corrected by a new entry, never edited away. Retracted and ' +
    'superseded material stays visible for the same reason.</p>' +
    '<div class="trust339-row"><button type="button" class="trust339-btn" ' +
    'data-trust339-corrections>Open corrections ledger</button>' +
    '<button type="button" class="trust339-btn" data-trust339-charter>' +
    'Evidence Charter &amp; Gates</button></div>' +
    '<p class="trust339-status" role="status" aria-live="polite"></p>';

  var dialog = null, lastFocus = null;
  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "trust339-dialog";
    dialog.id = "trust339-dialog";
    dialog.setAttribute("aria-label", "Cite, rights and trust");
    dialog.innerHTML =
      '<div class="trust339-dialog-body">' +
      '<button type="button" class="trust339-close" data-trust339-close>Close \u2715</button>' +
      '<h3>Cite, rights &amp; trust</h3>' +
      '<p>The Ancient History Cyclopedia Atlas \u00B7 build ' + esc(BUILD) +
      ' \u00B7 AI-assisted, not peer-reviewed.</p>' +
      '<div class="trust339-tabs" role="tablist" aria-label="Cite, rights and trust">' +
      '<button type="button" role="tab" class="trust339-tab" data-trust339-tab="cite" aria-selected="true">Cite this record</button>' +
      '<button type="button" role="tab" class="trust339-tab" data-trust339-tab="rights" aria-selected="false">Rights &amp; licences</button>' +
      '<button type="button" role="tab" class="trust339-tab" data-trust339-tab="trust" aria-selected="false">Trust &amp; corrections</button>' +
      '</div>' +
      '<section data-trust339-pane="cite"><div class="trust339-panel">' +
      citePanelHtml() + '</div></section>' +
      '<section data-trust339-pane="rights" hidden>' + RIGHTS_HTML + '</section>' +
      '<section data-trust339-pane="trust" hidden>' + TRUST_HTML + '</section>' +
      '</div>';
    document.body.appendChild(dialog);
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    });
    return dialog;
  }
  function selectTab(name) {
    var d = ensureDialog();
    d.querySelectorAll("[data-trust339-tab]").forEach(function (t) {
      t.setAttribute("aria-selected", t.getAttribute("data-trust339-tab") === name ? "true" : "false");
    });
    d.querySelectorAll("[data-trust339-pane]").forEach(function (p) {
      p.hidden = p.getAttribute("data-trust339-pane") !== name;
    });
    if (name === "cite") {
      var panel = d.querySelector("[data-trust339-pane='cite'] .trust339-panel");
      if (panel) refreshPanel(panel);
    }
  }
  function open(name) {
    var d = ensureDialog();
    lastFocus = document.activeElement;
    selectTab(name || "cite");
    if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
    var sel = d.querySelector("[data-trust339-tab][aria-selected='true']");
    if (sel) sel.focus();
  }

  function openCorrections(statusEl) {
    var btn = document.querySelector('[data-academic="corrections"]');
    if (btn) { if (dialog && dialog.open) dialog.close(); btn.click(); }
    else if (statusEl) statusEl.textContent =
      "The corrections ledger lives in the academic layer (Evidence Explorer " +
      "\u2192 Corrections); its button was not found on this screen.";
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var openBtn = t.closest("[data-trust339-open]");
    if (openBtn) { open(openBtn.getAttribute("data-trust339-open")); return; }
    var tab = t.closest("[data-trust339-tab]");
    if (tab) { selectTab(tab.getAttribute("data-trust339-tab")); return; }
    if (t.closest("[data-trust339-close]")) { if (dialog) dialog.close(); return; }
    var copyBtn = t.closest("[data-trust339-copy]");
    if (copyBtn) {
      var panel = copyBtn.closest(".trust339-panel");
      var ta = panel && panel.querySelector(".trust339-cite-text");
      if (ta) { refreshPanel(panel); copyText(ta.value,
        panel.querySelector(".trust339-status")); }
      return;
    }
    if (t.closest("[data-trust339-copy-template]")) {
      var tpl = document.getElementById("trust339-takedown");
      var pane = t.closest("[data-trust339-pane]");
      if (tpl) copyText(tpl.textContent, pane && pane.querySelector(".trust339-status"));
      return;
    }
    if (t.closest("[data-trust339-corrections]")) {
      var p2 = t.closest("[data-trust339-pane]");
      openCorrections(p2 && p2.querySelector(".trust339-status"));
      return;
    }
    if (t.closest("[data-trust339-charter]")) {
      if (dialog && dialog.open) dialog.close();
      var ch = document.getElementById("charter-open") ||
        document.querySelector('[data-more="charter"]');
      if (ch) ch.click();
      return;
    }
  });

  /* The pre-existing Cite button copies text that calls sources "opened"
     where opening is not recorded, and omits author/build/URL/date.
     Intercept it (capture) so only the honest citation is ever copied. */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("#d-cite");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    insertCitePanels();
    var panel = document.querySelector("#view-detail .trust339-panel");
    if (panel) {
      refreshPanel(panel);
      panel.scrollIntoView({ block: "nearest" });
      copyText(panel.querySelector(".trust339-cite-text").value,
        panel.querySelector(".trust339-status"));
    } else open("cite");
  }, true);

  /* Fix the stale charter licence line at display layer: NC material is
     not shown (footer/manifest/NC-SUPPRESSED all say so); the charter
     still claims it is "shown only for non-commercial research use". */
  function fixCharterNcLine() {
    document.querySelectorAll("#charter dd").forEach(function (dd) {
      if (/Shown only for non-commercial research use/.test(dd.textContent || "")) {
        dd.textContent = "Not displayed in this package. Where such an image " +
          "exists, an honest plate links to its source page instead. " +
          "No-Derivatives (ND) material is likewise not displayed.";
      }
    });
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return; scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false; insertCitePanels(); fixCharterNcLine();
    });
  }
  /* Subtree watch, coalesced per frame: the overlay dialog opens via
     history.replaceState (no hashchange) and the detail view re-renders
     its innerHTML per record, so childList-only watching misses both.
     insertCitePanels is idempotent, so our own insertion settles. */
  if (window.MutationObserver) {
    new MutationObserver(schedule)
      .observe(document.body, { childList: true, subtree: true });
  }
  window.addEventListener("hashchange", schedule);
  schedule();

  window.__atlasTrust339 = { open: open, citeText: citeText,
    recordInfo: recordInfo, build: BUILD };
})();
