/* Academic everything layer (28 Dec 2026; overnight patch 29 Dec 2026).
   Lazy: loaded on first tap only, never at boot. Every number below is
   derived live from the shipped shards; fields the Atlas does not hold
   render as not_recorded / not_assessed. Nothing here re-grades,
   invents, or shares. */
(function(){
"use strict";
var HONESTY="Review status: AI-audited, not peer-reviewed. No independent scholar has refereed this collection. Screenshot/interface audits check that screens follow the Atlas's own labelling rules and that totals reconcile; they do not validate the claim grades. Expert or independent review, if it ever happens, will be listed here with who reviewed what, and when.";
var SHORT="AI-audited, not peer-reviewed. Screenshot/interface checks do not validate claim grades. Source tiers are labels, not independence.";
var BUILD=window.__ATLAS_BUILD_ID||"unknown";
var D=null,loading=null,lab=[],filters={cls:"",type:"",coll:"",q:"",single:false,bg:false,tier:"",sort:"record"},lens="explore",queue=null,page=0;
var PAGE_SIZE=25;
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function n(x){return Number(x||0).toLocaleString("en-GB");}
function frac(a,b){return n(a)+" of "+n(b);}
function tierLabel(t){return t==="peer_reviewed"?"Journal / reference publisher (label only)":t==="primary_institutional"?"Institutional publisher (label only)":t==="community_hub"?"Background reference — not counted for any grade":"Other publisher (label only)";}
function unpack(o){var keys=o.$keys,enums=o.$enums||{};function tr(v){if(Array.isArray(v))return v.map(tr);if(v&&typeof v==="object"){var out={};Object.keys(v).forEach(function(k){var nk=/^\$\d+$/.test(k)?keys[+k.slice(1)]:k;var val=v[k];if(enums[nk]&&typeof val==="number")val=enums[nk][val];out[nk]=tr(val);});return out;}return v;}return tr(o.$data);}
function fetchJ(u){return fetch(u+"?v="+encodeURIComponent(BUILD)).then(function(r){if(!r.ok)throw new Error(u+" "+r.status);return r.json();});}
function domain(u){try{return new URL(u).hostname.replace(/^www\./,"");}catch(e){return "";}}
function normUrl(u){return String(u||"").trim().toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/+$/,"");}
/* Licence derivation: token-boundary matching only. Catalogue/link-only
   and unchecked/bespoke terms are checked first and never derive
   commercial use. "not bundled" must not match ND; "unchecked" must
   not match NC. */
function licenceDerive(code){var c=String(code||"").toUpperCase();
 var toks=c.split(/[^A-Z0-9]+/).filter(Boolean);
 function has(t){return toks.indexOf(t)>-1;}
 if(!c||c==="NOT_RECORDED")return{status:"unchecked",commercial:false,shareAlike:false,derivative:false,attribution:"not_recorded"};
 if(has("CATALOGUE")||(has("LINK")&&has("ONLY")))return{status:"link only — zero bytes bundled",commercial:false,shareAlike:false,derivative:false,attribution:"as stated at source"};
 if(has("UNCHECKED")||has("UNKNOWN")||has("BESPOKE"))return{status:"unchecked — verification not_recorded",commercial:false,shareAlike:has("SA"),derivative:false,attribution:"as stated at source"};
 if(has("NC"))return{status:"code held — verification not_recorded",commercial:false,shareAlike:has("SA"),derivative:!has("ND"),attribution:"required as stated"};
 if(has("ND"))return{status:"code held — verification not_recorded",commercial:true,shareAlike:false,derivative:false,attribution:"required as stated"};
 if(has("PD")||has("CC0")||/PUBLIC DOMAIN/.test(c))return{status:"code held — verification not_recorded",commercial:true,shareAlike:false,derivative:true,attribution:"credit shown"};
 if(has("SA"))return{status:"code held — verification not_recorded",commercial:true,shareAlike:true,derivative:true,attribution:"required as stated"};
 if(has("CC")||has("OGL")||has("BY"))return{status:"code held — verification not_recorded",commercial:true,shareAlike:false,derivative:true,attribution:"required as stated"};
 return{status:"unchecked",commercial:false,shareAlike:false,derivative:false,attribution:"not_recorded"};}
/* Dating parser guard: multiple ± or range+± in one string = competing
   datings, prose only. A single stated value±error derives
   arithmetically (signed year = 1950 − age). Fixtures below use the
   actual shipped strings. */
function parseSignedYears(s){s=String(s||"");
 var plus=(s.match(/±/g)||[]).length+((s.match(/\+\/-/g)||[]).length);
 if(plus!==1)return[null,null];
 var stripped=s.replace(/[\d,]*\.?\d+\s*(Ma|million|ka|kyr|thousand|years?|yr|BP)?\s*(?:±|[+][/]-)\s*[\d,]*\.?\d+\s*(Ma|million|ka|kyr|thousand|years?|yr|BP)?/i,"");
 if(/\d[\d,]*\.?\d*\s*[–—-]\s*\d/.test(stripped))return[null,null];
 if(/minimum age|older than|younger than|at least|maximum age/i.test(s))return[null,null];
 var m=s.match(/([\d,]*\.?\d+)\s*(Ma|million|ka|kyr|thousand)?\s*(?:±|[+][/]-)\s*([\d,]*\.?\d+)\s*(Ma|million|ka|kyr|thousand)?/i);
 if(!m)return[null,null];
 var mult=function(u){return /ma|million/i.test(u||"")?1e6:/ka|kyr|thousand/i.test(u||"")?1e3:1;};
 var v=parseFloat(m[1].replace(/,/g,""))*mult(m[2]||m[4]),e=parseFloat(m[3].replace(/,/g,""))*mult(m[4]||m[2]);
 if(/\b(BCE|BC)\b/.test(s))return[Math.round(-(v+e)),Math.round(-(v-e))];
 return[Math.round(1950-(v+e)),Math.round(1950-(v-e))];}
function ensureAcademic(){if(D)return Promise.resolve(D);if(loading)return loading;
 var colls=["civilisation","discovery","humans","technology","texts","unresolved"];
 loading=Promise.all([fetchJ("assets/data/atlas-core-index.json"),fetchJ("assets/data/atlas-sources.json"),
  fetchJ("assets/data/atlas-reader-index.json"),fetchJ("assets/data/atlas-small.json").then(function(d){return d.media_nc_index;}),
  fetchJ("assets/data/atlas-small.json").then(function(d){return d.structural;}),fetchJ("assets/data/atlas-cuneiform-full.json")]
  .concat(colls.map(function(c){return fetchJ("assets/data/atlas-records-"+c+".json");}))).then(function(parts){
  var core=parts[0],srcBlk=unpack(parts[1]),reader=parts[2],nc=parts[3],structural=parts[4],cuneiform=parts[5];
  var cols=core.columns,records={},order=[];
  core.records.forEach(function(row){var r={};cols.forEach(function(c,i){r[c]=row[i];});
   r.collection=core.collections[r.collection];r.grade=core.classes[r.grade];
   r.summary_classification=core.classes[r.summary_classification];r.claims=[];records[r.id]=r;order.push(r);});
  var claims=[];
  parts.slice(6).forEach(function(p){var blk=unpack(p);var md=blk.media_dictionaries||{};
   blk.records.forEach(function(rec){var r=records[rec.id];if(!r)return;
    if(rec.text_metadata)r.text_metadata=rec.text_metadata;
    (rec.claims||[]).forEach(function(cl,i){cl.record_id=rec.id;cl.ordinal=i+1;cl.collection=r.collection;claims.push(cl);r.claims.push(cl);});});
   Object.keys(blk.detail||{}).forEach(function(id){var r=records[id];if(!r)return;var det=blk.detail[id];r.detail=det;
    (det.media||[]).forEach(function(m){["asset_type","licence_code","licence_url"].forEach(function(k){if(typeof m[k]==="number"&&md[k])m[k]=md[k][m[k]];});});});});
  var sd=srcBlk.source_dictionaries||{},sources={};
  Object.keys(srcBlk.sources).forEach(function(id){var s=srcBlk.sources[id];
   ["source_tier","licence_name","source_version"].forEach(function(k){if(typeof s[k]==="number"&&sd[k])s[k]=sd[k][s[k]];});
   s.id=id;s.domain=domain(s.url);sources[id]=s;});
  var rels=srcBlk.relationships||[];
  var reverse={};claims.forEach(function(cl){(cl.source_links||[]).forEach(function(l){(reverse[l.source_id]=reverse[l.source_id]||[]).push(cl);});});
  D={core:core,records:records,order:order,claims:claims,sources:sources,rels:rels,reader:reader,nc:nc,
     structural:structural,cuneiform:cuneiform,reverse:reverse};
  return D;});
 return loading;}
/* Distinct-work identity: union-find over DOI / normalised URL /
   title+publisher; empty URL is excluded from identity. */
function distinctWorks(ss){var parent=ss.map(function(_,i){return i;});
 function find(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x];}return x;}
 var keys={};
 ss.forEach(function(s,i){var ks=[];
  if(s.doi)ks.push("doi:"+String(s.doi).toLowerCase());
  if(normUrl(s.url))ks.push("url:"+normUrl(s.url));
  if(s.title&&s.institution_or_publisher)ks.push("tp:"+s.title.toLowerCase()+"|"+s.institution_or_publisher.toLowerCase());
  ks.forEach(function(k){if(k in keys){var a=find(i),b=find(keys[k]);if(a!==b)parent[a]=b;}else keys[k]=i;});});
 var roots={};ss.forEach(function(_,i){roots[find(i)]=1;});return Object.keys(roots).length;}
function claimProv(cl){var links=(cl.source_links||[]).map(function(l){return D.sources[l.source_id];}).filter(Boolean);
 var counted=(cl.source_links||[]).filter(function(l){var s=D.sources[l.source_id];return s&&l.counted!==false&&s.counted!==false&&s.source_tier!=="community_hub";}).map(function(l){return D.sources[l.source_id];});
 var bg=links.length-counted.length;
 var pubs={};counted.forEach(function(s){pubs[s.institution_or_publisher||"not_recorded"]=1;});
 var distinct=distinctWorks(counted);
 return{links:links,counted:counted,bg:bg,publishers:Object.keys(pubs).length,
        distinct:distinct,sameWork:distinct<counted.length};}
/* One live derivation for the Established provenance queues. Coverage &
   quality (Health) and Provenance both read establishedQueues(); the
   structural shard's backfill_queues snapshot is never displayed, so the
   two panels cannot drift apart when claims are added. Counted sources
   only (background references excluded), as in claimProv. */
function establishedQueues(){
 var est=D.claims.filter(function(c){return c.evidence_classification==="ESTABLISHED";});
 var singleDomain=0,onePublisher=0,britannicaOnly=0;
 est.forEach(function(c){var counted=claimProv(c).counted;var ds={},ps={};
  counted.forEach(function(s){ds[s.domain||"not_recorded"]=1;ps[s.institution_or_publisher||"not_recorded"]=1;});
  if(Object.keys(ds).length===1)singleDomain++;
  if(Object.keys(ps).length===1)onePublisher++;
  if(counted.length&&counted.every(function(s){return /britannica/i.test((s.institution_or_publisher||"")+" "+(s.domain||""));}))britannicaOnly++;});
 var thinEstablishedDisputed=D.claims.filter(function(c){return (c.evidence_classification==="ESTABLISHED"||c.evidence_classification==="DISPUTED")&&String(c.classification_rationale||"").length<40;}).length;
 return{established:est.length,singleDomain:singleDomain,onePublisher:onePublisher,
        britannicaOnly:britannicaOnly,thinEstablishedDisputed:thinEstablishedDisputed};}
function provLine(cl){var p=claimProv(cl);var pills=[];
 if(p.counted.length===1)pills.push("Single source");
 if(p.counted.length>1&&p.publishers===1)pills.push("One publisher");
 if(p.counted.length>1&&p.distinct<2)pills.push("One distinct work");
 else if(p.sameWork)pills.push("Same work linked twice");
 return '<p class="ac-prov">'+n(p.counted.length)+(p.counted.length===1?" source":" sources")+" · "+n(p.publishers)+(p.publishers===1?" publisher":" publishers")+" · "+n(p.distinct)+(p.distinct===1?" distinct work":" distinct works")+(p.bg?" · "+n(p.bg)+" background reference"+(p.bg===1?"":"s")+" not counted":"")+(pills.length?' <span class="ac-pill">'+pills.join('</span> <span class="ac-pill">')+"</span>":"")+'<br><span class="ac-dim">Independence: not recorded. Separate publishers does not mean independent lines of evidence.</span></p>';}
function chips(cl){var p=claimProv(cl);
 var ev=p.counted.length===0?"Evidence held: background only":p.counted.length===1?"Evidence held: one counted source":"Evidence held: "+n(p.counted.length)+" counted sources, "+n(p.publishers)+" publishers";
 var acc=cl.evidence_classification==="DISPUTED"?"Acceptance as recorded: disputed in Atlas sources":"Acceptance as recorded: not_assessed";
 var interp=cl.claim_type==="primary_evidence"?"Interpretation mix: primary-evidence claim type":cl.claim_type==="researcher_inference"?"Interpretation mix: researcher-inference claim type":"Interpretation mix: "+String(cl.claim_type||"not_recorded").replace(/_/g," ");
 return '<p class="ac-chips"><span>'+esc(ev)+'</span><span>'+esc(acc)+'</span><span>'+esc(interp)+'</span></p>';}
function disputedCount(r){return r.claims.filter(function(c){return c.evidence_classification==="DISPUTED";}).length;}
function readerTotals(){var items=D.reader.entries.length+D.cuneiform.items.length;
 var lines=0,eng=0;
 D.reader.entries.forEach(function(e){lines+=e[5];eng+=e[8]==="catalogue"?0:e[6];});
 D.cuneiform.items.forEach(function(it){lines+=(it.lines||[]).length;
  if(it.english_kind!=="catalogue")eng+=(it.lines||[]).filter(function(l){return l[2]&&l[5]!=="de";}).length;});
 return{items:items,indexItems:D.reader.entries.length,cuneiformItems:D.cuneiform.items.length,lines:lines,eng:eng};}
function mediaSplit(){var supp={};["med_epic-of-gilgamesh-standard-babylonian_01","med_queens-pyramids-abusir-dahshur_02","med_pyramid-of-pepi-i_01","med_palaeolithic-admixture-neanderthal-denisovan-modern-humans_02","med_baghdad-battery_02","med_oscan-tabula-bantina-bronze-law-tablet_02","med_minor-pyramids-zawyet-el-aryan-sinki_01","med_tomb-of-genghis-khan_01","med_abu-hureyra-foraging-to-farming-transition_01","med_piri-reis-map-1513_01","med_schoningen-spears_02","med_epi-olmec-cascajal-block_03","med_jebel-irhoud-contemporary-singa-calvarium-sudan_01"].forEach(function(id){supp[id]=1;});
 var withheld={"madjedbebe-rock-shelter":1}; /* core layer only: 1,249 counted = 1,235 shown + 12 suppressed + 1 withheld + 1 NC not displayed; record photographs (429) are a separate denominator, see footer */
 var counted=0,shown=0,suppressed=0,shownRecords=0;
 D.order.forEach(function(r){var recShown=0;
  ((r.detail||{}).media||[]).forEach(function(m){counted++;
   if(supp[m.id]||withheld[r.id])suppressed++;else{shown++;recShown++;}});
  if(recShown)shownRecords++;});
 return{counted:counted,shown:shown,suppressed:suppressed,shownRecords:shownRecords};}
function metrics(){var C=D.claims,R=D.order,S=Object.keys(D.sources).map(function(k){return D.sources[k];});
 var ST=D.structural;
 var byCls={};C.forEach(function(c){byCls[c.evidence_classification]=(byCls[c.evidence_classification]||0)+1;});
 var est=C.filter(function(c){return c.evidence_classification==="ESTABLISHED";});
 var singleEst=est.filter(function(c){return claimProv(c).counted.length===1;}).length;
 var distinctEst=est.filter(function(c){return claimProv(c).distinct<2;}).length;
 var eq=establishedQueues();
 var singleDom=eq.singleDomain;
 var onePub=eq.onePublisher;
 var bgOnly=C.filter(function(c){var p=claimProv(c);return p.counted.length===0&&p.bg>0&&["ESTABLISHED","STRONGLY_SUPPORTED","PROVISIONAL","HYPOTHESIS"].indexOf(c.evidence_classification)>-1;}).length;
 var bgQuar=C.filter(function(c){return c.grade_regrade==="background_only_quarantine";}).length;
 var demoted=C.filter(function(c){return c.grade_regrade==="single_source_demotion";}).length;
 var sameWorkDemoted=C.filter(function(c){return c.grade_regrade==="same_work_demotion";}).length;
 var bgCite=C.filter(function(c){return claimProv(c).bg>0;}).length;
 var thin=C.filter(function(c){return String(c.classification_rationale||"").length<40;}).length;
 var relBy={};D.rels.forEach(function(r){relBy[r.relationship_type]=(relBy[r.relationship_type]||0)+1;});
 var located=R.filter(function(r){return r.latitude!=null&&r.longitude!=null;});
 var prec={};located.forEach(function(r){prec[r.coordinate_precision]=(prec[r.coordinate_precision]||0)+1;});
 var tm=R.filter(function(r){return r.text_metadata;});
 var dec={};tm.forEach(function(r){dec[r.text_metadata.decipherment_status]=(dec[r.text_metadata.decipherment_status]||0)+1;});
 var mats=[],matRec=0;R.forEach(function(r){var m=r.materials||[];if(m.length)matRec++;m.forEach(function(x){mats.push(String(x));});});
 var distinctMat={};mats.forEach(function(x){distinctMat[x]=1;});
 var datings=[];R.forEach(function(r){((r.detail||{}).datings||[]).forEach(function(d){datings.push(d);});});
 var proseOnly=datings.filter(function(d){return d.start_year==null||d.end_year==null;}).length;
 var mediaAll=[];R.forEach(function(r){((r.detail||{}).media||[]).forEach(function(m){mediaAll.push(m);});});
 var saMismatch=mediaAll.filter(function(m){var d=licenceDerive(m.licence_code);return !!m.share_alike_required!==d.shareAlike;}).length;
 var rt=readerTotals(),ms=mediaSplit();
 var rockIds=ST.rock_art_candidates.record_ids||[];
 var rows=[
 ["Claims by classification",Object.keys(byCls).sort().map(function(k){return k.replace(/_/g," ")+" "+frac(byCls[k],C.length);}).join(" · "),"shipped claims"],
 ["Single-source ESTABLISHED",frac(singleEst,est.length)+" ESTABLISHED claims ("+frac(singleEst,C.length)+" claims overall — both denominators, reconciled)","counted (non-background) sources per claim; "+n(demoted)+" single-source claims demoted 28 Dec 2026 (independence still not assessed)"],
 ["ESTABLISHED on one distinct work",frac(distinctEst,est.length)+" ESTABLISHED claims; "+n(sameWorkDemoted)+" demoted 29 Dec 2026 for resting on one distinct work","distinct works by DOI / normalised URL / title+publisher union-find, empty URL excluded from identity"],
 ["Single-domain / one-publisher ESTABLISHED (never called independence)",frac(singleDom,est.length)+" single-domain · "+frac(onePub,est.length)+" one-publisher","distinct counted source domains / publishers per claim; same live derivation as the Provenance backfill queue"],
 ["Background-citing claims; background-only graded",frac(bgCite,C.length)+" citing · "+frac(bgOnly,C.length)+" background-only graded (must stay 0) · "+frac(bgQuar,C.length)+" background-only quarantined 28 Dec 2026","background = community-hub tier label; graded = Established/Strongly supported/Provisional/Hypothesis"],
 ["Thin rationales (<40 characters)",frac(thin,C.length),"classification_rationale length"],
 ["Sources with DOI / authors byline / year / URL; empty URL",frac(S.filter(function(s){return s.doi;}).length,S.length)+" DOI · "+frac(S.filter(function(s){return s.citation_byline;}).length,S.length)+" byline · "+frac(S.filter(function(s){return s.year;}).length,S.length)+" year · "+frac(S.filter(function(s){return s.url;}).length,S.length)+" URL · "+frac(S.filter(function(s){return !s.url;}).length,S.length)+" empty URL","shipped sources; seed↔bundle reconciliation in the structural shard"],
 ["Pinpoint page/section/figure citations",frac(C.filter(function(c){return c.pinpoint||c.pinpoint_citation;}).length,C.length),"derived from the pinpoint field on claims — absent field counts 0 by derivation, shown not omitted"],
 ["Structured positions; records not_assessed",frac(ST.positions.structured_records,R.length)+" structured · "+frac(ST.positions.not_assessed_records,R.length)+" not_assessed","structural shard positions block; queue: disputed-grade records, then disputed-claim count, then civilisation records"],
 ["Datings with a machine-parsed span; prose-only",frac(datings.length-proseOnly,datings.length)+" with span · "+frac(proseOnly,datings.length)+" prose-only","spans machine-parsed, unreviewed; no span rather than a wrong span; competing ± datings stay prose"],
 ["date_type / method_family / dated-material relation recorded",frac(datings.filter(function(d){return d.date_type;}).length,datings.length)+" date_type · "+frac(datings.filter(function(d){return d.method_family;}).length,datings.length)+" method_family · "+frac(datings.filter(function(d){return d.dated_material_relation;}).length,datings.length)+" dated-material relation — not_recorded; method prose shown verbatim where held","derived from the named structured fields on datings"],
 ["Located records; precision mix; unlocated reason recorded",frac(located.length,R.length)+" located ("+Object.keys(prec).map(function(k){return k.replace(/_/g," ")+" "+n(prec[k]);}).join(", ")+") · reason recorded "+frac(R.filter(function(r){return r.latitude==null&&r.unlocated_reason;}).length,R.length-located.length),"location role and uncertainty radius: not_recorded — a radius only where a source states it"],
 ["Excavation context: structured beside prose",frac(ST.context_counts.structured,R.length)+" fully structured · excavation prose "+frac(ST.context_counts.excavation_prose,R.length)+" · when-discovered prose "+frac(ST.context_counts.when_discovered_prose,R.length)+" · holding institution (text_metadata) "+frac(ST.context_counts.holding_institution_text_metadata,R.length),"structured context is not_recorded until sourced extraction; prose is labelled as prose, never “not recorded” where prose exists"],
 ["Media counted; shown; suppressed; exact tablet photos; NC share",frac(ms.counted,ms.counted)+" counted · "+frac(ms.shown,ms.counted)+" shown on "+n(ms.shownRecords)+" records · "+frac(ms.suppressed,ms.counted)+" suppressed/withheld (never displayed or exported) · "+frac(D.nc.photographed,D.nc.total)+" exact tablet photos · "+frac(D.nc.nc_photographs,D.nc.photographed)+" of those NC","shown = counted minus suppressed same/wrong pictures minus withheld-record media, derived from the structural shard list"],
 ["Licence derivation: share-alike mismatches",frac(saMismatch,mediaAll.length)+" stored share-alike flags disagree with their licence code (derivation overrides, counted here)","photographer / rights holder / licence-checked date: not_recorded unless extracted verbatim; commercial_safe is derived-from-code, not per-item verification"],
 ["Reader items; lines; English lines",frac(rt.items,rt.items)+" reader items = "+n(rt.indexItems)+" index entries + "+n(rt.cuneiformItems)+" cuneiform-full items (never independent works) · "+n(rt.lines)+" lines · "+n(rt.eng)+" with English","derived live: index entries + cuneiform-full items; catalogue lines never counted as English; distinct compositions not_assessed"],
 ["Translator / transliteration scheme recorded (reader items)",frac(ST.reader_field_counts.translator_recorded,rt.items)+" translator · "+frac(ST.reader_field_counts.transliteration_scheme_recorded,rt.items)+" scheme · five-layer object "+frac(ST.reader_field_counts.layers_object,rt.items),"counted over reader shards + cuneiform-full; translator only from the translator field, scheme only from transliteration_scheme"],
 ["Translator citation (text_metadata layer)",frac(tm.filter(function(r){return r.text_metadata.translator_citation;}).length,tm.length)+" citation held · checked: not_recorded in shipped fields","citation is not verification; accuracy not independently checked"],
 ["Decipherment mix; undeciphered with translation",Object.keys(dec).map(function(k){return k+" "+frac(dec[k],tm.length);}).join(" · ")+" · undeciphered-with-translation "+frac(tm.filter(function(r){return r.text_metadata.decipherment_status==="undeciphered"&&r.text_metadata.translator_citation;}).length,tm.length)+" (must stay 0)","text_metadata layer only"],
 ["Relationships by type",Object.keys(relBy).sort().map(function(k){return k.replace(/_/g," ")+" "+frac(relBy[k],D.rels.length);}).join(" · ")+" · stratigraphically_above "+frac(relBy.stratigraphically_above||0,D.rels.length),"asserted edges, not computed"],
 ["Artefact candidates with structured catalogue data","tablet slots "+frac(D.nc.total,D.nc.total)+" ("+n(D.nc.photographed)+" exact photos) · catalogue_id "+frac(tm.filter(function(r){return r.text_metadata.catalogue_id;}).length,tm.length)+" of text_metadata · entity_scope assessed "+frac(ST.entity_scope.assessed,R.length),"absence means not catalogued in the Atlas"],
 ["Rock-art candidates (labelled not a census)",frac(rockIds.length,R.length)+" keyword candidates from title/summary mentions, Phaistos Disc removed as a false positive","membership reviewed before coverage is quoted; not a census"],
 ["Independently reviewed; expert-reviewed",frac(ST.review_status.independently_reviewed,R.length)+" · "+frac(ST.review_status.expert_reviewed,R.length),"structural shard review_status — review counts only with a stored intake record naming the reviewer"],
 ["entity_scope assessed",frac(ST.entity_scope.assessed,R.length)+" — civilisation records are the first queue","structural shard entity_scope; never title-guessed"],
 ["Independence assessed",frac(C.filter(function(c){return c.independence_assessed;}).length,C.length)+" claims","derived from the independence_assessed field — assessment needs an opened comparison record"],
 ["Materials as recorded (unnormalised)",frac(matRec,R.length)+" records · "+n(mats.length)+" entries · "+n(Object.keys(distinctMat).length)+" distinct raw strings · mapped "+frac((ST.materials||{}).mapped||0,mats.length),"presence is not provenance; provenance only via material_source edges ("+frac(relBy.material_source||0,D.rels.length)+")"],
 ["Corrections ledger",n(ST.corrections.length)+" entries since 28 December 2026; "+n(ST.corrections.filter(function(c){return c.severity==="substantive";}).length)+" substantive","append-only lazy shard; see Corrections tab"],
 ["Review status",SHORT,"build "+BUILD]
 ];
 return rows;}
function style(){if(document.getElementById("ac-style"))return;var s=document.createElement("style");s.id="ac-style";
 s.textContent=".ac-wrap{position:fixed;inset:0;z-index:145;background:var(--bg,#f4ecd8);color:var(--ink,#241a10);overflow:auto;padding:14px 14px calc(84px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));font:inherit;box-sizing:border-box}.ac-in{max-width:980px;margin:0 auto}.ac-wrap h2{font-size:1.5rem;margin:.2em 0}.ac-wrap h3{margin:1.1em 0 .4em}.ac-dim{color:var(--ink3,#6b5a43);font-size:.88rem}.ac-card{border:1px solid var(--bronze-dim,#b49b6d);border-radius:14px;padding:12px;margin:10px 0;background:var(--panel,#fffaf0)}.ac-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.ac-tabs button,.ac-btn{border:1px solid var(--bronze-dim,#b49b6d);background:transparent;color:inherit;border-radius:999px;padding:8px 13px;font:inherit;cursor:pointer;min-height:44px}.ac-tabs button[aria-selected=true]{background:var(--gold,#b8862f);color:#fff;font-weight:700}.ac-btn[data-lens][aria-pressed=true]{background:var(--gold,#b8862f);color:#fff;font-weight:700;box-shadow:inset 0 0 0 2px var(--ink,#241a10);text-decoration:underline;text-underline-offset:3px}.ac-pill{display:inline-block;border:1px solid currentColor;border-radius:999px;padding:2px 9px;font-size:.78rem;line-height:1.45;white-space:normal;overflow-wrap:anywhere;max-width:100%}.ac-pill[data-grade-regrade]{padding:8px 12px;border-radius:14px;line-height:1.5}.ac-chips{display:flex;flex-wrap:wrap;gap:6px}.ac-chips span{border:1px dashed var(--bronze-dim,#b49b6d);border-radius:8px;padding:3px 8px;font-size:.82rem}.ac-wrap table{display:table;width:100%;table-layout:fixed;max-width:100%;border-collapse:collapse;font-size:.92rem}.ac-wrap td,.ac-wrap th{border-bottom:1px solid var(--bronze-dim,#b49b6d);padding:7px 6px;text-align:left;vertical-align:top;overflow-wrap:anywhere;word-break:normal;hyphens:none;min-width:0}.ac-row label:has(>input[type=checkbox]){display:flex;align-items:center;gap:10px;flex:1 1 100%;min-height:44px}.ac-row label input[type=checkbox]{width:24px;height:24px;flex:0 0 auto}.ac-wrap select,.ac-wrap input,.ac-wrap textarea{font:inherit;padding:9px;border-radius:10px;border:1px solid var(--bronze-dim,#b49b6d);background:var(--panel,#fffaf0);color:inherit;max-width:100%;box-sizing:border-box}.ac-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.ac-row label{flex:1 1 220px;min-width:0}.ac-row label select,.ac-row label input{width:100%}.ac-bar{height:10px;border-radius:5px;background:repeating-linear-gradient(45deg,var(--gold,#b8862f) 0 6px,transparent 6px 12px);border:1px solid var(--bronze-dim,#b49b6d);min-width:40px}.ac-close{position:static;float:none;flex:0 0 auto}@media(max-width:560px){.ac-wrap{padding:10px 10px calc(90px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}.ac-wrap table{font-size:.84rem}.ac-wrap td,.ac-wrap th{padding:6px 5px}.ac-wrap table.ac-registry{font-size:.76rem}.ac-wrap table.ac-registry td,.ac-wrap table.ac-registry th{padding:5px 3px;overflow-wrap:break-word}.ac-row label{flex:1 1 100%}}";
 document.head.appendChild(s);}
var pendingScrollBody=false;
function shell(tab,body,isLoading){style();if(window.__atlasCloseSheets)window.__atlasCloseSheets();var el=document.getElementById("academic-overlay");
 if(!el){el=document.createElement("div");el.id="academic-overlay";el.className="ac-wrap";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","Evidence Explorer and academic layer");document.body.appendChild(el);}
 var tabs=[["explorer","Evidence Explorer"],["health","Coverage & quality"],["provenance","Provenance"],["dating","Dating, context & map"],["objects","Objects & texts"],["compare","Compare & debate"],["corrections","Corrections"],["standards","Standards & export"],["lab","Session notebook"]];
 el.innerHTML='<div class="ac-in"><button class="ac-btn ac-close" id="ac-close">Close ✕</button><p class="ac-dim">The Antiquity Compendium: The Old World Vault (Omnia Antiqua) · build '+esc(BUILD)+'</p><h2>Evidence Explorer &amp; academic layer</h2><p>'+esc(HONESTY)+'</p><nav class="ac-tabs" role="tablist">'+tabs.map(function(t){return '<button role="tab" data-ac-tab="'+t[0]+'" aria-selected="'+(t[0]===tab)+'">'+t[1]+"</button>";}).join("")+'</nav><div id="ac-body">'+body+"</div></div>";
 el.hidden=false;
 el.querySelector("#ac-close").onclick=function(){el.hidden=true;};
 el.querySelectorAll("[data-ac-tab]").forEach(function(b){b.onclick=function(){pendingScrollBody=true;open(b.getAttribute("data-ac-tab"));};});
 if(pendingScrollBody&&!isLoading){var bd=el.querySelector("#ac-body");el.scrollTop=bd?Math.max(0,bd.offsetTop-8):0;pendingScrollBody=false;}else if(!pendingScrollBody){el.scrollTop=0;}return el;}
function download(name,text,type){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:type||"application/json"}));a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},4000);}
function sha256(text){if(!(window.crypto&&crypto.subtle))return Promise.resolve("not_recorded");return crypto.subtle.digest("SHA-256",new TextEncoder().encode(text)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0");}).join("");});}
function regradePill(cl){
 if(cl.grade_regrade==="background_only_quarantine")return '<p><span class="ac-pill" data-grade-regrade="background_only_quarantine">Quarantined 28 Dec 2026 — background references only; confidence grade withdrawn'+(cl.evidence_classification==="UNKNOWN"?"":"; status retained, not counted as graded evidence")+'</span></p>';
 if(cl.grade_regrade==="single_source_demotion")return '<p><span class="ac-pill" data-grade-regrade="single_source_demotion">Demoted 28 Dec 2026 — single counted source; Established requires at least two counted sources (independence not assessed)</span></p>';
 if(cl.grade_regrade==="provenance_split_20261230")return '<p><span class="ac-pill" data-grade-regrade="provenance_split_20261230">Split 30 Dec 2026 — provenance check</span></p>';
 if(cl.grade_regrade==="provenance_demotion_20261230")return '<p><span class="ac-pill" data-grade-regrade="provenance_demotion_20261230">Demoted 30 Dec 2026 — provenance check did not show a second counted source</span></p>';
 if(cl.grade_regrade==="same_work_demotion")return '<p><span class="ac-pill" data-grade-regrade="same_work_demotion">Demoted 29 Dec 2026 — counted entries are one distinct work; Established requires at least two distinct works (independence not assessed)</span></p>';
 return "";}
function claimCard(cl,full){var r=D.records[cl.record_id];var p=claimProv(cl);
 var srcs=p.links.slice().sort(function(a,b){return (a.source_tier==="community_hub")-(b.source_tier==="community_hub");}).map(function(s){
  return '<li><strong>'+esc(s.title||"not_recorded")+'</strong> — '+esc(s.institution_or_publisher||"not_recorded")+(s.year?" ("+esc(s.year)+")":" (year not_recorded)")+'<br><span class="ac-dim">'+esc(tierLabel(s.source_tier))+' · DOI: '+esc(s.doi||"not_recorded")+' · pinpoint: not_recorded · retraction status: not checked · licence: '+esc(s.licence_name||"not_recorded")+' (verification not_recorded) · cited by '+frac((D.reverse[s.id]||[]).length,D.claims.length)+' claims</span>'+(s.establishes?'<br>What it establishes, as recorded: '+esc(s.establishes):"")+(s.url?'<br><a href="'+esc(s.url)+'" target="_blank" rel="noopener">Linked source ↗</a> <span class="ac-dim">(linked source — opened-evidence record: not_recorded)</span>':"")+"</li>";}).join("");
 return '<article class="ac-card"><p class="ac-dim">'+esc(r.title)+' · '+esc(r.collection)+' · record grade '+esc(r.grade.replace(/_/g," "))+' · most cautious primary-evidence claim '+esc(r.summary_classification.replace(/_/g," "))+' · contains '+n(disputedCount(r))+" disputed claims of "+n(r.claims.length)+(r.claims.some(function(c){return c.evidence_classification==="RETRACTED";})?" · contains "+n(r.claims.filter(function(c){return c.evidence_classification==="RETRACTED";}).length)+" retracted claims":"")+'</p><p><strong>'+esc(cl.evidence_classification.replace(/_/g," "))+"</strong> · "+esc(String(cl.claim_type||"").replace(/_/g," "))+"</p>"+regradePill(cl)+"<p>"+esc(cl.statement)+"</p>"+chips(cl)+provLine(cl)+
 (full?'<p><strong>Rationale as recorded:</strong> '+esc(cl.classification_rationale||"not_recorded")+'</p><p class="ac-dim">'+esc(SHORT)+'</p><h4>Sources — counted first, background last</h4><ul>'+srcs+'</ul><div class="ac-row"><button class="ac-btn" data-ac-cite="'+esc(cl.record_id)+":"+cl.ordinal+'">Copy citation</button><button class="ac-btn" data-ac-report="'+esc(cl.record_id)+":"+cl.ordinal+'">Report an error</button><button class="ac-btn" data-ac-save="'+esc(cl.record_id)+":"+cl.ordinal+'">Save as notebook question</button></div><p class="ac-dim" data-ac-ref></p>':
 '<button class="ac-btn" data-ac-claim="'+esc(cl.record_id)+":"+cl.ordinal+'">Research this claim</button>')+"</article>";}
function findClaim(key){var i=key.lastIndexOf(":");var rid=key.slice(0,i),ord=+key.slice(i+1);return D.records[rid].claims[ord-1];}
function bindClaimButtons(root){root.querySelectorAll("[data-ac-claim]").forEach(function(b){b.onclick=function(){var cl=findClaim(b.getAttribute("data-ac-claim"));lens="research";renderExplorer(cl);};});
 root.querySelectorAll("[data-ac-cite]").forEach(function(b){b.onclick=function(){var cl=findClaim(b.getAttribute("data-ac-cite"));var r=D.records[cl.record_id];
  sha256(cl.statement).then(function(h){var ref=cl.record_id+"#c"+cl.ordinal+"@"+h.slice(0,8);
   var txt="“"+cl.statement+"” — "+r.title+", The Antiquity Compendium: The Old World Vault (Omnia Antiqua), build "+BUILD+", claim "+ref+", classification "+cl.evidence_classification+". Sources: "+claimProv(cl).links.map(function(s){return (s.title||"not_recorded")+" ("+(s.institution_or_publisher||"not_recorded")+(s.doi?", DOI "+s.doi:"")+")";}).join("; ")+". "+SHORT+" Dataset licence: not yet set by owner.";
   if(navigator.clipboard)navigator.clipboard.writeText(txt);b.textContent="Citation copied ✓";});};});
 root.querySelectorAll("[data-ac-report]").forEach(function(b){b.onclick=function(){open("corrections",findClaim(b.getAttribute("data-ac-report")));};});
 root.querySelectorAll("[data-ac-save]").forEach(function(b){b.onclick=function(){var cl=findClaim(b.getAttribute("data-ac-save"));lab.push({kind:"question",text:"What sourced evidence would move this claim? "+cl.statement,record:cl.record_id,build:BUILD,claims:D.claims.length,records:D.order.length,saved:new Date().toISOString()});b.textContent="Saved to session notebook ✓";};});}
function filteredClaims(){var q=filters.q.toLowerCase();
 var list=D.claims.filter(function(cl){if(filters.cls&&cl.evidence_classification!==filters.cls)return false;
  if(filters.type&&cl.claim_type!==filters.type)return false;
  if(filters.coll&&cl.collection!==filters.coll)return false;
  if(q&&(cl.statement+" "+D.records[cl.record_id].title).toLowerCase().indexOf(q)===-1)return false;
  var p=claimProv(cl);if(filters.single&&p.counted.length!==1)return false;if(filters.bg&&p.bg===0)return false;
  if(filters.tier&&!p.links.some(function(s){return s.source_tier===filters.tier;}))return false;
  return true;});
 if(filters.sort==="classification")list.sort(function(a,b){return a.evidence_classification.localeCompare(b.evidence_classification)||a.record_id.localeCompare(b.record_id)||a.ordinal-b.ordinal;});
 else if(filters.sort==="disputed")list.sort(function(a,b){return disputedCount(D.records[b.record_id])-disputedCount(D.records[a.record_id])||a.record_id.localeCompare(b.record_id);});
 else list.sort(function(a,b){return D.records[a.record_id].title.localeCompare(D.records[b.record_id].title)||a.ordinal-b.ordinal;});
 return list;}
function queues(){var C=D.claims;
 return[
 ["Contested & superseded",C.filter(function(c){return["DISPUTED","HYPOTHESIS","RETRACTED","SUPERSEDED"].indexOf(c.evidence_classification)>-1;}),"A cited source characterising the field, or a retraction/supersession notice, would move these."],
 ["Single-source ESTABLISHED",C.filter(function(c){return c.evidence_classification==="ESTABLISHED"&&claimProv(c).counted.length===1;}),"Must stay empty: single-source Established claims were demoted to Strongly supported on 28 Dec 2026."],
 ["ESTABLISHED on one distinct work",C.filter(function(c){return c.evidence_classification==="ESTABLISHED"&&claimProv(c).distinct<2;}),"Must stay empty: 7 such claims were demoted on 29 Dec 2026. A second distinct work would be needed before any could return to Established."],
 ["Background-only quarantined",C.filter(function(c){return c.grade_regrade==="background_only_quarantine";}),"Confidence grades withdrawn 28 Dec 2026 because every linked source is a background reference. A counted source would be needed before any grade could be restored."],
 ["Background-citing",C.filter(function(c){return claimProv(c).bg>0;}),"Replacing the background reference with a counted source would move these."],
 ["Thin rationales",C.filter(function(c){return String(c.classification_rationale||"").length<40;}),"A rationale tied to what each source establishes would move these."],
 ["Retracted & superseded",C.filter(function(c){return c.evidence_classification==="RETRACTED"||c.evidence_classification==="SUPERSEDED";}),"Kept visible with rationale; a retraction-notice source is linked where held."]];}
function pagerHtml(total){var pages=Math.max(1,Math.ceil(total/PAGE_SIZE));
 if(page>=pages)page=pages-1;if(page<0)page=0;
 return '<div class="ac-row"><button class="ac-btn" data-page="prev"'+(page===0?" disabled":"")+'>← Previous</button><span>Page '+n(page+1)+' of '+n(pages)+' · '+n(total)+' claims</span><button class="ac-btn" data-page="next"'+(page>=pages-1?" disabled":"")+'>Next →</button><button class="ac-btn" id="ac-export-filtered">Export filtered claims (JSON)</button></div>';}
function renderExplorer(focusClaim){var clsOpts=[""].concat(Array.from(new Set(D.claims.map(function(c){return c.evidence_classification;}))).sort());
 var typeOpts=[""].concat(Array.from(new Set(D.claims.map(function(c){return c.claim_type;}))).sort());
 var collOpts=[""].concat(Array.from(new Set(D.order.map(function(r){return r.collection;}))).sort());
 var tierOpts=["","peer_reviewed","primary_institutional","community_hub","aggregator"];
 var head='<div class="ac-row" role="group" aria-label="Lens">'+[["explore","Explore"],["research","Research"],["investigate","Investigate"]].map(function(l){return '<button class="ac-btn" data-lens="'+l[0]+'" aria-pressed="'+(lens===l[0])+'">'+(lens===l[0]?"● ":"")+l[1]+"</button>";}).join("")+'</div><p class="ac-dim">One database, three depths. The active lens is filled and underlined. Investigate never re-grades. Filters are preserved across lenses.</p>';
 var form='<form id="ac-filters" class="ac-row"><label>Classification <select name="cls">'+clsOpts.map(function(o){return '<option value="'+esc(o)+'"'+(filters.cls===o?" selected":"")+">"+(o?esc(o.replace(/_/g," ")):"All")+"</option>";}).join("")+'</select></label><label>Type <select name="type">'+typeOpts.map(function(o){return '<option value="'+esc(o)+'"'+(filters.type===o?" selected":"")+">"+(o?esc(o.replace(/_/g," ")):"All")+"</option>";}).join("")+'</select></label><label>Collection <select name="coll">'+collOpts.map(function(o){return '<option value="'+esc(o)+'"'+(filters.coll===o?" selected":"")+">"+(o?esc(o):"All")+"</option>";}).join("")+'</select></label><label>Source tier (label only) <select name="tier">'+tierOpts.map(function(o){return '<option value="'+esc(o)+'"'+(filters.tier===o?" selected":"")+">"+(o?esc(tierLabel(o)):"All")+"</option>";}).join("")+'</select></label><label>Sort <select name="sort">'+[["record","Record title"],["classification","Classification"],["disputed","Most disputed record first"]].map(function(o){return '<option value="'+o[0]+'"'+(filters.sort===o[0]?" selected":"")+">"+o[1]+"</option>";}).join("")+'</select></label><label>Search <input name="q" value="'+esc(filters.q)+'" placeholder="claim or record"></label><label><input type="checkbox" name="single"'+(filters.single?" checked":"")+'> Single counted source</label><label><input type="checkbox" name="bg"'+(filters.bg?" checked":"")+'> Cites background</label><button class="ac-btn" type="submit">Apply filters</button></form>';
 var body="",currentList=null;
 if(lens==="investigate"){body=queues().map(function(qq,i){return '<div class="ac-card"><h3>'+esc(qq[0])+"</h3><p>"+frac(qq[1].length,D.claims.length)+" claims. "+esc(qq[2])+'</p><button class="ac-btn" data-queue="'+i+'">Open queue</button></div>';}).join("")+
  '<div class="ac-card"><h3>Context not structured; undeciphered writing</h3><p>Context fully structured on '+frac(D.structural.context_counts.structured,D.order.length)+' records; excavation prose held on '+frac(D.structural.context_counts.excavation_prose,D.order.length)+'. Undeciphered text_metadata records: '+frac(D.order.filter(function(r){return r.text_metadata&&r.text_metadata.decipherment_status==="undeciphered";}).length,D.order.filter(function(r){return r.text_metadata;}).length)+' — sign shapes only, no quoted translation excerpt is claimed.</p></div>';
  if(queue!=null){var qq=queues()[queue];currentList=qq[1];
   body+="<h3>"+esc(qq[0])+" — "+n(qq[1].length)+" claims</h3>"+pagerHtml(qq[1].length)+qq[1].slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).map(function(cl){return claimCard(cl,false);}).join("")+pagerHtml(qq[1].length);}}
 else if(lens==="research"&&focusClaim){body=claimCard(focusClaim,true);}
 else{var list=filteredClaims();currentList=list;
  body="<p>"+frac(list.length,D.claims.length)+" claims match.</p>"+(list.length?pagerHtml(list.length)+list.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).map(function(cl){return claimCard(cl,lens==="research");}).join("")+pagerHtml(list.length):
  '<div class="ac-card"><p>The evidence in the Atlas does not allow a confident answer to that filter combination — 0 claims match. Absence here is not absence in history.</p></div>');}
 var el=shell("explorer",head+form+body);
 el.querySelectorAll("[data-lens]").forEach(function(b){b.onclick=function(){lens=b.getAttribute("data-lens");page=0;pendingScrollBody=true;renderExplorer(focusClaim);};});
 el.querySelectorAll("[data-queue]").forEach(function(b){b.onclick=function(){queue=+b.getAttribute("data-queue");page=0;pendingScrollBody=true;renderExplorer();};});
 el.querySelectorAll("[data-page]").forEach(function(b){b.onclick=function(){page+=b.getAttribute("data-page")==="next"?1:-1;renderExplorer(focusClaim);};});
 var exp=el.querySelector("#ac-export-filtered");
 if(exp&&currentList)exp.onclick=function(){download("atlas-filtered-claims.json",JSON.stringify({build:BUILD,honesty:HONESTY,filters:filters,count:currentList.length,
  claims:currentList.map(function(cl){var p=claimProv(cl);return{record_id:cl.record_id,ordinal:cl.ordinal,statement:cl.statement,
   classification:cl.evidence_classification,claim_type:cl.claim_type,counted_sources:p.counted.length,
   publishers:p.publishers,distinct_works:p.distinct,background_not_counted:p.bg,
   sources:p.links.map(function(s){return{id:s.id,title:s.title||"not_recorded",publisher:s.institution_or_publisher||"not_recorded",doi:s.doi||"not_recorded",tier_label:tierLabel(s.source_tier)};})};})},null,2));};
 el.querySelector("#ac-filters").onsubmit=function(e){e.preventDefault();var f=e.target;filters={cls:f.cls.value,type:f.type.value,coll:f.coll.value,q:f.q.value,single:f.single.checked,bg:f.bg.checked,tier:f.tier.value,sort:f.sort.value};queue=null;page=0;if(lens==="investigate")lens="explore";renderExplorer();};
 bindClaimButtons(el);}

/* v308 Coverage Ledger (lane10): denominators and blanks, Charter/academic
   layer only, lazy shard, no score, no percentage-complete for world history. */
function coverageLedgerHtml(){
 var L=D.structural&&D.structural.coverage_ledger; if(!L) return "";
 var colls=["civilisation","discovery","humans","technology","texts","unresolved"];
 var h='<div class="ac-card" id="coverage-ledger"><h3>Coverage Ledger</h3>'
 +'<p>'+esc(L.principle)+' Build '+esc(L.build)+' · '+n(L.records)+' records · '+n(L.claims)+' claims · '+n(L.sources)+' sources · '+n(L.relationships)+' relationships · '+n(L.media)+' counted media.</p>'
 +'<h4>Region × collection (ADMITTED records; multi-region/unlocated is its own row)</h4>'
 +'<div style="overflow-x:auto"><table><tr><th>Region</th>'+colls.map(function(c){return '<th>'+c+'</th>';}).join("")+'<th>Total</th></tr>';
 Object.keys(L.region_collection_matrix).forEach(function(reg){
   var row=L.region_collection_matrix[reg],tot=0;
   h+='<tr><th style="text-align:left">'+esc(reg)+'</th>'+colls.map(function(c){tot+=row[c]||0;return '<td>'+n(row[c]||0)+'</td>';}).join("")+'<td><strong>'+n(tot)+'</strong></td></tr>';
 });
 h+='</table></div><h4>Periods by dating start (no-date is debt, not absence)</h4><ul>'
   +Object.keys(L.periods).map(function(k){return '<li>'+esc(k)+': '+n(L.periods[k])+' of '+n(L.records)+'</li>';}).join("")+'</ul>'
   +'<h4>Source ledger</h4><p>Tier mix: '+Object.keys(L.source_tiers).map(function(k){return esc(k)+' '+n(L.source_tiers[k])+' of '+n(L.sources);}).join(' · ')+'.</p>'
   +'<h4>Debt ledger</h4><p>Unlocated records: '+n(L.unlocated)+' of '+n(L.records)+' · photoless honest plates: '+n(L.photoless)+' · thin records (≤12 claims): '+n(L.thin_le12.length)+'.</p>'
   +'<p>Top countries: '+L.top_countries.map(function(x){return esc(x[0])+' '+n(x[1]);}).join(' · ')+'.</p>'
   +'<h4>Lane board</h4><p>'+L.lane_board.map(function(x){return 'Lane '+x.lane+' '+x.state;}).join(' · ')+'.</p>'
   +'<p>Swarm v308: '+n(L.swarm_v309.ready_integrated)+' ready records integrated · '+n(L.swarm_v309.held)+' held · '
   +n(L.swarm_v309.enrichment_claims)+' enrichment claims · '+n(L.swarm_v309.relationships_added)+' relationships added · '
   +'Established claims surviving lane48 caps: '+n(L.swarm_v309.established_claims_surviving_caps_total_lane48)+'.</p></div>';
 return h;
}

function renderHealth(){var rows=metrics();var ST=D.structural;var bundleSources=Object.keys(D.sources).length;
 shell("health","<h3>Coverage &amp; quality — derived live, poor numbers shown</h3><p>Every metric carries its denominator, definition and layer. Audit-state rows were checked inside the AI-assisted pipeline, not independent peer review. No composite score, no independence percentage, no consensus percentage, no civilisation ranking is shown — ever.</p><table><tr><th>Metric</th><th>Value (with denominator)</th><th>Definition / layer</th></tr>"+rows.map(function(r){return "<tr><td>"+esc(r[0])+"</td><td>"+esc(r[1])+"</td><td>"+esc(r[2])+"</td></tr>";}).join("")+"</table>"+coverageLedgerHtml()+"<p>Seed↔bundle source reconciliation: retired in v308 (stale snapshot, lane02) — bundle "+n(bundleSources)+" sources counted live. Records independently reviewed: "+frac(ST.review_status.independently_reviewed,D.order.length)+". Expert-reviewed: "+frac(ST.review_status.expert_reviewed,D.order.length)+".</p>");}
function genealogy(){var S=Object.keys(D.sources).map(function(k){return D.sources[k];});
 function groups(keyFn){var g={};S.forEach(function(s){var k=keyFn(s);if(!k)return;(g[k]=g[k]||[]).push(s);});return Object.keys(g).filter(function(k){return g[k].length>1;}).map(function(k){return[k,g[k]];});}
 return{sameDoi:groups(function(s){return s.doi?"doi:"+s.doi.toLowerCase():"";}),
  sameUrl:groups(function(s){return s.url?"url:"+normUrl(s.url):"";}),
  sameTitle:groups(function(s){return (s.title||"").toLowerCase()+"|"+(s.institution_or_publisher||"").toLowerCase();}),
  pubs:groups(function(s){return s.institution_or_publisher;}),
  doms:groups(function(s){return s.domain;})};}
function renderProvenance(){var g=genealogy();var S=Object.keys(D.sources).length;var eq=establishedQueues();var estN=eq.established;var emptyUrl=Object.keys(D.sources).filter(function(k){return !D.sources[k].url;}).length;
 var indep=D.claims.filter(function(c){return c.independence_assessed;}).length;
 shell("provenance","<h3>Provenance &amp; source genealogy</h3><p>Edges exist only where mechanically provable: same work (identical DOI, else normalised URL, else title+publisher — basis recorded), shared publisher, shared domain. Derivation — which publication relies on which earlier publication — is <strong>not_recorded</strong> for every source. No edge is drawn from similarity, author overlap, topic, or AI impression. Separate publishers does not mean independent lines of evidence; independence is assessed on "+frac(indep,D.claims.length)+" claims.</p><table><tr><th>Edge kind</th><th>Groups (of "+n(S)+" shipped sources)</th><th>Basis</th></tr>"+
 [["Same work — identical DOI",g.sameDoi.length,"doi field, exact"],["Same work — normalised URL",g.sameUrl.length,"url field, normalised"],["Same work — title+publisher",g.sameTitle.length,"title + institution_or_publisher, exact"],["Shared publisher",g.pubs.length,"institution_or_publisher, exact"],["Shared domain",g.doms.length,"url hostname"]].map(function(r){return "<tr><td>"+esc(r[0])+"</td><td>"+n(r[1])+" groups</td><td>"+esc(r[2])+"</td></tr>";}).join("")+
 "</table><h3>Backfill queue (in order, counted live — same derivation as Coverage &amp; quality)</h3><ol><li>Single-domain Established — "+frac(eq.singleDomain,estN)+"</li><li>One-publisher Established — "+frac(eq.onePublisher,estN)+"</li><li>Britannica-only Established — "+frac(eq.britannicaOnly,estN)+"</li><li>Sources with empty URL — "+frac(emptyUrl,S)+"</li><li>Thin rationales on Established/Disputed — "+n(eq.thinEstablishedDisputed)+"</li><li>Independence assessments, pinpoint citations, DOI/byline/year — only from an opened source</li></ol><p>Per source: publisher, domain, DOI, byline and year are shown verbatim or as not_recorded in the Explorer. Opened-evidence, retraction-check and licence-check records are not_recorded until real records exist — ingest stamps are never promoted to checked facts. Retraction status displays only as “not checked” without a DOI plus check record.</p>");}
function renderDating(){var fixtures=[
 ["Yunxian — competing ± datings in one label","1.77 ± 0.08 Ma (total uncertainty ±0.11 Ma) for fossil-bearing layer C3; deeper layer C6 1.76 ± 0.22 Ma"],
 ["Jebel Faya — range plus minimum-age ±","Assemblage C: about 127–123 ka (early Marine Isotope Stage 5), with a third OSL age of 94.8 ± 13 ka treated as a minimum age estimate"],
 ["Bodo — single stated value ± error (derives)","0.64 ± 0.03 Ma (laser-fusion 40Ar/39Ar)"],
 ["Zhoukoudian — ± plus competing ranges","Locality 1 lower cultural layers 7-10: 0.77 ± 0.08 million years (26Al/10Be burial dating), correlated to c. 0.68-0.78 Ma; upper layers younger (U-series 230-256 kya for Layers 1-3)"],
 ["Madjedbebe burial — single BP ± error (derives)","450 +/- 80 BP (burial pit in upper midden)"]];
 var datings=[];D.order.forEach(function(r){((r.detail||{}).datings||[]).forEach(function(d){datings.push({r:r,d:d});});});
 var prose=datings.filter(function(x){return x.d.start_year==null;});
 var ST=D.structural;
 shell("dating","<h3>Chronology — uncertainty as data</h3><p>Per-dating bars are never merged. Machine-parsed spans are marked unreviewed; prose-only datings are listed, not hidden. Era bands are Atlas convenience bands, not period definitions. Contemporaneity is shown only from a sourced contemporary_with edge ("+frac(D.rels.filter(function(r){return r.relationship_type==="contemporary_with";}).length,D.rels.length)+" asserted edges), never from machine-parsed overlap alone. No overlap probability is invented. Core record spans carry their basis (“span from first of M datings; K prose-only, J excluded”); a core-null record is labelled no-single-span wherever era filters read core fields.</p><h4>Parser guard fixtures — actual shipped strings</h4><table><tr><th>Case</th><th>Input (verbatim label)</th><th>Span</th></tr>"+
 fixtures.map(function(f){var s=parseSignedYears(f[1]);return "<tr><td>"+esc(f[0])+"</td><td>"+esc(f[1])+"</td><td>"+(s[0]==null?"no span — prose only (never invent a date)":n(s[0])+" to "+n(s[1]))+"</td></tr>";}).join("")+
 "</table><p>Datings held: "+n(datings.length)+", of which prose-only (no span): "+n(prose.length)+". Structured fields — date_type, range_kind, method_family, dated_material_relation, confidence verbatim — are not_recorded at ship; the method prose held is shown verbatim beside each date in the record, with dated-material relation not_recorded beside every date. Host-geology datings are timeline-excluded (Klerksdorp: no artefact date exists, and no 100-Myr bar is drawn).</p>"+
 "<h3 id=\"ac-excavation-context\">Excavation context — not structured, prose labelled as prose</h3><p>Structured context is held on "+frac(ST.context_counts.structured,D.order.length)+" records; excavation prose on "+frac(ST.context_counts.excavation_prose,D.order.length)+", when-discovered prose on "+frac(ST.context_counts.when_discovered_prose,D.order.length)+", holding institution on "+frac(ST.context_counts.holding_institution_text_metadata,D.order.length)+" (text_metadata layer). Recovery, context integrity, association and findspot facets each read not_recorded on "+frac(ST.context_counts.facets_not_recorded.recovery,D.order.length)+" records, summing to the full denominator. Keyword mentions are a review queue with corpus and method stated in the structural shard, never auto-filled values. An empty provenance chain is never presented as clean. Stratigraphically-above edges: "+frac(D.rels.filter(function(r){return r.relationship_type==="stratigraphically_above";}).length,D.rels.length)+" — added only where a source states superposition.</p>"+
 "<h3 id=\"ac-map-registry\">Map layer registry (data, consumed by map legend and this tab)</h3><table class=\"ac-registry\"><tr><th>Layer</th><th>Status</th><th>Valid range</th><th>Date basis / rule</th><th>Licence</th></tr>"+
 ST.map_layer_registry.map(function(r){return "<tr><td>"+esc(r.layer_id.replace(/_/g," "))+"</td><td>"+esc(r.status.replace(/_/g," "))+"</td><td>"+esc(r.valid_range)+"</td><td>"+esc(r.date_basis)+"</td><td>"+esc(r.licence)+"</td></tr>";}).join("")+
 "</table><p>Location role and uncertainty radius are not_recorded — a radius is added only where a source states it, never derived from a precision label. Competing identifications stay as recorded prose until structured with sources. PeriodO period tracks are wired on the Timeline (31 definitions, 21 records, authority + ARK).</p>");}
function renderObjects(){var tm=D.order.filter(function(r){return r.text_metadata;});
 var dec={};tm.forEach(function(r){dec[r.text_metadata.decipherment_status]=(dec[r.text_metadata.decipherment_status]||0)+1;});
 var mats={},matEntries=0;D.order.forEach(function(r){(r.materials||[]).forEach(function(m){mats[String(m)]=(mats[String(m)]||0)+1;matEntries++;});});
 var topMats=Object.keys(mats).sort(function(a,b){return mats[b]-mats[a];}).slice(0,20);
 var rt=readerTotals(),ST=D.structural;
 var rockTitles=(ST.rock_art_candidates.record_ids||[]).map(function(id){return D.records[id]?D.records[id].title:id;});
 shell("objects","<h3>Artefact catalogue — structured data only (panel, not an observatory)</h3><p>Objects with structured catalogue data in opened sources. Absence here means not catalogued in the Atlas, not that no object exists. Exact picture of the actual item only — never generic, stock or AI; otherwise an honest no-photo plate. Picture queue: "+n(ST.picture_queue.proven_lawful_exact_candidates)+" proven lawful exact candidates + "+n(ST.picture_queue.queue_unproven)+" queue of "+n(ST.picture_queue.missing_slots)+" missing slots; "+n(ST.picture_queue.honest_plates_stay)+" honest plates stay. "+esc(ST.picture_queue.status)+".</p><p>Tablet slots: "+frac(D.nc.photographed,D.nc.total)+" exact photographs; "+frac(D.nc.nc_photographs,D.nc.photographed)+" of the exact tablet photos are NC — commercial use blocked for the majority of exact tablet images. Catalogue ID held on "+frac(tm.filter(function(r){return r.text_metadata.catalogue_id;}).length,tm.length)+" text_metadata records; holding institution, medium and findspot are shown as recorded or not_recorded — a holding city is never presented as a findspot.</p>"+
 "<h3>Writing systems &amp; decipherment (panel)</h3><p>"+Object.keys(dec).map(function(k){return esc(k)+" "+frac(dec[k],tm.length);}).join(" · ")+". Undeciphered: no quoted translation excerpt is claimed. Sign shapes only. No auto-transcription of undeciphered scripts; AI candidates are labelled hypothesis.</p>"+
 "<h3>Texts — five layers as recorded, not separated per item</h3><p>"+n(rt.items)+" reader items ("+n(rt.indexItems)+" index + "+n(rt.cuneiformItems)+" cuneiform-full), never independent works. The five layers — composition / witness / edition / transcription / translation — are <strong>not</strong> separated on every item: the layers object is held on "+frac(ST.reader_field_counts.layers_object,rt.items)+" items. What is held: witness free text on "+n(ST.reader_field_counts.witness_free_text)+" items (shown under its own label, as recorded — layer not distinguished), translator on "+frac(ST.reader_field_counts.translator_recorded,rt.items)+", transliteration scheme on "+frac(ST.reader_field_counts.transliteration_scheme_recorded,rt.items)+"; the rest reads not-recorded. Distinct compositions: not_assessed until same-work grouping is sourced. Automated/AI English is never labelled a named translation. Bracket legend: [ ] in the source edition marks restored or missing text; Leiden/EpiDoc encoding is not recorded for these items. Translation accuracy has not been independently checked; translator citation held on "+frac(tm.filter(function(r){return r.text_metadata.translator_citation;}).length,tm.length)+" text_metadata records, and a citation is not verification.</p>"+
 "<h3>Primary sources — three meanings kept apart</h3><p><strong>Primary source</strong>: the object or text itself. <strong>primary_evidence</strong> claim type: "+frac(D.claims.filter(function(c){return c.claim_type==="primary_evidence";}).length,D.claims.length)+" claims. <strong>Institutional publisher</strong> tier label: a publisher label, not peer review — all tiers carry “(label only)”. Pinpoint citations: "+frac(D.claims.filter(function(c){return c.pinpoint||c.pinpoint_citation;}).length,D.claims.length)+"; sources are “linked sources” until an opened-evidence record exists.</p>"+
 "<h3>Rock art — candidate set, not a census (panel)</h3><p>Candidate set from title/summary mentions — not a complete census of rock art in the Atlas: "+frac(rockTitles.length,D.order.length)+" records ("+rockTitles.map(esc).join("; ")+"). Phaistos Disc was removed as a false positive. Technique, motif and superposition are sourced-or-not_recorded; observation (marks) and interpretation (meaning) stay split by claim type. No AI “enhancement” is presented as a panel.</p>"+
 "<h3>Material culture — raw first (panel)</h3><p>Materials as recorded (unnormalised): "+n(matEntries)+" entries, "+n(Object.keys(mats).length)+" distinct raw strings, mapped "+frac((ST.materials||{}).mapped||0,matEntries)+". A reviewed normalisation map may group raw strings definitionally, with the raw always beside the group. Presence is not provenance — provenance only via material_source edges ("+frac(D.rels.filter(function(r){return r.relationship_type==="material_source";}).length,D.rels.length)+"). Trade or source is never inferred from a materials list.</p><p>"+topMats.map(function(m){return esc(m)+" ("+n(mats[m])+")";}).join(" · ")+"</p>");}
function neighbours(id){var s={};D.rels.forEach(function(r){
 if(r.source_record_id===id)s[r.target_record_id]=1;
 if(r.target_record_id===id)s[r.source_record_id]=1;});return s;}
function renderCompare(){var opts=D.order.map(function(r){return '<option value="'+esc(r.id)+'">'+esc(r.title)+"</option>";}).join("");
 var presets=D.rels.filter(function(r){return r.relationship_type==="contemporary_with";}).slice(0,6);
 var el=shell("compare","<h3>Compare — evidence profiles, fenced</h3><p><strong>This compares the evidence the Atlas holds for two records — not the civilisations themselves, and not a ranking. Absence here means the Atlas does not hold it, not that it did not exist.</strong> No score, rank, winner, population, territory or complexity row is shown. Contemporaneity comes only from an asserted contemporary_with edge, never machine overlap.</p>"+
 '<div class="ac-row"><label>Record A <select id="cmp-a">'+opts+'</select></label><label>Record B <select id="cmp-b">'+opts+'</select></label><button class="ac-btn" id="cmp-go">Compare evidence held</button></div>'+
 '<div class="ac-row" role="group" aria-label="Presets with a sourced contemporary_with edge">'+presets.map(function(r){return '<button class="ac-btn" data-cmp-preset="'+esc(r.source_record_id)+"|"+esc(r.target_record_id)+'">'+esc(D.records[r.source_record_id].title)+" ↔ "+esc(D.records[r.target_record_id].title)+"</button>";}).join("")+'</div><p class="ac-dim">Presets are gated on a shared sourced relationship (contemporary_with edge held).</p><div id="cmp-out"></div>'+
 "<h3>Scholarly disagreement — positions</h3><p>Equal space here does not mean equal support. Positions are structured only from what held sources state: question, stance, named proponents with source indices, weight only where a cited source itself characterises the field (the Atlas never counts heads), status only as “settled in the sources held” with basis. At ship: positions structured on "+frac(D.structural.positions.structured_records,D.order.length)+" records; not yet assessed on "+frac(D.structural.positions.not_assessed_records,D.order.length)+". Dispute prose is labelled “Disputes &amp; uncertainty (narrative — positions not yet structured)”. Absence wording is only ever “No dispute recorded in Atlas sources”. “Consensus” means only that a cited source characterises a position as mainstream/settled as of its date; the Atlas does not survey scholars.</p><p>Backfill queue: DISPUTED-grade records first ("+n(D.structural.positions.queue_disputed_grade.length)+"), then records by disputed-claim count ("+frac(D.order.filter(function(r){return disputedCount(r)>0;}).length,D.order.length)+" records hold at least one disputed claim), then civilisation records. Not_assessed fields are a correct outcome, never bulk-filled.</p>");
 el.querySelector("#cmp-b").selectedIndex=1;
 el.querySelectorAll("[data-cmp-preset]").forEach(function(b){b.onclick=function(){
  var parts=b.getAttribute("data-cmp-preset").split("|");
  el.querySelector("#cmp-a").value=parts[0];el.querySelector("#cmp-b").value=parts[1];
  el.querySelector("#cmp-go").click();};});
 el.querySelector("#cmp-go").onclick=function(){var A=D.records[el.querySelector("#cmp-a").value],B=D.records[el.querySelector("#cmp-b").value];
  var edge=D.rels.filter(function(r){return r.relationship_type==="contemporary_with"&&((r.source_record_id===A.id&&r.target_record_id===B.id)||(r.source_record_id===B.id&&r.target_record_id===A.id));})[0];
  var supp={};(D.structural.media_display.suppressed_ids||[]).forEach(function(id){supp[id]=1;});
  var withheld={};(D.structural.media_display.withheld_record_ids||[]).forEach(function(id){withheld[id]=1;});
  function profile(r){var byCls={};r.claims.forEach(function(c){byCls[c.evidence_classification]=(byCls[c.evidence_classification]||0)+1;});
   var srcs={},pubs={},single=0,bgSrcs={};
   r.claims.forEach(function(c){var p=claimProv(c);if(p.counted.length===1)single++;
    p.counted.forEach(function(s){srcs[s.id]=1;pubs[s.institution_or_publisher]=1;});
    p.links.forEach(function(s){if(s.source_tier==="community_hub"||s.counted===false)bgSrcs[s.id]=1;});});
   var media=((r.detail||{}).media||[]);
   var shownM=media.filter(function(m){return !supp[m.id]&&!withheld[r.id];}).length;
   var datings=((r.detail||{}).datings||[]);
   var disputeClaims=r.claims.filter(function(c){return c.claim_type==="dispute";}).length;
   return["Unit compared: entity_scope "+esc(D.structural.entity_scope.default)+" — a site, a dynasty and a civilisation are not like-for-like until classified with basis and sources.",
   "Dual grade: record "+r.grade.replace(/_/g," ")+" · most cautious primary-evidence claim "+r.summary_classification.replace(/_/g," ")+" · contains "+disputedCount(r)+" disputed claims of "+r.claims.length+(r.claims.some(function(c){return c.evidence_classification==="RETRACTED";})?" · contains "+r.claims.filter(function(c){return c.evidence_classification==="RETRACTED";}).length+" retracted claims":""),
   "Claims held by classification: "+["ESTABLISHED","STRONGLY_SUPPORTED","PROVISIONAL","DISPUTED","HYPOTHESIS","UNKNOWN","RETRACTED","SUPERSEDED"].map(function(k){return k.replace(/_/g," ")+" "+(byCls[k]||0);}).join(" · ")+" (of "+r.claims.length+")",
   "Interpretation load: researcher-inference "+r.claims.filter(function(c){return c.claim_type==="researcher_inference";}).length+" of "+r.claims.length+" · primary-evidence "+r.claims.filter(function(c){return c.claim_type==="primary_evidence";}).length+" of "+r.claims.length,
   "Sources held: "+Object.keys(srcs).length+" counted sources · "+Object.keys(pubs).length+" publishers · single-source claims "+single+" of "+r.claims.length+" · background sources held "+Object.keys(bgSrcs).length+" (not counted)",
   "Datings as recorded (verbatim, method/source): "+(datings.length?datings.map(function(d){return esc(d.display_label)+" — "+esc(d.dating_method||"method not_recorded")+" ["+esc(d.evidence_classification.replace(/_/g," "))+"]";}).join("<br>"):"not_recorded"),
   "Dating basis: span from "+(datings.length&&datings[0].start_year!=null?"1":"0")+" of "+datings.length+" datings; "+datings.filter(function(d){return d.start_year==null;}).length+" prose-only, "+datings.filter(function(d){return d.timeline_exclude;}).length+" excluded",
   "Disagreement held: "+disputedCount(r)+" disputed claims · "+disputeClaims+" dispute-type claims (narrative — positions not yet structured)",
   r.latitude!=null?"Location precision as recorded: "+String(r.coordinate_precision).replace(/_/g," ")+" · location role not_recorded · radius not_recorded":"No single coordinate held for this record — not a finding about the place. Unlocated reason: not_recorded.",
   "Media: "+media.length+" counted · "+shownM+" shown · "+(media.length-shownM)+" suppressed/withheld"+(withheld[r.id]?" (photography withheld — cultural restriction)":""),
   "Context integrity / dating relation: not_recorded (structured); excavation prose "+(((r.detail||{}).excavation_context)?"held":"not held")].join("<br>");}
  var na=neighbours(A.id),nb=neighbours(B.id);
  var sharedIds=Object.keys(na).filter(function(id){return nb[id]&&id!==A.id&&id!==B.id;});
  el.querySelector("#cmp-out").innerHTML='<p>'+(edge?"Contemporaneity: a sourced contemporary_with edge is held — “"+esc(edge.rationale)+"” (asserted in sources, graded "+esc(edge.evidence_classification.replace(/_/g," "))+", one source).":"Contemporaneity: no sourced contemporary_with edge is held between these records. That is absence in the Atlas, not proof they were not contemporary.")+'</p><table><tr><th>'+esc(A.title)+"</th><th>"+esc(B.title)+"</th></tr><tr><td>"+profile(A)+"</td><td>"+profile(B)+'</td></tr></table><p>Shared linked records (intersection of both records’ relationship neighbours): '+(sharedIds.length?n(sharedIds.length)+" — "+sharedIds.map(function(id){return esc(D.records[id]?D.records[id].title:id);}).join("; "):"none held.")+'</p><p class="ac-dim">Export stamp: evidence-profile comparison, build '+esc(BUILD)+", counts derived live. "+esc(SHORT)+"</p>";};}
function renderCorrections(focusClaim){var CORR=D.structural.corrections;
 var el=shell("corrections","<h3>Corrections ledger — append-only</h3><p>The ledger starts 28 December 2026; no backdated entries beyond dated records. A wrong correction is corrected by a new entry, never edited. "+n(CORR.length)+" corrections since 28 December 2026; "+n(CORR.filter(function(c){return c.severity==="substantive";}).length)+" substantive. Per-record “last corrected” appears only where the ledger names the record. Build history (pack notes) is labelled build history, distinct from this corrections ledger — one editorial history for readers.</p>"+
 CORR.map(function(c){/* Note-only entries (scout expansion) carry id/date/note and no type/severity/what — render the note verbatim, never crash the ledger on a missing field. */
  var head='<div class="ac-card"><p><strong>'+esc(c.id||"not_recorded")+"</strong> · "+esc(c.date||"date not_recorded")+(c.build?" · "+esc(c.build):"")+" · "+esc(String(c.type||"expansion note").replace(/_/g," "))+" · "+esc(c.severity||"severity not_recorded")+"</p>";
  if(!c.what&&c.note)return head+"<p>"+esc(c.note)+"</p></div>";
  return head+"<p>"+esc(c.what||"not_recorded")+"</p><p>Old: "+esc(c.old||"not_recorded")+"<br>New: "+esc(c.new||"not_recorded")+"<br>Why: "+esc(c.why||"not_recorded")+'<br><span class="ac-dim">Actor: '+esc(c.actor||"not_recorded")+" · prompted by (editorial): "+esc(c.prompted_by_editorial||"not_recorded")+((Array.isArray(c.record_ids)&&c.record_ids.length)?" · records: "+c.record_ids.map(esc).join(", "):"")+((Array.isArray(c.claim_refs)&&c.claim_refs.length)?" · claims: "+c.claim_refs.map(esc).join(", "):"")+"</span></p></div>";}).join("")+
 "<h3>Contested &amp; superseded — list view</h3><p>Retracted "+frac(D.claims.filter(function(c){return c.evidence_classification==="RETRACTED";}).length,D.claims.length)+" · Superseded "+frac(D.claims.filter(function(c){return c.evidence_classification==="SUPERSEDED";}).length,D.claims.length)+" — kept visible with rationale in the Explorer queues; retraction status on source cards reads “not checked” without a DOI plus check record.</p>"+
 "<h3>Editorial policy</h3><p>Grades are decided by the AI-assisted pipeline, AI-assisted, checked inside the same project. Machine-checked, machine-interpreted, expert-reviewed and independently reviewed are different things; an AI system agreeing with another AI system is not independent scholarly confirmation. Review counts only with a stored record naming the reviewer, qualifications as stated by the reviewer, field, scope, date, verdict verbatim, conflicts declared and permission to quote; a partial review never upgrades collection wording, and an unfavourable verdict gets the same prominence or the review is not claimed. Casual comments, likes and AI chats are never converted into review.</p>"+
 '<h3>Report an error</h3><p>The Atlas has no public corrections inbox yet. Compose a report here and copy it — nothing is sent anywhere by this page.</p><div class="ac-row"><label>Record id <input id="rep-record" value="'+esc(focusClaim?focusClaim.record_id:"")+'"></label><label>Claim ref <input id="rep-claim" value="'+esc(focusClaim?focusClaim.record_id+"#c"+focusClaim.ordinal:"")+'"></label><label>What is wrong <input id="rep-what"></label><label>Source that shows it <input id="rep-source" placeholder="title / DOI / URL as recorded"></label><button class="ac-btn" id="rep-copy">Copy report</button></div><p class="ac-dim" id="rep-out">'+(focusClaim?"Claim: "+esc(focusClaim.statement):"")+"</p>");
 el.querySelector("#rep-copy").onclick=function(){var txt="Atlas error report\nBuild: "+BUILD+"\nRecord: "+el.querySelector("#rep-record").value+"\nClaim ref: "+el.querySelector("#rep-claim").value+"\n"+(focusClaim?"Claim: "+focusClaim.statement+"\n":"")+"What is wrong: "+el.querySelector("#rep-what").value+"\nSource that shows it: "+el.querySelector("#rep-source").value+"\n"+SHORT;
  if(navigator.clipboard)navigator.clipboard.writeText(txt);el.querySelector("#rep-out").textContent="Report copied ✓ — nothing was sent by this page.";};}
function buildReadme(){return "The Antiquity Compendium: The Old World Vault (Omnia Antiqua) — export\nBuild "+BUILD+"\n"+HONESTY+"\nDataset licence: not yet set by owner. No deposit, licence or persistent identifier exists until the owner decides. NC/link-only: metadata + link only, zero bytes. Suppressed/withheld media export nothing, not even metadata. Provenance steps are pipeline steps, never independent review.\n";}
function buildJsonLd(){var supp={};(D.structural.media_display.suppressed_ids||[]).forEach(function(id){supp[id]=1;});
 var withheld={};(D.structural.media_display.withheld_record_ids||[]).forEach(function(id){withheld[id]=1;});
 var claimNodes=[];
 var jobs=[];
 D.order.forEach(function(r){r.claims.forEach(function(c){jobs.push(sha256(c.statement).then(function(h){
  claimNodes.push({"@id":"urn:atlas:claim:"+r.id+"#c"+c.ordinal+"@"+h.slice(0,8),
   "@type":"crm:E13_Attribute_Assignment",record:"urn:atlas:record:"+r.id,ordinal:c.ordinal,
   statement:c.statement,classification:c.evidence_classification,claim_type:c.claim_type,
   grade_regrade:c.grade_regrade||null,assignment_by:"AI-assisted pipeline (AI-assisted, not independent review)",
   sources:(c.source_links||[]).map(function(l){return "urn:atlas:source:"+l.source_id;})});}));});});
 return Promise.all(jobs).then(function(){
  var graph=[];
  D.order.forEach(function(r){graph.push({"@id":"urn:atlas:record:"+r.id,"@type":"crm:E73_Information_Object",
   label:r.title,collection:r.collection,record_grade:r.grade,
   most_cautious_primary_evidence_claim:r.summary_classification,
   contains_disputed_claims:disputedCount(r),
   contains_retracted_claims:r.claims.filter(function(c){return c.evidence_classification==="RETRACTED";}).length,
   review_status:"not_independently_reviewed",entity_scope:"not_assessed",
   note:"dossier — no single CRM class asserted for the record as a whole"});
   if(r.latitude!=null)graph.push({"@id":"urn:atlas:place:"+r.id,"@type":"crm:E53_Place",
    label:r.place_name||"not_recorded",latitude:r.latitude,longitude:r.longitude,
    coordinate_precision:r.coordinate_precision,location_role:"not_recorded",radius:"not_recorded"});
   ((r.detail||{}).datings||[]).forEach(function(d,i){graph.push({"@id":"urn:atlas:dating:"+r.id+":"+i,
    "@type":"crm:E52_Time-Span",record:"urn:atlas:record:"+r.id,label:d.display_label,
    begin:d.start_year==null?"not_recorded":d.start_year,end:d.end_year==null?"not_recorded":d.end_year,
    method_prose:d.dating_method||"not_recorded",date_type:"not_recorded",span_basis:d.span_basis||"machine_parsed_unreviewed"});});
   ((r.detail||{}).media||[]).forEach(function(m){if(supp[m.id]||withheld[r.id])return;
    graph.push({"@id":"urn:atlas:media:"+m.id,"@type":"crm:E36_Visual_Item",record:"urn:atlas:record:"+r.id,
     caption:m.caption||"not_recorded",licence_code:m.licence_code||"not_recorded",
     licence_verification:"not_recorded",commercial_derived_from_code:licenceDerive(m.licence_code).commercial,
     source_url:m.source_url||"not_recorded"});});});
  Object.keys(D.sources).forEach(function(id){var s=D.sources[id];
   graph.push({"@id":"urn:atlas:source:"+id,"@type":"crm:E31_Document",label:s.title||"not_recorded",
    publisher:s.institution_or_publisher||"not_recorded",year:s.year||"not_recorded",
    doi:s.doi||"not_recorded",url:s.url||"not_recorded",tier_label:tierLabel(s.source_tier),
    opened_evidence:"not_recorded",retraction_status:"not_checked",licence_verification:"not_recorded"});});
  D.rels.forEach(function(r){graph.push({"@id":"urn:atlas:relationship:"+r.id,
   "@type":"crm:E13_Attribute_Assignment",relationship_type:r.relationship_type,
   source_record:"urn:atlas:record:"+r.source_record_id,target_record:"urn:atlas:record:"+r.target_record_id,
   classification:r.evidence_classification,rationale:r.rationale});});
  graph=graph.concat(claimNodes);
  return JSON.stringify({"@context":{crm:"http://www.cidoc-crm.org/cidoc-crm/",prov:"http://www.w3.org/ns/prov#",schema:"https://schema.org/"},
   build:BUILD,dataset_licence:"not yet set by owner",honesty:HONESTY,
   mapping_note:"Exports JSON-LD using CIDOC CRM terms per the published mapping table; shaped, never compliant. Suppressed/withheld media are absent.",
   "@graph":graph},null,2);});}
function renderStandards(){var el=shell("standards","<h3>Standards &amp; reuse — shaped, never compliant</h3><p>Exports are generated on tap from the shipped shards, build-stamped, with a SHA-256 manifest that hashes the other export files (never itself). Allowed wording only: “TEI/EpiDoc-shaped export”, “IIIF-manifest-shaped JSON”, “exports JSON-LD using CIDOC CRM terms per published mapping”. The Atlas does not claim CIDOC CRM, TEI, EpiDoc, IIIF or FAIR compliance or compatibility. Dataset licence: <strong>not yet set by owner</strong> — applying one, depositing, or minting persistent identifiers are owner decisions. NC and link-only material exports as metadata plus link only, zero text/image bytes, rights never stripped. Suppressed/withheld media export nothing, not even metadata.</p>"+
 '<div class="ac-row"><button class="ac-btn" id="exp-manifest">Download manifest.json</button><button class="ac-btn" id="exp-jsonld">Download atlas.jsonld</button><button class="ac-btn" id="exp-readme">Download export README</button></div><p class="ac-dim" id="exp-out"></p>'+
 "<table><tr><th>Atlas thing</th><th>Candidate mapping (published as data)</th><th>Does not assert</th></tr>"+
 [["Record","E73 dossier node — no single class asserted for the record as a whole","that a record is one CRM entity"],["Artefact candidate","E22 only where structured catalogue criteria are met; custody E10 only where sourced","provenance that is not recorded"],["Claim","E13 assignment by the pipeline, @id carries statement hash suffix","consensus or independent review"],["Source","E31; tier is a local vocabulary label","peer review"],["Place","E53 only where coordinates are held; location role not_recorded","a findspot where only a holding city is held"],["Dating","E52 with begin/end only where a span is held; prose-only stays a label","a precise date from machine parsing"],["Media (shown only)","E36 with licence code and derived commercial flag; suppressed/withheld absent","commercial rights for NC material"],["Relationship","E13 assignment with type and rationale","contact or influence from proximity"],["Text item","work E73; witness E22, edition/translation E65/E12 only where recorded; not_recorded layers absent, not empty entities","a scholarly edition"]].map(function(r){return "<tr><td>"+esc(r[0])+"</td><td>"+esc(r[1])+"</td><td>"+esc(r[2])+"</td></tr>";}).join("")+"</table>"+
 '<h4>Per-item TEI/EpiDoc-shaped export</h4><p class="ac-dim">Header states not-a-scholarly-edition; translator only from the translator field, scheme only from transliteration_scheme, each else not-recorded; gloss and chapter context are carried; brackets stay literal — gap/supplied/unclear encoding is not asserted. Catalogue/NC items export header, licence and URL only, zero text lines. Cuneiform-full items are routed as well as reader-index items. A SHA-256 sidecar downloads with the XML.</p><div class="ac-row"><label>Reader item id <input id="tei-id" placeholder="e.g. asia-tao-te-ching or enuma_elish_complete"></label><button class="ac-btn" id="tei-go">Download .tei.xml</button></div><p class="ac-dim" id="tei-out"></p>'+
 '<h4>IIIF-manifest-shaped JSON (per record)</h4><p class="ac-dim">Presentation-3-shaped, one Canvas per shown image with a painting annotation and image body, rights from the licence URL or omitted — never invented. Suppressed/withheld media export nothing. No service block: no image service exists, and CSS zoom is not deep zoom. Local urn:atlas: ids are not persistent identifiers.</p><div class="ac-row"><label>Record <select id="iiif-rec">'+D.order.map(function(r){return '<option value="'+esc(r.id)+'">'+esc(r.title)+"</option>";}).join("")+'</select></label><button class="ac-btn" id="iiif-go">Download manifest-shaped JSON</button></div>');
 function manifest(files){var rt=readerTotals(),ms=mediaSplit();
  return{build:BUILD,date:new Date().toISOString().slice(0,10),
   counts:{records:D.order.length,claims:D.claims.length,sources:Object.keys(D.sources).length,
    relationships:D.rels.length,media_counted:ms.counted,media_shown:ms.shown,media_suppressed:ms.suppressed,
    reader_items:rt.items,reader_lines:rt.lines,reader_english_lines:rt.eng},
   dataset_licence:"not yet set by owner",honesty:HONESTY,files:files,
   manifest_note:"SHA-256 hashes cover the other export files; the manifest never hashes itself.",
   formats:{jsonld:{asserts:"candidate CIDOC CRM mapping per published table",does_not_assert:"CRM compliance"},
    tei:{asserts:"TEI/EpiDoc-shaped header and lines as recorded",does_not_assert:"scholarly edition or Leiden encoding"},
    iiif:{asserts:"manifest-shaped JSON, plain images, shown media only",does_not_assert:"IIIF service or deep zoom"}}};}
 el.querySelector("#exp-manifest").onclick=function(){var out=el.querySelector("#exp-out");out.textContent="Building export payloads to hash…";
  buildJsonLd().then(function(jsonld){var readme=buildReadme();
   return Promise.all([sha256(jsonld),sha256(readme)]).then(function(hs){
    download("manifest.json",JSON.stringify(manifest([
     {file:"atlas.jsonld",sha256:hs[0]},{file:"README-export.txt",sha256:hs[1]}]),null,2));
    out.textContent="Manifest downloaded — hashes cover atlas.jsonld and README-export.txt, never the manifest itself.";});});};
 el.querySelector("#exp-jsonld").onclick=function(){var out=el.querySelector("#exp-out");out.textContent="Building JSON-LD (claim @ids carry statement hashes)…";
  buildJsonLd().then(function(jsonld){download("atlas.jsonld",jsonld);out.textContent="atlas.jsonld downloaded.";});};
 el.querySelector("#exp-readme").onclick=function(){download("README-export.txt",buildReadme(),"text/plain");};
 el.querySelector("#tei-go").onclick=function(){var id=el.querySelector("#tei-id").value.trim();
  var out=el.querySelector("#tei-out");
  var cunItem=D.cuneiform.items.filter(function(i){return i.id===id;})[0];
  var entry=D.reader.entries.filter(function(e){return e[0]===id;})[0];
  function emit(item){var d=licenceDerive(item.lic);
   var nc=!d.commercial&&(/NC|CATALOGUE|LINK/i.test(String(item.lic||""))||item.english_kind==="catalogue");
   var lines=nc?[]:(item.lines||[]);
   var chapter=null,body="";
   lines.forEach(function(l){if(l[4]&&l[4]!==chapter){if(chapter!==null)body+="</div>";chapter=l[4];body+='<div type="chapter" n="'+esc(chapter)+'">';}
    body+='<lb n="'+esc(l[0])+'"/>'+(l[1]?'<seg type="transliteration">'+esc(l[1])+"</seg>":"")+(l[2]?'<seg type="translation">'+esc(l[2])+"</seg>":"")+(l[3]?'<note type="gloss">'+esc(l[3])+"</note>":"")+"\n";});
   if(chapter!==null)body+="</div>";
   var xml='<?xml version="1.0" encoding="UTF-8"?>\n<TEI xmlns="http://www.tei-c.org/ns/1.0"><teiHeader><fileDesc><titleStmt><title>'+esc(item.des||id)+'</title><respStmt><resp>translator</resp><name>'+esc(item.translator||"not_recorded")+'</name></respStmt></titleStmt><publicationStmt><availability><licence target="'+esc(item.licence_url||"")+'">'+esc(item.lic||"not_recorded")+'</licence></availability><idno type="atlas">'+esc(id)+'</idno></publicationStmt><sourceDesc><msDesc><msIdentifier><repository>'+esc(item.repository||"not_recorded")+'</repository><idno>'+esc(item.accession||"not_recorded")+'</idno></msIdentifier></msDesc><bibl>'+esc(item.source||"not_recorded")+'</bibl></sourceDesc></fileDesc><encodingDesc><p>Atlas TEI/EpiDoc-shaped export '+new Date().toISOString().slice(0,10)+'; not a scholarly edition; transliteration scheme: '+esc(item.transliteration_scheme||"not-recorded")+'; english_kind: '+esc(item.english_kind||"not_recorded")+'; witness as recorded: '+esc(item.witness||"not_recorded")+'; bracketed text is literal — Leiden/EpiDoc encoding is not asserted.'+(nc?" NC/catalogue item: header, licence and URL only, zero text lines.":"")+'</p></encodingDesc></teiHeader><text><body>'+body+"</body></text></TEI>";
   download(id+".tei.xml",xml,"application/xml");
   sha256(xml).then(function(h){download(id+".tei.xml.sha256.txt",h+"  "+id+".tei.xml\n","text/plain");});
   out.textContent="Exported "+n(lines.length)+" lines as recorded"+(nc?" (NC/catalogue: zero lines)":"")+" with SHA-256 sidecar.";}
  if(cunItem){emit(cunItem);return;}
  if(!entry){out.textContent="Item id not found in the reader index or cuneiform-full items — nothing exported.";return;}
  window.__atlasFetchReaderShard(D.reader,entry[4]).then(function(shard){var item=(shard.items||[]).filter(function(i){return i.id===id;})[0];
   if(!item){out.textContent="Item not in its shard — nothing exported.";return;}
   emit(item);}).catch(function(e){out.textContent="Export failed: "+e.message;});};
 el.querySelector("#iiif-go").onclick=function(){var r=D.records[el.querySelector("#iiif-rec").value];
  var supp={};(D.structural.media_display.suppressed_ids||[]).forEach(function(id){supp[id]=1;});
  var withheld=(D.structural.media_display.withheld_record_ids||[]).indexOf(r.id)>-1;
  var media=withheld?[]:((r.detail||{}).media||[]).filter(function(m){return !supp[m.id];});
  var man={"@context":"http://iiif.io/api/presentation/3/context.json",id:"urn:atlas:manifest:"+r.id,type:"Manifest",
   label:{en:[r.title]},seeAlso:[{id:"urn:atlas:record:"+r.id,type:"Dataset",label:{en:["Atlas record (local urn, not a persistent identifier)"]}}],
   items:media.map(function(m,i){var d=licenceDerive(m.licence_code);
    var c={id:"urn:atlas:canvas:"+r.id+":"+i,type:"Canvas",label:{en:[m.caption||m.id]},
     metadata:[{label:{en:["Licence"]},value:{en:[String(m.licence_code||"not_recorded")]}},
      {label:{en:["Commercial use (derived from code)"]},value:{en:[d.commercial?"yes":"no"]}},
      {label:{en:["Licence checked date"]},value:{en:["not_recorded"]}},
      {label:{en:["Accession"]},value:{en:["not_recorded"]}}],
     items:[{id:"urn:atlas:annotationpage:"+r.id+":"+i,type:"AnnotationPage",
      items:[{id:"urn:atlas:annotation:"+r.id+":"+i,type:"Annotation",motivation:"painting",
       target:"urn:atlas:canvas:"+r.id+":"+i,
       body:{id:m.file_path_or_url,type:"Image",format:/\.png($|\?)/i.test(m.file_path_or_url||"")?"image/png":"image/jpeg",
        width:m.width||undefined,height:m.height||undefined}}]}]};
    if(m.source_url)c.seeAlso=[{id:m.source_url,type:"Text",label:{en:["Source page"]}}];
    if(m.licence_url)c.rights=m.licence_url;
    if(m.media_source)c.requiredStatement={label:{en:["Attribution"]},value:{en:[m.media_source]}};
    if(m.width)c.width=m.width;if(m.height)c.height=m.height;return c;})};
  download(r.id+".iiif-manifest.json",JSON.stringify(man,null,2));};}
function renderLab(){var el=shell("lab","<h3>Session notebook — your local workspace (panel, not a research lab)</h3><p>Nothing is uploaded, shared, or peer-reviewed. Saved sets are questions, not findings. Items carry the build stamp and denominators at save time and are re-derived on open, flagging drift. This session notebook exports as JSON + Markdown; it does not persist beyond the session.</p>"+
 (lab.length?lab.map(function(x,i){return '<div class="ac-card"><p>'+esc(x.text)+'</p><p class="ac-dim">Saved '+esc(x.saved)+" · build "+esc(x.build)+" · then "+n(x.claims)+" claims / "+n(x.records)+" records · now "+n(D.claims.length)+" / "+n(D.order.length)+(x.build===BUILD?"":" · build drift flagged")+'</p><button class="ac-btn" data-lab-del="'+i+'">Remove</button></div>';}).join(""):'<p class="ac-dim">Nothing saved yet — save a claim as a question from the Explorer.</p>')+
 '<div class="ac-row"><label>New question <input id="lab-q" placeholder="What would settle…?"></label><button class="ac-btn" id="lab-add">Save question</button><button class="ac-btn" id="lab-exp">Export notebook (JSON + Markdown)</button></div>'+
 "<h4>Open-question queues (derived live, read-only)</h4><ul>"+queues().map(function(q){return "<li>"+esc(q[0])+": "+frac(q[1].length,D.claims.length)+" — "+esc(q[2])+"</li>";}).join("")+"</ul>");
 el.querySelector("#lab-add").onclick=function(){var v=el.querySelector("#lab-q").value.trim();if(!v)return;lab.push({kind:"question",text:v,build:BUILD,claims:D.claims.length,records:D.order.length,saved:new Date().toISOString()});renderLab();};
 el.querySelectorAll("[data-lab-del]").forEach(function(b){b.onclick=function(){lab.splice(+b.getAttribute("data-lab-del"),1);renderLab();};});
 el.querySelector("#lab-exp").onclick=function(){var js=JSON.stringify({build:BUILD,honesty:HONESTY,items:lab},null,2);sha256(js).then(function(h){download("session-notebook.json",js);download("session-notebook.md","# Session notebook\nBuild "+BUILD+" · SHA-256 "+h+"\n"+HONESTY+"\n\n"+lab.map(function(x){return "- "+x.text+" (saved "+x.saved+", build "+x.build+")";}).join("\n")+"\n","text/markdown");});};}
function open(tab,focusClaim){shell(tab||"explorer",'<p>Loading the academic layer from the shipped shards…</p>',true);
 ensureAcademic().then(function(){tab=tab||"explorer";
  if(tab==="health")renderHealth();else if(tab==="provenance")renderProvenance();else if(tab==="dating")renderDating();
  else if(tab==="objects")renderObjects();else if(tab==="compare")renderCompare();else if(tab==="corrections")renderCorrections(focusClaim);
  else if(tab==="standards")renderStandards();else if(tab==="lab")renderLab();else renderExplorer(focusClaim);})
 .catch(function(e){shell(tab||"explorer",'<p>The academic layer could not load its shards ('+esc(e.message)+'). Nothing was changed.</p>');});}
window.__atlasAcademic={open:open,ensureAcademic:ensureAcademic,HONESTY:HONESTY,SHORT:SHORT,parseSignedYears:parseSignedYears,licenceDerive:licenceDerive};
})();
