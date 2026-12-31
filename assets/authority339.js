/* Atlas v339 Lane 8 — authority chips (staged, apply-ready).
   Data: v338 lane9 ship-ready subset ONLY (39 links, public:true):
   23 Pleiades / 15 Nomisma / 1 Getty TGN; 19 exact / 20 close; 23 records.
   Held Met rows are absent by construction (validator sabotage-tested).
   Deferred asset, zero fetches at boot or ever: data is embedded below,
   rendering is a MutationObserver on the record dossier (#view-detail)
   keyed by the #/record/<id> hash. Reference identification only — no
   pin, date, grade or claim is imported from any authority. */
(function(){
"use strict";
/* [atlas_record_id, authority, external_id, uri, match_type, display] */
var LINKS=[["uruk","pleiades","912986","https://pleiades.stoa.org/places/912986","exact","Uruk/Orchoe/Erech, Sumerian city"],["palmyra-tadmor","pleiades","668331","https://pleiades.stoa.org/places/668331","exact","Palmyra, oasis/trading city in modern Syria"],["ephesus","pleiades","599612","https://pleiades.stoa.org/places/599612","exact","Ephesus in Ionia"],["tyre","pleiades","678437","https://pleiades.stoa.org/places/678437","exact","Tyre/Tyrus/Tyros in Phoenicia"],["pergamon","pleiades","550812","https://pleiades.stoa.org/places/550812","exact","Pergamon, Aiolis, Bergama, Turkey"],["ancient-corinth","pleiades","570182","https://pleiades.stoa.org/places/570182","exact","Corinth in Corinthia"],["pompeii","pleiades","433032","https://pleiades.stoa.org/places/433032","exact","Pompeii (Pompei)"],["carthage-punic-civilisation","pleiades","314921","https://pleiades.stoa.org/places/314921","close","Carthage in Africa (place only)"],["library-of-alexandria","pleiades","727070","https://pleiades.stoa.org/places/727070","close","Alexandria in Egypt (containing city)"],["delphi","pleiades","540726","https://pleiades.stoa.org/places/540726","exact","Delphi/Pytho, sanctuary of Pythian Apollo, Central Greece"],["olympia","pleiades","570531","https://pleiades.stoa.org/places/570531","exact","Olympia"],["ostia-antica","pleiades","422995","https://pleiades.stoa.org/places/422995","exact","Ostia Tiberina / Ostia"],["byblos-syllabary","pleiades","668216","https://pleiades.stoa.org/places/668216","close","Byblus in Phoenicia (city)"],["temple-of-eshmun-sidon","pleiades","678393","https://pleiades.stoa.org/places/678393","close","Sidon in Phoenicia (city)"],["dura-europos-military-rosters","pleiades","893990","https://pleiades.stoa.org/places/893990","close","Dura Europos on the Euphrates, Syria (place)"],["ephesus","nomisma","ephesus","https://nomisma.org/id/ephesus","close","ephesus"],["tyre","nomisma","tyre","https://nomisma.org/id/tyre","close","tyre"],["ancient-corinth","nomisma","corinth","https://nomisma.org/id/corinth","close","corinth"],["carthage-punic-civilisation","nomisma","carthage","https://nomisma.org/id/carthage","close","carthage"],["temple-of-eshmun-sidon","nomisma","sidon","https://nomisma.org/id/sidon","close","sidon"],["library-of-alexandria","nomisma","alexandreia_egypt","https://nomisma.org/id/alexandreia_egypt","close","alexandreia_egypt"],["olympia","getty","7011018","https://vocab.getty.edu/page/tgn/7011018","exact","Olympia"],["petra-nabataean-city","pleiades","697725","https://pleiades.stoa.org/places/697725","exact","Petra in Arabia"],["petra-nabataean-city","nomisma","petra_arabia","https://nomisma.org/id/petra_arabia","close","petra_arabia"],["byblos-syllabary","nomisma","byblus","https://nomisma.org/id/byblus","close","byblus"],["amphipolis","pleiades","501347","https://pleiades.stoa.org/places/501347","exact","Amphipolis in Macedonia"],["amphipolis","nomisma","amphipolis","https://nomisma.org/id/amphipolis","close","amphipolis"],["miletus","pleiades","599799","https://pleiades.stoa.org/places/599799","exact","Miletus in Ionia"],["miletus","nomisma","miletus","https://nomisma.org/id/miletus","close","miletus"],["priene","pleiades","599905","https://pleiades.stoa.org/places/599905","exact","Priene in Ionia"],["priene","nomisma","priene","https://nomisma.org/id/priene","close","priene"],["aphrodisias","pleiades","648565","https://pleiades.stoa.org/places/648565","exact","Aphrodisias in Caria"],["aphrodisias","nomisma","aphrodisias_caria","https://nomisma.org/id/aphrodisias_caria","close","aphrodisias_caria"],["sagalassos","pleiades","639087","https://pleiades.stoa.org/places/639087","exact","Sagalassus in Pisidia (= Sagalassos)"],["sagalassos","nomisma","sagalassus","https://nomisma.org/id/sagalassus","close","sagalassus"],["olbia-pontica","pleiades","226546","https://pleiades.stoa.org/places/226546","exact","Olbia in Sarmatia (Pontic Olbia)"],["olbia-pontica","nomisma","olbia","https://nomisma.org/id/olbia","close","olbia"],["ancient-messene","pleiades","570479","https://pleiades.stoa.org/places/570479","exact","Messene in Peloponnesus"],["ancient-messene","nomisma","messene","https://nomisma.org/id/messene","close","messene"]];
var BY_RECORD={};
LINKS.forEach(function(r){ (BY_RECORD[r[0]]=BY_RECORD[r[0]]||[]).push(r); });
var AUTH_NAME={pleiades:"Pleiades",nomisma:"Nomisma",getty:"Getty TGN"};
var ATTRIBUTION={
 pleiades:"Place identification from Pleiades (contributors, CC BY 3.0), consulted 2026-12-31.",
 nomisma:"Mint concept from Nomisma.org (CC-BY; no version stated on Nomisma homepage), consulted 2026-12-31.",
 getty:"Contains information from the Getty Vocabularies (Getty Thesaurus of Geographic Names, TGN), which is made available under CC0, consulted 2026-12-31."
};
var CSS=""
+".auth339{box-sizing:border-box;max-width:100%;margin:14px 0;padding:12px 14px;border:1px solid var(--bronze-dim,#8a6d3f);border-radius:12px;background:var(--panel2,#201A14);color:var(--ink,#EDE7D8)}"
+".auth339 h3{margin:0 0 4px;font-size:15px;letter-spacing:.04em;color:var(--bronze,#B08D57)}"
+".auth339 .auth339-note{margin:0 0 10px;font-size:13px;line-height:1.45;color:var(--ink2,#CFC4AC)}"
+".auth339 .auth339-chips{display:flex;flex-wrap:wrap;gap:8px;max-width:100%}"
+".auth339 a.auth339-chip{box-sizing:border-box;display:inline-flex;align-items:center;min-height:44px;max-width:100%;padding:8px 14px;border:1px solid var(--bronze,#B08D57);border-radius:999px;background:var(--panel,#171310);color:var(--ink,#EDE7D8);font-size:14px;font-weight:600;line-height:1.35;text-decoration:none;overflow-wrap:anywhere}"
+".auth339 a.auth339-chip .auth339-match{font-weight:400;color:var(--ink2,#CFC4AC)}"
+".auth339 a.auth339-chip:hover{border-color:var(--ink2,#CFC4AC)}"
+".auth339 a.auth339-chip:focus-visible{outline:3px solid var(--bronze,#B08D57);outline-offset:2px}"
+".auth339 .auth339-attr{margin:10px 0 0;font-size:12px;line-height:1.5;color:var(--ink3,#9A8F7D);overflow-wrap:anywhere}";
function chipLabel(r){
  /* exact = Same place; close MUST display as close, never as exact. */
  var match = r[4]==="exact" ? "Same place"
    : (r[1]==="nomisma" ? "Related mint/city — close match, not the same thing"
                        : "Related place/city — close match, not the same thing");
  var who = r[1]==="nomisma" ? "Nomisma mint: "+r[5]
          : AUTH_NAME[r[1]]+" "+r[2]+" · "+r[5];
  return {who:who, match:match};
}
function currentRecordId(){
  var m=(location.hash||"").match(/^#\/record\/([^/?#]+)/);
  return m? decodeURIComponent(m[1]) : null;
}
function render(){
  var host=document.getElementById("view-detail");
  if(!host) return;
  var id=currentRecordId();
  var rows=id? BY_RECORD[id] : null;
  var old=host.querySelector(".auth339");
  if(!rows || !rows.length){ if(old) old.remove(); return; }
  if(old && old.getAttribute("data-authority-for")===id) return;
  if(old) old.remove();
  /* Only render into a settled dossier for this record (title present),
     never into the loading placeholder. */
  var head=host.querySelector(".detail-head");
  if(!head) return;
  var sec=document.createElement("section");
  sec.className="auth339";
  sec.setAttribute("data-authority-for",id);
  sec.setAttribute("aria-label","Authority reference links");
  var h=document.createElement("h3"); h.textContent="Authority references"; sec.appendChild(h);
  var note=document.createElement("p"); note.className="auth339-note";
  note.textContent="Reference identification — not an Atlas evidence claim. No pin, date or grade comes from these links. “Same place” means the authority entry is this place; “close match” means a related mint or city, not the same thing.";
  sec.appendChild(note);
  var wrap=document.createElement("div"); wrap.className="auth339-chips";
  var seen={};
  rows.forEach(function(r){
    seen[r[1]]=true;
    var lab=chipLabel(r);
    var a=document.createElement("a");
    a.className="auth339-chip";
    a.href=r[3];
    a.target="_blank";
    a.rel="noopener noreferrer";
    a.setAttribute("data-authority",r[1]);
    a.setAttribute("data-external-id",r[2]);
    a.setAttribute("data-match",r[4]);
    a.setAttribute("aria-label",lab.who+" — "+lab.match+" (opens the "+AUTH_NAME[r[1]]+" page in a new tab)");
    a.appendChild(document.createTextNode(lab.who+" — "));
    var s=document.createElement("span"); s.className="auth339-match"; s.textContent=lab.match+" ↗";
    a.appendChild(s);
    wrap.appendChild(a);
  });
  sec.appendChild(wrap);
  ["pleiades","nomisma","getty"].forEach(function(k){
    if(!seen[k]) return;
    var p=document.createElement("p"); p.className="auth339-attr"; p.textContent=ATTRIBUTION[k];
    sec.appendChild(p);
  });
  var anchor=host.querySelector(".detail-summary")||head;
  anchor.parentNode.insertBefore(sec,anchor.nextSibling);
}
function boot(){
  if(!document.getElementById("auth339-style")){
    var st=document.createElement("style"); st.id="auth339-style"; st.textContent=CSS;
    document.head.appendChild(st);
  }
  var host=document.getElementById("view-detail");
  if(host && window.MutationObserver){
    var queued=false;
    new window.MutationObserver(function(){
      if(queued) return; queued=true;
      setTimeout(function(){ queued=false; render(); },0);
    }).observe(host,{childList:true});
  }
  window.addEventListener("hashchange",function(){ setTimeout(render,0); });
  render();
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot);
else boot();
/* Test hook (validator DOM harness); harmless in production. */
window.__atlasAuthority339={links:LINKS,byRecord:BY_RECORD,chipLabel:chipLabel,render:render};
})();
