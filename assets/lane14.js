/* Atlas v339 Lane 14 — Close-Looking + Boards / Notes / Share.
   Additive, deferred, boot-safe: no fetch at boot, no record data read,
   DOM injection only when a record page / inspector / reading list is
   actually on screen. All user data stays on this device
   (localStorage keys atlas-boards-v1, atlas-notes-v1); nothing is sent
   anywhere. Prompts below are original to this lane. No blue anywhere:
   warm paper/bronze variables only, with warm fallbacks. Every control
   is at least 44px tall; layouts wrap at 390px. */
(function () {
  "use strict";
  if (window.__atlasLane14) return;

  var BOARDS_KEY = "atlas-boards-v1";
  var NOTES_KEY = "atlas-notes-v1";
  var MAX_BOARDS = 50, MAX_ITEMS = 500, MAX_NAME = 80, MAX_NOTE = 5000;

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function clean(s, max) {
    return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, max || 300);
  }
  function uid() {
    return "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function toast(msg) {
    var t = document.getElementById("toast");
    if (t) {
      t.textContent = msg; t.hidden = false;
      clearTimeout(toast._h);
      toast._h = setTimeout(function () { t.hidden = true; }, 3400);
    }
  }
  function storeGet(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) {
      toast("This device could not save that — storage may be full or blocked.");
      return false;
    }
  }

  /* ---------- boards data (pure, validated) ---------- */
  function validItem(it) {
    if (!it || typeof it !== "object") return null;
    var type = it.type === "photo" ? "photo" : "record";
    var recordId = clean(it.recordId, 160);
    if (!recordId) return null;
    return {
      type: type,
      recordId: recordId,
      mediaId: type === "photo" ? clean(it.mediaId, 200) : "",
      title: clean(it.title, 300) || recordId,
      caption: clean(it.caption, 500),
      credit: clean(it.credit, 500),
      added: typeof it.added === "number" ? it.added : Date.now()
    };
  }
  function validBoards(raw) {
    var out = [];
    if (!raw || !Array.isArray(raw.boards)) return { boards: out };
    raw.boards.slice(0, MAX_BOARDS).forEach(function (b) {
      if (!b || typeof b !== "object") return;
      var items = [];
      (Array.isArray(b.items) ? b.items : []).slice(0, MAX_ITEMS).forEach(function (it) {
        var v = validItem(it); if (v) items.push(v);
      });
      out.push({
        id: clean(b.id, 40) || uid(),
        name: clean(b.name, MAX_NAME) || "Untitled board",
        created: typeof b.created === "number" ? b.created : Date.now(),
        items: items
      });
    });
    return { boards: out };
  }
  function loadBoards() { return validBoards(storeGet(BOARDS_KEY, { boards: [] })); }
  function saveBoards(data) { return storeSet(BOARDS_KEY, validBoards(data)); }
  function itemKey(it) { return it.type + ":" + it.recordId + ":" + (it.mediaId || ""); }
  function addToBoard(data, boardId, item) {
    var v = validItem(item);
    if (!v) return { ok: false, reason: "Nothing recognisable to add." };
    for (var i = 0; i < data.boards.length; i++) {
      if (data.boards[i].id !== boardId) continue;
      var b = data.boards[i];
      if (b.items.some(function (x) { return itemKey(x) === itemKey(v); }))
        return { ok: false, reason: "Already on “" + b.name + "”.", board: b };
      if (b.items.length >= MAX_ITEMS)
        return { ok: false, reason: "“" + b.name + "” is full (" + MAX_ITEMS + " items)." };
      b.items.push(v);
      return { ok: true, board: b };
    }
    return { ok: false, reason: "That board no longer exists." };
  }
  function moveItem(board, index, delta) {
    var j = index + delta;
    if (index < 0 || index >= board.items.length || j < 0 || j >= board.items.length) return false;
    var tmp = board.items[index];
    board.items[index] = board.items[j];
    board.items[j] = tmp;
    return true;
  }

  /* ---------- notes data ---------- */
  function validNotes(raw) {
    var out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    Object.keys(raw).slice(0, 2000).forEach(function (k) {
      var n = raw[k];
      if (!n || typeof n !== "object") return;
      var text = String(n.text == null ? "" : n.text).slice(0, MAX_NOTE);
      var key = clean(k, 160);
      if (key && text.trim()) out[key] = {
        text: text,
        title: clean(n.title, 300),
        updated: typeof n.updated === "number" ? n.updated : Date.now()
      };
    });
    return out;
  }
  function loadNotes() { return validNotes(storeGet(NOTES_KEY, {})); }
  function saveNote(recordId, title, text) {
    var notes = loadNotes();
    var t = String(text == null ? "" : text).slice(0, MAX_NOTE);
    if (t.trim()) notes[recordId] = { text: t, title: clean(title, 300), updated: Date.now() };
    else delete notes[recordId];
    return storeSet(NOTES_KEY, notes);
  }

  /* ---------- where am I? ---------- */
  function currentRecord() {
    var m = (location.hash || "").match(/^#\/record\/([^?&#]+)/);
    if (!m) return null;
    var id;
    try { id = decodeURIComponent(m[1]); } catch (e) { id = m[1]; }
    var h = document.querySelector("#view-detail .detail-head h1, #view-detail h1");
    return { id: id, title: h ? clean(h.textContent, 300) : id };
  }
  function recordUrl(id) {
    /* In an iframe (e.g. an embedded preview) location is still this
       page's own URL, so the link we share opens this Atlas at this
       record. We never try to read a parent frame's URL. */
    return location.origin + location.pathname + "#/record/" + encodeURIComponent(id);
  }
  function photoContext() {
    /* Read the inspector's own plaque: caption + credit come from what
       the Atlas already shows, never invented here. */
    var lb = document.getElementById("lightbox");
    var plaque = lb && lb.querySelector("#lb-plaque");
    var st = null;
    try {
      if (window.__ATLAS_INSPECTOR__ && window.__ATLAS_INSPECTOR__.state)
        st = window.__ATLAS_INSPECTOR__.state();
    } catch (e) { st = null; }
    var title = "", credit = "", licence = "", caption = "";
    if (plaque) {
      var h3 = plaque.querySelector("h3");
      if (h3) title = clean(h3.textContent, 300);
      var cap = plaque.querySelector("[data-r63-plate-caption], .lb-row");
      if (cap) caption = clean(cap.textContent, 500);
      plaque.querySelectorAll(".lb-fields > div").forEach(function (row) {
        var dt = row.querySelector("dt"), dd = row.querySelector("dd");
        if (!dt || !dd) return;
        var k = clean(dt.textContent, 40).toLowerCase();
        if (k === "credit") credit = clean(dd.textContent, 500);
        if (k === "licence" || k === "license") licence = clean(dd.textContent, 200);
      });
      if (!credit) {
        var c = plaque.querySelector(".lb-credit");
        if (c) credit = clean(c.textContent, 500);
      }
    }
    var rec = currentRecord();
    return {
      hasPhoto: !!(lb && !lb.hidden && st && st.open),
      recordId: (st && st.recordId) || (rec && rec.id) || "",
      mediaId: (st && st.mediaId) || "",
      title: title || (rec && rec.title) || "",
      caption: caption,
      credit: credit,
      licence: licence
    };
  }

  /* ---------- share ---------- */
  function sharePayload(id, title) {
    var t = clean(title, 300) || id;
    return {
      title: t + " — The Antiquity Compendium: The Old World Vault (Omnia Antiqua)",
      text: t + " — in The Antiquity Compendium: The Old World Vault (Omnia Antiqua)",
      url: recordUrl(id)
    };
  }
  function copyTextFallback(text, doneMsg) {
    function manual() {
      openDialog("Copy this link",
        '<p class="l14-p">Copying was blocked here, so the link is ready to copy by hand:</p>' +
        '<input class="l14-input" id="l14-copy-field" readonly value="' + esc(text) + '" aria-label="Link to copy">',
        function (box) {
          var f = box.querySelector("#l14-copy-field");
          if (f) { f.focus(); f.select(); }
        });
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(doneMsg); }, manual);
    } else manual();
  }
  function shareRecord(id, title) {
    if (!id) { toast("Open a record first, then share it."); return; }
    var p = sharePayload(id, title);
    var canShare = false;
    try { canShare = !!(navigator.share && (!navigator.canShare || navigator.canShare(p))); }
    catch (e) { canShare = false; }
    if (canShare) {
      navigator.share(p).catch(function (err) {
        /* User closing the share sheet is not an error to report. */
        if (err && err.name === "AbortError") return;
        copyTextFallback(p.title + "\n" + p.url, "Link copied — " + clean(title, 80));
      });
    } else {
      copyTextFallback(p.title + "\n" + p.url, "Link copied — " + clean(title, 80));
    }
  }

  /* ---------- styles (injected once, warm only, no blue) ---------- */
  var CSS = [
    ".l14-btn{min-height:44px;padding:9px 15px;border-radius:999px;cursor:pointer;",
    "border:1px solid var(--bronze-dim,#8a6d3f);background:var(--panel2,#2a2118);",
    "color:var(--ink,#f3ead8);font:inherit;font-weight:700;font-size:.92rem}",
    ".l14-btn:hover{border-color:var(--bronze,#c9a45c)}",
    ".l14-btn[aria-pressed=\"true\"]{background:var(--bronze,#c9a45c);color:#211809}",
    ".l14-btn:disabled{opacity:.45;cursor:default}",
    ".detail-actions-strip{flex-wrap:wrap}.lb-tools{flex-wrap:wrap}",
    ".l14-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}",
    ".l14-note{margin:14px 0;padding:14px;border:1px solid var(--line,#5a4a33);",
    "border-radius:14px;background:var(--panel,#1d1712)}",
    ".l14-note label{display:block;font-weight:700;margin-bottom:6px}",
    ".l14-note textarea,.l14-input,.l14-select{width:100%;min-height:44px;padding:10px 12px;",
    "border-radius:10px;border:1px solid var(--line2,#8a6d3f);background:var(--bg2,#14100c);",
    "color:var(--ink,#f3ead8);font:inherit;box-sizing:border-box}",
    ".l14-note textarea{min-height:88px;resize:vertical}",
    ".l14-small{font-size:.85rem;color:var(--ink2,#cbbfa5)}",
    ".l14-p{margin:8px 0;line-height:1.55}",
    ".l14-overlay{position:fixed;inset:0;z-index:400;background:rgba(12,9,6,.72);",
    "display:flex;align-items:flex-end;justify-content:center;padding:0}",
    "@media(min-width:700px){.l14-overlay{align-items:center;padding:20px}}",
    ".l14-sheet{background:var(--panel,#1d1712);color:var(--ink,#f3ead8);width:100%;",
    "max-width:640px;max-height:92dvh;overflow:auto;border:1px solid var(--line2,#8a6d3f);",
    "border-radius:18px 18px 0 0;padding:18px;box-sizing:border-box}",
    "@media(min-width:700px){.l14-sheet{border-radius:18px}}",
    ".l14-sheet h3{margin:0 0 4px;font-family:var(--serif,Georgia,serif);font-size:1.3rem}",
    ".l14-head{display:flex;gap:10px;align-items:flex-start;justify-content:space-between}",
    ".l14-creditbar{position:sticky;top:-18px;margin:10px -18px;padding:10px 18px;",
    "background:var(--panel2,#2a2118);border-top:1px solid var(--line,#5a4a33);",
    "border-bottom:1px solid var(--line,#5a4a33);font-size:.88rem;line-height:1.45}",
    ".l14-step-kicker{letter-spacing:.12em;text-transform:uppercase;font-size:.75rem;",
    "font-weight:700;color:var(--bronze,#c9a45c);margin:14px 0 4px}",
    ".l14-prompt{font-family:var(--serif,Georgia,serif);font-size:1.12rem;line-height:1.5;margin:6px 0}",
    ".l14-dots{display:flex;gap:6px;margin:12px 0}",
    ".l14-dot{width:26px;height:6px;border-radius:3px;background:var(--line,#5a4a33)}",
    ".l14-dot.on{background:var(--bronze,#c9a45c)}",
    ".l14-board{border:1px solid var(--line,#5a4a33);border-radius:14px;padding:12px;margin:12px 0}",
    ".l14-item{display:flex;gap:8px;align-items:center;padding:8px 0;",
    "border-top:1px solid var(--line,#5a4a33);flex-wrap:wrap}",
    ".l14-item-main{flex:1 1 180px;min-width:0}",
    ".l14-item-title{font-weight:700;overflow-wrap:anywhere}",
    ".l14-iconbtn{min-width:44px;min-height:44px;padding:8px 10px}",
    ".l14-inlb{position:absolute;left:0;right:0;bottom:0;z-index:60;max-height:58dvh;",
    "overflow:auto;background:var(--panel,#1d1712);color:var(--ink,#f3ead8);",
    "border-top:2px solid var(--bronze,#c9a45c);padding:14px 16px 18px;box-sizing:border-box}",
    ".l14-inlb .l14-creditbar{top:-14px;margin:8px -16px;padding:8px 16px}",
    "#l14-print{display:none}",
    "@media print{body>*{display:none!important}body>#l14-print{display:block!important;",
    "color:#211809;background:#fff;font-family:Georgia,serif;padding:24px}",
    "#l14-print h1{font-size:22px}#l14-print li{margin:10px 0;line-height:1.5}}"
  ].join("");
  function ensureCss() {
    if (document.getElementById("lane14-css")) return;
    var s = document.createElement("style");
    s.id = "lane14-css"; s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---------- generic dialog ---------- */
  var lastFocus = null;
  function closeDialog() {
    var o = document.getElementById("l14-overlay");
    if (o) o.remove();
    if (lastFocus && lastFocus.isConnected && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); }
    }
    lastFocus = null;
  }
  function openDialog(title, html, onMount) {
    ensureCss();
    closeDialog();
    lastFocus = document.activeElement;
    var o = document.createElement("div");
    o.className = "l14-overlay"; o.id = "l14-overlay";
    o.innerHTML =
      '<div class="l14-sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<div class="l14-head"><h3>' + esc(title) + "</h3>" +
      '<button type="button" class="l14-btn l14-iconbtn" id="l14-close" aria-label="Close">✕</button></div>' +
      '<div id="l14-body">' + html + "</div></div>";
    document.body.appendChild(o);
    o.querySelector("#l14-close").addEventListener("click", closeDialog);
    o.addEventListener("click", function (e) { if (e.target === o) closeDialog(); });
    o.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.stopPropagation(); closeDialog(); }
    });
    var first = o.querySelector("input,textarea,select,button:not(#l14-close)") ||
      o.querySelector("#l14-close");
    if (first) first.focus();
    if (onMount) onMount(o);
    return o;
  }

  /* ---------- close-looking (original prompts) ---------- */
  function closeLookingSteps(ctx) {
    if (!ctx.hasPhoto) {
      return [
        { kicker: "Step 1 · Observe", prompt: "There is no photograph to look at here — and that is worth noticing in itself. Read the record's opening lines slowly. Which words describe something found, and which describe something concluded?",
          help: "The Atlas holds no photo for this record, so nothing below pretends otherwise. Close looking still works on the text and its sources." },
        { kicker: "Step 2 · Question", prompt: "What would a photograph need to show to test the main claim — and from what angle, at what scale, next to what?",
          help: "Naming the missing view tells you what evidence would actually settle the question." },
        { kicker: "Step 3 · Evidence", prompt: "Open the sources for this record. Which source is closest to the thing itself, and which is retelling someone else's look?",
          help: "A claim is only as strong as the nearest pair of eyes behind it." },
        { kicker: "Step 4 · Keep it", prompt: "Write one sentence you are sure of, and one you are not. Keep them apart.",
          help: "Your note below stays on this device, private to you." }
      ];
    }
    return [
      { kicker: "Step 1 · Observe the whole", prompt: "Before zooming anywhere: what fills most of the frame, and what is pushed to the edges? Where does your eye land first — and is that where the subject actually is?",
        help: "Say only what you can point at. No names or dates yet.", zoom: "reset" },
      { kicker: "Step 2 · Zoom to a detail", prompt: "Zoom in until one small thing fills your view — a join, a mark, a repair, a worn edge. What does that detail suggest about how this was made, used, or damaged?",
        help: "Use Zoom in, then drag to pan. The loupe magnifies further, capped at the real pixels — detail is never invented.", zoom: "in" },
      { kicker: "Step 3 · Question it", prompt: "What here could mislead you? Think about light, cropping, restoration, and what the photograph cannot show — the back, the inside, the scale, the setting it was taken from.",
        help: "A photograph is an argument about where to stand. Ask who chose this viewpoint, and why." },
      { kicker: "Step 4 · Evidence and limits", prompt: "Now read the caption and credit. Which of your observations does the record's evidence support, which does it challenge, and which can it not settle at all?",
        help: "Keep three piles: seen, supported, unknown. The third pile is not a failure — it is the honest one." },
      { kicker: "Step 5 · Keep it", prompt: "Write down the one detail you would show someone else, and the question it left you with.",
        help: "Your note below stays on this device, private to you." }
    ];
  }
  function creditBarHtml(ctx) {
    if (!ctx.hasPhoto)
      return '<div class="l14-creditbar"><strong>' + esc(ctx.title || "This record") +
        "</strong><br>No photograph is held for this record in the Atlas.</div>";
    var bits = [];
    if (ctx.caption) bits.push(esc(ctx.caption));
    bits.push("Credit: " + esc(ctx.credit || "not recorded"));
    if (ctx.licence) bits.push("Licence: " + esc(ctx.licence));
    return '<div class="l14-creditbar"><strong>' + esc(ctx.title || "Photograph") +
      "</strong><br>" + bits.join(" · ") + "</div>";
  }
  function openCloseLooking(ctx) {
    ensureCss();
    var steps = closeLookingSteps(ctx);
    var i = 0;
    var lb = document.getElementById("lightbox");
    var inLb = !!(ctx.hasPhoto && lb && !lb.hidden);
    var host, body;
    if (inLb) {
      var old = lb.querySelector("#l14-look");
      if (old) old.remove();
      host = document.createElement("div");
      host.className = "l14-inlb"; host.id = "l14-look";
      host.setAttribute("role", "dialog");
      host.setAttribute("aria-label", "Close looking");
      lb.appendChild(host);
      body = host;
    } else {
      var o = openDialog("Close looking", '<div id="l14-look-body"></div>');
      body = o.querySelector("#l14-look-body");
      host = o;
    }
    function render() {
      var s = steps[i];
      var dots = steps.map(function (_, j) {
        return '<span class="l14-dot' + (j <= i ? " on" : "") + '"></span>';
      }).join("");
      var zoomBtns = "";
      if (ctx.hasPhoto) {
        zoomBtns = '<div class="l14-row" role="group" aria-label="Zoom controls">' +
          '<button type="button" class="l14-btn" data-l14-zoom="out">− Zoom out</button>' +
          '<button type="button" class="l14-btn" data-l14-zoom="in">+ Zoom in</button>' +
          '<button type="button" class="l14-btn" data-l14-zoom="loupe">Loupe</button>' +
          '<button type="button" class="l14-btn" data-l14-zoom="reset">Reset view</button></div>';
      }
      var noteHtml = "";
      if (i === steps.length - 1 && ctx.recordId) {
        var existing = loadNotes()[ctx.recordId];
        noteHtml = '<label for="l14-look-note" style="font-weight:700">Your private note on this record</label>' +
          '<textarea class="l14-input" id="l14-look-note" maxlength="' + MAX_NOTE + '" ' +
          'placeholder="What you noticed, and what you still wonder…" style="margin-top:6px">' +
          esc(existing ? existing.text : "") + "</textarea>" +
          '<p class="l14-small">Saved on this device only. Nobody else can see it.</p>';
      }
      body.innerHTML =
        (inLb ? '<div class="l14-head"><h3 style="margin:0;font-family:var(--serif,Georgia,serif)">Close looking</h3>' +
          '<button type="button" class="l14-btn l14-iconbtn" id="l14-look-close" aria-label="Close close-looking">✕</button></div>' : "") +
        creditBarHtml(ctx) +
        '<div class="l14-dots" aria-hidden="true">' + dots + "</div>" +
        '<p class="l14-step-kicker">' + esc(s.kicker) + " · " + (i + 1) + " of " + steps.length + "</p>" +
        '<p class="l14-prompt">' + esc(s.prompt) + "</p>" +
        '<p class="l14-p l14-small">' + esc(s.help) + "</p>" +
        zoomBtns + noteHtml +
        '<div class="l14-row">' +
        '<button type="button" class="l14-btn" id="l14-look-back"' + (i === 0 ? " disabled" : "") + ">← Back</button>" +
        (i < steps.length - 1
          ? '<button type="button" class="l14-btn" id="l14-look-next">Next step →</button>'
          : '<button type="button" class="l14-btn" id="l14-look-done">Finish</button>') +
        "</div>";
      var closeBtn = body.querySelector("#l14-look-close");
      if (closeBtn) closeBtn.addEventListener("click", function () { host.remove(); });
      body.querySelectorAll("[data-l14-zoom]").forEach(function (b) {
        b.addEventListener("click", function () {
          var map = { "in": "#lb-zoom-in", out: "#lb-zoom-out", reset: "#lb-zoom-reset", loupe: "#lb-loupe-btn" };
          var target = document.querySelector(map[b.getAttribute("data-l14-zoom")]);
          if (target) target.click();
        });
      });
      var back = body.querySelector("#l14-look-back");
      if (back) back.addEventListener("click", function () { saveLookNote(); i--; render(); });
      var next = body.querySelector("#l14-look-next");
      if (next) next.addEventListener("click", function () { saveLookNote(); i++; render(); });
      var done = body.querySelector("#l14-look-done");
      if (done) done.addEventListener("click", function () {
        saveLookNote();
        if (inLb) host.remove(); else closeDialog();
        toast("Note kept on this device.");
      });
      /* Arriving at a zoom step performs that zoom move once, so the
         prompt and the picture change together. */
      if (ctx.hasPhoto && s.zoom) {
        var map2 = { "in": "#lb-zoom-in", reset: "#lb-zoom-reset" };
        var t2 = document.querySelector(map2[s.zoom]);
        if (t2) t2.click();
      }
    }
    function saveLookNote() {
      var ta = body.querySelector("#l14-look-note");
      if (ta && ctx.recordId) saveNote(ctx.recordId, ctx.title, ta.value);
    }
    render();
  }

  /* ---------- boards UI ---------- */
  function downloadJson(filename, obj) {
    var text = JSON.stringify(obj, null, 2);
    try {
      var blob = new Blob([text], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      toast("Exported " + filename);
    } catch (e) {
      copyTextFallback(text, "Board JSON copied — paste it somewhere safe.");
    }
  }
  function printBoard(board) {
    var old = document.getElementById("l14-print");
    if (old) old.remove();
    var d = document.createElement("div");
    d.id = "l14-print";
    d.innerHTML = "<h1>" + esc(board.name) + "</h1>" +
      "<p>The Antiquity Compendium: The Old World Vault (Omnia Antiqua) — a board kept on this device. " +
      board.items.length + (board.items.length === 1 ? " item." : " items.") + "</p><ol>" +
      board.items.map(function (it) {
        return "<li><strong>" + esc(it.title) + "</strong>" +
          (it.type === "photo" ? " (photograph)" : "") +
          (it.caption ? "<br>" + esc(it.caption) : "") +
          (it.credit ? "<br>Credit: " + esc(it.credit) : "") +
          "<br>" + esc(recordUrl(it.recordId)) + "</li>";
      }).join("") + "</ol>";
    document.body.appendChild(d);
    try { window.print(); }
    catch (e) { toast("Printing is blocked here — export the board as JSON instead."); }
  }
  function openBoards(pendingItem) {
    var data = loadBoards();
    function render() {
      data = loadBoards();
      var pickHtml = "";
      if (pendingItem) {
        pickHtml = '<p class="l14-p">Add <strong>' + esc(pendingItem.title) + "</strong> (" +
          (pendingItem.type === "photo" ? "this photograph" : "this record") +
          ") to a board. Boards live on this device only — they are yours, separate from Saved.</p>";
      } else {
        pickHtml = '<p class="l14-p">Your own collections, kept on this device only — ' +
          "separate from Saved. Add records or photographs, put them in your order, " +
          "then export or print a board.</p>";
      }
      var boardsHtml = data.boards.length ? data.boards.map(function (b) {
        var items = b.items.map(function (it, idx) {
          return '<div class="l14-item"><div class="l14-item-main">' +
            '<div class="l14-item-title">' + esc(it.title) + "</div>" +
            '<div class="l14-small">' + (it.type === "photo" ? "Photograph" : "Record") +
            (it.credit ? " · Credit: " + esc(it.credit) : "") + "</div></div>" +
            '<button type="button" class="l14-btn l14-iconbtn" data-l14-open="' + esc(b.id) + ":" + idx + '">Open</button>' +
            '<button type="button" class="l14-btn l14-iconbtn" aria-label="Move up" data-l14-up="' + esc(b.id) + ":" + idx + '"' + (idx === 0 ? " disabled" : "") + ">↑</button>" +
            '<button type="button" class="l14-btn l14-iconbtn" aria-label="Move down" data-l14-down="' + esc(b.id) + ":" + idx + '"' + (idx === b.items.length - 1 ? " disabled" : "") + ">↓</button>" +
            '<button type="button" class="l14-btn l14-iconbtn" aria-label="Remove from board" data-l14-remove="' + esc(b.id) + ":" + idx + '">✕</button></div>';
        }).join("");
        return '<section class="l14-board" aria-label="Board ' + esc(b.name) + '">' +
          '<div class="l14-row" style="margin-top:0"><strong style="flex:1 1 160px">' + esc(b.name) +
          '</strong><span class="l14-small">' + b.items.length + (b.items.length === 1 ? " item" : " items") + "</span></div>" +
          (pendingItem
            ? '<div class="l14-row"><button type="button" class="l14-btn" data-l14-add="' + esc(b.id) + '">Add to “' + esc(b.name) + '”</button></div>'
            : "") +
          (items || '<p class="l14-small">Nothing on this board yet.</p>') +
          '<div class="l14-row">' +
          '<button type="button" class="l14-btn" data-l14-rename="' + esc(b.id) + '">Rename</button>' +
          '<button type="button" class="l14-btn" data-l14-export="' + esc(b.id) + '">Export JSON</button>' +
          '<button type="button" class="l14-btn" data-l14-print="' + esc(b.id) + '">Print</button>' +
          '<button type="button" class="l14-btn" data-l14-delete="' + esc(b.id) + '">Delete board</button>' +
          "</div></section>";
      }).join("") : '<p class="l14-p">No boards yet. Make your first one below.</p>';
      var notes = loadNotes();
      var noteCount = Object.keys(notes).length;
      var html = pickHtml + boardsHtml +
        '<div class="l14-row"><input class="l14-input" id="l14-new-board" maxlength="' + MAX_NAME +
        '" placeholder="Name a new board — e.g. Things to show Dad" aria-label="New board name" style="flex:1 1 200px;width:auto">' +
        '<button type="button" class="l14-btn" id="l14-create-board">' +
        (pendingItem ? "Create &amp; add" : "Create board") + "</button></div>" +
        '<div class="l14-row"><button type="button" class="l14-btn" id="l14-export-all">Export all boards + notes (JSON)</button>' +
        '<span class="l14-small">' + noteCount + (noteCount === 1 ? " private note" : " private notes") +
        " on this device.</span></div>";
      var o = document.getElementById("l14-overlay");
      if (o && o.querySelector("#l14-body")) {
        o.querySelector("#l14-body").innerHTML = html;
        wire(o);
      } else {
        openDialog("My boards", html, wire);
      }
    }
    function findBoard(id) {
      return loadBoards().boards.filter(function (b) { return b.id === id; })[0] || null;
    }
    function mutate(fn) {
      var d = loadBoards();
      fn(d);
      if (saveBoards(d)) render();
    }
    function wire(o) {
      o.querySelectorAll("[data-l14-add]").forEach(function (b) {
        b.addEventListener("click", function () {
          var d = loadBoards();
          var r = addToBoard(d, b.getAttribute("data-l14-add"), pendingItem);
          if (r.ok && saveBoards(d)) {
            toast("Added to “" + r.board.name + "”.");
            pendingItem = null;
            render();
          } else toast(r.reason);
        });
      });
      var create = o.querySelector("#l14-create-board");
      if (create) create.addEventListener("click", function () {
        var input = o.querySelector("#l14-new-board");
        var name = clean(input && input.value, MAX_NAME);
        if (!name) { toast("Give the board a name first."); if (input) input.focus(); return; }
        var d = loadBoards();
        if (d.boards.length >= MAX_BOARDS) { toast("That is the most boards this device keeps (" + MAX_BOARDS + ")."); return; }
        var board = { id: uid(), name: name, created: Date.now(), items: [] };
        d.boards.push(board);
        if (pendingItem) {
          var r = addToBoard(d, board.id, pendingItem);
          if (r.ok) pendingItem = null;
        }
        if (saveBoards(d)) { toast("Board “" + name + "” created."); render(); }
      });
      function split(v) { var p = v.split(":"); return [p[0], parseInt(p[1], 10)]; }
      o.querySelectorAll("[data-l14-up],[data-l14-down]").forEach(function (b) {
        b.addEventListener("click", function () {
          var up = b.hasAttribute("data-l14-up");
          var parts = split(b.getAttribute(up ? "data-l14-up" : "data-l14-down"));
          mutate(function (d) {
            var board = d.boards.filter(function (x) { return x.id === parts[0]; })[0];
            if (board) moveItem(board, parts[1], up ? -1 : 1);
          });
        });
      });
      o.querySelectorAll("[data-l14-remove]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = split(b.getAttribute("data-l14-remove"));
          mutate(function (d) {
            var board = d.boards.filter(function (x) { return x.id === parts[0]; })[0];
            if (board) board.items.splice(parts[1], 1);
          });
        });
      });
      o.querySelectorAll("[data-l14-open]").forEach(function (b) {
        b.addEventListener("click", function () {
          var parts = split(b.getAttribute("data-l14-open"));
          var board = findBoard(parts[0]);
          var it = board && board.items[parts[1]];
          if (!it) return;
          closeDialog();
          var lb = document.getElementById("lightbox");
          if (lb && !lb.hidden && window.__ATLAS_INSPECTOR__) {
            try { window.__ATLAS_INSPECTOR__.close(); } catch (e) {}
          }
          location.hash = "#/record/" + encodeURIComponent(it.recordId);
          if (it.type === "photo" && it.mediaId) {
            /* Best effort: reopen that exact photograph once the
               record page has painted; the record alone is the
               honest fallback if the plate is not on the page. */
            var tries = 0;
            (function seek() {
              var img = document.querySelector(
                '#view-detail img[data-media-id="' + it.mediaId.replace(/"/g, "") + '"]');
              if (img) { img.click(); return; }
              if (++tries <= 25) setTimeout(seek, 120);
            })();
          }
        });
      });
      o.querySelectorAll("[data-l14-rename]").forEach(function (b) {
        b.addEventListener("click", function () {
          var board = findBoard(b.getAttribute("data-l14-rename"));
          if (!board) return;
          openDialog("Rename board",
            '<input class="l14-input" id="l14-rename-input" maxlength="' + MAX_NAME +
            '" value="' + esc(board.name) + '" aria-label="Board name">' +
            '<div class="l14-row"><button type="button" class="l14-btn" id="l14-rename-save">Save name</button></div>',
            function (box) {
              box.querySelector("#l14-rename-save").addEventListener("click", function () {
                var name = clean(box.querySelector("#l14-rename-input").value, MAX_NAME);
                if (!name) { toast("A board needs a name."); return; }
                var d = loadBoards();
                d.boards.forEach(function (x) { if (x.id === board.id) x.name = name; });
                if (saveBoards(d)) openBoards(pendingItem);
              });
            });
        });
      });
      o.querySelectorAll("[data-l14-delete]").forEach(function (b) {
        b.addEventListener("click", function () {
          var board = findBoard(b.getAttribute("data-l14-delete"));
          if (!board) return;
          openDialog("Delete this board?",
            '<p class="l14-p">Delete “' + esc(board.name) + "” and its " + board.items.length +
            (board.items.length === 1 ? " item" : " items") +
            "? The records themselves stay in the Atlas. This cannot be undone.</p>" +
            '<div class="l14-row"><button type="button" class="l14-btn" id="l14-del-yes">Yes, delete it</button>' +
            '<button type="button" class="l14-btn" id="l14-del-no">Keep it</button></div>',
            function (box) {
              box.querySelector("#l14-del-no").addEventListener("click", function () { openBoards(pendingItem); });
              box.querySelector("#l14-del-yes").addEventListener("click", function () {
                var d = loadBoards();
                d.boards = d.boards.filter(function (x) { return x.id !== board.id; });
                if (saveBoards(d)) { toast("Board deleted."); openBoards(pendingItem); }
              });
            });
        });
      });
      o.querySelectorAll("[data-l14-export]").forEach(function (b) {
        b.addEventListener("click", function () {
          var board = findBoard(b.getAttribute("data-l14-export"));
          if (board) downloadJson("atlas-board-" + board.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json",
            { kind: "atlas-board", version: 1, exported: new Date().toISOString(), board: board });
        });
      });
      o.querySelectorAll("[data-l14-print]").forEach(function (b) {
        b.addEventListener("click", function () {
          var board = findBoard(b.getAttribute("data-l14-print"));
          if (board) printBoard(board);
        });
      });
      var all = o.querySelector("#l14-export-all");
      if (all) all.addEventListener("click", function () {
        downloadJson("atlas-boards-and-notes.json", {
          kind: "atlas-boards-and-notes", version: 1,
          exported: new Date().toISOString(),
          boards: loadBoards().boards, notes: loadNotes()
        });
      });
    }
    render();
  }

  /* ---------- injection points ---------- */
  function mkBtn(label, aria) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "l14-btn"; b.textContent = label;
    if (aria) b.setAttribute("aria-label", aria);
    return b;
  }
  function injectDetail() {
    var rec = currentRecord();
    var strip = document.querySelector("#view-detail .detail-actions-strip");
    if (!rec || !strip) return;
    if (strip.getAttribute("data-l14-for") === rec.id) return;
    strip.setAttribute("data-l14-for", rec.id);
    ensureCss();

    var look = mkBtn("Look closely", "Close looking: guided prompts for this record");
    look.addEventListener("click", function () {
      var hero = document.querySelector(
        "#view-detail .detail-hero img, #view-detail figure.mediaframe img, #view-detail .spec-thumb img");
      if (hero && hero.getAttribute("src")) {
        hero.click();
        var tries = 0;
        (function wait() {
          var ctx = photoContext();
          if (ctx.hasPhoto) { openCloseLooking(ctx); return; }
          if (++tries > 30) {
            openCloseLooking({ hasPhoto: false, recordId: rec.id, title: rec.title });
            return;
          }
          setTimeout(wait, 100);
        })();
      } else {
        openCloseLooking({ hasPhoto: false, recordId: rec.id, title: rec.title });
      }
    });
    var board = mkBtn("Add to board", "Add this record to one of your boards");
    board.addEventListener("click", function () {
      openBoards({ type: "record", recordId: rec.id, title: rec.title });
    });
    var share = mkBtn("Share", "Share this record");
    share.addEventListener("click", function () { shareRecord(rec.id, rec.title); });
    strip.appendChild(look); strip.appendChild(board); strip.appendChild(share);

    /* Private note, directly under the action strip. */
    var oldNote = document.querySelector("#view-detail .l14-note");
    if (oldNote) oldNote.remove();
    var note = document.createElement("div");
    note.className = "l14-note";
    var existing = loadNotes()[rec.id];
    note.innerHTML =
      '<label for="l14-note-' + esc(rec.id) + '">Your private note</label>' +
      '<textarea id="l14-note-' + esc(rec.id) + '" maxlength="' + MAX_NOTE + '" ' +
      'placeholder="Only you can read this. It stays on this device — it is never uploaded.">' +
      esc(existing ? existing.text : "") + "</textarea>" +
      '<div class="l14-row"><span class="l14-small" id="l14-note-status" role="status">' +
      (existing ? "Saved on this device." : "Nothing saved yet.") + "</span>" +
      '<button type="button" class="l14-btn" id="l14-note-clear">Clear note</button></div>';
    strip.parentNode.insertBefore(note, strip.nextSibling);
    var ta = note.querySelector("textarea");
    var status = note.querySelector("#l14-note-status");
    var saveTimer = null;
    ta.addEventListener("input", function () {
      status.textContent = "Saving…";
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        if (saveNote(rec.id, rec.title, ta.value))
          status.textContent = ta.value.trim()
            ? "Saved on this device · " + ta.value.length + " / " + MAX_NOTE + " characters."
            : "Note cleared.";
      }, 450);
    });
    note.querySelector("#l14-note-clear").addEventListener("click", function () {
      ta.value = "";
      if (saveNote(rec.id, rec.title, "")) status.textContent = "Note cleared.";
      ta.focus();
    });
  }
  function injectInspector() {
    /* v369: inspector is photo + minimal chrome only — no extra
       button rows are injected into it. These actions stay on the
       record page. */
    return;
    var lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    var tools = lb.querySelector(".lb-tools");
    if (!tools || tools.querySelector("[data-l14-lb]")) return;
    ensureCss();
    var look = mkBtn("Look closely", "Close looking: guided prompts for this photograph");
    look.setAttribute("data-l14-lb", "1");
    look.classList.add("lb-tool");
    look.addEventListener("click", function () { openCloseLooking(photoContext()); });
    var board = mkBtn("Add photo to board", "Add this photograph to one of your boards");
    board.setAttribute("data-l14-lb", "1");
    board.classList.add("lb-tool");
    board.addEventListener("click", function () {
      var ctx = photoContext();
      if (!ctx.recordId) { toast("This photograph is not tied to a record, so it cannot go on a board."); return; }
      openBoards({
        type: "photo", recordId: ctx.recordId, mediaId: ctx.mediaId,
        title: ctx.title, caption: ctx.caption,
        credit: [ctx.credit, ctx.licence].filter(Boolean).join(" · ")
      });
    });
    var share = mkBtn("Share", "Share this record");
    share.setAttribute("data-l14-lb", "1");
    share.classList.add("lb-tool");
    share.addEventListener("click", function () {
      var ctx = photoContext();
      shareRecord(ctx.recordId, ctx.title);
    });
    tools.appendChild(look); tools.appendChild(board); tools.appendChild(share);
  }
  function injectListed() {
    var view = document.getElementById("view-listed");
    if (!view || view.hidden || view.querySelector("[data-l14-boards]")) return;
    ensureCss();
    var row = document.createElement("div");
    row.className = "l14-row";
    var b = mkBtn("My boards", "Open your boards and private notes");
    b.setAttribute("data-l14-boards", "1");
    b.addEventListener("click", function () { openBoards(null); });
    var hint = document.createElement("span");
    hint.className = "l14-small";
    hint.textContent = "Your own named collections and private notes, kept on this device.";
    row.appendChild(b); row.appendChild(hint);
    var sub = view.querySelector("#listed-sub");
    if (sub && sub.parentNode) sub.parentNode.insertBefore(row, sub.nextSibling);
    else view.appendChild(row);
  }

  /* ---------- boot (deferred, observer only, no fetch) ---------- */
  var scheduled = false;
  function scan() {
    scheduled = false;
    try { injectDetail(); } catch (e) {}
    try { injectInspector(); } catch (e) {}
    try { injectListed(); } catch (e) {}
  }
  function queueScan() {
    if (scheduled) return;
    scheduled = true;
    if (window.requestAnimationFrame) requestAnimationFrame(scan);
    else setTimeout(scan, 50);
  }
  function init() {
    scan();
    if (window.MutationObserver && document.body) {
      new MutationObserver(queueScan).observe(document.body, {
        childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"]
      });
    }
    window.addEventListener("hashchange", queueScan);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__atlasLane14 = {
    openBoards: function () { openBoards(null); },
    openCloseLooking: function () { openCloseLooking(photoContext()); },
    shareRecord: shareRecord,
    _test: {
      validBoards: validBoards, validNotes: validNotes, addToBoard: addToBoard,
      moveItem: moveItem, closeLookingSteps: closeLookingSteps,
      sharePayload: sharePayload, creditBarHtml: creditBarHtml
    }
  };
})();
