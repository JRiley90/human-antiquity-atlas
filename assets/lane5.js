/* Lane5 v327: deep links, coverage denominators, recent search, journeys hub. Additive, deferred. */
(function(){
"use strict";
var ROUTES={map:"map",timeline:"timeline",graph:"graph",connections:"graph",photos:"photos",assistant:"assistant",ask:"assistant",listed:"listed",explore:"explore",home:"explore",texts:"texts",lab:"texts",reader:"texts"};
function go(view){
  var b=document.querySelector('[data-bnav="'+view+'"]')||document.querySelector('[data-nav="'+view+'"]')||document.querySelector('[data-more="'+view+'"]');
  if(b){b.click();return true;}
  return false;
}
function route(){
  var m=(location.hash||"").match(/^#\/([a-z]+)(?:\?(.*))?$/);
  if(!m||!ROUTES[m[1]])return;
  setTimeout(function(){go(ROUTES[m[1]]);},60);
}
window.addEventListener("hashchange",route);
function copyLink(hash,label){
  var url=location.origin+location.pathname+hash;
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(function(){label.textContent="Link copied";},function(){label.textContent=url;});}
  else label.textContent=url;
}
function strip(id,hostId,text,hash){
  var host=document.getElementById(hostId);
  if(!host||document.getElementById(id))return;
  var d=document.createElement("div");d.id=id;
  d.setAttribute("style","display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0;padding:10px 12px;border:1px solid var(--line,#c9b896);border-radius:12px;font-size:14px");
  var s=document.createElement("span");s.textContent=text;s.style.flex="1 1 220px";
  var btn=document.createElement("button");btn.type="button";btn.textContent="Copy link to this view";
  btn.setAttribute("style","min-height:44px;padding:8px 16px;border-radius:999px;cursor:pointer;border:1px solid var(--bronze-dim,#8a6d3f);background:var(--bg-surface,#fff8ea);color:var(--ink,#241c12);font:inherit;font-weight:700");
  btn.addEventListener("click",function(){try{history.replaceState(null,"",hash);}catch(e){}copyLink(hash,btn);});
  d.appendChild(s);d.appendChild(btn);
  host.insertBefore(d,host.firstChild);
}
function coverage(){
  strip("lane5-map-coverage","view-map","Coverage, honestly: 575 of the 2,099 records in the Atlas are plotted with a grounded pin (27%); 386 of those are both pinned and dated. Records without a single grounded point are never plotted or guessed.","#/map");
  strip("lane5-timeline-coverage","view-timeline","Coverage, honestly: 1,171 of the 2,099 records in the Atlas are dated (56%), including all 61 newly added records; 928 undated records are listed separately, never given invented dates.","#/timeline");
  strip("lane5-graph-coverage","view-graph","Connections show recorded relationships only. Retracted links are never walked; weak and disputed links stay labelled.","#/graph");
}
function recent(){
  var key="atlas-recent-searches",list=[];
  try{list=JSON.parse(localStorage.getItem(key)||"[]");}catch(e){}
  ["top-search","fb-search"].forEach(function(id){
    var inp=document.getElementById(id);if(!inp||inp.dataset.lane5)return;inp.dataset.lane5="1";
    var dl=document.createElement("datalist");dl.id=id+"-recent";
    list.forEach(function(q){var o=document.createElement("option");o.value=q;dl.appendChild(o);});
    document.body.appendChild(dl);inp.setAttribute("list",dl.id);
    inp.addEventListener("change",function(){
      var q=(inp.value||"").trim();if(q.length<2)return;
      list=[q].concat(list.filter(function(x){return x.toLowerCase()!==q.toLowerCase();})).slice(0,8);
      try{localStorage.setItem(key,JSON.stringify(list));}catch(e){}
    });
  });
}
function hub(){
  var host=document.getElementById("view-explore");
  if(!host||document.getElementById("lane5-hub"))return;
  var sec=document.createElement("section");sec.id="lane5-hub";
  sec.setAttribute("aria-label","Map, timeline, connections and learning");
  sec.innerHTML="<h2>Map · Timeline · Connections · Learn</h2>"+
   "<p style='margin:0'>Every route is shareable now: copy a link to the map, the timeline or the connections graph and it opens there.</p>"+
   "<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:10px'>"+
   ["map:Map","timeline:Timeline","graph:Connections","assistant:Ask the records"].map(function(p){
     var a=p.split(":");return "<button type='button' data-lane5-go='"+a[0]+"' style='min-height:44px;padding:8px 14px;border-radius:10px;cursor:pointer'>"+a[1]+"</button>";
   }).join("")+
   "<button type='button' data-lane5-journeys style='min-height:44px;padding:8px 14px;border-radius:10px;cursor:pointer'>Journeys</button></div>";
  var anchor=document.getElementById("b326-card-home");
  if(anchor&&anchor.parentNode===host)host.insertBefore(sec,anchor.nextSibling);else host.appendChild(sec);
  sec.addEventListener("click",function(e){
    var b=e.target.closest&&e.target.closest("[data-lane5-go],[data-lane5-journeys]");if(!b)return;
    if(b.hasAttribute("data-lane5-journeys")){
      if(window.__atlasBest326&&window.__atlasBest326.journeys){window.__atlasBest326.journeys();return;}
    }
    var v=b.getAttribute("data-lane5-go");
    try{history.pushState(null,"","#/"+v);}catch(err){}
    go(ROUTES[v]||v);
  });
}
function init(){coverage();recent();hub();route();var _m=(location.hash||"").match(/^#\/([a-z]+)/);if(_m&&ROUTES[_m[1]]){var _target=ROUTES[_m[1]];[1500,3000,5000,8000,12000].forEach(function(ms){setTimeout(function(){var v=document.getElementById(_target==="texts"?"view-lab":"view-"+_target);if(v&&v.hidden)go(_target);},ms);});}
  new MutationObserver(function(){coverage();hub();}).observe(document.body,{childList:true,subtree:false});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,1000);});
else setTimeout(init,1000);
window.__atlasLane5={route:route,go:go};
})();
