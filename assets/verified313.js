/* Atlas v313 verified-report layer (31 Dec 2026) — additive, lazy, no boot fetch.
   Competitor parity: 10-second card, compare, daily record, external IDs.
   Accessibility: map list alternative, slider aria-valuetext, search/onboarding names.
   Phone: lazy hydration + CLS guards (reserved image boxes, content-visibility). */
(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function yr(y){if(y==null)return"date not securely known";return y<0?Math.abs(y)+" BCE":y+" CE";}
var core=null,coreP=null;
function loadCore(){ /* only on user tap: lazy hydration, never at boot */
 if(core)return Promise.resolve(core); if(coreP)return coreP;
 /* lane6-v338: reuse the critic layer's core load instead of
    downloading and parsing the same core index a second time. */
 if(window.__atlasCritic25&&window.__atlasCritic25.loadCore){coreP=window.__atlasCritic25.loadCore().then(function(c){core=c;return c;});return coreP;}
 coreP=fetch("assets/data/atlas-core-index.json?v="+(window.__ATLAS_BUILD_ID||""))
  .then(function(r){if(!r.ok)throw new Error("index "+r.status);return r.json();})
  .then(function(d){var cols=d.columns;
   core={counts:d.counts,records:d.records.map(function(row){var o={};cols.forEach(function(c,i){o[c]=row[i];});o.gradeName=d.classes[o.grade];return o;})};
   core.byId={};core.records.forEach(function(r){core.byId[r.id]=r;});return core;});
 return coreP;}

/* ---- CLS + lazy images: reserve boxes before load, defer offscreen ---- */
function guardImages(root){
 (root||document).querySelectorAll("img:not([data-v313])").forEach(function(img,i){
  img.setAttribute("data-v313","1");
  if(!img.getAttribute("loading"))img.setAttribute("loading",i<2?"eager":"lazy");
  img.setAttribute("decoding","async");
  if(!img.getAttribute("width")&&!img.style.aspectRatio)img.style.aspectRatio="4 / 3";
  if(!img.getAttribute("alt"))img.setAttribute("alt","");
 });}
var style=document.createElement("style");
style.textContent=".v313-card{border:1px solid var(--line2,#9994);border-radius:14px;padding:14px;margin:12px 0;content-visibility:auto;contain-intrinsic-size:auto 180px}"+
".v313-card h2{font-size:1.05rem;margin:0 0 6px}.v313-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}"+
".v313-btn{min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid var(--line2,#9996);background:transparent;color:inherit;cursor:pointer}"+
".v313-out{margin-top:10px}.v313-cmp{display:grid;grid-template-columns:1fr;gap:10px}@media(min-width:640px){.v313-cmp{grid-template-columns:1fr 1fr}}"+
".v313-list{max-height:50vh;overflow:auto}.v313-list li{min-height:44px}";
document.head.appendChild(style);

/* ---- search + onboarding naming (a11y) ---- */
function nameControls(){
 document.querySelectorAll('input[type="search"],input[placeholder*="earch" i]').forEach(function(inp){
  if(!inp.getAttribute("aria-label"))inp.setAttribute("aria-label","Search Atlas records by name, place or culture");
  inp.setAttribute("autocomplete","off");});
 document.querySelectorAll('[class*="onboard" i],[id*="onboard" i],[class*="tour" i]').forEach(function(el){
  if(!el.getAttribute("aria-label"))el.setAttribute("aria-label","Getting started with the Atlas");});
 document.querySelectorAll('input[type="range"]').forEach(function(sl){
  if(!sl.getAttribute("aria-label"))sl.setAttribute("aria-label","Year");
  function upd(){var y=+sl.value;sl.setAttribute("aria-valuetext",yr(y));}
  sl.addEventListener("input",upd);upd();});
}

/* ---- 10-second card + daily + compare + map list + external IDs ---- */
var DAILY=["great-pyramid-of-khufu","gobekli-tepe","biskupin-grod","kaymakli-underground-city",
 "silla-kingdom-gyeongju-gold-crowns-korea","grand-canal-of-china","aflaj-irrigation-systems-of-oman",
 "bronzelid-lead-isotope-database","shfa-swedish-rock-art-archive-3d","pacific-archaeology-radiocarbon-database"];
function dailyId(){var d=new Date();var n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
 return DAILY[n%DAILY.length];}
function extLinks(r){
 var q=encodeURIComponent(r.title.replace(/\s*[—-].*$/,""));
 return '<a href="https://www.wikidata.org/w/index.php?search='+q+'" target="_blank" rel="noopener">Wikidata</a> · '+
  '<a href="https://pleiades.stoa.org/search?SearchableText='+q+'" target="_blank" rel="noopener">Pleiades</a> · '+
  '<a href="https://whc.unesco.org/en/search/?criteria='+q+'" target="_blank" rel="noopener">UNESCO</a> · '+
  '<span>Atlas ID: <code>'+esc(r.id)+'</code></span>';}
function recCard(r){
 return "<h3>"+esc(r.title)+"</h3><p>"+esc(r.modern_country||"")+" · "+yr(r.dating_start)+
  (r.dating_end!=null&&r.dating_end!==r.dating_start?" – "+yr(r.dating_end):"")+" · "+esc(r.gradeName||"")+
  "<br>"+r.claim_count+" claims · "+r.source_count+" sources · "+r.media_count+" pictures</p>"+
  '<p><a href="#/record/'+esc(r.id)+'">Open record</a></p><p>External IDs: '+extLinks(r)+"</p>";}
function mount(){
 if(document.getElementById("v313-card"))return;
 var host=document.getElementById("view-explore")||document.body;
 var card=document.createElement("section");
 card.className="v313-card";card.id="v313-card";
 card.setAttribute("aria-label","Atlas in ten seconds");
 card.innerHTML="<h2>The Atlas in 10 seconds</h2>"+
  "<p>Ancient sites, texts and discoveries — graded claims, named sources. "+
  "Established means at least two distinct sources including a peer-reviewed or primary one, with a pinpoint. "+
  "Anything weaker says so, plainly.</p>"+
  '<details class="v313-more"><summary>Record of the day, compare, map list &amp; datasets</summary><div class="v313-row">'+
  '<button class="v313-btn" data-v313="daily">Record of the day</button>'+
  '<button class="v313-btn" data-v313="compare">Compare two records</button>'+
  '<button class="v313-btn" data-v313="maplist">Map as a list (accessible)</button>'+
  '<button class="v313-btn" data-v313="datasets">New open datasets</button></div></details>'+
  '<div class="v313-out" id="v313-out" aria-live="polite"></div>';
 var strip=document.getElementById("c25-strip");if(strip&&strip.parentNode===host)host.insertBefore(card,strip.nextSibling);else host.insertBefore(card,host.firstChild);
 card.addEventListener("click",function(e){
  var b=e.target.closest("[data-v313]");if(!b)return;
  var out=document.getElementById("v313-out");out.textContent="Loading…";
  loadCore().then(function(c){
   var mode=b.getAttribute("data-v313");
   if(mode==="daily"){var r=c.byId[dailyId()]||c.records[0];
    out.innerHTML="<h3>Record of the day</h3>"+recCard(r);}
   else if(mode==="datasets"){
    var ids=["bronzelid-lead-isotope-database","arch-i-scan-roman-finewares-dataset",
     "mothering-votive-figurines-database","shfa-swedish-rock-art-archive-3d",
     "pleistocene-rock-art-gis-dataset","pacific-archaeology-radiocarbon-database"];
    out.innerHTML="<h3>New open datasets (licence labelled, NC link-only)</h3>"+
     ids.map(function(id){return c.byId[id]?recCard(c.byId[id]):"";}).join("");}
   else if(mode==="maplist"){
    var pinned=c.records.filter(function(r){return r.latitude!=null;})
     .sort(function(a,b){return a.title.localeCompare(b.title);});
    out.innerHTML="<h3>Map records as a list ("+pinned.length+" located; unlocated records are never guessed onto the map)</h3>"+
     '<ul class="v313-list">'+pinned.slice(0,300).map(function(r){
      return '<li><a href="#/record/'+esc(r.id)+'">'+esc(r.title)+"</a> — "+esc(r.modern_country||"")+
       ", "+yr(r.dating_start)+"</li>";}).join("")+"</ul>"+
     (pinned.length>300?"<p>First 300 shown; search finds every record by name.</p>":"");}
   else if(mode==="compare"){
    var opts=c.records.slice().sort(function(a,b){return a.title.localeCompare(b.title);})
     .map(function(r){return '<option value="'+esc(r.id)+'">'+esc(r.title)+"</option>";}).join("");
    out.innerHTML='<h3>Compare two records</h3><div class="v313-cmp">'+
     '<label>First record<select id="v313-a" aria-label="First record to compare">'+opts+"</select></label>"+
     '<label>Second record<select id="v313-b" aria-label="Second record to compare">'+opts+"</select></label></div>"+
     '<div class="v313-cmp" id="v313-cmp-out"></div>';
    var sa=document.getElementById("v313-a"),sb=document.getElementById("v313-b");
    sa.value="biskupin-grod";sb.value="kaymakli-underground-city";
    function draw(){document.getElementById("v313-cmp-out").innerHTML=
      "<div>"+recCard(c.byId[sa.value])+"</div><div>"+recCard(c.byId[sb.value])+"</div>";}
    sa.addEventListener("change",draw);sb.addEventListener("change",draw);draw();}
  }).catch(function(err){out.textContent="Could not load the record index ("+err.message+"). The rest of the Atlas still works.";});
 });
}
function init(){guardImages();nameControls();mount();
 new MutationObserver(function(m){m.forEach(function(x){x.addedNodes.forEach(function(n){
  if(n.nodeType===1){guardImages(n);nameControls();}});});})
  .observe(document.body,{childList:true,subtree:true});}
if("requestIdleCallback" in window)requestIdleCallback(init,{timeout:2000});
else setTimeout(init,300);
})();
