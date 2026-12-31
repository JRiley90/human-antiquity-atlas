/* Atlas v339 lane7: Made / Found / Held strip (staged, additive, deferred).
   Museum-placard strip in the record dossier, derived ONLY from existing
   sourced fields, in this order:
     1. record.made_found_held   (data field, once ops.json is applied)
     2. ENRICH below             (the same 20 ops, embedded so the strip is
                                  correct before the data apply; delete an
                                  entry once its op lands in the data)
     3. existing fields          datings[0].display_label / dating_label /
                                  dating_start-end + materials  -> Made
                                  when_discovered + excavation_context -> Found
                                  text_metadata.holding_institution +
                                  catalogue_id                  -> Held
   Anything not in those fields renders as an honest "Not recorded in this
   record" gap. place_name is deliberately NOT used: in v338 it mixes
   site, findspot and present-location prose (118 records name a museum
   only there), so labelling it Made or Found would invent a biography.
   Claims/summary/media captions are never regex-mined.
   Boot-safe: no fetch, no work at boot; idle init, MutationObserver scoped
   to the dossier + overlay dialog, idempotent, try/catch throughout so a
   strip fault can never break a dossier. No blue: theme variables only.
   390px: one column under 560px, overflow-wrap anywhere. */
(function(){
"use strict";
var ENRICH={"rosetta-stone": {"made": "196 BCE, Ptolemaic Egypt; granodiorite stela bearing a priestly decree of Ptolemy V (place of carving not recorded in the museum record).", "found": "Fort Saint Julien, near Rashid (Rosetta), Lower Egypt, 1799; excavated by Pierre-François-Xavier Bouchard with French forces.", "held": "British Museum, London — museum number EA24."}, "standard-of-ur": {"made": "Early Dynastic III, 2550–2400 BCE, Sumerian Ur; shell, red limestone and lapis lazuli inlaid in bitumen on a wooden box.", "found": "Royal Cemetery at Ur, southern Iraq, tomb PG 779; excavated by Sir Leonard Woolley in the 1927–28 season (excavation number U.11164).", "held": "British Museum, London — museum number 121201, registration 1928,1010.3; allocated in the division of finds with the Department of Antiquities of Iraq."}, "antikythera-mechanism": {"made": "Hellenistic Greek world, c. 150–100 BCE; bronze geared astronomical calculator (workshop place not established).", "found": "Roman shipwreck off Antikythera, between Kythira and Crete; salvaged 1900–1901 by Greek sponge divers, gearing recognised in museum study in 1902.", "held": "National Archaeological Museum, Athens — inventory X 15087 (82 fragments)."}, "lewis-chessmen": {"made": "c. 1150–1200 CE; walrus ivory and sperm-whale tooth (workshop place disputed — Trondheim is a popular theory, not established).", "found": "Parish of Uig, Isle of Lewis, Outer Hebrides, 1831, in what was described as a subterranean chamber.", "held": "Split holding: the British Museum, London (pieces registered 1831,1101.*, e.g. the queen 1831,1101.84, purchased from T. A. Forrest) and the National Museum of Scotland, Edinburgh (11 pieces)."}, "portland-vase": {"made": "Roman, c. 1–25 CE, probably made in Rome; dark blue and white cameo glass.", "found": "Reported findspot Monte del Grano, near Rome (pre-1601 history rests on later report; first recorded in Rome 1600–1601 — findspot is probable, not certain).", "held": "British Museum, London — museum number 1945,0927.1; on loan from 1810, purchased from the 7th Duke of Portland in 1945."}, "oxus-treasure": {"made": "Achaemenid, mainly 5th–4th century BCE; gold and silver metalwork (about 180 pieces in the British Museum group).", "found": "Surfaced c. 1877–1880; findspot given only as 'Takht-i Kuwad (?)' on the Oxus/Amu Darya — no archaeologist saw the discovery, so exact place and date are not recorded.", "held": "British Museum, London — pieces registered 1897,1231.* (for example the gold fish, 1897,1231.16 / OT 16), bequeathed by Sir Augustus Wollaston Franks, formerly Maj-Gen Sir Alexander Cunningham."}, "lindisfarne-gospels": {"made": "Monastery of Lindisfarne, Northumberland, c. 700 CE (catalogued c. 700; often dated c. 715–720); Latin Gospel book on parchment, attributed to Eadfrith, Old English gloss added c. 970.", "found": "Not an excavation find: kept by the Lindisfarne/Durham community, later in Sir Robert Cotton's library; no single discovery event is recorded.", "held": "British Library, London — shelfmark Cotton MS Nero D IV (Cotton collection, a founding collection of the British Museum in 1753, transferred to the British Library in 1973)."}, "sutton-hoo-ship-burial": {"made": "Ship burial deposited c. 610–635 CE at Sutton Hoo, Suffolk; the helmet's original components are late 6th to early 7th century (present form is the 1971 reconstruction).", "found": "Mound 1, Sutton Hoo, excavated May–June 1939 (Basil Brown for Edith Pretty, then Charles Phillips); the burial chamber was reached on 14 June 1939.", "held": "The Mound 1 finds are held by the British Museum, London, donated by Mrs Edith M. Pretty in 1939 (for example the helmet, 1939,1010.93); the burial mounds themselves remain at Sutton Hoo."}, "bust-of-nefertiti": {"made": "Tell el-Amarna (Akhetaten), Egypt, c. 1345–1340 BCE (Berlin museums: created around 1340 BC; caption range c. 1351–1334 BC), in the workshop complex attributed to the sculptor Thutmose; painted limestone and stucco.", "found": "House P 47.2, room 19, Tell el-Amarna, 6 December 1912, German Oriental Society excavation led by Ludwig Borchardt; allocated to the German share in the 1913 partage.", "held": "Neues Museum, Berlin (Egyptian Museum and Papyrus Collection, Staatliche Museen zu Berlin) — inventory ÄM 21300; donated by James Simon in 1920. Egypt disputes the partage; Berlin maintains it was documented and lawful."}, "book-of-kells-tcd-ms-58": {"made": "Columban scriptorium, c. 800 CE — Iona, Kells, or both (debated; no scribe or place is named in the book); Latin Gospels on vellum, 340 folios.", "found": "Kept at Kells; stolen in 1006/1007 and recovered; sent to Dublin c. 1653 and presented to Trinity College by Henry Jones in 1661 — no excavation discovery.", "held": "Library of Trinity College Dublin — shelfmark IE TCD MS 58, bound in four volumes since 1953."}, "codex-sinaiticus-greek-bible-manuscript": {"made": "Eastern Mediterranean (Palestine suggested), 2nd to 3rd quarter of the 4th century CE (British Library catalogue range 325–374); Greek Bible on parchment.", "found": "Preserved at the Monastery of St Catherine, Mount Sinai; seen by Tischendorf in 1844 and 1859, bulk transferred via St Petersburg; further leaves and fragments found at St Catherine's in 1975.", "held": "Held in four places: British Library, London (347 leaves, Add MS 43725, purchased from the Soviet government in December 1933); Leipzig University Library (43 leaves, MS gr. 1); National Library of Russia, St Petersburg (fragments); Monastery of St Catherine, Sinai (eighteen folios and fragments found in 1975)."}, "nebra-sky-disc": {"made": "Bronze disc with gold inlay; hoard buried c. 1600 BCE (Early Bronze Age), manufacture proposed c. 1800 BCE with use over generations — exact manufacture date unknown.", "found": "Mittelberg hill near Nebra, Saxony-Anhalt; illegally dug up by two detectorists in summer 1999 (4 July 1999 in the record), sold through dealers, secured by Basel police in February 2002.", "held": "State Museum of Prehistory (Landesmuseum für Vorgeschichte), Halle (Saale) — Inv. HK 2002:1649 a; on show in the permanent exhibition since 23 May 2008."}, "gundestrup-cauldron": {"made": "Probably made 150 BCE to the birth of Christ, most likely in south-west Romania or north-west Bulgaria where Celtic and Thracian peoples lived close together (National Museum of Denmark); gilded silver.", "found": "Rævemose bog near Gundestrup, Himmerland, Denmark; found dismantled by peat cutters on 28 May 1891.", "held": "National Museum of Denmark, Copenhagen — object numbers C6562–C6576 for the cauldron's parts."}, "mold-gold-cape": {"made": "Early Bronze Age, c. 1900–1600 BCE; beaten from a single gold ingot, embossed to imitate strings of beads among folds of cloth (place of manufacture not recorded).", "found": "Bryn yr Ellyllon burial mound near Mold, Flintshire, Wales, 1833; found crushed around a skeleton by workmen quarrying stone.", "held": "British Museum, London — museum number 1836,0902.1; parts arrived at intervals between 1836 and 1972, the fragments after 1836 all small."}, "hoxne-hoard": {"made": "Late Roman treasure: gold and silver coins, jewellery and silver plate, buried after 407/408 CE (latest coins); individual pieces are 4th to early 5th century.", "found": "Hoxne, Suffolk, 16 November 1992 (buried in a chest).", "held": "British Museum, London — Treasure number T304; objects registered 1994,0408.* (for example the body-chain, 1994,0408.1) and coins 1994,0401,*; acquired 1994 via HM Treasury (Treasure Trove)."}, "otzi-the-iceman": {"made": "Not made — a Copper Age man who died in the Ötztal Alps between 3350 and 3120 BCE; naturally mummified, with copper axe, flint, leather and wooden equipment.", "found": "Tisenjoch ridge, Val Senales/Schnalstal, Ötztal Alps, South Tyrol, at 3,210 m; found 19 September 1991 by two hikers, body recovered 23 September 1991.", "held": "South Tyrol Museum of Archaeology, Bolzano — the mummy and his restored clothing and equipment have been on display there since the museum opened on 28 March 1998; the body is kept in a refrigerated chamber at -6 °C."}, "lucy-australopithecus-afarensis": {"made": "Not made — a female Australopithecus afarensis who lived about 3.18 million years ago; about 40% of one skeleton survives (47 bones).", "found": "Hadar, Afar Region, north-eastern Ethiopia, 24 November 1974; International Afar Research Expedition (Johanson, Taieb, Coppens).", "held": "National Museum of Ethiopia, Addis Ababa — specimen AL 288-1; the original fossils are kept in the museum's vault and a cast is displayed (the original has toured on loan, most recently Prague in 2025)."}, "black-obelisk-of-shalmaneser-iii": {"made": "Neo-Assyrian black limestone monument erected c. 825 BCE at Kalhu (Nimrud), under Shalmaneser III (reigned 858–824 BCE).", "found": "Nimrud (ancient Kalhu), northern Iraq; discovered by Austen Henry Layard in 1846.", "held": "British Museum, London — ME 118885, registration 1848,1104.1."}, "pashupati-seal-mohenjo-daro": {"made": "Mature Harappan steatite stamp seal; the National Museum dates it c. 2500–2400 BCE (Mackay's phase dating runs c. 2350–2000 BCE). The Indus signs above the figure are undeciphered — the 'Pashupati' name is a modern interpretation, not a reading.", "found": "Mohenjo-daro, Sindh (present-day Pakistan), Block 1 of the southern DK-G area, 3.9 m below the surface, 1928–29, excavations directed by Ernest Mackay (seal 420 in his report).", "held": "National Museum, New Delhi — accession DK 5175/143; allocated to India at Partition in 1947."}, "warka-vase": {"made": "Late Uruk, c. 3300–2900 BCE (record dating; commonly c. 3200–3000 BCE), carved alabaster vessel from Uruk.", "found": "Eanna temple precinct, Uruk (Warka), southern Iraq; found by the German expedition in the 1933/34 season (find number W14873, recorded 2 January 1934).", "held": "Iraq Museum, Baghdad — IM 19606; looted in April 2003, returned under amnesty on 12 June 2003 in pieces, restored and redisplayed."}};
var GAP="Held: not recorded in this record (accession not recorded).";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function clip(s,max){
  s=String(s||"").trim(); if(s.length<=max) return s;
  var cut=s.slice(0,max), sp=cut.lastIndexOf(" ");
  return (sp>max*0.6?cut.slice(0,sp):cut)+"\u2026 (full text in the dossier below)";
}
function fmtYear(y){
  if(y==null||isNaN(y)) return null;
  y=+y; if(y<0) return Math.abs(y).toLocaleString("en-GB")+" BCE";
  if(y===0) return "1 BCE"; return y+" CE";
}
function derive(r){
  if(!r) return null;
  var mfh=r.made_found_held, en=ENRICH[r.id];
  if(mfh&&(mfh.made||mfh.found||mfh.held)){
    return {made:mfh.made||null,found:mfh.found||null,
            held:(mfh.held&&mfh.held.text)||null,source:"record.made_found_held"};
  }
  if(en) return {made:en.made,found:en.found,held:en.held,source:"lane7 ops (embedded)"};
  var made=[];
  var dl=(r.datings&&r.datings[0]&&r.datings[0].display_label)||r.dating_label||null;
  if(dl) made.push(clip(dl,320));
  else if(r.dating_start!=null&&r.dating_end!=null){
    made.push(r.dating_start===r.dating_end?fmtYear(r.dating_start)
      :fmtYear(r.dating_start)+" \u2013 "+fmtYear(r.dating_end));
  }
  if(r.materials&&r.materials.length) made.push("Materials: "+r.materials.join(", ")+".");
  var found=[];
  if(r.when_discovered) found.push(clip(r.when_discovered,320));
  if(r.excavation_context) found.push(clip(r.excavation_context,240));
  var held=null;
  if(r.text_metadata&&r.text_metadata.holding_institution){
    held=r.text_metadata.holding_institution+
      (r.text_metadata.catalogue_id?" \u2014 "+r.text_metadata.catalogue_id:"")+".";
  }
  function joinS(a){return a.map(function(x){return /[.!?]$/.test(x)?x:x+".";}).join(" ");}
  return {made:made.length?joinS(made):null,
          found:found.length?joinS(found):null,
          held:held,source:"existing record fields"};
}
function stripHtml(d){
  function cell(label,val){
    return '<div class="mfh-cell"><h4>'+label+'</h4><p'+(val?"":' class="mfh-gap"')+'>'+
      esc(val||GAP)+'</p></div>';
  }
  return '<section class="mfh-strip" aria-label="Made, found and held">'+
    '<h3 class="mfh-title">Made \u00b7 Found \u00b7 Held</h3>'+
    '<div class="mfh-grid">'+cell("Made",d.made)+cell("Found",d.found)+cell("Held",d.held)+'</div>'+
    '<p class="mfh-note">Object biography from this record\u2019s sourced fields only; '+
    'gaps are shown, never filled by guesswork.</p></section>';
}
var CSS=
".mfh-strip{border:1px solid var(--line,rgba(140,98,35,.28));background:var(--panel,#fff8ea);"+
"border-radius:8px;padding:12px 14px;margin:14px 0;box-sizing:border-box;max-width:100%}"+
".mfh-title{margin:0 0 8px;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase;color:var(--bronze,#8a6d3f)}"+
".mfh-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}"+
".mfh-cell{min-width:0}.mfh-cell h4{margin:0 0 4px;font-size:.72rem;letter-spacing:.08em;"+
"text-transform:uppercase;color:var(--bronze,#8a6d3f)}"+
".mfh-cell p{margin:0;font-size:.92rem;line-height:1.45;color:var(--ink,#241c12);overflow-wrap:anywhere}"+
".mfh-gap{color:var(--ink3,#6b6257);font-style:italic}"+
".mfh-note{margin:10px 0 0;font-size:.78rem;color:var(--ink3,#6b6257)}"+
"@media (max-width:560px){.mfh-grid{grid-template-columns:minmax(0,1fr);gap:10px}"+
".mfh-strip{padding:10px 12px}}";
function ensureStyle(){
  if(document.getElementById("mfh-style")) return;
  var st=document.createElement("style"); st.id="mfh-style"; st.textContent=CSS;
  (document.head||document.documentElement).appendChild(st);
}
function currentRecordId(){
  var m=(location.hash||"").match(/^#\/record\/([^?&#]+)/);
  return m?decodeURIComponent(m[1]):null;
}
function mount(host,anchorAfter,recordId,data){
  if(!host||!data) return;
  var old=host.querySelector(".mfh-strip");
  if(old&&old.getAttribute("data-mfh-for")===recordId) return;
  if(old) old.remove();
  ensureStyle();
  var wrap=document.createElement("div");
  wrap.innerHTML=stripHtml(data);
  var el=wrap.firstChild; el.setAttribute("data-mfh-for",recordId);
  if(anchorAfter&&anchorAfter.parentNode===host) anchorAfter.after(el);
  else host.insertBefore(el,host.firstChild);
}
function tick(){
  try{
    var id=currentRecordId(); if(!id) return;
    var r=(window.byId&&window.byId[id])||null;
    var detail=document.getElementById("view-detail");
    if(r&&detail&&detail.querySelector(".detail-head")){
      var anchor=detail.querySelector(".detail-actions-strip")||
                 detail.querySelector(".detail-summary");
      mount(detail,anchor,id,derive(r));
      return;
    }
    /* Overlay (newly added) records are not in byId and render in a
       .v330-body dialog: Made from the dialog's own meta line as rendered,
       Found/Held honest gaps. Never parse claims. */
    var body=document.querySelector(".v330-body");
    if(body&&body.querySelector("h1")){
      var en=ENRICH[id];
      if(en){ mount(body,body.querySelector("h1"),id,
        {made:en.made,found:en.found,held:en.held}); return; }
      var meta=body.querySelector(".v330-meta");
      mount(body,meta||body.querySelector("h1"),id,
        {made:meta?meta.textContent.trim():null,found:null,held:null});
    }
  }catch(e){ /* strip must never break the dossier */ }
}
function init(){
  tick();
  var detail=document.getElementById("view-detail");
  if(detail&&window.MutationObserver){
    new MutationObserver(function(){ tick(); })
      .observe(detail,{childList:true,subtree:false});
  }
  if(window.MutationObserver){
    new MutationObserver(function(){ tick(); })
      .observe(document.body,{childList:true,subtree:false});
  }
  window.addEventListener("hashchange",function(){ setTimeout(tick,60); });
}
if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",function(){
    if(window.requestIdleCallback) window.requestIdleCallback(init,{timeout:2500});
    else setTimeout(init,800);
  });
}else if(window.requestIdleCallback){ window.requestIdleCallback(init,{timeout:2500}); }
else setTimeout(init,800);
window.__atlasLane7MFH={derive:derive,stripHtml:stripHtml,tick:tick,ENRICH:ENRICH};
})();
