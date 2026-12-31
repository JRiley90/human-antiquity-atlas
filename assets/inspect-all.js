/* Universal image inspection (v323, Jake phone video 31 Dec 2026).
   Every content photograph in every category opens the same museum
   inspector: fullscreen overlay + fullscreen button, pinch/buttons/
   double-tap zoom, drag pan, and the independent 2-12x loupe whose
   canvas crops the sharpest loaded bitmap (original full-resolution
   Wikimedia file where a licence/source is recorded, otherwise the
   bundled exact file — detail is never invented).
   The photograph itself inspects; titles/bodies still open their
   record/category/text, and the star/save control is separate and
   is never intercepted. Hero deck, record specimen strip/hero and
   Plate Room already open this inspector with their full sets and
   keep those handlers. Brand/boot logos are not content plates. */
(function () {
  "use strict";
  var EXCLUDE = "#lightbox img,.hslide-open img,.pg-card img," +
    "img.boot-mark,img.brand-mark,img.hero-mark,img.charter-mark,[data-inspectable=\"0\"]";
  var LARGE = ".card-photo img,.wing img,.hstrip-tile img,.jcard img,.minicard img," +
    "figure.mediaframe img,.rail-card figure img,.lab-tp-card img,.lab-reader-photo img," +
    ".lab-shelf-cover,.lab-wing-cover,.lab-fc-coll-photo img,.lab-decipher-plate img," +
    ".exp-thumb,.pc-thumb,#gs-hero img,#d-hero-img,.spec-thumb img";
  var GALLERY = "#cards,#wings,#hero-strip,.jrail,.minirail,.gallery,.rail,.nearby-list," +
    ".exp-list,#listed-list,.tl-wrap,.spec-strip,.lab-tp-grid,.lab-fc-shelf-grid,.lab-fc-famous-row," +
    ".lab-fc-list,.lab-fc-collections,.lab-grid,.lab-list,.lab-wing-covers";
  var KNOWN = {
    "cover-rosetta.webp": ["Hillewaert, via Wikimedia Commons", "CC BY-SA 4.0"],
    "rosetta-stone.webp": ["Hillewaert, via Wikimedia Commons", "CC BY-SA 4.0"],
    "cover-standard-ur.webp": ["BabelStone, via Wikimedia Commons", "CC BY-SA 3.0"],
    "cover-greek-francois-vase.webp": ["Unknown author, via Wikimedia Commons", "Public domain"],
    "cover-norse-codex-regius.webp": ["Via Wikimedia Commons", "Public domain"],
    "cover-roman-augustus.webp": ["Till Niermann, Vatican Museums, via Wikimedia Commons", "Public domain"],
    "cover-hindu-nataraja.webp": ["Metropolitan Museum of Art 1987.80.1", "CC0"],
    "cover-celtic-kells.webp": ["Trinity College Dublin, via Wikimedia Commons", "Public domain"],
    "cover-chinese-oracle-bone.webp": ["Metropolitan Museum of Art 67.43.16", "CC0"],
    "cover-japanese-haniwa.webp": ["Metropolitan Museum of Art 1975.268.414", "CC0"],
    "cover-aztec-sun-stone.webp": ["Gary Todd, Museo Nacional de Antropología, via Wikimedia Commons", "CC0"],
    "cover-maya-dresden-codex.webp": ["SLUB Dresden, via Wikimedia Commons", "Public domain"],
    "cover-hammurabi.webp": ["Mbzt, via Wikimedia Commons", "CC BY 3.0"],
    "cover-baal-stele.webp": ["Jastrow, via Wikimedia Commons", "Public domain"],
    "isaiah-scroll.webp": ["Via Wikimedia Commons", "Public domain"],
    "cover-codex-sinaiticus.webp": ["British Library Add MS 43725", "Public domain"],
    "cover-enuma-anu-enlil.webp": ["Metropolitan Museum of Art 86.11.353", "CC0"],
    "cover-copper-scroll.webp": ["Osama Shukir Muhammed Amin, via Wikimedia Commons", "CC BY-SA 4.0"]
  };
  var mediaIndex = null, mediaIndexKey = "", down = null, opening = false;

  function txt(el) { return el ? String(el.textContent || "").replace(/\s+/g, " ").trim() : ""; }
  function first(root, sel) { return root && root.querySelector ? root.querySelector(sel) : null; }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function isContent(img) {
    if (!img || img.tagName !== "IMG" || img.matches(EXCLUDE)) return false;
    if (img.closest("#boot-veil,.topbar,footer,.charter-crest")) return false;
    var src = img.getAttribute("src") || "";
    if (/logo-mark\.webp/.test(src)) return false;
    if (img.classList.contains("img-broken") || img.style.display === "none") return false;
    return !!(src || img.getAttribute("data-media-id") || img.getAttribute("data-rp") ||
      img.getAttribute("data-tp") || img.getAttribute("data-archive"));
  }
  function surfaceOf(img) {
    var map = [
      [".card-photo", "Record card"], [".wing", "Category wing"], [".hstrip-tile", "Featured photographs"],
      [".jcard", "Journey card"], [".minicard", "Record rail"], [".tl-row", "Timeline"],
      [".listed-row", "Reading list"], [".exp-thumb", "Expedition"], [".pc-thumb,#gs-hero", "Map record sheet"],
      ["figure.mediaframe", "Compare / dossier gallery"], [".rail-card", "Related records"],
      [".lab-tp-card", "Texts — actual tablets / exact photographs"], [".lab-reader-photo", "Texts reader"],
      [".lab-shelf-cover", "Texts shelf cover"], [".lab-wing-cover", "Texts wing cover"],
      [".lab-fc-coll-photo", "Texts collection cover"], [".lab-fc-famous-card", "Texts start-here card"],
      ["#lab-stage-wrap", "Writing Lab stage"], [".lab-rec", "Writing Lab record"],
      [".lab-decipher-plate", "Writing Lab decipherment"]
    ];
    for (var i = 0; i < map.length; i++) if (img.closest(map[i][0])) return map[i][1];
    var view = img.closest("[id^=\"view-\"]");
    return view ? view.id.replace("view-", "").replace(/-/g, " ") : "Atlas image";
  }
  function licenceInfo(text) {
    var s = String(text || "");
    var m = s.match(/CC\s+BY(?:-(NC|SA|ND))?(?:-(NC|SA|ND))?\s*(\d\.\d)?/i);
    if (m) {
      var parts = ["BY", m[1], m[2]].filter(Boolean).map(function (x) { return x.toUpperCase(); });
      var slug = parts.join("-").toLowerCase(), ver = m[3] || "4.0";
      return { code: "CC_" + parts.join("_"), label: "CC " + parts.join("-") + " " + ver,
        url: "https://creativecommons.org/licenses/" + slug + "/" + ver + "/" };
    }
    if (/\bCC0(?:-1\.0)?\b/i.test(s)) return { code: "CC0", label: "CC0",
      url: "https://creativecommons.org/publicdomain/zero/1.0/" };
    if (/public domain/i.test(s)) return { code: "PD", label: "Public domain",
      url: "https://creativecommons.org/publicdomain/mark/1.0/" };
    if (/open access/i.test(s)) return { code: "OPEN_ACCESS", label: "Open Access", url: "" };
    return { code: "", label: "", url: "" };
  }
  function cleanCredit(s, licLabel) {
    s = String(s || "").replace(/\s+/g, " ").trim();
    s = s.replace(/Photograph licence:\s*[^·]+(?:\(as recorded\))?/gi, "")
      .replace(/Licence:\s*[^·]+(?:\(as recorded\))?/gi, "")
      .replace(/Source:\s*https?:\/\/\S+/gi, "").replace(/Source page\s*↗?/gi, "");
    if (licLabel) s = s.replace(new RegExp("\\(?\\s*" + licLabel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*(\\(as recorded\\))?\\)?", "gi"), "");
    return s.replace(/\s*[·|]\s*$/g, "").replace(/^\s*[·|]\s*/g, "").replace(/\s{2,}/g, " ").trim();
  }
  function contextOf(img) {
    var card = img.closest("figure,article,button,.lab-rec,.lab-tp-card,.rail-card,.card,.wing,.jcard,.hstrip-tile,.minicard,.tl-row,.listed-row,.lab-fc-shelf-card,.lab-fc-collection-card,.lab-fc-famous-card");
    var capEl = first(card, "figcaption .cap,figcaption,.lab-tp-cap,.lab-wing-cover-cap,.jcard-credit,.hstrip-credit,.rail-cap,.lab-coll-cap,.exp-credit,.lab-motif-credit");
    if (!capEl && img.nextElementSibling && /lab-wing-cover-cap|lab-small/.test(img.nextElementSibling.className || ""))
      capEl = img.nextElementSibling;
    if (!capEl) {
      var wrap = img.closest("#lab-stage-wrap");
      if (wrap && wrap.nextElementSibling) capEl = wrap.nextElementSibling;
    }
    var titleEl = first(card, "h3,h2,.card-open,.wing-body b,.lab-fc-title,b,strong");
    var context = card && txt(card).length <= 1800 ? txt(card) : "";
    var caption = img.getAttribute("data-inspect-caption") || txt(capEl) || img.alt || "";
    var title = img.getAttribute("data-inspect-title") || txt(titleEl) || img.alt || "Atlas photograph";
    if (title.length > 180) title = title.slice(0, 177).trim() + "…";
    var source = img.getAttribute("data-inspect-source") || "";
    if (!source && card) {
      var links = card.querySelectorAll("a[href]");
      for (var i = 0; i < links.length; i++) {
        var href = links[i].href || "";
        if (/\/wiki\/File(?::|%3A)/i.test(href) || /source page/i.test(txt(links[i])) ||
            links[i].classList.contains("lab-tp-source") || links[i].classList.contains("srclink")) { source = href; break; }
      }
    }
    if (!source) {
      var um = (caption + " " + context).match(/https?:\/\/[^\s"'<>]+/);
      if (um) source = um[0].replace(/[).,;]+$/, "");
    }
    var licText = img.getAttribute("data-inspect-licence") || caption + " " + context;
    var lic = licenceInfo(licText);
    var credit = img.getAttribute("data-inspect-credit") || "";
    if (!credit) {
      var cm = (caption + " " + context).match(/(?:^|[·.]\s*)([^·]{2,120}?)(?:,?\s+via Wikimedia Commons|\s+·\s*(?:CC|Public domain|Photograph licence))/i);
      if (cm) credit = cm[1] + (/via Wikimedia Commons/i.test(caption + context) ? ", via Wikimedia Commons" : "");
    }
    var base = String(img.getAttribute("src") || "").split(/[?#]/)[0].split("/").pop();
    if (KNOWN[base]) {
      if (!credit) credit = KNOWN[base][0];
      if (!lic.code) lic = licenceInfo(KNOWN[base][1]);
    }
    var acc = img.getAttribute("data-inspect-accession") || "";
    if (!acc) {
      var am = context.match(/Accession:\s*([^·]+?)(?:\s+·|\s+Museum\b|$)/i) ||
        caption.match(/\b(?:BM|Met|Louvre|SLUB|British Library)[^,.;]{0,45}/i);
      if (am) acc = String(am[1] || am[0]).trim();
    }
    return { title: title, caption: caption || title, credit: cleanCredit(credit, lic.label),
      licence: lic, source: source, accession: acc, context: context };
  }
  function wikimediaThumb(source) {
    var m = String(source || "").match(/^https?:\/\/([a-z0-9.-]*wikimedia\.org|[a-z0-9.-]*wikipedia\.org)\/wiki\/File(?::|%3A)(.+)$/i);
    if (!m) return "";
    var name = m[2].split(/[?#]/)[0];
    try { name = decodeURIComponent(name); } catch (e) {}
    return "https://" + m[1].toLowerCase() + "/wiki/Special:FilePath/" +
      encodeURIComponent(name) + "?width=960";
  }
  function genericItem(img) {
    var c = contextOf(img);
    var src = img.currentSrc || img.getAttribute("src") || "";
    if (!src) src = wikimediaThumb(c.source);
    if (!src) return null;
    var hires = img.getAttribute("data-inspect-hires") || img.getAttribute("data-hires") || "";
    if (!hires && img.getAttribute("srcset")) {
      var best = "", bestW = 0;
      /* lane6-v338: split on comma+space only — filenames and IIIF
         URLs contain commas with no following space. */
      img.getAttribute("srcset").split(/,\s+/).forEach(function (part) {
        var bits = part.trim().split(/\s+/), w = parseInt((bits[1] || "").replace(/\D/g, ""), 10) || 0;
        if (bits[0] && w >= bestW) { bestW = w; best = bits[0]; }
      });
      if (best) hires = best;
    }
    /* v329 backfill: wing/category/featured plates carry data-media-id;
       exact caption/credit/licence/source/native size live in
       WING_COVER_META / MEDIA_META — use them, never "not recorded"
       when recorded, and hi-res derives from the exact source page. */
    var mid = img.getAttribute("data-media-id") || "";
    var meta = mid && ((window.MEDIA_META && window.MEDIA_META[mid]) ||
      (window.WING_COVER_META && window.WING_COVER_META[mid])) || null;
    if (meta) {
      if (!c.caption || c.caption === c.title) c.caption = meta[0] || c.caption;
      if (!c.credit) c.credit = cleanCredit(meta[1] || "", c.licence.label);
      if (!c.licence.code && meta[2]) c.licence = licenceInfo(meta[2].replace(/_/g, " "));
      if (!c.source) c.source = meta[4] || "";
    }
    var id = mid || ("inspect_" + hash(src + "|" + c.title + "|" + (img.getAttribute("data-tp") || "")));
    var m = {
      id: id, __generic: true, __surface: surfaceOf(img), __src: src,
      caption: c.caption, alt: img.alt || c.caption, media_source: c.credit,
      licence: c.licence.label, licence_code: c.licence.code, licence_url: c.licence.url,
      source_url: c.source, file_path_or_url: hires || c.source || (/^https?:\/\//.test(src) ? src : ""),
      accession: c.accession, holding_institution: img.getAttribute("data-inspect-museum") || "",
      width: (meta && meta[5]) || img.naturalWidth || 0,
      height: (meta && meta[6]) || img.naturalHeight || 0,
      native_width: (meta && (meta[7] || meta[5])) || 0,
      native_height: (meta && (meta[8] || meta[6])) || 0,
      commercial_safe: c.licence.code && !/NC/.test(c.licence.code) ? 1 : 0,
      licence_status: c.licence.code ? "recorded" : "", is_ai_generated: false
    };
    /* v324: generic items never pollute MEDIA_FILES (counts read it);
       openInspector registers the opened item itself. */
    return { r: { id: id, title: c.title, collection: m.__surface, claims: [],
      summary_classification: "UNKNOWN" }, m: m };
  }
  function buildMediaIndex() {
    var records = window.RECORDS || [];
    var key = records.length + "|" + (window.__atlasMediaReady ? "1" : "0") + "|" +
      Object.keys(window.MEDIA_FILES || {}).length;
    if (mediaIndex && mediaIndexKey === key) return mediaIndex;
    mediaIndex = {}; mediaIndexKey = key;
    records.forEach(function (r) {
      var vm = [];
      try { vm = window.visibleMedia ? window.visibleMedia(r) : (r.media || []); } catch (e) { vm = r.media || []; }
      vm.forEach(function (m, i) {
        if (!mediaIndex[m.id]) mediaIndex[m.id] = { r: r, m: m, vm: vm, idx: i };
      });
      (r.media || []).forEach(function (m) {
        if (!mediaIndex[m.id]) mediaIndex[m.id] = { r: r, m: m, vm: vm, idx: Math.max(0, vm.indexOf(m)) };
      });
    });
    return mediaIndex;
  }
  function recordPhotoItem(img) {
    var rid = img.getAttribute("data-rp");
    var e = window.RECORD_PHOTOS && window.RECORD_PHOTOS[rid];
    var r = window.byId && window.byId[rid];
    if (!e || !r) return genericItem(img);
    var src = img.currentSrc || img.getAttribute("src") || wikimediaThumb(e[6]);
    if (!src) return null;
    var lic = licenceInfo(e[5] || e[4]);
    var rpSource = e[6] || ((String(e[4] || "").match(/https?:\/\/[^\s"'<>]+/) || [])[0] || "").replace(/[).,;]+$/, "");
    var id = "inspect_rp_" + rid;
    var m = { id: id, __generic: true, __surface: surfaceOf(img), __src: src,
      caption: e[3] || img.alt, alt: img.alt || e[3], media_source: cleanCredit(e[4], lic.label),
      licence: lic.label || e[5] || "", licence_code: lic.code, licence_url: lic.url,
      source_url: rpSource, file_path_or_url: rpSource || src,
      commercial_safe: lic.code && !/NC/.test(lic.code) ? 1 : 0,
      licence_status: lic.code ? "recorded" : "", is_ai_generated: false };
    /* v324: generic items never pollute MEDIA_FILES (counts read it);
       openInspector registers the opened item itself. */
    return { r: r, m: m };
  }
  function textPhotoItem(img) {
    var item = genericItem(img);
    if (item) item.m.__surface = surfaceOf(img);
    return item;
  }
  function resolveItem(img) {
    var mid = img.getAttribute("data-media-id");
    if (mid) {
      var hit = buildMediaIndex()[mid];
      if (hit) return { r: hit.r, m: hit.m, __vm: hit.vm, __idx: hit.idx };
    }
    if (img.getAttribute("data-rp")) return recordPhotoItem(img);
    if (img.getAttribute("data-tp") != null) return textPhotoItem(img);
    return genericItem(img);
  }
  function galleryItems(img) {
    var box = img.closest(GALLERY);
    if (!box) {
      var one0 = resolveItem(img);
      if (one0 && one0.__vm && one0.__vm.length > 1)
        return { items: one0.__vm.map(function (m) { return { r: one0.r, m: m }; }), at: one0.__idx || 0 };
    }
    var imgs = box ? Array.prototype.slice.call(box.querySelectorAll("img")) : [img];
    imgs = imgs.filter(isContent);
    if (imgs.indexOf(img) < 0) imgs = [img];
    if (imgs.length > 160) imgs = imgs.slice(0, 160);
    var items = [], seen = {}, at = 0;
    imgs.forEach(function (im) {
      var it = resolveItem(im);
      if (!it || !it.m) return;
      var key = it.m.id;
      if (seen[key]) { if (im === img) at = seen[key] - 1; return; }
      seen[key] = items.length + 1;
      if (im === img) at = items.length;
      items.push({ r: it.r, m: it.m });
    });
    if (!items.length) {
      var one = resolveItem(img);
      if (one) items = [{ r: one.r, m: one.m }];
    }
    return { items: items, at: Math.min(at, Math.max(0, items.length - 1)) };
  }
  function waitForApp() {
    return new Promise(function (resolve) {
      var tries = 0;
      (function check() {
        if (window.__ATLAS_INSPECTOR__ && window.RECORDS) return resolve(true);
        if (++tries > 60) return resolve(false);
        setTimeout(check, 100);
      })();
    });
  }
  function openFor(img) {
    if (opening) return;
    opening = true;
    waitForApp().then(function (ready) {
      if (!ready) { opening = false; return; }
      var needsMedia = img.getAttribute("data-media-id") &&
        !(window.MEDIA_FILES && window.MEDIA_FILES[img.getAttribute("data-media-id")]);
      var p = needsMedia && window.__atlasEnsureMedia ? window.__atlasEnsureMedia() : Promise.resolve();
      return p.catch(function () {}).then(function () {
        mediaIndex = null;
        var g = galleryItems(img);
        if (g.items.length) window.__ATLAS_INSPECTOR__.open(g.items, g.at);
        opening = false;
      });
    }).catch(function () { opening = false; });
  }
  function decorate(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var imgs = scope.querySelectorAll ? scope.querySelectorAll("img") : [];
    /* lane6-v338: an added <img> root has no descendant imgs. */
    if (scope.tagName === "IMG") imgs = [scope];
    Array.prototype.forEach.call(imgs, function (img) {
      if (!isContent(img)) return;
      img.dataset.inspectable = "1";
      img.title = "Tap to inspect — pinch, zoom and loupe";
      if (!img.matches(LARGE)) return;
      var host = img.closest(".card-photo,.wing,.hstrip-tile,.jcard,.minicard,figure.mediaframe,.rail-card figure,.lab-tp-card,.lab-reader-photo,.lab-fc-coll-photo,.lab-decipher-plate,.lab-fc-shelf-card,.lab-fc-collection-card");
      if (!host && img.matches(".lab-wing-cover,.lab-shelf-cover")) {
        if (img.parentElement && img.parentElement.classList.contains("inspect-wrap")) host = img.parentElement;
        else if (img.parentNode) {
          var wrap = document.createElement("span");
          wrap.className = "inspect-wrap";
          img.parentNode.insertBefore(wrap, img); wrap.appendChild(img); host = wrap;
        }
      }
      if (!host || host.querySelector(":scope > .inspect-cue")) return;
      if (getComputedStyle(host).position === "static") host.style.position = "relative";
      var cue = document.createElement("span");
      cue.className = "inspect-cue"; cue.setAttribute("aria-hidden", "true");
      cue.textContent = "⌕ Inspect";
      host.appendChild(cue);
    });
  }
  var style = document.createElement("style");
  style.textContent =
    "img[data-inspectable=\"1\"]{cursor:zoom-in}" +
    ".inspect-wrap{display:block;position:relative}" +
    "body:has(.lightbox:not([hidden])) .bottomnav,body:has(.lightbox:not([hidden])) .topbar{display:none!important}.lightbox{height:100%!important;max-height:none!important;max-width:none!important;inset:0!important;z-index:1000;overflow:hidden!important;background:#050504}#lb-plaque{flex:0 1 auto;min-height:0;max-height:46dvh;overflow-y:auto;background:var(--bg-canvas,#f4ecd8)}.lightbox.lb-info-off .lb-stage{flex:1 1 auto!important;min-height:0} .inspect-cue{position:absolute;left:8px;top:8px;z-index:4;pointer-events:none;" +
    "min-height:32px;display:inline-flex;align-items:center;padding:4px 10px;border-radius:999px;" +
    "background:rgba(16,15,12,.88);border:1px solid rgba(255,255,255,.55);color:#fff;" +
    "font:700 13px/1.2 system-ui,sans-serif;text-shadow:0 1px 2px #000}" +
    ".lab-tp-card>.inspect-cue{left:18px;top:18px}" +
    "@media(max-width:640px){.inspect-cue{font-size:12px;padding:4px 8px}}";
  document.head.appendChild(style);

  var warmed = {}, warmKeep = [];
  document.addEventListener("pointerdown", function (e) {
    down = { x: e.clientX, y: e.clientY, t: Date.now() };
    /* lane6-v333: warm ONLY the up-to-1,920px rendition at touch-down,
       so zoom has better pixels ready. The original is never preloaded
       on spec: it used to download in parallel (competing with the
       rendition for the same phone bandwidth, and wasted entirely if
       the tap became a scroll). The inspector fetches the original on
       zoom/loupe intent. Data Saver skips the warm-up too. */
    try {
      var conn = navigator.connection;
      if (conn && (conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g")) return;
      var img = e.target && e.target.tagName === "IMG" ? e.target : null;
      if (img && isContent(img) && typeof window.hiResUrlFor === "function") {
        var it = resolveItem(img);
        if (it && it.m && !warmed[it.m.id]) {
          /* lane6-v335: hiResUrlFor(m,1920) is null for no-rendition
             sources, so the original is never warmed on spec. Wait
             120ms and require the tap still down / unmoved, so a
             scroll-start does not warm either; retain the Image in a
             small LRU so the load is not GC-cancelled. */
          var u = window.hiResUrlFor(it.m, 1920);
          if (u) {
            var sx = e.clientX, sy = e.clientY, warmId = it.m.id;
            setTimeout(function () {
              if (!down || Math.hypot(down.x - sx, down.y - sy) > 14) return;
              /* lane6-v338: mark warmed only when the warm actually
                 fires — a scroll-start used to burn the one warm-up
                 for that plate for the whole session. Wikimedia
                 serves CORS, so warm in CORS mode: the inspector's
                 fetch() of the same URL can then reuse the HTTP
                 cache instead of downloading the rendition twice. */
              warmed[warmId] = 1;
              var pre = new Image();
              if (/wikimedia\.org\//.test(u)) pre.crossOrigin = "anonymous";
              pre.referrerPolicy = "no-referrer"; pre.decoding = "async"; pre.src = u;
              warmKeep.push(pre); if (warmKeep.length > 4) warmKeep.shift();
            }, 120);
          }
        }
      }
    } catch (err) {}
  }, true);
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest(".star-btn,[data-star],#d-star,.inspect-btn,#lb-close,#lb-full,#lb-prev,#lb-next")) return;
    var img = null;
    var btn = t.closest("[data-inspect-image]");
    if (btn) {
      var stage = btn.closest("section,article,div") || document;
      img = first(stage, "#lab-stage-wrap img") || first(document, "#lab-stage-wrap img");
    } else if (t.tagName === "IMG") img = t;
    else if (t.classList && t.classList.contains("inspect-cue")) {
      img = first(t.parentElement, "img");
    }
    if (!img || !isContent(img)) return;
    if (down && Date.now() - down.t < 1200 &&
        Math.hypot(e.clientX - down.x, e.clientY - down.y) > 14) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    openFor(img);
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var fig = e.target && e.target.closest ? e.target.closest(".lab-reader-photo") : null;
    if (!fig) return;
    var img = first(fig, "img");
    if (!img || !isContent(img)) return;
    e.preventDefault(); e.stopPropagation(); openFor(img);
  }, true);

  /* lane6-v338: decorate only added subtrees. The old observer
     re-scanned every <img> in the document on every mutation batch
     that added one — quadratic on long card lists. */
  var queued = false, pendingRoots = [];
  function queueDecorate(root) {
    if (root && root.nodeType === 1) pendingRoots.push(root); /* DOMContentLoaded passes an Event */
    if (queued) return; queued = true;
    requestAnimationFrame(function () {
      queued = false;
      var roots = pendingRoots; pendingRoots = [];
      if (!roots.length) decorate(document);
      else roots.filter(function (r, i) {
        return roots.indexOf(r) === i &&
          !roots.some(function (o) { return o !== r && o.contains && o.contains(r); });
      }).forEach(function (r) { if (document.contains(r)) decorate(r); });
      watchFeatured();
    });
  }
  if (window.MutationObserver) {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var nodes = muts[i].addedNodes;
        for (var j = 0; j < nodes.length; j++) {
          var n = nodes[j];
          if (n.nodeType === 1 && (n.tagName === "IMG" || (n.querySelector && n.querySelector("img"))))
            queueDecorate(n);
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", queueDecorate);
  else queueDecorate();

  var featuredDone=false, featuredWatching=false;
  function fillFeatured(){
    if(featuredDone) return;
    var strip=document.getElementById("hero-strip");
    try{ var hp=document.getElementById("hero-photo"); if(hp&&!window.__atlasTextMode) hp.hidden=false; if(window.__fillHeroPhoto) window.__fillHeroPhoto(); if(hp&&hp.dataset.filled&&!window.__atlasTextMode) hp.hidden=false; }catch(e){}
    if(!strip||strip.children.length||typeof RECORDS==="undefined"||typeof visibleMedia!=="function"||typeof MEDIA_FILES==="undefined") return;
    var byColl={};
    RECORDS.forEach(function(r){ var m=visibleMedia(r).filter(function(x){return MEDIA_FILES[x.id]&&x.licence_status==="recorded"&&!x.is_ai_generated;})[0]; if(m) (byColl[r.collection]=byColl[r.collection]||[]).push({r:r,m:m}); });
    var colls=Object.keys(byColl).sort(), now=new Date(), doy=Math.floor((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(now.getFullYear(),0,0))/86400000), seed=doy*31+7;
    colls.forEach(function(c){var a=byColl[c];if(a.length>1){var off=seed%a.length;byColl[c]=a.slice(off).concat(a.slice(0,off));}});
    var picks=[],i=0;
    while(picks.length<12){var progressed=false;for(var j=0;j<colls.length&&picks.length<12;j++){var a=byColl[colls[j]];if(i<a.length){picks.push(a[i]);progressed=true;}}if(!progressed)break;i++;}
    if(!picks.length){ setTimeout(fillFeatured,2000); return; } featuredDone=true;
    strip.innerHTML=picks.map(function(p){return '<button class="hstrip-tile" data-open="'+esc(p.r.id)+'"><img '+mediaImgAttrs(p.m)+' alt="'+esc(mediaAlt(p.m,p.r))+'" loading="lazy" decoding="async" /><span>'+esc(p.r.title)+'</span><span class="hstrip-credit">'+esc(creditLabel(p.m))+' '+licBadge(p.m,true)+'</span></button>';}).join("");
    strip.querySelectorAll("[data-open]").forEach(function(b){b.addEventListener("click",function(){openRecord(b.getAttribute("data-open"));});});
    decorate(strip);
  }
  function watchFeatured(){
    if(featuredWatching||featuredDone) return; featuredWatching=true;
    var targets=[document.getElementById("hero-strip"),document.getElementById("hero-photo")].filter(Boolean);
    if(!targets.length) return;
    function go(){ if(window.__atlasEnsureMedia&&!window.__atlasMediaReady) window.__atlasEnsureMedia().then(fillFeatured,fillFeatured); else fillFeatured(); }
    if("IntersectionObserver" in window){ var io=new IntersectionObserver(function(es){ if(es.some(function(e){return e.isIntersecting;})){io.disconnect();go();} },{rootMargin:"600px"}); targets.forEach(function(t){io.observe(t);}); }
    else go();
    /* lane6-v336: no unconditional timer/scroll go() — on a record
       deep link Explore is hidden and the timer fetched the 874 KB
       media shard for a strip nobody could see. The IO above fires
       when the hero/strip actually approach the viewport. */
  }
  window.__atlasInspectAll = { decorate: decorate, openFor: openFor, isContent: isContent,
    resolveItem: resolveItem, galleryItems: galleryItems };
})();
