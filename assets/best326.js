/* v326 benchmark layer: daily discovery, 5-min journeys, meanwhile-elsewhere,
near-me, fading review, offline shell. Additive, lazy, no counts changed,
no competitor content copied — generic mechanics on Atlas records only. */
(function(){"use strict";
var core=null,coreP=null,dlg,bodyEl,titleEl,lastFocus=null;
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function yr(y){return y==null?"date not securely known":y<0?Math.abs(y).toLocaleString("en-GB")+" BCE":y+" CE";}
function span(r){return yr(r.dating_start)+(r.dating_end!=null&&r.dating_end!==r.dating_start?" – "+yr(r.dating_end):"");}
var ATLAS_DATING_FIX={"clovis-pre-clovis-debate":[-21050,-10800],"seleucia-on-the-tigris":[-307,215],"etruscans":[-900,-264],"tikopia-polynesian-outlier-sequence":[-900,1800],"mahabharata":[-400,400],"sacsayhuaman-inca-stonework":[900,1536],"senet-egyptian-board-game":[-3100,-332],"damascus-steel":[null,null],"astrolabe-greek-islamic":[null,null],"funan-oc-eo":[1,627],"lejja-iron-smelting":[null,null],"pukara-culture-titicaca":[-500,400],"tiwanaku-pumapunku":[110,1000],"sao-civilisation":[-1800,1800],"meroe-north-cemetery-pyramids":[-270,350],"nok-culture":[-1500,-1],"corleck-head":[1,200],"fremont-culture-change-and-abandonment":[1,1300],"ertebolle-culture":[-5400,-3950],"chan-chan":[850,1470],"maiden-castle-hillfort":[-600,43],"champa-my-son":[192,1832],"xiongnu-confederation":[-209,100],"mali-empire-niani-timbuktu":[1235,1550],"west-mexico-shaft-tomb-tradition":[-300,400],"sarai-nahar-rai":[null,null],"uan-muhuggiag":[-3400,-2700],"co-loa-ancient-citadel":[-300,950],"templo-mayor-of-tenochtitlan":[1325,1521],"nippur":[-5000,800],"akwanshi-ikom-monoliths-cross-river":[null,null],"ngarrabullgan-cave-north-queensland":[null,null],"jubbah-and-shuwaymis":[null,null],"fort-rock-cave-oregon":[-8450,-7150],"xinglongwa-culture-xinglonggou-chahai":[-6350,-5450],"sintashta-chariots":[-2050,-1750],"upano-valley-garden-urbanism":[-500,600],"pech-merle-cave-and-the-spotted-horses":[-27050,-14050],"hoyo-negro-and-naia":[-11050,-10050],"manis-mastodon-bone-point":[-12045,-11840],"hjortspring-boat":[-381,-161],"dur-sharrukin":[-717,-705],"tomb-of-fu-hao":[-1200,-1200],"wrangel-island":[-2000,-1400],"great-serpent-mound":[null,null],"solutrean-hypothesis-clovis-origins":[null,null],"meadowcroft-rockshelter":[-14000,-6060]};function applyDatingFix(recs){recs.forEach(function(r){var d=ATLAS_DATING_FIX[r.id];if(d){r.dating_start=d[0];r.dating_end=d[1];}});}
function loadCore(){if(core)return Promise.resolve(core);if(coreP)return coreP;
 if(window.__atlasCritic25&&window.__atlasCritic25.loadCore){coreP=window.__atlasCritic25.loadCore().then(function(c){core=c;return c;});return coreP;}
 coreP=fetch("assets/data/atlas-core-index.json?v="+(window.__ATLAS_BUILD_ID||"")).then(function(r){return r.json();}).then(function(d){
  var cols=d.columns;core={counts:d.counts,classes:d.classes,collections:d.collections,records:d.records.map(function(row){var o={};cols.forEach(function(c,i){o[c]=row[i];});o.gradeName=d.classes[o.grade];return o;})};
  applyDatingFix(core.records);core.byId={};core.records.forEach(function(r){core.byId[r.id]=r;});return core;});return coreP;}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function ensureDlg(){if(dlg)return;var st=document.createElement("style");st.textContent=
 "#b326-card-home{margin:8px;padding:12px;border:1px solid rgba(200,170,90,.55);border-radius:14px;background:linear-gradient(160deg,#241c12,#171410);color:#f3ead8}"+
 "#b326-card-home h2{font-size:18px;margin:0 0 4px}.b326-primary{width:100%;min-height:52px;font-size:1.05rem;font-weight:800;background:var(--accent-primary,#6E4E1B);color:var(--accent-on,#fff);border-color:var(--accent-primary,#6E4E1B)}.b326-more summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:700}.b326-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}"+
 ".b326-btn{min-height:44px;padding:10px 14px;border-radius:10px;border:1px solid rgba(200,170,90,.65);background:#2a2115;color:#f3ead8;cursor:pointer;font-size:15px;text-decoration:none;display:inline-flex;align-items:center}"+
 ".b326-btn:focus-visible{outline:3px solid #e8c877;outline-offset:2px}.b326-muted{opacity:.85;font-size:14px}"+
 "#b326-dlg{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.74);display:flex;align-items:flex-end;justify-content:center;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px));box-sizing:border-box}"+
 "#b326-card{background:#171410;color:#f3ead8;width:min(680px,100%);max-height:calc(100dvh - 72px - max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));overflow:auto;overscroll-behavior:contain;border-radius:16px 16px 0 0;padding:18px 18px calc(28px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));line-height:1.5;box-sizing:border-box}"+
 "#b326-card h2{margin:0 96px 10px 0;font-size:21px;overflow-wrap:anywhere}#b326-card a{color:#e8c877}#b326-close{float:right;margin:0 0 8px 12px}"+
 ".b326-item{border-top:1px solid rgba(200,170,90,.3);padding:10px 0}.b326-meter{height:8px;background:#3a2f1e;border-radius:99px;overflow:hidden}.b326-meter i{display:block;height:100%;background:#c9a45c}"+
 "@media(prefers-reduced-motion:reduce){#b326-dlg *{transition:none!important}}";
 document.head.appendChild(st);dlg=document.createElement("div");dlg.id="b326-dlg";dlg.hidden=true;
 dlg.innerHTML='<div id="b326-card" role="dialog" aria-modal="true" aria-labelledby="b326-title"><button class="b326-btn" id="b326-close">Close</button><h2 id="b326-title"></h2><div id="b326-body"></div></div>';
 document.body.appendChild(dlg);bodyEl=dlg.querySelector("#b326-body");titleEl=dlg.querySelector("#b326-title");
 dlg.querySelector("#b326-close").addEventListener("click",closeDlg);
 dlg.addEventListener("click",function(e){if(e.target===dlg)closeDlg();var a=e.target.closest&&e.target.closest("a[href^='#/record/']");if(a)closeDlg();});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!dlg.hidden)closeDlg();});}
function openDlg(t,h){ensureDlg();lastFocus=document.activeElement;titleEl.textContent=t;bodyEl.innerHTML=h;dlg.hidden=false;dlg.querySelector("#b326-close").focus();}
function closeDlg(){if(dlg)dlg.hidden=true;if(lastFocus&&lastFocus.focus)lastFocus.focus();}
function link(r){return '<a href="#/record/'+encodeURIComponent(r.id)+'">'+esc(r.title)+'</a>';}
function meta(r){return esc(span(r))+" · "+esc(r.modern_country||"place not securely known")+" · "+esc((r.gradeName||"").replace(/_/g," "))+" · "+r.claim_count+" claims · "+r.source_count+" sources";}
function streak(){var s=store("atlas-best326-streak")||{days:[]};return s;}
function complete(id){var s=streak();if(s.days.indexOf(today())<0)s.days.push(today());store("atlas-best326-streak",s);
 var rev=store("atlas-best326-review")||{};if(!rev[id])rev[id]={due:Date.now()+864e5,step:0};store("atlas-best326-review",rev);return s.days.length;}
function daily(){openDlg("Today in Deep Time","<p>Loading…</p>");loadCore().then(function(c){
 var pool=c.records.filter(function(r){return (r.gradeName==="ESTABLISHED"||r.gradeName==="STRONGLY_SUPPORTED")&&r.claim_count>=8&&r.source_count>=3;});
 var seed=0,t=today();for(var i=0;i<t.length;i++)seed=(seed*31+t.charCodeAt(i))>>>0;
 var r=pool[seed%pool.length];var done=(streak().days.indexOf(today())>-1);
 openDlg("Today in Deep Time",
  "<p class='b326-muted'>One discovery, one prediction, under a minute. Same for everyone today — no account, no guilt streak.</p>"+
  "<p><strong>"+esc(r.title)+"</strong><br><span class='b326-muted'>"+esc(span(r))+" · "+esc(r.modern_country||"place not securely known")+"</span></p>"+
  "<p class='b326-muted'>Evidence clue: "+r.claim_count+" claims from "+r.source_count+" sources — only Established or Strongly Supported records enter this daily pool.</p><p>Before you open it: what evidence label does it carry?</p><div class='b326-row'>"+
  c.classes.map(function(g){return '<button class="b326-btn" data-b326-predict="'+esc(g)+'">'+esc(g.replace(/_/g," "))+"</button>";}).join("")+
  "</div><div id='b326-daily-out'>"+(done?"<p>✓ Today's discovery completed. Discovery days: "+streak().days.length+"</p>":"")+"</div>");
 bodyEl.querySelectorAll("[data-b326-predict]").forEach(function(b){b.addEventListener("click",function(){
  var ok=b.getAttribute("data-b326-predict")===r.gradeName;var n=complete(r.id);
  document.getElementById("b326-daily-out").innerHTML="<p>"+(ok?"Correct.":"Not quite — and that gap is the lesson.")+" Label: <strong>"+esc(r.gradeName.replace(/_/g," "))+"</strong>. "+r.claim_count+" claims from "+r.source_count+" sources.</p><p>"+link(r)+"</p><p class='b326-muted'>✓ Completed · "+n+" discovery day"+(n===1?"":"s")+" · saved to Fading review for tomorrow.</p>";});});
 });}
var JOURNEYS=[["First cities & writing",["uruk","sumerian-king-list","epic-of-gilgamesh-standard-babylonian","rosetta-stone","linear-b-ventris-decipherment"]],
 ["Pyramids & power",["ancient-egypt-old-kingdom","saqqara-step-pyramid-djoser","great-pyramid-of-khufu","pyramid-of-khafre","pyramid-texts-unas"]],
 ["Mysteries, honestly",["phaistos-disc","linear-a-script","indus-script-decipherment-claims","voynich-manuscript","indus-valley-harappan-civilisation"]]];
function journeys(){openDlg("Five-minute journeys","<p>Loading…</p>");loadCore().then(function(c){
 var prog=store("atlas-best326-journeys")||{};
 openDlg("Five-minute journeys","<p class='b326-muted'>Five real records, look → predict → evidence. Progress saved on this device.</p>"+
  JOURNEYS.map(function(j,ji){var stops=j[1].map(function(id){return c.byId[id];}).filter(Boolean);
   var done=stops.filter(function(r){return prog[r.id];}).length;
   return "<div class='b326-item'><strong>"+esc(j[0])+"</strong> <span class='b326-muted'>"+done+"/"+stops.length+"</span><div class='b326-meter'><i style='width:"+(stops.length?done/stops.length*100:0)+"%'></i></div>"+
   stops.map(function(r,i){return "<div><label><input type='checkbox' data-b326-stop='"+esc(r.id)+"' "+(prog[r.id]?"checked":"")+"> "+(i+1)+". "+link(r)+"</label> <span class='b326-muted'>"+esc(span(r))+"</span></div>";}).join("")+"</div>";}).join(""));
 bodyEl.querySelectorAll("[data-b326-stop]").forEach(function(cb){cb.addEventListener("change",function(){prog[cb.getAttribute("data-b326-stop")]=cb.checked;store("atlas-best326-journeys",prog);if(cb.checked)complete(cb.getAttribute("data-b326-stop"));});});
 });}
function meanwhile(){openDlg("Meanwhile, elsewhere","<p>Loading…</p>");loadCore().then(function(c){
 var dated=c.records.filter(function(r){return r.dating_start!=null;});
 openDlg("Meanwhile, elsewhere","<p class='b326-muted'>Drag the year: every dated record alive then, grouped by modern country. Same time never means connected. Undated records ("+(c.records.length-dated.length)+") excluded, never guessed.</p>"+
  "<label>Year <strong id='b326-yr'>1000 BCE</strong><input id='b326-year' type='range' min='-10000' max='2000' step='10' value='-1000' aria-label='Year for meanwhile elsewhere' style='width:100%;min-height:44px'></label><div id='b326-mw-out'></div>");
 var sl=document.getElementById("b326-year");
 function upd(){var y=+sl.value;document.getElementById("b326-yr").textContent=yr(y);
  var alive=dated.filter(function(r){return Math.min(r.dating_start,r.dating_end)<=y&&Math.max(r.dating_start,r.dating_end)>=y;});
  var by={};alive.forEach(function(r){var k=r.modern_country||"Place not securely known";(by[k]=by[k]||[]).push(r);});
  var keys=Object.keys(by).sort(function(a,b){return by[b].length-by[a].length;}).slice(0,10);
  document.getElementById("b326-mw-out").innerHTML="<p><strong>"+alive.length+"</strong> dated records span "+yr(y)+" across "+Object.keys(by).length+" modern countries.</p>"+
   keys.map(function(k){return "<div class='b326-item'><strong>"+esc(k)+"</strong> <span class='b326-muted'>"+by[k].length+"</span><br>"+by[k].slice(0,4).map(link).join(" · ")+"</div>";}).join("");}
 sl.addEventListener("input",upd);upd();});}
function nearMe(){openDlg("Ancient places near me","<p>Your location stays on this device — it is never sent anywhere. Only records with securely recorded coordinates are ranked; unlocated records are never guessed onto a map.</p><div class='b326-row'><button class='b326-btn' id='b326-locate'>Use my location</button></div><div id='b326-near-out'></div>");
 document.getElementById("b326-locate").addEventListener("click",function(){var out=document.getElementById("b326-near-out");
  if(!navigator.geolocation){out.innerHTML="<p>Location is not available in this browser.</p>";return;}
  out.innerHTML="<p>Finding you…</p>";
  navigator.geolocation.getCurrentPosition(function(pos){loadCore().then(function(c){
   var la=pos.coords.latitude,lo=pos.coords.longitude;
   function km(r){var p=Math.PI/180,dLa=(r.latitude-la)*p,dLo=(r.longitude-lo)*p,a=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(la*p)*Math.cos(r.latitude*p)*Math.sin(dLo/2)*Math.sin(dLo/2);return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));}
   var list=c.records.filter(function(r){return r.latitude!=null&&r.longitude!=null;}).map(function(r){return{r:r,km:km(r)};}).sort(function(a,b){return a.km-b.km;}).slice(0,12);
   out.innerHTML=list.map(function(x){return "<div class='b326-item'>"+link(x.r)+"<br><span class='b326-muted'>"+Math.round(x.km).toLocaleString("en-GB")+" km · "+meta(x.r)+"</span></div>";}).join("");
  });},function(){out.innerHTML="<p>Location permission was not granted — nothing was shared. Browse the Map instead.</p>";},{timeout:10000});});}
function review(){openDlg("Fading discoveries","<p>Loading…</p>");loadCore().then(function(c){
 var rev=store("atlas-best326-review")||{};var due=Object.keys(rev).filter(function(id){return rev[id].due<=Date.now()&&c.byId[id];}).slice(0,5);
 if(!due.length){openDlg("Fading discoveries","<p>Nothing fading today. Complete Today's discovery or a journey stop and it returns here tomorrow, then in 3, 7, 16 and 35 days — capped at five, never homework.</p>");return;}
 var id=due[0],r=c.byId[id];
 openDlg("Fading discoveries","<p class='b326-muted'>"+due.length+" due (capped at 5).</p><p><strong>"+esc(r.title)+"</strong></p><p>What label, date and place do you remember? Reveal, then rate honestly.</p><div class='b326-row'><button class='b326-btn' id='b326-reveal'>Reveal</button></div><div id='b326-rev-out'></div>");
 document.getElementById("b326-reveal").addEventListener("click",function(){
  document.getElementById("b326-rev-out").innerHTML="<p>"+meta(r)+"</p><p>"+link(r)+"</p><div class='b326-row'>"+
   [["Forgot",1],["Hard",3],["Knew it",7],["Easy",16]].map(function(x){return '<button class="b326-btn" data-b326-rate="'+x[1]+'">'+x[0]+"</button>";}).join("")+"</div>";
  bodyEl.querySelectorAll("[data-b326-rate]").forEach(function(b){b.addEventListener("click",function(){
   rev[id]={due:Date.now()+(+b.getAttribute("data-b326-rate"))*864e5,step:(rev[id].step||0)+1};store("atlas-best326-review",rev);review();});});});
 });}
function offline(){var https=window.isSecureContext;
 /* lane6-v333: state exactly what is kept on-device. The shell, core
    index and lazy doors are precached; images/data you open are kept
    up to a cap; the full archive and hi-res originals need a network. */
 openDlg("Offline","<p>On this device the Atlas keeps its shell and core index, plus images and data shards you have opened (up to a cap), for museum/classroom signal. Map, Lab and reader doors are kept after you have opened each once online; the packed archive slices inside them are not kept, so some texts and photographs still need a connection. The full archive is never force-downloaded. Original photographs you have zoomed to are kept where the source allows it (up to 8, within a size cap), so those plates still sharpen offline; any other plate zooms from its bundled file offline, and no detail is invented either way.</p>"+
  (https&&"serviceWorker" in navigator?"<div class='b326-row'><button class='b326-btn' id='b326-offline'>Check offline shell</button></div><div id='b326-off-out'></div>"
   :"<p class='b326-muted'>Offline shell needs a secure context (the public https site) \u2014 it activates there, not in this preview.</p>"));
 var b=document.getElementById("b326-offline");if(b)b.addEventListener("click",function(){
  navigator.serviceWorker.register("sw.js").then(function(reg){
   return navigator.serviceWorker.ready.then(function(){
    var out=document.getElementById("b326-off-out");
    if(reg.waiting){ out.innerHTML="<p>An Atlas update is saved and ready \u2014 reopen the Atlas to use it.</p>"; return; }
    /* lane6-v335: verified count, never "active" from reg.active alone. */
    var ctrl=navigator.serviceWorker.controller;
    if(!ctrl || typeof MessageChannel==="undefined"){
      out.innerHTML="<p>Offline shell registered \u2014 reopen the Atlas, then check again for the saved-file count.</p>"; return; }
    var ch=new MessageChannel();
    ch.port1.onmessage=function(ev){ var d=ev.data||{};
      out.innerHTML="<p>"+(d.saved>=d.total? "\u2713 " : "")+"Offline shell: "+d.saved+" of "+d.total+" shell files saved on this device"
      +(d.missing&&d.missing.length? " \u2014 missing: "+esc(d.missing.join(", ")) : "")+".</p>"; };
    ctrl.postMessage({type:"ATLAS_SHELL_STATUS"},[ch.port2]);
   });
  },
  function(e){document.getElementById("b326-off-out").innerHTML="<p>Could not enable offline here ("+esc(e.message)+"). The Atlas itself is unchanged.</p>";});});}
function mount(){ensureDlg();var host=document.getElementById("view-explore");if(!host||document.getElementById("b326-card-home"))return;
 var card=document.createElement("section");card.id="b326-card-home";card.setAttribute("aria-label","Daily discovery and journeys");
 card.innerHTML="<h2>Today in Deep Time</h2><p class='b326-muted' style='margin:0'>One discovery a day, five-minute journeys, the whole world at one moment — evidence label first, always.</p>"+
  "<div class='b326-row'><button class='b326-btn b326-primary' data-b326='daily'>Today's discovery →</button></div>"+
  "<div class='b326-row'><button class='b326-btn' data-b326='journeys'>5-minute journeys</button>"+
  "<button class='b326-btn' data-b326='meanwhile'>Meanwhile, elsewhere</button></div>"+
  "<details class='b326-more'><summary>More ways in</summary><div class='b326-row'>"+
  "<button class='b326-btn' data-b326='near'>Near me</button>"+
  "<button class='b326-btn' data-b326='review'>Fading review</button><button class='b326-btn' data-b326='offline'>Offline</button></div></details>";
 var anchor=document.getElementById("filterbar");if(anchor&&anchor.parentNode===host)host.insertBefore(card,anchor);else host.appendChild(card);}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-b326]");if(!b)return;
 var a=b.getAttribute("data-b326");if(a==="daily")daily();else if(a==="journeys")journeys();else if(a==="meanwhile")meanwhile();
 else if(a==="near")nearMe();else if(a==="review")review();else if(a==="offline")offline();});
function init(){mount();new MutationObserver(function(){mount();}).observe(document.body,{childList:true,subtree:false});
 /* lane6-v333: register the offline shell at idle after load (https
    only) so it exists before it is needed, without competing with
    boot. Separable hunk: remove to return to opt-in-only. */
 try{
  var _conn=navigator.connection;
  if(window.isSecureContext&&"serviceWorker" in navigator
     &&!(_conn&&(_conn.saveData||_conn.effectiveType==="slow-2g"||_conn.effectiveType==="2g"))){
   var reg=function(){navigator.serviceWorker.register("sw.js").catch(function(){});};
   if(window.requestIdleCallback)window.requestIdleCallback(reg,{timeout:8000});
   else setTimeout(reg,4000);
  }
 }catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,900);});else setTimeout(init,900);
window.__atlasBest326={daily:daily,journeys:journeys,meanwhile:meanwhile,nearMe:nearMe,review:review,offline:offline};
})();
