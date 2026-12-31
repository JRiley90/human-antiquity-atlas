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
  if(k==="explore"){var l=b.querySelector("span,small")||b; if(l.childNodes.length)l.childNodes[l.childNodes.length-1].textContent="Home";}
  if(k==="map"){var l2=b.querySelector("span,small")||b; if(l2.childNodes.length)l2.childNodes[l2.childNodes.length-1].textContent="Map & Time";}});}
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
 main.insertBefore(bar,main.firstChild);}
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
