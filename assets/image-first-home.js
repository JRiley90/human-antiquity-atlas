/* Atlas v328 image-first home.
   Best-history-app pattern, Atlas evidence rules: one exact photograph first,
   one primary action, then search/starts. This layer only re-parents existing
   home surfaces; it fetches nothing, changes no counts/data, and preserves the
   carousel caption, credit, licence, filters and universal inspector/loupe. */
(function(){
"use strict";
var shell,controls,observer,queued=false;

function style(){
 if(document.getElementById("ifh-style"))return;
 var st=document.createElement("style");st.id="ifh-style";
 st.textContent=
 "#image-first-home{margin:8px 0 18px;border:1px solid rgba(200,170,90,.55);border-radius:18px;overflow:hidden;background:linear-gradient(160deg,#241c12,#171410);color:#f3ead8;box-shadow:0 18px 42px rgba(35,24,10,.22)}"+
 "#image-first-home .ifh-controls{padding:14px;display:flex;flex-direction:column;gap:12px;min-width:0}"+
 "#image-first-home #hero-photo{margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:#171410!important;box-shadow:none!important;min-height:300px;display:flex;flex-direction:column}"+
 "#image-first-home #hero-photo:empty{align-items:center;justify-content:center;background:linear-gradient(145deg,#2a2115,#171410)!important}"+
 "#image-first-home #hero-photo:empty::before{content:'Loading an exact, licence-checked photograph…';padding:24px;text-align:center;color:#e8dcc2;font:600 15px/1.45 system-ui,sans-serif}"+
 "#image-first-home .hcar-stage{height:min(58dvh,540px)!important;max-height:none!important;background:#100d09}"+
 "#image-first-home .hslide-open,#image-first-home .hslide-open img{height:100%!important;max-height:none!important}"+
 "#image-first-home .hslide-open img{width:100%;object-fit:cover}"+
 "#image-first-home #hero-photo figcaption{order:2;padding:12px 14px 4px!important}"+
 "#image-first-home .hslide-title{font-size:clamp(1.25rem,5vw,1.7rem);line-height:1.15}"+
 "#image-first-home .hcar-ui{order:3;padding:4px 10px 8px}"+
 "#image-first-home .hcar-filters{order:4;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));overflow-x:visible;padding:4px 10px 10px;gap:8px;max-width:100%}"+
 "#image-first-home .hcar-chip{min-width:0;min-height:44px;white-space:normal;line-height:1.25;text-align:center;overflow-wrap:anywhere}"+
 "#image-first-home .hcar-chip:first-child{grid-column:1/-1}"+
 "#image-first-home .ifh-count{order:5;margin:0 14px 12px;border-top:1px solid rgba(200,170,90,.28);padding-top:8px}"+
 "#image-first-home .ifh-count summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:700}"+
 "#image-first-home .hcar-count-note{margin:0;padding:0 0 8px}"+
 "#image-first-home #b326-card-home,#image-first-home #c25-strip,#image-first-home #v313-card{margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;color:inherit!important;box-shadow:none!important;content-visibility:visible!important}"+
 "#image-first-home #b326-card-home{order:1}#image-first-home #c25-strip{order:2;border-top:1px solid rgba(200,170,90,.28)!important;padding-top:12px!important}#image-first-home #v313-card{order:3;border-top:1px solid rgba(200,170,90,.28)!important;padding-top:4px!important}"+
 "#image-first-home #b326-card-home h2{font-size:1.35rem;line-height:1.15;margin:0 0 4px}"+
 "#image-first-home #c25-strip h2{font-size:1.05rem;margin:0 0 4px}"+
 "#image-first-home #v313-card h2{display:none}"+
 "#image-first-home .v313-more>summary,#image-first-home .c25-more>summary,#image-first-home .b326-more>summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:700}"+
 "#image-first-home button,#image-first-home a.c25-btn,#image-first-home summary{-webkit-tap-highlight-color:transparent}"+
 "#image-first-home :focus-visible{outline:3px solid #e8c877;outline-offset:2px}"+
 ".ifh-large-text{align-self:flex-start;min-height:44px}"+
 "@media(min-width:900px){#image-first-home{display:grid;grid-template-columns:minmax(0,1.28fr) minmax(320px,.72fr);align-items:stretch}#image-first-home #hero-photo{min-height:560px}#image-first-home .hcar-stage{flex:1;height:auto!important;min-height:390px}#image-first-home .ifh-controls{justify-content:center;padding:22px}}"+
 "@media(max-width:640px){#image-first-home{margin-top:4px;border-radius:14px}#image-first-home #hero-photo{min-height:270px}#image-first-home .hcar-stage{height:min(46dvh,390px)!important}#image-first-home .ifh-controls{padding:12px}#image-first-home #b326-card-home .b326-muted{display:none}#image-first-home #c25-strip p{display:none}}"+
 "@media(prefers-reduced-motion:reduce){#image-first-home *{transition:none!important;animation:none!important}}";
 document.head.appendChild(st);
}

function ensureShell(){
 style();
 var host=document.getElementById("view-explore");
 if(!host)return null;
 shell=document.getElementById("image-first-home");
 if(!shell){
  shell=document.createElement("section");
  shell.id="image-first-home";
  shell.setAttribute("aria-label","Start with a photograph, today's discovery and search");
  controls=document.createElement("div");
  controls.className="ifh-controls";
  shell.appendChild(controls);
  host.insertBefore(shell,host.firstChild);
 }else{
  controls=shell.querySelector(".ifh-controls");
 }
 return shell;
}

function movePhoto(){
 var photo=document.getElementById("hero-photo");
 /* lane6-v336: swap the static photo reserve for the real figure in
    the same box — inserting before controls pushed them 940px. */
 var reserve=shell&&shell.querySelector(".lane6-photo-reserve");
 if(photo&&reserve&&photo.parentNode!==shell)reserve.replaceWith(photo);
 else if(photo&&photo.parentNode!==shell)shell.insertBefore(photo,controls);
 var note=shell&&shell.querySelector(".hcar-count-note");
 if(note&&!note.closest(".ifh-count")){
  var details=document.createElement("details");
  details.className="ifh-count";
  var summary=document.createElement("summary");
  summary.textContent="About these photographs & counts";
  note.parentNode.insertBefore(details,note);
  details.appendChild(summary);
  details.appendChild(note);
 }
}

function tidyVerified(card){
 var daily=card.querySelector('[data-v313="daily"]');
 if(daily)daily.remove(); /* Today in Deep Time is the one daily entry. */
 var summary=card.querySelector(".v313-more>summary");
 if(summary)summary.textContent="How labels work · compare, map list & datasets";
 var intro=card.querySelector(":scope > p");
 var details=card.querySelector(".v313-more");
 if(intro&&details&&intro.parentNode===card)details.insertBefore(intro,details.children[1]||null);
}

function merge(){
 queued=false;
 if(!ensureShell())return;
 /* lane6-v336: static shell from index.html — drop the loading line
    once the real surfaces start landing in it. */
 if(shell.hasAttribute("data-lane6-placeholder")){
  shell.removeAttribute("data-lane6-placeholder");
  var loading=shell.querySelector(".lane6-home-loading");
  if(loading)loading.remove();
 }
 movePhoto();
 ["b326-card-home","c25-strip","v313-card"].forEach(function(id){
  var card=document.getElementById(id);
  if(!card)return;
  if(id==="v313-card")tidyVerified(card);
  if(card.parentNode!==controls)controls.appendChild(card);
 });
 var large=document.getElementById("large-text-toggle");
 if(large&&large.parentNode!==controls){
  large.classList.add("ifh-large-text");
  controls.appendChild(large);
 }
 var duplicateSearch=document.getElementById("hero-search-door");
 if(duplicateSearch)duplicateSearch.hidden=true;
}
function queue(){
 if(queued)return;queued=true;
 if(window.requestAnimationFrame)requestAnimationFrame(merge);
 else setTimeout(merge,0);
}
function init(){
 merge();
 observer=new MutationObserver(queue);
 observer.observe(document.getElementById("view-explore")||document.body,{childList:true,subtree:true});
 /* The three legacy cards mount on timers/idle; stop observing once merged
    so this layer adds no permanent mutation cost. */
 setTimeout(function(){
  merge();
  if(observer)observer.disconnect();
 },5000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
window.__atlasImageFirstHome={version:"v328",merge:merge};
})();
