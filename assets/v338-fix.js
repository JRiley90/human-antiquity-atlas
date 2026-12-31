/* === lane9 v339: assets/critic25.js merged verbatim below (sha256 0c42c5b0263a3a9b0d7339b0fee395285444bd0558ca4d0dc59aca6bd7ea826e) === */
try{
/* Critic Ranked-25 prototype layer (31 Dec 2026) — Phases A-D.
   Additive only: no counts, records, claims or sources are changed.
   Deferred/lazy: no fetch at boot; core index loads on first panel tap.
   RED deferred honestly: offline pack, 3D/globe, accounts/comments/social
   are NOT built here and are labelled as deferred in Saved / More. */
(function(){
"use strict";
var TIERS={
 ESTABLISHED:"Established — settled by strong, checked evidence from more than one source.",
 STRONGLY_SUPPORTED:"Strongly supported — good evidence agrees, but it is not beyond all doubt.",
 PROVISIONAL:"Provisional — a working reading; evidence is thin or still being checked.",
 DISPUTED:"Disputed — serious positions disagree; both sides are shown, not hidden.",
 HYPOTHESIS:"Hypothesis — an idea to test, not a finding.",
 UNKNOWN:"Unknown — we do not know yet, and we say so.",
 RETRACTED:"Retracted — once claimed, since withdrawn; kept so the error is visible.",
 SUPERSEDED:"Superseded — replaced by a better account; kept for the trail."};
var TRAILS=[
 {id:"first-writing",name:"First Writing",stops:["uruk","sumerian-king-list","epic-of-gilgamesh-standard-babylonian","rosetta-stone","linear-b-ventris-decipherment"]},
 {id:"pyramids",name:"Pyramids of Egypt",stops:["ancient-egypt-old-kingdom","saqqara-step-pyramid-djoser","great-pyramid-of-khufu","pyramid-of-khafre","bent-pyramid-sneferu","pyramid-texts-unas"]},
 {id:"undeciphered",name:"Undeciphered",stops:["phaistos-disc","linear-a-script","indus-script-decipherment-claims","voynich-manuscript","indus-valley-harappan-civilisation"]}];
var core=null,coreP=null;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
var ATLAS_DATING_FIX={"clovis-pre-clovis-debate":[-21050,-10800],"seleucia-on-the-tigris":[-307,215],"etruscans":[-900,-264],"tikopia-polynesian-outlier-sequence":[-900,1800],"mahabharata":[-400,400],"sacsayhuaman-inca-stonework":[900,1536],"senet-egyptian-board-game":[-3100,-332],"damascus-steel":[null,null],"astrolabe-greek-islamic":[null,null],"funan-oc-eo":[1,627],"lejja-iron-smelting":[null,null],"pukara-culture-titicaca":[-500,400],"tiwanaku-pumapunku":[110,1000],"sao-civilisation":[-1800,1800],"meroe-north-cemetery-pyramids":[-270,350],"nok-culture":[-1500,-1],"corleck-head":[1,200],"fremont-culture-change-and-abandonment":[1,1300],"ertebolle-culture":[-5400,-3950],"chan-chan":[850,1470],"maiden-castle-hillfort":[-600,43],"champa-my-son":[192,1832],"xiongnu-confederation":[-209,100],"mali-empire-niani-timbuktu":[1235,1550],"west-mexico-shaft-tomb-tradition":[-300,400],"sarai-nahar-rai":[null,null],"uan-muhuggiag":[-3400,-2700],"co-loa-ancient-citadel":[-300,950],"templo-mayor-of-tenochtitlan":[1325,1521],"nippur":[-5000,800],"akwanshi-ikom-monoliths-cross-river":[null,null],"ngarrabullgan-cave-north-queensland":[null,null],"jubbah-and-shuwaymis":[null,null],"fort-rock-cave-oregon":[-8450,-7150],"xinglongwa-culture-xinglonggou-chahai":[-6350,-5450],"sintashta-chariots":[-2050,-1750],"upano-valley-garden-urbanism":[-500,600],"pech-merle-cave-and-the-spotted-horses":[-27050,-14050],"hoyo-negro-and-naia":[-11050,-10050],"manis-mastodon-bone-point":[-12045,-11840],"hjortspring-boat":[-381,-161],"dur-sharrukin":[-717,-705],"tomb-of-fu-hao":[-1200,-1200],"wrangel-island":[-2000,-1400],"great-serpent-mound":[null,null],"solutrean-hypothesis-clovis-origins":[null,null],"meadowcroft-rockshelter":[-14000,-6060]};function applyDatingFix(recs){recs.forEach(function(r){var d=ATLAS_DATING_FIX[r.id];if(d){r.dating_start=d[0];r.dating_end=d[1];}});}
function loadCore(){if(core)return Promise.resolve(core);if(coreP)return coreP;
 coreP=fetch("assets/data/atlas-core-index.json?v="+(window.__ATLAS_BUILD_ID||"")).then(function(r){if(!r.ok)throw new Error("index "+r.status);return r.json();}).then(function(d){
  var cols=d.columns;core={counts:d.counts,classes:d.classes,records:d.records.map(function(row){var o={};cols.forEach(function(c,i){o[c]=row[i];});o.gradeName=d.classes[o.grade];return o;})};
  applyDatingFix(core.records);core.byId={};core.records.forEach(function(r){core.byId[r.id]=r;});return core;});
 return coreP;}
function yr(y){if(y==null)return "date not securely known";return y<0?Math.abs(y)+" BCE":y+" CE";}
function span(r){return yr(r.dating_start)+(r.dating_end!=null&&r.dating_end!==r.dating_start?" – "+yr(r.dating_end):"");}
/* ---- versioned resume + search preserve (A #3 #4) ---- */
var SKEY="atlas-critic25-state-v1";
function saveState(){try{var q=document.getElementById("q");
 localStorage.setItem(SKEY,JSON.stringify({v:1,hash:location.hash,scroll:window.scrollY,q:q?q.value:"",at:Date.now()}));}catch(e){}}
function readState(){try{var s=JSON.parse(localStorage.getItem(SKEY)||"null");return s&&s.v===1?s:null;}catch(e){return null;}}
setInterval(saveState,4000);document.addEventListener("visibilitychange",function(){if(document.hidden)saveState();});
window.addEventListener("hashchange",function(){setTimeout(function(){saveState();injectRecordTools();},350);});
/* ---- dialog ---- */
var dlg,bodyEl,titleEl,lastFocus=null;
function ensureDlg(){if(dlg)return;
 var st=document.createElement("style");st.textContent=
 ".c25-strip{margin:8px;padding:10px 12px;border:1px solid rgba(200,170,90,.45);border-radius:14px;background:rgba(20,18,14,.92);color:#f3ead8}"+
 ".c25-strip h2{font-size:17px;margin:0 0 4px}.c25-strip p{margin:0 0 8px;line-height:1.4;font-size:14px}"+
 ".c25-row{display:flex;flex-wrap:wrap;gap:8px}.c25-btn{min-height:44px;padding:10px 14px;border-radius:10px;border:1px solid rgba(200,170,90,.6);background:#241f16;color:#f3ead8;cursor:pointer;font-size:15px}"+
 ".c25-btn:focus-visible,.c25-strip input:focus-visible{outline:3px solid #e8c877;outline-offset:2px}"+
 ".c25-strip input{min-height:44px;flex:1 1 180px;border-radius:10px;padding:10px;font-size:16px}"+
 "#c25-dlg{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px));box-sizing:border-box}"+
 "#c25-card{background:#171410;color:#f3ead8;width:min(680px,100%);max-height:calc(100dvh - 72px - max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));overflow:auto;overscroll-behavior:contain;border-radius:16px 16px 0 0;padding:18px 18px calc(28px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));line-height:1.5;box-sizing:border-box}"+
 "#c25-card h2{margin:0 96px 10px 0;font-size:21px;line-height:1.25;overflow-wrap:anywhere}#c25-card a{color:#e8c877}#c25-close{float:right;position:relative;z-index:1;margin:0 0 8px 12px}"+
 ".c25-item{border-top:1px solid rgba(200,170,90,.3);padding:10px 0}.c25-muted{opacity:.82;font-size:14px}"+
 "@media(prefers-reduced-motion:reduce){#c25-dlg *{transition:none!important;animation:none!important}}"+
 "@media print{body>*{display:none!important}#c25-dlg{display:block!important;position:static;background:#fff}#c25-card{background:#fff;color:#000;max-height:none}#c25-close{display:none}}";
 document.head.appendChild(st);
 dlg=document.createElement("div");dlg.id="c25-dlg";dlg.hidden=true;
 dlg.innerHTML='<div id="c25-card" role="dialog" aria-modal="true" aria-labelledby="c25-title"><button class="c25-btn" id="c25-close" aria-label="Close panel">Close</button><h2 id="c25-title"></h2><div id="c25-body"></div></div>';
 document.body.appendChild(dlg);bodyEl=dlg.querySelector("#c25-body");titleEl=dlg.querySelector("#c25-title");
 dlg.querySelector("#c25-close").addEventListener("click",closeDlg);
 dlg.addEventListener("click",function(e){if(e.target===dlg)closeDlg();var a=e.target.closest&&e.target.closest("a[href^='#/record/']");if(a)closeDlg();});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!dlg.hidden)closeDlg();});}
function openDlg(title,html){ensureDlg();lastFocus=document.activeElement;titleEl.textContent=title;bodyEl.innerHTML=html;dlg.hidden=false;dlg.querySelector("#c25-close").focus();}
function closeDlg(){if(dlg)dlg.hidden=true;if(lastFocus&&lastFocus.focus)lastFocus.focus();}
function loading(title){openDlg(title,"<p>Loading from the Atlas index…</p>");}
/* ---- panels ---- */
function tiersPanel(){openDlg("What the evidence labels mean",
 Object.keys(TIERS).map(function(k){return '<div class="c25-item"><strong>'+esc(TIERS[k].split(" — ")[0])+'</strong> — '+esc(TIERS[k].split(" — ").slice(1).join(" — "))+'</div>';}).join("")+
 '<p class="c25-muted">A label is a promise about evidence, not decoration. Tap any label in a record to see this again.</p>');}
function recordLink(r){return '<a href="#/record/'+encodeURIComponent(r.id)+'">'+esc(r.title)+'</a>';}
function howWeKnow(id){loading("How we know");loadCore().then(function(c){var r=c.byId[id];
 if(!r){bodyEl.innerHTML="<p>No verified record in The Ancient History Cyclopedia Atlas addresses this query.</p>";return;}
 var dist=(r.claim_dist||[]).map(function(n,i){return n?c.classes[i].replace(/_/g," ")+": "+n:null;}).filter(Boolean).join(" · ");
 openDlg("How we know — "+r.title,
  '<div class="c25-item"><strong>Evidence label:</strong> '+esc(TIERS[r.gradeName]||r.gradeName)+'</div>'+
  '<div class="c25-item"><strong>Evidence:</strong> '+r.claim_count+' claims · '+r.source_count+' sources · '+r.media_count+' pictures/media on this record.</div>'+
  '<div class="c25-item"><strong>Claim labels:</strong> '+esc(dist||"none recorded — an honest gap, not hidden.")+'</div>'+
  '<div class="c25-item"><strong>Dating:</strong> '+esc(span(r))+(r.dating_start==null?' <span class="c25-muted">(undated records are never pinned or dated by guess)</span>':"")+'</div>'+
  '<div class="c25-item"><strong>Place:</strong> '+esc(r.modern_country||"not securely known")+(r.latitude!=null?"":" · no map pin — coordinates not securely known")+'</div>'+
  '<div class="c25-item"><strong>Inference vs evidence:</strong> the full record below separates what was found, what researchers infer, uncertainty and disputes, claim by claim, with sources.</div>'+
  '<div class="c25-item"><strong>Picture provenance:</strong> pictures on this record are the exact item or an honest no-photo plate, with credit and licence on the image. Never a generic stand-in.</div>'+
  '<div class="c25-row"><button class="c25-btn" data-c25="cite" data-id="'+esc(r.id)+'">Copy citation</button><button class="c25-btn" data-c25="contemp" data-id="'+esc(r.id)+'">Alive at the same time as…</button><button class="c25-btn" data-c25="teacher" data-id="'+esc(r.id)+'">Teacher print sheet</button></div>');
 }).catch(function(e){bodyEl.innerHTML="<p>Could not load the index ("+esc(e.message)+"). The record itself is unchanged below.</p>";});}
function contemporaries(id){loading("Alive at the same time as…");loadCore().then(function(c){var r=c.byId[id];
 if(!r||r.dating_start==null){openDlg("Alive at the same time as…","<p>This record has no secure date span, so contemporaries cannot be shown honestly.</p>");return;}
 var lo=Math.min(r.dating_start,r.dating_end),hi=Math.max(r.dating_start,r.dating_end);
 var list=c.records.filter(function(x){return x.id!==r.id&&x.dating_start!=null&&Math.min(x.dating_start,x.dating_end)<=hi&&Math.max(x.dating_start,x.dating_end)>=lo;})
  .sort(function(a,b){return Math.abs(a.dating_start-lo)-Math.abs(b.dating_start-lo);}).slice(0,20);
 openDlg("Alive at the same time as "+r.title,
  '<p class="c25-muted">Same time does not mean connected. Dating spans overlap '+esc(span(r))+'; '+list.length+' shown.</p>'+
  list.map(function(x){return '<div class="c25-item">'+recordLink(x)+'<br><span class="c25-muted">'+esc(span(x))+' · '+esc((TIERS[x.gradeName]||"").split(" — ")[0])+'</span></div>';}).join(""));
 });}
function citation(id){loadCore().then(function(c){var r=c.byId[id];if(!r)return;
 var text=r.title+". The Ancient History Cyclopedia Atlas. Evidence label: "+(TIERS[r.gradeName]||r.gradeName)+" Dating: "+span(r)+". "+r.claim_count+" claims, "+r.source_count+" sources. Accessed "+new Date().toISOString().slice(0,10)+". "+location.origin+location.pathname+"#/record/"+r.id;
 function done(){openDlg("Citation copied","<p>"+esc(text)+"</p>");}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){openDlg("Copy this citation","<p>"+esc(text)+"</p>");});
 else openDlg("Copy this citation","<p>"+esc(text)+"</p>");});}
function teacher(id){loading("Teacher sheet");loadCore().then(function(c){var r=c.byId[id];if(!r)return;
 openDlg("Teacher sheet — "+r.title,
  '<p><strong>Evidence label:</strong> '+esc(TIERS[r.gradeName]||r.gradeName)+'<br><strong>Dating:</strong> '+esc(span(r))+'<br><strong>Place:</strong> '+esc(r.modern_country||"not securely known")+'</p>'+
  '<p><strong>Questions:</strong></p><ol><li>What was actually found, and what is inference?</li><li>Which claims are Established, and which are disputed or unknown?</li><li>What new evidence would change the label?</li></ol>'+
  '<p class="c25-muted">'+r.claim_count+' claims · '+r.source_count+' sources in the full record. No account needed.</p>'+
  '<button class="c25-btn" onclick="window.print()">Print this sheet</button>');});}
function trailsPanel(){loading("Guided trails");loadCore().then(function(c){var prog={};try{prog=JSON.parse(localStorage.getItem("atlas-c25-trails")||"{}");}catch(e){}
 openDlg("Three guided trails",TRAILS.map(function(t){var done=t.stops.filter(function(s){return prog[t.id+":"+s];}).length;
  return '<div class="c25-item"><strong>'+esc(t.name)+'</strong> <span class="c25-muted">'+done+"/"+t.stops.length+' visited</span>'+
  t.stops.map(function(s){var r=c.byId[s];return r?'<div><label><input type="checkbox" data-trail="'+t.id+":"+s+'" '+(prog[t.id+":"+s]?"checked":"")+'> '+recordLink(r)+'</label></div>':"";}).join("")+'</div>';}).join("")+
  '<p class="c25-muted">Three finished trails, not thirty stubs. Progress is saved on this device.</p>');
 bodyEl.querySelectorAll("[data-trail]").forEach(function(cb){cb.addEventListener("change",function(){prog[cb.getAttribute("data-trail")]=cb.checked;try{localStorage.setItem("atlas-c25-trails",JSON.stringify(prog));}catch(e){}});});
 });}
function debatePanel(){loading("Debates");loadCore().then(function(c){
 var list=c.records.filter(function(r){return r.gradeName==="DISPUTED";}).sort(function(a,b){return b.claim_count-a.claim_count;}).slice(0,20);
 openDlg("Debates — where serious positions disagree",
  '<p class="c25-muted">Top '+list.length+' disputed records by claim count. Each record shows both positions and what evidence would settle it; where positions data is thin, the record says so.</p>'+
  list.map(function(r){return '<div class="c25-item">'+recordLink(r)+'<br><span class="c25-muted">'+r.claim_count+' claims · '+r.source_count+' sources · '+esc(span(r))+'</span></div>';}).join(""));});}
function quizPanel(){loading("Evidence quiz");loadCore().then(function(c){
 var pool=c.records.filter(function(r){return r.claim_count>=5;});var r=pool[Math.floor(Math.random()*pool.length)];
 /* v324: every grade in the pool is offerable — RETRACTED/HYPOTHESIS/
 SUPERSEDED questions were unwinnable when omitted. */
 var opts=Object.keys(TIERS);
 openDlg("Established or hypothesis?",
  '<p><strong>'+esc(r.title)+'</strong></p><p>What evidence label does this record carry?</p><div class="c25-row">'+
  opts.map(function(o){return '<button class="c25-btn" data-quiz="'+o+'">'+esc(TIERS[o].split(" — ")[0])+'</button>';}).join("")+'</div><div id="c25-quiz-out"></div>');
 bodyEl.querySelectorAll("[data-quiz]").forEach(function(b){b.addEventListener("click",function(){
  var ok=b.getAttribute("data-quiz")===r.gradeName;
  document.getElementById("c25-quiz-out").innerHTML='<p>'+(ok?"Correct.":"Not quite.")+' '+esc(TIERS[r.gradeName]||r.gradeName)+'</p><p>'+recordLink(r)+' · '+r.source_count+' sources</p><button class="c25-btn" data-c25="quiz">Next question</button>';
 });});});}
function askPanel(){openDlg("Ask the records",
 '<p>Extractive only: answers quote matching records with their evidence label and sources. Nothing is invented.</p>'+
 '<div class="c25-row"><input id="c25-ask-q" type="search" aria-label="Ask the records" placeholder="e.g. undeciphered script"><button class="c25-btn" id="c25-ask-go">Ask</button></div><div id="c25-ask-out"></div>');
 document.getElementById("c25-ask-go").addEventListener("click",function(){
  var q=norm(document.getElementById("c25-ask-q").value).trim();var out=document.getElementById("c25-ask-out");
  if(!q){out.innerHTML="<p>Type a question first.</p>";return;}
  out.innerHTML="<p>Searching the records…</p>";
  loadCore().then(function(c){var words=q.split(/\s+/).filter(function(w){return w.length>2;});
   var hits=c.records.map(function(r){var t=norm(r.title);var score=words.reduce(function(s,w){return s+(t.indexOf(w)>-1?1:0);},0);return{r:r,score:score};})
    .filter(function(x){return x.score>0;}).sort(function(a,b){return b.score-a.score||b.r.source_count-a.r.source_count;}).slice(0,8);
   out.innerHTML=hits.length?hits.map(function(x){return '<div class="c25-item">'+recordLink(x.r)+'<br><span class="c25-muted">'+esc(TIERS[x.r.gradeName]||"")+' · '+x.r.source_count+' sources · '+esc(span(x.r))+'</span></div>';}).join("")
    :"<p>No verified record in The Ancient History Cyclopedia Atlas addresses this query.</p>";});
 });}
function mapTimePanel(){loading("Map & Time");loadCore().then(function(c){
 var dated=c.records.filter(function(r){return r.dating_start!=null;});
 openDlg("Map & Time — who was alive when?",
  '<p>Drag the year. Counts are exact from dated records; undated records ('+(c.records.length-dated.length)+') are excluded, never guessed. Open the Map door for pins.</p>'+
  '<label>Year <strong id="c25-yr">1000 BCE</strong><input id="c25-year" type="range" min="-10000" max="2000" step="10" value="-1000" aria-label="Year" style="width:100%;min-height:44px"></label><div id="c25-mt-out"></div>');
 var slider=document.getElementById("c25-year");
 function upd(){var y=+slider.value;document.getElementById("c25-yr").textContent=yr(y);
  var alive=dated.filter(function(r){return Math.min(r.dating_start,r.dating_end)<=y&&Math.max(r.dating_start,r.dating_end)>=y;});
  document.getElementById("c25-mt-out").innerHTML="<p><strong>"+alive.length+"</strong> dated records span "+yr(y)+".</p>"+
   alive.slice(0,12).map(function(r){return '<div class="c25-item">'+recordLink(r)+' <span class="c25-muted">'+esc(span(r))+'</span></div>';}).join("");}
 slider.addEventListener("input",upd);upd();});}
function savedPanel(){var s=readState();var saved=[];try{saved=JSON.parse(localStorage.getItem("atlas-c25-saved")||"[]");}catch(e){}
 openDlg("Saved / More",
  '<div class="c25-row"><button class="c25-btn" data-c25="trails">Guided trails</button><button class="c25-btn" data-c25="debate">Debates</button><button class="c25-btn" data-c25="quiz">Evidence quiz</button><button class="c25-btn" data-c25="ask">Ask the records</button><button class="c25-btn" data-c25="maptime">Map &amp; Time slider</button><button class="c25-btn" data-c25="tiers">Evidence labels</button></div>'+
  '<div class="c25-item"><strong>Continue:</strong> '+(s&&s.hash?'<a href="'+esc(s.hash)+'">resume where you left off</a>':'nothing saved yet')+'</div>'+
  '<div class="c25-item"><strong>Saved records:</strong> '+(saved.length?saved.map(function(id){return '<a href="#/record/'+encodeURIComponent(id)+'">'+esc(id)+'</a>';}).join(" · "):"none yet — use Save on a record")+'</div>'+
  '<div class="c25-row"><button class="c25-btn" id="c25-export">Download saved + history (JSON)</button><button class="c25-btn" id="c25-copy-saved">Copy saved list</button></div>'+
  '<div class="c25-item c25-muted"><strong>Deferred, honestly:</strong> offline packs, 3D/globe spectacle, and accounts/comments are not built. They wait until the core is proven on a real phone. No sign-in or contact asks anywhere.</div>');
 document.getElementById("c25-export").addEventListener("click",function(){
  var blob=new Blob([JSON.stringify({saved:saved,lastState:s,exported:new Date().toISOString()},null,2)],{type:"application/json"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="atlas-saved.json";a.click();});
 document.getElementById("c25-copy-saved").addEventListener("click",function(){
  if(navigator.clipboard)navigator.clipboard.writeText(saved.join("\n"));});}
function saveRecord(id){var saved=[];try{saved=JSON.parse(localStorage.getItem("atlas-c25-saved")||"[]");}catch(e){}
 if(saved.indexOf(id)<0)saved.push(id);try{localStorage.setItem("atlas-c25-saved",JSON.stringify(saved));}catch(e){}
 openDlg("Saved","<p>Saved on this device. Find it under Saved / More; export any time.</p>");}
/* ---- delegation ---- */
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest("[data-c25]");if(!b)return;
 var act=b.getAttribute("data-c25"),id=b.getAttribute("data-id");
 if(act==="tiers")tiersPanel();else if(act==="how")howWeKnow(id);
 else if(act==="contemp")contemporaries(id);else if(act==="cite")citation(id);
 else if(act==="teacher")teacher(id);else if(act==="trails")trailsPanel();
 else if(act==="debate")debatePanel();else if(act==="quiz")quizPanel();
 else if(act==="ask")askPanel();else if(act==="maptime")mapTimePanel();
 else if(act==="saved")savedPanel();else if(act==="save")saveRecord(id);
});
/* badge tap -> tier explainer (only exact label text, never links/buttons) */
document.addEventListener("click",function(e){var t=e.target;
 if(!t||t.closest("a,button,input,select,textarea"))return;
 var txt=(t.textContent||"").trim().toUpperCase().replace(/\s+/g,"_");
 if(TIERS[txt]&&t.children.length===0)tiersPanel();});
/* ---- 5 doors: Home, Explore, Map & Time, Texts, Saved/More ---- */
function fiveDoors(){var nav=document.querySelector(".mainnav");if(!nav||nav.dataset.c25)return;nav.dataset.c25="1";
 var byNav={},compare=null;
 nav.querySelectorAll("button").forEach(function(b){byNav[b.getAttribute("data-nav")||b.getAttribute("data-academic")]=b;});
 if(byNav.explore)byNav.explore.textContent="Home";
 if(byNav.assistant)byNav.assistant.textContent="Explore";
 if(byNav.map)byNav.map.textContent="Map & Time";
 ["timeline","graph","compare","updates"].forEach(function(k){if(byNav[k])byNav[k].style.display="none";});
 var more=document.createElement("button");more.type="button";more.textContent="Saved / More";
 more.setAttribute("aria-label","Saved records and more Atlas tools");
 more.addEventListener("click",function(){
  openDlg("Saved / More",'<div class="c25-row">'+
   '<button class="c25-btn" data-c25="saved">Saved &amp; export</button>'+
   '<button class="c25-btn" data-c25="trails">Guided trails</button>'+
   '<button class="c25-btn" data-c25="maptime">Map &amp; Time slider</button>'+
   '<button class="c25-btn" data-c25="debate">Debates</button>'+
   '<button class="c25-btn" data-c25="quiz">Evidence quiz</button>'+
   '<button class="c25-btn" data-c25="ask">Ask the records</button>'+
   '<button class="c25-btn" data-c25="tiers">Evidence labels</button></div>'+
   '<div class="c25-item"><strong>More of the Atlas</strong><div class="c25-row" id="c25-more-legacy"></div></div>'+
   '<p class="c25-muted">Timeline, Connections, Compare and Updates live here now — same tools, fewer doors.</p>');
  var host=document.getElementById("c25-more-legacy");
  [["timeline","Timeline"],["graph","Connections"],["compare","Compare"],["updates","Updates"]].forEach(function(pair){
   if(!byNav[pair[0]])return;var btn=document.createElement("button");btn.className="c25-btn";btn.textContent=pair[1];
   btn.addEventListener("click",function(){closeDlg();byNav[pair[0]].click();});host.appendChild(btn);});
 });
 nav.appendChild(more);
 document.querySelectorAll("[data-bnav]").forEach(function(b){var k=b.getAttribute("data-bnav");
  if(k==="timeline")b.style.display="none";
  /* v340 laneA: label is the button's own last text node; span.bn-ic holds
     the icon <svg> and writing into it destroys the icon paths. */
  function setBnavLabel(btn,label){for(var i=btn.childNodes.length-1;i>=0;i--){if(btn.childNodes[i].nodeType===3){btn.childNodes[i].textContent=label;return;}}btn.appendChild(document.createTextNode(label));}
  if(k==="explore")setBnavLabel(b,"Home");
  if(k==="map")setBnavLabel(b,"Map & Time");});}
/* ---- Home strip: first screen + Start in 60 ---- */
function homeStrip(){var main=document.getElementById("view-explore");if(!main||document.getElementById("c25-strip"))return;
 var s=readState();var strip=document.createElement("section");strip.className="c25-strip";strip.id="c25-strip";
 strip.setAttribute("aria-label","Start here");
 strip.innerHTML="<h2>An evidence-based atlas of the ancient world</h2>"+
  "<p>Every claim graded, every grade sourced. Pick a way in:</p>"+
  '<div class="c25-row"><input id="c25-q" type="search" aria-label="Search records" placeholder="Search records, e.g. Enuma"><button class="c25-btn" id="c25-go">Search</button>'+
  (s&&s.hash&&s.hash!==location.hash?'<a class="c25-btn" href="'+esc(s.hash)+'">Continue where you left off</a>':"")+"</div>"+
  '<div class="c25-row" style="margin-top:8px">'+
  '<a class="c25-btn" href="#/record/epic-of-gilgamesh-standard-babylonian">A famous tablet</a>'+
  '<a class="c25-btn" href="#/record/phaistos-disc">A mystery</a>'+
  '<a class="c25-btn" href="#/record/indus-valley-harappan-civilisation">A civilisation</a>'+
  '</div><details class="c25-more"><summary>Guided trails &amp; what the labels mean</summary><div class="c25-row" style="margin-top:8px">'+
  '<button class="c25-btn" data-c25="trails">Guided trails</button>'+
  '<button class="c25-btn" data-c25="tiers">What the labels mean</button></div></details>';
 main.insertBefore(strip,main.firstChild);
 function go(){var q=document.getElementById("c25-q").value.trim();if(q)location.hash="#/explore?q="+encodeURIComponent(q);}
 document.getElementById("c25-go").addEventListener("click",go);
 document.getElementById("c25-q").addEventListener("keydown",function(e){if(e.key==="Enter")go();});}
/* ---- record tools bar: same place on every record ---- */
function injectRecordTools(){var m=location.hash.match(/^#\/record\/([^?]+)/);var old=document.getElementById("c25-record-tools");
 if(!m){if(old)old.remove();return;}
 var id=decodeURIComponent(m[1]);if(old&&old.dataset.id===id)return;if(old)old.remove();
 var main=document.getElementById("view-detail");if(!main)return;
 var bar=document.createElement("section");bar.className="c25-strip";bar.id="c25-record-tools";bar.dataset.id=id;
 bar.setAttribute("aria-label","Record tools");
 bar.innerHTML='<div class="c25-row">'+
  '<button class="c25-btn" data-c25="how" data-id="'+esc(id)+'">How we know</button>'+
  '<button class="c25-btn" data-c25="contemp" data-id="'+esc(id)+'">Alive at the same time as…</button>'+
  '<button class="c25-btn" data-c25="teacher" data-id="'+esc(id)+'">Teacher sheet</button></div>';
 var head=main.querySelector('.detail-head');
 if(head&&head.parentNode===main)main.insertBefore(bar,head.nextSibling);
 else if(head)head.after(bar); /* H1 first: tools never precede the record title; no head yet = wait for next scan */}
/* search preserve: restore q after Back/render */
function preserveSearch(){var q=document.getElementById("q");if(!q||q.dataset.c25)return;q.dataset.c25="1";
 try{var saved=sessionStorage.getItem("atlas-c25-q");if(saved&&!q.value)q.value=saved;}catch(e){}
 q.addEventListener("input",function(){try{sessionStorage.setItem("atlas-c25-q",q.value);}catch(e){}});}
function init(){ensureDlg();fiveDoors();homeStrip();injectRecordTools();preserveSearch();window.addEventListener("hashchange",function(){setTimeout(function(){homeStrip();injectRecordTools();},50);});
 new MutationObserver(function(){fiveDoors();homeStrip();injectRecordTools();preserveSearch();}).observe(document.body,{childList:true,subtree:false});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,600);});
else setTimeout(init,600);
window.__atlasCritic25={version:"v312-prototype",tiers:TIERS,trails:TRAILS,loadCore:loadCore,
 deferred:["offline pack","3D/globe","accounts/comments/social"]};
})();

}catch(e){console.error('[lane9 merged layer critic25.js]',e);(window.__atlasLayerErrors=window.__atlasLayerErrors||[]).push(String(e));}
;
/* === lane9 v339: assets/verified313.js merged verbatim below (sha256 13a1a0924816ec5cea0a5a4443ac38ddb2f906b5de522e7f016a5841c59f07cf) === */
try{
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

}catch(e){console.error('[lane9 merged layer verified313.js]',e);(window.__atlasLayerErrors=window.__atlasLayerErrors||[]).push(String(e));}
;
/* === lane9 v339: assets/inspect-all.js merged verbatim below (sha256 02508c962f8ce0bc7b5e018f4451951849a34cc3e3bf2619d54a5191ce10c057) === */
try{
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
    RECORDS.forEach(function(r){ var m=visibleMedia(r).filter(function(x){return MEDIA_FILES[x.id]&&x.licence_status==="recorded"&&!x.is_ai_generated&&(!window.__atlasCuratedFeatured||window.__atlasCuratedFeatured[x.id]);})[0]; /* v339 lane5: strip = curated records */ if(m) (byColl[r.collection]=byColl[r.collection]||[]).push({r:r,m:m}); });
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

}catch(e){console.error('[lane9 merged layer inspect-all.js]',e);(window.__atlasLayerErrors=window.__atlasLayerErrors||[]).push(String(e));}
;
/* === lane9 v339: assets/best326.js merged verbatim below (sha256 d407412dd5cffb68681182a50ecf44524d2ce6dd4c0bc8f36e1a94e636b90ecb) === */
try{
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

}catch(e){console.error('[lane9 merged layer best326.js]',e);(window.__atlasLayerErrors=window.__atlasLayerErrors||[]).push(String(e));}
;
/* === lane9 v339: assets/lane5.js merged verbatim below (sha256 f4390323b37a016535ba436ef72fa8157713831a1d633be273a7917bb632f7d5) === */
try{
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
  strip("lane5-map-coverage","view-map","Coverage, honestly: 625 of the 2,132 records in the Atlas are plotted with a grounded pin (29%); 420 of those are both pinned and dated. The 94 newly added records have no pins. Records without a single grounded point are never plotted or guessed.","#/map");
  strip("lane5-timeline-coverage","view-timeline","Coverage, honestly: 1,210 of the 2,132 records in the Atlas carry a dating span (57%), including 91 of the 94 newly added records (all 94 carry a dating label); 922 records without a span are listed separately, never given invented dates.","#/timeline");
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

}catch(e){console.error('[lane9 merged layer lane5.js]',e);(window.__atlasLayerErrors=window.__atlasLayerErrors||[]).push(String(e));}
;
/* === lane9 v339: assets/image-first-home.js merged verbatim below (sha256 793f7512017640a62d440f94b36edc4f4d29c1e6c3e2c6da682ad1aa0050d27c) === */
try{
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
 "@media(min-width:900px){#image-first-home{display:grid;grid-template-columns:minmax(0,1.28fr) minmax(320px,.72fr);align-items:stretch}#image-first-home #hero-photo{min-height:560px}#image-first-home .hcar-stage{flex:1;height:auto!important;min-height:390px}#image-first-home .ifh-controls{justify-content:flex-start;padding:22px}}"+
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
 /* v344 lane2: same shell-prune as l7-wing-details - a payload-less
    .ifh-count is a blank disclosure row; drop it before any re-mint. */
 if(shell)shell.querySelectorAll(".ifh-count").forEach(function(d){
  if(!d.querySelector(".hcar-count-note"))d.remove();
 });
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

}catch(e){console.error('[lane9 merged layer image-first-home.js]',e);(window.__atlasLayerErrors=window.__atlasLayerErrors||[]).push(String(e));}
;
/* === lane9 v339: original assets/v338-fix.js below === */
/* Atlas v335 fix layer (Gemini v331 PASS-WITH-FIXES items) + newly-added-records layer.
   Packed data files are NOT hand-edited (built-site repo, no build script):
   the newly added records ship with their own detail view,
   search-by-name and hash route. Reader copy scopes every count honestly. */
(function(){
"use strict";
var OVERLAY={"new":[{"id":"talayotic-menorca","title":"Talayotic Menorca","collection":"civilisation","summary":"Prehistoric Menorcan society known for mortarless monumental stone building: talayots, T-shaped taula sanctuaries, boat-shaped navetas, circular houses, rock-cut burials and pillar-supported roofs, spread through farming and herding landscapes.","modern_country":"Spain","dating_start":-1600,"dating_end":-123,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Menorca contains Talayotic monumental stone structures, including substantial talayots.","grade":"ESTABLISHED","sources":[{"url":"https://whc.unesco.org/en/list/1528","pinpoint":"Brief synthesis: nine components, 1600-123 BCE, cyclopean typologies"},{"url":"https://www.cambridge.org/core/journals/radiocarbon/article/abs/chronological-framework-for-the-early-talayotic-period-in-menorca-the-settlement-of-cornia-nou/E4421255765E7C96A8B0B1D6AA020ECE","pinpoint":"Abstract: Cornia Nou Talayotic structures, massive western talayot, radiocarbon phases"}]},{"statement":"The UNESCO serial property has nine component areas in Migjorn and Tramuntana, with cyclopean structures dated 1600 BCE to 123 BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://whc.unesco.org/en/list/1528","pinpoint":"Brief synthesis: nine components, 1600-123 BCE, cyclopean typologies"}]},{"statement":"Characteristic forms include artificial caves, truncated cone-shaped talayots, taula enclosures, navetas, circular houses and hypostyles.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://whc.unesco.org/en/list/1528","pinpoint":"Brief synthesis: nine components, 1600-123 BCE, cyclopean typologies"}]},{"statement":"Spatial change and visual links between sites have been interpreted as suggesting hierarchy, networks and possible cosmological meanings.","grade":"PROVISIONAL","sources":[{"url":"https://whc.unesco.org/en/list/1528","pinpoint":"Brief synthesis: nine components, 1600-123 BCE, cyclopean typologies"}]},{"statement":"At Cornia Nou, radiocarbon phases place first recorded South Building occupation in 1100-900 BCE, then c.900-800 and 800-600 BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/radiocarbon/article/abs/chronological-framework-for-the-early-talayotic-period-in-menorca-the-settlement-of-cornia-nou/E4421255765E7C96A8B0B1D6AA020ECE","pinpoint":"Abstract: Cornia Nou Talayotic structures, massive western talayot, radiocarbon phases"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Montef%C3%AD_northern_talayot.jpg/1280px-Montef%C3%AD_northern_talayot.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Montef%C3%AD_northern_talayot.jpg","caption":"Northern talayot of Montefí talayotic settlement, Ciutadella, Minorca.","credit":"Dreizung","licence":"CC BY 3.0","licence_url":"https://creativecommons.org/licenses/by/3.0","kind":"photograph/artefact","original_dimensions":[3888,2592]}],"relationships":[{"target":"naveta-des-tudons","type":"contains","grade":"STRONGLY_SUPPORTED"}],"notes":["1600 BCE is UNESCO property range, not uncontested culture start; talayot function/hierarchy/orientation interpretive."],"dating_label":"1600–123 BCE (UNESCO serial-property range for cyclopean structures; not an uncontested culture start)"},{"id":"gumelnita-culture","title":"Gumelnița culture","collection":"civilisation","summary":"Fifth-millennium BCE Eneolithic culture of the north-eastern Balkans, named for the Gumelnița tell near Oltenița. Tell settlements, decorated ceramics, flint/bone/horn working, copper and gold, and small figurines; part of the Kodjadermen-Gumelnița-Karanovo VI complex.","modern_country":"Romania and Bulgaria","dating_start":-4700,"dating_end":-3900,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The culture is named for the Gumelnița tell in Romania near the Danube and Oltenița.","grade":"ESTABLISHED","sources":[{"url":"https://muzeulbucurestiului.ro/en/viata-in-sud-estul-romaniei-acum-6500-de-ani-2/","pinpoint":"Opening paragraphs: name, Eneolithic date, distribution, tells, material culture"},{"url":"https://pubmed.ncbi.nlm.nih.gov/37231015/","pinpoint":"Abstract: KGK VI c.4700-3900 cal BCE, tell+cemetery, diet, climate/collapse"}]},{"statement":"It belongs to the fifth-millennium BCE Eneolithic/Chalcolithic north-eastern Balkans.","grade":"ESTABLISHED","sources":[{"url":"https://muzeulbucurestiului.ro/en/viata-in-sud-estul-romaniei-acum-6500-de-ani-2/","pinpoint":"Opening paragraphs: name, Eneolithic date, distribution, tells, material culture"},{"url":"https://pubmed.ncbi.nlm.nih.gov/37231015/","pinpoint":"Abstract: KGK VI c.4700-3900 cal BCE, tell+cemetery, diet, climate/collapse"}]},{"statement":"Distribution ran from the Black Sea towards central Bulgaria, north to the Carpathians and south beyond the Balkan Mountains.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://muzeulbucurestiului.ro/en/viata-in-sud-estul-romaniei-acum-6500-de-ani-2/","pinpoint":"Opening paragraphs: name, Eneolithic date, distribution, tells, material culture"}]},{"statement":"Some settlements were tells from intensive occupation of one place, often near water or on promontories.","grade":"ESTABLISHED","sources":[{"url":"https://muzeulbucurestiului.ro/en/viata-in-sud-estul-romaniei-acum-6500-de-ani-2/","pinpoint":"Opening paragraphs: name, Eneolithic date, distribution, tells, material culture"},{"url":"https://pubmed.ncbi.nlm.nih.gov/37231015/","pinpoint":"Abstract: KGK VI c.4700-3900 cal BCE, tell+cemetery, diet, climate/collapse"}]},{"statement":"Material culture included decorated ceramics, stone/bone/horn tools, copper objects, gold jewellery and clay figurines.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://muzeulbucurestiului.ro/en/viata-in-sud-estul-romaniei-acum-6500-de-ani-2/","pinpoint":"Opening paragraphs: name, Eneolithic date, distribution, tells, material culture"}]},{"statement":"Isotope evidence indicates a crop-based diet supplemented by fish, molluscs and game, with heavily manured crops.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/37231015/","pinpoint":"Abstract: KGK VI c.4700-3900 cal BCE, tell+cemetery, diet, climate/collapse"}]},{"statement":"Climatic pressure after 4300 cal BCE is linked to KGK VI decline/collapse beginning c.4350 cal BCE.","grade":"PROVISIONAL","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/37231015/","pinpoint":"Abstract: KGK VI c.4700-3900 cal BCE, tell+cemetery, diet, climate/collapse"}]}],"media":[],"relationships":[],"notes":["Numeric range is wider KGK VI c.4700-3900; museum describes two phases over almost a millennium — boundaries definition-dependent."],"dating_label":"c.4700–3900 cal BCE (Kodjadermen-Gumelnița-Karanovo VI span)"},{"id":"unetice-culture","title":"Únětice culture","collection":"civilisation","summary":"Early Bronze Age culture of central Europe named after Únětice near Prague: shared burial customs and pottery, farming settlements, expanding bronze production and trade, metal hoards and exceptionally rich mound burials.","modern_country":"Czech Republic, Germany, Austria and Poland","dating_start":-2200,"dating_end":-1600,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Únětice was an Early Bronze Age culture, central German evidence beginning c.2200 BCE.","grade":"ESTABLISHED","sources":[{"url":"https://alt-thueringen.com/museum/dauerausstellung/bronzezeit/","pinpoint":"Early Bronze Age paragraph: 2200-1600 BC, name, crouched burial, Leubingen"},{"url":"https://www.nature.com/articles/s41598-022-20720-8","pinpoint":"Introduction: 2200-1550 BC central Germany, distribution, settlements, mounds, Leubingen dendro"}]},{"statement":"It was named after the cemetery by Únětice north of Prague.","grade":"ESTABLISHED","sources":[{"url":"https://alt-thueringen.com/museum/dauerausstellung/bronzezeit/","pinpoint":"Early Bronze Age paragraph: 2200-1600 BC, name, crouched burial, Leubingen"},{"url":"https://www.nature.com/articles/s41598-022-20720-8","pinpoint":"Introduction: 2200-1550 BC central Germany, distribution, settlements, mounds, Leubingen dendro"}]},{"statement":"Crouched inhumation was a characteristic burial practice.","grade":"ESTABLISHED","sources":[{"url":"https://alt-thueringen.com/museum/dauerausstellung/bronzezeit/","pinpoint":"Early Bronze Age paragraph: 2200-1600 BC, name, crouched burial, Leubingen"},{"url":"https://www.nature.com/articles/s41598-022-20720-8","pinpoint":"Introduction: 2200-1550 BC central Germany, distribution, settlements, mounds, Leubingen dendro"}]},{"statement":"Richly furnished large mounds, including Leubingen, indicate a wealthy elite.","grade":"ESTABLISHED","sources":[{"url":"https://alt-thueringen.com/museum/dauerausstellung/bronzezeit/","pinpoint":"Early Bronze Age paragraph: 2200-1600 BC, name, crouched burial, Leubingen"},{"url":"https://www.nature.com/articles/s41598-022-20720-8","pinpoint":"Introduction: 2200-1550 BC central Germany, distribution, settlements, mounds, Leubingen dendro"}]},{"statement":"Distribution extended through Bohemia, Moravia, Silesia, Lower Austria and central Germany.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.nature.com/articles/s41598-022-20720-8","pinpoint":"Introduction: 2200-1550 BC central Germany, distribution, settlements, mounds, Leubingen dendro"}]},{"statement":"Settlements were generally unfortified, near water, of a few longhouses; Pömmelte was much larger.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.nature.com/articles/s41598-022-20720-8","pinpoint":"Introduction: 2200-1550 BC central Germany, distribution, settlements, mounds, Leubingen dendro"}]},{"statement":"Hoards suggest an early form of serial metal production.","grade":"PROVISIONAL","sources":[{"url":"https://www.nature.com/articles/s41598-022-20720-8","pinpoint":"Introduction: 2200-1550 BC central Germany, distribution, settlements, mounds, Leubingen dendro"}]},{"statement":"Dendrochronology dates the Leubingen barrow to 1942±10 BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.nature.com/articles/s41598-022-20720-8","pinpoint":"Introduction: 2200-1550 BC central Germany, distribution, settlements, mounds, Leubingen dendro"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Bronze_and_gold_swords_buried_with_the_Nebra_Sky_Disc.png/1280px-Bronze_and_gold_swords_buried_with_the_Nebra_Sky_Disc.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Bronze_and_gold_swords_buried_with_the_Nebra_Sky_Disc.png","caption":"Bronze and gold swords buried with the Nebra Sky Disc, germany Unetice culture, Early Bronze Age","credit":"WFS.Berlin","licence":"CC0","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph/artefact","original_dimensions":[4530,2041]}],"relationships":[],"notes":["End date 1600 museum horizon vs 1550 central Germany — regional variation. 'First state' press framing excluded as debate."],"dating_label":"c.2200–1600 BCE (end 1600 museum horizon; c.1550 in central Germany — regional variation)"},{"id":"gonur-depe","title":"Gonur Depe","collection":"civilisation","summary":"Large Bronze Age proto-urban settlement in south-eastern Turkmenistan, ancient Margiana / BMAC: major central settlement, temple or palace structures and extensive cemeteries.","modern_country":"Turkmenistan","dating_start":-2300,"dating_end":-1500,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Gonur Depe is a Bronze Age site in south-eastern Turkmenistan.","grade":"ESTABLISHED","sources":[{"url":"http://www.anthropology.uw.edu.pl/07/bne-07-03.pdf","pinpoint":"Kufterin & Dubova 2013 pp.33-35: location, probable capital, 25ha, 2843 tombs 2300-1800, habitation to 1500"},{"url":"https://journals.ed.ac.uk/lithicstudies/en/article/view/4490","pinpoint":"Skakun & Terekhina 2021 abstract: SE Turkmenistan, admin/religious centre, 2500-1500 BCE"}]},{"statement":"It was an administrative/religious centre and probable capital of ancient Margiana.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"http://www.anthropology.uw.edu.pl/07/bne-07-03.pdf","pinpoint":"Kufterin & Dubova 2013 pp.33-35: location, probable capital, 25ha, 2843 tombs 2300-1800, habitation to 1500"},{"url":"https://journals.ed.ac.uk/lithicstudies/en/article/view/4490","pinpoint":"Skakun & Terekhina 2021 abstract: SE Turkmenistan, admin/religious centre, 2500-1500 BCE"}]},{"statement":"Occupation ended around 1500 BCE.","grade":"ESTABLISHED","sources":[{"url":"http://www.anthropology.uw.edu.pl/07/bne-07-03.pdf","pinpoint":"Kufterin & Dubova 2013 pp.33-35: location, probable capital, 25ha, 2843 tombs 2300-1800, habitation to 1500"},{"url":"https://journals.ed.ac.uk/lithicstudies/en/article/view/4490","pinpoint":"Skakun & Terekhina 2021 abstract: SE Turkmenistan, admin/religious centre, 2500-1500 BCE"}]},{"statement":"The principal necropolis contains 2,843 excavated tombs, mainly 2300-1800 cal BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"http://www.anthropology.uw.edu.pl/07/bne-07-03.pdf","pinpoint":"Kufterin & Dubova 2013 pp.33-35: location, probable capital, 25ha, 2843 tombs 2300-1800, habitation to 1500"}]},{"statement":"Central settlement c.25 hectares, necropolis c.12 hectares.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"http://www.anthropology.uw.edu.pl/07/bne-07-03.pdf","pinpoint":"Kufterin & Dubova 2013 pp.33-35: location, probable capital, 25ha, 2843 tombs 2300-1800, habitation to 1500"}]}],"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/6/65/Gonur_ruins.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Gonur_ruins.jpg","caption":"ruins of Gonur Tepe, Turkmenistan","credit":"David Stanley","licence":"CC BY 2.0","licence_url":"https://creativecommons.org/licenses/by/2.0","kind":"photograph/artefact","original_dimensions":[1024,768]}],"relationships":null,"notes":["Start date disputed: 2500 (one journal) vs radiocarbon habitation from 2300 — staged dating uses 2300, alternative recorded here. Coords single-source."],"dating_label":"c.2300–1500 BCE (radiocarbon habitation from c.2300; a c.2500 start is also published — disputed)"},{"id":"chenla","title":"Chenla","collection":"civilisation","summary":"Name in Chinese records for early Khmer political formations before Angkor. Best-documented royal centre Ishanapura (Sambor Prei Kuk, Cambodia), flourishing late 6th-early 7th century CE, with temple, hydraulic and inscriptional traditions later important at Angkor.","modern_country":"Cambodia and Laos","dating_start":550,"dating_end":657,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Sambor Prei Kuk is identified as Ishanapura, a Chenla capital in present-day Cambodia.","grade":"ESTABLISHED","sources":[{"url":"https://whc.unesco.org/document/159725","pinpoint":"ICOMOS evaluation 1532: Ishanapura identification, late 6th-early 7th c., history"},{"url":"https://whc.unesco.org/en/list/1532","pinpoint":"Brief synthesis/criteria: Ishanapura, flourishing, Angkor foundations, 186 temples/102 hydraulic features"},{"url":"https://mdpi-res.com/d_attachment/heritage/heritage-02-00118/article_deploy/heritage-02-00118.pdf?version=1563191461","pinpoint":"Shimoda et al. 2019 pp.1941-1942: Ishanapura, inscription/building dates"}]},{"statement":"Ishanapura/Chenla flourished in the late sixth and early seventh centuries CE.","grade":"ESTABLISHED","sources":[{"url":"https://whc.unesco.org/document/159725","pinpoint":"ICOMOS evaluation 1532: Ishanapura identification, late 6th-early 7th c., history"},{"url":"https://whc.unesco.org/en/list/1532","pinpoint":"Brief synthesis/criteria: Ishanapura, flourishing, Angkor foundations, 186 temples/102 hydraulic features"},{"url":"https://mdpi-res.com/d_attachment/heritage/heritage-02-00118/article_deploy/heritage-02-00118.pdf?version=1563191461","pinpoint":"Shimoda et al. 2019 pp.1941-1942: Ishanapura, inscription/building dates"}]},{"statement":"Chenla preceded the Angkorian empire and Sambor Prei Kuk helped lay foundations for Angkorian architecture/culture.","grade":"ESTABLISHED","sources":[{"url":"https://whc.unesco.org/document/159725","pinpoint":"ICOMOS evaluation 1532: Ishanapura identification, late 6th-early 7th c., history"},{"url":"https://whc.unesco.org/en/list/1532","pinpoint":"Brief synthesis/criteria: Ishanapura, flourishing, Angkor foundations, 186 temples/102 hydraulic features"},{"url":"https://www.britannica.com/art/Southeast-Asian-arts/Cambodia-and-Vietnam","pinpoint":"Funan and Chenla section: predecessor kingdoms, geography"}]},{"statement":"The temple zone contains 186 fired-brick temples and 102 hydraulic features.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://whc.unesco.org/en/list/1532","pinpoint":"Brief synthesis/criteria: Ishanapura, flourishing, Angkor foundations, 186 temples/102 hydraulic features"}]},{"statement":"Chenla should not automatically be described as one continuously unitary empire.","grade":"PROVISIONAL","sources":[{"url":"https://www.britannica.com/art/Southeast-Asian-arts/Cambodia-and-Vietnam","pinpoint":"Funan and Chenla section: predecessor kingdoms, geography"},{"url":"https://whc.unesco.org/document/159725","pinpoint":"ICOMOS evaluation 1532: Ishanapura identification, late 6th-early 7th c., history"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Prasat_Boram_%28Cambodia%29_en_2014.jpg/1280px-Prasat_Boram_%28Cambodia%29_en_2014.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Prasat_Boram_(Cambodia)_en_2014.jpg","caption":"S1 Sanctuary, Prasat Boram in Sambor Prei Kuk. Cambodia","credit":"© Pierre André","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[2363,3192]}],"relationships":[{"target":"angkor-archaeological-park","type":"political_succession","grade":"STRONGLY_SUPPORTED"}],"notes":["Dating 550-657 = documented Ishanapura phase only, not secure unitary-state lifespan. No coords: polity, not site; do not borrow Sambor coords. Country field simplifies Laos/Cambodia geography."],"dating_label":"550–657 CE staged phase only (Ishanapura flourishing late 6th–early 7th century CE; not a secure unitary-state lifespan, and Chenla as a name runs later)"},{"id":"maungaroa-rarotonga","title":"Maungaroa Cultural Landscape, Rarotonga","collection":"civilisation","summary":"Forested valley landscape on western Rarotonga: marae, house platforms/terraces, paths and garden remains of Vaka Puaikura / Tinomana line, also a defensive upland position before 19th-century coastal relocation.","modern_country":"Cook Islands","dating_start":1300,"dating_end":1823,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Maungaroa, western Rarotonga, contains extensive pre-contact settlement remains including marae, paepae and house terraces.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://whc.unesco.org/en/tentativelists/6700/","pinpoint":"Cook Islands State submission ref.6700: remains, c.AD1300, defensive, 1823 relocation — tentative, not inscription"},{"url":"https://www.thefreelibrary.com/Productivity%2c+production+and+settlement+in+precontact+Rarotonga%2c+Cook...-a0101497425","pinpoint":"Settlement discussion: Maungaroa marae/paepae/terraces, 14th-century dates, Tinomana defensive position"}]},{"statement":"Settlement evidence reaches back to about the fourteenth century CE / c.AD 1300.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://whc.unesco.org/en/tentativelists/6700/","pinpoint":"Cook Islands State submission ref.6700: remains, c.AD1300, defensive, 1823 relocation — tentative, not inscription"},{"url":"https://www.thefreelibrary.com/Productivity%2c+production+and+settlement+in+precontact+Rarotonga%2c+Cook...-a0101497425","pinpoint":"Settlement discussion: Maungaroa marae/paepae/terraces, 14th-century dates, Tinomana defensive position"}]},{"statement":"It was a prepared defensive position associated with Tinomana Ariki.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://whc.unesco.org/en/tentativelists/6700/","pinpoint":"Cook Islands State submission ref.6700: remains, c.AD1300, defensive, 1823 relocation — tentative, not inscription"},{"url":"https://www.thefreelibrary.com/Productivity%2c+production+and+settlement+in+precontact+Rarotonga%2c+Cook...-a0101497425","pinpoint":"Settlement discussion: Maungaroa marae/paepae/terraces, 14th-century dates, Tinomana defensive position"}]},{"statement":"Cook Islands submitted Maungaroa to UNESCO Tentative List 17 Jan 2024 — submission, not inscription.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://whc.unesco.org/en/news/2666","pinpoint":"UNESCO news: Cook Islands Tentative List submission, Maungaroa paragraph"},{"url":"https://whc.unesco.org/en/tentativelists/6700/","pinpoint":"Cook Islands State submission ref.6700: remains, c.AD1300, defensive, 1823 relocation — tentative, not inscription"}]},{"statement":"Submission counts at least eight marae and three cooking/storage caves.","grade":"PROVISIONAL","sources":[{"url":"https://whc.unesco.org/en/tentativelists/6700/","pinpoint":"Cook Islands State submission ref.6700: remains, c.AD1300, defensive, 1823 relocation — tentative, not inscription"}]},{"statement":"After missionaries arrived in 1823 the community moved coastward and the upland settlement was abandoned.","grade":"PROVISIONAL","sources":[{"url":"https://whc.unesco.org/en/tentativelists/6700/","pinpoint":"Cook Islands State submission ref.6700: remains, c.AD1300, defensive, 1823 relocation — tentative, not inscription"}]}],"media":[],"relationships":[],"notes":["Tentative List = State submission; superlatives attributed, not established. End year 1823 = relocation start, not precise abandonment."],"dating_label":"c.AD 1300–1823 (settlement evidence from c.1300; 1823 coastal relocation — tentative-list endpoints)"},{"id":"khaemwaset-isetnofret-saqqara-shaft-2026","title":"Khaemwaset and Isetnofret sarcophagi shaft, Saqqara","collection":"discovery","summary":"December 2026 announcement: deep shaft at East Tabbet el-Geish, southern Saqqara, chambers with three granite sarcophagi inscribed for Isetnofret I and Prince Khaemwaset, canopic jars and amulets in a reportedly sealed chamber. Original burial vs later deposit unestablished; no publication/remains confirmed.","modern_country":"Egypt","dating_start":-1292,"dating_end":-1189,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"A shaft c.11m deep at East Tabbet el-Geish leads to chambers with three granite sarcophagi.","grade":"PROVISIONAL","sources":[{"url":"https://www.smithsonianmag.com/smart-news/archaeologists-in-egypt-unearthed-a-3200-year-old-burial-shaft-and-three-sarcophagi-linked-to-the-royal-family-of-ramses-ii-180990106/","pinpoint":"21 Dec 2026 announcement, sealed chamber, further examination required"},{"url":"https://www.scientificamerican.com/article/newly-discovered-burial-shaft-in-egypt-may-hold-worlds-first-egyptologist/","pinpoint":"Announcement specifics, chambers, outside experts urge caution"}]},{"statement":"One sarcophagus bears Isetnofret I's name/titles, two bear Khaemwaset's.","grade":"PROVISIONAL","sources":[{"url":"https://www.smithsonianmag.com/smart-news/archaeologists-in-egypt-unearthed-a-3200-year-old-burial-shaft-and-three-sarcophagi-linked-to-the-royal-family-of-ramses-ii-180990106/","pinpoint":"21 Dec 2026 announcement, sealed chamber, further examination required"},{"url":"https://www.scientificamerican.com/article/newly-discovered-burial-shaft-in-egypt-may-hold-worlds-first-egyptologist/","pinpoint":"Announcement specifics, chambers, outside experts urge caution"}]},{"statement":"A separate sealed chamber held a Khaemwaset sarcophagus with canopic jars and carnelian/turquoise/faience amulets.","grade":"PROVISIONAL","sources":[{"url":"https://www.smithsonianmag.com/smart-news/archaeologists-in-egypt-unearthed-a-3200-year-old-burial-shaft-and-three-sarcophagi-linked-to-the-royal-family-of-ramses-ii-180990106/","pinpoint":"21 Dec 2026 announcement, sealed chamber, further examination required"},{"url":"https://www.scientificamerican.com/article/newly-discovered-burial-shaft-in-egypt-may-hold-worlds-first-egyptologist/","pinpoint":"Announcement specifics, chambers, outside experts urge caution"}]},{"statement":"This shaft is the original tomb/burial place of Khaemwaset and/or Isetnofret I.","grade":"DISPUTED","sources":[{"url":"https://www.smithsonianmag.com/smart-news/archaeologists-in-egypt-unearthed-a-3200-year-old-burial-shaft-and-three-sarcophagi-linked-to-the-royal-family-of-ramses-ii-180990106/","pinpoint":"21 Dec 2026 announcement, sealed chamber, further examination required"},{"url":"https://www.scientificamerican.com/article/newly-discovered-burial-shaft-in-egypt-may-hold-worlds-first-egyptologist/","pinpoint":"Announcement specifics, chambers, outside experts urge caution"}]},{"statement":"Human remains of Khaemwaset or Isetnofret were found inside.","grade":"DISPUTED","sources":[{"url":"https://www.smithsonianmag.com/smart-news/archaeologists-in-egypt-unearthed-a-3200-year-old-burial-shaft-and-three-sarcophagi-linked-to-the-royal-family-of-ramses-ii-180990106/","pinpoint":"21 Dec 2026 announcement, sealed chamber, further examination required"},{"url":"https://www.scientificamerican.com/article/newly-discovered-burial-shaft-in-egypt-may-hold-worlds-first-egyptologist/","pinpoint":"Announcement specifics, chambers, outside experts urge caution"}]}],"media":[],"relationships":[{"target":"saqqara-step-pyramid-djoser","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Dating = 19th Dynasty bracket, announced c.3200 years old 21 Dec 2026. Single announcement, secondary reporting."],"dating_label":"19th Dynasty bracket, c.1292–1189 BCE (announced c.3,200 years old; no narrower shaft date published)"},{"id":"tenea-archaic-temple-cemetery-2026","title":"Archaic two-entrance temple and expanded cemetery at ancient Tenea","collection":"discovery","summary":"2026 season near Chiliomodi, Corinthia: Archaic temple on Kastraki-Dafnias hill (16.85×9.5m, 766m, double eastern entrance + southern doorway, deity unnamed); Roman cemetery around Funerary Monument III now 116 burials; Archaic road and marble-revetted Roman building.","modern_country":"Greece","dating_start":-600,"dating_end":-480,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"An Archaic temple c.16.85×9.5m was excavated at Kastraki-Dafnias at 766m elevation.","grade":"PROVISIONAL","sources":[{"url":"https://www.heritagedaily.com/2026/12/excavations-at-tenea-reveal-archaic-greek-temple-and-luxurious-roman-building/160524","pinpoint":"Temple, cemetery, Roman building sections; credits Greek Ministry of Culture"},{"url":"https://archaeologymag.com/2026/12/archaic-temple-roman-cemetery-ancient-tenea/","pinpoint":"766m temple, cemetery totals, road; ministry source line"}]},{"statement":"It had a double eastern doorway with off-centre Doric column and a single southern doorway.","grade":"PROVISIONAL","sources":[{"url":"https://www.heritagedaily.com/2026/12/excavations-at-tenea-reveal-archaic-greek-temple-and-luxurious-roman-building/160524","pinpoint":"Temple, cemetery, Roman building sections; credits Greek Ministry of Culture"},{"url":"https://archaeologymag.com/2026/12/archaic-temple-roman-cemetery-ancient-tenea/","pinpoint":"766m temple, cemetery totals, road; ministry source line"}]},{"statement":"The two-entrance plan indicates a chthonic/oracular cult here.","grade":"DISPUTED","sources":[{"url":"https://www.heritagedaily.com/2026/12/excavations-at-tenea-reveal-archaic-greek-temple-and-luxurious-roman-building/160524","pinpoint":"Temple, cemetery, Roman building sections; credits Greek Ministry of Culture"},{"url":"https://archaeologymag.com/2026/12/archaic-temple-roman-cemetery-ancient-tenea/","pinpoint":"766m temple, cemetery totals, road; ministry source line"}]},{"statement":"Burials around Funerary Monument III now total 116, 12 further structures found 2026.","grade":"PROVISIONAL","sources":[{"url":"https://www.heritagedaily.com/2026/12/excavations-at-tenea-reveal-archaic-greek-temple-and-luxurious-roman-building/160524","pinpoint":"Temple, cemetery, Roman building sections; credits Greek Ministry of Culture"},{"url":"https://archaeologymag.com/2026/12/archaic-temple-roman-cemetery-ancient-tenea/","pinpoint":"766m temple, cemetery totals, road; ministry source line"}]},{"statement":"A reused sarcophagus held two early Byzantine child burials with coin, buckle/brooch and censer.","grade":"PROVISIONAL","sources":[{"url":"https://www.heritagedaily.com/2026/12/excavations-at-tenea-reveal-archaic-greek-temple-and-luxurious-roman-building/160524","pinpoint":"Temple, cemetery, Roman building sections; credits Greek Ministry of Culture"},{"url":"https://archaeologymag.com/2026/12/archaic-temple-roman-cemetery-ancient-tenea/","pinpoint":"766m temple, cemetery totals, road; ministry source line"}]},{"statement":"Archaic paved road exposed to c.25m; Roman building c.142m² with marble revetment further excavated.","grade":"PROVISIONAL","sources":[{"url":"https://www.heritagedaily.com/2026/12/excavations-at-tenea-reveal-archaic-greek-temple-and-luxurious-roman-building/160524","pinpoint":"Temple, cemetery, Roman building sections; credits Greek Ministry of Culture"},{"url":"https://archaeologymag.com/2026/12/archaic-temple-roman-cemetery-ancient-tenea/","pinpoint":"766m temple, cemetery totals, road; ministry source line"}]}],"media":[],"relationships":[{"target":"ancient-corinth","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Dating bracket is generic Archaic; no narrower construction date in sources. Ministry page not opened — secondary reporting. Sarcophagus material inconsistently reported, not asserted."],"dating_label":"Archaic bracket, c.600–480 BCE (generic period bracket; no narrower construction date in opened sources)"},{"id":"colosseum-ghost-inscription-domitian-2026","title":"Colosseum ghost inscription re-read as a Domitian dedication","collection":"unresolved","summary":"2026 JRA paper: two architrave blocks (found 1813, reinscribed 5th c.) retain only dowel holes of an earlier metal-letter inscription. Laser scan of 66 holes argues many were cut away; authors tentatively propose Domitian completed the arena, challenging 1995 Vespasian/Titus spoils reconstruction. Authors stress not verifiable from holes alone.","modern_country":"Italy","dating_start":81,"dating_end":96,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Two blocks found 1813 carry a 5th-century repair inscription over an earlier metal-letter inscription, only dowel holes remaining.","grade":"PROVISIONAL","sources":[{"url":"https://doi.org/10.1017/S1047759426100981","pinpoint":"Paper: blocks, Alföldy study, Domitian reconstruction, conclusions — tentative, not verifiable"}]},{"statement":"Laser scanning recorded 66 surviving dowel holes; centre cut back, substantial share of original holes may be lost.","grade":"PROVISIONAL","sources":[{"url":"https://doi.org/10.1017/S1047759426100981","pinpoint":"Paper: blocks, Alföldy study, Domitian reconstruction, conclusions — tentative, not verifiable"},{"url":"https://archaeologymag.com/2026/12/ghost-inscription-in-the-colosseum-domitian/","pinpoint":"Laser scan 66 holes, proposed reading, DOI"}]},{"statement":"The lost inscription named Domitian as completing the arena.","grade":"DISPUTED","sources":[{"url":"https://doi.org/10.1017/S1047759426100981","pinpoint":"Paper: blocks, Alföldy study, Domitian reconstruction, conclusions — tentative, not verifiable"},{"url":"https://archaeologymag.com/2026/12/ghost-inscription-in-the-colosseum-domitian/","pinpoint":"Laser scan 66 holes, proposed reading, DOI"}]},{"statement":"The 1995 Vespasian/Titus spoils-of-war reconstruction is established fact.","grade":"DISPUTED","sources":[{"url":"https://doi.org/10.1017/S1047759426100981","pinpoint":"Paper: blocks, Alföldy study, Domitian reconstruction, conclusions — tentative, not verifiable"}]},{"statement":"Letters were removed in erasure of Domitian's memory after 96 CE.","grade":"DISPUTED","sources":[{"url":"https://doi.org/10.1017/S1047759426100981","pinpoint":"Paper: blocks, Alföldy study, Domitian reconstruction, conclusions — tentative, not verifiable"}]}],"media":[],"relationships":[],"notes":["Dating 81-96 = proposed Domitianic window only. Later inscription 425-450."],"dating_label":"AD 81–96 (proposed Domitianic window only; the surviving reinscription is 5th century)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"DEFC site 17 description: location, <5ha, 4.3m mound, building levels, 16 accelerator dates","url":"https://defc.acdh.oeaw.ac.at/publicrecords/site/detail/17"},{"pinpoint":"Peasnall 2002 Expedition: Sason River, Taurus foothills, discovered 1989, excavations from 1991","url":"https://www.penn.museum/sites/expedition/intricacies-of-hallan-cemi/"}],"statement":"Hallan Çemi is a small stratified mound under 5 ha on the west bank of the Sason Stream in Batman Province, about 50 km north of Batman."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"DEFC site 17: OxA 12298-99, 12328-41, few hundred years, mid-10th millennium cal BC","url":"https://defc.acdh.oeaw.ac.at/publicrecords/site/detail/17"}],"statement":"Sixteen accelerator radiocarbon dates place occupation for a few hundred years toward the end of the 11th millennium BP in radiocarbon years, i.e. mid-10th millennium cal BCE."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"DEFC site 17 description, building levels","url":"https://defc.acdh.oeaw.ac.at/publicrecords/site/detail/17"}],"statement":"At least four pre-pottery building levels are known; only three were excavated to any meaningful degree before work ceased."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Peasnall 2002: hut form/size, two large structures, benches/hearths, cattle skull","url":"https://www.penn.museum/sites/expedition/intricacies-of-hallan-cemi/"}],"statement":"Huts were semi-subterranean wattle-and-daub on stone foundations, rarely over 2 m across; two upper-level structures about 6 m across had stone benches and plastered hearths."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Peasnall 2002 subsistence paragraphs (Redding/Nesbitt analyses acknowledged)","url":"https://www.penn.museum/sites/expedition/intricacies-of-hallan-cemi/"}],"statement":"Subsistence was almost completely from wild resources with no wild cereals reported; bitter vetch, wild lentils, Gundelia, almonds and pistachios were staples."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Peasnall 2002: pig husbandry interpretation - excavator argument, not settled consensus; capped","url":"https://www.penn.museum/sites/expedition/intricacies-of-hallan-cemi/"}],"statement":"The excavators argued the earliest animal-domestication attempts apart from dogs involved pigs at Hallan Çemi."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":-9300,"dating_start":-9700,"id":"hallan-cemi","latitude":null,"longitude":null,"media":[],"modern_country":"Türkiye","notes":["Gap: 12-8k BCE period trough + SE Anatolia PPNA. Dating staged -9700/-9300 as rounded mid-10th-millennium window from DEFC; do not present as exact founding/abandonment years. 'Oldest permanently settled village in Anatolia' is a 2002 claim - not staged as established. Site now under Batman Dam lake per Penn article; verify current status before any visitor copy."],"relationships":null,"summary":"Small Pre-Pottery Neolithic A mound on the Sason Stream, Batman Province, south-eastern Anatolia. Semi-subterranean huts, two larger bench-and-hearth structures, carved stone bowls/pestles, obsidian from Van/Bingöl, and a wild-resource subsistence with no wild cereals reported and early pig husbandry argued by the excavators.","title":"Hallan Çemi","dating_label":"c.9700–9300 BCE (rounded mid-10th-millennium cal BCE window; not exact founding/abandonment years)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Petrova 2012 Documenta Praehistorica 39:75-82, introduction: distribution, Yarim Tepe I, Tell Hassuna naming","url":"https://www.researchgate.net/publication/335137519_A_technological_study_of_Hassuna_culture_ceramics_Yarim_Tepe_I_settlement"}],"statement":"The Hassuna culture is a 6th-millennium BCE culture of northern Mesopotamia, spread from the Tigris basin/Hatra district in the east to the Khabur in the west."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Petrova 2012 introduction: Tell Hassuna location, Lloyd/Safar 1945 archaic/standard division","url":"https://www.researchgate.net/publication/335137519_A_technological_study_of_Hassuna_culture_ceramics_Yarim_Tepe_I_settlement"},{"pinpoint":"Hawkins 1998 Proc Brit Acad 97: Hassuna 1943-4 with Safar, fifteen levels to virgin soil, pisé houses, camp-site level","url":"https://www.thebritishacademy.ac.uk/documents/1415/97p359.pdf"}],"statement":"Tell Hassuna, about 30 km south of Mosul and 12 km west of the Tigris, gave the culture its name after Lloyd and Safar's 1943-44 excavations defined a coherent sequence."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Hawkins 1998: two linked soundings, fifteen levels, Ubaid/Halaf then Hassuna type","url":"https://www.thebritishacademy.ac.uk/documents/1415/97p359.pdf"}],"statement":"The Tell Hassuna sequence ran from a basal camp-site level of hearths, pots and burials up through successive pisé-built house levels, with Ubaid and Halaf pottery in upper levels."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Petrova 2012 introduction: Yarim Tepe I 7km SW of Tell Afar, 1969-76, 12 horizons","url":"https://www.researchgate.net/publication/335137519_A_technological_study_of_Hassuna_culture_ceramics_Yarim_Tepe_I_settlement"}],"statement":"Yarim Tepe I in the Sinjar valley, investigated 1969-76, has a 6 m cultural layer with 12 construction horizons reflecting all stages of Hassuna development."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Petrova 2012 abstract + sample: 25 vessels horizon XII, 25 horizon VII, clay/temper analysis","url":"https://www.researchgate.net/publication/335137519_A_technological_study_of_Hassuna_culture_ceramics_Yarim_Tepe_I_settlement"}],"statement":"Archaic and Standard Hassuna were defined on pottery morphology and decoration; technological study of 50 Yarim Tepe I vessels shows changing clay selection and organic/dung temper between horizons XII and VII."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":-6000,"dating_start":-6500,"id":"hassuna-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Poterie_d%C3%A9cor_incis%C3%A9_Hassuna_Louvre_28122017_3.jpg/1280px-Poterie_d%C3%A9cor_incis%C3%A9_Hassuna_Louvre_28122017_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Poterie_d%C3%A9cor_incis%C3%A9_Hassuna_Louvre_28122017_3.jpg","caption":"Fragment of pottery with incised and painted decor. From Tell Hassuna, 6500 - 6000 BC. Now in the Louvre Museum ( Near Eastern Antiquities - Room 1a ).","credit":"Vassil","licence":"CC0","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph/artefact","original_dimensions":[2720,2600]}],"modern_country":"Iraq","notes":["Gap: early Pottery Neolithic northern Mesopotamia - Halaf/Ubaid present, Hassuna/Samarra absent standalone. Dating staged as rounded 6th millennium; proto/archaic subdivisions and exact start/end vary by scheme, do not harden. No coords: culture, not one site."],"relationships":[{"grade":"PROVISIONAL","target":"ubaid-culture","type":"contemporary_with","type_note":"preceded_by_or_overlaps"},{"grade":"PROVISIONAL","target":"tell-halaf-guzana","type":"contemporary_with","type_note":"contemporary_with"}],"summary":"Sixth-millennium BCE Pottery Neolithic culture of northern Mesopotamia, named from Tell Hassuna south of Mosul. Archaic-to-Standard Hassuna pottery sequence, pisé/mud-brick village levels at Tell Hassuna and a 12-horizon sequence at Yarim Tepe I in the Sinjar valley.","title":"Hassuna culture","dating_label":"c.6500–6000 BCE in the calibrated Tell es-Sawwan scheme (older teaching schemes give a rounded 6th millennium, c.6000–5000 BCE)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Müller 2010 J Neolithic Archaeology: introduction, 4100-2800 BC extent, grave forms/enclosures","url":"https://www.offa-journal.org/index.php/jna/article/download/44/44/224"},{"pinpoint":"Fraser et al. 2018 abstract via Uppsala: TRB c.4000-2800 cal BCE","url":"https://jakobssonlab.iob.uu.se/2018/02/28/new-insights-on-cultural-dualism-and-population-structure-in-the-middle-neolithic-funnel-beaker-culture-on-the-island-of-gotland/"}],"statement":"Funnel Beaker (Trichterbecherkultur, TRB) societies existed c.4100-2800 BCE from the Carpathians to southern Norway and from the Netherlands to eastern Poland."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Müller 2010: grave-type questions, North Frisian table 94 megaliths/15 non-megalithic grave sites","url":"https://www.offa-journal.org/index.php/jna/article/download/44/44/224"}],"statement":"TRB grave forms include flat graves, non-megalithic long mounds, dolmens and passage graves, alongside causewayed enclosures."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Fraser et al. 2018 abstract: Ansarve dolmen radiocarbon/Sr, mtDNA, diet","url":"https://jakobssonlab.iob.uu.se/2018/02/28/new-insights-on-cultural-dualism-and-population-structure-in-the-middle-neolithic-funnel-beaker-culture-on-the-island-of-gotland/"}],"statement":"On Gotland the Ansarve dolmen, the island's only confirmed TRB burial, was used c.3300-2700 cal BCE by people with local strontium signals."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Fraser et al. 2018 abstract: coexistence several hundred years, separate identity/diet","url":"https://jakobssonlab.iob.uu.se/2018/02/28/new-insights-on-cultural-dualism-and-population-structure-in-the-middle-neolithic-funnel-beaker-culture-on-the-island-of-gotland/"}],"statement":"Ansarve TRB individuals had maternal affinity to other Early/Middle Neolithic farming cultures and a strict terrestrial or slightly varied diet, distinct from contemporaneous Pitted Ware people on Gotland."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Müller 2010 summary/model - interpretation, capped","url":"https://www.offa-journal.org/index.php/jna/article/download/44/44/224"}],"statement":"Müller's model reads a shift from less regulated TRB North groups c.3400 BCE to a more stratified formation c.3000 BCE, with enclosures/dolmens as ritual cooperation and passage graves as ritual collectivity."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":-2800,"dating_start":-4100,"id":"funnel-beaker-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Funnel_Beaker_culture_pottery%2C_Museum_of_Kladno%2C_176030.jpg/1280px-Funnel_Beaker_culture_pottery%2C_Museum_of_Kladno%2C_176030.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Funnel_Beaker_culture_pottery,_Museum_of_Kladno,_176030.jpg","caption":"Pottery of the Funnel Beaker culture. Copper Age. Found in Stehelčeves. The Sládeček Museum of Local History in Kladno.","credit":"Zde","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[2736,1824]}],"modern_country":"Denmark, Germany, Netherlands, Poland, Sweden and Norway (modern states across the TRB area)","notes":["Gap: northern-Europe Neolithic culture standalone (Ertebølle present, TRB mention-only). Start date staged 4100 (Müller) with 4000 variant in Fraser abstract recorded in claim 1. No coords: multi-region culture. Do not stage 'first farmers of Scandinavia' as a blanket established claim - regional timing differs."],"relationships":[{"grade":"PROVISIONAL","target":"ertebolle-culture","type":"technological_development_from","type_note":"succeeded"}],"summary":"Neolithic farming societies of the North European Plain and southern Scandinavia, c.4100/4000-2800 BCE, named for funnel-necked beakers. Megalithic dolmens and passage graves, causewayed enclosures, long mounds and flat graves; regional groups varied and the transition to farming was gradual and uneven.","title":"Funnel Beaker culture (TRB)","dating_label":"c.4100/4000–2800 BCE (start 4100 in one scheme, 4000 variant recorded)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Lindsay & Greene 2013 J Anthropol Archaeol 32:691-712, LBA ca.1550-1150 BC, single horizon, type sites Hrazdan/Ararat valleys","url":"https://www.aragatsarch.com/_files/ugd/865807_5bdc8521196c460680a3a74f69917e9c.pdf"}],"statement":"Late Bronze Age material culture across the southern Caucasian highlands is consistent enough to be classified as a single horizon: Lchashen-Metsamor."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Lindsay & Greene 2013 footnote on horizon definition and Iron I extension","url":"https://www.aragatsarch.com/_files/ugd/865807_5bdc8521196c460680a3a74f69917e9c.pdf"}],"statement":"The horizon was established through mid-20th-century type-site excavations at Lchashen in the Hrazdan valley and Metsamor in the Ararat valley, and extends through Iron I (Lchashen-Metsamor 4-6) into the first quarter of the 1st millennium BCE."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Antiquity ArAGATS chronological model: abstract, 236 dates, EBA/LBA/Iron 3 framework - opened via Cambridge-content mirror host, verify canonical DOI at ingest","url":"https://multimediafluids.uam.elogim.com/core/journals/antiquity/article/new-chronological-model-for-the-bronze-and-iron-age-south-caucasus-radiocarbon-results-from-project-aragats-armenia/10D64ACFEBADAA6A5FCBE57159B03EC1"}],"statement":"Project ArAGATS radiocarbon work on the Tsaghkahovit Plain models Bronze and Iron Age occupation c.3300-300 BCE, with the Late Bronze Age broadly c.1500-1150 BCE in its initial framework."},{"grade":"ESTABLISHED","sources":[{"pinpoint":"Lindsay & Greene 2013 abstract/introduction: fortress, shrine, cemetery, residential sites","url":"https://www.aragatsarch.com/_files/ugd/865807_5bdc8521196c460680a3a74f69917e9c.pdf"},{"pinpoint":"Antiquity ArAGATS model: settlement and cemetery contexts, Gegharot/Aragatsi Berd","url":"https://multimediafluids.uam.elogim.com/core/journals/antiquity/article/new-chronological-model-for-the-bronze-and-iron-age-south-caucasus-radiocarbon-results-from-project-aragats-armenia/10D64ACFEBADAA6A5FCBE57159B03EC1"}],"statement":"LBA sites in Armenia include hilltop fortresses, shrines, cemeteries and ephemeral residential complexes."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Lindsay & Greene 2013 abstract/argument - interpretation, capped","url":"https://www.aragatsarch.com/_files/ugd/865807_5bdc8521196c460680a3a74f69917e9c.pdf"}],"statement":"Lindsay and Greene argue LBA sovereignty emerged through hierarchically organised mobile pastoralists rather than coalescence of settled farming villages."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":-800,"dating_start":-1550,"id":"lchashen-metsamor-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Statuetta_di_uccello_XV%E2%80%93XIV_sec._a.C._Lchashen_Armenia_06.jpg/1280px-Statuetta_di_uccello_XV%E2%80%93XIV_sec._a.C._Lchashen_Armenia_06.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Statuetta_di_uccello_XV%E2%80%93XIV_sec._a.C._Lchashen_Armenia_06.jpg","caption":"Statuetta di uccello, XV–XIV sec. a.C., rinvenuta a Lchashen, Armenia (Museo di Storia dell'Armenia, Yerevan)","credit":"Piergiovanna Grossi","licence":"CC BY 4.0","licence_url":"https://creativecommons.org/licenses/by/4.0","kind":"photograph","original_dimensions":[1848,4000]}],"modern_country":"Armenia (with related material in neighbouring South Caucasus)","notes":["Gap: Caucasus (thin region in prior lane audits). Dating staged -1550 to -800: LBA core 1550-1150 plus Iron I extension into first quarter 1st millennium; end is a rounded horizon end, not a collapse date. Etiuni identification not staged - not in opened sources. No coords: horizon, not site."],"relationships":[{"grade":"PROVISIONAL","target":"trialeti-kurgans","type":"contemporary_with","type_note":"preceded_by"},{"grade":"PROVISIONAL","target":"urartu-kingdom-of-van","type":"contemporary_with","type_note":"contemporary_with_later_phases"},{"grade":"STRONGLY_SUPPORTED","target":"kura-araxes-culture","type":"technological_development_from","type_note":"later_than"}],"summary":"Late Bronze Age to Iron I material-culture horizon of the southern Caucasus highlands, mainly present-day Armenia, defined from type-site excavations at Lchashen and Metsamor. Fortresses, shrines, cemeteries and ephemeral residential sites associated by Project ArAGATS with hierarchically organised mobile pastoralists.","title":"Lchashen-Metsamor culture","dating_label":"c.1550–800 BCE (Late Bronze Age core c.1550–1150 plus Iron I extension; end is a rounded horizon, not a collapse date)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Dal Martello et al. 2021 Archaeol Anthropol Sci 13:62, introduction: Shizhaishan 1955, gold seal, 8th c. BCE-109 BCE","url":"https://discovery.ucl.ac.uk/id/eprint/10124801/1/China-Yunnan_Two-seasonAgriculture-DalMartello%20et%20al.pdf"},{"pinpoint":"Chiou-Peng 2008 BIPPA 28:34-43: type site Shizhaishan, cemeteries, 4th c. BCE-1st c. CE stages","url":"https://journals.lib.washington.edu/index.php/BIPPA/article/download/12013/10638"}],"statement":"Archaeological evidence associated with the Dian was first discovered in 1955 at the Shizhaishan burial site on the south-western bank of Lake Dian."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Dal Martello et al. 2021 introduction, citing Zhang 1997/Allard 1999","url":"https://discovery.ucl.ac.uk/id/eprint/10124801/1/China-Yunnan_Two-seasonAgriculture-DalMartello%20et%20al.pdf"}],"statement":"Current archaeological evidence places the Dian in Yunnan from at least the 8th century BCE until conquest by the Han Dynasty in 109 BCE."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Dal Martello et al. 2021 introduction","url":"https://discovery.ucl.ac.uk/id/eprint/10124801/1/China-Yunnan_Two-seasonAgriculture-DalMartello%20et%20al.pdf"},{"pinpoint":"Chiou-Peng 2008: gold seal, Shiji Dian Kingdom, sedentary crop-growing villages in text","url":"https://journals.lib.washington.edu/index.php/BIPPA/article/download/12013/10638"}],"statement":"Shizhaishan graves contained sophisticated bronzes including weapons, drum-shaped cowrie containers and a gold seal inscribed as the seal of the King of Dian."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Dal Martello et al. 2021 abstract: Dayingzhuang archaeobotany, wheat AMS 750-390 BCE, proposal wording","url":"https://discovery.ucl.ac.uk/id/eprint/10124801/1/China-Yunnan_Two-seasonAgriculture-DalMartello%20et%20al.pdf"}],"statement":"At Dayingzhuang, direct AMS dates on two wheat grains fall between 750 and 390 BCE, and the authors propose intensification toward the end of the Dian through multiple cropping and irrigated rice."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Chiou-Peng 2008 abstract/introduction: hybrid bronze art, Dong Son affinities, hierarchical society reading","url":"https://journals.lib.washington.edu/index.php/BIPPA/article/download/12013/10638"}],"statement":"Dian bronze art combines schematic and realistic styles and shows affinities with Dong Son and other neighbouring traditions, as well as traits from north/west of Lake Dian."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":-109,"dating_start":-800,"id":"dian-culture","latitude":null,"longitude":null,"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/c/c7/Bronze_house_Dian_Kingdom.Y%C3%BAnn%C3%A1n_Provincial_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Bronze_house_Dian_Kingdom.Y%C3%BAnn%C3%A1n_Provincial_Museum.jpg","caption":"Bronze model of a house in the Dian culture. Unearthed in burial n° 3 in Shizhaishan, Jinning County. Dian Kingdom (4th century BC–109 BC), during the Western Han period (206 BC - AD 25) and after. Yúnnán Provincial Museum, Kunming.","credit":"H. Sondaz","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[1272,900]}],"modern_country":"China","notes":["Gap: Yunnan/SW China Bronze Age (Dong Son/Sanxingdui/Jinsha present, Dian absent). Dating staged to 109 BCE conquest; Chiou-Peng's 4th c. BCE-1st c. CE cemetery stages show material continues later - record both, do not claim culture ended abruptly in 109. 'Southwestern Barbarians' is a Han textual label, not a self-name. No coords: culture."],"relationships":[{"grade":"STRONGLY_SUPPORTED","target":"dong-son-culture","type":"contemporary_with","type_note":"contemporary_with"},{"grade":"PROVISIONAL","target":"sanxingdui-bronze-age-site","type":"geographic_proximity","type_note":"regional_predecessor_in_southwest_china"}],"summary":"Bronze Age culture of east-central Yunnan around Lake Dian, known chiefly from rich cemeteries such as Shizhaishan and Lijiashan: bronze drums, cowrie containers, weapons and modelled figures. Present from at least the 8th century BCE until Han conquest in 109 BCE, with later Dian material into the 1st century CE in some schemes.","title":"Dian culture","dating_label":"at least 8th century BCE to Han conquest in 109 BCE (material culture continues later; 109 BCE is not an abrupt culture end)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Varghese/KCHR 2012 field notes: Site 1 Kodumanal type, Noyyal bank, excavation seasons, 50-acre habitation mound","url":"https://kchr.ac.in/images/img/kodumanal.pdf"}],"statement":"Kodumanal is an Iron Age / early historic habitation-cum-industrial and burial site on the northern bank of the Noyyal River in Erode District, Tamil Nadu, about 20 km west of Chennimalai."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Sasisekaran & Raghunatha Rao 2001, Metallurgy in India retrospective pp.92-103: Kodumanal near Karur, furnaces, c.300 BC-300 AD, Pattirruppattu mention","url":"https://eprints.nmlindia.org/5805/1/92-103.PDF"}],"statement":"Excavations from 1986 to 1996 exposed iron and bead-making furnaces; the industrial site is dated c.300 BCE to 300 CE in that account and lay on a trade route connecting the west coast with the east."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Sasisekaran & Raghunatha Rao 2001: Guttur c.500 BC cast iron vs Kodumanal c.300 BC crucible steel","url":"https://eprints.nmlindia.org/5805/1/92-103.PDF"}],"statement":"Iron and crucible-steel furnaces at Kodumanal are dated to c.300 BCE in the metallurgical account."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Varghese/KCHR 2012: trenches, quartz/shell, ceramics, 105 inscribed sherds vs 117 from previous seasons","url":"https://kchr.ac.in/images/img/kodumanal.pdf"}],"statement":"The 2012 season recovered quartz working, shell working, a clay furnace, Russet Coated Painted Ware and Black and Red Ware, and 105 Brahmi-inscribed sherds in that season alone."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Varghese/KCHR 2012: raw-material proximity, non-local materials list","url":"https://kchr.ac.in/images/img/kodumanal.pdf"}],"statement":"Non-local materials at Kodumanal include carnelian, lapis lazuli, copper, gold and silver, alongside nearby quartz and iron-ore sources."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Sasisekaran & Raghunatha Rao 2001: Pattirruppattu mention as flourishing centre - capped as identification","url":"https://eprints.nmlindia.org/5805/1/92-103.PDF"}],"statement":"Identification of Kodumanal with Kodumanam in early Tamil literature is an identification argued from texts, not a self-inscribed site name."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":300,"dating_start":-300,"id":"kodumanal","latitude":null,"longitude":null,"media":[],"modern_country":"India","notes":["Held in swarm5 lane2 pending primary source; now staged with metallurgical + field-visit sources opened. Dating staged -300/300 from Sasisekaran & Rao; earlier habitation claims in secondary summaries not staged. Wootz export claims capped - do not claim Kodumanal steel reached Rome."],"relationships":null,"summary":"Iron Age / early historic habitation, industrial and megalithic burial site on the northern bank of the Noyyal River, Erode District, Tamil Nadu. Iron and crucible-steel furnaces, quartz/bead and shell working, Tamil-Brahmi inscribed sherds and non-local materials including carnelian and lapis lazuli.","title":"Kodumanal","dating_label":"c.300 BCE–300 CE (industrial-site dating in the opened account; earlier habitation claims not staged)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Canadian Encyclopedia 2023: c.800 BCE start, 1300-1400 CE disappearance, Thule distinction","url":"https://thecanadianencyclopedia.ca/en/article/geographic-distribution-of-the-dorset-culture"},{"pinpoint":"Holly & Friesen 2025 Cambridge Archaeol J 35:648-660, chronology table Early/Middle/Late Dorset","url":"https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/61E459647D0AAA3EA7D4AB6900769F11/S0959774325100061a.pdf/archaeology_of_forgetting_the_dorset_and_arctic_antiquity.pdf"}],"statement":"Dorset groups are later Palaeo-Inuit of the eastern North American Arctic, persisting until roughly 1300-1400 CE and distinct genetically and culturally from early Inuit (Thule) groups."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Canadian Encyclopedia 2023: three periods, transition debate, mixed occupations","url":"https://thecanadianencyclopedia.ca/en/article/geographic-distribution-of-the-dorset-culture"}],"statement":"Archaeologists divide Dorset into Early (c.800 BCE-1 CE), Middle (c.1-500 CE) and Late (c.500-1400 CE), with debate over phase differences and the Pre-Dorset transition."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Canadian Encyclopedia 2023: Early Dorset range, Groswater related group","url":"https://thecanadianencyclopedia.ca/en/article/geographic-distribution-of-the-dorset-culture"}],"statement":"Early Dorset groups ranged from Victoria Island to Labrador and Ellesmere Island, with Greenlandic Dorset in coastal Greenland."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Canadian Encyclopedia 2023: Middle/Late Dorset shifts, cooling-climate suggestion flagged as debate","url":"https://thecanadianencyclopedia.ca/en/article/geographic-distribution-of-the-dorset-culture"}],"statement":"Around the start of the Common Era Dorset groups abandoned Greenland and the High Arctic; from c.500 CE exchange networks expanded and by c.700 CE parts of the High Arctic/northern Greenland were reoccupied."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Holly & Friesen 2025: Dorset famous for art/tools/snow-knives/longhouses; losses framing","url":"https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/61E459647D0AAA3EA7D4AB6900769F11/S0959774325100061a.pdf/archaeology_of_forgetting_the_dorset_and_arctic_antiquity.pdf"}],"statement":"Dorset are known for figurative art, exquisite small tools, snow-knives and longhouses, and for the disappearance of dogs, bows and arrows and drills at their emergence."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Canadian Encyclopedia 2023: disappearance debate, Tuniit oral-history contact unknown relation","url":"https://thecanadianencyclopedia.ca/en/article/geographic-distribution-of-the-dorset-culture"}],"statement":"The cause of Dorset disappearance between 1300 and 1400 CE is heavily debated; there are no known genetic descendants and little evidence of conflict with Inuit or Dene."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":1400,"dating_start":-800,"id":"dorset-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Dorset_longhouse.jpg/1280px-Dorset_longhouse.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Dorset_longhouse.jpg","caption":"Dorset Longhouse","credit":"Brendan Griebel/KHS","licence":"CC BY-SA 3.0","licence_url":"https://creativecommons.org/licenses/by-sa/3.0","kind":"photograph/artefact","original_dimensions":[3756,2514]}],"modern_country":"Canada and Greenland","notes":["Gap: Arctic North America/Greenland culture standalone (Saqqaq present, Dorset absent). End staged 1400 as outer bound; many schemes end c.1300/1350 - show range. Tuniit = Inuit oral tradition, do not equate uncritically. No coords: pan-Arctic culture."],"relationships":[{"grade":"STRONGLY_SUPPORTED","target":"saqqaq-culture-greenland","type":"technological_development_from","type_note":"later_palaeo_inuit_than"},{"grade":"PROVISIONAL","target":"qilakitsoq-mummies-greenland","type":"contemporary_with","type_note":"preceded_thule_in_region"}],"summary":"Palaeo-Inuit culture of the central and eastern North American Arctic and Greenland, c.800 BCE to c.1300-1400 CE in Early/Middle/Late Dorset phases. Figurative art, small tools, snow-knives and longhouses; genetically and culturally distinct from later Thule Inuit, with disappearance cause debated.","title":"Dorset culture","dating_label":"c.800 BCE–c.1300/1400 CE (1400 is the outer bound; many schemes end c.1300/1350)"},{"claims":[{"grade":"ESTABLISHED","sources":[{"pinpoint":"Fitton & Wynne-Jones 2017 Antiquity 91:1268-1284, introduction location","url":"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/A93E817CE0D498CB706CAFCB0DDB0308/S0003598X17001417a.pdf/understanding-the-layout-of-early-coastal-settlement-at-unguja-ukuu-zanzibar.pdf"},{"pinpoint":"Kotarba-Morley et al. 2022 abstract via Griffith repository: Zanzibar Archipelago, eastern Africa","url":"https://research-repository.griffith.edu.au/items/0dadde67-5218-4593-afed-8b332593db3a"}],"statement":"Unguja Ukuu occupies the Makime Peninsula at the south-western end of Unguja Island in the Zanzibar archipelago."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Fitton & Wynne-Jones 2017: first settled 6th-7th c., imports from earliest levels, Tana Tradition ceramics","url":"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/A93E817CE0D498CB706CAFCB0DDB0308/S0003598X17001417a.pdf/understanding-the-layout-of-early-coastal-settlement-at-unguja-ukuu-zanzibar.pdf"}],"statement":"It was first settled in the 6th to 7th centuries CE and connected with Indian Ocean trade networks from the start, visible in imported goods and exotic foodstuffs in earliest levels."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Kotarba-Morley et al. 2022 abstract: active mid-1st to early 2nd millennium AD, back-reef progradation mid-7th-9th c.","url":"https://research-repository.griffith.edu.au/items/0dadde67-5218-4593-afed-8b332593db3a"}],"statement":"It was an active Indian Ocean trading settlement from the mid-first millennium until the early second millennium CE."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Fitton & Wynne-Jones 2017: survey results, probable mosque wording - capped","url":"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/A93E817CE0D498CB706CAFCB0DDB0308/S0003598X17001417a.pdf/understanding-the-layout-of-early-coastal-settlement-at-unguja-ukuu-zanzibar.pdf"}],"statement":"Magnetometry and test excavation indicate a larger settlement than previously imagined, with a busy waterfront, shallow harbour for beached vessels and a probable early mosque adjacent to the waterfront."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Fitton & Wynne-Jones 2017: Tana Tradition sites, imports, iron/shell beads, diet/crops","url":"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/A93E817CE0D498CB706CAFCB0DDB0308/S0003598X17001417a.pdf/understanding-the-layout-of-early-coastal-settlement-at-unguja-ukuu-zanzibar.pdf"}],"statement":"Early coastal sites of this kind were manufacturing centres for iron and shell beads, with mixed farming/fishing/hunting diets and pearl millet/sorghum staples."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":1100,"dating_start":550,"id":"unguja-ukuu","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Eroded_Mosque_ruin_of_Unguja_Ukuu_Historic_site%2C_Kusini_DC%2C_South_Zanzibar%2C_Tanzania.jpg/1280px-Eroded_Mosque_ruin_of_Unguja_Ukuu_Historic_site%2C_Kusini_DC%2C_South_Zanzibar%2C_Tanzania.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Eroded_Mosque_ruin_of_Unguja_Ukuu_Historic_site,_Kusini_DC,_South_Zanzibar,_Tanzania.jpg","caption":"Unguja Ukuu Historic site, Kusini DC, South Zanzibar, Tanzania","credit":"Mnazini","licence":"CC BY 4.0","licence_url":"https://creativecommons.org/licenses/by/4.0","kind":"photograph/artefact","original_dimensions":[4032,3024]}],"modern_country":"Tanzania","notes":["Gap: Zanzibar 0 hits in v332; early Swahili coast before Kilwa/Gedi coral towns. Dating staged 550-1100 as rounded active window; decline/abandonment timing varies (c.900 reduction vs early-2nd-millennium activity) - show debate, not a single end. 'Early Islamic port' is authors' framing; mosque is probable, capped. No coords staged: none in opened sources."],"relationships":[{"grade":"PROVISIONAL","target":"gedi","type":"trade_link","type_note":"earlier_swahili_coast_settlement_than"}],"summary":"Early Swahili coastal port on the Makime Peninsula, south-western Unguja, Zanzibar. Settled in the 6th-7th centuries CE and connected to Indian Ocean trade from its earliest levels, with imported ceramics/glass/beads, iron and shell-bead manufacture, a busy waterfront and a probable early mosque by the shore.","title":"Unguja Ukuu, Zanzibar","dating_label":"c.550–1100 CE rounded active window (settled 6th–7th centuries; decline timing debated, c.900 reduction vs early-2nd-millennium activity)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Hokkaido Museum English panel: Satsumon 7th-8th c. to c.12th c., Haji-like ware, iron, estuary settlements, millets","url":"https://www.hm.pref.hokkaido.lg.jp/wp-content/uploads/2025/03/ENG-1-2.pdf"},{"pinpoint":"J-STAGE abstract: Satsumon flourished throughout Hokkaido c.8th-13th c. AD before Ainu emergence","url":"https://www.jstage.jst.go.jp/article/ase1911/99/4/99_4_463/_article"}],"statement":"The Satsumon culture developed around the 7th to 8th centuries in Hokkaido under influences from Honshu and continued until about the 12th century."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Hokkaido Museum panel: pottery/tool replacement, Honshu trade, Sue/Haji ware","url":"https://www.hm.pref.hokkaido.lg.jp/wp-content/uploads/2025/03/ENG-1-2.pdf"}],"statement":"Cord-marked earthenware and stone tools of predecessors were replaced by earthenware resembling Haji ware and by iron implements."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Hokkaido Museum panel: estuary settlements, hunting/fishing, millets","url":"https://www.hm.pref.hokkaido.lg.jp/wp-content/uploads/2025/03/ENG-1-2.pdf"}],"statement":"Satsumon settlements were established near estuaries and combined hunting and fishing with cultivation of foxtail millet and Japanese millet."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Hokkaido Museum panel: Honshu trade, two trade routes north/south","url":"https://www.hm.pref.hokkaido.lg.jp/wp-content/uploads/2025/03/ENG-1-2.pdf"}],"statement":"Trade with Honshu flourished during the Satsumon period, bringing many iron tools to Hokkaido."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"J-STAGE abstract: single adult female, cranial/tooth/nonmetric comparisons - single-individual study, capped; do not generalise ancestry from one skeleton","url":"https://www.jstage.jst.go.jp/article/ase1911/99/4/99_4_463/_article"}],"statement":"A Satsumon-period skeleton from Shimodanosawa, eastern Hokkaido, was judged morphologically substantially not different from recent Hokkaido Ainu in that study."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":1200,"dating_start":700,"id":"satsumon-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/%E8%95%A8%E6%89%8B%E5%88%80%2C_Warabiteto%2C_8th_century.jpg/1280px-%E8%95%A8%E6%89%8B%E5%88%80%2C_Warabiteto%2C_8th_century.jpg","file_page":"https://commons.wikimedia.org/wiki/File:%E8%95%A8%E6%89%8B%E5%88%80,_Warabiteto,_8th_century.jpg","caption":"Warabitetō, 8th century, Heian period, Satsumon culture, Tokyo National Museum.","credit":"ColBase: Integrated Collections Database of the National Museums, Japan : online database: entry tnm/J-34274","licence":"CC BY 4.0","licence_url":"https://creativecommons.org/licenses/by/4.0","kind":"photograph","original_dimensions":[3000,549]}],"modern_country":"Japan","notes":["Gap: medieval Hokkaido (Jōmon/Yayoi present, Satsumon/Okhotsk absent standalone). Dating staged 700-1200; sources give 7th/8th-12th and 8th-13th variants - show range. Emishi/Ainu identity equations not staged as established. No coords: culture."],"relationships":[{"grade":"PROVISIONAL","target":"jomon-culture","type":"technological_development_from","type_note":"later_hokkaido_tradition_after"},{"grade":"PROVISIONAL","target":"yayoi-culture","type":"trade_link","type_note":"contemporary_honshu_influence_source"}],"summary":"Hokkaido culture of roughly the 7th/8th to 12th/13th centuries CE, following Zoku-Jōmon and preceding historic Ainu culture. Haji-like earthenware and iron implements replace cord-marked pottery and stone tools; estuary settlements combined hunting/fishing with millet cultivation and trade with Honshu.","title":"Satsumon culture","dating_label":"7th/8th–12th century CE, with 8th–13th-century variants (staged 700–1200)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Lunniss 2018 Encyclopedia of Global Archaeology chapter, introduction: 800 AD-1531, territory, population/urban/sculpture growth","url":"https://www.utm.edu.ec/museo/app/administrator/pdf_upload/1706109922_Geography%20and%20Culture%20of%20Mante%C3%B1o.pdf"}],"statement":"From 800 CE to the Spanish invasion in 1531, the central Ecuadorian littoral from the Río Chone to the Santa Elena Peninsula, plus Puná Island, was held by diverse complex chiefdom polities known collectively as the Manteños."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Lunniss 2018: maize basis, pottery/comales, Pacific within 50km, fish remains","url":"https://www.utm.edu.ec/museo/app/administrator/pdf_upload/1706109922_Geography%20and%20Culture%20of%20Mante%C3%B1o.pdf"}],"statement":"Maize agriculture with water catchment/storage was the main basis of Manteño existence, with the sea as the second foundation of life."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Lunniss 2018 general aspects: pottery, grinding stones, figurines, whorls, metal tools; caution many objects are late-period","url":"https://www.utm.edu.ec/museo/app/administrator/pdf_upload/1706109922_Geography%20and%20Culture%20of%20Mante%C3%B1o.pdf"}],"statement":"Diagnostic material includes coarse jars/comales, fine polished pattern-burnished black wares with modelled faces, manos/metates, figurines, spindle whorls and small metal/shell ornaments."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Lunniss 2018 Cerro Jaboncillo section: 14km massif, 641m summit, 3500ha core, terraces/complexes","url":"https://www.utm.edu.ec/museo/app/administrator/pdf_upload/1706109922_Geography%20and%20Culture%20of%20Mante%C3%B1o.pdf"},{"pinpoint":"UNESCO Tentative List 6983 State submission: Cerro Hojas-Jaboncillo, Jocay, Salango-Agua Blanca - submission, not inscription; superlatives capped","url":"https://whc.unesco.org/en/tentativelists/6983"}],"statement":"Cerro Jaboncillo was the principal sacred mountain/ceremonial centre of the northern Manteños, near Jocay (now Manta), with terraced building complexes and stone seats/sculpture."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Lunniss 2018: balsa raft encounter, Spondylus princeps, Salangome; merchant-league/state hypotheses flagged as hypotheses","url":"https://www.utm.edu.ec/museo/app/administrator/pdf_upload/1706109922_Geography%20and%20Culture%20of%20Mante%C3%B1o.pdf"}],"statement":"A Spanish reconnaissance encountered a large sea-going balsa raft with crew of up to 20 carrying Spondylus shell from the Salangome chiefdom."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Lunniss 2018: Jijón y Caamaño league hypothesis, Marcos state hypothesis, Hosler copper-transmission suggestion - capped","url":"https://www.utm.edu.ec/museo/app/administrator/pdf_upload/1706109922_Geography%20and%20Culture%20of%20Mante%C3%B1o.pdf"}],"statement":"Whether Spondylus trade drove a Manteño state, and whether balsa rafts transmitted copper technology to west Mexico, are hypotheses in the literature."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":1531,"dating_start":800,"id":"manteno-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Quito_Museo_Casa_del_Alabado_Statue_of_Mante%C3%B1o-Huancavilca_culture_3.jpg/1280px-Quito_Museo_Casa_del_Alabado_Statue_of_Mante%C3%B1o-Huancavilca_culture_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Quito_Museo_Casa_del_Alabado_Statue_of_Mante%C3%B1o-Huancavilca_culture_3.jpg","caption":"Statue of Manteño-Huancavilca culture (1100 - 1520), Museo Casa del Alabado, Quito, Pichincha, Ecuador","credit":"Ymblanter","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[3840,5840]}],"modern_country":"Ecuador","notes":["Held in swarm5 lane2 pending scholarly source; now staged with Lunniss 2018 opened. UNESCO tentative-list claims (California/Chile voyages, Inca defeats, 30-ton cargo) NOT staged - State submission superlatives. Dating staged 800-1531 (Lunniss); tentative submission gives c.500-1500 heyday / 500-1532 - record variant, do not merge silently. No coords: culture; UTM grid refs in submission not converted."],"relationships":[{"grade":"STRONGLY_SUPPORTED","target":"valdivia-real-alto-ecuador","type":"geographic_proximity","type_note":"much_later_coastal_ecuador_than"}],"summary":"Late pre-Hispanic chiefdom polities of the central Ecuadorian coast and Puná Island, c.800 CE to Spanish invasion in 1531 in Lunniss's scheme. Maize agriculture, black polished portrait pottery, U-shaped stone seats in the north, Cerro Jaboncillo ceremonial centre, balsa rafts and Spondylus exchange.","title":"Manteño culture","dating_label":"c.800 CE–1531 in Lunniss's scheme (tentative-list variant c.500–1500 heyday / 500–1532 also published — not merged)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Boszhardt 2008 Southeastern Archaeology 27(2):193-201, abstract/introduction: shell-tempered globular vessels, after AD 1150 dominance","url":"https://www.academia.edu/70748081/shell_tempered_pottery_from_the_upper_mississippi_river_valley"}],"statement":"One defining characteristic of late prehistoric Oneota in the upper Midwest is a globular ceramic vessel tempered with crushed shell."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Boszhardt 2008 abstract","url":"https://www.academia.edu/70748081/shell_tempered_pottery_from_the_upper_mississippi_river_valley"}],"statement":"After c.1150 CE shell tempering dominated ceramics of the intensive agricultural Oneota culture until French contact and introduction of brass kettles."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Boszhardt 2008: Upper Mississippi River Valley definition, prairie peninsula/Driftless Area","url":"https://www.academia.edu/70748081/shell_tempered_pottery_from_the_upper_mississippi_river_valley"}],"statement":"The Upper Mississippi drainage in this study runs from Lake Michigan toward the Missouri and from Lake Itasca to the Rock Island Rapids."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Boszhardt 2008 late chronology: Bennett-Mills/Silvernale-Bartron, abandonment, La Crosse/Minnesota/Iowa/Des Moines settlements, persistence to c.1650 in places","url":"https://www.academia.edu/70748081/shell_tempered_pottery_from_the_upper_mississippi_river_valley"}],"statement":"Apple River and Red Wing sequences are presented as best candidates for Oneota emergence, coinciding with waning Middle Mississippian influence c.1150 CE; after c.1300 both were abandoned and Oneota settlements appeared elsewhere."},{"grade":"DISPUTED","sources":[{"pinpoint":"Boszhardt 2008 introduction: long-running origins debate, both positions cited","url":"https://www.academia.edu/70748081/shell_tempered_pottery_from_the_upper_mississippi_river_valley"}],"statement":"Oneota origins are debated: early radiocarbon readings for pre-Middle-Mississippian emergence versus a Late Woodland-to-Oneota transition inspired by Middle Mississippian interaction."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Krebsbach 2013 UW-La Crosse thesis: Oneota period ca.1100/1250-contact, settlement mobility - undergraduate thesis, capped","url":"https://minds.wisconsin.edu/bitstream/handle/1793/69015/Krebsbach_Danielle_Thesis.pdf?sequence=1"}],"statement":"In the Upper Mississippi Valley study area, Oneota-period people planted/harvested in villages for several years, relocated, and migrated west in fall to hunt bison in that account."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":1650,"dating_start":1100,"id":"oneota-culture","latitude":null,"longitude":null,"media":[],"modern_country":"United States","notes":["Gap: Upper Mississippian culture standalone (Cahokia/Hopewell present, Oneota absent). Dating staged 1100-1650 as rounded emergence-to-protohistoric window; Boszhardt dominance after 1150, persistence c.1650 in some localities. Descendant-community identifications not staged from these sources - requires tribal/scholarly sourcing at ingest. No coords: culture."],"relationships":[{"grade":"DISPUTED","target":"cahokia-mississippian-city","type":"trade_link","type_note":"interaction_debated_with"}],"summary":"Late prehistoric intensive agricultural culture of the Upper Mississippi Valley/upper Midwest. Globular shell-tempered pottery dominates after c.1150 CE until French contact; emergence from Late Woodland/Middle Mississippian interaction is debated, with Apple River and Red Wing as key early localities.","title":"Oneota culture","dating_label":"c.1100–1650 CE rounded emergence-to-protohistoric window (shell-temper dominance after c.1150; persistence c.1650 only in some localities)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Posnansky 2015 J West African History 1(2) abstract - abstract-only access, capped below established","url":"https://scholarlypublishingcollective.org/msup/jwah/article-abstract/1/2/95/176615/Begho-Life-and-Times?redirectedFrom=fulltext"},{"pinpoint":"Lamptey & Apoh 2020 Contemp J African Studies 7(1):97-115, citing Posnansky 2015:96 largest interior town 1471, 13th-15th c. cultural entity/city-state","url":"https://journals.ug.edu.gh/index.php/cjas/article/download/232/92/"}],"statement":"Begho was the largest town in the interior of what became the Gold Coast when the Portuguese arrived in 1471."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Posnansky 2015 abstract: excavations 1970-79, chronology methods","url":"https://scholarlypublishingcollective.org/msup/jwah/article-abstract/1/2/95/176615/Begho-Life-and-Times?redirectedFrom=fulltext"}],"statement":"Excavations at Begho were conducted from 1970 to 1979, with chronology from radiocarbon dates, tobacco-pipe and ceramic sequencing and imports."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Posnansky 2015 abstract: quarters, Dapaa iron smelting, Dwinfuor brass-working","url":"https://scholarlypublishingcollective.org/msup/jwah/article-abstract/1/2/95/176615/Begho-Life-and-Times?redirectedFrom=fulltext"}],"statement":"The town consisted of at least six quarters, two associated with local Brong and two Kramo quarters occupied by Mande-speaking Muslims."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Posnansky 2015 abstract","url":"https://scholarlypublishingcollective.org/msup/jwah/article-abstract/1/2/95/176615/Begho-Life-and-Times?redirectedFrom=fulltext"}],"statement":"Iron was smelted about 4 km from town at Dapaa and brass-working was undertaken in the Dwinfuor artisans' quarter."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Posnansky 2015 abstract: spindle whorls, dye pits, weights, ivory trumpets/shrine room","url":"https://scholarlypublishingcollective.org/msup/jwah/article-abstract/1/2/95/176615/Begho-Life-and-Times?redirectedFrom=fulltext"}],"statement":"Cloth production is substantiated by numerous spindle whorls and dye pits, and stone/terracotta weights and beads attest the importance of the gold trade."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Lamptey & Apoh 2020: 1970s research finds dated 11th-17th c. AD citing Anquandah/Posnansky et al. - secondary citation, capped","url":"https://journals.ug.edu.gh/index.php/cjas/article/download/232/92/"}],"statement":"Finds from Begho quarters including tobacco pipes, pottery, fauna and copper have been dated from the 11th to 17th centuries CE in cited literature."}],"collection":"civilisation","coordinate_precision":null,"coordinate_source":null,"dating_end":1700,"dating_start":1100,"id":"begho","latitude":null,"longitude":null,"media":[],"modern_country":"Ghana","notes":["Gap: Ghana/West African interior trade town (coastal/forest kingdoms present, Begho absent). Dating staged 1100-1700 as rounded finds window, not founding/destruction dates; Ashanti-destruction oral tradition not staged from opened sources. Human-remains ethics: Lamptey & Apoh context must travel with any skeletal claim - none staged here. No coords: none in opened sources (thesis coords not opened)."],"relationships":[],"summary":"Market town in the Bono Region of Ghana, described as the largest town in the interior of the Gold Coast when the Portuguese arrived in 1471. At least six quarters including Brong and Mande-speaking Muslim Kramo quarters, brass-working, cloth production and gold-trade weights; excavated 1970-79.","title":"Begho (Hani-Begho)","dating_label":"11th–17th centuries CE finds window, staged 1100–1700 (not founding/destruction dates)"},{"id":"kortik-tepe","title":"Körtik Tepe","collection":"civilisation","summary":"Small mound near where Batman Creek enters the Tigris in south-eastern Anatolia, occupied across the Younger Dryas to Early Holocene transition into the Pre-Pottery Neolithic A. Round-plan buildings in at least six layers and very large numbers of intrasite burials make it a key early sedentary-hunter-gatherer site, though how permanent and how early its first phase was remain debated.","modern_country":"Türkiye","dating_start":-9660,"dating_end":-9320,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Körtik Tepe is a small mound about 5 m high near where Batman Creek enters the Tigris, with more than 4 m of stratified deposit spanning the Epipalaeolithic to PPNA transition.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://resolve-he.cambridge.org/core/services/aop-cambridge-core/content/view/39B1D2CADE3EF62384CAD0B7661D7CFE/S0033822200047081a.pdf/methodological_implications_of_new_radiocarbon_dates_from_the_early_holocene_site_of_kortik_tepe_southeast_anatolia.pdf","pinpoint":"Benz et al. 2012 Radiocarbon: site setting, stratigraphic depth, Epipalaeolithic-PPNA span"}]},{"statement":"Radiocarbon-dated trench sequences fall about 9660-9320 cal BCE, with upper layers about 9450-9320 cal BCE; a calibration plateau leaves the occupation duration ambiguous, possibly very short or about 150-250 years.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://defc.acdh.oeaw.ac.at/publicrecords/area/detail/75","pinpoint":"DEFC Area 75 comment: trench dates, upper layers, plateau/duration ambiguity"}]},{"statement":"At least six architectural layers are distinguished, with round-plan dwellings; the DEFC record lists 86 clear circular buildings 2.3-3 m across, 29 smaller round structures possibly for storage, and three larger buildings interpreted as special-function or communal.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://defc.acdh.oeaw.ac.at/publicrecords/area/detail/75","pinpoint":"DEFC Area 75: six layers, building counts/sizes, special-function interpretation"},{"url":"https://resolve-he.cambridge.org/core/services/aop-cambridge-core/content/view/39B1D2CADE3EF62384CAD0B7661D7CFE/S0033822200047081a.pdf/methodological_implications_of_new_radiocarbon_dates_from_the_early_holocene_site_of_kortik_tepe_southeast_anatolia.pdf","pinpoint":"Benz et al. 2012: at least six subphases"}]},{"statement":"By 2011 excavators had recorded 722 single and some double burials and 112 round-planned structures; a separate database estimate gives 455 individuals, so burial totals depend on source and date and must not be merged.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://resolve-he.cambridge.org/core/services/aop-cambridge-core/content/view/39B1D2CADE3EF62384CAD0B7661D7CFE/S0033822200047081a.pdf/methodological_implications_of_new_radiocarbon_dates_from_the_early_holocene_site_of_kortik_tepe_southeast_anatolia.pdf","pinpoint":"Benz et al. 2012: 722 burials, 112 structures by 2011"},{"url":"https://defc.acdh.oeaw.ac.at/publicrecords/area/detail/75","pinpoint":"DEFC Area 75: 455-individual grave estimate"}]},{"statement":"Repeated house-floor renewal, persistent use of space, many intrasite burials and a diversified animal spectrum suggest probable permanent settlement, though some inhabitants may have left seasonally.","grade":"PROVISIONAL","sources":[{"url":"https://resolve-he.cambridge.org/core/services/aop-cambridge-core/content/view/39B1D2CADE3EF62384CAD0B7661D7CFE/S0033822200047081a.pdf/methodological_implications_of_new_radiocarbon_dates_from_the_early_holocene_site_of_kortik_tepe_southeast_anatolia.pdf","pinpoint":"Benz et al. 2012: permanence argument and seasonal caveat - interpretation, capped"}]},{"statement":"A rye-seed sample dated 10,250 ±60 BP hints at a possible Younger Dryas beginning, but its exact stratigraphic position is unverified and it was excluded from statistical analysis; the oldest dated phase sits at the Younger Dryas/Early Holocene transition and an undated earlier phase is only likely, not proven.","grade":"DISPUTED","sources":[{"url":"https://resolve-he.cambridge.org/core/services/aop-cambridge-core/content/view/39B1D2CADE3EF62384CAD0B7661D7CFE/S0033822200047081a.pdf/methodological_implications_of_new_radiocarbon_dates_from_the_early_holocene_site_of_kortik_tepe_southeast_anatolia.pdf","pinpoint":"Benz et al. 2012: KIA-44864, unverified context, excluded"},{"url":"https://defc.acdh.oeaw.ac.at/publicrecords/area/detail/75","pinpoint":"DEFC Area 75: Phase VI c.9620 cal BCE, Phase VII undated/likely"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Decorated_stone_ritual_objects%2C_Kortik_Tepe%2C_10%2C400-9250_BCE%2C_Diyarbak%C4%B1r_Archaeology_Museum.jpg/1280px-Decorated_stone_ritual_objects%2C_Kortik_Tepe%2C_10%2C400-9250_BCE%2C_Diyarbak%C4%B1r_Archaeology_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Decorated_stone_ritual_objects,_Kortik_Tepe,_10,400-9250_BCE,_Diyarbak%C4%B1r_Archaeology_Museum.jpg","caption":"Diyarbakır '22\nDiyarbakır Archaeology Museum\nKortik Tepe, 10,400-9250 BC\n\nReference: (2010). \"Körtik Tepe, a new Pre-Pottery Neolithic A site in south-eastern Anatolia\". Antiquity 83 (320).","credit":"- Ozymandias -","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[2334,3501]}],"relationships":null,"notes":["Coordinates converted from DMS stated in Benz et al. 2012 (37°48′51.90″N, 40°59′02.02″E) - single source, verify at ingest. Search aliases: Kortik Tepe, Körtik. Do not stage 'oldest village' or settled Younger Dryas founding."],"dating_label":"c.9660–9320 cal BCE (radiocarbon trench sequence; calibration plateau leaves duration ambiguous)"},{"id":"capsian-culture","title":"Capsian culture","collection":"civilisation","summary":"Early Holocene hunter-gatherer tradition of the Maghreb, known mainly from inland open-air shell-and-ash middens. Its Typical and Upper facies share microlithic toolkits, ochre, shell adornments and engraved ostrich eggshell, but whether they were sequential, partly contemporaneous, or even a single coherent entity is actively debated.","modern_country":"Algeria / Tunisia","dating_start":-9000,"dating_end":-5400,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The Capsian is a Maghreb Epipalaeolithic/Later Stone Age tradition spanning eastern Tunisia to western Algeria, dated about 9000-5400 cal BCE and named from Capsa (Gafsa), with El Mekta as type site.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09599-0","pinpoint":"Perrault, African Archaeological Review: range, dates, name/type site"},{"url":"https://link.springer.com/article/10.1007/s10437-024-09600-w","pinpoint":"Perrault, validity paper: early Holocene NW African tradition"}]},{"statement":"Capsian sites are mainly inland open-air middens, called rammadiyat or escargotières, notable for enormous quantities of snail shell and ash.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09599-0","pinpoint":"Perrault contemporaneity paper: site form and midden composition"}]},{"statement":"Both facies share geometric microliths, backed blades/bladelets, burins, notches and denticulates, red ochre on lithics, marine-shell adornments and engraved ostrich eggshell.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09599-0","pinpoint":"Perrault contemporaneity paper: shared material culture"}]},{"statement":"Capsian groups were hunter-gatherers eating mammals, snails, pine nuts and acorns, and neither facies was likely fully sedentary.","grade":"PROVISIONAL","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09599-0","pinpoint":"Perrault contemporaneity paper: subsistence and sedentism assessment - interpretation, capped"}]},{"statement":"The Typical Capsian (about 9000-6400 cal BCE) is concentrated around Gafsa-Tébessa-Negrine, roughly 5% of the full Capsian range, while the Upper Capsian spread wider north, east and west, with eastern dates possibly about 6400-5400 cal BCE and western occupations poorly dated.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09599-0","pinpoint":"Perrault contemporaneity paper: facies dates/geography"},{"url":"https://link.springer.com/article/10.1007/s10437-024-09600-w","pinpoint":"Perrault validity paper: facies dates"}]},{"statement":"Whether Typical and Upper Capsian were sequential or partly contemporaneous in different regions is debated, a proposed third 'Central Early Capsian' facies is hard to recognise on current evidence, and the coherence of 'the Capsian' as a single entity is itself contested.","grade":"DISPUTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09599-0","pinpoint":"Perrault contemporaneity paper: H-model proposal"},{"url":"https://link.springer.com/article/10.1007/s10437-024-09600-w","pinpoint":"Perrault validity paper: third facies critique, entity validity"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Arrowhead_Capsian_Culture_by_Henrique_Matos_04.jpg/1280px-Arrowhead_Capsian_Culture_by_Henrique_Matos_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Arrowhead_Capsian_Culture_by_Henrique_Matos_04.jpg","caption":"Capsian African Neolithic Arrowhead, 3 cm x 2 cm x 0,2 cm, 4.000 B. C. - 2.700 B. C. Sahara Desert, NW Africa.","credit":"Henrique Matos","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[1772,1283]}],"relationships":[],"notes":["No coordinates: culture-wide record, no borrowed site pin. Search aliases: Capsian, Typical Capsian, Upper Capsian, escargotières. Do not present as a single ethnic people."],"dating_label":"about 9000–5400 cal BCE (Typical about 9000–6400, Upper to about 5400 cal BCE)"},{"id":"starcevo-culture","title":"Starčevo culture","collection":"civilisation","summary":"Early Neolithic farming culture of the Central Balkans and Middle Danube, part of the wider Starčevo-Körös-Criş complex through which farming spread from Greece toward Central Europe. Settlements sat on river terraces near water, were often short-lived, and gave way around 5300 BCE to the Vinča world, though the culture's origins have no consensus.","modern_country":"Serbia / Croatia / Bosnia and Herzegovina / North Macedonia / Kosovo","dating_start":-6200,"dating_end":-5300,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Starčevo belongs to the Starčevo-Körös-Criş Early Neolithic complex; the Central Balkans were a main corridor for the Neolithic spread from Greece into Central Europe, and the first Neolithic there is related to Starčevo.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4980024/","pinpoint":"Porčić et al. 2016 PLoS ONE: corridor, complex"},{"url":"https://static-content.springer.com/esm/art%3A10.1007%2Fs12520-025-02219-1/MediaObjects/12520_2025_2219_MOESM2_ESM.pdf","pinpoint":"Springer supplementary text 2025: Starčevo-Körös-Criş complex"}]},{"statement":"Starčevo is conventionally dated about 6200-5300 BCE, with the end coinciding with the rise of Late Neolithic Vinča (about 5300-4500 BCE) with different pottery, architecture, settlement organisation and copper metallurgy.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4980024/","pinpoint":"Porčić et al. 2016: 6200 start, 5300 end, Vinča contrast"},{"url":"https://static-content.springer.com/esm/art%3A10.1007%2Fs12520-025-02219-1/MediaObjects/12520_2025_2219_MOESM2_ESM.pdf","pinpoint":"Springer supplementary text: 6200-5300/5200 BCE span"}]},{"statement":"Its distribution covers southern Banat and Bačka, Syrmia, Slavonia and parts of north-western Croatia, eastern and central Bosnia, Kosovo and northern Macedonia, reaching Transdanubia through the Drava valley.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://static-content.springer.com/esm/art%3A10.1007%2Fs12520-025-02219-1/MediaObjects/12520_2025_2219_MOESM2_ESM.pdf","pinpoint":"Springer supplementary text: distribution area"}]},{"statement":"About 100 Starčevo sites are known between the Sava and Drava alone, but few have been excavated and investigated sites almost always lack stratigraphy, so chronological control remains unclear and periodisations rest largely on ceramic typology.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://static-content.springer.com/esm/art%3A10.1007%2Fs12520-025-02219-1/MediaObjects/12520_2025_2219_MOESM2_ESM.pdf","pinpoint":"Springer supplementary text: site counts, excavation/stratigraphy limits"}]},{"statement":"Earliest settlements were clustered on high terraces along large rivers or slight elevations at plain edges near water, and many appear to have been used only briefly.","grade":"PROVISIONAL","sources":[{"url":"https://static-content.springer.com/esm/art%3A10.1007%2Fs12520-025-02219-1/MediaObjects/12520_2025_2219_MOESM2_ESM.pdf","pinpoint":"Springer supplementary text: settlement location and short use, with hygienic/rotation explanations - capped"}]},{"statement":"There is no consensus on Starčevo origins: proposals include a Proto-Starčevo near Đerdap about 6200 BCE, combined central-Balkan and lower-Danube farmer elements, or a Balkan-Anatolian group plus a local component.","grade":"DISPUTED","sources":[{"url":"https://static-content.springer.com/esm/art%3A10.1007%2Fs12520-025-02219-1/MediaObjects/12520_2025_2219_MOESM2_ESM.pdf","pinpoint":"Springer supplementary text: origin proposals, no consensus"}]},{"statement":"Summed radiocarbon probabilities from 72 dates at 21 Serbian Starčevo sites suggest population growth after about 6200 BCE and a bust about 5400 BCE, a method-dependent demographic reading.","grade":"PROVISIONAL","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4980024/","pinpoint":"Porčić et al. 2016: 72 dates/21 sites, SPD growth/bust - method-dependent, capped"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Star%C4%8Devo1.jpg/1280px-Star%C4%8Devo1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Star%C4%8Devo1.jpg","caption":"Starčevo culture artefacts","credit":"DjordjeMarkovic","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[6000,4000]}],"relationships":[{"target":"lepenski-vir","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"linearbandkeramik-lbk-first-farmers","type":"contemporary_with","grade":"PROVISIONAL"}],"notes":["No coordinates: culture-wide. Search aliases: Starcevo, Starčevo-Körös-Criş. Vinča culture itself has no standalone record in base (only vinca-symbols) - do not link symbols record as the culture."],"dating_label":"conventionally about 6200–5300 BCE (chronological control remains unclear; few stratigraphic sites)"},{"id":"narva-culture","title":"Narva culture (Narva stage)","collection":"civilisation","summary":"Eastern Baltic pottery tradition adopted by hunter-gatherer-fishers without an immediate farming package. In the north, Narva-type pottery dates about 5200-3900 cal BCE; in the south the Narva designation is extended to a pottery tradition lasting to about 1750 cal BCE, so a single unqualified date range would mislead.","modern_country":"Estonia / Latvia / Lithuania / Russia / Belarus","dating_start":-5200,"dating_end":-3900,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Narva-type pottery in the northern distribution (Estonia and Ingermanland) dates about 5200-3900 cal BCE on a comprehensive radiocarbon list, with reliable burnt-bone and charcoal dates from about 5200/5000 cal BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.researchgate.net/publication/317021863_LATE_MESOLITHIC_NARVA_STAGE_IN_ESTONIA_POTTERY_SETTLEMENT_TYPES_AND_CHRONOLOGY_pp_52-86","pinpoint":"Kriiska et al. 2017: northern dates, reliable samples"}]},{"statement":"The Narva distribution is listed across Lithuania, Latvia, Estonia, north-western Russia and Belarus, with coastal-estuary, coast, lagoon, riverbank and lakeshore settlements and marine, terrestrial/inland-aquatic and mixed subsistence.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.researchgate.net/publication/317021863_LATE_MESOLITHIC_NARVA_STAGE_IN_ESTONIA_POTTERY_SETTLEMENT_TYPES_AND_CHRONOLOGY_pp_52-86","pinpoint":"Kriiska et al. 2017: distribution, settlement types, subsistence"}]},{"statement":"In the southern eastern Baltic the Narva designation extends to a pottery tradition continuing until about 1750 cal BCE, far later than the northern youngest date of about 3900 cal BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.researchgate.net/publication/317021863_LATE_MESOLITHIC_NARVA_STAGE_IN_ESTONIA_POTTERY_SETTLEMENT_TYPES_AND_CHRONOLOGY_pp_52-86","pinpoint":"Kriiska et al. 2017: north/south designation difference"}]},{"statement":"Adopting pottery did not immediately change settlement, subsistence or social organisation in Estonia, and domesticates arrived more than a thousand years later; the period is labelled Late Mesolithic in Estonia but Early Neolithic in some neighbouring traditions.","grade":"PROVISIONAL","sources":[{"url":"https://www.researchgate.net/publication/317021863_LATE_MESOLITHIC_NARVA_STAGE_IN_ESTONIA_POTTERY_SETTLEMENT_TYPES_AND_CHRONOLOGY_pp_52-86","pinpoint":"Kriiska et al. 2017: continuity interpretation and period-label variation - capped"}]},{"statement":"Narva vessels include large pointed/rounded-bottom pots and small shallow saucer or oval vessels, with storage and cooking proposed from shape, size and charred crusts.","grade":"PROVISIONAL","sources":[{"url":"https://www.researchgate.net/publication/317021863_LATE_MESOLITHIC_NARVA_STAGE_IN_ESTONIA_POTTERY_SETTLEMENT_TYPES_AND_CHRONOLOGY_pp_52-86","pinpoint":"Kriiska et al. 2017: vessel forms, proposed functions - capped"}]},{"statement":"Lithuanian organic-tempered pointed-bottom Narva and Combed-like wares are dated 3970-3370 cal BC in an abstract-only report, whose food-crust AMS dates carry a possible freshwater reservoir effect.","grade":"PROVISIONAL","sources":[{"url":"https://www.cambridge.org/core/journals/radiocarbon/article/new-14c-dates-of-neolithic-and-early-metal-period-ceramics-in-lithuania/B02E09548362F891DC937CD54A6ECD45","pinpoint":"Cambridge Radiocarbon abstract: Lithuanian Narva/Combed-like dates, reservoir caution - abstract only, capped"}]}],"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/8/80/Narva-vessel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Narva-vessel.jpg","caption":"Naczynie ostrodenne kultury Narva","credit":"Mateusz Janczyński","licence":"CC BY-SA 3.0","licence_url":"https://creativecommons.org/licenses/by-sa/3.0/","kind":"photograph/artefact","original_dimensions":[543,643]}],"relationships":[{"target":"ertebolle-culture","type":"contemporary_with","grade":"PROVISIONAL"},{"target":"funnel-beaker-culture","type":"contemporary_with","grade":"PROVISIONAL"}],"notes":["Dating staged is the northern Narva-type window; southern extension to c.1750 cal BCE is in claims/notes and must show in display copy. No coordinates. Aliases: Narva stage, Narva-type pottery."],"dating_label":"northern Narva-type pottery about 5200–3900 cal BCE (southern Narva designation continues to about 1750 cal BCE)"},{"id":"ozieri-culture","title":"Ozieri culture","collection":"civilisation","summary":"Late Neolithic culture of Sardinia, named from the San Michele cave near Ozieri and the first Sardinian culture evidenced across the whole island. Rock-cut domus de janas tombs, decorated ceramics, Mother Goddess figurines and the island's earliest copper and silver working belong to this horizon, though its beginning date and tomb associations are difficult.","modern_country":"Italy","dating_start":-4200,"dating_end":-2800,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"In the radiocarbon-based framework adopted by Pearce, classic Ozieri runs about 4200-3400 cal BCE and Sub-Ozieri about 3600-2800 cal BCE, before Filigosa, Abealzu and Monte Claro.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.BergbauMuseum.de/fileadmin/forschung/zeitschriften/metalla/23.2/metalla-23-2-the-island-of-silver-veins-pearce.pdf","pinpoint":"Pearce 2017 Metalla: adopted chronological framework"}]},{"statement":"The culture takes its names Ozieri/San Michele from the San Michele cave near the modern town of Ozieri and is described by the Sardinian regional cultural service as the first Sardinian culture evidenced across the entire island, with growing numbers and sizes of villages.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.sardegnacultura.it/en/articles/neolitico-finale","pinpoint":"SardegnaCultura Late Neolithic page: name, island-wide evidence, villages"}]},{"statement":"Much evidence comes from multiple burials in rock-cut domus de janas and megalithic tombs/cairns, often reused into the Bronze Age, which makes associations and chronology difficult.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.BergbauMuseum.de/fileadmin/forschung/zeitschriften/metalla/23.2/metalla-23-2-the-island-of-silver-veins-pearce.pdf","pinpoint":"Pearce 2017: tomb evidence, reuse, association problems"},{"url":"https://www.sardegnacultura.it/en/articles/neolitico-finale","pinpoint":"SardegnaCultura: domus de janas, circle tombs, allées, dolmens/menhirs"}]},{"statement":"Ceramics carry circle, spiral, festoon, star and human-figure decoration, and small Mother Goddess sculptures in funerary contexts range from naturalistic to strongly stylised cross forms.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.sardegnacultura.it/en/articles/neolitico-finale","pinpoint":"SardegnaCultura: ceramic decoration, figurines"}]},{"statement":"The earliest Sardinian metalwork, and perhaps metallurgy, occurs in classic Ozieri contexts in both north and south, with both copper and silver found and working of both perhaps attested.","grade":"PROVISIONAL","sources":[{"url":"https://www.BergbauMuseum.de/fileadmin/forschung/zeitschriften/metalla/23.2/metalla-23-2-the-island-of-silver-veins-pearce.pdf","pinpoint":"Pearce 2017: earliest metalwork/metallurgy, copper and silver - 'perhaps' in source, capped"},{"url":"https://www.sardegnacultura.it/en/articles/neolitico-finale","pinpoint":"SardegnaCultura: first copper extraction/processing, dagger blades/jewellery"}]},{"statement":"An earlier fifth-millennium beginning is supported by dates from Grotta di Filiestru and Contraguda, but Contraguda's context and cultural affinities need full publication, and an older regional summary still frames final-Neolithic Ozieri narrowly as 3200-2800 BC.","grade":"DISPUTED","sources":[{"url":"https://www.BergbauMuseum.de/fileadmin/forschung/zeitschriften/metalla/23.2/metalla-23-2-the-island-of-silver-veins-pearce.pdf","pinpoint":"Pearce 2017: Melis framework, early dates, Contraguda caveat"},{"url":"https://www.sardegnacultura.it/en/articles/neolitico-finale","pinpoint":"SardegnaCultura: 3200-2800 BC framing - older/narrower, flagged"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Neolitico%2C_cultura_di_ozieri%2C_ceramica_dalla_grotta_di_s.michele_%28ozieri%29%2C_3500-2700_ac_ca..JPG/1280px-Neolitico%2C_cultura_di_ozieri%2C_ceramica_dalla_grotta_di_s.michele_%28ozieri%29%2C_3500-2700_ac_ca..JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Neolitico,_cultura_di_ozieri,_ceramica_dalla_grotta_di_s.michele_(ozieri),_3500-2700_ac_ca..JPG","caption":"Museo archeologico nazionale G.A. Sanna - MIBAC\n\n\n\n\nThe making of this document was supported by Wikimedia CH. (Submit your project!)\nFor all the files concerned, please see the category Supported by Wikimedia CH.\n\n\nالعربية ∙ বাংলা ∙ čeština ∙ Deutsch ∙ English ∙ Esperanto ∙ español ∙ français ∙ galego ∙ हिन्दी ∙ magyar ∙ italiano ∙ 日本語 ∙ македонск","credit":"Sailko","licence":"CC BY-SA 3.0","licence_url":"https://creativecommons.org/licenses/by-sa/3.0","kind":"photograph/artefact","original_dimensions":[2652,1240]}],"relationships":[{"target":"su-nuraxi-di-barumini","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Dating staged spans classic+Sub-Ozieri. No coordinates. Aliases: San Michele culture, Sub-Ozieri. Display must not use the 3200-2800 BC regional framing as the whole culture."],"dating_label":"classic Ozieri about 4200–3400 and Sub-Ozieri about 3600–2800 cal BCE (staged span covers both; an earlier 5th-millennium beginning is also argued)"},{"id":"ahar-banas-culture","title":"Ahar-Banas culture","collection":"civilisation","summary":"Chalcolithic farming culture of Mewar in south-east Rajasthan, along the Banas and its tributaries, contemporary with but distinct from the Harappan world. White Painted Black and Red Ware, substantial settlements such as Balathal, Gilund and Pachamta, and compartmented mud-brick structures mark a regional culture that reached an incipient urban stage.","modern_country":"India","dating_start":-3600,"dating_end":-1500,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The Ahar-Banas (Ahar Chalcolithic) culture is centred in Mewar, south-east Rajasthan, along the Banas, Kothari, Gambhiri and tributaries, and is a non-Harappan Chalcolithic culture of western India.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://ancient-asia-journal.com/upload/1/volume/Vol.%2016%20(2025)/PDF/7_Prabodh%20Shirvalkar_AA.pdf","pinpoint":"Shirvalkar et al. 2025 Ancient Asia: Mewar/rivers"},{"url":"https://attachments.academia-assets.com/61263205/1.html","pinpoint":"Mhaske & Sarkar 2019 Heritage abstract/intro: non-Harappan, Banas tributaries"}]},{"statement":"Published date ranges disagree: about 3200-1700 BCE in one recent synthesis, a 3700-1800 BCE bracket from excavated sites in the same paper, and about 3600-1500 BCE in the Balathal/Gilund settlement study.","grade":"DISPUTED","sources":[{"url":"https://ancient-asia-journal.com/upload/1/volume/Vol.%2016%20(2025)/PDF/7_Prabodh%20Shirvalkar_AA.pdf","pinpoint":"Shirvalkar et al. 2025: 3200-1700 abstract, 3700-1800 bracket"},{"url":"https://attachments.academia-assets.com/61263205/1.html","pinpoint":"Mhaske & Sarkar 2019: c.3600-1500 BCE"}]},{"statement":"One phased scheme gives Early Ahar 3200-2600 BCE, Mature/Middle Ahar 2500-2000 BCE and Late Ahar 1900-1700 BCE, with White Painted Black and Red Ware as a diagnostic ceramic.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://ancient-asia-journal.com/upload/1/volume/Vol.%2016%20(2025)/PDF/7_Prabodh%20Shirvalkar_AA.pdf","pinpoint":"Shirvalkar et al. 2025: phases, diagnostic ware"}]},{"statement":"Around 111 Ahar sites had been reported by the late 2010s, with excavated examples including Ahar, Balathal, Ojiyana, Purani Marmi, Gilund, Pachamta and Chhatrikhera.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://attachments.academia-assets.com/61263205/1.html","pinpoint":"Mhaske & Sarkar 2019 intro: c.111 sites, excavated list"}]},{"statement":"Balathal and Gilund produced substantial public and domestic architecture, and Pachamta, a roughly 20 ha site with 5 m of deposit, produced a parallel-walled compartmented mud-brick structure with platforms and bins dated roughly 2000-1900 BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://attachments.academia-assets.com/61263205/1.html","pinpoint":"Mhaske & Sarkar 2019: Balathal/Gilund architecture"},{"url":"https://ancient-asia-journal.com/upload/1/volume/Vol.%2016%20(2025)/PDF/7_Prabodh%20Shirvalkar_AA.pdf","pinpoint":"Shirvalkar et al. 2025: Pachamta size/deposit/structure/dates"}]},{"statement":"Comparison of the Pachamta and Gilund structures has been read as a possible shift in administrative power, and the culture is described as reaching an incipient urban/proto-urban stage unlike primarily rural regional Chalcolithic cultures.","grade":"PROVISIONAL","sources":[{"url":"https://ancient-asia-journal.com/upload/1/volume/Vol.%2016%20(2025)/PDF/7_Prabodh%20Shirvalkar_AA.pdf","pinpoint":"Shirvalkar et al. 2025: administrative-shift suggestion - interpretation, capped"},{"url":"https://attachments.academia-assets.com/61263205/1.html","pinpoint":"Mhaske & Sarkar 2019: incipient urbanisation/proto-urban claim - capped"}]}],"media":[],"relationships":[{"target":"indus-valley-harappan-civilisation","type":"contemporary_with","grade":"PROVISIONAL"}],"notes":["Dating staged uses Mhaske & Sarkar range; variants in claims. No coordinates. Aliases: Ahar culture, Ahar Chalcolithic. Do not stage state/administration as settled."],"dating_label":"published ranges disagree: c.3600–1500, c.3200–1700 and a 3700–1800 BCE site bracket (staged span follows one settlement study)"},{"id":"globular-amphora-culture","title":"Globular Amphora culture","collection":"civilisation","summary":"Late Neolithic cultural complex across Central and Eastern Europe at the turn of the 4th to 3rd millennium BCE, from the Holstein Baltic coast to the Dnieper. Western, central (Polish) and eastern (Ukraine/Moldova) groups are distinguished; small permanent settlements and seasonal camps, intensive animal husbandry, heterogeneous burials and cattle depositions characterise the western group, which overlaps in time with Corded Ware.","modern_country":"Germany / Poland / Ukraine / Moldova","dating_start":-3100,"dating_end":-2600,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The Globular Amphora culture is a widespread complex occupying larger parts of Central and Eastern Europe at the turn of the 4th to the 3rd millennium BCE, expanding between the Holstein Baltic coast in the west and the Dnieper River in the east.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://refubium.fu-berlin.de/bitstream/handle/fub188/19760/182-704-1-SM.pdf?sequence=1&isAllowed=y&save=y","pinpoint":"Woidich 2014 abstract/intro: extent, turn of 4th-3rd millennium"}]},{"statement":"A central group in present-day Poland, an eastern group in Ukraine and Moldova, and a western group west of the Oder are distinguished on individual characteristics.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://refubium.fu-berlin.de/bitstream/handle/fub188/19760/182-704-1-SM.pdf?sequence=1&isAllowed=y&save=y","pinpoint":"Woidich 2014 intro: three groups"}]},{"statement":"For the western group, the oldest solid radiocarbon dates are 3100-2900 cal BCE (bogenstich stage) and younger cord-ornament inventories date 2900-2700/2600 cal BCE, giving a pre-cord-decorated and a cord-decorated stage.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://refubium.fu-berlin.de/bitstream/handle/fub188/19760/182-704-1-SM.pdf?sequence=1&isAllowed=y&save=y","pinpoint":"Woidich 2014 §3: radiocarbon stages"}]},{"statement":"A cord-decorated globular amphora found with a Corded Ware mug at Weißandt-Gölzau 3 directly evidences some temporal overlap with the Corded Ware culture.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://refubium.fu-berlin.de/bitstream/handle/fub188/19760/182-704-1-SM.pdf?sequence=1&isAllowed=y&save=y","pinpoint":"Woidich 2014 §3: Weißandt-Gölzau 3 grave"}]},{"statement":"Western-group settlement comprised relatively small permanent settlements and even smaller seasonal camps, pointing to a complex subsistence strategy; an economy specialised in intensive animal husbandry enabled colonisation of areas where soils allowed only marginal grain cultivation.","grade":"PROVISIONAL","sources":[{"url":"https://refubium.fu-berlin.de/bitstream/handle/fub188/19760/182-704-1-SM.pdf?sequence=1&isAllowed=y&save=y","pinpoint":"Woidich 2014 §2: settlement types, husbandry interpretation - capped"}]},{"statement":"Western burial customs were heterogeneous despite a tendency to isolated individual crouched inhumations: northern groups reused Funnel Beaker megalithic tombs, shallow pit graves occur elsewhere, and stone cists concentrate around the Harz.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://refubium.fu-berlin.de/bitstream/handle/fub188/19760/182-704-1-SM.pdf?sequence=1&isAllowed=y&save=y","pinpoint":"Woidich 2014 §2: burial customs by zone"}]},{"statement":"Cattle depositions, mostly associated with Globular Amphora in the study area, include arranged bovine couples interpreted as harnessed teams, suggesting cattle held symbolic as well as economic meaning.","grade":"PROVISIONAL","sources":[{"url":"https://refubium.fu-berlin.de/bitstream/handle/fub188/19760/182-704-1-SM.pdf?sequence=1&isAllowed=y&save=y","pinpoint":"Woidich 2014 §2: cattle depositions, symbolic interpretation - capped"}]},{"statement":"Archaeological 'cultures' such as Globular Amphora should not be treated as monolithic unchanging entities; chronological patterning may relate to specific cultural packages rather than a single people.","grade":"PROVISIONAL","sources":[{"url":"https://ercrema.github.io/files/Manning%20et%20al%202014.pdf","pinpoint":"Manning et al. 2014 Antiquity: cultures not monolithic bricks - methodological caution, capped"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/GlobularAmphoraPiatraNeamt.JPG/1280px-GlobularAmphoraPiatraNeamt.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:GlobularAmphoraPiatraNeamt.JPG","caption":"Globular Amphora","credit":"CristianChirita","licence":"CC BY-SA 3.0","licence_url":"https://creativecommons.org/licenses/by-sa/3.0","kind":"photograph/artefact","original_dimensions":[3888,2592]}],"relationships":[{"target":"funnel-beaker-culture","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Dating staged is the western-group radiocarbon window from Woidich 2014; do not present as a single culture-wide span for all three groups. No coordinates. Aliases: Kugelamphorenkultur, GAC. Replaces Shahr-i Sokhta in this lane after validation found shahr-i-sokhta already exists in v333 (3 claims) - see lane2.md enrichment note."],"dating_label":"western-group radiocarbon window c.3100–2600 cal BCE (not a single span for all three groups)"},{"id":"urewe-culture","title":"Urewe culture","collection":"civilisation","summary":"Early Iron Age tradition of the East African Great Lakes, recognised by incised Urewe ware with beveled rims and dimple bases and by iron smelting. Its chronology rests largely on problematic charcoal dates and varies by region, and its often-claimed link to the Bantu expansion remains contentious.","modern_country":"Rwanda / Burundi / Kenya / Tanzania","dating_start":-800,"dating_end":700,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Urewe ware is incised-line pottery with beveled rims and basal concavities/dimple bases, associated with iron smelting in the East African Great Lakes.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0328805","pinpoint":"Goldstein et al. 2025 PLoS ONE: ware definition, smelting association"},{"url":"https://www.hmsjournal.org/index.php/home/article/download/218/212/212","pinpoint":"Craddock et al. 2007: Urewe culture Rwanda/Burundi"}]},{"statement":"Urewe sites in Rwanda and Burundi concentrate on the Central Plateau, with good agricultural soils and access to iron ore and wood.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.hmsjournal.org/index.php/home/article/download/218/212/212","pinpoint":"Craddock et al. 2007: site concentration, soils/ore/wood"}]},{"statement":"Iron smelting is attested from at least the first part of the 1st millennium BCE in West and East Africa, with slag-pit furnaces earliest; in Rwanda/Burundi smelting seems to have begun early in the 1st millennium BCE at latest and flourished from the early 1st millennium CE to about the 7th century CE.","grade":"PROVISIONAL","sources":[{"url":"https://www.hmsjournal.org/index.php/home/article/download/218/212/212","pinpoint":"Craddock et al. 2007: smelting chronology, 'seems' in source - capped"}]},{"statement":"Urewe chronology is based on radiocarbon-dated charcoal, often from problematic contexts with large errors, making interpretation problematic; the end of the Urewe phase is poorly dated.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0328805","pinpoint":"Goldstein et al. 2025: charcoal-date problems, poorly dated end"}]},{"statement":"At Kakapel Rockshelter in western Kenya, a feature with Urewe pottery and West African cowpea dates to about 2300 cal BP, with Urewe-bearing features about 2300-1700 cal BP; Urewe traditions spread around southern Lake Victoria into Tanzania and later along the northern basin into western Kenya.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0328805","pinpoint":"Goldstein et al. 2025: Kakapel dates, spread sequence"}]},{"statement":"Association of Urewe ware and iron smelting with the 'Bantu Expansion' remains contentious, and independent invention of African iron smelting is discussed as possible/uncertain rather than established.","grade":"DISPUTED","sources":[{"url":"https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0328805","pinpoint":"Goldstein et al. 2025: Bantu Expansion contention"},{"url":"https://www.hmsjournal.org/index.php/home/article/download/218/212/212","pinpoint":"Craddock et al. 2007: independent invention uncertain"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Urewe_Culture_Map.png/1280px-Urewe_Culture_Map.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Urewe_Culture_Map.png","caption":"Approximate Extent of Urewe Sites, based on site data in Bernard Clist (1987) and Ceri Ashley (2010)","credit":"Yaldi5","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"map/figure","original_dimensions":[1746,1257]}],"relationships":[],"notes":["Dating staged is a broad composite from opened sources, not a precise culture-wide span; regional variation must display. No coordinates. Aliases: Urewe ware. Do not claim Bantu-expansion identity or independent iron invention as fact."],"dating_label":"broad composite c.800 BCE–700 CE (regional variation; end of the Urewe phase poorly dated)"},{"id":"karasuk-culture","title":"Karasuk culture","collection":"civilisation","summary":"Late Bronze Age culture of the Minusinsk Basin in southern Siberia, succeeding Andronovo in the regional sequence. Traditional dating puts it in the 13th-8th centuries BCE while radiocarbon on human bone suggests the 14th-10th, and its economy is described as sheep/cattle herding with horse riding, bronze casting and only ancillary farming.","modern_country":"Russia","dating_start":-1400,"dating_end":-800,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Karasuk belongs to the prehistoric sequence of the Minusinsk Basin in southern Siberia (modern Khakassia and Krasnoyarsk territory, middle Yenisei and upper Chulym), alongside Afanasievo, Okunevo, Andronovo and Tagar cemeteries.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://resolve-he.cambridge.org/core/services/aop-cambridge-core/content/view/7EEB3640F2AE465182A97B587B7D84C2/S0033822200033798a.pdf/new_radiocarbon_dates_and_a_review_of_the_chronology_of_prehistoric_populations_from_the_minusinsk_basin_southern_siberia_russia.pdf","pinpoint":"Svyatko et al. 2009 Radiocarbon: basin, culture sequence"},{"url":"https://iopscience.iop.org/article/10.1088/1748-9326/9/6/065004","pinpoint":"IOP Minusinsk paper: hollow geography/administration"}]},{"statement":"Traditional dating places Karasuk in the 13th-8th centuries BCE, while radiocarbon dating in the same review places it in the 14th-10th centuries BCE; the traditional-versus-radiocarbon discrepancy for steppe cultures remains debated.","grade":"DISPUTED","sources":[{"url":"https://resolve-he.cambridge.org/core/services/aop-cambridge-core/content/view/7EEB3640F2AE465182A97B587B7D84C2/S0033822200033798a.pdf/new_radiocarbon_dates_and_a_review_of_the_chronology_of_prehistoric_populations_from_the_minusinsk_basin_southern_siberia_russia.pdf","pinpoint":"Svyatko et al. 2009 Table 1 and discussion: traditional vs radiocarbon, old-wood/reuse effects"}]},{"statement":"The chronology review added 88 new AMS dates on human skeletons from Minusinsk cemeteries precisely because older wood/charcoal dates may suffer old-wood or reuse effects.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://resolve-he.cambridge.org/core/services/aop-cambridge-core/content/view/7EEB3640F2AE465182A97B587B7D84C2/S0033822200033798a.pdf/new_radiocarbon_dates_and_a_review_of_the_chronology_of_prehistoric_populations_from_the_minusinsk_basin_southern_siberia_russia.pdf","pinpoint":"Svyatko et al. 2009: 88 AMS human-bone dates, rationale"}]},{"statement":"Karasuk people are described as nomadic sheep herders whose main occupation was cattle breeding with seasonal transhumance, with horse riding and bronze casting as innovations, farming ancillary, periodic hunting and no fishing.","grade":"PROVISIONAL","sources":[{"url":"https://iopscience.iop.org/article/10.1088/1748-9326/9/6/065004","pinpoint":"IOP Minusinsk paper Karasuk section: economy summary from secondary literature - capped"}]},{"statement":"A decreased role for agriculture in the Karasuk period is inferred from only occasional finds of the anthropogenic pollen indicator Cannabis.","grade":"PROVISIONAL","sources":[{"url":"https://iopscience.iop.org/article/10.1088/1748-9326/9/6/065004","pinpoint":"IOP Minusinsk paper: Cannabis pollen inference - capped"}]}],"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/a/a7/Karasuk_bronze_axes.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Karasuk_bronze_axes.jpg","caption":"Karasuk bronze axes\nReference: N.L. Chlenova","credit":"पाटलिपुत्र","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[1060,1144]}],"relationships":[{"target":"okunevo-culture","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"andronovo-culture","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Dating staged is composite of traditional + radiocarbon windows; conflict must display. Ordos-migration claim in IOP paper not staged as fact (single secondary summary). No coordinates."],"dating_label":"traditional 13th–8th centuries BCE vs radiocarbon 14th–10th centuries BCE (staged span is the composite outer envelope)"},{"id":"koban-culture","title":"Koban culture","collection":"civilisation","summary":"Late Bronze to Early Iron Age culture of the North and Central Caucasus, named from the Koban necropolis in North Ossetia and famous for ornate bronzes with zoomorphic and geometric decoration. Elite burials, advanced metallurgy, terraced agriculture and cattle husbandry characterise it, with contacts toward Transcaucasia, the Near East, Cimmerians and later Scythians.","modern_country":"Russia / Georgia","dating_start":-1200,"dating_end":-400,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The Koban culture formed in the Late Bronze Age on the North Caucasian highlands and spans the Late Bronze/Early Iron Ages, from the end of the 2nd to the middle of the 1st millennium BCE, with absolute dates given as 1200-400 BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11576754/","pinpoint":"Sharko et al. 2024 EJHG: formation, span"},{"url":"https://zenodo.org/records/19066834/files/ANHMW_article_169446.pdf","pinpoint":"Makhortykh et al. 2025: absolute dates 1200-400 BCE"}]},{"statement":"It is named after Verkhny Koban in modern North Ossetia, where the first bronze artefacts were found in the mid-19th century; the eponymous cemetery lies about 32 km south-west of Vladikavkaz in the Gizeldon gorge.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11576754/","pinpoint":"Sharko et al. 2024: name/first finds"},{"url":"https://zenodo.org/records/19066834/files/ANHMW_article_169446.pdf","pinpoint":"Makhortykh et al. 2025: cemetery location"}]},{"statement":"Koban sites lie on both sides of the Greater Caucasus Range, including Ingushetia, Kabardino-Balkaria, Karachaevo-Cherkessia, North Ossetia-Alania, Chechnya, Stavropol Krai, South Ossetia and Georgia, with central, western and eastern regional variants.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11576754/","pinpoint":"Sharko et al. 2024: distribution list"},{"url":"https://zenodo.org/records/19066834/files/ANHMW_article_169446.pdf","pinpoint":"Makhortykh et al. 2025: territory, regional variants"}]},{"statement":"The culture is characterised by advanced metallurgy, terraced agriculture and cattle husbandry, and by interaction with Transcaucasia and the Near East and later with Cimmerians and Scythians.","grade":"PROVISIONAL","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11576754/","pinpoint":"Sharko et al. 2024: economy/metallurgy/interactions summary - capped"}]},{"statement":"Koban bronzes are diverse artefacts ornamented with zoomorphic and lavish geometric patterns, including animal figurines, axes and oversized dress pins; Vienna-held assemblages include more than 30 representative burial complexes, many from elite burials with valuable grave goods.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://zenodo.org/records/19066834/files/ANHMW_article_169446.pdf","pinpoint":"Makhortykh et al. 2025 abstract/intro: bronzes, Vienna assemblages, elite burials"}]},{"statement":"Burial 5 of the Koban necropolis, containing artefacts connected with the early Scythian period, is dated typochronologically to the first half of the 7th century BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://zenodo.org/records/19066834/files/ANHMW_article_169446.pdf","pinpoint":"Makhortykh et al. 2025 abstract: Burial 5 date"}]},{"statement":"Many researchers regard Koban as an autochthonous North Caucasus culture and a bridge to modern local ethnic groups, and genome-wide data exist for five Koban individuals, but that small sample cannot prove modern ethnic identity.","grade":"PROVISIONAL","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11576754/","pinpoint":"Sharko et al. 2024: autochthonous/bridge view, five genomes, cautions - capped"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Pendant_IMG_9897.jpg/1280px-Pendant_IMG_9897.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Pendant_IMG_9897.jpg","caption":"Ram-headed pendant. Elements of jewelery from sepulture n°9. Iron Age, 813 BCE. Kobanian culture, Caucase, site of Koban. On display at Fourvière Gallo-Roman museum.","credit":"Rama","licence":"CC BY-SA 2.0 fr","licence_url":"https://creativecommons.org/licenses/by-sa/2.0/fr/deed.en","kind":"photograph","original_dimensions":[3744,3744]}],"relationships":[{"target":"maykop-culture","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"kura-araxes-culture","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"scythians-pazyryk-frozen-tombs","type":"contemporary_with","grade":"PROVISIONAL"}],"notes":["No coordinates. Genetic-continuity/ethnicity claims capped with sample size. Aliases: Koban bronzes, Verkhny Koban."],"dating_label":"1200–400 BCE absolute dates as published (end of 2nd to middle of 1st millennium BCE)"},{"id":"villanovan-culture","title":"Villanovan culture","collection":"civilisation","summary":"Early Iron Age material culture of Tyrrhenian central Italy and the southern Po plain, the formative phase from which Etruscan civilisation developed. Large plateau settlements, formal cremation in biconical urns and diagnostic bronzes define it, though whether outlying Villanovan-looking sites were colonies or local formations is debated.","modern_country":"Italy","dating_start":-1000,"dating_end":-700,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Villanovan groups were mainly located on the Tyrrhenian side of central Italy and in the southern Po plain during the Early Iron Age, end of the 10th to the 8th century BCE, with material culture described as 10th-8th century BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://orca.cardiff.ac.uk/id/eprint/157525/3/41598_2023_Article_29466.pdf","pinpoint":"Esposito et al. 2023 Scientific Reports: location, EIA/material-culture dates"}]},{"statement":"Etruscan culture developed from the prehistoric Villanovan, and Etruscans are linguistically identifiable by about 700 BCE; a museum timeline essay instead gives Villanovan as about 900-500 BCE, a wider range than the 10th-8th-century scholarly framing.","grade":"DISPUTED","sources":[{"url":"https://www.metmuseum.org/essays/etruscan-art","pinpoint":"Met Heilbrunn essay: Villanovan ca.900-500 BC, Etruscans by c.700 BC"},{"url":"https://orca.cardiff.ac.uk/id/eprint/157525/3/41598_2023_Article_29466.pdf","pinpoint":"Esposito et al. 2023: tenth-eighth century BCE framing"}]},{"statement":"Villanovan funerary ritual was a formalised cremation: remains in distinctive-necked (biconical) vases covered by in-turned rim bowls with geometric decoration, set in pits filled with pyre ash.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://orca.cardiff.ac.uk/id/eprint/157525/3/41598_2023_Article_29466.pdf","pinpoint":"Esposito et al. 2023: cremation ritual description"}]},{"statement":"Settlements occupied vast plateaux or hilltops of 120-200 ha with secondary sites of 25-90 ha, surrounded by necropolises, a structure interpreted as a form of early state formation.","grade":"PROVISIONAL","sources":[{"url":"https://orca.cardiff.ac.uk/id/eprint/157525/3/41598_2023_Article_29466.pdf","pinpoint":"Esposito et al. 2023: plateau sizes, early-state interpretation - capped"}]},{"statement":"Diagnostic bronze artefacts such as bronze helmets and disc fibulae recur in Villanovan necropolises, in a region rich in copper and iron whose later Etruscan inhabitants were master bronzesmiths.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://orca.cardiff.ac.uk/id/eprint/157525/3/41598_2023_Article_29466.pdf","pinpoint":"Esposito et al. 2023: diagnostic bronzes"},{"url":"https://www.metmuseum.org/essays/etruscan-art","pinpoint":"Met essay: Etruria copper/iron, bronzesmiths"}]},{"statement":"Sites outside the main area such as Verucchio, Pontecagnano, Capua, Sala Consilina and Fermo have been read either as Villanovan (Proto-Etruscan) expansion or as local formations, and their ethnicity is debated.","grade":"DISPUTED","sources":[{"url":"https://orca.cardiff.ac.uk/id/eprint/157525/3/41598_2023_Article_29466.pdf","pinpoint":"Esposito et al. 2023: expansion vs local formation, ethnicity debate"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cinerario_biconico_villanoviano_con_coperchio_in_ceramica_d%27impasto%2C_850-800_ac._ca.JPG/1280px-Cinerario_biconico_villanoviano_con_coperchio_in_ceramica_d%27impasto%2C_850-800_ac._ca.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Cinerario_biconico_villanoviano_con_coperchio_in_ceramica_d%27impasto,_850-800_ac._ca.JPG","caption":"Museo Archeologico Nazionale G.C.Mecenate - MIBAC","credit":"Sailko","licence":"CC BY-SA 3.0","licence_url":"https://creativecommons.org/licenses/by-sa/3.0","kind":"photograph/artefact","original_dimensions":[1796,2628]}],"relationships":[],"notes":["Dating staged follows Esposito tenth-eighth century framing; Met 900-500 variant in claims. No coordinates. Aliases: Proto-Etruscan. Do not equate Villanovan material culture with a proven single ethnic group."],"dating_label":"10th–8th centuries BCE in the staged scheme (a museum timeline gives about 900–500 BCE)"},{"id":"michelsberg-culture","title":"Michelsberg culture","collection":"civilisation","summary":"Younger/Middle Neolithic archaeological complex of west-central Europe, known especially for large ditched enclosures and undecorated pottery. Its arrival in Lower Alsace about 4000 cal BC ended the local Middle Neolithic sequence; origins and regional chronology remain debated.","modern_country":"Germany / France / Belgium / Netherlands","dating_start":-4250,"dating_end":-3500,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_culture_or_region_wide","claims":[{"statement":"A standard date range listed for Michelsberg in a comparative European Neolithic chronology is 4250-3500 BCE, citing Schier 2010; this is a conventional range, not a single radiocarbon determination.","grade":"PROVISIONAL","sources":[{"url":"https://static.cambridge.org/content/id/urn:cambridge.org:id:article:S0003598X00115327/resource/name/S0003598X00115327sup001.pdf","pinpoint":"Manning et al. 2014 Antiquity supplement Table S1: Michelsberg standard 4250-3500 BCE"}]},{"statement":"Michelsberg enclosures belong to the later fifth to earlier fourth millennium cal BC; at Heilbronn-Klingenberg two ditches, palisade traces, burnt superstructure, pits and dog remains were recorded.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://eprints.gla.ac.uk/133936/","pinpoint":"Seidel et al. 2016 repository abstract: enclosure dating and Heilbronn-Klingenberg features"}]},{"statement":"At Heilbronn-Klingenberg, MK III/IV pits suggest 40th-39th centuries cal BC, while MK V/Munzingen activity began at the end of the 39th/start of the 38th century cal BC and its ditches went out of use in the mid-37th century; that phase's duration is estimated at 120-150 years.","grade":"PROVISIONAL","sources":[{"url":"https://eprints.gla.ac.uk/133936/","pinpoint":"Seidel et al. 2016 abstract: MK III/IV and MK V/Munzingen dating (abstract-only, capped)"}]},{"statement":"In Lower Alsace, Michelsberg arrival about 4000 cal BC ended the BORS/Middle Neolithic sequence, with undecorated Michelsberg pottery replacing decorated Danubian ceramics; closed assemblages contain both BORS II and Michelsberg II pots.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://eprints.whiterose.ac.uk/id/eprint/110297/1/Denaire_et_al_2017_Journal_of_Archaeological_Method_and_Theory.pdf","pinpoint":"Denaire et al. 2017 full text: Lower Alsace transition, pottery, closed assemblages"}]},{"statement":"The only Alsace Michelsberg II radiocarbon date cited by Denaire et al. is a grave dated 4050-3940 cal BC, and no MK I pots are known in Alsace, underlining regional variation in the sequence.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://eprints.whiterose.ac.uk/id/eprint/110297/1/Denaire_et_al_2017_Journal_of_Archaeological_Method_and_Theory.pdf","pinpoint":"Denaire et al. 2017: Alsace MK II grave date; absence of MK I in Alsace"}]},{"statement":"Michelsberg origins may lie in the Paris Basin, but this is an interpretation from regional sequences, not a settled migration fact.","grade":"DISPUTED","sources":[{"url":"https://eprints.whiterose.ac.uk/id/eprint/110297/1/Denaire_et_al_2017_Journal_of_Archaeological_Method_and_Theory.pdf","pinpoint":"Denaire et al. 2017: possible Paris Basin origins"}]}],"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/4/41/Michelsberg_ceramics.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Michelsberg_ceramics.jpg","caption":"Ceramics from fortified settlements of the Neolithic Michelsberg culture: large storage vessel, bowls, cooking pots, and \"tulip vase\". 3600 BC","credit":"Landesmuseum Württemberg, Stuttgart / P. Frankenstein; H. Zwietasch","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[437,500]}],"relationships":[{"target":"funnel-beaker-culture","type":"contemporary_with","grade":"PROVISIONAL"}],"notes":["Dating staged is the Manning et al. standard range 4250-3500 BCE; the c.4400-3500 BCE range seen in encyclopaedia/search material was NOT staged because no opened scholarly source in this lane gave it. Regional chronology (Alsace, Heilbronn) must show in display copy and not be flattened.","No coordinates: culture-wide record, no borrowed site pin. Search aliases: Michelsberger Kultur, MK, Culture de Michelsberg.","Do not present as a single ethnic people or a proven Paris Basin migration."],"dating_label":"4250–3500 BCE conventional range (regional arrival later, e.g. Lower Alsace about 4000 cal BCE)"},{"id":"baden-culture","title":"Baden culture","collection":"civilisation","summary":"Late Copper Age archaeological complex of the Carpathian Basin. Calibrated radiocarbon work has revised its chronology and refuted derivation from a north-western Anatolian migration; classical Baden dating and its late regional variants remain variant-prone.","modern_country":"Hungary / Slovakia / Austria / Croatia / Serbia / Romania","dating_start":-3500,"dating_end":-2900,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_culture_or_region_wide","claims":[{"statement":"A standard date range listed for Baden in a comparative European Neolithic chronology is 3500-3050 BCE, citing Schier 2010.","grade":"PROVISIONAL","sources":[{"url":"https://static.cambridge.org/content/id/urn:cambridge.org:id:article:S0003598X00115327/resource/name/S0003598X00115327sup001.pdf","pinpoint":"Manning et al. 2014 supplement Table S1: Baden standard 3500-3050 BCE"}]},{"statement":"Calibrated radiocarbon dates refuted derivation of the Baden culture from a migration from north-western Anatolia and forced revision of classical Baden chronology.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://epub.oeaw.ac.at/0xc1aa5572%200x0032085b.pdf","pinpoint":"Krauss, Troy, Baden Culture and Corded Ware (OeAW PDF, OCR-garbled in places; legible points only): radiocarbon refutation of Anatolian migration derivation"}]},{"statement":"In Krauss's discussion early classical Baden begins around 3200 cal BC and ends around 2900 cal BC, roughly corresponding to Stadler et al.'s 3360-2930 cal BC for classical Baden; the variants must be shown, not averaged away.","grade":"DISPUTED","sources":[{"url":"https://epub.oeaw.ac.at/0xc1aa5572%200x0032085b.pdf","pinpoint":"Krauss: classical Baden c.3200-2900 cal BC vs Stadler et al. 3360-2930 cal BC"}]},{"statement":"Late Baden regional variants include southern Kostolac and northern Bosaca, dating relatively later than classical Baden, and Baden pottery elements persist in parts of the Carpathian Basin after 2600 cal BC in some contexts.","grade":"PROVISIONAL","sources":[{"url":"https://epub.oeaw.ac.at/0xc1aa5572%200x0032085b.pdf","pinpoint":"Krauss: Kostolac/Bosaca late variants; post-2600 cal BC pottery persistence"}]},{"statement":"The Balatonoszod settlement, excavated in 2001-2002 over 100,000 square metres, produced 2,800 pits and 320 hearths, with material assigned to Boleraz IB-IC, Transitional IIA and Early Classical IIB-III phases in Nemejcova-Pavukova's system.","grade":"PROVISIONAL","sources":[{"url":"https://resolve.cambridge.org/core/journals/radiocarbon/article/new-radiocarbon-dates-for-the-baden-culture/0CFE2AD1E5660AEDD4DFF8C35938B9F5","pinpoint":"Horvath, Svingor & Molnar 2008 Radiocarbon abstract: Balatonoszod scale, features, phases (abstract-only, capped)"}]},{"statement":"Sixteen successful radiocarbon measurements from human and animal skeletons underpin the Balatonoszod dating programme reported in 2008.","grade":"PROVISIONAL","sources":[{"url":"https://resolve.cambridge.org/core/journals/radiocarbon/article/new-radiocarbon-dates-for-the-baden-culture/0CFE2AD1E5660AEDD4DFF8C35938B9F5","pinpoint":"Horvath et al. 2008 abstract: 16 successful measurements"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/02021_0530_Baden_culture_pottery_in_Lesser_Poland%2C_Krak%C3%B3w.jpg/1280px-02021_0530_Baden_culture_pottery_in_Lesser_Poland%2C_Krak%C3%B3w.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:02021_0530_Baden_culture_pottery_in_Lesser_Poland,_Krak%C3%B3w.jpg","caption":"Baden culture pottery in Lesser Poland","credit":"Silar","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[3573,2580]}],"relationships":[{"target":"globular-amphora-culture","type":"contemporary_with","grade":"PROVISIONAL"}],"notes":["Dating staged -3500 to -2900 spans the standard start and the Krauss classical end; display must show the 3500-3050 standard range, the 3360-2930 / c.3200-2900 classical variants, and later Kostolac/Bosaca persistence separately.","No coordinates: culture-wide. Search aliases: Baden-Pecel, Pecel, Kostolac, Bosaca, Boleraz.","Krauss PDF text layer is OCR-garbled; only legible points were staged. Do not stage an Anatolian-origin migration as fact - opened source says radiocarbon refuted it."],"dating_label":"standard range 3500–3050 BCE; classical variants 3360–2930 / c.3200–2900 cal BC, with later Kostolac/Bosaca persistence (staged span is the outer envelope)"},{"id":"jorwe-culture","title":"Jorwe culture","collection":"civilisation","summary":"Chalcolithic archaeological culture of the Deccan, named after its type site in the Pravara valley. At Inamgaon its Early and Late phases follow Malwa occupation in an older site scheme whose absolute dates need modern checking before display as culture-wide fact.","modern_country":"India","dating_start":-1400,"dating_end":-800,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_culture_or_region_wide","claims":[{"statement":"Jorwe is named after its type site in the Pravara valley; its nuclear zone is the Pravara/Godavari area, with a periphery extending from the Tapti to the Krishna-Tungabhadra.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/cd697339-1a2b-471a-ac4b-96e6ad38a1c5/content","pinpoint":"Sankalia, Ansari & Dhavalikar 1971 Inamgaon: Jorwe type site, nuclear zone and periphery"}]},{"statement":"At Inamgaon, the older published scheme places Early Jorwe at 1400-1100 BCE and Late Jorwe at 1100-800 BCE, following Malwa Period I; these are site-scheme dates from 1971, not a modern culture-wide chronology.","grade":"PROVISIONAL","sources":[{"url":"https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/cd697339-1a2b-471a-ac4b-96e6ad38a1c5/content","pinpoint":"Sankalia et al. 1971: Inamgaon Early/Late Jorwe dates (old scheme, capped)"}]},{"statement":"Early Jorwe guide types at Inamgaon include concave-sided carinated bowls and spouted jars.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/cd697339-1a2b-471a-ac4b-96e6ad38a1c5/content","pinpoint":"Sankalia et al. 1971: Early Jorwe guide types"}]},{"statement":"Late Jorwe houses at Inamgaon are circular, the pottery is coarser, and black-and-red ware appears.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/cd697339-1a2b-471a-ac4b-96e6ad38a1c5/content","pinpoint":"Sankalia et al. 1971: Late Jorwe houses, pottery, black-and-red ware"}]},{"statement":"Central Indian and Deccan Chalcolithic cultures form a continuum across Mewar, Malwa and the Deccan, with sites along river valleys, sedentary or semi-permanent structures and an agropastoral economy; their origins are not distinctively clear.","grade":"PROVISIONAL","sources":[{"url":"https://academic.oup.com/edited-volume/61643/chapter-abstract/539820670?redirectedFrom=fulltext","pinpoint":"Oxford Research Encyclopedia abstract 2019: continuum, river-valley sites, agropastoral economy, unclear origins (abstract-only, capped)"}]}],"media":[],"relationships":[{"target":"ahar-banas-culture","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Dating staged is the 1971 Inamgaon scheme only and MUST display as such; modern recalibration owed at integration. No coordinates: culture-wide.","Search aliases: Jorwe ware, Inamgaon, Daimabad.","Do not stage chiefdom, irrigation or other Inamgaon social details from weaker search material; not verified in opened text relied on here."],"dating_label":"1400–800 BCE in the 1971 Inamgaon scheme only (Early 1400–1100, Late 1100–800; modern recalibration owed)"},{"id":"malwa-culture","title":"Malwa culture","collection":"civilisation","summary":"Chalcolithic culture of central India and the northern Deccan continuum, known for wheel-thrown black-painted red and buff-orange pottery. At Inamgaon its occupation precedes Early Jorwe in the older published scheme.","modern_country":"India","dating_start":-1700,"dating_end":-1400,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_culture_or_region_wide","claims":[{"statement":"Malwa ware is wheel-thrown pottery, black-painted on red or buff-orange surfaces.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/cd697339-1a2b-471a-ac4b-96e6ad38a1c5/content","pinpoint":"Sankalia et al. 1971: Malwa ware description"}]},{"statement":"At Inamgaon, Period I Malwa occupation is placed at about 1700-1400 BCE in the 1971 scheme, before Early Jorwe; one Malwa radiocarbon date is given there as about 1470 BCE.","grade":"PROVISIONAL","sources":[{"url":"https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/cd697339-1a2b-471a-ac4b-96e6ad38a1c5/content","pinpoint":"Sankalia et al. 1971: Inamgaon Malwa dates and radiocarbon date (old scheme, capped)"}]},{"statement":"Malwa house pits at Inamgaon were interpreted by the excavators as storage silos; the function is an interpretation, not a directly observed fact.","grade":"PROVISIONAL","sources":[{"url":"https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/cd697339-1a2b-471a-ac4b-96e6ad38a1c5/content","pinpoint":"Sankalia et al. 1971: house pits interpreted as storage silos"}]},{"statement":"Navdatoli in Malwa and Inamgaon/Daimabad in the Deccan are typological sites for a central Indian-Deccan Chalcolithic continuum whose phases run Ahar, Kayatha, Savalda, then Malwa and Jorwe.","grade":"PROVISIONAL","sources":[{"url":"https://academic.oup.com/edited-volume/61643/chapter-abstract/539820670?redirectedFrom=fulltext","pinpoint":"Oxford Research Encyclopedia abstract 2019: typological sites and five phases (abstract-only, capped)"}]},{"statement":"The continuum's sites lie along river valleys with sedentary or semi-permanent structures and an agropastoral economy, and its origins are not distinctively clear.","grade":"PROVISIONAL","sources":[{"url":"https://academic.oup.com/edited-volume/61643/chapter-abstract/539820670?redirectedFrom=fulltext","pinpoint":"Oxford Research Encyclopedia abstract 2019: settlement/economy/origins (abstract-only, capped)"}]}],"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/6/60/NavdatoliGoblet1300BCE.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:NavdatoliGoblet1300BCE.jpg","caption":"Goblet from Navdatoli, Malwa, ca. 1300 BCE","credit":"PHGCOM","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[971,1370]}],"relationships":[{"target":"indus-valley-harappan-civilisation","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"ahar-banas-culture","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Dating staged is the 1971 Inamgaon Period I window only; display must not present it as a modern culture-wide span. No coordinates: culture-wide.","Search aliases: Malwa ware, Navdatoli.","Jorwe and Malwa are staged as separate records because the opened sources treat them as distinct named cultures/phases; integrator should cross-link them once both exist."],"dating_label":"about 1700–1400 BCE, Inamgaon Period I window in the 1971 scheme only (not a modern culture-wide span)"},{"id":"tagar-culture","title":"Tagar culture","collection":"civilisation","summary":"Early Iron Age culture of the Minusinsk Basin in southern Siberia, known primarily from thousands of burials, including monumental late Tagar kurgans at Salbyk. Its formation and external influences remain debated.","modern_country":"Russia","dating_start":-800,"dating_end":-100,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_culture_or_region_wide","claims":[{"statement":"The Tagar culture existed in the Minusinsk Basin from the 8th to the 1st century BC, spanning pre-Scythian, Scythian and Early Xiongnu-Sarmatian periods in Pilipenko et al.'s framing.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6147448/","pinpoint":"Pilipenko et al. 2018 PLoS ONE full text: Tagar span and periods"}]},{"statement":"Several thousand Tagar burials and numerous other sites have been excavated in the Minusinsk Basin.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6147448/","pinpoint":"Pilipenko et al. 2018: excavated burials/sites"}]},{"statement":"Thousands of Tagar 'corner kurgans', dated by Parzinger to the 8th-3rd century BC, consistently display stone slabs and tall corner and side stelae, with or without a heaped earthen mound.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.thebritishacademy.ac.uk/documents/1002/12_Parzinger_1836_Final_0.pdf","pinpoint":"Parzinger 2017 Journal of the British Academy: corner kurgans, slabs and stelae"}]},{"statement":"Knowledge of Tagar culture is based primarily on graves, and monumental upper-class kurgans were not erected until late Tagar times, the 5th-3rd century BC.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.thebritishacademy.ac.uk/documents/1002/12_Parzinger_1836_Final_0.pdf","pinpoint":"Parzinger 2017: grave-based knowledge; late monumental kurgans"}]},{"statement":"The Salbyk necropolis north of Abakan holds the largest kurgans in the Minusinsk Basin, with square ground plans, megalithic-like stone settings and stelae several metres high.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.thebritishacademy.ac.uk/documents/1002/12_Parzinger_1836_Final_0.pdf","pinpoint":"Parzinger 2017: Salbyk necropolis"}]},{"statement":"A mitochondrial DNA sample of 79 Tagar individuals shows a mixed Western and Eastern Eurasian pool dominated by Western Eurasian haplogroups, with partial genetic continuity suggested between Early, Middle and Late Tagar; formation and external influence remain debated.","grade":"PROVISIONAL","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6147448/","pinpoint":"Pilipenko et al. 2018: mtDNA N=79, continuity suggestion, debated formation (interpretation, capped)"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Tagar_archaeological_sites_%28locations%29.jpg/1280px-Tagar_archaeological_sites_%28locations%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Tagar_archaeological_sites_(locations).jpg","caption":"Select Tagar archaeological sites from which DNA samples were collected for the associated study. \"Burial grounds: 1—Novaya Chernaya-1; 2—Podgornoe Ozero, Barsuchiha-1, Barsuchiha-6, Barsuchiha-7; 3—Perevozinskiy; 4—Ulug-Kyuzyur, Kichik-Kyuzyur, SovetskayaKhakassiya; 5—Tepsey-3, Tepsey-8, Tepsey-9; 6—Dolgiy Kurgan\"","credit":"Aleksandr S. Pilipenko \nProvided under CC free license:\n\n\"Copyright: © 2018 Pilipenko et al. This is an open access article distributed under the terms of the Creative Commons Attribution License, which permits unrestricted use, distribution, and rep","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"map/figure","original_dimensions":[4400,3007]}],"relationships":[{"target":"karasuk-culture","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"afanasievo-culture","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Chronology variant must display: Pilipenko abstract span 8th-1st century BC, while its sample stages label Early Tagar 9th-6th, Middle/Saragash 5th-3rd and Late/Tes 2nd-1st centuries BC; Parzinger dates corner kurgans 8th-3rd century BC. Dating staged follows the 8th-1st century span.","No coordinates: culture-wide. Search aliases: Saragash, Tes, Salbyk, corner kurgans.","Genetic claims capped with sample size; do not convert haplogroup patterns into an ethnic identity."],"dating_label":"8th–1st centuries BC in the staged framing (corner kurgans dated 8th–3rd centuries BC in another scheme)"},{"id":"kintampo-tradition","title":"Kintampo Tradition","collection":"civilisation","summary":"Late Stone Age tradition of Ghana's savanna-forest and forest zones, associated with semi-sedentary settlements, early food production, figurative art and personal adornment. Its dates, subsistence and origins are all incompletely understood.","modern_country":"Ghana","dating_start":-2100,"dating_end":-1400,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_culture_or_region_wide","claims":[{"statement":"Kintampo is dated about 3600-3200 BP, or 2100-1400 cal BC, and is associated with the earliest figurative art, personal adornment, semi-sedentary 'village' settlements and food production in Ghana's Late Stone Age.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.academia.edu/19351428/Within_savanna_and_forest_A_review_of_the_Late_Stone_Age_Kintampo_Tradition_Ghana","pinpoint":"Watson 2010 Azania full text: dating and associations"}]},{"statement":"Kintampo radiocarbon dates come only from the northern half of Ghana, many are problematic or mixed with Punpun material; at Boase an Early phase about 1900-1600 and a Late phase about 1600-1400 cal BC are proposed.","grade":"PROVISIONAL","sources":[{"url":"https://www.academia.edu/19351428/Within_savanna_and_forest_A_review_of_the_Late_Stone_Age_Kintampo_Tradition_Ghana","pinpoint":"Watson 2010: dating limits and Boase phases"}]},{"statement":"More than 30 Kintampo sites were known across Ghana by the 1990s, about 15 of them excavated at that time; artefacts were reported in Ivory Coast and Togo but true sites then only in Ghana.","grade":"PROVISIONAL","sources":[{"url":"https://www.researchgate.net/profile/Alicia-Hawkins/publication/235643154_Report_of_Investigations_at_the_Birimi_Site_in_Northern_Ghana/links/0a85e532b6c6b689ef000000/Report-of-Investigations-at-the-Birimi-Site-in-Northern-Ghana.pdf","pinpoint":"Casey et al. 1997 Birimi report: site counts (dated census, capped)"}]},{"statement":"Characteristic Kintampo material includes comb-stamped pottery, ground stone axes, grinding stones, quartz tools, stone arm bands and beads, burned daub structures and 'terra-cotta cigars' of unknown purpose.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.researchgate.net/profile/Alicia-Hawkins/publication/235643154_Report_of_Investigations_at_the_Birimi_Site_in_Northern_Ghana/links/0a85e532b6c6b689ef000000/Report-of-Investigations-at-the-Birimi-Site-in-Northern-Ghana.pdf","pinpoint":"Casey et al. 1997: characteristic material culture"}]},{"statement":"Kintampo subsistence is poorly understood; domestic ovicaprids are confirmed at the K6 site but their contribution to diet is unknown.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.researchgate.net/profile/Alicia-Hawkins/publication/235643154_Report_of_Investigations_at_the_Birimi_Site_in_Northern_Ghana/links/0a85e532b6c6b689ef000000/Report-of-Investigations-at-the-Birimi-Site-in-Northern-Ghana.pdf","pinpoint":"Casey et al. 1997: subsistence limits, K6 ovicaprids"}]},{"statement":"Kintampo origins are not well understood: Saharan-origin and indigenous-continuity arguments have both been made, and Watson argues the tradition confounds the 'Neolithic' category while marking beginnings of food production in sub-Sahelian West Africa.","grade":"DISPUTED","sources":[{"url":"https://www.researchgate.net/profile/Alicia-Hawkins/publication/235643154_Report_of_Investigations_at_the_Birimi_Site_in_Northern_Ghana/links/0a85e532b6c6b689ef000000/Report-of-Investigations-at-the-Birimi-Site-in-Northern-Ghana.pdf","pinpoint":"Casey et al. 1997: origin arguments"},{"url":"https://www.academia.edu/19351428/Within_savanna_and_forest_A_review_of_the_Late_Stone_Age_Kintampo_Tradition_Ghana","pinpoint":"Watson 2010: Neolithic-category argument"}]}],"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/2/2e/Stone_rasps_and_a_pottery_shard_of_Kintampo_Culture.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Stone_rasps_and_a_pottery_shard_of_Kintampo_Culture.JPG","caption":"キンタンポ文化の「石やすり」と土器片。投稿者がフィリップソン/河合(訳)1987,図73及びAndah,B.W.1988,fig.17.3(Anquandah,J.,1982)を参照し作成。","credit":"Siyajkak","licence":"CC BY-SA 3.0","licence_url":"https://creativecommons.org/licenses/by-sa/3.0/","kind":"drawing (after published figures)","original_dimensions":[508,293]}],"relationships":[{"target":"begho","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["No coordinates: tradition-wide. Search aliases: Kintampo complex, Boase, Birimi, Punpun (related, not identical).","Do not stage a Saharan migration or a full farming package as fact; food-production beginnings and poor subsistence evidence must display together."],"dating_label":"about 2100–1400 cal BC (3600–3200 BP; dates only from northern Ghana, many problematic or mixed)"},{"id":"wankarani-complex","title":"Wankarani Complex","collection":"civilisation","summary":"Formative Period village complex of the Bolivian southern/central Altiplano, characterised by agro-pastoral subsistence, camelid herding and long-distance trade without marked ranking in the excavated sample. Evidence staged here is dissertation-abstract only and capped accordingly.","modern_country":"Bolivia","dating_start":-1800,"dating_end":400,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_culture_or_region_wide","claims":[{"statement":"The Wankarani Complex lies in Oruro Department, Bolivia; two excavated sites were each occupied for more than a millennium during the southern Andean Formative Period, given by Fox as 1800 BC-AD 200.","grade":"PROVISIONAL","sources":[{"url":"https://d-scholarship.pitt.edu/concern/etds/3ddf882a-0150-4001-964c-1454365a9d9c","pinpoint":"Fox 2007 Pittsburgh dissertation abstract: location, occupation length, Formative span (abstract-only, capped)"}]},{"statement":"Capriles Flores instead gives the Formative Period as 1800 BC-AD 400 for the central Bolivian altiplano, so the end date is variant and must display as such.","grade":"DISPUTED","sources":[{"url":"https://openscholarship.wustl.edu/etd/557/","pinpoint":"Capriles Flores 2011 Washington University dissertation abstract: Formative 1800 BC-AD 400 (abstract-only)"},{"url":"https://d-scholarship.pitt.edu/concern/etds/3ddf882a-0150-4001-964c-1454365a9d9c","pinpoint":"Fox 2007 abstract: Formative to AD 200"}]},{"statement":"Fox reports increasing herding, agriculture and long-distance trade alongside minimal political-economy growth and no marked ranking or inequality in the excavated Wankarani sample.","grade":"PROVISIONAL","sources":[{"url":"https://d-scholarship.pitt.edu/concern/etds/3ddf882a-0150-4001-964c-1454365a9d9c","pinpoint":"Fox 2007 abstract: economy and ranking (abstract-only, capped)"}]},{"statement":"Fox interprets Wankarani agro-pastoralism as a risk-minimising strategy; this is the author's hypothesis, not an observed fact.","grade":"PROVISIONAL","sources":[{"url":"https://d-scholarship.pitt.edu/concern/etds/3ddf882a-0150-4001-964c-1454365a9d9c","pinpoint":"Fox 2007 abstract: risk-minimising hypothesis"}]},{"statement":"The Iroco project surveyed 38.35 square kilometres and excavated five sites; early camelid pastoralism there is characterised by high mobility, low population density and generalised subsistence including fishing, hunting, chenopods and tubers.","grade":"PROVISIONAL","sources":[{"url":"https://openscholarship.wustl.edu/etd/557/","pinpoint":"Capriles Flores 2011 abstract: Iroco survey/excavations and pastoralism (abstract-only, capped)"}]},{"statement":"Tiwanaku expansion in AD 400-1100 later brought aggregation, cultivation intensification and caravan exchange to the region, after the Wankarani Formative occupation.","grade":"PROVISIONAL","sources":[{"url":"https://openscholarship.wustl.edu/etd/557/","pinpoint":"Capriles Flores 2011 abstract: Tiwanaku expansion effects (abstract-only, capped)"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Escultura_zoomorfa_en_forma_de_cabeza_de_llama_-_Cultura_Wankarani.jpg/1280px-Escultura_zoomorfa_en_forma_de_cabeza_de_llama_-_Cultura_Wankarani.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Escultura_zoomorfa_en_forma_de_cabeza_de_llama_-_Cultura_Wankarani.jpg","caption":"Escultura tallada en piedra que representa la cabeza de una llama, atribuida a la cultura Wankarani (c. 1200 a.C. - 400 d.C.), una de las tradiciones más antiguas del altiplano Boliviano.La pieza fue hallada en las cercanías de Tiwanaku y actualmente se conserva en el Museo de Sitio de Tiwanaku. Su forma estilizada y proporciones reflejan la importancia simbólica del camélido andino en la economía y cosmovisión de los pueblos pretiwanakotas.","credit":"Andrea Lastra","licence":"CC0","licence_url":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph","original_dimensions":[2180,3887]}],"relationships":[{"target":"tiwanaku-pumapunku","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["ALL claims capped PROVISIONAL/DISPUTED: only dissertation abstracts were opened in this lane. Full-text source opening owed before any grade upgrade.","Dating staged -1800 to AD 400 uses the wider abstract variant; AD 200 end variant must display. No coordinates: complex-wide.","Search aliases: Wankarani, Iroco. Do not stage house counts, house paint colours, copper smelting or 'peaceful society' claims from search snippets - not in opened abstracts."],"dating_label":"1800 BC–AD 200 in one abstract, 1800 BC–AD 400 Formative span in another (staged end uses the wider variant)"},{"id":"thulamela","title":"Thulamela","collection":"civilisation","summary":"Late Iron Age stone-walled hill settlement between the Limpopo and Luvuvhu rivers in Kruger National Park, with gold items and gold-working evidence. Its 1990s research is incomplete and under-reported, so kingdom, royal-burial and ethnic attributions must be presented as contested interpretation, not settled fact.","modern_country":"South Africa","dating_start":1447,"dating_end":1643,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_staged_no_verified_coordinate_in_opened_sources","claims":[{"statement":"Thulamela sits on a sandstone hill between the Limpopo and Luvuvhu rivers in Kruger National Park; its original name is unknown.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://doi.org/10.1080/13505033.2026.2664111","pinpoint":"Forssman et al. 2026: location and unknown original name"}]},{"statement":"The settlement spans nine hectares, with expansive dry-packed stone walling in an unstructured semi-coursed style, imported monolithic stone pillars, middens, kraals and grain-storage platforms.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://doi.org/10.1080/13505033.2026.2664111","pinpoint":"Forssman et al. 2026 lines 123-129: nine hectares, walling, pillars, features"}]},{"statement":"Radiocarbon dates indicate a mid-second-millennium AD occupation, AD 1447-1643, post-dating Mapungubwe and Great Zimbabwe.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://doi.org/10.1080/13505033.2026.2664111","pinpoint":"Forssman et al. 2026 lines 138-140: AD 1447-1643 radiocarbon occupation"}]},{"statement":"Two pottery crucible fragments with slag and gold globules and three gold beads from a midden test trench were described as the first direct evidence of indigenous gold melting in South Africa.","grade":"PROVISIONAL","sources":[{"url":"https://doaj.org/article/a1d29aa16f22476d87485e87fe7c1ea8","pinpoint":"DOAJ abstract of preliminary Thula Mela report: crucibles, gold beads (abstract-only, capped)"}]},{"statement":"Gold items were found alongside burials described as royal, but Forssman et al. warn that 1990s research is incomplete and under-reported and that king/queen/court framing is assumed or borrowed from Mapungubwe and Great Zimbabwe rather than demonstrated.","grade":"DISPUTED","sources":[{"url":"https://doi.org/10.1080/13505033.2026.2664111","pinpoint":"Forssman et al. 2026: gold burials and critique of royal framing"}]},{"statement":"There is no definitive evidence linking a contemporary group to Thulamela and no oral history or traditional name from claimant groups, according to Forssman et al.; ethnic attribution is therefore contested.","grade":"DISPUTED","sources":[{"url":"https://doi.org/10.1080/13505033.2026.2664111","pinpoint":"Forssman et al. 2026: no definitive group link or oral history"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Baobabs_%40_Thulamela_Ruins_near_Pafuri_%281648014026%29.jpg/1280px-Baobabs_%40_Thulamela_Ruins_near_Pafuri_%281648014026%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Baobabs_@_Thulamela_Ruins_near_Pafuri_(1648014026).jpg","caption":"Baobabs @ Thulamela Ruins near Pafuri","credit":"Michael (Fihliwe) Denne","licence":"CC BY-SA 2.0","licence_url":"https://creativecommons.org/licenses/by-sa/2.0","kind":"photograph/artefact","original_dimensions":[2592,1944]}],"relationships":[{"target":"mapungubwe","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"great-zimbabwe","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["No coordinates staged: no verified coordinate in opened sources; integrator must source one exactly or leave unpinned. Search aliases: Thula Mela.","Display must lead with the evidence limits: incomplete/under-reported 1990s research, assumed Zimbabwe-Pattern overlay, contested royal and ethnic attributions. Do not present 'kingdom', 'king' or 'queen' as established.","Forssman et al. is dated 2026 in the journal record opened; integrator to confirm citation year at ingest."],"dating_label":"AD 1447–1643 radiocarbon occupation range (1990s research incomplete/under-reported)"},{"id":"jiroft-konar-sandal","title":"Jiroft / Konar Sandal (Halil Rud)","collection":"civilisation","summary":"Bronze Age settlement network in the Halil Rud basin of south-eastern Iran, pivoted on Konar Sandal South and North, brought to wide attention by massive looting in 2000. Distinctive chlorite/steatite vessels, monumental architecture and unprovenanced objects make provenance limits central to any honest account.","modern_country":"Iran","dating_start":-2880,"dating_end":-2200,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_staged_no_verified_coordinate_in_opened_sources","claims":[{"statement":"Massive looting in 2000 drew attention to Bronze Age sites in the Jiroft/Halil Basin region.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.academia.edu/31594135/Excavations_at_Konar_Sandal_in_the_Region_of_Jiroft_in_the_Halil_Basin_First_Preliminary_Report","pinpoint":"Madjidzadeh & Pittman 2008 Iran 46: 2000 looting"}]},{"statement":"Five excavation seasons at Konar Sandal South and North exposed monumental citadel architecture and domestic and industrial lower-town architecture at Konar Sandal South.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.academia.edu/31594135/Excavations_at_Konar_Sandal_in_the_Region_of_Jiroft_in_the_Halil_Basin_First_Preliminary_Report","pinpoint":"Madjidzadeh & Pittman 2008: five seasons, citadel and lower town"}]},{"statement":"Radiocarbon, sculpture, glyptic art and ceramics indicate a Bronze Age date ranging 2880-2200 BC for Konar Sandal.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.academia.edu/31594135/Excavations_at_Konar_Sandal_in_the_Region_of_Jiroft_in_the_Halil_Basin_First_Preliminary_Report","pinpoint":"Madjidzadeh & Pittman 2008: 2880-2200 BC dating"}]},{"statement":"The distinctive looted objects are soft green/grey chlorite or steatite vessels with figural, vegetal and architectural designs, often inlaid; thousands were confiscated and are held in museums in Jiroft, Kerman, Yazd and Tehran.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.academia.edu/31594135/Excavations_at_Konar_Sandal_in_the_Region_of_Jiroft_in_the_Halil_Basin_First_Preliminary_Report","pinpoint":"Madjidzadeh & Pittman 2008: chlorite/steatite vessels and confiscations"}]},{"statement":"Some scholars argued some of the unprovenanced objects are fakes, while the excavators argued their antiquity and provenance were demonstrated; the Mahtoutabad cemetery was heavily damaged by looting and judged mainly second half of the third millennium BC by ceramic comparison.","grade":"DISPUTED","sources":[{"url":"https://www.academia.edu/31594135/Excavations_at_Konar_Sandal_in_the_Region_of_Jiroft_in_the_Halil_Basin_First_Preliminary_Report","pinpoint":"Madjidzadeh & Pittman 2008: fake/provenance debate; Mahtoutabad"}]},{"statement":"The Konar Sandal settlement network extends at least 12 by 7 km and is only partly explored; a third-millennium craft area at Hajjiabad-Varamin manufactured stone vessels in white alabaster, grey limestone and probably chlorite, with stone vessels in demand for long-distance trade and calcite beads probably local.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://orbi.uliege.be/bitstream/2268/334022/1/Preliminary%20Report%20on%20the%20Survey%20of%20Hajjiabad%20Varamin%20a%20Site%20of%20the%20Konar%20Sandal%20Settlement%20Network%20Jiroft%20Kerman%20Iran%201592.pdf","pinpoint":"Eskandari et al. 2023 Iran 61:2: network extent and Hajjiabad-Varamin craft area"}]},{"statement":"Building a reliable framework for a Halil Rud/Jiroft Bronze Age civilisation remains an enduring effort and the academic community was initially stunned and dubious; terracotta tablets with unknown 'writing' are mentioned but their status is not established.","grade":"DISPUTED","sources":[{"url":"https://orbi.uliege.be/bitstream/2268/334022/1/Preliminary%20Report%20on%20the%20Survey%20of%20Hajjiabad%20Varamin%20a%20Site%20of%20the%20Konar%20Sandal%20Settlement%20Network%20Jiroft%20Kerman%20Iran%201592.pdf","pinpoint":"Eskandari et al. 2023: framework effort, scholarly dubiety, unknown 'writing' tablets"}]}],"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/c/cc/Chlorite_object_Jiroft%2C_Kerman_ca._2500_BCE%2C_Bronze_Age_I%2C_National_Museum_of_Iran.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Chlorite_object_Jiroft,_Kerman_ca._2500_BCE,_Bronze_Age_I,_National_Museum_of_Iran.jpg","caption":"Chlorite object Jiroft, Kerman ca. 2500 BCE, Bronze Age I, National Museum of Iran","credit":"Nationalmuseumofiran","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[560,422]}],"relationships":[{"target":"shahr-i-sokhta","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"mundigak-helmand","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["No coordinates staged: network-wide record, no verified coordinate in opened sources. Search aliases: Jiroft, Halil Rud, Halilrud, Konar Sandal, Mahtoutabad, Hajjiabad-Varamin.","Do NOT stage Aratta or Marhashi identification, 'earliest writing', a proven distinct civilisation, or unprovenanced-object counts as fact - disputed and not established by opened passages. Looting/provenance limits must display prominently.","Eskandari et al. URL is percent-encoded as shipped (0 literal spaces); no further link repair needed."],"dating_label":"2880–2200 BC Bronze Age range for Konar Sandal (radiocarbon, sculpture, glyptic art and ceramics)"},{"id":"mureybet","title":"Mureybet (Tell Mureybit)","collection":"civilisation","summary":"Tell on the north Syrian Euphrates with Natufian, Khiamian, Mureybetian (PPNA) and early/middle PPNB phases, key to debates over early sedentary communities before regular agriculture. Its chronology is laboratory-dependent and the Khiamian entity itself is disputed.","modern_country":"Syria","dating_start":-10150,"dating_end":-7950,"latitude":null,"longitude":null,"coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","coordinate_precision":"none_staged_no_verified_coordinate_in_opened_sources","claims":[{"statement":"Tell Mureybit on the north Syrian Euphrates was excavated by van Loon in 1964-1965 and by Cauvin in 1971-1974; the mound is 6 m high and 75 m in diameter on a platform, with only its top emerging above the Tabqa Dam reservoir/Lake Assad.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://ugp.rug.nl/Palaeohistoria/article/download/24856/22304/28993","pinpoint":"van Zeist & Bakker-Heeres, Palaeohistoria: excavation history, mound dimensions, reservoir"}]},{"statement":"Calibrated phase ranges in the PPND synthesis are: late Natufian/Khiamian Phase I/II about 10150-9250 / 9760-9280 BC, Mureybetian Phase IIIA 9350-8600 and IIIB 9150-8500 BC, and early/middle PPNB Phase IVA/IVB about 8750-7950 BC.","grade":"PROVISIONAL","sources":[{"url":"https://www.exoriente.org/associated_projects/ppnd_site.php?s=44","pinpoint":"PPND Mureybet site page lines 77-79: calibrated phase ranges (synthesis page, capped)"}]},{"statement":"Mureybet is the key site for interpretation and definition of the Khiamian on the middle Euphrates, but the Khiamian is an ill-defined entity whose reality is still uncertain, with views ranging from a real phase to a mixture of late Natufian and PPNA layers.","grade":"DISPUTED","sources":[{"url":"https://www.exoriente.org/associated_projects/ppnd_site.php?s=44","pinpoint":"PPND lines 4-16: key Khiamian site; entity disputed"}]},{"statement":"There are no building structures, only clay floors, in the lower Natufian layers (Niveau IA); a building structure, Maison 37, appears in Phase IB alongside Khiamian points, and round and rectilinear house foundations occur in the sequence.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.exoriente.org/associated_projects/ppnd_site.php?s=44","pinpoint":"PPND lines 22-27: IA floors, Maison 37"},{"url":"https://ugp.rug.nl/Palaeohistoria/article/download/24856/22304/28993","pinpoint":"van Zeist & Bakker-Heeres: round and rectilinear foundations"}]},{"statement":"Wild einkorn grains occur in all levels and are numerous in Phase III, wild barley is well represented, faunal remains are all wild, and the plant remains give no conclusive evidence for cultivation or proto-agriculture.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://ugp.rug.nl/Palaeohistoria/article/download/24856/22304/28993","pinpoint":"van Zeist & Bakker-Heeres: wild cereals, wild fauna, no conclusive cultivation"}]},{"statement":"Communal buildings at Jerf el Ahmar and Mureybet are cited in debate over domestic versus special-purpose architecture in the PPNA, the earliest Neolithic in Southwest Asia at about 11,600-10,200 years ago; Finlayson et al. question a simple domestic/special dichotomy.","grade":"PROVISIONAL","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3100919/","pinpoint":"Finlayson et al. 2011 PNAS/PMC: PPNA framing and communal-building debate"}]},{"statement":"Mureybet radiocarbon results differ by laboratory: Lyon conventional dates are generally younger, Louvain dates older, and Evin and Stordeur discarded some dates, so phase boundaries are laboratory-dependent and latest Natufian and Khiamian are not yet chronologically distinguishable.","grade":"DISPUTED","sources":[{"url":"https://www.exoriente.org/associated_projects/ppnd_site.php?s=44","pinpoint":"PPND lines 57-79 and 139-150: inter-laboratory differences and indistinguishability"}]}],"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/3/33/Mureybet-275ecd52-2d48-4391-b72a-7bfdb6e1167-resize-750.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Mureybet-275ecd52-2d48-4391-b72a-7bfdb6e1167-resize-750.jpg","caption":"Mureybet","credit":"Ebwf","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[750,490]}],"relationships":[{"target":"hallan-cemi","type":"contemporary_with","grade":"PROVISIONAL"},{"target":"gobekli-tepe","type":"contemporary_with","grade":"PROVISIONAL"}],"notes":["Dating staged -10150 to -7950 follows the PPND calibrated phase synthesis; display must show per-phase ranges and laboratory dependence. Do NOT display the older conventional radiocarbon span 8500-6900 BC from van Zeist & Bakker-Heeres as calibrated calendar dates.","No coordinates staged: no verified coordinate in opened sources. Search aliases: Tell Mureybit, Mureybetian, Khiamian.","Do not stage domesticated cereals, regular agriculture, or a settled Khiamian culture as fact."],"dating_label":"calibrated phase composite c.10150–7950 BC (per-phase ranges differ; phase boundaries laboratory-dependent)"},{"id":"bianfu-cave-denisovans","title":"Bianfu Cave Denisovans","collection":"humans","summary":"More than 60,000 bone fragments from Bianfu Cave in Southwest China were screened; proteomic analysis identified Denisovan remains — two parietal fragments, one proximal radial fragment and two teeth — from layers dated about 167,000–134,000 years ago.","modern_country":"China","dating_start":-165050,"dating_end":-132050,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Of over 60,000 screened bone fragments, 76 were selected for ZooMS and 17 for proteomic sequencing; three hominin fossils (two parietal fragments and one proximal radial fragment) came from layers dated about 167–134 thousand years ago, and proteomic analysis confirmed these plus two hominin teeth as Denisovan. The authors describe these as the most abundant Denisovan remains outside Denisova Cave and the first direct information on Denisovan radial morphology.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/42717084/","pinpoint":"Rao et al., Nature 659:705-711, DOI 10.1038/s41586-026-10976-9, journal abstract opened in full"}]},{"statement":"Sex, specimen identifiers, layer-by-layer ages and protein variants are not stated in the opened abstract; continuous occupation is not claimed.","grade":"UNKNOWN","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/42717084/","pinpoint":"Abstract limits recorded; full text not opened in the staging lane"}]}],"media":[],"relationships":[{"target":"denisova-cave-denisovans","type":"related_to","grade":"PROVISIONAL"},{"target":"baishiya-karst-cave-xiahe-mandible","type":"related_to","grade":"PROVISIONAL"},{"target":"penghu-1-mandible","type":"related_to","grade":"PROVISIONAL"}],"notes":["September/November 2026 paper, new to the Atlas — not a December discovery.","No photograph: no exact lawful image verified — honest plate. No coordinates recorded — never guessed."],"dating_label":"layers dated about 167–134 thousand years ago (layer age, not a Denisovan occupation span)"},{"id":"salzgitter-lebenstedt-ochre-lissoirs","title":"Salzgitter-Lebenstedt Neanderthal ochre hide-working","collection":"discovery","summary":"Three horse-rib bone tools (lissoirs) from Salzgitter-Lebenstedt in northern Germany, at least 51,000 years old, bear reddish mineral residues concentrated on their working surfaces — evidence the team presents as Neanderthals processing animal hides with red ochre.","modern_country":"Germany","dating_start":null,"dating_end":null,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Three horse-rib lissoirs recovered in 1952 with hundreds of flint artefacts and remains of at least 86 butchered reindeer are at least 51,000 years old; all three bear reddish mineral residues concentrated on working surfaces and lodged in cracks and internal bone structure, with iron-rich material detected by SEM and energy-dispersive X-ray spectroscopy on one tool. The team claims the first direct archaeological evidence linking ochre use by Neanderthals to a specific activity.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://press.uni-mainz.de/caught-red-handed-neanderthals-processed-animal-hides-with-red-ochre-at-least-51000-years-ago/","pinpoint":"JGU Mainz / MONREPOS release opened in full, 9 Dec 2026"}]},{"statement":"Horse ribs may have been preferred for strength and elasticity, and the reindeer assemblage may reflect autumn pelt acquisition.","grade":"PROVISIONAL","sources":[{"url":"https://press.uni-mainz.de/caught-red-handed-neanderthals-processed-animal-hides-with-red-ochre-at-least-51000-years-ago/","pinpoint":"Interpretations flagged as suggestions in the release"}]},{"statement":"Why ochre was applied — colour, preservation or protection — and any symbolic significance cannot be determined from these findings.","grade":"UNKNOWN","sources":[{"url":"https://press.uni-mainz.de/caught-red-handed-neanderthals-processed-animal-hides-with-red-ochre-at-least-51000-years-ago/","pinpoint":"Explicit limit in the opened release"}]}],"media":[],"relationships":[{"target":"homo-neanderthalensis","type":"related_to","grade":"PROVISIONAL"}],"notes":["Dating shown is the minimum age, at least 51,000 years.","No photograph: no exact lawful image verified — honest plate. No coordinates recorded — never guessed."],"dating_label":"at least 51,000 years ago (minimum age only; span kept null)"},{"id":"dhofar-nubian-levallois-stalled-expansion","title":"Dhofar Nubian Levallois — a stalled expansion out of Africa","collection":"humans","summary":"Three stratified Nubian Levallois sites on the Nejd Plateau in Dhofar, southern Oman, dated by eight OSL ages to about 107,000–95,000 years ago, record a discrete expansion out of Africa that disappeared with aridification.","modern_country":"Oman","dating_start":-107250,"dating_end":-93150,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Aybut Hills 5, Aybut Hills 6 and Upper Amut 6 yielded 578 lithic artefacts of local chert with workshop character; eight single-grain quartz OSL ages cluster 107–95 thousand years ago and a Bayesian model gives 109.2–95.1 thousand years (95.4% credible interval).","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://doi.org/10.1126/science.aeg9511","pinpoint":"Rose et al., Science 394:1357-1362, opened in full incl. chronology table"}]},{"statement":"The authors interpret Nubian technology in Dhofar as a discrete, demographically fragile population dispersal from the Nile Valley; diffusion or convergence alternatives are named in the paper, and no hominin fossils are asserted.","grade":"PROVISIONAL","sources":[{"url":"https://doi.org/10.1126/science.aeg9511","pinpoint":"Interpretation section of the opened article"}]},{"statement":"Population size, the route taken and the group's fate beyond its disappearance are not known.","grade":"UNKNOWN","sources":[{"url":"https://doi.org/10.1126/science.aeg9511","pinpoint":"Limits stated in the opened article"}]}],"media":[],"relationships":[],"notes":["No photograph: no exact lawful image verified — honest plate. No coordinates recorded — never guessed."],"dating_label":"Bayesian model 109.2–95.1 thousand years ago, 95.4% credible interval (eight OSL ages cluster 107–95 ka)"},{"id":"lynsted-anglo-saxon-die-stamp","title":"Lynsted Anglo-Saxon die stamp","collection":"discovery","summary":"A small copper-alloy die stamp found near Lynsted in Kent, dated late 6th to early 7th century, closely comparable to panels on the Sutton Hoo helmet and described as the only confirmed example of its kind found in Britain.","modern_country":"United Kingdom","dating_start":570,"dating_end":630,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The die stamp was found near Lynsted, Kent, by metal detectorist Stephen Newbury, is dated late 6th/early 7th century, is closely comparable in size and design to Sutton Hoo helmet panels, is the only confirmed example of its kind found in Britain, was declared Treasure, and is recorded as Portable Antiquities Scheme KENT-23D64B.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://news.kent.gov.uk/articles/kent-find-suggests-sutton-hoo-type-helmets-could-have-been-made-in-england","pinpoint":"Kent County Council primary opened in full, quoting British Museum PAS"}]},{"statement":"Helmets like Sutton Hoo could have been made in Kent rather than imported from Scandinavia; the die itself may still be an import. This does not show the Sutton Hoo helmet was made in Kent or that this die made its panels.","grade":"PROVISIONAL","sources":[{"url":"https://news.kent.gov.uk/articles/kent-find-suggests-sutton-hoo-type-helmets-could-have-been-made-in-england","pinpoint":"Richardson 'could' inference in the opened primary"}]},{"statement":"Dimensions, weight, design detail, find year and acquisition outcome are not stated in the opened primary.","grade":"UNKNOWN","sources":[{"url":"https://news.kent.gov.uk/articles/kent-find-suggests-sutton-hoo-type-helmets-could-have-been-made-in-england","pinpoint":"PAS record itself not opened in the staging lane"}]}],"media":[],"relationships":[{"target":"sutton-hoo-ship-burial","type":"related_to","grade":"PROVISIONAL"}],"notes":["Dating shown approximates late 6th to early 7th century.","No photograph: no exact lawful image verified — honest plate. No coordinates recorded — never guessed."],"dating_label":"late 6th to early 7th century CE, staged c.570–630 (approximate)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Tarasov et al. 2022, Quaternary International full text: Tashtyk date and region","url":"https://curis.ku.dk/ws/files/310146956/1_s2.0_S1040618221005747_main.pdf"}],"statement":"The Tashtyk culture flourished in the Minusinsk Basin/upper Yenisei during the 1st-7th centuries CE."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Tarasov et al. 2022: Grave 4 modelled date c.250-300 CE","url":"https://curis.ku.dk/ws/files/310146956/1_s2.0_S1040618221005747_main.pdf"},{"pinpoint":"British Museum repository record: 15 new dates, Oglakhty I graves 1-2, mid-2nd to mid-4th centuries AD","url":"https://britishmuseum.iro.bl.uk/entities/publication/cec2cc90-2f92-467e-975e-91fb6e0261ce"}],"statement":"Radiocarbon modelling narrowed Oglakhty Grave 4 to about 250-300 CE, and 15 new radiocarbon dates from Oglakhty I graves 1-2 place them between the mid-2nd and mid-4th centuries AD."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Tarasov et al. 2022: Oglakhty grave count and early phase","url":"https://curis.ku.dk/ws/files/310146956/1_s2.0_S1040618221005747_main.pdf"}],"statement":"The Oglakhty burial ground has more than 300 graves; its early Tashtyk phase is assigned to about the 1st-4th century CE."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Tarasov et al. 2022: Grave 4 contents and two burial rites","url":"https://curis.ku.dk/ws/files/310146956/1_s2.0_S1040618221005747_main.pdf"}],"statement":"Oglakhty Grave 4's log chamber held four adults and one child under two rites: mummified bodies with trepanned skulls and painted plaster masks, and cremated adults whose ashes were placed in leather bags inside life-size grass-filled leather mannequins."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Tarasov et al. 2022: Tashtyk subsistence and livestock","url":"https://curis.ku.dk/ws/files/310146956/1_s2.0_S1040618221005747_main.pdf"}],"statement":"Subsistence was mainly animal husbandry, supplemented by hunting-gathering and small-scale agriculture; sheep were important, with goats, cattle and horses also bred."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Tarasov et al. 2022: jin silks and proposed connection routes (interpretive, capped)","url":"https://curis.ku.dk/ws/files/310146956/1_s2.0_S1040618221005747_main.pdf"}],"statement":"Polychrome jin silks in Grave 4 suggest connections with silk-producing centres in eastern China, possibly via Tarim/Turfan oases or the Mongolian steppes; the route is an interpretation, not a demonstrated itinerary."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":700,"dating_start":1,"id":"tashtyk-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Tashtyk_culture_funeral_masks.jpg/1280px-Tashtyk_culture_funeral_masks.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Tashtyk_culture_funeral_masks.jpg","caption":"Saint Ptetersburg 2013: Interesting tidbits in the Hermitage Museum. Culture of Taštyk (I - V century AD.): has elements of great interest especially in the funerary practices. The deceased were subjected to two different types of treatment, depending on the sex and age: burial after partial mummification (women and adolescents) or incineration (me","credit":"dibattista","licence":"CC BY-SA 2.0","licence_url":"https://creativecommons.org/licenses/by-sa/2.0","kind":"photograph/artefact","original_dimensions":[4384,2990]}],"modern_country":"Russia","notes":["Search aliases: Tashtyk, Oglakhty, Minusinsk Basin Iron Age.","Do not stage a single ethnic identity or a settled silk-route mechanism; the silk connection is route-interpretive.","No coordinates: culture-wide record, no borrowed Oglakhty pin.",""],"relationships":[{"grade":"PROVISIONAL","target":"tagar-culture","type":"preceded_by","type_note":"preceded_by: earlier Minusinsk Basin Iron Age horizon; no direct-descent claim staged"},{"grade":"PROVISIONAL","target":"karasuk-culture","type":"preceded_by","type_note":"preceded_by: earlier south Siberian Bronze Age horizon in the same broad region"}],"summary":"Iron Age archaeological culture of the Minusinsk Basin and upper Yenisei, flourishing in the 1st-7th centuries CE after the Tagar horizon. Oglakhty burials combine mummified bodies with painted plaster masks and cremated remains placed in life-size leather effigies; silk finds point to long-distance connections whose route remains interpretive.","title":"Tashtyk culture","dating_label":"1st–7th centuries CE"},{"claims":[{"grade":"DISPUTED","sources":[{"pinpoint":"Masson, Encyclopaedia Iranica 'Archaeology v. Pre-Islamic Central Asia': Kelteminar base sites 6000-4000 BC","url":"https://www.iranicaonline.org/articles/archaeology-v/?generate_pdf=1"},{"pinpoint":"EBSCO Research Starter: Kelteminar 5000-3000 BCE (synthesis page, capped)","url":"https://www.ebsco.com/research-starters/anthropology/kelteminar-culture/"}],"statement":"Chronology is source-dependent: Encyclopaedia Iranica dates Kelteminar base sites 6000-4000 BC, while the EBSCO Research Starter gives 5000-3000 BCE; the staged span is a composite of the two opened schemes, not a settled range."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Iranica: Khwarezm and lower Zeravshan distribution","url":"https://www.iranicaonline.org/articles/archaeology-v/?generate_pdf=1"},{"pinpoint":"EBSCO: south of Aral Sea, Akcha Darya delta","url":"https://www.ebsco.com/research-starters/anthropology/kelteminar-culture/"}],"statement":"Kelteminar sites lie in Khwarezm and the lower Zeravshan, south of the Aral Sea in the Akcha Darya delta zone."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Iranica: huts, ceramics and flint industry","url":"https://www.iranicaonline.org/articles/archaeology-v/?generate_pdf=1"}],"statement":"Characteristic features include large semi-mud huts (poluzemlyanka), large crude round- or sharp-angle-based ceramics with scratched/carved designs, and a lamellate flint industry with infrequent trapezoid microliths."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Iranica: hunting/fishing contrast with Jeitun; persistence into Eneolithic","url":"https://www.iranicaonline.org/articles/archaeology-v/?generate_pdf=1"}],"statement":"Iranica contrasts Kelteminar hunting/fishing with southern Turkmenistan's Jeitun settled herders/farmers and says Kelteminar retained its traditional culture into the Eneolithic."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"EBSCO Research Starter: subsistence, homes, village size (synthesis page, capped)","url":"https://www.ebsco.com/research-starters/anthropology/kelteminar-culture/"}],"statement":"The EBSCO summary describes fishing, hunting and gathering with no domesticated animals or farming, oval often-seasonal frame homes, and villages of about 100-120 residents."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"EBSCO: Tolstov 1939, name origin, contacts (synthesis page, capped)","url":"https://www.ebsco.com/research-starters/anthropology/kelteminar-culture/"}],"statement":"The culture was discovered in 1939 by S. P. Tolstov and named after an abandoned canal; reported contacts include Jeitun/Anau and northern Ural/lower Ob communities."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":-3000,"dating_start":-6000,"id":"kelteminar-culture","latitude":null,"longitude":null,"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/8/82/Kelteminar_culture.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:Kelteminar_culture.jpg","caption":"Map of the Kelteminar culture, based on a map printed at page 326 in Encyclopedia of Indo-European Culture, which was edited by J. P. Mallory and Douglas Q. Adams, and published by Taylor & Francis in 1997.","credit":"Krakkos","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"map/figure","original_dimensions":[599,545]}],"modern_country":"Uzbekistan / Turkmenistan","notes":["Search aliases: Kelteminar, Kaltaminor, Kel'teminar, Akcha Darya Neolithic.","No relationship target staged: no verified Jeitun/Anau standalone record was confirmed in the 2084 base, and a later BMAC link would be dishonest.","Do not stage Finno-Ugric identity or Pit-Comb derivation as fact; those were search-result material only, not in the opened sources.","No coordinates: culture-wide record, no borrowed site pin.",""],"relationships":[],"summary":"Central Asian Neolithic hunter-fisher complex south of the Aral Sea and in the lower Zeravshan, with large semi-subterranean huts, crude scratched/carved ceramics and a lamellate flint industry. Published date ranges differ by source and must not be flattened.","title":"Kelteminar culture","dating_label":"c.6000–3000 BC (composite of source-dependent schemes)"},{"claims":[{"grade":"PROVISIONAL","sources":[{"pinpoint":"Cambridge Core extract, Iraq journal: mid-6th-millennium tradition and experimental irrigation (extract-only, capped)","url":"https://www.cambridge.org/core/journals/iraq/article/abs/sequence-of-samarran-flint-and-obsidian-tools-from-choga-mami/E84886B7E068BC14B146861A8A123CAA"}],"statement":"By the middle of the 6th millennium BC a distinct central Iraqi tradition had an economy apparently based primarily on experimental irrigation agriculture."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"University of New Mexico teaching page: Samarran Culture 5500-4800 BC, alluvium fringes, simple irrigation (synthesis page, capped)","url":"https://www.unm.edu/~gbawden/328-neo3/328-neo3.htm"}],"statement":"A university teaching synthesis dates the Samarran Culture 5500-4800 BC, with settlement moving into the northern alluvium fringes where simple irrigation was needed; this staged span follows that opened scheme and is not presented as a modern calibrated consensus."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Cambridge extract: painted pottery sites and buttressed mud-brick villages (extract-only, capped)","url":"https://www.cambridge.org/core/journals/iraq/article/abs/sequence-of-samarran-flint-and-obsidian-tools-from-choga-mami/E84886B7E068BC14B146861A8A123CAA"}],"statement":"Distinctive Samarran painted pottery is documented at Tell es-Sawwan, Choga Mami and Baghouz, within mud-brick villages, some large and complex with buttressed walls."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"UNM teaching page: buttressed walls, indirect entrances and interpretive readings (capped)","url":"https://www.unm.edu/~gbawden/328-neo3/328-neo3.htm"}],"statement":"Both Tell es-Sawwan and Choga Mami had large buttressed walls with indirect entrances; readings of them as evidence for raiding, hierarchy, labour organisation or irrigation administration are interpretations."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"UNM teaching page: hunting decline, pottery distribution, trade materials (synthesis page, capped)","url":"https://www.unm.edu/~gbawden/328-neo3/328-neo3.htm"}],"statement":"Hunting lessened at Tell es-Sawwan and Choga Mami, Samarran pottery distribution covered northern Iraq north of Baghdad, and materials in circulation included turquoise, carnelian and obsidian, with alabaster and copper used."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Cambridge extract: explicit statement that origin/development are little known (extract-only, capped)","url":"https://www.cambridge.org/core/journals/iraq/article/abs/sequence-of-samarran-flint-and-obsidian-tools-from-choga-mami/E84886B7E068BC14B146861A8A123CAA"}],"statement":"Little is known of Samarran origin and of its temporal and spatial development in central and southern Iraq."},{"statement":"Chronology is scheme-dependent: the staged 5500–4800 BC span follows an older teaching scheme, while calibrated schemes place the Samarra period at c.6200–5700 BC (Tell es-Sawwan principal occupation), preceded by Hassuna at c.6500–6000 BC in the same account.","grade":"DISPUTED","sources":[{"url":"https://whc.unesco.org/document/116562","pinpoint":"UNESCO/ICOMOS mission report, Tell es-Sawwan: Samarra 6200–5700 BC, preceding Hassuna 6500–6000 BC — opened in full by v337 lane1"}]}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":-5700,"dating_start":-6200,"id":"samarra-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Samarra_pottery_-_Oriental_Institute_Museum%2C_University_of_Chicago_-_DSC06931.JPG/1280px-Samarra_pottery_-_Oriental_Institute_Museum%2C_University_of_Chicago_-_DSC06931.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Samarra_pottery_-_Oriental_Institute_Museum,_University_of_Chicago_-_DSC06931.JPG","caption":"Exhibit in the Oriental Institute Museum, University of Chicago, Chicago, Illinois, USA. This work is old enough so that it is in the public domain. Photography was permitted in the museum without restriction.","credit":"Daderot","licence":"CC0","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph/artefact","original_dimensions":[3520,2296]}],"modern_country":"Iraq / Syria","notes":["Search aliases: Samarra, Samarran, Tell es-Sawwan, Choga Mami, Baghouz.","Chronology caution: the staged 5500-4800 BC span is the opened UNM teaching scheme. A c.6200-5700 BCE range seen in search/encyclopaedia material was NOT staged because no opened scholarly source in this lane gave it; display copy must not present either as settled.","Do not overstate social hierarchy or 'first irrigation' claims.","No coordinates: culture-wide record, no borrowed Tell es-Sawwan pin.",""],"relationships":[{"grade":"PROVISIONAL","target":"hassuna-culture","type":"preceded_by","type_note":"preceded_by/overlapping: earlier northern Mesopotamian Neolithic tradition in the same sequence; overlap, not clean succession"},{"grade":"PROVISIONAL","target":"domuztepe-halaf","type":"contemporary_with","type_note":"contemporary_with: Halaf-period site record used as the verified Halaf anchor in the base; no standalone Halaf culture record was confirmed"}],"summary":"Late Neolithic central/northern Mesopotamian tradition between Hassuna, Halaf and Ubaid, known for Samarran painted pottery at Tell es-Sawwan, Choga Mami and Baghouz, mud-brick villages with buttressed walls, and an economy apparently based primarily on experimental irrigation agriculture. Origin and development remain little known.","title":"Samarra culture","dating_label":"c.6200–5700 BC calibrated Samarra period at Tell es-Sawwan (older teaching scheme 5500–4800 BC superseded in this span)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Remote Sensing 2022 Velm enclosure paper: enclosure date range and radiocarbon frame","url":"https://www.mdpi.com/2072-4292/14/11/2657"}],"statement":"Circular enclosures (Kreisgrabenanlagen) are among Central Europe's oldest known monumental sites, dated roughly 4850-4600/4500 BC, with a radiocarbon frame of 4850/4800-4650/4550 BC."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Remote Sensing 2022: monument count, distribution and typical form","url":"https://www.mdpi.com/2072-4292/14/11/2657"}],"statement":"More than 180 such monuments spread from Hungary through Austria, Slovakia, the Czech Republic, Germany and Poland, typically with up to five concentric V-section ditches 45-180 m in diameter, internal palisades and at least two opposed entrances."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Remote Sensing 2022: Velm Lengyel attribution, triple enclosure, 114 m diameter","url":"https://www.mdpi.com/2072-4292/14/11/2657"}],"statement":"Velm in Lower Austria is a confirmed Middle Neolithic Lengyel cultural complex site with a triple enclosure of maximum diameter 114 m, three palisade rings and adjacent dwellings."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Pasztor, Barna & Zotti 2014 handbook chapter: distribution and formative-phase radiocarbon dating","url":"https://www.academia.edu/3992622/P%C3%A1sztor_E_and_P_Barna_J_and_Zotti_G_2014_Neolithic_Circular_Ditch_Systems_Rondels_in_Central_Europe"}],"statement":"Lengyel distribution covers the Transdanubian Carpathian Basin, southwestern Slovakia and eastern Austria; its formative phase beginning is dated by seven radiocarbon dates from the Esztergalyhorvati common grave to 4940-4720 BC at 95.4% probability."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Banffy et al. 2017, Cardiff ORCA author version: modelled Alsónyék Lengyel start/end and span","url":"https://orca.cardiff.ac.uk/id/eprint/91267/"}],"statement":"At Alsónyék in southwest Hungary the Lengyel settlement was established in 4840-4740 cal BC (95% probability) and ended in 4500-4195 cal BC (95% probability), an occupation of 295-605 years; this is a site sequence, not a whole-culture span."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Pasztor et al. 2014: function hypotheses and orientation caveats (interpretive, capped)","url":"https://www.academia.edu/3992622/P%C3%A1sztor_E_and_P_Barna_J_and_Zotti_G_2014_Neolithic_Circular_Ditch_Systems_Rondels_in_Central_Europe"},{"pinpoint":"Remote Sensing 2022: enclosure function discussion","url":"https://www.mdpi.com/2072-4292/14/11/2657"}],"statement":"Rondel function remains unresolved: ritual/festive use, astronomical or calendrical orientation and social legitimation are hypotheses, and slope orientation complicates solar-alignment claims."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":-4195,"dating_start":-4940,"id":"lengyel-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Lengyel_culture_pedestalled_bowl_with_perforated_bottom.png/1280px-Lengyel_culture_pedestalled_bowl_with_perforated_bottom.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Lengyel_culture_pedestalled_bowl_with_perforated_bottom.png","caption":"Budapest, Dobogókő street. Lengyel culture pedestalled bowl with perforated bottom","credit":"Budapest History Museum, Inv. n. GY/2849/23/1. \n\nPhoto N. Szilágyi","licence":"CC BY 4.0","licence_url":"https://creativecommons.org/licenses/by/4.0","kind":"photograph/artefact","original_dimensions":[1465,1125]}],"modern_country":"Hungary / Slovakia / Austria","notes":["Search aliases: Lengyel, rondel, Kreisgrabenanlage, circular ditch enclosure, Velm, Alsónyék.","Dating staged (-4940 to -4195) is the formative/rondel horizon plus the Alsónyék site end documented in opened sources. A whole-culture c.5000-4000 BC span seen in search material was NOT staged; later Lengyel phases are not dated in this lane.","No coordinates: culture-wide record, no borrowed Velm or Alsónyék pin.",""],"relationships":[{"grade":"PROVISIONAL","target":"linearbandkeramik-lbk-first-farmers","type":"preceded_by","type_note":"preceded_by: earlier Danubian farming horizon in the same broad region; no direct-descent claim staged"},{"grade":"PROVISIONAL","target":"michelsberg-culture","type":"contemporary_with","type_note":"contemporary_with: later/neighbouring west-central European Neolithic enclosure culture; no direct descent claim staged"}],"summary":"Late Neolithic culture of the Carpathian Basin and Middle Danube, known for circular ditch enclosures (rondels/Kreisgrabenanlagen) among Central Europe's oldest known monumental sites. The staged dating covers the formative and rondel horizon documented in the opened sources, not a proven whole-culture terminal date.","title":"Lengyel culture","dating_label":"formative horizon to Alsónyék site end, c.4940–4195 cal BC (not whole-culture span)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Saag et al. 2021, Science Advances full text via UCL: easternmost Corded Ware, individual dates 2900-2050 cal BCE","url":"https://discovery.ucl.ac.uk/id/eprint/10146587/1/Genetic%20ancestry%20changes%20in%20Stone%20to%20Bronze%20Age%20transition%20in%20the%20East%20European%20plain.pdf"}],"statement":"Fatyanovo is the easternmost Corded Ware extension, spread over a large area in European Russia; dated individuals in Saag et al. fall in 2900-2050 cal BCE."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Saag et al. 2021: earlier published date range 2750-2500 (2300) cal BCE","url":"https://discovery.ucl.ac.uk/id/eprint/10146587/1/Genetic%20ancestry%20changes%20in%20Stone%20to%20Bronze%20Age%20transition%20in%20the%20East%20European%20plain.pdf"}],"statement":"Earlier published radiocarbon dates cited by Saag et al. placed Fatyanovo at 2750-2500 (2300) cal BCE, so the staged span is sample-dependent and chronology variants must be shown."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Saag et al. 2021: animal husbandry and probable crop cultivation","url":"https://discovery.ucl.ac.uk/id/eprint/10146587/1/Genetic%20ancestry%20changes%20in%20Stone%20to%20Bronze%20Age%20transition%20in%20the%20East%20European%20plain.pdf"}],"statement":"Fatyanovo introduced animal husbandry and probably crop cultivation into the forest belt; the 'probably' for crops must be retained."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Saag et al. 2021: Fatyanovo burial custom and grave goods","url":"https://discovery.ucl.ac.uk/id/eprint/10146587/1/Genetic%20ancestry%20changes%20in%20Stone%20to%20Bronze%20Age%20transition%20in%20the%20East%20European%20plain.pdf"}],"statement":"Burial custom used flat earth graves, less often barrows, mostly flexed on the side (men mostly right, women left), with shaft-hole stone axes, flint tools and ceramic vessels."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Krenke et al. 2013, Sprawozdania Archeologiczne full text: scarce settlements, open questions, Abashevo succession","url":"http://rcin.org.pl/iae/Content/54752/PDF/WA308_74904_P244_Corded-ware-Fatyanov_I.pdf"}],"statement":"Fatyanovo settlement evidence is scarce and its chronology, origins and economy remain incompletely understood; in the Moscow-region sequence it was succeeded by Abashevo."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Krenke et al. 2013: ZBS-4 AMS date and RANIS ceramics/fauna","url":"http://rcin.org.pl/iae/Content/54752/PDF/WA308_74904_P244_Corded-ware-Fatyanov_I.pdf"}],"statement":"An early Fatyanovo vessel at ZBS-4 has an AMS charcoal date of 4040±25 BP, calibrated 2630-2470 BC; developed Fatyanovo-Balanovo ceramics at RANIS occur with cow, horse and sheep/goat teeth."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":-2050,"dating_start":-2900,"id":"fatyanovo-balanovo-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Fatyanovo_burial_SPMZ.jpg/1280px-Fatyanovo_burial_SPMZ.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Fatyanovo_burial_SPMZ.jpg","caption":"Burial model of Fatyanovo culture. 2 mill. BC.\nBurial vessel. Axe-hammer.","credit":"Лапоть","licence":"CC0","licence_url":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph/artefact","original_dimensions":[2595,1705]}],"modern_country":"Russia","notes":["Search aliases: Fatyanovo, Balanovo, Fatyanovo-Balanovo, eastern Corded Ware.","Genetic similarity to other Corded Ware groups in Saag et al. is sample-bound ancestry evidence only; do not turn it into ethnic or language identity.","Balanovo copper-mining/metallurgical-phase specifics from search snippets were NOT staged; they were not in the opened sources used.","No coordinates: culture-wide record, no borrowed site pin.",""],"relationships":[{"grade":"PROVISIONAL","target":"yamnaya-steppe-migration-corded-ware","type":"related_to","type_note":"related_to: verified Corded Ware anchor record in the base; Fatyanovo staged as its easternmost extension per Saag et al., not as a proven direct migration line"}],"summary":"Easternmost Corded Ware extension across a large area of European Russia, introducing animal husbandry and probably crop cultivation into the forest belt. Settlement evidence is scarce and chronology, origins and economy remain incompletely understood.","title":"Fatyanovo-Balanovo culture","dating_label":"c.2900–2050 cal BCE (dated-individual sample span)"},{"claims":[{"grade":"DISPUTED","sources":[{"pinpoint":"Murphy & Khokhlov 2016 chapter table: Srubnaya 1900/1800-1300/1200 BC","url":"https://pureadmin.qub.ac.uk/ws/files/42562597/CHAPTER_8_Murphy_and_Khokhlov_pdf.pdf"},{"pinpoint":"Krzewinska et al. 2018 Science Advances supplement: Srubnaya 1800-1200 BCE","url":"https://www.science.org/action/downloadSupplement?doi=10.1126%2Fsciadv.aat4457&file=aat4457_sm.pdf"}],"statement":"Chronology variants must be shown: Murphy & Khokhlov tabulate Srubnaya at 1900/1800-1300/1200 BC, while the Krzewinska et al. supplement dates it 1800-1200 BCE; the staged span is the composite outer envelope."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Krzewinska et al. 2018 supplement: distribution and Andronovo contact zone","url":"https://www.science.org/action/downloadSupplement?doi=10.1126%2Fsciadv.aat4457&file=aat4457_sm.pdf"}],"statement":"Srubnaya belongs to the eastern Pontic-Caspian steppe/western steppe complex, with a Volga-Kama/southern Urals contact zone with Andronovo/Alakulskaya where some sites show mixed traits."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Murphy & Khokhlov 2016: settlement increase and more settled population c.1900-1700 BC","url":"https://pureadmin.qub.ac.uk/ws/files/42562597/CHAPTER_8_Murphy_and_Khokhlov_pdf.pdf"}],"statement":"The transition to Srubnaya brought a great increase in settlement sites and a generally more settled population at the beginning of the Srubnaya period, around 1900-1700 BC in the Volga region."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Murphy & Khokhlov 2016: timber-lined pit burials under kurgans, grave goods","url":"https://pureadmin.qub.ac.uk/ws/files/42562597/CHAPTER_8_Murphy_and_Khokhlov_pdf.pdf"}],"statement":"Srubnaya/Timber Grave burials were comparatively modest, in timber-lined pits beneath kurgans containing numerous individuals of all ages and both sexes, with grave goods generally domestic items or adornment."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Krzewinska et al. 2018 supplement: timber-framed burials, animal remains, timber frequency caveat","url":"https://www.science.org/action/downloadSupplement?doi=10.1126%2Fsciadv.aat4457&file=aat4457_sm.pdf"}],"statement":"Individual, often timber-framed burials were accompanied by animal remains, but timber construction is not as common as previously thought."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Krzewinska et al. 2018 supplement: predecessor sequence (interpretive, capped)","url":"https://www.science.org/action/downloadSupplement?doi=10.1126%2Fsciadv.aat4457&file=aat4457_sm.pdf"}],"statement":"Srubnaya succeeds earlier Catacomb, Poltavka, Sintashta and Potapovka cultures in the supplement's sequence, with Sintashta/Potapovka possibly direct predecessors of both Srubnaya and Andronovo; predecessor language is scholarly interpretation."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":-1200,"dating_start":-1900,"id":"srubnaya-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Reconstruction_of_a_young_woman_%2820-25%29%2C_from_the_Aksay_I_cemetery%2C_kurgan_9%2C_burial_6%2C_Late_Bronze_Age%2C_Srubnaya_culture.jpg/1280px-Reconstruction_of_a_young_woman_%2820-25%29%2C_from_the_Aksay_I_cemetery%2C_kurgan_9%2C_burial_6%2C_Late_Bronze_Age%2C_Srubnaya_culture.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Reconstruction_of_a_young_woman_(20-25),_from_the_Aksay_I_cemetery,_kurgan_9,_burial_6,_Late_Bronze_Age,_Srubnaya_culture.jpg","caption":"Reconstruction of a young woman (20-25), from the Aksay I cemetery, kurgan 9, burial 6, Late Bronze Age, Srubnaya culture","credit":"Maria Balabanova, Aleksey Ivanovitch Nechvaloda","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[1353,1827]}],"modern_country":"Russia / Ukraine","notes":["Search aliases: Srubnaya, Timber Grave, Zrubna, Srubna.","Do not stage Cimmerian descent, Indo-Iranian identity or origin direction as fact.","Catacomb culture is now a standalone overlay record (catacomb-culture) and links here as followed_by.","No coordinates: culture-wide record, no borrowed kurgan pin.",""],"relationships":[{"grade":"STRONGLY_SUPPORTED","target":"andronovo-culture","type":"contemporary_with","type_note":"contemporary_with: eastern steppe counterpart with a Volga-Kama/southern Urals contact zone and mixed-trait sites"}],"summary":"Late Bronze Age complex of the eastern Pontic-Caspian steppe and Volga region, counterpart and contact partner of Andronovo. Timber-lined pit burials beneath kurgans give it the Timber Grave name, though timber construction is less common than once thought.","title":"Srubnaya (Timber Grave) culture","dating_label":"c.1900–1200 BC (composite outer envelope)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Kim et al. 2015, Journal of Anthropological Archaeology: Chulmun c.8000-1500 BC","url":"https://www.academia.edu/15266506/Population_and_social_aggregation_in_the_Neolithic_Chulmun_villages_of_Korea"},{"pinpoint":"ScienceDirect abstract: Chulmun/Jeulmun 10,000-3,500 cal BP (abstract-only, capped for detail)","url":"https://www.sciencedirect.com/science/article/abs/pii/S1040618219308122"}],"statement":"Kim et al. treat Chulmun settlements over about 8000-1500 BC; an east-coast archaeobotany study gives the Korean Neolithic/Chulmun/Jeulmun as 10,000-3,500 cal BP, broadly the same envelope in different dating conventions."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Kim et al. 2015: sedentary hunter-gatherer-fishers, marine resources, storage, low-level cultivation","url":"https://www.academia.edu/15266506/Population_and_social_aggregation_in_the_Neolithic_Chulmun_villages_of_Korea"}],"statement":"Chulmun/Jeulmun people were sedentary hunter-gatherer-fishers with intensified marine-resource use, food storage and low-level plant cultivation."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Kim et al. 2015: settlement-number curve and small settlement size","url":"https://www.academia.edu/15266506/Population_and_social_aggregation_in_the_Neolithic_Chulmun_villages_of_Korea"}],"statement":"Settlement numbers increased dramatically in 4000-3000 BC then decreased in 3000-1500 BC; most settlements were small with only a few pit houses and large aggregation evidence is rare."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Kim et al. 2015: name origin, characteristic features, shell middens to period end","url":"https://www.academia.edu/15266506/Population_and_social_aggregation_in_the_Neolithic_Chulmun_villages_of_Korea"}],"statement":"The name derives from comb-patterned linear decoration on clay vessels; the culture is characterised by geometric pottery, shell middens, multi-house villages, hearths and storage pits, with coastal resources exploited until the period's end."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Kim et al. 2015: millet cultivation and limited assumed contribution (capped)","url":"https://www.academia.edu/15266506/Population_and_social_aggregation_in_the_Neolithic_Chulmun_villages_of_Korea"}],"statement":"Archaeobotanical research cited by Kim et al. found foxtail and broomcorn millet cultivation during Chulmun, but the cultigen contribution is widely assumed not to have been significant."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"ScienceDirect abstract: later appearance of Chulmun-type pottery, Jeju plain pottery 9,700 cal BP (abstract-only, capped)","url":"https://www.sciencedirect.com/science/article/abs/pii/S1040618219308122"}],"statement":"Actual Chulmun-type pottery appeared later than other vessel types, and isolated earlier plain pottery on Jeju is reported as early as 9,700 cal BP; that earliest date is not a settled culture-wide origin."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":-1500,"dating_start":-8000,"id":"jeulmun-pottery-period","latitude":null,"longitude":null,"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/5/59/KoreanEarthenwareJar4000BCEAmsa-DongNearSeoul.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled","file_page":"https://commons.wikimedia.org/wiki/File:KoreanEarthenwareJar4000BCEAmsa-DongNearSeoul.jpg","caption":"Korean earthenware vessel in the classic Jeulmun comb-pattern style. Various patterns cover the majority of the vessel surface. Ca. 4000 BC, Amsa-Dong, Seoul. British Museum.","credit":"PHGCOM (self-made, photographed at the British Museum)","licence":"CC BY-SA 3.0","licence_url":"https://creativecommons.org/licenses/by-sa/3.0/","kind":"photograph/artefact","original_dimensions":[1251,1694]}],"modern_country":"South Korea / North Korea","notes":["Search aliases: Jeulmun, Chulmun, comb-pattern pottery, Korean Neolithic.","An egalitarian/no-institutionalised-inequality reading is an interpretation from scarce differentiation evidence and is not staged as fact.","No coordinates: culture-wide record, no borrowed site pin.",""],"relationships":[{"grade":"PROVISIONAL","target":"mumun-pottery-period-korea","type":"followed_by","type_note":"followed_by: later Korean Bronze Age pottery period in the same peninsula sequence"},{"grade":"PROVISIONAL","target":"jomon-culture","type":"contemporary_with","type_note":"contemporary_with: neighbouring maritime hunter-gatherer-fisher world across the Korea Strait; no direct-descent claim staged"}],"summary":"Korean Neolithic comb-pattern pottery period before Mumun: sedentary hunter-gatherer-fishers with intensified marine-resource use, food storage and low-level millet cultivation, mostly in small pit-house settlements with shell middens.","title":"Jeulmun (Chulmun) pottery period","dating_label":"about 8000–1500 BC in one scheme; 10,000–3,500 cal BP in another (broadly the same envelope, different conventions)"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Suzuki et al., Liverpool John Moores University repository manuscript: Okhotsk 5th-12th centuries AD","url":"https://researchonline.ljmu.ac.uk/id/eprint/8316/7/Degenerative%20changes%20in%20the%20appendicular%20joints%20of%20ancient%20human%20populations%20from%20the%20Japan.pdf"}],"statement":"Okhotsk foragers of Hokkaido and Sakhalin are dated to the 5th-12th centuries AD."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Weber, Jordan & Kato 2013, Quaternary International via Hokkaido University: Okhotsk trait list","url":"https://eprints.lib.hokudai.ac.jp/repo/huscap/all/52779/QUATINT-S-12-00305-1.pdf"}],"statement":"In northeast Hokkaido the Okhotsk culture is associated with formal cemeteries, intensive marine mammal hunting, hunting-fishing-gathering, domestic pigs, ritualised bear husbandry, villages, more iron tools and substantial social differentiation."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Weber et al. 2013: arrival from the north with metals and short-grain barley","url":"https://eprints.lib.hokudai.ac.jp/repo/huscap/all/52779/QUATINT-S-12-00305-1.pdf"}],"statement":"Okhotsk culture arrived into Hokkaido from the north, alongside some metals and short-grain barley."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Suzuki et al.: maritime infrastructure and sea-mammal focus","url":"https://researchonline.ljmu.ac.uk/id/eprint/8316/7/Degenerative%20changes%20in%20the%20appendicular%20joints%20of%20ancient%20human%20populations%20from%20the%20Japan.pdf"}],"statement":"Okhotsk communities developed significant maritime infrastructure, with food procurement concentrated primarily on fishing and hunting sea mammals such as fur seals, whales and sea lions."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Suzuki et al.: multi-proxy difference from Ainu-ancestor peoples","url":"https://researchonline.ljmu.ac.uk/id/eprint/8316/7/Degenerative%20changes%20in%20the%20appendicular%20joints%20of%20ancient%20human%20populations%20from%20the%20Japan.pdf"}],"statement":"Okhotsk remains differ from native Hokkaido/Ainu-ancestor peoples in zooarchaeological, isotopic and bioarchaeological studies."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Suzuki et al.: morphology/mtDNA similarity suggestion (capped)","url":"https://researchonline.ljmu.ac.uk/id/eprint/8316/7/Degenerative%20changes%20in%20the%20appendicular%20joints%20of%20ancient%20human%20populations%20from%20the%20Japan.pdf"}],"statement":"Classical morphology and mtDNA studies cited by Suzuki et al. suggest similarity to Amur basin/northern Sakhalin peoples; any ancestry reading is sample- and method-bound."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":1200,"dating_start":401,"id":"okhotsk-culture","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Moyoro_Shell_Midden.jpg/1280px-Moyoro_Shell_Midden.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Moyoro_Shell_Midden.jpg","caption":"Moyoro shell midden, Abashiri, Hokkaido, Japan","credit":"Ozizo","licence":"Public domain","licence_url":"","kind":"photograph/artefact","original_dimensions":[2016,1512]}],"modern_country":"Japan / Russia","notes":["Search aliases: Okhotsk culture, Hokkaido Okhotsk, Sakhalin Okhotsk.","Do not stage Mishihase identification, Nivkh/Ainu descent, bear-ceremony detail beyond the opened summary, or a Kuril disappearance/assimilation narrative; those were search-snippet material only.","No coordinates: culture-wide record, no borrowed site pin.",""],"relationships":[{"grade":"PROVISIONAL","target":"satsumon-culture","type":"contemporary_with","type_note":"contemporary_with/succeeded in Hokkaido sequence: later Hokkaido culture in the same island sequence; assimilation mechanics not staged"},{"grade":"PROVISIONAL","target":"jomon-culture","type":"preceded_by","type_note":"preceded_by: earlier Hokkaido hunter-gatherer-fisher horizon via Epi-Jomon; no direct-descent claim staged"}],"summary":"Maritime foragers of northeast Hokkaido and Sakhalin, 5th-12th centuries AD, between Epi-Jomon and Satsumon/Ainu formation: formal cemeteries, intensive sea-mammal hunting, domestic pigs, ritualised bear husbandry, iron tools and substantial social differentiation.","title":"Okhotsk culture","dating_label":"5th–12th centuries CE"},{"claims":[{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Prummers, Ugalde & Dyrdahl, Journal of Global Archaeology: coastal extension and pockets","url":"https://lens.idai.world/?url=/repository/JoGA_2022/JoGA_2022_02_Pruemers_Ugalde_Dyrdahl_lens.xml"}],"statement":"Machalilla's main extension ran along Ecuador's coast from south of the Chone River to the southern extreme of Santa Elena province, with discontinuous pockets near the Arenillas River/El Oro and southern Esmeraldas."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Prummers et al.: least known/worst understood, flawed chronology","url":"https://lens.idai.world/?url=/repository/JoGA_2022/JoGA_2022_02_Pruemers_Ugalde_Dyrdahl_lens.xml"}],"statement":"Machalilla is described as the least known/worst understood culture of the Ecuadorian coast, with a flawed research history and fuzzy chronology."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Prummers et al.: Zeidler expected range and radiocarbon resolution limits (capped)","url":"https://lens.idai.world/?url=/repository/JoGA_2022/JoGA_2022_02_Pruemers_Ugalde_Dyrdahl_lens.xml"}],"statement":"The expected Machalilla range cited from Zeidler is 1430-830 cal BC, but many radiocarbon dates cover most or all of that span and do not permit fine-grained change over six centuries."},{"grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Prummers et al.: La Ponga inland/riverine evidence and maize","url":"https://lens.idai.world/?url=/repository/JoGA_2022/JoGA_2022_02_Pruemers_Ugalde_Dyrdahl_lens.xml"}],"statement":"La Ponga evidence shows Machalilla occupation was not exclusively coastal: inland/riverine orientation, freshwater-source alignment, low malacological density and maize presence are reported."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Meggers & Evans, American Antiquity abstract via Cambridge Core: pottery traits and La Cabuya subsistence (abstract-only, older work, capped)","url":"https://www.cambridge.org/core/journals/american-antiquity/article/abs/machalilla-culture-an-early-formative-complex-on-the-ecuadorian-coast/ADB12C8C6C5E18EDFD783781C66D4648"}],"statement":"Machalilla pottery is thin-walled and often polished, with carinated bowls and stirrup-spout jars, incision and/or thick red painting; at La Cabuya seafood appears to have provided the main subsistence."},{"grade":"DISPUTED","sources":[{"pinpoint":"Meggers & Evans abstract: late Valdivia contemporaneity 1800-1500 BC and Mesoamerican-contact termination (older interpretation)","url":"https://www.cambridge.org/core/journals/american-antiquity/article/abs/machalilla-culture-an-early-formative-complex-on-the-ecuadorian-coast/ADB12C8C6C5E18EDFD783781C66D4648"},{"pinpoint":"Prummers et al.: Zeidler 1430-830 cal BC expected range","url":"https://lens.idai.world/?url=/repository/JoGA_2022/JoGA_2022_02_Pruemers_Ugalde_Dyrdahl_lens.xml"}],"statement":"Chronology is contested: the older La Cabuya abstract places Machalilla contemporaneous with late Valdivia, estimated 1800-1500 BC, against the later 1430-830 cal BC expected range; its Mesoamerican-contact termination producing Chorrera is an older interpretation, not fact."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":-830,"dating_start":-1430,"id":"machalilla-culture","latitude":null,"longitude":null,"media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/e/eb/Ceramic_Female_Fragment_MET_vs1994_389_5.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Ceramic_Female_Fragment_MET_vs1994_389_5.jpg","caption":"Machalilla; Figure fragment; Ceramics-Sculpture","credit":"The Metropolitan Museum of Art (Open Access)","licence":"CC0","licence_url":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph","original_dimensions":[555,887]}],"modern_country":"Ecuador","notes":["Search aliases: Machalilla, La Ponga, La Cabuya, Ecuador Early Formative.","Do not stage a simple 1500-1100 BCE span as settled; that was search-result material, not the opened-source position.","Chorrera is now a standalone overlay record (chorrera-culture).","No coordinates: culture-wide record, no borrowed site pin.","No photograph: no exact lawful image verified — honest plate."],"relationships":[{"grade":"PROVISIONAL","target":"valdivia-real-alto-ecuador","type":"preceded_by","type_note":"preceded_by/overlapping: earlier Ecuadorian coastal Formative horizon; late Valdivia contemporaneity is contested, see chronology claim"}],"summary":"Early Formative complex of the Ecuadorian coast between Valdivia and Chorrera, described as the least known and worst understood culture of that coast. Its chronology is fuzzy: an expected 1430-830 cal BC range sits against older late-Valdivia contemporaneity estimates.","title":"Machalilla culture","dating_label":"1430–830 cal BC expected range; chronology contested"},{"claims":[{"grade":"PROVISIONAL","sources":[{"pinpoint":"UNESCO Tentative List 'Qoahito Cultural Landscape': altitude, extent, area (State Party submission, capped)","url":"https://whc.unesco.org/en/tentativelists/5600"}],"statement":"The Qohaito plateau lies about 2,600-2,700 m above sea level, runs about 16 km north-south and covers a total area of 32 km²."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"UNESCO tentative list: earliest sites c.700 BC, majority 2nd-7th centuries AD (capped)","url":"https://whc.unesco.org/en/tentativelists/5600"}],"statement":"Archaeological sites at Qohaito date back to around 700 BC, with the majority relating to extended early settlement in the 2nd-7th centuries AD."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"UNESCO tentative list: pre-Aksum development and 100-700 AD complex society (capped)","url":"https://whc.unesco.org/en/tentativelists/5600"}],"statement":"Qohaito developed and prospered before Aksum and developed complex society during Aksum's heyday around 100-700 AD."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"UNESCO tentative list: Adulis-highland routes and caravan position (capped)","url":"https://whc.unesco.org/en/tentativelists/5600"}],"statement":"Qohaito sits near routes from Adulis into the highlands through Wadi-Haddas or Wadi-Komaile, positioned to benefit from trade caravans travelling to and from Aksum; the caravan-benefit reading is interpretive."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"UNESCO tentative list: apparent abandonment c.900 AD and later Saho occupation (capped)","url":"https://whc.unesco.org/en/tentativelists/5600"}],"statement":"The area seems to have been abandoned around 900 AD, while later Saho pastoralist/farmer occupation raises continuity questions, so total abandonment must not be stated without qualification."},{"grade":"PROVISIONAL","sources":[{"pinpoint":"Schmidt & Curtis 2001 via ResearchGate: garden city, satellite settlements, unexcavated survey basis (capped)","url":"https://www.researchgate.net/publication/273292644_Urban_precursors_in_the_Horn_early_1st-millenniumBCcommunities_in_Eritrea"},{"pinpoint":"UNESCO tentative list: socio-economic background very little known, boundaries unmapped in submission","url":"https://whc.unesco.org/en/tentativelists/5600"}],"statement":"Schmidt & Curtis describe Qohaito as an ancient garden city surrounded by hundreds of satellite towns, villages and homesteads on the plateau, then unexcavated, with survey evidence suggesting urban character derived from traditions going back to Matara and Greater Asmara communities; UNESCO likewise warns very little is known of its socio-economic background."}],"collection":"civilisation","coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: no opened source in this lane supplied a verified coordinate; do not borrow a site pin.","dating_end":900,"dating_start":-700,"id":"qohaito","latitude":null,"longitude":null,"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Kohaito%2C_zona_dei_palazzi_axumiti_09.JPG/1280px-Kohaito%2C_zona_dei_palazzi_axumiti_09.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Kohaito,_zona_dei_palazzi_axumiti_09.JPG","caption":"Qohaito","credit":"Sailko","licence":"CC BY 3.0","licence_url":"https://creativecommons.org/licenses/by/3.0","kind":"photograph/artefact","original_dimensions":[3456,2304]}],"modern_country":"Eritrea","notes":["Search aliases: Qohaito, Qoahito, Koloe (identification not staged), Eritrean highlands, Adulis-Aksum route.","UNESCO tentative-list material is State Party-submitted with a disclaimer; 'garden city', trade benefit and abandonment are capped PROVISIONAL throughout.","Do not stage Koloe identification, Temple of Mariam Wakino/Sahira Dam details, rock-art dating or exact caravan-stop function; those were search-snippet material only.","No coordinates: landscape-wide record, no borrowed plateau pin.",""],"relationships":[{"grade":"PROVISIONAL","target":"kingdom-of-aksum","type":"contemporary_with","type_note":"contemporary_with: highland neighbour whose heyday frames Qohaito's complex-society phase; political subordination not staged"},{"grade":"PROVISIONAL","target":"adulis","type":"related_to","type_note":"related_to: Red Sea port at the foot of the highland routes past Qohaito"},{"grade":"PROVISIONAL","target":"yeha","type":"preceded_by","type_note":"preceded_by: earlier pre-Aksumite highland centre in the same broad region; no direct-descent claim staged"}],"summary":"Eritrean highland plateau landscape between Adulis and Aksum, with archaeological sites from around 700 BC and a majority relating to extended early settlement in the 2nd-7th centuries AD. Very little is known of its socio-economic background; the UNESCO entry is a State Party tentative-list submission and claims are capped accordingly.","title":"Qohaito (Qoahito) cultural landscape","dating_label":"c.700 BC–c.AD 900 (provisional, tentative-list endpoints)"},{"id":"barnham-earliest-fire-making","title":"Barnham — earliest evidence of making fire (Suffolk)","collection":"technology","summary":"Evidence of fire-making on a 400,000-year-old buried landsurface at Barnham in Suffolk: heated sediments and fire-cracked flint handaxes found alongside two fragments of iron pyrite, a mineral used in later periods to strike sparks with flint. Pyrite is locally rare, suggesting it was brought deliberately to the site for fire-making (Davis et al., Nature).","modern_country":"United Kingdom","dating_start":-400000,"dating_end":-400000,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"A c.400,000-year-old buried landsurface at Barnham holds heated sediments, fire-cracked flint handaxes and two fragments of iron pyrite; pyrite is locally rare, suggesting it was brought deliberately for fire-making. The authors frame this as fire-making, distinct from harvesting or maintaining natural fire.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://discovery.ucl.ac.uk/id/eprint/10219125/","pinpoint":"Davis et al., 'Earliest evidence of making fire', Nature 649:631–637, DOI 10.1038/s41586-025-09855-6 — abstract opened in full via UCL Discovery"}]},{"statement":"The makers were early Neanderthals — a secondary attribution; no human fossils at Barnham are reported in the opened abstract, so species is not asserted from it.","grade":"PROVISIONAL","sources":[{"url":"https://discovery.ucl.ac.uk/id/eprint/10219125/","pinpoint":"Abstract opened; species attribution is secondary reporting, capped provisional"}]},{"statement":"Hearth temperature, repeated hearth use and the claimed pushback against c.50,000-year-old French sites are secondary-only in this staging and are not asserted until the full text is opened.","grade":"UNKNOWN","sources":[{"url":"https://discovery.ucl.ac.uk/id/eprint/10219125/","pinpoint":"Accepted manuscript not opened; detail beyond the abstract withheld"}]}],"media":[],"relationships":[{"target":"homo-neanderthalensis","type":"related_to","grade":"PROVISIONAL"}],"notes":["Dating shown is c.400 ka (approximate), not an exact year. 'Earliest evidence of making fire' is the paper title and authors' claim, attributed as such.","Search aliases: Barnham, earliest fire-making, pyrite fire striking.","No photograph: no exact lawful image verified — honest plate. No coordinates recorded — never guessed."],"dating_label":"c.400,000 years ago (approximate; staged point is not an exact year)"},{"id":"latnija-malta-hunter-gatherer-sea-voyages","title":"Latnija Cave, Malta — hunter-gatherer sea voyages 8,500 years ago","collection":"humans","summary":"Hunter-gatherers crossed at least 100 km of open water to reach Malta 8,500 years ago, a thousand years before the first farmers — the oldest true long-distance seafaring in the Mediterranean (Scerri et al., Nature, via the Max Planck Institute of Geoanthropology). Latnija cave in northern Mellieħa held stone tools, hearths and cooked food waste: red deer, tortoises, birds, seal, fish, marine gastropods, crabs and sea urchins.","modern_country":"Malta","dating_start":null,"dating_end":null,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Hunter-gatherers reached Malta by crossing at least 100 km of open water 8,500 years ago, before sail; Latnija cave held stone tools, hearths and cooked remains of red deer, tortoises, birds, seal, fish including grouper, thousands of edible marine gastropods, crabs and sea urchins. Crossing models use currents, winds, landmarks and stars at c.4 km/h, with several hours of darkness even on the longest day.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.gea.mpg.de/144446/human-presence-in-malta-earlier-than-previously-thought","pinpoint":"MPI-GEA primary release opened in full; paper Scerri et al., Nature, DOI 10.1038/s41586-025-08780-y"}]},{"statement":"The boats were likely simple dugout canoes (the institute's wording); the departure point and whether settlement was permanent or repeated visits are not settled in the opened primary source.","grade":"PROVISIONAL","sources":[{"url":"https://www.gea.mpg.de/144446/human-presence-in-malta-earlier-than-previously-thought","pinpoint":"Dugout wording is the institute's; origin point not stated in opened primary"}]},{"statement":"Occupation end date, tool counts and the radiocarbon series await the Nature full text; extinction causation for endemic fauna is raised as a question only, not proven.","grade":"UNKNOWN","sources":[{"url":"https://www.gea.mpg.de/144446/human-presence-in-malta-earlier-than-previously-thought","pinpoint":"Nature full text not opened; detail beyond the release withheld"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Latmija_Cave_1.jpg/1280px-Latmija_Cave_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail","file_page":"https://commons.wikimedia.org/wiki/File:Latmija_Cave_1.jpg","caption":"The Latmija settlement is situated on high ground at an altitude of c. 150 metres above sea level and can be reached by following a footpath which from the cliffs overlooks Paradise Bay meanders towards the Ta' Qassisu cliffs, enjoying a clear panorama in all directions.","credit":"StudioSelinous","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph/artefact","original_dimensions":[6710,4473]}],"relationships":[{"target":"hal-saflieni-hypogeum","type":"geographic_proximity","grade":"PROVISIONAL"},{"target":"ggantija-temples","type":"geographic_proximity","grade":"PROVISIONAL"}],"notes":["Dating shown is the c.8,500-years-ago arrival (8,500 BP − 1950 convention); occupation end is unknown. 'Oldest true long-distance Mediterranean seafaring' is attributed to MPI-GEA.","Search aliases: Latnija, Malta hunter-gatherers, Mellieha cave.","No coordinates recorded — never guessed."],"dating_label":"arrival c.8,500 years ago; occupation end unknown (span kept null — arrival is not an occupation range)"},{"id":"bete-i-wet-tropical-forest-cote-divoire","title":"Bété I, Côte d'Ivoire — wet tropical forest occupation c.150,000 years ago","collection":"humans","summary":"Stone tools at Bété I, c.20 km north of Abidjan, in a layer dated c.150,000 years ago, with more delicate tools c.20,000 years ago in a higher layer; sediment pollen indicates wet tropical forest (Ben Arous et al., Nature, via the Natural History Museum London). The original 1980s tools are lost and the site has since been destroyed by mining.","modern_country":"Côte d'Ivoire","dating_start":-150000,"dating_end":-20000,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Larger stone tools and picks at Bété I sit in a layer dated c.150,000 years ago, with more delicate tools c.20,000 years ago above; tree and palm pollen (African elemi, oil palm) reaches up to 80% of samples, indicating wet tropical forest. The site was first excavated in the 1980s and re-explored with original team member Yodé Guédé; the original tools are lost and mining has destroyed the site.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.nhm.ac.uk/discover/news/2025/february/earliest-evidence-homo-sapiens-living-rainforests-uncovered.html","pinpoint":"NHM London primary report opened in full, 26 Feb 2025; paper Ben Arous et al., Nature 640:402–407, DOI 10.1038/s41586-025-08613-y"}]},{"statement":"The makers were early Homo sapiens and the forest was rainforest specifically — both provisional: no fossils were found, the museum itself urges caution, and the exact wet-forest type is uncertain.","grade":"PROVISIONAL","sources":[{"url":"https://www.nhm.ac.uk/discover/news/2025/february/earliest-evidence-homo-sapiens-living-rainforests-uncovered.html","pinpoint":"Species and rainforest readings capped; superlatives attributed to Ben Arous"}]},{"statement":"Dating-method detail, tool counts and coordinates await the Nature full text and are not asserted here.","grade":"UNKNOWN","sources":[{"url":"https://www.nhm.ac.uk/discover/news/2025/february/earliest-evidence-homo-sapiens-living-rainforests-uncovered.html","pinpoint":"Full text not opened; secondary-snippet coordinates not used"}]}],"media":[],"relationships":[{"target":"jebel-irhoud","type":"related_to","grade":"PROVISIONAL"}],"notes":["Dating spans the c.150 ka tool layer to the c.20 ka higher layer. Previous oldest secure African rainforest habitation c.18 ka is the lead author's attributed comparison.","Search aliases: Bete I, Bété, rainforest Homo sapiens, Abidjan stone tools.","No photograph: no exact lawful image verified — honest plate. No coordinates recorded — never guessed."],"dating_label":"layers c.150,000 and c.20,000 years ago (two layers, not continuous occupation; staged span is the outer bracket)"},{"id":"caleta-huelen-42-spear-throwers","title":"Caleta Huelén 42, Chile — directly dated wooden spear-throwers c.5,000 cal BP","collection":"discovery","summary":"Wooden spear-throwers excavated in the 1970s at Caleta Huelén 42, a Late Archaic settlement on the Atacama coast at the Loa River mouth. Direct radiocarbon dates on two specimens fall around 5,000 cal BP — the first direct dates for spear-throwers in the Andes and the oldest currently known there (Ballester & de Souza, Antiquity).","modern_country":"Chile","dating_start":-4550,"dating_end":-2050,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The site (6500–4000 cal BP) held more than 100 semi-subterranean stone-slab structures over shell midden, with burials beneath floors. Twelve spear-throwers were reported plus four probable hooks; a 2025 re-study located nine in the University of Antofagasta collection. Seven are planiform, the most complete 280 mm with a bone hook on a leather/sinew loop; two rod-with-handle items are likely not spear-throwers. Direct dates on two specimens fall around 5000 cal BP.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/spearthrowers-from-caleta-huelen-42-northern-chile-implications-for-southcentral-andean-hunting-technologies/9E3FE38F5D094A01D4F68B5F407C9CEA","pinpoint":"Ballester & de Souza, Antiquity 100(414):1529–1546, opened in full on Cambridge Core"}]},{"statement":"The spear-throwers were used for terrestrial (camelid) hunting rather than marine hunting — the authors' tentative hypothesis; interpersonal-violence use is not excluded and 'miniatures' as children's devices are unproven.","grade":"PROVISIONAL","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/spearthrowers-from-caleta-huelen-42-northern-chile-implications-for-southcentral-andean-hunting-technologies/9E3FE38F5D094A01D4F68B5F407C9CEA","pinpoint":"Function reading is the authors' hypothesis, capped provisional"}]},{"statement":"Exact calibrated date ranges (a table image), wood species and where or when the Andean spear-thrower was invented are not asserted: oldest dated is not first made.","grade":"UNKNOWN","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/spearthrowers-from-caleta-huelen-42-northern-chile-implications-for-southcentral-andean-hunting-technologies/9E3FE38F5D094A01D4F68B5F407C9CEA","pinpoint":"Table ranges not read; no figure licence verified, honest plate"}]}],"media":[],"relationships":[{"target":"atlatl-spear-thrower","type":"related_to","grade":"PROVISIONAL"}],"notes":["Dating shown is the site span 6500–4000 cal BP (BP − 1950); the two direct spear-thrower dates are c.5000 cal BP. Coordinates are from the opened paper; newly added records are not plotted on the map.","Search aliases: Caleta Huelen, spear-thrower Chile, Loa River atlatl.","No photograph: article figure licence not verified on the page — honest plate."],"dating_label":"site span 6500–4000 cal BP; the two directly dated spear-throwers are c.5000 cal BP"},{"id":"deinham-iron-bars-danube","title":"Deinham, Austria — La Tène iron-bar assemblage from the Danube","collection":"discovery","summary":"At least 500 double-pointed iron semi-products weighing more than one tonne in total, found during industrial gravel extraction at Deinham and donated to a state museum collection — the most abundant and largest-mass find of prehistoric/Iron Age iron bars currently known in Europe (Trebsche & Berranger, via Antiquity).","modern_country":"Austria","dating_start":-450,"dating_end":-1,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Numerous double-pointed iron objects found during gravel extraction at Deinham were reported to the Austrian monument authority and donated to a state museum; analysis and radiocarbon dating identify a La Tène assemblage of at least 500 iron semi-products together weighing more than one tonne.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://antiquity.ac.uk/news/2026/rusty-treasure-revealed-europes-largest-assemblage-iron-age-iron-bars","pinpoint":"Antiquity journal news primary opened in full, 21 Sep 2026; article full text not opened"}]},{"statement":"The bars were likely lost in a shipwreck while transported down the Danube for trade, possibly forged in Bavaria near oppida such as Manching — interpretation, not demonstrated; no boat is reported found, so this is not headlined as a shipwreck discovery.","grade":"PROVISIONAL","sources":[{"url":"https://antiquity.ac.uk/news/2026/rusty-treasure-revealed-europes-largest-assemblage-iron-age-iron-bars","pinpoint":"Shipwreck/origin readings capped provisional; c.1 tonne ≈ c.500 swords is illustrative"}]},{"statement":"Exact radiocarbon ranges, fragment counts and dimensions are secondary-only in this staging and await the article full text.","grade":"UNKNOWN","sources":[{"url":"https://antiquity.ac.uk/news/2026/rusty-treasure-revealed-europes-largest-assemblage-iron-age-iron-bars","pinpoint":"Full text not opened; secondary figures withheld"}]}],"media":[],"relationships":[{"target":"la-tene","type":"related_to","grade":"PROVISIONAL"}],"notes":["Dating shown is the La Tène bracket in the release (mid-5th–1st century BC); the production-capacity claim concerns the 3rd/2nd century BC. 'Largest in Europe' is attributed to the journal/authors.","Search aliases: Deinham, bipyramidal iron bars, Danube iron bars.","No photograph: no exact lawful image verified — honest plate. No coordinates recorded — never guessed."],"dating_label":"La Tène bracket, mid-5th–1st century BC; production claim 3rd/2nd century BC"},{"id":"catacomb-culture","title":"Catacomb culture","collection":"civilisation","dating_start":-2800,"dating_end":-2000,"modern_country":"Ukraine / Russia / Moldova / Romania","summary":"Bronze Age steppe complex named for shaft graves with side burial chambers under kurgans, spread from the northwestern Caucasus and Lower Don/Volga across southern Ukraine to Moldova and Romania. Regional Donets, Inhul, Middle Don and Cis-Caucasian traditions were never culturally homogeneous; the opened synthesis dates it c.2800-2000 BC in three stages.","claims":[{"statement":"The opened Encyclopedia of Ukraine synthesis (updated 2026) dates the Catacomb complex to c.2800-2000 BC, in Early (2800-2500), Developed/Middle (2500-2300) and Late (2300-2000) stages, emerging near the northeastern Sea of Azov and Lower Don.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia of Ukraine, Catacomb culture: emergence, three stages","url":"https://www.encyclopediaofukraine.com/pages%5CC%5CA%5CCatacombculture.htm"}]},{"statement":"Its groups extended from the northwestern Caucasus, Lower Don and Lower Volga west across southern Ukraine to Moldova and Romania, bounded by the Black Sea and Sea of Azov coasts including northern Crimea.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia of Ukraine: territorial extent and boundaries","url":"https://www.encyclopediaofukraine.com/pages%5CC%5CA%5CCatacombculture.htm"}]},{"statement":"More than 1,200 Catacomb burials have been excavated, and kurgan mounds are the principal source for reconstructing these societies; over 300 further sites are identified in Ukraine alone, mostly seasonal pastoral camps.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia of Ukraine: 1,200+ burials; 300+ Ukrainian sites","url":"https://www.encyclopediaofukraine.com/pages%5CC%5CA%5CCatacombculture.htm"}]},{"statement":"Early burials were typically T-shaped catacombs: a rectangular entrance shaft linked by a narrow passage to an underground chamber; Donets burials used H-shaped catacombs with contracted bodies, Inhul burials small circular shafts to oval chambers with extended supine bodies.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia of Ukraine: Early, Donets and Inhul burial forms","url":"https://www.encyclopediaofukraine.com/pages%5CC%5CA%5CCatacombculture.htm"}]},{"statement":"The complex was never culturally homogeneous: Donets, Inhul, Middle Don and Cis-Caucasian (Manych) regional traditions are distinguished by burial rite, ceramics and physical type.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia of Ukraine: regional traditions, not homogeneous","url":"https://www.encyclopediaofukraine.com/pages%5CC%5CA%5CCatacombculture.htm"}]},{"statement":"The synthesis reports substantial biological continuity with the preceding Yamna complex, with some individuals showing added Caucasus- and Trypillia-related ancestry; it reads the transition as cultural transformation with varying migration/admixture rather than wholesale replacement. This is a synthesis of recent archaeogenetics, capped here.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia of Ukraine: archaeogenetic continuity and admixture","url":"https://www.encyclopediaofukraine.com/pages%5CC%5CA%5CCatacombculture.htm"}]}],"relationships":[{"target":"yamnaya-steppe-migration-corded-ware","type":"preceded_by","grade":"PROVISIONAL","type_note":"preceded_by: Yamna pit-grave horizon; continuity/admixture, no simple replacement staged"},{"target":"srubnaya-culture","type":"followed_by","grade":"PROVISIONAL","type_note":"followed_by: Timber-Grave (Zrubna/Srubnaya) is the later member of the steppe Bronze Age triad; direct succession not staged as uniform"}],"notes":["Search aliases: Catacomb culture, Katakombna kultura, Donets Catacomb, Inhul Catacomb.","Single opened synthesis source: all claims capped PROVISIONAL; do not stage Indo-European branch identity, Mycenaean-mask derivation or a single people/language.","No coordinates: steppe-wide complex, no borrowed kurgan pin."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Bronze_tools_Catacomb_GIM.jpg/1280px-Bronze_tools_Catacomb_GIM.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Bronze_tools_Catacomb_GIM.jpg","caption":"Catacomb culture, middle - second half of 3 mill. BC. Knifes, hooks, adzes; bronze.","credit":"Лапоть","licence":"CC0","licence_url":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph","original_dimensions":[1902,1744]}],"dating_label":"c.2800–2000 BC (Early 2800–2500, Developed 2500–2300, Late 2300–2000 BC, per opened synthesis; other schemes differ)"},{"id":"pit-comb-ware-culture","title":"Pit-Comb Ware (Comb Ceramic) culture","collection":"civilisation","dating_start":-4900,"dating_end":-3500,"modern_country":"Ukraine and north-eastern Europe (opened evidence centred on Ukraine)","summary":"Pottery-using hunter-gatherer-fisher culture named for vessels ornamented with deep pits and horizontal comb impressions. The opened Ukrainian evidence places it in the northern forest and forest-steppe, mostly the Desna basin, with competing chronologies; the broader north-eastern European distribution is noted but its regional chronologies are not flattened into the staged span.","claims":[{"statement":"In Ukraine, Pit-Comb Ware was distributed in the north, forest and forest-steppe zones, mostly in the River Desna basin, and is described as the youngest Neolithic culture in Ukraine in the eastern-European pottery-based sense.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Motuzaite Matuzeviciute, Neolithic Ukraine review, Pit-Comb Ware section: distribution","url":"https://e-journals.ku.lt/journal/AB/article/983/file/pdf"}]},{"statement":"Chronology is contested in the opened review: Kotova's Kyiv-lab-based scheme gives 4900-3800 BC, while Telegin et al. synchronise it with Tripolye B/Sredny Stog at c.4400-3500 BC; the review also warns pre-1998 Kyiv radiocarbon dates need caution and may be 400-500 years too old.","grade":"DISPUTED","sources":[{"pinpoint":"Motuzaite Matuzeviciute: Kotova vs Telegin chronologies; KRL caution in conclusion","url":"https://e-journals.ku.lt/journal/AB/article/983/file/pdf"}]},{"statement":"The defining pottery is ornamented over the whole surface with deep pits and horizontal rows of comb impressions, sometimes with strokes, comb prints or notches.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Motuzaite Matuzeviciute: vessel ornament","url":"https://e-journals.ku.lt/journal/AB/article/983/file/pdf"}]},{"statement":"Tools were made of quartzite and flint, and subsistence was based on fishing, hunting and gathering wild resources.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Motuzaite Matuzeviciute: tools and subsistence","url":"https://e-journals.ku.lt/journal/AB/article/983/file/pdf"}]},{"statement":"The Encyclopedia of Ukraine places the wider Pit-Comb Ware / Comb Ceramic culture in north-eastern Europe, including northeastern Ukrainian Polisia, in the late 5th to 3rd millennium BC, settling along river banks and lake terraces in semi-subterranean pit houses and later above-ground dwellings.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia of Ukraine, Pit-Comb Ware culture: range, settlement","url":"https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CP%5CI%5CPit6CombWareculture.htm"}]},{"statement":"Its people are described as essentially hunter-gatherers, though certain settlements show some evidence of agriculture; the staged record does not turn pottery presence into farming.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia of Ukraine: hunter-gatherers, some agriculture evidence","url":"https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CP%5CI%5CPit6CombWareculture.htm"}]}],"relationships":[{"target":"narva-culture","type":"related_to","grade":"PROVISIONAL","type_note":"related_to: earlier/neighbouring eastern Baltic pottery-using hunter-gatherer horizon; no direct descent staged"},{"target":"cucuteni-trypillia","type":"contemporary_with","grade":"PROVISIONAL","type_note":"contemporary_with: Tripolye B synchronism in Telegin scheme for the Ukrainian material"}],"notes":["Search aliases: Pit-Comb Ware, Comb Ceramic culture, CCC, PCW. Not Pitted Ware.","Staged span is the Ukrainian opened-evidence composite only; display must not present it as the whole north-eastern European chronology. No Uralic-language identity staged.","No coordinates: region-wide culture."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[{"url":"https://upload.wikimedia.org/wikipedia/commons/d/d6/CombCeramicPottery.jpg","file_page":"https://commons.wikimedia.org/wiki/File:CombCeramicPottery.jpg","caption":"Photo of Comb Ceramic Pottery at The Estonian History Museum","credit":"Terker","licence":"CC BY-SA 3.0","licence_url":"https://creativecommons.org/licenses/by-sa/3.0","kind":"photograph","original_dimensions":[1280,1024]}],"dating_label":"Ukrainian evidence only: Kotova 4900–3800 BC vs Telegin c.4400–3500 BC (contested; not whole north-eastern European chronology)"},{"id":"patayan-culture","title":"Patayan (Hakataya) culture","collection":"civilisation","dating_start":700,"dating_end":1900,"modern_country":"United States (Arizona, California, Nevada) and Mexico (Baja California)","summary":"Archaeological tradition of the lower Colorado River and neighbouring deserts, defined by distinctive pottery, petroglyph/pictograph motifs, intaglios/geoglyphs and a riverine focus. Floodwater-farming villages on the Gila and Colorado contrasted with highly mobile upland encampments; phase end-dates differ between the opened sources.","claims":[{"statement":"Archaeology Southwest defines Patayan material culture across western Arizona, southern California, southern Nevada and Baja California, with distinctive pottery, rock-art motifs, intaglios/geoglyphs and a focus on the lower Colorado River.","grade":"PROVISIONAL","sources":[{"pinpoint":"Archaeology Southwest, Patayan Culture: extent and diagnostics","url":"https://www.archaeologysouthwest.org/ancient-cultures/patayan/"}]},{"statement":"The tradition is often divided into Patayan I (AD 700-1050), Patayan II (1050-1500, spread to southern Nevada, western Arizona and the Salton Sea) and Patayan III (1500-1900, coalescence near the Gila-Colorado confluence).","grade":"PROVISIONAL","sources":[{"pinpoint":"Archaeology Southwest: three phases","url":"https://www.archaeologysouthwest.org/ancient-cultures/patayan/"}]},{"statement":"The US National Park Service instead summarises the culture as centred on the Lower Colorado River region of Arizona, southeastern California and southern Nevada from about AD 700 to AD 1540, so the end date depends on whether the historic continuation is included.","grade":"DISPUTED","sources":[{"pinpoint":"NPS, Patayan: AD 700-1540 summary","url":"https://www.nps.gov/subjects/swscience/patayan.htm"},{"pinpoint":"Archaeology Southwest: Patayan III to 1900","url":"https://www.archaeologysouthwest.org/ancient-cultures/patayan/"}]},{"statement":"Along the Gila and Colorado, floodwater farming supported permanent villages of dozens to hundreds of people; in uplands communities were highly mobile, with small impermanent encampments and little accumulated material.","grade":"PROVISIONAL","sources":[{"pinpoint":"Archaeology Southwest: riverine villages vs upland mobility","url":"https://www.archaeologysouthwest.org/ancient-cultures/patayan/"}]},{"statement":"Patayan communities settled the lower Gila as far upstream as the Painted Rock Mountains by Patayan I, close to Colonial-period (AD 750-950) Hohokam communities near Gila Bend, with regular social/economic connections visible in pottery and petroglyph iconography.","grade":"PROVISIONAL","sources":[{"pinpoint":"Archaeology Southwest: lower Gila and Hohokam connections","url":"https://www.archaeologysouthwest.org/ancient-cultures/patayan/"}]},{"statement":"By AD 1000 some Patayan groups resided beside or integrated into Hohokam communities in the Gila Bend and Phoenix Basins, and lower-Gila Patayan presence persisted into the 1830s.","grade":"PROVISIONAL","sources":[{"pinpoint":"Archaeology Southwest: integration by AD 1000; persistence to 1830s","url":"https://www.archaeologysouthwest.org/ancient-cultures/patayan/"}]}],"relationships":[{"target":"hohokam-canal-system-salt-gila","type":"contemporary_with","grade":"PROVISIONAL","type_note":"contemporary_with: neighbouring Hohokam communities, exchange and co-residence; no absorption staged"}],"notes":["Search aliases: Patayan, Hakataya, Pataya, lower Colorado River culture.","Ancestral-Yuman identification is presented in the opened source as belief from spatial overlap, not staged as fact here. No single ethnic identity.","No coordinates: multi-state river/desert tradition."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[],"dating_label":"AD 700–1900 in one scheme, c.AD 700–1540 in NPS summary (end depends on including historic continuation)"},{"id":"chorrera-culture","title":"Chorrera culture","collection":"civilisation","dating_start":-1300,"dating_end":-300,"modern_country":"Ecuador","summary":"Late Formative Ecuadorian tradition known for specialist ceramics: hollow mould-fronted human figures, animal/plant vessels and highly polished slips. It is a group of related cultures united partly by artistic style, not a demonstrated single polity; dating and the role of the 467 BCE Pululahua eruption remain qualified in the opened sources.","claims":[{"statement":"Smarthistory places Chorrera groups in the western coastal lowlands from Esmeraldas south to the Guayas Basin, with influence into the Andean highlands probably via trade exchanging coastal Spondylus shell for highland obsidian, dominating the coast from about 1300-300 BCE.","grade":"PROVISIONAL","sources":[{"pinpoint":"Smarthistory, Chorrera ceramics: extent, trade, dates","url":"https://smarthistory.org/chorrera-ceramics/"}]},{"statement":"Dating is disputed: Encyclopedia.com reports estimates from 1500-500 BCE to as recently as 800-100 BCE, possibly reflecting different regional occupations, and notes Chorrera is scarcely investigated.","grade":"DISPUTED","sources":[{"pinpoint":"Encyclopedia.com, Chorrera: variant dates, scarcely investigated","url":"https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/chorrera"}]},{"statement":"Ceramic specialists made hollow sculptural figures and vessels; figurine fronts were mould-made with hand-finished backs, both women and men were depicted, and surfaces were polished leather-hard to a shiny finish.","grade":"PROVISIONAL","sources":[{"pinpoint":"Smarthistory: hollow figures, moulds, polishing","url":"https://smarthistory.org/chorrera-ceramics/"}]},{"statement":"Many museum ceramics probably date c.900-500 BCE, a period of particularly fine production, but extensive looting has stripped contextual information needed to date pieces securely.","grade":"PROVISIONAL","sources":[{"pinpoint":"Smarthistory: museum-piece dates and looting/context loss","url":"https://smarthistory.org/chorrera-ceramics/"}]},{"statement":"Botanical analyses cited by Encyclopedia.com indicate maize and root crops were cultivated, with many wild forest plants also important; marine-animal depictions suggest exploitation of maritime resources.","grade":"PROVISIONAL","sources":[{"pinpoint":"Encyclopedia.com: maize/root crops, wild plants, marine resources","url":"https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/chorrera"}]},{"statement":"Smarthistory says the 467 BCE Pululahua eruption and its ash blanket appear to have ended the Chorrera system at least in some areas, after which new cultures arose still influenced by Chorrera art; a single volcano-caused total collapse is not staged.","grade":"PROVISIONAL","sources":[{"pinpoint":"Smarthistory: Pululahua 467 BCE, qualified end and influence","url":"https://smarthistory.org/chorrera-ceramics/"}]}],"relationships":[{"target":"machalilla-culture","type":"preceded_by","grade":"PROVISIONAL","type_note":"preceded_by: earlier Ecuadorian coastal Formative Machalilla horizon; boundary/transition not staged as abrupt"},{"target":"valdivia-real-alto-ecuador","type":"related_to","grade":"PROVISIONAL","type_note":"related_to: earlier coastal Formative Valdivia tradition in same broad region"}],"notes":["Search aliases: Chorrera, Engoroy (regional name in one opened source; do not treat as exact synonym everywhere).","Do not stage Mesoamerican origin/contact, whistling-vessel specifics, metal-first claims or ritual function as fact: not established by the opened sources used here. Jama-Coaque not linked (no standalone record).","No coordinates: coastal-region tradition."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Ceramic_Vessel_MET_1980.34.7.jpg/1280px-Ceramic_Vessel_MET_1980.34.7.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Ceramic_Vessel_MET_1980.34.7.jpg","caption":"Chorrera; Vessel; Ceramics-Containers","credit":"The Metropolitan Museum of Art (Open Access)","licence":"CC0","licence_url":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph","original_dimensions":[2237,2156]}],"dating_label":"c.1300–300 BCE in one scheme; estimates range 1500–500 to 800–100 BCE (disputed)"},{"id":"peiligang-culture","title":"Peiligang culture","collection":"civilisation","dating_start":-7000,"dating_end":-5000,"modern_country":"China","summary":"Early Neolithic culture of the middle Yellow River valley, among the region's first Neolithic settlements, combining broad-spectrum foraging with low-level millet and rice cultivation. Opened phytolith studies show broomcorn millet and rice together by c.7800 cal BP at Tanghu, while wild plants remained predominant at the type site.","claims":[{"statement":"Two opened journal studies date the Peiligang culture to c.9000-7000 cal BP in the middle Yellow River region/valley of north China (staged here as c.7000-5000 BCE).","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Zhang et al. 2012, PLoS ONE abstract/introduction: 9000-7000 cal yr BP","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3524165/"},{"pinpoint":"Wang et al. 2023, Agronomy abstract: ca.9000-7000 cal BP","url":"https://www.mdpi.com/2073-4395/13/8/2130"}]},{"statement":"It represents a transition from mobile hunter-gatherer society toward dry-farming-based Neolithic life, and the first Neolithic settlements in the middle Yellow River Valley in the 2023 study's wording.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Zhang et al. 2012: transition complex","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3524165/"},{"pinpoint":"Wang et al. 2023: first Neolithic settlements","url":"https://www.mdpi.com/2073-4395/13/8/2130"}]},{"statement":"At Tanghu, phytoliths in a storage pit dated c.7800 cal BP contained both rice and abundant broomcorn millet husk remains (ratio about 1:8), evidencing mixed millet-rice farming at that date.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Zhang et al. 2012: Tanghu H92, 7800 cal BP, rice:millet ratio","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3524165/"}]},{"statement":"Tanghu covered c.20 ha, was considered the largest Peiligang settlement yet discovered in that study, and 2007 excavation found 41 semisubterranean round houses and 169 pits.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Zhang et al. 2012, Materials and Methods: Tanghu size, houses, pits","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3524165/"}]},{"statement":"At the Peiligang type site (5-6 ha, residential and burial areas), preliminary macrobotany found wild acorns, walnuts and jujubes predominant, with broomcorn millet, foxtail millet and rice in small quantities: low-level production within broad-spectrum subsistence.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Wang et al. 2023: type site size/areas; wild plants predominant, cultigens small","url":"https://www.mdpi.com/2073-4395/13/8/2130"}]},{"statement":"The 2023 study argues rice was cultivated locally at Peiligang rather than obtained by trade, north of wild rice's natural range, but could not determine the domestication status of that rice from the limited bulliforms.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Wang et al. 2023, Discussion: local rice cultivation, domestication status undetermined","url":"https://www.mdpi.com/2073-4395/13/8/2130"}]}],"relationships":[{"target":"banpo-yangshao-village","type":"followed_by","grade":"PROVISIONAL","type_note":"followed_by: later Yangshao Neolithic of the Yellow River region; no direct-descent claim staged"}],"notes":["Search aliases: Peiligang, Tanghu (site), middle Yellow River early Neolithic.","Do not stage 'first domesticated millet species' as settled: the 2012 paper frames broomcorn-vs-foxtail priority as its question and evidences broomcorn at Tanghu.","No coordinates: culture-wide record; Tanghu coordinates in the paper are a site pin and are not borrowed."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Peiligang_Culture_Stone_Sickles%2C_Xinzheng.jpg/1280px-Peiligang_Culture_Stone_Sickles%2C_Xinzheng.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Peiligang_Culture_Stone_Sickles,_Xinzheng.jpg","caption":"Zhengzhou City Museum, Henan Province. Complete indexed photo collection at WorldHistoryPics.com.","credit":"Gary Todd","licence":"CC0","licence_url":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph","original_dimensions":[3888,2592]}],"dating_label":"c.9000–7000 cal BP (c.7000–5000 BCE)"},{"id":"daxi-culture","title":"Daxi culture","collection":"civilisation","dating_start":-4500,"dating_end":-3500,"modern_country":"China","summary":"Middle Yangtze Neolithic known in the opened archaeobotanical literature chiefly through Chengtoushan on the Liyang Plain, where Daxi-period plant remains show important rice cultivation with wet-rice weeds and foxtail millet as a possible risk-buffering crop. The opened source gives variant Daxi spans, so the staged dating is explicitly composite.","claims":[{"statement":"Deng et al. 2015 give the Daxi period at Chengtoushan as ca.4500-3500 BC in one passage and Daxi as 4500-4000 BC in another, with a Pre-Daxi period of 5000-4500 BC; the staged span is therefore a composite, not a settled culture-wide chronology.","grade":"DISPUTED","sources":[{"pinpoint":"Deng et al. 2015, PLoS ONE: Daxi ca.4500-3500 and 4500-4000; Pre-Daxi 5000-4500","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4604147/"}]},{"statement":"Systematic plant-remains research at Chengtoushan shows rice cultivation was a very important Daxi-period subsistence strategy, including wet-rice weed flora and grain metrics fitting domesticated rice or rice undergoing domestication.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Deng et al. 2015: Chengtoushan Daxi rice, weeds, grain metrics","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4604147/"}]},{"statement":"Foxtail millet had also spread into the middle Yangtze region by then, possibly cultivated as a risk-buffering crop in different ecological areas from rice.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Deng et al. 2015: foxtail millet, possible risk-buffering (keeps 'possibly')","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4604147/"}]},{"statement":"Pre-Daxi paddy fields at Chengtoushan (5000-4500 BC) were larger per field than contemporary lower-Yangtze examples, which the authors read as pointing to more advanced rice-cultivation technology and a different field-system tradition in the middle Yangtze.","grade":"PROVISIONAL","sources":[{"pinpoint":"Deng et al. 2015: Pre-Daxi paddy-field size and interpretation","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4604147/"}]},{"statement":"By the Daxi period at Chengtoushan, starch-rich wild fruits were not discovered among exploited fruits (berries such as Rubus were subsidiary), while rice and foxtail millet were the staples: reliance on cultivated domesticates the authors regard as full agriculture there.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Deng et al. 2015: Daxi Chengtoushan staples, full agriculture wording","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4604147/"}]},{"statement":"The same paper frames the middle Yangtze as a key rice-domestication region, while noting earlier cave-site rice exploitation may bear no relationship to later Holocene cultivars; no single-origin claim is staged.","grade":"PROVISIONAL","sources":[{"pinpoint":"Deng et al. 2015: middle Yangtze key region; cave-rice caution","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4604147/"}]}],"relationships":[{"target":"hemudu-neolithic-rice-village","type":"contemporary_with","grade":"PROVISIONAL","type_note":"contemporary_with: lower-Yangtze Neolithic rice village horizon; regional contrast, no descent staged"}],"notes":["Search aliases: Daxi, Daixi (variant spelling seen in literature lists), Chengtoushan Daxi period.","Opened evidence is Chengtoushan-centred archaeobotany: do not stage whole-culture extent, pottery typology, moats/walls or genetics from unopened material.","No coordinates: culture-wide record, no Chengtoushan pin borrowed."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Painted_pottery%2C_Neolithic%2C_Daxi_Culture_%284500_BC-3300_BC%29%2C_Guanmiaoshan_site%2C_Zhijiang%2C_Hubei.jpg/1280px-Painted_pottery%2C_Neolithic%2C_Daxi_Culture_%284500_BC-3300_BC%29%2C_Guanmiaoshan_site%2C_Zhijiang%2C_Hubei.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Painted_pottery,_Neolithic,_Daxi_Culture_(4500_BC-3300_BC),_Guanmiaoshan_site,_Zhijiang,_Hubei.jpg","caption":"Painted pottery, Neolithic, Daxi Culture (4500 BC-3300 BC), Guanmiaoshan site, Zhijiang, Hubei","credit":"Furius","licence":"CC0","licence_url":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","kind":"photograph","original_dimensions":[5423,1642]}],"dating_label":"composite: Daxi given as c.4500–3500 BC and 4500–4000 BC in the same opened source"},{"id":"wilton-industry","title":"Wilton industry","collection":"civilisation","dating_start":-6000,"dating_end":-2000,"modern_country":"South Africa and southern Africa","summary":"Holocene microlithic Later Stone Age industry of southern Africa, defined by highly standardized small stone tools rather than a single people or culture. Opened chronology work gives c.4-8 ka (uncalibrated summary) with the transition at c.8 ka BP, and warns that industry boundaries are only approximately dated across the region.","claims":[{"statement":"Loftus, Sealy and Lee-Thorp summarise Wilton as the Holocene microlithic industry, microlithic and highly standardized, dated c.4-8 ka in the uncalibrated summary table (staged here as c.6000-2000 BCE).","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Loftus et al., Oxford ORA full text, Table 1: Wilton c.4-8ka uncal","url":"https://ora.ox.ac.uk/objects/uuid:6a0a2b6d-4137-46af-b0d8-896219d8da71/files/m161bd156809c40ff2c694122c2452f8b"}]},{"statement":"The transition to the Holocene microlithic Wilton industry is commonly given as c.8 ka BP, but rests on just a few widely dispersed conventional radiocarbon dates, so age boundaries are defined only approximately across the region.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Loftus et al.: Wilton transition c.8 ka BP, few dates, approximate boundaries","url":"https://ora.ox.ac.uk/objects/uuid:6a0a2b6d-4137-46af-b0d8-896219d8da71/files/m161bd156809c40ff2c694122c2452f8b"}]},{"statement":"Nelson Bay Cave and Byneskranskop 1 contain near-continuous Later Stone Age sequences characterised as Robberg through to Post-Wilton, and were re-dated with 26 new AMS dates and Bayesian models because older site chronologies were inadequate for regional comparison.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Loftus et al. abstract/introduction: sequences, 26 AMS dates, Bayesian models","url":"https://ora.ox.ac.uk/objects/uuid:6a0a2b6d-4137-46af-b0d8-896219d8da71/files/m161bd156809c40ff2c694122c2452f8b"}]},{"statement":"Ehret's 1997 synthesis dates the southern-African microlithic transformation to approximately the seventh millennium BC, with Wilton tool industries spreading across most areas south of the Limpopo within a few hundred years, replacing traditions such as the Cape Albany.","grade":"PROVISIONAL","sources":[{"pinpoint":"Ehret 1997, Ufahamu: Microlithic Transformation 7000-6000 BC (older synthesis, capped)","url":"https://doi.org/10.5070/F7252016649"}]},{"statement":"Ehret describes the shift as from big-game emphasis to eclectic hunting and gathering: more small mammals, birds and other small creatures, greater wild-plant use, and bored digging-stick weights suggesting root/tuber exploitation.","grade":"PROVISIONAL","sources":[{"pinpoint":"Ehret 1997: eclectic hunting-gathering, digging-stick weights","url":"https://doi.org/10.5070/F7252016649"}]},{"statement":"Bow and arrow and arrow poisons are presented by Ehret only as probable Wilton-era introductions, and any Khoisan-language association is his argued correlation, not staged here as fact.","grade":"PROVISIONAL","sources":[{"pinpoint":"Ehret 1997: 'probable' bow/poison; Khoisan correlation argued","url":"https://doi.org/10.5070/F7252016649"}]}],"relationships":[],"notes":["Search aliases: Wilton industry, Holocene microlithic, southern African Later Stone Age.","Industry/technocomplex, not a single culture, ethnicity or language: display copy must say so. No relationship target staged: Albany/Oakhurst/Robberg have no standalone records in base.","No coordinates: subcontinental industry."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[],"dating_label":"c.8–4 ka BP (c.6000–2000 BCE), boundaries only approximately dated"},{"id":"safety-harbor-culture","title":"Safety Harbor culture","collection":"civilisation","dating_start":900,"dating_end":1725,"modern_country":"United States (Florida)","summary":"Gulf-coast Florida culture centred on Tampa Bay, organised in nucleated villages with platform mound and plaza, burial mounds and middens, ruled by caciques in what were probably simple chiefdoms. The opened NPS synthesis finds no evidence of agriculture: subsistence was fishing, gathering and hunting.","claims":[{"statement":"The NPS National Register synthesis dates the Safety Harbor period AD 900-1725, developing from the preceding Late Manasota/Weeden Island-related culture around AD 900, in four phases: Englewood (900-1100), Pinellas (1100-1500), Tatham (1500-1567) and Bayview (1567-1725).","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"NPS Lower Pinellas MPL (2019), Safety Harbor Period section: dates and phases","url":"https://npgallery.nps.gov/GetAsset/3ede14d4-35c9-4372-a294-87080c552ef7"}]},{"statement":"The Circum-Tampa Bay region was the core area; the type site at Safety Harbor is believed to be the paramount town of the Tocobaga, described as historic descendants of the prehistoric Safety Harbor people.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"NPS: core region, type site, Tocobaga (keeps 'believed')","url":"https://npgallery.nps.gov/GetAsset/3ede14d4-35c9-4372-a294-87080c552ef7"}]},{"statement":"Sites include nucleated villages with a large platform mound and associated plaza, one or more burial mounds and surrounding middens, plus smaller midden hamlets; each polity was ruled by a cacique and probably represented a simple chiefdom.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"NPS: village layout, caciques, probable simple chiefdoms","url":"https://npgallery.nps.gov/GetAsset/3ede14d4-35c9-4372-a294-87080c552ef7"}]},{"statement":"Caciques and family members were buried in lineage mounds after remains were ritually cleaned and stored in a charnel house.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"NPS: charnel-house and lineage-mound burial","url":"https://npgallery.nps.gov/GetAsset/3ede14d4-35c9-4372-a294-87080c552ef7"}]},{"statement":"The NPS synthesis states there is no evidence agriculture was practised; subsistence was fishing, gathering and hunting, with shell and bone extensively used for tools and stone for arrow tips and shell-drilling microliths.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"NPS: no agriculture evidence; fishing/gathering/hunting; shell/bone/stone tools","url":"https://npgallery.nps.gov/GetAsset/3ede14d4-35c9-4372-a294-87080c552ef7"}]},{"statement":"Mitchem and Weisman's Florida Anthropologist survey adds that Tampa Bay village sites typically group midden, burial mound and truncated platform ('temple') mound near marine or fresh water, and that the Tatham Mound dates from early Safety Harbor (c.AD 1000) into the 16th-century Spanish exploration period.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Mitchem & Weisman 1987, Florida Anthropologist: site grouping; Tatham Mound dates","url":"https://ufdcimages.uflib.ufl.edu/UF/00/02/78/29/00037/00050.txt"}]}],"relationships":[{"target":"manasota-key-offshore","type":"related_to","grade":"PROVISIONAL","type_note":"related_to: Manasota-named record only as regional predecessor context; no claim that that offshore site is a Safety Harbor town"},{"target":"cahokia-mississippian-city","type":"related_to","grade":"PROVISIONAL","type_note":"related_to: Mississippian-world influence/exchange discussed in NPS synthesis via intermediate groups; no direct Cahokia link staged"}],"notes":["Search aliases: Safety Harbor, Tocobaga (historic group, not exact synonym), Circum-Tampa Bay.","Do not stage a unified Safety Harbor state, Timucua language identity, or platform-mound-equals-Mississippian assumption: the NPS text explicitly calls that exclusive association invalid.","No coordinates: multi-polity coastal culture, no type-site pin borrowed."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[],"dating_label":"AD 900–1725 period in the NPS synthesis (Englewood, Pinellas, Tatham and Bayview phases)"},{"id":"ezero-culture","title":"Ezero culture","collection":"civilisation","dating_start":-3100,"dating_end":-2500,"modern_country":"Bulgaria","summary":"Early Bronze Age culture named for the Ezero tell south-east of Nova Zagora, a benchmark stratified sequence for the Balkan Early Bronze Age. The staged span is the generally agreed interval for tell horizons XIII-IV only; metal finds show copper (not tin-bronze) working across the horizons.","claims":[{"statement":"The Ezero tell lies c.3 km south-east of Nova Zagora between the Balkan hills and Thracian Plain, measures c.200 x 145 m today with c.10 m of deposits centrally, and c.3,300 m2 was investigated in 1952-58 and 1961-71 campaigns.","grade":"PROVISIONAL","sources":[{"pinpoint":"Stos-Gale & Bajenaru 2020 (opened via ResearchGate): tell location, size, excavation history","url":"https://www.researchgate.net/publication/365713173_The_Aegean_and_the_Black_Sea_Connecting_Southeast_Europe_and_Anatolia_during_the_Early_Bronze_Age_Evidence_from_Metal_Finds_in_Bulgaria_Greece_and_Western_Turkey"}]},{"statement":"Its Early Bronze Age layer is c.3.80 m thick with 13 occupational horizons, grouped as Ezero A (XIII-VII), Ezero B (VI-I) and an intermediate A-B phase.","grade":"PROVISIONAL","sources":[{"pinpoint":"Stos-Gale & Bajenaru 2020: EBA layer, 13 horizons, phases","url":"https://www.researchgate.net/publication/365713173_The_Aegean_and_the_Black_Sea_Connecting_Southeast_Europe_and_Anatolia_during_the_Early_Bronze_Age_Evidence_from_Metal_Finds_in_Bulgaria_Greece_and_Western_Turkey"}]},{"statement":"A series of 51 radiocarbon dates covers horizons XIII-VI and IV, and despite inconsistencies with stratigraphy it is generally agreed horizons XIII-IV fall between 3100-2500 cal BC: the staged span, not a whole-culture date.","grade":"PROVISIONAL","sources":[{"pinpoint":"Stos-Gale & Bajenaru 2020: 51 dates, XIII-IV 3100-2500 cal BC","url":"https://www.researchgate.net/publication/365713173_The_Aegean_and_the_Black_Sea_Connecting_Southeast_Europe_and_Anatolia_during_the_Early_Bronze_Age_Evidence_from_Metal_Finds_in_Bulgaria_Greece_and_Western_Turkey"}]},{"statement":"Weninger's 1995 Radiocarbon study independently treats Ezero's 13 consecutive Early Bronze Age building phases of wood-mudbrick construction, with ceramic analysis indicating uninterrupted development through phases 13 to 2 and younger-phase pottery similar in handle shapes to Troy I.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Weninger 1995, Radiocarbon: 13 phases, wood-mudbrick, ceramic continuity, Troy I handles","url":"https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/9C09874E609C6C72F1E98624A0889F57/S0033822200030927a.pdf/stratified_14c_dates_and_ceramic_chronologies_case_studies_for_the_early_bronze_age_at_troy_turkey_and_ezero_bulgaria.pdf"}]},{"statement":"Bronze Age layers yielded 37 metal artefacts (22 awls/pins, 8 daggers, 5 chisels, 2 flat axes) and three fragmentary shaft-hole axe moulds, from all horizons except V, II and I, including a horizon-IV hoard.","grade":"PROVISIONAL","sources":[{"pinpoint":"Stos-Gale & Bajenaru 2020: 37 metal artefacts, moulds, hoard","url":"https://www.researchgate.net/publication/365713173_The_Aegean_and_the_Black_Sea_Connecting_Southeast_Europe_and_Anatolia_during_the_Early_Bronze_Age_Evidence_from_Metal_Finds_in_Bulgaria_Greece_and_Western_Turkey"}]},{"statement":"Analysed Ezero copper artefacts contained 94-99% copper with tin below 100 ppm in all analysed samples, i.e. copper working rather than tin-bronze in that sample set.","grade":"PROVISIONAL","sources":[{"pinpoint":"Stos-Gale & Bajenaru 2020, Table 1 note: tin <100 ppm, copper 94-99%","url":"https://www.researchgate.net/publication/365713173_The_Aegean_and_the_Black_Sea_Connecting_Southeast_Europe_and_Anatolia_during_the_Early_Bronze_Age_Evidence_from_Metal_Finds_in_Bulgaria_Greece_and_Western_Turkey"}]}],"relationships":[{"target":"gumelnita-culture","type":"preceded_by","grade":"PROVISIONAL","type_note":"preceded_by: earlier Balkan Chalcolithic Gumelnita horizon in the broad region; no direct local succession staged"},{"target":"troy-hisarlik","type":"contemporary_with","grade":"PROVISIONAL","type_note":"contemporary_with: Troy I ceramic handle parallels in Weninger; contact mechanism not staged"},{"target":"baden-culture","type":"contemporary_with","grade":"PROVISIONAL","type_note":"contemporary_with: Carpathian Early Bronze Age horizon in the same broad Balkan-Danubian complex; no direct link staged"}],"notes":["Search aliases: Ezero, Tell Ezero, Nova Zagora Ezero. Not Sadovec-Ezero/Kale.","Do not stage Thracian ethnic identity, whole-Bulgaria extent, grape cultivation or genetics: not in the opened sources used here.","No coordinates: culture record; tell location described in text only, no pin borrowed."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[],"dating_label":"c.3100–2500 cal BC for Ezero tell horizons XIII–IV only (not whole-culture span)"},{"id":"baodun-culture","title":"Baodun culture","collection":"civilisation","dating_start":-2700,"dating_end":-2000,"modern_country":"China","summary":"Third-millennium BC Chengdu Plain culture of walled enclosures associated with the first farming communities moving into the region, combining paddy rice with upland millet. The staged span is directly dated type-site activity; the opened supplement warns deposits are substantially mixed, so phase-by-phase archaeobotany cannot be read naively.","claims":[{"statement":"The Antiquity supplement places Baodun's walled enclosures in the third millennium BC on the Chengdu Plain, illustrating developing social complexity associated with the movement of the first farming communities into the region rather than a long settled agricultural history.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"d'Alpoim Guedes et al. 2013, Antiquity supplement abstract: walled enclosures, first farmers","url":"https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0003598X00049449/resource/name/S0003598X00049449sup001.pdf"}]},{"statement":"AMS dates on rice grains (and one wood-charcoal sample) situate Baodun-period activity at the type site between 2700-2000 BC, the staged span.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Antiquity supplement, Text S1: AMS dates, activity 2700-2000 BC","url":"https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0003598X00049449/resource/name/S0003598X00049449sup001.pdf"}]},{"statement":"Rice was continuously present throughout the type site's occupation in those dates, while the three pottery phases are not reflected in archaeobotanical distribution because substantial mixing of deposits occurred.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Antiquity supplement, Text S1: rice continuous; mixing warning","url":"https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0003598X00049449/resource/name/S0003598X00049449sup001.pdf"}]},{"statement":"Excavated plant remains indicate rice cultivation in paddy fields supplemented by millet cultivation in neighbouring uplands, read by the authors as farmers from the Middle Yangzi adjusting practices to newly colonised territory.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Antiquity supplement abstract: paddy rice + upland millet; Middle Yangzi farmers (authors' reading)","url":"https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0003598X00049449/resource/name/S0003598X00049449sup001.pdf"}]},{"statement":"Job's tears (Coix sp.) at Baodun, dated c.2700-2000 BC in the supplement, were recovered as many fragmentary utricles plus one small caryopsis; the authors argue they were likely gathered or cultivated rather than jewellery, without distinguishing the two Coix species.","grade":"STRONGLY_SUPPORTED","sources":[{"pinpoint":"Antiquity supplement, Text S3: Job's tears finds and interpretation","url":"https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0003598X00049449/resource/name/S0003598X00049449sup001.pdf"}]},{"statement":"The supplement frames the Chengdu Plain as outside the Huanghe/Yangzi early-domestication centres, its later importance shown by second-millennium BC Sanxingdui bronzes; no direct Baodun-to-Sanxingdui descent is staged.","grade":"PROVISIONAL","sources":[{"pinpoint":"Antiquity supplement abstract: Chengdu Plain context, Sanxingdui","url":"https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0003598X00049449/resource/name/S0003598X00049449sup001.pdf"}]}],"relationships":[{"target":"sanxingdui-bronze-age-site","type":"followed_by","grade":"PROVISIONAL","type_note":"followed_by: later Sichuan Bronze Age centre on the Chengdu Plain; direct descent not staged"},{"target":"majiayao-culture","type":"related_to","grade":"PROVISIONAL","type_note":"related_to: earlier Yellow River millet-farming horizon in the broad west-China farming spread; migration route not staged as fact"}],"notes":["Search aliases: Baodun, Chengdu Plain walled sites, Xinjin Baodun (type site).","Do not stage ten-site counts, wall areas/labour estimates, culture end c.1700 BC or Majiayao-origin migration: those were search-result material, not opened here.","No coordinates: plain-wide culture, no type-site pin borrowed."],"latitude":null,"longitude":null,"coordinate_precision":"none_culture_or_region_wide","coordinate_source":"No coordinate staged: culture/region-wide record; no opened source supplied a verified exact coordinate for the whole entity; do not borrow a type-site pin.","media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Stove%2C_unearthed_from_Baodun%2C_from_2500_to_1750_BCE.jpg/1280px-Stove%2C_unearthed_from_Baodun%2C_from_2500_to_1750_BCE.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Stove,_unearthed_from_Baodun,_from_2500_to_1750_BCE.jpg","caption":"Stove, unearthed from Baodun, from 2500 to 1750 BCE","credit":"Remixia","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph","original_dimensions":[2071,2399]}],"dating_label":"c.2700–2000 BC dated type-site activity (not a settled culture-wide span)"},{"id":"zhaigou-loess-highland-shaanxi","title":"Zhaigou, Loess Highland, Shaanxi","collection":"civilisation","summary":"Yinxu period 1300-1050 BC site in Shaanxi with monumental architecture, elite burials and craft production, marked social stratification and interaction with Shang capital Anyang; authors argue peer polity, not Shang state extension, local elites wielding limited power via prestige-goods access.","modern_country":"","dating_start":-1300,"dating_end":-1050,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Site, province, period, monumental architecture, elite burials, craft production, stratification, Anyang interaction.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://antiquity.ac.uk/issues/414","pinpoint":"journal issue page with full abstract; article full text NOT opened, claims abstract-limited"}]},{"statement":"Peer polity / not Shang extension / prestige-goods power (authors' argument).","grade":"PROVISIONAL","sources":[{"url":"https://antiquity.ac.uk/issues/414","pinpoint":"journal issue page with full abstract; article full text NOT opened, claims abstract-limited"}]},{"statement":"Dimensions, tomb assemblages, discovery history, coordinates; full text owed.","grade":"UNKNOWN","sources":[{"url":"https://antiquity.ac.uk/issues/414","pinpoint":"journal issue page with full abstract; article full text NOT opened, claims abstract-limited"}]}],"media":[],"relationships":[],"notes":["2026 paper; do not label a 2026 discovery","journal issue page with full abstract; article full text NOT opened, claims abstract-limited"],"dating_label":"c.1300–1050 BC (abstract-limited; full text not opened)"},{"id":"sanam-temple-faience-workshop-napata-kush","title":"Sanam Temple faience workshop, Napata, Kush","collection":"technology","summary":"Mid-7th-century BCE faience workshop outside Sanam Temple (built by Taharqo c.690-664 BCE) at Napata: three firing pits, two mudbrick basins, ashy layers with wasters, hundreds of disk beads, vessel fragments, thousands of shells, grindstones. Authors: first securely identified Middle Napatan (c.780-656 BCE) faience workshop. Shabti mould matches workshop shabti; Griffith moulds match Nuri royal shabtis. Crushed shells as lime source; bivalve most likely Red Sea Transkeia globosa, gastropod origin uncertain.","modern_country":"","dating_start":null,"dating_end":null,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Excavation facts 2018-2020, workshop features, finds, mould matches, shell-lime recipe.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://doi.org/10.15184/aqy.2026.10434","pinpoint":"Cambridge article in full (abstract + body); CC BY 4.0 per article"}]},{"statement":"State control of procurement/labour/distribution; Red Sea supply implying territorial control or negotiation; temple personnel as producers. Authors note non-state workshops likely coexisted.","grade":"PROVISIONAL","sources":[{"url":"https://doi.org/10.15184/aqy.2026.10434","pinpoint":"Cambridge article in full (abstract + body); CC BY 4.0 per article"}]},{"statement":"Kiln superstructures, exact workshop end date, coordinates.","grade":"UNKNOWN","sources":[{"url":"https://doi.org/10.15184/aqy.2026.10434","pinpoint":"Cambridge article in full (abstract + body); CC BY 4.0 per article"}]}],"media":[],"relationships":[],"notes":["excavated 2018-2020, published 2026","Cambridge article in full (abstract + body); CC BY 4.0 per article"],"dating_label":"Early–Middle Napatan workshop; Middle Napatan period c.780–656 BCE is a period bracket, not a workshop lifespan — temple built under Taharqo c.690–664 BCE, ceramics suggest later 8th–7th to 7th–6th century BCE; exact workshop end unknown (span kept null)"},{"id":"tapeh-tyalineh-seal-impression-corpus-western-iran","title":"Tapeh Tyalineh seal-impression corpus, western Iran","collection":"discovery","summary":"Formal excavation uncovered 7,048 seal impressions, more than 200 clay figurines, several clay tokens and two cylinder seals, c.5,000 years ago / early third millennium BC; journal calls corpus unprecedented for exchange/accounting/administration/storage, indicating a major administrative centre with similarities to western Iran, Mesopotamia and Arslantepe.","modern_country":"","dating_start":-3000,"dating_end":-2000,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Counts, date bracket, comparanda as reported by journal.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"http://antiquity.ac.uk/news/2026/new-discovery-prompts-reconsideration-prehistoric-administration-and-bureaucracy","pinpoint":"Antiquity journal news release in full; article full text not opened, claims release-limited"}]},{"statement":"Major administrative centre; organised commercial exchange network.","grade":"PROVISIONAL","sources":[{"url":"http://antiquity.ac.uk/news/2026/new-discovery-prompts-reconsideration-prehistoric-administration-and-bureaucracy","pinpoint":"Antiquity journal news release in full; article full text not opened, claims release-limited"}]},{"statement":"Stratigraphy, dating method, institution detail, coordinates, DOI; full text owed. Do not call impressions writing.","grade":"UNKNOWN","sources":[{"url":"http://antiquity.ac.uk/news/2026/new-discovery-prompts-reconsideration-prehistoric-administration-and-bureaucracy","pinpoint":"Antiquity journal news release in full; article full text not opened, claims release-limited"}]}],"media":[],"relationships":[],"notes":["Antiquity journal news release in full; article full text not opened, claims release-limited"],"dating_label":"early 3rd millennium BC (c.5,000 years ago); absolute dating awaited — span is the millennium bracket, not an occupation range"},{"id":"semiyarka-bronze-age-settlement-kazakh-steppe","title":"Semiyarka Bronze Age settlement, Kazakh steppe","collection":"civilisation","summary":"140-hectare planned Late Bronze Age settlement above Irtysh River, north-eastern Kazakhstan, around 1600 BC: rectilinear earthworks, enclosed household compounds, central monumental building, likely copper/tin-bronze industrial zone with crucibles, slag and tin-bronze artefacts. Team: Toraighyrov University, UCL, Durham University.","modern_country":"","dating_start":-1600,"dating_end":-1600,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Size, location, plan elements, metallurgy finds, team, c.1600 BC as reported.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://antiquity.ac.uk/news/2025/city-seven-ravines-bronze-age-metropolis-unearthed-eurasian-steppe","pinpoint":"Antiquity journal news release in full; article full text not opened"}]},{"statement":"City status, monumental building function, exchange/regional-power centre, Altai ore link.","grade":"PROVISIONAL","sources":[{"url":"https://antiquity.ac.uk/news/2025/city-seven-ravines-bronze-age-metropolis-unearthed-eurasian-steppe","pinpoint":"Antiquity journal news release in full; article full text not opened"}]},{"statement":"Population, occupation span, coordinates, excavated vs geophysics share; full text owed.","grade":"UNKNOWN","sources":[{"url":"https://antiquity.ac.uk/news/2025/city-seven-ravines-bronze-age-metropolis-unearthed-eurasian-steppe","pinpoint":"Antiquity journal news release in full; article full text not opened"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Drone_photograph_of_the_archaeological_site_of_Semiyarka.png/1280px-Drone_photograph_of_the_archaeological_site_of_Semiyarka.png","file_page":"https://commons.wikimedia.org/wiki/File:Drone_photograph_of_the_archaeological_site_of_Semiyarka.png","caption":"Drone photograph of the archaeological site of Semiyarka, looking from the south-east to the north-west, taken in July 2018 (photograph by Peter J. Brown).","credit":"Photo by Peter J. Brown","licence":"CC BY 4.0","licence_url":"https://creativecommons.org/licenses/by/4.0","kind":"photograph","original_dimensions":[1603,1206]}],"relationships":[],"notes":["site first located early 2000s (secondary); 2025 first in-depth investigation/publication","Antiquity journal news release in full; article full text not opened"],"dating_label":"c.1600 BC (approximate; occupation span unknown)"},{"id":"melsonby-hoard-north-yorkshire","title":"Melsonby Hoard, North Yorkshire","collection":"discovery","summary":"More than 800 Iron Age items near Melsonby, buried initially assessed first century AD; found Dec 2021 by Peter Heads, excavated 2022 by Durham University with British Museum advice and Historic England funding; Southampton mu-VIS CT scanning. More than seven wagons/chariots, 28 iron tyres, harness for at least 14 ponies, three ceremonial spears, two ornate cauldrons; much burnt/broken, no human remains. British Museum curator: largest single deposit of horse harness and vehicle parts excavated in Britain (attributed).","modern_country":"","dating_start":1,"dating_end":100,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Find/excavation history, counts, object types, burning/breakage, no human remains.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.yorkshiremuseum.org.uk/news-media/latest-news/iron-age-hoard-discovery-alters-our-understanding-of-life-in-britain-2000-years-ago/","pinpoint":"Yorkshire Museum primary release in full (joint Historic England, Durham University, British Museum)"}]},{"statement":"Funerary-pyre burning, symbolic wealth destruction, elite-network ownership.","grade":"PROVISIONAL","sources":[{"url":"https://www.yorkshiremuseum.org.uk/news-media/latest-news/iron-age-hoard-discovery-alters-our-understanding-of-life-in-britain-2000-years-ago/","pinpoint":"Yorkshire Museum primary release in full (joint Historic England, Durham University, British Museum)"}]},{"statement":"Exact burial date/owner, final count, post-Mar-2025 acquisition outcome, coordinates.","grade":"UNKNOWN","sources":[{"url":"https://www.yorkshiremuseum.org.uk/news-media/latest-news/iron-age-hoard-discovery-alters-our-understanding-of-life-in-britain-2000-years-ago/","pinpoint":"Yorkshire Museum primary release in full (joint Historic England, Durham University, British Museum)"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/YORYM-0E157E_67d93bc13d2f8.jpg/1280px-YORYM-0E157E_67d93bc13d2f8.jpg","file_page":"https://commons.wikimedia.org/wiki/File:YORYM-0E157E_67d93bc13d2f8.jpg","caption":"Decorative strap junction from the Melsonby Hoard (PAS: YORYM-0E157E)","credit":"Rebecca Griffiths","licence":"CC BY 2.0","licence_url":"https://creativecommons.org/licenses/by/2.0","kind":"photograph","original_dimensions":[3780,3279]}],"relationships":[],"notes":["found Dec 2021, excavated 2022, announced 25 Mar 2025","Yorkshire Museum primary release in full (joint Historic England, Durham University, British Museum)"],"dating_label":"1st century AD (initial assessment; exact burial date unknown)"},{"id":"unknown-abydos-dynasty-king-s-tomb-anubis-mountain","title":"Unknown Abydos Dynasty king's tomb, Anubis Mountain","collection":"discovery","summary":"Found Jan 2025 nearly 23 feet underground at Anubis Mountain, Abydos: c.3,600-year-old limestone burial chamber, decorated entryway, rooms with 16-foot mudbrick vaults. Second Intermediate Period (1640-1540 BCE) Abydos Dynasty king, name unreadable due to ancient robber damage to painted hieroglyphic texts; possibly predecessor of Seneb-Kay; much larger than Seneb-Kay's tomb; in/around Neferhotep I enclosure.","modern_country":"","dating_start":-1640,"dating_end":-1540,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Discovery, architecture, period, dynasty context, damaged name texts.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.penn.museum/about/press-room/press-releases/penn-museum-and-egyptian-archaeologists-unearth-a-3-600-year-old-tomb-from-the-lost-abydos-dynasty","pinpoint":"Penn Museum primary release in full"}]},{"statement":"Predecessor of Seneb-Kay; candidate owners Senaiib/Paentjeni.","grade":"PROVISIONAL","sources":[{"url":"https://www.penn.museum/about/press-room/press-releases/penn-museum-and-egyptian-archaeologists-unearth-a-3-600-year-old-tomb-from-the-lost-abydos-dynasty","pinpoint":"Penn Museum primary release in full"}]},{"statement":"King's name, exact reign, contents/human remains (not in opened release), coordinates.","grade":"UNKNOWN","sources":[{"url":"https://www.penn.museum/about/press-room/press-releases/penn-museum-and-egyptian-archaeologists-unearth-a-3-600-year-old-tomb-from-the-lost-abydos-dynasty","pinpoint":"Penn Museum primary release in full"}]}],"media":[],"relationships":[],"notes":["found Jan 2025, announced Mar 2025","Penn Museum primary release in full"],"dating_label":"c.1640–1540 BC bracket as reported (king and exact reign unknown)"},{"id":"kach-kouch-farming-settlement-north-west-morocco","title":"Kach Kouch farming settlement, north-west Morocco","collection":"civilisation","summary":"c.1 ha limestone-outcrop site overlooking lower Oued Laou Valley, Tetouan Province, c.10 km from coast; discovered 1988, excavated 1992, resumed 2021 (INSAP/University of Barcelona). 16 radiocarbon dates: KK1 2200-2000 cal BC (sparse basal context), hiatus, KK2 stable wattle-and-daub farming settlement c.1300-900 cal BC, continuity to c.600 BC. Authors: first Bronze Age settled occupation in NW Maghreb (attributed).","modern_country":"","dating_start":-2200,"dating_end":-600,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Location, phases, radiocarbon sequence, architecture, farming economy as in opened text.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://iris.cnr.it/bitstream/20.500.14243/572963/2/Benattia%20et%20al.%202025_compressed.pdf","pinpoint":"Antiquity article PDF, abstract + body sections read; CC BY 4.0 per article"}]},{"statement":"KK1 as settled village vs episodic activity; palaeo-estuary access; route-control reading.","grade":"PROVISIONAL","sources":[{"url":"https://iris.cnr.it/bitstream/20.500.14243/572963/2/Benattia%20et%20al.%202025_compressed.pdf","pinpoint":"Antiquity article PDF, abstract + body sections read; CC BY 4.0 per article"}]},{"statement":"Population, species detail beyond opened sections, abandonment cause, coordinates.","grade":"UNKNOWN","sources":[{"url":"https://iris.cnr.it/bitstream/20.500.14243/572963/2/Benattia%20et%20al.%202025_compressed.pdf","pinpoint":"Antiquity article PDF, abstract + body sections read; CC BY 4.0 per article"}]}],"media":[{"url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Yacimiento_kach_kouch.jpg/1280px-Yacimiento_kach_kouch.jpg","file_page":"https://commons.wikimedia.org/wiki/File:Yacimiento_kach_kouch.jpg","caption":"Vista de la plataforma amesetada sobre la que se ubica el yacimiento de Kach Kouch.","credit":"HBenattia","licence":"CC BY-SA 4.0","licence_url":"https://creativecommons.org/licenses/by-sa/4.0","kind":"photograph","original_dimensions":[6000,4000]}],"relationships":[],"notes":["discovered 1988, re-excavated 2021-22, published 2025","Antiquity article PDF, abstract + body sections read; CC BY 4.0 per article"],"dating_label":"KK1 c.2200–2000 cal BC, hiatus, then KK2 c.1300–900 cal BC with continuity to c.600 BC (not continuous occupation)"},{"id":"glazkovo-culture","title":"Glazkovo culture","collection":"civilisation","summary":"Early Bronze Age mortuary tradition of Cis-Baikal hunter-gatherers around Lake Baikal and the Upper Lena, defined less by rare metal goods than by grave orientation, with fishing, seal hunting and terrestrial game diets and no domesticates except dog in the opened sequence.","modern_country":"Russia (Cis-Baikal, Siberia)","dating_start":-2650,"dating_end":-1780,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Glazkovo is the Early Bronze Age mortuary tradition of the Cis-Baikal sequence, following Late Neolithic Serovo/Isakovo traditions.","grade":"ESTABLISHED","sources":[{"url":"https://baikalproject.artsrn.ualberta.ca/wp-content/uploads/2021/02/Waters-Rist_et_al-2021-Little_Sea_LN_Stable_isotope-ARA_SS.pdf","pinpoint":"Waters Rist et al. 2021 abstract/introduction: Serovo to EBA Glazkovo, Little Sea"},{"url":"https://baikalproject.artsrn.ualberta.ca/wp-content/uploads/2020/06/White_et_al_2020_JAS_Integrated-stable-isotopic-and-radiocarbon-analyses.pdf","pinpoint":"White et al. 2020 Table 1: EBA Glazkovo after LN Isakovo/Serovo"}]},{"statement":"Dating spans differ by microregion and model: White et al. tabulate Glazkovo at c.4600-3730 mean HPD cal BP, while Waters Rist et al. give Little Sea Glazkovo at c.4955-3565 cal BP; the staged span follows White et al. only.","grade":"DISPUTED","sources":[{"url":"https://baikalproject.artsrn.ualberta.ca/wp-content/uploads/2020/06/White_et_al_2020_JAS_Integrated-stable-isotopic-and-radiocarbon-analyses.pdf","pinpoint":"White et al. 2020 Table 1: Glazkovo c.4600-3730 mean HPD cal BP"},{"url":"https://baikalproject.artsrn.ualberta.ca/wp-content/uploads/2021/02/Waters-Rist_et_al-2021-Little_Sea_LN_Stable_isotope-ARA_SS.pdf","pinpoint":"Waters Rist et al. 2021 p.2: Little Sea Glazkovo c.4955-3565 cal BP"}]},{"statement":"Hunting, gathering and fishing continued throughout the Cis-Baikal sequence, with no evidence for domesticated plants or animals other than the dog.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://baikalproject.artsrn.ualberta.ca/wp-content/uploads/2020/06/White_et_al_2020_JAS_Integrated-stable-isotopic-and-radiocarbon-analyses.pdf","pinpoint":"White et al. 2020 Table 1 note: hunting/gathering/fishing, no domesticates except dog"}]},{"statement":"Metal grave goods are rare; the defining characteristic is grave orientation along major rivers or shoreline, for example southwest-northeast in the Little Sea, roughly parallel to the shore.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://baikalproject.artsrn.ualberta.ca/wp-content/uploads/2020/06/White_et_al_2020_JAS_Integrated-stable-isotopic-and-radiocarbon-analyses.pdf","pinpoint":"White et al. 2020: rare metal, orientation along rivers/shoreline"}]},{"statement":"Glazkovo islanders in the Little Sea maintained a broadly similar seal-rich diet to Serovo islander predecessors, suggesting a specialised island seal-hunting group continued.","grade":"PROVISIONAL","sources":[{"url":"https://baikalproject.artsrn.ualberta.ca/wp-content/uploads/2021/02/Waters-Rist_et_al-2021-Little_Sea_LN_Stable_isotope-ARA_SS.pdf","pinpoint":"Waters Rist et al. 2021 abstract: Glazkovo Islanders, seal diet continuity (keeps 'suggesting')"}]},{"statement":"After c.4100 cal BP a new mainland group appears in the Little Sea with lower isotope values, less lake fish and seal and more terrestrial herbivores; many such individuals were nonlocal yet appear incorporated into local social groups.","grade":"PROVISIONAL","sources":[{"url":"https://baikalproject.artsrn.ualberta.ca/wp-content/uploads/2021/02/Waters-Rist_et_al-2021-Little_Sea_LN_Stable_isotope-ARA_SS.pdf","pinpoint":"Waters Rist et al. 2021 abstract: post-4100 cal BP mainland diet, nonlocal, incorporated"}]}],"media":[],"relationships":[],"notes":["Search aliases: Glazkovo, Glazkov, Glazkovskaya, Baikal Early Bronze Age.","No coordinates and no relationship link: culture/mortuary-tradition-wide record; no Serovo/Kitoi anchor record verified in base, so none forced.","Not staged: ethnic/language identity (Evenk/Even/Yukagir ancestry), animal-husbandry economy."],"dating_label":"c.4600–3730 mean HPD cal BP in the staged model (Little Sea model c.4955–3565 cal BP differs)"},{"id":"shangshan-culture","title":"Shangshan culture","collection":"civilisation","summary":"Early Holocene culture of the Lower Yangzi/Qiantang valley in Zhejiang (c.10,000-8,000 cal BP in the opened literature), with residential dwellings, storage pits, plant-tempered pottery and some of the earliest evidence for rice use, partly domesticated rice and rice-based fermentation.","modern_country":"China","dating_start":-8000,"dating_end":-6000,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The Shangshan culture in Zhejiang is dated c.10,000 to 8,000 cal BP and represents a region where early rice domestication emerged, though the degree of domestication remains under investigation.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11665889/","pinpoint":"Liu et al. 2024 PNAS introduction: Shangshan c.10,000-8,000 cal BP, degree under investigation"}]},{"statement":"The culture comprises 21 sites primarily along the Qiantang River valley, showing residential dwellings, storage pits, flaked and polished stone tools and pottery vessels.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11665889/","pinpoint":"Liu et al. 2024, Archaeological Background: 21 sites, dwellings, pits, tools, pottery"}]},{"statement":"Rice phytoliths from early Shangshan date to approximately 9,400 cal BP and their bulliform morphology is closer to modern domesticated than wild rice, suggesting domestication may have begun there at the start of the Holocene.","grade":"PROVISIONAL","sources":[{"url":"https://www.pnas.org/doi/full/10.1073/pnas.1704304114","pinpoint":"Zuo et al. 2017 PNAS abstract: c.9,400 cal BP, morphology, 'may have begun'"}]},{"statement":"Most Shangshan ceramics are plant-tempered with grasses including rice chaff; early-phase vessels include large basins, globular jars, cups and ring-foot bowls.","grade":"ESTABLISHED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11665889/","pinpoint":"Liu et al. 2024: plant-tempered ceramics, vessel forms and proportions"},{"url":"https://www.pnas.org/doi/full/10.1073/pnas.1704304114","pinpoint":"Zuo et al. 2017: rice remains and pottery sherds at Shangshan"}]},{"statement":"Microfossils on early-phase pottery (c.10,000-9,000 cal BP) indicate rice was a dietary staple and was brewed into fermented beverages with a qu starter containing Monascus mould and yeast, plus other cereals, acorn and lily.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11665889/","pinpoint":"Liu et al. 2024 abstract: rice staple, qu starter, Monascus/yeast, ingredients"}]},{"statement":"Subsistence was broad-spectrum, combining hunting with rice, acorn, barnyard grass, tubers and roots, rather than rice alone.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11665889/","pinpoint":"Liu et al. 2024: broad-spectrum subsistence, plant list"}]}],"media":[],"relationships":[{"target":"hemudu-neolithic-rice-village","type":"followed_by","grade":"PROVISIONAL","type_note":"followed_by: later Lower Yangzi Neolithic rice village horizon; no direct descent staged"}],"notes":["Search aliases: Shangshan, Shangshan culture, Lower Yangzi early Neolithic, Qiaotou Shangshan.","No coordinates: culture-wide record; the type-site coordinates printed in Zuo et al. are not borrowed as a culture pin.","Not staged: fully domesticated rice, single-origin-of-rice claim, paddy-field system."],"dating_label":"c.10,000–8,000 cal BP (staged c.8000–6000 BCE)"},{"id":"xianrendong-cave","title":"Xianrendong Cave","collection":"civilisation","summary":"Jiangxi cave whose earliest pottery-bearing contexts date to 20,000-19,000 cal BP, made by mobile Late Glacial foragers some ten millennia before farming villages in China. The staged span is the earliest sherd horizon only, not the cave's whole occupation history.","modern_country":"China","dating_start":-18000,"dating_end":-17000,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Radiocarbon ages for the archaeological contexts of the earliest Xianrendong sherds are 20,000 to 19,000 calendar years before present, in securely dated stratigraphic contexts of c.20,000 cal BP.","grade":"ESTABLISHED","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/22745428/","pinpoint":"Wu et al. 2012 Science abstract: 20,000-19,000 cal BP contexts"},{"url":"https://file.moc.gov.tw/001/Upload/OldFiles/AdminUploads/files/201807/423.pdf","pinpoint":"Cohen 2013 abstract: securely dated contexts c.20,000 cal BP"}]},{"statement":"The pottery was produced by mobile foragers who hunted and gathered during the Late Glacial Maximum, in otherwise Late Palaeolithic contexts with no evidence of plant cultivation.","grade":"ESTABLISHED","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/22745428/","pinpoint":"Wu et al. 2012 abstract: mobile foragers, Late Glacial Maximum"},{"url":"https://file.moc.gov.tw/001/Upload/OldFiles/AdminUploads/files/201807/423.pdf","pinpoint":"Cohen 2013 abstract: Late Paleolithic contexts, no plant cultivation"}]},{"statement":"The vessels may have served as cooking devices.","grade":"PROVISIONAL","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/22745428/","pinpoint":"Wu et al. 2012 abstract: 'may have served as cooking devices'"}]},{"statement":"The early date puts pottery making and use 10 millennia or more before the emergence of agriculture / sedentary Early Neolithic villages in China.","grade":"ESTABLISHED","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/22745428/","pinpoint":"Wu et al. 2012 abstract: 10 millennia or more before agriculture"},{"url":"https://file.moc.gov.tw/001/Upload/OldFiles/AdminUploads/files/201807/423.pdf","pinpoint":"Cohen 2013: ten millennia before sedentary Early Neolithic villages"}]},{"statement":"Early pottery in East Asia persisted at low, episodic scale from the Last Glacial Maximum to the Early Holocene, in small amounts at few sites.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://file.moc.gov.tw/001/Upload/OldFiles/AdminUploads/files/201807/423.pdf","pinpoint":"Cohen 2013 abstract/introduction: low-scale episodic early pottery"}]},{"statement":"Whether East Asian pottery had a single invention and spread or multiple independent inventions remains an open question in the opened review.","grade":"PROVISIONAL","sources":[{"url":"https://file.moc.gov.tw/001/Upload/OldFiles/AdminUploads/files/201807/423.pdf","pinpoint":"Cohen 2013: single vs multiple invention questions remain"}]}],"media":[],"relationships":[],"notes":["Search aliases: Xianrendong, Xianren Cave, Xianrendong Cave Jiangxi.","No coordinates: no sourced coordinate opened in this lane; no pin guessed.","Not staged: rice cultivation/domestication at the cave, permanent settlement, 'oldest pottery forever' as an unqualified present-day superlative beyond the opened papers' wording."],"dating_label":"earliest pottery contexts 20,000–19,000 cal BP (staged c.18000–17000 BCE)"},{"id":"kulli-culture","title":"Kulli culture","collection":"civilisation","summary":"Southern Balochistan culture contemporary with the Harappan/Indus civilisation, known from mound settlements such as Nindowari, painted ceramics with animal friezes, figurines, dam-associated irrigation and exchange with Indus sites. Claims are capped provisional: one opened review synthesis only.","modern_country":"Pakistan","dating_start":-2600,"dating_end":-1900,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The opened review dates Kulli to c.2600-1900 BCE and names important sites including Kulli (Kolwa), Nindowari (Wadd), Mehi (Awaran), Edith Shahr and Niai Buthi (Las Bela), with southern Balochistan as its home.","grade":"PROVISIONAL","sources":[{"url":"http://pu.edu.pk/images/journal/history/PDF-FILES/68_57_1_20.pdf","pinpoint":"Hussain et al. 2020 pp.739-740: c.2600-1900 BCE, site list, southern Balochistan"}]},{"statement":"Chronology has earlier roots in the same review: Adam Buthi is called the earliest Kulli site at c.3000 BCE and Nausharo Period ID ceramics are claimed as Kulli-ware prototypes at c.2700-2600 BCE, so the staged span is the developed culture, not its claimed antecedents.","grade":"DISPUTED","sources":[{"url":"http://pu.edu.pk/images/journal/history/PDF-FILES/68_57_1_20.pdf","pinpoint":"Hussain et al. 2020 p.740: Adam Buthi c.3000 BCE, Nausharo prototypes c.2700-2600 BCE"}]},{"statement":"Nindowari is the only Kulli site excavated to a large extent, and many aspects of the culture are missing because of limited excavation.","grade":"PROVISIONAL","sources":[{"url":"http://pu.edu.pk/images/journal/history/PDF-FILES/68_57_1_20.pdf","pinpoint":"Hussain et al. 2020 p.739: Nindowari only large-scale excavation, lacunae"}]},{"statement":"Settlements include small villages and large towns, some with houses in rows, streets and lanes in grid pattern, paving, stairs to terraces and large public buildings.","grade":"PROVISIONAL","sources":[{"url":"http://pu.edu.pk/images/journal/history/PDF-FILES/68_57_1_20.pdf","pinpoint":"Hussain et al. 2020 p.741: villages/towns, grid streets, public buildings"}]},{"statement":"Subsistence combined cultivated cereals including wheat and barley, dates and pastoralism with irrigation, with settlements associated with dams used to catch, divert and impound water and deposit silt.","grade":"PROVISIONAL","sources":[{"url":"http://pu.edu.pk/images/journal/history/PDF-FILES/68_57_1_20.pdf","pinpoint":"Hussain et al. 2020 p.741: cereals, pastoralism, dam irrigation"}]},{"statement":"Painted ceramics are divided into Early Kulli (Kulli A, Nindowari Period II) and Late Kulli-Mehi (Kulli B, Period III), with humped-bull, feline and caprid friezes; Indus seals/weights occur at Kulli sites and Kulli ceramics occur in upper levels at Mohenjo-daro.","grade":"PROVISIONAL","sources":[{"url":"http://pu.edu.pk/images/journal/history/PDF-FILES/68_57_1_20.pdf","pinpoint":"Hussain et al. 2020 pp.741-743: Kulli A/B, animal friezes, seals/weights, Mohenjo-daro ceramics"}]}],"media":[],"relationships":[{"target":"mohenjo-daro","type":"trade_link","grade":"PROVISIONAL","type_note":"trade_link: exchange of goods/ideas and Kulli ceramics at Mohenjo-daro per opened review; not political incorporation"}],"notes":["Search aliases: Kulli, Kulli culture, Nindowari, Kulli-Mehi.","No coordinates: culture-wide record; no Nindowari pin borrowed.","Not staged: 'complete civilisation' status (opened review argues semi-civilisation at most), writing system, city status of Nindowari as fact."],"dating_label":"c.2600–1900 BCE developed culture in the opened review (earlier roots claimed c.3000 and c.2700–2600 BCE)"},{"id":"jama-coaque-culture","title":"Jama-Coaque culture","collection":"civilisation","summary":"Coastal Ecuadorian tradition of northern Manabi famed for fine anthropomorphic and zoomorphic ceramics with lavish post-fire colour, mound-centred communities and specialised potters. Dating span is disputed between a long tradition to the Spanish conquest and a shorter Regional Developmental horizon.","modern_country":"Ecuador","dating_start":-240,"dating_end":1532,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Dating is disputed in the opened sources: Sanchez-Polo et al. give Jama-Coaque pottery from c.240 BC until the Spanish Conquest of AD 1532, while the Met places Jama-Coaque among coastal traditions of 300 BCE-600 CE with illustrated pieces dated 240 BCE-450 CE; the staged span follows the longer claim only.","grade":"DISPUTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6389961/","pinpoint":"Sanchez-Polo et al. 2019 abstract/introduction: c.240 BC-AD 1532"},{"url":"https://WWW.METMUSEUM.ORG/essays/power-coastal-ecuador","pinpoint":"Met Heilbrunn essay: traditions 300 BCE-600 CE, Jama-Coaque piece 240 BCE-450 CE"}]},{"statement":"Jama-Coaque occupied about 250 km of coastline between Bahia de Caraquez and Cabo de San Francisco.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6389961/","pinpoint":"Sanchez-Polo et al. 2019 introduction: 250 km coastline"}]},{"statement":"Its artists produced fine anthropomorphic and zoomorphic ceramics with complex representations of personages, daily activities and ceremonial events.","grade":"ESTABLISHED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6389961/","pinpoint":"Sanchez-Polo et al. 2019 abstract: anthropomorphic/zoomorphic pottery"},{"url":"https://WWW.METMUSEUM.ORG/essays/power-coastal-ecuador","pinpoint":"Met essay: fine ceramics, personages, activities, ceremonies"}]},{"statement":"The sophistication of the ceramics suggests specialised artisans dedicated exclusively to pottery crafting in these communities.","grade":"PROVISIONAL","sources":[{"url":"https://WWW.METMUSEUM.ORG/essays/power-coastal-ecuador","pinpoint":"Met essay: 'suggest' specialised artisans"}]},{"statement":"In Jama-Coaque society priests were usually represented with ritual paraphernalia while political leaders (caciques/curacas) carried a staff of power, which may indicate a separation of political and religious authority.","grade":"PROVISIONAL","sources":[{"url":"https://WWW.METMUSEUM.ORG/essays/power-coastal-ecuador","pinpoint":"Met essay: priests vs caciques, 'may indicate' separation"}]},{"statement":"Archaeometry found iron-oxide nanostructures in all investigated Jama-Coaque colour pigments, suggesting a shared volcanic source material for their clay, absent from sampled Tumaco-La Tolita and Bahia pigments; most Ecuadorian pottery available lacks archaeological context because of looting.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6389961/","pinpoint":"Sanchez-Polo et al. 2019 abstract/introduction: nanostructures, volcanic source, looting/context loss"}]}],"media":[],"relationships":[{"target":"chorrera-culture","type":"preceded_by","grade":"PROVISIONAL","type_note":"preceded_by: earlier Ecuadorian Late Formative horizon in same coastal sequence; no direct descent staged"}],"notes":["Search aliases: Jama-Coaque, Jama Coaque, Jama-Coaque culture, San Isidro Jama.","No coordinates: culture-wide coastal record; no San Isidro pin borrowed (San Isidro not source-opened in this lane).","Not staged: Mesoamerican origin/contact, single unified state, San Isidro mound dimensions."],"dating_label":"disputed: c.240 BC–AD 1532 in one scheme; coastal traditions 300 BCE–600 CE with pieces 240 BCE–450 CE in the Met framing"},{"id":"vicus-culture","title":"Vicus culture","collection":"civilisation","summary":"Far north-coast Peruvian culture of the upper Piura Valley, known from Cerro Vicus ceremonial architecture, negative/resist-painted ceramics and accomplished gold and copper metalwork, with unresolved relations to Gallinazo and Moche neighbours.","modern_country":"Peru","dating_start":-100,"dating_end":700,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Dating is disputed/composite in the opened sources: Encyclopedia.com believes Vicus began about AD 100 and continued until AD 500-700, while Met Vicus objects are dated 100 BCE-AD 500; the staged span is the union, not a settled chronology.","grade":"DISPUTED","sources":[{"url":"https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/vicus","pinpoint":"Encyclopedia.com Vicus: c.AD 100 to AD 500-700"},{"url":"https://www.metmuseum.org/art/collection/search/316709","pinpoint":"Met object 1991.419.49: Vicus, 100 BCE-AD 500"}]},{"statement":"Vicus inhabited the upper Piura Valley on the far north coast of Peru, near Piura and the modern Ecuador border.","grade":"PROVISIONAL","sources":[{"url":"https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/vicus","pinpoint":"Encyclopedia.com: upper Piura Valley, far north coast"},{"url":"https://www.metmuseum.org/art/collection/search/316709","pinpoint":"Met: far north coast near Piura/Ecuador border"}]},{"statement":"Until the late 1980s most Vicus material was ceramics excavated by grave robbers seeking gold; the Upper Piura Archaeological Project (1987-1990) excavated public and domestic architecture between Cerro Vicus and Loma Negra.","grade":"PROVISIONAL","sources":[{"url":"https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/vicus","pinpoint":"Encyclopedia.com: grave robbers, Upper Piura Project 1987-1990"}]},{"statement":"A large ceremonial site at Cerro Vicus features a trapezoidal structure with a central ramp and four terrace levels; public architecture used rows of wooden posts with braided cord, cane framework and clay mortar.","grade":"PROVISIONAL","sources":[{"url":"https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/vicus","pinpoint":"Encyclopedia.com: Cerro Vicus trapezoidal structure, post/cane/clay architecture"}]},{"statement":"Vicus ceramics are best known for negative (resist) painted and burnished surfaces and white paint on red clay, with influences from the Ecuadorian coast, southern Colombia, Gallinazo and Moche.","grade":"PROVISIONAL","sources":[{"url":"https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/vicus","pinpoint":"Encyclopedia.com: negative painting, white-on-red, influences"}]},{"statement":"Vicus metalsmiths excelled at repousse ornaments, often featuring felines and birds; a Met gold nose ornament is 71.3% gold, 19.3% silver and 9.4% copper.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.metmuseum.org/art/collection/search/316709","pinpoint":"Met nose ornament essay/details: repousse, felines/birds, alloy percentages"}]}],"media":[],"relationships":[{"target":"moche-civilisation","type":"contemporary_with","grade":"PROVISIONAL","type_note":"contemporary_with: contemporaneous north-coast neighbour; relationship unresolved in opened source"}],"notes":["Search aliases: Vicus, Vicús, Cerro Vicus, Upper Piura.","No coordinates: culture-wide record; no Cerro Vicus pin borrowed.","Not staged: agriculture/irrigation specifics, whistling vessels, Tallan succession, Moche political control."],"dating_label":"disputed composite union: about AD 100 to AD 500–700 in one source, objects 100 BCE–AD 500 in the Met (not a settled chronology)"},{"id":"kansyore-tradition","title":"Kansyore tradition","collection":"civilisation","summary":"East African ceramic tradition of lake- and river-shore fisher-foragers around Lake Victoria and beyond, first documented on Kansyore Island in the Kagera valley, with comb-stamped and punctate pottery, shell middens and a long, discontinuous and contested date range; western Ugandan evidence adds farming and herding.","modern_country":"Kenya, Uganda and Tanzania","dating_start":-6000,"dating_end":500,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Kansyore was first documented on Kansyore Island in the Kagera River valley between Uganda and NW Tanzania, its ceramics marked by comb stamping and punctate decoration alongside Urewe and other wares.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09583-8","pinpoint":"Schmidt et al. 2024, Archaeological Issues: Kansyore Island type site, comb/punctate ceramics"}]},{"statement":"Continuity over the staged span is disputed: dates run from c.6000-5500 BC at Pondo/Pundo and 1300-1200 BC at Usare, with proposed early (6000-5000 cal BC) and later (c.1000 cal BC-AD 500) subdivisions and reluctance to treat Kansyore as one continuous culture over thousands of years.","grade":"DISPUTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09583-8","pinpoint":"Schmidt et al. 2024: date range, early/later subdivisions, continuity problem"}]},{"statement":"Western Kenyan Kansyore sites associate with waterways and shell mounds along Lake Victoria shores and feeder streams, supporting a hunting, fishing and foraging economy with seasonal use of shellfish and fish runs.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09583-8","pinpoint":"Schmidt et al. 2024: waterways, shell mounds, fishing/foraging, seasonal rounds"}]},{"statement":"At Kakapel Rockshelter, ceramic-producing fisher-foragers of the Kansyore tradition occupy Phase I from c.9000 to 3900 cal BP, before Early Iron Age Urewe-style farming groups c.2300-1800 cal BP.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://europepmc.org/articles/PMC11335020","pinpoint":"Goldstein et al. 2024: Kakapel Phase I Kansyore c.9000-3900 cal BP, Phase II Urewe"}]},{"statement":"In the Ndali Crater Lakes region of western Uganda, Kansyore evidence incorporates pastoralism and grain agriculture alongside hunting and gathering, challenging a purely hunter-fisher-gatherer characterisation there.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09583-8","pinpoint":"Schmidt et al. 2024: NCLR Kansyore pastoralism/agriculture"}]},{"statement":"Domestic stock herding adoption in the Lake Victoria Kansyore context is argued as early as the mid-third millennium cal BC, while the Kakapel sequence shows later crop/livestock packages arriving piecemeal rather than as one package.","grade":"PROVISIONAL","sources":[{"url":"https://link.springer.com/article/10.1007/s10437-024-09583-8","pinpoint":"Schmidt et al. 2024: herding by mid-3rd millennium cal BC (argued)"},{"url":"https://europepmc.org/articles/PMC11335020","pinpoint":"Goldstein et al. 2024 abstract: domesticates changed over time, not single package"}]}],"media":[],"relationships":[{"target":"urewe-culture","type":"followed_by","grade":"PROVISIONAL","type_note":"followed_by: Kakapel/Lake Victoria transition from Kansyore fisher-foragers to Urewe Early Iron Age groups; regional, not universal descent"}],"notes":["Search aliases: Kansyore, Kansyore pottery, Kansyore Island, Oltome facies (not exact synonym).","No coordinates: multi-country tradition; no Kansyore Island pin borrowed.","Not staged: single ethnic/language identity, Bantu identity for Kansyore, uniform economy across all regions."],"dating_label":"disputed continuity: early c.6000–5000 cal BC and later c.1000 cal BC–AD 500 subdivisions proposed (staged span is the outer envelope, not continuous occupation)"},{"id":"ingombe-ilede","title":"Ingombe Ilede","collection":"civilisation","summary":"Zambezi cemeteries just north of the river near the Zambia-Zimbabwe border, whose richly appointed Central Cemetery burials held copper cross ingots, gold, bronze, ironwork and imported Indian Ocean beads, now directly dated from the 14th to 17th centuries with the richer burials no earlier than the mid-15th century.","modern_country":"Zambia","dating_start":1300,"dating_end":1665,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Ingombe Ilede lies just north of the Zambezi River near the Zambia-Zimbabwe border and has often been seen as a trading station connected to Central Africa, the Zimbabwe Plateau and the Indian Ocean.","grade":"PROVISIONAL","sources":[{"url":"https://link.springer.com/article/10.1007/s10963-025-09194-4","pinpoint":"Killick et al. 2025 abstract/introduction: north of Zambezi, trading-station interpretation"}]},{"statement":"Rescue excavation in 1960 recovered 11 Central Cemetery burials, some with elaborate ironwork, X-shaped copper ingots, strung copper, gold and imported glass beads, bangles, clay pots and marine shells; a Southern Cemetery held mostly infants and young children.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10963-025-09194-4","pinpoint":"Killick et al. 2025 introduction: 1960 Central Cemetery, grave goods, Southern Cemetery"}]},{"statement":"A fibre core from a bangle in burial 10 dates to AD 1296-1401 (95%), within the period dominated by Great Zimbabwe, and burial 10 appears to be the earliest Central Cemetery burial.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10963-025-09194-4","pinpoint":"Killick et al. 2025: burial 10 Beta-620356 AD 1296-1401, earliest"}]},{"statement":"The richer Central Cemetery burials were interred no earlier than the mid-15th century; cloth from burials 3 and 8 dates AD 1480-1640 and other new dates plot c.AD 1445-1665.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10963-025-09194-4","pinpoint":"Killick et al. 2025 abstract/results: richer burials mid-15th c. or later, cloth and fibre dates"}]},{"statement":"By then copper from the Central African Copperbelt 500-700 km north and tin from the Bushveld Large Igneous Province 900-1000 km south had reached northern Zimbabwe for at least two centuries; the rich burials are a late phase of longstanding Copperbelt-to-Zimbabwe-Plateau copper trade.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://link.springer.com/article/10.1007/s10963-025-09194-4","pinpoint":"Killick et al. 2025 abstract: Copperbelt copper, Bushveld tin, late-phase trade"}]},{"statement":"At time of writing no village sites had been located at Ingombe Ilede, and its distinctive pottery is generally agreed to derive from traditions in present northern Zambia or southern DR Congo.","grade":"PROVISIONAL","sources":[{"url":"https://link.springer.com/article/10.1007/s10963-025-09194-4","pinpoint":"Killick et al. 2025 introduction: no village located, pottery derivation generally agreed"}]}],"media":[],"relationships":[{"target":"great-zimbabwe","type":"trade_link","grade":"PROVISIONAL","type_note":"trade_link: burial 10 within Great Zimbabwe-dominated period, richer burials later; connection via copper/gold/bead networks, not political control staged"},{"target":"mutapa-empire","type":"contemporary_with","grade":"PROVISIONAL","type_note":"contemporary_with: later burials overlap Mutapa-era Zambezi trade in opened discussion"}],"notes":["Search aliases: Ingombe Ilede, Ing'ombe Ilede, Ng'ombe Ilede.","No coordinates: no sourced coordinate opened in this lane; no pin guessed.","Not staged: salt as chief trade good, slave trade, Portuguese manufacture of grave goods, 7th-11th century occupation as fact."],"dating_label":"Central Cemetery burials: earliest dated AD 1296–1401, richer burials no earlier than mid-15th century, other dates c.AD 1445–1665 (staged 1300–1665)"},{"id":"palau-earthworks-babeldaob","title":"Palau earthworks (Babeldaob)","collection":"civilisation","summary":"Earthwork Era landscape of Babeldaob, Palau, where clusters of step-terraces, crowns, ditches and platforms shaped at least a fifth of the island and defined sociopolitical districts for over a millennium, centuries before monumental architecture in most other Pacific island societies.","modern_country":"Palau","dating_start":-450,"dating_end":850,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Earthwork construction began by c.2400 BP or a little earlier, beginning an Earthwork Era divided into Early, Middle and Late phases; by c.1200 BP earthwork districts were no longer the cultural focal point, though minor inland construction continued.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.researchgate.net/profile/Jolie-Liston-2/publication/259683038_Cultural_Chronology_of_Earthworks_in_Palau_Western_Micronesia/links/59d80ecba6fdcc2aad065416/Cultural-Chronology-of-Earthworks-in-Palau-Western-Micronesia.pdf","pinpoint":"Liston 2009 abstract: 131 dates, 31 sites, construction by c.2400 BP, decline by c.1200 BP"}]},{"statement":"Earth architecture supported most community activities for more than 1200 years, c.2400-1100 cal BP, shaping an estimated minimum 64 km2 (20.4%) of Babeldaob in 10 clusters of modified terrain.","grade":"ESTABLISHED","sources":[{"url":"https://press-files.anu.edu.au/downloads/press/n9214/html/ch07.xhtml","pinpoint":"Liston ANU chapter, Earthworks in Palau: c.2400-1100 cal BP, 64 km2/20.4%, 10 clusters"},{"url":"https://www.researchgate.net/profile/Jolie-Liston-2/publication/259683038_Cultural_Chronology_of_Earthworks_in_Palau_Western_Micronesia/links/59d80ecba6fdcc2aad065416/Cultural-Chronology-of-Earthworks-in-Palau-Western-Micronesia.pdf","pinpoint":"Liston 2009: earthworks minimum 20% of Babeldaob, ten largest clusters"}]},{"statement":"Between c.2050 and 1750 BP extensive modified-terrain clusters, each defining a sociopolitical district, contained structures of monumental proportions, centuries before monumental architecture in most other Pacific island societies.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.researchgate.net/profile/Jolie-Liston-2/publication/259683038_Cultural_Chronology_of_Earthworks_in_Palau_Western_Micronesia/links/59d80ecba6fdcc2aad065416/Cultural-Chronology-of-Earthworks-in-Palau-Western-Micronesia.pdf","pinpoint":"Liston 2009 abstract: c.2050-1750 BP monumental district clusters"}]},{"statement":"Components include step-terraces up to 5-6 m high, ditches, embankments, platforms, bermed basins, raised paths and steep-sided flat-topped crowns rising up to 10 m.","grade":"ESTABLISHED","sources":[{"url":"https://press-files.anu.edu.au/downloads/press/n9214/html/ch07.xhtml","pinpoint":"ANU chapter: step-terraces to 5 m, crowns to 10 m, component list"},{"url":"https://www.researchgate.net/profile/Jolie-Liston-2/publication/259683038_Cultural_Chronology_of_Earthworks_in_Palau_Western_Micronesia/links/59d80ecba6fdcc2aad065416/Cultural-Chronology-of-Earthworks-in-Palau-Western-Micronesia.pdf","pinpoint":"Liston 2009 pp.58-59: structure types, terrace/ditch and crown dimensions"}]},{"statement":"Earthworks held burials and habitations and served water management, trails, cultivation, defence and ceremonial roles, while as a whole symbolising the status of the hereditary unit or leader occupying each complex and district.","grade":"PROVISIONAL","sources":[{"url":"https://press-files.anu.edu.au/downloads/press/n9214/html/ch07.xhtml","pinpoint":"ANU chapter: integrated system, practical uses, status symbolism"}]},{"statement":"During earthwork construction and occupation there is no direct evidence of conflict in weapons or burials with trauma, and few traditional narratives link earth structures with warfare, despite long-standing defensive interpretations of crowns and ditches.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://press-files.anu.edu.au/downloads/press/n9214/html/ch07.xhtml","pinpoint":"ANU chapter introduction: no direct conflict evidence c.2400-1100 cal BP"}]}],"media":[],"relationships":[{"target":"yap-rai-stone-money-palau-quarries","type":"geographic_proximity","grade":"PROVISIONAL","type_note":"geographic_proximity: same Palau archipelago; Yap rai quarrying is a separate, later phenomenon, no continuity staged"}],"notes":["Search aliases: Palau earthworks, Babeldaob terraces, Palau crowns, Earthwork Era Palau.","No coordinates: island-wide landscape record; no single-complex pin borrowed.","Not staged: wholesale abandonment (explicitly denied in Liston 2009), taro-terrace function as proven, warfare as established fact."],"dating_label":"Earthwork Era c.2400–1100 cal BP (staged c.450 BCE–850 CE; minor inland construction continued later)"},{"id":"curak-copper-mine-jarmovac-serbia","title":"Curak copper mine, Jarmovac Valley, Serbia","collection":"discovery","summary":"Fourth-millennium BC copper mine in the Jarmovac Valley near Priboj, south-west Serbia, published 2025: a 12 x 9 m open cast (max c.3 m deep) with a c.3 m Western Drift, hammer stones and antler tools in mining residues. Radiocarbon/Bayesian modelling places a first Final Chalcolithic exploitation episode probably starting 3800-3500 cal BC, during the supposed Balkan copper 'bust'; authors argue fewer artefacts need not mean societal collapse. Lead-isotope/trace-element provenance did NOT match the analysed Balkan artefact set, so where Curak ore went is unresolved.","modern_country":"Serbia","dating_start":-3800,"dating_end":-3500,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Curak open cast is 12 m N-S by 9 m E-W, max c.3 m deep, at 485-491 m asl on the northern bank of the Jarmovac stream; Western Drift c.3 m long, up to 3.5 m wide, with hammer stones, antler tools and charcoal in mining residues.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://durham-repository.worktribe.com/preview/4127349/4126781AOV.pdf","pinpoint":"Thomas et al. Antiquity 2025, DOI 10.15184/aqy.2025.66, full PDF opened: Curak topography/mine/Western Drift sections"}]},{"statement":"Radiocarbon samples MAMS-23994/23995 (charcoal, 3904-3702 and 3893-3697 cal BC at 95.4%) and Bayesian modelling give a probable first-episode start 3800-3500 BC; a second episode is modelled c.2900-2350 BC from a single charcoal sample.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://durham-repository.worktribe.com/preview/4127349/4126781AOV.pdf","pinpoint":"Table 1 radiocarbon data + Bayesian modelling paragraph; second episode single-sample, treat cautiously"}]},{"statement":"Authors argue Curak is direct evidence of central Balkan copper extraction c.3800 cal BC in the apparent downturn, challenging boom-and-bust/collapse readings in favour of visibility bias / widening Balkan influence.","grade":"PROVISIONAL","sources":[{"url":"https://durham-repository.worktribe.com/preview/4127349/4126781AOV.pdf","pinpoint":"Abstract + discussion: authors' argument, single-team interpretation"}]},{"statement":"Lead-isotope and trace-element analyses of Jarmovac ores show no consistent correlation with the c.200 analysed Balkan artefacts (c.5000-3200 BC); ore destination and any pre-fourth-millennium exploitation are unresolved.","grade":"UNKNOWN","sources":[{"url":"https://durham-repository.worktribe.com/preview/4127349/4126781AOV.pdf","pinpoint":"Provenance analysis section: inconclusive, explicitly stated"}]},{"statement":"Coordinates are not pinned here: a coordinate string in the PDF text layer was garbled on extraction, so no numeric pin is asserted.","grade":"UNKNOWN","sources":[{"url":"https://durham-repository.worktribe.com/preview/4127349/4126781AOV.pdf","pinpoint":"Honest-plate/coordinate note; integrator to read Figure 1 / p.4 of PDF before pinning"}]}],"media":[],"relationships":[{"target":"vinca-symbols","type":"context","grade":"PROVISIONAL"}],"notes":["Published Antiquity 99(406):935-955, online 23 Jun 2025, DOI 10.15184/aqy.2025.66; CC BY 4.0 per article - figures usable after per-figure check; media honest-none in this lane.","Date honesty: old workings reported 1937, medieval shafts found 2007, prehistoric open cast identified 2007, excavated 2013 - 2025 is publication, not discovery year.","Dating fields are probable first-episode start window only; modelled start/end ranges are wider (start c.4132-3655, end 3649-3117 cal BC at 95.4%)."],"dating_label":"first mining episode modelled start 3800–3500 BC (a second episode c.2900–2350 BC is modelled from a single charcoal sample)"},{"id":"wadi-nafun-collective-tomb-dm28-46-oman","title":"Wadi Nafun collective Neolithic tomb DM28.46, Oman","collection":"discovery","summary":"Newly discovered collective grave DM28.46 on the western edge of Wadi Nafun, Oman, published 2025: two circular mounds (only Mound 1 fully excavated), 1.5 m-thick limestone/dolomite slab wall, oval chamber 6 x 5.5 m, remains of more than 70 individuals of both sexes/all ages deposited after decomposition, skulls along walls. Bayesian modelling of reservoir-corrected radiocarbon dates puts use at more than 300 years in the first half of the fifth millennium BC. Authors call it the first/oldest collective Neolithic megalithic tomb of its kind in Oman/South Arabia (attributed superlative).","modern_country":"Oman","dating_start":-5000,"dating_end":-4500,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Mound DM28.46 comprises two circular mounds; Mound 1 fully excavated, chamber 6 m E-W by 5.5 m N-S, up to 1 m deep, five stelae in western access/ritual area, crescent-pattern depositions with skulls along walls and long bones to centre.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/first-collective-neolithic-megalithic-tomb-in-oman/2A4255B121AD8129691E3DD772C365D5","pinpoint":"Danielisova et al. Antiquity 2025, DOI 10.15184/aqy.2025.10146, Cambridge article opened in full: collective grave section"}]},{"statement":"Minimum number of individuals is more than 70, both sexes and all ages; two articulated older males at the lowest level opposite the entrance may have held a special role.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/first-collective-neolithic-megalithic-tomb-in-oman/2A4255B121AD8129691E3DD772C365D5","pinpoint":"Collective grave section; special-role reading is authors' suggestion"}]},{"statement":"Radiocarbon on charcoal, marine shell and human bioapatite shows a marine reservoir effect up to 600 years; reservoir-corrected Bayesian modelling indicates use for more than 300 years in the first half of the fifth millennium BC.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/first-collective-neolithic-megalithic-tomb-in-oman/2A4255B121AD8129691E3DD772C365D5","pinpoint":"Dating paragraph; dating fields here are the half-millennium bracket, not exact endpoints"}]},{"statement":"Strontium/oxygen isotopes suggest bone clusters came from varying locations up to 50 km away with frequent childhood/adolescent movement; diet mixed terrestrial/marine with high marine-trophic protein signal.","grade":"PROVISIONAL","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/first-collective-neolithic-megalithic-tomb-in-oman/2A4255B121AD8129691E3DD772C365D5","pinpoint":"Lifestyle section: preliminary isotopic analysis, collagen impossible, further dental/calculus work planned"}]},{"statement":"Mound 2 is not fully excavated; exact construction/end dates, coordinates and the social identity of the burial community are not established.","grade":"UNKNOWN","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/first-collective-neolithic-megalithic-tomb-in-oman/2A4255B121AD8129691E3DD772C365D5","pinpoint":"Only Mound 1 fully excavated; no numeric coordinates read in opened article"}]}],"media":[],"relationships":[],"notes":["Published Antiquity 99(408):e54, online 15 Aug 2025, DOI 10.15184/aqy.2025.10146; excavation ID DM28.46; media honest-none, per-figure licence check owed.","Superlative 'first/oldest of its kind in South Arabia' stays attributed to authors, never bare."],"dating_label":"first half of the 5th millennium BC, use for more than 300 years (reservoir-corrected Bayesian model; staged 5000–4500 BCE is the half-millennium bracket)"},{"id":"tel-dor-iron-age-ship-cargoes","title":"Tel Dor Iron Age ship cargoes (Dor M, L1, L2)","collection":"discovery","summary":"Three submerged Iron Age cargoes excavated 2023-2024 in the Dor/Tantura Lagoon at Tel Dor, Carmel Coast, published 2025 - authors: first Iron Age cargoes found in an anchorage/port-city context in Israel, only up to 25% of the sandbar excavated. Dor M (12th-11th c. BC): rare Iron I storage jars, ballast pile, stone anchor with apparent Cypro-Minoan sign. Dor L1 (late 9th-early 8th c. BC): Phoenician-style storage jars, thin-walled bowls. Dor L2 (late 7th-early 6th c. BC): basket-handle amphorae, nine iron blooms (5.10-10.45 kg), wood-and-lead anchor stock, ballast.","modern_country":"Israel","dating_start":-1100,"dating_end":-600,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"2023-2024 University of Haifa/UC San Diego excavations (Yasur-Landau & Levy) located three submerged cargoes in Dor Lagoon; only up to 25% of the sandbar excavated, work ongoing, finds from top 0.3 m of deposit.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/iron-age-ship-cargoes-from-the-harbour-of-dor-israel/D44019724498E1221A1E026E25FFEA04","pinpoint":"Yasur-Landau et al. Antiquity 2025, DOI 10.15184/aqy.2025.71, Cambridge article opened: introduction/methods, loci L23.004-L24.019"}]},{"statement":"Dor L2 (Iron IIC, 7th-6th c. BC) contained basket-handle amphorae, nine iron blooms 5.10-10.45 kg, a 2.05 m wood-and-lead anchor stock and non-local ballast stones; Dor L1 (late 9th-early 8th c. BC) contained Phoenician-style jars and thin-walled bowls, one grape-seed date 810-775 cal BC at 95.4%.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/iron-age-ship-cargoes-from-the-harbour-of-dor-israel/D44019724498E1221A1E026E25FFEA04","pinpoint":"Dor L2 and Dor L1 sections with locus-level detail"}]},{"statement":"Dor M is a scattered 12th-11th c. BC cargo: rare Iron I Pedrazzi Type 5.2 storage jars, 6 x 2 m ballast pile in L24.013, stone anchor incised with apparent Cypro-Minoan sign CM 102 Variant 7, possible Hieratic/Cypro-Minoan dipinti on jars.","grade":"PROVISIONAL","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/iron-age-ship-cargoes-from-the-harbour-of-dor-israel/D44019724498E1221A1E026E25FFEA04","pinpoint":"Dor M section: script identifications hedged by authors ('appears', 'perhaps')"}]},{"statement":"Authors read the sequence as expanding/contracting Mediterranean connectivity: Dor M Egypt/Cyprus links, L1 restricted interaction under Israelite rule, L2 wider imperial-era network under Assyrian/Babylonian domain.","grade":"PROVISIONAL","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/iron-age-ship-cargoes-from-the-harbour-of-dor-israel/D44019724498E1221A1E026E25FFEA04","pinpoint":"Discussion/conclusions: authors' historical interpretation"}]},{"statement":"Hull remains, full cargo inventories and exact interaction zones are not yet established; most of the deposit is unexcavated.","grade":"UNKNOWN","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/iron-age-ship-cargoes-from-the-harbour-of-dor-israel/D44019724498E1221A1E026E25FFEA04","pinpoint":"Authors state ongoing excavation and further study needed"}]}],"media":[],"relationships":[{"target":"phoenicians-and-the-alphabet","type":"context","grade":"PROVISIONAL"},{"target":"mazarron-phoenician-shipwrecks","type":"context","grade":"PROVISIONAL"}],"notes":["Published Antiquity 99(406):1004-1020, online 26 May 2025, DOI 10.15184/aqy.2025.71; media honest-none.","Date honesty: Dor M jars found in 1980s surveys, Dor L anchor exposed 1995; 2023-24 is re-excavation/redating (L1/L2 previously thought Persian-period), not first discovery of all material."],"dating_label":"three cargoes, 12th–11th century BC (Dor M) to 7th–6th century BC (Dor L2); staged span is the outer bracket, not continuous activity"},{"id":"san-isidro-bolinas-figurines-el-salvador","title":"San Isidro Bolinas figurines, El Salvador","collection":"discovery","summary":"Five ceramic Bolinas-type figurines (410-380 BC per article abstract; c.400 BC in journal release) found in a rich offering without human remains atop the largest pyramidal structure at the previously unexcavated site of San Isidro, Sonsonate, western El Salvador, published 2025. Three larger figurines have articulated heads; authors suggest ritual 'puppets' arranged in a tableau. Journal: only the second such group found in situ and the first to feature a male figure (attributed). Jade pendants and figurine style point to Guatemala/Isthmo-Colombian connections, challenging El Salvador isolation readings.","modern_country":"El Salvador","dating_start":-410,"dating_end":-380,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Five ceramic figurines dating to c.400 BC were found atop the largest pyramidal structure at San Isidro, Sonsonate, in an offering resembling a funeral deposit but without human remains; site was large and hitherto unexcavated.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.antiquity.ac.uk/news/2025/pre-columbian-puppets-indicate-ritual-connections-across-central-america","pinpoint":"Antiquity journal news 5 Mar 2025 opened in full; article Szymanski & Prejs, Antiquity 99(405):780-796, DOI 10.15184/aqy.2025.37"}]},{"statement":"Three figurines have articulated heads; the group is, per the excavator, only the second such group found in situ and the first to feature a male figure.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.antiquity.ac.uk/news/2025/pre-columbian-puppets-indicate-ritual-connections-across-central-america","pinpoint":"Journal release quoting Szymanski (University of Warsaw); superlative attributed"}]},{"statement":"Authors suggest the figurines were ancient puppets positioned in a scene/tableau for possibly public ritual, with angle-dependent facial expressions enhancing performance.","grade":"PROVISIONAL","sources":[{"url":"https://www.antiquity.ac.uk/news/2025/pre-columbian-puppets-indicate-ritual-connections-across-central-america","pinpoint":"Authors' suggestion in journal release; function not proven"}]},{"statement":"Figurine style (western El Salvador/southern Guatemala) and jade pendants (Isthmo-Colombian Nicaragua/Costa Rica/Panama parallels) suggest long-distance interaction, challenging isolation/backwardness readings.","grade":"PROVISIONAL","sources":[{"url":"https://www.antiquity.ac.uk/news/2025/pre-columbian-puppets-indicate-ritual-connections-across-central-america","pinpoint":"Journal release interpretation; single-team, less-stratified-society reconstruction is theoretical"}]},{"statement":"Creators' identity/ethnolinguistic affiliation, exact excavation year/season detail and coordinates are not given in the opened release.","grade":"UNKNOWN","sources":[{"url":"https://www.antiquity.ac.uk/news/2025/pre-columbian-puppets-indicate-ritual-connections-across-central-america","pinpoint":"Release explicitly states identities little known; full article owed before adding detail"}]}],"media":[],"relationships":[{"target":"ceibal","type":"context","grade":"PROVISIONAL"}],"notes":["Article DOI 10.15184/aqy.2025.37, open access CC BY per article; claims here limited to journal release opened in full + abstract dating 410-380 BC from search-indexed article text - integrator should open full article before expanding.","Media honest-none in this lane (release photo credit J. Przedwojewska-Szymanska/PASI, licence per-figure check owed)."],"dating_label":"410–380 BC per article abstract (c.400 BC in journal release)"},{"id":"oued-beht-farming-society-morocco","title":"Oued Beht early farming society, Morocco","collection":"discovery","summary":"Previously unknown farming society at Oued Beht, Morocco, dated c.3400-2900 BC, published 2024 from Cambridge/INSAP/CNR-ISPC fieldwork (OBAP, from 2021). Domesticated plant/animal remains, pottery, lithics and extensive deep storage pits; University of Cambridge calls it the earliest and largest agricultural complex yet found in Africa beyond the Nile, similar in size to Early Bronze Age Troy (attributed superlatives). Contemporaneous pit sites in Iberia suggest Maghreb involvement in fourth-millennium BC western Mediterranean developments.","modern_country":"Morocco","dating_start":-3400,"dating_end":-2900,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Fieldwork at Oued Beht revealed a previously unknown 3400-2900 BC farming society with domesticated plant and animal remains, pottery, lithics and extensive deep storage pits, all Final Neolithic.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cam.ac.uk/research/news/previously-unknown-neolithic-society-in-morocco-discovered","pinpoint":"University of Cambridge release 26 Sep 2024 opened in full; article Broodbank et al. Antiquity 98(401):1199-1218, DOI 10.15184/aqy.2024.101"}]},{"statement":"Team led by Broodbank (Cambridge), Bokbot (INSAP) and Lucarini (CNR-ISPC/ISMEO); site described by Cambridge as largest agricultural complex of its period in Africa outside the Nile, similar in size to Early Bronze Age Troy.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cam.ac.uk/research/news/previously-unknown-neolithic-society-in-morocco-discovered","pinpoint":"Cambridge release; size/superlative attributed to team/university"}]},{"statement":"Contemporaneous sites with similar pits across the Strait of Gibraltar in Iberia, with ivory/ostrich-egg African connections, suggest the Maghreb was instrumental in wider western Mediterranean developments.","grade":"PROVISIONAL","sources":[{"url":"https://www.cam.ac.uk/research/news/previously-unknown-neolithic-society-in-morocco-discovered","pinpoint":"Release interpretation ('suggests'); direction/mechanism of contact not proven"}]},{"statement":"Population, settlement plan detail, crop/livestock species list and coordinates are not in the opened release.","grade":"UNKNOWN","sources":[{"url":"https://www.cam.ac.uk/research/news/previously-unknown-neolithic-society-in-morocco-discovered","pinpoint":"Full Antiquity article (CC BY 4.0) owed before adding species/plan/coordinate detail"}]}],"media":[],"relationships":[{"target":"kach-kouch-farming-settlement-north-west-morocco","type":"context","grade":"PROVISIONAL"}],"notes":["Published Antiquity 2024, DOI 10.15184/aqy.2024.101; site long-known but little studied - 2024 is first-results publication, not site discovery. Media honest-none.","Superlatives attributed, never bare; do not merge with Kach Kouch (different site/phase, already in v337 overlay)."],"dating_label":"3400–2900 BC as published"},{"id":"koskarli-cave-epipalaeolithic-turkiye","title":"Koskarli Cave Epipalaeolithic occupation, Turkiye","collection":"discovery","summary":"Cave 40 km south of Trabzon at 1030 m asl, discovered 2019, systematic excavation from 2024 (Trabzon Museum/Karadeniz Technical University, permit Ministry of Culture and Tourism; project SBA-2024-15946), published 2026. Below a disturbed upper layer, an intact Epipalaeolithic deposit with in situ fireplace FP1 is radiocarbon-dated c.12900-12000 cal BC (TUBITAK-4157 charcoal 12916-12183 cal BC 95.4%; TUBITAK-4075 bone 12413-12070 cal BC 88.4%). Blade/bladelet lithics with lunates, microgravette points, backed pieces; grooved antler and perforated tooth pendants. Authors: first systematic investigation of this period in the eastern Black Sea region (attributed).","modern_country":"Turkiye","dating_start":-12900,"dating_end":-12000,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Koskarli Cave lies 40 km south of Trabzon, 24 m above Sogutlu Creek, 1030 m asl; discovered 2019, systematic excavations began 2024 under Trabzon Museum and Karadeniz Technical University.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/koskarli-cave-excavations-at-an-epipalaeolithic-site-in-the-eastern-black-sea-region-of-turkiye/74AA27A90C08BF995BA2C0A17F04F44E","pinpoint":"Caliskan Akgul et al. Antiquity 2026, DOI 10.15184/aqy.2026.10410, Cambridge article opened in full: introduction"}]},{"statement":"Intact lower deposit (0.20-0.40 m) with burnt sediment/thermally altered flints suggesting in situ fireplace FP1; radiocarbon TUBITAK-4157 12916-12183 cal BC (95.4%) and TUBITAK-4075 12413-12070 cal BC (88.4%).","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/koskarli-cave-excavations-at-an-epipalaeolithic-site-in-the-eastern-black-sea-region-of-turkiye/74AA27A90C08BF995BA2C0A17F04F44E","pinpoint":"2024 expedition section; lab IDs and confidence levels as published"}]},{"statement":"Lithics are blade/bladelet-based (end-scrapers, backed blades/bladelets, microgravette points, lunates incl. Helwan retouch, burins, perforators) in red/green/yellow flint, obsidian and dacitic rock; on-site production suggested by cores/debris.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/koskarli-cave-excavations-at-an-epipalaeolithic-site-in-the-eastern-black-sea-region-of-turkiye/74AA27A90C08BF995BA2C0A17F04F44E","pinpoint":"Finds section; raw-material sources not yet identified"}]},{"statement":"Assemblage tentatively attributed to Late Epipalaeolithic c.13000-10000 BC with Anatolian/Levantine/Caucasus parallels; authors frame it as first systematic Epipalaeolithic investigation in the eastern Black Sea region.","grade":"PROVISIONAL","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/koskarli-cave-excavations-at-an-epipalaeolithic-site-in-the-eastern-black-sea-region-of-turkiye/74AA27A90C08BF995BA2C0A17F04F44E","pinpoint":"Authors' tentative attribution and framing; first-season report"}]},{"statement":"Flint/obsidian sources, faunal/botanic species, artefact counts and coordinates are not yet established; upper layer mixes Epipalaeolithic and Middle Palaeolithic material through disturbance.","grade":"UNKNOWN","sources":[{"url":"https://www.cambridge.org/core/journals/antiquity/article/koskarli-cave-excavations-at-an-epipalaeolithic-site-in-the-eastern-black-sea-region-of-turkiye/74AA27A90C08BF995BA2C0A17F04F44E","pinpoint":"Explicitly stated as awaiting analysis / disturbed"}]}],"media":[],"relationships":[],"notes":["Published Antiquity 100(414) Project Gallery, online 10 Aug 2026, DOI 10.15184/aqy.2026.10410; funding project SBA-2024-15946. Media honest-none; CC BY figures after per-figure check.","First-season report only - cultural context explicitly provisional pending ongoing excavation."],"dating_label":"radiocarbon 12916–12183 and 12413–12070 cal BC (staged c.12900–12000 BCE, rounded)"},{"id":"ursoaia-kiln-cucuteni-trypillia-romania","title":"Ursoaia Chalcolithic kiln, Romania","collection":"discovery","summary":"Bicameral updraught pottery kiln excavated 2025 at Ursoaia, Iasi County, north-eastern Romania, published 2026. Settlement c.8 ha with c.60 burnt dwellings and at least eight kilns (2024 magnetometry); excavated kiln set into ditch inner slope, lower chamber c.3.10 x 2.40 m, working surface c.7.5 m2 on removable modular slabs, estimated height 2.2-2.5 m / upper volume c.12 m3. Four radiocarbon dates on associated fauna (Poz-197933/197934/198001/198002) indicate use second half of 40th to 39th century BCE, Cucuteni B1/Trypillia BII-CI. Authors: largest securely documented Cucuteni-Trypillia kiln (attributed), production likely beyond domestic needs.","modern_country":"Romania","dating_start":-3963,"dating_end":-3651,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"2024 magnetometry revealed an almost 8 ha ditch-bounded settlement with c.60 burnt dwellings, numerous pits and at least eight kilns; targeted trenching in 2025 exposed a well-preserved bicameral updraught kiln in the ditch inner slope.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://doi.org/10.15184/aqy.2026.10428","pinpoint":"Vornicu et al. Antiquity 2026, DOI 10.15184/aqy.2026.10428, Cambridge article opened in full: site and discovery"}]},{"statement":"Lower chamber c.3.10 x 2.40 m with four fire channels, three supports and removable modular slabs c.0.60 x 0.35 x 0.08 m forming a permeable grate; working surface greater than 7 m2 (c.7.5 m2 in conclusion).","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://doi.org/10.15184/aqy.2026.10428","pinpoint":"Kiln description section"}]},{"statement":"Four radiocarbon dates on associated faunal remains (Poz-197933 3956-3715, Poz-197934 3963-3792, Poz-198001 3953-3713, Poz-198002 3934-3651 cal BCE, 95.4% unmodelled) indicate use in second half of 40th-39th century BCE.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://doi.org/10.15184/aqy.2026.10428","pinpoint":"Table 1 long description + dating paragraph; dating fields are outer lab ranges"}]},{"statement":"SEM-EDX indicators suggest slabs exposed c.800-900 C with local peaks possibly 950-1100 C, and authors argue production likely moved beyond domestic requirements toward intensified/specialised organisation.","grade":"PROVISIONAL","sources":[{"url":"https://doi.org/10.15184/aqy.2026.10428","pinpoint":"Authors state qualitative indicators, not precise measurements; workshop characterisation explicitly future work"}]},{"statement":"Whether Ursoaia had a definitive community-level workshop, exact firing temperatures, and coordinates are not established.","grade":"UNKNOWN","sources":[{"url":"https://doi.org/10.15184/aqy.2026.10428","pinpoint":"Conclusion explicitly leaves workshop question open; no numeric coordinates read"}]}],"media":[],"relationships":[{"target":"cucuteni-trypillia","type":"part-of","grade":"STRONGLY_SUPPORTED"}],"notes":["Published Antiquity 100(414):e56, online 9 Sep 2026, DOI 10.15184/aqy.2026.10428; grant PN-IV-P1-PCE-2023-0040. Media honest-none.","Superlative 'largest securely documented Cucuteni-Trypillia kiln' attributed to authors; height/volume are estimates from preserved structure/vault fragments."],"dating_label":"four unmodelled radiocarbon ranges spanning 3963–3651 cal BCE at 95.4% (outer envelope of the dates, not a measured use-span)"}],"updates":[{"id":"pyramid-of-sahure","title":"Pyramid of Sahure, Abusir — burial chamber update","collection":"discovery","summary":"Update: room treated since 19th c. as burial chamber reidentified as antechamber; passage west to actual chamber 8.85×3.65m, canopic pit, basalt sarcophagus fragments, ancient looting. JEA Nov 2026.","modern_country":"Egypt","dating_start":null,"dating_end":null,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The supposed burial chamber is an antechamber; actual chamber lies west through a passage in its west wall.","grade":"PROVISIONAL","sources":[{"url":"https://www.uni-wuerzburg.de/en/news-and-events/einblick/single/news/burial-chamber-discovered","pinpoint":"Chambers, largest chamber, sarcophagus; original publication DOI line"},{"url":"https://doi.org/10.1177/03075133261496303","pinpoint":"DOI landing opened; article text did not render — identity via university report"}]},{"statement":"New chamber c.8.85×3.65m, c.32.3m².","grade":"PROVISIONAL","sources":[{"url":"https://www.uni-wuerzburg.de/en/news-and-events/einblick/single/news/burial-chamber-discovered","pinpoint":"Chambers, largest chamber, sarcophagus; original publication DOI line"}]},{"statement":"Largest reliably documented royal burial chamber of 5th/6th Dynasties.","grade":"PROVISIONAL","sources":[{"url":"https://www.uni-wuerzburg.de/en/news-and-events/einblick/single/news/burial-chamber-discovered","pinpoint":"Chambers, largest chamber, sarcophagus; original publication DOI line"}]},{"statement":"Basalt sarcophagus fragments survive; burial looted/deliberately damaged in antiquity.","grade":"PROVISIONAL","sources":[{"url":"https://www.uni-wuerzburg.de/en/news-and-events/einblick/single/news/burial-chamber-discovered","pinpoint":"Chambers, largest chamber, sarcophagus; original publication DOI line"}]},{"statement":"Eight storage rooms east of antechamber documented 2023.","grade":"PROVISIONAL","sources":[{"url":"https://www.uni-wuerzburg.de/en/news-and-events/einblick/single/news/burial-chamber-discovered","pinpoint":"Chambers, largest chamber, sarcophagus; original publication DOI line"}]}],"media":[],"relationships":[],"notes":["Append claims to existing record; do not overwrite dating/coords. DOI text not retrieved."]},{"id":"girsu-tello","title":"Girsu (Tello) — House of the Priests update","collection":"discovery","summary":"Update: Old Babylonian mudbrick complex interpreted as incantation-priests' residence/workplace/library; c.200 tablets incl. Gilgamesh death fragments, near-complete Angim naming Ningirsu, Gudea-era relics.","modern_country":"Iraq","dating_start":null,"dating_end":null,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"Mudbrick complex, walls c.2.5m high, excavated by joint Iraqi-British team.","grade":"PROVISIONAL","sources":[{"url":"https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/babylonian-house-of-the-priests-discovered/","pinpoint":"House of Priests, c.200 tablets, Angim/Ningirsu, planned eBL publication"}]},{"statement":"It housed incantation/magic specialists combining living, workshop, apothecary, library, teaching.","grade":"PROVISIONAL","sources":[{"url":"https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/babylonian-house-of-the-priests-discovered/","pinpoint":"House of Priests, c.200 tablets, Angim/Ningirsu, planned eBL publication"}]},{"statement":"c.200 tablets inside, including Gilgamesh fragments on death/burial.","grade":"PROVISIONAL","sources":[{"url":"https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/babylonian-house-of-the-priests-discovered/","pinpoint":"House of Priests, c.200 tablets, Angim/Ningirsu, planned eBL publication"}]},{"statement":"Large Angim tablet most complete known, naming Ningirsu, suggesting Girsu origin of Angim/Lugale.","grade":"DISPUTED","sources":[{"url":"https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/babylonian-house-of-the-priests-discovered/","pinpoint":"House of Priests, c.200 tablets, Angim/Ningirsu, planned eBL publication"}]},{"statement":"Gudea temple nails/bricks were collected relics; courtyard bronze dagger probably ritual.","grade":"PROVISIONAL","sources":[{"url":"https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/babylonian-house-of-the-priests-discovered/","pinpoint":"House of Priests, c.200 tablets, Angim/Ningirsu, planned eBL publication"}]},{"statement":"Previously unknown Ningirsu divine-weapons myth cycle found.","grade":"DISPUTED","sources":[{"url":"https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/babylonian-house-of-the-priests-discovered/","pinpoint":"House of Priests, c.200 tablets, Angim/Ningirsu, planned eBL publication"}]}],"media":[],"relationships":[],"notes":["Single secondary source; no BM primary page opened. Dating tension c.1700 vs occupation end c.1740 unresolved — not staged as numeric."]},{"id":"silk-roads-dunhuang","title":"Silk Roads and Dunhuang — Library Cave sealing dated AD 1002–1022","collection":"discovery","summary":"Update: radiocarbon dating of the Library Cave (Cave 17) sealing plaster, modelled with plaster stratigraphy and the latest manuscript date, places the final closure at cal AD 1002–1022 (95.4% probability), rejecting scenarios tied to later invasions (Guo et al., PNAS).","modern_country":"China","dating_start":null,"dating_end":null,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"The Library Cave at Mogao, found with more than 60,000 manuscripts and artworks, was sealed with plaster dated cal AD 1002–1022 (95.4% probability) by Bayesian modelling of radiocarbon dates, plaster stratigraphy and the latest manuscript, distinguishing earlier construction or renovation from final closure.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/43222606/","pinpoint":"Guo et al., 'Resolving the century-long Dunhuang debate', PNAS 124(1):e2613556123, DOI 10.1073/pnas.2613556123 — abstract opened in full via PubMed"}]},{"statement":"Why the cave was sealed — sacred custody, Dharma offering, funerary or ritual deposition — remains unproven context, not a demonstrated motive.","grade":"PROVISIONAL","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/43222606/","pinpoint":"Motive framings capped provisional; Khotan-collapse motive is secondary-only"}]},{"statement":"Sample count and the exact latest-manuscript date await the PNAS full text and are not asserted here.","grade":"UNKNOWN","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/43222606/","pinpoint":"Full text not opened; secondary figures withheld"}]}],"media":[],"relationships":[{"target":"diamond-sutra","type":"related_to","grade":"PROVISIONAL"},{"target":"dunhuang-star-atlas","type":"related_to","grade":"PROVISIONAL"}],"notes":["Append claims to existing record; do not overwrite dating/coords. Epub Dec 2026, issue 5 Jan 2027 — not a 2025 discovery."]}]};
var PHOTOS={"jama-coaque-culture":{"file": "pack:3:4047390:107444", "caption": "Standing figure, Jama-Coaque culture, Ecuador, 240 BCE–450 CE. Ceramic with post-fire paint. The Metropolitan Museum of Art, CC0. Accession 1980.34.38a.", "credit": "The Metropolitan Museum of Art, CC0", "licence": "CC0", "source": "https://www.metmuseum.org/art/collection/search/314183", "hires": "https://images.metmuseum.org/CRDImages/ao/original/DP326346.jpg", "native": [2997, 3891], "accession": "1980.34.38a", "met_object_id": 314183},"vicus-culture":{"file": "pack:3:4154834:196378", "caption": "Double-chambered bottle with effigy figures, Vicús culture, Peru, 100 BCE–500 CE. Ceramic with pigment. The Metropolitan Museum of Art, CC0. Accession 66.30.3.", "credit": "The Metropolitan Museum of Art, CC0", "licence": "CC0", "source": "https://www.metmuseum.org/art/collection/search/309386", "hires": "https://images.metmuseum.org/CRDImages/ao/original/DP-23887-001.jpg", "native": [4000, 3934], "accession": "66.30.3", "met_object_id": 309386},"satsumon-culture":{"file": "pack:3:1047004:31830", "caption": "Warabitetō, 8th century, Heian period, Satsumon culture, Tokyo National Museum.", "credit": "ColBase: Integrated Collections Database of the National Museums, Japan : online database: entry tnm/J-34274, via Wikimedia Commons", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:%E8%95%A8%E6%89%8B%E5%88%80,_Warabiteto,_8th_century.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/5/50/%E8%95%A8%E6%89%8B%E5%88%80%2C_Warabiteto%2C_8th_century.jpg", "native": [3000, 549]},"koban-culture":{"file": "pack:3:1078834:102368", "caption": "Ram-headed pendant. Elements of jewelery from sepulture n°9. Iron Age, 813 BCE. Kobanian culture, Caucase, site of Koban. On display at Fourvière Gallo-Roman museum.", "credit": "Rama, via Wikimedia Commons", "licence": "CC BY-SA 2.0 fr", "source": "https://commons.wikimedia.org/wiki/File:Pendant_IMG_9897.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Pendant_IMG_9897.jpg", "native": [3744, 3744]},"wankarani-complex":{"file": "pack:3:1181202:336164", "caption": "Escultura tallada en piedra que representa la cabeza de una llama, atribuida a la cultura Wankarani (c. 1200 a.C. - 400 d.C.), una de las tradiciones más antiguas del altiplano Boliviano.La pieza fue hallada en las cercanías de Tiwanaku y actualmente se conserva en el Museo de Sitio de Tiwanaku. Su forma estilizada y proporciones reflejan la importancia simbólica del camélido andino en la economía y cosmovisión de los pueblos pretiwanakotas.", "credit": "Andrea Lastra, via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Escultura_zoomorfa_en_forma_de_cabeza_de_llama_-_Cultura_Wankarani.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Escultura_zoomorfa_en_forma_de_cabeza_de_llama_-_Cultura_Wankarani.jpg", "native": [2180, 3887]},"peiligang-culture":{"file": "pack:3:1517366:82392", "caption": "Zhengzhou City Museum, Henan Province. Complete indexed photo collection at WorldHistoryPics.com.", "credit": "Gary Todd, via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Peiligang_Culture_Stone_Sickles,_Xinzheng.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/2/26/Peiligang_Culture_Stone_Sickles%2C_Xinzheng.jpg", "native": [3888, 2592]},"baodun-culture":{"file": "pack:3:1599758:325368", "caption": "Stove, unearthed from Baodun, from 2500 to 1750 BCE", "credit": "Remixia, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Stove,_unearthed_from_Baodun,_from_2500_to_1750_BCE.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/6/60/Stove%2C_unearthed_from_Baodun%2C_from_2500_to_1750_BCE.jpg", "native": [2071, 2399]},"machalilla-culture":{"file": "pack:3:1925126:96140", "caption": "Machalilla; Figure fragment; Ceramics-Sculpture", "credit": "The Metropolitan Museum of Art (Open Access), via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Ceramic_Female_Fragment_MET_vs1994_389_5.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Ceramic_Female_Fragment_MET_vs1994_389_5.jpg", "native": [555, 887]},"pit-comb-ware-culture":{"file": "pack:3:2021266:81432", "caption": "Photo of Comb Ceramic Pottery at The Estonian History Museum", "credit": "Terker, via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:CombCeramicPottery.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/d/d6/CombCeramicPottery.jpg", "native": [1280, 1024]},"daxi-culture":{"file": "pack:3:2102698:74636", "caption": "Painted pottery, Neolithic, Daxi Culture (4500 BC-3300 BC), Guanmiaoshan site, Zhijiang, Hubei", "credit": "Furius, via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Painted_pottery,_Neolithic,_Daxi_Culture_(4500_BC-3300_BC),_Guanmiaoshan_site,_Zhijiang,_Hubei.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Painted_pottery%2C_Neolithic%2C_Daxi_Culture_%284500_BC-3300_BC%29%2C_Guanmiaoshan_site%2C_Zhijiang%2C_Hubei.jpg", "native": [5423, 1642]},"semiyarka-bronze-age-settlement-kazakh-steppe":{"file": "pack:3:2177334:197690", "caption": "Drone photograph of the archaeological site of Semiyarka, looking from the south-east to the north-west, taken in July 2018 (photograph by Peter J. Brown).", "credit": "Photo by Peter J. Brown, via Wikimedia Commons", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Drone_photograph_of_the_archaeological_site_of_Semiyarka.png", "hires": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Drone_photograph_of_the_archaeological_site_of_Semiyarka.png", "native": [1603, 1206]},"chorrera-culture":{"file": "pack:3:2375024:81568", "caption": "Chorrera; Vessel; Ceramics-Containers", "credit": "The Metropolitan Museum of Art (Open Access), via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Ceramic_Vessel_MET_1980.34.7.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Ceramic_Vessel_MET_1980.34.7.jpg", "native": [2237, 2156]},"lchashen-metsamor-culture":{"file": "pack:3:2456592:534736", "caption": "Statuetta di uccello, XV–XIV sec. a.C., rinvenuta a Lchashen, Armenia (Museo di Storia dell'Armenia, Yerevan)", "credit": "Piergiovanna Grossi, via Wikimedia Commons", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Statuetta_di_uccello_XV%E2%80%93XIV_sec._a.C._Lchashen_Armenia_06.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/1/14/Statuetta_di_uccello_XV%E2%80%93XIV_sec._a.C._Lchashen_Armenia_06.jpg", "native": [1848, 4000]},"kach-kouch-farming-settlement-north-west-morocco":{"file": "pack:3:2991328:292456", "caption": "Vista de la plataforma amesetada sobre la que se ubica el yacimiento de Kach Kouch.", "credit": "HBenattia, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Yacimiento_kach_kouch.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Yacimiento_kach_kouch.jpg", "native": [6000, 4000]},"catacomb-culture":{"file": "pack:3:3283784:411798", "caption": "Catacomb culture, middle - second half of 3 mill. BC. Knifes, hooks, adzes; bronze.", "credit": "Лапоть, via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Bronze_tools_Catacomb_GIM.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Bronze_tools_Catacomb_GIM.jpg", "native": [1902, 1744]},"melsonby-hoard-north-yorkshire":{"file": "pack:3:3695582:351808", "caption": "Decorative strap junction from the Melsonby Hoard (PAS: YORYM-0E157E)", "credit": "Rebecca Griffiths, via Wikimedia Commons", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:YORYM-0E157E_67d93bc13d2f8.jpg", "hires": "https://upload.wikimedia.org/wikipedia/commons/f/f7/YORYM-0E157E_67d93bc13d2f8.jpg", "native": [3780, 3279]},
"hassuna-culture":{"file": "pack:0:0:184294", "caption": "Fragment of pottery with incised and painted decor. From Tell Hassuna, 6500 - 6000 BC. Now in the Louvre Museum ( Near Eastern Antiquities - Room 1a ).", "credit": "Vassil, via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Poterie_d%C3%A9cor_incis%C3%A9_Hassuna_Louvre_28122017_3.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Poterie%20d%C3%A9cor%20incis%C3%A9%20Hassuna%20Louvre%2028122017%203.jpg?width=1920", "native": [2720, 2600]},"funnel-beaker-culture":{"file": "pack:1:0:42326", "caption": "Pottery of the Funnel Beaker culture. Copper Age. Found in Stehelčeves. The Sládeček Museum of Local History in Kladno.", "credit": "Zde, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Funnel_Beaker_culture_pottery,_Museum_of_Kladno,_176030.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Funnel%20Beaker%20culture%20pottery%2C%20Museum%20of%20Kladno%2C%20176030.jpg?width=1920", "native": [2736, 1824]},"dian-culture":{"file": "pack:2:0:36950", "caption": "Bronze model of a house in the Dian culture. Unearthed in burial n° 3 in Shizhaishan, Jinning County. Dian Kingdom (4th century BC–109 BC), during the Western Han period (206 BC - AD 25) and after. Yúnnán Provincial Museum, Kunming.", "credit": "H. Sondaz, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Bronze_house_Dian_Kingdom.Y%C3%BAnn%C3%A1n_Provincial_Museum.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Bronze%20house%20Dian%20Kingdom.Y%C3%BAnn%C3%A1n%20Provincial%20Museum.jpg?width=1920", "native": [1272, 900]},"dorset-culture":{"file": "pack:3:0:254648", "caption": "Dorset Longhouse", "credit": "Brendan Griebel/KHS, via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Dorset_longhouse.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Dorset%20longhouse.jpg?width=1920", "native": [3756, 2514]},"unguja-ukuu":{"file": "pack:0:184294:395876", "caption": "Unguja Ukuu Historic site, Kusini DC, South Zanzibar, Tanzania", "credit": "Mnazini, via Wikimedia Commons", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Eroded_Mosque_ruin_of_Unguja_Ukuu_Historic_site,_Kusini_DC,_South_Zanzibar,_Tanzania.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Eroded%20Mosque%20ruin%20of%20Unguja%20Ukuu%20Historic%20site%2C%20Kusini%20DC%2C%20South%20Zanzibar%2C%20Tanzania.jpg?width=1920", "native": [4032, 3024]},"manteno-culture":{"file": "pack:1:42326:35516", "caption": "Statue of Manteño-Huancavilca culture (1100 - 1520), Museo Casa del Alabado, Quito, Pichincha, Ecuador", "credit": "Ymblanter, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Quito_Museo_Casa_del_Alabado_Statue_of_Mante%C3%B1o-Huancavilca_culture_3.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Quito%20Museo%20Casa%20del%20Alabado%20Statue%20of%20Mante%C3%B1o-Huancavilca%20culture%203.jpg?width=1920", "native": [3840, 5840]},"kortik-tepe":{"file": "pack:2:36950:157306", "caption": "Diyarbakır '22\nDiyarbakır Archaeology Museum\nKortik Tepe, 10,400-9250 BC\n\nReference: (2010). \"Körtik Tepe, a new Pre-Pottery Neolithic A site in south-eastern Anatolia\". Antiquity 83 (320).", "credit": "- Ozymandias -, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Decorated_stone_ritual_objects,_Kortik_Tepe,_10,400-9250_BCE,_Diyarbak%C4%B1r_Archaeology_Museum.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Decorated%20stone%20ritual%20objects%2C%20Kortik%20Tepe%2C%2010%2C400-9250%20BCE%2C%20Diyarbak%C4%B1r%20Archaeology%20Museum.jpg?width=1920", "native": [2334, 3501]},"capsian-culture":{"file": "pack:3:254648:108074", "caption": "Capsian African Neolithic Arrowhead, 3 cm x 2 cm x 0,2 cm, 4.000 B. C. - 2.700 B. C. Sahara Desert, NW Africa.", "credit": "Henrique Matos, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Arrowhead_Capsian_Culture_by_Henrique_Matos_04.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Arrowhead%20Capsian%20Culture%20by%20Henrique%20Matos%2004.jpg?width=1920", "native": [1772, 1283]},"starcevo-culture":{"file": "pack:0:580170:85208", "caption": "Starčevo culture artefacts", "credit": "DjordjeMarkovic, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Star%C4%8Devo1.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Star%C4%8Devo1.jpg?width=1920", "native": [6000, 4000]},"narva-culture":{"file": "pack:1:77842:70844", "caption": "Naczynie ostrodenne kultury Narva", "credit": "Mateusz Janczyński, via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Narva-vessel.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Narva-vessel.jpg?width=1920", "native": [543, 643]},"ozieri-culture":{"file": "pack:2:194256:51998", "caption": "Museo archeologico nazionale G.A. Sanna - MIBAC\n\n\n\n\nThe making of this document was supported by Wikimedia CH. (Submit your project!)\nFor all the files concerned, please see the category Supported by Wikimedia CH.\n\n\nالعربية ∙ বাংলা ∙ čeština ∙ Deutsch ∙ English ∙ Esperanto ∙ español ∙ français ∙ galego ∙ हिन्दी ∙ magyar ∙ italiano ∙ 日本語 ∙ македонск", "credit": "Sailko, via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Neolitico,_cultura_di_ozieri,_ceramica_dalla_grotta_di_s.michele_(ozieri),_3500-2700_ac_ca..JPG", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Neolitico%2C%20cultura%20di%20ozieri%2C%20ceramica%20dalla%20grotta%20di%20s.michele%20%28ozieri%29%2C%203500-2700%20ac%20ca..JPG?width=1920", "native": [2652, 1240]},"globular-amphora-culture":{"file": "pack:3:362722:39150", "caption": "Globular Amphora", "credit": "CristianChirita, via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:GlobularAmphoraPiatraNeamt.JPG", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/GlobularAmphoraPiatraNeamt.JPG?width=1920", "native": [3888, 2592]},"urewe-culture":{"file": "pack:0:665378:36908", "caption": "Approximate Extent of Urewe Sites, based on site data in Bernard Clist (1987) and Ceri Ashley (2010)", "credit": "Yaldi5, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Urewe_Culture_Map.png", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Urewe%20Culture%20Map.png?width=1920", "native": [1746, 1257]},"karasuk-culture":{"file": "pack:1:148686:16382", "caption": "Karasuk bronze axes\nReference: N.L. Chlenova", "credit": "पाटलिपुत्र, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Karasuk_bronze_axes.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Karasuk%20bronze%20axes.jpg?width=1920", "native": [1060, 1144]},"villanovan-culture":{"file": "pack:2:246254:100410", "caption": "Museo Archeologico Nazionale G.C.Mecenate - MIBAC", "credit": "Sailko, via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Cinerario_biconico_villanoviano_con_coperchio_in_ceramica_d%27impasto,_850-800_ac._ca.JPG", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Cinerario%20biconico%20villanoviano%20con%20coperchio%20in%20ceramica%20d%27impasto%2C%20850-800%20ac.%20ca.JPG?width=1920", "native": [1796, 2628]},"michelsberg-culture":{"file": "pack:3:401872:16156", "caption": "Ceramics from fortified settlements of the Neolithic Michelsberg culture: large storage vessel, bowls, cooking pots, and \"tulip vase\". 3600 BC", "credit": "Landesmuseum Württemberg, Stuttgart / P. Frankenstein; H. Zwietasch, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Michelsberg_ceramics.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Michelsberg%20ceramics.jpg?width=1920", "native": [437, 500]},"baden-culture":{"file": "pack:0:702286:27740", "caption": "Baden culture pottery in Lesser Poland", "credit": "Silar, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:02021_0530_Baden_culture_pottery_in_Lesser_Poland,_Krak%C3%B3w.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/02021%200530%20Baden%20culture%20pottery%20in%20Lesser%20Poland%2C%20Krak%C3%B3w.jpg?width=1920", "native": [3573, 2580]},"malwa-culture":{"file": "pack:1:165068:75114", "caption": "Goblet from Navdatoli, Malwa, ca. 1300 BCE", "credit": "PHGCOM, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:NavdatoliGoblet1300BCE.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/NavdatoliGoblet1300BCE.jpg?width=1920", "native": [971, 1370]},"tagar-culture":{"file": "pack:2:346664:94418", "caption": "Select Tagar archaeological sites from which DNA samples were collected for the associated study. \"Burial grounds: 1—Novaya Chernaya-1; 2—Podgornoe Ozero, Barsuchiha-1, Barsuchiha-6, Barsuchiha-7; 3—Perevozinskiy; 4—Ulug-Kyuzyur, Kichik-Kyuzyur, SovetskayaKhakassiya; 5—Tepsey-3, Tepsey-8, Tepsey-9; 6—Dolgiy Kurgan\"", "credit": "Aleksandr S. Pilipenko \nProvided under CC free license:\n\n\"Copyright: © 2018 Pilipenko et al. This is an open access article distributed under the terms of the Creative Commons Attribution License, which permits unrestricted use, distribution, and rep, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Tagar_archaeological_sites_(locations).jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Tagar%20archaeological%20sites%20%28locations%29.jpg?width=1920", "native": [4400, 3007]},"kintampo-tradition":{"file": "pack:3:418028:15940", "caption": "キンタンポ文化の「石やすり」と土器片。投稿者がフィリップソン/河合(訳)1987,図73及びAndah,B.W.1988,fig.17.3(Anquandah,J.,1982)を参照し作成。", "credit": "Siyajkak, via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Stone_rasps_and_a_pottery_shard_of_Kintampo_Culture.JPG", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Stone%20rasps%20and%20a%20pottery%20shard%20of%20Kintampo%20Culture.JPG?width=1920", "native": [508, 293]},"thulamela":{"file": "pack:0:730026:263788", "caption": "Baobabs @ Thulamela Ruins near Pafuri", "credit": "Michael (Fihliwe) Denne, via Wikimedia Commons", "licence": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Baobabs_@_Thulamela_Ruins_near_Pafuri_(1648014026).jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Baobabs%20%40%20Thulamela%20Ruins%20near%20Pafuri%20%281648014026%29.jpg?width=1920", "native": [2592, 1944]},"jiroft-konar-sandal":{"file": "pack:1:240182:22890", "caption": "Chlorite object Jiroft, Kerman ca. 2500 BCE, Bronze Age I, National Museum of Iran", "credit": "Nationalmuseumofiran, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Chlorite_object_Jiroft,_Kerman_ca._2500_BCE,_Bronze_Age_I,_National_Museum_of_Iran.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Chlorite%20object%20Jiroft%2C%20Kerman%20ca.%202500%20BCE%2C%20Bronze%20Age%20I%2C%20National%20Museum%20of%20Iran.jpg?width=1920", "native": [560, 422]},"mureybet":{"file": "pack:2:441082:74680", "caption": "Mureybet", "credit": "Ebwf, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Mureybet-275ecd52-2d48-4391-b72a-7bfdb6e1167-resize-750.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Mureybet-275ecd52-2d48-4391-b72a-7bfdb6e1167-resize-750.jpg?width=1920", "native": [750, 490]},"tashtyk-culture":{"file": "pack:3:433968:73178", "caption": "Saint Ptetersburg 2013: Interesting tidbits in the Hermitage Museum. Culture of Taštyk (I - V century AD.): has elements of great interest especially in the funerary practices. The deceased were subjected to two different types of treatment, depending on the sex and age: burial after partial mummification (women and adolescents) or incineration (me", "credit": "dibattista, via Wikimedia Commons", "licence": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Tashtyk_culture_funeral_masks.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Tashtyk%20culture%20funeral%20masks.jpg?width=1920", "native": [4384, 2990]},"kelteminar-culture":{"file": "pack:0:993814:71008", "caption": "Map of the Kelteminar culture, based on a map printed at page 326 in Encyclopedia of Indo-European Culture, which was edited by J. P. Mallory and Douglas Q. Adams, and published by Taylor & Francis in 1997.", "credit": "Krakkos, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Kelteminar_culture.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Kelteminar%20culture.jpg?width=1920", "native": [599, 545]},"samarra-culture":{"file": "pack:1:263072:158676", "caption": "Exhibit in the Oriental Institute Museum, University of Chicago, Chicago, Illinois, USA. This work is old enough so that it is in the public domain. Photography was permitted in the museum without restriction.", "credit": "Daderot, via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Samarra_pottery_-_Oriental_Institute_Museum,_University_of_Chicago_-_DSC06931.JPG", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Samarra%20pottery%20-%20Oriental%20Institute%20Museum%2C%20University%20of%20Chicago%20-%20DSC06931.JPG?width=1920", "native": [3520, 2296]},"lengyel-culture":{"file": "pack:2:515762:43118", "caption": "Budapest, Dobogókő street. Lengyel culture pedestalled bowl with perforated bottom", "credit": "Budapest History Museum, Inv. n. GY/2849/23/1. \n\nPhoto N. Szilágyi, via Wikimedia Commons", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Lengyel_culture_pedestalled_bowl_with_perforated_bottom.png", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Lengyel%20culture%20pedestalled%20bowl%20with%20perforated%20bottom.png?width=1920", "native": [1465, 1125]},"fatyanovo-balanovo-culture":{"file": "pack:3:507146:84642", "caption": "Burial model of Fatyanovo culture. 2 mill. BC.\nBurial vessel. Axe-hammer.", "credit": "Лапоть, via Wikimedia Commons", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Fatyanovo_burial_SPMZ.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Fatyanovo%20burial%20SPMZ.jpg?width=1920", "native": [2595, 1705]},"srubnaya-culture":{"file": "pack:0:1064822:22050", "caption": "Reconstruction of a young woman (20-25), from the Aksay I cemetery, kurgan 9, burial 6, Late Bronze Age, Srubnaya culture", "credit": "Maria Balabanova, Aleksey Ivanovitch Nechvaloda, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Reconstruction_of_a_young_woman_(20-25),_from_the_Aksay_I_cemetery,_kurgan_9,_burial_6,_Late_Bronze_Age,_Srubnaya_culture.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Reconstruction%20of%20a%20young%20woman%20%2820-25%29%2C%20from%20the%20Aksay%20I%20cemetery%2C%20kurgan%209%2C%20burial%206%2C%20Late%20Bronze%20Age%2C%20Srubnaya%20culture.jpg?width=1920", "native": [1353, 1827]},"jeulmun-pottery-period":{"file": "pack:1:421748:51392", "caption": "Korean earthenware vessel in the classic Jeulmun comb-pattern style. Various patterns cover the majority of the vessel surface. Ca. 4000 BC, Amsa-Dong, Seoul. British Museum.", "credit": "PHGCOM (self-made, photographed at the British Museum), via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:KoreanEarthenwareJar4000BCEAmsa-DongNearSeoul.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/KoreanEarthenwareJar4000BCEAmsa-DongNearSeoul.jpg?width=1920", "native": [1251, 1694]},"okhotsk-culture":{"file": "pack:2:558880:402092", "caption": "Moyoro shell midden, Abashiri, Hokkaido, Japan", "credit": "Ozizo, via Wikimedia Commons", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Moyoro_Shell_Midden.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Moyoro%20Shell%20Midden.jpg?width=1920", "native": [2016, 1512]},"qohaito":{"file": "pack:3:591788:170570", "caption": "Qohaito", "credit": "Sailko, via Wikimedia Commons", "licence": "CC BY 3.0", "source": "https://commons.wikimedia.org/wiki/File:Kohaito,_zona_dei_palazzi_axumiti_09.JPG", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Kohaito%2C%20zona%20dei%20palazzi%20axumiti%2009.JPG?width=1920", "native": [3456, 2304]},"pyramid-of-sahure":{"file": "pack:0:1086872:71474", "caption": "Pyramid complex of Sahure, view to the west, Abu Sir, Egypt", "credit": "Roland Unger, via Wikimedia Commons", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:AbuSirSahureEast.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/AbuSirSahureEast.jpg?width=1920", "native": [800, 530]},"girsu-tello":{"file": "pack:1:473140:123978", "caption": "TitleLagaš. Paleis: RestantenSeriesEuroPhot. Archaeology. Ancient. Architecture. RuinEuroPhot. Archeologie. Oudheid. Architectuur. RuïneExtent1 glasdia ; 100 x 85 mm.SlideLanguageUndeterminedTypographical detailsglass slide(s)Additional infoGeneral note: Fotograaf onbekendGeneral note: Toegevoegde informatie op diaBiographical or historical data: S", "credit": "Unknown authorUnknown author, via Wikimedia Commons", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Laga%C5%A1._Paleis_Restanten,_GD006705.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Laga%C5%A1.%20Paleis%20Restanten%2C%20GD006705.jpg?width=1920", "native": [3772, 3195]},"silk-roads-dunhuang":{"file": "pack:2:960972:39180", "caption": "Photo showing Cave 16 and the manuscripts piled up for Aurel Stein near the entrance to Cave 17, the “library cave”.", "credit": "Aurel Stein, via Wikimedia Commons", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Dunhuang_Cave_16.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Dunhuang%20Cave%2016.jpg?width=1920", "native": [550, 386]},"latnija-malta-hunter-gatherer-sea-voyages":{"file": "pack:3:762358:284646", "caption": "The Latmija settlement is situated on high ground at an altitude of c. 150 metres above sea level and can be reached by following a footpath which from the cliffs overlooks Paradise Bay meanders towards the Ta' Qassisu cliffs, enjoying a clear panorama in all directions.", "credit": "StudioSelinous, via Wikimedia Commons", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Latmija_Cave_1.jpg", "hires": "https://commons.wikimedia.org/wiki/Special:FilePath/Latmija%20Cave%201.jpg?width=1920", "native": [6710, 4473]},
"talayotic-menorca":{file:"assets/v330-talayotic-menorca.webp",caption:"Naveta des Tudons, Menorca \u2014 boat-shaped Talayotic naveta of mortarless stone, exterior.",credit:"Daniel Lobo, via Wikimedia Commons",licence:"CC BY 2.0",source:"https://commons.wikimedia.org/wiki/File:Naveta_des_Tudons_(2).jpg",hires:"https://commons.wikimedia.org/wiki/Special:FilePath/Naveta_des_Tudons_(2).jpg?width=1920",native:[3968,2976]},
"gumelnita-culture":{file:"assets/v330-gumelnita-culture.webp",caption:"Clay figurine in the exhibition \u2018Civiliza\u021bia Gumelni\u021ba. Via\u021ba \u00een sud-estul Rom\u00e2niei acum 6500 de ani\u2019, Muzeul \u0218u\u021bu, Bucharest (May 2021\u2013October 2022).",credit:"Asybaris01, via Wikimedia Commons",licence:"CC BY-SA 4.0",source:"https://commons.wikimedia.org/wiki/File:Gumelnita_28.jpg",hires:"https://commons.wikimedia.org/wiki/Special:FilePath/Gumelnita_28.jpg?width=1920",native:[3000,4000]},
"unetice-culture":{file:"assets/v330-unetice-culture.webp",caption:"\u00dan\u011btice-culture pottery display, State Museum of Prehistory (Landesmuseum f\u00fcr Vorgeschichte), Halle (Saale).",credit:"Dguendel, via Wikimedia Commons",licence:"CC BY 3.0",source:"https://commons.wikimedia.org/wiki/File:Halle_(Saale),_Landesmuseum_f%C3%BCr_Vorgeschichte,_Aunjetitzkultur.jpg",hires:"https://commons.wikimedia.org/wiki/Special:FilePath/Halle_(Saale),_Landesmuseum_f%C3%BCr_Vorgeschichte,_Aunjetitzkultur.jpg?width=1920",native:[2503,2815]},
"gonur-depe":{file:"assets/v330-gonur-depe.webp",caption:"Ruins of Gonur Tepe (Gonur Depe), Turkmenistan \u2014 excavated mudbrick structures of the Bronze Age settlement.",credit:"David Stanley, via Wikimedia Commons",licence:"CC BY 2.0",source:"https://commons.wikimedia.org/wiki/File:Gonur_ruins.jpg",hires:"https://commons.wikimedia.org/wiki/Special:FilePath/Gonur_ruins.jpg?width=1920",native:[1024,768]},
"chenla":{file:"assets/v330-chenla.webp",caption:"Ashram Maha Rishi temple (N17) at Sambor Prei Kuk \u2014 Ishanapura, the Chenla royal centre; sandstone temple dated late 6th\u2013early 7th century CE in the file description.",credit:"Ms Sarah Welch, via Wikimedia Commons",licence:"CC0",source:"https://commons.wikimedia.org/wiki/File:600_CE_Ashram_Maha_Rishi_Hindu_temple,_N17_Kuk_Vihear_Prasat_Asram_Maha_Rusei,_Sambour_Kuk_Cambodia_01.jpg",hires:"https://commons.wikimedia.org/wiki/Special:FilePath/600_CE_Ashram_Maha_Rishi_Hindu_temple,_N17_Kuk_Vihear_Prasat_Asram_Maha_Rusei,_Sambour_Kuk_Cambodia_01.jpg?width=1920",native:[4000,3000]},
"colosseum-ghost-inscription-domitian-2026":{file:"assets/v330-colosseum-ghost-inscription-domitian-2026.webp",caption:"Inscribed architrave on display in the Flavian amphitheater, Colosseo inv. 374338 \u2014 the 5th-century Lampadius text cut over the earlier metal-letter inscription whose dowel holes survive (Fig. 2, Cooley et al., Journal of Roman Archaeology 2026).",credit:"A. E. Cooley, via Journal of Roman Archaeology (open access)",licence:"CC BY 4.0",source:"https://doi.org/10.1017/S1047759426100981",hires:"https://static.cambridge.org/binary/version/id/urn:cambridge.org:id:binary:20261127074221961-0588:S1047759426100981:S1047759426100981_fig2.png",native:[2458,1844]}
};
function photoImg(r,cls){var p=PHOTOS[r.id];if(!p)return "";
 return '<img class="'+cls+'" '+(p.file.indexOf('pack:')===0?'data-pack="'+esc(p.file)+'" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="':'src="'+esc(p.file)+'"')+'" alt="'+esc(p.caption)+'" loading="lazy" decoding="async" data-inspect-title="'+esc(r.title)+'" data-inspect-caption="'+esc(p.caption)+'" data-inspect-credit="'+esc(p.credit)+'" data-inspect-licence="'+esc(p.licence)+'" data-inspect-source="'+esc(p.source)+'" data-inspect-hires="'+esc(p.hires)+'" />';}
function photoFig(r){var p=PHOTOS[r.id];if(!p)return '<div class="v330-plate">No photograph \u2014 honest plate<br>exact lawful image not yet verified</div>';
 return '<figure class="v330-fig">'+photoImg(r,"v330-photo")+'<figcaption>'+esc(p.caption)+'<br><span>Credit: '+esc(p.credit)+' \u00b7 Licence: '+esc(p.licence)+' \u00b7 <a href="'+esc(p.source)+'" target="_blank" rel="noopener">Source page \u2197</a> \u00b7 Tap photo to inspect (pinch, zoom, loupe)</span></figcaption></figure>';}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function style(){
 if(document.getElementById("v331-style"))return;
 var st=document.createElement("style");st.id="v331-style";
 st.textContent=[
 /* home image-first: readable caption on dark, photo dominant */
 "#image-first-home .hslide-title,#image-first-home .hslide-capbtn{color:#f7efdb!important}",
 "#image-first-home figcaption{color:#e8dcc2!important}",
 "#image-first-home .hcar-stage{height:min(52dvh,480px)!important}",
 "#image-first-home .hslide-cap{color:#e8dcc2!important;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}",
 "#image-first-home .hslide-meta{color:#cbbd9c!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
 /* inspector plaque collapsed by default: slim title+credit+licence, tap to expand */
 /* v331 defect 1: collapsed plaque anchored flush to bottom edge; Title + record grade + exact Credit/Licence legible; no orphaned cautious-claim line */
 ".lightbox{overflow:hidden!important}",
 ".lightbox .lb-stage{flex:1 1 auto!important;min-height:0!important}",
 "#lb-plaque{flex:none!important;margin-top:auto!important;width:100%;box-sizing:border-box}",
 ".lb-plaque.v330-collapsed{max-height:none!important;overflow:visible!important;position:relative;cursor:pointer;padding:10px 14px calc(8px + env(safe-area-inset-bottom,0px))!important;background:#f7efdb!important;color:#241c12!important}",
 ".lb-plaque.v330-collapsed h3{font-size:17px!important;line-height:1.2!important;margin:0 0 3px!important;color:#241c12!important}",
 ".lb-plaque.v330-collapsed .lb-row{margin-top:2px!important;font-size:13.5px!important;color:#3d2f1a!important}",
 ".lb-plaque.v330-collapsed [data-grade-explainer],.lb-plaque.v330-collapsed [data-most-cautious-unknown-note]{display:none!important}",
 ".lb-plaque.v330-collapsed .lb-fields{margin:5px 0 0!important}",
 ".lb-plaque.v330-collapsed .lb-fields>div{display:flex;gap:6px;font-size:13.5px;line-height:1.4;color:#241c12}",
 ".lb-plaque.v330-collapsed .lb-fields>div:nth-child(n+3){display:none!important}",
 ".lb-plaque.v330-collapsed .lb-fields dt{font-weight:700;flex:none}",
 ".lb-plaque.v330-collapsed .lb-fields dd{margin:0;overflow-wrap:anywhere}",
 ".lb-plaque.v330-collapsed .lb-cap,.lb-plaque.v330-collapsed details.lb-more,.lb-plaque.v330-collapsed>.lb-row:last-child{display:none!important}",
 ".lb-plaque.v330-collapsed::after{content:none;display:none}",
 ".lb-plaque.v330-expanded{max-height:52dvh!important;overflow-y:auto!important;background:#f7efdb!important;color:#241c12!important}",
 /* lane6-v338: fullscreen Info is a sheet BELOW a shrunken stage,
    never an overlay covering the bottom of the photograph. */
 ".lightbox.expanded.lb-info-on .lb-stage,.lightbox.fs-fixed.lb-info-on .lb-stage{position:relative!important;inset:auto!important;flex:1 1 auto!important;min-height:0!important}",
 ".lightbox.expanded.lb-info-on #lb-plaque,.lightbox.fs-fixed.lb-info-on #lb-plaque{position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;flex:none!important}",
 ".lightbox.expanded.lb-info-on .lb-top,.lightbox.fs-fixed.lb-info-on .lb-top{position:relative!important}",
 /* lane6-v337 photo-first: collapsed plaque is title + grade + exact
    credit/licence + a real 44px toggle — nothing else. v336 measured
    234px collapsed / 106px top bar at 390x844 (photo frame 228px);
    collection row and hint row go, grade pills share one wrapping
    row, title clamps to 1 line (full title when expanded and in the dialog label). */
 ".lb-plaque .lb-plaque-toggle{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin-top:4px;padding:6px 10px;background:transparent;border:0;border-top:1px solid rgba(107,83,32,.35);color:#6b5320;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}",
 ".lb-plaque .lb-plaque-toggle:focus-visible{outline:3px solid #6b5320;outline-offset:-3px}",
 ".lb-plaque.v330-collapsed{padding-top:8px!important}",
 ".lb-plaque.v330-collapsed h3{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}",
 ".lb-plaque.v330-collapsed .badge{padding:2px 8px!important;font-size:12.5px!important}",
 ".lb-plaque.v330-collapsed .lb-row{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}",
 ".lb-plaque.v330-collapsed .lb-credit{display:none!important}",
 ".lb-plaque.v330-collapsed .lic{padding:2px 8px!important}",
 /* lane6-v337 loupe tools: ONE row on phones. v336 wrapped minus /
    readout / plus / hint into 3-4 rows (~190px) and at 320px wide
    the stage measured 0px tall. Hint text stays in the viewport
    aria-label; the readout ellipsises instead of wrapping. */
 "@media(max-width:640px){.lightbox .lb-top{padding:6px 8px!important;row-gap:4px!important}.lightbox .lb-loupe-tools{flex:1 1 100%!important;min-width:0!important;flex-wrap:nowrap!important;gap:4px!important}.lightbox .lb-loupe-tools .lb-tool{flex:0 0 44px!important}.lightbox .lb-loupe-read{flex:1 1 auto!important;min-width:0!important;display:block!important;text-align:center;line-height:44px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lightbox .lb-loupe-hint{display:none!important}}",
 "@media(min-width:700px){.lightbox .lb-loupe-tools{flex:0 1 auto!important;order:0!important;flex-wrap:nowrap!important}.lightbox .lb-loupe-hint{display:none!important}.lightbox .lb-loupe-read{min-width:0!important}.lb-plaque.v330-collapsed .lb-fields{display:flex;flex-wrap:wrap;gap:2px 24px}.lb-plaque.v330-collapsed .lb-fields>div{flex:1 1 220px;min-width:0}}",
 /* lane6-v337 landscape phones: collapsed plaque must not eat the
    stage (v336: plaque 203px of 390, stage 81px expanded). */
 "@media(max-height:500px){.lb-plaque.v330-collapsed{padding:6px 12px calc(4px + env(safe-area-inset-bottom,0px))!important}.lb-plaque.v330-collapsed h3{-webkit-line-clamp:1;font-size:15px!important}.lb-plaque.v330-expanded{max-height:64dvh!important}}",
 ".v331-grade-line{font-size:13.5px;color:#3d2f1a;margin:2px 0}",
 /* map declutter */
 "#lane5-map-coverage{padding:6px 12px!important}",
 "#lane5-map-coverage summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}",
 ".map-hint{font-size:11.5px!important;padding:4px 10px!important;background:rgba(16,15,12,.82)!important;color:#f0e2c4!important;max-width:calc(100% - 110px)!important;pointer-events:none!important;animation:v330fade 1s ease 4s forwards}",
 ".map-stage .map-chip{animation:v330fade 1s ease 4s forwards}",
 ".map-tools{gap:4px!important}",
 ".map-tools button{min-width:44px!important;min-height:44px!important;width:44px!important;padding:2px!important;font-size:12px!important;background:rgba(16,15,12,.88)!important;color:#f0e2c4!important;border-radius:999px!important}",
 ".map-tools .mz-micro{display:none!important}",
 ".unlocated-pill{min-height:44px!important;padding:6px 12px!important;font-size:12.5px!important;background:rgba(16,15,12,.88)!important;color:#f0e2c4!important;max-width:46%!important}",
 "#lane5-map-coverage button,#lane5-timeline-coverage button,#lane5-graph-coverage button{border-radius:999px!important;font-weight:700!important}",
 "@keyframes v330fade{to{opacity:0;visibility:hidden}}",
 "#map-chrome .map-legend-strip{font-size:12px!important;line-height:1.35!important;padding:6px 10px!important}",
 /* timeline chips: never clipped, dates visible, wrap */
 ".tl-eras{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;flex-wrap:wrap!important;overflow:visible!important;max-height:none!important;mask-image:none!important;-webkit-mask-image:none!important;padding-right:0!important}",
 ".tl-eras .jump-label{display:block!important;grid-column:1/-1}",
 ".tl-eras .tbtn{min-height:48px!important;min-width:0;white-space:normal!important;overflow:visible!important}",
 ".tl-eras .tbtn small{display:block;white-space:normal}",
 /* wing labels: full, never truncated */
 ".ewing b,.wing b,.wing-title{overflow-wrap:anywhere!important;white-space:normal!important;text-overflow:clip!important}",
 "#tx-wings button,.tx-wing-btn{white-space:normal!important;height:auto!important;min-height:52px;text-align:left}",
 /* overlay records */
 "#v330-new{margin:14px 0;border:1px solid rgba(200,170,90,.55);border-radius:16px;padding:14px;background:var(--panel,#fff8ea)}",
 "#v330-new h2{margin:0 0 4px;font-size:1.15rem}",
 "#v330-new .v330-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px;align-items:stretch}",
 ".v330-card{text-align:left;border:1px solid var(--line,#c9b896);border-radius:12px;padding:10px;background:var(--bg-surface,#fff);cursor:pointer;font:inherit;min-height:44px;height:100%;display:flex;flex-direction:column;box-sizing:border-box}",
 ".v330-plate{display:flex;align-items:center;justify-content:center;min-height:110px;height:110px;box-sizing:border-box;border-radius:8px;background:linear-gradient(145deg,#2a2115,#171410);color:#e8dcc2;font-size:12px;text-align:center;padding:8px;margin-bottom:8px}",
 ".v330-card-photo{display:block;width:100%;height:110px;object-fit:cover;border-radius:8px;margin-bottom:8px}",
 ".v330-fig{margin:0 0 10px}.v330-photo{display:block;width:100%;max-height:52dvh;object-fit:contain;border-radius:10px;background:#171410;cursor:zoom-in}",
 ".v330-fig figcaption{font-size:13px;margin-top:6px;line-height:1.45}",
".v330-card b{display:block;line-height:1.2}.v330-card small{display:block;margin-top:4px;color:var(--ink2,#5a4a2a)}",
 "#v330-dialog{border:0;border-radius:16px;max-width:min(680px,94vw);width:min(680px,94vw);max-height:88dvh;padding:0;box-sizing:border-box}",
 "#v330-dialog::backdrop{background:rgba(10,8,5,.72)}",
 "#v330-dialog .v330-body{padding:18px 18px calc(28px + env(safe-area-inset-bottom,0px));overflow-y:auto;max-height:88dvh;box-sizing:border-box}",
 "#v330-close{position:sticky;top:0;float:right;z-index:2;margin:0 0 8px 10px;background:var(--bg-surface,#fff8ea);border:1px solid var(--line,#c9b896);font:inherit;font-weight:700}",
 "#v330-dialog .v330-plate{margin-right:86px}",
 ".v330-claim{border-top:1px solid var(--line,#c9b896);padding:10px 0}",
 ".v330-grade{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase}",
 "#v330-search-results{position:relative;z-index:60;background:var(--bg-surface,#fff);border:1px solid var(--line,#c9b896);border-radius:12px;margin-top:6px;overflow:hidden}",
 ".lightbox .lb-top{padding:6px 8px!important;gap:6px!important}",
 ".lightbox .lb-tool,.lightbox .lb-arrow,.lightbox .lb-close{min-height:44px!important;min-width:44px!important;padding:6px 10px!important;font-size:13px!important;border-radius:999px!important}",
 ".lightbox .lb-count{font-size:13px!important}",
 ".lightbox #lb-zoomread{font-size:12px!important;padding:6px 8px!important}",
 ".lightbox .lb-stage{flex:1 1 auto!important;min-height:0!important}",
 "#v330-search-results button{display:block;width:100%;text-align:left;padding:12px;min-height:44px;background:none;border:0;border-top:1px solid var(--line,#e5d9bd);cursor:pointer;font:inherit}",
 /* v331 defect 2: home hero — dark plate, legible meta/counter/licence, chips clear of bottom nav */
 "#image-first-home .hslide-slot .hslide-open{background:linear-gradient(150deg,#2a2115,#171410 70%)!important}",
 "#image-first-home .hslide-slot .hslide-open::before{color:#e8dcc2!important}",
 "#image-first-home .hslide-meta{color:#e8dcc2!important}",
 "#image-first-home .hslide-credit{color:#e8dcc2!important;font-size:13px!important;line-height:1.45!important;-webkit-line-clamp:2!important}",
 "#image-first-home .hslide-cap{-webkit-line-clamp:4!important}",
 "#image-first-home #hslide-lic .lic{background:#f7efdb!important;color:#4a3510!important;border:1px solid #c9a45c!important;font-size:12px!important;padding:4px 9px!important;border-radius:999px!important}",
 "#image-first-home .hcar-count{color:#f0d9a8!important;font-size:14px!important;font-weight:700!important}",
 "#image-first-home .hcar-chip{background:rgba(247,239,219,.12)!important;color:#f7efdb!important;border:1px solid rgba(240,217,168,.55)!important}",
 "#image-first-home .hcar-chip[aria-pressed='true']{background:#c9a45c!important;color:#241c12!important;border-color:#c9a45c!important}",
 "#image-first-home .hcar-filters{padding-bottom:14px!important;scroll-padding-bottom:96px}",
 "@media(max-width:640px){#image-first-home .hcar-stage{height:min(34dvh,300px)!important}}",
 "main.wrap,.view{scroll-padding-bottom:110px}",
 /* v331 defect 3: search sheet anchored below header, input + first result visible */
 "#filter-sheet .sheet-panel{top:calc(64px + env(safe-area-inset-top,0px))!important;max-height:calc(100dvh - 76px)!important}",
      /* v340 laneA: base .sheet-panel centres with translate(-50%,-50%); with top:64px that lifts the panel half its height off-screen above 640px (phone rule resets transform, desktop did not) */
      "@media(min-width:641px){#filter-sheet .sheet-panel{transform:translateX(-50%)!important}}",
 "#v330-search-results{position:static!important;margin:8px 0 4px!important;max-height:40dvh;overflow-y:auto}",
 /* v331 defects 6+7: no blank image voids — dark loading plate behind every slot, fade in */
 ".lab-wing-cover,.lab-shelf-cover,.card-photo img,.hstrip-tile img,.pg-card .pg-thumb img,.wing img{background:linear-gradient(150deg,#2a2115,#171410 70%)!important}",
 ".inspect-wrap{background:linear-gradient(150deg,#2a2115,#171410 70%);border-radius:10px;min-height:88px}",
 ".inspect-wrap::after{content:'Loading photograph…';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#e8dcc2;font-size:13px;font-weight:700;pointer-events:none}",
 ".inspect-wrap.v331-loaded::after,.inspect-wrap.v331-failed::after{display:none}",
 ".v331-plate-note{display:flex;align-items:center;justify-content:center;min-height:88px;border-radius:10px;background:linear-gradient(150deg,#2a2115,#171410 70%);color:#e8dcc2;font-size:13px;font-weight:700;text-align:center;padding:12px;margin:6px 0}",
 ".lab-chart-scale{display:block;font-size:12.5px;color:var(--ink2,#5a4a2a);margin:2px 0 6px}",
 ".lab-chart-row{grid-template-columns:minmax(96px,130px) 1fr 56px!important}",
 /* wings / photo-grid cards: credits smaller than titles, licence = small pill */
 ".hstrip-tile>span:first-of-type{font-size:16px!important;line-height:1.25!important}",
 ".hstrip-tile .hstrip-credit{font-family:system-ui,sans-serif!important;font-size:11.5px!important;font-weight:400!important;line-height:1.35!important;padding:0 10px 8px!important;min-height:0!important;color:var(--ink2,#5a4a2a)!important}",
 ".hstrip-tile .hstrip-credit .lic{display:inline-block!important;margin-top:5px!important;font-family:system-ui,sans-serif!important;min-height:0!important;padding:3px 9px!important}",
 ".hstrip-tile .inspect-cue{font-size:12px!important;min-height:0!important;padding:4px 10px!important}",
 ".hstrip-tile .lic,.card-photo .lic,.wing .lic,.pg-card .lic{font-size:11px!important;padding:2px 8px!important;border-radius:999px!important;white-space:normal!important}",
 ".card-photo figcaption .cap{font-size:15px!important;line-height:1.3!important}",
 ".card-photo figcaption .cmeta{font-size:11.5px!important;gap:6px!important;flex-wrap:wrap!important}",
 ".wing-credit{font-size:11.5px!important}",
 /* v332-2 zoom-upgrade toast: cream on near-black, every inspector route */
 ".lb-hires-pill{background:#171410!important;color:#f7efdb!important;border:1px solid #c9a45c!important;box-shadow:0 4px 18px rgba(0,0,0,.45)}",
 "#lb-pill-text{color:#f7efdb!important}",
 ".lb-pill-bar{background:rgba(247,239,219,.28)!important;border-radius:999px;overflow:hidden}",
 "#lb-pill-fill{background:#c9a45c!important;display:block;height:100%}",
 /* v332-4 circular emblem: round mask, no black square on cream */
 "img.brand-mark,img.hero-mark,img.charter-mark,img.boot-mark{border-radius:50%!important;object-fit:cover!important;background:transparent!important}",
 /* v332-7 home dark bar: shuffle + prev as legible as counter/next */
 "#image-first-home .hcar-btn{color:#f0d9a8!important;border-color:rgba(240,217,168,.7)!important;background:rgba(247,239,219,.10)!important;opacity:1!important}",
 "#image-first-home .hcar-btn svg{stroke:#f0d9a8!important;opacity:1!important}",
 "#image-first-home .hcar-btn[disabled]{opacity:1!important;color:#f0d9a8!important}",
 /* v332-5 search sheet: match card full width aligned with dropdowns; clear x in palette, zero blue */
 "#v330-search-results{width:100%!important;flex:1 1 100%!important;box-sizing:border-box!important}",
 "input[type='search']{accent-color:#8a6d2f;caret-color:#8a6d2f}",
 "input[type='search']::-webkit-search-cancel-button{-webkit-appearance:none!important;appearance:none!important;width:22px;height:22px;margin-left:8px;cursor:pointer;border-radius:50%;background:#f3e9d2 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236b5320' stroke-width='3' stroke-linecap='round'%3E%3Cpath d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E\") center/13px 13px no-repeat}",
 "input[type='search']::-webkit-search-decoration{-webkit-appearance:none!important;appearance:none!important}",
 /* v332-6 record modal bottom fade so text never hard-clips at the rounded edge */
 "#v330-dialog{overflow:hidden!important}",
 "#v330-dialog .v330-body{padding-bottom:calc(52px + env(safe-area-inset-bottom,0px))!important;-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 34px),transparent 100%);mask-image:linear-gradient(to bottom,#000 calc(100% - 34px),transparent 100%)}",
 ".lb-plaque.v330-expanded{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 26px),transparent 100%);mask-image:linear-gradient(to bottom,#000 calc(100% - 26px),transparent 100%)}",
 /* v332-3 plaque parity: grade pill row, wing tag, helper small + expanded-only, single-deck arrows hidden */
 ".v332-grade-row{margin:4px 0 2px!important;font-size:15px!important;color:#3d2f1a!important;display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
 ".v332-wing-tag{margin:2px 0!important}",
 ".v332-helper{display:none;font-size:11.5px;color:#6b5a3a;margin:2px 0 0}",
 ".lb-plaque.v330-expanded .v332-helper{display:block}",
 ".v332-arrows-hidden{display:none!important}",
 ".v332-unloc-note{font-size:13px;margin:8px 0}"

 ].join("\n");
 document.head.appendChild(st);
}
function fmtYear(y){if(y==null)return"date not recorded";return y<0?Math.abs(y).toLocaleString("en-GB")+" BCE":y===0?"1 BCE":y+" CE";}
/* v339 lane4: dating_label is the display label (circa/composite/bracket
   caveats live there); numeric span alone must never be shown without it.
   Null-span records show their label instead of "date not recorded". */
function datingText(r){if(r.dating_label)return r.dating_label;if(r.dating_start==null||r.dating_end==null)return"date not recorded";return r.dating_start===r.dating_end?fmtYear(r.dating_start):fmtYear(r.dating_start)+" \u2013 "+fmtYear(r.dating_end);}
function gradeOf(r){var order=["ESTABLISHED","STRONGLY_SUPPORTED","PROVISIONAL","DISPUTED","HYPOTHESIS","UNKNOWN"];var best=null;r.claims.forEach(function(c){var i=order.indexOf(c.grade);if(best===null||i<best)best=i;});return order[best]||"PROVISIONAL";}
function dialog(){
 var dlg=document.getElementById("v330-dialog");
 if(dlg)return dlg;
 dlg=document.createElement("dialog");dlg.id="v330-dialog";
 dlg.innerHTML='<div class="v330-body"></div>';
 document.body.appendChild(dlg);
 dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close();});
 return dlg;
}
function openOverlay(id){
 var r=OVERLAY.new.filter(function(x){return x.id===id;})[0];if(!r)return false;
 var dlg=dialog();
 var claims=r.claims.map(function(c){
  var srcs=c.sources.map(function(s){return '<li><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.url.replace(/^https?:\/\//,"").split("/")[0])+' ↗</a> — '+esc(s.pinpoint)+'</li>';}).join("");
  return '<div class="v330-claim"><span class="v330-grade">'+esc(c.grade.replace(/_/g," "))+'</span><p style="margin:4px 0">'+esc(c.statement)+'</p><ul style="margin:4px 0;padding-left:18px;font-size:13px">'+srcs+'</ul></div>';
 }).join("");
 var rels=(r.relationships||[]).map(function(x){return esc(x.type.replace(/_/g," "))+" → "+esc(x.target)+" ("+esc(x.grade.replace(/_/g," "))+")";}).join("<br>");
 dlg.querySelector(".v330-body").innerHTML=
  '<h1 class="v330-title" style="margin:6px 0">'+esc(r.title)+'</h1>'+
  '<button type="button" id="v330-close" style="min-height:44px;padding:8px 14px;border-radius:999px;cursor:pointer">Close</button>'+
  photoFig(r)+
  '<p class="v330-meta" style="margin:4px 0"><strong>'+esc({civilisation:"Civilisation",discovery:"Discovery",humans:"Ancient humans",technology:"Tools & technology",texts:"Texts & scripts",unresolved:"Unresolved"}[r.collection]||r.collection)+'</strong> · '+esc(datingText(r))+(r.dating_start!=null&&r.dating_end!=null?' <span style="font-size:13px">(staged span '+esc(fmtYear(r.dating_start))+' \u2013 '+esc(fmtYear(r.dating_end))+')</span>':'')+' · '+esc(r.modern_country||"")+'</p>'+
  '<p>'+esc(r.summary)+'</p>'+
  '<p style="font-size:13px">Newly added record — every claim below is graded and linked to its opened sources. '+(r.latitude!=null?'Coordinates '+r.latitude+', '+r.longitude+', from the single published source cited in its claims.':'No coordinates recorded — never guessed.')+'</p>'+
  claims+(rels?'<p style="font-size:13px"><strong>Relationships</strong><br>'+rels+'</p>':"")+
  (r.notes&&r.notes.length?'<p style="font-size:13px">'+r.notes.map(function(n){return esc(String(n).replace(/staged dating uses/i,"dating shown uses").replace(/staged/gi,"shown"));}).join("<br>")+'</p>':"");
 dlg.querySelector("#v330-close").addEventListener("click",function(){dlg.close();});
 if(!dlg.open)dlg.showModal();
 try{history.replaceState(null,"","#/record/"+encodeURIComponent(id));}catch(e){}
 return true;
}
function section(){
 var host=document.getElementById("view-explore");
 if(!host)return;
 /* lane6-v336: fill the static reserved shell in place (CLS); a
    filled section is left alone, as before. */
 var sec=document.getElementById("v330-new");
 if(sec&&!sec.hasAttribute("data-lane6-placeholder"))return;
 if(!sec){ sec=document.createElement("section");sec.id="v330-new"; }
 sec.removeAttribute("data-lane6-placeholder");
 sec.setAttribute("aria-label","Newly added records");
 sec.innerHTML="<h2>Newly added records (94)</h2>"+
  "<p style='margin:0;font-size:14px'>94 records newly added to the Atlas, bringing it to 2,132 records in total (2,038 in the main collection + these 94). 55 carry exact, licence-verified photographs or other exact images — 51 photographs, 3 maps and 1 drawing (tap an image to inspect it); 39 show an honest plate where no exact lawful image could be proven. Tap any card for graded claims and sources.</p>"+
  "<div class='v330-grid'>"+OVERLAY.new.map(function(r){
   return "<button type='button' class='v330-card' data-v330-open='"+esc(r.id)+"'>"+(PHOTOS[r.id]?photoImg(r,"v330-card-photo"):"<span class='v330-plate'>No photograph — honest plate</span>")+"<b>"+esc(r.title)+"</b><small>"+esc(datingText(r))+" · "+esc(r.modern_country||"")+"</small><small>"+esc(gradeOf(r).replace(/_/g," ").toLowerCase().replace(/^./,function(c){return c.toUpperCase();}))+" · "+r.claims.length+" claims</small></button>";
  }).join("")+"</div>"+
  "";
 var anchor=document.getElementById("image-first-home");
 /* lane6-v336: static shell already sits after the image-first
    shell — moving it would re-trigger the shift it reserves against. */
 if(sec.parentNode===host&&anchor&&sec.previousElementSibling===anchor){ /* in place */ }
 else if(anchor&&anchor.parentNode===host)host.insertBefore(sec,anchor.nextSibling);
 else if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor.nextSibling);
 else host.insertBefore(sec,host.firstChild);
 sec.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v330-open]");if(b)openOverlay(b.getAttribute("data-v330-open"));});
}

/* v339 lane4: overlay records are not in RECORDS, so renderTimeline()
   never draws them. List them in the Timeline view with their
   dating_label (92 dated + 3 label-only), tap opens the record dialog.
   Counts are computed from OVERLAY, never hardcoded. */
function overlayTimeline(){
 var host=document.getElementById("view-timeline");if(!host)return;
 if(document.getElementById("v339-overlay-timeline"))return;
 var dated=OVERLAY.new.filter(function(r){return r.dating_start!=null&&r.dating_end!=null;})
  .sort(function(a,b){return a.dating_start-b.dating_start;});
 var undated=OVERLAY.new.filter(function(r){return r.dating_start==null||r.dating_end==null;});
 var sec=document.createElement("section");sec.id="v339-overlay-timeline";
 sec.setAttribute("aria-label","Newly added records on the timeline");
 function row(r){return "<p style='margin:6px 0'><button type='button' data-v339-open='"+esc(r.id)+
  "' style='min-height:44px;text-align:left;cursor:pointer'><b>"+esc(r.title)+"</b><br><small>"+
  esc(datingText(r))+" \u00b7 "+esc(r.modern_country||"")+"</small></button></p>";}
 sec.innerHTML="<details class='drawer'><summary>Newly added records ("+OVERLAY.new.length+
  "): "+dated.length+" dated, "+undated.length+" with a dating label but no single span</summary>"+
  dated.map(row).join("")+
  (undated.length?"<h3>No single date range \u2014 dating label only</h3>"+undated.map(row).join(""):"")+
  "</details>";
 var anchor=document.getElementById("tl-norange");
 if(anchor&&anchor.parentNode===host)host.insertBefore(sec,anchor.nextSibling);
 else host.appendChild(sec);
 sec.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v339-open]");
  if(b)openOverlay(b.getAttribute("data-v339-open"));});
}
function searchHook(){
 var inp=document.getElementById("q");if(!inp||inp.dataset.v331)return;inp.dataset.v331="1";
 inp.addEventListener("input",function(){
  var q=(inp.value||"").trim().toLowerCase();
  var old=document.getElementById("v330-search-results");if(old)old.remove();
  if(q.length<3)return;
  var hits=OVERLAY.new.filter(function(r){return (r.title+" "+r.id+" "+r.summary+" "+(r.modern_country||"")+" "+((r.notes||[]).join(" "))).toLowerCase().indexOf(q)>-1;});
  if(!hits.length)return;
  var box=document.createElement("div");box.id="v330-search-results";
  box.setAttribute("aria-label","Newly added records matching your search");
  box.innerHTML="<p style='margin:0;padding:10px 12px 2px;font-size:12.5px;font-weight:700'>Newly added records</p>"+hits.map(function(r){return "<button type='button' data-v330-open='"+esc(r.id)+"'><strong>"+esc(r.title)+"</strong> · "+esc(r.modern_country||"")+"</button>";}).join("");
  var label=inp.closest("label")||inp;
  label.parentNode.insertBefore(box,label.nextSibling);
  box.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v330-open]");if(b){box.remove();openOverlay(b.getAttribute("data-v330-open"));}});
 });
}
function plaque(){
 var lb=document.querySelector(".lightbox");if(!lb)return;
 var p=lb.querySelector("#lb-plaque");if(!p||p.dataset.v330)return;p.dataset.v330="1";
 p.classList.add("v330-collapsed");
 function syncToggle(){
  var t=p.querySelector(".lb-plaque-toggle");if(!t)return;
  var ex=p.classList.contains("v330-expanded");
  t.setAttribute("aria-expanded",ex?"true":"false");
  t.textContent=ex?"Hide plate details":"Full plate details";
 }
 p.addEventListener("click",function(e){
  /* lane6-v337: the toggle button is a real control; other buttons,
     links and the details summary keep their own behaviour. */
  if(e.target.closest("a,summary"))return;
  if(e.target.closest("button")&&!e.target.closest(".lb-plaque-toggle"))return;
  var ex=p.classList.toggle("v330-expanded");
  p.classList.toggle("v330-collapsed",!ex);
  p.dataset.v331ExpandedFor=ex?(p.getAttribute("data-media-id")+"|"+p.getAttribute("data-record-id")):"";
  syncToggle();
  /* lane6-v338: expanding/collapsing the plaque changes the stage
     height; refit so the photograph is neither clipped by the
     plaque nor left floating in a stale fit. */
  try{window.dispatchEvent(new Event("resize"));}catch(err){}
 });
 function gradeLine(){
  if(p.querySelector(".v331-grade-line"))return;
  if(/Record grade:/.test(p.textContent||""))return;
  var h0=p.querySelector("h3");
  var r=OVERLAY.new.filter(function(x){return x.id===p.getAttribute("data-record-id")||(h0&&x.title===h0.textContent.trim());})[0];
  if(!r)return;
  var h=p.querySelector("h3");if(!h)return;
  var g=gradeOf(r);
  var d=document.createElement("div");d.className="v331-grade-line v332-grade-row";
  d.innerHTML='<span class="grade-pair-label">Record grade:</span> <span class="badge b-'+g+'">'+esc(g.replace(/_/g," ").toLowerCase().replace(/^./,function(c){return c.toUpperCase();}))+'</span>';
  h.parentNode.insertBefore(d,h.nextSibling);
  /* wing tag like core plaque; loupe helper moves small, expanded-only */
  var row=p.querySelector(".lb-row .lb-credit");
  if(row&&/Atlas image/.test(row.textContent||"")){
   var wing={civilisation:"Civilisation",discovery:"Discovery",humans:"Ancient humans",technology:"Tools & technology",texts:"Text & script",unresolved:"Unresolved"}[r.collection]||r.collection;
   row.textContent=wing;row.parentNode.classList.add("v332-wing-tag");
   var help=document.createElement("div");help.className="v332-helper";
   help.textContent="Tap Loupe for 2\u201312\u00d7 magnification on top of zoom.";
   row.parentNode.parentNode.insertBefore(help,row.parentNode.nextSibling);
  }
 }
 gradeLine();
 new MutationObserver(function(){
  var mid=p.getAttribute("data-media-id")+"|"+p.getAttribute("data-record-id");
  if(p.dataset.v331Media&&p.dataset.v331Media!==mid){
   p.classList.remove("v330-expanded");p.classList.add("v330-collapsed");p.scrollTop=0;
  }
  p.dataset.v331Media=mid;
  if(!p.classList.contains("v330-expanded"))p.classList.add("v330-collapsed");
  syncToggle();
  gradeLine();
 }).observe(p,{childList:true});
}
function mapDeclutter(){
 var strip=document.getElementById("lane5-map-coverage");
 if(strip&&strip.dataset.v330!=="1"){
  strip.dataset.v330="1";
  var txt=strip.querySelector("span");
  if(txt){
   var det=document.createElement("details");
   det.innerHTML="<summary>Coverage: 625 of 2,132 records plotted with a grounded pin (27%)</summary>";
   var p=document.createElement("p");p.textContent=txt.textContent;p.style.margin="6px 0";
   det.appendChild(p);txt.replaceWith(det);
  }
 }
}
function wingLabels(){
 var map={"1 Mythology":"1 · Mythology & Sacred Epics","2 Biblical & religious":"2 · Biblical & Religious Texts","3 Archive":"3 · Historical, Legal & Archival Corpora","Collections":"All collections"};
 document.querySelectorAll("#view-lab button, #tx-wings button").forEach(function(b){
  var t=(b.childNodes[0]&&b.childNodes[0].textContent||"").trim();
  if(map[t])b.childNodes[0].textContent=map[t];
 });
}
function route(){
 var m=(location.hash||"").match(/^#\/record\/([a-z0-9-]+)$/);
 if(m)openOverlay(decodeURIComponent(m[1]));
}
/* v331 defects 6+7: every image slot shows photo, dark loading plate, or
   honest no-photo plate — never attribution under an empty slot. */
function imgGuard(){
 document.querySelectorAll(".lab-wing-cover,.lab-shelf-cover,.hstrip-tile img,.card-photo img,.hslide-slot img").forEach(function(img){
  if(img.dataset.v331g)return;img.dataset.v331g="1";
  var wrap=img.closest(".inspect-wrap");
  function loaded(){img.classList.add("v331-loaded");if(wrap)wrap.classList.add("v331-loaded");}
  function failed(){
   if(img.__atlasRetryPending)return;
   if(wrap&&!wrap.classList.contains("v331-failed")){
    wrap.classList.add("v331-failed");
    var note=document.createElement("span");note.className="v331-plate-note";
    note.textContent="No photograph could be loaded here — honest plate. Caption and source are on the record.";
    wrap.parentNode.insertBefore(note,wrap.nextSibling);
    var cap=note.nextElementSibling;
    if(cap&&/lab-wing-cover-cap/.test(cap.className||""))cap.style.display="none";
    img.style.display="none";
   }
  }
  if(img.complete&&img.naturalWidth)loaded();
  img.addEventListener("load",loaded);
  img.addEventListener("error",function(){setTimeout(failed,1200);});
 });
}
/* v331 defect 7: Las Médulas accent at display layer (packed data untouched) */
function medulas(){
 try{
  if(window.byId&&byId["las-medulas-roman-mining"])byId["las-medulas-roman-mining"].title="Las Médulas — Roman hydraulic gold mining";
  if(window.RECORDS)RECORDS.forEach(function(r){if(r.id==="las-medulas-roman-mining")r.title="Las Médulas — Roman hydraulic gold mining";});
 }catch(e){}
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){if(n.nodeValue&&n.nodeValue.indexOf("Las Medulas")>-1)n.nodeValue=n.nodeValue.replace(/Las Medulas/g,"Las Médulas");});
}

/* v332-1 map count reconciles: the newly added records are not plotted
   on the map canvas, so they belong in the No-pin total (computed from the
   record data itself, never hardcoded) and are listed in the drawer. */
function unlocRegionOfNew(r){
 var s=r.modern_country||"";
 if(/Iraq|Syria|Turkey|Iran|Yemen|Jordan|Saudi|Israel|Palestine|Lebanon|Armenia|Anatolia|Mesopotamia|Levant|Arabia/i.test(s))return "neareast";
 if(/Egypt|Sudan|Libya|Nigeria|Ethiopia|Kenya|South Africa|Chad|Cameroon|Mali|Mauritania|Zimbabwe|Zambia|Algeria|Tunisia|Morocco|Nubia|Kush|Africa/i.test(s))return "africa";
 if(/Greece|Italy|Spain|France|Britain|England|Scotland|Wales|Ireland|Germany|Croatia|Bulgaria|Romania|Ukraine|Cyprus|Malta|Portugal|Europe/i.test(s))return "europe";
 if(/China|India|Pakistan|Indonesia|Vietnam|Cambodia|Mongolia|Turkmenistan|Uzbekistan|Kazakhstan|Afghanistan|Nepal|Thailand|Myanmar|Japan|Korea|Papua|Solomon|Vanuatu|Fiji|Samoa|Asia/i.test(s))return "asia";
 if(/United States|Mexico|Peru|Bolivia|Chile|Guatemala|Honduras|Ecuador|Colombia|Brazil|Argentina|Americas|Mesoamerica|Andes/i.test(s))return "americas";
 return "global";
}
function mapCounts(){
 var nNew=OVERLAY.new.length;
 var toggle=document.getElementById("unlocated-toggle");
 if(toggle){
  var m=(toggle.textContent||"").match(/No pin \u00b7 ([\d,]+)/);
  if(m){
   var core=parseInt(m[1].replace(/,/g,""),10);
   if(core>0&&toggle.dataset.v332Total!==""+core){
    if(toggle.dataset.v332Core!==""+core){toggle.dataset.v332Core=""+core;toggle.dataset.v332Total=""+(core+nNew);}
    var total=parseInt(toggle.dataset.v332Total,10);
    toggle.textContent="No pin \u00b7 "+total.toLocaleString("en-GB");
    var cov=document.getElementById("lane5-map-coverage");
    var cm=cov?(cov.textContent||"").match(/of ([\d,]+) records plotted/):null;
    var grand=cm?cm[1]:(total).toLocaleString("en-GB");
    toggle.setAttribute("aria-label","No location ("+total.toLocaleString("en-GB")+" of "+grand+") \u2014 browse records with no single pin");
   }
  }
 }
 var drawer=document.getElementById("unlocated-drawer");
 if(!drawer)return;
 var existingNote=drawer.querySelector("#v332-unloc-note");
 if(existingNote){
  var cEl=document.getElementById("unloc-count");
  var totStored=existingNote.dataset.v332Total, coreStored=existingNote.dataset.v332Core;
  if(cEl&&totStored&&coreStored&&cEl.textContent.indexOf("of "+coreStored+" unlocated")>-1)
   cEl.textContent=cEl.textContent.replace("of "+coreStored+" unlocated","of "+Number(totStored).toLocaleString("en-GB")+" unlocated");
  return;
 }
 var head=drawer.querySelector(".unloc-head h3");
 if(!head)return;
 var hm=(head.textContent||"").match(/\(([\d,]+)\)/);if(!hm)return;
 var coreN=parseInt(hm[1].replace(/,/g,""),10), totN=coreN+nNew;
 head.textContent="Records with no pin ("+totN.toLocaleString("en-GB")+")";
 var banner=drawer.querySelector(".unloc-banner");
 if(banner)banner.textContent=banner.textContent.replace("These "+coreN+" records","These "+totN.toLocaleString("en-GB")+" records");
 drawer.querySelectorAll("[data-unloc-region]").forEach(function(b){
  var key=b.getAttribute("data-unloc-region");
  var add=key==="all"?nNew:OVERLAY.new.filter(function(r){return unlocRegionOfNew(r)===key;}).length;
  if(!add)return;
  b.textContent=b.textContent.replace(/([\d,]+)\s*$/,function(x){return (parseInt(x.replace(/,/g,""),10)+add).toLocaleString("en-GB");});
 });
 var rows=document.getElementById("unloc-rows");
 if(rows){
  var note=document.createElement("div");note.id="v332-unloc-note";
  note.dataset.v332Core=""+coreN;note.dataset.v332Total=""+totN;
  var activeBtn=drawer.querySelector("[data-unloc-region][aria-pressed='true']");
  var activeRegion=activeBtn?activeBtn.getAttribute("data-unloc-region"):"all";
  var qEl=document.getElementById("unloc-search");
  var q=qEl?(qEl.value||"").trim().toLowerCase():"";
  var shownNew=OVERLAY.new.filter(function(r){
   return (activeRegion==="all"||unlocRegionOfNew(r)===activeRegion)&&
    (!q||(r.title+" "+(r.modern_country||"")).toLowerCase().indexOf(q)>-1);});
  note.innerHTML="<p class='v332-unloc-note'><strong>Newly added records ("+shownNew.length+" of "+nNew+")</strong> \u2014 listed here and not plotted on this map; no pin is drawn for them.</p>"+
   shownNew.map(function(r){
    return "<button type='button' class='unloc-row' data-v332-open='"+esc(r.id)+"'><b>"+esc(r.title)+"</b><span>"+
     esc({civilisation:"Civilisation",discovery:"Discovery",humans:"Ancient humans",technology:"Tools & technology",texts:"Text & script",unresolved:"Unresolved"}[r.collection]||r.collection)+
     " \u00b7 Record grade: "+esc(gradeOf(r).replace(/_/g," ").toLowerCase().replace(/^./,function(c){return c.toUpperCase();}))+
     " \u00b7 "+esc(r.modern_country||"")+"</span></button>";
   }).join("");
  rows.insertBefore(note,rows.firstChild);
  note.addEventListener("click",function(e){
   var b=e.target.closest&&e.target.closest("[data-v332-open]");
   if(b)openOverlay(b.getAttribute("data-v332-open"));
  });
 }
 var count=document.getElementById("unloc-count");
 if(count&&count.textContent){
  count.textContent=count.textContent.replace("of "+coreN+" unlocated","of "+totN.toLocaleString("en-GB")+" unlocated");
  var ab=drawer.querySelector("[data-unloc-region][aria-pressed='true']");
  var qe=document.getElementById("unloc-search");
  if((!ab||ab.getAttribute("data-unloc-region")==="all")&&!(qe&&(qe.value||"").trim()))
   count.textContent=count.textContent.replace("Showing "+coreN+" of","Showing "+totN.toLocaleString("en-GB")+" of");
 }
}
/* v332-3 single-image deck: no active carousel arrows on 1/1 */
function deckArrows(){
 var c=document.getElementById("lb-count");if(!c)return;
 var single=/^\s*1\s*\/\s*1\s*$/.test(c.textContent||"");
 ["lb-prev","lb-next"].forEach(function(id){
  var b=document.getElementById(id);if(!b)return;
  b.classList.toggle("v332-arrows-hidden",single);
  if(single){b.setAttribute("aria-hidden","true");b.disabled=true;}
  else{b.removeAttribute("aria-hidden");b.disabled=false;}
 });
}
/* v332-5 search counts explain the split, computed live */
function searchCounts(){
 var box=document.getElementById("v330-search-results");
 var live=document.getElementById("filter-live-count");
 var done=document.getElementById("filters-done");
 if(!live)return;
 if(!box){return;}
 var nNew=box.querySelectorAll("button[data-v330-open]").length;
 if(!nNew)return;
 var m=(live.textContent||"").match(/^([\d,]+) records match$/);
 if(m){
  var core=parseInt(m[1].replace(/,/g,""),10);
  live.dataset.v332Core=""+core;
  var tot=core+nNew;live.textContent=tot.toLocaleString("en-GB")+(tot===1?" record matches":" records match")+" \u2014 "+nNew+" newly added (above)"+(core?" + "+core.toLocaleString("en-GB")+" more in the Atlas":"");
  if(done)done.textContent=core?("Show "+core.toLocaleString("en-GB")+" more records"):("Show the newly added "+(nNew===1?"match":"matches"));
 }
}
/* v332-8 attribution separator consistent in credit surfaces */
function creditSweep(){
 document.querySelectorAll(".credit,.hstrip-credit,.lb-fields dd,.exp-credit,.tour-credit,.gsheet-credit,.pg-credit,.wing-credit,.jcard-credit,#hslide-credit,.card-photo .cmeta span,.v330-fig figcaption span").forEach(function(el){
  if(el.children.length&&el.querySelector("a,button"))return;
  var s=el.textContent||"";
  if(s.indexOf("Wikimedia Commons")<0)return;
  var fixed=s.replace(/\s*\/\s*Wikimedia Commons/g,", via Wikimedia Commons")
             .replace(/,\s*(?!via\s)Wikimedia Commons/g,", via Wikimedia Commons");
  if(fixed!==s)el.textContent=fixed;
 });
}
function init(){style();section();overlayTimeline();searchHook();plaque();mapDeclutter();wingLabels();route();imgGuard();medulas();mapCounts();deckArrows();searchCounts();creditSweep();
 var _v332Pend=false;
 new MutationObserver(function(){if(_v332Pend)return;_v332Pend=true;setTimeout(function(){_v332Pend=false;section();overlayTimeline();searchHook();plaque();mapDeclutter();wingLabels();imgGuard();mapCounts();deckArrows();searchCounts();},120);}).observe(document.body,{childList:true,subtree:true});
 setInterval(function(){if(document.hidden)return;imgGuard();medulas();mapCounts();deckArrows();searchCounts();creditSweep();},1200);
 /* lane6-v337: no 300ms plaque poll — app.js collapses the plaque
    synchronously on open/plate change; the plaque MutationObserver
    in plaque() is the backstop. */
}
document.addEventListener("pointerdown",function(e){
 /* v330: inspector is not in the dialog top layer; close the record
    dialog first so the loupe/inspector is actually visible. */
 var img=e.target&&e.target.closest?e.target.closest("#v330-dialog img"):null;
 if(img){var d=document.getElementById("v330-dialog");if(d&&d.open)d.close();}
},true);
window.addEventListener("hashchange",route);
style();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,150);});
else setTimeout(init,150);
window.__atlasV332={open:openOverlay,records:OVERLAY.new.map(function(r){return r.id;})};window.__atlasV331={open:openOverlay,records:OVERLAY.new.map(function(r){return r.id;})};window.__atlasV329={open:openOverlay,records:OVERLAY.new.map(function(r){return r.id;})};
})();

/* folded lane1/overlay-v333-lane1.js */
/* v333 lane1 fact-check overlay — SAFE, idempotent, in-memory only.
   Does NOT edit packed/factored data. Mutates window.ATLAS record dating
   and source url/doi fields if present; re-applies on hashchange and for
   the first 10s (lazy shard hydration may replace objects).
   Overlay-record fixes (Talayotic/Chenla/Unětice/Colosseum) cannot be
   reached here — they live in the v332-fix.js OVERLAY closure and must be
   edited in that plain-JS file at v333 build time. See patch.json. */
(function(){
"use strict";
var DATING={"clovis-pre-clovis-debate":[-21050,-10800],"seleucia-on-the-tigris":[-307,215],"etruscans":[-900,-264],"tikopia-polynesian-outlier-sequence":[-900,1800],"mahabharata":[-400,400],"sacsayhuaman-inca-stonework":[900,1536],"senet-egyptian-board-game":[-3100,-332],"damascus-steel":[null,null],"astrolabe-greek-islamic":[null,null],"funan-oc-eo":[1,627],"lejja-iron-smelting":[null,null],"pukara-culture-titicaca":[-500,400],"tiwanaku-pumapunku":[110,1000],"sao-civilisation":[-1800,1800],"meroe-north-cemetery-pyramids":[-270,350],"nok-culture":[-1500,-1],"corleck-head":[1,200],"fremont-culture-change-and-abandonment":[1,1300],"ertebolle-culture":[-5400,-3950],"chan-chan":[850,1470],"maiden-castle-hillfort":[-600,43],"champa-my-son":[192,1832],"xiongnu-confederation":[-209,100],"mali-empire-niani-timbuktu":[1235,1550],"west-mexico-shaft-tomb-tradition":[-300,400],"sarai-nahar-rai":[null,null],"uan-muhuggiag":[-3400,-2700],"co-loa-ancient-citadel":[-300,950],"templo-mayor-of-tenochtitlan":[1325,1521],"nippur":[-5000,800],"akwanshi-ikom-monoliths-cross-river":[null,null],"ngarrabullgan-cave-north-queensland":[null,null],"jubbah-and-shuwaymis":[null,null],"fort-rock-cave-oregon":[-8450,-7150],"xinglongwa-culture-xinglonggou-chahai":[-6350,-5450],"sintashta-chariots":[-2050,-1750],"upano-valley-garden-urbanism":[-500,600],"pech-merle-cave-and-the-spotted-horses":[-27050,-14050],"hoyo-negro-and-naia":[-11050,-10050],"manis-mastodon-bone-point":[-12045,-11840],"hjortspring-boat":[-381,-161],"dur-sharrukin":[-717,-705],"tomb-of-fu-hao":[-1200,-1200],"wrangel-island":[-2000,-1400],"great-serpent-mound":[null,null],"solutrean-hypothesis-clovis-origins":[null,null],"meadowcroft-rockshelter":[-14000,-6060]};
/* v339 lane4: [start,end,display_label] — label is set whenever given,
   so cards/timeline never show a stale generated label for a patched span.
   Packed .pack/core-index data is not edited; this is in-memory only and
   re-applies after lazy shard hydration replaces stub datings. */
var DATING_LANE4={"voynich-manuscript": [1404, 1438, "parchment radiocarbon 1404–1438 (95% probability) — dates the parchment, not the writing"], "palmyrene-empire-zenobia": [260, 273, "AD 260 Odaenathus' eastern command to 272 fall of Zenobia and 273 razing of Palmyra (regency 267–272)"], "katumuwa-stele": [-743, -732, "mid-8th century BCE, reign of Panamuwa II c.743–733/732 BCE (exhibit dating about 735 BCE)"], "mesa-verde": [1180, 1300, "cliff dwellings built 1180–1300 CE (occupation of Mesa Verde from c.450; occupation ended by 1300)"], "mutapa-empire": [1450, 1760, "state formation 14th–15th century, conventionally c.1450; fragmentation c.1760 (Portuguese vassalage from 1629, conquest 1884)"], "roanoke-lost-colony": [1587, 1590, "colony planted July 1587; found abandoned 18 August 1590 (disappearance window, not a proven end date)"], "orkhon-inscriptions": [732, 735, "monuments erected AD 732 (Kül Tigin) and AD 735 (Bilge Khagan)"], "borobudur-shailendra-monument-java": [701, 900, "built in the 8th and 9th centuries AD under the Syailendra Dynasty (century bracket, not exact construction years)"], "chola-dynasty-maritime-and-temple-architecture": [880, 1279, "Met Chola period 880–1279 (9th-century monarchy at Thanjavur; rule four and a half centuries)"], "ghana-empire-wagadu": [300, 1250, "c.300 to mid-13th century (height 9th–11th centuries; endpoints approximate)"], "kilwa-kisiwani-swahili-coast-coral-stone-port": [801, 1900, "occupied 9th–19th century, peak 13th–14th centuries (century bracket)"], "novgorod-birch-bark-manuscripts": [1025, 1500, "annotated documents 1025–1500 (11th–15th centuries; a few early 16th)"], "tabulae-iguvinae-umbrian-bronze-tablets": [-300, -100, "inscribed late 3rd to early 1st century BCE (century bracket; tablets III–IV earliest, VI–VII latest)"], "kanem-bornu-empire": [850, 1893, "state probably founded mid-9th century CE; conquered 1893 (foundation approximate)"], "benin-bronzes": [1401, 1900, "corpus largely 15th–19th century (palace plaques probably 1500 to mid-1600s; century bracket for the corpus)"], "atlantis-plato-account": [-360, -360, "text date c.360 BCE (Timaeus) — the story's internal c.9600 BCE date is fictional, not historical"], "codex-mendoza": [1541, 1541, "painted codex compiled around 1541 (Thevet's 1553 signatures give a firm terminus; composite volume later)"], "dresden-codex": [1300, 1521, "SLUB later-Postclassic estimate ca.1300–1521 (other estimates 11th/12th to 14th/15th century — disputed)"], "buried-pyramid-of-sekhemkhet": [-2649, -2640, "c.2640s BC, 3rd Dynasty reign of Sekhemkhet (absolute Old Kingdom dates vary by chronology)"], "blombos-cave-ochre-shell-beads": [-98050, -70050, "Middle Stone Age sequence 100–72 ka (workshop c.100,000 years ago; bead phase c.75.6 ka) — BP-converted bracket"], "tianyuan-man-early-east-asian-modern-human": [-40050, -37050, "42,000–39,000 calendar years BP (BP-converted)"], "red-deer-cave-people-maludong": [-12360, -9560, "about 14,310–11,510 cal yr BP across Maludong and Longlin (BP-converted outer bracket)"], "la-ferrassie-burials": [-52050, -38050, "Mousterian layers dated 54±3 to 40±2 ka constraining the adult skeletons (layer bracket, BP-converted; La Ferrassie 8 directly 41.7–40.8 ka cal BP)"], "karatepe-bilingual": [-800, -701, "8th century BC (mid-8th century BC in Turkish Museums framing; century bracket only)"], "corleck-head": [1, 200, "c. AD 1–200, Late Iron Age (NMI; stored start corrected from year 0 — there is no year 0)"], "fremont-culture-change-and-abandonment": [1, 1300, "AD 1–1300 (stored start corrected from year 0 — there is no year 0)"]};
function apply(){
 try{
  var A=window.ATLAS; if(!A) return;
  (A.records||[]).forEach(function(r){
   var d=DATING_LANE4[r.id]||DATING[r.id]; if(!d) return;
   if(r.dating){ r.dating.start_year=d[0]; r.dating.end_year=d[1]; if(d[2])r.dating.display_label=d[2]; }
   if(r.datings && r.datings[0]){ r.datings[0].start_year=d[0]; r.datings[0].end_year=d[1]; if(d[2])r.datings[0].display_label=d[2]; }
  });
  var S=A.sources||{};
  Object.keys(S).forEach(function(id){
   var s=S[id]; if(!s) return;
   if(typeof s.url==="string"){
    if(s.url.indexOf(" ")>=0) s.url=s.url.replace(/ /g,"%20");
    s.url=s.url.replace("en.m.wikipedia.org","en.wikipedia.org");
    var m=s.url.match(/openurl\.ebsco\.com.*doi%3A([^&]+)/);
    if(m) s.url="https://doi.org/"+decodeURIComponent(m[1]);
   }
   if(typeof s.doi==="string" && s.doi.indexOf("https://doi.org/")===0)
    s.doi=s.doi.slice("https://doi.org/".length);
  });
 }catch(e){/* never break boot for a correction overlay */}
}
apply();
var n=0,iv=setInterval(function(){apply(); if(++n>120) clearInterval(iv);},500); /* v339 lane4: 60s, covers late shard hydration */
window.addEventListener("hashchange",apply);
})();


/* folded lane5/lane5-v333.js */
/* Lane5 v333 (staged, additive): param deep links, computed coverage,
   recent/saved search chips, Continue/Learn card, map<->timeline cross-links.
   Base: v332 (assets/lane5.js + assets/best326.js stay untouched).
   Boot-safe: deferred, init on idle, NO fetch at boot. The core index is
   loaded only when the Map or Timeline view is first shown, reusing
   __atlasCritic25.loadCore when present. Phone-first, palette-only
   (cream/bronze/gold/ink — zero blue), 44px targets, reduced-motion safe.
   No record content, counts or dates are invented: every number shown is
   computed from the core index, read from the live DOM, or read from this
   device's own progress storage. */
(function () {
  "use strict";

  /* ---------- pure helpers (unit-tested in Node, no DOM needed) ---------- */

  var VIEWS = {
    map: "map", timeline: "timeline", graph: "graph", connections: "graph",
    photos: "photos", assistant: "assistant", ask: "assistant",
    listed: "listed", explore: "explore", home: "explore",
    texts: "texts", lab: "texts", reader: "texts"
  };
  var DIALOGS = { journeys: "journeys", review: "review", meanwhile: "meanwhile", daily: "daily" };

  function parseHash(hash) {
    var m = String(hash || "").match(/^#\/([a-z]+)(?:\?(.*))?$/);
    if (!m) return null;
    var name = m[1], params = {};
    if (m[2]) {
      m[2].split("&").forEach(function (pair) {
        var i = pair.indexOf("=");
        if (i > 0) {
          try { params[decodeURIComponent(pair.slice(0, i))] = decodeURIComponent(pair.slice(i + 1).replace(/\+/g, " ")); }
          catch (e) { /* malformed escape: ignore that pair, never throw */ }
        }
      });
    }
    if (name === "search") return { kind: "search", q: (params.q || "").trim() };
    if (name === "learn") return { kind: "learn" };
    if (DIALOGS[name]) return { kind: "dialog", dialog: DIALOGS[name] };
    if (VIEWS[name]) {
      return {
        kind: "view", view: VIEWS[name],
        q: (params.q || "").trim(),
        year: params.year != null && params.year !== "" && isFinite(+params.year) ? +params.year : null
      };
    }
    return null;
  }

  function nearestEra(year, eras) {
    var best = null, bestDist = Infinity;
    (eras || []).forEach(function (e) {
      var d = Math.abs(e - year);
      if (d < bestDist) { bestDist = d; best = e; }
    });
    return best;
  }

  /* records: core-index rows already mapped to objects (critic25/best326 shape) */
  function coverageFromRecords(records) {
    var total = records.length, plotted = 0, dated = 0, both = 0;
    records.forEach(function (r) {
      var p = r.latitude != null && r.longitude != null;
      var d = r.dating_start != null;
      if (p) plotted++;
      if (d) dated++;
      if (p && d) both++;
    });
    return {
      total: total, plotted: plotted, dated: dated, both: both,
      unplotted: total - plotted, undated: total - dated,
      plottedPct: total ? Math.round(plotted / total * 100) : 0,
      datedPct: total ? Math.round(dated / total * 100) : 0
    };
  }

  function dueReviewCount(review, now) {
    if (!review || typeof review !== "object") return 0;
    return Object.keys(review).filter(function (id) {
      return review[id] && review[id].due <= now;
    }).length;
  }

  function completedStops(progress) {
    if (!progress || typeof progress !== "object") return 0;
    return Object.keys(progress).filter(function (id) { return !!progress[id]; }).length;
  }

  function mergeRecent(list, q, cap) {
    q = String(q || "").trim();
    if (q.length < 2) return (list || []).slice();
    return [q].concat((list || []).filter(function (x) {
      return String(x).toLowerCase() !== q.toLowerCase();
    })).slice(0, cap || 8);
  }

  function toggleSaved(list, q) {
    q = String(q || "").trim();
    var has = (list || []).some(function (x) { return String(x).toLowerCase() === q.toLowerCase(); });
    return has
      ? (list || []).filter(function (x) { return String(x).toLowerCase() !== q.toLowerCase(); })
      : [q].concat(list || []).slice(0, 12);
  }

  function fmt(n) { return Number(n).toLocaleString("en-GB"); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var api = {
    parseHash: parseHash, nearestEra: nearestEra,
    coverageFromRecords: coverageFromRecords, dueReviewCount: dueReviewCount,
    completedStops: completedStops, mergeRecent: mergeRecent, toggleSaved: toggleSaved
  };
  if (typeof window !== "undefined") window.__atlasLane5v333 = api;
  if (typeof document === "undefined") return; /* Node test harness stops here */

  /* ---------- DOM layer ---------- */

  var RECENT_KEY = "atlas-recent-searches";       /* shared with lane5.js */
  var SAVED_KEY = "atlas-lane5-saved-searches";
  var coverageDone = false, corePromise = null;
  var lastUserNavAt = 0, programmaticUntil = 0;

  function store(k, v) {
    try {
      if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null");
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function go(view) {
    var b = document.querySelector('[data-bnav="' + view + '"]') ||
            document.querySelector('[data-nav="' + view + '"]') ||
            document.querySelector('[data-more="' + view + '"]');
    if (b) { programmaticUntil = Date.now() + 80; b.click(); return true; }
    return false;
  }
  function openDialog(name, tries) {
    tries = tries || 0;
    if (window.__atlasBest326 && window.__atlasBest326[name]) { window.__atlasBest326[name](); return; }
    if (tries < 12) setTimeout(function () { openDialog(name, tries + 1); }, 400);
  }
  function setHash(h) { try { history.pushState(null, "", h); } catch (e) { location.hash = h; } }

  function runSearch(q) {
    q = String(q || "").trim();
    if (!q) return;
    store(RECENT_KEY, mergeRecent(store(RECENT_KEY) || [], q, 8));
    setHash("#/search?q=" + encodeURIComponent(q));
    var top = document.getElementById("top-search");
    if (top) top.click(); /* opens the real search sheet, which focuses #q */
    var attempts = 0;
    (function fill() {
      var input = document.getElementById("q");
      if (input) {
        input.value = q;
        ["input", "change", "keyup"].forEach(function (t) {
          input.dispatchEvent(new Event(t, { bubbles: true }));
        });
        return;
      }
      if (++attempts < 12) setTimeout(fill, 150);
    })();
    refreshLearn();
  }

  /* The app router occasionally resets an unfamiliar param hash back to
     Explore after the first navigation. Guard for a few seconds: re-assert
     the destination until it sticks, but stop the instant the user taps a
     nav control themselves (programmatic clicks are marked in go()). */
  function guardView(viewId, viewName, action) {
    var routeAt = Date.now(), acted = false, ticks = 0;
    (function tick() {
      /* nav clicks in the first 1.2s are the app/lane5 router settling
         (incl. its reset-to-Explore), not the user; honour later taps */
      if (lastUserNavAt > routeAt + 1200) return;
      var view = document.getElementById(viewId);
      if (view && !view.hidden) {
        if (!acted) acted = action();
      } else if (view) {
        acted = false;
        go(viewName);
      }
      if (++ticks < 16) setTimeout(tick, 400);
    })();
  }

  function runMapSearch(q) {
    go("map");
    guardView("view-map", "map", function () {
      var input = document.getElementById("map-search");
      if (!input) return false;
      input.value = q;
      ["input", "change", "keyup"].forEach(function (t) {
        input.dispatchEvent(new Event(t, { bubbles: true }));
      });
      return true;
    });
  }

  function jumpTimelineYear(year) {
    go("timeline");
    guardView("view-timeline", "timeline", function () {
      var btns = Array.prototype.slice.call(document.querySelectorAll("[data-tlera]"));
      if (!btns.length) return false;
      var eras = btns.map(function (b) { return +b.getAttribute("data-tlera"); });
      var target = nearestEra(year, eras);
      var btn = btns.filter(function (b) { return +b.getAttribute("data-tlera") === target; })[0];
      if (!btn) return false;
      programmaticUntil = Date.now() + 80;
      btn.click(); /* the app's own era-jump control, never a guessed slider position */
      return true;
    });
  }

  function handleRoute() {
    var r = parseHash(location.hash);
    if (!r) return;
    if (r.kind === "search") { if (r.q) runSearch(r.q); return; }
    if (r.kind === "dialog") { openDialog(r.dialog); return; }
    if (r.kind === "learn") {
      go("explore");
      setTimeout(function () {
        var card = document.getElementById("lane5-learn");
        if (card) card.scrollIntoView({ block: "start" });
      }, 350);
      return;
    }
    if (r.kind === "view") {
      if (r.view === "map" && r.q) { runMapSearch(r.q); return; }
      if (r.view === "timeline" && r.year != null) { jumpTimelineYear(r.year); return; }
      /* plain view links stay with lane5.js routing — no double-driving */
    }
  }

  /* ----- computed coverage: replaces lane5.js hardcoded denominators ----- */

  function loadCore() {
    if (corePromise) return corePromise;
    if (window.__atlasCritic25 && window.__atlasCritic25.loadCore) {
      corePromise = window.__atlasCritic25.loadCore();
    } else {
      corePromise = fetch("assets/data/atlas-core-index.json?v=" + (window.__ATLAS_BUILD_ID || ""))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          var cols = d.columns;
          return { records: d.records.map(function (row) {
            var o = {}; cols.forEach(function (c, i) { o[c] = row[i]; }); return o;
          }) };
        });
    }
    return corePromise;
  }

  /* Newly added records live outside the core index in v332; the map pill
     already counts them. Read that live total instead of assuming a number:
     diff = live total - core total (0 once they are folded into the core). */
  function liveTotal(coreTotal) {
    var text = (document.getElementById("view-map") || {}).textContent || "";
    var m = text.match(/of\s+([\d,]+)\s+records plotted/);
    if (m) {
      var n = parseInt(m[1].replace(/,/g, ""), 10);
      if (isFinite(n) && n >= coreTotal) return n;
    }
    return coreTotal;
  }

  function setStripText(id, text) {
    var strip = document.getElementById(id);
    if (!strip) return false;
    /* v332-fix folds the map strip into <details><summary>+<p>; the timeline
       strip keeps lane5.js's plain <span>. Handle both shapes. */
    var det = strip.querySelector("details");
    if (det) {
      var summary = det.querySelector("summary");
      var p = det.querySelector("p");
      if (summary) summary.textContent = text.split(";")[0].replace(/^Coverage, honestly: /, "Coverage: ");
      if (p) p.textContent = text;
      return true;
    }
    var span = strip.querySelector("span");
    if (span) span.textContent = text;
    return true;
  }

  function addCrossLinks() {
    [["lane5-map-coverage", [["timeline", "Timeline"], ["meanwhile", "Meanwhile, elsewhere"], ["nearMe", "Near me"]]],
     ["lane5-timeline-coverage", [["map", "Map"], ["meanwhile", "Meanwhile, elsewhere"], ["journeys", "5-minute journeys"]]]
    ].forEach(function (pair) {
      var strip = document.getElementById(pair[0]);
      if (!strip || strip.querySelector(".l5x-cross")) return;
      var row = document.createElement("div");
      row.className = "l5x-cross";
      pair[1].forEach(function (item) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "l5x-chip"; b.textContent = item[1];
        b.addEventListener("click", function () {
          if (item[0] === "map" || item[0] === "timeline") { setHash("#/" + item[0]); go(item[0]); }
          else openDialog(item[0]);
        });
        row.appendChild(b);
      });
      strip.appendChild(row);
    });
  }

  function computeCoverage() {
    if (coverageDone) return;
    coverageDone = true;
    loadCore().then(function (core) {
      var c = coverageFromRecords(core.records || []);
      var total = liveTotal(c.total);
      var extra = total - c.total;
      var extraNote = extra > 0
        ? " That is " + fmt(c.total) + " core records plus " + fmt(extra) +
          " newly added, which are listed in the No-pin drawer and never plotted or guessed."
        : " Records without a single grounded point are never plotted or guessed.";
      setStripText("lane5-map-coverage",
        "Coverage, honestly: " + fmt(c.plotted) + " of " + fmt(total) +
        " records are plotted with a grounded pin (" +
        (total ? Math.round(c.plotted / total * 100) : 0) + "%); " + fmt(c.both) +
        " of those are both pinned and dated." + extraNote);
      setStripText("lane5-timeline-coverage",
        "Coverage, honestly: " + fmt(c.dated) + " of " + fmt(c.total) +
        " core records are dated (" + c.datedPct + "%); " + fmt(c.undated) +
        " undated core records are listed separately, never given invented dates." +
        (extra > 0 ? " Plus " + fmt(extra) + " newly added records — find them through Search." : ""));
      addCrossLinks();
    }).catch(function () {
      coverageDone = false; /* leave lane5.js text standing; retry next time the view shows */
    });
  }

  function watchCoverageViews() {
    ["view-map", "view-timeline"].forEach(function (id) {
      var view = document.getElementById(id);
      if (!view) return;
      if (!view.hidden) computeCoverage();
      new MutationObserver(function () { if (!view.hidden) computeCoverage(); })
        .observe(view, { attributes: true, attributeFilter: ["hidden"] });
    });
  }

  /* ----- Continue / Learn card (progress from this device only) ----- */

  function injectStyle() {
    if (document.getElementById("l5x-style")) return;
    var st = document.createElement("style");
    st.id = "l5x-style";
    st.textContent =
      "#lane5-learn{margin:10px 8px;padding:14px;border:1px solid #8a6d3f;border-radius:14px;" +
      "background:#171410;color:#f3ead8;box-sizing:border-box;max-width:100%}" +
      "#lane5-learn h2{font-size:18px;margin:0 0 4px;color:#f7efdb}" +
      "#lane5-learn p{margin:0 0 8px;font-size:14px;line-height:1.45;overflow-wrap:anywhere}" +
      ".l5x-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;min-width:0}" +
      ".l5x-btn,.l5x-chip{min-height:44px;padding:10px 14px;border-radius:10px;cursor:pointer;" +
      "border:1px solid #8a6d3f;background:#2a2115;color:#f3ead8;font:inherit;font-size:15px;" +
      "max-width:100%;overflow-wrap:anywhere;text-align:left}" +
      ".l5x-btn:focus-visible,.l5x-chip:focus-visible{outline:3px solid #e8c877;outline-offset:2px}" +
      ".l5x-primary{background:#c9a45c;color:#241c12;border-color:#c9a45c;font-weight:800}" +
      ".l5x-muted{opacity:.85}.l5x-cross{display:flex;flex-wrap:wrap;gap:8px;width:100%}" +
      ".l5x-star{min-height:44px;min-width:44px;padding:10px 6px;border-radius:10px;cursor:pointer;" +
      "border:1px solid #8a6d3f;background:#2a2115;color:#e8c877;font:inherit}" +
      "@media(prefers-reduced-motion:reduce){#lane5-learn *{transition:none!important}}";
    document.head.appendChild(st);
  }

  function chipRow(queries, saved, label) {
    if (!queries.length) return "";
    return "<p class='l5x-muted' style='margin-top:10px'>" + label + "</p><div class='l5x-row'>" +
      queries.map(function (q) {
        var isSaved = saved.some(function (x) { return x.toLowerCase() === q.toLowerCase(); });
        return "<span style='display:inline-flex;gap:4px;max-width:100%'>" +
          "<button type='button' class='l5x-chip' data-l5x-search='" + esc(q) + "'>" + esc(q) + "</button>" +
          "<button type='button' class='l5x-star' data-l5x-save='" + esc(q) + "' aria-pressed='" + isSaved +
          "' aria-label='" + (isSaved ? "Remove saved search " : "Save search ") + esc(q) + "'>" +
          (isSaved ? "★" : "☆") + "</button></span>";
      }).join("") + "</div>";
  }

  function learnHTML() {
    var stops = completedStops(store("atlas-best326-journeys"));
    var due = Math.min(dueReviewCount(store("atlas-best326-review"), Date.now()), 5);
    var days = ((store("atlas-best326-streak") || {}).days || []).length;
    var recent = store(RECENT_KEY) || [];
    var saved = store(SAVED_KEY) || [];
    var progress = [];
    if (stops) progress.push(stops + " journey stop" + (stops === 1 ? "" : "s") + " completed");
    if (days) progress.push(days + " discovery day" + (days === 1 ? "" : "s"));
    if (due) progress.push(due + " fading " + (due === 1 ? "discovery" : "discoveries") + " due for review");
    return "<h2>Continue &amp; learn</h2>" +
      "<p class='l5x-muted'>" + (progress.length
        ? esc(progress.join(" · ")) + " — saved on this device only."
        : "Journeys, a daily discovery and fading review — progress stays on this device, no account.") + "</p>" +
      "<div class='l5x-row'>" +
      "<button type='button' class='l5x-btn l5x-primary' data-l5x-dialog='journeys'>5-minute journeys</button>" +
      "<button type='button' class='l5x-btn' data-l5x-dialog='daily'>Today's discovery</button>" +
      "<button type='button' class='l5x-btn' data-l5x-dialog='review'>Fading review" + (due ? " (" + due + " due)" : "") + "</button>" +
      "</div><div class='l5x-row'>" +
      "<button type='button' class='l5x-btn' data-l5x-go='map'>Map</button>" +
      "<button type='button' class='l5x-btn' data-l5x-go='timeline'>Timeline</button>" +
      "<button type='button' class='l5x-btn' data-l5x-dialog='meanwhile'>Meanwhile, elsewhere</button>" +
      "</div>" +
      chipRow(saved, saved, "Saved searches") +
      chipRow(recent.filter(function (q) {
        return !saved.some(function (x) { return x.toLowerCase() === String(q).toLowerCase(); });
      }), saved, "Recent searches") +
      (recent.length
        ? "<div class='l5x-row'><button type='button' class='l5x-chip' data-l5x-clear>Clear recent searches</button></div>"
        : "");
  }

  function refreshLearn() {
    var card = document.getElementById("lane5-learn");
    if (card) card.innerHTML = learnHTML();
  }

  function mountLearn() {
    var host = document.getElementById("view-explore");
    if (!host || document.getElementById("lane5-learn")) return;
    injectStyle();
    var card = document.createElement("section");
    card.id = "lane5-learn";
    card.setAttribute("aria-label", "Continue and learn: journeys, review and saved searches");
    card.innerHTML = learnHTML();
    var anchor = document.getElementById("lane5-hub") || document.getElementById("b326-card-home");
    if (anchor && anchor.parentNode === host) host.insertBefore(card, anchor.nextSibling);
    else host.appendChild(card);
    card.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest(
        "[data-l5x-dialog],[data-l5x-go],[data-l5x-search],[data-l5x-save],[data-l5x-clear]");
      if (!t) return;
      if (t.hasAttribute("data-l5x-dialog")) openDialog(t.getAttribute("data-l5x-dialog"));
      else if (t.hasAttribute("data-l5x-go")) { setHash("#/" + t.getAttribute("data-l5x-go")); go(t.getAttribute("data-l5x-go")); }
      else if (t.hasAttribute("data-l5x-search")) runSearch(t.getAttribute("data-l5x-search"));
      else if (t.hasAttribute("data-l5x-save")) {
        store(SAVED_KEY, toggleSaved(store(SAVED_KEY) || [], t.getAttribute("data-l5x-save")));
        refreshLearn();
      } else if (t.hasAttribute("data-l5x-clear")) {
        store(RECENT_KEY, []);
        refreshLearn();
      }
    });
  }

  function init() {
    mountLearn();
    watchCoverageViews();
    handleRoute();
    window.addEventListener("hashchange", handleRoute);
    /* progress changes inside best326 dialogs / nav returns: refresh cheaply */
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-bnav],[data-nav],[data-more],#b326-close")) {
        if (Date.now() > programmaticUntil) lastUserNavAt = Date.now();
        setTimeout(refreshLearn, 60);
      }
    });
    new MutationObserver(function () { mountLearn(); })
      .observe(document.body, { childList: true, subtree: false });
  }

  /* idle + delayed: never compete with boot or first paint */
  function schedule() {
    if (window.requestIdleCallback) requestIdleCallback(init, { timeout: 3000 });
    else setTimeout(init, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", schedule);
  else schedule();

  api.runSearch = runSearch;
  api.refreshLearn = refreshLearn;
})();


/* folded lane7/lane7-first-use.js */
/* Atlas v333 lane 7 — design / first-use / no-blue / image-first hierarchy.
   Base: v332 (atlas-github-pages-v332). Additive layer only.
   Benchmark mechanics (generic, lawful — no competitor content, copy,
   artwork or trade dress copied): one exact image first with no onboarding
   wall (DailyArt/Google Arts & Culture pattern), one primary action,
   progressive disclosure of counts/filters/licence, teach-by-doing hint
   that dismisses forever, zoom as the named affordance.
   This layer fetches nothing, changes no data/counts/grades/credits/
   licences, hides no attribution, and recolours no photograph (sky in a
   photograph is content, not UI). UI palette is warm bronze/cream/charcoal
   only — zero blue, including blue-black rgba(23,20,16) overlays in v332.
   Load AFTER assets/v332-fix.js (or fold into the v333 fix layer to save a
   file slot: v332 ships 495/500 files). */
(function () {
  "use strict";
  var KEY = "atlas-lane7-hint-done";
  var observer = null, queued = false, stopAt = 0;

  function style() {
    if (document.getElementById("l7-style")) return;
    var st = document.createElement("style");
    st.id = "l7-style";
    st.textContent =
      /* 1. No-blue: warm charcoal overlays replace rgba(23,20,16) navy-black */
      "#image-first-home .hcar-wing,#image-first-home .hcar-inspect{background:rgba(23,20,16,.78)!important;color:#f0d9a8!important;border:1px solid rgba(200,170,90,.45)!important}" +
      "#image-first-home .hcar-wing{font-size:11px;padding:4px 10px;letter-spacing:.06em}" +
      "#image-first-home .hcar-inspect{min-height:44px;padding:0 14px;font-weight:700}" +
      /* 2. One primary action: opening the record. Title stays largest text;
            the cue is the only gold filled-weight element in the caption. */
      "#image-first-home .l7-open{display:inline-flex;align-items:center;min-height:44px;margin-top:8px;padding:0 16px;border-radius:999px;background:#c9a45c;color:#171410;font-weight:800;font-size:15px}" +
      "#image-first-home .hslide-capbtn{display:block;width:100%;text-align:left}" +
      /* 3. Attribution stays visible but steps back: credit + licence are a
            small muted line, never a filled pill competing with the title. */
      "#image-first-home .hslide-meta{margin-top:8px;gap:4px 10px;align-items:baseline}" +
      "#image-first-home .hslide-credit{color:#cbbfa5!important;font-size:12.5px!important;line-height:1.45!important}" +
      "#image-first-home #hslide-lic .lic,#image-first-home #hslide-lic span{background:transparent!important;border:0!important;color:#cbbfa5!important;font-size:12.5px!important;padding:0!important;font-weight:600}" +
      /* 4. Carousel chrome steps back; targets stay 44px. */
      "#image-first-home .hcar-count{color:#cbbfa5;font-size:13px}" +
      "#image-first-home .hcar-btn{min-width:44px;min-height:44px}" +
      /* 5. Wing filters are browsing, not the primary action: no filled gold
            chip. Selected = gold text + gold border; label says what they do. */
      "#image-first-home .l7-filter-label{order:4;margin:2px 14px 0;color:#cbbfa5;font-size:12.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase}" +
      "#image-first-home .hcar-filters{order:5}" +
      "#image-first-home .hcar-chip{background:transparent!important;color:#e8dcc2!important;border:1px solid rgba(200,170,90,.4)!important;min-height:44px}" +
      "#image-first-home .hcar-chip[aria-pressed=\"true\"]{background:rgba(201,164,92,.16)!important;color:#f0d9a8!important;border-color:#c9a45c!important;font-weight:800}" +
      /* 6. First-use hint: one line of teach-by-doing under the photograph,
            never a modal over it. Dismisses forever (localStorage). */
      "#image-first-home .l7-hint{order:1;display:flex;gap:10px;align-items:center;padding:10px 14px;background:#241c12;color:#f3ead8;border-top:1px solid rgba(200,170,90,.35);font-size:14.5px;line-height:1.45}" +
      "#image-first-home .l7-hint p{margin:0;flex:1}" +
      "#image-first-home .l7-hint b{color:#f0d9a8}" +
      "#image-first-home .l7-gotit{flex:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #c9a45c;background:transparent;color:#f0d9a8;font:inherit;font-weight:800;cursor:pointer}" +
      "#image-first-home :focus-visible{outline:3px solid #e8c877;outline-offset:2px}" +
      "@media(max-width:640px){#top-search{font-size:13px!important;width:auto!important;min-width:44px;padding:6px 10px!important}#textmode-toggle{padding:6px 8px!important}}"+
      /* v340 laneA: full name in header at phone widths (was .brand-line1{display:none}); smaller tracking + auto height instead of truncation. Theme-agnostic: sizes only. */
      "@media(max-width:640px){.topbar-in{height:auto!important;min-height:52px;overflow:visible!important}.brand{gap:7px!important}.brand-mark{width:28px!important;height:28px!important}.brand-line1{display:block!important;font-size:8px!important;letter-spacing:.1em!important;line-height:1.25!important;white-space:nowrap!important}.brand-line2{font-size:11px!important;letter-spacing:.05em!important;line-height:1.25!important;white-space:nowrap!important}}"+
      "@media(max-width:360px){.brand-line1{font-size:7.5px!important;letter-spacing:.06em!important}.brand-line2{font-size:10px!important;letter-spacing:.03em!important}#top-search{padding:6px 7px!important}#textmode-toggle{padding:6px 6px!important}}"+
      "@media(prefers-reduced-motion:reduce){#image-first-home .l7-hint *{transition:none!important;animation:none!important}}";
    document.head.appendChild(st);
  }

  function done() {
    try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; }
  }
  function markDone() {
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
    var h = document.querySelector(".l7-hint");
    if (h) h.remove();
  }

  function apply() {
    queued = false;
    style();
    var shell = document.getElementById("image-first-home");
    var hero = document.getElementById("hero-photo");
    if (!shell || !hero) return;

    /* Zoom is the verb a first-time visitor understands; "Inspect" is kept
       in the aria-label for screen readers and the inspector itself. */
    var insp = document.getElementById("hcar-inspect");
    if (insp && insp.dataset.l7 !== "1") {
      insp.dataset.l7 = "1";
      insp.textContent = "Zoom in";
      insp.addEventListener("click", markDone);
    }

    /* Visible primary-action cue inside the existing caption button.
       The button already opens the record; this only names that outcome. */
    var capBtn = document.getElementById("hslide-capbtn");
    if (capBtn && !capBtn.querySelector(".l7-open")) {
      var cue = document.createElement("span");
      cue.className = "l7-open";
      cue.textContent = "Open this record \u2192";
      capBtn.appendChild(cue);
      capBtn.addEventListener("click", markDone);
    }

    /* Label the filter row so chips read as browsing, not as the task. */
    var filters = hero.querySelector(".hcar-filters");
    if (filters && !hero.querySelector(".l7-filter-label")) {
      var lab = document.createElement("p");
      lab.className = "l7-filter-label";
      lab.textContent = "Browse photographs by wing";
      lab.setAttribute("aria-hidden", "true"); /* group already labelled */
      filters.parentNode.insertBefore(lab, filters);
    }

    /* First-use hint, once. Placed after the stage (order:1) so the
       photograph is still the first thing seen — no onboarding wall. */
    if (!done() && !hero.querySelector(".l7-hint")) {
      var hint = document.createElement("div");
      hint.className = "l7-hint";
      hint.innerHTML =
        "<p><b>New here?</b> Tap the photo to zoom \u00b7 swipe for another \u00b7 open the record for every claim, grade and source.</p>" +
        "<button type=\"button\" class=\"l7-gotit\">Got it</button>";
      hero.appendChild(hint);
      hint.querySelector(".l7-gotit").addEventListener("click", markDone);
    }
  }

  function queue() {
    if (queued) return;
    queued = true;
    if (window.requestAnimationFrame) requestAnimationFrame(apply);
    else setTimeout(apply, 0);
  }

  function init() {
    apply();
    /* Hero + shell mount asynchronously (image-first-home merges for ~5s);
       observe briefly, then stop — no permanent mutation cost. */
    stopAt = Date.now() + 6000;
    observer = new MutationObserver(function () {
      if (Date.now() > stopAt) { observer.disconnect(); return; }
      queue();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { apply(); if (observer) observer.disconnect(); }, 6500);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__atlasLane7 = { version: "v333-lane7", apply: apply, resetHint: function () {
    try { localStorage.removeItem(KEY); } catch (e) {} apply();
  } };
})();


/* v333 lane4+lane8: suppress 56 empty-licence record photos (honest plate), phone fixes */
(function(){var SUP=["aachen-palatine-chapel", "aguada-fenix", "ain-ghazal-statues", "ajanta-caves", "amara-west", "ancient-merv", "anta-grande-do-zambujeiro", "athienou-malloura-sanctuary", "attirampakkam-acheulian", "banganarti-raphaelion", "begram-hoard", "bhimbetka-rock-shelters", "boncuklu-hoyuk", "buhen-fortress", "casa-grande-ruins-great-house", "ceide-fields", "chalcatzingo", "chankillo-thirteen-towers", "chiribiquete-rock-paintings", "coa-valley-siega-verde-rock-art", "creswell-crags", "cueva-de-las-manos-argentina", "cueva-fell-patagonia", "dome-of-the-rock", "durrington-walls-henge-village", "el-zapotal", "flag-fen", "glauberg-prince-statue", "gobustan-rock-art", "gochang-goindol", "goseck-circle", "great-mosque-of-cordoba", "hagia-sophia-constantinople", "hal-saflieni-hypogeum", "hemudu-neolithic-rice-village", "hierakonpolis-nekhen", "hochdorf-chieftains-grave", "huey-tzompantli", "issyk-golden-man", "jiahu-early-neolithic-village", "joya-de-ceren", "kawa-gematon", "los-guachimontones", "los-millares", "mahabalipuram-pallava-monuments", "melian-obsidian-at-franchthi-cave", "meltwater-pulse-1a", "moriori-rakau-momori-rekohu", "mousa-broch", "murujuga-cultural-landscape", "musawwarat-es-sufra", "must-farm-pile-dwelling-settlement", "pyramid-of-menkauhor", "pyramid-of-merikare", "pytheas-on-the-ocean", "tash-rabat"];function sup(){document.querySelectorAll('img[data-rp]').forEach(function(img){if(SUP.indexOf(img.getAttribute('data-rp'))<0||img.dataset.v333sup)return;img.dataset.v333sup='1';img.removeAttribute('src');img.style.display='none';var w=img.closest('.inspect-wrap')||img.parentNode;if(w&&!w.querySelector('.v333-honest')){var n=document.createElement('span');n.className='v333-honest';n.textContent='No photograph shown — licence/source not yet proven (honest plate).';n.style.cssText='display:block;padding:18px 12px;font-size:13px;background:#efe6d4;color:#4a3b22;border-radius:10px';w.appendChild(n);}});}
sup();new MutationObserver(sup).observe(document.body,{childList:true,subtree:true});
var st=document.createElement('style');st.textContent='@media(max-width:360px){.brand,.masthead h1{font-size:15px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}@media(max-height:500px) and (min-width:600px){header .topnav,.desktop-nav{display:none!important}.masthead{padding:4px 12px!important}}dialog .sheet-close,.modal-close{position:sticky;top:0;background:#f7f0df;z-index:5}';document.head.appendChild(st);})();

/* folded lane5 v334 (staged patch, additive) */
/* Lane5 v334 (staged, additive): stateful share links + extended deep links,
   honest coverage fallback, search-sheet memory, journey resume,
   progress export/import. Base: v333 (lane5.js + best326.js + lane5-v333
   layer untouched). Boot-safe: idle init, NO fetch at all in this layer.
   Phone-first, palette-only (cream/bronze/gold/ink - zero blue), 44px
   targets, reduced-motion safe. Nothing invented: values come from the
   live DOM, the user's own clicks, or this device's progress storage. */
(function () {
  "use strict";

  /* ---------- pure helpers (unit-tested in Node, no DOM needed) ---------- */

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

  function parseParams(hash) {
    var m = String(hash || "").match(/^#\/([a-z]+)(?:\?(.*))?$/);
    if (!m) return null;
    var params = {};
    if (m[2]) m[2].split("&").forEach(function (pair) {
      var i = pair.indexOf("=");
      if (i > 0) {
        try { params[decodeURIComponent(pair.slice(0, i))] =
                decodeURIComponent(pair.slice(i + 1).replace(/\+/g, " ")); }
        catch (e) { /* malformed escape: ignore that pair, never throw */ }
      }
    });
    return { name: m[1], params: params };
  }

  function clampYear(y) { /* the meanwhile slider's own bounds/step */
    y = Math.round(+y / 10) * 10;
    return isFinite(y) ? Math.max(-10000, Math.min(2000, y)) : null;
  }

  function parsePreviewYear(text) { /* "2,600 BCE" -> -2600, "1000 CE" -> 1000 */
    var m = String(text || "").replace(/,/g, "").match(/(\d+)\s*(BCE|CE)/);
    if (!m) return null;
    return m[2] === "BCE" ? -(+m[1]) : +m[1];
  }

  function buildHash(view, state) {
    var parts = [];
    Object.keys(state || {}).forEach(function (k) {
      var v = state[k];
      if (v != null && v !== "" && v !== "all") /* defaults stay out of links */
        parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
    });
    return "#/" + view + (parts.length ? "?" + parts.join("&") : "");
  }

  function nextStop(progress) {
    progress = progress || {};
    for (var j = 0; j < JOURNEYS.length; j++) {
      var stops = JOURNEYS[j][2];
      for (var i = 0; i < stops.length; i++)
        if (!progress[stops[i]])
          return { journey: JOURNEYS[j][0], title: JOURNEYS[j][1],
                   stopId: stops[i], index: i, total: stops.length };
    }
    return null; /* every stop complete */
  }

  function mergeProgress(cur, inc) { /* merge, never blind-overwrite */
    cur = cur || {}; inc = inc || {};
    var out = { journeys: {}, streak: { days: [] }, review: {}, saved: [] };
    [cur.journeys, inc.journeys].forEach(function (j) {
      Object.keys(j || {}).forEach(function (id) { if (j[id]) out.journeys[id] = true; });
    });
    var days = {};
    [cur.streak, inc.streak].forEach(function (s) {
      ((s && s.days) || []).forEach(function (d) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) days[d] = true;
      });
    });
    out.streak.days = Object.keys(days).sort();
    [cur.review, inc.review].forEach(function (r) {
      Object.keys(r || {}).forEach(function (id) {
        var e = r[id];
        if (e && isFinite(+e.due) && (!out.review[id] || +e.due > +out.review[id].due))
          out.review[id] = { due: +e.due, step: Math.max(0, +e.step || 0) };
      });
    });
    var seen = {};
    [].concat(cur.saved || [], inc.saved || []).forEach(function (q) {
      q = String(q || "").trim();
      if (q.length >= 2 && !seen[q.toLowerCase()] && out.saved.length < 12) {
        seen[q.toLowerCase()] = true; out.saved.push(q);
      }
    });
    return out;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var api = { JOURNEYS: JOURNEYS, parseParams: parseParams, clampYear: clampYear,
    parsePreviewYear: parsePreviewYear, buildHash: buildHash,
    nextStop: nextStop, mergeProgress: mergeProgress };
  if (typeof window !== "undefined") window.__atlasLane5v334 = api;
  if (typeof document === "undefined") return; /* Node test harness stops here */

  /* ---------- DOM layer ---------- */

  var RECENT_KEY = "atlas-recent-searches", SAVED_KEY = "atlas-lane5-saved-searches";
  var PROG_KEYS = { journeys: "atlas-best326-journeys", streak: "atlas-best326-streak",
                    review: "atlas-best326-review", saved: SAVED_KEY };
  var mapState = { region: null, journey: null }; /* user's own clicks only */
  var statusEl = null;

  function store(k, v) {
    try {
      if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null");
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function announce(msg) {
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.setAttribute("role", "status"); statusEl.setAttribute("aria-live", "polite");
      statusEl.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)";
      document.body.appendChild(statusEl);
    }
    statusEl.textContent = msg;
  }
  function go(view) {
    var b = document.querySelector('[data-bnav="' + view + '"]') ||
            document.querySelector('[data-nav="' + view + '"]') ||
            document.querySelector('[data-more="' + view + '"]');
    if (b) { b.click(); return true; }
    return false;
  }
  function clickAttr(attr, value) { /* allowlist = buttons that exist */
    var b = document.querySelector("[" + attr + '="' + value + '"]');
    if (b) { b.click(); return true; }
    return false;
  }
  function retry(fn, tries) {
    tries = tries || 0;
    if (fn() || tries >= 14) return;
    setTimeout(function () { retry(fn, tries + 1); }, 350);
  }
  function openDialog(name) {
    retry(function () {
      if (window.__atlasBest326 && window.__atlasBest326[name]) {
        window.__atlasBest326[name](); return true;
      }
      return false;
    });
  }
  function setHash(h) { try { history.pushState(null, "", h); } catch (e) { location.hash = h; } }

  /* ----- extended deep links ----- */

  function applyHash() {
    var r = parseParams(location.hash);
    if (!r) return;
    var p = r.params;
    if (r.name === "map" && (p.lens || p.region || p.journey)) {
      go("map");
      retry(function () {
        if (!document.getElementById("view-map") ||
            document.getElementById("view-map").hidden) return false;
        if (p.lens) clickAttr("data-lens", p.lens);
        if (p.region && !p.journey) clickAttr("data-jump", p.region);
        if (p.journey) clickAttr("data-journey", p.journey); /* journey wins */
        return true;
      });
    } else if (r.name === "timeline" && (p.scale || p.periods)) {
      go("timeline");
      retry(function () {
        if (!document.getElementById("view-timeline") ||
            document.getElementById("view-timeline").hidden) return false;
        if (p.scale) clickAttr("data-scale", p.scale);
        var per = document.getElementById("tl-periodo");
        if (per && p.periods && (per.getAttribute("aria-pressed") === "true") !== (p.periods === "on"))
          per.click();
        return true;
      });
    } else if (r.name === "meanwhile" && p.year != null) {
      openDialog("meanwhile");
      var y = clampYear(p.year);
      if (y != null) retry(function () {
        var sl = document.getElementById("b326-year");
        if (!sl) return false;
        sl.value = y;
        sl.dispatchEvent(new Event("input", { bubbles: true }));
        return true;
      });
    } else if (r.name === "journeys" && p.journey) {
      focusJourney(p.journey);
    }
  }

  function focusJourney(slug) {
    openDialog("journeys");
    var title = null;
    JOURNEYS.forEach(function (j) { if (j[0] === slug) title = j[1]; });
    if (!title) return;
    retry(function () {
      var items = document.querySelectorAll("#b326-body .b326-item");
      for (var i = 0; i < items.length; i++) {
        var strong = items[i].querySelector("strong");
        if (strong && strong.textContent === title) {
          items[i].scrollIntoView({ block: "start",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          var boxes = items[i].querySelectorAll("[data-b326-stop]");
          for (var k = 0; k < boxes.length; k++)
            if (!boxes[k].checked) { boxes[k].focus(); break; }
          return true;
        }
      }
      return false;
    });
  }

  /* ----- stateful share links ----- */

  function currentHash(view) {
    if (view === "map") {
      var lens = document.querySelector('[data-lens][aria-pressed="true"]');
      var q = document.getElementById("map-search");
      return buildHash("map", {
        lens: lens ? lens.getAttribute("data-lens") : null,
        region: mapState.journey ? null : mapState.region,
        journey: mapState.journey,
        q: q ? q.value.trim() : null
      });
    }
    var scale = document.querySelector('[data-scale][aria-pressed="true"]');
    var per = document.getElementById("tl-periodo");
    var yr = document.getElementById("tl-preview-year");
    return buildHash("timeline", {
      year: yr ? parsePreviewYear(yr.textContent) : null,
      scale: scale && scale.getAttribute("data-scale") !== "full"
        ? scale.getAttribute("data-scale") : null,
      periods: per && per.getAttribute("aria-pressed") !== "true" ? "off" : null
    });
  }

  function copyText(text, btn, doneLabel) {
    function fallback() { btn.textContent = text; announce(text); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = doneLabel; announce(doneLabel);
        setTimeout(function () { btn.textContent = btn.dataset.label; }, 2500);
      }, fallback);
    else fallback();
  }

  function addShareChip(stripId, view) {
    var strip = document.getElementById(stripId);
    if (!strip || strip.querySelector(".l5y-share")) return;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "l5y-share l5x-chip";
    btn.dataset.label = "Copy link to this exact view";
    btn.textContent = btn.dataset.label;
    btn.style.cssText = "min-height:44px;padding:8px 14px;border-radius:999px;cursor:pointer;" +
      "border:1px solid #8a6d3f;background:#fff8ea;color:#241c12;font:inherit;font-weight:700";
    btn.addEventListener("click", function () {
      var hash = currentHash(view);
      setHash(hash);
      copyText(location.origin + location.pathname + hash, btn, "Link copied");
    });
    strip.appendChild(btn);
  }

  /* ----- honest coverage fallback ----- */

  function guardStrip(stripId, viewId, fallbackText) {
    var strip = document.getElementById(stripId);
    var view = document.getElementById(viewId);
    if (!strip || !view || strip.dataset.l5yGuard) return;
    strip.dataset.l5yGuard = "1";
    var initial = strip.textContent;
    function arm() {
      setTimeout(function () {
        /* still the hardcoded text => computed coverage never landed;
           never show an unverified denominator */
        if (strip.textContent === initial && /\d/.test(initial)) {
          var span = strip.querySelector("span") || strip;
          span.textContent = fallbackText;
        }
      }, 5000);
    }
    if (!view.hidden) arm();
    new MutationObserver(function () { if (!view.hidden) arm(); })
      .observe(view, { attributes: true, attributeFilter: ["hidden"] });
  }

  /* ----- search-sheet memory ----- */

  function runSearch(q) { /* same contract as the v333 layer */
    q = String(q || "").trim();
    if (!q) return;
    setHash("#/search?q=" + encodeURIComponent(q));
    var input = document.getElementById("q");
    if (input) {
      input.value = q;
      ["input", "change"].forEach(function (t) {
        input.dispatchEvent(new Event(t, { bubbles: true }));
      });
      input.focus();
    }
  }
  function recordRecent(q) {
    q = String(q || "").trim();
    if (q.length < 2) return;
    var list = store(RECENT_KEY) || [];
    store(RECENT_KEY, [q].concat(list.filter(function (x) {
      return String(x).toLowerCase() !== q.toLowerCase();
    })).slice(0, 8));
  }

  function chipRow() {
    var q = document.getElementById("q");
    if (!q) return;
    var row = q.closest(".row");
    var host = row && row.parentNode;
    if (!host) return;
    var el = document.getElementById("l5y-search-memory");
    if (!el) {
      el = document.createElement("div");
      el.id = "l5y-search-memory";
      el.setAttribute("aria-label", "Recent and saved searches");
      el.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:8px 0";
      host.insertBefore(el, row.nextSibling);
      q.addEventListener("change", function () { recordRecent(q.value); chipRow(); });
      q.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { recordRecent(q.value); chipRow(); }
      });
    }
    var recents = store(RECENT_KEY) || [], saved = store(SAVED_KEY) || [];
    if (!recents.length && !saved.length) { el.innerHTML = ""; return; }
    function isSaved(x) {
      return saved.some(function (s) { return s.toLowerCase() === x.toLowerCase(); });
    }
    el.innerHTML = recents.map(function (x) {
      return '<span style="display:inline-flex;gap:2px">' +
        '<button type="button" class="l5y-chip" data-run="' + esc(x) + '">' + esc(x) + "</button>" +
        '<button type="button" class="l5y-chip" data-save="' + esc(x) + '" aria-pressed="' +
          isSaved(x) + '" aria-label="' + (isSaved(x) ? "Unsave" : "Save") + " search " +
          esc(x) + '">' + (isSaved(x) ? "★" : "☆") + "</button>" +
        '<button type="button" class="l5y-chip" data-remove="' + esc(x) +
          '" aria-label="Remove recent search ' + esc(x) + '">×</button></span>';
    }).join("") + saved.filter(function (x) {
      return !recents.some(function (r) { return r.toLowerCase() === x.toLowerCase(); });
    }).map(function (x) {
      return '<button type="button" class="l5y-chip" data-run="' + esc(x) + '">★ ' + esc(x) + "</button>";
    }).join("");
    el.querySelectorAll(".l5y-chip").forEach(function (b) {
      b.style.cssText = "min-height:44px;padding:8px 12px;border-radius:999px;cursor:pointer;" +
        "border:1px solid #8a6d3f;background:#fff8ea;color:#241c12;font:inherit";
    });
    el.onclick = function (e) {
      var b = e.target.closest && e.target.closest("button");
      if (!b) return;
      if (b.dataset.run) runSearch(b.dataset.run);
      else if (b.dataset.remove) {
        store(RECENT_KEY, (store(RECENT_KEY) || []).filter(function (x) {
          return x.toLowerCase() !== b.dataset.remove.toLowerCase();
        }));
        chipRow();
      } else if (b.dataset.save) {
        var s = store(SAVED_KEY) || [], x = b.dataset.save;
        store(SAVED_KEY, isSaved(x)
          ? s.filter(function (y) { return y.toLowerCase() !== x.toLowerCase(); })
          : [x].concat(s).slice(0, 12));
        chipRow();
      }
    };
  }

  /* ----- learn card: resume + export/import ----- */

  function progressSnapshot() {
    return { journeys: store(PROG_KEYS.journeys) || {},
             streak: store(PROG_KEYS.streak) || { days: [] },
             review: store(PROG_KEYS.review) || {},
             saved: store(PROG_KEYS.saved) || [] };
  }
  function applyProgress(p) {
    store(PROG_KEYS.journeys, p.journeys);
    store(PROG_KEYS.streak, p.streak);
    store(PROG_KEYS.review, p.review);
    store(PROG_KEYS.saved, p.saved);
  }

  function enhanceLearn() {
    var card = document.getElementById("lane5-learn");
    if (!card || document.getElementById("l5y-learn-extra")) return;
    var extra = document.createElement("div");
    extra.id = "l5y-learn-extra";
    extra.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";
    var next = nextStop(store(PROG_KEYS.journeys) || {});
    var due = Object.keys(store(PROG_KEYS.review) || {}).filter(function (id) {
      var r = (store(PROG_KEYS.review) || {})[id];
      return r && r.due <= Date.now();
    }).length;
    extra.innerHTML =
      '<button type="button" class="l5y-btn" id="l5y-resume">' +
        (next ? "Resume learning journey: " + esc(next.title) +
                " (stop " + (next.index + 1) + " of " + next.total + ")"
              : "All journey stops complete — fading review") + "</button>" +
      (due > 5 ? '<span style="align-self:center">' + due +
        " fading discoveries due — review shows the first 5.</span>" : "") +
      '<button type="button" class="l5y-btn" id="l5y-export">Copy my progress</button>' +
      '<label class="l5y-btn" style="display:inline-flex;align-items:center;cursor:pointer">' +
        'Import progress<input type="file" id="l5y-import" accept="application/json" hidden></label>';
    card.appendChild(extra);
    extra.querySelectorAll(".l5y-btn").forEach(function (b) {
      b.style.cssText = "min-height:44px;padding:8px 14px;border-radius:999px;cursor:pointer;" +
        "border:1px solid #8a6d3f;background:#fff8ea;color:#241c12;font:inherit;font-weight:700";
    });
    document.getElementById("l5y-resume").addEventListener("click", function () {
      if (next) { setHash("#/journeys?journey=" + next.journey); focusJourney(next.journey); }
      else openDialog("review");
    });
    var exportBtn = document.getElementById("l5y-export");
    exportBtn.dataset.label = exportBtn.textContent;
    exportBtn.addEventListener("click", function () {
      copyText(JSON.stringify({ atlasProgress: 1, exported: new Date().toISOString(),
        progress: progressSnapshot() }), exportBtn, "Progress copied");
    });
    document.getElementById("l5y-import").addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      if (f.size > 262144) { announce("That file is too large to be Atlas progress."); return; }
      f.text().then(function (text) {
        var data;
        try { data = JSON.parse(text); } catch (err) { data = null; }
        if (!data || data.atlasProgress !== 1 || !data.progress) {
          announce("That is not an Atlas progress file — nothing was changed.");
          return;
        }
        applyProgress(mergeProgress(progressSnapshot(), data.progress));
        announce("Progress imported and merged.");
        var old = document.getElementById("l5y-learn-extra");
        if (old) old.remove();
        enhanceLearn(); chipRow();
      });
    });
  }

  /* ----- wiring ----- */

  function init() {
    document.addEventListener("click", function (e) {
      var j = e.target.closest && e.target.closest("[data-journey]");
      var r = e.target.closest && e.target.closest("[data-jump]");
      if (j) { mapState.journey = j.getAttribute("data-journey"); mapState.region = null; }
      else if (r) { mapState.region = r.getAttribute("data-jump"); mapState.journey = null; }
    }, true);
    window.addEventListener("hashchange", applyHash);
    window.addEventListener("storage", function () { chipRow(); });
    applyHash();
    chipRow();
    guardStrip("lane5-map-coverage", "view-map",
      "Coverage counts could not be loaded on this connection — records " +
      "without a single grounded point are still never plotted or guessed. " +
      "Reopen this view to retry.");
    guardStrip("lane5-timeline-coverage", "view-timeline",
      "Coverage counts could not be loaded on this connection — undated " +
      "records are still listed separately, never given invented dates. " +
      "Reopen this view to retry.");
    retry(function () {
      addShareChip("lane5-map-coverage", "map");
      addShareChip("lane5-timeline-coverage", "timeline");
      enhanceLearn();
      return !!document.querySelector(".l5y-share") &&
             !!document.getElementById("l5y-learn-extra");
    });
    /* strips/card are created by earlier layers; keep trying quietly */
    var n = 0, iv = setInterval(function () {
      addShareChip("lane5-map-coverage", "map");
      addShareChip("lane5-timeline-coverage", "timeline");
      enhanceLearn(); chipRow();
      if (++n > 20) clearInterval(iv);
    }, 1500);
  }

  if (window.requestIdleCallback) requestIdleCallback(init, { timeout: 3000 });
  else setTimeout(init, 1200);
})();

/* ===== Atlas v334 layer: lane8 P0 Back/counts/landscape/search, lane6 focus trap,
   lane4 Alexandrinus suppression + claim-text fixes, lane7 hint slim ===== */
(function(){
"use strict";
var st=document.createElement("style");
st.textContent=[
/* P0-2 landscape / narrow: phone topbar only, no desktop nav overlap */
"@media (max-width:900px), (max-height:500px){",
" .desktop-nav,header .topnav,.topnav{display:none!important}",
" .masthead,header{max-height:64px!important;overflow:hidden!important}",
" .brand{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}",
"}",
"@media (max-width:360px){.brand,.masthead h1{font-size:14px!important;letter-spacing:.02em!important}}",
/* P0-5 modal Close backing bar + sheets to bottom */
"dialog .sheet-close,dialog .modal-close,#v330-close{position:sticky!important;top:0!important;background:#f7f0df!important;z-index:6!important;box-shadow:0 6px 0 #f7f0df}",
".sheet,[class*=sheet]{padding-bottom:max(12px,env(safe-area-inset-bottom))!important}",
/* lane7: hint slim, never taxing first viewport */
".l7-hint{max-height:56px!important;overflow:hidden!important;font-size:13px!important;padding:6px 10px!important}",
/* lane4 honest plate for suppressed Alexandrinus */
".v334-honest{display:block;padding:18px 12px;font-size:13px;background:#efe6d4;color:#4a3b22;border-radius:10px}"
].join("\n");
document.head.appendChild(st);

/* P0-1 Back closes record/inspector/sheets; Close consumes record hash */
function closeAllDialogs(){
 document.querySelectorAll("dialog[open]").forEach(function(d){try{d.close();}catch(e){d.removeAttribute("open");}});
 document.querySelectorAll(".lightbox.open,.lightbox[aria-hidden=false]").forEach(function(el){el.classList.remove("open");});
}
window.addEventListener("hashchange",function(){
 var h=location.hash||"";
 if(!/^#\/record\//.test(h)) closeAllDialogs();
});
window.addEventListener("popstate",function(){
 var h=location.hash||"";
 if(!/^#\/record\//.test(h)) closeAllDialogs();
});
document.addEventListener("close",function(e){
 if(e.target&&e.target.tagName==="DIALOG"&&/^#\/record\//.test(location.hash||"")){
  try{history.replaceState(null,"","#/explore");}catch(err){}
 }
},true);

/* P0-6 search apply lands on newly-added card when core matches = 0 */
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest("#filters-done");
 if(!b) return;
 if(!/newly added match/.test(b.textContent||"")) return;
 var first=document.querySelector("#v330-search-results button[data-v330-open]");
 if(!first) return;
 e.preventDefault();e.stopPropagation();
 var id=first.getAttribute("data-v330-open");
 var card=document.querySelector("[data-v330-open='"+id+"'].v330-card")||document.querySelector("#v330-new [data-v330-open='"+id+"']");
 if(card){card.scrollIntoView({block:"center"});card.focus&&card.focus();}
 else first.click();
},true);

/* lane6-v335: focus trap for the TOPMOST VISIBLE aria-modal surface.
   v334 picked the first [aria-modal] in DOM order — the search sheet
   panel itself carries no [hidden] (its parent does), so Tab was
   trapped against a hidden sheet while another dialog was open, and
   focus already outside was never pulled back in. */
document.addEventListener("keydown",function(e){
 if(e.key!=="Tab") return;
 var cands=document.querySelectorAll("dialog[open],[aria-modal='true']");
 var dlg=null;
 for(var i=cands.length-1;i>=0;i--){
   var c=cands[i];
   if(c.closest&&c.closest("[hidden]")) continue;
   var r=c.getBoundingClientRect();
   if(r.width>0&&r.height>0){
     /* lane6-v338: the inspector owns its own Tab trap; do not fall
        through to a lower surface trapped behind it. */
     if(c.classList&&c.classList.contains("lightbox")) return;
     dlg=c; break;
   }
 }
 if(!dlg) return;
 var f=Array.prototype.filter.call(dlg.querySelectorAll("a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex='-1'])"),function(el){return el.getClientRects().length>0;});
 if(!f.length) return;
 var first=f[0],last=f[f.length-1],inside=dlg.contains(document.activeElement);
 if(!inside){ e.preventDefault(); (e.shiftKey?last:first).focus(); }
 else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
},true);

/* lane4: suppress Codex Alexandrinus photo (licence unclear = out) + lane1 claim text */
function sweep(root){
 root=root||document;
 (root.querySelectorAll?root.querySelectorAll("img"):[]).forEach(function(img){
  var hay=((img.alt||"")+" "+(img.getAttribute("data-caption")||"")+" "+((img.closest("figure")||{}).textContent||""));
  if(/Codex Alexandrinus/.test(hay)&&!img.dataset.v334sup){
   img.dataset.v334sup="1";img.removeAttribute("src");img.style.display="none";
   var w=img.closest("figure")||img.parentNode;
   if(w&&!w.querySelector(".v334-honest")){var n=document.createElement("span");n.className="v334-honest";n.textContent="No photograph shown — licence not yet proven (honest plate).";w.appendChild(n);}
  }
 });
 /* claim-text corrections (display layer; packed data untouched) */
 var walker=document.createTreeWalker(root===document?document.body:root,NodeFilter.SHOW_TEXT);
 var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){
  if(n.nodeValue&&n.nodeValue.indexOf("glazed/painted pottery")>=0)
   n.nodeValue=n.nodeValue.replace(/glazed\/painted pottery/g,"polychrome painted pottery with geometric and animal designs");
  if(n.nodeValue&&/Storage-feature frequency low AD 0-700/.test(n.nodeValue))
   n.nodeValue=n.nodeValue.replace(/Storage-feature frequency low AD 0-700/g,"Storage-feature frequency low in the thesis's first bin (to AD 700; thesis writes 'A.D. 0-700')");
 });
}
var pend=false,pendRoots=[];
new MutationObserver(function(records){
 records.forEach(function(r){ r.addedNodes.forEach(function(n){
  if(n.nodeType===1) pendRoots.push(n);
  else if(n.nodeType===3&&n.parentNode) pendRoots.push(n.parentNode);
 }); });
 if(pend)return;pend=true;
 setTimeout(function(){ pend=false;
  var roots=pendRoots;pendRoots=[];
  /* lane6-v336: sweep added subtrees only; drop roots contained in
     another queued root so nothing is walked twice. */
  roots.filter(function(r,i){ return roots.indexOf(r)===i
    && !roots.some(function(o){ return o!==r&&o.contains&&o.contains(r); });
  }).forEach(function(r){ if(document.contains(r)) sweep(r); });
 },250);
}).observe(document.body,{childList:true,subtree:true});
sweep();
window.__atlasV334={closeAllDialogs:closeAllDialogs,sweep:sweep};
})();

/* folded lane5/lane5-v335.js */
/* Lane5 v335 (staged, additive): exact map/timeline state links (era,
   deep-time cursor, collections, guided-journey stop), exact timeline
   scrub, search-filter state links, map-search memory, learning-journey
   stop links + copy links, next-review/streak honesty line.
   Base: v334 (lane5.js + best326.js + lane5-v333 + lane5-v334 layers in
   v334-fix.js untouched). Boot-safe: idle init, NO fetch at all.
   Phone-first, palette-only (cream/bronze/gold/ink - zero blue), 44px
   targets, reduced-motion safe. Nothing invented: every value is read
   from the live DOM, the user's own clicks, or this device's progress
   storage; every applied value clicks the app's own existing control
   (allowlist = controls that exist), never a guessed state setter. */
(function () {
  "use strict";

  /* ---------- pure helpers (unit-tested in Node, no DOM needed) ---------- */

  var MAP_COLLECTIONS = ["civilisation", "discovery", "humans",
    "technology", "texts", "unresolved"];
  var JOURNEY_SLUGS = { "first-cities": "First cities & writing",
    "pyramids": "Pyramids & power", "mysteries": "Mysteries, honestly" };

  function parseParams(hash) {
    var m = String(hash || "").match(/^#\/([a-z]+)(?:\?(.*))?$/);
    if (!m) return null;
    var params = {};
    if (m[2]) m[2].split("&").forEach(function (pair) {
      var i = pair.indexOf("=");
      if (i > 0) {
        try { params[decodeURIComponent(pair.slice(0, i))] =
                decodeURIComponent(pair.slice(i + 1).replace(/\+/g, " ")); }
        catch (e) { /* malformed escape: ignore that pair, never throw */ }
      }
    });
    return { name: m[1], params: params };
  }

  function clampPos(v) { /* both deep-time sliders are 0..1000, step 1 */
    if (v == null || v === "") return null;
    var n = Math.round(+v);
    return isFinite(n) ? Math.max(0, Math.min(1000, n)) : null;
  }

  function parseStop(v) { /* 1-based guided/learning stop, sane cap */
    var n = Math.round(+v);
    return isFinite(n) && n >= 1 && n <= 20 ? n : null;
  }

  /* "2,600 BCE" -> -2600, "7,000,000 BCE" -> -7000000, "1000 CE" -> 1000 */
  function parseYearText(text) {
    var m = String(text || "").replace(/,/g, "").match(/(\d+)\s*(BCE|CE)/);
    if (!m) return null;
    return m[2] === "BCE" ? -(+m[1]) : +m[1];
  }

  /* Meanwhile slider bounds are -10000..2000 (best326). Outside that the
     honest answer is no link, never a clamped year pretending to match. */
  function meanwhileHash(year) {
    if (year == null || !isFinite(+year)) return null;
    var y = Math.round(+year / 10) * 10;
    if (y < -10000 || y > 2000) return null;
    return "#/meanwhile?year=" + y;
  }

  function sanitizeList(csv, allow) {
    var seen = {}, out = [];
    String(csv || "").split(",").forEach(function (x) {
      x = x.trim();
      if (x && allow.indexOf(x) >= 0 && !seen[x]) { seen[x] = true; out.push(x); }
    });
    return out;
  }

  /* hide=civilisation,texts -> desired pressed state per collection.
     Absolute, not toggle-relative, so applying twice is idempotent. */
  function desiredCollections(hideCsv) {
    var hide = sanitizeList(hideCsv, MAP_COLLECTIONS), out = {};
    MAP_COLLECTIONS.forEach(function (c) { out[c] = hide.indexOf(c) < 0; });
    return out;
  }

  function buildHash(view, state) {
    var parts = [];
    Object.keys(state || {}).forEach(function (k) {
      var v = state[k];
      if (v != null && v !== "" && v !== "all") /* defaults stay out */
        parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
    });
    return "#/" + view + (parts.length ? "?" + parts.join("&") : "");
  }

  /* Next future review due (ms epoch) or null; past dues are "due now"
     and already counted by earlier layers, never double-reported here. */
  function nextDue(review, now) {
    var best = null;
    Object.keys(review || {}).forEach(function (id) {
      var d = review[id] && +review[id].due;
      if (isFinite(d) && d > now && (best == null || d < best)) best = d;
    });
    return best;
  }

  /* Consecutive discovery days ending today (or yesterday, so the run
     is not reported broken before today's discovery is done). */
  function streakRun(days, todayStr) {
    var set = {};
    (days || []).forEach(function (d) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(d)) set[d] = true;
    });
    function shift(str, n) {
      var p = str.split("-").map(Number);
      var d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
      return d.toISOString().slice(0, 10);
    }
    var cur = set[todayStr] ? todayStr : shift(todayStr, -1);
    if (!set[cur]) return 0;
    var run = 0;
    while (set[cur]) { run++; cur = shift(cur, -1); }
    return run;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var api = { MAP_COLLECTIONS: MAP_COLLECTIONS, JOURNEY_SLUGS: JOURNEY_SLUGS,
    parseParams: parseParams, clampPos: clampPos, parseStop: parseStop,
    parseYearText: parseYearText, meanwhileHash: meanwhileHash,
    sanitizeList: sanitizeList, desiredCollections: desiredCollections,
    buildHash: buildHash, nextDue: nextDue, streakRun: streakRun };
  if (typeof window !== "undefined") window.__atlasLane5v335 = api;
  if (typeof document === "undefined") return; /* Node harness stops here */

  /* ---------- DOM layer ---------- */

  var RECENT_KEY = "atlas-recent-searches";
  /* Capture the boot hash NOW, at script eval: the v333 layer's
     runSearch rewrites #/search?q=..&preset=.. to #/search?q=.. when it
     handles the route, which would erase the filter params before an
     idle init could read them (verified in probe: hashchange handlers
     after v333's see only q). Same reason the hashchange listener
     below is registered in capture phase on document. */
  var bootRoute = parseParams(
    typeof location !== "undefined" ? location.hash : "");
  var touched = { mapCursor: false, tlScrub: false }; /* user's own moves */
  var statusEl = null;

  function store(k, v) {
    try {
      if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null");
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) { return null; }
  }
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
  function go(view) {
    var b = document.querySelector('[data-bnav="' + view + '"]') ||
            document.querySelector('[data-nav="' + view + '"]') ||
            document.querySelector('[data-more="' + view + '"]');
    if (b) { b.click(); return true; }
    return false;
  }
  function retry(fn, tries) {
    tries = tries || 0;
    if (fn() || tries >= 16) return;
    setTimeout(function () { retry(fn, tries + 1); }, 350);
  }
  function setHash(h) {
    try { history.pushState(null, "", h); } catch (e) { location.hash = h; }
  }
  function pressed(el) { return !!el && el.getAttribute("aria-pressed") === "true"; }
  /* Click only when the live pressed state differs from the desired one:
     re-applying a link (or the v333/v334 layers also handling it) can
     never toggle a control back off. */
  function setPressed(el, want) {
    if (el && pressed(el) !== !!want) { el.click(); return true; }
    return false;
  }
  function byAttr(scope, attr, value) {
    return (scope || document).querySelector(
      "[" + attr + '="' + String(value).replace(/"/g, "") + '"]');
  }
  function copyText(text, btn, doneLabel) {
    function fallback() { btn.textContent = text; announce(text); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = doneLabel; announce(doneLabel);
        setTimeout(function () { btn.textContent = btn.dataset.label; }, 2500);
      }, fallback);
    else fallback();
  }
  function chip(label) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "l5z-chip";
    b.dataset.label = label; b.textContent = label;
    b.style.cssText = "min-height:44px;padding:8px 14px;border-radius:999px;" +
      "cursor:pointer;border:1px solid #8a6d3f;background:#fff8ea;" +
      "color:#241c12;font:inherit;font-weight:700";
    return b;
  }

  /* ----- exact state readers (live DOM only) ----- */

  function mapEra() {
    var b = document.querySelector(
      '#view-map .tpresets.eras [data-era][aria-pressed="true"]');
    return b ? b.getAttribute("data-era") : null;
  }
  function journeyStop() {
    var panel = document.getElementById("journey-panel");
    if (!panel || panel.hidden) return null;
    var m = panel.textContent.match(/stop\s+(\d+)\s+of\s+(\d+)/i);
    return m ? parseStop(m[1]) : null;
  }
  function exactMapHash() {
    var lens = document.querySelector('[data-lens][aria-pressed="true"]');
    var q = document.getElementById("map-search");
    var era = mapEra();
    var slider = document.getElementById("t-slider");
    var hide = MAP_COLLECTIONS.filter(function (c) {
      var b = byAttr(document, "data-mcoll", c);
      return b && !pressed(b);
    });
    var journeyBtn = document.querySelector(
      '#view-map .journeybar [data-journey]');
    var panel = document.getElementById("journey-panel");
    var journey = null;
    if (panel && !panel.hidden) {
      /* panel names the journey; slug comes from the button whose label
         the panel carries, else omit rather than guess */
      document.querySelectorAll("#view-map .journeybar [data-journey]")
        .forEach(function (b) {
          if (panel.textContent.indexOf(b.textContent.trim()) >= 0)
            journey = b.getAttribute("data-journey");
        });
    }
    void journeyBtn;
    return buildHash("map", {
      lens: lens ? lens.getAttribute("data-lens") : null,
      era: era && era !== "all" ? era : null,
      /* cursor only when the user actually moved it and no era band is
         active (moving the cursor clears the era in the app) */
      cursor: !era || era === "all"
        ? (touched.mapCursor && slider ? clampPos(slider.value) : null)
        : null,
      hide: hide.length ? hide.join(",") : null,
      coast: pressed(document.getElementById("coast-toggle")) ? null : "off",
      undated: pressed(document.getElementById("undated-toggle")) ? "on" : null,
      journey: journey,
      stop: journey ? journeyStop() : null,
      q: q ? q.value.trim() : null
    });
  }
  function exactTimelineHash() {
    var scale = document.querySelector('[data-scale][aria-pressed="true"]');
    var per = document.getElementById("tl-periodo");
    var yr = document.getElementById("tl-preview-year");
    var rng = document.getElementById("tl-range");
    return buildHash("timeline", {
      year: yr ? parseYearText(yr.textContent) : null,
      /* exact scrub position reproduces the preview precisely; year=
         alone (v333) only lands on the nearest era button */
      scrub: touched.tlScrub && rng ? clampPos(rng.value) : null,
      scale: scale && scale.getAttribute("data-scale") !== "full"
        ? scale.getAttribute("data-scale") : null,
      periods: per && !pressed(per) ? "off" : null
    });
  }
  function exactSearchHash() {
    function pressedList(attr) {
      var out = [];
      document.querySelectorAll("[" + attr + '][aria-pressed="true"]')
        .forEach(function (b) { out.push(b.getAttribute(attr)); });
      return out.length ? out.join(",") : null;
    }
    var q = document.getElementById("q");
    var cls = document.getElementById("f-class");
    var mat = document.getElementById("f-material");
    var sort = document.getElementById("f-sort");
    var coll = document.querySelector(
      '#coll-chips [data-coll][aria-pressed="true"]');
    return buildHash("search", {
      q: q ? q.value.trim() : null,
      preset: pressedList("data-preset"),
      facet: pressedList("data-facet"),
      coll: coll && coll.getAttribute("data-coll") !== "all"
        ? coll.getAttribute("data-coll") : null,
      cls: cls && cls.value ? cls.value : null,
      mat: mat && mat.value ? mat.value : null,
      sort: sort && sort.value && sort.value !== "title" ? sort.value : null
    });
  }

  /* ----- applying links: click the app's own controls only ----- */

  function applyMap(p) {
    go("map");
    retry(function () {
      var view = document.getElementById("view-map");
      /* app router can bounce an unfamiliar param hash back to Explore
         once while settling; re-assert the destination, bounded */
      if (!view || view.hidden) { go("map"); return false; }
      if (p.era) {
        var eraBtn = document.querySelector(
          '#view-map .tpresets.eras [data-era="' +
          String(p.era).replace(/"/g, "") + '"]');
        if (eraBtn && !pressed(eraBtn)) eraBtn.click();
      } else if (p.cursor != null) {
        var slider = document.getElementById("t-slider");
        var pos = clampPos(p.cursor);
        if (slider && pos != null && +slider.value !== pos) {
          slider.value = pos;
          slider.dispatchEvent(new Event("input", { bubbles: true }));
          touched.mapCursor = true;
        }
      }
      if (p.hide != null) {
        var want = desiredCollections(p.hide);
        MAP_COLLECTIONS.forEach(function (c) {
          setPressed(byAttr(document, "data-mcoll", c), want[c]);
        });
      }
      if (p.coast === "off" || p.coast === "on")
        setPressed(document.getElementById("coast-toggle"), p.coast === "on");
      if (p.undated === "on" || p.undated === "off")
        setPressed(document.getElementById("undated-toggle"), p.undated === "on");
      return true;
    });
    if (p.journey && p.stop) {
      var target = parseStop(p.stop);
      if (target) retry(function () {
        var cur = journeyStop();
        if (cur == null) return false; /* v334 layer opens the journey */
        var diff = target - cur, guard = 0;
        while (diff !== 0 && guard++ < 20) {
          var btn = document.getElementById(diff > 0 ? "jp-next" : "jp-prev");
          if (!btn) break;
          btn.click();
          var now = journeyStop();
          if (now == null || now === cur) break;
          cur = now; diff = target - cur;
        }
        return journeyStop() === target;
      });
    }
  }

  function applyTimeline(p) {
    if (p.scrub == null) return;
    go("timeline");
    retry(function () {
      var view = document.getElementById("view-timeline");
      var rng = document.getElementById("tl-range");
      if (!view || view.hidden || !rng) { go("timeline"); return false; }
      var pos = clampPos(p.scrub);
      if (pos != null && +rng.value !== pos) {
        rng.value = pos;
        rng.dispatchEvent(new Event("input", { bubbles: true }));
        touched.tlScrub = true;
      }
      return true;
    });
  }

  function applySearch(p) {
    if (!p.preset && !p.facet && !p.coll && !p.cls && !p.mat && !p.sort)
      return; /* plain q= stays with the v333 layer */
    retry(function () {
      var q = document.getElementById("q");
      if (!q) return false;
      /* Order matters and every step re-reads pressed state: preset
         "origins" sets coll=humans and facet "established" sets the
         class select, so a later explicit value must win, and a chip
         already on must never be clicked (that would toggle it off). */
      sanitizeList(p.preset, ["contested", "undeciphered", "origins",
        "photos", "primary"]).forEach(function (k) {
        setPressed(byAttr(document, "data-preset", k), true);
      });
      sanitizeList(p.facet, ["established", "disputed", "pin"])
        .forEach(function (k) {
          setPressed(byAttr(document, "data-facet", k), true);
        });
      if (p.coll) {
        var collBtn = document.querySelector(
          '#coll-chips [data-coll="' + String(p.coll).replace(/"/g, "") + '"]');
        if (collBtn && !pressed(collBtn)) collBtn.click();
      }
      [["f-class", p.cls], ["f-material", p.mat], ["f-sort", p.sort]]
        .forEach(function (pair) {
          var sel = document.getElementById(pair[0]);
          if (!sel || !pair[1]) return;
          var exists = Array.prototype.some.call(sel.options, function (o) {
            return o.value === pair[1];
          });
          if (exists && sel.value !== pair[1]) {
            sel.value = pair[1];
            sel.dispatchEvent(new Event("change", { bubbles: true }));
          }
        });
      return true;
    });
  }

  function focusJourneyStop(slug, stop) {
    var title = JOURNEY_SLUGS[slug];
    if (!title || !stop) return;
    retry(function () {
      if (window.__atlasBest326 && window.__atlasBest326.journeys &&
          !document.querySelector("#b326-body .b326-item"))
        window.__atlasBest326.journeys();
      var items = document.querySelectorAll("#b326-body .b326-item");
      for (var i = 0; i < items.length; i++) {
        var strong = items[i].querySelector("strong");
        if (strong && strong.textContent === title) {
          var boxes = items[i].querySelectorAll("[data-b326-stop]");
          var box = boxes[stop - 1];
          if (!box) return true; /* stop beyond this journey: leave be */
          box.scrollIntoView({ block: "center",
            behavior: matchMedia("(prefers-reduced-motion: reduce)")
              .matches ? "auto" : "smooth" });
          box.focus();
          return true;
        }
      }
      return false;
    });
  }

  function applyHash() {
    var r = parseParams(location.hash);
    if (!r) return;
    var p = r.params;
    /* The app router rewrites unfamiliar param hashes (e.g.
       #/search?... -> #/explore?q=...) and resets filter state while
       settling, so each apply is idempotent and re-asserted once after
       the router settles. A user change inside that ~2s window may be
       overridden once - same documented trade-off as the v333 guard. */
    if (r.name === "map" &&
        (p.era || p.cursor != null || p.hide != null || p.coast ||
         p.undated || (p.journey && p.stop))) {
      applyMap(p);
      setTimeout(function () { applyMap(p); }, 1600);
    } else if (r.name === "timeline" && p.scrub != null) {
      applyTimeline(p);
      setTimeout(function () { applyTimeline(p); }, 1600);
    } else if (r.name === "search") {
      setTimeout(function () { applySearch(p); }, 900);
      setTimeout(function () { applySearch(p); }, 2400);
    }
    else if (r.name === "journeys" && p.journey && p.stop) {
      focusJourneyStop(p.journey, parseStop(p.stop));
      [1600, 3200].forEach(function (ms) {
        setTimeout(function () {
          var dlg = document.getElementById("b326-dlg");
          if (dlg && !dlg.hidden && dlg.contains(document.activeElement))
            focusJourneyStop(p.journey, parseStop(p.stop));
        }, ms);
      });
    }
  }

  /* ----- share chips + meanwhile cross-link ----- */

  function addExactChip(stripId, view) {
    var strip = document.getElementById(stripId);
    if (!strip || strip.querySelector(".l5z-exact")) return;
    var btn = chip(view === "map"
      ? "Copy exact map view (era · collections · stop)"
      : "Copy exact timeline view (scrub position)");
    btn.classList.add("l5z-exact");
    btn.addEventListener("click", function () {
      var hash = view === "map" ? exactMapHash() : exactTimelineHash();
      setHash(hash);
      copyText(location.origin + location.pathname + hash, btn, "Link copied");
    });
    strip.appendChild(btn);
    var mw = chip("Meanwhile, elsewhere at this year");
    mw.classList.add("l5z-meanwhile");
    mw.addEventListener("click", function () {
      var yearEl = document.getElementById(
        view === "map" ? "t-year" : "tl-preview-year");
      var hash = meanwhileHash(yearEl ? parseYearText(yearEl.textContent)
                                      : null);
      if (!hash) {
        announce("Meanwhile, elsewhere covers 10,000 BCE to 2,000 CE; " +
          "this year is outside that range, so no link was made.");
        mw.textContent = "Outside Meanwhile range (10,000 BCE–2,000 CE)";
        setTimeout(function () { mw.textContent = mw.dataset.label; }, 3000);
        return;
      }
      setHash(hash);
      if (window.__atlasBest326 && window.__atlasBest326.meanwhile)
        window.__atlasBest326.meanwhile();
      /* v334 layer sets the slider from the hash; nudge it via hashchange */
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    strip.appendChild(mw);
  }

  function addSearchShare() {
    var foot = document.querySelector(".sheet-foot");
    if (!foot || document.getElementById("l5z-search-share")) return;
    var btn = chip("Copy link to this search");
    btn.id = "l5z-search-share";
    btn.addEventListener("click", function () {
      var hash = exactSearchHash();
      setHash(hash);
      copyText(location.origin + location.pathname + hash, btn, "Link copied");
    });
    foot.appendChild(btn);
  }

  /* ----- map-search memory (same recent key as every other search) ----- */

  function recordRecent(q) {
    q = String(q || "").trim();
    if (q.length < 2) return;
    var list = store(RECENT_KEY) || [];
    store(RECENT_KEY, [q].concat(list.filter(function (x) {
      return String(x).toLowerCase() !== q.toLowerCase();
    })).slice(0, 8));
  }
  function mapSearchMemory() {
    var input = document.getElementById("map-search");
    var bar = document.getElementById("map-searchbar");
    if (!input || !bar) return;
    var el = document.getElementById("l5z-map-recents");
    if (!el) {
      el = document.createElement("div");
      el.id = "l5z-map-recents";
      el.setAttribute("aria-label", "Recent searches");
      el.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:8px 0";
      bar.appendChild(el);
      input.addEventListener("change", function () {
        recordRecent(input.value); mapSearchMemory();
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { recordRecent(input.value); mapSearchMemory(); }
      });
    }
    var recents = store(RECENT_KEY) || [];
    el.innerHTML = recents.map(function (x) {
      return '<button type="button" class="l5z-chip" data-map-run="' +
        esc(x) + '">' + esc(x) + "</button>";
    }).join("");
    el.querySelectorAll(".l5z-chip").forEach(function (b) {
      b.style.cssText = "min-height:44px;padding:8px 12px;border-radius:999px;" +
        "cursor:pointer;border:1px solid #8a6d3f;background:#fff8ea;" +
        "color:#241c12;font:inherit";
    });
    el.onclick = function (e) {
      var b = e.target.closest && e.target.closest("[data-map-run]");
      if (!b) return;
      input.value = b.getAttribute("data-map-run");
      ["input", "change"].forEach(function (t) {
        input.dispatchEvent(new Event(t, { bubbles: true }));
      });
      input.focus();
    };
  }

  /* ----- learning: per-journey copy links + honest next/streak line ----- */

  function journeyCopyLinks() {
    document.querySelectorAll("#b326-body .b326-item").forEach(function (item) {
      if (item.querySelector(".l5z-journey-link")) return;
      var strong = item.querySelector("strong");
      if (!strong) return;
      var slug = null;
      Object.keys(JOURNEY_SLUGS).forEach(function (k) {
        if (JOURNEY_SLUGS[k] === strong.textContent) slug = k;
      });
      if (!slug) return;
      var btn = chip("Copy link to this learning journey");
      btn.classList.add("l5z-journey-link");
      btn.addEventListener("click", function () {
        var hash = "#/journeys?journey=" + slug;
        setHash(hash);
        copyText(location.origin + location.pathname + hash, btn,
          "Link copied");
      });
      item.appendChild(btn);
    });
  }

  function learnLine() {
    var card = document.getElementById("lane5-learn");
    if (!card || document.getElementById("l5z-learn-line")) return;
    var now = Date.now();
    var due = nextDue(store("atlas-best326-review") || {}, now);
    var streak = store("atlas-best326-streak") || { days: [] };
    var d = new Date();
    var today = d.getFullYear() + "-" +
      String(d.getMonth() + 1).padStart(2, "0") + "-" +
      String(d.getDate()).padStart(2, "0");
    var run = streakRun(streak.days, today);
    var bits = [];
    if (run > 1) bits.push(run + " discovery days in a row");
    if (due) bits.push("next fading review " +
      new Date(due).toLocaleDateString("en-GB",
        { weekday: "short", day: "numeric", month: "short" }));
    if (!bits.length) return; /* nothing true to add: add nothing */
    var p = document.createElement("p");
    p.id = "l5z-learn-line";
    p.style.cssText = "margin:8px 0 0;font-size:14px";
    p.textContent = bits.join(" · ") + ".";
    card.appendChild(p);
  }

  /* ----- wiring ----- */

  function init() {
    document.addEventListener("input", function (e) {
      if (e.target && e.target.id === "t-slider") touched.mapCursor = true;
      if (e.target && e.target.id === "tl-range") touched.tlScrub = true;
    }, true);
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-year]");
      if (b) touched.mapCursor = true; /* year preset moves the cursor */
    }, true);
    window.addEventListener("storage", function () { mapSearchMemory(); });
    applyHash();
    if (bootRoute && bootRoute.name === "search") {
      var bp = bootRoute.params;
      setTimeout(function () { applySearch(bp); }, 900);
      setTimeout(function () { applySearch(bp); }, 2400);
    }
    var n = 0, iv = setInterval(function () {
      addExactChip("lane5-map-coverage", "map");
      addExactChip("lane5-timeline-coverage", "timeline");
      addSearchShare(); mapSearchMemory(); journeyCopyLinks(); learnLine();
      if (++n > 20) clearInterval(iv);
    }, 1500);
    addExactChip("lane5-map-coverage", "map");
    addExactChip("lane5-timeline-coverage", "timeline");
    addSearchShare(); mapSearchMemory(); learnLine();
  }

  /* Register at script eval, NOT idle init: folded into the fix bundle
     this runs before the v333 layer's idle init registers its own
     hashchange handler, so search filter params are read before
     runSearch rewrites the hash to q-only. (Capture phase cannot help:
     hashchange targets window and document listeners never fire.) */
  window.addEventListener("hashchange", applyHash);
  api.applyHash = applyHash; /* integrator probe hook */
  api.exactMapHash = exactMapHash;
  api.exactTimelineHash = exactTimelineHash;
  api.exactSearchHash = exactSearchHash;
  if (window.requestIdleCallback) requestIdleCallback(init, { timeout: 3000 });
  else setTimeout(init, 1200);
})();

/* folded lane7/lane7-v335.js */
/* Atlas v335 lane 7 — first-use / no-blue / image-first hierarchy.
   Base: v334 (2,070 records; lane 7 shipped only the <=56px hint slim,
   full hierarchy redesign staged in hidden_files/v334/lane7.md).
   STAGED PATCH — fold into assets/v335-fix.js AFTER the v334 layer
   (it supersedes the v333-lane7 hint placement/wording in place).
   Additive only: fetches nothing, changes no data, counts, grades,
   credits or licences, hides/truncates no attribution, recolours no
   photograph (sky in a photograph is content, not UI). Warm palette
   only — zero blue, including blue-black overlays and browser-default
   link/focus/selection/accent colours. File budget: adds no file. */
(function () {
  "use strict";
  var KEY = "atlas-lane7-hint-done"; /* v333 key: past dismissers stay dismissed */

  /* ---- pure meta parser (unit-tested in Node; see lane7.test.js) ----
     renderCaption() writes #hslide-credit as one run-on:
       dating · country · Record grade: X · Most cautious …: Y
       [· Contains N disputed claims] [· Unknown = …] · credit
     Split it back into trust / caution / credit without inventing or
     dropping a word: every segment lands in exactly one bucket, and
     segments before the grade (dating, place) and after the caution
     block (credit, which may itself contain " · ") are rejoined. */
  function parseMeta(raw) {
    var segs = String(raw || "").split(" · ").map(function (s) { return s.trim(); })
      .filter(Boolean);
    var grade = "", when = [], caution = [], credit = [], phase = "when";
    segs.forEach(function (s) {
      if (/^Record grade:\s*/.test(s)) {
        grade = s.replace(/^Record grade:\s*/, ""); phase = "caution";
      } else if (/^(Most cautious|Contains \d+ disputed|Unknown =)/.test(s)) {
        caution.push(s); phase = "caution";
      } else if (phase === "when") when.push(s);
      else { credit.push(s); phase = "credit"; }
    });
    return { grade: grade, when: when.join(" · "),
             caution: caution.join(" · "), credit: credit.join(" · ") };
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { parseMeta: parseMeta };
  }
  if (typeof document === "undefined") return;

  var GRADE_CLASS = {
    "Established": "g-established", "Strongly supported": "g-supported",
    "Provisional": "g-provisional", "Disputed": "g-disputed",
    "Hypothesis": "g-hypothesis", "Unknown": "g-unknown",
    "Retracted": "g-retracted", "Superseded": "g-superseded"
  };

  function style() {
    if (document.getElementById("l7v335-style")) return;
    var st = document.createElement("style");
    st.id = "l7v335-style";
    st.textContent = [
      /* warm grade tokens — names say what they are, so no future edit
         "corrects" them back to cyan/teal (core rename list in README) */
      ":root,html[data-theme='paper']{--grade-established:#7a5510;--grade-supported:#2e5e3a}",
      "html[data-theme='night'],html[data-theme='dark']{--grade-established:#d4aa63;--grade-supported:#9dbe7a}",
      /* browser defaults must not smuggle blue in */
      "::selection{background:#c9a45c;color:#171410}",
      "html{accent-color:#8a6d2f;scrollbar-color:#8a6d2f #efe6d4}",
      "html[data-theme='night']{accent-color:#d4aa63;scrollbar-color:#8a6d2f #241c12}",
      "body{-webkit-tap-highlight-color:transparent}",
      ":focus-visible{outline:3px solid #c9a45c!important;outline-offset:2px}",
      /* masthead whispers: quiet text buttons, no filled white pills.
         Labels kept; 44px targets kept; pressed state = gold tint. */
      "#top-search,#textmode-toggle{background:transparent!important;box-shadow:none!important;color:var(--accent-primary)!important;border:1px solid rgba(140,98,35,.45)!important;min-height:44px}",
      "html[data-theme='night'] #top-search,html[data-theme='night'] #textmode-toggle{border-color:rgba(212,170,99,.45)!important}",
      "#textmode-toggle[aria-pressed='true']{background:rgba(201,164,92,.18)!important;border-color:#c9a45c!important}",
      /* tier order: photo, caption(title/open/trust), browse, filters.
         DOM is reordered to match (screen-reader order = visual order). */
      "#image-first-home .hcar-stage{order:0}",
      "#image-first-home #hero-photo figcaption{order:1}",
      "#image-first-home .hcar-ui{order:2}",
      "#image-first-home .l7-filter-label{order:3}",
      "#image-first-home .hcar-filters{order:4}",
      "#image-first-home .hcar-count-note,#image-first-home .ifh-count{order:5}",
      /* overlay pills compact, corners only, warm charcoal */
      "#image-first-home .hcar-wing{background:rgba(23,20,16,.78)!important;color:#f0d9a8!important;border:1px solid rgba(200,170,90,.45)!important;font-size:11px!important;padding:3px 9px!important;max-height:32px;letter-spacing:.06em}",
      "#image-first-home .hcar-inspect{background:rgba(23,20,16,.78)!important;color:#f0d9a8!important;border:1px solid rgba(200,170,90,.45)!important;min-height:44px;padding:0 12px!important;font-size:13.5px;font-weight:700}",
      /* blue-black overlays elsewhere in core, warmed at runtime
         (source replacements listed in README for the integrator) */
      ".hstrip-tile span{background:linear-gradient(180deg,transparent,rgba(23,20,16,.82))!important}",
      ".lb-loupe-badge{background:rgba(23,20,16,.88)!important}",
      /* title never truncated; caption clamped to 2 lines in carousel */
      "#image-first-home .hslide-title{-webkit-line-clamp:unset!important;display:block!important;overflow:visible!important}",
      "#image-first-home .hslide-cap{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      /* trust row: grade pill + date/place; caution line; credit line.
         Licence sits on the credit line, no bolder than the credit. */
      "#image-first-home .hslide-meta{display:block!important;margin-top:8px}",
      "#image-first-home .l7-trust{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}",
      "#image-first-home .l7-grade{display:inline-flex;align-items:center;padding:2px 10px;border-radius:999px;border:1px solid #c9a45c;color:#f0d9a8;font-size:12.5px;font-weight:800;letter-spacing:.03em;white-space:nowrap}",
      "#image-first-home .l7-grade.g-supported{border-color:#9dbe7a;color:#d7e8c3}",
      "#image-first-home .l7-grade.g-provisional{border-color:#e5a93e;color:#f5c66b}",
      "#image-first-home .l7-grade.g-disputed{border-color:#e59a3e;color:#f2b879}",
      "#image-first-home .l7-grade.g-hypothesis{border-color:#d08c4a;color:#e8b98a}",
      "#image-first-home .l7-grade.g-unknown{border-color:#a89a86;color:#d8cdb8}",
      "#image-first-home .l7-grade.g-retracted{border-color:#e07a7a;color:#f2a0a0}",
      "#image-first-home .l7-grade.g-superseded{border-color:#d98aa8;color:#eec3d2;text-decoration:line-through}",
      "#image-first-home .l7-when{color:#e8dcc2;font-size:13.5px;line-height:1.4}",
      "#image-first-home .l7-caution{display:block;margin-top:4px;color:#cbbfa5;font-size:13px;line-height:1.45}",
      "#image-first-home .l7-creditline{display:block;margin-top:4px;color:#cbbfa5;font-size:12.5px;line-height:1.45;overflow-wrap:break-word}",
      "#image-first-home .l7-creditline #hslide-lic,#image-first-home .l7-creditline #hslide-lic .lic,#image-first-home .l7-creditline #hslide-lic span{background:transparent!important;border:0!important;color:#cbbfa5!important;font-size:12.5px!important;padding:0!important;font-weight:600}",
      /* browse row: prev / count-with-referent / Surprise me / next.
         Decorative track hides on phones so words fit at 320px. */
      "#image-first-home .hcar-ui{gap:8px!important;padding:8px 10px 10px!important}",
      "#image-first-home .hcar-count{color:#cbbfa5!important;font-size:12.5px!important;font-family:var(--sans);letter-spacing:0}",
      "#image-first-home .l7-surprise{width:auto!important;min-width:44px;min-height:44px;padding:0 12px!important;border-radius:999px!important;font:inherit;font-size:13.5px;font-weight:700;color:#f0d9a8!important}",
      "@media(max-width:640px){#image-first-home .hcar-track{display:none!important}#image-first-home .hcar-progress{flex:1 1 auto;justify-content:center}}",
      /* first-use hint: slim strip UNDER the trust row (inside figcaption,
         after meta) — never between photograph and title, never a modal.
         <=56px at 390px; at 320px it may grow, never clip. */
      "#image-first-home .l7-hint{display:flex;gap:10px;align-items:center;margin-top:10px;padding:6px 10px;background:#241c12;color:#f3ead8;border:1px solid rgba(200,170,90,.35);border-radius:12px;font-size:13px;line-height:1.35;max-height:none!important;overflow:visible!important}",
      "#image-first-home .l7-hint p{margin:0;flex:1}",
      "#image-first-home .l7-hint b{color:#f0d9a8}",
      "#image-first-home .l7-gotit{flex:none;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid #c9a45c;background:transparent;color:#f0d9a8;font:inherit;font-weight:800;cursor:pointer}",
      /* landscape: hint waits for portrait rather than taxing 390px height;
         Zoom/Open still dismiss it permanently */
      "@media(max-height:500px){#image-first-home .l7-hint{display:none!important}}",
      "@media(prefers-reduced-motion:reduce){#image-first-home .l7-hint *{transition:none!important;animation:none!important}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function done() {
    try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; }
  }
  function markDone() {
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
    var h = document.querySelector(".l7-hint");
    if (h) h.remove();
  }

  function splitMeta() {
    var credit = document.getElementById("hslide-credit");
    if (!credit) return;
    var raw = credit.dataset.l7raw;
    /* app rewrites textContent each slide; our split replaces children,
       so detect a fresh write by comparing against the stored raw */
    if (credit.querySelector(".l7-trust") && raw === credit.dataset.l7splitFor) return;
    raw = credit.textContent || "";
    if (!raw.trim()) return;
    var p = parseMeta(raw);
    if (!p.grade && !p.credit) return; /* unrecognised shape: leave as-is */
    var lic = document.getElementById("hslide-lic");
    credit.textContent = "";
    var trust = document.createElement("span"); trust.className = "l7-trust";
    if (p.grade) {
      var pill = document.createElement("span");
      pill.className = "l7-grade " + (GRADE_CLASS[p.grade] || "g-unknown");
      pill.textContent = p.grade;
      pill.setAttribute("aria-label", "Record grade: " + p.grade);
      trust.appendChild(pill);
    }
    if (p.when) {
      var when = document.createElement("span");
      when.className = "l7-when"; when.textContent = p.when;
      trust.appendChild(when);
    }
    credit.appendChild(trust);
    if (p.caution) {
      var caution = document.createElement("span");
      caution.className = "l7-caution"; caution.textContent = p.caution;
      credit.appendChild(caution);
    }
    var line = document.createElement("span");
    line.className = "l7-creditline";
    line.appendChild(document.createTextNode(p.credit));
    if (lic) { /* licence joins the credit line; node preserved for app writes */
      if (p.credit) line.appendChild(document.createTextNode(" · "));
      line.appendChild(lic);
    }
    credit.appendChild(line);
    credit.dataset.l7raw = raw;
    credit.dataset.l7splitFor = raw;
  }

  function ensureHint(hero) {
    var cap = hero.querySelector("figcaption");
    if (!cap) return;
    var hint = hero.querySelector(".l7-hint");
    if (done()) { if (hint) hint.remove(); return; }
    if (!hint) {
      hint = document.createElement("div");
      hint.className = "l7-hint";
    }
    /* value proposition only — Zoom/swipe/Open already name the gestures;
       wording makes no photo-gesture claim (safe in text-only mode) */
    if (!hint.dataset.l7v335) {
      hint.dataset.l7v335 = "1";
      hint.innerHTML =
        "<p><b>New here?</b> Every record shows its claims, grades and sources.</p>" +
        "<button type=\"button\" class=\"l7-gotit\">Got it</button>";
      hint.querySelector(".l7-gotit").addEventListener("click", markDone);
    }
    if (hint.parentNode !== cap) cap.appendChild(hint); /* after meta */
  }

  function apply() {
    queued = false;
    style();
    var hero = document.getElementById("hero-photo");
    if (!hero || !document.getElementById("image-first-home")) return;

    var insp = document.getElementById("hcar-inspect");
    if (insp) {
      if (insp.textContent.trim() === "Inspect") insp.textContent = "Zoom in";
      if (!insp.dataset.l7v335) {
        insp.dataset.l7v335 = "1";
        insp.addEventListener("click", markDone);
      }
      /* honest plate / failed load: nothing exact to zoom, offer no Zoom */
      var active = hero.querySelector('.hslide-slot[data-slot="0"]');
      insp.hidden = !!(active && active.querySelector(".hslide-failed,.plate"));
    }
    var capBtn = document.getElementById("hslide-capbtn");
    if (capBtn && !capBtn.dataset.l7v335) {
      capBtn.dataset.l7v335 = "1";
      capBtn.addEventListener("click", markDone);
    }

    splitMeta();
    ensureHint(hero);

    /* count gets its referent; shuffle gets words (same element/handlers) */
    var cnt = document.getElementById("hcar-count");
    if (cnt && /^\s*\d+\s*\/\s*[\d,]+\s*$/.test(cnt.textContent)) {
      cnt.textContent = cnt.textContent.trim() + " featured";
    }
    var sh = document.getElementById("hcar-shuffle");
    if (sh && !sh.dataset.l7v335) {
      sh.dataset.l7v335 = "1";
      sh.classList.add("l7-surprise");
      sh.textContent = "Surprise me";
      sh.setAttribute("aria-label", "Surprise me — shuffle the curated featured photographs");
    }

    /* DOM order = visual order = screen-reader order:
       stage, caption, browse, filter label, filters, count note */
    var ui = hero.querySelector(".hcar-ui");
    var filters = hero.querySelector(".hcar-filters");
    /* v340 laneA: once lane7 wraps filters in details.l7-wing-details,
       reorder the WRAPPER. Moving .hcar-filters itself unwraps it, leaving
       an empty 44px disclosure row; lane7 then re-wraps and the two
       MutationObservers mint blank rows forever (~10/sec measured). */
    var filtersWrap = (filters && filters.closest(".l7-wing-details")) || filters;
    var label = hero.querySelector(".l7-filter-label");
    if (filters && !label) {
      label = document.createElement("p");
      label.className = "l7-filter-label";
      label.textContent = "Browse photographs by wing";
      label.setAttribute("aria-hidden", "true");
    }
    var note = hero.querySelector(".hcar-count-note");
    var cap = hero.querySelector("figcaption");
    var want = [cap, ui, label, filtersWrap,
                (note && note.parentNode === hero) ? note : null].filter(Boolean);
    var have = Array.prototype.filter.call(hero.children, function (el) {
      return want.indexOf(el) >= 0;
    });
    if (have.length !== want.length || have.some(function (el, i) { return el !== want[i]; })) want.forEach(function (el) {
      if (el !== cap) hero.appendChild(el);
    });

    ensureHowItWorks();
  }

  /* reopen route: "How this works" in More (closes v333/v334 owed item) */
  function ensureHowItWorks() {
    var list = document.querySelector(".more-list");
    if (!list || list.querySelector("[data-l7-how]")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-l7-how", "1");
    btn.innerHTML = "How this works<small>Claims, grades and sources on every record</small>";
    btn.addEventListener("click", function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      var close = document.getElementById("more-close");
      if (close) close.click();
      apply();
      var hero = document.getElementById("hero-photo");
      if (hero) hero.scrollIntoView({ block: "start" });
      /* text-only mode: hero (and hint) stay hidden until photos return;
         the hint then shows once — user mode is never overridden */
    });
    var charter = list.querySelector('[data-more="charter"]');
    if (charter) list.insertBefore(btn, charter); else list.appendChild(btn);
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    if (window.requestAnimationFrame) requestAnimationFrame(apply);
    else setTimeout(apply, 0);
  }
  function init() {
    apply();
    /* carousel rewrites caption/count per slide for the whole session;
       observe the hero subtree only (small), debounced via rAF */
    var hero = document.getElementById("hero-photo");
    if (hero && window.MutationObserver) {
      new MutationObserver(queue).observe(hero,
        { childList: true, subtree: true, characterData: true });
    } else if (window.MutationObserver) {
      var boot = new MutationObserver(function () {
        if (document.getElementById("hero-photo")) { boot.disconnect(); init(); }
      });
      boot.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { boot.disconnect(); }, 8000);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__atlasLane7v335 = { version: "v335-lane7", apply: apply,
    parseMeta: parseMeta, resetHint: function () {
      try { localStorage.removeItem(KEY); } catch (e) {} apply();
    } };
})();

/* v335 lane8 P0-2: Back closes topmost layer (inspector/sheets), never exits Atlas */
(function(){"use strict";
 var LAYERS=[{sel:".lightbox",close:function(e){var b=e.querySelector("#lb-close,.lb-close,[data-lb-close]");if(b)b.click();else e.hidden=true;}},
  {sel:"#filter-sheet",close:function(e){e.hidden=true;}},
  {sel:"#more-sheet",close:function(e){e.hidden=true;}},
  {sel:"#map-layers-sheet",close:function(e){var b=e.querySelector("[data-sheet-close]");if(b)b.click();e.hidden=true;e.classList.remove("open");}}];
 var pushed={};
 function visible(e){return e&&!e.hidden&&e.getClientRects().length&&getComputedStyle(e).display!=="none"&&getComputedStyle(e).visibility!=="hidden";}
 function check(){LAYERS.forEach(function(L){var e=document.querySelector(L.sel);var v=visible(e);
   if(v&&!pushed[L.sel]){pushed[L.sel]=1;try{history.pushState({atlasLayer:L.sel},"",location.href);}catch(err){}}
   if(!v&&pushed[L.sel])pushed[L.sel]=0;});}
 new MutationObserver(function(){setTimeout(check,30);}).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:["hidden","class","style"]});
 setInterval(check,700);
 window.addEventListener("popstate",function(ev){
   for(var i=0;i<LAYERS.length;i++){var e=document.querySelector(LAYERS[i].sel);
     if(visible(e)){pushed[LAYERS[i].sel]=0;try{LAYERS[i].close(e);}catch(err){e.hidden=true;}return;}}});
})();

/* ==== lane5 v336 folded (v336 integration) ==== */
/* Lane5 v336 (staged, additive): union exact-state links. The v335
   exact map/search chips are replaced in place (same classes/id, so
   earlier layers never re-add theirs) with single chips whose hash is
   the union of the v335 state and the state v335 could not express:
   map arc mode + layer toggles (evidence/lineage/tech/LGM, absolute
   incl. layers=none), unlocated drawer, legend; search share-alike
   photo layer + reading-list-only. Plus per-stop learning-journey
   copy links and a copy link inside the Meanwhile dialog.
   Base: v335 (lane5-v333/v334/v335 layers in v335-fix.js untouched).
   Boot-safe: idle init, NO fetch at all. Phone-first, palette-only
   (cream/bronze/gold/ink - zero blue), 44px targets, reduced-motion
   safe. Nothing invented: values come from the live DOM or the v335
   layer's own exact-hash readers; applied values click the app's own
   existing controls only (allowlist = controls that exist). */
(function () {
  "use strict";

  /* ---------- pure helpers (unit-tested in Node, no DOM needed) ---------- */

  var ARC_MODES = ["all", "contemporary", "textual", "trade", "disputed", "off"];
  /* layer key -> toggle button id in the v335 package */
  var LAYERS = { evidence: "t-arcs", lineage: "t-lineage",
    tech: "t-tech", lgm: "t-lgm" };
  var JOURNEY_SLUGS = { "first-cities": "First cities & writing",
    "pyramids": "Pyramids & power", "mysteries": "Mysteries, honestly" };

  function parseParams(hash) {
    var m = String(hash || "").match(/^#\/([a-z]+)(?:\?(.*))?$/);
    if (!m) return null;
    var params = {};
    if (m[2]) m[2].split("&").forEach(function (pair) {
      var i = pair.indexOf("=");
      if (i > 0) {
        try { params[decodeURIComponent(pair.slice(0, i))] =
                decodeURIComponent(pair.slice(i + 1).replace(/\+/g, " ")); }
        catch (e) { /* malformed escape: ignore that pair, never throw */ }
      }
    });
    return { name: m[1], params: params };
  }

  function sanitizeList(csv, allow) {
    var seen = {}, out = [];
    String(csv || "").split(",").forEach(function (x) {
      x = x.trim();
      if (x && allow.indexOf(x) >= 0 && !seen[x]) { seen[x] = true; out.push(x); }
    });
    return out;
  }

  function arcMode(v) {
    return ARC_MODES.indexOf(v) >= 0 ? v : null;
  }

  /* layers=evidence,lgm -> desired pressed state per layer. Absolute,
     not toggle-relative: layers=none turns every layer off, so a link
     reproduces the sharer's map even on a device whose saved prefs
     (evidence arcs persist) differ. Applying twice is idempotent. */
  function desiredLayers(csv) {
    var on = sanitizeList(csv, Object.keys(LAYERS)), out = {};
    Object.keys(LAYERS).forEach(function (k) { out[k] = on.indexOf(k) >= 0; });
    return out;
  }

  /* Merge extra params into a hash built by an earlier layer. Extra
     wins on key collision; null/"" extra values drop the key. Key
     order: base order first, then new extra keys in object order. */
  function unionHash(baseHash, extra) {
    var r = parseParams(baseHash);
    if (!r) return baseHash;
    var params = r.params;
    Object.keys(extra || {}).forEach(function (k) {
      if (extra[k] == null || extra[k] === "") delete params[k];
      else params[k] = String(extra[k]);
    });
    var parts = Object.keys(params).map(function (k) {
      return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]);
    });
    return "#/" + r.name + (parts.length ? "?" + parts.join("&") : "");
  }

  /* Extra map state from live pressed flags. layers is always present
     ("none" when all off) so the link is absolute; arcs omitted only
     at the app default "all" when no layer state forces precision -
     in practice the union chip always sends both, see mapExtra. */
  function mapExtra(state) {
    state = state || {};
    var on = Object.keys(LAYERS).filter(function (k) { return !!state[k]; });
    return {
      arcs: arcMode(state.arcs) || "all",
      layers: on.length ? on.join(",") : "none",
      unlocated: state.unlocated ? "on" : null,
      legend: state.legend ? "on" : null
    };
  }

  /* Extra search state: share-alike photos default ON (only "off" is
     state), reading-list-only default OFF (only "on" is state). */
  function searchExtra(state) {
    state = state || {};
    return {
      sa: state.sa === false ? "off" : null,
      listed: state.listed ? "on" : null
    };
  }

  function stopHash(slug, stop) {
    if (!JOURNEY_SLUGS[slug]) return null;
    var n = Math.round(+stop);
    if (!isFinite(n) || n < 1 || n > 20) return null;
    return "#/journeys?journey=" + slug + "&stop=" + n;
  }

  /* Meanwhile slider bounds -10000..2000 step 10 (best326). Outside
     that, no link - never clamp-pretend a different year matches. */
  function meanwhileHash(year) {
    if (year == null || year === "" || !isFinite(+year)) return null;
    var y = Math.round(+year / 10) * 10;
    if (y < -10000 || y > 2000) return null;
    return "#/meanwhile?year=" + y;
  }

  var api = { ARC_MODES: ARC_MODES, LAYERS: LAYERS,
    JOURNEY_SLUGS: JOURNEY_SLUGS, parseParams: parseParams,
    sanitizeList: sanitizeList, arcMode: arcMode,
    desiredLayers: desiredLayers, unionHash: unionHash,
    mapExtra: mapExtra, searchExtra: searchExtra, stopHash: stopHash,
    meanwhileHash: meanwhileHash };
  if (typeof window !== "undefined") window.__atlasLane5v336 = api;
  if (typeof document === "undefined") return; /* Node harness stops here */

  /* ---------- DOM layer ---------- */

  /* Capture boot hash at eval: the v333 runSearch rewrites
     #/search?q=..&sa=off to #/search?q=.. before idle init (v335
     probe-verified), erasing the extra params. */
  var bootRoute = parseParams(
    typeof location !== "undefined" ? location.hash : "");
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
  function go(view) {
    var b = document.querySelector('[data-bnav="' + view + '"]') ||
            document.querySelector('[data-nav="' + view + '"]') ||
            document.querySelector('[data-more="' + view + '"]');
    if (b) { b.click(); return true; }
    return false;
  }
  function retry(fn, tries) {
    tries = tries || 0;
    /* 30 x 350ms: a cold-load deep link can land before the app has
       bound its nav/toggles (probe-verified); bounded, then give up */
    if (fn() || tries >= 30) return;
    setTimeout(function () { retry(fn, tries + 1); }, 350);
  }
  function setHash(h) {
    try { history.pushState(null, "", h); } catch (e) { location.hash = h; }
  }
  function pressed(el) { return !!el && el.getAttribute("aria-pressed") === "true"; }
  function setPressed(el, want) {
    if (el && pressed(el) !== !!want) { el.click(); return true; }
    return false;
  }
  function copyText(text, btn, doneLabel) {
    function fallback() { btn.textContent = text; announce(text); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = doneLabel; announce(doneLabel);
        setTimeout(function () { btn.textContent = btn.dataset.label; }, 2500);
      }, fallback);
    else fallback();
  }
  function chip(label) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "l5w-chip";
    b.dataset.label = label; b.textContent = label;
    b.style.cssText = "min-height:44px;padding:8px 14px;border-radius:999px;" +
      "cursor:pointer;border:1px solid #8a6d3f;background:#fff8ea;" +
      "color:#241c12;font:inherit;font-weight:700";
    return b;
  }
  function copyHash(hash, btn) {
    setHash(hash);
    copyText(location.origin + location.pathname + hash, btn, "Link copied");
  }

  /* ----- live extra-state readers ----- */

  function liveMapExtra() {
    var arcBtn = document.querySelector(
      '#view-map [data-arc][aria-pressed="true"]');
    var drawer = document.getElementById("unlocated-drawer");
    var legend = document.getElementById("legend-toggle");
    var state = {
      arcs: arcBtn ? arcBtn.getAttribute("data-arc") : "all",
      unlocated: !!(drawer && drawer.classList.contains("open")),
      legend: !!legend && legend.getAttribute("aria-expanded") === "true"
    };
    Object.keys(LAYERS).forEach(function (k) {
      state[k] = pressed(document.getElementById(LAYERS[k]));
    });
    return mapExtra(state);
  }
  function liveSearchExtra() {
    return searchExtra({
      sa: pressed(document.getElementById("sa-toggle")),
      listed: pressed(document.getElementById("listed-toggle"))
    });
  }
  function unionMapHash() {
    var v335 = window.__atlasLane5v335;
    var base = v335 && v335.exactMapHash ? v335.exactMapHash() : "#/map";
    return unionHash(base, liveMapExtra());
  }
  function unionSearchHash() {
    var v335 = window.__atlasLane5v335;
    var base = v335 && v335.exactSearchHash ? v335.exactSearchHash() : "#/search";
    return unionHash(base, liveSearchExtra());
  }
  api.unionMapHash = unionMapHash;
  api.unionSearchHash = unionSearchHash;

  /* ----- applying links: click the app's own controls only ----- */

  function applyMap(p) {
    go("map");
    retry(function () {
      var view = document.getElementById("view-map");
      if (!view || view.hidden) { go("map"); return false; }
      var mode = arcMode(p.arcs);
      if (mode) {
        var arcBtn = document.querySelector(
          '#view-map [data-arc="' + mode + '"]');
        if (arcBtn && !pressed(arcBtn)) arcBtn.click();
      }
      if (p.layers != null) {
        var want = desiredLayers(p.layers);
        Object.keys(LAYERS).forEach(function (k) {
          setPressed(document.getElementById(LAYERS[k]), want[k]);
        });
      }
      if (p.legend === "on") {
        var legend = document.getElementById("legend-toggle");
        if (legend && legend.getAttribute("aria-expanded") !== "true")
          legend.click();
      }
      if (p.unlocated === "on") {
        var drawer = document.getElementById("unlocated-drawer");
        var toggle = document.getElementById("unlocated-toggle");
        /* open only: re-applying must never close the drawer */
        if (toggle && !(drawer && drawer.classList.contains("open")))
          toggle.click();
      }
      return true;
    });
  }

  function applySearch(p) {
    if (p.sa == null && p.listed == null) return;
    retry(function () {
      var sa = document.getElementById("sa-toggle");
      var listed = document.getElementById("listed-toggle");
      if (!sa && !listed) return false;
      if (p.sa === "off" || p.sa === "on") setPressed(sa, p.sa === "on");
      if (p.listed === "on" || p.listed === "off")
        setPressed(listed, p.listed === "on");
      return true;
    });
  }

  function applyHash() {
    var r = parseParams(location.hash);
    if (!r) return;
    var p = r.params;
    /* Router settle resets state (v335 finding): idempotent applies,
       re-asserted once. A user change inside the window may be
       overridden once - same documented trade-off as v333/v335. */
    if (r.name === "map" &&
        (p.arcs || p.layers != null || p.unlocated || p.legend)) {
      applyMap(p);
      setTimeout(function () { applyMap(p); }, 1600);
    } else if (r.name === "search" && (p.sa || p.listed)) {
      setTimeout(function () { applySearch(p); }, 900);
      setTimeout(function () { applySearch(p); }, 2400);
    }
  }
  api.applyHash = applyHash;

  /* ----- union chips: replace v335 chips in place ----- */

  /* Clone drops the old click handler; keeping the v335 class/id means
     its interval sees its chip present and never re-adds a second one.
     One chip, union hash - resolves the overlap PATCH.md (v335) left
     to the integrator. */
  function unioniseMapChip() {
    var strip = document.getElementById("lane5-map-coverage");
    var old = strip && strip.querySelector(".l5z-exact");
    if (!old || old.dataset.l5wUnion) return;
    var btn = old.cloneNode(false);
    btn.dataset.l5wUnion = "1";
    btn.dataset.label = "Copy exact map view (era · layers · stop)";
    btn.textContent = btn.dataset.label;
    btn.addEventListener("click", function () { copyHash(unionMapHash(), btn); });
    old.replaceWith(btn);
  }
  function unioniseSearchChip() {
    var old = document.getElementById("l5z-search-share");
    if (!old || old.dataset.l5wUnion) return;
    var btn = old.cloneNode(false);
    btn.dataset.l5wUnion = "1";
    btn.dataset.label = "Copy link to this search";
    btn.textContent = btn.dataset.label;
    btn.addEventListener("click", function () {
      copyHash(unionSearchHash(), btn);
    });
    old.replaceWith(btn);
  }

  /* ----- per-stop learning-journey copy links ----- */

  function journeyStopLinks() {
    document.querySelectorAll("#b326-body .b326-item").forEach(function (item) {
      var strong = item.querySelector("strong");
      if (!strong) return;
      var slug = null;
      Object.keys(JOURNEY_SLUGS).forEach(function (k) {
        if (JOURNEY_SLUGS[k] === strong.textContent) slug = k;
      });
      if (!slug) return;
      item.querySelectorAll("[data-b326-stop]").forEach(function (box, i) {
        var row = box.closest("div") || box.parentElement;
        if (!row || row.querySelector(".l5w-stop-link")) return;
        var btn = chip("Copy link to stop " + (i + 1));
        btn.classList.add("l5w-stop-link");
        btn.style.padding = "8px 10px";
        btn.addEventListener("click", function () {
          var hash = stopHash(slug, i + 1);
          if (hash) copyHash(hash, btn);
        });
        row.appendChild(btn);
      });
    });
  }

  /* ----- Meanwhile dialog copy link (live slider year) ----- */

  function meanwhileShare() {
    var slider = document.getElementById("b326-year");
    if (!slider || document.getElementById("l5w-mw-share")) return;
    var btn = chip("Copy link to this year");
    btn.id = "l5w-mw-share";
    btn.addEventListener("click", function () {
      var hash = meanwhileHash(slider.value);
      if (!hash) {
        announce("This year is outside the Meanwhile range, " +
          "so no link was made.");
        return;
      }
      copyHash(hash, btn);
    });
    /* dialog body is re-rendered on each open; chip is re-added then */
    slider.closest("label").insertAdjacentElement("afterend", btn);
  }

  /* ----- wiring ----- */

  function scan() {
    unioniseMapChip(); unioniseSearchChip();
    journeyStopLinks(); meanwhileShare();
  }
  function init() {
    applyHash();
    if (bootRoute && bootRoute.name === "search" &&
        (bootRoute.params.sa || bootRoute.params.listed)) {
      var bp = bootRoute.params;
      setTimeout(function () { applySearch(bp); }, 900);
      setTimeout(function () { applySearch(bp); }, 2400);
    }
    scan();
    var n = 0, iv = setInterval(function () {
      scan();
      if (++n > 40) clearInterval(iv); /* dialogs re-render: scan longer */
    }, 1500);
    /* dialog opens after the interval ends still get their chips */
    document.addEventListener("click", function () {
      setTimeout(scan, 600); setTimeout(scan, 1600);
    }, true);
  }

  /* Register at script eval, NOT idle init (fold order: after the v335
     section, before the v333 layer's idle-init registration), so
     search sa/listed params are read before runSearch rewrites the
     hash to q-only. Same load-bearing order as v335. */
  window.addEventListener("hashchange", applyHash);
  if (window.requestIdleCallback) requestIdleCallback(init, { timeout: 3000 });
  else setTimeout(init, 1200);
})();


/* ==== lane7 v336 folded (v336 integration) ==== */
/* Atlas v336 lane 7 — first-use / no-blue / best-apps hierarchy.
   Base: v335 (v4.81.0-v336, 2,084 records, 495 files; no-blue gate PASS).
   STAGED PATCH — fold into assets/v336-fix.js AFTER the v335 layer.
   Additive only: fetches nothing, changes no data/counts/grades/credits/
   licences, truncates no title or attribution, recolours no photograph
   (sky in a photograph is content, not UI). Warm palette only — zero
   blue, including blue-black and browser-default colours. Adds no file.

   Fault this fixes (measured on v335, 390x844 probe, evidence/base-v335):
   caption block 435px vs photograph 287px; browse row y788-851 sits
   BEHIND the bottom nav (y795-844), so a first-time visitor cannot see
   prev / count / Surprise me / next or the wing chips — the carousel
   reads as one static photo. Caption clamp computed to 4 lines (an
   earlier layer wins over the v335 lane-7 clamp:2), grade pill sits on
   its own row above date/place, hint is 58px. This layer reclaims
   ~90px from caption whitespace/leading only — no information removed —
   so the full browse row + wing label land above the bottom nav. */
(function () {
  "use strict";

  /* ---- pure helpers (unit-tested in Node; see lane7.test.js) ---- */
  /* Masthead Search gains its scope from the existing search-door text
     ("Search 2,084 records — try …") so the count is never hardcoded
     here and can never go stale in this layer. No match = generic. */
  function searchLabelFromDoor(text) {
    var m = String(text || "").match(/Search\s+([\d,]+)\s+records/i);
    return m ? "Search " + m[1] + " records" : "Search records";
  }
  /* Blue-dominant test shared with no-blue-gate.py: blue is the max
     channel and clearly above red (catches blue-black, spares warm
     charcoal/gold/sage where blue is the min channel). */
  function isBlueDominant(r, g, b) { return b > r + 3 && b >= g; }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { searchLabelFromDoor: searchLabelFromDoor,
                       isBlueDominant: isBlueDominant };
  }
  if (typeof document === "undefined") return;

  var S = "html body #image-first-home "; /* outrank earlier fix layers */
  function style() {
    if (document.getElementById("l7v336-style")) return;
    var st = document.createElement("style");
    st.id = "l7v336-style";
    st.textContent = [
      /* browser defaults must not smuggle blue in (carried, re-asserted
         last so no later-folded layer can quietly undo it) */
      "::selection{background:#c9a45c;color:#171410}",
      "html{accent-color:#8a6d2f;scrollbar-color:#8a6d2f #efe6d4}",
      "html[data-theme='night']{accent-color:#d4aa63;scrollbar-color:#8a6d2f #241c12}",
      "body{-webkit-tap-highlight-color:transparent}",
      ":focus-visible{outline:3px solid #c9a45c!important;outline-offset:2px}",
      "a{color:#8a6d2f}html[data-theme='night'] a{color:#e8c877}",
      /* --- caption compaction: whitespace and leading only --- */
      S + "#hero-photo figcaption{padding:8px 14px 4px!important}",
      S + ".hslide-title{font-size:19.5px!important;line-height:1.14!important;margin:0!important}",
      /* clamp really is 2 lines this time: display + clamp both forced,
         specificity above the layer that set clamp:4 / flow-root.
         Full caption text remains in the record (Open). */
      S + ".hslide-cap{display:-webkit-box!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important;margin-top:4px!important;font-size:14px!important;line-height:1.42!important}",
      S + ".l7-open{margin-top:8px!important;min-height:44px!important}",
      /* trust row: grade pill and date/place share the first line
         (when flexes beside the pill instead of wrapping under it) */
      S + ".hslide-meta{margin-top:6px!important}",
      S + ".l7-trust{display:flex!important;flex-wrap:wrap!important;align-items:flex-start!important;gap:4px 10px!important}",
      S + ".l7-grade{flex:none!important;margin-top:1px!important}",
      S + ".l7-when{flex:1 1 170px!important;min-width:0!important;font-size:13px!important;line-height:1.4!important}",
      /* caution + credit: same words, tighter leading, still fully
         visible and untruncated on every slide */
      S + ".l7-caution{margin-top:3px!important;font-size:12.5px!important;line-height:1.4!important}",
      S + ".l7-creditline{margin-top:3px!important;font-size:12.5px!important;line-height:1.4!important}",
      /* hint: one slim strip, <=52px at 390px, 44px Got-it target kept;
         still under the trust row, never between photo and title */
      S + ".l7-hint{margin-top:7px!important;padding:2px 8px 2px 12px!important;font-size:12.5px!important;line-height:1.35!important;border-radius:10px!important}",
      S + ".l7-gotit{min-height:44px!important;padding:0 12px!important}",
      /* browse row: compact padding so the whole row clears the nav;
         44px targets unchanged, count keeps its "featured" referent */
      S + ".hcar-ui{padding:5px 10px 6px!important;gap:8px!important}",
      S + ".l7-filter-label{margin:0 14px!important;font-size:11.5px!important;line-height:1.4!important}",
      S + ".hcar-filters{padding:4px 10px 10px!important}",
      /* wing chips: fade the hard-cut right edge so the rail reads as
         swipeable (best-apps rail pattern), selected stays unfilled */
      S + ".hcar-filters{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}",
      /* bottom nav: selected tab unmistakable at a glance (gold rule +
         weight + icon in currentColor), warm ground, 49px+ height */
      "html body .bottomnav button{color:#6b5a3e!important;padding:3px 0!important;line-height:1.15!important;font-size:11.5px!important}",
      "html body .bottomnav button .bn-ic{height:17px!important}html body .bottomnav button .bn-ic svg{width:17px!important;height:17px!important}",
      "html body .bottomnav button .bn-ic svg{stroke:currentColor!important;stroke-width:2.2!important;fill:none!important}",
      "html body .bottomnav button[aria-current='page'],html body .bottomnav button.active,html body .bottomnav button[aria-selected='true']{color:#241c12!important;font-weight:800!important;box-shadow:inset 0 3px 0 #c9a45c!important}",
      "html[data-theme='night'] body .bottomnav button{color:#cbbfa5!important}",
      "html[data-theme='night'] body .bottomnav button[aria-current='page'],html[data-theme='night'] body .bottomnav button.active{color:#f0d9a8!important}",
      /* short viewports: hint already hides (v335); also trim stage a
         little rather than letting browse slide under the nav */
      "@media(max-width:640px) and (max-height:740px){" + S + ".hcar-stage{height:min(31dvh,270px)!important}}",
      "@media(prefers-reduced-motion:reduce){" + S + "*{transition:none!important;animation:none!important}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function apply() {
    style();
    /* Search scope for screen readers + tooltip, derived live from the
       existing door text; visible masthead label stays "Search" so the
       brand is never crowded out at 320px. */
    var search = document.getElementById("top-search");
    var door = document.getElementById("hero-search-door");
    if (search && !search.dataset.l7v336) {
      search.dataset.l7v336 = "1";
      var label = searchLabelFromDoor(door && door.textContent);
      search.setAttribute("aria-label", label);
      search.title = label;
    }
    /* Prev/next get plain names if core ever drops them (icon-only
       controls are the first thing a stranger cannot decode). */
    [["hcar-prev", "Previous photograph"],
     ["hcar-next", "Next photograph"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && !el.getAttribute("aria-label"))
        el.setAttribute("aria-label", pair[1]);
    });
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    if (window.requestAnimationFrame) requestAnimationFrame(function () {
      queued = false; apply();
    }); else { queued = false; apply(); }
  }
  function init() {
    apply();
    /* hero subtree only, rAF-debounced — same discipline as v335 lane 7;
       style() is idempotent and apply() writes only when unset, so
       self-mutation cannot loop */
    var hero = document.getElementById("hero-photo");
    if (hero && window.MutationObserver) {
      new MutationObserver(queue).observe(hero,
        { childList: true, subtree: true, characterData: true });
    } else if (window.MutationObserver) {
      var boot = new MutationObserver(function () {
        if (document.getElementById("hero-photo")) { boot.disconnect(); init(); }
      });
      boot.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { boot.disconnect(); }, 8000);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__atlasLane7v336 = { version: "v336-lane7", apply: apply,
    searchLabelFromDoor: searchLabelFromDoor,
    isBlueDominant: isBlueDominant };
})();


/* ==== lane8 v336 folded (v336 integration) ==== */

/* ==== lane8 v336: P0 modal Close bar + sheet bottoms, copy-link dedupe, counts labels ==== */
(function(){
"use strict";
var st=document.createElement("style");st.id="v336-lane8-style";
st.textContent=[
 /* P0-1a: modal/dialog Close gets a solid backing bar; text never runs under it */
 "#v330-dialog .v330-body{padding-top:64px!important}",
 "#v330-dialog .v330-close, #v330-dialog [data-close], dialog .close{position:sticky!important;top:0!important;z-index:5!important;background:var(--bg2,#1d1811)!important;box-shadow:0 1px 0 var(--line,#4a3b26),0 10px 18px rgba(0,0,0,.45)!important}",
 ".v330-head, .dialog-head, .modal-head{position:sticky!important;top:0!important;z-index:5!important;background:var(--bg2,#1d1811)!important;border-bottom:1px solid var(--line,#4a3b26)!important}",
 /* P0-1b: sheets reach the bottom edge; no nav slit, no mid-line clip */
 "@media (max-width:900px){.sheet-panel{bottom:0!important;max-height:100dvh!important;border-radius:18px 18px 0 0!important;padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))!important;scroll-padding-bottom:110px!important}}",
 "body.v336-sheet-open .bottomnav{visibility:hidden!important}",
 /* copy-link dedupe: one exact-view chip per Map/Timeline surface */
 "#view-map .l5y-share, #view-timeline .l5y-share{display:none!important}"
].join("\n");
(document.head||document.documentElement).appendChild(st);
function dedupe(){
  ["view-map","view-timeline"].forEach(function(id){
    var v=document.getElementById(id); if(!v) return;
    v.querySelectorAll("button").forEach(function(b){
      var t=(b.textContent||"").trim();
      if(t==="Copy link to this view"||t==="Copy link to this exact view"){ b.remove(); }
    });
  });
  /* search collection counts are main-collection only: say so where they show */
  document.querySelectorAll("button").forEach(function(b){
    var t=(b.textContent||"").trim();
    if(/^All collections\s*\(2,?038\)$/.test(t) && !b.dataset.v336label){
      b.dataset.v336label="1";
      b.textContent="All collections — main collection (2,038); 94 newly added via Search";
    }
    if(t==="Show 0 records"){ b.disabled=true; b.setAttribute("aria-disabled","true"); }
    else if(b.id==="filters-done" && b.disabled){ b.disabled=false; b.removeAttribute("aria-disabled"); } /* lane8-v338 P0-1: a zero search must not kill every later search */
    if(/^Show 1 more records$/.test(t)){ b.textContent="Show 1 more record"; }
  });
  var anySheet=!!document.querySelector(".sheet:not([hidden]) .sheet-panel, dialog[open]");
  document.body.classList.toggle("v336-sheet-open", anySheet);
}
var pending=false;
function schedule(){ if(pending) return; pending=true;
  setTimeout(function(){ pending=false; try{dedupe();}catch(e){} },120); }
try{ new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","open"]}); }catch(e){}
setInterval(schedule,1500); schedule();
window.__atlasV336Lane8={dedupe:dedupe};
})();


/* ==== lane8 v336 P0 override v2: full-width Close bar + map layers sheet to bottom edge ==== */
(function(){
"use strict";
var st=document.createElement("style");st.id="v336-lane8-style2";
st.textContent=[
 "#v330-dialog .v330-body{padding-top:0!important}",
 "#v330-close{display:block!important;width:100%!important;text-align:right!important;position:sticky!important;top:0!important;z-index:6!important;background:var(--bg2,#f7f0df)!important;border:0!important;border-bottom:1px solid var(--line,#d8c9a8)!important;border-radius:0!important;box-shadow:0 8px 14px rgba(0,0,0,.18)!important;margin:0 0 10px!important;padding:10px 14px!important;min-height:48px!important}",
 "@media (max-width:900px){.map-sheet.open{bottom:0!important;max-height:100dvh!important;z-index:130!important;padding-bottom:calc(28px + env(safe-area-inset-bottom,0px))!important;scroll-padding-bottom:60px!important}}",
 "body.v336-sheet-open .bottomnav{visibility:hidden!important}"
].join("\n");
(document.head||document.documentElement).appendChild(st);
function sync(){
  var open=!!document.querySelector(".sheet:not([hidden]) .sheet-panel, dialog[open], .map-sheet.open");
  document.body.classList.toggle("v336-sheet-open",open);
}
try{new MutationObserver(sync).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","open","class"]});}catch(e){}
setInterval(sync,1200);sync();
})();

/* v337 fold lane5-v337.js */
/* Lane5 v337 (staged, additive): the state v336 links still could not
   express. Map: evidence-class legend filter (grades=, absolute incl.
   grades=none) + last regional jump (region=, reusing the v333 param;
   cleared by a manual pan, Reset, or starting a guided journey, so a
   link never claims a viewport the sharer had already left).
   Timeline: the exact chip is relabelled for what its hash already
   carries (scrub · scale · periods) and the preview count becomes a
   polite live region. Search: the Claims browser gets a state link
   (#/claims?q=&cls=&type=&rec=&contested=on) + copy chip. Learning:
   Today / Fading review / Near me dialogs get copy links and
   #/learn?open=daily|review|near deep links (Near me opens the dialog
   only - location is never requested by a link).
   Base: v336 (lane5-v333..v336 layers in v336-fix.js untouched).
   Boot-safe: idle init, NO fetch at all. Phone-first, palette-only
   (cream/bronze/ink - zero blue), 44px targets, reduced-motion safe.
   Nothing invented: values come from the live DOM or earlier layers'
   exact-hash readers; applied values click/set the app's own existing
   controls only (allowlist = controls that exist). */
(function () {
  "use strict";

  /* ---------- pure helpers (unit-tested in Node, no DOM needed) ---------- */

  /* MAP_CLASS_GROUPS keys in the v336 package (app.js). The retracted
     chip is only built when a located pin carries that class, so an
     absent chip is skipped on apply, never invented. */
  var GRADE_GROUPS = ["established", "strong", "caution", "retracted"];
  /* [data-jump] values in the v336 package index.html */
  var REGIONS = ["nile", "mesopotamia", "mediterranean", "andes",
    "mesoamerica", "eastsouthasia", "origins", "world"];
  var LEARN_OPEN = { daily: "daily", review: "review", near: "nearMe" };
  var LEARN_TITLES = { "Today in Deep Time": "daily",
    "Fading discoveries": "review", "Ancient places near me": "near" };

  function parseParams(hash) {
    var m = String(hash || "").match(/^#\/([a-z]+)(?:\?(.*))?$/);
    if (!m) return null;
    var params = {};
    if (m[2]) m[2].split("&").forEach(function (pair) {
      var i = pair.indexOf("=");
      if (i > 0) {
        try { params[decodeURIComponent(pair.slice(0, i))] =
                decodeURIComponent(pair.slice(i + 1).replace(/\+/g, " ")); }
        catch (e) { /* malformed escape: ignore that pair, never throw */ }
      }
    });
    return { name: m[1], params: params };
  }

  function sanitizeList(csv, allow) {
    var seen = {}, out = [];
    String(csv || "").split(",").forEach(function (x) {
      x = x.trim();
      if (x && allow.indexOf(x) >= 0 && !seen[x]) { seen[x] = true; out.push(x); }
    });
    return out;
  }

  function region(v) { return REGIONS.indexOf(v) >= 0 ? v : null; }

  /* grades=established,caution -> desired pressed state per group.
     Absolute, not toggle-relative: grades=none turns every group off,
     so a link reproduces the sharer's pin filter on any device. */
  function desiredGrades(csv) {
    var on = sanitizeList(csv, GRADE_GROUPS), out = {};
    GRADE_GROUPS.forEach(function (k) { out[k] = on.indexOf(k) >= 0; });
    return out;
  }

  /* Extra map state from live pressed flags + tracked region. grades
     is always present ("none" when all off) so the link is absolute;
     region only when the sharer is still on that jump. */
  function mapExtra(state) {
    state = state || {};
    var on = GRADE_GROUPS.filter(function (k) { return !!state[k]; });
    return {
      grades: on.length ? on.join(",") : "none",
      region: region(state.region)
    };
  }

  function unionHash(baseHash, extra) {
    var r = parseParams(baseHash);
    if (!r) return baseHash;
    var params = r.params;
    Object.keys(extra || {}).forEach(function (k) {
      if (extra[k] == null || extra[k] === "") delete params[k];
      else params[k] = String(extra[k]);
    });
    var parts = Object.keys(params).map(function (k) {
      return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]);
    });
    return "#/" + r.name + (parts.length ? "?" + parts.join("&") : "");
  }

  function cleanText(v, cap) {
    var s = String(v == null ? "" : v).trim();
    return s ? s.slice(0, cap || 120) : null;
  }

  /* Claims-browser state. Contested is a preset that clears the class
     select in the app, so a contested link omits cls rather than
     carrying two states the app itself cannot hold at once. Select
     values are validated against live options on apply, not guessed
     here. */
  function claimsHash(state) {
    state = state || {};
    var contested = !!state.contested;
    return unionHash("#/claims", {
      q: cleanText(state.q, 120),
      cls: contested ? null : cleanText(state.cls, 60),
      type: cleanText(state.type, 60),
      rec: cleanText(state.rec, 120),
      contested: contested ? "on" : null
    });
  }

  function learnHash(open) {
    return LEARN_OPEN[open] ? "#/learn?open=" + open : null;
  }

  var api = { GRADE_GROUPS: GRADE_GROUPS, REGIONS: REGIONS,
    LEARN_OPEN: LEARN_OPEN, LEARN_TITLES: LEARN_TITLES,
    parseParams: parseParams, sanitizeList: sanitizeList,
    region: region, desiredGrades: desiredGrades, mapExtra: mapExtra,
    unionHash: unionHash, claimsHash: claimsHash, learnHash: learnHash };
  if (typeof window !== "undefined") window.__atlasLane5v337 = api;
  if (typeof document === "undefined") return; /* Node harness stops here */

  /* ---------- DOM layer ---------- */

  /* Capture boot hash at eval: the router may rewrite unfamiliar
     param hashes before idle init (v335/v336 probe-verified). */
  var bootRoute = parseParams(
    typeof location !== "undefined" ? location.hash : "");
  var statusEl = null;
  var lastRegion = null; /* last regional jump the user is still on */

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
  function go(view) {
    var b = document.querySelector('[data-bnav="' + view + '"]') ||
            document.querySelector('[data-nav="' + view + '"]') ||
            document.querySelector('[data-more="' + view + '"]');
    if (b) { b.click(); return true; }
    return false;
  }
  function retry(fn, tries) {
    tries = tries || 0;
    /* 30 x 350ms: a cold-load deep link can land before the app has
       bound its controls (v336 probe-verified); bounded, then give up */
    if (fn() || tries >= 30) return;
    setTimeout(function () { retry(fn, tries + 1); }, 350);
  }
  function setHash(h) {
    try { history.pushState(null, "", h); } catch (e) { location.hash = h; }
  }
  function pressed(el) { return !!el && el.getAttribute("aria-pressed") === "true"; }
  function setPressed(el, want) {
    if (el && pressed(el) !== !!want) { el.click(); return true; }
    return false;
  }
  function copyText(text, btn, doneLabel) {
    function fallback() { btn.textContent = text; announce(text); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = doneLabel; announce(doneLabel);
        setTimeout(function () { btn.textContent = btn.dataset.label; }, 2500);
      }, fallback);
    else fallback();
  }
  function chip(label) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "l5x-chip";
    b.dataset.label = label; b.textContent = label;
    b.style.cssText = "min-height:44px;padding:8px 14px;border-radius:999px;" +
      "cursor:pointer;border:1px solid #8a6d3f;background:#fff8ea;" +
      "color:#241c12;font:inherit;font-weight:700";
    return b;
  }
  function copyHash(hash, btn) {
    setHash(hash);
    copyText(location.origin + location.pathname + hash, btn, "Link copied");
  }

  /* ----- region tracking: honest viewport state, cleared on pan ----- */

  function trackRegion() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      var jump = t.closest && t.closest("[data-jump]");
      if (jump) { lastRegion = region(jump.getAttribute("data-jump")); return; }
      /* Reset and guided journeys leave the jumped viewport; the
         v333 layer already lets journey win over region on apply */
      if (t.closest && (t.closest("#mz-reset") ||
          t.closest("[data-journey]"))) lastRegion = null;
    }, true);
    /* a manual drag pan means the jump no longer describes the view */
    var down = null;
    document.addEventListener("pointerdown", function (e) {
      down = (e.target.closest && e.target.closest("#map-stage"))
        ? { x: e.clientX, y: e.clientY } : null;
    }, true);
    document.addEventListener("pointermove", function (e) {
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12) {
        lastRegion = null; down = null;
      }
    }, true);
    document.addEventListener("pointerup", function () { down = null; }, true);
  }

  /* ----- live extra-state readers ----- */

  function liveMapExtra() {
    var state = { region: lastRegion };
    GRADE_GROUPS.forEach(function (k) {
      state[k] = pressed(document.querySelector(
        '[data-class-group="' + k + '"]'));
    });
    return mapExtra(state);
  }
  function unionMapHash() {
    var v336 = window.__atlasLane5v336;
    var v335 = window.__atlasLane5v335;
    var base = v336 && v336.unionMapHash ? v336.unionMapHash()
      : v335 && v335.exactMapHash ? v335.exactMapHash() : "#/map";
    return unionHash(base, liveMapExtra());
  }
  function liveClaimsHash() {
    function val(id) {
      var el = document.getElementById(id);
      return el ? el.value : "";
    }
    return claimsHash({
      q: val("cb-q"), cls: val("cb-class"), type: val("cb-type"),
      rec: val("cb-record"),
      contested: pressed(document.getElementById("cb-contested"))
    });
  }
  api.unionMapHash = unionMapHash;
  api.liveClaimsHash = liveClaimsHash;
  api.lastRegion = function () { return lastRegion; };

  /* ----- applying links: click/set the app's own controls only ----- */

  function applyMap(p) {
    go("map");
    retry(function () {
      var view = document.getElementById("view-map");
      if (!view || view.hidden) { go("map"); return false; }
      if (p.grades != null) {
        var want = desiredGrades(p.grades);
        GRADE_GROUPS.forEach(function (k) {
          /* absent chip (retracted with no located pin) is skipped */
          setPressed(document.querySelector(
            '[data-class-group="' + k + '"]'), want[k]);
        });
      }
      var r = region(p.region);
      /* fly once: our own click is tracked, so the re-assert below
         sees lastRegion === r and does not re-fly the map */
      if (r && !p.journey && lastRegion !== r) {
        var btn = document.querySelector('[data-jump="' + r + '"]');
        if (btn) btn.click();
      }
      return true;
    });
  }

  function setSelect(id, value) {
    var sel = document.getElementById(id);
    if (!sel || !value) return true;
    var exists = Array.prototype.some.call(sel.options, function (o) {
      return o.value === value;
    });
    if (!exists) return false; /* options may still be populating */
    if (sel.value !== value) {
      sel.value = value;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }
    return true;
  }

  function applyClaims(p) {
    retry(function () {
      var view = document.getElementById("view-claims");
      var q = document.getElementById("cb-q");
      if (!view || !q) return false;
      if (view.hidden) {
        /* the router does not show Claims from a hash (probe-verified
           v337 staging); its real door is the explore stat button */
        var door = document.querySelector('[data-stat="claims"]');
        if (door) door.click();
        return false;
      }
      if (p.q != null && q.value !== p.q) {
        q.value = p.q;
        q.dispatchEvent(new Event("input", { bubbles: true }));
      }
      /* class change resets contested in the app, so contested is
         applied last; a contested link carries no cls (claimsHash) */
      var ready = setSelect("cb-type", p.type) &
                  setSelect("cb-record", p.rec) &
                  setSelect("cb-class", p.cls);
      if (!ready) return false;
      if (p.contested === "on" || p.contested === "off")
        setPressed(document.getElementById("cb-contested"),
          p.contested === "on");
      return true;
    });
  }

  function applyLearn(p) {
    var fn = LEARN_OPEN[p.open];
    if (!fn) return;
    retry(function () {
      var b = window.__atlasBest326;
      if (!b || !b[fn]) return false;
      var dlg = document.getElementById("b326-dlg");
      var title = document.getElementById("b326-title");
      /* already open on the right dialog: never re-open/reset it
         (re-opening review would skip the card being rated) */
      if (dlg && !dlg.hidden && title &&
          LEARN_TITLES[title.textContent] === p.open) return true;
      b[fn](); /* nearMe only opens the dialog; it never locates */
      return true;
    });
  }

  function applyHash() {
    var r = parseParams(location.hash);
    if (!r) return;
    var p = r.params;
    /* Router settle resets state (v335 finding): idempotent applies,
       re-asserted once. A user change inside that window may be
       overridden once - same documented trade-off as v333-v336. */
    if (r.name === "map" && (p.grades != null || p.region)) {
      applyMap(p);
      setTimeout(function () { applyMap(p); }, 1600);
    } else if (r.name === "claims" &&
        (p.q != null || p.cls || p.type || p.rec || p.contested)) {
      applyClaims(p);
      /* the Claims browser binds lazily and its init clears the
         inputs (probe-verified v337 staging), so re-assert twice -
         but only while the user is still on Claims, never yank back */
      [1600, 3200].forEach(function (ms) {
        setTimeout(function () {
          var now = parseParams(location.hash);
          var view = document.getElementById("view-claims");
          if ((now && now.name === "claims") || (view && !view.hidden))
            applyClaims(p);
        }, ms);
      });
    } else if (r.name === "learn" && p.open) {
      applyLearn(p);
    }
  }
  api.applyHash = applyHash;

  /* ----- chips: replace in place / add where none existed ----- */

  /* Clone drops the old handler; keeping the v335 class means its
     interval never re-adds a second chip. One chip, fullest hash. */
  function unioniseMapChip() {
    var strip = document.getElementById("lane5-map-coverage");
    var old = strip && strip.querySelector(".l5z-exact");
    if (!old || old.dataset.l5xUnion) return;
    var btn = old.cloneNode(false);
    btn.dataset.l5xUnion = "1";
    btn.dataset.label = "Copy exact map view (era · layers · grades · stop)";
    btn.textContent = btn.dataset.label;
    btn.addEventListener("click", function () { copyHash(unionMapHash(), btn); });
    old.replaceWith(btn);
  }

  function unioniseTimelineChip() {
    var strip = document.getElementById("lane5-timeline-coverage");
    var old = strip && strip.querySelector(".l5z-exact");
    if (old && !old.dataset.l5xUnion) {
      var btn = old.cloneNode(false);
      btn.dataset.l5xUnion = "1";
      /* the v335 hash already carries year/scrub/scale/periods; the
         old label named only the scrub */
      btn.dataset.label = "Copy exact timeline view (scrub · scale · periods)";
      btn.textContent = btn.dataset.label;
      btn.addEventListener("click", function () {
        var v335 = window.__atlasLane5v335;
        var hash = v335 && v335.exactTimelineHash
          ? v335.exactTimelineHash() : "#/timeline";
        copyHash(hash, btn);
      });
      old.replaceWith(btn);
    }
    /* scrubbing updates the preview count silently today; make it a
       polite live region so the moment is announced, not just seen */
    var count = document.getElementById("tl-preview-count");
    if (count && !count.hasAttribute("aria-live")) {
      count.setAttribute("aria-live", "polite");
      count.setAttribute("aria-atomic", "true");
    }
  }

  function claimsShareChip() {
    var view = document.getElementById("view-claims");
    if (!view || document.getElementById("l5x-claims-share")) return;
    var anchor = document.getElementById("cb-count");
    if (!anchor) return;
    var btn = chip("Copy link to this claims view");
    btn.id = "l5x-claims-share";
    btn.addEventListener("click", function () {
      copyHash(liveClaimsHash(), btn);
    });
    anchor.insertAdjacentElement("afterend", btn);
  }

  function learnShareChip() {
    var title = document.getElementById("b326-title");
    var body = document.getElementById("b326-body");
    var dlg = document.getElementById("b326-dlg");
    if (!title || !body || !dlg || dlg.hidden) return;
    var open = LEARN_TITLES[title.textContent];
    if (!open) return; /* journeys/meanwhile already have their links */
    var old = document.getElementById("l5x-learn-share");
    if (old && old.dataset.open === open) return;
    if (old) old.remove(); /* dialog body re-renders per open */
    var label = open === "daily" ? "Copy link to today's discovery"
      : open === "review" ? "Copy link to Fading review"
      : "Copy link to Near me (location stays on their device)";
    var btn = chip(label);
    btn.id = "l5x-learn-share";
    btn.dataset.open = open;
    btn.addEventListener("click", function () {
      var hash = learnHash(open);
      if (hash) copyHash(hash, btn);
    });
    body.insertBefore(btn, body.firstChild);
  }

  /* ----- wiring ----- */

  function scan() {
    unioniseMapChip(); unioniseTimelineChip();
    claimsShareChip(); learnShareChip();
  }
  function init() {
    trackRegion();
    applyHash();
    if (bootRoute && bootRoute.name === "claims") {
      var bp = bootRoute.params;
      setTimeout(function () { applyClaims(bp); }, 900);
    }
    if (bootRoute && bootRoute.name === "learn" && bootRoute.params.open)
      applyLearn(bootRoute.params);
    scan();
    var n = 0, iv = setInterval(function () {
      scan();
      if (++n > 40) clearInterval(iv); /* dialogs re-render: scan longer */
    }, 1500);
    /* dialog opens after the interval ends still get their chips */
    document.addEventListener("click", function () {
      setTimeout(scan, 600); setTimeout(scan, 1600);
    }, true);
  }

  /* Register at script eval, NOT idle init (fold order: after the v336
     section), so claims/learn params are read before the router
     rewrites the hash. Same load-bearing order as v335/v336. */
  window.addEventListener("hashchange", applyHash);
  if (window.requestIdleCallback) requestIdleCallback(init, { timeout: 3000 });
  else setTimeout(init, 1200);
})();

/* v337 fold lane7-v337.js */
/* Atlas v337 lane 7 — design / first-use / no-blue / best-apps hierarchy.
   Base: v336 (v4.81.0-v336, 2,133 records, 495 files; no-blue gate PASS).
   STAGED PATCH — fold into assets/v338-fix.js AFTER the v336 layer.
   Additive only: fetches nothing, changes no data/counts/grades/credits/
   licences, truncates no title or attribution, recolours no photograph
   (sky in a photograph is content, not UI). Warm palette only — zero
   blue, including blue-black and browser-default colours. Adds no file.

   Faults this fixes (measured on integrated v336, probe-geometry.mjs,
   evidence/base-v336; probe != Jake's phone):
   P0 carousel dies after ONE Next: the v335 lane-7 split moved
      #hslide-lic INSIDE #hslide-credit, which core rewrites with
      textContent on every slide — the licence node is destroyed, core
      throws setting innerHTML on null (app.js renderCaption), count and
      wing freeze at 001/CIVILISATION and `animating` never clears, so
      every later Next/Prev/swipe queues forever. Fix: licence node
      lives as a sibling of #hslide-credit (its original core position),
      visually joined to the credit line inline; recreated if already
      destroyed. Recommend core also null-guards renderCaption writes.
   P0 browse row clipped by bottom nav at 390x844 (browse y753-809 vs
      nav y795-844; wing label + chips behind nav): figcaption
      min-height:400px reserves ~71px of dead space under the hint.
      Fix: min-height capped by a viewport budget + whitespace trims,
      so browse + wing label + first chip sit above the nav.
   P1 Explore/Map bottom-nav icons are blank: their <svg> contains the
      text "Home"/"Map & Time" instead of paths (font-size:0 hides it).
      Fix: inject compass / folded-map paths, observe nav re-renders.
   P1 320px masthead: brand words (right edge 180) overlap Search.
   P1 landscape 844x390: photo full-width, caption/Open below the fold.
      Fix: two-column hero (photo left, caption right).
   P1 long titles push browse under the nav: title size steps down by
      length (full title kept, never truncated); grade pill gains a
      plain-English explanation (title + aria). */
(function () {
  "use strict";

  /* ---- pure helpers (unit-tested in Node; see lane7.test.js) ---- */
  function searchLabelFromDoor(text) {
    var m = String(text || "").match(/Search\s+([\d,]+)\s+records/i);
    return m ? "Search " + m[1] + " records" : "Search records";
  }
  function isBlueDominant(r, g, b) { return b > r + 3 && b >= g; }
  /* Long titles step down a size instead of pushing controls off-screen;
     core clamps titles to 2 lines — this layer unclamps, full title stays. Thresholds from measured 390px wraps:
     ~56 chars ~2 lines at 19px, 84+ needs the smaller step. */
  function titleSizeClass(text) {
    var n = String(text || "").trim().length;
    if (n > 84) return "l7-title-xlong";
    if (n > 56) return "l7-title-long";
    return "";
  }
  /* Plain-English grade meanings; wording caps at what the grade claims
     (never upgrades certainty). Unknown grade = generic, still honest. */
  var GRADE_HINT = {
    "Established": "Established: settled by primary evidence",
    "Strongly supported": "Strongly supported: strong primary evidence, not fully settled",
    "Provisional": "Provisional: best current reading, may change with new evidence",
    "Disputed": "Disputed: specialists disagree; the record shows both sides",
    "Hypothesis": "Hypothesis: a proposed explanation, not yet established",
    "Unknown": "Unknown: not enough evidence to grade this yet",
    "Retracted": "Retracted: formerly claimed, now withdrawn",
    "Superseded": "Superseded: replaced by a newer, better-supported account"
  };
  function gradeHint(grade) {
    return GRADE_HINT[String(grade || "").trim()] ||
      "Record grade: how firmly the evidence supports this record";
  }
  /* Nav icon repair: an <svg> with no drawing elements renders blank. */
  function needsIconRepair(svgInner) {
    return !/<(path|circle|rect|line|polyline|polygon|ellipse)\b/i
      .test(String(svgInner || ""));
  }
  var ICONS = {
    "Explore": '<circle cx="12" cy="12" r="9"></circle>' +
      '<polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5"></polygon>',
    "Map": '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"></path>' +
      '<path d="M9 4v14M15 6v14"></path>',
    "Home": '<circle cx="12" cy="12" r="9"></circle>' +
      '<polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5"></polygon>',
    "Map & Time": '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"></path>' +
      '<path d="M9 4v14M15 6v14"></path>'
  };
  function iconForLabel(label) {
    return ICONS[String(label || "").trim()] || null;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { searchLabelFromDoor: searchLabelFromDoor,
      isBlueDominant: isBlueDominant, titleSizeClass: titleSizeClass,
      gradeHint: gradeHint, needsIconRepair: needsIconRepair,
      iconForLabel: iconForLabel };
  }
  if (typeof document === "undefined") return;

  var S = "html body #image-first-home "; /* outrank earlier fix layers */
  function style() {
    if (document.getElementById("l7v337-style")) return;
    var st = document.createElement("style");
    st.id = "l7v337-style";
    st.textContent = [
      /* browser defaults must not smuggle blue in (re-asserted last) */
      "::selection{background:#c9a45c;color:#171410}",
      "html{accent-color:#8a6d2f;scrollbar-color:#8a6d2f #efe6d4}",
      "html[data-theme='night']{accent-color:#d4aa63;scrollbar-color:#8a6d2f #241c12}",
      "body{-webkit-tap-highlight-color:transparent}",
      ":focus-visible{outline:3px solid #c9a45c!important;outline-offset:2px}",
      "a{color:#8a6d2f}html[data-theme='night'] a{color:#e8c877}",
      /* --- caption budget: dead min-height capped by viewport --- */
      /* 100dvh-526px leaves room for header+stage+browse+label+chips+nav
         at phone heights; 330px cap keeps slide-to-slide stability on
         tall phones without reserving space the first screen needs. */
      "@media(max-width:640px){" + S + "#hero-photo figcaption{min-height:max(0px,min(330px,calc(100dvh - 526px)))!important}}",
      S + "#hero-photo figcaption{padding:6px 14px 2px!important}",
      S + ".hslide-title{display:block!important;-webkit-line-clamp:none!important;overflow:visible!important;font-size:19px!important;line-height:1.13!important}",
      S + ".hslide-title.l7-title-long{font-size:17.5px!important;line-height:1.14!important}",
      S + ".hslide-title.l7-title-xlong{font-size:16px!important;line-height:1.16!important}",
      S + ".hslide-cap{margin-top:3px!important}",
      S + ".l7-open{margin-top:7px!important}",
      /* --- licence node as sibling, credit line joined by flex --- */
      /* #hslide-credit is display:contents so trust/caution/creditline
         flow inside .hslide-meta alongside #hslide-lic; core
         wiping #hslide-credit can then never destroy the licence. */
      S + ".hslide-meta{display:block!important;margin-top:5px!important;font-size:12.5px!important;line-height:1.38!important}",
      S + "#hslide-credit{display:contents!important}",
      S + ".l7-caution{margin-top:3px!important;margin-bottom:3px!important;line-height:1.38!important}",
      S + ".l7-creditline{display:inline!important;line-height:1.38!important}",
      S + "#hslide-lic{display:inline!important;line-height:1.38!important}",
      S + "#hslide-lic .lic," + S + "#hslide-lic span{display:inline!important}",
      S + ".l7-hint{margin-top:6px!important}",
      /* browse + chips: compact padding, 44px targets unchanged */
      S + ".hcar-ui{margin-top:4px!important;padding:3px 10px!important}",
      S + ".hcar-filters{padding:3px 10px 7px!important}",
      /* bottom nav icons a touch larger (repaired paths, warm stroke) */
      "html body .bottomnav button .bn-ic{height:19px!important}html body .bottomnav button .bn-ic svg{width:19px!important;height:19px!important}",
      /* 320px masthead: brand words must never overlap Search */
      "@media(max-width:360px){html body .brand-mark{width:26px!important;height:26px!important}" +
        "html body .brand-words,html body .brand-line1,html body .brand-line2{font-size:9.5px!important;letter-spacing:.04em!important}" +
        "html body #top-search,html body #textmode-toggle{padding:0 8px!important;font-size:12.5px!important}}",
      /* short phones: trim stage a little so trust/credit clear the nav */
      "@media(max-width:640px) and (max-height:620px){" + S + ".hcar-stage{height:min(27dvh,240px)!important}}",
      /* landscape phones: photo left, caption right, browse full width
         (best-apps landscape pattern; nothing below the fold that a
         stranger needs: title, caption, Open, grade, credit) */
      "@media(min-width:641px) and (max-height:500px){" +
        S + "#hero-photo{display:grid!important;grid-template-columns:minmax(0,55fr) minmax(0,45fr)!important;column-gap:0!important;align-items:start!important;align-content:start!important}" +
        S + ".hcar-stage{grid-column:1!important;grid-row:1!important;height:min(64dvh,280px)!important}" +
        S + "#hero-photo figcaption{grid-column:2!important;grid-row:1!important;align-self:start!important}" +
        S + ".hcar-ui{grid-column:1/-1!important;grid-row:2!important}" +
        S + ".l7-filter-label{grid-column:1/-1!important;grid-row:3!important}" +
        S + ".hcar-filters{grid-column:1/-1!important;grid-row:4!important}" +
        S + ".ifh-count{grid-column:1/-1!important;grid-row:5!important}}",
      "@media(prefers-reduced-motion:reduce){" + S + "*{transition:none!important;animation:none!important}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  /* P0: licence node must survive core's per-slide textContent wipe of
     #hslide-credit — keep it a direct child of .hslide-meta (after the
     credit), recreating it if an earlier layer/core already lost it.
     Its content is preserved when moved; core refills it each slide. */
  function ensureLicenceNode() {
    var meta = document.querySelector("#image-first-home .hslide-meta");
    if (!meta) return;
    var lic = document.getElementById("hslide-lic");
    if (!lic) {
      lic = document.createElement("span");
      lic.id = "hslide-lic";
    }
    if (lic.parentNode !== meta) meta.appendChild(lic);
  }

  function repairNavIcons() {
    var nav = document.querySelector(".bottomnav");
    if (!nav) return;
    nav.querySelectorAll("button").forEach(function (btn) {
      var svg = btn.querySelector(".bn-ic svg, svg");
      if (!svg || !needsIconRepair(svg.innerHTML)) return;
      /* v340 laneA: textContent can be polluted ("HomeExplore"); key by data-bnav */
      var byKey = { explore: "Explore", map: "Map" };
      var label = byKey[btn.getAttribute("data-bnav")] ||
        (btn.textContent || "").trim();
      var paths = iconForLabel(label);
      if (!paths) return;
      svg.innerHTML = paths;
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.8");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
    });
  }

  function apply() {
    style();
    ensureLicenceNode();
    repairNavIcons();
    /* title size step by length (full title kept) */
    var title = document.querySelector("#image-first-home .hslide-title");
    if (title) {
      var cls = titleSizeClass(title.textContent);
      title.classList.toggle("l7-title-long", cls === "l7-title-long");
      title.classList.toggle("l7-title-xlong", cls === "l7-title-xlong");
    }
    /* grade pill: plain-English explanation, certainty never upgraded */
    var grade = document.querySelector("#image-first-home .l7-grade");
    if (grade) {
      var hint = gradeHint(grade.textContent);
      if (grade.title !== hint) grade.title = hint;
      var aria = hint;
      if (grade.getAttribute("aria-label") !== aria)
        grade.setAttribute("aria-label", aria);
    }
    /* Search scope + prev/next names (re-asserted if core drops them) */
    var search = document.getElementById("top-search");
    if (search && !search.getAttribute("aria-label")) {
      var door = document.getElementById("hero-search-door");
      var label = searchLabelFromDoor(door && door.textContent);
      search.setAttribute("aria-label", label);
      search.title = label;
    }
    [["hcar-prev", "Previous photograph"],
     ["hcar-next", "Next photograph"]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el && !el.getAttribute("aria-label"))
        el.setAttribute("aria-label", pair[1]);
    });
    /* Once a stranger browses, the hint has done its job: dismiss it
       (same key as v335) so long slides keep browse above the nav
       instead of the hint taxing every first-visit slide. */
    ["hcar-prev", "hcar-next", "hcar-shuffle"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && !el.dataset.l7v337hint) {
        el.dataset.l7v337hint = "1";
        el.addEventListener("click", function () {
          try { localStorage.setItem("atlas-lane7-hint-done", "1"); }
          catch (e) {}
          var h = document.querySelector("#image-first-home .l7-hint");
          if (h) h.remove();
        });
      }
    });
  }

  var queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    if (window.requestAnimationFrame) requestAnimationFrame(function () {
      queued = false; apply();
    }); else { queued = false; apply(); }
  }
  function init() {
    apply();
    /* hero + bottomnav only, rAF-debounced; apply() writes only when
       state is wrong, so self-mutation cannot loop */
    if (!window.MutationObserver) return;
    var hero = document.getElementById("hero-photo");
    if (hero) {
      new MutationObserver(queue).observe(hero,
        { childList: true, subtree: true, characterData: true });
    } else {
      var boot = new MutationObserver(function () {
        if (document.getElementById("hero-photo")) {
          boot.disconnect(); init();
        }
      });
      boot.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { boot.disconnect(); }, 8000);
    }
    var nav = document.querySelector(".bottomnav");
    if (nav) {
      new MutationObserver(queue).observe(nav,
        { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__atlasLane7v337 = { version: "v337-lane7", apply: apply,
    searchLabelFromDoor: searchLabelFromDoor,
    isBlueDominant: isBlueDominant, titleSizeClass: titleSizeClass,
    gradeHint: gradeHint, needsIconRepair: needsIconRepair,
    iconForLabel: iconForLabel };
})();

/* v337 bundled photo packs (36 exact lawful images, 4 files) */
(function(){var cache={};function resolve(im){var spec=im.getAttribute("data-pack");if(!spec||im.dataset.packDone)return;im.dataset.packDone="1";var a=spec.split(":");if(!cache[a[1]])cache[a[1]]=fetch("assets/v338-photos-"+a[1]+".pack").then(function(r){return r.arrayBuffer()});cache[a[1]].then(function(buf){im.src=URL.createObjectURL(new Blob([buf.slice(+a[2],+a[2]+ +a[3])],{type:"image/webp"}))}).catch(function(){});}
function scan(){document.querySelectorAll("img[data-pack]").forEach(resolve);}
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});scan();})();

/* ===== lane8-v338 phone P0 patch (staged; existing file only) =====
   P0-1 search replace-not-merge, P0-2 first-tap Open, P0-3 modal edges,
   P0-4 320px browse row + landscape nav, P0-5 dialog notes/relationships. */
(function(){
 var css=[
  /* P0-3: dialog reaches bottom edge on phones; Close bar spans full width
     (body padding is 18px: dialog x12 w367, close was x30 w331 at 390px) */
  "@media(max-width:640px){#v330-dialog{top:auto!important;bottom:0!important;margin-bottom:0!important;max-height:94dvh!important;border-radius:18px 18px 0 0!important}",
  "#v330-close{width:calc(100% + 36px)!important;margin:0 -18px 10px!important}",
  "#v330-dialog a{min-height:44px;display:inline-flex;align-items:center}}",
  /* P0-4a: 320px home — browse row must clear the bottom nav */
  "@media(max-width:360px){.l7-hint{display:none!important}",
  ".hslide-title{font-size:19px!important}.hslide-cap{font-size:14px!important}",
  ".hslide-slot img,.hslide-open img{max-height:168px!important;object-fit:cover!important}",
  ".hcar-ui{position:fixed!important;left:8px;right:8px;bottom:56px;z-index:55;background:var(--bg,#f7f0df);border:1px solid var(--line,#d8c9a8);border-radius:12px;padding:4px 6px}",
  ".hcar-progress{min-width:0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}",
  /* P0-4b: landscape phones keep main navigation (was display:none) */
  "@media(orientation:landscape) and (max-height:500px){.bottomnav{display:flex!important;position:fixed!important;left:0;right:0;bottom:0;height:48px;z-index:60}",
  "body{padding-bottom:52px!important}}",
  /* P0-1: recent-search chips are history, not active filters — label them */
  ".l8-recent-label{font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.75;margin:8px 0 2px}"
 ].join("\n");
 var st=document.createElement("style");st.textContent=css;
 (document.head||document.documentElement).appendChild(st);

 function fixSearch(){
  /* clamp negative remaining; hide the stale pagination button */
  var cm=document.getElementById("cards-more");
  if(cm){var m=(cm.textContent||"").match(/\((-?\d+) remaining\)/);
   if(m&&+m[1]<=0){cm.hidden=true;cm.disabled=true;cm.textContent="Show 20 more records";}}
  /* label the recent chips row once */
  var chip=document.querySelector(".l5y-chip");
  if(chip&&!document.querySelector(".l8-recent-label")){
   var row=chip.parentElement;
   if(row&&row.parentElement){var lab=document.createElement("p");
    lab.className="l8-recent-label";lab.textContent="Recent searches";
    row.parentElement.insertBefore(lab,row);}}
 }
 /* P0-1 landing: Show must land on the results, not 19,558px down the page */
 document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("#filters-done");
  if(!b||b.disabled)return;
  [900,1500,2200,3000].forEach(function(ms){setTimeout(function(){
   var t=document.getElementById("count-line")||document.querySelector(".card");
   if(!t)return;var y=t.getBoundingClientRect().top;
   if(y<56||y>innerHeight-120){window.scrollTo({top:window.scrollY+y-64,behavior:"instant"});}
  },ms);});
 },true);
 /* P0-2: first tap on Open is eaten by the record gate with no feedback;
    show busy state and retry once if nothing opened */
 document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("#hslide-capbtn");
  if(!b||b.dataset.l8retry)return;
  b.dataset.l8retry="1";b.setAttribute("aria-busy","true");
  /* Verified cold behaviour: the record opens, then auto-closes ~1.5s
     later (hash cleared) when the staged-library gate resolves; a second
     tap is stable. Watch for that close and reopen once via the hash.
     Proper fix belongs in app.js openRecord's gate/token path. */
  var slot=document.querySelector('.hslide-slot[aria-hidden="false"] [data-hopen],.hslide-slot[data-slot="0"] [data-hopen]');
  var rid=slot&&slot.getAttribute("data-hopen");
  var seenOpen=false,checks=0;
  var iv=setInterval(function(){
   var detail=document.getElementById("view-detail");
   var open=(detail&&!detail.hidden)||!!document.querySelector("dialog[open]");
   if(open)seenOpen=true;
   if(seenOpen&&!open&&rid)location.hash="#/record/"+rid;
   if(open&&checks>14){clearInterval(iv);b.removeAttribute("aria-busy");delete b.dataset.l8retry;return;}
   if(++checks>30){clearInterval(iv);b.removeAttribute("aria-busy");delete b.dataset.l8retry;
    if(!seenOpen&&rid)location.hash="#/record/"+rid;}
  },400);
 },true);
 /* P0-5: strip internal staging notes from the record dialog;
    make relationship slugs tappable (close dialog first, then navigate) */
 function fixDialog(){
  var d=document.getElementById("v330-dialog");
  if(!d||!d.open)return;
  d.querySelectorAll(".v330-body > p").forEach(function(p){
   if(p.dataset.l8done)return;p.dataset.l8done="1";
   var t=p.textContent||"";
   if(/verify at ingest|Do not stage|Search aliases:/.test(t)){
    p.textContent=t.replace(/\s*-\s*single source, verify at ingest\.?/i,".")
     .replace(/\s*Search aliases:[^.]*\.?/i,"")
     .replace(/\s*Do not stage[^.]*\.?/i,"").trim();
   }
   if(/^Relationships/.test(t)&&!p.querySelector("button")){
    p.innerHTML=p.innerHTML.replace(/→\s*([a-z0-9][a-z0-9-]*)/g,
     '→ <button type="button" data-l8-rel="$1" style="min-height:44px;font:inherit;text-decoration:underline;background:none;border:0;padding:4px 2px;cursor:pointer">$1</button>');
   }
  });
 }
 document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-l8-rel]");
  if(!b)return;
  var d=document.getElementById("v330-dialog");
  if(d&&d.open)d.close();
  var id=b.getAttribute("data-l8-rel");
  setTimeout(function(){location.hash="#/record/"+id;},400);
 },true);
 setInterval(function(){if(document.hidden)return;fixSearch();fixDialog();},700);
 fixSearch();
})();

/* v338 fold lane5 */
/* Lane5 v338 (staged, additive): exact links for the last two browse
   surfaces that had none (v337 owed item). Plate Room:
   #/photos?q=&wing=&kind=&tier=&page= (page 1-based, as labelled).
   Sources library: #/sources?q=&tier=&lic=&shown= (shown = rows
   expanded, only carried when past the first screenful). Copy chips
   in both views read the live DOM, so counts/state are computed,
   never hardcoded. A link with any parameter is absolute (unspecified
   = the view's own default); a plain #/photos or #/sources only opens
   the view and never resets state the user already set.
   Base: v337 (lane5-v333..v337 layers in v337-fix.js untouched).
   Boot-safe: idle init, NO fetch at all, no motion added. Phone-first,
   palette-only (cream/bronze/ink - zero blue), 44px targets.
   Nothing invented: applied values click/set the app's own existing
   controls only (allowlist = controls that exist in the v337 package;
   select values validated against live options on apply). */
(function () {
  "use strict";

  /* ---------- pure helpers (unit-tested in Node, no DOM needed) ---------- */

  /* Plate Room pill values in the v337 package (app.js: HERO_WINGS,
     PG_KINDS, PG_TIERS). "all" is each group's own default. */
  var PG_WINGS = ["all", "civilisation", "discovery", "humans",
    "technology", "texts", "unresolved"];
  var PG_KINDS = ["all", "photo", "plan", "cast", "hero"];
  var PG_TIERS = ["all", "pd", "by", "bysa"];
  var PAGE_CAP = 500;   /* pager clicks are bounded, never a runaway */
  var SHOWN_CAP = 1000; /* "show more" clicks likewise */
  var SHOWN_STEP = 20;  /* app.js slState page size (drift-tested) */

  function parseParams(hash) {
    var m = String(hash || "").match(/^#\/([a-z]+)(?:\?(.*))?$/);
    if (!m) return null;
    var params = {};
    if (m[2]) m[2].split("&").forEach(function (pair) {
      var i = pair.indexOf("=");
      if (i > 0) {
        try { params[decodeURIComponent(pair.slice(0, i))] =
                decodeURIComponent(pair.slice(i + 1).replace(/\+/g, " ")); }
        catch (e) { /* malformed escape: ignore that pair, never throw */ }
      }
    });
    return { name: m[1], params: params };
  }

  function cleanText(v, cap) {
    var s = String(v == null ? "" : v).trim();
    return s ? s.slice(0, cap || 120) : null;
  }
  function pick(v, allow) { return allow.indexOf(v) >= 0 ? v : "all"; }
  function clampInt(v, lo, hi, dflt) {
    var n = parseInt(v, 10);
    if (!isFinite(n)) return dflt;
    return Math.max(lo, Math.min(hi, n));
  }

  /* Absolute desired state for a parameterised photos link. */
  function desiredPhotos(p) {
    p = p || {};
    return {
      q: cleanText(p.q, 120) || "",
      wing: pick(p.wing, PG_WINGS),
      kind: pick(p.kind, PG_KINDS),
      tier: pick(p.tier, PG_TIERS),
      page: clampInt(p.page, 1, PAGE_CAP, 1)
    };
  }
  /* Absolute desired state for a parameterised sources link. Tier and
     licence are NOT allowlisted here: their values come from the data,
     so apply validates them against the live <select> options. */
  function desiredSources(p) {
    p = p || {};
    return {
      q: cleanText(p.q, 120) || "",
      tier: cleanText(p.tier, 60) || "",
      lic: cleanText(p.lic, 80) || "",
      shown: clampInt(p.shown, SHOWN_STEP, SHOWN_CAP, SHOWN_STEP)
    };
  }

  function buildHash(name, pairs) {
    var parts = [];
    pairs.forEach(function (kv) {
      if (kv[1] != null && kv[1] !== "")
        parts.push(encodeURIComponent(kv[0]) + "=" +
                   encodeURIComponent(String(kv[1])));
    });
    return "#/" + name + (parts.length ? "?" + parts.join("&") : "");
  }

  /* Defaults are omitted, so the plain view keeps its plain link. */
  function photosHash(state) {
    var d = desiredPhotos(state);
    return buildHash("photos", [
      ["q", d.q],
      ["wing", d.wing === "all" ? null : d.wing],
      ["kind", d.kind === "all" ? null : d.kind],
      ["tier", d.tier === "all" ? null : d.tier],
      ["page", d.page > 1 ? d.page : null]
    ]);
  }
  function sourcesHash(state) {
    var d = desiredSources(state);
    return buildHash("sources", [
      ["q", d.q],
      ["tier", d.tier],
      ["lic", d.lic],
      ["shown", d.shown > SHOWN_STEP ? d.shown : null]
    ]);
  }

  /* Live counts are read back from the app's own count lines, e.g.
     "Showing 40 of 1,234 matching sources (...)" / "Page 3 of 41".
     Parsing the rendered line keeps every number computed by the app. */
  function parseShowing(text) {
    var m = String(text || "").replace(/,/g, "")
      .match(/Showing\s+(\d+)\s+of\s+(\d+)/);
    return m ? { shown: +m[1], total: +m[2] } : null;
  }
  function parsePageLabel(text) {
    var m = String(text || "").match(/Page\s+(\d+)\s+of\s+(\d+)/);
    return m ? { page: +m[1], pages: +m[2] } : null;
  }

  var api = { PG_WINGS: PG_WINGS, PG_KINDS: PG_KINDS, PG_TIERS: PG_TIERS,
    PAGE_CAP: PAGE_CAP, SHOWN_CAP: SHOWN_CAP, SHOWN_STEP: SHOWN_STEP,
    parseParams: parseParams, desiredPhotos: desiredPhotos,
    desiredSources: desiredSources, photosHash: photosHash,
    sourcesHash: sourcesHash, parseShowing: parseShowing,
    parsePageLabel: parsePageLabel };
  if (typeof window !== "undefined") window.__atlasLane5v338 = api;
  if (typeof document === "undefined") return; /* Node harness stops here */

  /* ---------- DOM layer ---------- */

  /* Capture boot hash at eval: the router may rewrite unfamiliar
     param hashes before idle init (v335/v336 probe-verified). */
  var bootRoute = parseParams(
    typeof location !== "undefined" ? location.hash : "");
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
  function retry(fn, tries) {
    tries = tries || 0;
    /* 30 x 350ms: a cold-load deep link can land before the app has
       bound its controls / lazy shards land; bounded, then give up */
    if (fn() || tries >= 30) return;
    setTimeout(function () { retry(fn, tries + 1); }, 350);
  }
  function setHash(h) {
    try { history.pushState(null, "", h); } catch (e) { location.hash = h; }
  }
  function copyText(text, btn, doneLabel) {
    function fallback() { btn.textContent = text; announce(text); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = doneLabel; announce(doneLabel);
        setTimeout(function () { btn.textContent = btn.dataset.label; }, 2500);
      }, fallback);
    else fallback();
  }
  function chip(label) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "l5y-chip";
    b.dataset.label = label; b.textContent = label;
    b.style.cssText = "min-height:44px;padding:8px 14px;border-radius:999px;" +
      "cursor:pointer;border:1px solid #8a6d3f;background:#fff8ea;" +
      "color:#241c12;font:inherit;font-weight:700;margin:6px 0";
    return b;
  }
  function copyHash(hash, btn) {
    setHash(hash);
    copyText(location.origin + location.pathname + hash, btn, "Link copied");
  }
  function setInput(id, value) {
    var el = document.getElementById(id);
    if (!el) return false;
    if (el.value !== value) {
      el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
    return true;
  }
  function setSelect(id, value) {
    var sel = document.getElementById(id);
    if (!sel) return false;
    if (!value) {
      if (sel.value !== "") {
        sel.value = "";
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      return true;
    }
    var exists = Array.prototype.some.call(sel.options, function (o) {
      return o.value === value;
    });
    if (!exists) return false; /* options may still be populating */
    if (sel.value !== value) {
      sel.value = value;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }
    return true;
  }

  /* ----- live state readers (for the copy chips) ----- */

  function pressedPill(group) {
    var b = document.querySelector(
      '[data-pg-group="' + group + '"][aria-pressed="true"]');
    return b ? b.getAttribute("data-pg-value") : "all";
  }
  function livePhotosHash() {
    var q = document.getElementById("pg-search");
    var label = document.querySelector(".pg-page-label");
    var pg = label ? parsePageLabel(label.textContent) : null;
    return photosHash({
      q: q ? q.value : "",
      wing: pressedPill("wing"), kind: pressedPill("kind"),
      tier: pressedPill("tier"), page: pg ? pg.page : 1
    });
  }
  function liveSourcesHash() {
    function val(id) {
      var el = document.getElementById(id);
      return el ? el.value : "";
    }
    var count = document.getElementById("sl-count");
    var s = count ? parseShowing(count.textContent) : null;
    return sourcesHash({
      q: val("sl-q"), tier: val("sl-tier"), lic: val("sl-licence"),
      shown: s ? s.shown : SHOWN_STEP
    });
  }
  api.livePhotosHash = livePhotosHash;
  api.liveSourcesHash = liveSourcesHash;

  /* ----- applying links: click/set the app's own controls only ----- */

  function openView(viewId, doors) {
    var view = document.getElementById(viewId);
    if (!view) return false;
    if (!view.hidden) return true;
    for (var i = 0; i < doors.length; i++) {
      var b = document.querySelector(doors[i]);
      if (b) { b.click(); break; }
    }
    return false; /* re-check on the next retry tick */
  }

  function applyPhotos(p, absolute) {
    retry(function () {
      if (!openView("view-photos",
          ['[data-more="photos"]', '[data-stat="photos"]'])) return false;
      if (!absolute) return true; /* plain link: open only, never reset */
      /* pills are built in the same render pass that binds the search
         handler; setting q before that sets the box but never filters
         (smoke-caught v338 staging) - wait for a pill first */
      if (!document.querySelector("[data-pg-group]")) return false;
      var d = desiredPhotos(p);
      /* search first (it resets the page), then pills (they reset it
         too), then walk the pager to the linked page last */
      if (!setInput("pg-search", d.q)) return false;
      var groups = [["wing", d.wing], ["kind", d.kind], ["tier", d.tier]];
      for (var i = 0; i < groups.length; i++) {
        var want = groups[i][1];
        if (pressedPill(groups[i][0]) === want) continue;
        var pill = document.querySelector('[data-pg-group="' +
          groups[i][0] + '"][data-pg-value="' + want + '"]');
        if (!pill) return false; /* plates still loading: pills unbuilt */
        pill.click(); /* re-renders: re-query fresh next group */
      }
      /* surface the applied state: open Filters & search if collapsed
         and the link actually filtered something */
      if (d.q || d.wing !== "all" || d.kind !== "all" || d.tier !== "all") {
        var controls = document.getElementById("pg-controls");
        var toggle = document.getElementById("pg-controls-toggle");
        if (controls && controls.hidden && toggle) toggle.click();
      }
      var guard = 0;
      while (guard++ < PAGE_CAP) {
        var label = document.querySelector(".pg-page-label");
        var pg = label ? parsePageLabel(label.textContent) : null;
        var cur = pg ? pg.page : 1;
        if (cur === d.page) break;
        var btn = document.getElementById(cur < d.page ? "pg-next" : "pg-prev");
        if (!btn || btn.disabled) break; /* past the end: app clamps */
        btn.click();
      }
      return true;
    });
  }

  function applySources(p, absolute) {
    retry(function () {
      if (!openView("view-sources", ['[data-stat="sources"]'])) return false;
      if (!absolute) return true;
      /* tier options populate in the same block that binds the search
         handler; setting q before that sets the box but never filters
         (smoke-caught v338 staging: q=CDLI, still every source shown) */
      var tierSel = document.getElementById("sl-tier");
      if (!tierSel || tierSel.options.length <= 1) return false;
      var d = desiredSources(p);
      /* q and the selects each reset the expanded count in the app,
         so expand last; re-asserts are then no-ops (idempotent) */
      if (!setInput("sl-q", d.q)) return false;
      var ready = setSelect("sl-tier", d.tier) &
                  setSelect("sl-licence", d.lic);
      if (!ready) return false; /* options populate with the shard */
      var guard = 0;
      while (guard++ < SHOWN_CAP / SHOWN_STEP + 1) {
        var count = document.getElementById("sl-count");
        var s = count ? parseShowing(count.textContent) : null;
        if (!s || s.shown >= d.shown || s.shown >= s.total) break;
        var more = document.getElementById("sl-more");
        if (!more || more.hidden) break;
        more.click();
      }
      return true;
    });
  }

  function hasParams(p) { return p && Object.keys(p).length > 0; }

  function applyHash(route) {
    var r = route || parseParams(location.hash);
    if (!r) return;
    if (r.name !== "photos" && r.name !== "sources") return;
    var apply = r.name === "photos" ? applyPhotos : applySources;
    apply(r.params, hasParams(r.params));
    /* Router settle / lazy binding can clear applied state (v337
       claims finding): re-assert once, only while still on that view
       so the user is never yanked back. Idempotent by construction. */
    if (hasParams(r.params)) setTimeout(function () {
      var view = document.getElementById("view-" + r.name);
      var now = parseParams(location.hash);
      if ((now && now.name === r.name) || (view && !view.hidden))
        apply(r.params, true);
    }, 1600);
  }
  api.applyHash = applyHash;

  /* ----- copy chips where none existed ----- */

  function shareChip(viewId, countId, chipId, label, liveHash) {
    var view = document.getElementById(viewId);
    if (!view || document.getElementById(chipId)) return;
    var anchor = document.getElementById(countId);
    if (!anchor) return;
    var btn = chip(label);
    btn.id = chipId;
    btn.addEventListener("click", function () { copyHash(liveHash(), btn); });
    anchor.insertAdjacentElement("afterend", btn);
  }
  function scan() {
    shareChip("view-photos", "pg-count", "l5y-photos-share",
      "Copy link to this Plate Room view", livePhotosHash);
    shareChip("view-sources", "sl-count", "l5y-sources-share",
      "Copy link to this sources view", liveSourcesHash);
  }

  /* ----- wiring ----- */

  function init() {
    if (bootRoute && (bootRoute.name === "photos" ||
        bootRoute.name === "sources")) applyHash(bootRoute);
    scan();
    var n = 0, iv = setInterval(function () {
      scan();
      if (++n > 40) clearInterval(iv);
    }, 1500);
    document.addEventListener("click", function () {
      setTimeout(scan, 600); setTimeout(scan, 1600);
    }, true);
  }

  /* Register at script eval, NOT idle init (fold order: after the v337
     section), so photos/sources params are read before the router
     rewrites the hash. Same load-bearing order as v333-v337. */
  window.addEventListener("hashchange", function () { applyHash(); });
  if (window.requestIdleCallback) requestIdleCallback(init, { timeout: 3000 });
  else setTimeout(init, 1200);
})();


/* ===== v338 lane7: home hierarchy, wing-filter wrap, hero loading plate =====
   One photograph + one primary action (Open this record) first; the seven
   wing chips live behind one 44px disclosure so the hero carries at most
   seven controls (photo, Zoom, Open, prev, shuffle, next, wing summary)
   and never scrolls sideways or overlaps the caption. Warm palette only:
   bronze/parchment/olive/gold, zero blue. Patches existing files only. */
(function () {
  "use strict";
  var S = "html body #image-first-home ";

  function summaryText(selectedLabel) {
    var clean = String(selectedLabel || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
    if (!clean || /^(all featured photos|curated featured)$/i.test(clean))
      return "Browse photographs by wing";
    return "Browse photographs by wing \u00b7 " + clean;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { summaryText: summaryText };
  }
  if (typeof document === "undefined") return;

  function style() {
    if (document.getElementById("l7v338-style")) return;
    var st = document.createElement("style");
    st.id = "l7v338-style";
    st.textContent = [
      /* loading plate: warm bronze, named, never a black void (desktop too) */
      S + ".hcar-stage{background:linear-gradient(150deg,#2a2115,#171410 72%)!important;max-width:100%}",
      S + ".hslide-slot .hslide-open{position:relative;background:linear-gradient(150deg,#2a2115,#171410 72%)!important}",
      S + ".hslide-slot .hslide-open::before{content:'Loading an exact, licence-checked photograph\\2026'!important;position:absolute;inset:0;z-index:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:#e8dcc2;font:600 15px/1.45 system-ui,sans-serif}",
      S + ".hslide-slot .hslide-open img{position:relative;z-index:1}",
      /* caption is its own opaque band below the photo: chips cannot
         overlap it, and it cannot slide under the stage */
      S + "#hero-photo{display:flex;flex-direction:column;min-width:0;max-width:100%}",
      S + ".hcar-stage{order:0}",
      S + "#hero-photo figcaption{order:1;position:relative;z-index:2;background:#1d1710}",
      S + ".hcar-ui{order:2}",
      /* one primary action, full width on the caption band */
      S + ".l7-open{display:flex!important;width:100%;justify-content:center;min-height:48px!important;box-sizing:border-box}",
      /* wing disclosure replaces the sideways chip rail */
      S + ".l7-wing-details{order:3;margin:2px 10px 10px;min-width:0;max-width:100%}",
      S + ".l7-wing-summary{min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 14px;border:1px solid rgba(200,170,90,.45);border-radius:999px;color:#f0d9a8;font-weight:700;cursor:pointer;list-style:none;box-sizing:border-box}",
      S + ".l7-wing-summary::-webkit-details-marker{display:none}",
      S + ".l7-wing-summary::after{content:'+';font-size:18px;line-height:1;color:#c9a45c}",
      S + ".l7-wing-details[open] .l7-wing-summary::after{content:'\\2212'}",
      S + ".l7-filter-label{display:none!important}",
      S + ".hcar-filters{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:10px 2px 2px!important;overflow:visible!important;flex-wrap:wrap;max-width:100%;-webkit-mask-image:none!important;mask-image:none!important}",
      S + ".hcar-chip{min-width:0;min-height:44px;padding:8px 10px;white-space:normal;line-height:1.25;text-align:center;overflow-wrap:anywhere;box-sizing:border-box}",
      S + ".hcar-chip:first-child{grid-column:1/-1}",
      S + ".ifh-count{order:5}",
      S + ".l7-hint{order:6}",
      S + ":focus-visible{outline:3px solid #e8c877;outline-offset:2px}",
      "@media(min-width:900px){" + S + ".hcar-filters{grid-template-columns:repeat(3,minmax(0,1fr))}" +
        S + ".hcar-chip:first-child{grid-column:auto}" +
        S + ".hslide-slot .hslide-open::before{font-size:16px}}",
      "@media(max-width:640px){" + S + "{max-width:100%}" +
        S + ".l7-wing-details{margin:2px 10px 8px}}",
      "@media(prefers-reduced-motion:reduce){" + S + "*{transition:none!important;animation:none!important}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function selectedChip(hero) {
    return hero.querySelector('.hcar-chip[aria-pressed="true"]');
  }
  function syncSummary(hero) {
    var sum = hero.querySelector(".l7-wing-summary-text");
    if (!sum) return;
    var chip = selectedChip(hero);
    var next = summaryText(chip && chip.textContent);
    if (sum.textContent !== next) sum.textContent = next;
  }

  function wrapFilters(hero) {
    var filters = hero.querySelector(".hcar-filters");
    /* v340 laneA: drop any empty shells minted by the old unwrap/re-wrap
       loop so a patched page also cleans up rows already in the DOM. */
    hero.querySelectorAll(".l7-wing-details").forEach(function (d) {
      if (!d.querySelector(".hcar-filters")) d.remove();
    });
    if (!filters || filters.closest(".l7-wing-details")) return;
    var details = document.createElement("details");
    details.className = "l7-wing-details";
    var summary = document.createElement("summary");
    summary.className = "l7-wing-summary";
    var text = document.createElement("span");
    text.className = "l7-wing-summary-text";
    text.textContent = "Browse photographs by wing"; /* v340 laneA: never a blank row, even before syncSummary */
    summary.appendChild(text);
    details.appendChild(summary);
    filters.parentNode.insertBefore(details, filters);
    details.appendChild(filters);
  }

  function guardImages(hero) {
    hero.querySelectorAll(".hslide-slot img").forEach(function (img) {
      if (img.complete && img.naturalWidth) img.classList.add("v331-loaded");
      if (img.dataset.l7v338) return;
      img.dataset.l7v338 = "1";
      img.addEventListener("load", function () {
        img.classList.add("v331-loaded");
      });
    });
  }


  var queued = false;
  function apply() {
    queued = false;
    style();
    var hero = document.getElementById("hero-photo");
    if (!hero) return;
    wrapFilters(hero);
    syncSummary(hero);
    guardImages(hero);
    if (!hero.dataset.l7v338) {
      hero.dataset.l7v338 = "1";
      hero.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest(".hcar-chip"))
          setTimeout(function () { syncSummary(hero); }, 0);
      });
    }
  }
  function queue() {
    if (queued) return;
    queued = true;
    if (window.requestAnimationFrame) requestAnimationFrame(apply);
    else setTimeout(apply, 0);
  }
  function init() {
    apply();
    if (!window.MutationObserver) return;
    var hero = document.getElementById("hero-photo");
    if (hero) {
      new MutationObserver(queue).observe(hero,
        { childList: true, subtree: true });
    } else {
      var boot = new MutationObserver(function () {
        if (document.getElementById("hero-photo")) {
          boot.disconnect(); init();
        }
      });
      boot.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { boot.disconnect(); }, 8000);
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();

  window.__atlasLane7v338 = { version: "v338-lane7", apply: apply,
    summaryText: summaryText };
})();

/* v343: merge340-afanasevo folded in — no extra script */
/* Atlas v340 lane C — Afanasevo/Afanasievo duplicate merge supplement.
   The overlay record "afanasevo-culture" (formerly one of the newly added
   records) was the same culture as the main-collection record
   "afanasievo-culture" under a different transliteration. It has been merged
   into that record: every claim, source, relationship, note and alias from
   the duplicate is preserved verbatim below and shown on the merged record.
   Packed core data files are not hand-edited; this layer carries the merge.
   Deferred, additive, no fetch at boot. */
(function () {
  "use strict";
  if (window.__atlasMerge340Afanasevo) return;
  var TO_ID = "afanasievo-culture";
  var FROM_ID = "afanasevo-culture";
  var ALIASES = ["Afanasevo", "Afanasievo", "Afanasyevo", "Afanas'yevskaya"];
  var MERGED = {"id":"afanasevo-culture","title":"Afanasevo culture","collection":"civilisation","summary":"Early metal-age culture of the Altai and Middle Yenisei whose AMS-dated burials form a short core chronology, earlier in the Altai than on the Yenisei, with genetic links westward to Yamnaya-related populations. Language identity is not staged.","modern_country":"Russia (Altai and Middle Yenisei, southern Siberia)","dating_start":-3100,"dating_end":-2400,"latitude":null,"longitude":null,"coordinate_source":null,"coordinate_precision":null,"claims":[{"statement":"AMS dates place Afanasevo burials in the Altai in the 31st-29th centuries BC and in the Middle Yenisei region in the 29th-25th centuries BC, the Altai monuments being relatively earlier; these dates are a core chronology that could expand slightly.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://www.cambridge.org/core/journals/radiocarbon/article/abs/review-of-the-radiocarbon-dates-for-the-afanasyevo-culture-central-asia-shifting-towards-the-shorter-chronology/7B46137ABA060814916341B5772AB269","pinpoint":"Poliakov et al. 2019, Radiocarbon abstract: Altai 31st-29th c. BC, Middle Yenisei 29th-25th c. BC, core chronology"}]},{"statement":"The shorter chronology removes the incompatibility of deriving Afanasevo from the Yamnaya culture, and uniparental-marker results independently support a genetic link between Afanasevo and Yamnaya in western Eurasia.","grade":"ESTABLISHED","sources":[{"url":"https://www.cambridge.org/core/journals/radiocarbon/article/abs/review-of-the-radiocarbon-dates-for-the-afanasyevo-culture-central-asia-shifting-towards-the-shorter-chronology/7B46137ABA060814916341B5772AB269","pinpoint":"Poliakov et al. 2019 abstract: short chronology and Yamnaya derivation"},{"url":"https://pubmed.ncbi.nlm.nih.gov/29900529","pinpoint":"Hollard et al. 2018 abstract, Discussion: genetic link Afanasievo-Yamnaya"}]},{"statement":"Most analysed Afanasevo men belonged to a single Y-chromosome sub-haplogroup, R1b1a1a, in a sample of 10 Afanasevo individuals.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/29900529","pinpoint":"Hollard et al. 2018 abstract: 10 Afanasievo, most men R1b1a1a"}]},{"statement":"That study found no Y-chromosome lineage evidence for a possible Afanasevo migration to the Tarim Basin.","grade":"STRONGLY_SUPPORTED","sources":[{"url":"https://pubmed.ncbi.nlm.nih.gov/29900529","pinpoint":"Hollard et al. 2018 abstract, Discussion: no Y-lineage evidence for Tarim migration"}]},{"statement":"The short chronology is used to explain the small number of sites, small cemetery size and lack of internal periodisation.","grade":"PROVISIONAL","sources":[{"url":"https://www.cambridge.org/core/journals/radiocarbon/article/abs/review-of-the-radiocarbon-dates-for-the-afanasyevo-culture-central-asia-shifting-towards-the-shorter-chronology/7B46137ABA060814916341B5772AB269","pinpoint":"Poliakov et al. 2019 abstract: small sites/cemeteries, no internal periodisation"}]},{"statement":"Period labelling is unsettled in the opened sources: Poliakov et al. use the neutral 'Paleometal period', while Hollard et al. frame the sample as Eneolithic/Bronze Age and label Afanasevo 3600-2500 BC, an older/wider span than the AMS core staged here.","grade":"DISPUTED","sources":[{"url":"https://www.cambridge.org/core/journals/radiocarbon/article/abs/review-of-the-radiocarbon-dates-for-the-afanasyevo-culture-central-asia-shifting-towards-the-shorter-chronology/7B46137ABA060814916341B5772AB269","pinpoint":"Poliakov et al. 2019 abstract: Paleometal period, AMS core"},{"url":"https://pubmed.ncbi.nlm.nih.gov/29900529","pinpoint":"Hollard et al. 2018 abstract: Afanasievo (3600-2500 BC)"}]}],"media":[],"relationships":[{"target":"yamnaya-steppe-migration-corded-ware","type":"related_to","grade":"STRONGLY_SUPPORTED","type_note":"related_to: derivation/genetic link argued in opened sources; no language identity staged"},{"target":"okunevo-culture","type":"followed_by","grade":"PROVISIONAL","type_note":"followed_by: Hollard et al. sample spans Afanasevo then Okunevo (2500-1800 BC label); regional succession, not descent staged"}],"notes":["Search aliases: Afanasevo, Afanasievo, Afanasyevo, Afanas'yevskaya.","No coordinates: culture-wide record across Altai and Middle Yenisei; no type-site pin borrowed.","Not staged: Proto-Tocharian or any language identity; Tarim migration."],"dating_label":"AMS core chronology: Altai 31st–29th, Middle Yenisei 29th–25th centuries BC (older/wider 3600–2500 BC span also published)"};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Old deep link keeps working: #/record/afanasevo-culture -> merged record. */
  function redirect() {
    if ((location.hash || "") === "#/record/" + FROM_ID) {
      try { history.replaceState(null, "", "#/record/" + TO_ID); }
      catch (e) { location.hash = "#/record/" + TO_ID; }
      return true;
    }
    return false;
  }

  /* Aliases into the in-memory core record so main search finds the merged
     record as Afanasevo / Afanasyevo / Afanas'yevskaya. Clears the search
     text caches app.js builds per record. Retries until records load. */
  var aliasDone = false;
  function injectAliases() {
    if (aliasDone) return;
    try {
      var rec = null;
      if (window.byId && window.byId[TO_ID]) rec = window.byId[TO_ID];
      if (!rec && window.RECORDS) {
        for (var i = 0; i < window.RECORDS.length; i++) {
          if (window.RECORDS[i].id === TO_ID) { rec = window.RECORDS[i]; break; }
        }
      }
      if (!rec) return;
      rec.alternate_names = rec.alternate_names || [];
      ALIASES.forEach(function (a) {
        if (rec.alternate_names.indexOf(a) < 0) rec.alternate_names.push(a);
      });
      delete rec.__rt; delete rec.__falt; delete rec.__ftitle;
      aliasDone = true;
    } catch (e) { /* search alias is best-effort; supplement below is the record */ }
  }

  function supplementHTML() {
    var claims = MERGED.claims.map(function (c) {
      var srcs = (c.sources || []).map(function (s) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
          esc(s.url.replace(/^https?:\/\//, "").split("/")[0]) + " \u2197</a> \u2014 " +
          esc(s.pinpoint) + "</li>";
      }).join("");
      return '<div class="v330-claim" style="border-top:1px solid var(--line,#c9b896);padding:10px 0">' +
        '<span style="font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase">' +
        esc(c.grade.replace(/_/g, " ")) + '</span><p style="margin:4px 0">' +
        esc(c.statement) + '</p><ul style="margin:4px 0;padding-left:18px;font-size:13px">' +
        srcs + "</ul></div>";
    }).join("");
    var rels = (MERGED.relationships || []).map(function (x) {
      return esc(x.type.replace(/_/g, " ")) + ' \u2192 <a href="#/record/' +
        esc(x.target) + '">' + esc(x.target) + "</a> (" +
        esc(x.grade.replace(/_/g, " ")) + ")" +
        (x.type_note ? "<br><small>" + esc(x.type_note) + "</small>" : "");
    }).join("<br>");
    var notes = (MERGED.notes || []).map(function (n) {
      return esc(String(n));
    }).join("<br>");
    return '<h3>Merged duplicate record \u2014 \u201c' + esc(MERGED.title) +
      '\u201d</h3>' +
      '<p style="font-size:13px">This culture was listed twice: once in the main ' +
      'collection as Afanasievo and once among the newly added records as ' +
      'Afanasevo (a different transliteration of the same name). The two listings ' +
      'have been merged into this record. Nothing was deleted: the duplicate\u2019s ' +
      'summary, dating, ' + MERGED.claims.length + ' graded claims with their ' +
      'opened sources, relationships and notes are preserved below exactly as ' +
      'recorded. Where its dating differs from the main record\u2019s, both are ' +
      'shown and neither is silently preferred.</p>' +
      '<p>' + esc(MERGED.summary) + "</p>" +
      '<p style="font-size:13px"><strong>Also spelled:</strong> ' +
      esc(ALIASES.join(", ")) + "<br><strong>Dating as recorded on the duplicate:</strong> " +
      esc(MERGED.dating_label || "") + " (staged span " +
      esc(MERGED.dating_start) + " to " + esc(MERGED.dating_end) +
      ")<br><strong>Place as recorded:</strong> " + esc(MERGED.modern_country || "") +
      "</p>" + claims +
      (rels ? '<p style="font-size:13px"><strong>Relationships recorded on the duplicate</strong><br>' +
        rels + "</p>" : "") +
      (notes ? '<p style="font-size:13px">' + notes + "</p>" : "");
  }

  function render() {
    redirect();
    injectAliases();
    if ((location.hash || "").indexOf("#/record/" + TO_ID) !== 0) return;
    var host = document.getElementById("view-detail");
    if (!host || host.hidden) return;
    if (document.getElementById("merge340-afanasevo")) return;
    /* Only inject once the core dossier has actually rendered. */
    if (!host.textContent || host.textContent.indexOf("Afanasievo") < 0) return;
    var sec = document.createElement("section");
    sec.id = "merge340-afanasevo";
    sec.setAttribute("aria-label", "Merged duplicate record: Afanasevo culture");
    sec.innerHTML = supplementHTML();
    host.appendChild(sec);
  }

  var pend = false;
  function schedule() {
    if (pend) return; pend = true;
    setTimeout(function () { pend = false; render(); }, 120);
  }
  window.addEventListener("hashchange", schedule);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedule);
  } else { schedule(); }
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  window.__atlasMerge340Afanasevo = { from: FROM_ID, to: TO_ID, aliases: ALIASES, record: MERGED };
})();
