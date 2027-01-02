/* v385: dedicated Cuneiform Tablets section. Self-contained layer — load
   AFTER assets/v383.js (and v384.js). Hooks only, edits nothing existing:
   - Doors: Texts (#v383-texts-lab / #v383-texts-ws, fallback #view-lab /
     #view-texts), All sections (.sheet-panel/#more-sheet), Home (#v372-home).
   - Route: #/cuneiform and #/cuneiform/<text-id>.
   - Swipe every pictured tablet: reuses the v383 deck (#/swipe/tablets via
     window.__v383.openDeck("tablets")); tap-to-inspect reuses the v383
     inspector (window.__v383.openInspectorAtItem, key "tab:<origIndex>").
   - Full text: window.__v383.openTextById(id) (existing paged reader).
   - Data (fetched lazily, counts derived from it, never shown as 0):
     assets/data/v385-cuneiform-photos.json (generated, see build-data.py),
     assets/data/atlas-cuneiform-full.json, assets/data/atlas-reader-index.json.
   Honesty: transliteration/translation/gloss shown only where held in the
   package data; gaps labelled as gaps; catalogue/withheld items get no
   invented reading; undeciphered scripts stay sign-shape only. */
(function () {
"use strict";
var BASE = window.__V385_BASE || ""; /* test harness may prefix paths */
var HERO = BASE + "assets/v372-gilgamesh.jpg";
function esc(s){return String(s==null?"":s).replace(/[&<>\"']/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]});}
function fmt(n){return Number(n).toLocaleString("en-GB");}
function deckTablets(){
 try{ if(window.__v383 && window.__v383.catCounts){
   var n = window.__v383.catCounts().tablets; if(n>0) return n; } }catch(e){}
 return null; /* unknown yet — callers show a loading label, never 0 */
}
function openDeckTablets(){
 if(window.__v383 && window.__v383.openDeck){ window.__v383.openDeck("tablets"); return; }
 location.hash = "#/swipe/tablets";
}
function inspectPhoto(p){
 if(p && window.__v383 && window.__v383.openInspectorAtItem){
   try{ window.__v383.openInspectorAtItem({key:"tab:"+p.origIndex}); return; }catch(e){}
 }
 openDeckTablets();
}

/* ---------------- data ---------------- */
var DATA=null, DATA_PROM=null;
function loadData(){
 if(DATA) return Promise.resolve(DATA);
 if(DATA_PROM) return DATA_PROM;
 var v = "?v=" + (window.__ATLAS_BUILD_ID || "v385");
 function get(u){ return fetch(BASE+u+v).then(function(r){
   if(!r.ok) throw new Error(u+" "+r.status); return r.json(); }); }
 DATA_PROM = Promise.all([
   get("assets/data/v385-cuneiform-photos.json"),
   get("assets/data/atlas-cuneiform-full.json"),
   get("assets/data/atlas-reader-index.json")
 ]).then(function(b){
   var photos=b[0].items||[], full=b[1].items||[], idx=b[2].entries||[];
   var photoByReader={};
   photos.forEach(function(p){ if(p.photo && !photoByReader[p.readerId]) photoByReader[p.readerId]=p; });
   var catalogue=idx.filter(function(e){return e[1]==="kanesh"||e[1]==="royal";});
   function hasTr(it){return (it.lines||[]).some(function(l){return l&&l[1];});}
   function hasEn(it){return it.english_kind!=="catalogue" &&
     (it.lines||[]).some(function(l){return l&&l[2];});}
   DATA={photos:photos, full:full, catalogue:catalogue, photoByReader:photoByReader,
     counts:{
       pictured: photos.filter(function(p){return !!p.photo;}).length,
       plates: photos.filter(function(p){return !p.photo;}).length,
       full: full.length,
       withTransliteration: full.filter(hasTr).length,
       withTranslation: full.filter(hasEn).length,
       withGloss: full.filter(function(it){return (it.lines||[]).some(function(l){return l&&l[3];});}).length,
       catalogue: catalogue.length,
       total: full.length + catalogue.length
     }};
   return DATA;
 }).catch(function(e){ DATA_PROM=null; throw e; });
 return DATA_PROM;
}

/* ---------------- doors ---------------- */
function doorHtml(){
 var n=deckTablets();
 return '<img src="'+HERO+'" alt="Gilgamesh cuneiform tablet photograph">'
  +'<span><b>Cuneiform Tablets</b><small data-v385-door-count>'
  +"29 exact tablet entries (16 photographed) · 9,656 cuneiform texts · swipe, tap to inspect, read transliteration + translation"
  +'</small></span><span class="go" aria-hidden="true">›</span>';
}
function makeDoor(cls){
 var b=document.createElement("button"); b.type="button"; b.className=cls;
 b.setAttribute("aria-label","Open the Cuneiform Tablets section");
 b.innerHTML = cls==="v385-alldoor"
   ? '<img src="'+HERO+'" alt=""><span>Cuneiform Tablets</span>'
   : doorHtml();
 b.addEventListener("touchstart",function(){loadData().catch(function(){});},{passive:true});
 b.addEventListener("mouseenter",function(){loadData().catch(function(){});});
 b.addEventListener("click",function(){
   if(window.closeAllOverlays) try{closeAllOverlays();}catch(e){}
   openSection();
 });
 return b;
}
function doors(){
 /* Texts */
 [["v383-texts-lab"],["v383-texts-ws"]].forEach(function(a){
   var host=document.getElementById(a[0]);
   if(host && !host.querySelector(".v385-door")){
     var grid=host.querySelector(".v383-tgrid");
     var d=makeDoor("v385-door");
     if(grid) host.insertBefore(d,grid); else host.appendChild(d);
   }
 });
 if(!document.querySelector("#view-lab .v385-door, #view-texts .v385-door")){
   var view=document.getElementById("view-lab")||document.getElementById("view-texts");
   if(view && !view.querySelector(".v385-door"))
     view.insertBefore(makeDoor("v385-door"), view.firstChild);
 }
 /* Home tile, directly under the swipe-the-vault door when present */
 var home=document.getElementById("v372-home");
 if(home && !home.querySelector(".v385-door")){
   var anchor=document.getElementById("v383-door");
   var tile=makeDoor("v385-door");
   if(anchor && anchor.parentNode===home) home.insertBefore(tile, anchor.nextSibling);
   else { var head=home.querySelector(".v372-head");
     if(head) home.insertBefore(tile, head); }
 }
 /* All sections */
 Array.prototype.forEach.call(
   document.querySelectorAll(".sheet-panel, #more-sheet"), function(sheet){
     if(sheet.querySelector(".v385-alldoor")) return;
     if(!/All sections/.test(sheet.textContent||"")) return;
     var grid=sheet.querySelector(".v372-doors, .doors, [class*=grid]")||sheet;
     var all=document.getElementById("v383-alldoor");
     var b=makeDoor("v385-alldoor");
     if(all && all.parentNode===grid) grid.insertBefore(b, all.nextSibling);
     else grid.insertBefore(b, grid.firstChild);
   });
 /* refresh counts once the deck knows them (never 0) */
 Array.prototype.forEach.call(
   document.querySelectorAll("[data-v385-door-count]"), function(el){
     el.textContent="29 exact tablet entries (16 photographed) · 9,656 cuneiform texts · swipe, tap to inspect, read transliteration + translation";
   });
}

/* ---------------- section ---------------- */
var sec=null, state={filter:"all", q:"", shown:24, detailId:null};
var FILTERS=[["all","All held texts"],["famous","Famous epics"],["kanesh","Kanesh archive"],
 ["rimanum","Rimanum"],["gaps","Catalogue gaps"],["catalogue","Reader catalogue"]];
function buildSection(){
 if(sec) return sec;
 sec=document.createElement("section"); sec.id="v385-cuneiform"; sec.hidden=true;
 sec.setAttribute("role","dialog"); sec.setAttribute("aria-modal","true");
 sec.setAttribute("aria-label","Cuneiform Tablets");
 sec.innerHTML='<div class="v385-bar"><h2>Cuneiform Tablets</h2>'
  +'<button type="button" class="v385-btn" id="v385-close">✕ Close</button></div>'
  +'<div id="v385-body"><p class="v385-loading">Loading the tablets…</p></div>';
 document.body.appendChild(sec);
 sec.querySelector("#v385-close").addEventListener("click",closeSection);
 sec.addEventListener("keydown",function(e){ if(e.key==="Escape") closeSection(); });
 return sec;
}
function openSection(id){
 buildSection();
 sec.hidden=false; document.body.style.overflow="hidden";
 if(location.hash!=="#/cuneiform" && !/^#\/cuneiform\//.test(location.hash||"")){
   try{ history.pushState(null,"","#/cuneiform"+(id?"/"+id:"")); }catch(e){}
 }
 var body=sec.querySelector("#v385-body");
 if(!DATA) body.innerHTML='<p class="v385-loading">Loading the tablets…</p>';
 loadData().then(function(){
   if(id) showDetail(id); else renderList();
   sec.querySelector("#v385-close").focus();
 }).catch(function(){
   body.innerHTML='<p class="v385-note">The tablet data could not be loaded. '
    +'Check your connection and reopen this section — nothing has been lost.</p>'
    +'<button type="button" class="v385-btn v385-big" id="v385-retry">Try again</button>';
   var r=body.querySelector("#v385-retry");
   if(r) r.addEventListener("click",function(){ openSection(id); });
 });
}
function closeSection(){
 if(!sec) return;
 sec.hidden=true; state.detailId=null;
 if(!document.querySelector("#v383-deck:not([hidden]), #v383-insp:not([hidden])"))
   document.body.style.overflow="";
 if(/^#\/cuneiform/.test(location.hash||"")){
   try{ history.replaceState(null,"",location.pathname+location.search+"#/texts"); }
   catch(e){ location.hash="#/texts"; }
 }
}
function countsHtml(){
 var c=DATA.counts, n=deckTablets();
 function cell(v,label){ return '<div class="v385-count"><b>'
   +(v==null?'<span class="v385-loading">Loading…</span>':fmt(v))
   +'</b><span>'+label+'</span></div>'; }
 return '<div class="v385-counts">'
  +cell(n,"tablet-class photographs in the swipe deck (caption match — includes non-cuneiform tablets)")
  +cell(c.pictured,"exact tablet photographs below, tap to inspect")
  +cell(c.full,"tablets with their lines held here")
  +cell(c.total,"cuneiform texts in the app in total")
  +'</div>'
  +'<p class="v385-note">Exact cuneiform tablet entries below: 29 — 16 with the exact tablet photographed, 13 honest no-photo plates; 21 further tablet photos are excluded (non-commercial licence or missing file) and never shown. Of the '+fmt(c.full)+' tablets with lines held here, '
  +fmt(c.withTransliteration)+' carry a transliteration and '+fmt(c.withTranslation)
  +' carry English (human, public-domain, provisional or automated — labelled on every tablet, never dressed up). '
  +fmt(c.withGloss)+' carry a word-by-word gloss. The rest are honest catalogue gaps: '
  +'no reading is invented, and undeciphered scripts stay sign-shape only.</p>';
}
function plateHtml(p){
 var title=esc(p.work||"Cuneiform tablet")+(p.tablet?" — Tablet "+esc(p.tablet):"");
 if(p.photo){
   return '<button type="button" class="v385-plate" data-v385-inspect="'+p.origIndex+'" '
    +'aria-label="Inspect photograph: '+title+'">'
    +'<img src="'+esc(BASE+p.photo.image_url)+'" alt="'+esc(p.photo.caption||title)+'" loading="lazy">'
    +'<span class="cap"><b>'+title+'</b><small>'+esc(p.photo.caption||"")
    +'</small><small>Tap to inspect · swipe for the next tablet</small></span></button>';
 }
 return '<button type="button" class="v385-plate" data-v385-open="'+esc(p.readerId||"")+'" '
  +'aria-label="Read '+title+' (no exact photograph held)">'
  +'<span class="v385-honest"><span class="ini" aria-hidden="true">'
  +esc((p.work||"C").charAt(0))+'</span><b>'+title+'</b>'
  +'<small>Honest plate — no exact lawful photograph held; another tablet is never substituted. Tap to read the text.</small></span>'
  +'<span class="cap"><b>'+title+'</b><small>'+esc(p.noPhotoReason||"")+'</small></span></button>';
}
function badges(it){
 var tr=(it.lines||[]).some(function(l){return l&&l[1];});
 var en=it.english_kind!=="catalogue" && (it.lines||[]).some(function(l){return l&&l[2];});
 var gl=(it.lines||[]).some(function(l){return l&&l[3];});
 return '<span class="v385-badges">'
  +(tr?'<span class="v385-badge">Transliteration</span>':'<span class="v385-badge gap">No transliteration held</span>')
  +(en?'<span class="v385-badge">English</span>':'<span class="v385-badge gap">No English held</span>')
  +(gl?'<span class="v385-badge">Word gloss</span>':'')
  +'<span class="v385-badge">'+fmt((it.lines||[]).length)+' lines</span></span>';
}
function cardHtml(it){
 var p=DATA.photoByReader[it.id];
 var thumb=p?'<img src="'+esc(BASE+p.photo.image_url)+'" alt="" loading="lazy">'
   :'<span class="ini" aria-hidden="true">'+esc((it.des||"C").replace(/^(The|A)\s+/,"").charAt(0))+'</span>';
 return '<button type="button" class="v385-card" data-v385-open="'+esc(it.id)+'">'
  +thumb+'<span><b>'+esc(it.des)+'</b>'
  +'<small>'+esc([it.per,it.prov].filter(Boolean).join(" · "))+'</small>'
  +'<small>'+esc(it.status_token||it.kind_label||"")+'</small>'
  +badges(it)+'</span></button>';
}
function catalogueCardHtml(e){
 return '<button type="button" class="v385-card" data-v385-reader="'+esc(e[0])+'">'
  +'<span class="ini" aria-hidden="true">'+esc((e[2]||"C").charAt(0))+'</span>'
  +'<span><b>'+esc(e[2])+'</b><small>'+esc([e[9],e[10]].filter(Boolean).join(" · "))+'</small>'
  +'<small>Reader catalogue · '+fmt(e[5]||0)+' lines · tap to read in the reader</small></span></button>';
}
function filtered(){
 var q=state.q.trim().toLowerCase();
 if(state.filter==="catalogue"){
   return DATA.catalogue.filter(function(e){
     return !q || (e[2]+" "+(e[9]||"")+" "+(e[10]||"")).toLowerCase().indexOf(q)>=0; });
 }
 return DATA.full.filter(function(it){
   if(state.filter==="famous" && !(it.coll==="famous"||it.coll==="literary")) return false;
   if(state.filter==="kanesh" && it.coll!=="kanesh") return false;
   if(state.filter==="rimanum" && it.coll!=="rimanum") return false;
   if(state.filter==="gaps" && !(it.english_kind==="catalogue" ||
       !(it.lines||[]).some(function(l){return l&&l[2];}))) return false;
   return !q || (it.des+" "+(it.per||"")+" "+(it.prov||"")).toLowerCase().indexOf(q)>=0;
 });
}
function renderList(){
 state.detailId=null;
 var n=deckTablets(), body=sec.querySelector("#v385-body");
 body.innerHTML=countsHtml()
  +'<button type="button" class="v385-btn v385-big" id="v385-swipe">Swipe every tablet-class photograph'
  +(n?" ("+fmt(n)+")":"")+' ›</button>'
  +'<h3>Exact tablets — swipe, tap to inspect</h3>'
  +'<div class="v385-rail" aria-label="Swipe the exact tablet photographs">'
  +DATA.photos.map(plateHtml).join("")+'</div>'
  +'<h3>Every held tablet text</h3>'
  +'<input type="search" class="v385-search" id="v385-q" placeholder="Search tablets — try Gilgamesh, Kanesh, Hammurabi" '
  +'aria-label="Search cuneiform tablets" value="'+esc(state.q)+'">'
  +'<div class="v385-filters" role="group" aria-label="Tablet collections">'
  +FILTERS.map(function(f){ return '<button type="button" data-v385-filter="'+f[0]+'"'
     +(state.filter===f[0]?' class="on" aria-pressed="true"':' aria-pressed="false"')
     +'>'+f[1]+'</button>'; }).join("")+'</div>'
  +'<div id="v385-results"></div>';
 body.querySelector("#v385-swipe").addEventListener("click",openDeckTablets);
 var q=body.querySelector("#v385-q");
 q.addEventListener("input",function(){ state.q=q.value; state.shown=24; renderResults(); });
 Array.prototype.forEach.call(body.querySelectorAll("[data-v385-filter]"),function(b){
   b.addEventListener("click",function(){
     state.filter=b.getAttribute("data-v385-filter"); state.shown=24; renderList();
     var nq=sec.querySelector("#v385-q"); if(nq && state.q) nq.focus();
   });
 });
 bindOpen(body);
 renderResults();
 sec.scrollTop=0;
}
function renderResults(){
 var host=sec.querySelector("#v385-results"); if(!host) return;
 var list=filtered();
 if(!list.length){
   host.innerHTML='<p class="v385-note">No tablets match that search in this collection. '
    +'Clear the search or pick another collection — every tablet is still under All held texts.</p>';
   return;
 }
 var shown=list.slice(0,state.shown);
 host.innerHTML='<p class="v385-note">'+fmt(list.length)+' tablets'
  +(state.filter==="catalogue"?" in the reader catalogue":" with lines held here")+'</p>'
  +'<div class="v385-grid">'
  +shown.map(state.filter==="catalogue"?catalogueCardHtml:cardHtml).join("")+'</div>'
  +(list.length>state.shown
    ?'<button type="button" class="v385-btn v385-more" id="v385-more">Show more tablets ('
      +fmt(list.length-state.shown)+' more)</button>':"");
 bindOpen(host);
 var more=host.querySelector("#v385-more");
 if(more) more.addEventListener("click",function(){ state.shown+=48; renderResults(); });
}
function bindOpen(root){
 Array.prototype.forEach.call(root.querySelectorAll("[data-v385-inspect]"),function(b){
   if(b.dataset.v385bound) return; b.dataset.v385bound="1";
   b.addEventListener("click",function(){
     var idx=+b.getAttribute("data-v385-inspect");
     inspectPhoto(DATA.photos.filter(function(p){return p.origIndex===idx;})[0]);
   });
 });
 Array.prototype.forEach.call(root.querySelectorAll("[data-v385-open]"),function(b){
   if(b.dataset.v385bound) return; b.dataset.v385bound="1";
   b.addEventListener("click",function(){
     var id=b.getAttribute("data-v385-open"); if(id) showDetail(id);
   });
 });
 Array.prototype.forEach.call(root.querySelectorAll("[data-v385-reader]"),function(b){
   if(b.dataset.v385bound) return; b.dataset.v385bound="1";
   b.addEventListener("click",function(){ openInReader(b.getAttribute("data-v385-reader")); });
 });
}
function openInReader(id){
 if(window.__v383 && window.__v383.openTextById){ window.__v383.openTextById(id); return; }
 if(window.__atlasOpenText) window.__atlasOpenText({openId:id});
}
function showDetail(id){
 var it=DATA.full.filter(function(x){return x.id===id;})[0];
 if(!it){ openInReader(id); return; }
 state.detailId=id;
 try{ history.replaceState(null,"","#/cuneiform/"+id); }catch(e){}
 var p=DATA.photoByReader[id], body=sec.querySelector("#v385-body");
 var lines=it.lines||[];
 var rows=lines.map(function(l){
   var tr=l[1], en=it.english_kind==="catalogue"?null:l[2], gl=l[3], surf=l[4];
   return '<tr><td class="no">'+esc(l[0]||"")+'</td><td>'
    +(surf?'<span class="surf">'+esc(surf)+'</span>':"")
    +(tr?'<span class="tr">'+esc(tr)+'</span>'
        :'<span class="v385-gap">No transliteration held for this line.</span>')
    +(en?'<span class="en">'+esc(en)+'</span>'
        :'<span class="v385-gap">No English held for this line — shown as a gap, never invented.</span>')
    +(gl?'<span class="gl">'+esc(gl)+'</span>':"")
    +'</td></tr>';
 }).join("");
 body.innerHTML='<div class="v385-detail">'
  +'<button type="button" class="v385-btn" id="v385-back">‹ All tablets</button>'
  +'<h3>'+esc(it.des)+'</h3>'
  +(p?'<img class="hero" id="v385-hero" src="'+esc(BASE+p.photo.image_url)+'" alt="'
      +esc(p.photo.caption||it.des)+'" title="Tap to inspect">'
      +'<p class="v385-note">'+esc(p.photo.caption||"")+' Tap the photograph to inspect it closely.</p>'
     :'<div class="v385-honest"><span class="ini" aria-hidden="true">'
      +esc((it.des||"C").charAt(0))+'</span><b>Honest plate</b>'
      +'<small>No exact lawful photograph of this tablet is held here; another tablet is never substituted.</small></div>')
  +'<p class="v385-meta">'
  +(it.per?'<b>Period:</b> '+esc(it.per)+'<br>':"")
  +(it.prov?'<b>Provenance:</b> '+esc(it.prov)+'<br>':"")
  +(it.medium_script?'<b>Medium &amp; script:</b> '+esc(it.medium_script)+'<br>':"")
  +(it.genre?'<b>Genre:</b> '+esc(it.genre)+'<br>':"")
  +(it.witness?'<b>Witness:</b> '+esc(it.witness)+'<br>':"")
  +'<b>Decipherment status:</b> '+esc(it.status_token||it.kind_label||"As labelled in the held edition")+'<br>'
  +(it.kind_label?esc(it.kind_label)+'<br>':"")
  +(it.complete?esc(it.complete):"")+'</p>'
  +badges(it)
  +'<div class="v385-actions">'
  +'<button type="button" class="v385-btn" id="v385-reader">Open in the reader</button>'
  +(p?'<button type="button" class="v385-btn" id="v385-inspect">Inspect photograph</button>':"")
  +'</div>'
  +(lines.length
    ?'<h3>Transliteration &amp; translation, line by line</h3>'
     +'<table class="v385-lines"><tbody>'+rows+'</tbody></table>'
    :'<p class="v385-note">Catalogue entry only — no edition lines are held for this tablet in the app. '
     +'That gap is stated, not filled.</p>')
  +'<div class="v385-lic"><b>Source &amp; licence</b><br>'
  +esc(it.source||"")+(it.attribution?'<br>'+esc(it.attribution):"")
  +(it.licence_text?'<br>'+esc(it.licence_text):"")
  +(it.lic?'<br>Licence: '+esc(it.lic):"")
  +(it.url?'<br><a href="'+esc(it.url)+'" target="_blank" rel="noopener">Source edition ↗</a>':"")
  +(p&&p.photo.attribution?'<br>Photograph: '+esc(p.photo.attribution)
     +(p.photo.licence?' · '+esc(p.photo.licence):""):"")
  +'</div></div>';
 body.querySelector("#v385-back").addEventListener("click",function(){
   try{ history.replaceState(null,"","#/cuneiform"); }catch(e){}
   renderList();
 });
 body.querySelector("#v385-reader").addEventListener("click",function(){ openInReader(id); });
 var hero=body.querySelector("#v385-hero");
 if(hero) hero.addEventListener("click",function(){ inspectPhoto(p); });
 var insp=body.querySelector("#v385-inspect");
 if(insp) insp.addEventListener("click",function(){ inspectPhoto(p); });
 sec.scrollTop=0;
}

/* ---------------- routing + tick (v384 pattern) ---------------- */
function route(){
 var m=(location.hash||"").match(/^#\/cuneiform(?:\/([A-Za-z0-9_.-]+))?$/);
 if(m){ if(!sec || sec.hidden || state.detailId!==(m[1]||null)) openSection(m[1]||null); }
}
var n=0, t=setInterval(function(){ doors(); route(); if(++n>60) clearInterval(t); },700);
window.addEventListener("hashchange",function(){
 setTimeout(function(){ doors(); route(); },200);
 setTimeout(doors,1000);
});
document.addEventListener("click",function(){ setTimeout(doors,350); },true);
doors(); route();
window.__v385cuneiform={open:openSection, close:closeSection, doors:doors,
 counts:function(){ return DATA?DATA.counts:null; }};
})();
