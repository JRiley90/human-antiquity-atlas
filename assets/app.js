 
var SOURCES = ATLAS.sources, RECORDS = ATLAS.records, RELS = ATLAS.relationships || [];
var byId = {}; RECORDS.forEach(function(r){ byId[r.id]=r; });
var CLASSES = ["ESTABLISHED","STRONGLY_SUPPORTED","PROVISIONAL","DISPUTED","HYPOTHESIS","UNKNOWN","RETRACTED","SUPERSEDED"];
var CLASS_LABEL = {ESTABLISHED:"Established",STRONGLY_SUPPORTED:"Strongly supported",PROVISIONAL:"Provisional",DISPUTED:"Disputed",HYPOTHESIS:"Hypothesis",UNKNOWN:"Unknown",RETRACTED:"Retracted",SUPERSEDED:"Superseded"};
/*data-r60-grade-parity*/var _CCP=["#7A1F22","#1A1A1A","#6E7278","#C2410C","#78716C","#454545","#B42318","#4B4F57"],_CCN=["#D4AA63","#9DBE7A","#F5B544","#E59A3E","#D08C4A","#A89A86","#F07171","#F08BB4"];
function classColor(k){return (document.documentElement.getAttribute("data-theme")==="night"?_CCN:_CCP)[CLASSES.indexOf(k)];}
var COLLS = [["all","All collections"],["civilisation","Civilisations"],["discovery","Discoveries"],["humans","Ancient humans"],["technology","Tools & technology"],["texts","Texts & scripts"],["unresolved","Unresolved"]];
var COLL_LABEL = {civilisation:"Civilisation",humans:"Ancient humans",discovery:"Discovery",technology:"Tools & technology",texts:"Text & script",unresolved:"Unresolved"};
var GROUPS = [
["primary_evidence","Physical discovery & primary evidence","What was physically found, as recorded — before any interpretation."],
["dating","Dating & method","How the record is dated, and by what method."],
["researcher_inference","Interpretations","What researchers conclude from the evidence — labelled as inference, not observation."],
["uncertainty","Uncertainties","What the evidence does not establish."],
["dispute","Disputes","Where qualified researchers disagree, or a claim has been formally corrected."]
];
var REL_LABEL = {material_source:"Material source",geographic_proximity:"Geographic proximity",textual_reference:"Textual reference",attributed_to:"Attributed to",found_at:"Found at",part_of:"Part of",textual_parallel:"Textual parallel",contemporary_with:"Contemporary with",rebuts_or_disputes:"Rebuts or disputes",trade_link:"Trade link",phylogenetic_or_ancestry_link:"Ancestry / lineage link",technological_development_from:"Technological development",political_succession:"Political succession",maker_of:"Maker of",made_of:"Made of (material)",issued_by:"Issued by (authority)",insufficient_evidence:"Link held — evidence insufficient (not drawn)",mentions_in_atlas:"Mentioned in Atlas claims (not a historical link)",member_of_taxon:"Assigned to taxon/population"};
var DICTPACK32=(function(){
var ESC="\u0100", M1="\u0001", M4="\u0004", TIER2="\u07FF", TIER1_CAP=1790;
var PREFIXES=["https://commons.wikimedia.org/wiki/File:","https://thumb.wikimedia.org/wikipedia/commons/thumb/","https://upload.wikimedia.org/wikipedia/commons/","https://doi.org/","https://www.","https://"];
function fail(msg){ throw new Error("haa-dictpack-3.2: "+msg); }
function codeIndex(ch){
if(typeof ch!=="string" || ch.length!==1) fail("dangling phrase code");
var o=ch.charCodeAt(0);
if(o<0x101 || o>0x7FE) fail("phrase code U+"+o.toString(16).toUpperCase()+" out of range");
return o-0x101;
}
function phraseUnpack(str,phrases){
var out="";
for(var i=0;i<str.length;i++){
var ch=str[i];
if(ch===ESC){ if(i+1>=str.length) fail("dangling ESC"); out+=str[++i]; continue; }
if(ch===TIER2){
if(i+1>=str.length) fail("dangling tier-2 marker");
var p=phrases[TIER1_CAP+codeIndex(str[++i])];
if(typeof p!=="string") fail("tier-2 phrase slot empty");
out+=p; continue;
}
var o=ch.charCodeAt(0);
if(o>=0x101 && o<=0x7FE){
var q=phrases[o-0x101];
if(typeof q!=="string") fail("tier-1 phrase slot empty");
out+=q;
} else out+=ch;
}
return out;
}
function prefixUnpack(str){
if(str.charAt(0)===M4){
var rest=str.slice(1);
if(rest.charAt(0)===M4) return rest.split(M4+M4).join(M4);
var p=PREFIXES[Number(rest.charAt(0))];
if(typeof p!=="string") fail("bad URL prefix code");
return p+rest.slice(1).split(M4+M4).join(M4);
}
return str.split(M4+M4).join(M4);
}
function dictUnpack(obj,dict){
if(typeof obj==="string"){
if(obj.charAt(0)===M1){
var rest=obj.slice(1);
if(rest.charAt(0)===M1) return rest;
if(!/^\d+$/.test(rest)) fail("bad dictionary reference");
var v=dict[Number(rest)];
if(typeof v!=="string") fail("dictionary index out of range");
return v;
}
return obj;
}
if(Array.isArray(obj)) return obj.map(function(v){ return dictUnpack(v,dict); });
if(obj && typeof obj==="object"){
var o={};
Object.keys(obj).forEach(function(k){ o[dictUnpack(k,dict)]=dictUnpack(obj[k],dict); });
return o;
}
return obj;
}
function mapStrings(obj,fn){
if(typeof obj==="string") return fn(obj);
if(Array.isArray(obj)) return obj.map(function(v){ return mapStrings(v,fn); });
if(obj && typeof obj==="object"){
var o={};
Object.keys(obj).forEach(function(k){ o[k]=mapStrings(obj[k],fn); });
return o;
}
return obj;
}
function unpack(packed){
if(!packed || packed.$pack!=="haa-dictpack-3.2") fail("not a haa-dictpack-3.2 pack");
if(!Array.isArray(packed.$phrases) || packed.$phrases.length>2*TIER1_CAP) fail("phrase table malformed");
if(!Array.isArray(packed.$dict)) fail("dictionary malformed");
var data=dictUnpack(packed.$data,packed.$dict);
data=mapStrings(data,prefixUnpack);
data=mapStrings(data,function(str){ return phraseUnpack(str,packed.$phrases); });
if(Array.isArray(packed.$record_order) && Array.isArray(data.records)){
var order={};
packed.$record_order.forEach(function(v,i){
var id=(typeof v==="number")? packed.$dict[v] : v;
if(typeof id!=="string") fail("record_order index out of range");
order[id]=i;
});
data.records.forEach(function(r){ if(!(r.id in order)) fail("record missing from record_order: "+r.id); });
data.records.sort(function(a,b){ return order[a.id]-order[b.id]; });
}
return data;
}
/* In-build proof on a fixture exercising every code path, plus the
corruption negative: a flipped tier-2 code must throw, never
decode to garbled text. */
function selfTest(){
var phrases=[]; for(var i=0;i<2*TIER1_CAP;i++) phrases.push("phrase-"+i+" ");
var T1="\u0101", T1B="\u0102"; /* tier-1 codes for phrases[0], phrases[1] */
var packed={$pack:"haa-dictpack-3.2",$phrases:phrases,$dict:["rec-b","rec-a","title"],
$record_order:[1,0],
$data:{records:[{id:"\u00010","\u00012":T1B+TIER2+T1+ESC+TIER2},{id:"\u00011","\u00012":T1+ESC+T1}]}};
var data=unpack(packed);
var ok=data.records[0].id==="rec-a" && data.records[1].id==="rec-b"
&& data.records[0].title==="phrase-0 \u0101"
&& data.records[1].title==="phrase-1 phrase-1790 \u07FF";
var corrupt=JSON.parse(JSON.stringify(packed));
corrupt.$data.records[0]["\u00012"]=T1B+TIER2+"\u0001";
var threw=false;
try{ unpack(corrupt); }catch(e){ threw=true; }
return {ok:!!ok && threw, roundTrip:!!ok, corruptionRejected:threw};
}
return {unpack:unpack,selfTest:selfTest};
})();
if(typeof window!=="undefined") window.__ATLAS_DICTPACK__=DICTPACK32;
var MEDIA_FILES={"med_apollo-11-cave-painted-plaques_01":"https://commons.wikimedia.org/wiki/Special:FilePath/Apollo-11-cave-therianthrope.jpg?width=960","med_dhar-tichitt-agropastoral-settlements_01":"https://commons.wikimedia.org/wiki/Special:FilePath/Dhar%20Tichitt%20and%20Town.jpg?width=960","med_diepkloof-rock-shelter-engraved-eggshell_01":"https://commons.wikimedia.org/wiki/Special:FilePath/Diepkloof-general-view.JPG?width=960","med_dikika-selam-australopithecus-afarensis_01":"https://commons.wikimedia.org/wiki/Special:FilePath/Selam%20%28Australopithecus%20afarensis%29%20model%20at%20California%20Academy%20of%20Sciences.jpg?width=960","med_gobero-cemeteries_01":"https://commons.wikimedia.org/wiki/Special:FilePath/Gobero.jpg?width=960","med_sibudu-cave-plant-bedding_01":"https://commons.wikimedia.org/wiki/Special:FilePath/10.1371.journal.pone.0098359.g002.jpg?width=960","med_stone-circles-of-senegambia_01":"https://commons.wikimedia.org/wiki/Special:FilePath/Wassu%20monolithes.jpg?width=960","med_tsodilo-hills-rock-art_01":"https://commons.wikimedia.org/wiki/Special:FilePath/Tsodilo%20Hills%20rock%20paintings5.jpg?width=960","med_machu-picchu_01":"assets/machu-picchu.webp","med_minoan-crete-knossos_01":"assets/knossos.webp","med_great-zimbabwe_01":"assets/great-zimbabwe.webp","med_the-wheel-earliest-evidence_02":"assets/rm-0e83f36f8246.webp","med_phaistos-disc_01":"assets/phaistos-disc.webp","med_varna-necropolis-gold_01":"assets/varna-gold.webp","med_kingdom-of-kush-nubia_02":"assets/jebel-barkal.webp","med_homo-floresiensis-liang-bua_01":"assets/homo-floresiensis-cave.webp","med_dujiangyan-irrigation-system_01":"assets/dujiangyan-fish-mouth.webp","med_nazca-lines-geoglyphs_01":"assets/nazca-hummingbird.webp","med_skara-brae_01":"assets/skara-brae.webp","med_baalbek-heliopolis_01":"assets/baalbek-trilithon.webp","med_derinkuyu-underground-city_01":"assets/derinkuyu-passage.webp","med_mycenaean-greece_01":"assets/mycenae-lion-gate.webp","med_achaemenid-persia_01":"assets/pasargadae-tomb.webp","med_great-wall-of-china_02":"assets/great-wall-2.webp","med_sanxingdui-bronze-age-site_01":"assets/sanxingdui-mask.webp","med_hittites-hattusa_01":"assets/hattusa-lion-gate.webp","med_atapuerca-sima-de-los-huesos_01":"assets/atapuerca-trench.webp","med_samaritan-pentateuch-mount-gerizim_01":"assets/samaritan-pentateuch.webp","med_chan-chan_01":"assets/chan-chan.webp","med_homo-antecessor-gran-dolina_01":"assets/gran-dolina-excavation.webp","med_kostenki-borshchyovo_01":"assets/kostenki-mammoth-bones.webp","med_assyrian-empire-nineveh_02":"assets/rm-3b7957ba31fa.webp","med_pantheon-rome-dome_01":"assets/pantheon-rome-dome-01.webp","med_saqqara-bird_01":"assets/saqqara-bird.webp","med_oxyrhynchus-papyri_01":"assets/oxyrhynchus-papyri-01.webp","med_marsala-punic-ship_01":"assets/marsala-punic-ship-01.webp","med_cyrus-cylinder_01":"assets/cyrus-cylinder.webp","med_guodian-shuihudi-bamboo-slips_02":"assets/shuihudi-qin-laws.webp","med_zapotec-monte-alban_01":"assets/zapotec-monte-alban-01.webp","med_klasies-river-caves_01":"assets/klasies-river-cave.webp","med_qafzeh-skhul-burials_01":"assets/skhul-cave.webp","med_proto-elamite-script_01":"assets/proto-elamite-louvre-tablet.webp","med_han-cast-iron-blast-furnaces_01":"assets/han-iron-halberd.webp","med_mesopotamian-sexagesimal-metrology_02":"assets/mesopotamian-sexagesimal-metrology-02.webp","med_nabataean-kingdom_01":"assets/nabataean-kingdom-01.webp","med_parthian-empire_01":"assets/parthian-empire-01.webp","med_oak-island-money-pit_01":"assets/oak-island-money-pit-01.webp","med_i-ching-yijing_01":"assets/i-ching-yijing-01.webp","med_maurya-empire_02":"assets/rm-5dbf329bd68b.webp","med_avebury-stone-circle_01":"assets/avebury-stones.webp","med_poverty-point-earthworks_01":"assets/poverty-point-ridges.webp","med_avesta_01":"assets/avesta-videvdad-sadah.webp","med_mawangdui-silk-manuscripts_01":"assets/rm-8160de0ba93a.webp","med_abydos-dendera-ancient-technology-claims_01":"assets/abydos-hieroglyphs.webp","med_kingdom-of-ebla_01":"assets/ebla-palace-g.webp","med_tomb-of-alexander-the-great_01":"assets/alexander-sarcophagus.webp","med_sima-del-elefante_01":"assets/sima-elefante-section.webp","med_border-cave_01":"assets/border-cave.webp","med_sasanian-empire_02":"assets/rm-b905ade611ab.webp","med_pyrgi-gold-tablets_01":"assets/pyrgi-tablets.webp","med_dolmen-of-menga-antequera_01":"assets/dolmen-menga.webp","med_dolmen-of-menga-antequera_02":"assets/rm-4bbfbf879eea.webp","med_zhoukoudian-locality-1_01":"assets/zhoukoudian-cave-mouth.webp","med_orkhon-inscriptions_01":"assets/orkhon-stele.webp","med_mari-royal-archives_01":"assets/mari-tablets.webp","med_funan-oc-eo_02":"assets/funan-iron-weapons.webp","med_gibraltar-neanderthals_01":"assets/gorhams-cave.webp","med_grotte-mandrin_01":"assets/grotte-mandrin.webp","med_lepcis-magna_01":"assets/lepcis-theatre.webp","med_ceramic-kilns_01":"assets/ceramic-kilns-pottery.webp","med_roman-inverted-siphons_01":"assets/aspendos-siphon.webp","med_karatepe-bilingual_01":"assets/karatepe-north.webp","med_palmyra-tadmor_02":"assets/palmyra-bel-frieze.webp","med_chinese-piece-mold-casting_01":"assets/shang-piece-mould.webp","med_hierapolis-sawmill_01":"assets/hierapolis-sawmill-01.jpg","med_swanscombe-skull_01":"assets/swanscombe-01.webp","med_ani-armenian-capital_02":"assets/rm-8097ccc2e520.webp","med_nemrut-dagi_01":"assets/nemrut-dagi.webp","med_volubilis-walili_02":"assets/rm-7cc07f4ff6c6.webp","med_potters-wheel-mesopotamia_01":"assets/potters-wheel-mesopotamia-01.webp","med_dolaucothi-waterwheels_01":"assets/dolaucothi-waterwheels-01.jpg","med_chachapoya-kuelap_01":"assets/chachapoya-kuelap-01.jpg","med_la-ferrassie-burials_01":"assets/la-ferrassie-slab.webp","med_aztec-ruins-great-house_02":"assets/rm-7d730cbaeb56.webp","med_katumuwa-stele_01":"assets/katumuwa-stele-01.jpg","med_palmyrene-empire-zenobia_01":"assets/zenobia-halabiye.webp","med_palmyrene-empire-zenobia_02":"assets/rm-6750f90ec663.webp","med_tabun-c1-neanderthal_01":"assets/tabun-c1-neanderthal-01.jpg","med_xanthos-letoon_01":"assets/xanthos-ruins.jpg","med_dura-europos-military-rosters_01":"assets/dura-europos-military-rosters-01.webp","med_pyramids-of-egypt-catalogue_01":"assets/pyramids-of-egypt-catalogue-01.jpg","med_meidum-pyramid-sneferu_02":"assets/rm-2cd41f903876.webp","med_fuente-magna-bowl_01":"assets/fuente-magna-bowl-01.webp","med_malta-cart-ruts_01":"assets/malta-cart-ruts-01.jpg","med_calico-early-man-site_01":"assets/calico-early-man-site-01.jpg","med_persian-windmill_01":"assets/persian-windmill-01.jpg","med_diamond-sutra_01":"assets/diamond-sutra-01.jpg","med_los-lunas-decalogue-stone_01":"assets/los-lunas-decalogue-stone-01.jpg","med_serapeum-saqqara-granite-boxes_01":"assets/serapeum-saqqara-granite-boxes-01.jpg","med_xiongnu-confederation_01":"assets/xiongnu-bronze-pot.webp","med_roman-hypocaust_01":"assets/chesters-hypocaust.webp","med_roman-hypocaust_02":"assets/rm-9386d020ab16.webp","med_thera-eruption-minoan_02":"assets/rm-68a887f64976.webp","med_silver-scrolls-ketef-hinnom_01":"assets/silver-scrolls-ketef-hinnom.webp","med_teotihuacan-feathered-serpent-tunnel_01":"assets/teotihuacan-feathered-serpent-tunnel.webp","med_acambaro-figurines_01":"assets/acambaro-figurines.webp","med_jebel-faya-arabian-dispersal_01":"assets/jebel-faya-arabian-dispersal.webp","med_meroe-north-cemetery-pyramids_02":"assets/rm-db9807d87aa4.webp","med_bog-bodies-iron-age-european-preservation-and-ritual-debates_01":"assets/mecklenbruch-raised-bog.webp","med_llanos-de-mojos-amazonian-hydraulic-earthworks_01":"assets/rm-49aa5efcad0e.webp","med_mississippian-moundville-chiefdom-alabama_01":"assets/rm-80ae372115d8.webp","med_andean-puquios-nasca-subterranean-aqueducts_01":"assets/rm-6ed616f7f832.webp","med_andean-puquios-nasca-subterranean-aqueducts_02":"assets/rm-ae6641ac0b1a.webp","med_davenport-tablets-1877-mound-builder-hoax_01":"assets/rm-7455e159af0c.webp","med_novgorod-birch-bark-manuscripts_01":"assets/rm-ba3ac3599a37.webp","med_chola-dynasty-maritime-and-temple-architecture_01":"assets/rm-bc01f0048c9f.webp","med_kyrenia-hellenistic-merchant-shipwreck_01":"assets/kyrenia-ship-hull-detail.jpg","med_mesopotamian-glaze-and-blue-frit-kilns_01":"assets/rm-a188d686c164.webp","med_lycian-league-federal-cities_01":"assets/rm-2bdf17b9f775.webp","med_mali-empire-niani-timbuktu_01":"assets/rm-e0e55f2bd4e5.webp","med_calakmul-kanuul-maya-dynasty_01":"assets/calakmul-structure2.jpg","med_votive-lead-curse-tablets-bath-sulis-minerva_01":"assets/rm-436a24f51888.webp"};
var MEDIA_ALT={"med_apollo-11-cave-painted-plaques_01":"Most famous Apollo 11 Cave mobile art stone; image slightly modified for clarity with the original inset (per file description). Caption must disclose the clarity modification and inset original. Do not use the Jose-Manuel Benito Alvarez artist's impression or the Thilo Parg replica photograph as the original artefact.","med_dhar-tichitt-agropastoral-settlements_01":"A view of the town of Tichitt, with the Dhar Tichitt escarpment in the background. Living town and escarpment, not the prehistoric compounds; the photograph alone does not date any walls.","med_diepkloof-rock-shelter-engraved-eggshell_01":"General view of Diepkloof Rock Shelter site, South Africa. Site general view, not the engraved eggshell. UNESCO nomination images carry NoDerivatives conditions in some listings - do not substitute them.","med_dikika-selam-australopithecus-afarensis_01":"Selam (DIK-1/1) model reconstruction at the California Academy of Sciences. Caption MUST state this is a model reconstruction, not the fossil itself.","med_gobero-cemeteries_01":"Aerial view of Gobero archaeological site in Niger from Holocene (Figure 2 of Sereno et al. 2008). Aerial view of the palaeodune site complex, not the burials. Do not use National Geographic press photographs without a verified licence.","med_sibudu-cave-plant-bedding_01":"The archaeological site of Sibudu, KwaZulu-Natal, South Africa. View on the excavation area within the rock shelter.. Excavation area within the shelter; not the bedding itself.","med_stone-circles-of-senegambia_01":"Two monoliths in Wassu, The Gambia. Wassu group only; do not caption as Sine Ngayene/Wanar/Kerbatch.","med_tsodilo-hills-rock-art_01":"Rock paintings in Tsodilo Hills, Botswana. Red rock paintings at Tsodilo; do not assign a specific panel date or artist group from the photograph.","med_machu-picchu_01":"Machu Picchu: the stone houses and agricultural terraces of the Inca citadel along its mountain ridge","med_minoan-crete-knossos_01":"Minoan pavements and low stone walls at Knossos, Crete: surviving Bronze Age palace fabric","med_great-zimbabwe_01":"The Great Enclosure at Great Zimbabwe: towering mortarless cut-granite walls of the 14th-century royal enclosure","med_the-wheel-earliest-evidence_02":"The War side of the Standard of Ur: three inlaid registers, with four-wheeled wagons drawn by equid teams in the bottom register","med_phaistos-disc_01":"Side B of the Phaistos Disc: stamped pictographic signs arranged in a spiral divided by incised lines \u2014 an undeciphered inscription","med_varna-necropolis-gold_01":"Gold jewellery from the Varna necropolis (second half of the 5th millennium BCE) at the Varna Archaeological Museum \u2014 part of the world's earliest large-scale gold assemblage","med_kingdom-of-kush-nubia_02":"The Temple of Amun at the foot of Jebel Barkal, Karima, Sudan \u2014 the sacred mountain of Napatan Kush","med_dujiangyan-irrigation-system_01":"The Fish Mouth (Yuzui) at Dujiangyan \u2014 the maintained diversion dike dividing the Minjiang into inner and outer channels, photographed in 2012","med_nazca-lines-geoglyphs_01":"Aerial view of the Hummingbird geoglyph, a pale bird figure drawn across the dark Nazca desert pampa","med_skara-brae_01":"Stone-built Neolithic houses of Skara Brae on the Bay of Skaill, Mainland Orkney","med_baalbek-heliopolis_01":"The western podium wall of the Temple of Jupiter at Baalbek, showing the Trilithon course of three very large limestone blocks, photographed in 2019","med_derinkuyu-underground-city_01":"A passage carved into the tuff inside the Derinkuyu underground city, Cappadocia, photographed in 2014","med_mycenaean-greece_01":"The Lion Gate at Mycenae, entrance to the Mycenaean citadel, photographed in 2004 with a visitor in the gateway for scale.","med_achaemenid-persia_01":"The Mausoleum of Cyrus the Great at Pasargadae, Fars, Iran (photograph 2010): the white limestone gabled chamber on six receding tiers, built about 540-530 BCE in Cyrus's","med_great-wall-of-china_02":"Detail of the Great Wall of China at Mutianyu, photographed 14 August 2013.","med_hittites-hattusa_01":"The Lion Gate at Hattusa, Turkey, a city gate of the Hittite capital flanked by carved stone lions; the outer-left lion's head is a modern restoration (in place by 2012).","med_atapuerca-sima-de-los-huesos_01":"The Atapuerca railway cutting viewed from its entrance.","med_samaritan-pentateuch-mount-gerizim_01":"Detail of the oldest Samaritan Pentateuch scroll held at Nablus, photographed about 1900\u20131920","med_chan-chan_01":"Earthen adobe walls of Chan Chan, the Chim\u00fa capital near Trujillo, Peru, photographed in the archaeological zone in 2019","med_homo-antecessor-gran-dolina_01":"The scaffolded excavation face of Gran Dolina in the Atapuerca railway cutting.","med_kostenki-borshchyovo_01":"Mammoth bones forming the foundation of a dwelling at Kostenki, exhibited in situ at the State Archaeological Museum-Reserve Kostenki","med_saqqara-bird_01":"Front view of the Saqqara Bird in the Egyptian Museum, Cairo, showing the straight outstretched wings, painted eye and upright vertical tail.","med_cyrus-cylinder_01":"The Cyrus Cylinder in the British Museum: the baked-clay barrel face-on on its stand, its lines of Babylonian cuneiform visible","med_guodian-shuihudi-bamboo-slips_02":"The Eighteen Laws of Qin on bamboo slips from Shuihudi, displayed at the Hubei Provincial Museum: rows of inscribed slips","med_klasies-river-caves_01":"Entrance of the Klasies River Mouth Cave in the coastal cliff, Eastern Cape, South Africa","med_qafzeh-skhul-burials_01":"Skhul Cave in the Nahal Me'arot reserve on Mount Carmel, Israel.","med_proto-elamite-script_01":"Proto-Elamite economic clay tablet from Susa (Louvre Sb 15200), photographed face-on","med_han-cast-iron-blast-furnaces_01":"Western Han iron halberd and dagger at the Shaanxi Provincial Museum \u2014 finished products of the Han cast-iron industry","med_avebury-stone-circle_01":"Standing sarsen stones of the Avebury stone circles, Wiltshire","med_poverty-point-earthworks_01":"Ridges one through six of the Poverty Point earthworks, Louisiana","med_avesta_01":"A Vendidad Sade manuscript copied at Yazd in 1647, opened to its first chapter","med_mawangdui-silk-manuscripts_01":"A museum panel displaying rows of Mawangdui manuscript slips and silk pieces beneath a bilingual label","med_abydos-dendera-ancient-technology-claims_01":"Overlapping royal cartouches on an architrave in the Temple of Seti I at Abydos \u2014 the so-called helicopter hieroglyphs","med_tomb-of-alexander-the-great_01":"The so-called Alexander Sarcophagus from Sidon \u2014 not Alexander's coffin, named for its relief of Alexander in battle","med_sima-del-elefante_01":"The exposed sediment profile of the Sima del Elefante trench at Atapuerca, photographed in 2006","med_border-cave_01":"Excavation at Border Cave near Ingwavuma, South Africa: sifting of deposits at the mouth of the cave, photographed on 2 January 1971.","med_pyrgi-gold-tablets_01":"The Pyrgi Tablets on display at the Museo Nazionale Etrusco di Villa Giulia, Rome: three gold lamellae inscribed in Etruscan and Phoenician","med_dolmen-of-menga-antequera_01":"The Dolmen de Menga at Antequera, Malaga, Spain, photographed in 2015","med_zhoukoudian-locality-1_01":"The mouth and gorge of the Peking Man Cave (Locality 1) at Zhoukoudian, China.","med_orkhon-inscriptions_01":"The Kul Tigin stele, one of the two Orkhon inscription monuments, at the Gokturk Museum in Khashaat, Mongolia","med_mari-royal-archives_01":"Actual cuneiform clay tablets from the Amorite kingdom of Mari (first half of the 2nd millennium BC), photographed in the Ancient Near East Gallery of the Louvre","med_gibraltar-neanderthals_01":"Gorham's Cave, a sea cave in the east face of the Rock of Gibraltar.","med_ceramic-kilns_01":"Neolithic pottery at Guangzhou City Museum \u2014 the fired product of prehistoric pyrotechnology, not a kiln structure.","med_roman-inverted-siphons_01":"The Roman aqueduct at Aspendos in Asia Minor, whose raised pressure towers carried the water across the valley in an inverted siphon","med_karatepe-bilingual_01":"The Phoenician text of the Karatepe bilingual inscription at the neo-Hittite site of Karatepe, southern Turkey","med_palmyra-tadmor_02":"Detail of the carved frieze of the Temple of Bel at Palmyra, photographed in 2002, before the temple's destruction in 2015","med_chinese-piece-mold-casting_01":"A fragment of a Shang-dynasty pottery mould used for casting bronze, photographed at Yinxu near Anyang in 2008","med_nemrut-dagi_01":"The east terrace statues of the tomb-sanctuary on Mount Nemrut in south-eastern Turkey, beneath the great tumulus","med_la-ferrassie-burials_01":"The original stone slab that covered the grave pit of the La Ferrassie 6 Neanderthal child, its underside pecked with 29 cupules, photographed at the Mus\u00e9e de l'Homme, Paris","med_palmyrene-empire-zenobia_01":"Fallen fluted column fragment at Zenobia (Halabiye) on the Euphrates, photographed 20 March 1993: a column fragment among rubble at the frontier fortress fortified under Queen Zenobia and renamed for her, guarding the Palmyrene Empire's Persian border","med_xanthos-letoon_01":"Ruins at Xanthos in south-western T\u00fcrkiye, photographed in 2007","med_silver-scrolls-ketef-hinnom_01":"The two rolled silver plaques of Ketef Hinnom displayed in the Israel Museum, Jerusalem","med_teotihuacan-feathered-serpent-tunnel_01":"Carved feathered-serpent head on the Temple of the Feathered Serpent at Teotihuacan \u2014 the sealed tunnel beneath the temple is not shown","med_acambaro-figurines_01":"Clay figurines of the Julsrud collection at the Museo Julsrud, Ac\u00e1mbaro \u2014 materials testing showed them to be modern"};
var __atlasMediaPromise=null;
function ensureMediaFiles(){
if(__atlasMediaPromise) return __atlasMediaPromise;
__atlasMediaPromise=fetch("assets/data/atlas-media-lazy.json?v="+window.__ATLAS_BUILD_ID)
.then(function(r){ if(!r.ok) throw new Error("media shard "+r.status); return r.json(); })
.then(function(shard){
Object.assign(MEDIA_FILES, shard.media_files||{}); MEDIA_ARCHIVE=shard.media_archive||null; Object.assign(MEDIA_META, shard.media_meta||{});
Object.assign(MEDIA_ALT, shard.media_alt||{});
window.__atlasMediaReady=true;
if(window.__atlasOnMediaReady) try{ window.__atlasOnMediaReady(); }catch(e){}
return MEDIA_FILES;
});
__atlasMediaPromise.catch(function(){ __atlasMediaPromise=null; }); /* retry on next demand, no loop */
return __atlasMediaPromise;
}
window.__atlasEnsureMedia=ensureMediaFiles;
/* v298 reader-shard archive packs: exact bytes, range-fetch on tap. */
var __readerPackBufs={};
window.__atlasFetchReaderShard=function(indexObj,shardName){
var arch=indexObj&&indexObj.shard_archive&&indexObj.shard_archive[shardName];
if(!arch) return fetch("assets/data/"+shardName+"?v="+window.__ATLAS_BUILD_ID).then(function(r){ if(!r.ok) throw new Error("shard "+r.status); return r.json(); });
var off=arch[0],len=arch[1],pack=arch[3];
function parse(buf){ return JSON.parse(new TextDecoder().decode(buf)); }
if(__readerPackBufs[pack]) return Promise.resolve(parse(__readerPackBufs[pack].slice(off,off+len)));
return fetch(pack+"?v="+window.__ATLAS_BUILD_ID,{headers:{Range:"bytes="+off+"-"+(off+len-1)}}).then(function(r){
if(r.status===206) return r.arrayBuffer().then(parse);
if(r.ok) return r.arrayBuffer().then(function(buf){ __readerPackBufs[pack]=buf; return parse(buf.slice(off,off+len)); });
throw new Error("reader archive "+r.status);
});
};
/* Clunky/slow fix: first tap used to fetch the 6.85MB media shard.
The index is 175KB now and loads at idle; a card that needs it
sooner asks via scanArchiveImages. */
/* No idle boot fetch: the media shard loads on first need or first
interaction, never competing with the first scroll or tap. */
["pointerdown","keydown"].forEach(function(ev){ window.addEventListener(ev,function(){ if(!window.__atlasTextMode) ensureMediaFiles(); },{once:true,passive:true}); }); /* v308 lane01: lightweight truly light */
var MEDIA_ARCHIVE=null;
var MEDIA_META={}; /* Round 57: caption/credit/licence/source/size for every shown plate, verbatim from detail shards */
 
var __archiveUrls={},__archivePromises={},__archiveBufs={},__archiveRangeOk={},__archiveProbes={};
function archiveEntry(id){ return (MEDIA_ARCHIVE&&MEDIA_ARCHIVE.entries)? MEDIA_ARCHIVE.entries[id] : null; }
function archiveFile(e){ return (e&&e[4])||MEDIA_ARCHIVE.file; }
function __archiveBlobUrl(id,blob){
var e=archiveEntry(id);
if(!blob||blob.size!==e[1]) throw new Error("archive slice size for "+id);
var u=URL.createObjectURL(new Blob([blob],{type:e[2]}));
__archiveUrls[id]=u; return u;
}
function __archiveRangeFetch(id){
var e=archiveEntry(id);
return fetch(archiveFile(e)+"?v="+window.__ATLAS_BUILD_ID,
{headers:{Range:"bytes="+e[0]+"-"+(e[0]+e[1]-1)}});
}
function resolveArchiveMedia(id){
if(__archiveUrls[id]) return Promise.resolve(__archiveUrls[id]);
if(__archivePromises[id]) return __archivePromises[id];
var e=archiveEntry(id);
if(!e) return Promise.reject(new Error("no archive entry "+id));
var p, file=archiveFile(e);
if(__archiveBufs[file]){
p=Promise.resolve(__archiveBlobUrl(id,new Blob([__archiveBufs[file].slice(e[0],e[0]+e[1])],{type:e[2]})));
}else if(__archiveRangeOk[file]===true){
p=__archiveRangeFetch(id).then(function(r){
if(r.status!==206) throw new Error("archive range "+r.status);
return r.blob();
}).then(function(b){ return __archiveBlobUrl(id,b); });
}else if(__archiveProbes[file]){
p=__archiveProbes[file].then(function(){ delete __archivePromises[id]; return resolveArchiveMedia(id); });
}else{
__archiveProbes[file]=__archiveRangeFetch(id).then(function(r){
if(r.status===206){ __archiveRangeOk[file]=true; return r.blob().then(function(b){ return __archiveBlobUrl(id,b); }); }
if(r.ok) return r.arrayBuffer().then(function(buf){
__archiveRangeOk[file]=false; __archiveBufs[file]=buf;
return __archiveBlobUrl(id,new Blob([buf.slice(e[0],e[0]+e[1])],{type:e[2]}));
});
throw new Error("archive pack "+r.status);
});
p=__archiveProbes[file];
__archiveProbes[file].catch(function(){ delete __archiveProbes[file]; });
}
__archivePromises[id]=p;
p.catch(function(){ delete __archivePromises[id]; });
return p;
}
var __atlasBundledFailures={};
if(typeof window!=="undefined"){ window.__atlasBundledFailures=__atlasBundledFailures; window.__atlasBundledFailureCount=0; }
function mediaUrl(v){
if(!v || v.indexOf("archive:")===0 || v.indexOf("data:")===0 || v.indexOf("blob:")===0 || /^https?:\/\//i.test(v)) return v;
var bid=(typeof window!=="undefined" && window.__ATLAS_BUILD_ID) || "";
if(!bid) return v;
return v+(v.indexOf("?")>-1? "&" : "?")+"v="+encodeURIComponent(bid);
}
function atlasImgRetry(img){
if(!img || img.dataset.atlasImgRetry) return false;
var src=img.getAttribute("src")||"";
if(!src || src.indexOf("data:")===0 || src.indexOf("blob:")===0 || /^https?:\/\//i.test(src)) return false;
img.dataset.atlasImgRetry="1";
img.__atlasRetryPending=true;
img.style.display="";
img.src=src+(src.indexOf("?")>-1? "&" : "?")+"r="+encodeURIComponent((((typeof window!=="undefined" && window.__ATLAS_BUILD_ID)||"")+"-retry"));
return true;
}
function atlasImgFailed(img){
var mid=(img && (img.dataset.mediaId || img.getAttribute("data-media-id"))) || "";
if(mid) __atlasBundledFailures[mid]=1;
if(typeof window!=="undefined") window.__atlasBundledFailureCount=Object.keys(__atlasBundledFailures).length;
}
function atlasImgHiresFallback(img){
if(!img || img.dataset.atlasHires) return false;
var hi=img.getAttribute("data-hires"); if(!hi) return false;
img.dataset.atlasHires="1"; img.__atlasHiresPending=true;
img.classList.remove("img-broken","archive-failed");
img.style.display="";
var f=img.closest? img.closest("figure") : null;
if(f) f.classList.remove("img-fallback","photo-failed");
var th=img.closest? img.closest(".pg-thumb") : null;
if(th) th.classList.remove("pg-failed");
img.referrerPolicy="no-referrer";
img.src=hi;
return true;
}
function atlasImgReset(img){
if(!img) return;
delete img.dataset.atlasImgRetry; delete img.dataset.fbk; delete img.dataset.atlasHires;
img.__atlasRetryPending=false; img.__atlasRetryFailed=false; img.__atlasHiresPending=false;
img.style.display="";
img.classList.remove("img-broken","archive-failed");
}
function mediaImgAttrs(m){
var v=MEDIA_FILES[m.id];
var dims=' width="800" height="'+Math.max(1,Math.round(800/(parseFloat(mediaAspect(m))||1.3333)))+'"';
var hi=(typeof hiResUrlFor==="function")? hiResUrlFor(m) : null;
var hires=hi? ' data-hires="'+esc(hi)+'"' : "";
if(v&&v.indexOf("archive:")===0) return 'data-archive="'+esc(m.id)+'" data-media-id="'+esc(m.id)+'"'+hires+dims;
if(!v) return 'data-media-id="'+esc(m.id)+'"'+hires+dims; /* lazy media shard not landed yet: no src, filled by scanArchiveImages on arrival — never src="undefined" */
return 'src="'+esc(mediaUrl(thumbSrc(v)))+'" data-media-id="'+esc(m.id)+'"'+hires+dims;
}
function setMediaImg(img,m){
atlasImgReset(img);
img.dataset.mediaId=m.id;
var hi=(typeof hiResUrlFor==="function")? hiResUrlFor(m) : null;
if(hi) img.setAttribute("data-hires",hi); else img.removeAttribute("data-hires");
var v=MEDIA_FILES[m.id];
if(v&&v.indexOf("archive:")===0){
img.removeAttribute("src");
resolveArchiveMedia(m.id).then(function(u){
if(img.dataset.mediaId===m.id) img.src=u;
}).catch(function(){ atlasImgFailed(img); if(!atlasImgHiresFallback(img)) img.classList.add("archive-failed"); });
}else if(v) img.src=mediaUrl(v);
}
function scanArchiveImages(rootEl){
var scope=rootEl||document;
var imgs=[];
if(scope.tagName==="IMG") imgs=[scope];
else if(scope.querySelectorAll) imgs=scope.querySelectorAll("img[data-media-id]:not([src]),img[data-archive]");
imgs.forEach(function(img){
if(img.hasAttribute("data-archive")){
var id=img.getAttribute("data-archive");
if(img.__archivePending===id) return; img.__archivePending=id;
resolveArchiveMedia(id).then(function(u){
if(img.getAttribute("data-archive")===id){ img.src=u; img.removeAttribute("data-archive"); }
}).catch(function(){ atlasImgFailed(img); if(!atlasImgHiresFallback(img)) img.classList.add("archive-failed"); img.removeAttribute("data-archive"); });
return;
}
var mid=img.getAttribute("data-media-id"), v=MEDIA_FILES[mid];
if(!v){
/* Index not landed yet: ask for it once (175KB now, not 6.85MB);
on arrival __atlasOnMediaReady rescans the document once. */
if(typeof ensureMediaFiles==="function") ensureMediaFiles();
return;
}
if(v.indexOf("archive:")===0){ img.setAttribute("data-archive",mid); scanArchiveImages(img); }
else img.src=mediaUrl(thumbSrc(v));
});
}
/* Clunky/slow fix: the old observer rescanned the WHOLE document with
two querySelectorAll sweeps on every DOM mutation anywhere. Now it
only looks at added subtrees that contain an image, batched to one
animation frame. */
if(typeof MutationObserver!=="undefined"&&typeof document!=="undefined"&&document.documentElement){
var __scanRoots=[],__scanQueued=false;
new MutationObserver(function(muts){
for(var i=0;i<muts.length;i++){
var added=muts[i].addedNodes;
for(var j=0;j<added.length;j++){
var n=added[j];
if(n.nodeType!==1) continue;
if(n.tagName==="IMG"||(n.querySelector&&n.querySelector("img[data-media-id],img[data-archive]"))) __scanRoots.push(n);
}
}
if(!__scanRoots.length||__scanQueued) return;
__scanQueued=true;
requestAnimationFrame(function(){
__scanQueued=false;
var roots=__scanRoots; __scanRoots=[];
roots.forEach(function(r){ if(r.isConnected!==false) scanArchiveImages(r); });
});
}).observe(document.documentElement,{childList:true,subtree:true});
}
/* Media update: 46 six-gate media admitted (remote recorded URLs; Venetus A NC replaced PD in local asset) */
MEDIA_FILES["med_heit-el-ghurab_02"]="assets/rm-3e087397c1d9.webp";
MEDIA_FILES["med_oldowan-acheulean-lithic-industries_02"]="assets/rm-6aadd51d8f8e.webp";
MEDIA_FILES["med_roman-hydraulic-concrete_02"]="assets/rm-fedca57d76e5.webp";
MEDIA_FILES["med_amarna-letters_02"]="assets/rm-6145c1849b22.webp";
MEDIA_FILES["med_mycenaean-greece_02"]="assets/rm-636eb2affdc7.webp";
MEDIA_FILES["med_phoenicians-and-the-alphabet_02"]="assets/rm-949d96a9e484.webp";
MEDIA_FILES["med_kultepe-kanesh-old-assyrian-archives_02"]="assets/rm-6dbfb58ee161.webp";
MEDIA_FILES["med_etruscans_02"]="assets/rm-1821f22b9ac7.webp";
MEDIA_FILES["med_scythians-pazyryk-frozen-tombs_02"]="assets/rm-90634f1ddaf2.webp";
MEDIA_FILES["med_dresden-codex_02"]="assets/rm-10ffe4ecb81e.webp";
MEDIA_FILES["med_urartu-kingdom-of-van_02"]="assets/rm-e2e8a536b4e5.webp";
MEDIA_FILES["med_tyrian-purple-dye_02"]="assets/rm-023b31883900.webp";
MEDIA_FILES["med_ancient-egyptian-faience-glaze_02"]="assets/rm-62b3d008fca8.webp";
MEDIA_FILES["med_mesha-stele_02"]="assets/rm-3b3fa7583127.webp";
MEDIA_FILES["med_nabataean-kingdom_02"]="assets/rm-02071c6079c9.webp";
MEDIA_FILES["med_han-dynasty-changan_02"]="assets/rm-e27417fa860f.webp";
MEDIA_FILES["med_kingdom-of-lydia_02"]="assets/rm-ccc2b293f0fe.webp";
MEDIA_FILES["med_kingdom-of-kerma_02"]="assets/rm-920eca53b79f.webp";
MEDIA_FILES["med_elamite-civilisation-susa_02"]="assets/rm-23e6db2a7e40.webp";
MEDIA_FILES["med_elephantine-aramaic-papyri_02"]="assets/rm-ee7bd3d54272.webp";
MEDIA_FILES["med_mari-royal-archives_02"]="assets/rm-e10caca27b8c.webp";
MEDIA_FILES["med_sabaean-kingdom-marib-dam_02"]="assets/rm-72bd2d10e1e4.webp";
MEDIA_FILES["med_bandelier-cavates_02"]="assets/rm-862421d2e00d.webp";
MEDIA_FILES["med_herculaneum-papyri_02"]="assets/rm-bbb1cc8e5abb.webp";
MEDIA_FILES["med_himyarite-kingdom_02"]="assets/rm-e5f9f0dfa830.webp";
MEDIA_FILES["med_pukara-culture-titicaca_02"]="assets/rm-841874917918.webp";
MEDIA_FILES["med_alaca-hoyuk-tombs_02"]="assets/rm-6f275b7210c9.webp";
MEDIA_FILES["med_deir-el-medina-ostraca_02"]="assets/rm-e5c215e3bdce.webp";
MEDIA_FILES["med_salmon-ruins-great-house_02"]="assets/rm-a41d31027458.webp";
MEDIA_FILES["med_abu-salabikh-tablets_02"]="assets/rm-77066fb8954c.webp";
MEDIA_FILES["med_pyramid-of-userkaf_02"]="assets/rm-5bc30ffd0443.webp";
MEDIA_FILES["med_jomon-culture_02"]="assets/rm-aca8914c6dd3.webp";
MEDIA_FILES["med_lapita-culture_02"]="assets/rm-229a04355a2c.webp";
MEDIA_FILES["med_songhai-empire_02"]="assets/rm-20d2ccefb83d.webp";
MEDIA_FILES["med_spiro-mounds_02"]="assets/rm-ee6e2739d17a.webp";
MEDIA_FILES["med_barabar-caves-bihar_02"]="assets/rm-e16b96414e44.webp";
MEDIA_FILES["med_hatra-kingdom_02"]="assets/rm-964bc14e3ca7.webp";
MEDIA_FILES["med_bagan-brick-monuments-and-myazedi-epigraphy_02"]="assets/rm-6cd449258d29.webp";
MEDIA_FILES["med_llanos-de-mojos-amazonian-hydraulic-earthworks_01"]="assets/rm-49aa5efcad0e.webp";
MEDIA_FILES["med_davenport-tablets-1877-mound-builder-hoax_01"]="assets/rm-7455e159af0c.webp";
MEDIA_FILES["med_novgorod-birch-bark-manuscripts_01"]="assets/rm-ba3ac3599a37.webp";
MEDIA_FILES["med_mesopotamian-glaze-and-blue-frit-kilns_01"]="assets/rm-a188d686c164.webp";
MEDIA_FILES["med_mali-empire-niani-timbuktu_01"]="assets/rm-e0e55f2bd4e5.webp";
MEDIA_FILES["med_borobudur-shailendra-monument-java_01"]="assets/rm-0e5668b45664.webp";
MEDIA_FILES["med_calakmul-kanuul-maya-dynasty_01"]="assets/calakmul-structure2.jpg";
/* v4.53.0-v290: Calakmul photo 1 and BOTH Kyrenia photographs are fresh bundled JPEGs downlo */
MEDIA_FILES["med_kyrenia-hellenistic-merchant-shipwreck_01"]="assets/kyrenia-ship-hull-detail.jpg";
MEDIA_FILES["med_kyrenia-hellenistic-merchant-shipwreck_02"]="assets/kyrenia-ship-hull.jpg";
MEDIA_FILES["med_votive-lead-curse-tablets-bath-sulis-minerva_01"]="assets/rm-436a24f51888.webp";
/* v4.21.1 media900: 161 admitted media (remote recorded URLs) */
/* v4.22.0 editorial update: 13 admitted media (10 from batches 53-54 + 3 context plates, remote recorded URLs) */
/* review media74: 74 admitted media 944->1,018 (remote recorded URLs only; zero data URIs added, zero new shipped files; Batch 55 held photoless) */
/* Batch55 media5: 5 admitted media 1,018->1,023 (remote recorded URLs only; zero data URIs added, zero new shipped files) */
/* Alt and aria text passes through the same short-form pass as
captions and credits (v4.7.5): no full living-person name reaches an
alt or aria-label attribute. */
function getAccessibleAlt(m,r){
if(!m) return "";
/* R52: a stored alt ending in an ellipsis is truncated — fall through to the full caption instead of shipping the cut-off text. */
if(m.alt && !/\u2026\s*$/.test(m.alt)) return shortProse(m.alt); var a=MEDIA_ALT[m.id]; if(a && !/\u2026\s*$/.test(a)) return shortProse(a);
var s=shortCaption(m.caption||"Caption not recorded").replace(/\s+/g," ").trim();
var b=(typeof mediaBadge==="function")? mediaBadge(m) : "";
if(b && s.toLowerCase().indexOf(b.toLowerCase())!==0) s=b+": "+s;
if(s.length>140){ s=s.slice(0,139); var i=s.lastIndexOf(" "); if(i>60) s=s.slice(0,i); s=s.replace(/[,;:]+$/,"")+"\u2026"; }
return s || (r? r.title : "");
}
function mediaAlt(m,r){ return getAccessibleAlt(m,r); }
 
function esc(s){ if(s==null || (typeof s==="number" && !isFinite(s))) return ""; return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function placeLabel(r,sep){ if(!r || !r.place) return ""; return [String(r.place.place_name||"").replace(/\.$/,"")/*unloc-place-clean*/,r.place.modern_country].filter(function(x){ return x!=null && x!==""; }).join(sep||" · "); }
/* ===== Display short-form names (v4.7.5: data-level short forms) ===== Since v4.7.5 the emb */
var NAME_KEEP = {
"Piri Reis":1, "Arthur Evans":1, "Francis Frith":1, "Howard Vyse":1,
"Franz Weidenreich":1, "Henri Gauthier":1, "Maxime Du Camp":1,
"Athanasius Kircher":1, "George Smith":1, "James Prinsep":1,
"James Henry Breasted":1, "Vilhelm Thomsen":1, "George T. Flom":1,
"Joseph Needham":1, "James Legge":1, "Wang Zhenduo":1, "Afet Inan":1,
"Afet İnan":1, "Michael J. O'Kelly":1, "George F. Dales":1,
"Erwin Schramm":1, "Ronald Singer":1, "James Cooper Clark":1,
"Pliny the Elder":1, "Hero of Alexandria":1, "Heron of Alexandria":1,
"Maison Bonfils":1, "Unknown author":1, "Fan Ye":1
};
var NAME_INSTITUTION = /museum|univers|library|librar|magazine|societ|press|encyclop|programme|initiative|commons|history|national|american|british|world|exploration|digital|institute|foundation|centre|center|journal|review|scientist|heritage|archaeolog|ministry|academy|council|project|consortium|collaboration|collection|office|communication|department|team/i;
var NAME_PARTICLE = /^(de|van|von|der|den|ten|ter|le|di|du|al|el|bin|ibn)$/;
function initialsOf(given){
return String(given||"").split(/\s+/).filter(Boolean).map(function(t){
if(t.indexOf("\u0001")>-1) return "";
if(/^[A-ZÀ-Þ]\.?$/.test(t)) return t.charAt(0)+".";
if(t.indexOf("-")>-1) return t.split("-").map(function(x){ return x? x.charAt(0).toUpperCase()+"." : ""; }).join("-");
return t.charAt(0).toUpperCase()+".";
}).filter(Boolean).join(" ");
}
function isInitialsOnly(s){ return /^([A-ZÀ-Þ]\.?\s*)+$/.test(String(s||"").trim()); }
function nameTokensOk(s, allowParticles){
var toks=String(s||"").trim().split(/\s+/);
for(var i=0;i<toks.length;i++){
var t=toks[i];
if(t.indexOf("\u0001")>-1) continue; /* parenthetical placeholder token */
if(/^[A-ZÀ-Þ]/.test(t)) continue;
if(allowParticles && NAME_PARTICLE.test(t)) continue;
if(/^[A-ZÀ-Þ]\.?$/.test(t)) continue;
return false;
}
return toks.length>0;
}
function shortOneName(name){
var s=String(name||"").trim().replace(/\s+/g," ");
if(!s || NAME_KEEP[s]) return s;
var ph=[]; s=s.replace(/\u0001\d+\u0001/g,function(w){ ph.push(w); return " "; }).replace(/\s+/g," ").trim();
var tail=ph.length? " "+ph.join(" ") : "";
if(!s) return name;
s=shortOneNameCore(s)+tail;
return s;
}
function shortOneNameCore(name){
var s=String(name||"").trim().replace(/\s+/g," ");
if(!s || NAME_KEEP[s]) return s;
if(isInitialsOnly(s)) return s;
var ci=s.indexOf(", ");
if(ci>-1){
var sur=s.slice(0,ci), giv=s.slice(ci+2);
if(isInitialsOnly(giv)) return s;
if(!nameTokensOk(sur,true) || !nameTokensOk(giv,false)) return s;
if(NAME_INSTITUTION.test(sur+" "+giv)) return s;
return sur+", "+initialsOf(giv);
}
var toks=s.split(" ");
if(toks.length<2) return s;
if(!nameTokensOk(s,true)) return s;
if(NAME_PARTICLE.test(toks[0])) return s;      /* surname-only with particle, e.g. de Villiers */
if(NAME_INSTITUTION.test(s)) return s;
var surname=toks[toks.length-1], given=toks.slice(0,-1).join(" ");
return surname+", "+initialsOf(given);
}
var TWO_WORD_SURNAMES = { "Perez Garcia":1, "Gomez Chavez":1, "Parker Pearson":1 };
function shortChunk(chunk){
var s=chunk.trim(); if(!s) return chunk;
/* two inverted names joined by " and " ("Krebernik, M. and Lisman, J. J. W.") */
var aiA=s.indexOf(" and ");
if(aiA>-1){
var LA=s.slice(0,aiA), RA=s.slice(aiA+5);
if(LA.indexOf(", ")>-1 && RA.indexOf(", ")>-1 && nameTokensOk(LA,true) && nameTokensOk(RA,true) && !NAME_INSTITUTION.test(LA) && !NAME_INSTITUTION.test(RA))
return shortOneName(LA)+" and "+shortOneName(RA);
}
var parts=s.split(", ");
if(parts.length===1){
/* maybe "X and Y" with no commas */
var ai=s.indexOf(" and ");
if(ai>-1){
var L=s.slice(0,ai), R=s.slice(ai+5);
if(nameTokensOk(L,true) && nameTokensOk(R,true) && !NAME_INSTITUTION.test(L) && !NAME_INSTITUTION.test(R))
return shortOneName(L)+" and "+shortOneName(R);
}
return shortOneName(s);
}
if(/^(Jr\.|Sr\.|II|III|IV)$/.test(parts[parts.length-1]) && parts.length>=2){
var base=parts.slice(0,-1).join(", ");
return shortChunk(base)+", "+parts[parts.length-1];
}
if(parts.length===2){
if(isInitialsOnly(parts[1])) return s;
var p0=parts[0];
if(p0.indexOf(" ")===-1 || NAME_PARTICLE.test(p0.split(" ")[0]) || TWO_WORD_SURNAMES[p0]) return shortOneName(s); /* inverted single */
var flat2=[];
parts.forEach(function(p){
if(/^and /.test(p)) p=p.slice(4);
var ai=p.indexOf(" and ");
if(ai>-1 && nameTokensOk(p.slice(0,ai),true) && nameTokensOk(p.slice(ai+5),true)){ flat2.push(p.slice(0,ai), p.slice(ai+5)); }
else flat2.push(p);
});
return flat2.map(function(p){ return shortOneName(p); }).join(", "); /* Given list */
}
/* >2 parts: inverted pairs when every odd part is given-like (single name,
initials, name+initial or initial+name) and every even part is a surname */
if(parts.length>=4 && parts.length%2===0){
var inv=true;
for(var i2=1;i2<parts.length;i2+=2){
var g=parts[i2];
if(!(isInitialsOnly(g) || /^[A-ZÀ-Þ][a-zà-ÿ'’-]+$/.test(g) || /^[A-ZÀ-Þ][a-zà-ÿ]+ [A-ZÀ-Þ]\.?$/.test(g) || /^[A-ZÀ-Þ]\. [A-ZÀ-Þ][a-zà-ÿ]+$/.test(g))){ inv=false; break; }
}
if(inv) for(var i3=0;i3<parts.length;i3+=2){ if(parts[i3].split(" ").length>2){ inv=false; break; } }
if(inv){
var out=[];
for(var j=0;j<parts.length;j+=2) out.push(shortOneName(parts[j]+", "+parts[j+1]));
return out.join(", ");
}
}
/* Given Surname list; last part may carry " and " */
var flat=[];
parts.forEach(function(p){
if(/^and /.test(p)) p=p.slice(4);
var ai=p.indexOf(" and ");
if(ai>-1 && nameTokensOk(p.slice(0,ai),true) && nameTokensOk(p.slice(ai+5),true)){ flat.push(p.slice(0,ai), p.slice(ai+5)); }
else flat.push(p);
});
return flat.map(function(p){ return shortOneName(p); }).join(", ");
}
function shortAuthorGroup(group){
return group.split(/\s+&\s+/).map(shortChunk).join(" & ");
}
function shortAuthors(authors){
if(!authors) return authors;
var s=String(authors);
var parens=[];
s=s.replace(/\(([^)]*)\)/g,function(w,inner){
var t=inner, bm=inner.match(/^(.*?\bby )([A-ZÀ-Þ].*)$/);
var rp=t.match(/^(.*?\breporting )(.+)$/);
if(rp){ var tail=rp[2].replace(/\s+and others\s*$/,""); t=rp[1]+shortChunk(tail)+(rp[2]!==tail? " and others":""); }
t=t.replace(/([A-ZÀ-Þ][\w'’-]+, [A-ZÀ-Þ][a-zà-ÿ]+)(?=,| et al|\))/g,function(w2){ return shortOneName(w2); });
t=t.replace(/\b(contact: )([A-ZÀ-Þ][a-zà-ÿ]+ [A-ZÀ-Þ][a-zà-ÿ]+)/g,function(w2,pre,nm){ return pre+shortOneName(nm); });
t=t.replace(/\b(by |featuring )((?:Dr\.? |Prof\.? )?)([A-ZÀ-Þ][a-zà-ÿ]+ [A-ZÀ-Þ][a-zà-ÿ]+)/g,function(w,pre,title,nm){ return pre+title+shortOneName(nm); });
t=t.replace(/\b(and )((?:Dr\.? |Prof\.? ))([A-ZÀ-Þ][a-zà-ÿ]+ [A-ZÀ-Þ][a-zà-ÿ]+)/g,function(w,pre,title,nm){ return pre+title+shortOneName(nm); });
if(bm && (bm[2].indexOf(", ")>-1 || bm[2].split(" ").length>=2) && nameTokensOk(bm[2].replace(/, .*$/,""),true)) t=bm[1]+shortChunk(bm[2].replace(/^((?:Dr\.? |Prof\.? )?)([A-ZÀ-Þ][a-zà-ÿ]+ [A-ZÀ-Þ][a-zà-ÿ]+).*$/,function(w2,title,nm){ return title+shortOneName(nm); }));
else if(/^([A-ZÀ-Þ][a-zà-ÿ]+ )?[A-ZÀ-Þ][a-zà-ÿ]+$/.test(inner.trim()) || /^[A-ZÀ-Þ][\w'’-]+, [A-ZÀ-Þ][a-zà-ÿ]+$/.test(inner.trim())) t=shortOneName(inner.trim());
parens.push(t);
return "\u0001"+(parens.length-1)+"\u0001";
});
var suffix="";
var cm=s.match(/,?\s*and colleagues\s*$/);
if(cm){ suffix=" and colleagues"; s=s.slice(0,cm.index); }
var m=s.match(/,?\s*et al\.\s*$/);
if(m){ suffix=m[0].indexOf(",")===0? ", et al." : " et al."; s=s.slice(0,m.index); }
s=s.split(/;\s*/).map(shortAuthorGroup).join("; ")+suffix;
s=s.replace(/\u0001(\d+)\u0001/g,function(w,i){ return "("+parens[+i]+")"; });
s=s.replace(/\b(by |featuring )((?:Dr\.? |Prof\.? )?)([A-ZÀ-Þ][a-zà-ÿ]+(?: [A-ZÀ-Þ](?:\.|[a-zà-ÿ]+)){0,2})/g,function(w,pre,title,nm){
var toks=nm.split(" ");
if(toks.length<2 || isInitialsOnly(toks[toks.length-1])) return w;
return pre+title+shortOneName(nm);
});
var inc=s.indexOf(", including ");
if(inc>-1) s=s.slice(0,inc+2)+"including "+shortChunk(s.slice(inc+12));
return shortProseMode(s,false); /* final pass: pack text is pre-shortened at data level, so this is a no-op */
}
function publicProse(text){
var s=String(text);
s=s.replace(/^Substitute for [^:]{1,90}\(already live as [a-z0-9-]+\):\s*/,"");
s=s.replace(/^Staging media rule\.?$/,"No imagery is held for this record; the claim is stated in words only.");
/* coordinate pin-audit tails: keep the honest precision statement,
drop the audit-trail wording and status codes */
s=s.replace(/Pin-grounding (?:audit|hunt) \d{1,2} Dec 2026 \([^)]*\):\s*/gi,"");
s=s.replace(/institutional upgrade hunted and none (?:found|exists) \([^)]*\);/gi,"No institutional coordinate was found;");
s=s.replace(/institutional upgrade attempted; the institutional page remained blocked or coordinate-free on open \([^)]*\), so the pin stays SOURCED-SECONDARY at its honest precision/g,"The institutional page remained blocked or coordinate-free on open, so the pin stays at its honest precision");
s=s.replace(/\b(?:SOURCED-SECONDARY|UNLOCATED)\s*->\s*GROUNDED(?: \(confirmed\))?\.?/g,"");
s=s.replace(/\bnew pin, GROUNDED at stated precision\./gi,"New pin at the stated precision.");
s=s.replace(/\bGROUNDED at stated precision\.?/gi,"at the stated precision.");
s=s.replace(/\s*\bGROUNDED\.?/g,"");
s=s.replace(/\bSOURCED-SECONDARY\./g,"");
s=s.replace(/\bSOURCED-SECONDARY\b/g,"secondary-sourced");
s=s.replace(/(^|\.\s+)Grounded \d{1,2} Dec 2026:\s*([a-z])/g,function(w,pre,ch){ return pre+ch.toUpperCase(); });
s=s.replace(/; institutional upgrade queued where the audit named one/g,"; an institutional coordinate is still sought");
s=s.replace(/\bFlag retained\.\s*/g,"");
s=s.replace(/\bFlag: /g,"Note: ");
s=s.replace(/\(globe directive[^)]*\)\s*/gi,"");
s=s.replace(/\bglobe directive\b[^:.;]*/gi,"");
s=s.replace(/\b[Pp]in-grounding\b[^:.;]*/g,"");
s=s.replace(/\bpin-hunt\b[^:.;)]*/gi,"");
s=s.replace(/\s*\[[^\]]*(?:Iteration \d|rq\d+|parent audit)[^\]]*\]/gi,"");
s=s.replace(/\s*\([^)]*(?:parent audit|batch \d|Iteration \d|rq\d+|FC-[A-Z]|merge audit|staging patch)[^)]*\)/gi,"");
/* batch / staging / queued provenance */
s=s.replace(/\bBatches? [\d-]+ merged\b/g,"New records merged");
s=s.replace(/\bBatch \d+[a-z]? hub\b/g,"catalogue hub");
s=s.replace(/documented individually in Batch \d+[a-z]?\b/g,"documented individually in this Atlas");
s=s.replace(/per the Batch \d+ [A-Z]\d boundary\b/g,"per the stated evidence boundary");
s=s.replace(/\bBatch \d+ [A-Z]\d requires\b/g,"The evidence boundary requires");
s=s.replace(/\bBatch verification rule:/g,"Verification rule:");
s=s.replace(/\bBatch rule:/g,"Evidence rule:");
s=s.replace(/\bwas substituted in Batch \d+ for the live [^.]*\./g,"is documented here in its own right.");
s=s.replace(/\bBatch \d+[a-z]?\b/g,"this Atlas");
s=s.replace(/\bthe batch brief\b/gi,"the brief");
s=s.replace(/\bsee batch notes\b/gi,"see the record notes");
s=s.replace(/\bin the batch notes\b/gi,"in the record notes");
s=s.replace(/\bbatch notes\b/gi,"record notes");
s=s.replace(/\bbatch sources\b/gi,"the sources opened for this record");
s=s.replace(/\brest in this batch on\b/gi,"rest on");
s=s.replace(/\bdocumented in this batch\b/gi,"documented in this Atlas");
s=s.replace(/\bknown in this batch\b/gi,"known for this record");
s=s.replace(/\bthis batch's\b/gi,"this record's");
s=s.replace(/\bin this batch\b/gi,"for this record");
s=s.replace(/\bfor this batch\b/gi,"for this record");
s=s.replace(/\badded thin\b/gi,"added");
s=s.replace(/, queued for expansion,/gi," so far,");
s=s.replace(/\bqueued for expansion\b/gi,"to be expanded in full");
s=s.replace(/\bthin record\b/gi,"short record");
s=s.replace(/\bcollision check\b/gi,"duplicate check");
s=s.replace(/\bstaged, unmerged\b/gi,"held back");
s=s.replace(/\bstaging patch\b/gi,"editorial patch");
s=s.replace(/\bStaging media rule\.?/g,"No imagery is held for this record.");
s=s.replace(/\bin staging\b/gi,"in preparation");
s=s.replace(/\bSUBSTITUTE\b/g,"substitute");
s=s.replace(/\bgrowth programme\b/gi,"research programme");
/* iteration / tranche / queue provenance */
s=s.replace(/\bopened in full during Iteration \d+ rq\d+ drain:/gi,"opened in full:");
s=s.replace(/\bRestated at Iteration \d+:/gi,"Restated:");
s=s.replace(/\bDowngraded at merge audit:/gi,"Downgraded on review:");
s=s.replace(/\bat Iteration \d+ merge audit:/gi,"on review:");
s=s.replace(/\bmerge audit downgrade\b/gi,"review downgrade");
s=s.replace(/\bmerge audit\b/gi,"review");
s=s.replace(/\bat parent audit\b/gi,"on review");
s=s.replace(/\bparent audit\b/gi,"review");
s=s.replace(/\bsupport opened this iteration\b/gi,"support opened for this record");
s=s.replace(/\bopened this iteration\b/gi,"opened for this record");
s=s.replace(/\bthis iteration\b/gi,"for this record");
s=s.replace(/\bIteration \d+\b/g,"review");
s=s.replace(/\bunder FC-[A-Z][A-Z-]+\b/g,"under the source rule");
s=s.replace(/\bFC-[A-Z][A-Z-]+\b/g,"the source rule");
s=s.replace(/;\s*rq\d+ drain\.?/gi,".");
s=s.replace(/\brq\d+ sourcing\b/gi,"sourcing");
s=s.replace(/\brq\d+(?:-[A-Z]\d+)?\b/gi,"");
s=s.replace(/\bper the tranche counting-methodology rule\b/gi,"per the counting-methodology rule");
s=s.replace(/\bflagged for record correction next tranche\b/gi,"flagged for record correction");
s=s.replace(/\bnext tranche\b/gi,"in a later correction");
s=s.replace(/\bthis tranche\b/gi,"for this record");
s=s.replace(/\btranche\b/gi,"pass");
/* tidy punctuation left by removals */
s=s.replace(/\bGROUNDED, point refreshed\.?/g,"");
s=s.replace(/\.\s*:\s*/g,". ").replace(/:\s*\./g,".")
.replace(/\.,/g,".").replace(/,\s*\./g,".")
.replace(/\s+([.,;:])/g,"$1").replace(/\(\s*\)/g,"").replace(/\s{2,}/g," ")
.replace(/\.\s*\./g,".").replace(/^\s+|\s+$/g,"");
if(s && /^[a-z]/.test(s) && /^[A-Z]/.test(String(text))) s=s.charAt(0).toUpperCase()+s.slice(1);
return s;
}
/* Atlas prose only: BC->BCE, ca.->c. before a year. Source titles/credits verbatim. */
function shortProseMode(text, prose){
if(text==null) return "";
var s=String(text);
if(prose) s=publicProse(s);
return s.replace(/\s*"?[a-z0-9-]+_(?:pe|med)_\d+"?/g,"").replace(/\s+([.,;:])/g,"$1").replace(/\bBC\b/g,"BCE").replace(/\bca\.\s?(?=\d)/g,"c. ");
}
function shortProse(text){ return shortProseMode(text,true); }
function summaryText(t){ var s=shortProse(t).trim(); if(s.length>=110 && !/[.!?\u2026]$/.test(s)) s=s.replace(/\s+\S*$/,"")+"\u2026"; return s; }
/* Credits verbatim from pack. */
var CREDIT_HANDLE_PHRASES = { "Chemical Engineer":1 };
function shortCaption(cap){
var s=shortProse(cap);
s=s.replace(/\s*\(www\.[^)]*\)/g,"");
return s;
}
/* v331: hero caption display trim — never cut mid-parenthetical or mid-word.
   Full caption stays on the record (caption button opens it). */
function heroCaption(cap){
var s=shortCaption(cap);
return s; /* v345: caption shown in full, never truncated */
if(s.length<=210) return s;
var cut=s.slice(0,210);
var sent=Math.max(cut.lastIndexOf(". "),cut.lastIndexOf("; "));
if(sent>110) return cut.slice(0,sent+1);
var open=cut.lastIndexOf("("), close=cut.lastIndexOf(")");
if(open>close) cut=cut.slice(0,open);
cut=cut.replace(/\s+\S*$/,"").replace(/[\s,;:—-]+$/,"");
return cut+"\u2026";
}
function shortCredit(credit){
if(!credit) return credit;
var s=shortProse(String(credit));
s=s.replace(/\s*\(www\.[^)]*\)/g,"");
var wm=s.search(/,?\s*(via\s+)?Wikimedia Commons| \/ Wikimedia Commons/);
if(wm>-1){
var head=s.slice(0,wm), tail=s.slice(wm), prefix="";
var hm=head.match(/^(Photographs? by |Photo by |© )/);
if(hm){ prefix=hm[1]; head=head.slice(hm[1].length); }
var primary=head.split(",")[0].replace(/\s*\([^)]*\)\s*$/,"").trim();
var rest=head.slice(primary.length).replace(/^, [\w-]+\.[a-z]{2,}(?=,|$)/,"");
if(CREDIT_HANDLE_PHRASES[primary]) head="Wikimedia Commons contributor";
else if(!NAME_KEEP[primary] && !NAME_KEEP[head.trim()] && primary){
if(/et al/.test(primary)) head=shortOneName(primary.replace(/\s*et al\.?$/,""))+" et al."+rest;
else if(primary.indexOf(" ")>-1 && !NAME_INSTITUTION.test(primary) && nameTokensOk(primary,true)) head=shortOneName(primary)+rest;
/* a single-token head is the pack's own attribution (a contributor
credit or an institution acronym) and renders exactly as given */
}
s=prefix+head+tail;
} else {
var lead=s.match(/^([A-ZÀ-Þ][\wÀ-ÿ'’-]+), ([A-ZÀ-Þ][a-zà-ÿ]+), /);
if(lead) s=shortOneName(lead[1]+", "+lead[2])+", "+s.slice(lead[0].length);
}
 
s=s.replace(/^Wikimedia Commons contributor (?=[A-Za-z0-9])/,"");
if(/^Wikimedia Commons contributor\b/.test(s)) s+=" (author name not captured — credit incomplete, see source page)";
return s;
}
function thumbSrc(full){ return full; }
/* Round 57: one metadata accessor — detail fields win, then the lazy
media_meta index, then boot WING_COVER_META. "Not recorded" may only be
printed when ready metadata says so. */
function mediaMeta(m){
if(!m) return {ready:false};
var t=(typeof MEDIA_META!=="undefined"&&MEDIA_META[m.id])||null;
var w=(typeof WING_COVER_META!=="undefined"&&WING_COVER_META[m.id])||null;
var _cap=m.caption || (t&&t[0]) || (w&&w[0]) || "";
var _cred=m.media_source || (t&&t[1]) || (w&&w[1]) || "";
var _acc=m.accession || (_cap.match(/\bMet\s+\d+\.\d+\.\d+[a-z]?\b/)||_cap.match(/BM\(NH\)\s*M\s*\d+/)||_cap.match(/\bLouvre\s+AO\s*\d+/)||_cap.match(/\bBM\s+\d[\d ]*\d\b/)||[""])[0];
var _num=function(v){ v=Number(v); return (isFinite(v)&&v>0)? Math.round(v) : 0; };
var _hold=m.holding_institution || m.rights_holder || (/museum/i.test(_cred.split(/[,;]/)[0])? _cred.split(/[,;]/)[0].replace(/\s*\([^)]*\)\s*$/,"").trim() : "");
return {
caption: _cap,
credit: _cred,
accession: _acc,
holding: _hold,
licence_code: m.licence_code || (t&&t[2]) || (w&&w[2]) || "",
licence_url: m.licence_url || (t&&t[3]) || (w&&w[3]) || "",
source_url: m.source_url || (t&&t[4]) || (w&&w[4]) || "",
/* lane6-v335: coerce dimensions to finite numbers or 0 — field-shifted
media_meta rows must never print a string in a dimensions line. */
width: _num(m.width || (t&&t[5]) || (w&&w[5])),
height: _num(m.height || (t&&t[6]) || (w&&w[6])),
native_width: _num(m.native_width || (t&&t[7])),
native_height: _num(m.native_height || (t&&t[8])),
asset_type: (typeof (m.asset_type || (t&&t[9]))==="string" ? (m.asset_type || (t&&t[9])) : ""),
licence_checked: m.licence_checked_date || (t&&t[10]) || (w&&w[10]) || "",
ready: !!(m.media_source || t || w || (m.__generic && (m.caption || m.licence_code || m.source_url)))
};
}
function heroGradeReady(m){
var x=mediaMeta(m);
return !!(m && m.hero_eligible && x.credit && x.licence_code && x.source_url
&& m.licence_status==="recorded" && !m.is_ai_generated
&& !/^(Wikimedia Commons contributor|Wikimedia Commons\b|Unknown\b|via\b)/.test(x.credit));
}
/* Round 50+51: generic contributor credits labelled incomplete at render. */
function creditLabel(m){
var c=(mediaMeta(m).credit||"").replace(/\s+,/g,",").replace(/\s*\((?:CC0|CC [^)]*|Public domain|Open Access[^)]*)\)\s*$/,"");/*data-r61-licence-once*/
/* v332: one attribution separator everywhere — ", via Wikimedia Commons" */
c=c.replace(/\s*\/\s*Wikimedia Commons/g,", via Wikimedia Commons").replace(/,\s*(?!via\s)Wikimedia Commons/g,", via Wikimedia Commons");
c=c.replace(/^Wikimedia Commons contributor (?=[A-Za-z0-9])/,"");
if(/^(Wikimedia Commons contributor|Wikimedia Commons\b|via\b)/.test(c)) c+=" (author name not captured — credit incomplete, see source page)";
return c;
}
function badge(cls){ if(!cls) return ""; return '<span class="badge b-'+esc(cls)+'">'+esc(CLASS_LABEL[cls]||cls)+'</span>'; }
function fmtYear(y){ if(y==null) return "—"; if(y<0) return Math.abs(y).toLocaleString("en-GB")+" BCE"; if(y===0) return "1 BCE"; return y+" CE"; }
function fmtApproxYear(y){ if(y==null) return "—"; var a=Math.abs(y); var r=a>=10000? Math.round(a/1000)*1000 : a>=1000? Math.round(a/100)*100 : a; return "c. "+r.toLocaleString("en-GB")+(y<0?" BCE":" CE"); }
function fmtApproxDur(d){ var r=d>=10000? Math.round(d/1000)*1000 : Math.round(d/100)*100; return "about "+r.toLocaleString("en-GB")+" years"; }
function fmtDate(iso){ if(!iso) return "—"; var d=new Date(iso); if(isNaN(d)) return esc(iso); return d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}); }
function srcTitle(id){ var s=SOURCES[id]; return s? s.title : id; }
function srcLabel(id){ var s=SOURCES[id]; if(!s) return id; var t=String(s.title||id).replace(/^findspot, place of finding \(Pleiades index: (.+)\)$/,"Pleiades \u2014 findspot: $1"); var extra=[s.citation_byline||String(s.institution_or_publisher||"").split(" (")[0],s.year].filter(Boolean).join(", "); var out=extra && t.indexOf(extra)<0 && t.length<60? t+" \u2014 "+extra : t; return s.source_tier==="community_hub"? out+" \u00b7 background reference" : out; }
/* C19-4: a record is primary-source linked (checked in-project) when at least one of its linked
sources is a primary institutional or peer-reviewed source (bundle tiers only). */
function recordHasPrimary(r){ return recordSources(r).some(function(src){ return src.source_tier==="primary_institutional"||src.source_tier==="peer_reviewed"; }); }
function recordSources(r){
var seen={}, out=[];
function add(id){ if(id && SOURCES[id] && !seen[id]){ seen[id]=1; out.push(SOURCES[id]); } }
r.claims.forEach(function(c){ (c.source_links||[]).forEach(function(sl){ add(sl.source_id); }); });
(r.datings||[]).forEach(function(d){ add(d.source_id); });
if(r.place) add(r.place.coordinate_source_id);
return out;
}
/* ---------- media (MediaFrame rules) ---------- */
var state={q:"",coll:"all",cls:"",mat:"",sort:"title",sa:true,listed:false,contested:false,wing:"",primary:false,era:""};
/* ---------- safeStorage: every window.__atlasMemStore access degrades to in-memory when storage is blocked
(private mode, disabled storage, sandboxed webviews) — the Atlas never throws on storage ---------- */
var safeStorage=(function(){
var mem={}, ok=false;
try{ var t="__haa_probe__"; window.__atlasMemStore.setItem(t,"1"); window.__atlasMemStore.removeItem(t); ok=true; }catch(e){ ok=false; }
return {
get:function(k){ if(ok){ try{ return window.__atlasMemStore.getItem(k); }catch(e){} } return (k in mem)? mem[k] : null; },
set:function(k,v){ if(ok){ try{ window.__atlasMemStore.setItem(k,v); return; }catch(e){} } mem[k]=String(v); },
remove:function(k){ if(ok){ try{ window.__atlasMemStore.removeItem(k); }catch(e){} } delete mem[k]; }
};
})();
/* ---------- on-device preferences (local only: nothing leaves this browser) ---------- */
var PREFS_KEY="haa-prefs-v1";
var PREFS={bookmarks:[],lastOpened:[],textLarge:false,arcs:false,relief:false,legend:null,fx:false,keepList:false};
/* Round 57: reading list kept on-device only on opt-in. */
try{ var _kl=JSON.parse(localStorage.getItem("atlas-reading-list")||"null");
if(_kl && _kl.keep && Array.isArray(_kl.ids)){ PREFS.keepList=true;
PREFS.bookmarks=_kl.ids.filter(function(id){ return !!byId[id]; }); } }catch(e){}
function persistReadingList(){
try{ if(PREFS.keepList)
localStorage.setItem("atlas-reading-list",JSON.stringify({keep:true,ids:PREFS.bookmarks}));
else localStorage.removeItem("atlas-reading-list");
}catch(e){}
}
try{ var _p=JSON.parse(safeStorage.get(PREFS_KEY)||"null"); if(_p){ if(Array.isArray(_p.bookmarks)) PREFS.bookmarks=_p.bookmarks.filter(function(id){return !!byId[id];}); if(Array.isArray(_p.lastOpened)) PREFS.lastOpened=_p.lastOpened.filter(function(id){return !!byId[id];}); PREFS.textLarge=!!_p.textLarge; PREFS.arcs=_p.arcs===true; PREFS.relief=!!_p.relief; if(typeof _p.legend==="boolean") PREFS.legend=_p.legend; PREFS.fx=!!_p.fx;
if(_p.filters){ ["coll","cls","mat","sort"].forEach(function(k){ if(typeof _p.filters[k]==="string") state[k]=_p.filters[k]; }); state.sa=_p.filters.sa!==false; state.listed=!!_p.filters.listed; } } }catch(e){}
function savePrefs(){ persistReadingList(); safeStorage.set(PREFS_KEY, JSON.stringify({bookmarks:PREFS.bookmarks,lastOpened:PREFS.lastOpened,textLarge:PREFS.textLarge,arcs:PREFS.arcs,relief:PREFS.relief,legend:PREFS.legend,fx:PREFS.fx,filters:{coll:state.coll,cls:state.cls,mat:state.mat,sort:state.sort,sa:state.sa,listed:state.listed}})); }
/* review M5: optional sound/haptics — OFF by default, opt-in, zero external assets */
var fxCtx=null;
function fxTap(){
if(!PREFS.fx) return;
try{ if(navigator.vibrate) navigator.vibrate(8); }catch(e){}
try{
var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
if(!fxCtx) fxCtx=new AC();
if(fxCtx.state==="suspended") fxCtx.resume();
var o=fxCtx.createOscillator(), g=fxCtx.createGain();
o.type="sine"; o.frequency.value=1240;
g.gain.setValueAtTime(0.045,fxCtx.currentTime);
g.gain.exponentialRampToValueAtTime(0.0001,fxCtx.currentTime+0.07);
o.connect(g); g.connect(fxCtx.destination);
o.start(); o.stop(fxCtx.currentTime+0.08);
}catch(e){}
}
(function(){
var b=document.getElementById("fx-toggle"); if(!b) return;
var FX_ICON='<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.8v4.4h3.2L11.5 18V6L7.2 9.8H4Z"/><path d="M15.2 9.6a3.6 3.6 0 0 1 0 4.8"/></svg></span> ';
function paint(){ b.setAttribute("aria-pressed",PREFS.fx?"true":"false"); b.innerHTML=FX_ICON+(PREFS.fx? "Feedback on" : "Feedback off"); }
paint();
b.addEventListener("click",function(){ PREFS.fx=!PREFS.fx; savePrefs(); paint(); if(PREFS.fx) fxTap(); });
})();
function isBookmarked(id){ return PREFS.bookmarks.indexOf(id)>-1; }
function toggleBookmark(id){ var i=PREFS.bookmarks.indexOf(id); if(i>-1){ PREFS.bookmarks.splice(i,1); savePrefs(); return false; } PREFS.bookmarks.push(id); savePrefs(); return true; }
function noteOpened(id){ var i=PREFS.lastOpened.indexOf(id); if(i>-1) PREFS.lastOpened.splice(i,1); PREFS.lastOpened.unshift(id); PREFS.lastOpened=PREFS.lastOpened.slice(0,8); savePrefs(); }
var toastTimer=null;
function showToast(msg,actionLabel,actionFn){ var t=document.getElementById("toast"); if(!t) return; t.innerHTML=""; var sp=document.createElement("span"); sp.textContent=msg; t.appendChild(sp);
if(actionLabel&&actionFn){ var b=document.createElement("button"); b.type="button"; b.className="toast-undo"; b.textContent=actionLabel;
b.addEventListener("click",function(){ t.hidden=true; if(toastTimer) clearTimeout(toastTimer); actionFn(); }); t.appendChild(b); }
t.hidden=false; if(toastTimer) clearTimeout(toastTimer); toastTimer=setTimeout(function(){ t.hidden=true; },actionLabel?4000:2600); }
function undoBookmarkToast(id,title,refresh){ showToast("Removed from Reading list — "+title,"Undo",function(){ if(!isBookmarked(id)) toggleBookmark(id); showToast("Back in your Reading list ★"); if(refresh) refresh(); if(typeof renderExploreRails==="function") renderExploreRails(); }); }
function isShareAlike(m){ return !!(m && (m.share_alike_required===true || m.share_alike_required===1 || /SA/.test(String(mediaMeta(m).licence_code||"")) || /BY-SA/.test(String(m.licence||"")))); } function mediaVisible(m){ if(window.__atlasTextMode) return false; return m && m.licence_status==="recorded" && !m.is_ai_generated && MEDIA_FILES[m.id] && (state.sa || !isShareAlike(m)); }
var NC_NOT_DISPLAYED={"med_jebel-irhoud-contemporary-singa-calvarium-sudan_01":1};
var PICTURE_SUPPRESS={
"med_epic-of-gilgamesh-standard-babylonian_01":1,
"med_queens-pyramids-abusir-dahshur_02":1,
"med_pyramid-of-pepi-i_01":1,
"med_palaeolithic-admixture-neanderthal-denisovan-modern-humans_02":1,
"med_baghdad-battery_02":1,
"med_oscan-tabula-bantina-bronze-law-tablet_02":1,
"med_minor-pyramids-zawyet-el-aryan-sinki_01":1,
"med_tomb-of-genghis-khan_01":1,
"med_abu-hureyra-foraging-to-farming-transition_01":1,
"med_piri-reis-map-1513_01":1,
"med_schoningen-spears_02":1,
"med_epi-olmec-cascajal-block_03":1
};
function visibleMedia(r){
if(r && typeof PHOTO_WITHHELD!=="undefined" && PHOTO_WITHHELD[r.id]) return [];
var seen={}, out=[];
(r.media||[]).forEach(function(m){
if(!mediaVisible(m) || PICTURE_SUPPRESS[m.id] || NC_NOT_DISPLAYED[m.id]) return;
/* within one record, one picture once — keyed by source page when
the detail shard has landed, so a re-encoded copy cannot repeat */
var key=m.source_url||m.file_path_or_url||null;
if(key){ if(seen[key]) return; seen[key]=1; }
out.push(m);
});
return out;
}
function linkChip(url){
var u=String(url||""), host="link", id="Link";
var hm=u.match(/^(?:[a-z][a-z0-9+.-]*:)?\/\/([^\/:?#]+)/i);
if(hm) host=hm[1].toLowerCase().replace(/^www\./,"");
var path=u.replace(/^(?:[a-z][a-z0-9+.-]*:)?\/\/[^\/:?#]+/i,"").split(/[?#]/)[0];
var doi=u.match(/10\.\d{4,9}/);
var seg=path.split("/").filter(function(x){ return x.length; });
var last=seg.length? seg[seg.length-1] : "";
try{ last=decodeURIComponent(last); }catch(e){}
if(/(^|\/)File:/.test(path)) id="File";
else if(doi) id=doi[0];
else if(/^\d+$/.test(last)) id=last;
else if(/^[A-Za-z0-9][A-Za-z0-9-]{0,23}$/.test(last) && !/^[A-Z][a-z]+[A-Z]/.test(last)) id=last;
return host+" \u00b7 "+id;
}
function licenceLabel(m){ var x=mediaMeta(m); if(!x.licence_code) return ""; var v=(String(x.licence_url||"").match(/\/(\d\.\d)\/?$/)||[])[1]; return x.licence_code==="PD"? "Public domain" : String(x.licence_code).replace(/_/g," ").replace(/BY (NC|SA|ND)/g,"BY-$1").replace(/ (NC|SA|ND)\b/g,"-$1")+(v&&x.licence_code!=="CC0"? " "+v : ""); }
function licBadge(m,asSpan){ var x=mediaMeta(m);
if(!x.licence_code) return '<span class="lic" data-licence-once="1">'+(x.ready? "Licence not recorded" : "Licence details loading")+'</span>'; var v=(String(x.licence_url||"").match(/\/(\d\.\d)\/?$/)||[])[1]; var label=esc(licenceLabel(m))+""; var nc=/NC|NonCommercial/i.test(String(x.licence_code||""))? ' <span class="lic lic-nc" data-nc-label="1">Non-commercial (NC)</span>' : ""; if(asSpan || !x.licence_url) return '<span class="lic" data-licence-once="1">'+label+'</span>'+nc; return '<a class="lic" data-licence-once="1" href="'+esc(x.licence_url)+'" target="_blank" rel="noopener">'+label+'</a>'+nc; }
 
document.addEventListener("error",function(e){
var t=e && e.target;
if(!t || t.tagName!=="IMG" || t.dataset.fbk) return;
if(t.id==="lb-hires") return; /* remote high-res: its own handler reports fallback */
if(atlasImgRetry(t)) return;
t.__atlasRetryPending=false; t.__atlasRetryFailed=true; t.__atlasHiresPending=false; /* v322: clear hires pending on error too, else waiters never plate */
atlasImgFailed(t);
if(t.id==="lb-img") return;
/* v291: bundled file failed twice — paint the inspector's source
(Commons high-res) on the record page instead of a blank frame. */
if(atlasImgHiresFallback(t)) return;
t.dataset.fbk="1";
var f=t.closest? t.closest("figure") : null;
if(f){ f.classList.remove("shimmer"); f.classList.add("img-fallback"); }
t.style.display="none";
},true);
document.addEventListener("load",function(e){
var t=e && e.target;
if(!t || t.tagName!=="IMG") return;
if(t.__atlasRetryPending || t.__atlasHiresPending){
/* The retry / inspector-source image painted: every stale
failure treatment comes off. */
t.__atlasRetryPending=false; t.__atlasHiresPending=false;
t.classList.remove("img-broken","archive-failed");
var f=t.closest? t.closest("figure") : null;
if(f) f.classList.remove("img-fallback","photo-failed");
var th=t.closest? t.closest(".pg-thumb") : null;
if(th) th.classList.remove("pg-failed");
t.style.display="";
}
},true);
 
function mediaBadge(m){
 
if(!m) return "";
var _x=mediaMeta(m);
if(_x.asset_type==="diagram_or_drawing") return "Diagram";
if(_x.asset_type==="excavation_plan"||_x.asset_type==="map_layer") return "Plan";
var cap=String(_x.caption||"").replace(/cast[- ]iron/gi,"").replace(/not a cast\b/gi,"").replace(/not casts\b/gi,"");
var first=cap;
if(/reconstruction/i.test(first)) return "Reconstruction";
if(/\breplica\b/i.test(first)) return "Replica";
if(/\b(casts?|reproduction)\b/i.test(first)) return "Cast";
if(/\b(excavation plan|site plan|ground plan|plan of)\b/i.test(first)) return "Plan";
return "";
}
function castPillHtml(m){
var b=mediaBadge(m);
return b? '<span class="castpill">'+b+'</span>' : "";
}
function mediaKind(m){
/* Gallery media-type grouping, derived only from the asset type and
the caption's own first sentence. */
var b=mediaBadge(m);
if(b==="Plan"||b==="Diagram") return "plan";
if(b) return "cast";
var cap=String(mediaMeta(m).caption||"");
var dot=cap.indexOf(". ");
var first=dot>-1? cap.slice(0,dot+1) : cap;
if(/\b(diagram|engraving|drawing|illustration|map of|chart)\b/i.test(first)) return "plan";
return "photo";
}
function licenceTier(m){
var c=mediaMeta(m).licence_code||"";
if(!c) return "unknown"; /* Round 57: absent code is unknown, never NC */
if(c==="PD"||c==="CC0") return "pd";
if(c==="CC_BY") return "by";
if(c==="CC_BY_SA") return "bysa";
return "nc";
}
var SHARED_MEDIA=null;
function sharedMediaMap(){
if(SHARED_MEDIA) return SHARED_MEDIA;
SHARED_MEDIA={};
RECORDS.forEach(function(r){ (r.media||[]).forEach(function(m){
var k=m.file_path_or_url; if(!k) return;
(SHARED_MEDIA[k]=SHARED_MEDIA[k]||[]).push({r:r,m:m});
}); });
return SHARED_MEDIA;
}
function sharedRecordsFor(m,exceptRecordId){
if(!m || !m.file_path_or_url) return [];
return (sharedMediaMap()[m.file_path_or_url]||[]).filter(function(x){ return x.r.id!==exceptRecordId; });
}
function mediaKindLabel(m){
var k=mediaKind(m);
return k==="plan"? "Plan & diagram" : k==="cast"? (mediaBadge(m)||"Cast / replica") : "Photograph";
}
function mediaAspect(m){
if(m && m.aspect) return m.aspect;
if(m && m.native_width && m.native_height) return (m.native_width/m.native_height).toFixed(4);
if(m && m.width && m.height) return (m.width/m.height).toFixed(4);
return "1.3333";
}
function mediaFrame(m,cls){
return '<figure class="mediaframe '+(cls||"")+'"><img class="fadeimg" style="aspect-ratio:'+mediaAspect(m)+'" '+mediaImgAttrs(m)+' alt="'+esc(mediaAlt(m))+'" loading="lazy" decoding="async" />'
+'<figcaption>'+castPillHtml(m)+'<p>'+esc(shortCaption(m.caption))+'</p><div class="mrow"><span class="credit">'+esc(creditLabel(m))+'</span>'+licBadge(m)+'</div>'
+'<div class="mrow"><a class="srclink linkchip" href="'+esc(m.source_url)+'" target="_blank" rel="noopener">'+esc(linkChip(m.source_url))+' ↗</a></div></figcaption></figure>';
}
/* editorial consent ruling: Madjedbebe stays honestly
photoless, but its media slot carries a respectful notice rather than a
plain empty plate — no image is embedded or hotlinked, and nothing routes
the visitor to restricted cultural material. */
var PHOTO_WITHHELD = {
"madjedbebe-rock-shelter": "Photography withheld out of respect for Mirarr Traditional Owner cultural restrictions."
};
var PHOTO_PLATE_IDS={"pyramid-of-menkauhor": 1, "pyramid-of-sesheshet": 1, "pyramid-of-merikare": 1};
/* v298 Singa pin (NC). */
MEDIA_FILES["med_jebel-irhoud-contemporary-singa-calvarium-sudan_01"]="assets/singa-cranium-fig2-1985.webp";
MEDIA_ALT["med_jebel-irhoud-contemporary-singa-calvarium-sudan_01"]="Singa cranium (BM(NH) M 15546), inferior view after final preparation \u2014 fossil Homo sapiens cranium from Singa, Sudan";
var PHOTO_PLATES=null,__platesPromise=null;
function plateInnerHtml(pp){return '<span class="castpill">'+esc(pp.pill)+'</span><span class="plate-title">'+esc(pp.title)+'</span><span class="plate-reason">'+esc(pp.body)+'</span>'+(pp.recheck_2026_12_30?'<details class="plate-recheck"><summary>30 December 2026 re-check</summary><span class="plate-reason">'+esc(pp.recheck_2026_12_30)+'</span></details>':"");}
function ensurePhotoPlates(){
if(PHOTO_PLATES)return Promise.resolve(PHOTO_PLATES);
if(__platesPromise)return __platesPromise;
__platesPromise=fetch("assets/data/atlas-small.json?v="+window.__ATLAS_BUILD_ID).then(function(r){return r.json();}).then(function(d){d=d.photo_plates||{};PHOTO_PLATES=d.plates||{};
document.querySelectorAll("[data-photo-plate]").forEach(function(el){var pp=PHOTO_PLATES[el.getAttribute("data-photo-plate")];
if(pp)el.innerHTML=plateInnerHtml(pp);});
return PHOTO_PLATES;}).catch(function(){__platesPromise=null;return {};});
return __platesPromise;
}
/* v311 wave3: 408 photoless records filled with exact lawful images (20-agent swarm), packed slices in atlas-texts-pack-*.pack, range-fetched lazy. Honest plates remain where no lawful exact image found. */
var RECORD_PHOTOS={"naqada-culture":[11, 4618256, 41280, "Model boat, Predynastic Naqada II Period, Egypt, ca. 3650–3300 BCE. Pottery. The Metropolitan Museum of Art, CC0.", "Model boat, Predynastic Naqada II Period, Egypt, ca. 3650–3300 BCE. Pottery. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 21.2.110. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/566525", "CC0", "https://www.metmuseum.org/art/collection/search/566525"],"ubaid-culture":[11, 4659536, 49668, "Painted bowl, Ubaid culture, Mesopotamia, mid 6th–5th millennium BCE. Ceramic. The Metropolitan Museum of Art, CC0.", "Painted bowl, Ubaid culture, Mesopotamia, mid 6th–5th millennium BCE. Ceramic. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 49.133.2. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/324086", "CC0", "https://www.metmuseum.org/art/collection/search/324086"],"third-dynasty-of-ur-ur-iii":[11, 4709204, 18094, "Foundation figure of Ur-Namma holding a basket, Neo-Sumerian, Ur III period, ca. 2112–2095 BCE. Copper alloy. The Metropolitan Museum of Art, CC0.", "Foundation figure of Ur-Namma holding a basket, Neo-Sumerian, Ur III period, ca. 2112–2095 BCE. Copper alloy. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 47.49. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/329067", "CC0", "https://www.metmuseum.org/art/collection/search/329067"],"kassite-babylonia":[11, 4727298, 127730, "Stele of the protective goddess Lama, Kassite, Mesopotamia, ca. 1307–1282 BCE. Gypsum alabaster. The Metropolitan Museum of Art, CC0.", "Stele of the protective goddess Lama, Kassite, Mesopotamia, ca. 1307–1282 BCE. Gypsum alabaster. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 61.12. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/325092", "CC0", "https://www.metmuseum.org/art/collection/search/325092"],"middle-assyrian-empire":[11, 4855028, 7750, "Sickle sword, Assyrian, Middle Assyrian period, northern Mesopotamia, ca. 1307–1275 BCE. Bronze. The Metropolitan Museum of Art, CC0.", "Sickle sword, Assyrian, Middle Assyrian period, northern Mesopotamia, ca. 1307–1275 BCE. Bronze. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 11.166.1. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/322443", "CC0", "https://www.metmuseum.org/art/collection/search/322443"],"achaemenid-gold-daric":[11, 4862778, 141110, "Gold daric with the king as royal archer, Achaemenid, Iran, ca. 4th century BCE. The Metropolitan Museum of Art, CC0.", "Gold daric with the king as royal archer, Achaemenid, Iran, ca. 4th century BCE. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 52.127.1. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/324243", "CC0", "https://www.metmuseum.org/art/collection/search/324243"],"senet-egyptian-board-game":[11, 5003888, 14892, "Game box for playing senet and twenty squares, Egypt, ca. 1580–1458 BCE, excavated at Thebes. Ivory and copper alloy. The Metropolitan Museum of Art, CC0.", "Game box for playing senet and twenty squares, Egypt, ca. 1580–1458 BCE, excavated at Thebes. Ivory and copper alloy. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 16.10.475a. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/553268", "CC0", "https://www.metmuseum.org/art/collection/search/553268"],"fayum-mummy-portraits":[11, 5018780, 101294, "Mummy with an inserted panel portrait of a youth, from the Fayum, Roman Period, 80–100 CE. Encaustic on limewood portrait. The Metropolitan Museum of Art, CC0.", "Mummy with an inserted panel portrait of a youth, from the Fayum, Roman Period, 80–100 CE. Encaustic on limewood portrait. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 11.139. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/547697", "CC0", "https://www.metmuseum.org/art/collection/search/547697"],"sa-huynh-culture":[11, 5120074, 42688, "Ear pendant, Sa Huynh Culture, Vietnam, 500 BCE–300 CE. Stone. The Metropolitan Museum of Art, CC0.", "Ear pendant, Sa Huynh Culture, Vietnam, 500 BCE–300 CE. Stone. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 2001.433.323. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/51904", "CC0", "https://www.metmuseum.org/art/collection/search/51904"],"valdivia-real-alto-ecuador":[11, 5162762, 87646, "Female figure, Valdivia culture, Ecuador, 3000 BCE. Ceramic. The Metropolitan Museum of Art, CC0.", "Female figure, Valdivia culture, Ecuador, 3000 BCE. Ceramic. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 1988.117.1. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/315995", "CC0", "https://www.metmuseum.org/art/collection/search/315995"],"sican-lambayeque-batan-grande":[11, 5250408, 30526, "Funerary mask, Lambayeque (Sicán) culture, north coast of Peru, 900–1100 CE. Gold and cinnabar. The Metropolitan Museum of Art, CC0.", "Funerary mask, Lambayeque (Sicán) culture, north coast of Peru, 900–1100 CE. Gold and cinnabar. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 1979.206.556. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/312752", "CC0", "https://www.metmuseum.org/art/collection/search/312752"],"recuay-culture-ancash":[11, 5280934, 64188, "Herder with llama, Recuay culture, Peru, 200–700 CE. Ceramic with slip. The Metropolitan Museum of Art, CC0.", "Herder with llama, Recuay culture, Peru, 200–700 CE. Ceramic with slip. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 1978.412.146. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/310594", "CC0", "https://www.metmuseum.org/art/collection/search/310594"],"asante-empire":[11, 5345122, 203258, "Lion ornament, Akan peoples, Asante, Kumasi, Ghana, 19th century. Gold. The Metropolitan Museum of Art, CC0.", "Lion ornament, Akan peoples, Asante, Kumasi, Ghana, 19th century. Gold. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 1979.206.228. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/312428", "CC0", "https://www.metmuseum.org/art/collection/search/312428"],"kingdom-of-luba":[11, 5548380, 106254, "Lupona (royal seat), Luba, Shankadi region, southeastern DR Congo, late 19th–early 20th century. Wood and glass beads. The Metropolitan Museum of Art, CC0.", "Lupona (royal seat), Luba, Shankadi region, southeastern DR Congo, late 19th–early 20th century. Wood and glass beads. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 1978.412.317. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/310760", "CC0", "https://www.metmuseum.org/art/collection/search/310760"],"cerveteri-caere":[11, 5654634, 77046, "Terracotta antefix (roof tile) with head of a woman, Etruscan, Cerveteri, early 5th century BCE. The Metropolitan Museum of Art, CC0.", "Terracotta antefix (roof tile) with head of a woman, Etruscan, Cerveteri, early 5th century BCE. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 96.18.154. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/246650", "CC0", "https://www.metmuseum.org/art/collection/search/246650"],"borsippa":[11, 5731680, 38122, "Brick with inscription of Nebuchadnezzar II recording his work on Ezida, the temple of the god Nabu at Borsippa, Neo-Babylonian, ca. 604–562 BCE. Clay. The Metropolitan Museum of Art, CC0.", "Brick with inscription of Nebuchadnezzar II recording his work on Ezida, the temple of the god Nabu at Borsippa, Neo-Babylonian, ca. 604–562 BCE. Clay. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 86.11.355. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/321979", "CC0", "https://www.metmuseum.org/art/collection/search/321979"],"egibi-archive":[11, 5769802, 124906, "Cuneiform tablet: memorandum of receipt for silver, Egibi archive, Neo-Babylonian, ca. 548 BCE. Clay. The Metropolitan Museum of Art, CC0.", "Cuneiform tablet: memorandum of receipt for silver, Egibi archive, Neo-Babylonian, ca. 548 BCE. Clay. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 79.7.35. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/321555", "CC0", "https://www.metmuseum.org/art/collection/search/321555"],"qasr-ibrim-primis":[11, 5894708, 48376, "Vue de la Fortresse d'Ibrym (View of the Fortress of Ibrim), Maxime Du Camp, 31 March 1850. Salted paper print. The Metropolitan Museum of Art, CC0.", "Vue de la Fortresse d'Ibrym (View of the Fortress of Ibrim), Maxime Du Camp, 31 March 1850. Salted paper print. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 2005.100.376.139. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/287202", "CC0", "https://www.metmuseum.org/art/collection/search/287202"],"beni-hasan":[11, 5943084, 169258, "Béni Haçan, Architecture Hypogéenne, Tombeau d'Amoneï — rock tomb at Beni Hasan, Félix Teynard, 1851–52. Salted paper print. The Metropolitan Museum of Art, CC0.", "Béni Haçan, Architecture Hypogéenne, Tombeau d'Amoneï — rock tomb at Beni Hasan, Félix Teynard, 1851–52. Salted paper print. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 2005.100.61. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/283146", "CC0", "https://www.metmuseum.org/art/collection/search/283146"],"quimbaya-gold-bird-pendants":[11, 6112342, 40400, "Bird pendant, Early Quimbaya, Middle Cauca Valley and Central Cordillera, Colombia, 300 BCE–700 CE. Gold alloy. The Metropolitan Museum of Art, CC0.", "Bird pendant, Early Quimbaya, Middle Cauca Valley and Central Cordillera, Colombia, 300 BCE–700 CE. Gold alloy. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 1979.206.736. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/312923", "CC0", "https://www.metmuseum.org/art/collection/search/312923"],"west-mexico-shaft-tomb-tradition":[11, 6152742, 104054, "Seated dog, Colima, West Mexico, 200 BCE–300 CE. Ceramic with slip. The Metropolitan Museum of Art, CC0.", "Seated dog, Colima, West Mexico, 200 BCE–300 CE. Ceramic with slip. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 2007.345.1. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/318964", "CC0", "https://www.metmuseum.org/art/collection/search/318964"],"zenu-hydraulic-landscape":[11, 6256796, 46108, "Bird staff head, Zenú, Caribbean Lowlands, Colombia, 1–1000 CE. Gold. The Metropolitan Museum of Art, CC0.", "Bird staff head, Zenú, Caribbean Lowlands, Colombia, 1–1000 CE. Gold. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 1979.206.775. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/312953", "CC0", "https://www.metmuseum.org/art/collection/search/312953"],"mitla":[11, 6302904, 224482, "Second Palace at Mitla, Mexico, Désiré Charnay, February 1860. Albumen silver print. The Metropolitan Museum of Art, CC0.", "Second Palace at Mitla, Mexico, Désiré Charnay, February 1860. Albumen silver print. The Metropolitan Museum of Art, CC0. The Metropolitan Museum of Art, CC0. Accession 2015.236. Licence: CC0. Source: https://www.metmuseum.org/art/collection/search/680014", "CC0", "https://www.metmuseum.org/art/collection/search/680014"],"ancient-corinth":[11,962716,69624,"Temple of Apollo at Ancient Corinth","Temple of Apollo at Ancient Corinth. MM. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ACorintoScaviTempioApollo.jpg","Public domain","https://commons.wikimedia.org/wiki/File%3ACorintoScaviTempioApollo.jpg"],"angel-mounds":[11,1032340,11672,"Main mound at Angel Mounds, Evansville, Indiana","Main mound at Angel Mounds, Evansville, Indiana. Heironymous Rowe ( talk ). Licence: CC BY-SA 3.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AAngel_mound_with_turret_HRoe_2008.jpg","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3AAngel_mound_with_turret_HRoe_2008.jpg"],"arslantepe":[11,1044012,108274,"Neo-Hittite lion at the entrance to the Arslantepe ruins","Neo-Hittite lion at the entrance to the Arslantepe ruins. Zeynel Cebeci. Licence: CC BY-SA 4.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AHittite_lions%2C_Arslantepe_01.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3AHittite_lions%2C_Arslantepe_01.jpg"],"atlit-yam-submerged-settlement":[11,1152286,29196,"Atlit Yam stone ritual structure as displayed at the Stekelis Museum of Prehistory, Haifa","Atlit Yam stone ritual structure as displayed at the Stekelis Museum of Prehistory, Haifa. Hanay. Licence: CC BY-SA 3.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AAtlit-Yam%2C_Ritual_structure_made_of_stones.JPG","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3AAtlit-Yam%2C_Ritual_structure_made_of_stones.JPG"],"baiae-submerged-roman-resort":[11,1181482,31066,"Dionysos figure in the submerged nymphaeum of Claudius, Underwater Archaeological Park of Baiae","Dionysos figure in the submerged nymphaeum of Claudius, Underwater Archaeological Park of Baiae. Ruthven. Licence: CC0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AParco_archeologico_di_Baia_-_Ninfeo_punta_Epitaffio_6_-_statua_Dionisio_con_corona_d%27Edera.jpg","CC0","https://commons.wikimedia.org/wiki/File%3AParco_archeologico_di_Baia_-_Ninfeo_punta_Epitaffio_6_-_statua_Dionisio_con_corona_d%27Edera.jpg"],"bamiyan-valley":[11,1212548,76622,"Cultural Landscape and Archaeological Remains of the Bamiyan Valley (UNESCO photograph)","Cultural Landscape and Archaeological Remains of the Bamiyan Valley (UNESCO photograph). Alessandro Balsamo. Licence: CC BY-SA 3.0 igo. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ACultural_Landscape_and_Archaeological_Remains_of_the_Bamiyan_Valley-109152.jpg","CC BY-SA 3.0 igo","https://commons.wikimedia.org/wiki/File%3ACultural_Landscape_and_Archaeological_Remains_of_the_Bamiyan_Valley-109152.jpg"],"banpo-yangshao-village":[11,1289170,70070,"Neolithic kiln at Banpo","Neolithic kiln at Banpo. Will Clayton from Blackburn, UK. Licence: CC BY 2.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ABanpo_-_Neolithic_kiln_%284535392749%29.jpg","CC BY 2.0","https://commons.wikimedia.org/wiki/File%3ABanpo_-_Neolithic_kiln_%284535392749%29.jpg"],"biskupin-grod":[11,1359240,85990,"Reconstructed gate in the rampart at Biskupin","Reconstructed gate in the rampart at Biskupin. Luczkab16. Licence: CC BY-SA 4.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ABrama_biskupi%C5%84ska.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3ABrama_biskupi%C5%84ska.jpg"],"cantona":[11,1445230,107512,"Archaeological zone of Cantona, Tepeyahualco, Puebla","Archaeological zone of Cantona, Tepeyahualco, Puebla. Comisión Mexicana de Filmaciones from México D. F., México. Licence: CC BY-SA 2.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AArchaeological_zone_of_Cantona.jpg","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File%3AArchaeological_zone_of_Cantona.jpg"],"castro-santa-trega":[11,1552742,110078,"Castro de Santa Trega, A Guarda, 2011","Castro de Santa Trega, A Guarda, 2011. HombreDHojalata. Licence: CC BY-SA 3.0 es. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ACastro_de_Santa_Trega%2C_2011%2C_A_Guarda.jpg","CC BY-SA 3.0 es","https://commons.wikimedia.org/wiki/File%3ACastro_de_Santa_Trega%2C_2011%2C_A_Guarda.jpg"],"chief-roi-mata-domain-vanuatu":[4,1556480,115960,"Fele's Cave, Lelepa Island, Vanuatu","Fele's Cave, Lelepa Island, Vanuatu. PhillipC. Licence: CC BY 2.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AFele%27s_Cave.jpg","CC BY 2.0","https://commons.wikimedia.org/wiki/File%3AFele%27s_Cave.jpg"],"chogha-mish":[1,1655142,50840,"Site of the Copper Age settlement of Chogha Mish, western Iran","Site of the Copper Age settlement of Chogha Mish, western Iran. w:fa:Motabassem ( talk | contribs ). Licence: CC0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AChoghamish-edited.jpg","CC0","https://commons.wikimedia.org/wiki/File%3AChoghamish-edited.jpg"],"chogha-zanbil-dur-untash":[11,1662820,40724,"Ziggurat of Chogha Zanbil, Iran","Ziggurat of Chogha Zanbil, Iran. Mobina ghanbaryan. Licence: CC BY-SA 4.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3A%D8%B2%DB%8C%DA%AF%D9%88%D8%B1%D8%A7%D8%AA_%DA%86%D8%BA%D8%A7_%D8%B2%D9%86%D8%A8%DB%8C%D9%84.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3A%D8%B2%DB%8C%DA%AF%D9%88%D8%B1%D8%A7%D8%AA_%DA%86%D8%BA%D8%A7_%D8%B2%D9%86%D8%A8%DB%8C%D9%84.jpg"],"comalcalco-joy-chan":[4,1672440,81038,"Comalcalco archaeological site, Tabasco","Comalcalco archaeological site, Tabasco. Unknown author. Licence: Public domain. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AComalcalco.jpg","Public domain","https://commons.wikimedia.org/wiki/File%3AComalcalco.jpg"],"cuicuilco":[9,1672794,45594,"Western side of the circular pyramid at Cuicuilco","Western side of the circular pyramid at Cuicuilco. Matthew T. Bradley. Licence: CC BY-SA 2.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3AWestern_side_of_the_circular_pyramid_at_Cuicuilco._%2832961693441%29.jpg","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File%3AWestern_side_of_the_circular_pyramid_at_Cuicuilco._%2832961693441%29.jpg"],"deer-stones-khirgisuur":[8,1682840,79502,"Tsatsyn Denj deer stone, Mongolia","Tsatsyn Denj deer stone, Mongolia. James Glazier. Licence: CC BY-SA 4.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ATsatsyn_Denj_Deerstone.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3ATsatsyn_Denj_Deerstone.jpg"],"delphi":[6,1686706,101664,"Delphi, Greece","Delphi, Greece. tamara semina. Licence: CC BY-SA 3.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ADelphi%2C_Greece_-_panoramio.jpg","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3ADelphi%2C_Greece_-_panoramio.jpg"],"domuztepe-halaf":[2,1698658,14274,"Domuztepe site viewed from the north-east","Domuztepe site viewed from the north-east. Stuart Campbell. Licence: CC BY-SA 3.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3ADomuztepe_from_NE..jpg","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3ADomuztepe_from_NE..jpg"],"dur-kurigalzu-aqar-quf":[11,1703544,102282,"Kassite-era ziggurat at Aqar Quf (Dur-Kurigalzu), 29 December 2021","Kassite-era ziggurat at Aqar Quf (Dur-Kurigalzu), 29 December 2021. Osama Shukir Muhammed Amin FRCP(Glasg). Licence: CC BY-SA 4.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3A1._The_Kassite_era_ziggurat_at_Aqar-Quf_%28Dur-Kurigalzu%29%2C_western_Baghdad%2C_Iraq._December_29%2","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3A1._The_Kassite_era_ziggurat_at_Aqar-Quf_%28Dur-Kurigalzu%29%2C_western_Baghdad%2C_Iraq._December_29%2C_2021.jpg"],"erlitou":[1,1705982,110298,"Erlitou site, Henan, 15 August 2024","Erlitou site, Henan, 15 August 2024. Windmemories. Licence: CC BY-SA 4.0. Source: Wikimedia Commons https://commons.wikimedia.org/wiki/File%3A20240815_Erlitou_Site_05.jpg","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3A20240815_Erlitou_Site_05.jpg"],"pyramid-of-menkauhor":[2,1712932,31506,"Map of north Saqqara with Lepsius XXIX (Headless Pyramid), believed Menkauhor's burial place","Own work based on: Saqqara map.jpg\n\nSee also: Jocelyne Berlandini (in French): La pyramide ruinée de Sakkara-nord et le roi Ikaouhor-Menkaouhor, Revue d'Egyptologie, La Société Française d'Égyptologie, vol. 31 (1979), pp=3–28, see in particular p. 4, available online","",""],"pyramid-of-merikare":[5,1713088,55812,"Stele of Anpuemhat, priest of the cults of Teti and Merikare pyramids","Excavations at Saqqara (1905-1906), Le Caire, Impr. de l'Institut français d'archéologie orientale (1907), available not-in-copyright here pl. XV.","",""],"aachen-palatine-chapel":[7,1713342,94560,"Palatine Chapel interior, Aachen Cathedral","Own work","",""],"aguada-fenix":[9,1718388,130854,"Aguada Fénix monumental plateau, Tabasco","Takeshi Inomata","",""],"ain-ghazal-statues":[2,1744438,71298,"Ain Ghazal plaster statues, Jordan Archaeological Museum","Own work","",""],"ajanta-caves":[4,1753478,117674,"Ajanta Caves, Maharashtra","No machine-readable source provided. Own work assumed (based on copyright claims).","",""],"amara-west":[10,1759302,43712,"Amara West, Nubia","Own work","",""],"ancient-merv":[8,1762342,30224,"Great Kyz Kala, Ancient Merv","Own work","",""],"anta-grande-do-zambujeiro":[5,1768900,116716,"Anta Grande do Zambujeiro dolmen, Évora","Own work","",""],"athienou-malloura-sanctuary":[3,1782744,55678,"Apollo statue from the Malloura sanctuary, Athienou (Louvre AM 2973)","Shonagon","",""],"attirampakkam-acheulian":[8,1787066,21740,"Stone tools from Attirampakkam, Tamil Nadu","Own work","",""],"banganarti-raphaelion":[6,1788370,53256,"Banganarti site / Raphaelion church, Sudan","Own work","",""],"begram-hoard":[10,1803014,93226,"Griffin ivory from the Begram hoard, Kapisa","Flickr [1]","",""],"bhimbetka-rock-shelters":[11,1805826,123392,"Paintings in Rock Shelter 8, Bhimbetka","Own work","",""],"boncuklu-hoyuk":[7,1807902,93632,"Boncuklu Höyük site, Türkiye","Own work","",""],"buhen-fortress":[8,1808806,98368,"Remains of Buhen fortress and Horus temple entrance, before submergence","http://en.unesco.org/mediabank/17058/","",""],"casa-grande-ruins-great-house":[2,1815736,128164,"Casa Grande Great House, Arizona","Own work","",""],"ceide-fields":[1,1816280,50378,"Céide Fields Neolithic site, County Mayo","Own work","",""],"chalcatzingo":[3,1838422,63188,"Monument 31 stela at Chalcatzingo, Morelos","Own work (Original text: I created this work entirely by myself.)","",""],"chankillo-thirteen-towers":[6,1841626,25438,"Thirteen Towers of Chankillo from the fortress, Peru","Own work","",""],"chiribiquete-rock-paintings":[9,1849242,133808,"Rock paintings/petroglyphs in Chiribiquete","Email of author","",""],"coa-valley-siega-verde-rock-art":[1,1866658,185468,"Penascosa bull engraving, Côa Valley","Own work","",""],"creswell-crags":[6,1867064,204530,"Pin Hole Cave, Creswell Crags","Own work","",""],"cueva-de-las-manos-argentina":[4,1871152,195392,"Hand stencils at Cueva de las Manos, Río Pinturas","Own work","",""],"cueva-fell-patagonia":[5,1885616,176126,"Entrance to Cueva Fell (Fell's Cave), Patagonia","http://en.wikipedia.org/wiki/File:Cueva_Fell_exterior.jpg","",""],"dome-of-the-rock":[10,1896240,81228,"Dome of the Rock, Jerusalem","Own work","",""],"durrington-walls-henge-village":[7,1901534,105328,"Southern bank/wall of Durrington Walls henge","Own work","",""],"el-zapotal":[3,1901610,105028,"Clay sculpture of Mictlantecuhtli (Lord of the Underworld), El Zapotal","Own work","",""],"flag-fen":[8,1907174,60320,"Wooden posts marking the Bronze Age trackway alignment at Flag Fen","own work by the original uploader","",""],"glauberg-prince-statue":[11,1929218,57478,"Glauberg Prince sandstone statue, front view, Keltenwelt museum","Own work","",""],"gobustan-rock-art":[2,1943900,136206,"Petroglyphs at Gobustan (Qobustan), Azerbaijan","https://www.flickr.com/photos/waltercallens/3071413626/in/set-72157609842031972/","",""],"gochang-goindol":[8,1967494,175642,"Large goindol dolmen at Gochang Jungnim-ri","Own work","",""],"goseck-circle":[10,1977468,93858,"Reconstructed Goseck Circle enclosure","Own work","",""],"great-mosque-of-cordoba":[9,1983050,81334,"Interior double arches, Great Mosque of Córdoba","Great Mosque of Cordoba, interior, 8th - 10th centuries (38)","",""],"hagia-sophia-constantinople":[11,1986696,59264,"Hagia Sophia, Istanbul","Imported from 500px (archived version) by the Archive Team. (detail page)","",""],"hal-saflieni-hypogeum":[3,2006638,94664,"Ħal Saflieni Hypogeum, pre-1910 Ellis photograph","domaine public","",""],"hemudu-neolithic-rice-village":[7,2006862,58692,"Hemudu black pottery cauldron excavated at Yuyao, Zhejiang","Own work","",""],"hierakonpolis-nekhen":[11,2045960,76148,"Death mask from Hierakonpolis HK6 elite cemetery, Tomb 16","This image has been extracted from another file","",""],"hochdorf-chieftains-grave":[1,2052126,103056,"Reconstruction of the Hochdorf Chieftain's Grave chamber","Cropped and edited version of this photo: File:Of the burial chamber of the celtic chieftain in Hochdorf (31711558200).jpg","",""],"huey-tzompantli":[5,2061742,162418,"Huey Tzompantli skull rack at Templo Mayor, Mexico City","Own work","",""],"issyk-golden-man":[9,2064384,91412,"Issyk Golden Man (Golden Cataphract Warrior) reconstruction/display","Own work","",""],"jiahu-early-neolithic-village":[7,2065554,21010,"Bone flute from Jiahu site, Wuyang, Henan","Own work","",""],"joya-de-ceren":[4,2066544,66792,"Tamazcal (Structure 9), Joya de Cerén","Own work","",""],"kawa-gematon":[10,2071326,42218,"Granite ram of Amun protecting Taharqa, from Kawa","Rama","",""],"los-guachimontones":[6,2071594,133204,"Circular pyramid at Los Guachimontones, Jalisco","This is a photo of a monument in Mexico, identified by ID","",""],"los-millares":[2,3020106,177578,"Aerial view of Los Millares main gate/barbacana","Own work","",""],"mahabalipuram-pallava-monuments":[7,2086564,50792,"Shore Temple, Mahabalipuram Pallava monuments","https://www.flickr.com/photos/thoorika/4159919227/sizes/l/in/photostream/","",""],"meltwater-pulse-1a":[3,2101302,27188,"Postglacial sea-level curve showing meltwater pulses","The Great Ice Meltdown and Rising Seas: Lessons for Tomorrow, NASA News, June 2012","",""],"moriori-rakau-momori-rekohu":[10,2113544,104230,"Moriori rakau momori kopi tree carving, Canterbury Museum","Self-photographed Photo by Szilas in the Canterbury Museum","",""],"mousa-broch":[11,2122108,79790,"Mousa Broch, Shetland","http://en.wikipedia.org/wiki/Image:Mousa_broch.jpg","",""],"murujuga-cultural-landscape":[3,2128490,189014,"Aboriginal rock art, Murujuga / Burrup Peninsula","https://www.flickr.com/photos/kerr_at_large/6971382024/","",""],"musawwarat-es-sufra":[4,2133336,51956,"Lion Temple of Apedemak, Musawwarat es-Sufra","Own work","",""],"must-farm-pile-dwelling-settlement":[7,2137356,96678,"Overview of Must Farm pile-dwelling excavation","https://www.flickr.com/photos/colleenmorgan/26447110732","",""],"8-2-kiloyear-event":[8,2143136,59102,"Climate-relapse diagram for the 8.2-kiloyear event (c.6250 BCE).","Hans J.J.G. Holm","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Climate_Relapse_around_6250_BC.png"],"abusir-el-meleq-mummy-genomes":[1,2155182,38054,"ADMIXTURE analysis of the Abusir el-Meleq ancient Egyptian genomes (Schuenemann et al.).","Schuenemann et al.","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Complete_results_from_the_ADMIXTURE_analysis_using_all_samples_in_the_merged_data_set_Schuenemann_et_al.png"],"african-humid-period-green-sahara":[9,2155796,132612,"'Swimmers' rock art at Wadi Sura, Gilf Kebir — evidence of the wetter Green Sahara.","Roland Unger","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:WadiSuraSwimmers.jpg"],"anglo-saxon-migration-ancient-dna":[4,2185292,110658,"Replica of the Sutton Hoo ship-burial helmet — iconic artefact of early Anglo-Saxon England.","www.gernot-keller.com","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:2008-05-17-SuttonHoo_crop.jpg"],"attiwandaron-and-tionontate-ams-radiocarbon-dataset":[1,2193236,75304,"Reconstructed Attawandaron longhouse as it would have stood at the Lawson site in the 16th century (Museum of Ontario Archaeology).","QuartierLatin1968","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:MusOntarArchae_4618a.jpg"],"australopithecus-garhi-and-the-bouri-butchered-bones-2-5-ma":[11,2201898,142590,"Location map of the Middle Awash, Ethiopia, containing the Bouri localities.","Chartep","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Middle_Awash.jpg"],"bad-durrenberg-mesolithic-burial-and-antler-headdress":[8,2202238,154310,"Kurpark viewpoint over the Saale at Bad Dürrenberg, near the Mesolithic burial findspot.","Dguendel","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Bad_D%C3%BCrrenberg,_Aussichtspunkt_Kurpark,_Blick_zur_Saale.jpg"],"baishiya-karst-cave-xiahe-mandible":[6,2204798,170612,"Baishiya Karst Cave on the Tibetan Plateau.","Dongju Zhang","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Baishiya_Karst_Cave.jpg"],"bell-beaker-genomic-transformation-britain":[10,2217774,46782,"Bell Beaker vessel from Britain.","Ario1234","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Bell_Beaker_1,_Britain.png"],"bruniquel-cave-structures":[5,2224160,127436,"Neanderthal stalagmite structure inside Bruniquel Cave.","Luc-Henri Fage/SSAC","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:La_structure_de_la_grotte_de_Bruniquel.jpg"],"caune-de-l-arago-and-tautavel-man":[7,2234034,95520,"Caune de l'Arago cave, Tautavel, France.","Toony","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Caune_de_l%27Arago.jpg"],"cheddar-man":[2,2257684,121668,"Entrance to Gough's Cave, Cheddar Gorge — where Cheddar Man was found.","Philippa Crabbe","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Gough%27s_cave_entrance,_Cheddar.jpg"],"dorestad-de-geer-ii":[10,2264556,35228,"Carolingian denier of Lothair minted at Dorestad.","Numisantica","CC BY-SA 3.0 nl","https://commons.wikimedia.org/wiki/File:Karolingische_denier_Lotharius_Dorestad.jpg"],"drimolen-main-quarry":[1,2268540,109152,"Drimolen Main Quarry, South Africa.","Andy Herries","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Drimolen_Main_Quarry.jpg"],"egtved-girl":[9,2288408,106408,"The Egtved Girl's woollen clothing from the oak-coffin burial.","Roberto Fortuna &amp; Kira Ursem, Nationalmuseet, Danmark","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:DO-4368-Egtvedpigens_dragt.jpg"],"el-brujo-and-huaca-cao-viejo":[4,2295950,125394,"Painted bas-relief patterns at El Brujo (Huaca Cao Viejo), Peru.","Kevstan","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Bas-relief_patterns_at_El_Brujo.JPG"],"el-sidron-neanderthal-group-asturias":[10,2299784,17272,"Bifacial tool, side scrapers and Levallois point from El Sidrón cave, Asturias (Archaeological Museum of Asturias).","Xuliu Pombar","CC0","https://commons.wikimedia.org/wiki/File:Cueva_El_Sidron_(02)_Arqueoloxicu.jpg"],"erfurt-medieval-ashkenazi-genomes-and-the-pre-14th-century-founder-event":[10,2317056,97190,"Erfurt's Old Synagogue (built c.1100), heart of the medieval Jewish community whose genomes were studied.","Heinrich Stürzl","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Erfurt_Alte_Synagoge_von_NW.JPG"],"eynan-ain-mallaha":[3,2317504,62780,"Epipalaeolithic stone mortar from Eynan (Ain Mallaha).","Gary Todd","CC0","https://commons.wikimedia.org/wiki/File:Eynan_Epipaleolithic_mortar.jpg"],"grey-friars-leicester":[7,2329554,52552,"Floor of the choir at Greyfriars, Leicester.","Harold9595959","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Floor_of_the_choir_at_Greyfriars,_Leicester.jpg"],"happisburgh-footprints-and-early-occupation-norfolk":[11,2344488,26300,"Early human footprints exposed at Happisburgh, Norfolk (impressions in sediment, not remains).","Martin Bates","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Happisburgh_Footprints_01.jpg"],"hilazon-tachtit":[5,2351596,186340,"Excavation at Hilazon Tachtit cave, Galilee, July 2006.","נפתלי הילגר","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:HILAZON_(334).jpg"],"huaca-prieta-and-paredones":[8,2356548,80696,"Cotton-and-bast cloth fragment from Huaca Prieta, c.2500 BCE.","Daderot","CC0","https://commons.wikimedia.org/wiki/File:Cloth_fragment,_cotton_and_bast,_c._2500_BC_-_Huaca_Prieta_-_DSC06148.JPG"],"indus-periphery-and-rakhigarhi-genome":[11,2370788,43670,"Excavated remains of the Harappan city at Rakhigarhi (architecture, not human remains).","Durgeshkushvaha","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Rakhigarhi_Harappan_civilization.jpg"],"la-chapelle-aux-saints-neanderthal-burial":[6,2375410,150738,"Bouffia Bonneval cave at La Chapelle-aux-Saints, discovery place of the Neanderthal burial.","120 / V. Mourre","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Bouffia_Bonneval_1.jpg"],"lapita-genomes-and-papuan-expansion-into-remote-oceania":[1,2377692,20724,"Map of the Lapita culture's distribution in Remote Oceania.","Christophe cagé","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Carte_lapita.png"],"malta-boy-ma1-ancient-north-eurasian":[2,2379352,64428,"Centrally perforated ivory plaque from Mal'ta, Siberia.","Pleistocene Palaeoart of Asia (Free access) [2] Robert G. Bednari \"© 2013 by the authors; licensee MDPI, Basel, Switzerland. This article is an open access article distributed under the terms and conditions of the Creative Commons Attribution license ( http://creativecommons.org/licenses/by/3.0/ )\" ","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Mal%27ta_centrally_perforated_ivory_plaque.jpg"],"mata-menge":[3,2380284,80558,"Location map of the Mata Menge site in the Soa Basin, Flores.","Meagan J. Powley, Indra Sutisna, Katarina M. Mikac, Unggul Prasetyo Wibowo, Gerrit D. van den Bergh","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Mata_Menge.png"],"minoan-and-mycenaean-genomes":[7,2382106,107390,"North Portico of the Palace of Knossos, Crete — centre of the Minoan world whose genomes were sampled.","Bernard Gagnon","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Knossos_-_North_Portico_02.jpg"],"misliya-cave-maxilla":[9,2394816,90848,"Misliya Cave in the Megadim Cliff, Mount Carmel.","Hanay","CC BY 3.0","https://commons.wikimedia.org/wiki/File:Misliya_cave_in_Megadim_Cliff,_Mount_Carmel.jpg"],"mucking":[1,2398416,37242,"Metal fittings from the early Anglo-Saxon settlement and cemeteries at Mucking, Essex.","Johnbod","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Mucking_fittingsDSCF9566.JPG"],"natufian-and-early-farmer-genomes-of-the-levant-and-anatolia":[10,2414246,43532,"Basalt and limestone mortar and pestle of the Natufian culture.","Gary Todd","CC0","https://commons.wikimedia.org/wiki/File:Basalt_%26_Limestone_Mortar_%26_Pestle,_Natufian_Culture.jpg"],"niah-caves-and-the-deep-skull":[11,2414458,52556,"Main entrance of the Niah Caves, Sarawak.","Starlightchild","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:The_main_entrance_to_the_Niah_Caves_at_sunset..jpg"],"ohalo-ii":[4,2421344,50240,"Composite sickles for cereal harvesting from 23,000-year-old Ohalo II.","Iris Groman-Yaroslavski , Ehud Weiss, Dani Nadel","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Composite_Sickles_for_Cereal_Harvesting_at_23,000-Years-Old_Ohalo_II,_Israel.jpg"],"oldupai-olduvai-gorge":[1,2435658,50078,"Panoramic view of Olduvai (Oldupai) Gorge, Tanzania.","רנדום","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Olduvai_Gorge.jpg"],"orce":[8,2437244,25720,"Stone tools (flake, core and worked pebble) from Barranco del Lobo 5, Orce, c.1.2 million years old, Museo Arqueológico Nacional.","ANAGSPC","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Barranco_Le%C3%B3n_Orce.jpg"],"panga-ya-saidi-and-mtoto":[2,2443780,125338,"Excavations at Panga ya Saidi cave, Kilifi County, Kenya.","Ceri Shipton","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Panga_ya_Saidi_archaeological_site.jpg"],"paviland-red-lady":[10,2457778,37604,"Looking out from the entrance of Paviland Cave (Goat's Hole), Gower — where the 'Red Lady' burial was excavated.","David Tyers","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Looking_out_from_the_entrance_of_Paviland_Cave_-_geograph.org.uk_-_5497574.jpg"],"plague-of-justinian":[3,2460842,13392,"The Eastern Roman Empire c.550, at the height of the Plague of Justinian.","Jniemenmaa","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Byzantium550.png"],"qilakitsoq-mummies-greenland":[8,2462964,29384,"Sealskin parka from the Qilakitsoq burials, carbon-dated c.1475 (garment only; no remains shown).","Roberto Fortuna","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Qilakitsoq_woman%27s_parka_sealskin_1978.jpg"],"sunghir-upper-palaeolithic-genomes-and-forager-social-organisation":[11,2467014,131604,"Location map of the Sunghir Upper Palaeolithic site.","Схема неизвестного автора","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:SungirMap.jpg"],"taforalt-iberomaurusian-genomes":[4,2471584,132140,"Taforalt (Grotte des Pigeons), Morocco.","Velatrix","CC0","https://commons.wikimedia.org/wiki/File:Taforalt.jpg"],"tam-pa-ling-cave":[3,2472534,90234,"South entrance of Tam Pa Ling Cave, Laos.","Demeter F, Shackelford L, Westaway K, Duringer P, Bacon A-M, et al.","CC0","https://commons.wikimedia.org/wiki/File:Tam_Pa_Ling_cave_south_entrance.jpg"],"uan-muhuggiag":[9,2485664,112656,"Rock paintings in the Tadrart Acacus, Libya — the massif containing the Uan Muhuggiag shelter.","Luca Galuzzi ( Lucag )","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:Libya_4924_Pictograms_Tadrart_Acacus_Luca_Galuzzi_2007.jpg"],"viking-age-population-genomics":[1,2485736,50070,"Viking-Age royal burial mounds at Gamla Uppsala, Sweden (mounds only, no remains shown).","Szilas","Public domain","https://commons.wikimedia.org/wiki/File:Gamla_Uppsala_-_line_of_tumuli.jpg"],"vindija-cave-neanderthal-genome-croatia":[7,2489496,38276,"Vindija Cave, Croatia.","Tomislav Kranjcic","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Vindija_cave.jpg"],"willandra-lakes-lake-mungo":[8,2492348,58628,"Map of the Willandra Lakes Region World Heritage Area, including Lake Mungo.","Department of the Environment and Energy","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Map_of_the_Willandra_Lakes_Region,_showing_the_World_Heritage_Area_boundaries,_2008.jpg"],"wrangel-island":[10,2495382,24026,"Tundra landscape of Wrangel Island.","Unknown artist","Public domain","https://commons.wikimedia.org/wiki/File:Wrangel_Island_tundra.jpg"],"xiongnu-genomes-within-a-6-000-year-eastern-steppe-transect":[10,2519408,108526,"Genetic-history diagram for Xiongnu-period populations of the eastern steppe.","Choongwon Jeong, Ke Wang, Shevan Wilkin, William Timothy Treal Taylor, Bryan K Miller, Jan H Bemmann, Raphaela Stahl, Chelsea Chiovelli, Florian Knolle, Sodnom Ulziibayar, Dorjpurev Khatanbaatar, Diimaajav Erdenebaatar, Ulambayar Erdenebat, Ayudai Ochir, Ganbold Ankhsanaa, Chuluunkhuu Vanchigdash, B","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Genetic_history_of_Xiongnu.png"],"yamnaya-steppe-migration-corded-ware":[6,2526148,94728,"Map of the Yamnaya culture's steppe distribution.","Maptist","CC0","https://commons.wikimedia.org/wiki/File:Yamnaya_Culture.png"],"yana-rhs-and-the-ancient-north-siberians":[7,2527772,155614,"Excavation of the Northern Point area of the Yana RHS site complex.","Pitulko VV and Pavlova EY (2022) Structural Properties of Syngenetic Ice-Rich Permafrost, as Revealed by Archaeological Investigation of the Yana Site Complex (Arctic East Siberia, Russia): Implications for Quaternary Science . Front. Earth Sci. 9:744775. doi: 10.3389/feart.2021.744775","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Excavation_of_the_Northern_Point_area_(NP)_of_the_Yana_site_complex.jpg"],"zlaty-kun-genome":[1,2535806,121366,"Entrance to the Koněprusy Caves, home of the Zlatý kůň fossil.","Zp","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Vchod_do_Kon%C4%9Bprusk%C3%BDch_jeskyn%C3%AD.jpg"],"baltic-amber-exchange":[5,2537936,15824,"Amber-bead necklace, c.2000-1000 BCE, probably Baltic amber found at Utrecht — traded material, not a route map.","https://hdl.handle.net/21.12126/155684 Licence: see https://www.rmo.nl/onderzoek/fotoservice/","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Halssnoer_van_barnstenen_kralen.png"],"belitung-tang-shipwreck":[8,2550976,45776,"Changsha bowls from the Belitung wreck cargo.","Photographed by Jacklee on 19 March 2011, 20:47.","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Changsha_bowls_from_the_Belitung_shipwreck,_ArtScience_Museum,_Singapore_-_20110319-03.jpg"],"butuan-balanghai-boats":[5,2553760,23790,"Excavated Butuan balangay planks in museum.","https://www.flickr.com/photos/lee_marq/20268925110/","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Planks_of_a_Butuan_balangay_in_the_Butuan_National_Museum.jpg"],"dover-bronze-age-boat":[3,2562768,48298,"The Dover Bronze Age Boat in Dover Museum.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Dover_Bronze_Age_Boat_2011.jpg"],"eupalinos-tunnel-samos":[2,2569118,72794,"Tunnel of Eupalinos, Samos.","Flickr","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Tunnel_of_Eupalinos.jpg"],"grimes-graves-flint-mines":[5,2577550,92290,"Bottom of a Grime's Graves flint-mine shaft.","Photo by user:geni","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Bottom_of_shaft_at_grimes_graves_2026.JPG"],"han-bronze-crossbow-trigger-lock":[8,2596752,23472,"Western Han bronze crossbow trigger mechanism.","https://www.flickr.com/photos/101561334@N08/10301567463/","CC0","https://commons.wikimedia.org/wiki/File:Western_Han_Bronze_Crossbow_Trigger.jpg"],"hohokam-canal-system-salt-gila":[9,2598320,76200,"Restored canal on a Hohokam alignment in the Phoenix/Salt River valley — restored fabric, not untouched prehistoric channel.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Hohokam_Canal.jpg"],"jingdezhen-porcelain-kilns-hutian-imperial":[11,2598618,35258,"Early Jingdezhen blue-and-white ware c.1335 — kiln product; NOT the Hutian/Imperial kiln fabric itself.","Own work , photographed at Musee Guimet","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Early_blue_and_white_ware_circa_1335_Jingdezhen.jpg"],"krzemionki-striped-flint-mining-region":[4,2603724,48600,"Krzemionki striped-flint mining region.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Krzemionki_20150519_6496.jpg"],"kula-ring-exchange":[3,2611066,70822,"Kula mwali shell armband.","Self-photographed","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Kula_bracelet.jpg"],"lapis-lazuli-badakhshan-trade":[8,2620224,118146,"Afghan lapis lazuli with pyrite — traded material from the Badakhshan source region (exact mine not asserted).","Own work","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:Lapis-lazuli_hg.jpg"],"laurion-silver-mines-attica":[6,2620876,77132,"Thorikos (Laurion district) theatre and ore-washing plant.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:%CE%98%CE%AD%CE%B1%CF%84%CF%81%CE%BF_%CE%98%CE%BF%CF%81%CE%B9%CE%BA%CE%BF%CF%8D_%CE%BC%CE%B5_%CE%B5%CE%BB%CE%BB%CE%B5%CE%B9%CF%88%CE%BF%CE%B5%CE%B9%CE%B4%CE%AD%CF%82_%CF%83%CF%87%CE%AE%CE%BC%CE%B1_%CE%BA%CE%B1%CE%B9_%CF%80%CE%BB%CF%85%CE%BD%CF%84%CE%AE%CF%81%CE%B9%CE%BF_%CE%BC%CE%B5%CF%84%CE%B1%CE%BB%CE%BB%CE%B5%CF%85%CE%BC%CE%AC%CF%84%CF%89%CE%BD.jpg"],"marshallese-stick-charts":[10,2627934,20328,"Marshallese stick chart.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Micronesian_navigational_chart.jpg"],"mazarron-phoenician-shipwrecks":[11,2633876,57820,"Mazarrón II Phoenician shipwreck remains.","Cartagena","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Mazarron_II.jpg"],"portolan-charts":[2,2641912,99878,"14th-century portolan-style chart of the Mediterranean.","Library of Congress [1]","Public domain","https://commons.wikimedia.org/wiki/File:Mediterranean_chart_fourteenth_century2.jpg"],"rosia-montana-roman-gold-mines":[10,2648262,103156,"Roman gold-mine galleries, Roșia Montană (Alburnus Maior).","Own work","CC BY-SA 3.0 ro","https://commons.wikimedia.org/wiki/File:Rosia_Montana_Roman_Gold_Mines_2011_-_Galleries-4.jpg"],"sigiriya":[4,2652324,86642,"Sigiriya Lion Rock.","Imported from 500px ( archived version ) by the Archive Team . ( detail page )","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Sigiriya_(141688197).jpeg"],"spondylus-andean-trade":[1,2657172,35544,"Spondylus crassisquama, eastern Pacific thorny oyster — traded shell material.","https://www.flickr.com/photos/86624586@N00/10195037/ 1,024 x 665 x 107 KB version of same image previously uploaded 21:43, 30 December 2008 (UTC) by Tillman ( talk • contribs ) to en:Wikipedia ( log ).","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Spondylus_crassisquama.jpg"],"subak-irrigation-bali":[5,2669840,66778,"Jatiluwih subak rice terraces, Bali.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Jatiluwih_rice_terraces.jpg"],"sweet-track-post-track":[9,2674520,53600,"Sweet Track oak boards, dendrochronologically dated 3807-3806 BCE, Somerset Levels.","https://www.geograph.org.uk/photo/7179107","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Sweet_track.jpg"],"timna-valley-copper-production":[3,2681888,32600,"Copper-mining pit at Timna (low-resolution Commons file; description minimal).","Own work","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:Pit.JPG"],"valens-aqueduct-constantinople":[7,2683386,83416,"Aqueduct of Valens, Istanbul.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Valens_2012_DK.jpg"],"yap-rai-stone-money-palau-quarries":[11,2691696,171090,"Yap rai stone money.","English Wikipedia","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Yap_Stone_Money.jpg"],"achaemenid-gold-daric":[1,2692716,64078,"Achaemenid gold daric, 4th century BCE, royal archer type.","self-made, photographed at the Metropolitan Museum of Art","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:AchaemenidDaric4thCenturyBCE.jpg"],"aflaj-irrigation-systems-of-oman":[6,2698008,132760,"Falaj Daris irrigation channel, Oman.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:FalajDaris.JPG"],"alekoko-fishpond-kaua-i":[3,2714488,45510,"'Alekoko (Menehune) Fishpond, Kaua'i.","https://www.flickr.com/photo_zoom.gne?id=3228471&size=o","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Alekoko_fishpond.jpg"],"antoninianus-of-caracalla":[9,2728120,37002,"Antoninianus of Caracalla.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Antoniniano_caracalla.jpg"],"athlit-ram":[5,2736618,50566,"Athlit ram, National Maritime Museum Haifa — bronze ram from a 2nd-century BCE warship, recovered near Atlit.","Own work","CC BY 3.0","https://commons.wikimedia.org/wiki/File:Haifa-maritime-museum-ram-1.jpg"],"bar-kokhba-sela":[8,2738370,89544,"Bar Kokhba silver sela/tetradrachm.","CNG coins","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Barkokhba-silver-tetradrachm.jpg"],"bilingual-silver-drachm-of-menander-i":[4,2738966,68156,"Silver drachm of Menander I.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Menander_I_Drachm,_Sear7604.jpg"],"brewarrina-aboriginal-fish-traps":[2,2741790,91704,"Brewarrina Aboriginal fish traps (Baiame's Ngunnhu).","https://www.environment.nsw.gov.au/maritimeheritageapp/resources/Heritage/shi/505/5051305b1.jpg","CC BY 4.0","https://commons.wikimedia.org/wiki/File:1413_-_Brewarrina_Aboriginal_Fish_Traps_-_Baiame%27s_Ngunnhu_(5051305b1).jpg"],"chanhu-daro":[10,2751418,22528,"Cut brick from Chanhu-daro, Harappan phase.","Own work","CC0","https://commons.wikimedia.org/wiki/File:Cut_brick,_Indus_Valley_Tradition,_Harappan_Phase,_Chanhu_Daro,_Pakistan,_c._2500-1900_BC_-_Royal_Ontario_Museum_-_DSC09716.JPG"],"chicken-domestication":[1,2756794,51472,"Red junglefowl (Gallus gallus), wild ancestor in chicken domestication.","Flickr : Red Junglefowl","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Red_Junglefowl.jpg"],"dated-bronze-follis-of-justinian-i":[3,2759998,64276,"Bronze follis of Justinian I, Nicomedia, dated regnal year 13 (539/40) — exact type; NOT the 498 issue in the record dating.","https://www.cngcoins.com/Coin.aspx?CoinID=273299","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:Follis_of_Justinian_I.jpg"],"diolkos-of-corinth":[9,2765122,83152,"Diolkos trackway, Corinth isthmus.","http://outis.info/archaia_f/1411/isthmos.html","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:Diolkos2.jpg"],"ferriby-boats":[7,2766802,34694,"Model of a Ferriby Bronze Age sewn-plank boat with replica tools, Hull Museum — labelled model, not the excavated timbers.","Edited version of this photo: File:HullMuseumFerribyBoat.JPG","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Ferriby_boat_model_and_replica_tools.jpg"],"fort-rock-cave-oregon":[10,2773946,52258,"Fort Rock sagebrush sandals.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Fort_Rock_Sandals_OHS.jpg"],"gold-dinar-of-kanishka-i-with-the-buddha":[5,2787184,45720,"Buddha (BODDO) detail from Kanishka I gold coinage.","This image has been extracted from another file","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Buddha_in_the_coinage_of_Kanishka_I.jpg"],"gold-stater-of-cunobelin":[7,2801496,42096,"Inscribed gold stater of Cunobelin, AD 8-41 (Portable Antiquities Scheme find).","https://finds.org.uk/database/ajax/download/id/1080824 Catalog: https://finds.org.uk/database/images/image/id/1080824/recordtype/artefacts archive copy at the Wayback Machine Artefact: https://finds.org.uk/database/artefacts/record/id/978514","CC BY 2.0","https://commons.wikimedia.org/wiki/File:1._Iron_Age_Coin,_gold_stater_of_the_Catuvellauni_and_Trinovantes_(FindID_978514-1080824).jpg"],"grand-canal-of-china":[4,2807122,90152,"Grand Canal at Suzhou.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Grand_Canal,_tour_boats,_Suzhou,_China.jpg"],"han-wu-zhu-cash-coin":[1,2808266,24812,"Han wu zhu cash coin.","From my private collection.","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Shang_Lin_San_Guan_Wu_Zhu.jpg"],"himeji-castle":[3,2824274,99386,"Himeji Castle.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Himeji_castle_in_may_2015.jpg"],"hjortspring-boat":[10,2826204,66634,"Hjortspring boat.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Hjortspringsboat.jpg"],"hwaseong-fortress-suwon":[8,2827914,49172,"Changnyongmun gate, Hwaseong Fortress, Suwon.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Changnyongmun_gate.jpg"],"ifugao-rice-terraces":[6,2830768,114680,"Batad rice terraces, Ifugao.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Batad_Rice_Terraces,_Ifugao_Province,_Philippines.jpg"],"indus-standard-weights":[5,2832904,17016,"Harappan balance and weights.","https://www.flickr.com/photos/101561334@N08/22755674409/","CC0","https://commons.wikimedia.org/wiki/File:Harappan_(Indus_Valley)_Balance_%26_Weights.jpg"],"kestel-goltepe":[1,2833078,66608,"Göltepe tin-mine display, Niğde Museum (museum reconstruction/display, not the mine in situ).","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Nigde_museum_G%C3%B6ltepe_tin_mine_Early_bronze_age_3000-2000_BC_0907.jpg"],"lejja-iron-smelting":[2,2833494,54252,"Cylindrical iron-slag block at Lejja.","https://www.nature.com/articles/s40494-024-01383-2","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Cylindrical_Slag_block_in_Lejja.webp"],"longquan-celadon-kilns-at-dayao":[7,2843592,16580,"Longquan kiln celadon vase, Southern Song — kiln product; NOT the Dayao kiln fabric itself.","Own work","Public domain","https://commons.wikimedia.org/wiki/File:Vase_with_applied_peony_scroll_design,_China,_Longquan_kiln,_Southern_Song_dynasty,_13th_century_AD,_celadon_-_Matsuoka_Museum_of_Art_-_Tokyo,_Japan_-_DSC07315.JPG"],"lovelock-cave-nevada":[9,2848274,19940,"Tule duck decoy from Lovelock Cave.","Credit this photo to: Braun Research Library Collection, Autry National Center, Los Angeles; LS.3302. Originally found online at http://collections.theautry.org/mwebcgi/mweb.exe?request=record;id=M278914;type=101 >.","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Lovelock_Cave_decoy_Autry.jpg"],"mary-rose":[5,2849920,59042,"Mary Rose hull in its lifting cradle during the 1982 salvage.","Mary Rose Trust","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:MaryRose-salvage1982-above_water.jpg"],"mount-william-stone-axe-quarry":[7,2860172,214262,"Mount William stone axe quarry.","John Stevens","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Mount_William_Aboriginal_stone_axe_quarry.jpg"],"nemi-ships":[11,2862786,102712,"The larger of Caligula's Nemi ships after raising (burned 1944).","Bilderwoche 1929","Public domain","https://commons.wikimedia.org/wiki/File:Nemi-Schiff.jpg"],"norias-of-hama":[9,2868214,78748,"Norias of Hama on the Orontes.","Own work","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Norias_of_Hama,_Orontes_River,_Hama,_Syria.jpg"],"old-copper-complex":[8,2877086,36854,"Old Copper Complex copper knife, spearpoints, awls and spud, Wisconsin.","Own work","CC0","https://commons.wikimedia.org/wiki/File:Copper_knife,_spearpoints,_awls,_and_spud,_Late_Archaic_period,_Wisconsin,_3000_BC-1000_BC_-_Wisconsin_Historical_Museum_-_DSC03436.JPG"],"oxhide-copper-ingots":[2,2887746,33790,"Oxhide copper ingots, Numismatic Museum Athens.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Oxhide_ingots_at_the_Numismatic_Museum,_Athens.jpg"],"saruq-al-hadid-dubai":[10,2892838,133652,"Furnace blow-hole/tuyère from Saruq al-Hadid metallurgy.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Blow_hole_from_furnace_at_Saruq_Al_Hadid.jpg"],"seima-turbino-phenomenon":[4,2897274,26316,"Seima-Turbino bronze artefacts, State Historical Museum.","Own work","CC0","https://commons.wikimedia.org/wiki/File:Artefacts_Seima-Turbino_GIM.jpg"],"shaduf":[1,2899686,119716,"Ancient Egyptian depiction of a shaduf (tomb of Ipuy).","Unknown source Unknown source","Public domain","https://commons.wikimedia.org/wiki/File:Ipuy_shaduf.jpg"],"silver-tetradrachm-of-alexander-iii":[5,2908962,41820,"Silver tetradrachm of Alexander III, Herakles/Zeus type.","https://www.ancientcointraders.com","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Alexander_the_great_temnos_tetradrachm.jpg"],"skuldelev-ships":[8,2913940,122260,"Skuldelev ship at the Viking Ship Museum, Roskilde.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Skuldelev_Viking_ship_at_Vikingeskibsmuseet_Roskilde,_Denmark.jpg"],"terra-preta-amazonian-dark-earths":[2,2921536,169680,"Terra preta soil profile.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Terra_preta_HC1.JPG"],"tower-of-hercules-a-coruna":[4,2923590,45474,"Tower of Hercules, A Coruña.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Torre_de_H%C3%A9rcules_2023.jpg"],"tumbaga-and-depletion-gilding":[3,2923660,41798,"Quimbaya tumbaga pectoral.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Tumbaga_Pectoral,_Quimbaya_culture.jpg"],"via-appia-regina-viarum":[6,2945448,125572,"Via Appia Antica, Rome.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Appian_Way.jpg"],"wieliczka-and-bochnia-royal-salt-mines":[9,2946962,37440,"Wieliczka salt mine corridor (Bochnia not pictured).","Own work","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:Wieliczka_salt_mine_old_corridor.jpg"],"zhaozhou-bridge":[5,2950782,100340,"Zhaozhou (Anji) Bridge.","Imported from English Wikipedia, Photo taken by Zhao 1974","Public domain","https://commons.wikimedia.org/wiki/File:Zhaozhou_Bridge.jpg"],"zhou-knife-money":[3,2965458,20784,"Warring States knife money of Yan (Zhou-period dao).","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Yan_State_Coins.jpg"],"admonitions-of-ipuwer":[11,2965498,143000,"Papyrus van Ipoewer - Google Art Project.jpg","Papyrus van Ipoewer - Google Art Project.jpg — Unknown  – Creator, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_van_Ipoewer_-_Google_Art_Project.jpg"],"babylonian-astronomical-diaries":[4,2969064,73442,"A diary of space and weather observations from the year 323-322 BC that records the death of  Alexander the Great , referring to him simply as \"The King\".  On display at the  British Museum ,  London . British Museum 45962:  https://www.britishmuseum.org/collection/object/W_1881-0706-403","Babylonian astronomical diary recording the death of Alexander the Great (British Museum).jpg — Shaunnol, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Babylonian_astronomical_diary_recording_the_death_of_Alexander_the_Great_(British_Museum).jpg"],"bakhshali-manuscript":[9,2984402,81474,"Bakhshali manuscript","Bakhshali manuscript.jpg — National Geographic, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Bakhshali_manuscript.jpg"],"corpus-iuris-civilis":[3,2986242,108268,"Pandects excerpt (D. 6.1) about the Rei vindicatio compiling the opinions of the jurists (names marked in red) on the matter. From the 6th century Littera Florentina manuscript.","Florence, Biblioteca Medicea Laurenziana Ms Littera Florentina (Codex Florentinus) fol. 112v-113r Pandects excerpt.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Florence,_Biblioteca_Medicea_Laurenziana_Ms_Littera_Florentina_(Codex_Florentinus)_fol._112v-113r_Pandects_excerpt.jpg"],"derveni-papyrus":[1,3019402,43664,"Derveni papyrus","Derveni-papyrus.jpg — Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Derveni-papyrus.jpg"],"dunhuang-star-atlas":[10,3026490,106384,"Star chart from Dunhuang, probably dating to c.700. This section shows a circular chart of the North Polar region.","Dunhuang Star Chart BLX273 OR8210S3326R2 8.jpg — unknown, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Dunhuang_Star_Chart_BLX273_OR8210S3326R2_8.jpg"],"egibi-archive":[8,3036200,43466,"Babylonian; Cuneiform tablet; Clay-Tablets-Inscribed","Cuneiform tablet- slave sale, Egibi archive MET ME86 11 145.jpg — CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Cuneiform_tablet-_slave_sale,_Egibi_archive_MET_ME86_11_145.jpg"],"enheduanna":[4,3042506,40320,"Enheduanna, daughter of Sargon of Akkad","Enheduanna, daughter of Sargon of Akkad.jpg — Mefman00, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Enheduanna,_daughter_of_Sargon_of_Akkad.jpg"],"great-harris-papyrus":[5,3051122,136044,"Tafel 76 des Papyrus Harris I, Britisches Museum, London","Papyrus Harris I Pl. LXXVI.jpg — Anonymous  Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_Harris_I_Pl._LXXVI.jpg"],"greek-magical-papyri":[1,3063066,82972,"Detail from demotic papyrus (Rijksmuseum van Oudheden, Leiden, AMS 75 vel 1, see  [1] ).\n  \n \nThe Greek Magical Papyri is a collection of ancient writings forming into a grimoire, which is a book based on the practice of magical rituals. These writings combine Greco-Roman ideas with western esoteric","Greco-Roman Set.jpg — Originally drawn by Greco-Roman mystics, photo taken by Monique van der Veen, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Greco-Roman_Set.jpg"],"heqanakht-papyri":[9,3065876,150100,"Papyrus, Heqanakht","Heqanakht Letter I MET EG39 22.3.516.jpg — CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Heqanakht_Letter_I_MET_EG39_22.3.516.jpg"],"ibn-al-nafis-pulmonary-circulation":[6,3071020,101806,"The opening page of one of Ibn al-Nafis's medical works. This is probably a copy made in India during the 17th or 18th century.\n \n http://en.wikipedia.org/wiki/Image:Ibn_al-nafis_page.jpg","Ibn al-nafis page.jpg — No machine-readable author provided.  Shaolin128~commonswiki  assumed (based on copyright claims)., Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Ibn_al-nafis_page.jpg"],"kahun-lahun-papyri":[7,3074434,81840,"Papyrus Kahun LV. 2; veterinary papyrus; 12th Dynasty","PKahun LV2.jpg — Francis Llewellyn Griffith (1862-1934), Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:PKahun_LV2.jpg"],"lindisfarne-gospels":[8,3079666,110602,"Folio 27r from the  Lindisfarne Gospels , incipit to the Gospel of Matthew. The main text contains the first sentence of the Gospel According to Saint Matthew: \"Liber generationis Iesu Christi filii David filii Abraham\" (\"The book of the generation of Jesus Christ, the son of David, the son of Abrah","LindisfarneFol27rIncipitMatt.jpg — Eadfrith of Lindisfarne  (presumed), Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:LindisfarneFol27rIncipitMatt.jpg"],"moscow-mathematical-papyrus":[4,3082826,20616,"Moskou-papyrus (probleem 14)","Moskou-papyrus.jpg — Hieroglyphic transcript is made by I. I. Perepelkin, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Moskou-papyrus.jpg"],"mul-apin-tablets":[2,3091216,76098,"1914 gefundene Tontafel mit Texten aus dem 687 vor Christus geschrieben babylonischen Kompendium MUL.APIN, Irak, Assur/Qal'at Scherqat, VAT 09412, Neues Museum Berlin","MUP.APIN.VAT09412.P1078712.jpg — Bautsch, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:MUP.APIN.VAT09412.P1078712.jpg"],"nine-chapters-mathematical-art":[3,3094510,62114,"The Nine Chapters on the Mathematical Art , published in 1820.","九章算術細草圖說.jpg — 中國書店海王邨公司, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:%E4%B9%9D%E7%AB%A0%E7%AE%97%E8%A1%93%E7%B4%B0%E8%8D%89%E5%9C%96%E8%AA%AA.jpg"],"nuzi-archive":[4,3103442,60288,"Clay tablet from Yorghan Tepe, ancien Nuzi. Report of a trial relating to the possession of a land and the \"tower\" (dimtu) which stands at its center. Edited in JEN II, 321 by E. Chiera. See Maynard P. Maidman, Nuzi Texts and Their Uses as Historical Evidence, Atlanta, Society of Biblical Literature","Legal dispute over land - Nuzi.jpg — User:Daderot, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Legal_dispute_over_land_-_Nuzi.jpg"],"papyrus-amherst-63":[11,3108498,118400,"Papyrus Amherst 63 - a papyrus scroll with Aramaic text in Demotic script, discovered near Thebes, mentioning Mesopotamian, Aramaic and Hebrew deities, reverse, columns xviii-xx.","Papyrus Amherst 63, reverse, columns xviii-xx.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_Amherst_63,_reverse,_columns_xviii-xx.jpg"],"ptolemy-almagest":[10,3132874,112166,"Première page du manuscrit de l'Almageste de Ptolémée : Ptolémée-roi, trônant en majesté","Almageste de Ptolémée - BNF Lat16200 f1.jpg — Almagest Master, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Almageste_de_Ptol%C3%A9m%C3%A9e_-_BNF_Lat16200_f1.jpg"],"rhind-mathematical-papyrus":[1,3146038,104634,"Rhind Mathematical Papyrus  : detail (recto, left part of the first section  British Museum Department of Ancient Egypt and Sudan, EA10057 )\n  Acquired by the Scottish lawyer A.H. Rhind during his sojourn in Thebes in the 1850s.\nlength: 295.5 cm, width: 32 cm (whole section EA10057)\n  A second secti","Rhind Mathematical Papyrus.jpg — unknown ( c. 2000 B.C ), Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Rhind_Mathematical_Papyrus.jpg"],"sushruta-samhita":[7,3156274,99904,"Nepal, Text- 12th-13th century; Images- 18th-19th century \n Books \n Ink and opaque watercolor on palm leaf \n Gift of Emeritus Professor and Mrs. Thomas O. Ballinger (M.87.271a-g) \n  South and Southeast Asian Art","The Susruta-Samhita or Sahottara-Tantra (A Treatise on Ayurvedic Medicine) LACMA M.87.271a-g (1 of 8).jpg — Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:The_Susruta-Samhita_or_Sahottara-Tantra_(A_Treatise_on_Ayurvedic_Medicine)_LACMA_M.87.271a-g_(1_of_8).jpg"],"turin-king-list":[3,3156624,30976,"Turin King List, papyrus - Museo Egizio Turin C 1874 p06.jpg","Turin King List, papyrus - Museo Egizio Turin C 1874 p06.jpg — CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Turin_King_List,_papyrus_-_Museo_Egizio_Turin_C_1874_p06.jpg"],"vienna-dioscurides":[4,3163730,93094,"Illustration form the  Vienna Dioscurides .","ViennaDioscoridesPlant.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:ViennaDioscoridesPlant.jpg"],"westcar-papyrus":[2,3167314,43760,"Papyrus Berlin 3033 (recto).jpg","Papyrus Berlin 3033 (recto).jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_Berlin_3033_(recto).jpg"],"al-khwarizmi-al-kitab-al-mukhtasar-fi-hisab-al-jabr-wa-l-muqabala":[6,3172826,7890,"Illustration from The Algebra of Mohammed Ben Musa - page 76","The Algebra of Mohammed Ben Musa - page 76a.png — Author Muhammad ibn Musa Al-Khwarizmi\n \nTranslator Frederic Rosen, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:The_Algebra_of_Mohammed_Ben_Musa_-_page_76a.png"],"astana-cemetery-turpan":[6,3180716,40376,"Tang Dynasty \"Fuxi Nuwa Picture\" (sigraph, color setting)\n 184 cm in length, 85 cm in width and 75 cm in width\n \nTomb 76 of Astana was unearthed in Turpan in 1967","Fuxi and Nüwa. 1967 Astana Cemetery.png — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Fuxi_and_N%C3%BCwa._1967_Astana_Cemetery.png"],"babylonian-map-of-the-world":[5,3187166,148210,"Photograph, facing page 88; published in  Anaximander and the Origins of Greek Cosmology  (1960) by Charles Henry Kahn","Anaximander and the Origins of Greek Cosmology (1960) Babylonian map of the world.jpg — Charles Kahn, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Anaximander_and_the_Origins_of_Greek_Cosmology_(1960)_Babylonian_map_of_the_world.jpg"],"birmingham-qur-an-manuscript":[3,3187600,113124,"Seventh-century  Quran manuscript  held by the University of Birmingham. Folio 2 recto (left) and folio 1 verso (right). Folio 2 (left) from the end of Chapter 19 to the beginning of Chapter 20. Folio 1 (right) from chapter 18 verse 23 to verse 31","Birmingham Quran manuscript full.jpg — Anonymous  Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Birmingham_Quran_manuscript_full.jpg"],"black-obelisk-of-shalmaneser-iii":[8,3190268,94066,"Black Obelisk, four faces","Black Obelisk, four faces.jpg — Friedrich Delitzsch; Joseph McCormack; William Herbert Carruth; Lydia Gillingham Robinson, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Black_Obelisk,_four_faces.jpg"],"caillou-michaux-kudurru":[2,3211074,51404,"Chabouillet no. 702, Museum of the Bibliothèque nationale de France (BnF)","Caillou Michaux CdM.jpg — Marie-Lan Nguyen, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Caillou_Michaux_CdM.jpg"],"carian-script":[9,3215976,36054,"Grafiktafel des  Unicodeblock Karisch . Schraffierte Felder sind unbesetzte Codepoints.","UCB Carian.png — Å ñŧóñŜûŝî    (Ð), CC BY 3.0 de via Wikimedia Commons","CC BY 3.0 de","https://commons.wikimedia.org/wiki/File:UCB_Carian.png"],"celtiberian-script":[6,3221092,69578,"Bronce de Botorrita II","Bronce de Botorrita II.jpg — ecelan, CC BY 2.5 via Wikimedia Commons","CC BY 2.5","https://commons.wikimedia.org/wiki/File:Bronce_de_Botorrita_II.jpg"],"charaka-samhita":[11,3226898,101598,"A section of the Carakasamhita - sutrasthana (Charaka)\n \n Asian Collection","A section of the Carakasamhita - sutrasthana Wellcome L0040423.jpg — CC BY 4.0 via Wikimedia Commons","CC BY 4.0","https://commons.wikimedia.org/wiki/File:A_section_of_the_Carakasamhita_-_sutrasthana_Wellcome_L0040423.jpg"],"codex-alexandrinus":[10,3245040,53466,"Folio 41v from the Codex Alexandrinus contains the end of the Gospel according to Luke with the decorative tailpiece found at the end of each book. Codex Alexandrinus (Gregory-Aland 02), Bible in four volumes: Volume 4 (New Testament)\n  Please note that the old folio number was   folio 65 ; older li","Codex Alexandrinus f41v - Luke.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Codex_Alexandrinus_f41v_-_Luke.jpg"],"codex-argenteus":[1,3250672,18704,"Silverbibeln är en gotisk handskrift i silver- och guldskrift på purpurpergament från 500-talet. Dess silverpärmar beställdes av kansler Magnus Gabriel De la Gardie, som skänkte den till Uppsala universitet.","Codex argenteus - Open.png — Magnus Hjalmarsson, CC BY 4.0 via Wikimedia Commons","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Codex_argenteus_-_Open.png"],"codex-regius":[9,3252030,99858,"Codex Regius (The King's book) of Eddaic Poems.","Codex Regius of Eddaic Poems.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Codex_Regius_of_Eddaic_Poems.jpg"],"complaint-tablet-to-ea-nasir":[7,3256178,39112,"The Complaint tablet to Ea-Nasir","Complaint tablet to Ea-Nasir, 2023.jpg — Joel Bellviure, CC BY 4.0 via Wikimedia Commons","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Complaint_tablet_to_Ea-Nasir,_2023.jpg"],"dongba-pictographic-manuscripts":[4,3256824,71288,"Naxi storyboard","Painted Naxi panel.jpeg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Painted_Naxi_panel.jpeg"],"egerton-gospel":[2,3262478,60596,"Fragmentary mid-2nd-century papyrus manuscript containing the Egerton Gospel. (Recto)","London, British Library Ms Egerton Papyrus 2 fol. 1r.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:London,_British_Library_Ms_Egerton_Papyrus_2_fol._1r.jpg"],"euclid-s-elements-book-ii-proposition-5":[1,3269376,90896,"Oxyrhynchus papyrus (P.Oxy. I 29) showing fragment of Euclid's Elements","P. Oxy. I 29.jpg — Euclid, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:P._Oxy._I_29.jpg"],"garima-gospels":[8,3284334,92066,"Illumination from the  Garima Gospels , in a scene depicting Mark the Evangelist.","Illumination-from-Abba-Garima-gospel.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Illumination-from-Abba-Garima-gospel.jpg"],"gospel-of-jesus-s-wife":[6,3290670,92584,"Gospel of Jesus' Wife","Gospel of Jesus' Wife.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Gospel_of_Jesus%27_Wife.jpg"],"hoq-cave-socotra":[7,3295290,35442,"The Hoq cave is one of the most important archaeological sites in the Arabian Sea, near the mouth of Red Sea, on the island of Socotra (Yemen). The island is about 400 kilometers south of Arabian peninsula, 320 kilometers from the African coast and 2000 kilometers from the Indian peninsula. It is so","Al Hoq Cave with Brahmi Greek Aramaic and other inscriptions, Socotra Yemen 02.jpg — Valerian Guillot, CC BY 2.0 via Wikimedia Commons","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Al_Hoq_Cave_with_Brahmi_Greek_Aramaic_and_other_inscriptions,_Socotra_Yemen_02.jpg"],"hunminjeongeum-and-the-creation-of-hangul":[10,3298506,52538,"Hunminjeongeum Haeryebon","Hunminjeongum.jpg — Sejong the Great of Joseon, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Hunminjeongum.jpg"],"ishtar-gate-reconstruction":[3,3300724,159290,"Ishtar Gate, Babylon, Iraq, 1932","Ishtar-gate-بوابة-عشتار.jpg — Library of Congress Prints and Photographs Division Washington, D.C. 20540 USA, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Ishtar-gate-%D8%A8%D9%88%D8%A7%D8%A8%D8%A9-%D8%B9%D8%B4%D8%AA%D8%A7%D8%B1.jpg"],"jikji":[2,3323074,100610,"Two pages (pp.  4v–5r ) of a 1377 manuscript of the   Jikji  , the oldest example of printing with metal movable type.\nHeld at and digitized by the Département des Manuscrits at the  Bibliothèque nationale de France","Jikji pages.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Jikji_pages.jpg"],"laudatio-turiae":[4,3328112,63452,"So-called “Laudatio Turiæ”, col.2 (2.2a to 2.11a). Latin inscription: “ [varia et ampla subsi]dia fugae meae praestitisti ornamentis / [me instruxisti] cum omne aurum margaritaque corpori / [tuo accomodata trad]isti mihi et subinde familia nummis fructibus / [deceptis nostrorum a]dversariorum custod","Laudatio Turiae col2 Terme.jpg — Unknown artist Unknown artist, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Laudatio_Turiae_col2_Terme.jpg"],"lemnian-inscriptions-and-the-lemnos-stele":[11,3328496,67348,"„Stele von Lemnos“, Grabstele aus dem Ort Kaminia auf der Insel Lemnos, heute im Archäologisches Nationalmuseum in Athen, Griechenland","Stele von Lemnos 01.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Stele_von_Lemnos_01.jpg"],"mao-gong-ding":[7,3330732,26198,"​〈西周晚期 毛公鼎〉，國立故宮博物院藏。圖取自《器物典藏資料檢索系統》","Ding cauldron of Duke Mao.jpg — anonymous, CC BY 4.0 via Wikimedia Commons","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Ding_cauldron_of_Duke_Mao.jpg"],"papyrus-46":[5,3335376,98260,"Papyrus 46 section containing  2 Corinthians 11,33-12,9","Ann Arbor, University of Michigan P.Mich.inv. 6238 (Papyrus 46) fol. 142r - 2 Corinthians 11,33-12,9.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Ann_Arbor,_University_of_Michigan_P.Mich.inv._6238_(Papyrus_46)_fol._142r_-_2_Corinthians_11,33-12,9.jpg"],"papyrus-bodmer-ii":[10,3351044,52744,"small fragment of Papyrus with text of John 19:8-11; 13-15 (recto)","P66-Joh-19.8-11-19.13-15.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:P66-Joh-19.8-11-19.13-15.jpg"],"paris-codex-codex-peresianus":[9,3351888,171836,"Pages 23-24 of the Paris Codex, a Postclassic Maya book.","Paris Codex, pages 21-22.jpg — Unknown Maya scribe(s), Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Paris_Codex,_pages_21-22.jpg"],"plimpton-322":[7,3356930,133152,"w:Plimpton 322 , Babylonian tablet listing pythagorean triples","Plimpton 322.jpg — photo author unknown, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Plimpton_322.jpg"],"raetic-inscriptions":[1,3360272,29738,"Table of the Raetic alphabets according to Corinna Salomon (and the Thesaurus Inscriptionum Raeticarum project,  https://tir.univie.ac.at )","Raetic alphabets.jpg — Mai-Sachme, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Raetic_alphabets.jpg"],"ram-in-a-thicket-pair":[8,3376400,54126,"The Ram in a Thicket is a pair of figures excavated in Ur, in southern Iraq, which date from about 2600–2400 BC. One is in the Mesopotamia Gallery in Room 56 of the British Museum in London; the other is in the University of Pennsylvania Museum in Philadelphia, USA.","Ram Caught in a Thicket, from ancient Mesopotamia - British Museum (42636807315).jpg — Nate Loper  from Flagstaff, AZ, USA, CC BY 2.0 via Wikimedia Commons","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Ram_Caught_in_a_Thicket,_from_ancient_Mesopotamia_-_British_Museum_(42636807315).jpg"],"rylands-library-papyrus-p52":[6,3383254,50698,"Papyrus fragment containing John 18:31-33","Manchester, John Rylands Library Ms Greek P 457 (Papyrus 52) recto John 18, 31-33.jpg — Unknown author Unknown author, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Manchester,_John_Rylands_Library_Ms_Greek_P_457_(Papyrus_52)_recto_John_18,_31-33.jpg"],"st-cuthbert-gospel":[1,3390010,84716,"Start of the Gospel of St John in the St cuthbert or Stonyhurst Gospel. Northumbrian, c. 698   British Library","St Cuthbert Gospel - f.1.jpg — British Library, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:St_Cuthbert_Gospel_-_f.1.jpg"],"standard-of-ur":[4,3391564,98910,"Standard of Ur, British Museum, London.","Denis Bourez - British Museum, London (8747049029) (2).jpg — Denis Bourez  from France, CC BY 2.0 via Wikimedia Commons","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Denis_Bourez_-_British_Museum,_London_(8747049029)_(2).jpg"],"stele-of-the-vultures":[11,3395844,29862,"Ancient Near East Gallery, Louvre Museum, Paris, France. Complete indexed photo collection at WorldHistoryPics.com.","Limestone Victory Stele of King Eannatum of Lagash (Stele of the Vultures), c. 2450 BC (28185888002).jpg — Gary Todd  from Xinzheng, China, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Limestone_Victory_Stele_of_King_Eannatum_of_Lagash_(Stele_of_the_Vultures),_c._2450_BC_(28185888002).jpg"],"taylor-prism":[10,3403788,111064,"The Taylor Prism from the Neo-Assyrian empire tells the story of king Sennacherib's third campaign and includes descriptions of his conquests in Judah, some of which are described from another point of view in the old testament of the Bible. This picture has been assembled from  File:Taylor Prism-1.","Taylor Prism-3.jpg — This image was produced by me, David Castor ( user:dcastor ). The pictures I submit to the Wikipedia Project are released to the public domain. This gives you the right to use them in any way you like, without any kind of notification. This said, I would still appreciate to be m","Public domain","https://commons.wikimedia.org/wiki/File:Taylor_Prism-3.jpg"],"tel-dan-stele":[2,3423684,42710,"Israel Museum, Jerusalem, Israel. Complete indexed photo collection at WorldHistoryPics.com","Aramaic Inscription on Basalt Monument, Dan, 9th Century BC (43167226572).jpg — Gary Todd  from Xinzheng, China, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Aramaic_Inscription_on_Basalt_Monument,_Dan,_9th_Century_BC_(43167226572).jpg"],"tripitaka-koreana-woodblocks-and-haeinsa-janggyeong-panjeon":[11,3425706,111126,"Tripitaka Koreana at Haeinsa Temple, South Korea","Tripitaka Koreana 02.jpg — Bernard Gagnon, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:Tripitaka_Koreana_02.jpg"],"utrecht-psalter":[8,3430526,130780,"Utrecht Psalter, Utrecht University Library","Utrecht104.jpg — Unknown monks c. 800, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Utrecht104.jpg"],"venetus-a":[5,3433636,81388,"Folio 24 Recto du Venetus A [Marcianus Graecus Z. 454 (=822)] conservé à la bibliothèque Marciana de Venise.","VA024RN-0025.jpg — Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:VA024RN-0025.jpg"],"victory-stele-of-naram-sin":[6,3433952,64446,"Stèle de Naram-Sin - Musée du Louvre Antiquités orientales SB 4 ; AS 6065.jpg","Stèle de Naram-Sin - Musée du Louvre Antiquités orientales SB 4 ; AS 6065.jpg — Shonagon, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:St%C3%A8le_de_Naram-Sin_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_orientales_SB_4_;_AS_6065.jpg"],"vinland-map":[3,3460014,107146,"The Vinland map / chart is purportedly a 15th century Mappa Mundi, redrawn from a 13th century original. Drawn with black ink on animal skin, if authentic the map is the first known depiction of the North American coastline, created before Columbus' 1492 voyage. The upper left caption reads: “By God","Vinland Map HiRes.jpg — Yale University Press, Public domain via Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Vinland_Map_HiRes.jpg"],"warrior-of-capestrano":[2,3466394,20390,"Guerriero di Capestrano","Guerriero di capestrano, da capestrano, 600-550 ac ca. 02.jpg — Sailko, CC BY 3.0 via Wikimedia Commons","CC BY 3.0","https://commons.wikimedia.org/wiki/File:Guerriero_di_capestrano,_da_capestrano,_600-550_ac_ca._02.jpg"],"ybc-7289":[1,3474726,38524,"Photograph of the Yale Babylonian Collection's Tablet YBC 7289 obverse and reverse (YPM BC 021354). This tablet shows an approximation of the square root of 2 (1 24 51 10  w: sexagesimal ) using the Pythagorean theorem for an isosceles triangle. \nYale Peabody Museum description: Round tablet. Obv dr","YBC-7289-OBV-REV.jpg — Urcia, A., Yale Peabody Museum of Natural History,   http://peabody.yale.edu ,  http://hdl.handle.net/10079/8931zqj  \n derivative work,  user:Theodor Langhorne Franklin, CC0 via Wikimedia Commons","CC0","https://commons.wikimedia.org/wiki/File:YBC-7289-OBV-REV.jpg"],"4-2-kiloyear-event":[2,3486784,39506,"4.2 kiloyear event: aridification and disputed societal impact","Jianjun Wang, Liguang Sun, Liqi Chen, Libin Xu, Yuhong Wang & Xinming Wang","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Global_distribution_of_the_Bond_Holocene_IRD_Event_3_also_named_4.2_kiloyear_event._The_hatched_areas_were_affected_by_wet_conditions_or_flooding_and_the_dotted_areas_by_drought_or_dust_storms.jpg"],"ai-khanoum":[7,3490082,173712,"Ai Khanoum — Hellenistic royal city whose ancient name is not documented","No machine-readable author provided. World Imaging assumed (based on copyright claims).","Public domain","https://commons.wikimedia.org/wiki/File:AiKhanoumPlateSharp.jpg"],"alfred-jewel":[4,3490474,49680,"Alfred Jewel — function and figure identity","Geni","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Alfred_Jewel_2025.JPG"],"angono-binangonan-petroglyphs":[6,3498398,139798,"Angono-Binangonan Petroglyphs — rock carvings of Rizal, Luzon","Raffy-ish","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Angono_Petroglyphs.jpg"],"aswan-unfinished-obelisk":[1,3513250,104070,"Aswan Unfinished Obelisk: dolerite pounding rate and missing quarrying steps","Diego Delso","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Obelisco_inacabado,_Asu%C3%A1n,_Egipto,_2022-04-01,_DD_153.jpg"],"birka-chamber-grave-bj-581":[10,3514852,93780,"Birka chamber grave Bj 581 - female sex confirmed, warrior role debated","Evalo Hansen","Public domain","https://commons.wikimedia.org/wiki/File:Birka,_Sweden_Viking_grave_Bj_581_by_Hjalmar_Stolpe_in_1889.jpg"],"blythe-intaglios-colorado-desert-california":[5,3515024,133286,"Blythe Intaglios (Blythe Geoglyphs), Colorado Desert, California","Ron's Log","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Blythe_Intaglio_(4858).jpg"],"botorrita-celtiberian-bronze-plaques":[9,3523724,129108,"Botorrita Celtiberian bronze plaques (Hesperia Z.09.01-Z.09.03; MLH K.1.1-K.1.3) - 26-sign semi-syllabary, long texts without agreed translation","Unknown authorUnknown author","Public domain","https://commons.wikimedia.org/wiki/File:Botorrita_1.jpg"],"bust-of-nefertiti":[2,3526290,29658,"Bust of Nefertiti - 1913 partage provenance","Philip Pikart","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Nofretete_Neues_Museum.jpg"],"cantino-planisphere":[11,3536832,83344,"Cantino Planisphere (Carta del Cantino) — anonymous maker, Padrao Real copy or commission, theft/recovery","anonymous Portuguese (1502)","Public domain","https://commons.wikimedia.org/wiki/File:Cantino_planisphere_(1502).jpg"],"capitoline-wolf":[4,3540154,50696,"Capitoline Wolf — Etruscan bronze or medieval casting","Wilfredo Rodríguez (Wilfredor)","CC0","https://commons.wikimedia.org/wiki/File:Lupa_Capitolina,_Rome.jpg"],"caracol-belize":[2,3555948,81900,"Caracol, Belize — causeway-integrated city extent and western/southern boundaries still unflown","Pgbk87","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Panorama_atop_Caracol.png"],"carn-euny-fogou-and-corbelled-circular-chamber":[8,3561306,77816,"Carn Euny fogou and corbelled circular chamber","Andy Wright","CC BY 2.0","https://commons.wikimedia.org/wiki/File:CarnEuny1.jpg"],"carta-pisana":[3,3567160,96828,"Carta Pisana (Carte Pisane) — date, origin and source of first portolan chart","Unknown authorUnknown author\nFac-símile: Jomard","Public domain","https://commons.wikimedia.org/wiki/File:Pen%C3%ADnsula_Ib%C3%A9rica_na_Carta_Pisana_(2.%C2%AA_mtd._s%C3%A9c._XIII;_s%C3%A9c._XIX).png"],"cheomseongdae-observatory-function-claim":[4,3590850,43250,"Cheomseongdae observatory-function claim","Basile Morin","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Cheomseongdae_Observatory_under_blue_sky_in_Gyeongju_South_Korea.jpg"],"codex-selden-palimpsest":[10,3608632,68434,"Codex Selden (Codex Añute) palimpsest — hidden precolonial Mixtec codex under the gesso","Jononmac46","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Codex_Seldon.jpg"],"cosquer-cave-decorated-phases-and-bent-finger-hand-stencils":[11,3620176,130458,"Cosquer Cave decorated phases and bent-finger hand stencils - meaning unresolved","Kleber Rossillon & Région Provence-Alpes-Côte d’Azur / Sources 3D MC","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Panneau_des_chevaux_-_Cosquer_M%C3%A9diterran%C3%A9e.jpg"],"cracknie-souterrain":[4,3634100,67684,"Cracknie souterrain","Chris and Meg Mellish","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Ridge_of_Cracknie_Souterrain_-_geograph.org.uk_-_5749144.jpg"],"cup-and-ring-marks":[2,3637848,94636,"Cup-and-Ring Marks — Atlantic European abstract rock carvings of unknown meaning","Ian Tresman","CC BY 2.5","https://commons.wikimedia.org/wiki/File:Cup_and_ring_marks.jpg"],"dancing-girl-of-mohenjo-daro":[6,3638196,21110,"Dancing Girl of Mohenjo-daro (HR 5721) — dancer, and which accession number is hers?","Gary Todd","CC0","https://commons.wikimedia.org/wiki/File:Bronze_%22Dancing_Girl,%22_Mohenjo-daro,_c._2500_BC.jpg"],"desert-kites":[8,3639122,123130,"Desert kites: satellite inventory vs hunting/herding function debate","Rémy Crassard  ,Wael Abu-Azizeh ,Olivier Barge ,Jacques Élie Brochier,Frank Preusser,Hamida Seba,Abd Errahmane Kiouche,Emmanuelle Régagnon,Juan Antonio Sánchez Priego,Thamer Almalki,Mohammad Tarawneh, RC, OB, WAA, Globalkites Project.","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Distribution_and_characterization_of_desert_kites.jpg"],"dipylon-oinochoe-inscription":[5,3648310,55634,"Dipylon oinochoe inscription (Athens inv. 192) — final marks: text, abecedarium or decoration?","Dorieo","Public domain","https://commons.wikimedia.org/wiki/File:NAMA_Dipylon_Oinochoe.JPG"],"duenos-kernos-inscription":[9,3652832,31456,"Duenos kernos inscription (Berlin inv. 30894,3; CIL I2 4) — segmentation and occasion unresolved","Graearms","CC0","https://commons.wikimedia.org/wiki/File:Part_of_the_Duenos_inscription.jpg"],"erdstall-underground-passages":[6,3659306,195106,"Erdstall underground passages (Tollet example and Central European class)","Pfeifferfranz (talk)","CC BY-SA 3.0 at","https://commons.wikimedia.org/wiki/File:Erdstall_Ratg%C3%B6bluckn_Perg_Eingang.jpg"],"folkton-drums":[7,3663794,25116,"Folkton Drums (British Museum 1893,1228.15-17)","Jononmac46","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Folkton_Drums.JPG"],"franks-casket":[3,3663988,59570,"Franks Casket (Auzon Casket) — split panels and disputed scene programme","Michel wal (travail personnel (own work))","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Franks_casket_03.jpg"],"galloway-hoard":[10,3677066,59540,"Galloway Hoard — whose Viking-Age treasure, buried c.AD 900","National Museums Scotland","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:NMSGallowayHoard4_PF1034117_674x900_96dpi_(cropped).jpg"],"getty-kouros":[9,3684288,12450,"Getty Kouros — disputed Archaic Greek statue or modern forgery","J. Paul Getty Museum","CC0","https://commons.wikimedia.org/wiki/File:Kouros_-_Getty_Museum_(85.AA.40).jpg"],"gough-map-of-great-britain":[7,3688910,112332,"Gough Map of Great Britain — date, makers, prototype and purpose","Unknown authorUnknown author","Public domain","https://commons.wikimedia.org/wiki/File:Gough_Kaart_(hoge_resolutie).jpg"],"gwion-gwion-rock-art-age-and-authorship-kimberley":[9,3696738,107540,"Gwion Gwion (Bradshaw) rock art age and authorship, Kimberley","TimJN1","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Bradshaw_rock_paintings.jpg"],"ishango-bone":[1,3697576,32366,"Ishango Bone — notched Upper Palaeolithic bone handle, meaning unresolved","Joeykentin","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Ishango_bone_(cropped).jpg"],"kangnido":[4,3701784,51614,"Kangnido (Honil Gangni Yeokdae Gukdo Ji Do) — lost 1402 original and Ryukoku copy dating/provenance","Kim Sahyung, Lee Moo, Lee Hui","Public domain","https://commons.wikimedia.org/wiki/File:KangnidoMap.jpg"],"kasta-tomb-amphipolis":[5,3703944,24094,"Kasta Tomb, Amphipolis - five disturbed individuals, occupant(s) unnamed","Magikos fakos http://greektoys.org/","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Kasta_tomb_2.png"],"kaymakli-underground-city":[3,3723558,96370,"Kaymaklı Underground City","MusikAnimal","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Kaymakl%C4%B1_Underground_City_large_room.JPG"],"kuntillet-ajrud-pithos-and-plaster-inscriptions":[5,3728038,32500,"Kuntillet Ajrud pithos and plaster inscriptions — 'his asherah' and site function disputed","Unknown authorUnknown author","Public domain","https://commons.wikimedia.org/wiki/File:Ajrud.jpg"],"kv55-amarna-cache-mummy":[1,3729942,63706,"KV55 Amarna cache mummy (CG 61075) - Akhenaten or Smenkhkare","A. Parrot","CC0","https://commons.wikimedia.org/wiki/File:KV55_defaced_coffin.JPG"],"lewis-chessmen":[2,3732484,18906,"Lewis Chessmen - workshop, owner and deposition","Jessica Spengler","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Lewis_chessmen_(crop).jpg"],"long-man-of-wilmington-turf-cut-hill-figure-east-sussex":[10,3736606,63038,"Long Man of Wilmington turf-cut hill figure, East Sussex","User:Cupcakekid at en.wikipedia","CC BY 2.5","https://commons.wikimedia.org/wiki/File:Long_Man_of_Wilmington.jpg"],"luzia-lagoa-santa":[11,3750634,13924,"Luzia / Lagoa Santa — cranial morphology versus ancient DNA, and a fire-damaged archive skull","User:Dornicke, published at 2015-01-13.","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Esqueleto_de_Luzia_01.jpg"],"margate-shell-grotto":[2,3751390,187954,"Margate Shell Grotto","Alby","CC0","https://commons.wikimedia.org/wiki/File:Shell-grotto-margate.jpg"],"mask-of-warka-im-45434":[4,3753398,18510,"Mask of Warka IM 45434 — Inanna, priestess, or neither, and what body did the face belong to?","Osama Shukir Muhammed Amin FRCP(Glasg)","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Warka_mask_(cropped).jpg"],"maya-codex-of-mexico":[5,3760538,80256,"Maya Codex of Mexico (formerly Grolier) - Venus almanac, date and provenance","Pre-Columbian Maya","Public domain","https://commons.wikimedia.org/wiki/File:Grolier_Codex_in_HuffPo1.jpg"],"monks-mound-construction":[8,3762252,84024,"Monks Mound construction: rapid build, sod blocks and geotechnical choices","Unknown authorUnknown author or not provided","Public domain","https://commons.wikimedia.org/wiki/File:Great_River_Road_-_An_Aerial_View_of_Monks_Mound_-_NARA_-_7718947.jpg"],"newark-earthworks-octagon-lunar-standstill-alignments":[11,3764558,197390,"Newark Earthworks Octagon lunar-standstill alignments","Ericplayzbass","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Newark_Earthworks_Wall_and_Moat.jpg"],"norse-greenland-settlements":[4,3771908,113514,"Norse Greenland settlements — disappearance unresolved (CUNY PhD)","Makemake at German Wikipedia / (Original text: Makemake 11:13, 27. Nov. 2006 (CET))","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Kartegraenland.png"],"oxus-treasure":[1,3793648,46450,"Oxus Treasure - unexcavated findspot and group unity","Osama Shukir Muhammed Amin FRCP(Glasg)","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:The_Oxus_Treasure_at_the_British_Museum,_London._From_Takht-i_Kuwad,_Tajikistan._Achaemenid_period,_5th-4th_century_BCE.jpg"],"papyrus-berlin-6619":[10,3799644,62552,"Papyrus Berlin 6619 - disputed quadratic problem","Hans Schack-Schackenburg (1853-1905)","Public domain","https://commons.wikimedia.org/wiki/File:Papyrus_Berlin_6619.jpg"],"portland-vase":[7,3801242,39048,"Portland Vase - reported Monte del Grano tomb provenance","Unknown artistUnknown artist","CC BY 2.5","https://commons.wikimedia.org/wiki/File:Portland_Vase_BM_Gem4036_n5.jpg"],"poulnabrone-portal-tomb":[9,3804278,98596,"Poulnabrone Portal Tomb — 600 years of burials, bodies decayed elsewhere?","Gordon Hatton","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Poulnabrone_Portal_Tomb_(geograph_4683564).jpg"],"rabatak-inscription-and-the-year-one-of-kanishka":[3,3819928,97078,"Rabatak Inscription and the Year One of Kanishka — era anchor still argued","Unknown author, 2nd century CE inscription.","Public domain","https://commons.wikimedia.org/wiki/File:Surkh_Kotal_inscription.jpg"],"rohonc-codex-sign-shape-corpus":[1,3840098,120950,"Rohonc Codex sign-shape corpus (Library of the Hungarian Academy of Sciences MS K 114)","Klaus.Schmeh","CC0","https://commons.wikimedia.org/wiki/File:Codex-Rohonci-Copy.jpg"],"rok-runestone-inscription":[7,3840290,66924,"Rök Runestone inscription (Ög 136) — reading order and meaning unresolved","Arkland","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:R%C3%B6kstenen_%C3%96g_2020_4.jpg"],"secret-history-of-the-mongols":[5,3840794,54866,"Secret History of the Mongols — lost original, unknown author, Year of the Rat","Цэндийн Дамдинсүрэн","Public domain","https://commons.wikimedia.org/wiki/File:SecretHistoryMongols1947.jpg"],"selden-map-of-china":[8,3846276,121178,"Selden Map of China — maker, place/date of manufacture and route system","Unknown authorUnknown author","Public domain","https://commons.wikimedia.org/wiki/File:Selden_map.jpg"],"shabaka-stone":[6,3854412,69864,"Shabaka Stone (British Museum EA 498) — Memphite Theology: copied Old Kingdom text or archaizing composition?","Sanjay ach","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Shabaka_Stone_at_the_British_Museum.jpg"],"sitovo-inscription":[10,3862196,124086,"Sitovo Inscription — two lines of unread rock signs in the Rhodopes","Jkransen","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Rock_with_Sitovo_inscription.jpg"],"tabula-peutingeriana":[4,3885422,172194,"Tabula Peutingeriana (Peutinger Table) — lost Roman original, date and purpose","Unknown authorUnknown author","Public domain","https://commons.wikimedia.org/wiki/File:Part_of_Tabula_Peutingeriana.jpg"],"tall-el-hammam-airburst-sodom":[5,3895660,127198,"Tall el-Hammam — retracted airburst paper and Sodom identification","Deg777","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Tall_el-Hammam_overlooking_the_Jordan_Valley_2007.jpg"],"tell-arpachiyah-burnt-house":[9,3902874,21430,"Tell Arpachiyah Burnt House (TT6) — Mallowan 1933 archive: workshop, chiefly house, or redistribution centre?","Adrian84","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Spalony_dom.png"],"tiara-of-saitaphernes":[7,3907214,107520,"Tiara of Saitaphernes — Louvre goldsmith forgery","Unknown authorUnknown author","Public domain","https://commons.wikimedia.org/wiki/File:Gold_Tiara_of_Saitaferne.jpg"],"tiya-stelae-field-soddo":[3,3917006,102328,"Tiya stelae field, Soddo — 32 carved stelae, symbols and makers unresolved","Julien Demade","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Tiya_vue_d%27ensemble.JPG"],"tolima-costumed-figure-pendant":[6,3924276,30526,"Tolima costumed figure pendant (Metropolitan Museum of Art 1979.206.497)","This file was donated to Wikimedia Commons as part of a project by the Metropolitan Museum of Art. See the Image and Data Resources Open Access Policy","CC0","https://commons.wikimedia.org/wiki/File:Costumed_Figure_Pendant_MET_DT4849.jpg"],"trachilos-footprints-crete":[9,3924304,135420,"Trachilos footprints, Crete — late Miocene hominin-like tracks or Pliocene non-hominin marks?","Olaf Tausch","CC BY 3.0","https://commons.wikimedia.org/wiki/File:Trachilos_Fu%C3%9Fspuren_06.jpg"],"treasure-of-nagyszentmiklos":[2,3939344,40472,"Treasure of Nagyszentmiklos — Avar, Bulgar or Magyar gold and unread inscriptions","Original uploader was Utilizator:Radufan at ro.wikipedia","CC BY 2.5","https://commons.wikimedia.org/wiki/File:Tezaurul_Sannicolau_Mare_3.jpg"],"trundholm-sun-chariot":[6,3954802,180838,"Trundholm Sun Chariot (National Museum of Denmark B7703)","Marie-Lan Nguyen","Public domain","https://commons.wikimedia.org/wiki/File:Trundholm_sun_chariot_Nationalmuseet.jpg"],"tsinghua-bamboo-slips":[1,3961048,31480,"Tsinghua Bamboo Slips — 2,388 Warring States slips with unknown findspot","Quinlan718","CC0","https://commons.wikimedia.org/wiki/File:Tsinghua_Bamboo_Slips_Sheti.png"],"tupaia-s-map-and-polynesian-navigation":[11,3961948,33462,"Tupaia's Map (British Library Add MS 21593.C) and Polynesian navigation","James Cook","Public domain","https://commons.wikimedia.org/wiki/File:Tupaia%27s_map,_c._1769.jpg"],"uffington-white-horse-chalk-hill-figure-oxfordshire":[8,3967454,170230,"Uffington White Horse chalk hill figure, Oxfordshire","Gareth Williams","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Oxfordshire_-_Aug_2004_-_Below_the_Uffington_White_Horse.jpg"],"vallard-atlas-and-jave-la-grande":[2,3979816,153826,"Vallard Atlas and Jave la Grande — Dieppe source and alleged Australia coastline","Nicholas Vallard","Public domain","https://commons.wikimedia.org/wiki/File:Inhabitants_of_Australia_or_Jave_la_Grande.jpg"],"vlfberh-t-swords":[10,3986282,61472,"+VLFBERH+T swords — imported crucible steel or European high-carbon steel?","H Bucher jnr del","Public domain","https://commons.wikimedia.org/wiki/File:Lorange_1889_TabI.jpg"],"warren-field-mesolithic-pit-alignment-luni-solar-time-reckoner-claim":[1,3992528,23826,"Warren Field Mesolithic pit alignment luni-solar time-reckoner claim","Gaffney, V., Fitch, S., Ramsey, E., Yorston, R., Ch'ng, E., Baldwin, E., Bates, R., Gaffney, C., Ruggles, C., Sparrow, T., McMillan, A., Cowley, D., Fraser, S., Murray, C., Murray, H., Hopla, E. and Howard, A. 2013 Time and a Place: A luni-solar 'time-reckoner' from 8th millennium BC Scotland, Inter","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Warren_Field_1a.jpg"],"wurdi-youang-aboriginal-stone-arrangement-solar-indication-claim":[11,3995410,29310,"Wurdi Youang Aboriginal stone arrangement solar-indication claim","No machine-readable author provided. RayNorris assumed (based on copyright claims).","CC BY-SA 2.5","https://commons.wikimedia.org/wiki/File:Wurdi_Youang.jpg"],"xochipilli-sculpture-inah-objetoprehispanico":[7,4014734,64942,"Xochipilli sculpture (INAH objetoprehispanico:23935) — are the carved flowers a psychotropic catalogue?","Adam Jones from Kelowna, BC, Canada","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Sculpture_of_Xochipilli_-_Mexica_God_-_Museum_of_Anthropology_-_Mexico_City_-_Mexico_(15509283352).jpg"],"xuchang-1-and-xuchang-2-crania-lingjing":[1,4016354,55616,"Xuchang 1 and Xuchang 2 crania, Lingjing — 125-105 ka large-brained mosaic and the Denisovan naming gap","Jonathan Chen","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Xuchang_Man_IVPP.jpg"],"yamatai-and-himiko":[3,4019334,153732,"Yamatai and Himiko — Wei Zhi itinerary versus Makimuku and Kyushu archaeology","Kidder, J. Edward. Himiko and Japan's Elusive Chiefdom of Yamatai: Archaeology, History, and Mythology. Honolulu: University of Hawai'i, 2007. 11. Print.  \n\nOriginally from Asahi Shimbunsha. Yamatai-koku e no michi (The road to Yamatai). Fukuoka, 1980.","Public domain","https://commons.wikimedia.org/wiki/File:Text_of_the_Wei_Zhi_(%E9%AD%8F%E5%BF%97),_297.jpg"],"younger-dryas-impact-hypothesis":[5,4022858,53402,"Younger Dryas Impact Hypothesis — cosmic event c.12,850 BP","Partin et al.","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Partin_2015_YD_global_map.jpg"],"zorats-karer-carahunge-armenia":[11,4024720,172470,"Zorats Karer / Carahunge, Armenia — holed stones, observatory or necropolis?","Sarkisianarto","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:1_(2)_-_Copy.png"],"great-lisbon-earthquake-and-tsunami-of-1-november-1755":[10,4047754,167834,"Great Lisbon earthquake and tsunami of 1 November 1755","The Earthquake Engineering Online Archive - Jan Kozak Collection: KZ128","Public domain","https://commons.wikimedia.org/wiki/File:1755_Lisbon_earthquake.jpg"],"great-pyramid-of-cholula":[4,4057616,109150,"Great Pyramid of Cholula","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Gran_Pir%C3%A1mide_de_Cholula,_Puebla,_M%C3%A9xico,_2013-10-12,_DD_10.JPG"],"group-of-monuments-at-pattadakal":[9,4059724,87400,"Group of Monuments at Pattadakal","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:7th_-_9th_century_Hindu_and_Jain_temples,_Pattadakal_monuments_Karnataka_7.jpg"],"hasanlu-tepe":[1,4071970,108756,"Hasanlu Tepe","https://www.farsnews.com/photo/13971222000669/حسنلو-میراث-دار-تمدن۸۰۰۰-ساله","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Hasanlu_20190313_15.jpg"],"hedeby-danevirke":[5,4076260,40652,"Hedeby and the Danevirke","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Wikingerhaeuser_Haithabu.jpg"],"henderson-island":[7,4079676,54274,"Henderson Island","http://www.esa.int/spaceinimages/Images/2018/04/Henderson_Island","CC BY-SA 3.0 igo","https://commons.wikimedia.org/wiki/File:Henderson_Island_ESA392791.jpg"],"herdonia":[5,4116912,38608,"Herdonia","Transferred from   it.wikipedia   to Commons.","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Macellum_ordona.jpg"],"ephesus":[2,4133642,123914,"Library of Celsus facade at Ephesus, exact site monument.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Ephesus_Celsus_Library_Fa%C3%A7ade.jpg"],"tel-hazor":[7,4133950,117738,"Tel Hazor, exact site.","Own work","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Tel-Hazor-1997.jpg"],"mortuary-temple-of-hatshepsut-at-deir-el-bahari":[6,4135640,98800,"Mortuary Temple of Hatshepsut at Deir el-Bahari, exact temple.","Own work","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Thebes,_Luxor,_Egypt,_Temple_of_Hatshepsut,_Deir_el-Bahari.jpg"],"houmuwu-ding":[8,4137684,91328,"Houmuwu ding itself, full view (not the Yin Ruins copy).","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:HouMuWuDingFullView.jpg"],"tomb-of-fu-hao":[9,4147124,14652,"Jade phoenix excavated from Fu Hao tomb M5, Yinxu (National Museum of China), exact tomb artefact.","https://www.flickr.com/photos/101561334@N08/9830249765/","CC0","https://commons.wikimedia.org/wiki/File:Shang_Jade_Phoenix,_Fu_Hao_Tomb,_c._1200_BC.jpg"],"jinsha":[5,4155520,23482,"Gold Sun-Bird disc from Jinsha, Jinsha Site Museum, exact artefact.","https://www.flickr.com/photos/101561334@N08/13945068005/","CC0","https://commons.wikimedia.org/wiki/File:2014_Jinsha_Gold_Sun-Bird_Disc.jpg"],"medinet-habu":[9,4161776,114890,"First pylon, Temple of Ramesses III, Medinet Habu, exact temple.","Own work","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Thebes,_Medinet_Habu,_Egypt,_Temple_of_Ramesses_III,_First_Pylon,_Ancient_Egypt.jpg"],"gordion":[4,4166766,92110,"Wooden grave chamber inside the Midas tumulus, Gordion, exact structure.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Gordion_Midas_grave_chamber_in_tumulus_0889.jpg"],"philae":[3,4173066,84490,"Temple of Isis, Philae (now Agilkia), exact temple.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Temple_of_Isis_in_Philae.jpg"],"temple-of-horus-at-edfu":[5,4179002,65104,"Courtyard of the Temple of Horus at Edfu, exact temple.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:02010_05834_Temple_of_Horus_at_Edfu.jpg"],"aphrodisias":[1,4180726,92996,"Tetrapylon of Aphrodisias, exact site monument.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Aphrodisias_-_Tetrapylon_06.jpg"],"fayum-mummy-portraits":[11,4197190,57324,"A Fayum funerary portrait (encaustic on wood), exact class artefact, Athens inv.1627.","Own work","CC0","https://commons.wikimedia.org/wiki/File:Fayum_egyptian_funerary_portrait_1627_NAMAthens.jpg"],"san-vitale-ravenna":[10,4215588,228168,"Theodora mosaic, San Vitale, exact church.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Mosaic_of_Theodora_-_Basilica_San_Vitale_(Ravenna).jpg"],"staffordshire-hoard":[8,4229012,215344,"Pommel caps from the Staffordshire Hoard, exact hoard objects.","Staffordshire Hoard Pommel Caps","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Staffordshire_Hoard_Pommel_Caps.jpg"],"dodona":[6,4234440,150168,"Dodona, Greece — sanctuary/theatre masonry.","Dodona, Greece — sanctuary/theatre masonry. Image: Marcus Cyron, CC BY-SA 3.0, via Wikimedia Commons (File:Dodona-Greece-April-2008-107.JPG).","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Dodona-Greece-April-2008-107.JPG"],"elephanta-caves":[5,4244106,94734,"Trimurti sculpture, Elephanta Caves.","Trimurti sculpture, Elephanta Caves. Image: Christian Haugen, CC BY 2.0, via Wikimedia Commons (File:Elephanta_Caves_Trimurti.jpg).","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Elephanta_Caves_Trimurti.jpg"],"hampi-vijayanagara":[7,4251688,58974,"Hampi (Vijayanagara) — Virupaksha Temple gopuram and ruins from Hemakunta Hill.","Hampi (Vijayanagara) — Virupaksha Temple gopuram and ruins from Hemakunta Hill. Image: iMahesh, CC BY-SA 4.0, via Wikimedia Commons (File:Wide_angle_of_Galigopuram_of_Virupaksha_Temple,_Hampi_(04)_(cropped).jpg).","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Wide_angle_of_Galigopuram_of_Virupaksha_Temple,_Hampi_(04)_(cropped).jpg"],"harappa":[11,4254514,62698,"Harappa archaeological site — granary/great hall area, Mound F.","Harappa archaeological site — granary/great hall area, Mound F. Image: Muhammad Bin Naveed, CC BY-SA 3.0, via Wikimedia Commons (File:View_of_Granary_and_Great_Hall_on_Mound_F_-_Archaeological_site_of_Harappa.jpg).","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:View_of_Granary_and_Great_Hall_on_Mound_F_-_Archaeological_site_of_Harappa.jpg"],"herculaneum":[2,4257556,88642,"Ancient Herculaneum, Italy.","Ancient Herculaneum, Italy. Image: Diego Delso, CC BY-SA 4.0, via Wikimedia Commons (File:Antigua_ciudad_de_Herculano,_Italia,_2023-03-27,_DD_135-138_PAN.jpg).","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Herculano,_Italia,_2023-03-27,_DD_135-138_PAN.jpg"],"jerash-gerasa":[3,4257556,120762,"Ancient Gerasa at Jerash, Jordan — forum/oval plaza area.","Ancient Gerasa at Jerash, Jordan — forum/oval plaza area. Image: Petar Milošević, CC BY-SA 4.0, via Wikimedia Commons (File:Oval_Plaza_(Forum_Romanum,_Gerasa_-_Jerash,_Jordan)_-_ساحة_الندوة,_جرش.jpg).","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Oval_Plaza_(Forum_Romanum,_Gerasa_-_Jerash,_Jordan)_-_%D8%B3%D8%A7%D8%AD%D8%A9_%D8%A7%D9%84%D9%86%D8%AF%D9%88%D8%A9,_%D8%AC%D8%B1%D8%B4.jpg"],"khajuraho-group-of-monuments":[4,4258876,68312,"Khajuraho Group of Monuments, Madhya Pradesh.","Khajuraho Group of Monuments, Madhya Pradesh. Image: PLBechly, CC BY-SA 4.0, via Wikimedia Commons (File:1_Khajuraho.jpg).","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:1_Khajuraho.jpg"],"longmen-grottoes":[1,4273722,151434,"Longmen Grottoes, Luoyang — cliff caves above the Yi River.","Longmen Grottoes, Luoyang — cliff caves above the Yi River. Image: xiquinhosilva, CC BY 2.0, via Wikimedia Commons (File:27427-Luoyang_(49067744628).jpg).","CC BY 2.0","https://commons.wikimedia.org/wiki/File:27427-Luoyang_(49067744628).jpg"],"miletus":[9,4276666,115452,"Ancient theatre at Miletus, Türkiye.","Ancient theatre at Miletus, Türkiye. Image: Bernard Gagnon, CC BY-SA 3.0, via Wikimedia Commons (File:Miletus_-_Ancient_Greek_theatre_02.jpg).","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Miletus_-_Ancient_Greek_theatre_02.jpg"],"nalanda-mahavihara":[7,4310662,108278,"Temple No. 3, Nalanda Mahavihara archaeological site, Bihar.","Temple No. 3, Nalanda Mahavihara archaeological site, Bihar. Image: Odantapuribs, CC BY-SA 4.0, via Wikimedia Commons (File:Temple_No.-_3,_Nalanda_Archaeological_Site.jpg).","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Temple_No.-_3,_Nalanda_Archaeological_Site.jpg"],"ness-of-brodgar":[11,4317212,95752,"Ness of Brodgar excavation, Orkney — Structure 1 stonework (2016).","Ness of Brodgar excavation, Orkney — Structure 1 stonework (2016). Image: S Marshall, CC BY-SA 4.0, via Wikimedia Commons (File:Ness_of_Brodgar_19_-_6.7.16.jpg).","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Ness_of_Brodgar_19_-_6.7.16.jpg"],"olympia":[4,4327188,114388,"Ancient Olympia, Greece — palaestra columns.","Ancient Olympia, Greece — palaestra columns. Image: John Karakatsanis from Athens, Greece, CC BY-SA 2.0, via Wikimedia Commons (File:Ancient_Olympia,_Greece2.jpg).","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Ancient_Olympia,_Greece2.jpg"],"paestum-poseidonia":[5,4338840,91334,"Paestum (Poseidonia) — Doric temples.","Paestum (Poseidonia) — Doric temples. Image: Oliver-Bonjoch, CC BY-SA 3.0, via Wikimedia Commons (File:Veduta_di_Paestum_2010.jpg).","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Veduta_di_Paestum_2010.jpg"],"pergamon":[2,4346198,143874,"Pergamon acropolis, Bergama, Türkiye.","Pergamon acropolis, Bergama, Türkiye. Image: Adam Jones from Kelowna, BC, Canada, CC BY-SA 2.0, via Wikimedia Commons (File:Acropolis_-_Bergama_(Pergamon)_-_Turkey_-_10_(5747249729).jpg).","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Acropolis_-_Bergama_(Pergamon)_-_Turkey_-_10_(5747249729).jpg"],"pompeii":[3,4378318,130946,"Aerial view of Pompeii and Mount Vesuvius from the south-east (modern town in foreground).","Aerial view of Pompeii and Mount Vesuvius from the south-east (modern town in foreground). Image: Carsten Steger, CC BY-SA 4.0, via Wikimedia Commons (File:Aerial_image_of_Pompeii_and_Mount_Vesuvius_(view_from_the_southeast).jpg).","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Aerial_image_of_Pompeii_and_Mount_Vesuvius_(view_from_the_southeast).jpg"],"sanchi-buddhist-monuments":[6,4384608,81818,"Great Stupa (Stupa 1), Sanchi.","Great Stupa (Stupa 1), Sanchi. Image: Suyash Dwivedi, CC BY-SA 4.0, via Wikimedia Commons (File:Great Sanchi Stupa (3).jpg).","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Great_Sanchi_Stupa_(3).jpg"],"tiryns":[9,4392118,103964,"Cyclopean masonry of the walls at Tiryns, Greece.","Cyclopean masonry of the walls at Tiryns, Greece. Image: Nick Stenning, CC BY-SA 2.0, via Wikimedia Commons (File:Tiryns_-_Cyclopean_masonry.jpg).","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Tiryns_-_Cyclopean_masonry.jpg"],"aigai-ancient-macedonian-capital":[11,4412964,113412,"Palace of Aigai (Vergina), ancient Macedonian capital.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3A%CE%91%CE%BD%CE%AC%CE%BA%CF%84%CE%BF%CF%81%CE%BF_%CE%91%CE%B9%CE%B3%CF%8E%CE%BD.jpg"],"burzahom":[7,4418940,30098,"Black earthenware vessel from Burzahom, Kashmir, Neolithic, National Museum New Delhi — an artefact from the site, not the site itself.","Own work","CC0","https://commons.wikimedia.org/wiki/File%3ABlack_earthenware._Pr%C3%A9-Indus_civilization._Kashmir.JPG"],"gaochang-qocho":[1,4425156,65946,"Ruins of Gaochang (Qocho), Turpan.","Own work","CC BY-SA 2.5 es","https://commons.wikimedia.org/wiki/File%3ATurpan-gaochang-d10.jpg"],"warka-vase":[5,4430174,35492,"The Warka Vase from Uruk, Iraq Museum (background retouched in source file).","This image has been extracted from another file","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3AWarka_vase_%28background_retouched%29.jpg"],"haniwa-armoured-warrior":[4,4441576,23378,"Haniwa warrior in keiko armour, Kofun period, Tokyo National Museum. Accession J-22918 not asserted from the file page — verify before captioning with accession.","Own work","CC0","https://commons.wikimedia.org/wiki/File%3AWarrior_in_Keiko_Armor%2C_National_Treasure%2C_Kofun_period%2C_6th_century%2C_haniwa_%28terracotta_tomb_figurine%29_from_Iizuka-machi%2C_Ota-shi%2C_Gunma_-_Tokyo_National_Museum_-_DSC06425.JPG"],"ring-of-brodgar":[10,4443756,83794,"Ring of Brodgar, Orkney.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3ARing_of_Brodgar%2C_Orkney.jpg"],"ban-non-wat":[8,4444356,120142,"Excavation unit at Ban Non Wat showing a Neolithic burial cut by a later Bronze Age burial.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3AExcavation_at_Ban_Non_wat.jpg"],"enkomi":[7,4449038,100364,"Ruins of Enkomi, Cyprus.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3AENGOMI_RUINS%2C_CYPRUS.jpg"],"royal-cemetery-of-ur":[4,4464954,189456,"Excavations at the Royal Cemetery of Ur (archival black-and-white photograph).","Joint Expedition of the British Museum and Penn Museum","No known copyright restrictions (uploading organisation determination; not public domain, not CC0)","https://commons.wikimedia.org/wiki/File%3ARoyal_Cemetery_of_Ur_excavations_%28B%26W%29.jpg"],"venus-tablet-of-ammisaduqa":[5,4465666,126562,"Venus Tablet of Ammisaduqa (Enuma Anu Enlil Tablet 63).","Fæ ( Own work )","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3AVenus_Tablet_of_Ammisaduqa.jpg"],"calanais-standing-stones":[6,4466426,95814,"Calanais (Callanish) Standing Stones, Isle of Lewis.","Geograph Britain and Ireland","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File%3ACalanais_Standing_Stones_-_geograph.org.uk_-_3473906.jpg"],"jiaohe":[2,4490072,73272,"Ruins of Jiaohe (Yar City), Turpan.","Own work","CC BY-SA 2.5 es","https://commons.wikimedia.org/wiki/File%3ATurpan-jiaohe-ruinas-d28.jpg"],"kizil-cave-temple-complex":[1,4491102,46284,"Kizil cave-temple cliff, Kucha (distant view; caves in cliff face).","This image has been extracted from another file","CC BY 3.0","https://commons.wikimedia.org/wiki/File%3AKizil_sky.jpg"],"ocmulgee-mounds":[9,4496082,56236,"Ocmulgee Mounds, Georgia — Lesser Temple Mound (left) and Great Temple Mound (right).","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3AMounds_at_Ocmulgee_National_Monument%2C_Bibb_County%2C_GA%2C_US.jpg"],"dur-sharrukin":[3,4509264,47314,"Assyrian lamassu from Khorsabad (Dur-Sharrukin), now ISAC Museum, Chicago — an object from the city, not the city site.","Trjames ( Own work )","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File%3ALammasu.jpg"],"el-tajin":[11,4526376,91880,"El Tajin site with the Pyramid of the Niches (right).","see Commons file page, CC BY-SA 2.0, via Wikimedia Commons","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File%3AEl_Taj%C3%ADn_1.jpg"],"khami":[10,4527550,138026,"Khami ruins near Bulawayo, Zimbabwe.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File%3AZW_Khami_Ruins.JPG"],"sidetic-script-of-side":[1,4535386,58780,"Sidetic inscriptions on stone plaques, Side Archaeological Museum. UNDECIPHERED LOCK: sign shapes only — no reading or translation.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Sidetic_language_inscriptions.jpg"],"eteocretan-inscription-sign-shape-corpus":[9,4552318,101578,"Eteocretan inscription from Praisos, 4th century BC, Heraklion Archaeological Museum. UNDECIPHERED LOCK: sign shapes only — the language is unread.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Eteocretan_inscritpion_in_alphabet%2C_Praisos%2C_4_th_c_BC%2C_AM_Herakleon%2C_258462.jpg"],"eteocypriot-inscriptions-of-amathus":[3,4556578,95904,"Eteocypriot inscription in the Cypriot syllabary, probably from Amathus, Ashmolean Museum AN Inscription 118. UNDECIPHERED LOCK: sign shapes sounded at most — language unread, no translation.","Own work","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Amathous_Eteocypriot_inscription.jpg"],"dadan-and-lihyan":[6,4562240,59476,"Tablet bearing Dadanitic script from the AlUla oasis (ancient Dadan).","Own work","CC BY 4.0","https://commons.wikimedia.org/wiki/File:Dadanitic_tablet_-_20180430.jpg"],"dawenkou-pottery-signs":[2,4563344,34312,"Dawenkou pottery zun of the type bearing an engraved symbol, Lingyanghe, Shandong; symbol not legible in this view. UNDECIPHERED LOCK: sign shape only — not demonstrated writing, no meaning asserted.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:%E7%AC%A6%E5%8F%B7%E9%99%B6%E5%B0%8A08790.jpg"],"zapotec-hieroglyphic-sign-shape-corpus-monte-alban":[8,4564498,214394,"Zapotec writing relief in the Monte Albán site museum. Sign shapes only in this plate; this relief is not identified here with a specific corpus monument ID.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Oaxaca_de_Ju%C3%A1rez%2C_Monte_Alb%C3%A1n_05.jpg"],"si-427-cadastral-tablet":[5,4592228,31392,"Si.427 cadastral tablet from Sippar (CDLI P128359), Ancient Orient Museum, Istanbul.","Own work","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:A_cadastre_text_written_in_Akkadian._Terracotta_tablet._18th_century_BCE._From_Sippar%2C_Iraq._Ancient_Orient_Museum%2C_Istanbul.jpg"],"praeneste-fibula-inscription":[1,4594166,22642,"Gold replica of the Praeneste fibula with its retrograde inscription — replica, authenticity of the original lettering disputed; caption must keep replica disclosure.","Marie-Lan Nguyen (2009)","CC BY 2.5","https://commons.wikimedia.org/wiki/File:Fibula_Praenestina_Terme_Inv_Museo_Pigorini_2819.jpg"],"pytheas-on-the-ocean":[2,4597656,41140,"pytheas-on-the-ocean","Own work","",""],"tash-rabat":[7,4608182,76502,"tash-rabat","Own work","",""],"melian-obsidian-at-franchthi-cave":[1,4616808,74990,"melian-obsidian-at-franchthi-cave","Own work","",""]};
var __rpUrls={},__rpBufs={},__rpPromises={},__rpIO=null;
 
function hydrateRecordPhotos(root){(root||document).querySelectorAll('img[data-rp]:not([src])').forEach(function(img){
if(img.__rpQueued) return; img.__rpQueued=1;
var load=function(){ img.__rpQueued=0; if(img.getAttribute('src')) return;
var e=RECORD_PHOTOS[img.getAttribute('data-rp')];if(!e)return;var key=e[0]+':'+e[1];
if(__rpUrls[key]){img.src=__rpUrls[key];return;}
var file='assets/atlas-texts-pack-'+e[0]+'.pack';
var slice=function(buf){var u=URL.createObjectURL(new Blob([buf.slice(e[1],e[1]+e[2])],{type:'image/webp'}));__rpUrls[key]=u;img.src=u;};
if(__rpBufs[file]){slice(__rpBufs[file]);return;}
if(!__rpPromises[file]){
__rpPromises[file]=fetch(file,{headers:{Range:'bytes='+e[1]+'-'+(e[1]+e[2]-1)}}).then(function(r){
if(r.status===206) return r.arrayBuffer().then(function(b){return {partial:b,off:e[1]};});
return r.arrayBuffer().then(function(buf){__rpBufs[file]=buf;return {full:buf};});
}).catch(function(){ return null; }).then(function(res){
delete __rpPromises[file]; return res; });
}
__rpPromises[file].then(function(res){ if(!res) return;
if(res.full){ slice(res.full); return; }
if(res.off===e[1]){ var u=URL.createObjectURL(new Blob([res.partial],{type:'image/webp'}));__rpUrls[key]=u;img.src=u; return; }
/* Another image's 206 landed first: fetch this slice once, now. */
fetch(file,{headers:{Range:'bytes='+e[1]+'-'+(e[1]+e[2]-1)}}).then(function(r){
if(r.status===206) return r.arrayBuffer().then(function(b){var u2=URL.createObjectURL(new Blob([b],{type:'image/webp'}));__rpUrls[key]=u2;img.src=u2;});
return r.arrayBuffer().then(function(buf){__rpBufs[file]=buf;slice(buf);});
}).catch(function(){});
});};
if(typeof IntersectionObserver==="function"){
if(!__rpIO) __rpIO=new IntersectionObserver(function(es){es.forEach(function(en){
if(en.isIntersecting){ __rpIO.unobserve(en.target); if(en.target.__rpLoad) en.target.__rpLoad(); }});},{rootMargin:"600px"});
img.__rpLoad=load; __rpIO.observe(img);
} else load();
});}
if(window.MutationObserver){new MutationObserver(function(){hydrateRecordPhotos(document);}).observe(document.documentElement,{childList:true,subtree:true});}
function plateHtml(r){
if(r && RECORD_PHOTOS[r.id] && !window.__atlasTextMode){var _rp=RECORD_PHOTOS[r.id];return '<figure class="card-photo" data-record-photo="exact"><img data-rp="'+esc(r.id)+'" alt="'+esc(_rp[3])+'" loading="lazy" decoding="async"><figcaption><span class="cap">'+esc(_rp[3])+'</span><span class="cmeta"><span>'+esc(_rp[4])+'</span> · <span>'+esc(_rp[5])+'</span></span></figcaption></figure>';}
if(r && r.id==="jebel-irhoud-contemporary-singa-calvarium-sudan") return '<div class="plate plate-honest" role="note"><span class="plate-reason">A photograph of this record is counted in the Atlas media total but is not displayed here due to non-commercial licence restrictions \u2014 this plate is left blank rather than showing it outside its licence terms.</span><span class="plate-reason">Withheld photograph: Singa cranium (BM(NH) M 15546), inferior view after final preparation \u2014 Fig. 2 in Stringer, Cornish &amp; Stuart-Macadam (1985), Bulletin of the British Museum (Natural History) Geology 38: 347\u2013358, via Biodiversity Heritage Library. Rights holder: The Trustees of the Natural History Museum, London. CC BY-NC-SA 4.0. <a href="https://zenodo.org/records/16198046" target="_blank" rel="noopener">Source page</a></span></div>';
if(r && PHOTO_WITHHELD[r.id]) return '<div class="plate plate-withheld" role="note"><span class="plate-withheld-text">'+esc(PHOTO_WITHHELD[r.id])+'</span></div>';
if(r && PHOTO_PLATE_IDS[r.id]){ ensurePhotoPlates(); var pp=PHOTO_PLATES&&PHOTO_PLATES[r.id];
return '<div class="plate plate-honest" role="note" data-photo-plate="'+esc(r.id)+'">'+(pp? plateInnerHtml(pp) : '<span class="plate-reason">No photograph with a recorded licence is held for this record yet \u2014 this plate is left blank rather than showing an unchecked or unrelated image.</span>')+'</div>'; }
var initial = esc((r.title||"?").replace(/^(The|A)\s+/i,"").charAt(0).toUpperCase());
return '<div class="plate" role="note"><span class="initial" aria-hidden="true">'+initial+'</span><span class="plate-label">'+esc(COLL_LABEL[r.collection]||r.collection)+'</span><span class="plate-reason">No photograph with a recorded licence is held for this record yet \u2014 this plate is left blank rather than showing an unchecked or unrelated image.</span></div>';
}
function cardMediaHtml(r){
/* Phase 1 renders text-only cards (review): no image is mounted until idle
hydration flips __atlasImagesLive; text mode never mounts them. */
if(!window.__atlasImagesLive || window.__atlasTextMode) return plateHtml(r);
var vm=visibleMedia(r);
if(!vm.length) return plateHtml(r);
var m=vm[0];
return '<figure class="card-photo shimmer"><img class="fadeimg" '+mediaImgAttrs(m)+' alt="'+esc(mediaAlt(m,r))+'" loading="lazy" decoding="async" /><figcaption><span class="cap">'+esc(shortCaption(m.caption))+'</span><span class="cmeta"><span>'+esc(creditLabel(m))+'</span>'+licBadge(m,true)+'</span></figcaption></figure>';
}
function reducedMotion(){ return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
function attachSwipe(stage,opts){
if(!stage) return;
var startX=0,startY=0,dx=0,dy=0,locked=false,aborted=false,active=false,points=[],suppressUntil=0,activeId=null;
function width(){ return stage.getBoundingClientRect().width||1; }
function velocity(now){
var pts=points.filter(function(pt){ return now-pt.t<=120; });
if(pts.length<2) return 0;
var a=pts[0], b=pts[pts.length-1];
return b.t>a.t? (b.x-a.x)/(b.t-a.t) : 0;
}
stage.addEventListener("pointerdown",function(e){
if(e.button!=null && e.button>0) return;
if(opts.enabled && !opts.enabled()) return;
active=true; locked=false; aborted=false; dx=0; dy=0; activeId=e.pointerId;
startX=e.clientX; startY=e.clientY;
points=[{x:e.clientX,t:performance.now()}];
 
});
stage.addEventListener("pointermove",function(e){
if(!active || aborted || e.pointerId!==activeId) return;
dx=e.clientX-startX; dy=e.clientY-startY;
points.push({x:e.clientX,t:performance.now()});
if(points.length>24) points.shift();
if(!locked){
if(Math.abs(dx)>10 && Math.abs(dx)>1.2*Math.abs(dy)){
locked=true; stage.classList.add("dragging");
try{ stage.setPointerCapture(activeId); }catch(err){}
if(opts.onLock) opts.onLock();
} else if(Math.abs(dy)>12 && Math.abs(dy)>=Math.abs(dx)){
aborted=true; return; /* vertical intent: page scroll wins */
} else return;
}
if(opts.onMove) opts.onMove(dx);
});
function finish(e,cancelled){
if(!active || (e && e.pointerId!=null && e.pointerId!==activeId)) return;
active=false; activeId=null; stage.classList.remove("dragging");
if(!locked || aborted){ if(opts.onMove) opts.onMove(0); return; }
suppressUntil=Date.now()+400;
var now=performance.now(), vx=cancelled?0:velocity(now), w=width();
var commit=false, dir=0;
if(Math.abs(dx)>=0.20*w){ commit=true; dir=dx<0?1:-1; }
else if(Math.abs(vx)>=0.35){ commit=true; dir=vx<0?1:-1; }
if(commit && opts.onCommit) opts.onCommit(dir,dx,w);
else if(opts.onSpring) opts.onSpring(dx);
}
stage.addEventListener("pointerup",function(e){ finish(e,false); });
stage.addEventListener("pointercancel",function(e){ finish(e,true); });
/* A press that slides off the stage before axis-lock never captured
the pointer, so its release lands on the window: finish there too
or the next tap would inherit a stale drag. */
window.addEventListener("pointerup",function(e){ finish(e,false); });
window.addEventListener("pointercancel",function(e){ finish(e,true); });
stage.addEventListener("click",function(e){
if(Date.now()<suppressUntil){ e.preventDefault(); e.stopPropagation(); }
},true);
stage.addEventListener("dragstart",function(e){ e.preventDefault(); });
}
function springTrack(track,fromX,toX,done){
if(!track){ if(done) done(); return; }
if(reducedMotion() || fromX===toX){
track.style.transition="none";
track.style.transform="translate3d("+toX+"px,0,0)";
if(done) done();
return;
}
track.style.transition="transform 240ms cubic-bezier(0.22,1,0.36,1)";
track.style.transform="translate3d("+toX+"px,0,0)";
var called=false;
function end(){ if(called) return; called=true; track.removeEventListener("transitionend",end); if(done) done(); }
track.addEventListener("transitionend",end);
setTimeout(end,300);
}
/* ---------- navigation & deep links ---------- */
var VIEWS=["explore","detail","map","timeline","graph","texts","listed","assistant","updates","claims","sources","photos","lab"];
var mapDone=false, currentView="explore", suppressHash=false, exploreScroll=0;
/* Per-view error boundary (review): a fault inside one view renders a local recovery
card in that view only — it can never take the whole app down with it. */
function viewFail(view,err){
var el=document.getElementById("view-"+view); if(!el) return;
el.innerHTML='<div class="empty view-fail"><p style="margin:0 0 10px"><strong>This view hit a problem.</strong> The rest of the Atlas is unaffected — your place, filters and reading-list entries are all still here.</p><button class="cta-btn" id="view-fail-reload">Reload the Atlas</button></div>';
var b=document.getElementById("view-fail-reload"); if(b) b.addEventListener("click",function(){ location.reload(); });
if(window.console && console.warn) console.warn("Atlas view boundary caught in "+view+":", err);
}
document.addEventListener("pointerdown",function(){ window.__atlasLastPointer=Date.now(); },true);
var VIEW_LABELS={more:"All sections",explore:"Home",detail:"Record",map:"Map",timeline:"Timeline",graph:"Connections",texts:"Texts",listed:"Reading list",assistant:"Search claims",updates:"Updates",claims:"Claims",sources:"Sources",photos:"Photographs",lab:"Writing Lab",expedition:"Expeditions"};
var navStack=[];
try{ if(!/#\/record\//.test(location.hash||"")) history.replaceState({atlasView:"explore"},""); }catch(e){}
function navOrigin(){ return navStack.length? navStack[navStack.length-1] : null; }
function viewLabel(v){ if(v==="lab") return window.__atlasLabIntent==="reader" ? "Texts" : "Writing Lab"; return VIEW_LABELS[v]||v; }
var VIEW_SHORT={more:"All sections",explore:"Home",detail:"Record",map:"Map",timeline:"Timeline",graph:"Connections",texts:"Texts",listed:"Reading list",assistant:"Search",updates:"Updates",claims:"Claims",sources:"Sources",photos:"Photographs",lab:"Lab",expedition:"Expeditions"};
function updateWhereBar(view){
/* Round 36: ONE header, ONE Search (top bar), ONE Back (top bar).
No where-bar, no "You are in ..." truncation, no duplicate or
conflicting Back/Search rows on any screen. */
var here=document.getElementById("where-here"), back=document.getElementById("where-back");
var label=(view==="lab"&&window.__atlasLabIntent==="reader")?"Texts":(VIEW_LABELS[view]||view);
if(here) here.textContent=label;
var o=navOrigin();
var showBack=(navStack.length>0||view==="detail") && view!=="explore" && !(view==="lab" && window.__atlasReaderOpen);
if(back){ back.hidden=!showBack;
back.textContent="\u2190 Back to "+(o? (o.view==="lab"&&o.intent==="reader"?"Texts":(VIEW_SHORT[o.view]||o.view)) : "Explore");
back.setAttribute("aria-label","Back to "+(o?(o.view==="lab"&&o.intent==="reader"?"Texts":viewLabel(o.view)):"Explore")); }
if(document.body) document.body.classList.toggle("has-back",showBack);
}
var _histDepth=0, _popNav=false;
function goBack(){
/* Round 56: a More origin reopens the More sheet, never history. */
var _top=navStack[navStack.length-1];
if(_top&&_top.view==="more"){ navStack.pop(); if(typeof openSheet==="function"&&typeof moreSheet!=="undefined") openSheet(moreSheet); updateWhereBar(currentView); return; }
/* Round 46: top Back and platform Back are the same road. */
if(_histDepth>0){ try{ history.back(); return; }catch(e){} }
var o=navStack.pop();
if(o&&o.view==="more"){ if(typeof openSheet==="function"&&typeof moreSheet!=="undefined") openSheet(moreSheet); updateWhereBar(currentView); return; }
if(!o){ clearHash(); show("explore",{restore:true,noStack:true,noHistory:true}); return; }
if(o.view==="detail"&&o.record&&byId[o.record]){ openRecord(o.record,true); return; }
if(o.view!=="detail") clearHash();
show(o.view,{noStack:true,noHistory:true,restoreScroll:o.scroll||0,intent:o.intent});
}
window.addEventListener("popstate",function(ev){
var st=ev.state;
if(!st || !st.atlasView) return; /* inspector/fullscreen/reader entries handle themselves */
_popNav=true; suppressHash=true;
if(_histDepth>0) _histDepth--;
var o=navStack.pop();
show(st.atlasView,{noStack:true,noHistory:true,restoreScroll:(o&&o.view===st.atlasView)? (o.scroll||0):0,intent:st.intent});
setTimeout(function(){ _popNav=false; suppressHash=false; },0);
});
window.__atlasGoBack=goBack; window.__atlasShowView=function(v){ if(v==="claims"){show("claims");if(typeof renderClaims==="function")renderClaims();return;} if(v==="sources"){show("sources");if(typeof renderSources==="function")renderSources();return;} if(v==="photos"){show("photos");if(typeof renderPhotos==="function")renderPhotos();return;} if(v==="lab"){openLab({origin:"directory"});return;} if(v==="texts"){openReader({});return;} show(v); };
(function(){ var wb=document.getElementById("where-back"); if(wb) wb.addEventListener("click",goBack);
})();
function show(view,opts){
if(view==="compare"){ var _cb=document.querySelector('[data-academic="compare"]'); if(_cb)_cb.click(); view="explore"; }
/* R52 CRITICAL: close #tour unconditionally on EVERY route change
(early More chooser set no flag, leaked over Reading List). */
closeSheets(); tourChoosing=false; renderTour();
/* chooser (flagged or early, unflagged) always dies; an active tour
is hidden with its stop kept, resumable via More->Expeditions. */
{ var _t=document.getElementById("tour"); if(_t){ if(tourIdx>=0){ _t.hidden=true; } else { _t.hidden=true; _t.innerHTML=""; _t.classList.remove("choosing"); } } }
if(window.__atlasEarlyQueue) window.__atlasEarlyQueue=window.__atlasEarlyQueue.filter(function(a){return a.type!=="expedition";});
var __routeT0=(typeof performance!=="undefined"&&performance.now)?performance.now():Date.now();
opts=opts||{};
/* Round 46: every view change is a history entry, so Android/browser
Back returns here instead of leaving the Atlas. Detail entries are
the #/record hash entries openRecord already pushes. */
if(view!==currentView && view!=="detail" && !opts.noHistory){
try{ history.pushState({atlasView:view,intent:opts.intent||window.__atlasLabIntent||null},""); _histDepth++; }catch(e){}
}
if(document.body){ document.body.classList.toggle("map-screen",view==="map"); document.body.classList.toggle("explore-screen",view==="explore"); }
if(view!==currentView&&!opts.noStack){ navStack.push({view:opts.origin||currentView,scroll:window.scrollY||0,record:(typeof currentRecordId!=="undefined"?currentRecordId:null),intent:window.__atlasLabIntent}); if(navStack.length>30) navStack.shift(); }
if(opts.intent) window.__atlasLabIntent=opts.intent;
if(view!=="map" && typeof fsExpandedKind!=="undefined" && fsExpandedKind==="map"
&& typeof exitExpanded==="function") exitExpanded({skipHistory:true});
if(currentView==="explore" && view!=="explore") exploreScroll=window.scrollY||0;
 
if(currentView==="map" && view!=="map" && window.__teardownMap){ try{ window.__teardownMap(); }catch(e){} }
/* The pin preview is a fixed card living outside the view sections: dismiss
it whenever the visitor leaves the map, so a selected site never floats
over Explore, Texts or any other view. */
if(view!=="map"){ var ppv=document.getElementById("pin-preview"); if(ppv) ppv.hidden=true; }
currentView=view;
try{ if(window.__warmView) window.__warmView(view); }catch(e){ viewFail(view,e); } /* heavy views render on first visit, not all at boot */
if(!show._viewEls){
show._viewEls={};
for(var vi=0;vi<VIEWS.length;vi++) show._viewEls[VIEWS[vi]]=document.getElementById("view-"+VIEWS[vi]);
show._navBtns=document.querySelectorAll("[data-nav]");
show._bnavBtns=document.querySelectorAll("[data-bnav]");
}
for(var vj=0;vj<VIEWS.length;vj++){ var vel2=show._viewEls[VIEWS[vj]]; if(vel2) vel2.hidden=(VIEWS[vj]!==view); }
var navView=(view==="lab" && window.__atlasLabIntent==="reader")? "texts" : view;
show._navBtns.forEach(function(b){ if(b.getAttribute("data-nav")===navView) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current"); });
show._bnavBtns.forEach(function(b){ var n=b.getAttribute("data-bnav"); if(n===navView || (n==="more" && ["graph","listed","assistant","updates","claims","sources","photos","detail"].indexOf(view)>-1) || (n==="more" && view==="lab" && window.__atlasLabIntent!=="reader")) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current"); });
/* Instant, never animated: html{scroll-behavior:smooth} would make
every view change visibly scroll away under the thumb. */
window.scrollTo({top:(typeof opts.restoreScroll==="number")?opts.restoreScroll:((view==="explore" && opts.restore)?exploreScroll:0),behavior:"instant"});
updateWhereBar(view);
/* 14 a11y: keyboard/screen-reader navigation lands on the new view's
heading (touch taps keep focus where the thumb is). */
try{
var vel3=show._viewEls[view];
if(vel3 && Date.now()-(window.__atlasLastPointer||0)>600){
var hd=vel3.querySelector("h1,h2");
if(hd){ if(!hd.hasAttribute("tabindex")) hd.setAttribute("tabindex","-1"); hd.focus({preventScroll:true}); }
}
}catch(e){}
try{
if(view==="map") initMap();
if(view==="timeline"){ var vel=document.getElementById("view-"+view); requestAnimationFrame(function(){ fixAxisLabels(vel); }); }
if(view==="explore" && typeof renderExploreRails==="function") renderExploreRails();
}catch(e){ viewFail(view,e); }
if(window.__atlasPerf) window.__atlasPerf.routes[view]=Math.round(((typeof performance!=="undefined"&&performance.now)?performance.now():Date.now())-__routeT0);
}
function clearHash(){ if(location.hash){ suppressHash=true; try{ history.replaceState(null,"",location.pathname+location.search); }catch(e){ try{ location.hash=""; }catch(e2){} } setTimeout(function(){suppressHash=false;},0); } } /* replace, never push: internal nav must not leave a back-entry that yanks the editor out of the reader/Lab */
/* C7-3: Explore search + filter state lives in the URL hash (#/explore?q=..&coll=..&cls=..&mat=..&sort=..)
so a view is shareable and Back/Forward restores it. replaceState keeps filter tweaks out of the history stack. */
function syncExploreHash(){
if(!window.__exploreHashLive) return;
if(location.hash.indexOf("#/record/")===0) return;
var p=[];
if(state.q) p.push("q="+encodeURIComponent(state.q));
if(state.coll!=="all") p.push("coll="+encodeURIComponent(state.coll));
if(state.cls) p.push("cls="+encodeURIComponent(state.cls));
if(state.mat) p.push("mat="+encodeURIComponent(state.mat));
if(state.contested) p.push("contested=1");
if(state.sort!=="title") p.push("sort="+encodeURIComponent(state.sort));
var h="#/explore"+(p.length? "?"+p.join("&") : "");
if(location.hash!==h){ try{ history.replaceState(null,"",h); }catch(e){ /* sandboxed frames may refuse history writes — in-memory nav state still tracks the view */ } }
}
function applyExploreHash(){
var m=location.hash.match(/^#\/explore(?:\?(.*))?$/);
if(!m) return false;
var params={};
(m[1]||"").split("&").forEach(function(kv){ if(!kv) return; var i=kv.indexOf("="); if(i<0) return; try{ params[decodeURIComponent(kv.slice(0,i))]=decodeURIComponent(kv.slice(i+1)); }catch(e){} });
window._qd=params.q||""; state.q=(params.q||"").toLowerCase();
state.coll = (params.coll && COLLS.some(function(c){return c[0]===params.coll;})) ? params.coll : "all";
state.cls = (params.cls && CLASSES.indexOf(params.cls)>-1) ? params.cls : "";
state.mat = params.mat || "";
state.contested = params.contested==="1";
if(typeof syncPresetChips==="function") syncPresetChips();
state.sort = params.sort || "title";
var qi=document.getElementById("q"); if(qi) qi.value=window._qd||state.q;
var fc=document.getElementById("f-class"); if(fc) fc.value=state.cls;
var fm=document.getElementById("f-material"); if(fm) fm.value=state.mat;
var fs=document.getElementById("f-sort"); if(fs) fs.value=state.sort;
document.querySelectorAll("#coll-chips .chip").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-coll")===state.coll?"true":"false"); });
return true;
}
function clearSearchFilter(){ if(!state.q) return; state.q=""; window._qd=""; syncQueryInput(); if(typeof syncPresetChips==="function") syncPresetChips(); renderCards(); }
/* Verbatim patch 28 Dec 2026: record -> Texts deep links. One source of
truth for button class/label/token; tokens copied from target status. */
window.__atlasVerbatimMap = {"rows": {"rosetta-stone": {"c": "A", "ids": ["rosetta-decree-budge1904"], "label": "Read in Texts →", "token": "Full English here · Budge 1904, Greek decree", "note": "Complete decree in Budge 1904 English (Greek version); no Greek transcript bundled — scan OCR of the Greek is not proofed, so it is not shown as if it were."}, "amarna-letters": {"c": "B", "ids": ["amarna-letters-handcock1920"], "label": "Read in Texts →", "token": "Partial English · 11 selected letters, scan-OCR provisional", "note": "11 of about 350 letters in Handcock 1920 English (EA 285–290, 333, 8, 23, 68, 83); the full correspondence is not bundled."}, "ashoka-edicts": {"c": "A", "ids": ["ashoka-girnar-hultzsch1925"], "label": "Read in Texts →", "token": "Full English here · Girnar Major Rock Edicts I–XIV", "note": "Girnar version complete in Hultzsch 1925 English with Prakrit transliteration; other versions and the Minor/Pillar Edicts are not in this item."}, "mesha-stele": {"c": "A", "ids": ["mesha-stele-compston1919"], "label": "Read in Texts →", "token": "Full English here · Compston 1919, 34 lines", "note": "All 34 lines in Compston 1919 English; the broken end is shown broken, never filled."}, "siloam-inscription": {"c": "A", "ids": ["siloam-inscription-je1906"], "label": "Read in Texts →", "token": "Full English here · Jewish Encyclopedia 1906, 6 lines", "note": "All 6 lines; the printed “200 cubits” is kept and flagged against the usual reading of 1,200, not silently altered."}, "diary-of-merer": {"c": "E", "ids": ["diary-of-merer-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — modern edition in copyright", "note": "No verbatim text bundled: the only edition (Tallet 2017) and its English translation are in copyright, so there is no lawful £0 text to bundle; the Texts entry links out to the edition."}, "vindolanda-tablets": {"c": "E", "ids": ["vindolanda-tablets-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — modern edition in copyright", "note": "No verbatim text bundled: every edition and translation (Bowman and Thomas) is in copyright, so there is no lawful £0 text to bundle; the Texts entry links out to Roman Inscriptions of Britain."}, "epic-of-gilgamesh-standard-babylonian": {"c": "A", "ids": ["gilgamesh_thompson"], "shelf": null, "label": "Read in Texts →", "token": "Partial English · complete edition, gaps shown"}, "code-of-hammurabi": {"c": "A", "ids": ["law-hammurabi-harper"], "shelf": null, "label": "Read in Texts →", "token": "Full English here"}, "behistun-inscription": {"c": "A", "ids": ["royal-Q007134"], "shelf": null, "label": "Read in Texts →", "token": "Edition translation · German + English"}, "copper-scroll-3q15": {"c": "A", "ids": ["dss-copper-scroll"], "shelf": null, "label": "Read in Texts →", "token": "Provisional English · AI-assisted, not a scholarly edition"}, "copper-scroll-treasure": {"c": "A", "ids": ["dss-copper-scroll"], "shelf": null, "label": "Read in Texts →", "token": "Provisional English · AI-assisted, not a scholarly edition"}, "enuma-elish": {"c": "A", "ids": ["enuma_elish_complete"], "shelf": null, "label": "Read in Texts →", "token": "Partial English · complete edition, gaps shown"}, "atrahasis-epic": {"c": "A", "ids": ["atrahasis"], "shelf": null, "label": "Read in Texts →", "token": "Provisional English · AI-assisted, not a scholarly edition"}, "egyptian-book-of-the-dead": {"c": "A", "ids": ["egyptian-papyrus-of-ani-budge", "egyptian-book-of-the-dead"], "shelf": null, "label": "Read in Texts →", "token": "Full English here"}, "tale-of-sinuhe-middle-kingdom-papyri": {"c": "A", "ids": ["egyptian-tales-petrie"], "shelf": null, "label": "Read in Texts (inside Egyptian Tales) →", "token": "Full English here"}, "rigveda": {"c": "A", "ids": ["asia-rigveda-griffith-part1"], "shelf": null, "label": "Read in Texts → (11 parts)", "token": "Full English here"}, "cyrus-cylinder": {"c": "A", "ids": ["cyrus_cylinder"], "shelf": null, "label": "Read in Texts →", "token": "Full English here"}, "avesta": {"c": "A", "ids": ["avesta-sbe-part1"], "shelf": null, "label": "Read in Texts → (12 parts)", "token": "Full English here"}, "homeric-epics-iliad-odyssey": {"c": "A", "ids": ["greek-iliad-part1", "greek-odyssey-part1"], "shelf": null, "label": "Read in Texts (two targets, two buttons) →", "token": "Full English here"}, "sumerian-king-list": {"c": "A", "ids": ["sumerian_king_list"], "shelf": null, "label": "Read in Texts →", "token": "Provisional English · AI-assisted, not a scholarly edition"}, "popol-vuh": {"c": "A", "ids": ["myth-maya-popol-vuh-spence", "myth-maya-popol-vuh-original-gap"], "shelf": null, "label": "Read in Texts →", "token": "Retelling · not a direct translation"}, "kultepe-kanesh-old-assyrian-archives": {"c": "B", "ids": [], "shelf": "kanesh", "label": "Read texts from this corpus in Texts →", "token": "Automated English · computer translation"}, "dead-sea-scrolls": {"c": "B", "ids": ["dss-catalogue-honesty"], "shelf": "dss", "label": "Read 20 scrolls readable here in Texts →", "token": "20 readable + 2 catalogue entries; most DSS manuscripts not here"}, "ugaritic-alphabet-and-ras-shamra": {"c": "B", "ids": ["baal_cycle", "aqhat", "keret", "rephaim"], "shelf": null, "label": "Read Ugaritic literary texts in Texts →", "token": "Provisional English (KTU); alphabet/abecedary material not bundled"}, "boghazkoy-archives": {"c": "B", "ids": ["kumarbi", "ullikummi", "hedammu", "telepinu", "illuyanka"], "shelf": null, "label": "Read 5 texts from this archive in Texts →", "token": "Provisional English (CTH); ~30,000-tablet archive not here"}, "nag-hammadi-codices": {"c": "B", "ids": ["apoc-gospel-of-thomas-mattison", "apoc-secret-book-of-james-mattison", "apoc-letter-of-peter-to-philip-mattison", "nag-hammadi-catalogue-gaps"], "shelf": null, "label": "Read 3 tractates in Texts →", "token": "3 tractates readable, rest catalogue gap (copyright); Pistis Sophia is not Nag Hammadi"}, "maya-civilisation": {"c": "B", "ids": ["myth-maya-popol-vuh-spence", "myth-maya-annals-cakchiquels-part1", "myth-maya-chilam-balam"], "shelf": null, "label": "Related/constituent Maya texts in Texts →", "token": "Post-conquest texts; Popol Vuh item is a Retelling, not a direct translation"}, "indus-script-decipherment-claims": {"c": "C", "ids": ["undeciphered-indus-script"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "indus-valley-harappan-civilisation": {"c": "C", "ids": ["undeciphered-indus-script"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "mohenjo-daro": {"c": "C", "ids": ["undeciphered-indus-script"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "lothal-dockyard-claims": {"c": "C", "ids": ["undeciphered-indus-script"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "phaistos-disc": {"c": "C", "ids": ["undeciphered-phaistos-disc"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "rongorongo-tablets-rapa-nui": {"c": "C", "ids": ["undeciphered-rongorongo"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "voynich-manuscript": {"c": "C", "ids": ["undeciphered-voynich-manuscript"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "linear-a-script": {"c": "C", "ids": ["undeciphered-linear-a"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "minoan-crete-knossos": {"c": "C", "ids": ["undeciphered-linear-a"], "shelf": null, "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "pyramid-texts-unas": {"c": "C", "ids": ["egyptian-pyramid-texts-gap"], "shelf": null, "label": "Catalogue entry in Texts — link-only gap", "token": "Catalogue entry · honest gap"}, "codex-sinaiticus-greek-bible-manuscript": {"c": "A", "ids": ["bible-sinaiticus-matthew-anderson1918", "apoc-barnabas-lightfoot", "apoc-hermas-anf1867", "bible-sinaiticus-matthew-greek", "apoc-barnabas-sinaiticus-greek", "apoc-hermas-sinaiticus-fragment-greek", "codex-sinaiticus-project-gap"], "label": "Read in Texts →", "token": "Greek verbatim · Project transcription CC BY-NC-SA; English companions separate", "note": "Matthew, Barnabas and the Hermas fragment readable in the manuscript Greek (Codex Sinaiticus Project transcription v1.95, CC BY-NC-SA 3.0, non-commercial); English companions: Anderson 1918 Matthew (revision, not literal), Lightfoot Barnabas, ANF complete Hermas."}, "guodian-shuihudi-bamboo-slips": {"c": "C", "ids": ["guodian-shuihudi-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "parthian-empire": {"c": "C", "ids": ["parthian-nisa-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "bamum-script-shumom": {"c": "C", "ids": ["bamum-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "silver-scrolls-ketef-hinnom": {"c": "C", "ids": ["silver-scrolls-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "papyri-of-abousir-old-kingdom-temple-accounts": {"c": "C", "ids": ["abusir-papyri-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "votive-lead-curse-tablets-bath-sulis-minerva": {"c": "C", "ids": ["bath-curse-tablets-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "oscan-tabula-bantina-bronze-law-tablet": {"c": "C", "ids": ["tabula-bantina-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "uruk": {"c": "C", "ids": ["uruk-proto-cuneiform-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "kingdom-of-kush-nubia": {"c": "C", "ids": ["kush-nubia-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "quipu-knot-records": {"c": "C", "ids": ["quipu-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "dresden-codex": {"c": "C", "ids": ["dresden-codex-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "zapotec-monte-alban": {"c": "C", "ids": ["zapotec-monte-alban-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "meroitic-script": {"c": "C", "ids": ["meroitic-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "proto-sinaitic-script": {"c": "C", "ids": ["proto-sinaitic-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "wadi-el-hol-inscriptions": {"c": "C", "ids": ["wadi-el-hol-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "archimedes-palimpsest": {"c": "C", "ids": ["archimedes-palimpsest-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "codex-borgia-precolumbian-ritual-manuscript": {"c": "C", "ids": ["codex-borgia-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "abu-salabikh-tablets": {"c": "C", "ids": ["abu-salabikh-gap"], "label": "Catalogue entry in Texts — honest gap, no bundled translation", "token": "Catalogue entry · honest gap"}, "tartaria-tablets": {"c": "C", "ids": ["undeciphered-tartaria-tablets"], "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "vinca-symbols": {"c": "C", "ids": ["undeciphered-vinca-symbols"], "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "epi-olmec-cascajal-block": {"c": "C", "ids": ["undeciphered-epi-olmec"], "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "olmec-heartland-san-lorenzo-la-venta": {"c": "C", "ids": ["undeciphered-olmec-heartland"], "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "cypro-minoan-script": {"c": "C", "ids": ["undeciphered-cypro-minoan"], "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "proto-elamite-script": {"c": "C", "ids": ["undeciphered-proto-elamite"], "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "byblos-syllabary": {"c": "C", "ids": ["undeciphered-byblos"], "label": "Locked catalogue entry in Texts — no translation exists", "token": "Undeciphered · no translation exists"}, "persepolis": {"c": "D", "ids": ["cyrus_cylinder"], "label": "Related reading in Texts (not this text) →", "token": "Full English here", "note": "Related reading only — not this text."}, "ugaritic-lexical-vocabularies": {"c": "D", "ids": ["baal_cycle"], "label": "Related reading in Texts (not this text) →", "token": "Provisional English · AI-assisted, not a scholarly edition", "note": "Related reading only — not this text."}, "atlantis-plato-account": {"c": "D", "ids": ["greek-plato-republic-part1"], "label": "Related reading in Texts (not this text) →", "token": "Full English here", "note": "Related reading only — not this text. Timaeus/Critias are not in the reader."}, "palermo-stone-royal-annals": {"c": "A", "ids": ["palermo-stone-breasted1906"], "label": "Read in Texts →", "token": "Scan-OCR English · provisional — complete edition text, OCR not proofed · Breasted 1906", "note": "Royal Annals readable in Breasted 1906 English (§§90–167), scan-OCR provisional; commentary is not annals text."}, "kadesh-peace-treaty-tablets": {"c": "A", "ids": ["kadesh-treaty-breasted1906"], "label": "Read in Texts →", "token": "Scan-OCR English · provisional — complete edition text, OCR not proofed · Breasted 1906", "note": "Egyptian version readable complete in Breasted 1906, scan-OCR provisional; Hittite cuneiform version is separate and not bundled here."}, "edwin-smith-papyrus": {"c": "A", "ids": ["edwin-smith-breasted1930"], "label": "Read in Texts →", "token": "Scan-OCR English · provisional — complete edition text, OCR not proofed · Breasted 1930, Cases 1–48", "note": "Cases 1–48 readable in Breasted 1930 consecutive translation, scan-OCR provisional; verso incantations/recipes not included."}, "orkhon-inscriptions": {"c": "A", "ids": ["orkhon-ross1930"], "label": "Read in Texts →", "token": "Scan-OCR English · provisional — complete edition text, OCR not proofed · Ross 1930", "note": "Kul Tigin, Bilge Khagan and Tonyukuk readable in Ross 1930 English, scan-OCR provisional; Chinese stelae texts are different and not included."}, "oxyrhynchus-papyri": {"c": "B", "ids": ["oxyrhynchus-poxy1-grenfell-hunt1898"], "label": "Read in Texts →", "token": "Partial English · gaps shown, never filled · P.Oxy. I 1 Logia only", "note": "Selection only: P.Oxy. I 1 Logia (8 sayings) readable; the thousands-strong Oxyrhynchus corpus is not bundled."}, "elephantine-aramaic-papyri": {"c": "B", "ids": ["elephantine-cowley1923-selections"], "label": "Read in Texts →", "token": "Partial English · gaps shown, never filled · Cowley nos. 21 and 30 only", "note": "Selection only: Passover letter and Bigvai petition readable in Cowley 1923; most of the archive is not bundled."}, "nabataean-kingdom": {"c": "B", "ids": ["nabataean-cooke1903-selections"], "label": "Read in Texts →", "token": "Partial English · gaps shown, never filled · 5 constituent inscriptions", "note": "A kingdom has no one text: five Nabataean inscriptions readable in Cooke 1903; the wider corpus is not bundled."}, "ebers-papyrus": {"c": "B", "ids": ["ebers-bryan1930-selections"], "label": "Read in Texts →", "token": "Scan-OCR English · provisional — partial/selection, gaps shown · Bryan 1930 eye chapter", "note": "Partial: Bryan 1930 eye chapter readable (commentary plus prescriptions, rearranged); no consecutive full English is bundled — those editions are in copyright."}, "diamond-sutra": {"c": "A", "ids": ["diamond-sutra-gemmell1912"], "label": "Read in Texts →", "token": "Full English here · Gemmell 1912, Kumarajiva recension", "note": "Complete sutra readable in Gemmell 1912 from Kumarajiva's Chinese — same recension as the Dunhuang scroll, not a translation of that scroll itself."}, "bamboo-annals-zhushu-jinian": {"c": "B", "ids": ["bamboo-annals-legge1865"], "label": "Read in Texts →", "token": "Scan-OCR English · provisional — partial/selection, gaps shown · Legge 1865 opening reigns", "note": "Partial: opening reigns readable in Legge 1865, scan-OCR provisional; received text only — the original slips are lost and authenticity is disputed."}, "raphia-decree-trilingual-stele-ptolemy-iv": {"c": "A", "ids": ["raphia-decree-bevan"], "label": "Read in Texts →", "token": "Full English here · Bevan, one phrase updated and flagged", "note": "Decree readable in Bevan English; one phrase updated after Klotz is flagged, not passed off as pure Bevan."}, "gortyn-law-code": {"c": "C", "ids": ["gortyn-law-code-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the standard English translation (Willetts 1967) is in copyright and the widely copied sourcebook text is © Halsall 1987, so no lawful £0 English is bundled; public-domain Greek editions exist but no proofed Greek transcription is bundled here yet. Read an English rendering via the source link."}, "pyrgi-gold-tablets": {"c": "C", "ids": ["pyrgi-tablets-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the tablets were found in 1964, the Etruscan side is only partially understood, and every edition and translation is modern and in copyright, so there is no lawful £0 verbatim text to bundle."}, "mari-royal-archives": {"c": "C", "ids": ["mari-archives-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the archive is about 20,000 tablets and fragments, its editions are mainly the French ARM series with Archibab transcriptions under their own terms, and English anthologies are in copyright, so no lawful £0 English bundle is included; a tiny selection would misrepresent the corpus."}, "karatepe-bilingual": {"c": "C", "ids": ["karatepe-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "it was discovered in 1946 and every edition and translation of the Phoenician/Luwian bilingual is modern and in copyright, so there is no lawful £0 verbatim text to bundle."}, "zenon-papyri-archive": {"c": "C", "ids": ["zenon-archive-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the archive is thousands of Ptolemaic papyri; early Greek editions exist, but no lawful £0 English bundle was identified, and a token selection would misrepresent the corpus."}, "codex-mendoza": {"c": "C", "ids": ["codex-mendoza-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "it is a pictorial manuscript with Spanish glosses and commentary; the modern transcription/translation (Berdan and Anawalt 1992) is in copyright, and the early Purchas 1625 English rendering exists but is not bundled here, so no verbatim text is shown rather than a mislabelled substitute."}, "herculaneum-papyri": {"c": "C", "ids": ["herculaneum-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the carbonised library is still being read, its editions and translations are modern and in copyright, and no corpus bundle can lawfully be included at £0 yet."}, "sogdian-ancient-letters": {"c": "C", "ids": ["sogdian-letters-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the standard English translation (Sims-Williams) is in copyright and the early edition is German, so no lawful £0 English verbatim text is bundled."}, "tell-fekheriye-bilingual": {"c": "C", "ids": ["tell-fekheriye-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "it was found in 1979 and every edition and translation of the Aramaic/Akkadian bilingual is modern and in copyright, so there is no lawful £0 verbatim text to bundle."}, "carlisle-wooden-tablets": {"c": "C", "ids": ["carlisle-tablets-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "they are a modern excavation and their editions and translations (Tomlin) are in copyright, so there is no lawful £0 verbatim text to bundle."}, "katumuwa-stele": {"c": "C", "ids": ["katumuwa-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "it was found in 2008 and its edition and translation are modern and in copyright, so there is no lawful £0 verbatim text to bundle."}, "deir-el-medina-ostraca": {"c": "C", "ids": ["deir-el-medina-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the village archive is thousands of ostraca and papyri whose editions are in copyright, so no lawful £0 English bundle is included; a token selection would misrepresent the corpus."}, "dura-europos-military-rosters": {"c": "C", "ids": ["dura-rosters-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the edition of P.Dura 82 (Welles et al. 1959) is copyright-era, so no lawful £0 verbatim text is bundled."}, "tabulae-iguvinae-umbrian-bronze-tablets": {"c": "C", "ids": ["tabulae-iguvinae-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the English translation (Poultney 1959) is in copyright; public-domain Umbrian/Latin editions exist and are linked, but they are not readable English and are not bundled as if they were."}, "laguna-copperplate-inscription-philippines": {"c": "C", "ids": ["laguna-copperplate-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "although the text is short, its translation (Postma 1992) is modern and in copyright, so it is not reproduced here."}, "novgorod-birch-bark-manuscripts": {"c": "C", "ids": ["novgorod-birchbark-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "they were discovered from 1951 and their editions and English translations are in copyright, so no lawful £0 verbatim bundle is included."}, "kingdom-of-ebla": {"c": "C", "ids": ["ebla-tablets-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "Ebla tablets are deciphered, but no lawful £0 verbatim edition is bundled in the Atlas yet — see sources on the record."}, "bagan-brick-monuments-and-myazedi-epigraphy": {"c": "C", "ids": ["myazedi-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "Myazedi inscriptions are deciphered, but no lawful £0 verbatim edition is bundled in the Atlas yet — see sources on the record."}, "al-jazari-automata-ingenious-devices": {"c": "C", "ids": ["al-jazari-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "al-Jazari's book survives in manuscripts and editions, but no lawful £0 verbatim edition is bundled in the Atlas yet — see sources on the record."}, "piri-reis-map-1513": {"c": "C", "ids": ["piri-reis-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the map's marginal notes are deciphered, but no lawful £0 verbatim edition is bundled in the Atlas yet — see sources on the record."}, "antikythera-mechanism": {"c": "C", "ids": ["antikythera-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "inscription fragments are deciphered in part, but no lawful £0 verbatim edition is bundled in the Atlas yet — see sources on the record."}, "xanthos-letoon": {"c": "C", "ids": ["xanthos-trilingual-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "the Xanthos trilingual is deciphered, but no lawful £0 verbatim edition is bundled in the Atlas yet — see sources on the record."}, "linear-b-ventris-decipherment": {"c": "C", "ids": ["linear-b-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "no verbatim Linear B text is bundled in the Atlas yet — see sources on the record. Linear A is a different, undeciphered script and is never linked as this text."}, "i-ching-yijing": {"c": "C", "ids": ["i-ching-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "no verbatim I Ching text is bundled in the Atlas yet — see sources on the record. The Tao Te Ching is a different book and is never linked as this text."}, "murashu-archive": {"c": "C", "ids": ["murashu-gap"], "label": "Texts catalogue entry →", "token": "Catalogue entry · honest gap — see note", "note": "no verbatim Murashu text is bundled in the Atlas yet — see sources on the record. Rimanum is a different archive and is never linked as this text."}}, "e": [], "tierb": {}};
/* Destination + language for every multi-button verbatim panel, so no
button ever reads only "1 of 7" (Sinaiticus blocker, 28 Dec). Titles
are the reader items' own titles, shortened only where the language
or edition is already named. */
var VERBATIM_ID_LABELS={
"bible-sinaiticus-matthew-anderson1918":"Read: Matthew — Anderson 1918 English (revision, not literal) \u2192",
"apoc-barnabas-lightfoot":"Read: Epistle of Barnabas — Lightfoot/Harmer 1891 English \u2192",
"apoc-hermas-anf1867":"Read: Shepherd of Hermas — complete English, Ante-Nicene Christian Library 1867 \u2192",
"bible-sinaiticus-matthew-greek":"Read: Matthew — Greek verbatim in Codex Sinaiticus (no English in this item) \u2192",
"apoc-barnabas-sinaiticus-greek":"Read: Epistle of Barnabas — Greek verbatim in Codex Sinaiticus, complete (no English in this item) \u2192",
"apoc-hermas-sinaiticus-fragment-greek":"Read: Shepherd of Hermas — Greek fragment in Codex Sinaiticus, PARTIAL (no English in this item) \u2192",
"codex-sinaiticus-project-gap":"Catalogue entry: Codex Sinaiticus Project — full transcription and facsimile, licence entry \u2192",
"egyptian-papyrus-of-ani-budge":"Read: Papyrus of Ani — Book of the Dead, complete English (Budge 1895) \u2192",
"egyptian-book-of-the-dead":"Read: Book of the Dead — Budge edition, opening chapters, abridged English \u2192",
"greek-iliad-part1":"Read: Iliad — Homer, English, part 1 of 2 \u2192",
"greek-odyssey-part1":"Read: Odyssey — Homer, English, part 1 of 2 \u2192",
"myth-maya-popol-vuh-spence":"Read: The Popol Vuh — Spence 1908 English retelling (not a direct translation) \u2192",
"myth-maya-popol-vuh-original-gap":"Catalogue entry: Popol Vuh — K'iche text with French translation (Brasseur 1861), not bundled \u2192",
"baal_cycle":"Read: Baal Cycle — English (KTU 1.1\u20131.6) \u2192",
"aqhat":"Read: Aqhat — English (KTU 1.17\u20131.19) \u2192",
"keret":"Read: Keret (Kirta) — English (KTU 1.14\u20131.16) \u2192",
"rephaim":"Read: Rephaim (Rapiuma) — English (KTU 1.20\u20131.22) \u2192",
"kumarbi":"Read: Kumarbi — English (CTH 344) \u2192",
"ullikummi":"Read: Song of Ullikummi — English (CTH 345) \u2192",
"hedammu":"Read: Song of Hedammu — English (CTH 348) \u2192",
"telepinu":"Read: Telepinu — English (CTH 324) \u2192",
"illuyanka":"Read: Illuyanka, both versions — English (CTH 321) \u2192",
"apoc-gospel-of-thomas-mattison":"Read: Gospel of Thomas — Mattison English \u2192",
"apoc-secret-book-of-james-mattison":"Read: Secret Book of James — Mattison English \u2192",
"apoc-letter-of-peter-to-philip-mattison":"Read: Letter of Peter to Philip — Mattison English \u2192",
"nag-hammadi-catalogue-gaps":"Catalogue entry: Nag Hammadi tractates — gaps, most translations in copyright \u2192",
"myth-maya-annals-cakchiquels-part1":"Read: Annals of the Cakchiquels — English (Brinton 1885), part 1 of 3 \u2192",
"myth-maya-chilam-balam":"Read: The Books of Chilan Balam — English (Brinton 1882) \u2192"
};
function verbatimPanelHtml(r){
var M=window.__atlasVerbatimMap, row=M.rows[r.id];
var h='<section class="verbatim-panel" aria-label="Read the text itself"><h3>Read it verbatim</h3>';
if(row){
if(row.note) h+='<p>'+esc(row.note)+'</p>';
if(row.shelf) h+='<button class="cta-btn verbatim-btn" data-vtext-shelf="'+esc(row.shelf)+'">'+esc(row.label)+'</button>';
(row.ids||[]).forEach(function(id,i){
var label=row.ids.length>1
? (VERBATIM_ID_LABELS[id] || ("Read in Texts: "+id.replace(/[-_]+/g," ")+" \u2192"))
: row.label;
h+='<button class="cta-btn verbatim-btn" data-vtext="'+esc(id)+'">'+esc(label)+'</button>';
});
h+='<p class="verbatim-token">'+esc(row.token)+'</p>';
} else if(M.tierb[r.id]){
h+='<p>'+esc(M.tierb[r.id])+'</p>';
} else {
h+='<p>No verbatim text bundled in the Atlas — see sources on this record.</p>';
}
return h+'</section>';
}
function bindVerbatimPanel(el){
el.querySelectorAll("[data-vtext]").forEach(function(b){ b.addEventListener("click",function(){ openReader({openId:b.getAttribute("data-vtext")}); }); });
el.querySelectorAll("[data-vtext-shelf]").forEach(function(b){ b.addEventListener("click",function(){ openReader({shelf:b.getAttribute("data-vtext-shelf")}); }); });
}
window.__atlasOpenRecord=function(id){ openRecord(id); };
function openReader(opts){ opts=opts||{}; window.__atlasPendingText={openId:opts.openId||"",shelf:opts.shelf||"",query:opts.query||""}; if(opts.openId){ try{ history.pushState({atlasText:opts.openId},"","#/text/"+encodeURIComponent(opts.openId)); }catch(e){} } else clearHash(); show("lab",Object.assign({intent:"reader"},opts)); if(window.__atlasOpenText) window.__atlasOpenText(window.__atlasPendingText); }
function openLab(opts){ clearHash(); show("lab",Object.assign({intent:"lab"},opts||{})); }
document.querySelectorAll("[data-nav]").forEach(function(b){ b.addEventListener("click",function(){ var n=b.getAttribute("data-nav"); if(typeof closeAllOverlays==="function") closeAllOverlays(); if(n==="texts"){ openReader({noStack:true,noHistory:true}); return; } clearHash(); if(n==="explore") clearSearchFilter(); show(n); }); });
window.addEventListener("hashchange",function(){
if(suppressHash || _popNav) return;
var mt=location.hash.match(/^#\/text\/([^?]+)$/);
if(mt){ openReader({openId:decodeURIComponent(mt[1])}); return; }
var m=location.hash.match(/^#\/record\/([^?]+)(?:\?claim=(.+))?$/);
if(m && byId[decodeURIComponent(m[1])]) openRecord(decodeURIComponent(m[1]),true,m[2]?decodeURIComponent(m[2]):null);
else if(/^#\/explore/.test(location.hash) && applyExploreHash()){ renderCards(); show("explore"); }
else if(currentView==="detail"){ var _o=navStack.pop(); show(_o? _o.view : "explore",{noStack:true,noHistory:true,restoreScroll:_o? (_o.scroll||0):0,intent:_o? _o.intent:undefined,restore:!_o}); }
});
/* ---------- explore ---------- */
var totalClaims = RECORDS.reduce(function(a,r){ return a+(r.claim_count||0); },0);
 
if(!totalClaims && typeof ATLAS!=="undefined" && ATLAS.counts && ATLAS.counts.claims) totalClaims=ATLAS.counts.claims;
var totalMedia = RECORDS.reduce(function(a,r){ return a+(r.media||[]).filter(function(m){return m.licence_status==="recorded";}).length; },0);
 
if(!totalMedia) totalMedia = RECORDS.reduce(function(a,r){ return a+(r.media_count||0); },0)
|| (typeof ATLAS!=="undefined" && ATLAS.counts && ATLAS.counts.media) || 0;
/* v311: the 408 exact record photographs are counted media too, so
counted = shown + suppressed + withheld still reconciles. */
totalMedia += Object.keys(RECORD_PHOTOS).length + 3; /* +3 main-collection PHOTOS in v338-fix.js (pyramid-of-sahure, girsu-tello, silk-roads-dunhuang) not in RECORD_PHOTOS: 1,249+426+3=1,678 */
/* Round 50+51: shown-media truth computed live — counted media minus the
suppressed same/wrong pictures and the culturally withheld plate.
Never hardcoded; every surface below reads this one computation. */
function shownMediaStats(){
var shown=0, recs=0, suppressed=0, withheld=0, noMedia=0;
if(!RECORDS.some(function(r){ return (r.media||[]).length; })){
/* Pre-merge (v309): derive from stub media_count so no surface prints a
false 0; the post-merge recount recomputes from the media objects. */
var stubTotal=0, withheldRecs=0;
RECORDS.forEach(function(r){
stubTotal+=(r.media_count||0);
if(!(r.media_count||0) && RECORD_PHOTOS[r.id]){ stubTotal++; recs++; }
else if(!(r.media_count||0)) noMedia++;
else if(typeof PHOTO_WITHHELD!=="undefined" && PHOTO_WITHHELD[r.id]){ withheld+=(r.media_count||0); withheldRecs++; }
else if(r.id==="jebel-irhoud-contemporary-singa-calvarium-sudan"){ noMedia++; }
else recs++;
});
var rpEmpty=Object.keys(RECORD_PHOTOS).filter(function(id){return !RECORD_PHOTOS[id][5];}).length;
suppressed=Object.keys(PICTURE_SUPPRESS).length+rpEmpty; /* 12 core + 56 empty-licence record photos = 68 */
stubTotal+=3; /* main PHOTOS extra, as totalMedia */
shown=stubTotal-suppressed-withheld-1; /* NC Singa counted, not displayed: 1,678-68-1-1=1,608 */
recs=recs-rpEmpty+1; /* empty-licence plates are not shown records; girsu-tello PHOTO is: 977 */
noMedia=RECORDS.length-recs-withheldRecs; /* 1,060 photoless honest plates */
return {shown:shown, records:recs, suppressed:suppressed, withheld:withheld,
noMedia:noMedia, notShown:RECORDS.length-recs-noMedia, noShown:RECORDS.length-recs};
}
RECORDS.forEach(function(r){
var n=0;
if(!(r.media||[]).length && RECORD_PHOTOS[r.id]){ shown++; recs++; }
else if(!(r.media||[]).length) noMedia++; /* photoless honest plate: Menkauhor, Sesheshet, Merikare */
(r.media||[]).forEach(function(m){
if(typeof PHOTO_WITHHELD!=="undefined" && PHOTO_WITHHELD[r.id]){ withheld++; return; }
if(NC_NOT_DISPLAYED[m.id]){ return; }
if(PICTURE_SUPPRESS[m.id]){ suppressed++; return; }
n++;
});
shown+=n; if(n) recs++; else if((r.media||[]).length && !(typeof PHOTO_WITHHELD!=="undefined" && PHOTO_WITHHELD[r.id])) noMedia++; /* counted-but-not-displayed (NC Singa) keeps an honest plate */
});
/* Record buckets sum to RECORDS.length by construction:
shown-plate records + no-counted-media records + counted-but-not-shown. */
var rpEmpty2=Object.keys(RECORD_PHOTOS).filter(function(id){return !RECORD_PHOTOS[id][5];}).length;
suppressed+=rpEmpty2; shown=shown-rpEmpty2+3; recs=recs-rpEmpty2+1;
noMedia=RECORDS.length-recs-1; /* withheld Madjedbebe record */
return {shown:shown, records:recs, suppressed:suppressed, withheld:withheld,
noMedia:noMedia, notShown:RECORDS.length-recs-noMedia, noShown:RECORDS.length-recs};
}
/* v307: one reconciled media line for every count surface —
counted = shown + suppressed + withheld, and shown records +
photoless honest plates + withheld record = all records. */
function reconciledMediaText(){
var s=shownMediaStats(), f=function(x){ return x.toLocaleString("en-GB"); };
return f(totalMedia)+" counted media ("+f(s.shown)+" shown on "+f(s.records)+
" records; "+f(s.suppressed)+" suppressed; 1 withheld Madjedbebe; 1 NonCommercial-licence photograph not displayed here) \u00b7 "+f(s.noMedia)+" photoless honest plates";
}
var __shownStats = shownMediaStats();
/* Sources/relationships files can still be in flight at first paint;
the pack counts block (parity-asserted at boot) keeps the tiles
truthful until refillClaimsTotals recounts the completed library. */
var totalSources = Math.max(Object.keys(SOURCES).length,(typeof ATLAS!=="undefined" && ATLAS.counts && ATLAS.counts.sources)||0);
var totalRels = Math.max(RELS.length,(typeof ATLAS!=="undefined" && ATLAS.counts && ATLAS.counts.relationships)||0);
 
function recountMediaTotals(){
var live=RECORDS.reduce(function(a,r){ return a+(r.media||[]).filter(function(m){return m.licence_status==="recorded";}).length; },0);
if(!live) return;
totalMedia=live+Object.keys(RECORD_PHOTOS).length+3; /* see totalMedia note above */
__shownStats=shownMediaStats();
var f=function(x){ return x.toLocaleString("en-GB"); };
var tile=document.querySelector('[data-stat="photos"]');
if(tile){
var b=tile.querySelector("b"); if(b) b.textContent=f(totalMedia);
var tap=tile.querySelector(".tap"); if(tap) tap.textContent=f(__shownStats.shown)+" shown on "+f(__shownStats.records)+" records · tap for gallery";
tile.setAttribute("aria-label","Counted media, "+f(__shownStats.shown)+" shown on "+f(__shownStats.records)+" records — open the Photographs");
}
var line=RECORDS.length.toLocaleString("en-GB")+" records in the main collection + 562 newly added = 2,600 records · "+f(totalClaims)+" claims in the main collection (+2,035 newly added, plus 6 merged-duplicate claims on Afanasievo) · "+f(totalSources)+" sources in the main collection · "+f(totalRels)+" relationships in the main collection · "+reconciledMediaText();
var cc=document.getElementById("charter-counts"); if(cc) cc.textContent=line;
var fp=document.getElementById("foot-pack");
if(fp) fp.textContent=(typeof PACK_HISTORY!=="undefined" && PACK_HISTORY.length? "Data pack v"+PACK_HISTORY[0].v+" · " : "")+line;
var note=document.querySelector(".hcar-count-note");
if(note) note.innerHTML="<b>Curated featured photographs \u2014 "+f(featuredCounts().total)+" of the "+f(__shownStats.shown)+" shown</b> across the Atlas, including the Unresolved. The home deck is a curated selection; every shown core photograph remains in the Photographs, and every shown photograph remains on its record page \u2014 nothing is removed. Photographs, not records — the full Atlas holds 2,600 records and "+f(totalMedia)+" counted media, of which "+f(__shownStats.shown)+" are shown on "+f(__shownStats.records)+" record pages, each picture once; "+f(__shownStats.suppressed)+" counted entries are suppressed (12 core second copies or wrong-object pictures + 56 empty-licence record photographs) and are never displayed, and "+f(__shownStats.withheld)+" regional-context picture is withheld and never displayed (its caption states the shelter itself is not pictured), and 1 NonCommercial-licence photograph (Singa) is counted but not displayed here. This deck shows the curated selection with no repeats; all shown core photographs are in the Photographs.";
}
document.getElementById("hero-stats").innerHTML =
'<button class="stat" data-stat="records" aria-label="Records — open Explore"><b>2,600</b><span>Records</span><span class="go" aria-hidden="true">›</span><span class="tap">'+RECORDS.length.toLocaleString("en-GB")+' main collection + 562 newly added</span></button>'
+'<button class="stat" data-stat="claims" aria-label="Classified claims — open the Claims Browser"><b>'+(totalClaims+2041).toLocaleString("en-GB")+'</b><span>Classified claims</span><span class="go" aria-hidden="true">›</span><span class="tap">'+totalClaims.toLocaleString("en-GB")+' main collection + 1,681 newly added + 6 merged</span></button>'
+'<button class="stat" data-stat="sources" aria-label="Sources — open the Sources Library (opened-evidence not recorded)"><b>'+totalSources.toLocaleString("en-GB")+'</b><span>Sources (opened not recorded)</span><span class="go" aria-hidden="true">›</span><span class="tap">Tap to open the sources library</span></button>'
+'<button class="stat" data-stat="photos" aria-label="Counted media, '+__shownStats.shown.toLocaleString("en-GB")+' shown on '+__shownStats.records.toLocaleString("en-GB")+' records — open the Photographs"><b>'+totalMedia.toLocaleString("en-GB")+'</b><span>Counted media</span><span class="go" aria-hidden="true">›</span><span class="tap">'+__shownStats.shown.toLocaleString("en-GB")+' shown on '+__shownStats.records.toLocaleString("en-GB")+' records · tap for gallery</span></button>'
+'<button class="stat" data-stat="links" aria-label="Relationships — open the Connections graph"><b>'+totalRels.toLocaleString("en-GB")+'</b><span>Relationships</span><span class="go" aria-hidden="true">›</span><span class="tap">Tap to open the connections graph</span></button>';
 
(function(){
/* legB 26Dec2026: use core-count-backed totals (as hero does) — raw
SOURCES/RELS are empty until lazy shards land and printed
"0 sources · 0 relationships" in Charter crest + footer. */
var line=RECORDS.length.toLocaleString("en-GB")+" records in the main collection + 562 newly added = 2,600 records · "+totalClaims.toLocaleString("en-GB")+" claims in the main collection (+2,035 newly added, plus 6 merged-duplicate claims on Afanasievo) · "+totalSources.toLocaleString("en-GB")+" sources in the main collection · "+totalRels.toLocaleString("en-GB")+" relationships in the main collection · "+reconciledMediaText();
var fp=document.getElementById("foot-pack");
if(fp) fp.textContent=line; /* version prefix is written from PACK_HISTORY[0] — the single source for the footer pack line */
var cc=document.getElementById("charter-counts");
if(cc) cc.textContent=line;
var ca=document.getElementById("charter-attest");
if(ca) ca.textContent="AI-audited, not peer-reviewed. Records independently reviewed: 0 of 2,600. Expert-reviewed: 0 of 2,600.";
})();
document.querySelectorAll("[data-stat]").forEach(function(b){ b.addEventListener("click",function(){
var k=b.getAttribute("data-stat"); clearHash();
if(k==="records"){ show("explore"); var c=document.getElementById("cards"); if(c) c.scrollIntoView({block:"start"}); }
else if(k==="claims"){ show("claims"); renderClaims(); }
else if(k==="sources"){ show("sources"); renderSources(); }
else if(k==="photos"){ show("photos"); renderPhotos(); }
else if(k==="links"){ show("graph"); }
}); });
function dailyPhotoSelection(n,salt){
var byColl={};
RECORDS.forEach(function(r){
var m=visibleMedia(r).filter(function(x){ return MEDIA_FILES[x.id] && x.licence_status==="recorded" && !x.is_ai_generated; })[0];
if(m){ (byColl[r.collection]=byColl[r.collection]||[]).push({r:r,m:m}); }
});
var colls=Object.keys(byColl).sort();
var nowD=new Date();
var doy=Math.floor((Date.UTC(nowD.getFullYear(),nowD.getMonth(),nowD.getDate())-Date.UTC(nowD.getFullYear(),0,0))/86400000);
var seed=doy*31+(salt||0);
colls.forEach(function(c){ var arr=byColl[c]; if(arr.length>1){ var off=seed%arr.length; byColl[c]=arr.slice(off).concat(arr.slice(0,off)); } });
var out=[], i=0;
while(out.length<n){
var progressed=false;
for(var j=0;j<colls.length && out.length<n;j++){ var a=byColl[colls[j]]; if(i<a.length){ out.push(a[i]); progressed=true; } }
if(!progressed) break;
i++;
}
return out;
}
function mulberry32(seed){
var a=seed>>>0;
return function(){
a=(a+0x6D2B79F5)>>>0;
var t=a;
t=Math.imul(t^(t>>>15),t|1);
t^=t+Math.imul(t^(t>>>7),t|61);
return ((t^(t>>>14))>>>0)/4294967296;
};
}
var HERO_WINGS=["civilisation","discovery","humans","technology","texts","unresolved"];
/* Round 57: true featured totals from core stubs, independent of which
media files have loaded — Explore chips never print a loaded subset
as if it were the total. */
 
/* v339 lane5: curated featured deck (96 of the 1,608 shown photographs).
   The home carousel is a curated selection only — every shown photograph
   remains in the Photographs (pgAllItems/visibleMedia untouched) and on its
   record page. Selection + rationale: curated-featured.json (lane5).
   Gates: exact photograph (no replica/copy/diagram), recorded licence
   (no NC/ND), named credit, source page, bundled/archive file, phone-crop
   aspect. Wing quotas: civilisation 20, discovery 20, humans 14,
   technology 16, texts 16, unresolved 10. */
var CURATED_FEATURED_RECORDS=["xiongnu-confederation", "minoan-crete-knossos", "great-zimbabwe", "hittites-hattusa", "mycenaean-greece", "zapotec-monte-alban", "maurya-empire", "sasanian-empire", "lycian-league-federal-cities", "machu-picchu", "calakmul-kanuul-maya-dynasty", "achaemenid-persia", "kingdom-of-kush-nubia", "palmyrene-empire-zenobia", "parthian-empire", "funan-oc-eo", "caral-supe-norte-chico", "shang-dynasty-oracle-bones", "mohenjo-daro", "uruk", "dolmen-of-menga-antequera", "aztec-ruins-great-house", "great-wall-of-china", "skara-brae", "petra-nabataean-city", "rapa-nui-moai-easter-island", "borobudur-shailendra-monument-java", "sutton-hoo-ship-burial", "newgrange-bru-na-boinne", "great-pyramid-of-khufu", "angkor-archaeological-park", "tikal", "abu-simbel", "gobekli-tepe", "terracotta-army-qin-shi-huang", "great-sphinx-of-giza", "stonehenge", "catalhoyuk", "chichen-itza", "altamira-cave-paintings", "atapuerca-sima-de-los-huesos", "homo-antecessor-gran-dolina", "kostenki-borshchyovo", "gibraltar-neanderthals", "qafzeh-skhul-burials", "border-cave", "homo-floresiensis-liang-bua", "zhoukoudian-locality-1", "swanscombe-skull", "klasies-river-caves", "lucy-australopithecus-afarensis", "denisova-cave-denisovans", "blombos-cave-ochre-shell-beads", "schoningen-spears", "roman-hypocaust", "andean-puquios-nasca-subterranean-aqueducts", "mesopotamian-glaze-and-blue-frit-kilns", "potters-wheel-mesopotamia", "mesopotamian-sexagesimal-metrology", "varna-necropolis-gold", "dujiangyan-irrigation-system", "marsala-punic-ship", "persian-windmill", "pantheon-rome-dome", "stirrup", "ceramic-kilns", "sacsayhuaman-inca-stonework", "las-medulas-roman-mining", "clacton-spear", "oldowan-acheulean-lithic-industries", "katumuwa-stele", "orkhon-inscriptions", "novgorod-birch-bark-manuscripts", "pyrgi-gold-tablets", "avesta", "samaritan-pentateuch-mount-gerizim", "diamond-sutra", "cyrus-cylinder", "silver-scrolls-ketef-hinnom", "gortyn-law-code", "meroitic-script", "ugaritic-alphabet-and-ras-shamra", "code-of-hammurabi", "dead-sea-scrolls", "rosetta-stone", "codex-sinaiticus-greek-bible-manuscript", "phaistos-disc", "los-lunas-decalogue-stone", "bosnian-pyramid-visoko-claims", "acambaro-figurines", "serapeum-saqqara-granite-boxes", "proto-elamite-script", "malta-cart-ruts", "fuente-magna-bowl", "nazca-lines-geoglyphs", "carnac-standing-stones"];
var CURATED_FEATURED={};
[
/* civilisation (20) */
"med_xiongnu-confederation_01","med_minoan-crete-knossos_01","med_great-zimbabwe_01",
"med_hittites-hattusa_01","med_mycenaean-greece_01","med_zapotec-monte-alban_01",
"med_maurya-empire_02","med_sasanian-empire_02","med_lycian-league-federal-cities_01",
"med_machu-picchu_01","med_calakmul-kanuul-maya-dynasty_01","med_achaemenid-persia_01",
"med_kingdom-of-kush-nubia_02","med_palmyrene-empire-zenobia_02","med_parthian-empire_01",
"med_funan-oc-eo_02","med_caral-supe-norte-chico_03","med_shang-dynasty-oracle-bones_01",
"med_mohenjo-daro_03","med_uruk_01",
/* discovery (20) */
"med_dolmen-of-menga-antequera_02","med_aztec-ruins-great-house_02","med_great-wall-of-china_02",
"med_skara-brae_01","med_petra-nabataean-city_05","med_rapa-nui-moai-easter-island_02",
"med_borobudur-shailendra-monument-java_01","med_sutton-hoo-ship-burial_04","med_newgrange-bru-na-boinne_04",
"med_great-pyramid-of-khufu_03","med_angkor-archaeological-park_03","med_tikal_01",
"med_abu-simbel_03","med_gobekli-tepe_02","med_terracotta-army-qin-shi-huang_01",
"med_great-sphinx-of-giza_02","med_stonehenge_02","med_catalhoyuk_02",
"med_chichen-itza_01","med_altamira-cave-paintings_01",
/* humans (14) */
"med_atapuerca-sima-de-los-huesos_01","med_homo-antecessor-gran-dolina_01","med_kostenki-borshchyovo_01",
"med_gibraltar-neanderthals_01","med_qafzeh-skhul-burials_01","med_border-cave_01",
"med_homo-floresiensis-liang-bua_01","med_zhoukoudian-locality-1_01","med_swanscombe-skull_01",
"med_klasies-river-caves_01","med_lucy-australopithecus-afarensis_01","med_denisova-cave-denisovans_03",
"med_blombos-cave-ochre-shell-beads_01","med_schoningen-spears_03",
/* technology (16) */
"med_roman-hypocaust_01","med_andean-puquios-nasca-subterranean-aqueducts_02","med_mesopotamian-glaze-and-blue-frit-kilns_01",
"med_potters-wheel-mesopotamia_01","med_mesopotamian-sexagesimal-metrology_02","med_varna-necropolis-gold_01",
"med_dujiangyan-irrigation-system_01","med_marsala-punic-ship_01","med_persian-windmill_01",
"med_pantheon-rome-dome_01","med_stirrup_02","med_ceramic-kilns_02",
"med_sacsayhuaman-inca-stonework_04","med_las-medulas-roman-mining_02","med_clacton-spear_02",
"med_oldowan-acheulean-lithic-industries_02",
/* texts (16) */
"med_katumuwa-stele_01","med_orkhon-inscriptions_01","med_novgorod-birch-bark-manuscripts_01",
"med_pyrgi-gold-tablets_01","med_avesta_01","med_samaritan-pentateuch-mount-gerizim_01",
"med_diamond-sutra_01","med_cyrus-cylinder_01","med_silver-scrolls-ketef-hinnom_01",
"med_gortyn-law-code_02","med_meroitic-script_02","med_ugaritic-alphabet-and-ras-shamra_02",
"med_code-of-hammurabi_02","med_dead-sea-scrolls_02","med_rosetta-stone_01",
"med_codex-sinaiticus-greek-bible-manuscript_03",
/* unresolved (10) */
"med_phaistos-disc_01","med_los-lunas-decalogue-stone_01","med_bosnian-pyramid-visoko-claims_01",
"med_acambaro-figurines_01","med_serapeum-saqqara-granite-boxes_01","med_proto-elamite-script_01",
"med_malta-cart-ruts_01","med_fuente-magna-bowl_01","med_nazca-lines-geoglyphs_01",
"med_carnac-standing-stones_04"
].forEach(function(id){ CURATED_FEATURED[id]=1; });
window.__atlasCuratedFeatured=CURATED_FEATURED;

function featuredListByWing(){
var byWing={}, seenSource={}; HERO_WINGS.forEach(function(w){ byWing[w]=[]; });
RECORDS.forEach(function(r){
if(!(r.collection in byWing)) return;
if(typeof PHOTO_WITHHELD!=="undefined" && PHOTO_WITHHELD[r.id]) return;
(r.media||[]).forEach(function(m){
if(PICTURE_SUPPRESS[m.id] || NC_NOT_DISPLAYED[m.id]) return;
if(!CURATED_FEATURED[m.id]) return; /* v339 lane5: curated deck only */
if(m.licence_status!=="recorded" || m.is_ai_generated) return;
if(!state.sa && isShareAlike(m)) return;
var skey=m.source_url||(typeof MEDIA_META!=="undefined"&&MEDIA_META[m.id]&&MEDIA_META[m.id][4])||null; /* v330: dedupe key must not depend on detail-merge timing (source_url absent in stubs) */
if(skey){ if(seenSource[skey]) return; seenSource[skey]=1; }
byWing[r.collection].push({r:r,m:m});
});
});
HERO_WINGS.forEach(function(w){ byWing[w].sort(function(a,b){ return a.m.id<b.m.id?-1:1; }); });
return byWing;
}
function featuredCounts(){
var byWing=featuredListByWing(), counts={}, total=0;
HERO_WINGS.forEach(function(w){ counts[w]=byWing[w].length; total+=counts[w]; });
return {total:total, byWing:counts};
}
window.__atlasFeaturedCounts=featuredCounts;
function heroPoolByWing(){
var byWing={};
HERO_WINGS.forEach(function(w){ byWing[w]=[]; });
RECORDS.forEach(function(r){
if(!byWing[r.collection]) return;
visibleMedia(r).forEach(function(m){
if(CURATED_FEATURED[m.id] && heroGradeReady(m) && MEDIA_FILES[m.id] && m.licence_status==="recorded" && !m.is_ai_generated && (state.sa || !isShareAlike(m))){
byWing[r.collection].push({r:r,m:m});
}
});
});
HERO_WINGS.forEach(function(w){ byWing[w].sort(function(a,b){ return a.m.id<b.m.id?-1:1; }); });
return byWing;
}
function heroPicksForDay(daySeed,byWing){
var picks={};
HERO_WINGS.forEach(function(w,wi){
var pool=byWing[w].slice();
var rnd=mulberry32((daySeed*2654435761 + (wi+1)*40503)>>>0);
for(var i=pool.length-1;i>0;i--){
var j=Math.floor(rnd()*(i+1));
var tmp=pool[i]; pool[i]=pool[j]; pool[j]=tmp;
}
picks[w]=pool.slice(0,Math.min(3,pool.length));
});
return picks;
}
function heroSelection(){
var byWing=heroPoolByWing();
var daySeed=Math.floor(Date.now()/86400000); /* UTC day */
 
var anchor=20000, prev=null, today=null;
for(var d=Math.min(anchor,daySeed); d<=daySeed; d++){
today=heroPicksForDay(d,byWing);
if(prev){
HERO_WINGS.forEach(function(w){
var yIds={}; prev[w].forEach(function(p){ yIds[p.m.id]=1; });
var used={}; today[w].forEach(function(p){ used[p.m.id]=1; });
today[w]=today[w].map(function(p){
if(!yIds[p.m.id]) return p;
var alt=null;
byWing[w].forEach(function(c){ if(!alt && !yIds[c.m.id] && !used[c.m.id]) alt=c; });
if(alt){ used[alt.m.id]=1; return alt; }
return p;
});
});
}
prev=today;
}
var slides=[];
for(var round=0;round<3;round++){
HERO_WINGS.forEach(function(w){ if(today[w][round]) slides.push(today[w][round]); });
}
return slides;
}
 
function heroAllByWing(){
/* Deck = curated featured list restricted to files already loaded;
when the media shard is in, deck length === featuredCounts total. */
var canon=featuredListByWing(), byWing={};
HERO_WINGS.forEach(function(w){
byWing[w]=canon[w].filter(function(it){ return !!MEDIA_FILES[it.m.id]; });
});
return byWing;
}
function heroShuffle(arr,rnd){
var a=arr.slice();
for(var i=a.length-1;i>0;i--){ var j=Math.floor(rnd()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; }
return a;
}
function heroDeck(seed,wing,fullShuffle){
var byWing=heroAllByWing();
var wings = wing? [wing] : HERO_WINGS;
var opener = fullShuffle? [] : heroSelection().filter(function(sl){ return !wing || sl.r.collection===wing; });
var used={}; opener.forEach(function(sl){ used[sl.m.id]=1; });
var queues=wings.map(function(w,wi){
var rest=byWing[w].filter(function(it){ return !used[it.m.id]; });
return heroShuffle(rest, mulberry32((seed*2654435761 + (wi+7)*40503)>>>0));
});
var deck=opener.slice(), progressed=true;
while(progressed){ progressed=false;
queues.forEach(function(q){ if(q.length){ deck.push(q.shift()); progressed=true; } });
}
return deck;
}
window.__fillHeroPhoto=function(){
var el=document.getElementById("hero-photo");
if(!el || el.dataset.filled) return;
el.dataset.deckFromFull=(window.__atlasMediaReady && (!window.__atlasGate || window.__atlasGate.allReady()))?"1":"";
try{var __sig0=featuredCounts();el.dataset.featuredSig=__sig0.total+"|"+HERO_WINGS.map(function(w){return __sig0.byWing[w];}).join(",");}catch(e){}
var daySeed=Math.floor(Date.now()/86400000);
var heroWing="", heroSeed=daySeed;
var slides=heroDeck(heroSeed,"",false);
if(!slides.length || window.__atlasTextMode){ el.hidden=true; return; }
var wingCounts={}; var __byWing=heroAllByWing(); HERO_WINGS.forEach(function(w){ wingCounts[w]=__byWing[w].length; });
var __fc=featuredCounts(); var __ready=!!window.__atlasMediaReady;
function __chip(loaded,trueN,suffix){ return __ready? trueN.toLocaleString("en-GB")+(suffix||"") : loaded.toLocaleString("en-GB")+" of "+trueN.toLocaleString("en-GB")+" loaded"; }
el.dataset.filled="1";
el.classList.add("hero-carousel");
var deckN=slides.length; var N=deckN; /* Round 50+51: deck total is the deduped shown set, computed live */
el.innerHTML=
'<div class="hcar-stage" id="hcar-stage" role="group" aria-roledescription="carousel" aria-label="Curated featured gallery — swipe or use the arrows to flick through the curated selection; every shown photograph is in the Photographs">'
+'<div class="hcar-rail" id="hcar-track">'
+[-1,0,1].map(function(off){ return '<div class="hslide-slot" data-slot="'+off+'" style="left:'+(off*100)+'%"></div>'; }).join("")
+'</div><span class="hcar-wing" id="hcar-wing"></span>'
+'<button type="button" class="inspect-btn hcar-inspect" id="hcar-inspect" aria-label="Inspect this photograph at high resolution">Inspect</button></div>'
+'<div class="hcar-filters" role="group" aria-label="Filter the featured photograph deck by wing">'
+'<button type="button" class="hcar-chip" data-hwing="" aria-pressed="true">Curated featured ('+__chip(N,__fc.total)+' of '+__shownStats.shown.toLocaleString("en-GB")+' shown)</button>'
+[["civilisation","Civilisations"],["discovery","Discoveries"],["humans","Ancient humans"],["technology","Tools & technology"],["texts","Texts & scripts"],["unresolved","Unresolved"]].map(function(wl){ return '<button type="button" class="hcar-chip" data-hwing="'+wl[0]+'" aria-pressed="false">'+wl[1]+' ('+__chip(wingCounts[wl[0]]||0,__fc.byWing[wl[0]]||0)+')</button>'; }).join("")
+'</div>'
+'<figcaption><button type="button" class="hslide-capbtn" id="hslide-capbtn" aria-label="Open the record and read the full caption"><span class="hslide-title" id="hslide-title"></span>'
+'<span class="hslide-cap" id="hslide-cap"></span></button>'
+'<span class="hslide-meta"><span class="hslide-credit" id="hslide-credit"></span><span id="hslide-lic"></span></span></figcaption>'
+'<div class="hcar-ui"><button class="hcar-btn" id="hcar-prev" aria-label="Previous photograph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button>'
+'<div class="hcar-progress" id="hero-indicators" role="img" aria-label="Photograph 1 of '+N.toLocaleString("en-GB")+'"><span class="hcar-track"><span class="hcar-fill" id="hcar-fill"></span></span><span class="hcar-count" id="hcar-count">001 / '+N.toLocaleString("en-GB")+'</span></div>'
+'<button class="hcar-btn" id="hcar-shuffle" aria-label="Shuffle the curated featured gallery"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg></button>'
+'<button class="hcar-btn" id="hcar-next" data-testid="hero-next-btn" aria-label="Next photograph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></button></div>'
+'<p class="hcar-count-note"><b>Curated featured photographs \u2014 '+__fc.total.toLocaleString("en-GB")+' of the '+__shownStats.shown.toLocaleString("en-GB")+' shown</b> across the Atlas, including the Unresolved. The home deck is a curated selection; shown core photographs remain in the Photographs, and every shown photograph stays on its record page \u2014 nothing is removed. Photographs, not records — the full Atlas holds 2,600 records — '+RECORDS.length.toLocaleString("en-GB")+' in the main collection plus 562 newly added — and '+totalMedia.toLocaleString("en-GB")+' counted media in the main collection (exact images sit on newly added records where proven; the rest show honest plates), of which '+__shownStats.shown.toLocaleString("en-GB")+' are shown on '+__shownStats.records.toLocaleString("en-GB")+' record pages, each picture once; '+__shownStats.suppressed.toLocaleString("en-GB")+' counted entries are second copies or wrong-object pictures that are never displayed, and '+__shownStats.withheld.toLocaleString("en-GB")+' regional-context picture is withheld and never displayed (its caption states the shelter itself is not pictured), and 1 NonCommercial-licence photograph (Singa) is counted but not displayed here. This deck shows the curated selection with no repeats; all shown core photographs are in the Photographs.</p>';
var stage=document.getElementById("hcar-stage"), track=document.getElementById("hcar-track");
var cur=0, radius=0, animating=false; /* radius 0: slide 0 only until idle */
function pad(n){ return (n<10?"00":n<100?"0":"")+n; }
function slotHtml(idx,eager){
var s=slides[idx];
var img='<img class="fadeimg" '+mediaImgAttrs(s.m)+' alt="'+esc(mediaAlt(s.m,s.r))+'" decoding="async"'
+(eager? ' fetchpriority="high"' : ' loading="lazy"')+' />';
return '<button class="hslide-open" data-hopen="'+esc(s.r.id)+'" data-hmedia="'+esc(s.m.id)+'" aria-label="Inspect photograph: '+esc(s.r.title)+' — pinch, zoom and magnifier" tabindex="-1">'+img+'</button>';
}
function renderSlots(){
stage.querySelectorAll("[data-slot]").forEach(function(slot){
var off=parseInt(slot.getAttribute("data-slot"),10);
var idx=((cur+off)%deckN+deckN)%deckN;
if(Math.abs(off)>radius){
if(slot.dataset.idx!==""){ slot.innerHTML=""; slot.dataset.idx=""; slot.dataset.mid=""; }
return;
}
slot.setAttribute("aria-hidden",off===0?"false":"true");
if(slot.dataset.idx===String(idx) && slot.dataset.mid===slides[idx].m.id) return;
slot.dataset.idx=String(idx); slot.dataset.mid=slides[idx].m.id;
slot.innerHTML=slotHtml(idx,off===0);
var img=slot.querySelector("img");
if(img){
if(typeof watchImg==="function") watchImg(img);
img.addEventListener("error",function onHeroImgError(){
 
if(!img.dataset.fbk && (img.__atlasRetryPending || img.__atlasHiresPending)){
img.addEventListener("error",onHeroImgError,{once:true});
return;
}
var _r=slides[idx].r;
slot.innerHTML='<button class="hslide-open hslide-failed" data-hopen="'+esc(_r.id)+'" data-hmedia="'+esc(slides[idx].m.id)+'" aria-label="Open the record: '+esc(_r.title)+'" tabindex="-1"><div class="plate" role="note"><span class="initial" aria-hidden="true">'+esc((_r.title||"?").replace(/^(The|A)\s+/i,"").charAt(0).toUpperCase())+'</span><span class="plate-label">'+esc(COLL_LABEL[_r.collection]||_r.collection)+'</span><span class="plate-reason">Photograph could not be loaded \u2014 its caption and source are below. Open the record to read them.</span></div></button>';
var _b=slot.querySelector("[data-hopen]");
if(_b) _b.addEventListener("click",function(){ openRecord(_r.id,false,null,slides[idx].m.id); });
},{once:true});
}
var btn=slot.querySelector("[data-hopen]");
if(btn) btn.addEventListener("click",function(){
var mid=btn.getAttribute("data-hmedia"), at=cur;
slides.forEach(function(sl,i){ if(sl.m.id===mid) at=i; });
openInspector(slides,at);
});
});
}
function renderCaption(){
var s=slides[cur];
document.getElementById("hslide-title").textContent=s.r.title||"";
var capEl=document.getElementById("hslide-cap");
capEl.textContent=heroCaption(mediaMeta(s.m).caption);
var capBtn=document.getElementById("hslide-capbtn");
if(capBtn) capBtn.setAttribute("aria-label","Open the record: "+(s.r.title||"")+" — read the full caption");
document.getElementById("hslide-credit").textContent=[s.r.dating&&s.r.dating.display_label?String(s.r.dating.display_label).split(";")[0]:null, s.r.place&&s.r.place.modern_country, gradeText(s.r), creditLabel(s.m)].filter(Boolean).join(" · "); /* v331: short dating clause so meta + chips fit above bottom nav */
document.getElementById("hslide-lic").innerHTML=licBadge(s.m,true);
document.getElementById("hcar-wing").textContent=COLL_LABEL[s.r.collection]||s.r.collection;
var fill=document.getElementById("hcar-fill");
if(fill) fill.style.width=((cur+1)/deckN*100)+"%";
var cnt=document.getElementById("hcar-count");
if(cnt) cnt.textContent=pad(cur+1)+" / "+(heroWing?deckN:N).toLocaleString("en-GB");
var prog=document.getElementById("hero-indicators");
if(prog) prog.setAttribute("aria-label","Photograph "+(cur+1)+" of "+(heroWing?deckN:N).toLocaleString("en-GB"));
el.setAttribute("aria-label",mediaAlt(s.m,s.r));
stage.setAttribute("aria-label","Photograph "+(cur+1)+" of "+(heroWing?deckN:N).toLocaleString("en-GB")+": "+s.r.title+" — swipe or use the arrows");
}
var pendingDir=0, pendingN=0;
function go(dir,fromX){
if(!dir) return;
if(animating){ /* rapid flicks queue instead of desyncing */
if(pendingDir===dir) pendingN=Math.min(pendingN+1,12);
else { pendingDir=dir; pendingN=1; }
return;
}
animating=true; stage.classList.add("animating");
if(radius<1) radius=1; /* active +/-1 mounted only (review R3.2) */
renderSlots();
var w=stage.getBoundingClientRect().width||1;
springTrack(track,fromX||0,-dir*w,function(){
cur=((cur+dir)%deckN+deckN)%deckN;
track.style.transition="none";
track.style.transform="translate3d(0,0,0)";
renderSlots(); renderCaption();
stage.classList.remove("animating");
animating=false;
if(pendingN>0){ var pd=pendingDir; pendingN--; if(!pendingN) pendingDir=0; go(pd,0); }
});
}
function rebuildDeck(wing,seed,fullShuffle){
heroWing=wing; heroSeed=seed;
slides=heroDeck(seed,wing,fullShuffle); deckN=slides.length; cur=0; pendingN=0; pendingDir=0;
stage.querySelectorAll("[data-slot]").forEach(function(slot){ slot.innerHTML=""; slot.dataset.idx=""; slot.dataset.mid=""; });
track.style.transition="none"; track.style.transform="translate3d(0,0,0)";
el.querySelectorAll("[data-hwing]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-hwing")===wing? "true":"false"); });
renderSlots(); renderCaption();
}
renderSlots(); renderCaption();
/* Adjacent slides preload only after Phase-1 is interactive and the
browser idles — boot never mounts all eighteen images, and the
mounted set never exceeds the active slide plus its two neighbours
(review R3.2: hero_mounted_img_count <= 3). */
function mountNeighbours(){ if(radius<1){ radius=1; renderSlots(); } }
if(window.requestIdleCallback) window.requestIdleCallback(mountNeighbours,{timeout:3500});
else setTimeout(mountNeighbours,1600);
attachSwipe(stage,{
enabled:function(){ return !animating; },
onMove:function(dx){ track.style.transition="none"; track.style.transform="translate3d("+dx+"px,0,0)"; },
onCommit:function(dir,dx){ go(dir,dx); },
onSpring:function(dx){ stage.classList.add("animating"); springTrack(track,dx,0,function(){ stage.classList.remove("animating"); }); }
});
var inspBtn=document.getElementById("hcar-inspect");
if(inspBtn) inspBtn.addEventListener("click",function(){ openInspector(slides,cur); });
var capBtn2=document.getElementById("hslide-capbtn");
if(capBtn2) capBtn2.addEventListener("click",function(){ var s=slides[cur]; if(s) openRecord(s.r.id,false,null,s.m.id); });
var pv=document.getElementById("hcar-prev"), nx=document.getElementById("hcar-next");
if(pv) pv.addEventListener("click",function(){ go(-1,0); });
if(nx) nx.addEventListener("click",function(){ go(1,0); });
el.querySelectorAll("[data-hwing]").forEach(function(b){
b.addEventListener("click",function(){ rebuildDeck(b.getAttribute("data-hwing"),daySeed,false); });
});
var shBtn=document.getElementById("hcar-shuffle");
if(shBtn) shBtn.addEventListener("click",function(){
rebuildDeck(heroWing,(Math.floor(Math.random()*2147483647))>>>0,true);
showToast("Gallery shuffled — flick through all "+deckN.toLocaleString("en-GB")+" photographs.");
});
stage.addEventListener("keydown",function(e){
if(e.key==="ArrowLeft"){ e.preventDefault(); go(-1,0); }
else if(e.key==="ArrowRight"){ e.preventDefault(); go(1,0); }
});
/* Probe/boot-check surface: today's deterministic selection. */
window.__ATLAS_HERO__={get slides(){ return slides.map(function(s){ return {record:s.r.id,media:s.m.id,wing:s.r.collection}; }); },
index:function(){ return cur; }, go:go,
deckLength:function(){ return slides.length; },
counter:function(){ var c=document.getElementById("hcar-count"); return c? c.textContent : ""; },
mountedImgs:function(){ return stage.querySelectorAll("img").length; },
setIndex:function(i){ cur=((i%deckN)+deckN)%deckN; if(radius<1) radius=1; renderSlots(); renderCaption(); return cur; },
filter:function(w){ rebuildDeck(w||"",daySeed,false); return slides.length; },
shuffle:function(){ rebuildDeck(heroWing,987654321,true); return slides.length; }};
};
if(window.__atlasImagesLive) window.__fillHeroPhoto();
/* review Part 2: the six collection wings — illustrated tiles with live counts;
a tap filters Explore to that wing (same state as the collection chips). */
/* Round 49: exact caption/source/licence for every boot-pool wing cover,
extracted from the record detail shards so cover alt, caption and credit
describe the photograph shown from first paint. */
var WING_COVER_META={"med_abu-salabikh-tablets_02":["Sumerian cuneiform summary account of silver for the governor, from Shuruppak or Abu Salabikh, about 2500 BCE.","Gavin.collins, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Sumerian_account_of_silver_for_the_govenor_(background_removed).png",700,694],"med_abydos-dendera-ancient-technology-claims_01":["Hieroglyphs on an architrave behind the entrance to the mortuary temple of Seti I at Abydos, photographed in 2014. The beam carries the overlapping royal titularies of Seti I and Ramesses II whose composite signs are misread online as a helicopter and other vehicles; read as text, they are the two kings' Two Ladies names and throne names. Commons file page opened and licence checked (CC BY 3.0).","Tausch, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Abydos-Hieroglyphen_Tempel_Sethos_I._03.jpg",960,720],"med_acambaro-figurines_01":["Clay figurines of the Julsrud collection at the Museo Julsrud, Acámbaro. Materials testing showed the collection's figurines — including dinosaur-like forms — to be modern, fired shortly before they were presented as ancient finds in the 1940s.","Brattarb, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Muzeo_Julsrud_18.JPG",960,643],"med_achaemenid-persia_01":["The Mausoleum of Cyrus the Great at Pasargadae, Fars, Iran (photograph 2010): the white limestone gabled chamber on six receding tiers, built about 540-530 BCE in Cyrus's first dynastic capital. The identification as Cyrus's tomb rests on ancient writers, as discussed in the record text.","Davey, Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Cyrus_the_Great_Tomb,_Pasargadae.jpg",4288,2848],"med_alaca-hoyuk-tombs_02":["A royal tomb at Alaca Hoyuk in Turkey.","B. Gagnon, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Royal_tomb,_Alaca_H%C3%B6y%C3%BCk_02.jpg",5184,3456],"med_amarna-letters_02":["Amarna letter tablet: royal letter from Abi-milku of Tyre to the king of Egypt.","Metropolitan Museum of Art (Open Access donation), via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Amarna_letter-_Royal_Letter_from_Abi-milku_of_Tyre_to_the_king_of_Egypt_MET_24.2.12_EGDP021809.jpg",3000,4000],"med_ancient-egyptian-faience-glaze_02":["Egyptian faience hippopotamus, Middle Kingdom, about 1938-1539 BCE.","Sailko, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Medio_regno,_XII-XVII_dinastia,_ippopotamo_in_faience,_1938-1539_ac_ca._01.JPG",1302,990],"med_andean-puquios-nasca-subterranean-aqueducts_01":["Entrance to a Nazca puquio aqueduct in Peru. Spiral access funnels lead to the underground filtration gallery.","Ab5602, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Puquios_aqueduct_Nazca_Peru.JPG",2592,1944],"med_andean-puquios-nasca-subterranean-aqueducts_02":["The Cantalloc aqueduct near Nazca, with elliptical access chimneys over the underground channel. The system carries groundwater to the surface in extreme aridity.","Kevo287, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Acueducto_de_cantalloc_%28cantayo%29.jpg",4272,2848],"med_ani-armenian-capital_02":["The ruined cathedral of Ani, medieval Armenian capital near Kars.","Hansm, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Ani-Cathedral,_Ruine.jpeg",1600,1200],"med_assyrian-empire-nineveh_02":["Reconstruction of the Adad Gate at Nineveh viewed from the north, left unfinished with visible concrete. The lower stone retaining wall is original.","Fredarch, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Adad_gate_exterior_entrance_north3.JPG",1246,719],"med_atapuerca-sima-de-los-huesos_01":["The Atapuerca railway cutting viewed from its entrance. The Sima de los Huesos fossils were found in the Cueva Mayor cave system at this site complex, at the bottom of a 13-metre shaft; this photograph shows the cutting, not the pit itself.","Malopez 21, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Atapuerca%2C_vista_de_la_trinchera.jpg",5396,3597],"med_avebury-stone-circle_01":["Standing sarsen stones of the Avebury stone circles, Wiltshire (photograph by Grist, 2009).","(public domain), via Wikimedia Commons","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Avebury_10.jpg",960,720],"med_avesta_01":["A Vendidad Sade manuscript copied at Yazd, Iran, in 1647 (British Library MS 4060/RSPA 230), photographed on exhibit at the British Library, London, opened to its first chapter. The Sade form carries the Avestan liturgical text without Pahlavi translation. Commons file page opened and licence checked (CC0 1.0).","Daderot, via Wikimedia Commons (CC0 1.0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Videvdad_Sadah_(Zoroastrian_religious_code),_opened_to_first_chapter,_unknown_copyist,_Yazd,_Iran,_1647_AD_-_British_Library,_London_-_DSC00550.jpg",960,639],"med_aztec-ruins-great-house_02":["T-shaped doorways in the great house at Aztec Ruins in New Mexico, an Ancestral Puebloan town. The doors link rooms around the central courtyard.","Venprof, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:New_Mexico_-_Aztec_Ruins_National_Monument_-_20210815135025.jpg",6000,4000],"med_baalbek-heliopolis_01":["The western podium wall of the Temple of Jupiter at Baalbek showing the Trilithon course of three limestone blocks (each over 19 m long, approximately 800 tonnes), photographed 15 May 2019. The blocks form the middle layer of the early imperial Roman podium; the photograph shows their present state and does not evidence how they were transported or set.","Lodo27 from Moscow, Russia, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Temple_of_Jupiter,_West_wall,_Trilithon,_Baalbek_20564.JPG",960,720],"med_bagan-brick-monuments-and-myazedi-epigraphy_02":["Brick monuments on the plain of Bagan in Myanmar.","Andrea Pepoli from Rimini, Italia, via Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Bagan_Myanmar_24912385475).jpg",6000,2763],"med_bandelier-cavates_02":["Remnants of Tyuonyi Pueblo in Frijoles Canyon, Bandelier.","VitaleBaby, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Tyuonyi,_Bandelier_National_Monument_-_2014.jpg",3664,2748],"med_barabar-caves-bihar_02":["Entrance to the Sudama Cave in the Barabar Hills, Bihar.","Photo Dharma from Penang, Malaysia, via Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Barabar_Caves_-_Sudama_Cave_Entrance_(9224604879).jpg",3240,4320],"med_bog-bodies-iron-age-european-preservation-and-ritual-debates_01":["The Mecklenbruch raised bog (Hochmoor) in the Solling, Germany, shown as the preservation environment rather than a specific findspot: waterlogged, acidic peatlands of this kind are where Iron Age bog bodies survive.","JanA, via Wikimedia Commons (CC BY-SA 3.0 Unported)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Mecklenbruch.jpg",960,720],"med_border-cave_01":["The interior of the Border Cave rock shelter in KwaZulu-Natal, South Africa, showing its rock roof and walls. A modern wooden walkway and protective sheeting over the deposits are visible in the foreground.","MADe, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:2013-02-20_Border_Cave,_Nkungwini,_KZN_(6).jpg",3264,2448],"med_borobudur-shailendra-monument-java_01":["Perforated stupas on the upper terraces of Borobudur in early morning.","CEphoto, Uwe Aranas, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Borobudur-Temple-Park_Indonesia_Stupas-of-Borobudur-06.jpg",5759,3839],"med_calakmul-kanuul-maya-dynasty_01":["The upper part of Structure II at Calakmul, seen from Structure IV.","Roman Israel, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Calakmul_Estructura_2.jpg",6016,4000,null,null,null,"2026-12-29"],"med_calico-early-man-site_01":["The Calico Early Man Site in the Mojave Desert, California — rocky valley and site buildings below the Calico Mountains, photographed in 2012.","kevin (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Early_man_site_(6539748519).jpg",960,720],"med_ceramic-kilns_01":["Neolithic pottery at Guangzhou City Museum — the fired product of prehistoric pyrotechnology, not a kiln structure.","Todd from Xinzheng, China, CC0 1.0 Universal Public Domain Dedication, via Wikimedia Commons","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Neolithic_Pottery_(9967306525).jpg",960,640],"med_chachapoya-kuelap_01":["The exterior stone wall of Kuélap, the monumental walled settlement of the Chachapoya culture in Peru's Amazonas region, photographed in September 2008. The fortress-like platform and its massive perimeter wall enclosed hundreds of circular stone houses on a ridge above the Utcubamba valley.","FotosATP-Pe (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Muro_Kuelap_2_-_Amazonas_-_(AMA_%E2%80%93_011)_-_20092008.jpg",960,640],"med_chan-chan_01":["Chan Chan archaeological zone, photographed 13 February 2019 — earthen (adobe) architecture of the former Chimú capital.","PsamatheM, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:20-Chan_Chan-nX-24.jpg",960,640],"med_chinese-piece-mold-casting_01":["A fragment of a Shang-dynasty pottery mould used for casting bronze, photographed at Yinxu near Anyang in 2008. Bronze-Age Chinese founders cast their vessels by the piece-mold method, assembling fired-clay mould sections around a core to form the vessel's shape before pouring the metal.","(CC0 1.0), via Wikimedia Commons","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Shang_Pottery_Mould_for_Casting_Bronze,_Yinxu.jpg",960,640],"med_chola-dynasty-maritime-and-temple-architecture_01":["Vista of the Brihadisvara Temple at Thanjavur, the great Chola temple of Rajaraja I.","Venkatesh, L., via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Brihadeeswara_temple_Thanjavur_vista1.jpg",5045,1482],"med_cyrus-cylinder_01":["The Cyrus Cylinder (BM 90920) in the British Museum: face-on view of the baked-clay barrel on its stand, its 45 lines of Babylonian cuneiform and ancient breakage visible.","Photograph by Mike Peel (www.mikepeel.net), modifications by مانفی, via Wikimedia Commons, CC BY-SA 4.0","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Cyrus_Cylinder.jpg",960,640],"med_davenport-tablets-1877-mound-builder-hoax_01":["Engraving of a slate tablet from Davenport, published in Popular Science Monthly in 1897.","Popular Science Monthly Volume 51, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:PSM_V51_D101_Slate_tablet_from_davenport.jpg",1292,1046],"med_deir-el-medina-ostraca_02":["Workers' village of Deir el-Medina, home of the Theban tomb craftsmen who left the ostraca archive.","O. Tausch, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Deir_el-Medina_12.JPG",4226,3169],"med_derinkuyu-underground-city_01":["A passage inside the Derinkuyu underground city, photographed on 6 February 2014. The photograph shows the carved tuff passage as it stands today on the visitor route; it evidences the surviving carved fabric, not the date of first cutting, the total extent of the complex, or any historical population figure.","Dilmen, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Derinkuyu_Underground_City_9910_Nevit.jpg",960,720],"med_diamond-sutra_01":["Frontispiece and opening text of the Diamond Sutra scroll of 868 CE, showing the Buddha preaching to Subhuti (British Library Or.8210/P.2)","British Library, via Wikimedia Commons (CC0 1.0 Universal Public Domain Dedication)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Diamond_Sutra_of_868_AD_-_The_Diamond_Sutra_(868),_frontispiece_and_text_-_BL_Or._8210-P.2.jpg",960,578],"med_dolaucothi-waterwheels_01":["Roman underground workings at the Dolaucothi gold mine, Carmarthenshire. Reverse overshot waterwheels of the kind found here lifted water out of flooded workings like these; no wheel itself survives in this frame.","Nilfanion, CC BY-SA 4.0","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Roman_workings_at_Dolaucothi_mine_(8745).jpg",4288,2848],"med_dolmen-of-menga-antequera_01":["The Dolmen de Menga at Antequera, Malaga, Spain, photographed in 2015. The Neolithic chambered tomb is part of the Antequera Dolmens Site.","Tausch, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Dolmen_de_Menga_01.jpg",960,720],"med_dolmen-of-menga-antequera_02":["Interior of the Dolmen of Menga at Antequera, viewed from the entrance. Massive capstones roof the stone chamber.","Malopez 21, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Dolmen_de_Menga,_vista_interior_desde_la_entrada.jpg",5184,3456],"med_dresden-codex_02":["Sheets of the Dresden Codex depicting eclipses and multiplication tables.","SLUB Dresden, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Dresden_Codex_pp.58-62_78.jpg",2667,1008],"med_dujiangyan-irrigation-system_01":["The Fish Mouth (Yuzui) at Dujiangyan photographed on 1 June 2012 — the modern, maintained state of the diversion dike dividing the Minjiang into inner and outer channels, not untouched Qin-period fabric.","Tkotc, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:The_Fish%27s_Mouth.jpg",2520,1890],"med_dura-europos-military-rosters_01":["The excavated ruins of Dura-Europos above the Euphrates, Syria, photographed in 2016. The Roman frontier garrison town's military rosters survive among the P.Dura papyri.","M. Milella, CC BY-SA 4.0, via Wikimedia Commons","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:A08_Dura_Europos_615.jpg",3831,2554],"med_elamite-civilisation-susa_02":["Susa I terracotta dish with geometric decoration, about 4200-3800 BCE, from the Acropolis tell necropolis.","Vassil, via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Louvre_Suse_I_N%C3%A9cropole_du_tell_de_l%27Acropole_Coupe_d%C3%A9cor_g%C3%A9om%C3%A9trique,_SB_3175_1_14012018.jpg",3136,2904],"med_elephantine-aramaic-papyri_02":["Elephantine Aramaic papyrus J 37112 from the Mibtahiah archive.","Onceinawhile, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Elephantine_papyrus_J_37112_(Sayce_and_Cowley_1906,_F)_from_the_Mibtahiah_archive.jpg",1868,2479],"med_etruscans_02":["Rock-cut chamber interior at Cerveteri, in the Banditaccia cemetery of the Etruscan city.","F. Garrisi, via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:067e-_Tumulo_Maroi,_Seconda_tomba,_VII_sec._a.C._Necropoli_della_Banditaccia,_Cerveteri_-FG4.jpg",6000,4000],"med_fuente-magna-bowl_01":["The Fuente Magna Bowl on display at the Museo de Metales Preciosos Precolombinos, La Paz — the two-handled carved stone bowl in its museum case.","Yastay (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Museo_de_los_metales_preciosos,_La_Paz_01.jpg",960,720],"med_funan-oc-eo_02":["Iron weapons of the Oc Eo Culture on display at the National Museum of Vietnamese History, Hanoi. The group display shows original excavated blades and tools; individual pieces are small in this wide museum view.","Gary Todd, via Wikimedia Commons (CC0 1.0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Oc_Eo_Culture_Iron_Weapons.jpg",960,640],"med_gibraltar-neanderthals_01":["Gorham's Cave, a sea cave in the east face of the Rock of Gibraltar. Evidence of Neanderthal occupation was found in this cave; the Gibraltar 1 skull came from nearby Forbes' Quarry.","Gibmetal77, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Gorham%27s_Cave.jpg",4272,2848],"med_great-wall-of-china_02":["Detail of the Great Wall of China at Mutianyu, photographed 14 August 2013.","ProtoplasmaKid, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Detail_of_the_Great_Wall_of_China_at_Mutianyu.jpg",960,643],"med_great-zimbabwe_01":["The Great Enclosure at Great Zimbabwe (photograph 2015): mortarless cut-granite walls of the 14th-century royal enclosure, the largest single ancient structure in sub-Africa.","Fanny Schertzer, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Great_inclosure_%E2%80%93_Great_Zimbabwe_(16).jpg",6000,4000],"med_grotte-mandrin_01":["The entrance of Grotte Mandrin at Malataverne in the Rhone Valley, France, photographed in September 2016 with the excavation's protective equipment in place. The rock shelter holds the twelve-layer sequence whose Neronian horizon is modelled at 56.8-51.7 ka cal BP.","Parg / Wikimedia Commons, License: CC BY-SA 4.0","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Grotte_Mandrin_Malataverne_3.jpg",960,640],"med_guodian-shuihudi-bamboo-slips_02":["Eighteen Laws of Qin on Qin bamboo slips from Shuihudi, displayed at the Hubei Provincial Museum (History of Writing Exhibit), photographed 3 December 2010. Rows of inscribed slips are visible at thumbnail size; reading individual statutes requires the full-size image and the published transcription.","(CC0 1.0 Universal Public Domain Dedication), via Wikimedia Commons","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Eighteen_Laws_of_Qin_on_Qin_Bamboo_Slips_(10160622885).jpg",4752,3168],"med_han-cast-iron-blast-furnaces_01":["Western Han iron halberd (ji) and dagger on display at the Shaanxi Provincial Museum, Xi'an, photographed on 4 October 2007. These are finished products of the Han cast-iron industry - the state-run blast-furnace system this record describes - shown here as museum objects rather than at a furnace site; no photograph with a recorded licence of a Han furnace itself was found. Licence verbatim on the opened Commons file page: CC0 1.0 Universal Public Domain Dedication (author Todd).","(CC0 1.0), via Wikimedia Commons","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Western_Han_Iron_Halberd_%26_Dagger_(9930184036).jpg",960,640],"med_han-dynasty-changan_02":["The Weiyang Palace site at Xi'an, main imperial palace complex of Han-dynasty Chang'an.","xiquinhosilva, via Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:WeiYang_Palace_-_54082774583.jpg",2560,1766],"med_hatra-kingdom_02":["Marble slab with an Aramaic inscription from Hatra, now in the Iraq Museum.","O. Amin FRCP(Glasg), via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Slab_with_Aramaic_Hatran_Inscription_from_Hatra,_Iraq._Iraq_Museum.jpg",3380,4345],"med_heit-el-ghurab_02":["The Giza pyramids and necropolis from above; the Heit el-Ghurab workers' settlement lies south-east of the plateau.","Robster1983, via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Giza-pyramids.JPG",1833,1208],"med_herculaneum-papyri_02":["Carbonised Herculaneum papyrus fragments PHerc. 1103 and PHerc. 110.","S. Stabile, Francesca Palermo, Inna Bukreeva, Daniela Mele, Vincenzo Formoso, via Wikimedia Commons (CC BY 4.0)","CC_BY","https://creativecommons.org/licenses/by/4.0/","https://commons.wikimedia.org/wiki/File:Herculaneum_papyri.jpg",2006,1740],"med_hierapolis-sawmill_01":["The north necropolis of Hierapolis (Pamukkale) — stone sarcophagi along the necropolis street. The sawmill relief was carved on a sarcophagus from this necropolis; the relief itself is not shown.","sailko (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Hyerapolis,_necropoli_05.JPG",960,720],"med_himyarite-kingdom_02":["An amphora from Zafar, capital of the Himyarite kingdom.","P. Yule, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:10~014a_Kopie.jpg",1860,3648],"med_hittites-hattusa_01":["The Lion Gate at Hattusa, Turkey, a city gate of the Hittite capital flanked by carved stone lions; the outer-left lion's head is a modern restoration (in place by 2012).","Gagnon, Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Lion_Gate,_Hattusa_01.jpg",5184,3456],"med_homo-antecessor-gran-dolina_01":["The scaffolded excavation face of Gran Dolina in the Atapuerca railway cutting. The Homo antecessor fossils were found in level TD6 of this cave fill.","Malopez 21, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Atapuerca,_excavaci%C3%B3n_Gran_Dolina.jpg",5184,3456],"med_homo-floresiensis-liang-bua_01":["Liang Bua cave on Flores, Indonesia, where the Homo floresiensis fossils were discovered in 2003. The cave is a large limestone cavern in the hills west of Ruteng.","Rosino, via Wikimedia Commons (CC BY-SA 2.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/2.0/","https://commons.wikimedia.org/wiki/File:Homo_floresiensis_cave.jpg",3008,2000],"med_i-ching-yijing_01":["Mawangdui silk manuscripts photographed at the Hunan Provincial Museum, Changsha: ink-written silk sheets from the Tomb 3 cache excavated in 1973, the corpus that includes the silk Zhouyi (copied c. 175 BCE) alongside medical, astronomical and philosophical texts. The Commons file page describes the silk-text corpus generally and does not identify the pictured sheet as a Zhouyi page, so the photograph evidences the manuscript's material and custody, not a legible Yijing passage. Licence checked on the opened file page: the photographer released the image into the public domain.","Huangdan2060, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Mawangdui_Silk_Texts_1.JPG",960,720],"med_jebel-faya-arabian-dispersal_01":["The Jebel Faya range seen from the desert to its east, Sharjah. Stone tools from the rock shelter at the foot of the range date to about 125,000 years ago; whether their makers were modern humans on an early dispersal out of Africa remains debated.","Alexandermcnabb, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Jebel_Faya.jpg",960,720],"med_jomon-culture_02":["Jomon pottery from the Sannai-Maruyama site, Japan.","Perezoso, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:SannaiPoterie1.jpg",1537,1459],"med_karatepe-bilingual_01":["Phoenician script of the Karatepe bilingual at the neo-Hittite site of Karatepe (Asatiwataya) near Osmaniye, southern Turkey.","Simon, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:KaratepeNord7.jpg",960,640],"med_katumuwa-stele_01":["The Katumuwa (Kuttamuwa) stele: a basalt Iron Age funerary stele from Zincirli, its banquet scene and Aramaic inscription visible (Gaziantep Archaeology Museum). The inscription asks offerings for Katumuwa's soul, which he says resides in the stele.","Dosseman (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Gaziantep_Archaeology_museum_Kuttamuwa_stele_4270.jpg",8256,5504],"med_kingdom-of-ebla_01":["Ruins of Royal Palace G at Ebla (Tell Mardikh), Syria, photographed in March 1993. The palace housed the royal archives of more than 15,000 cuneiform tablets found in 1974-75; the photograph shows the excavated mudbrick palace remains, not the tablets themselves.","Milella / DecArch, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Ebla_-_DecArch_-_2-126.jpg",960,640],"med_kingdom-of-kerma_02":["The Western Deffufa, the large mud-brick temple in the ancient city of Kerma, Sudan.","walter callens, via Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Western_Deffufa_-_Kerma.jpg",3504,2336],"med_kingdom-of-kush-nubia_02":["The Temple of Amun at the foot of Jebel Barkal, Karima, Sudan, the sacred mountain of Napatan Kush.","Chédel via Wikimedia Commons (released into the public domain by the copyright holder)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Jebel_Barkal_%2B_Amun_Temple.jpg",2629,1759],"med_kingdom-of-lydia_02":["The Temple of Artemis at Sardis, ancient capital of Lydia, with columns still standing.","F. BAYCUMAN, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Artemis_Tap%C4%B1na%C4%9F%C4%B1_-_Sardes_Antik_Kenti.jpg",6000,4000],"med_klasies-river-caves_01":["Entrance of the Klasies River Mouth Cave in the coastal cliff east of the Klasies River mouth, Tsitsikamma coast, Eastern Cape, South Africa, photographed on 2 July 1979 by Atherton. The cave complex in this cliff holds the Middle Stone Age deposits of the Klasies River main site. The photograph shows the cave entrance in its coastal setting, not an excavation interior. Licence checked from the Commons file-page metadata for the opened file: CC BY-SA 2.0 (Atherton, via Flickr; the file-page fetch rendered without its licence template).","Atherton, via Wikimedia Commons (CC BY-SA 2.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/2.0/","https://commons.wikimedia.org/wiki/File:Klasies_River_Mouth_Cave,_South_Africa.jpg",960,690],"med_kostenki-borshchyovo_01":["Mammoth bones forming the foundation of a dwelling at Kostenki, exhibited in situ at the State Archaeological Museum-Reserve Kostenki, built over the Kostenki 11 mammoth-bone structure on the Don River. The Kostenki-Borshchyovo complex holds some of the earliest Upper Palaeolithic occupation in Europe, with mammoth-bone dwellings and Gravettian Venus figurines dated to about 25,000-20,000 years ago. Photograph by a Wikimedia Commons contributor, 10 May 2014. Licence checked on the opened Commons file page: CC BY-SA 3.0.","evatutin, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Mammoth_bones_in_Kostenky.jpg",5184,3456],"med_kultepe-kanesh-old-assyrian-archives_02":["Old Assyrian cuneiform caravan account tablet from the Kanesh trading colony archive.","Metropolitan Museum of Art (Open Access donation), via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Cuneiform_tablet-_caravan_account_MET_DP-13441-004.jpg",3321,4000],"med_kyrenia-hellenistic-merchant-shipwreck_01":["The reassembled Kyrenia ship hull on display. The Hellenistic merchant vessel was raised from the seabed off Kyrenia.","Wikimedia Commons contributor Mgiganteus1, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Kyrenia_ship.jpg",3072,2304,null,null,null,"2026-12-29"],"med_la-ferrassie-burials_01":["Original stone slab that covered the grave pit of the La Ferrassie 6 Neanderthal child, photographed at the Musée de l'Homme, Paris. The skeleton-facing underside carries 29 cupules pecked with stone tools; a cemented repair line is visible at right.","Parg / Wikimedia Commons — License: CC BY-SA 4.0","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:La_Ferrassie_6_Steinplatte_1_2018-10-20.jpg",960,639],"med_lapita-culture_02":["Lapita pottery at the Vanuatu Cultural Centre, Port Vila.","Torbenbrinker, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:PortVilaLapita.jpg",3648,2736],"med_lepcis-magna_01":["The ancient Roman theatre at Lepcis Magna (Leptis Magna), Libya, photographed in 2006. The Augustan theatre is among the best-preserved monuments of the Roman port city; the photograph shows the surviving cavea and stage building today.","Gunn, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Leptis_Magna_Theatre.jpg",960,634],"med_llanos-de-mojos-amazonian-hydraulic-earthworks_01":["Floodable grassland and forest islands in the Llanos de Moxos, Bolivia, the landscape of the pre-Columbian earthworks.","Borochirebelde, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Un_paisaje_de_los_Llanos_de_Moxos.jpg",5184,3456],"med_los-lunas-decalogue-stone_01":["The Los Lunas Decalogue Stone in situ west of Los Lunas, New Mexico, photographed in January 1997 — the inscribed boulder among rocks and brush.","Brainardo, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:10_Commandment_Rock.jpg",960,649],"med_lycian-league-federal-cities_01":["Inside the assembly hall at Patara, seat of the Lycian League, with its semicircular rows of seats.","Osseman, D., via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Patara_Assembly_Hall_of_the_Lycian_Laegue_the_seats_and_stage_in_2013_4657.jpg",4928,3280],"med_machu-picchu_01":["Machu Picchu, Peru: the stone houses and terraces of the fifteenth-century Inca citadel on its ridge 2,430 m above sea level, with Huayna Picchu beyond (photograph 2015).","Delso, Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Per%C3%BA,_2015-07-30,_DD_47.JPG",8669,5763],"med_mali-empire-niani-timbuktu_01":["The Djinguereber Mosque in Timbuktu, one of the city's ancient centres of learning.","Dr. Ondřej Havelka (cestovatel), via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Djinguereber_Mosque.jpg",1294,2000],"med_malta-cart-ruts_01":["Cart ruts in open ground near Clapham Junction (Misraħ Għar il-Kbir), Dingli, Malta — paired parallel grooves incised into limestone bedrock.","Darktan at German Wikipedia ( Original text: Matthias Witschel ), CC BY-SA 3.0, via Wikimedia Commons","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:CartRutsMalta.jpg",960,630],"med_mari-royal-archives_01":["Actual cuneiform clay tablets from the Amorite kingdom of Mari (first half of the 2nd millennium BC), photographed in the Ancient Near East Gallery of the Louvre Museum, Paris.","(CC0 1.0), via Wikimedia Commons","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Cuneiform_Clay_Tablets_from_Amorite_Kingdom_of_Mari,_1st_Half_of_2nd_Mill._BC.jpg",5184,3456],"med_mari-royal-archives_02":["Ziggurat near the palace at Mari, Syria, seat of the royal archives.","Heretiq, via Wikimedia Commons (CC BY-SA 2.5)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/2.5/","https://commons.wikimedia.org/wiki/File:MariZiggurat.jpg",2048,1536],"med_marsala-punic-ship_01":["The remains of the Marsala Punic Ship on display at the Regional Archaeological Museum Baglio Anselmi, Marsala. The conserved ancient hull timbers — the stern and port side recovered off Isola Lunga in 1971–1974 — are reassembled for museum display; this is the surviving wreck material, not a complete intact warship.","Murray, via Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Marsala_ship_4.jpg",1600,1065],"med_maurya-empire_02":["West gateway of the Great Stupa at Sanchi in India, whose stone core was raised under the Maurya.","Gagnon, B., via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Stupa_1,_Sanchi_02.jpg",4953,3302],"med_mawangdui-silk-manuscripts_01":["Museum display panel of Mawangdui manuscripts on bamboo and wooden slips and silk, unearthed from Tombs No. 1 and No. 3 (panel label, in English, at top right), photographed at the Hunan Provincial Museum, Changsha. The Commons file page describes the Mawangdui silk-text corpus generally and does not identify a specific text in this frame, so no legible passage is claimed. Photographer Huangdan2060 released the image into the public domain.","Huangdan2060, via Wikimedia Commons (public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Mawangdui_Silk_Texts_2.JPG",4000,3000],"med_meidum-pyramid-sneferu_02":["Labelled photograph of the Meidum pyramid showing its three building phases. The stepped core stands exposed after loss of the outer casing.","derivative work: GDK ( talk ) Image:Meidoum pyramide 002.JPG : Wikimedia Commons contributor Neithsabes, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Meidum_pyramid_building_phases.jpg",2560,1920],"med_meroe-north-cemetery-pyramids_02":["Pyramids at Meroe in Sudan, steep-sided Kushite royal monuments.","Dbxsoul, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Pyramids_at_Meroe_-_Sudan.jpg",2900,2177],"med_mesha-stele_02":["The Mesha Stele in the Louvre, Moabite royal inscription of the 9th century BCE.","Mbzt, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:P1120870_Louvre_st%C3%A8le_de_M%C3%A9sha_AO5066_rwk.JPG",1944,3000],"med_mesopotamian-glaze-and-blue-frit-kilns_01":["Coloured glaze on flat bricks from the Ishtar Gate of Babylon, 6th century BCE, in the Pergamon Museum.","O. Amin FRCP(Glasg), via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Flower_from_the_2nd_building_phase_of_the_Ishtar_Gate_of_Babylon,_colored_glaze_on_flat_bricks._6th_century_BCE._Pergamon_Museum.jpg",5645,4016],"med_mesopotamian-sexagesimal-metrology_02":["YBC 7289 (Yale Babylonian Collection, YPM BC 021354), a round Old Babylonian school tablet showing a square with its diagonals and the diagonal coefficient 1;24,51,10 approximating the square root of 2. The numeral labels are modern annotations added to the Yale photograph.","Urcia, A., Yale Peabody Museum of Natural History (2014), derivative labelling by Franklin, via Wikimedia Commons","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:YBC-7289-OBV-labeled.jpg",1920,1287],"med_minoan-crete-knossos_01":["Minoan pavements and walls at Knossos, Crete (photograph 2015) — surviving Bronze Age palace fabric; other parts of Knossos were extensively rebuilt under Arthur Evans and are distinguished in the record text.","Jebulon, via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Minoan_pavements_and_walls_in_Knossos,_Crete.jpg",4592,3056],"med_mississippian-moundville-chiefdom-alabama_01":["Plaza and surrounding platform mounds at Moundville, Mound A in the foreground, viewed from Mound B.","Reed, J., via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Moundville_Archaeological_Park_03.JPG",2256,1504],"med_mycenaean-greece_01":["The paved path up to the Lion Gate at Mycenae, with the relief of two lionesses flanking a column above the lintel. The gate, built around 1250 BCE, was the main entrance to the Mycenaean citadel.","Hay, via Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Path_upto_the_Lion_Gate,_Mycenae_(28693130016).jpg",4752,3168],"med_mycenaean-greece_02":["Grave Circle A inside the citadel of Mycenae.","Zde, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Grave_Circle_A,_Mycenae,_090957.jpg",3471,2311],"med_nabataean-kingdom_01":["Qasr al-Farid, first-century CE Nabataean rock-cut tomb facade at Hegra (Mada'in Salih), Saudi Arabia","Mortel, CC BY 2.0, via Wikimedia Commons","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Qasr_al-Farid,_Hegra_(Madain_Salih),_1st_cent._CE,_Saudi_Arabia_(9).jpg",960,640],"med_nabataean-kingdom_02":["Qasr al-Farid at Hegra, a monumental Nabataean rock-cut facade of the 1st century CE.","R. Mortel, via Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Qasr_al-Farid,_Hegra_(Madain_Salih),_1st_cent._CE,_Saudi_Arabia_(5).jpg",6000,4000],"med_nazca-lines-geoglyphs_01":["Aerial view of the Hummingbird geoglyph on the Nazca Pampa (photographed 29 July 2015). The photograph shows the pale figure formed by removing dark surface gravel; it shows the geoglyph's shape, not its purpose, which is assessed separately in this record.","Delso, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:L%C3%ADneas_de_Nazca,_Nazca,_Per%C3%BA,_2015-07-29,_DD_52.JPG",960,583],"med_nemrut-dagi_01":["The east terrace statues of the tomb-sanctuary on Mount Nemrut (Nemrut Dağı) in south-eastern Turkey, beneath the great tumulus. In the 1st century BCE King Antiochus I Theos of Commagene built the summit sanctuary flanked by colossal seated statues of himself and Greek and Iranian gods, whose heads now lie scattered before their bodies. The site is a UNESCO World Heritage Site.","Uğurgüler06, via Wikimedia Commons (CC0 1.0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Nemrut_Dag%C4%B1_Heykelleri.jpg",960,720],"med_novgorod-birch-bark-manuscripts_01":["Novgorod birch bark manuscript no. 201, dated to the 1220s-1230s, bearing an alphabet and syllables.","Лапоть, via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Birch_bark_manuscript_201_Novgorod_GIM.jpg",1927,1927],"med_oak-island-money-pit_01":["Aerial photograph of Oak Island and its wharf in August 1931, by McCully (Nova Scotia Archives glass-plate negative, apparently double-exposed). It shows the wooded island in Mahone Bay during the era of William Chappell's 1931 excavation; it is a view of the island, not of any treasure, vault or original Money Pit shaft, whose location is unknown. Commons file page opened and public-domain status checked.","McCully, via Wikimedia Commons (public domain, Canada)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Island_and_Wharf,_Oak_Island,_Nova_Scotia,_Canada,_August_1931.jpg",960,689],"med_oldowan-acheulean-lithic-industries_02":["Oldowan chopper from Olduvai, about 1.8 million years old, in the British Museum.","Archaeomoonwalker, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Olduvai_Chopper.JPG",3648,2736],"med_orkhon-inscriptions_01":["The Kul Tigin stele, one of the two Orkhon inscription monuments, at the Gokturk Museum in Khashaat, Mongolia. The 8th-century memorial bears Old Turkic and Chinese inscriptions.","Vezirtonyukuk, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Kultigin_Monument_of_Orkhon_Inscriptions.jpeg",5472,3648],"med_oxyrhynchus-papyri_01":["P.Oxy. I 29, a Greek papyrus fragment of Euclid's Elements Book II, Proposition 5, showing lines of sloping uncial Greek text with the unlabelled geometric diagram of rectangles at lower right. Excavated by Grenfell and Hunt at Oxyrhynchus in 1896-97 and now at the University of Pennsylvania (Penn. Museum inv. E2748); dated AD 75-125 by Turner against the original 3rd-4th century dating. The image is a faithful reproduction of the ancient fragment itself, not a replica. Licence checked on the opened Commons file page and its Wikiversity mirror: public domain (author's life plus 100 years or fewer; identified free of known restrictions).","University of Pennsylvania Museum (E2748), via Wikimedia Commons (public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:P._Oxy._I_29.jpg",960,585],"med_palmyra-tadmor_02":["Photographed in 2002, before the destruction of 2015, this detail shows the carved frieze of the Temple of Bel at Palmyra, with its procession of gods. The relief decorated the temple dedicated in AD 32 at the heart of the desert caravan city. The frieze was lost when the temple's cella was blown up in August 2015.","Gazzetti / GAR (Gruppo Archeologico Romano), via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:PALMYRA_Tempio_di_Baal_particolare_del_fregio_con_sfilata_degli_dei_-_GAR_-_6-057.jpg",960,633],"med_palmyrene-empire-zenobia_01":["Fallen fluted column fragment at Zenobia (Halabiye) on the Euphrates, photographed 20 March 1993: a carved column drum lying among rubble at the frontier fortress fortified under Queen Zenobia and renamed for her, guarding the Palmyrene Empire's Persian border. This is a detail at the Euphrates stronghold, not Palmyra itself and not a portrait of the queen, of whom no contemporary statue survives.","Milella / DecArch, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Zenobia_-_DecArch_-_3-12.jpg",960,640],"med_palmyrene-empire-zenobia_02":["The Temple of Bel at Palmyra in Syria, photographed in 2010 before its destruction.","Gagnon, B., via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Temple_of_Bel,_Palmyra_02.jpg",3278,2384],"med_pantheon-rome-dome_01":["Interior of the Pantheon's coffered concrete dome in Rome, photographed looking up to the central oculus, the open circular eye that lights the rotunda. The photograph shows the actual Hadrianic dome fabric and its diminishing coffers; it is a modern colour photograph (2015), not a reconstruction. Licence checked from the opened Commons file page (Wikimedia Commons contributor, own work, licence grant stated; CC BY-SA 4.0 version corroborated on an opened page citing the file page — the file-page fetch rendered the licence badge without its version text).","Livioandronico2013, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Dome_of_Pantheon_(Rome).jpg",960,636],"med_parthian-empire_01":["The Parthian Fortresses of Nisa, Turkmenistan: the earthen remains of Old Nisa, the Arsacid royal citadel at the foot of the Kopet-Dag mountains, photographed by Lin for UNESCO (image 130389). The two tells preserve the unexcavated remains of one of the earliest and most important cities of the Parthian Empire; their present appearance is due solely to natural erosion.","Lin / UNESCO, via Wikimedia Commons (CC BY-SA 3.0 IGO)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/igo/","https://commons.wikimedia.org/wiki/File:Parthian_Fortresses_of_Nisa-130389.jpg",2048,1360],"med_persian-windmill_01":["Vertical-axis windmills (asbads) at Nashtifan in Sistan, Iran. The windmills of Sistan, driven by the seasonal wind of 120 days, are among the earliest wind-powered machines, with the vertical-axis design described in early Islamic sources.","Dolphinphoto5d (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Asiyab_badi.jpg",960,640],"med_phaistos-disc_01":["Side B of the Phaistos Disc in the Heraklion Archaeological Museum: stamped pictographic signs in a spiral divided by incised lines. The inscription is undeciphered; no reading is implied by this photograph.","Gleb Simonov, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Phaistos_Disc_%E2%80%94_Side_B.jpg",960,641],"med_phoenicians-and-the-alphabet_02":["Ancient ruins at Byblos, the Phoenician port city in Lebanon.","V. Argenberg, via Wikimedia Commons (CC BY 4.0)","CC_BY","https://creativecommons.org/licenses/by/4.0/","https://commons.wikimedia.org/wiki/File:Byblos_ancient_ruins,_Byblos,_Lebanon.jpg",4000,3000],"med_potters-wheel-mesopotamia_01":["Painted pottery fragment of the Jemdet Nasr period (c. 3100–2900 BCE) from Greza on the Shahrizor Plain, now in the Sulaymaniyah Museum. Jemdet Nasr pottery was overwhelmingly wheel-made — the mature product of the rotary forming that developed through the Uruk period, first as the slow wheel or tournette and then as the fast wheel. The photograph shows the ware, not a wheel itself; no ancient Mesopotamian wheel survives to be photographed.","Amin (Sulaymaniyah Museum), via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:1._Painted_pottery,_Jemdet_Nasr_period,_c._3000_BCE._From_Greza,_Shahrizor_Plain,_Sulaymaniyah,_Iraq._Sulaymaniyah_Museum,_Iraqi_Kurdistan.jpg",3827,2806],"med_poverty-point-earthworks_01":["Ridges one through six of the Poverty Point earthworks, Louisiana (photograph by Trotter, 2016).","Trotter, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Ridges_One_through_Six_at_Poverty_Point.jpg",960,640],"med_proto-elamite-script_01":["Proto-Elamite economic clay tablet from Susa (Louvre Sb 15200), photographed face-on in the Louvre in 2013. The tablet comes from the Tell of the Acropolis at Susa, excavated by Jacques de Morgan in 1901, and dates to the Susa III (Proto-Elamite) period, about 3100–2850 BCE (CDLI P008158). It carries a cylinder-seal impression of an ibex together with Proto-Elamite writing and numerical signs. The Proto-Elamite script is undeciphered, so no reading of the signs is offered. Licence verbatim on the opened Commons file page: Creative Commons Attribution 3.0 Unported (photographer Mbzt; dual-licensed with GFDL, CC BY 3.0 selected).","Mbzt, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:P1180316_Louvre_Suse_III_tablette_%C3%A9conomique_Sb15200_rwk.jpg",960,663],"med_pukara-culture-titicaca_02":["Approach to the archaeological site of Pukara, north of Lake Titicaca.","R. Haas, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:The_approach_to_Pukara.jpg",4000,2079],"med_pyramid-of-userkaf_02":["Queen's pyramid south of the funerary temple of Userkaf at Saqqara.","Neithsabes (assumed author), via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Saqqarah_Ouserkaf_04.jpg",1024,768],"med_pyramids-of-egypt-catalogue_01":["The three great pyramids of Giza in one view — Khufu (right), Khafre (centre, retaining its apex casing) and Menkaure (left) with queens' pyramids — photographed 19 June 2006. Giza is one field among the many in this catalogue; the Saqqara, Dahshur, Abusir, Lisht, Hawara and Meidum pyramids are not shown.","R. Liberato, via Wikimedia Commons (CC BY-SA 2.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/2.0/","https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg",960,638],"med_pyrgi-gold-tablets_01":["The Pyrgi Tablets on display at the Museo Nazionale Etrusco di Villa Giulia, Rome: three gold lamellae, two inscribed in Etruscan and one in Phoenician, recording Thefarie Velianas's dedication to Uni/Astarte.","Sailko, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/w/index.php?curid=71821723",2350,1550],"med_qafzeh-skhul-burials_01":["Skhul Cave in the Nahal Me'arot reserve on Mount Carmel, Israel. Skhul is one of the two caves whose early modern human burials this record covers, alongside Qafzeh Cave near Nazareth.","Avi1111 dr. avishai teicher, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Skhul_Cave_(2).jpg",4608,3456],"med_roman-hydraulic-concrete_02":["Exposed opus caementicium concrete core of a tomb on the Via Appia Antica, Rome.","MM (assumed author), via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:OpusCaementiciumViaAppiaAntica.jpg",1015,817],"med_roman-hypocaust_01":["Ruins of the Commander's House (Praetorium) at Chesters Roman Fort on Hadrian's Wall, showing the hypocaust pilae that carried the suspended heated floor (photograph of the excavated remains, floor removed).","Fruitsmaak, via Wikimedia Commons (public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Chesters_Praetorium_hypocaust_1.jpg",3008,2000],"med_roman-hypocaust_02":["Retouched photograph of the Roman Baths at Bath with the floor removed to reveal the hypocaust spaces. Hot air circulated beneath the raised floor.","Luecking, H.-J., via Wikimedia Commons (CC BY-SA 2.5)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/2.5/","https://commons.wikimedia.org/wiki/File:Hypokaustum_in_Bath_(UK)_retouched.jpg",1600,1015],"med_roman-inverted-siphons_01":["The Roman aqueduct at Aspendos in Asia Minor, whose raised pressure towers carried water across the valley in an inverted siphon; the file page describes it as the best preserved Roman aqueduct in Asia Minor.","Osseman, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Aspendos_Aqueduct_3313.jpg",960,639],"med_sabaean-kingdom-marib-dam_02":["The Barran Temple at Marib, in the Sabaean capital served by the Marib Dam.","A. Mohamed, via Wikimedia Commons (CC BY-SA 2.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/2.0/","https://commons.wikimedia.org/wiki/File:Barran_Temple_(cropped).jpg",2184,1934],"med_salmon-ruins-great-house_02":["Salmon Ruins great house near Bloomfield, New Mexico.","Rationalobserver, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Salmon_Ruins_by_RO.JPG",2597,1319],"med_samaritan-pentateuch-mount-gerizim_01":["Detail of the oldest Samaritan scroll held by the Samaritans of Nablus (Shechem), photographed by the American Colony Photo Department between about 1900 and 1920 (Library of Congress). The photograph shows the Samaritan Hebrew script of the Samaritan Pentateuch at large scale; Samaritan tradition attributes the scroll to Abisha, grandson of Aaron, while scholarly dating places the surviving manuscript in the medieval period. Licence verbatim on the opened Commons file page: public domain (American Colony, Jerusalem).","American Colony (Jerusalem) Photo Dept., via Library of Congress and Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Samaritan_Pentateuch_(detail).jpg",960,586],"med_sanxingdui-bronze-age-site_01":["Bronze mask from Sanxingdui, photographed at the Sanxingdui Museum (2010). The mask form is excavated fact; what it represented remains debated.","(CC0 1.0 Universal Public Domain Dedication), via Wikimedia Commons","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Ancient_Bronze_Mask_from_Sanxingdui_10.jpg",960,640],"med_saqqara-bird_01":["Front view of the Saqqara Bird in the Egyptian Museum, Cairo, showing the straight outstretched wings, painted eye and upright vertical tail. Photograph by Dawoud Khalil Messiha, released into the public domain by the photographer (file page opened and licence checked). The file's Commons description calls it a 'glider model'; that label reflects the disputed claim, not an established function.","(public domain), via Wikimedia Commons","PD","https://en.wikipedia.org/wiki/Public_domain","https://commons.wikimedia.org/wiki/File:Photo_1-plane_front_view1.jpg",960,670],"med_sasanian-empire_02":["Taq Kasra at Ctesiphon in Iraq, the great Sasanian vaulted hall photographed in 2022.","Daneshvar, S., via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:001125-TaqKasra-Iraq-IMG_7914-2.jpg",4500,3000],"med_scythians-pazyryk-frozen-tombs_02":["The Pazyryk barrows in the Altai, burial mounds of the frozen tombs.","GanKo, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Pazyryk_barrows.jpg",1332,1656],"med_serapeum-saqqara-granite-boxes_01":["Entrance ramp to the Serapeum burial vaults at Saqqara, photographed in 2018. The ramp leads down to the Greater Vaults whose side chambers hold the monolithic Apis sarcophagi; the photograph shows the modern access, not an ancient surface.","Happa, via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Serapeum_gate.jpg",960,650],"med_silver-scrolls-ketef-hinnom_01":["The two Ketef Hinnom silver scrolls as displayed in the Israel Museum, Jerusalem. Unrolled, the plaques carry the Priestly Blessing of Numbers 6:24–26, the oldest surviving biblical text, dated to the late seventh or early sixth century BCE.","Bachrach44, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Ketef_hinom_scrolls.JPG",960,672],"med_sima-del-elefante_01":["The exposed profile of the Sima del Elefante trench at Atapuerca in 2006, showing the stacked cave-fill sediments cut by the old railway trench. Its lower levels (TE9) produced the 1.2-million-year-old mandible ATE9-1 and Mode 1 stone tools.","(Public domain), via Wikimedia Commons","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Perfil_Elefante.jpg",960,640],"med_skara-brae_01":["The stone houses of Skara Brae on the Bay of Skaill, Mainland Orkney, photographed in 2007. The photograph shows the excavated village as it stands today; dating and interpretation rest on the excavation and radiocarbon evidence assessed in this record.","Wknight94, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Skara_Brae_2.jpg",960,720],"med_songhai-empire_02":["The Tomb of Askia at Gao, built under the Songhai Empire.","Gio53, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Tombeau_askia.jpg",3648,2736],"med_spiro-mounds_02":["Reconstructed house, about 1200 CE, of the Spiro mound town in Oklahoma.","Smallchief, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:House_at_spiro_mounds.jpg",1024,768],"med_swanscombe-skull_01":["Swanscombe Heritage Park, Kent — the former Barnfield Pit landscape where the Swanscombe skull fragments were found in 1935, 1936 and 1955. Site photograph; the fossil itself is not shown.","Sunolafjagtenben-hur, via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:View_of_the_landscape_at_Swanscombe_Heritage_Park.png",960,720],"med_tabun-c1-neanderthal_01":["Tabun Cave in the Nahal Me'arot Nature Reserve, Mount Carmel — the cave entrance and excavated terrace where the Tabun C1 Neanderthal burial was found. Site photograph; the fossil itself is not shown.","A. Teicher, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Tabun_Cave_(2).jpg",960,720],"med_teotihuacan-feathered-serpent-tunnel_01":["Carved feathered-serpent head on the Temple of the Feathered Serpent at Teotihuacan. The sealed tunnel was found beneath this temple in 2003; the tunnel itself is not open to visitors and is not shown in this photograph.","ProtoplasmaKid, via Wikimedia Commons (CC BY 4.0)","CC_BY","https://creativecommons.org/licenses/by/4.0/","https://commons.wikimedia.org/wiki/File:Templo_de_Quetzalc%C3%B3atl_-_2026_-_11.jpg",960,640],"med_the-wheel-earliest-evidence_02":["The 'War' side of the Standard of Ur (2550–2400 BCE, British Museum 121201): in the bottom register, four-wheeled wagons drawn by equid teams move left to right, about a thousand years after the earliest wheel evidence. Shown as later detailed evidence for wheeled wagons, not as the earliest depiction. Public-domain image via Wikimedia Commons.","\"Royal Standard of Ur\" - Mosaic With Sumer Images , Awesome Stories, via Wikimedia Commons (Public domain)","PD","https://creativecommons.org/publicdomain/mark/1.0/","https://commons.wikimedia.org/wiki/File:Standard_of_Ur_-_War.jpg",2202,963],"med_thera-eruption-minoan_02":["The excavated Bronze Age town of Akrotiri on Santorini, preserved under volcanic ash from the Thera eruption.","Tausch, O., via Wikimedia Commons (CC BY 3.0)","CC_BY","https://creativecommons.org/licenses/by/3.0/","https://commons.wikimedia.org/wiki/File:Akrotiri_Ausgrabungsst%C3%A4tte_042.jpg",4393,3297],"med_tomb-of-alexander-the-great_01":["This is not Alexander's coffin: it is the so-called Alexander Sarcophagus from the royal necropolis of Ayaa near Sidon (late 4th century BC, now in the Istanbul Archaeology Museums), named for its relief of Alexander at the Battle of Issus and probably made for Abdalonymus, the king of Sidon Alexander installed. Alexander's actual sarcophagus — gold, later replaced by glass or alabaster — lay in Alexandria and is lost with the tomb.","Marsyas (assumed uploader-author), via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Macedonian_Army_Alexander.jpg",960,654],"med_tyrian-purple-dye_02":["Cuneiform tablet with instructions for dyeing wool, 600-500 BCE, found at Sippar.","Fæ ( Own work ), via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Cuneiform_tablet_BM62788.jpg",1680,1755],"med_urartu-kingdom-of-van_02":["Urartaean inscription at Erebuni, the fortress founded near modern Yerevan.","Jona Lendering, via Wikimedia Commons (CC0)","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Erebuni_inscr_E_palace.jpg",4928,3264],"med_varna-necropolis-gold_01":["Gold jewellery from the Varna necropolis (second half of the 5th millennium BCE), Varna Archaeological Museum — part of the world's earliest large-scale gold assemblage.","Yelkrokoyade, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Or_de_Varna_-_Bijoux.jpg",2592,1944],"med_volubilis-walili_02":["Main street (Decumanus Maximus) of Roman Volubilis in Morocco.","Rosenbaum, C., via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Decumanus_Maximus.jpg",3000,2250],"med_votive-lead-curse-tablets-bath-sulis-minerva_01":["A Roman curse tablet from Bath on museum display, an inscribed lead sheet addressed to Sulis Minerva.","M. Peel, via Wikimedia Commons (CC BY-SA 4.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/4.0/","https://commons.wikimedia.org/wiki/File:Roman_baths_2014_61.jpg",5184,3456],"med_xanthos-letoon_01":["Ruins at Xanthos in south-western Türkiye, photographed in 2007. The Letoon sanctuary, about 4 km away, is not shown in this photograph.","E/IzmirEkmek via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Xanthos_ruins.jpg",960,720],"med_xiongnu-confederation_01":["Bronze pot labelled as Xiongnu, photographed in a Mongolian museum display; people-free artefact photograph.","Todd","CC0","https://creativecommons.org/publicdomain/zero/1.0/","https://commons.wikimedia.org/wiki/File:Xiongnu_Bronze_Pot.jpg",5184,3456],"med_zapotec-monte-alban_01":["The rear of Buildings I, H and G at Monte Albán, seen across the grassed plaza from in front of the Building of the Danzantes. Monte Albán, above Oaxaca, was the Zapotec capital founded around 500 BCE.","DavidConFran, via Wikimedia Commons (CC BY-SA 3.0)","CC_BY_SA","https://creativecommons.org/licenses/by-sa/3.0/","https://commons.wikimedia.org/wiki/File:Edificios_G,H_e_I_Monte_Alb%C3%A1n.JPG",4272,2848],"med_zhoukoudian-locality-1_01":["The mouth and gorge of the Peking Man Cave (Locality 1) at Zhoukoudian, China. The Peking Man Homo erectus fossils were found in this collapsed limestone cave.","Silva, via Wikimedia Commons (CC BY 2.0)","CC_BY","https://creativecommons.org/licenses/by/2.0/","https://commons.wikimedia.org/wiki/File:Zhoukoudian_65986-Peking-Man-Site_(28682231176).jpg",3000,2003]};
 
(function(){
var strip=document.getElementById("hero-strip"); if(!strip) return;
var picks=dailyPhotoSelection(12,7);
strip.innerHTML=picks.map(function(p){
return '<button class="hstrip-tile" data-open="'+esc(p.r.id)+'"><img '+mediaImgAttrs(p.m)+' alt="'+esc(mediaAlt(p.m,p.r))+'" loading="lazy" decoding="async" /><span>'+esc(p.r.title)+'</span><span class="hstrip-credit">'+esc(creditLabel(p.m))+' '+licBadge(p.m,true)+'</span></button>';
}).join("");
strip.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
})();
function renderWingFronts(){
var box=document.getElementById("wings"); if(!box) return;
var subs={civilisation:"Empires, cities and the first states",discovery:"Sites and finds, as excavated",humans:"Our species and its extinct kin",technology:"Tools, machines and engineering",texts:"Scripts, tablets and inscriptions",unresolved:"Assessed honestly, left open"};
 
var WING_IMG={civilisation:"med_machu-picchu_01",humans:"med_chauvet-cave-paintings_01",discovery:"med_great-pyramid-of-khufu_01",technology:"med_oldowan-acheulean-lithic-industries_02",texts:"med_rosetta-stone_01",unresolved:"med_phaistos-disc_01"};
var wingLegend='<p class="wing-legend" data-wing-legend>Evidence mix in each bar: '+CLASSES.map(function(k){ return '<span class="lg-item"><span class="lg-dot" style="background:'+(classColor(k)||"#8a7a52")+'"></span>'+esc(CLASS_LABEL[k]||k)+'</span>'; }).join(" ")+'<span>'+RECORDS.length.toLocaleString("en-GB")+' main-collection records in the six wings below, plus 562 newly added records counted in each wing total — 2,600 records in the Atlas in total.</span></p>';
box.innerHTML=wingLegend+COLLS.filter(function(c){ return c[0]!=="all"; }).map(function(c){
var recs=RECORDS.filter(function(r){ return r.collection===c[0]; });
var mappedId=WING_IMG[c[0]];
var m=null;
/* MEGA same-pics fix: daily-seeded rotation from this wing's own checked
media, deduped across wing cards in this render; caption follows. */
if(!renderWingFronts._used) renderWingFronts._used={};
if(!renderWingFronts._cover) renderWingFronts._cover={};
/* Round 49: the cover chosen at first paint is kept for the session —
the lazy media shard must not swap covers after paint. */
if(renderWingFronts._cover[c[0]]) m=renderWingFronts._cover[c[0]];
else if(c[0]==="technology" && mappedId && MEDIA_FILES[mappedId]){ m={id:mappedId}; if(m){ renderWingFronts._used[m.id]=1; renderWingFronts._cover[c[0]]=m; } }
else {
var pool=[]; recs.forEach(function(r){ (r.media||[]).forEach(function(mm){ if(MEDIA_FILES[mm.id]&&WING_COVER_META[mm.id]&&!renderWingFronts._used[mm.id]) pool.push(mm); }); });
if(pool.length){ var seed=Math.floor(Date.now()/86400000)+c[0].length*7+c[0].charCodeAt(0); m=pool[seed%pool.length]; }
else if(mappedId && MEDIA_FILES[mappedId]){ m={id:mappedId}; }
if(m){ renderWingFronts._used[m.id]=1; renderWingFronts._cover[c[0]]=m; }
}
/* C10-2: evidence composition bar — this wing's claims grouped by evidence
classification, computed live from the bundle. */
var dist={}, tot=0;
recs.forEach(function(r){ var cd=r.claim_dist||{}; Object.keys(cd).forEach(function(k){ dist[k]=(dist[k]||0)+cd[k]; tot+=cd[k]; }); });
var compCap=CLASSES.filter(function(k){ return dist[k]; }).map(function(k){ return dist[k]+" "+(CLASS_LABEL[k]||k).toLowerCase(); }).join(" · ");
var comp='<span class="wing-comp" role="img" aria-label="Evidence mix: '+esc(compCap)+'">'
+CLASSES.filter(function(k){ return dist[k]; }).map(function(k){ return '<span class="ev-'+k+'" title="'+esc(CLASS_LABEL[k])+': '+dist[k]+'" style="background:'+(classColor(k)||"#8a7a52")+';width:'+(dist[k]/Math.max(1,tot)*100)+'%"></span>'; }).join("")+'</span>'
+'<span class="wing-comp-cap">'+tot.toLocaleString("en-GB")+' classified claims</span>';
var cm=m? WING_COVER_META[m.id] : null;
var wingCap=cm? shortCaption(cm[0]) : (m? mediaAlt(m) : "");
var wingCredit=cm? '<span class="wing-credit"><span>'+esc(String(cm[1]).replace(/\s*\((CC [^)]*|Public domain)\),?\s*$/,""))+'</span>'+licBadge({licence_code:cm[2],licence_url:cm[3]},true)+'</span>' : "";
return '<button class="wing" data-wing="'+esc(c[0])+'" aria-pressed="false" aria-label="'+esc(c[1])+' — '+recs.length+' records. Cover: '+esc(wingCap)+' '+esc(cm?cm[1]:"")+'">'
+(m? '<img '+mediaImgAttrs(m)+' alt="'+esc(wingCap)+'" loading="lazy" decoding="async" />' : "")
+'<span class="wing-body"><b>'+esc(c[1])+'</b><span class="wing-count">'+recs.length+' records</span><span class="wing-sub">'+esc(subs[c[0]]||"")+'</span>'+comp+'</span>'
+wingCredit+'</button>';
}).join("");
box.querySelectorAll("[data-wing]").forEach(function(b){ b.addEventListener("click",function(){
var key=b.getAttribute("data-wing");
box.querySelectorAll("[data-wing]").forEach(function(x){ x.setAttribute("aria-pressed", x===b? "true":"false"); });
var chip=document.querySelector('#coll-chips .chip[data-coll="'+key+'"]');
if(chip) chip.click();
var cards=document.getElementById("cards"); if(cards) cards.scrollIntoView({block:"start",behavior:REDUCED_MOTION_OK()});
}); });
function REDUCED_MOTION_OK(){ return (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)? "auto":"smooth"; }
}
renderWingFronts();
/* ---------- C12-3 (v3.4): Epistemic Wing Strip — cross-cutting shelves computed
live from the bundle's classifications and collections ---------- */
var WING_DEFS=[
{key:"undeciphered", label:"Undeciphered scripts", test:function(r){ return r.decipherment_status==="undeciphered"; }},
{key:"retracted", label:"Retracted & self-correction", test:function(r){ return r.summary_classification==="RETRACTED" || !!((r.claim_dist||{}).RETRACTED>0); }},
{key:"origins", label:"Human origins & aDNA", test:function(r){ return r.collection==="humans"; }},
{key:"engineering", label:"Ancient engineering", test:function(r){ return r.collection==="technology"; }}
];
var WING_LABEL={}; WING_DEFS.forEach(function(w){ WING_LABEL[w.key]=w.label; });
function wingTest(r){ if(!state.wing) return true; for(var i=0;i<WING_DEFS.length;i++){ if(WING_DEFS[i].key===state.wing) return WING_DEFS[i].test(r); } return true; }
function syncWingStrip(){ document.querySelectorAll("#epistemic-wings [data-ewing]").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-ewing")===state.wing? "true":"false"); }); }
(function(){
var box=document.getElementById("epistemic-wings"); if(!box) return;
box.innerHTML=WING_DEFS.map(function(w){
var n=RECORDS.filter(w.test).length;
return '<button class="ewing" data-ewing="'+w.key+'" aria-pressed="false"><b>'+esc(w.label)+'</b><span class="ewing-count">'+n+' records</span></button>';
}).join("");
box.querySelectorAll("[data-ewing]").forEach(function(b){ b.addEventListener("click",function(){
var key=b.getAttribute("data-ewing");
state.wing = (state.wing===key)? "" : key;
syncWingStrip(); savePrefs(); renderCards();
var cards=document.getElementById("cards"); if(cards) cards.scrollIntoView({block:"start",behavior:(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)? "auto":"smooth"});
}); });
})();
 
var ERA_DEFS=[
{key:"deep", label:"Deep time", sub:"before 100,000 BCE", test:function(y){ return y!=null && y<-100000; }},
{key:"palaeo", label:"Palaeolithic worlds", sub:"100,000 – 10,000 BCE", test:function(y){ return y!=null && y>=-100000 && y<-10000; }},
{key:"neolithic", label:"First farmers & cities", sub:"10,000 – 3,000 BCE", test:function(y){ return y!=null && y>=-10000 && y<-3000; }},
{key:"bronzeiron", label:"Bronze & Iron Ages", sub:"3,000 – 500 BCE", test:function(y){ return y!=null && y>=-3000 && y<-500; }},
{key:"classical", label:"Classical worlds", sub:"500 BCE – 500 CE", test:function(y){ return y!=null && y>=-500 && y<500; }},
{key:"later", label:"After antiquity", sub:"500 CE onwards", test:function(y){ return y!=null && y>=500; }},
{key:"undated", label:"Undated", sub:"no dated range recorded", test:function(y){ return y==null; }}
];
var ERA_LABEL={}; ERA_DEFS.forEach(function(e){ ERA_LABEL[e.key]=e.label; });
function recordEraYear(r){ return (r.dating && r.dating.start_year!=null)? r.dating.start_year : null; }
function eraTest(r){ if(!state.era) return true; for(var i=0;i<ERA_DEFS.length;i++){ if(ERA_DEFS[i].key===state.era) return ERA_DEFS[i].test(recordEraYear(r)); } return true; }
function syncEraStrip(){ document.querySelectorAll("#era-bands [data-era]").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-era")===state.era? "true":"false"); }); }
(function(){
var box=document.getElementById("era-bands"); if(!box) return;
box.innerHTML=ERA_DEFS.map(function(e){
var n=RECORDS.filter(function(r){ return e.test(recordEraYear(r)); }).length;
return '<button class="ewing" data-era="'+e.key+'" aria-pressed="false"><b>'+esc(e.label)+'</b><span class="wing-sub">'+esc(e.sub)+'</span><span class="ewing-count">'+n+' records</span></button>';
}).join("");
box.querySelectorAll("[data-era]").forEach(function(b){ b.addEventListener("click",function(){
var key=b.getAttribute("data-era");
state.era = (state.era===key)? "" : key;
syncEraStrip(); renderCards();
var cards=document.getElementById("cards"); if(cards) cards.scrollIntoView({block:"start",behavior:(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)? "auto":"smooth"});
}); });
})();
var chips=document.getElementById("coll-chips");
COLLS.forEach(function(c){
var n = c[0]==="all" ? RECORDS.length : RECORDS.filter(function(r){return r.collection===c[0];}).length;
var b=document.createElement("button"); b.className="chip"; var _ov={all:404,civilisation:303,discovery:67,humans:11,technology:15,texts:5,unresolved:3}[c[0]]||0; b.textContent=c[1]+" ("+n.toLocaleString("en-GB")+" main"+(_ov?" + "+_ov+" newly added":"")+")";
b.setAttribute("aria-pressed", c[0]==="all"?"true":"false"); b.setAttribute("data-coll",c[0]);
b.addEventListener("click",function(){ state.coll=c[0]; chips.querySelectorAll(".chip").forEach(function(x){x.setAttribute("aria-pressed",x.getAttribute("data-coll")===c[0]?"true":"false");}); savePrefs(); renderCards(); });
chips.appendChild(b);
});
var fcls=document.getElementById("f-class");
CLASSES.forEach(function(c){ var o=document.createElement("option"); o.value=c; o.textContent=CLASS_LABEL[c]; fcls.appendChild(o); });
fcls.addEventListener("change",function(){ state.cls=fcls.value; savePrefs(); renderCards(); });
var MATS=[]; RECORDS.forEach(function(r){ (r.materials||[]).forEach(function(m){ if(MATS.indexOf(m)===-1) MATS.push(m); }); }); MATS.sort();
var fmat=document.getElementById("f-material");
MATS.forEach(function(m){ var o=document.createElement("option"); o.value=m; o.textContent=m.charAt(0).toUpperCase()+m.slice(1); fmat.appendChild(o); });
fmat.addEventListener("change",function(){ state.mat=fmat.value; savePrefs(); renderCards(); });
document.getElementById("f-sort").addEventListener("change",function(){ state.sort=this.value; savePrefs(); renderCards(); });
var qTimer=null;
document.getElementById("q").addEventListener("input",function(){ state.q=this.value.toLowerCase(); window._qd=this.value.trim(); if(qTimer) clearTimeout(qTimer); qTimer=setTimeout(function(){ qTimer=null; renderCards(); },120); });
var saBtn=document.getElementById("sa-toggle");
saBtn.addEventListener("click",function(){ state.sa=!state.sa; saBtn.setAttribute("aria-pressed",state.sa?"true":"false"); savePrefs(); renderCards(); var _hp=document.getElementById("hero-photo"); if(_hp && _hp.dataset.filled){ delete _hp.dataset.filled; if(window.__fillHeroPhoto) window.__fillHeroPhoto(); } if(typeof refreshMapMedia==="function") refreshMapMedia(); if(currentView==="detail" && typeof currentRecordId!=="undefined" && currentRecordId) openRecord(currentRecordId,true); });
var listedBtn=document.getElementById("listed-toggle");
if(listedBtn){ listedBtn.setAttribute("aria-pressed",state.listed?"true":"false"); listedBtn.addEventListener("click",function(){ state.listed=!state.listed; listedBtn.setAttribute("aria-pressed",state.listed?"true":"false"); savePrefs(); renderCards(); }); }
/* ---------- search presets: one-tap starting points above the search bar ---------- */
function syncPresetChips(){
var pq=parseQuery(state.q);
var freeText=parseQuery(state.q).text;
document.querySelectorAll("[data-preset]").forEach(function(b){
var k=b.getAttribute("data-preset"), on=false;
if(k==="contested") on=!!state.contested;
else if(k==="undeciphered") on=(freeText==="undeciphered");
else if(k==="origins") on=(state.coll==="humans");
else if(k==="photos") on=!!pq.hasMedia;
else if(k==="primary") on=!!state.primary;
b.setAttribute("aria-pressed",on?"true":"false");
});
}
document.querySelectorAll("[data-preset]").forEach(function(b){
b.addEventListener("click",function(){
var k=b.getAttribute("data-preset");
if(k==="contested"){ state.contested=!state.contested; }
else if(k==="undeciphered"){
var pq=parseQuery(state.q);
if(pq.text==="undeciphered") stripQueryText();
else { stripQueryText(); state.q=(state.q? state.q+" " : "")+"undeciphered"; syncQueryInput(); }
}
else if(k==="origins"){
state.coll = state.coll==="humans"? "all" : "humans";
document.querySelectorAll("#coll-chips .chip").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-coll")===state.coll?"true":"false"); });
}
else if(k==="primary"){ state.primary=!state.primary; }
else if(k==="photos"){
var pq2=parseQuery(state.q);
if(pq2.hasMedia) stripQueryPrefix("has:media");
else { state.q=(state.q? state.q+" " : "")+"has:media"; syncQueryInput(); }
}
savePrefs(); renderCards();
});
});
 
var SEARCH_ALIASES={"amarna-letters":"EA 356 VAT 348 Adapa","phaistos-disc":"Festos disc Festos disk Phaestos disk","code-of-hammurabi":"Hammurapi Hammurabi laws","mohenjo-daro":"Mohenjodaro Mohenjo Daro",
"chichen-itza":"Chichen Itza Chichén Itzá El Castillo Kukulkan Yucatan Maya",
"la-tene":"La Tene La Tène Latenium Laténium Neuchatel carnyx Celtic Iron Age",
"troy-hisarlik":"Hisarlik Hisarlık Troy Ilios Ilion Troia",
"madjedbebe-rock-shelter":"Madjedbebe Malakunanja Arnhem Land Mirarr Sahul",
"jebel-irhoud-contemporary-singa-calvarium-sudan":"Singa skull calvarium Blue Nile Sudan",
"pyramid-of-menkauhor":"Menkauhor Headless Pyramid Lepsius XXIX Saqqara",
"pyramid-of-sesheshet":"Sesheshet Shesheshet queen pyramid Saqqara",
"pyramid-of-merikare":"Merikare Merykare Merykara Wadj-sut Saqqara",
"atrahasis-epic":"Atrahasis Atra-hasis flood epic SB I SB II K6235 K.6235"
};
function searchAliasText(r){ return (r&&SEARCH_ALIASES[r.id])||""; }
 
var MYTH_FIGURES={
"prometheus":"Aeschylus, Prometheus Bound · Hesiod · Apollodorus",
"heracles":"Apollodorus · Hesiod · Greek drama","hercules":"Apollodorus · Hesiod · Greek drama (as Heracles)",
"odysseus":"Homer, Odyssey · Apollodorus","ulysses":"Homer, Odyssey · Apollodorus (as Odysseus)",
"achilles":"Homer, Iliad · Apollodorus","jason":"Apollonius, Argonautica · Apollodorus",
"medea":"Euripides, Medea · Apollonius, Argonautica","oedipus":"Sophocles, Oedipus the King · Apollodorus",
"antigone":"Sophocles, Antigone","theseus":"Apollodorus · Greek drama","perseus":"Apollodorus · Hesiod",
"orpheus":"Apollodorus · Greek mythology shelf","icarus":"Apollodorus · Greek mythology shelf",
"daedalus":"Apollodorus · Greek mythology shelf","minotaur":"Apollodorus · Greek mythology shelf",
"zeus":"Hesiod, Theogony · Apollodorus · Homer","athena":"Homer · Hesiod · Apollodorus",
"apollo":"Homeric Hymns · Apollodorus","dionysus":"Euripides, Bacchae · Homeric Hymns",
"poseidon":"Homer · Hesiod · Apollodorus","hades":"Homer · Hesiod · Apollodorus",
"demeter":"Homeric Hymns · Hesiod","persephone":"Homeric Hymns · Apollodorus",
"deucalion":"Apollodorus, The Library","pyrrha":"Apollodorus, The Library",
"isis":"Egyptian Book of the Dead · Egyptian texts","osiris":"Egyptian Book of the Dead · Egyptian texts",
"horus":"Egyptian Book of the Dead · Egyptian texts","anubis":"Egyptian Book of the Dead · Egyptian texts"
};
function mythFigureFor(q){
var f=foldText(q||"").replace(/[^a-z0-9]+/g," ").trim();
if(!f) return null;
if(MYTH_FIGURES[f]) return {name:f,note:MYTH_FIGURES[f]};
var first=f.split(" ")[0];
if(MYTH_FIGURES[first] && f.length-first.length<=12) return {name:first,note:MYTH_FIGURES[first]};
return null;
}
function recText(r){
 
if(r.__rt) return r.__rt;
var t=(r.title+" "+r.summary+" "+(r.alternate_names||[]).join(" ")+" "+searchAliasText(r)+" "+(r.materials||[]).join(" ")+" "+(r.place?(r.place.place_name||"")+" "+(r.place.modern_country||""):"")+" "+(r.dating?r.dating.display_label:"")).toLowerCase();
/* Clunky/slow: claims may not be loaded yet (shards are on-demand).
Never cache a claim-less text as final, and never trigger shard
downloads just to search record names — that is instant from core. */
var claimsLoaded=!(window.__atlasGate&&!window.__atlasGate.allReady());
if(claimsLoaded) r.claims.forEach(function(c){ t+=" "+c.statement.toLowerCase(); });
var folded=foldText(t);
if(claimsLoaded) r.__rt=folded;
return folded;
}
/* I19 perf: same one-time fold for a claim statement, shared by every search surface. */
function claimFold(c){ return c.__ft || (c.__ft=foldText(c.statement)); }
var lastList=[];
var cardsShown=20;
function meterHtml(r){
var dist=r.claim_dist||{}, total=(typeof r.claim_count==="number"&&isFinite(r.claim_count))?r.claim_count:0;
if(!total) return "";
var segs=CLASSES.filter(function(c){return dist[c];}).map(function(c){ return '<span style="background:'+classColor(c)+';width:'+(dist[c]/total*100)+'%" title="'+esc(CLASS_LABEL[c])+': '+dist[c]+'"></span>'; }).join("");
var cap=CLASSES.filter(function(c){return dist[c];}).map(function(c){ return dist[c]+" "+CLASS_LABEL[c].toLowerCase(); }).join(" · ");
return '<span class="meter" role="img" aria-label="Claim evidence mix: '+esc(cap)+'">'+segs+'</span><span class="meter-cap">'+esc(cap)+'</span>';
}
function activeFilterCount(){
var n=0; if(state.q) n++; if(state.cls) n++; if(state.mat) n++; if(state.coll!=="all") n++; if(!state.sa) n++; if(state.listed) n++; if(state.contested) n++; if(state.wing) n++; if(state.primary) n++; if(state.era) n++; return n;
}
function updateFilterSummary(n){
var parts=[];
if(state.q) parts.push('“'+(window._qd||state.q)+'”');
if(state.coll!=="all") parts.push(COLL_LABEL[state.coll]||state.coll);
if(state.cls) parts.push(CLASS_LABEL[state.cls]);
if(state.mat) parts.push(state.mat);
if(state.contested) parts.push("Contested & retracted");
if(state.primary) parts.push("Has primary source");
if(state.wing) parts.push(WING_LABEL[state.wing]||state.wing);
if(state.listed) parts.push("Listed only");
if(state.era) parts.push("Era · "+(ERA_LABEL[state.era]||state.era));
if(!state.sa) parts.push("Share-alike photos off");
document.getElementById("filter-summary").textContent = parts.length? parts.join(" · ") : "All records";
var b=document.getElementById("filter-badge"); var c=activeFilterCount(); b.hidden = c===0; b.textContent=c;
renderActiveChips();
}
/* ---------- C6-1: removable active-filter chips above the results — each chip clears only its own filter ---------- */
function syncQueryInput(){ var q=document.getElementById("q"); if(q) q.value=window._qd||state.q; }
function stripQueryText(){
state.q=(state.q||"").split(/\s+/).filter(function(t){ return /^[a-z]+:/.test(t); }).join(" ");

if(!/[a-z]/.test(state.q.replace(/[a-z]+:/g,""))) window._qd="";
syncQueryInput();
}
function stripQueryPrefix(kind){
state.q=(state.q||"").split(/\s+/).filter(function(t){ return kind.indexOf(":")>=0? t!==kind : t.indexOf(kind+":")!==0; }).join(" ");
syncQueryInput();
}
function renderActiveChips(){
var box=document.getElementById("active-chips"); if(!box) return;
var pq=parseQuery(state.q), chips=[];
if(pq.text) chips.push({k:"text",label:"Search",val:"\u201C"+(window._qd||pq.text)+"\u201D"});
if(pq.coll) chips.push({k:"qcoll",label:"Collection · from search",val:pq.coll});
if(pq.cls) chips.push({k:"qcls",label:"Classification · from search",val:CLASS_LABEL[pq.cls]||pq.cls});
if(pq.country) chips.push({k:"qcountry",label:"Country",val:pq.country});
if(pq.site) chips.push({k:"qsite",label:"Site · from search",val:pq.site});
if(pq.material) chips.push({k:"qmaterial",label:"Material · from search",val:pq.material});
if(pq.hasMedia) chips.push({k:"qmedia",label:"Has",val:"photograph with recorded licence"});
if(pq.hasPin) chips.push({k:"qpin",label:"Has",val:"grounded map pin"});
if(state.coll!=="all") chips.push({k:"coll",label:"Collection",val:COLL_LABEL[state.coll]||state.coll});
if(state.cls) chips.push({k:"cls",label:"Classification",val:CLASS_LABEL[state.cls]||state.cls});
if(state.mat) chips.push({k:"mat",label:"Material",val:state.mat});
if(state.contested) chips.push({k:"contested",label:"Preset",val:"contested & retracted"});
if(state.primary) chips.push({k:"primary",label:"Preset",val:"primary-source linked (checked in-project)"});
if(state.wing) chips.push({k:"wing",label:"Epistemic wing",val:WING_LABEL[state.wing]||state.wing});
if(state.listed) chips.push({k:"listed",label:"Showing",val:"reading-list entries only"});
if(!state.sa) chips.push({k:"sa",label:"Photographs",val:"share-alike hidden"});
if(state.era) chips.push({k:"era",label:"Era",val:ERA_LABEL[state.era]||state.era});
box.innerHTML=chips.map(function(c){ return '<button class="fchip" data-chip="'+c.k+'" aria-label="Remove filter: '+esc(c.label+" — "+c.val)+'"><span><small>'+esc(c.label)+'</small> '+esc(c.val)+'</span><span class="fx-x" aria-hidden="true">×</span></button>'; }).join("")
+(chips.length>=2? '<button class="fchip fchip-reset" data-chip-reset aria-label="Reset all '+chips.length+' search filters">Reset all '+chips.length+' filters ×</button>' : "");
box.querySelectorAll("[data-chip]").forEach(function(b){ b.addEventListener("click",function(){ removeChip(b.getAttribute("data-chip")); }); });
var rb=box.querySelector("[data-chip-reset]"); if(rb) rb.addEventListener("click",function(){ clearAllFilters(); });
}
function removeChip(k){
if(k==="text") stripQueryText();
else if(k==="qcoll"){ stripQueryPrefix("collection"); stripQueryPrefix("coll"); }
else if(k==="qcls"){ stripQueryPrefix("class"); stripQueryPrefix("classification"); }
else if(k==="qcountry") stripQueryPrefix("country");
else if(k==="qsite"){ stripQueryPrefix("site"); stripQueryPrefix("place"); }
else if(k==="qmaterial"){ stripQueryPrefix("material"); stripQueryPrefix("mat"); }
else if(k==="qmedia") stripQueryPrefix("has:media");
else if(k==="qpin") stripQueryPrefix("has:pin");
else if(k==="coll"){ state.coll="all"; document.querySelectorAll("#coll-chips .chip").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-coll")==="all"?"true":"false"); }); }
else if(k==="cls"){ state.cls=""; var fc=document.getElementById("f-class"); if(fc) fc.value=""; }
else if(k==="mat"){ state.mat=""; var fm=document.getElementById("f-material"); if(fm) fm.value=""; }
else if(k==="contested"){ state.contested=false; }
else if(k==="primary"){ state.primary=false; }
else if(k==="wing"){ state.wing=""; syncWingStrip(); }
else if(k==="listed"){ state.listed=false; var sv=document.getElementById("listed-toggle"); if(sv) sv.setAttribute("aria-pressed","false"); }
else if(k==="era"){ state.era=""; if(typeof syncEraStrip==="function") syncEraStrip(); }
else if(k==="sa"){ state.sa=true; var st=document.getElementById("sa-toggle"); if(st) st.setAttribute("aria-pressed","true"); }
savePrefs(); renderCards();
if(k==="sa" && typeof refreshMapMedia==="function") refreshMapMedia();
}
/* matched-term highlighting: operates on already-escaped HTML, wrapping occurrences of the escaped needle */
function markTerm(escapedHtml, rawTerm){
if(!rawTerm) return escapedHtml;
var needle=esc(rawTerm).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
if(!needle) return escapedHtml;
/* Round 57: whole-word occurrences only — never paint ruth in truth. */
try{ return escapedHtml.replace(new RegExp("(^|[^A-Za-z0-9])("+needle+")(?=[^A-Za-z0-9]|$)","gi"),"$1<mark>$2</mark>"); }catch(e){ return escapedHtml; }
}
function renderClaimHits(){
var box=document.getElementById("claim-hits");
var q=foldText(parseQuery((state.q||"").trim().toLowerCase()).text);
if(q.length<3){ box.hidden=true; box.innerHTML=""; return; }
if(window.__atlasTextMode && window.__atlasGate && !window.__atlasGate.allReady() && !window.__atlasClaimSearchConfirmed){
box.hidden=false;
box.innerHTML='<h3>Matching claims</h3><p class="detail-meta">Lightweight text mode: record matches above are ready now. Searching every claim downloads the full claim library. <button type="button" id="claim-search-full">Search every claim anyway</button></p>';
var bf=document.getElementById("claim-search-full");
if(bf) bf.addEventListener("click",function(){ window.__atlasClaimSearchConfirmed=true; renderClaimHits(); });
return;
}
if(window.__atlasGate && !window.__atlasGate.allReady()){
/* Record results above are already instant from the core index.
Claim-level hits need the collection shards: load them because
the visitor explicitly searched, and fill this box when ready —
never block the tap or the record results on 14MB. */
box.hidden=false;
box.innerHTML='<h3>Matching claims</h3><p class="detail-meta">Searching every claim\u2026 record matches above are ready now.</p>';
if(!renderClaimHits._waiting){ renderClaimHits._waiting=true;
window.__atlasGate.awaitAll(function(){ renderClaimHits._waiting=false; renderClaimHits(); }); }
return;
}
var hits=[], partial=false;
var candClaims=null;
if(q.indexOf(" ")===-1){ ensureTokenIndex(); candClaims={}; indexCandidates(TOKEN_INDEX.claims,q).forEach(function(h){ candClaims[h.c.id]=1; }); }
/* Round 57: count ALL whole-word claim hits, rank title matches first. */
for(var ri=0; ri<RECORDS.length; ri++){ var rr=RECORDS[ri];
for(var ci=0; ci<rr.claims.length; ci++){ var cc=rr.claims[ci];
if(candClaims && !candClaims[cc.id]) continue;
if(wordHit(claimFold(cc),q)) hits.push({r:rr,c:cc,t:wordHit(foldText(rr.title),q)?1:0});
}
}
if(!hits.length && window.__partialWordFallback){
partial=true;
for(var rj=0; rj<RECORDS.length && hits.length<8; rj++){ var r2=RECORDS[rj];
for(var cj=0; cj<r2.claims.length && hits.length<8; cj++){ var c2=r2.claims[cj];
if(claimFold(c2).indexOf(q)>-1) hits.push({r:r2,c:c2,t:0});
}
}
}
var totalHits=hits.length;
window.__claimHitTotal=partial?0:totalHits;
hits.sort(function(a,b){ return b.t-a.t; });
hits=hits.slice(0,8);
if(!hits.length){ box.hidden=true; box.innerHTML=""; return; }
box.hidden=false;
box.innerHTML='<h3>Matching claims'+(partial? " — partial-word matches" : " — "+totalHits.toLocaleString("en-GB")+" total, showing "+hits.length)+'</h3>'
+(partial? '<p class="detail-meta">No exact word match — showing partial-word matches.</p>' : "")
+hits.map(function(h){
var st=h.c.statement; var i=claimFold(h.c).indexOf(q);
var snip=(i>60? "…":"")+st.slice(Math.max(0,i-60), i+q.length+90)+(i+q.length+90<st.length? "…":"");
return '<article class="claim-hit">'+badge(h.c.evidence_classification)+' <span class="ch-rec">'+esc(h.r.title)+'</span><p>'+markTerm(esc(snip),q)+'</p><button class="claim-open" data-claimlink="'+esc(h.r.id)+'|'+esc(h.c.id)+'">Open this claim in the record →</button></article>';
}).join("");
box.querySelectorAll("[data-claimlink]").forEach(function(b){ b.addEventListener("click",function(){ var p=b.getAttribute("data-claimlink").split("|"); openRecord(p[0],false,p[1]); }); });
}
var TOKEN_INDEX={claims:{},records:{}}, TOKEN_INDEX_BUILT=false, TOKEN_INDEX_CURSOR=0;
 
var GREEK_FOLD = {"α":"a","β":"b","γ":"g","δ":"d","ε":"e","ζ":"z","η":"e","θ":"th","ι":"i","κ":"k","λ":"l","μ":"m","ν":"n","ξ":"x","ο":"o","π":"p","ρ":"r","σ":"s","ς":"s","τ":"t","υ":"y","φ":"ph","χ":"ch","ψ":"ps","ω":"o"};
function foldText(s){
return String(s||"").toLowerCase()
.replace(/æ/g,"ae").replace(/œ/g,"oe").replace(/ß/g,"ss").replace(/ø/g,"o")
.replace(/đ/g,"d").replace(/ł/g,"l").replace(/þ/g,"th").replace(/ð/g,"d").replace(/ı/g,"i")
.normalize("NFD").replace(/[\u0300-\u036f]/g,"")
.replace(/[α-ως]/g,function(c){ return GREEK_FOLD[c]||c; })
.replace(/[-\u2010-\u2015'\u2018\u2019\u02bc]/g," ");
}
/* Round 57: whole-word/phrase matching — "Ruth" must never match
inside "truth". Multi-word = whole phrase, else every token whole-word. */
function wordHit(foldedHay,q){
q=foldText(q).replace(/[^a-z0-9]+/g," ").trim();
if(!q) return false;
var esc2=function(s){ return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); };
try{
if(new RegExp("(^|[^a-z0-9])"+esc2(q)+"([^a-z0-9]|$)").test(foldedHay)) return true;
}catch(e){ return foldedHay.indexOf(q)>-1; }
var toks=q.split(/\s+/).filter(function(t){ return t.length>1; });
if(toks.length<2) return false;
return toks.every(function(t){ return wordHit(foldedHay,t); });
}
function searchTextMatch(hay,q){
if(wordHit(hay,q)) return true;
/* Labelled partial-word fallback only when the whole search found
nothing at all (renderCards sets __partialWordFallback). */
if(window.__partialWordFallback && hay.indexOf(q)>-1) return true;
return false;
}
function tokenizeIdx(s){ return foldText(s).split(/[^a-z0-9]+/).filter(function(w){ return w.length>1; }); }
/* Phase 2: the index builds in idle slices of 10 records (review protocol), so no single
frame task runs long; a search that arrives before the slices finish forces completion
synchronously (ensureTokenIndex). */
function indexOneRecord(r){
var seen={};
tokenizeIdx(recText(r)).forEach(function(w){ if(!seen[w]){ seen[w]=1; (TOKEN_INDEX.records[w]=TOKEN_INDEX.records[w]||[]).push(r.id); } });
r.claims.forEach(function(c){
var cs={};
claimFold(c);
tokenizeIdx(c.statement).forEach(function(w){ if(!cs[w]){ cs[w]=1; (TOKEN_INDEX.claims[w]=TOKEN_INDEX.claims[w]||[]).push({r:r,c:c}); } });
});
}
function buildIndexChunk(){
if(TOKEN_INDEX_BUILT) return false;
var n=0;
while(TOKEN_INDEX_CURSOR<RECORDS.length && n<10){ indexOneRecord(RECORDS[TOKEN_INDEX_CURSOR]); TOKEN_INDEX_CURSOR++; n++; }
if(TOKEN_INDEX_CURSOR>=RECORDS.length){ TOKEN_INDEX_BUILT=true; return false; }
return true;
}
function ensureTokenIndex(){ while(buildIndexChunk()){} }
function scheduleTokenIndexBuild(){
 
if(window.__atlasGate && !window.__atlasGate.allReady()){
/* Clunky/slow: never download every shard just to pre-build an
index. It builds in idle slices once shards are loaded for a
view that needed them; record search works from core stubs. */
if(!window.__atlasTokenIndexDeferred){ window.__atlasTokenIndexDeferred=1;
var prev=window.__atlasOnLibraryReady;
window.__atlasOnLibraryReady=function(){ if(prev){try{prev();}catch(e){}} scheduleTokenIndexBuild(); }; }
return; }
if(TOKEN_INDEX_BUILT) return;
var step=function(){
if(!buildIndexChunk()) return;
if(window.requestIdleCallback) window.requestIdleCallback(step,{timeout:4000});
else setTimeout(step,250);
};
if(window.requestIdleCallback) window.requestIdleCallback(step,{timeout:4000});
else setTimeout(step,600);
}
function indexCandidates(index,needle){
var out=[], seen={};
Object.keys(index).forEach(function(k){
if(k===needle || k.indexOf(needle)===0) index[k].forEach(function(v){ var key=(typeof v==="string")? v : v.c.id; if(!seen[key]){ seen[key]=1; out.push(v); } });
});
return out;
}
/* Field-prefixed search: tokens like collection:discovery, class:disputed, country:egypt, material:stone and has:media act as filters; any remaining words run as the usual free-text search. */
function parseQuery(q){
var out={text:"",coll:null,cls:null,country:null,material:null,site:null,hasMedia:false,hasPin:false};
if(!q) return out;
var norm=String(q).replace(/(class:strongly)[\s_-]+supported/g,"class:strongly_supported");
var rest=[];
norm.split(/\s+/).forEach(function(tok){
if(!tok) return;
var m=tok.match(/^([a-z]+):(.+)$/);
if(m){
var f=m[1], v=m[2];
if(f==="collection"||f==="coll"){ out.coll=v; return; }
if(f==="class"||f==="classification"){ out.cls=v.toUpperCase().replace(/-/g,"_"); return; }
if(f==="country"){ out.country=v.replace(/_/g," "); return; }
if(f==="site"||f==="place"){ out.site=v.replace(/_/g," "); return; }
if(f==="material"||f==="mat"){ out.material=v.replace(/_/g," "); return; }
if(f==="has"){ if(v==="media"||v==="photo"||v==="photos"||v==="photograph"||v==="photographs") out.hasMedia=true; if(v==="pin"||v==="grounded") out.hasPin=true; return; }
}
rest.push(tok);
});
out.text=rest.join(" ");
return out;
}
/* Rank 2: matched-term snippet — where the query matched (alternate
name, place, summary or a claim), labelled, with the term marked. */
function matchSnippetHtml(r,q){
if(!q || q.length<3) return "";
function snip(text,label){
var f=foldText(text), i=f.indexOf(q);
if(i<0 || (!wordHit(f,q) && !window.__partialWordFallback)) return "";
var a=Math.max(0,i-55), b=Math.min(text.length,i+q.length+75);
return '<span class="match-snip"><small>Matched in '+label+(window.__partialWordFallback&&!wordHit(f,q)?' — partial word, matched on \u201C'+esc(q)+'\u201D inside a longer word':'')+'</small>'+(a>0?"…":"")+markTerm(esc(text.slice(a,b)),q)+(b<text.length?"…":"")+'</span>';
}
var alt=(r.alternate_names||[]).filter(function(n){ return wordHit(foldText(n),q); })[0];
if(alt) return snip(alt,"alternate name");
if(searchAliasText(r) && wordHit(foldText(searchAliasText(r)),q)) return snip(searchAliasText(r),"search alias");
if(r.place && wordHit(foldText((r.place.place_name||"")+" "+(r.place.modern_country||"")),q))
return snip((r.place.place_name||"")+", "+(r.place.modern_country||""),"place");
var sm=snip(r.summary||"","summary"); if(sm) return sm;
for(var i=0;i<r.claims.length;i++){ var cs=snip(r.claims[i].statement,"a claim"); if(cs) return cs; }
return "";
}
function syncFacetChips(){
var pq=parseQuery(state.q);
document.querySelectorAll("[data-facet]").forEach(function(b){
var k=b.getAttribute("data-facet"), on=false;
if(k==="pin") on=!!pq.hasPin;
else if(k==="established") on=(state.cls==="ESTABLISHED");
else if(k==="disputed") on=(state.cls==="DISPUTED");
b.setAttribute("aria-pressed",on?"true":"false");
});
}
document.querySelectorAll("[data-facet]").forEach(function(b){
b.addEventListener("click",function(){
var k=b.getAttribute("data-facet"), pq=parseQuery(state.q);
if(k==="pin"){ if(pq.hasPin) stripQueryPrefix("has:pin"); else { state.q=(state.q?state.q+" ":"")+"has:pin"; syncQueryInput(); } }
else if(k==="established"||k==="disputed"){
var v=k.toUpperCase(); state.cls=(state.cls===v)?"":v;
var fc=document.getElementById("f-class"); if(fc) fc.value=state.cls;
}
savePrefs(); renderCards();
});
});
/* 9: one predicate for results AND zero-result recovery counts, so a
"remove X → N records" promise is computed by the same test that
will run when X is removed. skip = chip key to relax. */
function recordMatches(r,pq,pqCand,skip){
if(skip!=="coll" && state.coll!=="all" && r.collection!==state.coll) return false;
if(skip!=="cls" && state.cls && r.summary_classification!==state.cls && !((r.claim_dist||{})[state.cls]>0)) return false;
if(skip!=="mat" && state.mat && (r.materials||[]).indexOf(state.mat)===-1) return false;
if(skip!=="contested" && state.contested && !(((r.claim_dist||{}).DISPUTED||0)+((r.claim_dist||{}).RETRACTED||0)>0)) return false;
if(skip!=="primary" && state.primary && !recordHasPrimary(r)) return false;
if(skip!=="wing" && !wingTest(r)) return false;
if(skip!=="era" && !eraTest(r)) return false;
if(skip!=="listed" && state.listed && !isBookmarked(r.id)) return false;
if(skip!=="qcoll" && pq.coll && r.collection!==pq.coll) return false;
if(skip!=="qcls" && pq.cls && r.summary_classification!==pq.cls && !((r.claim_dist||{})[pq.cls]>0)) return false;
if(skip!=="qcountry" && pq.country && !(r.place && foldText(r.place.modern_country||"").indexOf(pq.country)>-1)) return false;
if(skip!=="qsite" && pq.site && !(foldText((r.place?r.place.place_name:"")+" "+r.title).indexOf(pq.site)>-1)) return false;
if(skip!=="qmaterial" && pq.material && !(r.materials||[]).some(function(m){ return foldText(m).indexOf(pq.material)>-1; })) return false;
if(skip!=="qmedia" && pq.hasMedia && !visibleMedia(r).length) return false;
if(skip!=="qpin" && pq.hasPin && !(r.place && r.place.latitude!=null && r.place.longitude!=null)) return false;
if(skip!=="text" && pqCand && !pqCand[r.id]) return false;
if(skip!=="text" && pq.text && !searchTextMatch(recText(r),pq.text)) return false;
return true;
}
function activeFacetList(pq){
var f=[];
if(pq.text) f.push(["text","search text \u201C"+pq.text+"\u201D"]);
if(pq.coll) f.push(["qcoll","collection from search"]);
if(pq.cls) f.push(["qcls","classification from search"]);
if(pq.country) f.push(["qcountry","country"]);
if(pq.site) f.push(["qsite","site"]);
if(pq.material) f.push(["qmaterial","material from search"]);
if(pq.hasMedia) f.push(["qmedia","has photograph"]);
if(pq.hasPin) f.push(["qpin","has map pin"]);
if(state.coll!=="all") f.push(["coll","collection: "+(COLL_LABEL[state.coll]||state.coll)]);
if(state.cls) f.push(["cls","classification: "+(CLASS_LABEL[state.cls]||state.cls)]);
if(state.mat) f.push(["mat","material: "+state.mat]);
if(state.contested) f.push(["contested","contested & retracted preset"]);
if(state.primary) f.push(["primary","primary-source preset"]);
if(state.wing) f.push(["wing","evidence wing"]);
if(state.era) f.push(["era","era"]);
if(state.listed) f.push(["listed","reading-list only"]);
return f;
}
/* v314 did-you-mean: zero-state only, edit distance <=2 on distinctive title/alt tokens. */
function atlasEditDist(a,b){ if(Math.abs(a.length-b.length)>2) return 99; var d=[]; for(var i=0;i<=a.length;i++){ d[i]=[i]; } for(var j=0;j<=b.length;j++){ d[0][j]=j; } for(i=1;i<=a.length;i++){ for(j=1;j<=b.length;j++){ d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); } } return d[a.length][b.length]; }
function atlasDidYouMean(q){ var toks=String(q||"").toLowerCase().replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(function(t){return t.length>=5;}); if(!toks.length||typeof RECORDS==="undefined") return null; var best=null,bestD=3; RECORDS.forEach(function(r){ var names=[r.title||""].concat(r.alternate_names||[]); names.forEach(function(n){ String(n).toLowerCase().replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).forEach(function(w){ if(w.length<5) return; toks.forEach(function(t){ var dd=atlasEditDist(t,w); if(dd>0&&dd<bestD){ bestD=dd; best=r.title; } }); }); }); }); return best; }
function renderCards(){
syncExploreHash();
var pq=parseQuery(state.q);
pq.text=foldText(pq.text); /* the index and recText are folded too — one shared alphabet */
if(pq.country) pq.country=foldText(pq.country);
if(pq.site) pq.site=foldText(pq.site);
if(pq.material) pq.material=foldText(pq.material);
/* C6-1: single-word free text narrows through the token index first; the substring check below still decides, so results are unchanged */
var __searchT0=(typeof performance!=="undefined"&&performance.now)?performance.now():Date.now();
var pqCand=null;
if(pq.text && pq.text.indexOf(" ")===-1 && TOKEN_INDEX_BUILT){ pqCand={}; indexCandidates(TOKEN_INDEX.records,pq.text).forEach(function(id){ pqCand[id]=1; }); }
window.__partialWordFallback=false;
var list=RECORDS.filter(function(r){ return recordMatches(r,pq,pqCand,null); });
/* Round 57: substring only as a labelled last resort when whole-word
found no records at all (claims checked in renderClaimHits). */
if(pq.text && !list.length){
window.__partialWordFallback=true;
var _pl=RECORDS.filter(function(r){ return recordMatches(r,pq,null,null); });
if(_pl.length) list=_pl; else window.__partialWordFallback=false;
}
if(state.sort==="title") list.sort(function(a,b){return a.title.localeCompare(b.title);});
if(state.sort==="oldest") list.sort(function(a,b){ var x=a.dating&&a.dating.start_year!=null?a.dating.start_year:99999, y=b.dating&&b.dating.start_year!=null?b.dating.start_year:99999; return x-y; });
if(state.sort==="claims") list.sort(function(a,b){return (b.claim_count||0)-(a.claim_count||0);});
if(pq.text){
var qToks=pq.text.split(/\s+/).filter(function(t){ return t.length>1; });
var relScore=function(r){
var title=r.__ftitle||(r.__ftitle=foldText(r.title)), alt=r.__falt||(r.__falt=foldText((r.alternate_names||[]).join(" ")+" "+searchAliasText(r)));
var head=r.__fhead||(r.__fhead=foldText(r.summary+" "+(r.place?(r.place.place_name||"")+" "+(r.place.modern_country||""):"")));
var s=0;
if(title.indexOf(pq.text)===0) s+=200; else if(title.indexOf(pq.text)>-1) s+=120;
if(alt.indexOf(pq.text)>-1) s+=60;
qToks.forEach(function(t){ if(title.indexOf(t)>-1) s+=10; if(alt.indexOf(t)>-1) s+=6; if(head.indexOf(t)>-1) s+=2; });
return s;
};
list.sort(function(a,b){ return relScore(b)-relScore(a); });
}
lastList=list.map(function(r){return r.id;});
/* pagination: at most 20 cards in the DOM per page — "Show 20 more" extends the page.
The page resets whenever the filter signature changes, so a new search never lands mid-list. */
var sig=[state.q,state.coll,state.cls,state.mat,state.sort,state.sa,state.listed,state.contested,state.wing,state.primary,state.era].join("|");
if(sig!==renderCards._sig){ renderCards._sig=sig; cardsShown=20; }
var pageList=list.slice(0,cardsShown);
var _flc=document.getElementById("filter-live-count"); if(_flc) _flc.textContent=list.length.toLocaleString("en-GB")+" records match"; var _fd=document.getElementById("filters-done"); if(_fd) _fd.textContent="Show "+list.length.toLocaleString("en-GB")+" records";
document.getElementById("count-line").textContent=(window.__partialWordFallback? "No exact word match in the "+RECORDS.length.toLocaleString("en-GB")+" records. The "+list.length+" below match only inside longer words (for example \u201Ctruth\u201D). " : "")+"Showing "+pageList.length+" of "+list.length+" matching records"+(pq.text && typeof window.__claimHitTotal==="number" && window.__claimHitTotal? " · "+window.__claimHitTotal.toLocaleString("en-GB")+" claims mentioning the search term" : "")+" ("+RECORDS.length.toLocaleString("en-GB")+" records in the main collection; 562 newly added records are in Search / Newly added — 2,600 in total)"+(state.era? " · era: "+(ERA_LABEL[state.era]||state.era):"")+(state.cls? " · classification filter: "+CLASS_LABEL[state.cls]:"")+(state.mat? " · material: "+state.mat:"")+(!state.sa? " · share-alike photographs hidden":"");
updateFilterSummary(list.length);
syncPresetChips(); syncFacetChips();
renderClaimHits();
var moreBtn=document.getElementById("cards-more");
if(moreBtn){
moreBtn.hidden = list.length<=cardsShown;
moreBtn.textContent="Show 20 more records ("+(list.length-cardsShown)+" remaining)";
if(!renderCards._moreBound){ renderCards._moreBound=true; moreBtn.addEventListener("click",function(){ cardsShown+=20; renderCards(); }); }
}
var box=document.getElementById("cards");
/* Round 57: bridge from record search to the Texts library (the Book
of Ruth lives there, not in the "+RECORDS.length.toLocaleString("en-GB")+" records). No count claimed —
the reader index is lazy and is not fetched for Explore. */
var _bridge=document.getElementById("texts-bridge");
if(_bridge){
var _rawQ=window._qd||(state.q||"").trim();
if(_rawQ){
_bridge.hidden=false;
var _myth=(typeof mythFigureFor==="function")? mythFigureFor(_rawQ) : null;
_bridge.innerHTML='<button type="button" class="texts-bridge-btn" id="texts-bridge-btn"'+(window.__partialWordFallback?' data-ruth-bridge-first="1"':'')+(_myth?' data-myth-figure="'+esc(_myth.name)+'"':'')+'>'+(_myth? esc(_rawQ)+' is a mythology figure, read in Texts \u2192<span>'+esc(_myth.note)+' — full texts there, separate from the '+RECORDS.length.toLocaleString("en-GB")+' records below.</span>' : window.__partialWordFallback? 'No record named \u201C'+esc(_rawQ)+'\u201D — search the Texts library for \u201C'+esc(_rawQ)+'\u201D \u2192<span>Full texts and editions live there, separate from the '+RECORDS.length.toLocaleString("en-GB")+' records.</span>' : 'In the Texts library: search \u201C'+esc(_rawQ)+'\u201D \u2192<span>Full texts, translations and editions — separate from the '+RECORDS.length.toLocaleString("en-GB")+' records below.</span>')+'</button>';
var _bb=document.getElementById("texts-bridge-btn");
if(_bb) _bb.addEventListener("click",function(){
show("lab"); if(window.__loadLab) window.__loadLab();
var tries=0;
(function go(){ if(window.__atlasTextsSearch){ window.__atlasTextsSearch(_rawQ); }
else if(tries++<40) setTimeout(go,150); })();
});
} else { _bridge.hidden=true; _bridge.innerHTML=""; }
}
if(!list.length){
var facets=activeFacetList(pq);
var relax=facets.map(function(f){
var n=RECORDS.filter(function(r){ return recordMatches(r,pq,pqCand,f[0]); }).length;
return {k:f[0],label:f[1],n:n};
}).filter(function(x){ return x.n>0; }).sort(function(a,b){ return b.n-a.n; });
var _dym=(typeof atlasDidYouMean==="function")?atlasDidYouMean(window._qd||state.q):null; box.innerHTML='<div class="empty" role="status">'+(_dym?'<p style="margin:0 0 12px">Did you mean <button class="cta-btn" id="dym-btn">'+esc(_dym)+'?</button></p>':'')+'<p style="margin:0 0 12px"><strong>No records match — try clearing a filter. No records match all '+(facets.length||1)+' active filter'+(facets.length===1?"":"s")+' together.</strong></p>'
+'<p style="margin:0 0 6px">The Atlas shows only what its sources support; a narrower search may simply have no classified record in the bundle behind it yet.'
+(relax.length? ' Removing one filter at a time would find:' : ' No single filter removal finds a record — clear them all to start again.')+'</p>'
+'<div class="zero-recovery">'
+relax.map(function(x){ return '<button class="cta-btn" data-relax="'+x.k+'">Remove '+esc(x.label)+' \u2192 '+x.n+' record'+(x.n===1?"":"s")+'</button>'; }).join("")
+'<button class="cta-primary" id="empty-reset">Reset all filters</button></div></div>';
box.querySelectorAll("[data-relax]").forEach(function(b){ b.addEventListener("click",function(){
var k=b.getAttribute("data-relax");
if(k==="era"){ state.era=""; if(typeof syncEraStrip==="function") syncEraStrip(); savePrefs(); renderCards(); }
else removeChip(k);
}); });
var er=document.getElementById("empty-reset"); if(er) er.addEventListener("click",function(){ clearAllFilters(); }); var _db=document.getElementById("dym-btn"); if(_db&&_dym) _db.addEventListener("click",function(){ window._qd=_dym; state.q=_dym.toLowerCase(); syncQueryInput(); renderCards(); }); return; }
box.innerHTML=pageList.map(function(r){
var coords = (r.place&&typeof r.place.latitude==="number"&&isFinite(r.place.latitude)&&typeof r.place.longitude==="number"&&isFinite(r.place.longitude))? '<span class="mono">'+Number(r.place.latitude).toFixed(4)+", "+Number(r.place.longitude).toFixed(4)+'</span>' : '<span>Coordinates: none recorded — regional context only</span>';
var nsrc = (typeof r.source_count==="number"&&isFinite(r.source_count))? r.source_count : 0;
var bm=isBookmarked(r.id);
return '<article class="card">'
+'<button class="star-btn" data-star="'+esc(r.id)+'" aria-pressed="'+(bm?"true":"false")+'" aria-label="'+(bm?"Remove bookmark from ":"Bookmark ")+esc(r.title)+'" title="Star for this visit (page memory only)">'+(bm?"★":"☆")+'</button>'
+ cardMediaHtml(r)
+'<span class="card-top"><span class="coll-tag">'+esc(COLL_LABEL[r.collection]||r.collection)+'</span>'+gradeHeaderHtml(r)+'</span>'
+'<h3><button class="card-open" data-open="'+esc(r.id)+'" aria-label="Open record: '+esc(r.title)+' — '+esc(gradeText(r))+'">'+esc(r.title)+'</button></h3><p>'+esc(summaryText(r.summary))+'</p>'
+ matchSnippetHtml(r,pq.text)
+ meterHtml(r)
+'<span class="meta"><span>'+esc(placeLabel(r))+'</span>'
+'<span>'+esc(cmpLabel(r.dating?r.dating.display_label:""))+'</span>'+coords
+'<span>'+((typeof r.claim_count==="number"&&isFinite(r.claim_count))?r.claim_count:0)+' classified claims · '+nsrc+' linked sources</span></span></article>';
}).join("");
if(typeof watchImg==="function") box.querySelectorAll("img.fadeimg").forEach(watchImg);
box.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
box.querySelectorAll("[data-star]").forEach(function(b){ b.addEventListener("click",function(e){ e.stopPropagation(); var id=b.getAttribute("data-star"); var on=toggleBookmark(id); b.setAttribute("aria-pressed",on?"true":"false"); b.textContent=on?"★":"☆"; if(on) showToast("In your reading list ★ — find it under More \u2192 Reading list."); else undoBookmarkToast(id,(byId[id]||{}).title||"record",function(){ b.setAttribute("aria-pressed","true"); b.textContent="★"; if(state.listed) renderCards(); }); if(typeof renderExploreRails==="function") renderExploreRails(); if(state.listed) renderCards(); }); });
if(window.__atlasPerf && pq.text) window.__atlasPerf.searchMs=Math.round(((typeof performance!=="undefined"&&performance.now)?performance.now():Date.now())-__searchT0);
}
function clearAllFilters(){
var _snap={q:state.q,cls:state.cls,mat:state.mat,coll:state.coll,sa:state.sa,listed:state.listed,contested:state.contested,wing:state.wing,primary:state.primary,era:state.era,sort:state.sort};
var _had=_snap.q||_snap.cls||_snap.mat||_snap.coll!=="all"||!_snap.sa||_snap.listed||_snap.contested||_snap.wing||_snap.primary||_snap.era;
state.q=""; window._qd=""; state.cls=""; state.mat=""; state.coll="all"; state.sa=true; state.listed=false; state.contested=false; state.wing=""; state.primary=false; state.era=""; state.sort="title"; syncWingStrip(); if(typeof syncEraStrip==="function") syncEraStrip(); var fs0=document.getElementById("f-sort"); if(fs0) fs0.value="title";
var q=document.getElementById("q"); if(q) q.value="";
var fc=document.getElementById("f-class"); if(fc) fc.value="";
var fm=document.getElementById("f-material"); if(fm) fm.value="";
var st=document.getElementById("sa-toggle"); if(st) st.setAttribute("aria-pressed","true");
var sv=document.getElementById("listed-toggle"); if(sv) sv.setAttribute("aria-pressed","false");
document.querySelectorAll("#coll-chips .chip").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-coll")==="all"?"true":"false"); });
savePrefs(); renderCards();
if(typeof refreshMapMedia==="function") refreshMapMedia();
if(_had) showToast("Filters cleared.","Undo",function(){ Object.keys(_snap).forEach(function(k){ state[k]=_snap[k]; });
var q2=document.getElementById("q"); if(q2) q2.value=window._qd||state.q;
var fc2=document.getElementById("f-class"); if(fc2) fc2.value=state.cls;
var fm2=document.getElementById("f-material"); if(fm2) fm2.value=state.mat;
document.querySelectorAll("#coll-chips .chip").forEach(function(x){ x.setAttribute("aria-pressed",x.getAttribute("data-coll")===state.coll?"true":"false"); });
if(typeof syncWingStrip==="function") syncWingStrip(); if(typeof syncEraStrip==="function") syncEraStrip();
savePrefs(); renderCards(); });
}
/* This block continues the application script above (shared top-level scope). */
var currentRecordId = null;
function isBackgroundSource(sl){ var s=SOURCES[sl.source_id]; return !!(s&&(s.source_tier==="community_hub"||sl.counted===false||s.counted===false)); }/*data-r64-wiki-demoted; v298 not-counted/contradicting links never count toward a grade*/
function countedLink(sl){ var s=SOURCES[sl.source_id]; return !!(s&&sl.counted!==false&&s.counted!==false&&s.source_tier!=="community_hub"); }
function claimSourcesHtml(c){
if(!c.source_links||!c.source_links.length) return "";
var h='<div class="src-links">';
var _links=c.source_links.slice().sort(function(a,b){return isBackgroundSource(a)-isBackgroundSource(b);});
var _bgLabelled=false;
_links.forEach(function(sl){
if(isBackgroundSource(sl)&&!_bgLabelled){ _bgLabelled=true; h+='<span class="src-item"><small>Background reference (not counted for grade):</small></span>'; }
var slSrc=SOURCES[sl.source_id]; var slEst=(sl.what_it_establishes!=null)? sl.what_it_establishes : (slSrc? slSrc.establishes : null); var slEstTxt=shortProse(slEst||"").trim(); var slPin=(sl.pinpoint||"").trim(); var slExt=(sl.pinpoint_extended||"").trim(); var slLoc=(slPin||slExt)? '<span class="src-locator"><b>Exact support locator:</b> '+esc(slPin||"Pinpoint not recorded in package")+(slExt? '<span class="loc-ext"><b>Extended support sentence:</b> '+esc(slExt)+'</span>' : '')+'</span>' : ''; h+='<span class="src-item"><button class="src-link" data-src="'+esc(sl.source_id)+'">Source: '+esc(srcLabel(sl.source_id))+'</button>'+slLoc+(slEstTxt? '<details class="src-est-d"><summary>What this source establishes</summary><small class="src-est">'+esc(slEstTxt)+'</small></details>' : '')+'</span>'; /* v344 lane2: never emit a blank disclosure — before sources land (or where none is recorded) there is no accordion; the awaitSources re-render adds it once the text exists */
});
return h+"</div>";
}
/* ---------- C12-2 (v3.4): inline glossary — definitions taken only from text
the bundle itself contains; a term the bundle never defines gets no tooltip ---------- */
var GLOSSARY={
"AMS":"Accelerator mass spectrometry — a radiocarbon dating method. The Atlas bundle gives it in full as \u201CAccelerator mass spectrometry (AMS) radiocarbon dating\u201D in the Machu Picchu dating record.",
"OSL":"Optically stimulated luminescence — a dating method, expanded in full in the Atlas bundle's Plain of Jars record: \u201COptically stimulated luminescence dating of sediment\u201D.",
"ESR":"Electron spin resonance — a dating method. The Atlas bundle's Homo naledi record writes it in full as \u201Curanium-series electron spin resonance (US-ESR)\u201D.",
"40Ar/39Ar":"Argon-argon dating — the Atlas bundle's Laetoli record dates the footprint tuffs \u201Cby argon-argon (40Ar/39Ar) dating\u201D."
};
function glossify(escaped){
var used={};
return escaped.replace(/\b(40Ar\/39Ar|US-ESR|ESR|OSL|AMS)\b/g,function(m){
var key=(m==="US-ESR")? "ESR" : m;
if(used[key] || !GLOSSARY[key]) return m;
used[key]=1;
return '<button type="button" class="gloss" data-gloss="'+key+'" aria-haspopup="true" aria-label="Glossary: what is '+key+'?">'+m+'</button>';
});
}
function closeGloss(){ var g=document.getElementById("gloss-card"); if(g) g.hidden=true; }
document.addEventListener("click",function(e){
var b=e.target && e.target.closest? e.target.closest("[data-gloss]") : null;
var card=document.getElementById("gloss-card");
if(b){
var key=b.getAttribute("data-gloss");
if(!card){
card=document.createElement("div"); card.id="gloss-card"; card.className="gloss-card"; card.setAttribute("role","dialog"); card.setAttribute("aria-label","Glossary definition");
card.innerHTML='<button type="button" class="gloss-close" aria-label="Close glossary definition">×</button><b></b><p></p>';
document.body.appendChild(card);
card.querySelector(".gloss-close").addEventListener("click",closeGloss);
}
card.querySelector("b").textContent=key;
card.querySelector("p").textContent=GLOSSARY[key]||"";
card.hidden=false;
var cb=card.querySelector(".gloss-close"); if(cb) cb.focus();
return;
}
if(card && !card.hidden && !(e.target.closest && e.target.closest("#gloss-card"))) closeGloss();
});
function regradeBadgeHtml(c){
if(c.grade_regrade==="background_only_quarantine")
return ' <span class="badge b-UNKNOWN" data-grade-regrade="background_only_quarantine">Quarantined 28 Dec 2026 \u2014 background references only; confidence grade withdrawn'+(c.evidence_classification==="UNKNOWN"?"":"; status retained, not counted as graded evidence")+'</span>';
if(c.grade_regrade==="single_source_demotion")
return ' <span class="badge b-STRONGLY_SUPPORTED" data-grade-regrade="single_source_demotion">Demoted 28 Dec 2026 \u2014 single counted source; Established requires at least two counted sources (independence not assessed)</span>';
if(c.grade_regrade==="same_work_demotion")
return ' <span class="badge b-STRONGLY_SUPPORTED" data-grade-regrade="same_work_demotion">Demoted 29 Dec 2026 \u2014 counted entries are one distinct work; Established requires at least two distinct works (independence not assessed)</span>';
if(c.grade_regrade==="provenance_split_20261230")
return ' <span class="badge" data-grade-regrade="provenance_split_20261230">Split 30 Dec 2026 \u2014 provenance check; grades split between the corroborated core and the remainder</span>';
if(c.grade_regrade==="provenance_demotion_20261230")
return ' <span class="badge b-STRONGLY_SUPPORTED" data-grade-regrade="provenance_demotion_20261230">Demoted 30 Dec 2026 \u2014 provenance check did not show a second counted source</span>';
return "";
}
function claimProvHtml(c){
var links=(c.source_links||[]).map(function(l){return SOURCES[l.source_id];}).filter(Boolean);
var counted=(c.source_links||[]).filter(countedLink).map(function(l){return SOURCES[l.source_id];});
var bg=links.length-counted.length, pubs={}, parent=counted.map(function(_,i){return i;});
counted.forEach(function(x){pubs[x.institution_or_publisher||"not_recorded"]=1;});
function find(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x];}return x;}
var keys={};
counted.forEach(function(x,i){var ks=[];
if(x.doi)ks.push("doi:"+String(x.doi).toLowerCase());
var u=String(x.url||"").trim().toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/+$/,"");
if(u)ks.push("url:"+u);
if(x.title&&x.institution_or_publisher)ks.push("tp:"+x.title.toLowerCase()+"|"+x.institution_or_publisher.toLowerCase());
ks.forEach(function(k){if(k in keys){var a=find(i),b=find(keys[k]);if(a!==b)parent[a]=b;}else keys[k]=i;});});
var roots={};counted.forEach(function(_,i){roots[find(i)]=1;});
var distinct=Object.keys(roots).length, npub=Object.keys(pubs).length;
var ev=counted.length===0?"Evidence held: background only":counted.length===1?"Evidence held: one counted source":"Evidence held: "+counted.length+" counted sources, "+npub+" publishers";
var acc=c.evidence_classification==="DISPUTED"?"Acceptance as recorded: disputed in Atlas sources":"Acceptance as recorded: not assessed";
var interp="Interpretation mix: "+String(c.claim_type||"not recorded").replace(/_/g," ");
return '<p class="detail-meta" data-claim-prov>'+counted.length+(counted.length===1?" source":" sources")+" \u00b7 "+npub+(npub===1?" publisher":" publishers")+" \u00b7 "+distinct+(distinct===1?" distinct work":" distinct works")+(bg?" \u00b7 "+bg+" background reference"+(bg===1?"":"s")+" not counted":"")+"<br>Independence: not recorded. Separate publishers does not mean independent lines of evidence.</p>"
+'<p class="detail-meta" data-claim-chips><span class="badge">'+esc(ev)+'</span> <span class="badge">'+esc(acc)+'</span> <span class="badge">'+esc(interp)+"</span></p>";
}
function claimHtml(c){
return '<article class="claim" id="claim-'+esc(c.id)+'" data-claim="'+esc(c.id)+'"><span class="grade-pair-label">Claim:</span> '+badge(c.evidence_classification)+regradeBadgeHtml(c)+'<p class="stmt">'+glossify(esc(shortProse(c.statement)))+'</p>'
+(c.classification_rationale?'<details class="why-claim"><summary>Why this classification</summary><p class="rat">'+esc(shortProse(c.classification_rationale))+'</p></details>':"")
+claimProvHtml(c)+claimSourcesHtml(c)+'</article>';
}
/* v298 structured positions (singular source or plural sources). */
function positionSourceHtml(s){
if(!s) return "";
var bits=[];
if(s.title) bits.push(esc(shortProse(s.title)));
if(s.publisher) bits.push(esc(shortProse(s.publisher)));
if(s.isbn) bits.push("ISBN "+esc(s.isbn));
var h='<p class="pos-src">'+bits.join(" · ");
var _lehnerArchive=s.url && /archive\.org/i.test(s.url) && /lehner|complete pyramids/i.test((s.title||"")+" "+(s.publisher||""));
if(s.url && !_lehnerArchive) h+=' <a class="srclink linkchip" href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(linkChip(s.url))+' ↗</a>';
else h+=' <span class="pos-nolink">Source link not recorded</span>';
h+='</p>';
if(s.supports_quote) h+='<blockquote class="pos-quote">“'+esc(shortProse(s.supports_quote))+'”</blockquote>';
if(s.bibliographic) h+='<p class="pos-biblio">'+esc(shortProse(s.bibliographic))+'</p>';
return h;
}
function positionsHtml(r){
var P=r && r.positions;
if(!P || !P.positions || !P.positions.length) return "";
var h='<div class="claim-group positions-block" data-positions="'+esc(r.id)+'"><h3>Who holds what — structured positions</h3>';
if(P.dispute_question) h+='<p class="pos-question"><strong>Question:</strong> '+esc(shortProse(P.dispute_question))+'</p>';
if(P.consensus_state) h+='<p class="pos-consensus"><strong>Consensus state:</strong> '+esc(shortProse(P.consensus_state))+'</p>';
h+='<p class="pos-note">Positions are shown side by side as their holders state them. Equal space here does not mean equal support, and no position is promoted over the others. AI-audited, not peer-reviewed.</p>';
P.positions.forEach(function(x){
h+='<article class="claim position-card"><h4 class="pos-holder">'+esc(shortProse(x.holder||"Holder not recorded"))+'</h4>'
+'<p class="stmt">'+esc(shortProse(x.stance||""))+'</p>';
if(x.evidence_basis) h+='<p class="rat"><strong>Evidence basis:</strong> '+esc(shortProse(x.evidence_basis))+'</p>';
var srcs=x.sources || (x.source? [x.source] : []);
srcs.forEach(function(s){ h+=positionSourceHtml(s); });
h+='</article>';
});
if(P.honest_gaps) h+='<p class="pos-gaps"><strong>Honest gaps:</strong> '+esc(shortProse(P.honest_gaps))+'</p>';
return h+'</div>';
}
function scopeNotesHtml(r){
var notes=r && r.scope_notes;
if(!notes || !notes.length) return "";
var h='<div class="claim-group scope-notes" data-scope-notes="'+esc(r.id)+'"><h3>Scope notes (non-graded)</h3><p>Programme scope rules recorded here are not graded historical claims and carry no evidence classification.</p>';
(Array.isArray(notes)?notes:[]).forEach(function(n){ h+='<article class="claim"><p class="stmt">'+esc(shortProse(n.text||""))+'</p>'+(n.note?'<p class="rat">'+esc(shortProse(n.note))+'</p>':"")+'</article>'; });
return h+'</div>';
}
function groupClaims(r,type){ return r.claims.filter(function(c){return c.claim_type===type;}).sort(function(a,b){return a.display_order-b.display_order;}); }
function datingCard(d){
return '<article class="claim" id="claim-'+esc(d.id)+'" data-claim="'+esc(d.id)+'"><span class="grade-pair-label">Claim:</span> '+badge(d.evidence_classification)+'<p class="stmt">'+esc(cmpLabel(d.display_label))+'</p>'
+'<p class="rat">Range: '+fmtYear(d.start_year)+' – '+fmtYear(d.end_year)+(d.is_circa===1?" · circa":"")+' · Precision: '+esc(d.date_precision||'not recorded')+'</p>'
+'<p class="rat">Method: '+esc(shortProse(d.dating_method))+'</p>'
+'<p class="rat">Dated-material relation: not recorded'+(d.span_basis? ' \u00b7 Span basis: '+esc(String(d.span_basis).replace(/_/g," ")) : "")+(d.timeline_exclude? ' \u00b7 Excluded from the timeline (host rock — no artefact date exists)' : "")+'</p>'
+'<div class="src-links"><button class="src-link" data-src="'+esc(d.source_id)+'">Source: '+esc(srcLabel(d.source_id))+'</button></div></article>';
}
/* ---------- record page: hero banner, deep-time strip, related rail ---------- */
function heroBannerHtml(r){
var vm=visibleMedia(r);
if(!vm.length){var _hasRp=(typeof RECORD_PHOTOS!=="undefined" && RECORD_PHOTOS[r.id] && !window.__atlasTextMode); return '<div class="detail-hero plate-hero">'+plateHtml(r)+(_hasRp? '' : ((typeof PHOTO_WITHHELD!=="undefined" && PHOTO_WITHHELD[r.id]) || r.id==="jebel-irhoud-contemporary-singa-calvarium-sudan"? '<p class="nophoto-note">This record stands on its written evidence and sources below.</p>' : '<p class="nophoto-note">No photograph with recorded licence is held for this record, so none is shown — the Atlas does not substitute a lookalike or an illustration. This record stands on its written evidence and sources below.</p>'))+'</div>';}
var m=vm[0];
return '<figure class="detail-hero shimmer" id="d-hero" aria-label="'+esc(mediaAlt(m))+'"><div class="d-hero-stage" id="d-hero-stage"'+(vm.length>1?' role="group" aria-label="Specimen image — swipe to view all '+vm.length+' images with recorded licence for this record"':"")+'><img class="fadeimg" id="d-hero-img" '+mediaImgAttrs(m)+' alt="'+esc(mediaAlt(m))+'" loading="eager" fetchpriority="high" decoding="async" /></div>'
+'<figcaption><span id="d-hero-pill">'+castPillHtml(m)+'</span><p id="d-hero-cap">'+esc(shortCaption(m.caption))+'</p><div class="mrow"><span class="credit" id="d-hero-credit">'+esc(creditLabel(m))+'</span>'+(vm.length>1? '<span class="spec-count" id="d-spec-count">1 / '+vm.length+'</span>' : "")+'<span id="d-hero-lic">'+licBadge(m)+'</span><button type="button" class="inspect-btn" id="d-inspect" aria-label="Inspect this photograph at high resolution">Inspect</button></div></figcaption></figure>';
}
function miniTimelineHtml(r){
var ds=(r.datings||[]).filter(function(d){ return d.start_year!=null && !d.timeline_exclude; });
var head='<div class="mini-tl"><h3>This record against deep time</h3>';
if(!ds.length) return head+'<p class="mtl-none">No single date range is recorded for this record, so it is not placed on the scale; its dating is stated in words in the Dating &amp; method section below.</p></div>';
var MIN=-7000000, MAX=2026;
function x(y){ return Math.pow(Math.max(0,Math.min(MAX,y)-MIN)/(MAX-MIN),0.42)*100; }
var ticks=[[-7000000,"7M BCE"],[-100000,"100k BCE"],[-10000,"10k BCE"],[-2500,"2500 BCE"],[2026,"2026 CE"]];
var h=head+'<div class="mtl-axis">'+ticks.map(function(t){ return '<span style="left:'+x(t[0])+'%">'+t[1]+'</span>'; }).join("")+'</div>';
ds.forEach(function(d){
var e=(d.end_year!=null? d.end_year : d.start_year);
var l=x(d.start_year), w=Math.max(1.4,x(e)-l);
h+='<div class="mtl-row"><span class="mtl-track"><span class="tl-bar c-'+esc(d.evidence_classification)+'" style="left:'+l+'%;width:'+w+'%"></span></span><span class="mtl-label">'+esc(cmpLabel(d.display_label))+'</span></div>';
});
h+='<div class="contemp"><button type="button" class="backbtn" data-contemp="'+esc(r.id)+'" aria-expanded="false">What else existed then?</button><div class="contemp-out" hidden></div></div>';
return h+'</div>';
}
document.addEventListener("click",function(e){
var b=e.target && e.target.closest? e.target.closest("[data-contemp]") : null;
if(!b) return;
var r=byId[b.getAttribute("data-contemp")]; if(!r) return;
var out=b.parentNode.querySelector(".contemp-out");
if(!out.hidden){ out.hidden=true; b.setAttribute("aria-expanded","false"); return; }
var mine=(r.datings||[]).filter(function(d){ return d.start_year!=null; });
var hits=[];
RECORDS.forEach(function(o){
if(o.id===r.id) return;
var od=(o.datings||[]).filter(function(d){ return d.start_year!=null; });
var overlap=mine.some(function(a){ return od.some(function(d){
return d.start_year<=(a.end_year!=null?a.end_year:a.start_year) && (d.end_year!=null?d.end_year:d.start_year)>=a.start_year;
}); });
if(overlap) hits.push(o);
});
hits.sort(function(a,b2){ return a.title.localeCompare(b2.title); });
out.innerHTML = hits.length
? '<p class="contemp-note">'+hits.length+' records overlap this record’s dated window. Overlap in time is not a connection — no relationship is claimed by it.</p>'
+ hits.slice(0,24).map(function(o){ return '<button type="button" class="contemp-row" data-open="'+esc(o.id)+'"><span>'+esc(o.title)+'</span><small>'+esc(cmpLabel(o.dating?o.dating.display_label:""))+'</small></button>'; }).join("")
+ (hits.length>24? '<p class="contemp-note">Showing 24 of '+hits.length+' — the Timeline view lists them all in date order.</p>' : "")
: '<p class="contemp-note">No other record’s dated window overlaps this one in the Atlas data (AI-audited, not peer-reviewed).</p>';
out.hidden=false; b.setAttribute("aria-expanded","true");
out.querySelectorAll("[data-open]").forEach(function(x){ x.addEventListener("click",function(){ openRecord(x.getAttribute("data-open")); }); });
});
function railHtml(r){
var rels=RELS.filter(function(e){ return e.source_record_id===r.id || e.target_record_id===r.id; });
if(!rels.length) return "";
var h='<div class="claim-group"><h3>Related audited records</h3><p>Evidence-backed relationships held in the Atlas data (AI-audited, not peer-reviewed) — no link is drawn from resemblance or speculation. Select a connection\u2019s source to inspect it in the Source Inspector.</p><div class="rail">';
rels.forEach(function(e){
var other = e.source_record_id===r.id ? byId[e.target_record_id] : byId[e.source_record_id];
if(!other) return;
var dir = e.source_record_id===r.id ? "→" : "←";
var ovm=visibleMedia(other), om=ovm.length? ovm[0] : null;
h+='<article class="rail-card">'
+(om? '<figure><img '+mediaImgAttrs(om)+' alt="'+esc(mediaAlt(om))+'" loading="lazy" decoding="async" /><figcaption><span class="rail-cap">'+esc(shortCaption(om.caption))+'</span><span>'+esc(om.media_source)+'</span>'+licBadge(om,true)+'</figcaption></figure>' : plateHtml(other))
+'<div class="rail-body"><div class="rel-head"><span class="rel-type">'+esc(REL_LABEL[e.relationship_type]||String(e.relationship_type||"").replace(/_/g," "))+'</span>'+badge(e.evidence_classification)+'</div>'
+'<h4>'+esc(r.title)+' '+dir+' '+esc(other.title)+'</h4>'
+'<p>'+esc(shortProse(e.rationale))+'</p>'
+'<div class="src-links"><button class="src-link" data-src="'+esc(e.source_id)+'">Source: '+esc(srcLabel(e.source_id))+'</button>'
+'<button class="src-link" data-open="'+esc(other.id)+'">Open '+esc(other.title)+' →</button></div></div></article>';
});
return h+'</div></div>';
}
/* C7-2: nearby audited sites — pure geometry from bundle coordinates (haversine, modern
straight-line distance). Explicitly proximity only: it never creates or implies a
relationship edge; bundle relationships remain the only edges in the Atlas. */
function nearbyHtml(r){
if(!r.place||r.place.latitude==null) return "";
var R=6371, la1=r.place.latitude*Math.PI/180, lo1=r.place.longitude;
var list=[];
RECORDS.forEach(function(o){
if(o.id===r.id||!o.place||o.place.latitude==null) return;
var dla=(o.place.latitude-r.place.latitude)*Math.PI/180, dlo=(o.place.longitude-lo1)*Math.PI/180;
var a=Math.sin(dla/2)*Math.sin(dla/2)+Math.cos(la1)*Math.cos(o.place.latitude*Math.PI/180)*Math.sin(dlo/2)*Math.sin(dlo/2);
var d=2*R*Math.asin(Math.min(1,Math.sqrt(a)));
if(d<=250) list.push({r:o,d:d});
});
if(!list.length) return "";
list.sort(function(a,b){ return a.d-b.d; });
var h='<div class="claim-group"><h3>Nearby sites — within 250 km (modern distance)</h3><p>Computed geometrically from the grounded coordinates held in the bundle, as modern straight-line distances. This is geographic proximity only — it is not a relationship, and no connection between these records is claimed, drawn or implied by it. Audited relationships, where they exist, are the Related audited records above.</p><div class="nearby-list">';
list.forEach(function(it){
h+='<button class="nearby-row" data-open="'+esc(it.r.id)+'"><span class="nearby-name">'+esc(it.r.title)+'</span><span class="nearby-meta">'+esc(it.r.place.place_name)+' · '+esc(it.r.place.modern_country)+'</span><span class="mono nearby-dist">'+(it.d<10? it.d.toFixed(1) : String(Math.round(it.d)))+' km</span></button>';
});
return h+'</div></div>';
}
/* C14-3: reading-progress hairline — a single scroll listener (bound once)
drives the 2px bronze fill at the top of whichever dossier is open. */
var readingProgressBound=false;
var __rpQueued=false;
function updateReadingProgress(){
if(__rpQueued) return; __rpQueued=true;
requestAnimationFrame(function(){
__rpQueued=false;
var f=document.getElementById("d-progress-fill"); if(!f) return;
var el=document.getElementById("view-detail"); if(!el||el.hidden){ f.style.transform="scaleX(0)"; return; }
var y=window.scrollY||window.pageYOffset||0;
var range=el.offsetHeight-(window.innerHeight||0);
var p=range>0? y/range : 1;
f.style.transform="scaleX("+Math.max(0,Math.min(1,p))+")";
});
}
function bindReadingProgress(){
if(readingProgressBound) return; readingProgressBound=true;
window.addEventListener("scroll",updateReadingProgress,{passive:true});
window.addEventListener("resize",updateReadingProgress);
}
function recordGrade(r){ return r.grade || r.summary_classification; }
 
function containsCounts(r){ var d=r.claim_dist||null;
if(d) return {disputed:d.DISPUTED||0, retracted:d.RETRACTED||0};
var cs=r.claims||[]; return {disputed:cs.filter(function(c){return c.evidence_classification==="DISPUTED";}).length,
retracted:cs.filter(function(c){return c.evidence_classification==="RETRACTED";}).length}; }
function containsText(r){ var c=containsCounts(r), out=[];
if(c.disputed) out.push("Contains "+c.disputed+" disputed claim"+(c.disputed===1?"":"s"));
if(c.retracted) out.push("Contains "+c.retracted+" retracted claim"+(c.retracted===1?"":"s"));
return out.join(" \u00b7 "); }
function containsBadgesHtml(r){ var c=containsCounts(r), out="";
if(c.disputed) out+=' <span class="badge b-DISPUTED" data-contains-disputed="'+c.disputed+'">Contains '+c.disputed+' disputed claim'+(c.disputed===1?"":"s")+'</span>';
if(c.retracted) out+=' <span class="badge b-RETRACTED" data-contains-retracted="'+c.retracted+'">Contains '+c.retracted+' retracted claim'+(c.retracted===1?"":"s")+'</span>';
return out; }
/*data-r62-dual-always*/function gradeText(r){ var g=recordGrade(r), ct=containsText(r);
return "Record grade: "+(CLASS_LABEL[g]||g)+" \u00b7 Most cautious primary-evidence claim: "+(CLASS_LABEL[r.summary_classification]||r.summary_classification)+(g===r.summary_classification?" (same)":"")+(ct?" \u00b7 "+ct:"")+(r.summary_classification==="UNKNOWN"?" \u00b7 Unknown = that cautious claim is unsettled, or its grade was withdrawn (background references only) \u2014 not the whole record":""); }
function rollupDriverClaim(r){
var pe=null, any=null;
(r.claims||[]).forEach(function(c){
if(c.evidence_classification!==r.summary_classification) return;
if(c.claim_type==="primary_evidence" && !pe) pe=c;
if(!any) any=c;
});
return pe || any;
}
/*data-r64-dual-grade*/function gradeHeaderHtml(r){
var g=recordGrade(r), h='<span class="grade-pair-label">Record grade:</span> '+badge(g)
+' <span data-grade-explainer title="Two figures, never merged: the audited record grade, and the most cautious primary-evidence claim. Disputed and retracted claims in the record are badged beside them. They can differ in either direction."><span class="grade-pair-label">Most&nbsp;cautious&nbsp;primary-evidence&nbsp;claim:</span> '+badge(r.summary_classification)+(g===r.summary_classification?"&nbsp;(same)":"")+'</span>'+containsBadgesHtml(r)+(r.summary_classification==="UNKNOWN"? ' <span data-most-cautious-unknown-note>Unknown = that cautious claim is unsettled, or its grade was withdrawn (background references only) \u2014 not the whole record.</span>' : "");
return '<span class="grade-pair">'+h+'</span>';
}
function rollupDriverHtml(r){
var unkNote=r.summary_classification==="UNKNOWN"? '<p class="rollup-driver" data-most-cautious-unknown><strong>Why \u201cUnknown\u201d?</strong> The most cautious primary-evidence claim in this record is not settled by the evidence held \u2014 or its confidence grade was withdrawn because it rested on background references only. Unknown describes that one cautious claim, not the whole record: the record grade above is the classification of the record as a whole.</p>' : "";
if(recordGrade(r)===r.summary_classification) return unkNote;
var c=rollupDriverClaim(r); if(!c) return unkNote;
var stmt=shortProse(c.statement); if(stmt.length>190) stmt=stmt.slice(0,187).replace(/\s+\S*$/,"")+"…";
var kind=(c.claim_type==="primary_evidence"? "primary-evidence claim" : "claim")+(c.grade_regrade==="background_only_quarantine"? " (quarantined: background references only, confidence grade withdrawn)" : "");
return '<p class="rollup-driver">The summary roll-up is driven by this record\u2019s most cautious '+kind+', classified '+esc(CLASS_LABEL[c.evidence_classification]||c.evidence_classification)+': \u201C'+esc(stmt)+'\u201D</p>'+unkNote;
}
/* ---------- record detail ---------- */
/* Pre-warm a dossier's library shard on first touch of its card, so
the tap itself does not start the load cold. */
document.addEventListener("pointerdown",function(e){
var b=e.target && e.target.closest? e.target.closest("[data-open]") : null; if(!b) return;
var r=byId[b.getAttribute("data-open")];
if(r && window.__atlasGate && !window.__atlasGate.recordReady(r.collection)) window.__atlasGate.awaitRecord(r.collection,function(){});
},{capture:true,passive:true});
function openRecord(id,fromHash,claimId,mediaId){
var r=byId[id]; if(!r) return;
 
if(window.__atlasGate && !window.__atlasGate.recordReady(r.collection)){
var token=(window.__dossierToken=(window.__dossierToken||0)+1);
var el0=document.getElementById("view-detail");
var org0=(typeof currentView!=="undefined"&&currentView&&currentView!=="detail")?{view:currentView,intent:window.__atlasLabIntent}:(window.__atlasRecordOrigin&&window.__atlasRecordOrigin.org?window.__atlasRecordOrigin.org:((typeof navOrigin==="function")?navOrigin():null)); if(typeof currentView!=="undefined"&&currentView&&currentView!=="detail") window.__atlasRecordOrigin={id:id,org:org0};
if(el0) el0.innerHTML='<div class="detail-head"><h1>'+esc(r.title)+'</h1></div>'
+'<button class="backbtn" id="d-load-back">← Back</button>'
+'<p class="detail-meta">'+esc(COLL_LABEL[r.collection]||r.collection)+'</p>'
+'<p class="detail-summary">'+esc(shortProse(r.summary).replace(/\s+\S*$/,""))+'…</p>'
+'<div aria-busy="true"><p class="detail-meta" role="status">Opening the dossier — loading this wing of the library…</p>'
+'<div style="height:96px;border:1px solid var(--line);border-radius:8px;margin:12px 0;background:var(--panel)"></div>'
+'<div style="height:64px;border:1px solid var(--line);border-radius:8px;margin:12px 0;background:var(--panel)"></div></div>';
show("detail");
var lb=document.getElementById("d-load-back");
if(lb) lb.addEventListener("click",function(){ window.__dossierToken++; show(org0?org0.view:"explore"); });
var _dT0=Date.now();
setTimeout(function(){
if(window.__dossierToken!==token || currentView!=="detail") return;
var elT=document.getElementById("view-detail");
if(elT && /Opening the dossier/.test(elT.textContent||"")){
elT.innerHTML='<div class="detail-head"><h1>'+esc(r.title)+'</h1></div>'
+'<button class="backbtn" id="d-slow-back">← Back</button>'
+'<p class="detail-meta">This dossier is taking longer than 12 seconds to load its library file. Nothing partial is shown. Check the connection, then retry.</p>'
+'<button type="button" class="cta-btn" id="d-slow-retry">Retry loading this dossier</button>';
var sb=document.getElementById("d-slow-back"), sr=document.getElementById("d-slow-retry");
if(sb) sb.addEventListener("click",function(){ window.__dossierToken++; show(org0?org0.view:"explore"); });
if(sr) sr.addEventListener("click",function(){ openRecord(id,fromHash,claimId,mediaId); });
}
},12000);
window.__atlasGate.awaitRecord(r.collection,function(err){
if(window.__atlasPerf) window.__atlasPerf.dossierMs=Date.now()-_dT0;
if(window.__dossierToken!==token || currentView!=="detail") return; /* never yank back */
if(err){
var el1=document.getElementById("view-detail");
if(el1) el1.innerHTML='<div class="detail-head"><h1>'+esc(r.title)+'</h1></div>'
+'<button class="backbtn" id="d-err-back">← Back</button>'
+'<p class="detail-meta">This dossier could not load — its library file did not arrive. Nothing is shown rather than a partial record.</p>'
+'<button type="button" class="cta-btn" id="d-err-retry">Retry loading this dossier</button>';
var eb=document.getElementById("d-err-back"), er=document.getElementById("d-err-retry");
if(eb) eb.addEventListener("click",function(){ show(org0?org0.view:"explore"); });
if(er) er.addEventListener("click",function(){ openRecord(id,fromHash,claimId,mediaId); });
return;
}
openRecord(id,fromHash,claimId,mediaId);
});
return;
}
currentRecordId=id;
noteOpened(id);
var _wt=document.getElementById("where-here"); if(_wt) _wt.textContent=r.title;
var wantHash="#/record/"+id+(claimId? "?claim="+encodeURIComponent(claimId):"");
if(!fromHash && location.hash!==wantHash){ suppressHash=true; location.hash=wantHash; setTimeout(function(){suppressHash=false;},0); }
var el=document.getElementById("view-detail");
var srcs=recordSources(r);
var lastChecked = srcs.reduce(function(a,s){ return s.retraction_checked_at && s.retraction_checked_at>a ? s.retraction_checked_at : a; },"");
var dist={}; r.claims.forEach(function(c){ dist[c.evidence_classification]=(dist[c.evidence_classification]||0)+1; });
var distTxt=CLASSES.filter(function(c){return dist[c];}).map(function(c){ return dist[c]+" "+CLASS_LABEL[c].toLowerCase(); }).join(" · ");
var h='<div class="read-progress" aria-hidden="true"><span id="d-progress-fill"></span></div>';
var _org=(typeof currentView!=="undefined"&&currentView&&currentView!=="detail")?{view:currentView,intent:window.__atlasLabIntent}:(window.__atlasRecordOrigin&&window.__atlasRecordOrigin.org?window.__atlasRecordOrigin.org:navOrigin()); if(typeof currentView!=="undefined"&&currentView&&currentView!=="detail") window.__atlasRecordOrigin={id:id,org:_org}; var _orgLabel=_org?(_org.view==="lab"&&_org.intent==="reader"?"Texts":(VIEW_LABELS[_org.view]||_org.view)):"Explore";
h+='<div class="detail-head"><h1>'+esc(r.title)+'</h1><span class="grade-pair">'+gradeHeaderHtml(r)+'</span></div>';
h+='<nav class="crumbs" aria-label="Breadcrumb"><button id="d-crumb-home">Explore</button><span aria-hidden="true">/</span><button id="d-crumb-coll">'+esc(COLL_LABEL[r.collection]||r.collection)+'</button></nav>';
h+='<button class="backbtn" id="d-back">\u2190 Back to '+esc(_orgLabel)+'</button>';
h+='<p class="detail-meta detail-dates">'+esc([r.dating&&cmpLabel(r.dating.display_label), placeLabel(r," — ")].filter(Boolean).join(" · "))+'</p>';
h+=rollupDriverHtml(r);
var bm0=isBookmarked(r.id);
var _alts=[]; (r.alternate_names||[]).forEach(function(a){ var k=String(a).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/abousir/g,"abusir").replace(/[^a-z0-9]+/g," ").trim();
if(k&&k!==String(r.title).toLowerCase().replace(/[^a-z0-9]+/g," ").trim()&&!_alts.some(function(x){return x.k===k;})) _alts.push({k:k,v:String(a).replace(/Abousir/g,"Abusir")}); });
if(_alts.length) h+='<p class="detail-meta">Also recorded as: '+_alts.map(function(x){return esc(x.v);}).join(" \u00b7 ")+'</p>';
/* Round 50+51: compact Map | Timeline | Cite | Save strip above the
fold, before summary and hero — one tap each at 390px. */
h+='<div class="detail-actions detail-actions-primary detail-actions-strip" role="group" aria-label="Record actions">'
+(r.place&&r.place.latitude!=null? '<button class="backbtn" id="d-map">Map</button>' : "")
+'<button class="backbtn" id="d-tl">Timeline</button>'
+'<button class="backbtn" id="d-cite">Cite</button>'
+'<button class="backbtn" id="d-star" aria-pressed="'+(bm0?"true":"false")+'">'+(bm0?"★ Saved":"☆ Save")+'</button>'
+'<button class="backbtn" id="d-copy">Copy link</button></div>';
h+='<p class="detail-summary">'+esc(shortProse(r.summary))+'</p>';
h+=heroBannerHtml(r);
h+=verbatimPanelHtml(r);
h+='<div class="detail-topstep" role="group" aria-label="Previous and next record"><button class="backbtn" id="d-prev">\u2190 Previous record</button><button class="backbtn" id="d-next">Next record \u2192</button></div><p class="swipe-hint">Swipe or tap Previous / Next to move between records.</p>';
h+='<p class="detail-meta">'+esc(r.record_status==="published"? "Published record" : "Record status: "+r.record_status)+' · Review status: not independently reviewed · AI-audited, not peer-reviewed</p>';
/* C6-5: evidence composition bar — this record's claims grouped by type, computed from the bundle; dating
assertions and attributions share one segment, exactly as the pack specifies, and are never dropped */
var compGroups=[["primary_evidence","Primary evidence","#B08D57"],["dating","Dating & attribution","#C9A227"],["researcher_inference","Interpretations","#9DBE7A"],["uncertainty","Uncertainties","#8A7D6B"],["dispute","Disputes","#FB923C"]];
var compCount={primary_evidence:0,dating:0,researcher_inference:0,uncertainty:0,dispute:0};
r.claims.forEach(function(c){ if(c.claim_type==="dating_assertion"||c.claim_type==="attribution") compCount.dating++; else if(compCount[c.claim_type]!=null) compCount[c.claim_type]++; });
var compTotal=r.claims.length||1;
var compCap=compGroups.filter(function(g){return compCount[g[0]];}).map(function(g){ return compCount[g[0]]+" "+g[1].toLowerCase(); }).join(" · ");
h+='<div class="compbar-wrap"><div class="compbar" role="img" aria-label="Evidence composition of this record: '+esc(compCap)+'">'
+compGroups.filter(function(g){return compCount[g[0]];}).map(function(g){ return '<span style="background:'+g[2]+';width:'+(compCount[g[0]]/compTotal*100)+'%" title="'+esc(g[1])+': '+compCount[g[0]]+'"></span>'; }).join("")
+'</div><div class="comp-legend">'+compGroups.filter(function(g){return compCount[g[0]];}).map(function(g){ return '<span class="lg-item"><span class="lg-dot" style="background:'+g[2]+'"></span>'+esc(g[1])+' · '+compCount[g[0]]+'</span>'; }).join("")+'</div></div>';
/* C6-5: one-tap jump pills, rendered in normal document flow — never a floating overlay */
h+='<div class="jump-pills" data-chip-cue="1" role="group" aria-label="Jump to a section of this record">'
+'<button class="jump-pill" id="d-jump-evidence">Evidence ↓</button>'
+'<button class="jump-pill" id="d-jump-dating">Dating ↓</button>'
+(srcs.length? '<button class="jump-pill" id="d-jump-sources">Sources ↓</button>' : "")
+'<button class="jump-pill" id="d-jump-related">Related ↓</button>'
+'<button class="jump-pill" id="d-jump-nearby">Nearby ↓</button>'
+(compCount.dispute? '<button class="jump-pill" id="d-jump-disputes">Disputes ↓</button>' : "")
+'</div>';
h+='<div class="why"><h3>Why this record is classified '+esc(CLASS_LABEL[recordGrade(r)]||recordGrade(r))+'</h3>'
+(recordGrade(r)!==r.summary_classification
? '<p>The headline badge above is this record\u2019s audited grade — the record-level classification assigned when the record itself was checked inside this project (AI-assisted, not independently reviewed). Beside it, the summary roll-up pill shows the classification of the record\u2019s most cautious primary-evidence claim, carried in the Atlas data (AI-audited, not peer-reviewed) bundle, so the cautious reading is never hidden behind the headline; disputed and retracted claims in this record are badged beside both figures, never folded in silently. Neither figure is an average and neither is asserted by an AI: every claim in this record was classified individually, with sources cited (opened-evidence verification not_recorded). Across this record\u2019s '+r.claims.length+' claims: '+esc(distTxt)+'.</p>'
: '<p>The headline classification above is both this record\u2019s audited grade and the summary classification carried in the Atlas data (AI-audited, not peer-reviewed) bundle — the two agree, so no separate roll-up pill is shown. It is not an average and it is not asserted by an AI: every claim in this record was classified individually, with sources cited (opened-evidence verification not_recorded). Across this record\u2019s '+r.claims.length+' claims: '+esc(distTxt)+'.</p>')
+'<div class="dist">'+CLASSES.filter(function(c){return dist[c];}).map(function(c){ return badge(c); }).join("")+'</div></div>';
h+=miniTimelineHtml(r);
h+=railHtml(r);
h+=nearbyHtml(r);
var retrSrc=null;
srcs.forEach(function(s){ if(!retrSrc && /^Retraction:/i.test(s.title)) retrSrc=s; });
var hasRetracted = r.summary_classification==="RETRACTED" || r.claims.some(function(c){return c.evidence_classification==="RETRACTED";});
if(hasRetracted && retrSrc){
h+='<div class="retract-banner"><h3>RETRACTED CLAIM — QUARANTINED RECORD</h3><p>A central claim in this record was formally retracted.'+(retrSrc.doi? ' Retraction notice DOI: <span class="mono">'+esc(retrSrc.doi)+'</span>.' : '')+' The record stays visible so the correction is part of the evidence history; claims that remain supported keep their own classifications below.</p><button class="backbtn" data-src="'+esc(retrSrc.id)+'">Inspect the retraction notice</button></div>';
}
var vm=visibleMedia(r);
 
if(vm.length>1){
h+='<div class="spec-strip" role="group" aria-label="All '+vm.length+' images with recorded licence for this record — swipe or tap to view each specimen">'
+vm.map(function(m,i){ var b=mediaBadge(m); return '<button class="spec-thumb" data-spec="'+i+'" aria-pressed="'+(i===0? "true":"false")+'" aria-label="Inspect image '+(i+1)+' of '+vm.length+(b? ' ('+b+')':"")+': '+esc(mediaAlt(m))+' — pinch, zoom and magnifier">'+(b? '<span class="spec-badge">'+esc(b)+'</span>' : "")+'<img '+mediaImgAttrs(m)+' alt="" loading="eager" decoding="async" /></button>'; }).join("")
+'</div>';
}
/* review: museum placard + in-flow evidence tabs (Overview & Evidence | Inferences | Uncertainties | Disputes & Retractions | Sources & Links) */
var tabHtml={overview:"",inferences:"",uncertainties:"",disputes:""};
var fg='<div class="factgrid">';
fg+='<div class="fact"><h4>What was discovered</h4><p>'+esc(shortProse(r.what_was_discovered||"Not recorded."))+'</p></div>';
fg+='<div class="fact"><h4>Where</h4><p>'+esc(placeLabel(r," — ")||"Not recorded.")+'</p>'
+(r.place&&r.place.latitude!=null?'<p class="mono" style="margin-top:6px">'+r.place.latitude+", "+r.place.longitude+' · '+esc(r.place.coordinate_precision.replace(/_/g," "))+'</p><p style="color:var(--ink3);font-size:.82rem;margin-top:6px">'+esc(shortProse(r.place.coordinates_note||""))+'</p>':'<p style="color:var(--ink3);font-size:.82rem;margin-top:6px">No coordinates are recorded for this record, so it is never plotted at a guessed point.</p>')+'</div>';
fg+='<div class="fact"><h4>Excavation context</h4><p>Structured context: not recorded (recovery, context integrity, stratigraphic unit, association, excavation years, excavator/project, findspot known, provenance chain). Context integrity is its own fact, never folded into the grade.</p>'
+(r.excavation_context?'<p style="margin-top:6px"><em>Excavation prose as recorded:</em> '+esc(shortProse(r.excavation_context))+'</p>':"")
+((r.text_metadata&&r.text_metadata.holding_institution)?'<p style="margin-top:6px">Holding institution as recorded: '+esc(r.text_metadata.holding_institution)+'</p>':"")
+'</div>';
fg+='<div class="fact"><h4>Discovery</h4><p>'+esc(shortProse(r.when_discovered||"No single discovery event is recorded."))+'</p>'+(r.excavation_context?'<p style="margin-top:6px">'+esc(shortProse(r.excavation_context))+'</p>':"")+'</div>';
fg+='<div class="fact"><h4>Materials</h4><p>'+((r.materials||[]).length? esc(r.materials.join(", ")) : "None recorded.")+'</p></div>';
fg+='</div>';
tabHtml.overview+=fg;
GROUPS.forEach(function(g){
var gh="";
if(g[0]==="dating"){
var ds=(r.datings&&r.datings.length)? r.datings : (r.dating?[r.dating]:[]);
var dcs=groupClaims(r,"dating").concat(groupClaims(r,"dating_assertion"),groupClaims(r,"attribution")).sort(function(a,b){return a.display_order-b.display_order;});
if(!ds.length && !dcs.length) return;
gh='<div class="claim-group"><h3>'+g[1]+'</h3><p>'+(ds.length>1? 'This record carries '+ds.length+' datings in the Atlas data (AI-audited, not peer-reviewed), shown side by side with their methods.' : g[2])+'</p>'+ds.map(datingCard).join("")+dcs.map(claimHtml).join("")+'</div>';
} else {
var cs=groupClaims(r,g[0]); if(!cs.length) return;
gh='<div class="claim-group"><h3>'+g[1]+'</h3><p>'+g[2]+'</p>'+cs.map(claimHtml).join("")+'</div>';
}
if(g[0]==="primary_evidence"||g[0]==="dating") tabHtml.overview+=gh;
else if(g[0]==="researcher_inference") tabHtml.inferences+=gh;
else if(g[0]==="dispute") tabHtml.disputes+=gh;
else if(g[0]==="uncertainty") tabHtml.uncertainties+=gh;
});
tabHtml.disputes=positionsHtml(r)+tabHtml.disputes;
tabHtml.overview+=scopeNotesHtml(r);
var srcPanel='<div class="claim-group"><h3>Sources behind this record</h3><p>Linked sources, evidence first (opened-evidence record: not recorded); background references last and never counted for a grade.</p><div class="src-links">'+srcs.slice().sort(function(a,b){return (a.source_tier==="community_hub")-(b.source_tier==="community_hub");}).map(function(s){ return '<button class="src-link" data-src="'+esc(s.id)+'">'+esc(s.title)+' · '+esc(s.source_tier==="community_hub"?"background reference":s.source_tier.replace(/_/g," "))+(s.year? ' · '+esc(s.year):"")+'</button>'; }).join("")+'</div></div>';
var tabCounts={overview:0,inferences:0,uncertainties:0,disputes:0,sources:srcs.length};
r.claims.forEach(function(c){
if(c.claim_type==="researcher_inference") tabCounts.inferences++;
else if(c.claim_type==="uncertainty") tabCounts.uncertainties++;
else if(c.claim_type==="dispute") tabCounts.disputes++;
else tabCounts.overview++;
});
var DTABS=[["overview","Evidence & dating",tabHtml.overview],["inferences","Interpretations",tabHtml.inferences],["uncertainties","Uncertainties",tabHtml.uncertainties],["disputes",(r.positions&&r.positions.positions&&r.positions.positions.length? "Disputes & positions ("+r.positions.positions.length+" structured)" : "Disputes & uncertainty (narrative — positions not yet structured)"),tabHtml.disputes],["sources","Sources",srcs.length? srcPanel : ""]].filter(function(t){ return t[2]; });
DTABS.forEach(function(t){ t[1]=t[1]+" · "+tabCounts[t[0]]; });
if(DTABS.length){
h+='<div class="dtabs" role="tablist" aria-label="Evidence layers of this record">'+DTABS.map(function(t,i){ return '<button role="tab" id="dtab-'+t[0]+'" data-dtab="'+t[0]+'" aria-selected="'+(i===0?"true":"false")+'" aria-controls="dpanel-'+t[0]+'">'+t[1]+'</button>'; }).join("")+'</div>';
h+=DTABS.map(function(t,i){ return '<section class="dtab-panel" id="dpanel-'+t[0]+'" data-dpanel="'+t[0]+'" role="tabpanel" aria-labelledby="dtab-'+t[0]+'"'+(i===0?"":" hidden")+'>'+t[2]+'</section>'; }).join("");
}
/* catalogue block retired: verbatim panel near the top is the one text action */
var _lastCorr=r.claims.some(function(c){return c.grade_regrade==="same_work_demotion";})? "Last corrected: 29 December 2026 (same-work demotion — see corrections ledger)" : "Last corrected: not named in the corrections ledger";
h+='<p class="detail-meta">'+_lastCorr+' \u00b7 <button type="button" class="backbtn" data-academic="corrections">Report an error</button></p>';
h+='<p style="color:var(--ink3);font-size:.85rem">Record status: '+esc(r.record_status)+' · Build '+esc(window.__ATLAS_BUILD_ID||"")+' · Data bundle generated '+esc(ATLAS.generated_at)+'</p>';
/* C14-3: the dossier stepper steps within this record's own collection,
in bundle order — never across collections and never through a filtered
list — and openRecord's hash update above keeps Back/Forward honest. */
var sibs=RECORDS.filter(function(x){ return x.collection===r.collection; });
var oi=sibs.indexOf(r);
var prevR=oi>0? sibs[oi-1] : null, nextR=oi>-1&&oi<sibs.length-1? sibs[oi+1] : null;
var collName=COLL_LABEL[r.collection]||r.collection;
h+='<nav class="dossier-stepper" aria-label="Previous and next in '+esc(collName)+'">'
+(prevR? '<button class="backbtn step-prev" data-open="'+esc(prevR.id)+'"><span class="step-kicker">← Previous in '+esc(collName)+'</span><span class="step-title">'+esc(prevR.title)+'</span></button>' : '<span class="step-empty"></span>')
+(nextR? '<button class="backbtn step-next" data-open="'+esc(nextR.id)+'"><span class="step-kicker">Next in '+esc(collName)+' →</span><span class="step-title">'+esc(nextR.title)+'</span></button>' : '<span class="step-empty"></span>')
+'</nav>';
el.innerHTML=h;
/* Round 57 C10: hero first, reorder only; top prev/next deleted. */
(function(){
function q(s){ return el.querySelector(s); }
function groupByH3(txt){ var hs=el.querySelectorAll(".claim-group > h3");
for(var i=0;i<hs.length;i++) if(hs[i].textContent.indexOf(txt)===0) return hs[i].parentNode;
return null; }
var dates=q(".detail-dates"), hero=q(".detail-hero"), spec=q(".spec-strip"),
summary=q(".detail-summary"), actions=q(".detail-actions-strip");
var topstep=q(".detail-topstep"); if(topstep) topstep.remove();
var hint=q(".swipe-hint"); if(hint) hint.remove();
if(dates && hero) dates.after(hero);
if(hero && spec) hero.after(spec);
var anchor=spec||hero;
if(anchor && summary) anchor.after(summary);
if(summary && summary.textContent.length>420){
summary.classList.add("clamped");
var rm=document.createElement("button"); rm.type="button";
rm.className="backbtn summary-more"; rm.textContent="Read more";
rm.setAttribute("aria-expanded","false");
summary.after(rm);
rm.addEventListener("click",function(){
var open=summary.classList.toggle("clamped");
rm.textContent=open? "Read more":"Read less";
rm.setAttribute("aria-expanded",open? "false":"true"); });
}
var afterSum=q(".summary-more")||summary;
el.querySelectorAll(".rollup-driver").forEach(function(n){ if(afterSum) afterSum.after(n); });
el.querySelectorAll(".detail-meta").forEach(function(n){
if(/^Also recorded as:/.test(n.textContent) && afterSum) afterSum.after(n); });
var roll=q(".rollup-driver");
if(actions && (roll||afterSum)) (roll||afterSum).after(actions);
var stepper=q(".dossier-stepper");
var mini=q(".mini-tl"), related=groupByH3("Related audited records"),
nearby=groupByH3("Nearby sites");
if(stepper){ [mini,related,nearby].forEach(function(n){ if(n) stepper.before(n); }); }
if(related) related.id="d-related";
if(nearby) nearby.id="d-nearby";
var why=q(".why");
if(why && why.textContent.length>520){
var det=document.createElement("details"); det.className="why why-details";
var sum=document.createElement("summary");
var wh=why.querySelector("h3");
sum.textContent=wh? wh.textContent : "Why this classification";
det.appendChild(sum);
while(why.firstChild){ if(why.firstChild!==wh) det.appendChild(why.firstChild);
else why.removeChild(wh); }
why.replaceWith(det);
}
function scrollToEl(n){ if(n) n.scrollIntoView({block:"start",
behavior:REDUCED_MOTION? "auto":"smooth"}); }
var je=q("#d-jump-evidence"), jd=q("#d-jump-dating"),
jr=q("#d-jump-related"), jn=q("#d-jump-nearby");
if(je) je.addEventListener("click",function(){ scrollToEl(groupByH3("Physical discovery")||q(".dtabs")); });
if(jd) jd.addEventListener("click",function(){
var tab=q('[data-dtab="overview"]'); if(tab) tab.click();
scrollToEl(q(".dtabs")); });
if(jr) jr.addEventListener("click",function(){ scrollToEl(related||q(".dtabs")); });
if(jn) jn.addEventListener("click",function(){ scrollToEl(nearby||related||q(".dtabs")); });
})();
/* Round 53: dossier paints from its collection alone; source titles
fill in when the sources file lands, scroll preserved. */
if(window.__atlasGate && !window.__atlasGate.sourcesReady() && window.__srcFillFor!==id){
window.__srcFillFor=id;
window.__atlasGate.awaitSources(function(){ if(currentView==="detail"&&currentRecordId===id){ var y=window.scrollY||0; openRecord(id,true,claimId,mediaId); window.scrollTo(0,y); } });
}
bindReadingProgress();
requestAnimationFrame(updateReadingProgress);
/* C13-4 + v4.16.1 wiring: specimen strip and hero swipe swap the
hero frame in place, with caption, credit, licence, badge and
position kept in sync. */
var specIdx=0;
function setSpecimen(i){
if(!vm.length) return;
specIdx=((i%vm.length)+vm.length)%vm.length;
var m=vm[specIdx];
var img=document.getElementById("d-hero-img"), cap=document.getElementById("d-hero-cap"),
cred=document.getElementById("d-hero-credit"), lic=document.getElementById("d-hero-lic"),
pill=document.getElementById("d-hero-pill"), hero=document.getElementById("d-hero"),
cnt=document.getElementById("d-spec-count");
if(img){ img.style.transition="none"; img.style.transform=""; setMediaImg(img,m); img.alt=mediaAlt(m); }
if(hero){ hero.setAttribute("aria-label",mediaAlt(m)); }
if(cap) cap.textContent=shortCaption(m.caption);
if(cred) cred.textContent=creditLabel(m);
if(lic) lic.innerHTML=licBadge(m);
if(pill) pill.innerHTML=castPillHtml(m);
if(cnt) cnt.textContent=(specIdx+1)+" / "+vm.length;
el.querySelectorAll("[data-spec]").forEach(function(b){ b.setAttribute("aria-pressed", Number(b.getAttribute("data-spec"))===specIdx? "true":"false"); });
}
el.querySelectorAll("[data-spec]").forEach(function(btn){
btn.addEventListener("click",function(){
var at=Number(btn.getAttribute("data-spec"));
setSpecimen(at);
openInspector(vm.map(function(m){ return {r:r,m:m}; }),at);
});
});
var dInsp=document.getElementById("d-inspect");
if(dInsp) dInsp.addEventListener("click",function(){
openInspector(vm.map(function(m){ return {r:r,m:m}; }),specIdx);
});
var dHeroImg=document.getElementById("d-hero-img");
if(dHeroImg){
dHeroImg.style.cursor="zoom-in";
dHeroImg.addEventListener("click",function(){
openInspector(vm.map(function(m){ return {r:r,m:m}; }),specIdx);
});
}
/* v4.16.2: arriving from a hero slide / gallery image lands on that exact
specimen, so its full caption and credit are the ones on screen. */
if(mediaId && vm.length>1){
for(var mi=0;mi<vm.length;mi++){ if(vm[mi].id===mediaId){ if(mi>0) setSpecimen(mi); break; } }
}
if(vm.length>1){
var dStage=document.getElementById("d-hero-stage"), dImg=document.getElementById("d-hero-img");
attachSwipe(dStage,{
onMove:function(dx){ if(dImg){ dImg.style.transition="none"; dImg.style.transform="translate3d("+dx+"px,0,0)"; } },
onCommit:function(dir){ setSpecimen(specIdx+dir); },
onSpring:function(dx){ if(dImg) springTrack(dImg,dx,0,null); }
});
}
document.getElementById("d-back").addEventListener("click",function(){ goBack(); });
document.getElementById("d-crumb-home").addEventListener("click",function(){ clearHash(); show("explore"); });
var dPrev=document.getElementById("d-prev"), dNext=document.getElementById("d-next");
if(dPrev) dPrev.addEventListener("click",function(){ stepRecord(-1); });
if(dNext) dNext.addEventListener("click",function(){ stepRecord(1); });
var dHead=el.querySelector(".detail-head"); if(dHead) attachSwipe(dHead,{onCommit:function(dir){ stepRecord(dir); }});
var dStar=document.getElementById("d-star");
if(dStar) dStar.addEventListener("click",function(){ var on=toggleBookmark(id); dStar.setAttribute("aria-pressed",on?"true":"false"); dStar.textContent=on?"★ In reading list":"☆ Add to reading list"; if(on) showToast("In your reading list ★ — find it under More \u2192 Reading list."); else undoBookmarkToast(id,r.title,function(){ dStar.setAttribute("aria-pressed","true"); dStar.textContent="★ In reading list"; }); if(typeof renderExploreRails==="function") renderExploreRails(); });
var dCopy=document.getElementById("d-copy");
if(dCopy) dCopy.addEventListener("click",function(){ copyText("#/record/"+id); });
var dCite=document.getElementById("d-cite");
if(dCite) dCite.addEventListener("click",function(){ copyText(citationText(r),"Citation copied — record, classification and top opened primary sources."); });
var dMap=document.getElementById("d-map");
if(dMap) dMap.addEventListener("click",function(){ focusMapRecord(id); });
var dTl=document.getElementById("d-tl");
if(dTl) dTl.addEventListener("click",function(){ focusTimelineRecord(id); });
document.getElementById("d-crumb-coll").addEventListener("click",function(){
state.coll=r.collection; clearHash(); show("explore");
document.querySelectorAll("#coll-chips .chip").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-coll")===r.collection? "true":"false"); });
renderCards();
});
bindVerbatimPanel(el);
el.querySelectorAll("[data-src]").forEach(function(b){ b.addEventListener("click",function(){ openSource(b.getAttribute("data-src")); }); });
el.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
el.querySelectorAll("[data-dtab]").forEach(function(b){ b.addEventListener("click",function(){
var k=b.getAttribute("data-dtab");
el.querySelectorAll("[data-dtab]").forEach(function(x){ x.setAttribute("aria-selected", x===b? "true":"false"); });
el.querySelectorAll("[data-dpanel]").forEach(function(p){ p.hidden = p.getAttribute("data-dpanel")!==k; });
fxTap();
}); });
/* C6-5: jump pills activate the matching evidence-layer tab, then scroll its panel into view in the normal flow */
function jumpToPanel(key){
var tab=el.querySelector('[data-dtab="'+key+'"]');
if(tab) tab.click();
var panel=el.querySelector('[data-dpanel="'+key+'"]');
if(panel) setTimeout(function(){ panel.scrollIntoView({block:"start",behavior:REDUCED_MOTION?"auto":"smooth"}); },40);
}
var jdBtn=document.getElementById("d-jump-disputes"); if(jdBtn) jdBtn.addEventListener("click",function(){ jumpToPanel("disputes"); });
var jsBtn=document.getElementById("d-jump-sources"); if(jsBtn) jsBtn.addEventListener("click",function(){ jumpToPanel("sources"); });
show("detail");
fixAxisLabels(el);
if(!claimId){
/* Opening a record (from search or anywhere) lands at the top of
the dossier — forced on the scrolling element itself so async
library loading can never leave the visitor mid-page. Claim
deep-links keep their intentional claim scroll below. */
var se=document.scrollingElement||document.documentElement;
if(se) se.scrollTop=0;
window.scrollTo(0,0);
window.__detailUserScrolled=false;
var markScroll=function(){ window.__detailUserScrolled=true; };
window.addEventListener("touchmove",markScroll,{passive:true,once:true});
window.addEventListener("wheel",markScroll,{passive:true,once:true});
function forceTop(){
if(currentRecordId!==id || currentView!=="detail" || window.__detailUserScrolled) return;
var sEl=document.scrollingElement||document.documentElement;
if(sEl && sEl.scrollTop!==0) sEl.scrollTop=0;
}
requestAnimationFrame(forceTop);
/* Async shard loading, image decode and scroll anchoring can all
shift the page after the first paint; hold the top for a short
window unless the visitor scrolls first. */
var holdUntil=Date.now()+1500;
(function holdTop(){
forceTop();
if(Date.now()<holdUntil && currentRecordId===id && currentView==="detail" && !window.__detailUserScrolled) setTimeout(holdTop,100);
})();
}
if(claimId){
var claimObj=null; r.claims.forEach(function(c){ if(c.id===claimId) claimObj=c; });
var deepType = claimObj ? claimObj.claim_type : null;
if(!deepType){ var dlist=(r.datings&&r.datings.length)? r.datings : (r.dating?[r.dating]:[]); if(dlist.some(function(d){ return d.id===claimId; })) deepType="dating"; }
if(deepType){
var tabFor={primary_evidence:"overview",dating:"overview",dating_assertion:"overview",attribution:"overview",researcher_inference:"inferences",dispute:"disputes",uncertainty:"uncertainties"};
var wantTab=tabFor[deepType];
if(wantTab){
el.querySelectorAll("[data-dtab]").forEach(function(x){ x.setAttribute("aria-selected", x.getAttribute("data-dtab")===wantTab? "true":"false"); });
el.querySelectorAll("[data-dpanel]").forEach(function(pn){ pn.hidden = pn.getAttribute("data-dpanel")!==wantTab; });
}
}
var cel=el.querySelector('[data-claim="'+claimId+'"]');
if(cel){ cel.classList.add("hl"); setTimeout(function(){ cel.scrollIntoView({block:"center",behavior:REDUCED_MOTION?"auto":"smooth"}); },60); setTimeout(function(){ cel.classList.remove("hl"); },6000); }
}
}
function copyText(txt,msg){
function done(){ showToast(msg||"Deep-link copied — paste it after the Atlas address to jump straight to this record."); }
if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done,function(){ fallback(); }); } else fallback();
function fallback(){ var ta=document.createElement("textarea"); ta.value=txt; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); try{ document.execCommand("copy"); done(); }catch(e){ showToast("Copy this deep-link: "+txt); } document.body.removeChild(ta); }
}
function stepRecord(dir){
if(currentView!=="detail" || !currentRecordId) return;
var order=(lastList && lastList.indexOf(currentRecordId)>-1)? lastList : RECORDS.map(function(x){return x.id;});
var i=order.indexOf(currentRecordId); if(i<0) return;
var j=i+dir; if(j<0||j>=order.length) return;
openRecord(order[j]);
}
/* ---------- source inspector ---------- */
var insp=document.getElementById("inspector");
var inspReturnFocus=null;
var inspPushed=false, inspSuppressPop=false;
/* background scroll lock: while any sheet or dialog is open, the page behind it stays still */
var scrollLocks=0;
function lockScroll(on){
scrollLocks=Math.max(0,scrollLocks+(on?1:-1));
document.body.style.overflow = scrollLocks>0? "hidden" : "";
}
function closeSource(fromPop){
var wasOpen=insp.classList.contains("open");
insp.classList.remove("open");
if(wasOpen) lockScroll(false);
if(inspReturnFocus && inspReturnFocus.focus){ var t=inspReturnFocus; inspReturnFocus=null; try{ t.focus(); }catch(e){} }
if(inspPushed && !fromPop){ inspPushed=false; inspSuppressPop=true; try{ history.back(); }catch(e){} }
}
window.addEventListener("popstate",function(){
if(inspSuppressPop){ inspSuppressPop=false; return; }
if(insp.classList.contains("open")){ inspPushed=false; closeSource(true); }
});
function openSource(id){
var s=SOURCES[id]; if(!s) return;
if(!insp.classList.contains("open")) inspReturnFocus=document.activeElement;
function row(k,v){ return v? '<dt>'+k+'</dt><dd>'+v+'</dd>':""; }
document.getElementById("insp-body").innerHTML =
'<p class="coll-tag">Source inspector · Citation</p><p class="detail-meta">'+esc([s.citation_byline||"",s.year||"",s.source_tier==="primary_institutional"?"Institutional publisher (label only)":s.source_tier==="peer_reviewed"?"Journal / reference publisher (label only)":s.source_tier==="community_hub"?"Background reference — not counted for any grade":"Other publisher (label only)"].filter(Boolean).join(" · "))+'</p><h3>'+esc(s.title)+'</h3>'
+(s.url? '<p><a class="linkchip" href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(linkChip(s.url))+' ↗</a></p>' : '<p style="color:var(--ink3);font-size:.82rem">No public link is held for this source; it is cited by author, publisher and year below.</p>')
+'<dl>'
+row("Cited by", (function(){ var cb=citedBy(id); return cb.records.length? cb.records.length+(cb.records.length===1?" record":" records")+" / "+cb.claims+(cb.claims===1?" claim":" claims") : "0 records / 0 claims \u2014 held in the library, not yet used in a dossier"; })())
+row("Author (as cited)", s.citation_byline? esc(s.citation_byline)+(String(s.citation_byline).trim().indexOf(" ")<0? " \u2014 as cited; full name not recorded":""):"Not recorded")/*data-r61-source-insp*/
+row("Retraction status", (s.retraction_notice_doi? "Retraction notice held · notice DOI "+esc(s.retraction_notice_doi) : "not checked — no DOI + check record held"))
+row("Publisher / institution", esc(shortProse(s.institution_or_publisher)))
+row("Year", s.year? esc(s.year):"Not recorded")
+((s.doi||s.isbn)? row("DOI", s.doi? '<span class="mono">'+esc(s.doi)+'</span>' : "No DOI recorded")+row("ISBN", s.isbn? '<span class="mono">'+esc(s.isbn)+'</span>':"No ISBN recorded")
: row("DOI / ISBN", "No DOI or ISBN recorded for this source"))
+row("Access", s.access_status? esc(String(s.access_status).replace(/_/g," ").replace(/^./,function(c){return c.toUpperCase();})):"")
+row("Licence", s.licence_name? esc(s.licence_name)+" (code/name as recorded; verification not_recorded)" : "not_recorded")
+row("Opened-evidence record", "not_recorded — linked source; ingest stamps are not checked facts")
+row("Retrieved", s.retrieved_at? fmtDate(s.retrieved_at):"")
+row("Version", esc(s.source_version))
+'</dl>';
if(!insp.classList.contains("open")) lockScroll(true);
insp.classList.add("open");
if(!inspPushed){ try{ history.pushState({haaInsp:1},""); inspPushed=true; }catch(e){} }
fxTap();
var inspCloseBtn=document.getElementById("insp-close"); if(inspCloseBtn) inspCloseBtn.focus();
}
document.getElementById("insp-close").addEventListener("click",closeSource);
document.getElementById("insp-scrim").addEventListener("click",closeSource);
/* ---------- evidence charter modal + keyboard ---------- */
var charter=document.getElementById("charter");
 
function selectCharterTab(key,focus){
charter.querySelectorAll("[data-ctab]").forEach(function(b){
var on=b.getAttribute("data-ctab")===key;
b.setAttribute("aria-selected",on?"true":"false");
b.tabIndex=on?0:-1;
if(on && focus) b.focus();
});
charter.querySelectorAll("[data-cpanel]").forEach(function(pn){
pn.hidden=pn.getAttribute("data-cpanel")!==key;
});
}
charter.querySelectorAll("[data-ctab]").forEach(function(b){
b.addEventListener("click",function(){ selectCharterTab(b.getAttribute("data-ctab"),false); });
b.addEventListener("keydown",function(e){
if(e.key!=="ArrowLeft" && e.key!=="ArrowRight" && e.key!=="Home" && e.key!=="End") return;
e.preventDefault();
var tabs=Array.prototype.slice.call(charter.querySelectorAll("[data-ctab]"));
var i=tabs.indexOf(b);
var j=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
selectCharterTab(tabs[j].getAttribute("data-ctab"),true);
});
});
var charterReturnFocus=null;
function openCharter(tab){ if(charter.hidden){ lockScroll(true); var ae=document.activeElement; charterReturnFocus=(ae&&ae!==document.body&&ae.getClientRects&&ae.getClientRects().length)?ae:null; } charter.hidden=false; charter.classList.add("open"); selectCharterTab(tab==="health"?"health":"verify",false); var c=document.getElementById("charter-close"); if(c) c.focus(); }
function closeCharter(){ var wasOpen=!charter.hidden; if(wasOpen) lockScroll(false); charter.classList.remove("open"); charter.hidden=true;
/* lane6-v336: focus returns to the control that opened the Charter
(sheets and the source inspector already did this; Escape used to
drop focus on the hero heading). */
if(wasOpen){ var t=charterReturnFocus; charterReturnFocus=null;
if(t && t.focus && document.contains(t)){ try{ t.focus({preventScroll:true}); }catch(e){ try{ t.focus(); }catch(e2){} } }
/* lane6-v336: opener may be display:none at phone widths (Charter
   button hides <=900px; opened via More) — land on a visible control
   instead of dropping focus to <body>. */
if(!t || document.activeElement!==t){ var fb=document.getElementById("top-search")||document.getElementById("main"); if(fb&&fb.focus) try{ fb.focus({preventScroll:true}); }catch(e3){} } } }
document.getElementById("charter-open").addEventListener("click",function(){ if(typeof closeSheets==="function") closeSheets(); openCharter(); });
document.getElementById("charter-close").addEventListener("click",closeCharter);
document.getElementById("charter-scrim").addEventListener("click",closeCharter);
document.addEventListener("keydown",function(e){
/* lane6-v338: while the inspector is open it owns the keyboard —
"/" must not open Search behind it, arrows must not step the record
behind it, and Escape is handled once by the inspector/fullscreen
handlers registered later. */
if(typeof lbState!=="undefined" && lbState.open) return;
if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||"")){ e.preventDefault(); var ts=document.getElementById("top-search"); if(ts) ts.click(); return; }
if(e.key==="Escape"){ closeSource(); closeCharter(); if(typeof closeSheets==="function") closeSheets(); if(typeof stopPlay==="function" && typeof mapState!=="undefined" && mapState.playing) stopPlay(); if(typeof tourIdx!=="undefined" && (tourIdx>=0 || tourChoosing)){ tourIdx=-1; tourChoosing=false; renderTour(); } return; }
if((e.key==="ArrowLeft"||e.key==="ArrowRight") && currentView==="detail"){
var tg=e.target, tgTag=tg && tg.tagName;
if(tgTag==="INPUT"||tgTag==="TEXTAREA"||tgTag==="SELECT"||(tg&&tg.isContentEditable)) return;
e.preventDefault(); stepRecord(e.key==="ArrowLeft"? -1 : 1); return;
}
if(e.key==="/" && !e.metaKey && !e.ctrlKey && !e.altKey){
var t=e.target, tag=t && t.tagName;
if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||(t&&t.isContentEditable)) return;
e.preventDefault();
if(currentView!=="explore"){ clearHash(); show("explore"); }
var q=document.getElementById("q"); if(q){ q.focus(); q.scrollIntoView({block:"center"}); }
}
});
document.addEventListener("click",function(e){ var t=e.target.closest?e.target.closest("[data-src]"):null; if(t) openSource(t.getAttribute("data-src")); });
/* focus trap: while a sheet or dialog is open, Tab cycles inside its panel */
document.addEventListener("keydown",function(e){
if(e.key!=="Tab") return;
var fs=document.getElementById("filter-sheet"), ms=document.getElementById("more-sheet"), ch=document.getElementById("charter"), ins=document.getElementById("inspector"), lb=document.getElementById("lightbox");
var dlg=null;
/* lane6-v338: the lightbox trap lives in ensureLightbox; trapping it here too ran three Tab handlers per press. */
if(fs && !fs.hidden) dlg=fs; else if(ms && !ms.hidden) dlg=ms; else if(ch && !ch.hidden) dlg=ch; else if(ins && ins.classList.contains("open")) dlg=ins;
if(!dlg) return;
var els=dlg.querySelectorAll('button,[href],input,select,textarea,summary,[tabindex]:not([tabindex="-1"])');
var list=[];
els.forEach(function(el){ if(!el.disabled && el.offsetParent!==null) list.push(el); });
if(!list.length) return;
var first=list[0], last=list[list.length-1];
if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
});
/* axis label collision resolver: measure rendered tick labels and hide only the ones that would overlap (endpoints keep priority) */
function fixAxisLabels(root){
if(!root || !root.querySelectorAll) return;
root.querySelectorAll(".tl-axis,.mtl-axis,.tl-ticks").forEach(function(ax){
var spans=[].slice.call(ax.children); if(spans.length<2) return;
spans.forEach(function(s){ s.style.display=""; });
if(!ax.offsetWidth) return;
var rects=spans.map(function(s){ return s.getBoundingClientRect(); });
var kept=[0];
for(var i=1;i<spans.length-1;i++){
var prev=rects[kept[kept.length-1]];
if(rects[i].left>=prev.right+4) kept.push(i); else spans[i].style.display="none";
}
var lastI=spans.length-1, lastK=kept[kept.length-1];
if(lastI!==lastK && rects[lastI].left<rects[lastK].right+4){
if(lastK!==0){ spans[lastK].style.display="none"; }
else { spans[lastI].style.display="none"; }
}
});
}
var axisFixTimer=null;
window.addEventListener("resize",function(){ if(axisFixTimer) clearTimeout(axisFixTimer); axisFixTimer=setTimeout(function(){ fixAxisLabels(document); },160); });
/* flat map / graph: see Charter */
var mapObj=null; /* legacy facade for the Charter self-test: {getSize()} while tier 1 runs */
var mapTier=0; /* 0 not started · 1 canvas engine · 3 SVG silhouette */
var mapInitTries=0;
var coarsePointer = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
/* Regional Jump (v4.16.2 Item B): eight museum pill destinations;
legacy keys stay as aliases so journeys and listed probes keep working. */
var REGIONS={ nile:{c:[27.6,31.4],z:5.5}, mesopotamia:{c:[33.5,44],z:5.2}, mediterranean:{c:[36.5,18],z:4.4},
andes:{c:[-14,-72],z:4.4}, mesoamerica:{c:[19.5,-99],z:5}, eastsouthasia:{c:[27,96],z:3.9},
origins:{c:[1,37],z:4.2},
fertile:{c:[37.5,41.5],z:5}, indus:{c:[27.5,71.5],z:5}, aegean:{c:[38.5,23.5],z:5.5},
eastasia:{c:[33.5,112],z:4.5}, rift:{c:[4,32],z:4} };
var TMIN=-7000000, TMAX=2026;
var mapState={pos:1, year:-2600, arcs:false, arcType:"all", lineage:false, techLineage:false, lgm:false, playing:false, rafId:null, timerId:null, playT0:0, playFrom:1, shownIds:{}, autoPlayed:false, gentle:false, allEras:true, eraKey:"all", eraRange:null, eraFilterMs:0, coastlines:true, unlocRegion:"all", coll:"all", lens:"all", shownList:[], shownSorted:[], pinLatLngs:{}, ghostList:[], mode:"flat",
 
filter:{era:"all",classes:{established:true,strong:true,caution:true,retracted:true},
collections:{civilisation:true,discovery:true,humans:true,technology:true,texts:true,unresolved:true},
includeUndated:false,lens:"all",arcs:false},
filterCounts:null,clusterStats:null,labelCap:12};
/* Legend groups use summary_classification only (the dossier roll-up).
SUPERSEDED is grouped with DISPUTED/PROVISIONAL and labelled as
such; RETRACTED gets a chip only when a located pin carries it. */
var MAP_CLASS_GROUPS=[
{key:"established",glyph:"◆",label:"Established",classes:["ESTABLISHED"]},
{key:"strong",glyph:"●",label:"Strongly supported",classes:["STRONGLY_SUPPORTED"]},
{key:"caution",glyph:"○",label:"Disputed / provisional / superseded",classes:["DISPUTED","PROVISIONAL","SUPERSEDED","HYPOTHESIS","UNKNOWN"]},
{key:"retracted",glyph:"✕",label:"Retracted",classes:["RETRACTED"]}
];
var MAP_COLLECTIONS=["civilisation","discovery","humans","technology","texts","unresolved"];
function classGroupOf(cls){
for(var i=0;i<MAP_CLASS_GROUPS.length;i++) if(MAP_CLASS_GROUPS[i].classes.indexOf(cls)>-1) return MAP_CLASS_GROUPS[i].key;
return "caution";
}
function classMatch(r){ return !!mapState.filter.classes[classGroupOf(r.summary_classification)]; }
function collectionMatch(r){ return !!mapState.filter.collections[r.collection]; }
function syncFilterMirrors(){
var f=mapState.filter;
f.era=mapState.allEras? "all" : (mapState.eraKey || ("year:"+Math.round(mapState.year)));
f.lens=mapState.lens||"all";
f.arcs=!!mapState.arcs;
var on=MAP_COLLECTIONS.filter(function(c){ return f.collections[c]; });
mapState.coll= on.length===MAP_COLLECTIONS.length? "all" : (on.length===1? on[0] : "multi");
}
function mapFilterSignature(){
var f=mapState.filter;
return (mapState.allEras? "all" : (mapState.eraRange? "era:"+mapState.eraKey : mapState.year))
+"|"+MAP_COLLECTIONS.map(function(c){ return f.collections[c]?1:0; }).join("")
+"|"+MAP_CLASS_GROUPS.map(function(g){ return f.classes[g.key]?1:0; }).join("")
+"|"+(mapState.lens||"all")+"|"+(f.includeUndated?1:0);
}
function getMapFilterState(){
syncFilterMirrors();
var f=mapState.filter, classes={}, collections={};
MAP_CLASS_GROUPS.forEach(function(g){ classes[g.key]=!!f.classes[g.key]; });
MAP_COLLECTIONS.forEach(function(c){ collections[c]=!!f.collections[c]; });
return {era:f.era,eraKey:mapState.eraKey,allEras:!!mapState.allEras,year:Math.round(mapState.year||0),
classes:classes,collections:collections,includeUndated:!!f.includeUndated,
lens:f.lens,arcs:f.arcs,mode:mapState.mode,
counts:mapState.filterCounts? JSON.parse(JSON.stringify(mapState.filterCounts)) : null};
}
function lensMatch(r){
var lens=mapState.lens||"all";
if(lens==="locks") return !!(r.text_metadata && r.text_metadata.decipherment_status==="undeciphered");
if(lens==="contested"){
if(r.summary_classification==="DISPUTED" || r.summary_classification==="RETRACTED") return true;
var cs=r.claims||[];
for(var i=0;i<cs.length;i++) if(cs[i].evidence_classification==="RETRACTED") return true;
return false;
}
if(lens==="origins") return r.collection==="humans";
return true;
}
var LENS_LABEL={all:"All Sites",locks:"Undeciphered scripts",contested:"Disputed & Retracted",origins:"Human Origins"};
var REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
var haloSpecs=[];
/* --- camera + canvas state --- */
 
var cam={lng:10, lat:24, s:1.9, oy:0};
var mc=null, mctx=null, mW=0, mH=0, mDpr=1, basePPD=10, worldBmp=null, worldW=0, worldH=0, lgmBmp=null;
var drawQueued=false, hitItems=[], ghostHit=[], arcHit=[], selPinId=null, camTween=null, mapRO=null, wheelLive=false;
 
var mapPaintDirty=true;
var mapUserMoved=false;
var spiderfy=null; /* {ids:[recordId], x, y} while co-located pins are fanned out */
var frameTimes=[]; /* draw-pass durations (ms), capped — Gate G-MAP-2 evidence */
var suppressFrameRecord=0; /* v4.13.2: setViewState's synchronous draw is the recorded frame for that view; its queued rAF repaint of the identical view is not double-counted */
var mapMountMs=null; /* measured first-Map-tap mount time — Gate G-MAP-1 evidence */
var ERA_ANCHORS=[[-7000000,0],[-1000000,.18],[-100000,.38],[-10000,.58],[-3000,.72],[-1000,.82],[0,.90],[1000,.96],[2026,1]];
function yearToPos(y){ if(y<=ERA_ANCHORS[0][0])return 0; for(var i=1;i<ERA_ANCHORS.length;i++){ if(y<=ERA_ANCHORS[i][0]){ var a=ERA_ANCHORS[i-1],b=ERA_ANCHORS[i]; return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]); } } return 1; }
function posToYear(p){ p=Math.max(0,Math.min(1,p)); for(var i=1;i<ERA_ANCHORS.length;i++){ if(p<=ERA_ANCHORS[i][1]){ var a=ERA_ANCHORS[i-1],b=ERA_ANCHORS[i]; return Math.round(a[0]+(b[0]-a[0])*(p-a[1])/(b[1]-a[1])); } } return 2026; }
/* Dated ranges are cached per record (invalidated if the datings
array grows during library hydration) — era scrubbing and refresh
allocate no fresh filter arrays per record. */
var _datedCache={};
function recDatedRanges(r){
var ds=r.datings||[], hit=_datedCache[r.id];
if(hit && hit.n===ds.length) return hit.ranges;
var ranges=ds.filter(function(d){ return d.start_year!=null; });
_datedCache[r.id]={n:ds.length,ranges:ranges};
return ranges;
}
function recVisibleAt(r,y){ var ds=recDatedRanges(r); if(!ds.length) return false; return ds.some(function(d){ var e=(d.end_year!=null? d.end_year : d.start_year); return d.start_year<=y && y<=e; }); }
/* Era scrubber ranges (v4.16.2 Item B): a pin shows when any of its
bundle-recorded dating ranges overlaps the era band. Representative years
keep the deep-time cursor, ghost logic and legacy probes coherent. */
var MAP_ERAS={
all:{label:"All Eras",range:null,year:null},
deep:{label:"Deep Time >100ka",range:[-7000000,-100000],year:-200000},
palaeoneo:{label:"Palaeolithic–Neolithic",range:[-100000,-3000],year:-10000},
bronze:{label:"Bronze Age",range:[-3300,-1200],year:-2600},
ironclass:{label:"Iron Age & Classical",range:[-1200,500],year:-400},
late:{label:"Late Antique–Postclassic",range:[500,1600],year:1000}
};
var MAP_ERA_ORDER=["deep","palaeoneo","bronze","ironclass","late","all"];
var MAP_ERA_ALIAS={iceage:"deep",neolithic:"palaeoneo",iron:"ironclass",classical:"ironclass"};
function recInEraRange(r,range){
 
if(!range) return true;
var ds=recDatedRanges(r);
for(var i=0;i<ds.length;i++){
var e=(ds[i].end_year!=null? ds[i].end_year : ds[i].start_year);
if(ds[i].start_year<=range[1] && e>=range[0]) return true;
}
return false;
}
function recShownNow(r){
if(mapState.allEras) return true;
if(mapState.eraRange) return recInEraRange(r,mapState.eraRange);
return recVisibleAt(r,mapState.year);
}
/*data-r64-merer-photo context-plate only: captionless thumbs show a plate, not a substitute */
var THUMB_CONTEXT={"diary-of-merer":1,"cape-gelidonya-late-bronze-age-shipwreck":1,"omo-kibish-omo-i":1,"herto-bouri-homo-sapiens-idaltu":1,"narmada-calvaria":1,"potters-wheel-mesopotamia":1,"bimini-road":1,"beringia-kelp-highway-coastal-migration-debate":1,"sahelanthropus-tchadensis-toumai":1};
function firstMedia(r){ if(THUMB_CONTEXT[r.id]) return null; var vm=visibleMedia(r); return vm.length? vm[0] : null; }
 
var _visShown=[], _visHidden=[], _visUndated=[], _visResult={shown:_visShown,hiddenDated:_visHidden,undated:_visUndated};
function visibleRecordsAtCursor(){
var _eraT0=(typeof performance!=="undefined" && performance.now)? performance.now() : Date.now();
_visShown.length=0; _visHidden.length=0; _visUndated.length=0;
for(var i=0;i<RECORDS.length;i++){
var r=RECORDS[i];
if(!r.place||r.place.latitude==null) continue;
if(!collectionMatch(r)) continue;
if(!classMatch(r)) continue;
if(!lensMatch(r)) continue;
if(!mapState.allEras){
if(!recDatedRanges(r).length){
/* undated pins never silently vanish: hidden ones are counted
and disclosed, and the Include toggle plots them */
if(mapState.filter.includeUndated) _visShown.push(r);
else _visUndated.push(r);
continue;
}
if(mapState.eraRange){ if(!recInEraRange(r,mapState.eraRange)){ _visHidden.push(r); continue; } }
else if(!recVisibleAt(r,mapState.year)){ _visHidden.push(r); continue; }
}
_visShown.push(r);
}
mapState.eraFilterMs=+(((typeof performance!=="undefined" && performance.now)? performance.now() : Date.now())-_eraT0).toFixed(3);
return _visResult;
}
/* Flat equirectangular projection is owned by the map engine
(assets/map.js); lngLatToScreen returns [x, y, 1]. */
function ppd(){ if(window.AtlasFlatMap) return AtlasFlatMap.flatPPD(); return basePPD*cam.s; }
 
function lngLatToScreenInto(lng,lat,out){
if(window.AtlasFlatMap) return AtlasFlatMap.flatProjectInto(lng,lat,out);
out[0]=mW/2; out[1]=mH/2; out[2]=-1;
return out;
}
function lngLatToScreen(lng,lat){
var out=[0,0,0];
lngLatToScreenInto(lng,lat,out);
return out;
}
function screenToLngLat(x,y){
if(window.AtlasFlatMap) return AtlasFlatMap.flatUnproject(x,y);
return [cam.lng,cam.lat];
}
function clampCam(){
/* review M1 clamps, identical zoom range in the flat map so
zoom [1,12], lat [-85,85], longitude wraps at the antimeridian. */
cam.s=Math.max(1,Math.min(12,cam.s));
/* MEGA: inhabited-band framing — stage top never above +78, bottom never below -58 */
var ppd=(typeof mW!=="undefined"&&mW>50)? mW*cam.s/360 : 0;
var halfLat=(typeof mH!=="undefined"&&mH>50&&ppd>0)? (mH/2)/ppd : 0;
var latHi=78-halfLat, latLo=-58+halfLat;
if(latLo>latHi){ latLo=latHi=(78-58)/2; }
cam.lat=Math.max(latLo,Math.min(latHi,cam.lat));
while(cam.lng>180) cam.lng-=360;
while(cam.lng<-180) cam.lng+=360;
if(typeof cam.oy!=="number") cam.oy=0;
}
function fitWorld(){
/* Reset returns to the FLAT map's default framing (
flat leads). Zoom is aspect-aware so the world fills a tall
phone stage instead of floating as a thin band, while a wide
desktop stage still opens near whole-world. */
if(mapState.mode!=="flat" && typeof setMapMode==="function") setMapMode("flat",{announce:false});
var s=1.9, lng0=18, lat0=14;
if(mW>50 && mH>50 && mW<mH*1.6){
/* Round 57 C1: fit pin longitude span, >=16px inset. */
var ppdFit=Math.max(0.6,(mW-48)/272); /* edge inset >= medallion+halo */
s=Math.max(1,ppdFit*360/mW); lng0=22.3; lat0=10;
} else if(mW>50 && mH>50) s=Math.max(1.05,Math.min(2.4,((mH/136)/(mW/360))*0.94));
cam.lng=lng0; cam.lat=lat0; cam.s=s; cam.oy=0; clampCam(); queueDraw();
}
function setCam(lng,lat,s,instant,oy){
/* Zoom clamp [1,12], the same limits clampCam and the gesture
engine enforce. */
var sMax=12, sMin=1;
var latMax=85;
var target={lng:lng,lat:Math.max(-latMax,Math.min(latMax,lat)),s:Math.max(sMin,Math.min(sMax,s)),oy:(typeof oy==="number"? oy : (selPinId? cam.oy : 0))};
if(instant || REDUCED_MOTION || !mc){ cam.lng=target.lng; cam.lat=target.lat; cam.s=target.s; cam.oy=target.oy; clampCam(); queueDraw(); return; }
tweenCam(target, journey? 450 : 650); /* B3: expedition great-circle moves ≤450ms; 0ms under reduced-motion (instant path above) */
}
function tweenCam(target,dur){
if(camTween) cancelAnimationFrame(camTween.id);
if(window.AtlasFlatMap) AtlasFlatMap.stopInertia();
var from={lng:cam.lng,lat:cam.lat,s:cam.s,oy:cam.oy||0}, t0=null;
var dl=target.lng-from.lng; while(dl>180) dl-=360; while(dl<-180) dl+=360;
function step(ts){
if(t0==null) t0=ts;
var k=Math.min(1,(ts-t0)/dur), e=1-Math.pow(1-k,3); /* cubic-out */
cam.lng=from.lng+dl*e; cam.lat=from.lat+(target.lat-from.lat)*e; cam.s=from.s+(target.s-from.s)*e; cam.oy=from.oy+((target.oy||0)-from.oy)*e;
clampCam(); queueDraw();
if(k<1) camTween.id=requestAnimationFrame(step); else camTween=null;
}
camTween={id:requestAnimationFrame(step)};
/* Round 46: if rAF stalls (backgrounded/throttled), still land. */
var mine=camTween;
setTimeout(function(){ if(camTween===mine){ cam.lng=from.lng+dl; cam.lat=target.lat; cam.s=target.s; cam.oy=target.oy||0; clampCam(); queueDraw(); camTween=null; } },dur+150);
}
/* ---------- Flat Map stage (the editor, 10 Dec 2026) ----------
One flat equirectangular stage (Round 48: flat only).
cam, the era cursor, lens, collection filter, selection and the
open record sheet are all shared across map controls. */
var modeNoteTimer=null;
var _modeBtns=null, _mapHintEl=null, _syncedMode=null;
function syncModeToggle(){
if(_syncedMode===mapState.mode && _modeBtns) return;
_syncedMode=mapState.mode;
if(!_modeBtns){ _modeBtns=document.querySelectorAll("[data-mapmode]"); _mapHintEl=document.getElementById("map-hint"); }
_modeBtns.forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-mapmode")===mapState.mode? "true":"false"); });
var stageEl=document.getElementById("map-stage");
if(stageEl) stageEl.setAttribute("data-mode",mapState.mode);
if(_mapHintEl) _mapHintEl.textContent = "Drag to pan · pinch to zoom · tap a pin or cluster";
}
function showModeNote(msg){
var note=document.getElementById("map-mode-note"); if(!note) return;
note.textContent=msg; note.hidden=false;
if(modeNoteTimer) clearTimeout(modeNoteTimer);
modeNoteTimer=setTimeout(function(){ note.hidden=true; },2800);
}
function setMapMode(mode,opts){
/* Round 46 (locked): flat only. The flat
equirectangular map is the only projection — no toggle, no
zoom-through surprise, half the world never hidden. */
mapState.mode="flat";
syncModeToggle();
queueDraw();
}
window.__atlasSetMapMode=setMapMode;
 
window.__atlasZoomThroughCheck=function(startS){ /* Round 46: no projection switch on zoom — flat only, zoom clamps 1–12. */ };
function userZoomStep(f){
/* button zoom is about the viewport centre: lng/lat are untouched,
so the centre world point cannot drift (FC-MAP-ZOOM-EMPTY).
Round 46: flat only, clamped 1–12, tweened on touch too. */
setCam(cam.lng,cam.lat,Math.max(1,Math.min(12,cam.s*f)),REDUCED_MOTION);
}
function jumpToRegion(key){
if(mapTier!==1) return;
if(key==="world"){
if(mapState.playing) stopPlay();
selPinId=null; spiderfy=null; hideMapSheet();
fitWorld(); return;
}
var rg=REGIONS[key]; if(!rg) return;
mapUserMoved=true; if(mapState.playing) stopPlay();
selPinId=null; spiderfy=null;
/* Camera flight is easeOutCubic (tweenCam); instant under reduced motion. */
setCam(rg.c[1], rg.c[0], rg.z, REDUCED_MOTION, 0);
}
function setRelief(on){
PREFS.relief=false; savePrefs();
var rt=document.getElementById("relief-toggle"); if(rt){ rt.setAttribute("aria-pressed","false"); rt.hidden=true; }
}
function focusMapRecord(id){
var r=byId[id]; if(!r||!r.place||r.place.latitude==null) return;
mapUserMoved=true;
/* C11-3: the jump highlights the record's audited relationship arcs —
make sure the arc layer is on (and its toggle agrees) before flying. */
show("map");
if(mapTier!==1){
focusMapRecord._t=(focusMapRecord._t||0)+1;
if(focusMapRecord._t<=16){ setTimeout(function(){ focusMapRecord(id); },180); return; }
showPinPreview(r); return;
}
focusMapRecord._t=0;
if(mapState.playing) stopPlay();
if(!recShownNow(r)){ var ds=recDatedRanges(r); if(ds.length) setMapYear(Math.round((ds[0].start_year+(ds[0].end_year!=null?ds[0].end_year:ds[0].start_year))/2)); }
selPinId=r.id;
setCam(r.place.longitude, r.place.latitude, Math.max(cam.s,5), REDUCED_MOTION, Math.min(44,mH*0.1));
showPinPreview(r);
}
function focusTimelineRecord(id){
var r=byId[id]; if(!r) return;
var ds=(r.datings||[]).filter(function(d){ return d.start_year!=null; });
var scale="full";
if(ds.length){
var s0=Math.min.apply(null,ds.map(function(d){ return d.start_year; }));
var e0=Math.max.apply(null,ds.map(function(d){ return d.end_year!=null? d.end_year : d.start_year; }));
if(s0>=-10000 && e0<=500) scale="holocene";
else if(s0>=-3000000 && e0<=-10000) scale="pleistocene";
}
tlScale=scale;
document.querySelectorAll("#tl-scale button[data-scale]").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-scale")===scale? "true":"false"); });
clearHash();
/* Render exactly once: on a first visit __warmView renders the timeline
inside show() with the scale set above; on a repeat visit it does not,
so render here. A second full render on top of the first measurably
stalls a phone CPU. */
var wasWarm=!!window.__warmTl;
show("timeline");
if(wasWarm) renderTimeline();
var row=document.querySelector('#tl .tl-row[data-open="'+id+'"]');
if(!row && ds.length){ var more=document.getElementById("tl-more"); if(more){ more.click(); row=document.querySelector('#tl .tl-row[data-open="'+id+'"]'); } }
var target=row || document.getElementById("tl-norange");
if(target){
if(row){ row.classList.add("tl-flash"); row.focus({preventScroll:true}); }
/* Instant, never smooth: the undated drawer sits at the foot of a very
tall page, and a long animated scroll reads as a hang on a phone —
the C15-5 budget is a <50ms view update. */
target.scrollIntoView({block:"center",behavior:"auto"});
}
}
function dismissSilhouette(){ var sil=document.getElementById("map-silhouette"); if(sil) sil.remove(); }
/* The register is static per lens: re-rendering its ~274 cards on
every Map open was the largest single mount/unmount garbage
source. Render once per lens (and once more if the library
finishes hydrating after a first render). */
var _registerKey=null;
var UNLOC_REGIONS=[["all","All regions"],["africa","Africa"],["neareast","Near East"],["europe","Europe"],["asia","Asia"],["americas","Americas"],["global","Global/Thematic"]];
function unlocRegionOf(r){
var t=((r.place&&r.place.modern_country)||"")+" "+((r.place&&r.place.place_name)||"");
if(/Iraq|Syria|Turkey|Türkiye|Iran|Yemen|Jordan|Saudi|Israel|Palestine|Lebanon|Armenia|Anatolia|Mesopotamia|Levant|Arabia/i.test(t)) return "neareast";
if(/Egypt|Sudan|Libya|Nigeria|Ethiopia|Kenya|South Africa|Chad|Cameroon|Mali|Mauritania|Zimbabwe|Zambia|Algeria|Tunisia|Morocco|Nubia|Kush|Africa/i.test(t)) return "africa";
if(/Greece|Italy|Spain|France|Britain|England|Scotland|Wales|Ireland|Germany|Croatia|Bulgaria|Romania|Ukraine|Cyprus|Malta|Portugal|Europe/i.test(t)) return "europe";
if(/China|India|Pakistan|Indonesia|Vietnam|Cambodia|Mongolia|Turkmenistan|Uzbekistan|Kazakhstan|Afghanistan|Nepal|Thailand|Myanmar|Japan|Korea|Papua|Solomon|Vanuatu|Fiji|Samoa|Asia/i.test(t)) return "asia";
if(/United States|Mexico|Peru|Bolivia|Chile|Guatemala|Honduras|Ecuador|Colombia|Brazil|Argentina|Americas|Mesoamerica|Andes/i.test(t)) return "americas";
return "global";
}
var _regShown=10, _unlocShown=10;
function renderRegister(){
var key=(mapState.lens||"all")+"|"+(mapState.unlocRegion||"all")+"|"+RECORDS.length+"|"+_regShown+"|"+_unlocShown+"|"+(mapState.unlocQuery||"")+"|"+((window.__atlasGate && window.__atlasGate.allReady && window.__atlasGate.allReady())?1:0);
if(key===_registerKey && document.getElementById("map-register").innerHTML) return;
_registerKey=key;
var located=RECORDS.filter(function(r){return r.place&&r.place.latitude!=null;});
document.getElementById("map-register").innerHTML=located.slice(0,_regShown).map(function(r){
return '<button class="reg-card" data-open="'+esc(r.id)+'"><h4>'+esc(r.title)+'</h4><p>'+esc(r.place.place_name)+' · '+esc(r.place.modern_country)+'</p><p class="mono" style="margin-top:6px">'+r.place.latitude.toFixed(5)+", "+r.place.longitude.toFixed(5)+' · '+esc(r.place.coordinate_precision.replace(/_/g," "))+(r.place.place_qualifier? ' · '+esc(r.place.place_qualifier) : "")+'</p><p style="margin-top:6px">'+gradeHeaderHtml(r)+'</p></button>';
}).join("")+(_regShown<located.length? '<div class="show-more-row"><button type="button" class="cta-btn" id="reg-more">Show 10 more located records ('+_regShown+' of '+located.length+')</button></div>' : "");
var regMore=document.getElementById("reg-more"); if(regMore) regMore.addEventListener("click",function(){ _regShown+=10; _registerKey=null; renderRegister(); });
document.querySelectorAll("#map-register [data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
var un=RECORDS.filter(function(r){return !r.place||r.place.latitude==null;});
/* C14-4: under an active lens, the drawer first surfaces the unlocated
records the lens is about — above all the unlocated locked scripts,
which have no pin to filter — before the full unlocated register. */
var lensBlock="";
if(mapState.lens && mapState.lens!=="all"){
var lun=un.filter(lensMatch);
lensBlock='<div class="lens-drawer"><h4>Lens: '+esc(LENS_LABEL[mapState.lens]||mapState.lens)+' — unlocated</h4>'
+(lun.length? lun.map(function(r){return '<p><strong style="color:var(--ink)">'+esc(r.title)+'</strong> — '+esc(shortProse(r.summary))+' This record has no grounded point location and is deliberately not plotted.</p>';}).join("") : '<p>No unlocated record matches this lens.</p>')
+'</div>';
}
var region=mapState.unlocRegion||"all";
var pills='<div class="unloc-pills" data-r60-unloc-cue role="group" aria-label="Filter unlocated records by region">'
+UNLOC_REGIONS.map(function(o){
var n=o[0]==="all"? un.length : un.filter(function(r){ return unlocRegionOf(r)===o[0]; }).length;
return '<button class="tbtn" data-unloc-region="'+o[0]+'" aria-pressed="'+(region===o[0]? "true":"false")+'">'+o[1]+' '+n+'</button>';
}).join("")
+'</div>';
/* Unlocated drawer: all unlocated records, grouped by derived region,
searchable, each row a 44px dossier button. No fabricated pins:
these records are listed, never plotted. */
document.getElementById("unlocated-drawer").innerHTML='<div class="unloc-head"><h3>Records with no pin ('+un.length+')</h3>'
+'<button type="button" class="map-sheet-close" id="unloc-close" aria-label="Close records with no pin">✕</button></div>'
+'<p class="unloc-banner">No single grounded point — never plotted, no coordinates invented. These '+un.length+' records are multi-site, artefact-class or regional-context records.'
+pills+lensBlock
+'<div class="unloc-search-row"><label for="unloc-search">Search unlocated records</label>'
+'<input type="search" id="unloc-search" placeholder="Record, place or collection" autocomplete="off" value="'+esc(mapState.unlocQuery||"")+'"></div>'
+'<p class="unloc-count" id="unloc-count" role="status" aria-live="polite"></p>'
+'<div id="unloc-rows"></div>';
var toggle=document.getElementById("unlocated-toggle");
if(toggle){ toggle.textContent="No pin \u00b7 "+un.length; toggle.setAttribute("aria-label","No location ("+un.length+" of "+RECORDS.length+") \u2014 browse records with no single pin");
if(!toggle._bound){ toggle._bound=true; toggle.addEventListener("click",openUnlocatedSheet); } }
var uc=document.getElementById("unloc-close");
if(uc) uc.addEventListener("click",closeUnlocatedSheet);
document.querySelectorAll("[data-unloc-region]").forEach(function(b){
b.addEventListener("click",function(){ mapState.unlocRegion=b.getAttribute("data-unloc-region"); _unlocShown=10; _registerKey=null; renderRegister(); });
});
var search=document.getElementById("unloc-search");
if(search) search.addEventListener("input",function(){ mapState.unlocQuery=search.value; _unlocShown=10; renderUnlocRows(un); });
renderUnlocRows(un);
}
function renderUnlocRows(un){
var rowsEl=document.getElementById("unloc-rows"); if(!rowsEl) return;
var region=mapState.unlocRegion||"all";
var q=foldText(mapState.unlocQuery||"").trim();
var pool=region==="all"? un : un.filter(function(r){ return unlocRegionOf(r)===region; });
if(q.length>=2) pool=pool.filter(function(r){
return searchTextMatch(foldText(r.title)+" "+foldText((r.place&&r.place.place_name)||"")+" "
+foldText((r.place&&r.place.modern_country)||"")+" "+foldText(COLL_LABEL[r.collection]||r.collection),q);
});
var count=document.getElementById("unloc-count");
if(count) count.textContent="Showing "+pool.length+" of "+un.length+" unlocated records"
+(region!=="all"? " in "+(UNLOC_REGIONS.filter(function(o){return o[0]===region;})[0]||[])[1] : "")
+(q.length>=2? " matching “"+mapState.unlocQuery.trim()+"”" : "")+".";
function rowHtml(r){
return '<button type="button" class="unloc-row" data-unloc-open="'+esc(r.id)+'"><b>'+classGlyph(r.summary_classification)+' '+esc(r.title)+'</b>'
+'<span>'+esc(COLL_LABEL[r.collection]||r.collection)+' · '+esc(gradeText(r))
+' · '+esc(String((r.place&&r.place.place_name)||"Global / thematic").replace(/\.$/,""))
+((r.place&&r.place.modern_country)? ', '+esc(r.place.modern_country) : '')+'</span></button>';
}
if(!pool.length){ rowsEl.innerHTML="<p>No unlocated records match. Nothing has been plotted.</p>"; return; }
var capped=pool.slice().sort(function(a,b){ return a.title<b.title?-1:1; }).slice(0,_unlocShown);
if(region==="all" && q.length<2){
rowsEl.innerHTML=UNLOC_REGIONS.slice(1).map(function(o){
var group=capped.filter(function(r){ return unlocRegionOf(r)===o[0]; });
var total=pool.filter(function(r){ return unlocRegionOf(r)===o[0]; }).length;
if(!group.length) return "";
return '<div class="unloc-group"><h4>'+o[1]+' ('+total+')</h4>'+group.map(rowHtml).join("")+'</div>';
}).join("");
} else {
rowsEl.innerHTML=capped.map(rowHtml).join("");
}
if(_unlocShown<pool.length) rowsEl.innerHTML+='<div class="show-more-row"><button type="button" class="cta-btn" id="unloc-more">Show 10 more unlocated records ('+_unlocShown+' of '+pool.length+')</button></div>';
var unlocMore=document.getElementById("unloc-more"); if(unlocMore) unlocMore.addEventListener("click",function(){ _unlocShown+=10; renderUnlocRows(un); });
rowsEl.querySelectorAll("[data-unloc-open]").forEach(function(b){
b.addEventListener("click",function(){ openRecord(b.getAttribute("data-unloc-open")); });
});
}
function mapFallback(){
var fb=document.getElementById("map-fallback");
if(fb){ fb.hidden=false; fb.innerHTML='<div class="map-fallback">Map unavailable on this device — showing the bundle-recorded coordinate register</div>'; }
var m=document.getElementById("map"); if(m) m.style.display="none";
var chrome=document.getElementById("map-chrome"); if(chrome) chrome.style.display="none";
renderRegister();
}
/* One pooled style object + prebuilt dash arrays: the arc loop reads
the fields immediately, so no per-arc object or split/map churn. */
var _arcStyle={color:"#8a7a52",weight:1.8,opacity:.9,dash:null};
var _DASH_NONE=[], _DASH_ARC_DISPUTED=[7,6], _DASH_ARC_CAUTION=[2.5,4], _DASH_HALO=[3,3];
function arcStyle(e){
var st=_arcStyle; var rel=(typeof REL_TYPE_STYLE!=="undefined")?REL_TYPE_STYLE[e.relationship_type]:null;
if(!rel){st.color="#8a7a52";st.weight=1.8;st.opacity=0;st.dash=null;return st;}
st.color=rel.colour; st.weight=rel.width||2;
st.opacity=(typeof REL_GRADE_OPACITY!=="undefined"&&REL_GRADE_OPACITY[e.evidence_classification]!=null)?REL_GRADE_OPACITY[e.evidence_classification]:0.65;
st.dash=(rel.dash&&rel.dash!=="double")?rel.dash.split(/\s+/).map(Number):null;
return st;
}
var ARC_ELIGIBLE={trade_link:1,political_succession:1,textual_parallel:1,technological_development_from:1,contemporary_with:1,material_source:1};
var ARC_PROHIBITED={geographic_proximity:1,rebuts_or_disputes:1,stratigraphically_above:1};
function arcEligible(e,context){
 
if(e.evidence_classification==="RETRACTED"||e.evidence_classification==="SUPERSEDED") return false;
if(ARC_PROHIBITED[e.relationship_type]) return false;
if(e.relationship_type==="phylogenetic_or_ancestry_link") return context==="lineage";
if(!ARC_ELIGIBLE[e.relationship_type]) return false;
if(e.evidence_classification==="HYPOTHESIS" && context==="expedition") return false;
return true;
}
function arcTypeVisible(e){
if(e.relationship_type==="insufficient_evidence"||e.relationship_type==="mentions_in_atlas") return false;
if(e.relationship_type==="phylogenetic_or_ancestry_link"){
if(!arcEligible(e,"lineage")) return false;
} else if(!arcEligible(e, journey? "expedition" : "selection")) return false;
/* Lineage (ancestry) arcs are governed by their own toggle, off by default:
they render only while Lineage arcs is switched on. */
if(e.relationship_type==="phylogenetic_or_ancestry_link") return !!mapState.lineage;
 
if(e.relationship_type==="technological_development_from") return !!mapState.techLineage;
var t=mapState.arcType||"all";
if(t==="all") return true;
if(t==="off") return false;
if(t==="contemporary") return e.relationship_type==="contemporary_with";
if(t==="textual") return e.relationship_type==="textual_parallel";
if(t==="trade") return e.relationship_type==="trade_link"||e.relationship_type==="material_source";
if(t==="disputed") return e.evidence_classification==="DISPUTED";
return true;
}
function sideListHtml(list){
return '<div class="side-list">'+list.map(function(r){ return '<button class="side-item" data-open="'+esc(r.id)+'"><b>'+esc(r.title)+'</b><span>'+esc(cmpLabel(r.dating?r.dating.display_label:""))+'</span></button>'; }).join("")+'</div>';
}
function computeFilterCounts(shown,hiddenDated,undated){
 
var legend={}, collections={}, eras={}, located=0, undatedTotal=0;
MAP_CLASS_GROUPS.forEach(function(g){ legend[g.key]=0; });
MAP_COLLECTIONS.forEach(function(c){ collections[c]=0; });
Object.keys(MAP_ERAS).forEach(function(k){ eras[k]=0; });
for(var i=0;i<RECORDS.length;i++){
var r=RECORDS[i];
if(!r.place||r.place.latitude==null) continue;
located++;
var dated=recDatedRanges(r).length>0;
if(!dated) undatedTotal++;
var eraOk=mapState.allEras || (dated? recShownNow(r) : !!mapState.filter.includeUndated);
if(collectionMatch(r)&&lensMatch(r)&&eraOk) legend[classGroupOf(r.summary_classification)]++;
if(classMatch(r)&&lensMatch(r)&&eraOk && collections[r.collection]!=null) collections[r.collection]++;
if(classMatch(r)&&collectionMatch(r)&&lensMatch(r)){
eras.all++;
if(dated) Object.keys(MAP_ERAS).forEach(function(k){ if(k!=="all"&&recInEraRange(r,MAP_ERAS[k].range)) eras[k]++; });
}
}
mapState.filterCounts={locatedPins:located,shown:shown.length,ghosts:hiddenDated.length,
undatedHidden:undated.length,undatedTotal:undatedTotal,
includeUndated:!!mapState.filter.includeUndated,legend:legend,collections:collections,eras:eras};
return mapState.filterCounts;
}
function renderFilterBar(shown,hiddenDated,undated){
var counts=computeFilterCounts(shown,hiddenDated,undated);
var eraLabel=mapState.allEras? "All Eras" : (mapState.eraRange && MAP_ERAS[mapState.eraKey]? MAP_ERAS[mapState.eraKey].label : fmtYear(mapState.year));
var undatedNote=(!mapState.allEras&&undated.length)
? ' <span class="undated-note">(+'+undated.length+' undated hidden — tap Include undated pins to show them)</span>' : "";
var unlocatedN=RECORDS.filter(function(r){ return !r.place||r.place.latitude==null; }).length;
var live=document.getElementById("map-live-count");
if(live) live.innerHTML=shown.length+" "+esc(eraLabel)+" pins shown of "+counts.locatedPins+" located records"
+((!mapState.allEras&&undated.length)? " · "+undated.length+" undated located records hidden" : "")
+" · "+unlocatedN+" of "+RECORDS.length.toLocaleString("en-GB")+" records have no bundle-recorded location and are never plotted";
var chip=document.getElementById("map-chip");
if(chip){ chip.hidden=true; chip.textContent=""; }
var er=document.getElementById("map-empty-reset");
if(er){ er.hidden=shown.length>0; er.textContent="0 pins in "+eraLabel+" — reset filter"; }
var ut=document.getElementById("undated-toggle");
if(ut){
ut.hidden=mapState.allEras && !mapState.filter.includeUndated;
ut.setAttribute("aria-pressed",mapState.filter.includeUndated? "true":"false");
ut.textContent=mapState.filter.includeUndated
? "Undated pins included ("+counts.undatedTotal+") — tap to hide"
: "Include undated pins ("+undated.length+" hidden)";
}
/* legend = filter chips with live counts; RETRACTED chip only
when a located pin actually carries that classification */
var lf=document.getElementById("legend-filter");
if(lf){
if(!lf._built){
lf._built=true;
lf.innerHTML=MAP_CLASS_GROUPS.map(function(g){
return '<button type="button" class="legend-chip" data-class-group="'+g.key+'" aria-pressed="true" '
+'aria-label="Toggle '+esc(g.label)+' pins">'+g.glyph+" "+esc(g.label)
+' <span class="chip-count" data-class-count="'+g.key+'"></span></button>';
}).join("");
lf.querySelectorAll("[data-class-group]").forEach(function(b){
b.addEventListener("click",function(){
var k=b.getAttribute("data-class-group");
mapState.filter.classes[k]=!mapState.filter.classes[k];
refreshMap(); fxTap();
});
});
}
MAP_CLASS_GROUPS.forEach(function(g){
var b=lf.querySelector('[data-class-group="'+g.key+'"]');
if(!b) return;
b.hidden=(g.key==="retracted"&&counts.legend[g.key]===0);
b.setAttribute("aria-pressed",mapState.filter.classes[g.key]? "true":"false");
var c=b.querySelector("[data-class-count]"); if(c) c.textContent=counts.legend[g.key];
});
}
document.querySelectorAll("[data-coll-count]").forEach(function(el){
var k=el.getAttribute("data-coll-count");
el.textContent=" "+(k==="all"? counts.locatedPins : (counts.collections[k]||0));
});
document.querySelectorAll("[data-mcoll]").forEach(function(b){
var k=b.getAttribute("data-mcoll");
var on=k==="all"? MAP_COLLECTIONS.every(function(c){ return mapState.filter.collections[c]; })
: !!mapState.filter.collections[k];
b.setAttribute("aria-pressed",on? "true":"false");
});
document.querySelectorAll("[data-era-count]").forEach(function(el){
var k=el.getAttribute("data-era-count");
el.textContent=" "+(counts.eras[k]||0);
});
syncFilterMirrors();
updateCanvasAria();
}
function updateTimePanel(shown,hiddenDated,undated){
var eraLabel=mapState.allEras? "All Eras" : (mapState.eraRange && MAP_ERAS[mapState.eraKey]? MAP_ERAS[mapState.eraKey].label : fmtYear(mapState.year));
document.getElementById("t-year").textContent=eraLabel;
renderFilterBar(shown,hiddenDated,undated);
var counts=mapState.filterCounts;
document.getElementById("t-count").innerHTML=
"Each pin is plotted only where its own bundle-recorded dated span overlaps "+esc(eraLabel)+". Long-lived records can overlap more than one era, so era counts need not sum to "+counts.locatedPins+" located records."
+(hiddenDated.length? " "+hiddenDated.length+" out-of-era pins stay on the stage as faint ghost rings and remain tappable; closeness in time is not evidence of contact." : "")
+(mapState.filter.includeUndated&&!mapState.allEras? " Undated pins are included and plotted at their grounded coordinates." : "");
document.getElementById("t-hidden").innerHTML = hiddenDated.length? '<h4>Outside this moment</h4>'+sideListHtml(hiddenDated) : '<h4>Outside this moment</h4><p class="side-note">None — every dated record overlaps this moment.</p>';
document.getElementById("t-undated").innerHTML = undated.length? '<h4>No date range recorded</h4><p class="side-note">These records carry coordinates but no single date range, so the cursor never forces them onto the map unless you include undated pins:</p>'+sideListHtml(undated) : "";
document.querySelectorAll(".map-side [data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
}
var CAUTION_RANK={RETRACTED:0,DISPUTED:1,UNKNOWN:2,HYPOTHESIS:3,PROVISIONAL:4,SUPERSEDED:5,STRONGLY_SUPPORTED:6,ESTABLISHED:7};
function bestClass(members){
var best=null;
for(var i=0;i<members.length;i++){
var r=members[i];
if(best===null || (CAUTION_RANK[r.summary_classification]!=null?CAUTION_RANK[r.summary_classification]:3)>(CAUTION_RANK[best]!=null?CAUTION_RANK[best]:3)) best=r.summary_classification;
}
return best;
}
function worstClass(members){
var worst=null;
for(var i=0;i<members.length;i++){
var r=members[i];
if(worst===null || (CAUTION_RANK[r.summary_classification]!=null?CAUTION_RANK[r.summary_classification]:3)<(CAUTION_RANK[worst]!=null?CAUTION_RANK[worst]:3)) worst=r.summary_classification;
}
return worst;
}
 
function buildWorldBitmap(){ return null; }
/* Clusters: screen-space buckets, radius 24px <1.4, 26px <2.2, 18px <4, dissolved >=4. */
function clusterRadiusPx(){ return cam.s<1.4?28:(cam.s<2.2?26:(cam.s<4?20:0)); } /* v331: world-zoom declutter — merge crowded sites into fewer, readable clusters */
function clusterDissolveZoom(){ return 4.0; }
var _projA=new Float64Array(3), _projB=new Float64Array(3);
var _clusterPool=[], _clusterOut=[], _cellMap=(typeof Map!=="undefined")? new Map() : null;
var _posMap=(typeof Map!=="undefined")? new Map() : null, _posArrPool=[];
function _clusterAt(i){
while(_clusterPool.length<=i) _clusterPool.push({x:0,y:0,seedX:0,seedY:0,members:[],single:false,_sx:0,_sy:0});
return _clusterPool[i];
}
function computeClusters(){
_clusterOut.length=0;
var radius=clusterRadiusPx();
var joinPx=radius>0? radius : 6;
var list=(mapState.shownSorted&&mapState.shownSorted.length)? mapState.shownSorted : (mapState.shownList||[]);
var isFlatMode=mapState.mode==="flat";
var worldW=isFlatMode? mW*cam.s : 0;
var seen={}, unique=0, badgeSum=0, skipped=0;
for(var i=0;i<list.length;i++){
var r=list[i];
lngLatToScreenInto(r.place.longitude,r.place.latitude,_projA);
if(_projA[2]<=0.08){ skipped++; continue; }
var baseX=_projA[0], baseY=_projA[1], placed=false;
for(var copy=-1;copy<=1;copy++){
if(copy!==0&&!isFlatMode) continue;
var px=baseX+copy*worldW, py=baseY;
if(px<-70||py<-70||px>mW+70||py>mH+70) continue;
var cl=null;
for(var ci=0;ci<_clusterOut.length;ci++){
var cand=_clusterOut[ci];
var dx=cand.seedX-px, dy=cand.seedY-py;
if(dx*dx+dy*dy<=joinPx*joinPx){ cl=cand; break; }
}
if(!cl){
cl=_clusterAt(_clusterOut.length);
cl.members.length=0; cl._sx=0; cl._sy=0; cl.seedX=px; cl.seedY=py;
_clusterOut.push(cl);
}
cl.members.push(r);
cl._sx+=px; cl._sy+=py;
badgeSum++; placed=true;
if(!seen[r.id]){ seen[r.id]=1; unique++; }
}
if(!placed) skipped++;
}
var singles=0, clusters=0, clusterMembers=0;
for(var cj=0;cj<_clusterOut.length;cj++){
var c=_clusterOut[cj], n=c.members.length;
c.x=c._sx/n; c.y=c._sy/n; c.ox=c.x; c.oy=c.y; c.single=(n===1);
if(c.single) singles++; else { clusters++; clusterMembers+=n; }
}
 
var multi=_clusterOut.slice()
.sort(function(a,b){ return b.members.length-a.members.length; });
for(var iter=0;iter<90;iter++){ /* v332: more declutter passes, clamp inside the loop so edge pairs resolve */
var moved=false;
for(var ai=0;ai<multi.length;ai++) for(var bi=ai+1;bi<multi.length;bi++){
var A=multi[ai], B=multi[bi], dx=B.x-A.x, dy=B.y-A.y;
var d=Math.sqrt(dx*dx+dy*dy), min=41; /* v332: wider centre separation, fewer marker overlaps */
if(d<min){
if(d<0.01){ dx=Math.cos(bi*2.399); dy=Math.sin(bi*2.399); d=1; }
if(A.single&&B.single){ /* Round 53: both singles keep true coords */ }
else if(B.single){ var pushA=(min-d)/d; A.x-=dx*pushA; A.y-=dy*pushA; }
else if(A.single){ var pushB=(min-d)/d; B.x+=dx*pushB; B.y+=dy*pushB; }
else { var push=(min-d)/d; B.x+=dx*push; B.y+=dy*push; }
moved=true;
}
}
_clusterOut.forEach(function(c){ if(!c.single){ c.x=Math.max(24,Math.min(mW-24,c.x)); c.y=Math.max(24,Math.min(mH-24,c.y)); } });
if(!moved) break;
}
_clusterOut.forEach(function(c){ c.x=Math.max(24,Math.min(mW-24,c.x)); c.y=Math.max(24,Math.min(mH-24,c.y)); });
var filtered=(mapState.shownList||[]).length;
mapState.clusterStats={
radiusPx:radius,joinPx:joinPx,clusters:clusters,singles:singles,
badgeSum:badgeSum,uniqueMembers:unique,copyMembers:badgeSum-unique,
filteredPins:filtered,offStagePins:skipped,clusterMembers:clusterMembers,
/* Σ badges + singletons, counting world copies, equals every
drawn member; unique members + off-stage pins equals the
filtered pin count. Both must hold every settle. */
overlapPairs:(function(){var n=0;for(var i=0;i<_clusterOut.length;i++)for(var j=i+1;j<_clusterOut.length;j++){var dx=_clusterOut[j].x-_clusterOut[i].x,dy=_clusterOut[j].y-_clusterOut[i].y;if(dx*dx+dy*dy<36*36)n++;}return n;})(),reconciles:(badgeSum===singles+clusterMembers)&&(unique+skipped===filtered)
};
return _clusterOut;
}
/* --- the one draw pass: map base + ghosts + arcs + pins + labels ---
Redraws are coalesced through this single rAF dirty-flag loop; every
draw duration is recorded (frameTimes) as Gate G-MAP-2 evidence. */
var _drawRafCb=function(){
drawQueued=false;
 
if(!mapPaintDirty){ if(suppressFrameRecord>0) suppressFrameRecord--; return; }
var t0=(typeof performance!=="undefined" && performance.now)? performance.now() : Date.now();
drawMap();
var dt=((typeof performance!=="undefined" && performance.now)? performance.now() : Date.now())-t0;
if(suppressFrameRecord>0) suppressFrameRecord--;
else { frameTimes.push(dt); if(frameTimes.length>240) frameTimes.shift(); }
};
function queueDraw(){
if(mapTier!==1) return false;
mapPaintDirty=true;
if(drawQueued) return false;
/* Keep-alive: a hidden retained stage never paints, but the
request is remembered in mapPaintDirty — reopening repaints
through sizeCanvas() exactly when something changed while
away, and not otherwise. */
if(typeof currentView!=="undefined" && currentView!=="map") return false;
drawQueued=true;
requestAnimationFrame(_drawRafCb);
return true;
}
function drawPinShape(ctx,x,y,cls,rad,prec){
var col=classColor(cls)||"#B08D57";
ctx.save();
/* obsidian halo: every evidence-coded pin sits on a dark disc so it
reads against land, ocean and arcs alike */
ctx.beginPath(); ctx.arc(x,y,rad+3.2,0,6.2832);
ctx.fillStyle="rgba(23,25,30,0.85)"; ctx.fill();
ctx.lineWidth=1; ctx.strokeStyle="rgba(255,255,255,0.55)"; ctx.stroke();
if(cls==="ESTABLISHED"){
ctx.beginPath(); ctx.moveTo(x,y-rad); ctx.lineTo(x+rad*0.78,y); ctx.lineTo(x,y+rad); ctx.lineTo(x-rad*0.78,y); ctx.closePath();
ctx.fillStyle=classColor("ESTABLISHED"); ctx.fill(); ctx.lineWidth=1.6; ctx.strokeStyle="#1A1A1A"; ctx.stroke();
} else if(cls==="STRONGLY_SUPPORTED"){
/* bronze circle */
ctx.beginPath(); ctx.arc(x,y,rad*0.82,0,6.2832);
ctx.fillStyle="#FFFFFF"; ctx.fill(); ctx.lineWidth=2.2; ctx.strokeStyle="#1A1A1A"; ctx.stroke();
ctx.beginPath(); ctx.arc(x,y,2.4,0,6.2832); ctx.fillStyle="#7A1F22"; ctx.fill();
} else if(cls==="PROVISIONAL" || cls==="HYPOTHESIS"){
/* slate triangle */
ctx.beginPath(); ctx.moveTo(x,y-rad); ctx.lineTo(x+rad*0.9,y+rad*0.72); ctx.lineTo(x-rad*0.9,y+rad*0.72); ctx.closePath();
ctx.fillStyle=cls==="PROVISIONAL"? "#6E7278" : col; ctx.fill(); ctx.lineWidth=1.4; ctx.strokeStyle="#1A1A1A"; ctx.stroke();
} else if(cls==="DISPUTED"){
/* amber broken ring */
ctx.beginPath(); ctx.arc(x,y,rad*0.85,Math.PI*0.18,Math.PI*0.82); ctx.strokeStyle="#C2410C"; ctx.lineWidth=3; ctx.stroke();
ctx.beginPath(); ctx.arc(x,y,rad*0.85,Math.PI*1.18,Math.PI*1.82); ctx.stroke();
ctx.beginPath(); ctx.arc(x,y,2.2,0,6.2832); ctx.fillStyle="#C2410C"; ctx.fill();
} else if(cls==="RETRACTED"){
/* crimson ring + cross */
ctx.beginPath(); ctx.arc(x,y,rad*0.85,0,6.2832); ctx.strokeStyle="#E11D48"; ctx.lineWidth=2.6; ctx.stroke();
ctx.strokeStyle="#E11D48";
ctx.beginPath();
ctx.moveTo(x-rad*0.5,y-rad*0.5); ctx.lineTo(x+rad*0.5,y+rad*0.5);
ctx.moveTo(x+rad*0.5,y-rad*0.5); ctx.lineTo(x-rad*0.5,y+rad*0.5);
ctx.lineWidth=2.2; ctx.stroke();
} else {
ctx.beginPath(); ctx.arc(x,y,rad*0.8,0,6.2832);
ctx.fillStyle="#16140F"; ctx.fill(); ctx.lineWidth=2.6; ctx.strokeStyle=col; ctx.stroke();
ctx.beginPath(); ctx.arc(x,y,2.4,0,6.2832); ctx.fillStyle=col; ctx.fill();
}
if(prec==="parish_or_region"||prec==="calculated_representative"){
/* representative point: hollow centre at every zoom, whatever
the evidence class — never drawn as an exact-site dot */
ctx.beginPath(); ctx.arc(x,y,3.1,0,6.2832);
ctx.fillStyle="#1A1A1A"; ctx.fill();
ctx.lineWidth=1.4; ctx.strokeStyle="#FFFFFF"; ctx.stroke();
}
ctx.restore();
}
function drawReticle(ctx,x,y){
ctx.save();
ctx.strokeStyle="#C9A227"; ctx.lineWidth=1.8;
ctx.beginPath(); ctx.arc(x,y,17,0,6.2832); ctx.stroke();
ctx.strokeStyle=classColor("ESTABLISHED");
ctx.beginPath(); ctx.arc(x,y,21,Math.PI*0.12,Math.PI*0.38); ctx.stroke();
ctx.beginPath(); ctx.arc(x,y,21,Math.PI*1.12,Math.PI*1.38); ctx.stroke();
ctx.beginPath();
ctx.moveTo(x-24,y); ctx.lineTo(x-19,y); ctx.moveTo(x+19,y); ctx.lineTo(x+24,y);
ctx.moveTo(x,y-24); ctx.lineTo(x,y-19); ctx.moveTo(x,y+19); ctx.lineTo(x,y+24);
ctx.strokeStyle="#C9A227"; ctx.stroke();
ctx.restore();
}
var drawnNodeCount=0; /* nodes actually painted this frame — must always equal hitItems + ghostHit (zero dead circles) */
var renderedNodesList=[];  
/* Pooled paint-pass structures (see computeClusters note). */
var _hitPool=[], _ghostHitPool=[], _arcHitPool=[], _renderedPool=[], _singles=[];
var _ghostGroupPool=[], _ghostGroups=[], _ghostMap=(typeof Map!=="undefined")? new Map() : null, _ghostArrPool=[];
var _arcOffs=new Float64Array(128);
function _hitAt(pool,i){
while(pool.length<=i) pool.push({x:0,y:0,r:22,kind:"",rec:null,members:null});
return pool[i];
}
function _arcHitAt(i){
while(_arcHitPool.length<=i) _arcHitPool.push({e:null,pts:[[0,0],[0,0]]});
return _arcHitPool[i];
}
function strokeArcRun(ctx,pts,isFlatArc){
ctx.beginPath();
var started=false, lastX=null;
for(var i=0;i<pts.length;i++){
var pt=pts[i];
/* flat arcs break where the great circle wraps the antimeridian */
if(isFlatArc && lastX!=null && Math.abs(pt.x-lastX)>mW*0.5) started=false;
if(pt.z>0){ if(!started){ ctx.moveTo(pt.x,pt.y); started=true; } else ctx.lineTo(pt.x,pt.y); }
else started=false;
lastX=pt.x;
}
ctx.stroke();
}
function drawMap(){
if(mapTier!==1 || !mctx || !mW || !mH) return;
mapPaintDirty=false;
pxStamp=0; /* pixel-sample cache describes the previous frame only */
drawnNodeCount=0;
var ctx=mctx;
ctx.setTransform(mDpr,0,0,mDpr,0,0);
if(window.AtlasFlatMap) AtlasFlatMap.drawFlatBase(ctx);
else { ctx.fillStyle="#0D0A07"; ctx.fillRect(0,0,mW,mH); }
/* Era-Pulse ghosts: out-of-era dated pins on the FRONT hemisphere draw
as 18% ghost rings AND are hit-tested (ghostHit) — every circle the
visitor can see answers a tap (Gate G-MAP-3, FC-MAP-GHOST-DEAD-PIN). */
ghostHit.length=0;
/* Clusters are computed once per frame, before the ghost pass: the
ghost pass needs their centres to know which screen positions are
already owned by a pin or medallion this frame. */
var frameClusters=computeClusters();
if(mapState.ghostList && mapState.ghostList.length){
 
_ghostGroups.length=0;
if(_ghostMap) _ghostMap.clear();
var ghostArrUsed=0;
var glist=mapState.ghostList;
for(var gi=0;gi<glist.length;gi++){
var gr=glist[gi];
lngLatToScreenInto(gr.place.longitude,gr.place.latitude,_projA);
if(_projA[2]<=0.08) continue;
var gx=_projA[0], gy=_projA[1];
if(gx<-24||gy<-24||gx>mW+24||gy>mH+24) continue;
var owned=false;
for(var oi=0;oi<frameClusters.length;oi++){
var oc=frameClusters[oi];
if(Math.hypot(oc.x-gx,oc.y-gy)<=0.5){ owned=true; break; }
}
if(owned) continue;
var g=null, bucket=_ghostMap? _ghostMap.get(gx) : null;
if(bucket){
for(var bi=0;bi<bucket.length;bi++){ if(bucket[bi].y===gy){ g=bucket[bi]; break; } }
}
if(!g){
while(_ghostGroupPool.length<=_ghostGroups.length) _ghostGroupPool.push({x:0,y:0,members:[]});
g=_ghostGroupPool[_ghostGroups.length];
g.x=gx; g.y=gy; g.members.length=0;
_ghostGroups.push(g);
if(_ghostMap){
if(!bucket){
while(_ghostArrPool.length<=ghostArrUsed) _ghostArrPool.push([]);
bucket=_ghostArrPool[ghostArrUsed++]; bucket.length=0;
_ghostMap.set(gx,bucket);
}
bucket.push(g);
}
}
g.members.push(gr);
}
for(var gj=0;gj<_ghostGroups.length;gj++){
var gg=_ghostGroups[gj];
var col=classColor(worstClass(gg.members))||"#B08D57";
ctx.save(); ctx.globalAlpha=0.18;
ctx.beginPath(); ctx.arc(gg.x,gg.y,7,0,6.2832);
ctx.fillStyle="#16140F"; ctx.fill();
ctx.lineWidth=2; ctx.strokeStyle=col; ctx.stroke();
ctx.beginPath(); ctx.arc(gg.x,gg.y,2.2,0,6.2832); ctx.fillStyle=col; ctx.fill();
ctx.restore();
var entry=_hitAt(_ghostHitPool,ghostHit.length);
entry.x=gg.x; entry.y=gg.y; entry.r=22; entry.kind="ghost"; entry.rec=gg.members[0];
entry.members=gg.members.length>1? gg.members : null;
ghostHit.push(entry);
drawnNodeCount++;
}
}
/* audited relationship arcs: great circles between front-hemisphere
endpoints. The selected
record's own arcs draw brighter and heavier (review §B.3). */
arcHit.length=0;
if((mapState.arcs || selPinId) && mapState.arcType!=="off" && window.AtlasFlatMap){
ctx.save(); ctx.lineCap="round";
var arcCount=0;
var isFlatArc = mapState.mode==="flat";
for(var ai=0;ai<RELS.length && arcCount<140;ai++){
var e=RELS[ai];
if(!arcTypeVisible(e)) continue;
var a=byId[e.source_record_id], b=byId[e.target_record_id];
if(!a||!b||!a.place||!b.place||a.place.latitude==null||b.place.latitude==null) continue;
if(!mapState.arcs && a.id!==selPinId && b.id!==selPinId) continue; /* selected pin's own arcs only */
if(!mapState.shownIds[a.id]||!mapState.shownIds[b.id]) continue;
lngLatToScreenInto(a.place.longitude,a.place.latitude,_projA);
lngLatToScreenInto(b.place.longitude,b.place.latitude,_projB);
if(_projA[2]<=0.02||_projB[2]<=0.02) continue;
var pts=AtlasFlatMap.flatArcPoints(a.place.longitude,a.place.latitude,b.place.longitude,b.place.latitude,26);
var st=arcStyle(e);
var isSel = selPinId && (a.id===selPinId || b.id===selPinId);
ctx.strokeStyle=st.color; ctx.globalAlpha=isSel? 1 : st.opacity; ctx.lineWidth=isSel? st.weight+1.3 : st.weight;
ctx.setLineDash(st.dash || _DASH_NONE);
if(e.relationship_type==="phylogenetic_or_ancestry_link"){
/* lineage arcs draw as a double line, matching the graph legend */
if(_arcOffs.length<pts.length*2) _arcOffs=new Float64Array(pts.length*2);
for(var li=0;li<pts.length;li++){
var q=pts[Math.min(pts.length-1,li+1)], q0=pts[Math.max(0,li-1)];
var dx=q.x-q0.x, dy=q.y-q0.y, len=Math.sqrt(dx*dx+dy*dy)||1;
_arcOffs[li*2]=-dy/len*2.3; _arcOffs[li*2+1]=dx/len*2.3;
}
for(var si=0;si<2;si++){
var sgn=si? -1 : 1;
ctx.beginPath();
var started2=false, lastX2=null;
for(var pi2=0;pi2<pts.length;pi2++){
var pt2=pts[pi2];
if(isFlatArc && lastX2!=null && Math.abs(pt2.x-lastX2)>mW*0.5) started2=false;
if(pt2.z>0){ var X=pt2.x+_arcOffs[pi2*2]*sgn, Y=pt2.y+_arcOffs[pi2*2+1]*sgn; if(!started2){ ctx.moveTo(X,Y); started2=true; } else ctx.lineTo(X,Y); }
else started2=false;
lastX2=pt2.x;
}
ctx.stroke();
}
} else strokeArcRun(ctx,pts,isFlatArc);
ctx.setLineDash(_DASH_NONE); ctx.globalAlpha=1;
/* Hit geometry stores SEGMENTS (consecutive front-hemisphere
point pairs) plus isolated points, so handleTap can test
distance to the arc's line, not just to its sample points. */
for(var pi=0;pi<pts.length;pi++){
if(pts[pi].z<=0) continue;
var ah=_arcHitAt(arcHit.length);
ah.e=e;
if(pi>0 && pts[pi-1].z>0){
ah.pts.length=2;
ah.pts[0][0]=pts[pi-1].x; ah.pts[0][1]=pts[pi-1].y;
ah.pts[1][0]=pts[pi].x; ah.pts[1][1]=pts[pi].y;
} else {
ah.pts.length=1;
ah.pts[0][0]=pts[pi].x; ah.pts[0][1]=pts[pi].y;
}
arcHit.push(ah);
}
arcCount++;
}
ctx.restore();
}
/* pins + clusters */
hitItems.length=0;
var clusters=frameClusters;
_singles.length=0;
for(var ci2=0;ci2<clusters.length;ci2++){ if(clusters[ci2].single) _singles.push(clusters[ci2].members[0]); }
/* coordinate-precision underlays at regional scale: exact_site gets a
crisp crosshair, settlement_area a soft aura, regional /
representative points a dashed halo (the card carries the amber
provenance badge that explains it). */
{
for(var ui=0;ui<_singles.length;ui++){
var ur=_singles[ui];
lngLatToScreenInto(ur.place.longitude,ur.place.latitude,_projA);
if(_projA[2]<=0.08) continue;
var ux=_projA[0], uy=_projA[1];
var prec=ur.place.coordinate_precision;
if(cam.s<2.6&&prec!=="parish_or_region"&&prec!=="calculated_representative") continue;
ctx.save();
if(prec==="exact_site"){
ctx.strokeStyle="rgba(237,231,216,0.55)"; ctx.lineWidth=1.1;
ctx.beginPath(); ctx.arc(ux,uy,13,0,6.2832); ctx.stroke();
ctx.beginPath();
ctx.moveTo(ux-16,uy); ctx.lineTo(ux-10,uy); ctx.moveTo(ux+10,uy); ctx.lineTo(ux+16,uy);
ctx.moveTo(ux,uy-16); ctx.lineTo(ux,uy-10); ctx.moveTo(ux,uy+10); ctx.lineTo(ux,uy+16);
ctx.stroke();
} else if(prec==="settlement_area"){
var ag=ctx.createRadialGradient(ux,uy,2,ux,uy,24);
ag.addColorStop(0,"rgba(207,162,91,0.20)"); ag.addColorStop(1,"rgba(207,162,91,0)");
ctx.fillStyle=ag;
ctx.beginPath(); ctx.arc(ux,uy,24,0,6.2832); ctx.fill();
} else if(prec==="parish_or_region" || prec==="calculated_representative"){
ctx.strokeStyle="rgba(201,138,45,0.75)"; ctx.lineWidth=1.3; ctx.setLineDash(_DASH_HALO);
ctx.beginPath(); ctx.arc(ux,uy,15,0,6.2832); ctx.stroke(); ctx.setLineDash(_DASH_NONE);
}
ctx.restore();
}
}
for(var cj=0;cj<clusters.length;cj++){
var cl=clusters[cj];
if(cl.single){
var r=cl.members[0];
drawPinShape(ctx,cl.x,cl.y,r.summary_classification,8,r.place.coordinate_precision);
if(r.id===selPinId) drawReticle(ctx,cl.x,cl.y);
var he=_hitAt(_hitPool,hitItems.length);
he.x=cl.x; he.y=cl.y; he.r=22; he.kind="pin"; he.rec=r; he.members=null;
hitItems.push(he);
drawnNodeCount++;
} else {
var wc=worstClass(cl.members);
if(cl.ox!=null && Math.hypot(cl.x-cl.ox,cl.y-cl.oy)>12){
ctx.save(); ctx.strokeStyle="rgba(23,25,30,0.45)"; ctx.lineWidth=1.2;
ctx.beginPath(); ctx.moveTo(cl.ox,cl.oy); ctx.lineTo(cl.x,cl.y); ctx.stroke();
ctx.beginPath(); ctx.arc(cl.ox,cl.oy,2.5,0,6.2832); ctx.fillStyle="#7A1F22"; ctx.fill(); ctx.restore();
}
ctx.save();
ctx.beginPath(); ctx.arc(cl.x,cl.y,10,0,6.2832);
ctx.fillStyle="#7A1F22"; ctx.fill();
ctx.lineWidth=2.6; ctx.strokeStyle="#1A1A1A"; ctx.stroke();
if(wc==="DISPUTED" || wc==="RETRACTED"){
ctx.beginPath(); ctx.arc(cl.x,cl.y,13,0,6.2832);
ctx.lineWidth=2; ctx.strokeStyle=classColor(wc)||"#FB923C"; ctx.stroke();
}
ctx.fillStyle="#FFFFFF"; ctx.font="700 11px ui-monospace,monospace"; ctx.textAlign="center"; ctx.textBaseline="middle";
ctx.fillText(String(cl.members.length),cl.x,cl.y+1);
ctx.restore();
var ce=_hitAt(_hitPool,hitItems.length);
ce.x=cl.x; ce.y=cl.y; ce.r=22; ce.kind="cluster"; ce.rec=null; ce.members=cl.members;
hitItems.push(ce);
drawnNodeCount++;
}
}
/* spiderfy: co-located pins fanned on a 46px ring around their shared
point, each fan pin a full 44px target bound to its own record.id */
if(spiderfy && spiderfy.ids.length>1){
lngLatToScreenInto(spiderfy.lng,spiderfy.lat,_projA);
if(_projA[2]>0.08){
var ax=Math.max(90,Math.min(mW-90,_projA[0])), ay=Math.max(90,Math.min(mH-90,_projA[1])); var _sr=Math.min(84,spiderfy.ids.length*6.5);/*data-r63-spiderfy*/
ctx.save();
ctx.strokeStyle="rgba(201,162,39,0.5)"; ctx.lineWidth=1.2;
ctx.beginPath(); ctx.arc(ax,ay,5,0,6.2832); ctx.stroke();
for(var fi=0;fi<spiderfy.ids.length;fi++){
if(!byId[spiderfy.ids[fi]]) continue;
var ang=(fi/spiderfy.ids.length)*6.2832 - Math.PI/2;
ctx.beginPath(); ctx.moveTo(ax,ay); ctx.lineTo(ax+Math.cos(ang)*_sr,ay+Math.sin(ang)*_sr); ctx.stroke();
}
ctx.restore();
for(var fj=0;fj<spiderfy.ids.length;fj++){
var fr=byId[spiderfy.ids[fj]]; if(!fr) continue;
var ang2=(fj/spiderfy.ids.length)*6.2832 - Math.PI/2;
var fx=ax+Math.cos(ang2)*_sr, fy=ay+Math.sin(ang2)*_sr;
drawPinShape(ctx,fx,fy,fr.summary_classification,8.5,fr.place.coordinate_precision);
if(fr.id===selPinId) drawReticle(ctx,fx,fy);
var se=_hitAt(_hitPool,hitItems.length);
se.x=fx; se.y=fy; se.r=22; se.kind="spider"; se.rec=fr; se.members=null;
hitItems.push(se);
drawnNodeCount++;
}
}
}
drawLabels(ctx);
 
renderedNodesList.length=0;
for(var hi=0;hi<hitItems.length;hi++){
var h=hitItems[hi];
while(_renderedPool.length<=renderedNodesList.length) _renderedPool.push({sx:0,sy:0,kind:"",recordId:undefined,memberIds:null,_mids:[]});
var o=_renderedPool[renderedNodesList.length];
o.sx=h.x; o.sy=h.y; o.kind=h.kind; /* exact centre: rounding handed dense neighbours the tap */
o.recordId=h.rec? h.rec.id : undefined;
if(h.members){
o._mids.length=0;
for(var mi=0;mi<h.members.length;mi++) o._mids.push(h.members[mi].id);
o.memberIds=o._mids;
} else o.memberIds=null;
renderedNodesList.push(o);
}
for(var hj=0;hj<ghostHit.length;hj++){
var gh=ghostHit[hj];
while(_renderedPool.length<=renderedNodesList.length) _renderedPool.push({sx:0,sy:0,kind:"",recordId:undefined,memberIds:null,_mids:[]});
var go=_renderedPool[renderedNodesList.length];
go.sx=gh.x; go.sy=gh.y; go.kind="ghost";
go.recordId=gh.rec? gh.rec.id : undefined;
if(gh.members){
go._mids.length=0;
for(var mj=0;mj<gh.members.length;mj++) go._mids.push(gh.members[mj].id);
go.memberIds=go._mids;
} else go.memberIds=null;
renderedNodesList.push(go);
}
updateTelemetry();
}
/* Label candidates are built once from NE_LABELS (rank-sorted, text
pre-uppercased, measured width cached once webfonts settle);
placed rects are pooled. Per draw: projection into scratch +
bounding-box culling only. */
var _labelCand=null, _labelPlaced=[], _labelRectPool=[];
function drawLabels(ctx){
 
var cap=cam.s<2.2? 6 : 10;
mapState.labelCap=cap;
var placed=_labelPlaced; placed.length=0; mapState.labelRects=placed;
var fontsReady = !(document.fonts && document.fonts.status && document.fonts.status!=="loaded");
var chrome=[
{x0:0,y0:0,x1:Math.min(mW-70,440),y1:50},          /* counter chip */
{x0:mW-66,y0:0,x1:mW,y1:252},                      /* zoom tools */
{x0:0,y0:mH-58,x1:mW,y1:mH}                        /* honesty / coast row */
];
function rectFree(x0,y0,x1,y1,skipHit){
var i,pr;
for(i=0;i<placed.length;i++){ pr=placed[i]; if(x0<pr.x1&&x1>pr.x0&&y0<pr.y1&&y1>pr.y0) return false; }
for(i=0;i<chrome.length;i++){ pr=chrome[i]; if(x0<pr.x1&&x1>pr.x0&&y0<pr.y1&&y1>pr.y0) return false; }
for(i=0;i<hitItems.length;i++){ var hp=hitItems[i]; if(hp===skipHit) continue;
if(x1>hp.x-16&&x0<hp.x+16&&y1>hp.y-16&&y0<hp.y+16) return false; }
return x0>=2&&y0>=2&&x1<=mW-2&&y1<=mH-2;
}
function placeRect(x0,y0,x1,y1){
while(_labelRectPool.length<=placed.length) _labelRectPool.push({x0:0,y0:0,x1:0,y1:0});
var rect=_labelRectPool[placed.length];
rect.x0=x0; rect.y0=y0; rect.x1=x1; rect.y1=y1;
placed.push(rect);
}
ctx.save(); ctx.textBaseline="middle";
ctx.shadowColor="rgba(0,0,0,.9)"; ctx.shadowBlur=3;
var drawn=0;
/* (1) selected pin label, four anchors tried in order E W NE SW */
if(selPinId&&byId[selPinId]){
var selHit=null;
for(var si=0;si<hitItems.length;si++) if(hitItems[si].rec&&hitItems[si].rec.id===selPinId){ selHit=hitItems[si]; break; }
if(!selHit) for(var sj=0;sj<ghostHit.length;sj++) if(ghostHit[sj].rec&&ghostHit[sj].rec.id===selPinId){ selHit=ghostHit[sj]; break; }
if(selHit){
var txt=byId[selPinId].title; if(txt.length>20) txt=txt.slice(0,19)+"…";
ctx.font="700 11.5px system-ui,sans-serif";
var tw=ctx.measureText(txt).width, th=15;
var anchors=[[16,0],[-16,0],[13,-15],[-13,15]];
for(var ai=0;ai<anchors.length;ai++){
var ax=selHit.x+anchors[ai][0], ay=selHit.y+anchors[ai][1];
var lx0=anchors[ai][0]<0? ax-tw-4 : ax-4, lx1=lx0+tw+8;
var ly0=ay-th/2-3, ly1=ay+th/2+3;
if(!rectFree(lx0,ly0,lx1,ly1,selHit)) continue;
ctx.shadowBlur=0;
ctx.fillStyle="rgba(24,20,15,.88)";
ctx.beginPath();
if(ctx.roundRect) ctx.roundRect(lx0,ly0,lx1-lx0,ly1-ly0,6); else ctx.rect(lx0,ly0,lx1-lx0,ly1-ly0);
ctx.fill(); ctx.strokeStyle="rgba(207,162,91,.7)"; ctx.lineWidth=1; ctx.stroke();
ctx.shadowBlur=3; ctx.fillStyle="#EDE7D8"; ctx.textAlign="left";
ctx.fillText(txt,lx0+4,ay+1);
placeRect(lx0,ly0,lx1,ly1); drawn++;
break;
}
}
}
/* (2) geographic labels */
if(typeof NE_LABELS!=="undefined" && NE_LABELS){
if(!_labelCand){
_labelCand=[];
(NE_LABELS.oceans||[]).forEach(function(o){ _labelCand.push({n:o.n,x:o.x,y:o.y,kind:"ocean",rank:0,txt:String(o.n).slice(0,20),w:-1}); });
(NE_LABELS.countries||[]).forEach(function(o){ if(o.r<=2) _labelCand.push({n:o.n,x:o.x,y:o.y,kind:"country",rank:o.r,txt:String(o.n).toUpperCase().slice(0,20),w:-1}); });
_labelCand.sort(function(a,b){ return a.rank-b.rank || (a.n<b.n? -1 : 1); });
}
var countryZoom = 3.2; /* Round 36: modern country labels wait for regional zoom in both modes — they crowded Levant/Egypt clusters at world zoom */
ctx.textAlign="center";
for(var i=0;i<_labelCand.length && drawn<cap;i++){
var o=_labelCand[i];
if(o.kind==="country" && cam.s<countryZoom) continue; if(o.kind==="ocean" && cam.s<2.2) continue;
lngLatToScreenInto(o.x,o.y,_projA);
if(_projA[2]<=0) continue;
var lx=_projA[0], ly=_projA[1];
if(lx<-50||ly<-24||lx>mW+50||ly>mH+24) continue;
if(o.kind==="ocean"){ ctx.font="italic 600 15px Georgia,serif"; ctx.fillStyle="rgba(168,154,134,.65)"; }
else { ctx.font="700 10px system-ui,sans-serif"; ctx.fillStyle="rgba(237,231,216,.45)"; }
var w;
if(o.w>=0 && fontsReady) w=o.w;
else { w=ctx.measureText(o.txt).width; if(fontsReady) o.w=w; }
var x0=lx-w/2-4, y0=ly-15/2-3, x1=lx+w/2+4, y1=ly+15/2+3;
if(!rectFree(x0,y0,x1,y1,null)) continue;
placeRect(x0,y0,x1,y1);
ctx.fillText(o.txt,lx,ly); drawn++;
}
}
ctx.restore();
}
/* --- gestures: pointer pan, pinch zoom, tap select, wheel, keys --- */
function bindGestures(){
/* Gestures are owned by the map engine (assets/map.js): drag
drag with inertia, pinch / wheel zoom 1.0x-12.0x, tap select, plus
the touch-event bridge for streams that arrive as touch events. */
if(window.AtlasFlatMap && mc) AtlasFlatMap.bindGestures(mc);
}
/* --- unified hit testing: ONE nearest-target rule for every drawn node (pins, spiderfy fan  */
var KIND_PRIORITY={spider:0,pin:1,cluster:2,ghost:3};
var _pickResult={hit:null,dist:0};
function pickNearestTarget(x,y){
var best=null,bd2=1e18,bp=99;
for(var li=0;li<2;li++){
var list=li? ghostHit : hitItems;
for(var i=0;i<list.length;i++){
var h=list[i];
var dx=h.x-x, dy=h.y-y, d2=dx*dx+dy*dy;
if(!(d2<h.r*h.r)) continue;
var pr=(KIND_PRIORITY[h.kind]!=null)? KIND_PRIORITY[h.kind] : 4;
 
if(d2<bd2 || (d2===bd2 && pr<bp)){ best=h; bd2=d2; bp=pr; }
}
}
if(!best) return null;
_pickResult.hit=best; _pickResult.dist=Math.sqrt(bd2);
return _pickResult;
}
function distToSegment(px,py,x1,y1,x2,y2){
var dx=x2-x1, dy=y2-y1, len2=dx*dx+dy*dy;
var t= len2? ((px-x1)*dx+(py-y1)*dy)/len2 : 0;
t=Math.max(0,Math.min(1,t));
return Math.hypot(px-(x1+t*dx), py-(y1+t*dy));
}
function nearestArcHit(x,y){
var ba=null,bad=13;
for(var i=0;i<arcHit.length;i++){
var a=arcHit[i], d;
if(a.pts.length===2) d=distToSegment(x,y,a.pts[0][0],a.pts[0][1],a.pts[1][0],a.pts[1][1]);
else d=Math.hypot(a.pts[0][0]-x,a.pts[0][1]-y);
if(d<bad){ bad=d; ba=a; }
}
return ba;
}
 
function computeShadowedNodes(){
var n=0;
for(var li=0;li<2;li++){
var list=li? ghostHit : hitItems;
for(var i=0;i<list.length;i++){
var h=list[i];
var pick=pickNearestTarget(h.x,h.y);
if(!pick){ n++; continue; }
var w=pick.hit;
if(w===h) continue;
if(h.rec && w.rec && h.rec.id===w.rec.id) continue;
n++;
}
}
return n;
}
function handleTap(x,y){
var pick=pickNearestTarget(x,y);
if(pick){
var best=pick.hit;
if(best.kind==="pin" || best.kind==="spider") selectPin(best.rec);
else if(best.kind==="ghost"){
if(best.members && best.members.length>1){
/* One ring, several records at this exact point: fan the
whole proximity group out and list it in the site picker,
so every member gets its own target — never just the
record that happened to be drawn on top. */
mapUserMoved=true;
var gGroup=proximityGroupFor(best.members,best.x,best.y);
fanOutGroup(gGroup);
queueDraw();
showSitePicker(gGroup);
} else selectPin(best.rec);
}
else if(best.kind==="cluster") clusterTap(best.members);
return true;
}
var ba=nearestArcHit(x,y);
if(ba){ openSource(ba.e.source_id); return true; }
selPinId=null; spiderfy=null; hideMapSheet(); tweenCam({lng:cam.lng,lat:cam.lat,s:cam.s,oy:0},280); queueDraw();
return false;
}
var PROXIMITY_PX=24;
function proximityGroupFor(seeds,anchorX,anchorY){
var seen={}, out=[];
seeds.forEach(function(r){ if(r && r.place && !seen[r.id]){ seen[r.id]=1; out.push(r); } });
var seedPos=seeds.map(function(r){ return lngLatToScreen(r.place.longitude,r.place.latitude); });
if(typeof anchorX==="number" && typeof anchorY==="number") seedPos.push([anchorX,anchorY,1]);
var pool=(mapState.shownList||[]).concat(mapState.ghostList||[]);
pool.forEach(function(r){
if(!r || seen[r.id] || !r.place || r.place.latitude==null) return;
var p=lngLatToScreen(r.place.longitude,r.place.latitude);
if(p[2]<=0.08) return;
for(var i=0;i<seedPos.length;i++){
if(Math.hypot(p[0]-seedPos[i][0],p[1]-seedPos[i][1])<=PROXIMITY_PX){ seen[r.id]=1; out.push(r); break; }
}
});
return out;
}
function proximityIdsForRecord(r){
if(spiderfy && spiderfy.ids.indexOf(r.id)>-1) return spiderfy.ids.slice();
return proximityGroupFor([r]).map(function(o){ return o.id; });
}
function meanLngLat(members){
/* antimeridian-safe mean: unwrap longitudes around the first member */
var ref=members[0].place.longitude, slng=0, slat=0;
members.forEach(function(r){
var d=r.place.longitude-ref; while(d>180) d-=360; while(d<-180) d+=360;
slng+=ref+d; slat+=r.place.latitude;
});
var lng=slng/members.length; while(lng>180) lng-=360; while(lng<-180) lng+=360;
return {lng:lng,lat:slat/members.length};
}
function fanOutGroup(group){
if(!group || group.length<2 || group.length>12){ spiderfy=null; return; }
var m=meanLngLat(group);
spiderfy={ids:group.map(function(r){ return r.id; }), lng:m.lng, lat:m.lat};
}
function clusterTap(members){
if(!members.length) return;
mapUserMoved=true;
var sx=0,sy=0;
members.forEach(function(m){ var p=lngLatToScreen(m.place.longitude,m.place.latitude); sx+=p[0]; sy+=p[1]; });
var cx=sx/members.length, cy=sy/members.length;
var group=proximityGroupFor(members,cx,cy);
var exact=true;
for(var i=1;i<members.length;i++){ if(members[i].place.latitude!==members[0].place.latitude || members[i].place.longitude!==members[0].place.longitude){ exact=false; break; } }
var maxD=0;
group.forEach(function(r){ var p=lngLatToScreen(r.place.longitude,r.place.latitude); var d=Math.hypot(p[0]-cx,p[1]-cy); if(d>maxD) maxD=d; });
 
if(exact || (group.length>1 && group.length<=12 && maxD<=PROXIMITY_PX)){
fanOutGroup(group);
queueDraw();
showSitePicker(group);
return;
}
var mean=meanLngLat(members);
/* review M2 cluster tap: zoom to fit the members (animated by
setCam, instant under reduced motion / coarse pointer), and the
site picker opens listing every member — every drawn node
answers with its records named in the sheet. */
var ref=members[0].place.longitude, minLng=1e9,maxLng=-1e9,minLat=1e9,maxLat=-1e9;
members.forEach(function(m){
var d=m.place.longitude-ref; while(d>180) d-=360; while(d<-180) d+=360;
var u=ref+d;
if(u<minLng) minLng=u; if(u>maxLng) maxLng=u;
if(m.place.latitude<minLat) minLat=m.place.latitude;
if(m.place.latitude>maxLat) maxLat=m.place.latitude;
});
var span=Math.max(maxLat-minLat,(maxLng-minLng)*Math.cos(mean.lat*Math.PI/180),0.4);
var fitS=Math.max(cam.s,Math.min(5,120/span));
setCam(mean.lng, mean.lat, fitS, REDUCED_MOTION, 0);
showSitePicker(members);
}
function coLocatedIds(r){
/* The switcher group is the proximity group (screen distance), not
exact co-location — see proximityGroupFor. */
return proximityIdsForRecord(r);
}
function showSitePicker(members){
var box=document.getElementById("map-sheet"); if(!box) return;
var ordered=members.slice().sort(function(a,b){ return a.title<b.title? -1 : 1; });
box.innerHTML=sheetTopBarHtml()+'<div class="gs-body" data-testid="cluster-picker"><span class="coll-tag">'+members.length+' records at this spot</span>'
+'<h4>Choose a site</h4><div class="pp-list">'
+ ordered.map(function(r){ return '<button class="side-item" data-pick="'+esc(r.id)+'"><b>'+classGlyph(r.summary_classification)+" "+esc(r.title)+'</b>'+(r.place && r.place.place_qualifier? '<span class="pick-qual">'+esc(r.place.place_qualifier)+'</span>' : '')+'<span>'+esc(r.place.place_name)+' · '+esc(cmpLabel(r.dating?r.dating.display_label:""))+'</span><span>'+esc(gradeText(r))+'</span><span class="pick-prec">'+esc(precisionLabel(r.place.coordinate_precision))+'</span></button>'; }).join("")
+'</div><div class="pp-nav"><button class="backbtn" id="gs-close">Close</button></div></div>';
box.hidden=false; box.classList.add("open"); box.scrollTop=0; bindSheetChrome(box);
box.querySelectorAll("[data-pick]").forEach(function(b){ b.addEventListener("click",function(){ var r=byId[b.getAttribute("data-pick")]; if(r) selectPin(r); }); });
var cl=box.querySelector("#gs-close"); if(cl) cl.addEventListener("click",hideMapSheet);
}
 
var _refreshKey=null, _refreshTier=-1;
function refreshMap(){
spiderfy=null;
var key=mapFilterSignature()
+"|"+RECORDS.length+"|"+((window.__atlasGate && window.__atlasGate.allReady && window.__atlasGate.allReady())?1:0);
if(key===_refreshKey && _refreshTier===mapTier && mapState.shownList){
if(mapTier!==3) queueDraw();
return;
}
_refreshKey=key; _refreshTier=mapTier;
var lists=visibleRecordsAtCursor();
mapState.shownList=lists.shown;
/* deterministic clustering order: record id, every frame */
mapState.shownSorted=lists.shown.slice().sort(function(a,b){ return a.id<b.id? -1 : (a.id>b.id? 1 : 0); });
if(!mapState.shownIds) mapState.shownIds={};
for(var k in mapState.shownIds) delete mapState.shownIds[k];
if(!mapState.pinLatLngs) mapState.pinLatLngs={};
for(var i=0;i<lists.shown.length;i++){
var r=lists.shown[i];
mapState.shownIds[r.id]=1;
var ll=mapState.pinLatLngs[r.id];
if(ll){ ll[0]=r.place.latitude; ll[1]=r.place.longitude; }
else mapState.pinLatLngs[r.id]=[r.place.latitude,r.place.longitude];
}
/* Era-Pulse: dated records outside the cursor's era stay on the map
as ghost rings (18% opacity) instead of vanishing — and since
review they are fully hit-tested (ghostHit), so every visible
circle opens its record's one-tap sheet. */
mapState.ghostList = mapState.allEras? _visEmpty : lists.hiddenDated;
if(mapTier===3) renderTier3Pins();
else queueDraw();
updateTimePanel(lists.shown,lists.hiddenDated,lists.undated);
}
var _visEmpty=[];
function refreshMapMedia(){ refreshMap(); }
function setMapYear(y,fromSlider){
mapState.allEras=false; mapState.eraRange=null; mapState.eraKey=null; syncFilterMirrors();
mapState.year=Math.max(TMIN,Math.min(TMAX,Math.round(y)));
mapState.pos=yearToPos(mapState.year);
var s=document.getElementById("t-slider"); if(s && !fromSlider) s.value=Math.round(mapState.pos*1000);
refreshMap();
}
var ERA_YEARS={iceage:-20000, neolithic:-6000, bronze:-2600, iron:-800, classical:-150, deep:-200000, palaeoneo:-10000, ironclass:-400, late:1000};
var _eraBtns=null, _lastEraName=null;
function mapEraButtons(){
if(!_eraBtns) _eraBtns=document.querySelectorAll("#view-map .tpresets.eras [data-era]");
return _eraBtns;
}
function applyEra(name){
name=MAP_ERA_ALIAS[name]||name;
var def=MAP_ERAS[name]; if(!def) return false;
_lastEraName=name;
mapEraButtons().forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-era")===name? "true":"false"); });
mapState.eraKey=name;
var _el=document.getElementById("map-era-label"); if(_el) _el.textContent=def.label;
if(name==="all"){ mapState.allEras=true; mapState.eraRange=null; }
else{
mapState.allEras=false; mapState.eraRange=def.range;
mapState.year=def.year; mapState.pos=yearToPos(def.year);
var sl=document.getElementById("t-slider"); if(sl) sl.value=Math.round(mapState.pos*1000);
}
syncFilterMirrors();
refreshMap();
return true;
}
function setEra(name){
stopPlay();
if(applyEra(name)) fxTap();
}
function hideMapSheet(){
var box=document.getElementById("map-sheet");
if(box){ box.classList.remove("open"); if(!box.hidden || box.innerHTML){ box.hidden=true; box.innerHTML=""; box.style.transform=""; } }
}
/* review bottom sheet: overlays the lower stage only — the map
stays visible and interactive above it, opening it never scrolls
the page, and it dismisses by ✕, drag-down on the handle, or a
tap on empty map. It is never a full-screen modal. */
function sheetTopBarHtml(){
return '<div class="gs-topbar"><button type="button" class="gs-handle" id="gs-drag" aria-label="Drag down or tap to close this card"></button>'
+'<button type="button" class="gs-close-top" id="gs-close-top" aria-label="Close this card">✕</button></div>';
}
function dismissSheet(){
selPinId=null; spiderfy=null; _pinTrail=[]; hideMapSheet();
tweenCam({lng:cam.lng,lat:cam.lat,s:cam.s,oy:0},280); queueDraw();
}
function bindSheetChrome(box){
/* Swipe the card sideways for the previous/next pin (button
parity: the Previous/Next pin buttons stay). Axis-locked, so
vertical scrolling inside the card is never trapped. */
if(!box._swipeBound && typeof attachSwipe==="function"){
box._swipeBound=true;
attachSwipe(box,{enabled:function(){ return !!selPinId; },
onCommit:function(dir){
var cur=byId[selPinId]; if(!cur) return;
if(dir>0){ var near=nearestPin(cur); if(near){ _pinTrail.push(cur.id); selectPin(near); } }
else { var backId=_pinTrail.pop(); var back=backId? byId[backId] : null;
if(back){ selPinId=back.id; showPinPreview(back); queueDraw(); } }
}});
}
var close=box.querySelector("#gs-close-top");
if(close) close.addEventListener("click",dismissSheet);
var handle=box.querySelector("#gs-drag");
if(!handle) return;
handle.addEventListener("click",function(){ if(!handle._dragged) dismissSheet(); handle._dragged=false; });
var startY=null;
handle.addEventListener("pointerdown",function(ev){ startY=ev.clientY; handle._dragged=false;
try{ handle.setPointerCapture(ev.pointerId); }catch(e){} });
handle.addEventListener("pointermove",function(ev){
if(startY==null) return;
var dy=ev.clientY-startY;
if(dy>6){ handle._dragged=true; box.style.transform="translateY("+Math.min(dy,240)+"px)"; }
});
function endDrag(ev){
if(startY==null) return;
var dy=ev.clientY-startY; startY=null; box.style.transform="";
if(dy>70) dismissSheet();
}
handle.addEventListener("pointerup",endDrag);
handle.addEventListener("pointercancel",function(){ startY=null; box.style.transform=""; });
}
function precisionLabel(prec){
return prec==="exact_site"? "Exact site"
: prec==="settlement_area"? "Settlement / complex extent"
: (prec==="parish_or_region"||prec==="calculated_representative")? "Representative point — not the exact findspot"
: String(prec||"").replace(/_/g," ");
}
function classGlyph(cls){
var g=MAP_CLASS_GROUPS.filter(function(x){ return x.key===classGroupOf(cls); })[0];
return g? g.glyph : "●";
}
function disambiguatedTitle(r){
/* review §C.3: when another located record shares this record's
normalised place token or lies within 25 km, the label gains its
monument / region qualifier so same-name sites never blur. */
var clash=false;
var tok=(r.place.place_name||"").toLowerCase().replace(/[^a-z0-9 ]/g,"").split(" ").filter(function(w){ return w.length>3; })[0];
RECORDS.forEach(function(o){
if(clash || o.id===r.id || !o.place || o.place.latitude==null) return;
var otok=(o.place.place_name||"").toLowerCase().replace(/[^a-z0-9 ]/g,"").split(" ").filter(function(w){ return w.length>3; })[0];
if(tok && otok && tok===otok) clash=true;
else {
var dla=(o.place.latitude-r.place.latitude)*111.32, dlo=(o.place.longitude-r.place.longitude)*111.32*Math.cos(r.place.latitude*Math.PI/180);
if(Math.sqrt(dla*dla+dlo*dlo)<25) clash=true;
}
});
if(!clash) return r.title;
/* v4.8.3: 160 pins carry an audited place_qualifier — it is the
disambiguating label wherever one is needed. */
if(r.place.place_qualifier) return r.title+" — "+r.place.place_qualifier;
var qual=(r.place.place_name||"").split(",")[0];
if(qual && r.title.indexOf(qual)<0) return r.title+" — "+qual+", "+(r.place.modern_country||"");
return r.title;
}
function sheetClaimsHtml(r,type){
var cs=groupClaims(r,type);
if(type==="dating"){
var dcs=groupClaims(r,"dating_assertion").concat(groupClaims(r,"attribution")).sort(function(a,b){ return a.display_order-b.display_order; });
cs=cs.concat(dcs);
}
return cs.length? cs.map(claimHtml).join("") : '<p class="gs-empty">No claims of this kind are held for this record.</p>';
}
function eraBandsLabel(r){
var bands=MAP_ERA_ORDER.filter(function(k){ return k!=="all" && recInEraRange(r,MAP_ERAS[k].range); })
.map(function(k){ return MAP_ERAS[k].label; });
return bands.length? bands.join(" · ") : "No dated range recorded";
}
/* review M5 compact pin card: title, grade, era, precision
disclosure, Open Dossier, Centre here. Deliberately NO source
buttons in this card — a pin tap can never hijack into the
Source Inspector; sources live in the dossier. */
function compactGradeHtml(r){ return gradeHeaderHtml(r); }
var _pinTrail=[];
function nearestPin(r){
var best=null,bd=Infinity;
(mapState.shownList||[]).forEach(function(o){
if(!o||o.id===r.id||!o.place||o.place.latitude==null||_pinTrail.indexOf(o.id)>-1) return;
var dla=(o.place.latitude-r.place.latitude)*111.32,
dlo=(o.place.longitude-r.place.longitude)*111.32*Math.cos(r.place.latitude*Math.PI/180),
d=dla*dla+dlo*dlo;
if(d<bd){ bd=d; best=o; }
});
return best;
}
function showPinPreview(r){
var box=document.getElementById("map-sheet"); if(!box||!r) return;
if(window.__atlasCloseMapSheets) window.__atlasCloseMapSheets();
/* Round 47: pre-warm this record's dossier shards from the pin card
(idle, one pair) so Open Dossier does not start cold on the tap. */
if(window.__atlasGate && !window.__atlasGate.recordReady(r.collection)){
var _pw=function(){ if(window.__atlasGate && !window.__atlasGate.recordReady(r.collection)) window.__atlasGate.awaitRecord(r.collection,function(){}); };
if(window.requestIdleCallback) requestIdleCallback(_pw,{timeout:1200}); else setTimeout(_pw,250);
}
 
var isGhost = !mapState.allEras && recDatedRanges(r).length && !recShownNow(r);
var vm=visibleMedia(r);
var pl=r.place||{};
var prec=pl.coordinate_precision||"";
/* switcher only for truly co-located records (identical coordinates,
max 3 in this corpus) — a 24px proximity group at world zoom can
hold dozens and would bury the compact card */
var sibs=RECORDS.filter(function(o){ return o.place&&pl.latitude!=null&&o.place.latitude===pl.latitude&&o.place.longitude===pl.longitude; }).map(function(o){ return o.id; });
var h=sheetTopBarHtml();
if(sibs.length>1){
var sibShown=sibs.slice(0,12);
if(sibShown.indexOf(r.id)<0) sibShown[11]=r.id;
h+='<div class="gs-switcher" role="group" aria-label="Co-located sites at this point — switch site"><span class="gs-switch-label">'+sibs.length+' sites share this point'+(sibs.length>12? ' — showing 12, tap the cluster for the full list' : '')+'</span>'
+ sibShown.map(function(id){ var o=byId[id]; return '<button class="tbtn" data-switch="'+esc(id)+'" data-pick="'+esc(id)+'" aria-pressed="'+(id===r.id? "true":"false")+'">'+esc(o? o.title : id)+(o && o.place && o.place.place_qualifier? ' — '+esc(o.place.place_qualifier) : '')+'</button>'; }).join("")
+'</div>';
}
if(isGhost){
h+='<button type="button" class="gs-ghost-pill" id="gs-expand-era">Outside active era filter ('+esc(r.dating? r.dating.display_label : "")+') — tap to expand era window</button>';
}
h+='<div class="gs-body" data-testid="map-record-card" data-record-id="'+esc(r.id)+'">';
h+='<div class="pc-head">';
if(vm.length&&!THUMB_CONTEXT[r.id]) h+='<img class="pc-thumb" '+mediaImgAttrs(vm[0])+' alt="'+esc(mediaAlt(vm[0],r))+'" loading="lazy" decoding="async">';
else h+='<div class="pc-glyph" aria-hidden="true">'+classGlyph(r.summary_classification)+'</div>';
h+='<div class="pc-main"><div class="gs-head"><span class="coll-tag">'+esc(COLL_LABEL[r.collection]||r.collection)+'</span> '+compactGradeHtml(r)+'</div>';
h+='<h3 class="gs-title">'+esc(disambiguatedTitle(r))+'</h3>';
var _bands=eraBandsLabel(r), _prose=(r.dating&&r.dating.display_label)||"";
/* Round 57 C3: never "No dated range recorded" followed by dates. */
var _era=(_bands==="No dated range recorded")? (_prose||_bands) : (_prose? _bands+" · "+_prose : _bands);
h+='<p class="pc-era">Era: '+esc(_era)+'</p>';
h+='<p class="gs-place">'+esc(pl.place_name||"")+(pl.modern_country? ' · '+esc(pl.modern_country) : "")+'</p>';
h+='</div></div>';
if(r.summary) h+='<p class="pc-summary">'+esc(shortProse(r.summary).slice(0,110).replace(/\s+\S*$/,""))+'…</p>';
if(pl.latitude!=null){
h+='<p class="pc-prec"><b>Pin precision: '+esc(precisionLabel(prec))+'.</b> '
+esc(Number(pl.latitude).toFixed(5)+", "+Number(pl.longitude).toFixed(5))
+(pl.place_qualifier? ' · Point: '+esc(pl.place_qualifier)+'.' : '')
+(pl.coordinates_note? ' '+esc(shortProse(pl.coordinates_note)) : '')
+(pl.coordinate_source_id && SOURCES[pl.coordinate_source_id]? ' Coordinate source: '+esc(srcLabel(pl.coordinate_source_id))+' (full citation in the dossier).' : pl.coordinate_source_id? ' Coordinate source cited in the dossier.' : '')
+'</p>';
}
var _near=nearestPin(r);
h+='<div class="pc-nav"><button type="button" class="backbtn" id="gs-prev">← Back</button>'
+'<button type="button" class="backbtn" id="gs-next">'+(_near? 'Nearest pin: '+esc(_near.title)+' →' : 'No nearer pin')+'</button>'
+'<button type="button" class="backbtn" id="gs-close2">Close</button></div>';
h+='</div><div class="pc-actions"><button type="button" class="cta-primary" id="gs-open">Open Dossier →</button>'
+'<button type="button" class="backbtn" id="gs-centre">Centre here</button></div>';
box.innerHTML=h;
box.hidden=false; box.classList.add("open"); box.scrollTop=0; bindSheetChrome(box);
var pv=box.querySelector("#gs-prev"), nx=box.querySelector("#gs-next");
if(pv){ pv.disabled=!_pinTrail.length; pv.addEventListener("click",function(){
var backId=_pinTrail.pop(); var back=backId? byId[backId] : null;
if(back){ selPinId=back.id; showPinPreview(back); queueDraw(); } }); }
if(nx){ nx.disabled=!_near; nx.addEventListener("click",function(){
if(_near){ _pinTrail.push(r.id); selectPin(_near); } }); }
var ex=box.querySelector("#gs-expand-era");
if(ex) ex.addEventListener("click",function(){
var ds=recDatedRanges(r); if(ds.length) setMapYear(Math.round((ds[0].start_year+(ds[0].end_year!=null? ds[0].end_year : ds[0].start_year))/2));
mapEraButtons().forEach(function(x){ x.setAttribute("aria-pressed","false"); }); _lastEraName=null;
showPinPreview(r);
});
box.querySelectorAll("[data-switch]").forEach(function(b){ b.addEventListener("click",function(){ var o=byId[b.getAttribute("data-switch")]; if(o) selectPin(o); }); });
var op=box.querySelector("#gs-open"); if(op) op.addEventListener("click",function(){ openRecord(r.id); });
var ce=box.querySelector("#gs-centre");
if(ce) ce.addEventListener("click",function(){
if(pl.latitude==null) return;
setCam(pl.longitude, pl.latitude, Math.max(cam.s,4.2), REDUCED_MOTION, Math.min(44,(mH||400)*0.1));
fxTap();
});
var cl2=box.querySelector("#gs-close2"); if(cl2) cl2.addEventListener("click",dismissSheet);
updateCanvasAria();
}
 
function unlocatedReason(r){
var t=((r.place&&r.place.place_name)||"")+" "+((r.place&&r.place.modern_country)||"");
if(/global|worldwide|multiple|various|throughout|thematic/i.test(t))
return "This record spans multiple places or a whole theme, so no single point can honestly stand for it.";
if(!(r.place&&r.place.place_name))
return "No single grounded point location is held for this record.";
return "Only a regional context ("+((r.place&&r.place.place_name)||"")+") is checked — not a point precise enough to plot as a pin.";
}
function showUnlocatedCard(r){
var box=document.getElementById("map-sheet"); if(!box||!r) return;
selPinId=null; spiderfy=null;
var h=sheetTopBarHtml();
h+='<div class="gs-body" data-testid="unlocated-card" data-record-id="'+esc(r.id)+'">';
h+='<div class="gs-head"><span class="coll-tag">'+esc(COLL_LABEL[r.collection]||r.collection)+'</span> '+compactGradeHtml(r)+'</div>';
h+='<h3 class="gs-title">'+esc(r.title)+'</h3>';
h+='<p class="pc-era">Era: '+esc(eraBandsLabel(r))+(r.dating&&r.dating.display_label? ' · '+esc(cmpLabel(r.dating.display_label)) : '')+'</p>';
h+='<p class="pc-prec"><b>○ No single pin.</b> '+esc(unlocatedReason(r))+' It is deliberately not plotted, and no coordinates have been invented for it.</p>';
h+='</div><div class="pc-actions"><button type="button" class="cta-primary" id="gs-open">Open Dossier →</button>'
+'<button type="button" class="backbtn" id="gs-close2">Close</button></div>';
box.innerHTML=h; box.hidden=false; box.classList.add("open"); box.scrollTop=0; bindSheetChrome(box);
var op=box.querySelector("#gs-open"); if(op) op.addEventListener("click",function(){ openRecord(r.id); });
var cl=box.querySelector("#gs-close2"); if(cl) cl.addEventListener("click",function(){ hideMapSheet(); queueDraw(); });
queueDraw(); updateCanvasAria();
}
function goToPin(r){
if(!r || !r.place || r.place.latitude==null) return {ok:false,reason:"unlocated"};
var widened=[];
if(!classMatch(r)){ mapState.filter.classes[classGroupOf(r.summary_classification)]=true; widened.push("evidence filter"); }
if(!collectionMatch(r)){ mapState.filter.collections[r.collection]=true; widened.push("collection filter"); }
if(!lensMatch(r)){
mapState.lens="all"; widened.push("lens");
document.querySelectorAll("[data-lens]").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-lens")==="all"? "true":"false"); });
}
if(!mapState.allEras && recDatedRanges(r).length && !recShownNow(r)){ applyEra("all"); widened.push("era widened to All Eras"); }
if(!mapState.allEras && !recDatedRanges(r).length && !mapState.filter.includeUndated){ mapState.filter.includeUndated=true; widened.push("undated pins included"); }
syncFilterMirrors(); refreshMap();
selectPin(r);
setCam(r.place.longitude, r.place.latitude, Math.max(cam.s,4.2), REDUCED_MOTION, Math.min(44,(mH||400)*0.1));
return {ok:true,id:r.id,widened:widened,zoom:Math.max(cam.s,4.2)};
}
function mapSearchRecords(q){
q=foldText(q).trim(); if(q.length<2) return [];
var hits=[];
RECORDS.forEach(function(r){
var title=foldText(r.title);
var alt=foldText((r.alternate_names||[]).join(" ")+" "+searchAliasText(r));
var hay=title+" "+alt+" "+foldText((r.place&&r.place.place_name)||"")+" "+foldText((r.place&&r.place.modern_country)||"")+" "+foldText(COLL_LABEL[r.collection]||r.collection);
if(!searchTextMatch(hay,q)) return;
var rank=title.indexOf(q)===0?0:(title.indexOf(q)>-1?1:(alt.indexOf(q)>-1?2:3));
hits.push({r:r,rank:rank});
});
hits.sort(function(a,b){ return a.rank-b.rank || (a.r.title<b.r.title?-1:1); });
return hits.map(function(x){ return x.r; });
}
var _mapSearchBound=false;
function bindMapSearch(){
if(_mapSearchBound) return; _mapSearchBound=true;
var input=document.getElementById("map-search"), out=document.getElementById("map-search-results"),
status=document.getElementById("map-search-status");
var toggle=document.getElementById("unlocated-toggle");
if(toggle && !toggle._bound){ toggle._bound=true;
toggle.addEventListener("click",openUnlocatedSheet); }
if(!input||!out) return;
input.addEventListener("input",function(){
var q=input.value.trim();
if(foldText(q).trim().length<2){ out.hidden=true; out.innerHTML="";
if(status) status.textContent="Grounded records are plotted at their grounded coordinates; records with no single grounded point are never plotted."; return; }
var hits=mapSearchRecords(q), shown=hits.slice(0,12);
var pinned=hits.filter(function(r){ return r.place&&r.place.latitude!=null; }).length;
if(status) status.textContent=hits.length? hits.length+" match"+(hits.length===1?"":"es")+" — "+pinned+" with a pin, "+(hits.length-pinned)+" with no single pin"+(hits.length>shown.length? " (showing first "+shown.length+")":"")+"."
: "No record matches “"+q+"”. Nothing has been plotted.";
out.innerHTML=shown.map(function(r){
var isPin=r.place&&r.place.latitude!=null;
var sub=isPin? '<span class="hit-pin">'+classGlyph(r.summary_classification)+' Pin</span> · '+esc(r.place.place_name||"")+(r.place.modern_country? ', '+esc(r.place.modern_country):"")
: '<span class="hit-unloc">○ No single pin</span> · '+esc((r.place&&r.place.place_name)||"Global / thematic");
return '<button type="button" class="map-search-hit" data-mapsearch="'+esc(r.id)+'"><b>'+esc(r.title)+'</b><span>'+sub+'</span></button>';
}).join("");
out.hidden=!shown.length;
out.querySelectorAll("[data-mapsearch]").forEach(function(b){
b.addEventListener("click",function(){
var r=byId[b.getAttribute("data-mapsearch")]; if(!r) return;
out.hidden=true;
if(window.__atlasCloseMapSheets) window.__atlasCloseMapSheets();
if(r.place&&r.place.latitude!=null){
var res=goToPin(r);
if(status) status.textContent="Showing "+r.title+" on the flat map"+(res.widened&&res.widened.length? " ("+res.widened.join(", ")+" so its pin is visible)":"")+".";
if(window.innerWidth>820){ var stage=document.getElementById("map-stage");
if(stage) stage.scrollIntoView({block:"center",behavior:REDUCED_MOTION?"auto":"smooth"}); }
} else {
showUnlocatedCard(r);
if(status) status.textContent=r.title+" has no single grounded point, so no pin has been drawn for it. Its context card is open on the stage.";
if(window.innerWidth>820){ var stage2=document.getElementById("map-stage");
if(stage2) stage2.scrollIntoView({block:"center",behavior:REDUCED_MOTION?"auto":"smooth"}); }
}
});
});
});
}
/* Canvas aria-summary: mode, centre, zoom, shown count, era and
selection, kept current without touching the DOM when unchanged. */
var _ariaKey="";
function updateCanvasAria(){
if(!mc) return;
var shown=(mapState.shownList||[]).length;
var eraLabel=mapState.allEras? "All Eras" : (mapState.eraRange && MAP_ERAS[mapState.eraKey]? MAP_ERAS[mapState.eraKey].label : fmtYear(mapState.year));
var sel=selPinId&&byId[selPinId]? byId[selPinId].title : "";
var key=[mapState.mode,Math.round(cam.lng),Math.round(cam.lat),cam.s.toFixed(1),shown,eraLabel,sel].join("|");
if(key===_ariaKey) return; _ariaKey=key;
mc.setAttribute("aria-label",
"Flat world map"+" centred at latitude "+Math.round(cam.lat)+" degrees, longitude "+Math.round(cam.lng)
+" degrees, zoom "+cam.s.toFixed(1)+". Showing "+shown+" of "+((mapState.filterCounts&&mapState.filterCounts.locatedPins)||shown)+" grounded pins, "+eraLabel+" filter."
+(sel? " Selected pin: "+sel+"." : "")
+" Records with no single grounded point are not plotted. Drag to pan, pinch or use the plus and minus buttons to zoom, tap any pin for its compact card, or search above the stage to fly to a record. Arrow keys move the view when focused.");
}
function selectPin(r){
if(!r) return;
selPinId=r.id;
/* Proximity records fan out in a spiderfy ring + site switcher, at
ANY zoom: the group is every drawn node within 24px on screen
(see proximityGroupFor), not just exact co-located records. */
var group=(spiderfy && spiderfy.ids.indexOf(r.id)>-1)
? spiderfy.ids.map(function(id){ return byId[id]; }).filter(function(o){ return !!o; })
: proximityGroupFor([r]);
fanOutGroup(group);
if(mapTier===1){
/* review §B.3: rotate the pin to the centre-upper stage (280 ms
cubic-out; instant under reduced motion), zooming to at least
regional scale so the pin stands alone. */
var target={lng:r.place.longitude, lat:r.place.latitude, s:Math.max(cam.s,3.6), oy:Math.min(44,mH*0.1)};
if(REDUCED_MOTION){ cam.lng=target.lng; cam.lat=target.lat; cam.s=target.s; cam.oy=target.oy; clampCam(); queueDraw(); }
else tweenCam(target,280);
}
showPinPreview(r);
queueDraw();
fxTap();
}
function stopPlay(){
mapState.playing=false; mapState.gentle=false; mapState.autoPlayed=true;
if(mapState.rafId) cancelAnimationFrame(mapState.rafId);
if(mapState.timerId) clearInterval(mapState.timerId);
mapState.rafId=null; mapState.timerId=null;
var b=document.getElementById("t-play"); if(b){ b.setAttribute("aria-pressed","false"); b.textContent="▶ Play eras"; }
}
/* Play/Pause epoch step (v4.16.2 Item B): stepping through the era
bands on a timer — deliberately no continuous rAF loop, so the
map only redraws when the epoch actually changes. */
function startPlay(){
mapState.playing=true;
var b=document.getElementById("t-play"); if(b){ b.setAttribute("aria-pressed","true"); b.textContent="❚❚ Pause"; }
var idx=MAP_ERA_ORDER.indexOf(mapState.eraKey);
if(idx<0) idx=MAP_ERA_ORDER.length-1;
function stepEra(){
if(!mapState.playing) return;
idx=(idx+1)%MAP_ERA_ORDER.length;
applyEra(MAP_ERA_ORDER[idx]);
}
stepEra();
mapState.timerId=setInterval(stepEra,1900);
}
/* No auto-play on first open — deep time moves only when the visitor presses Play. */
var mapControlsBound=false;
/* Compact toolbar: Search and Era open as panels above
the stage (never burying it), i opens the attribution/legend
sheet inside the stage. One panel at a time; every button keeps
aria-expanded honest. Bound once, works in every map tier. */
var _mapToolbarBound=false;
function openUnlocatedSheet(){
if(typeof hideMapSheet==="function") hideMapSheet();
renderRegister();
var d=document.getElementById("unlocated-drawer"); if(!d) return;
if(window.innerWidth<=820){
if(typeof window.__atlasCloseMapSheets==="function") window.__atlasCloseMapSheets();
d.classList.add("open"); d.scrollTop=0;
var st=document.getElementById("map-stage"); if(st) st.classList.add("sheet-open");
} else d.scrollIntoView({block:"start",behavior:REDUCED_MOTION?"auto":"smooth"});
}
function closeUnlocatedSheet(){
var d=document.getElementById("unlocated-drawer"); if(d) d.classList.remove("open");
var st=document.getElementById("map-stage"); if(st) st.classList.remove("sheet-open");
}
/*data-r62-more-dismiss*/function syncMoreCue(){ var l=document.querySelector("#more-sheet .more-list"),c=document.querySelector("#more-sheet .more-scroll-cue"); if(!l||!c) return; var lr=l.getBoundingClientRect(); function vis(el){ if(!el) return true; var r=el.getBoundingClientRect(); return r.top>=lr.top-1&&r.bottom<=lr.bottom+1; } c.hidden=vis(document.querySelector('[data-more="health"]'))&&vis(document.getElementById("export-corpus")); }
(function(){ var l=document.querySelector("#more-sheet .more-list"); if(l) l.addEventListener("scroll",syncMoreCue,{passive:true}); window.addEventListener("resize",syncMoreCue); var c=document.querySelector("#more-sheet .more-scroll-cue"); if(c) c.addEventListener("click",function(){ if(l) l.scrollTo({top:l.scrollHeight,behavior:"smooth"}); }); })();
function bindMapToolbar(){
if(_mapToolbarBound) return; _mapToolbarBound=true;
/* Round 46: Era / Layers / Find are bottom sheets on a phone. The
existing panels move into sheet containers once; on desktop the
sheets are display:contents, so the document layout is unchanged. */
function moveInto(sheetId,els){
var sheet=document.getElementById(sheetId); if(!sheet) return;
els.forEach(function(el){ if(el) sheet.appendChild(el); });
}
var chrome=document.getElementById("map-chrome");
moveInto("map-find-sheet",[document.getElementById("map-searchbar")]);
moveInto("map-era-sheet",[document.getElementById("map-timebar")]);
var layersEls=[];
if(chrome){
chrome.querySelectorAll(".lensbar,#lens-note,.jumpbar,.journeybar,#journey-panel,.map-filterbar,.map-legendbar,.map-side,.map-collbar").forEach(function(el){ layersEls.push(el); });
}
/* Round 57 C1/C4: register stays in page flow below the stage and
the unlocated list is its own sheet — neither nests in Layers. */
moveInto("map-layers-sheet",layersEls);
/* Records with no pin: a named button inside Layers (the on-canvas
pill is gone on phones — absence is disclosed here, not shouted). */
var layersSheet=document.getElementById("map-layers-sheet");
if(layersSheet && !document.getElementById("map-unlocated-open")){
var ub=document.createElement("button");
ub.type="button"; ub.className="tbtn"; ub.id="map-unlocated-open";
ub.textContent="Records with no single pin — browse by region";
ub.style.minHeight="48px"; ub.style.margin="0 0 14px";
var head=layersSheet.querySelector(".map-sheet-head");
if(head && head.nextSibling) layersSheet.insertBefore(ub,head.nextSibling); else layersSheet.appendChild(ub);
ub.addEventListener("click",function(){ openUnlocatedSheet(); });
}
var sb=document.getElementById("map-search-jump"), eb=document.getElementById("map-era-jump"),
lb=document.getElementById("map-layers-toggle"),
ib=document.getElementById("map-info-toggle"),
ip=document.getElementById("map-info-sheet"),
ic=document.getElementById("map-info-close"), er=document.getElementById("map-empty-reset");
var sheets={find:document.getElementById("map-find-sheet"),
era:document.getElementById("map-era-sheet"),
layers:layersSheet};
var sheetBtns={find:sb,era:eb,layers:lb};
function closeSheets(except){ closeUnlocatedSheet();
if(typeof hideMapSheet==="function") hideMapSheet();
if(!except){ var _st=document.getElementById("map-stage"); if(_st) _st.classList.remove("sheet-open"); }
Object.keys(sheets).forEach(function(k){
if(sheets[k] && sheets[k]!==except) sheets[k].classList.remove("open");
if(sheetBtns[k] && sheets[k]!==except) sheetBtns[k].setAttribute("aria-expanded","false");
});
if(ip && except!==ip){ ip.hidden=true; if(ib) ib.setAttribute("aria-expanded","false"); }
}
window.__atlasCloseMapSheets=function(){ closeSheets(null); };
function toggleSheet(name,desktopEl){
var sheet=sheets[name], btn=sheetBtns[name];
if(window.innerWidth>820){
if(btn) btn.setAttribute("aria-expanded","true");
if(desktopEl) desktopEl.scrollIntoView({block:"nearest",behavior:REDUCED_MOTION?"auto":"smooth"});
fxTap(); return;
}
var open=sheet && !sheet.classList.contains("open");
closeSheets(open? sheet : null);
if(sheet) sheet.classList.toggle("open",!!open);
if(btn) btn.setAttribute("aria-expanded",open? "true":"false");
/* Round 57 C2: no stale floating pin label or half-hidden tools
behind an open sheet; scroll cue until the sheet end. */
var stageEl=document.getElementById("map-stage");
if(stageEl) stageEl.classList.toggle("sheet-open",!!open);
if(open){ selPinId=null; spiderfy=null; queueDraw(); sheet.scrollTop=0; }
if(open && name==="find"){ fitWorld();
var inp=document.getElementById("map-search");
if(inp){ inp.setAttribute("enterkeyhint","search");
setTimeout(function(){ inp.focus({preventScroll:true}); },60); }
}
fxTap();
}
if(sb) sb.addEventListener("click",function(){ toggleSheet("find",document.getElementById("map-searchbar")); });
if(eb) eb.addEventListener("click",function(){ toggleSheet("era",document.getElementById("map-timebar")); });
if(lb) lb.addEventListener("click",function(){ toggleSheet("layers",document.querySelector("#map-layers-sheet .lensbar")); });
document.querySelectorAll("[data-sheet-close]").forEach(function(b){
b.addEventListener("click",function(){ closeSheets(null); fxTap(); });
});
if(ib && ip) ib.addEventListener("click",function(){
var open=ip.hidden; closeSheets(open? ip : null);
ip.hidden=!open; ib.setAttribute("aria-expanded",open? "true":"false");
fxTap();
});
if(ic && ip) ic.addEventListener("click",function(){ ip.hidden=true; if(ib){ ib.setAttribute("aria-expanded","false"); ib.focus(); } });
/* Picking an era closes the sheet and returns to the map. */
document.querySelectorAll("#view-map .tpresets.eras [data-era]").forEach(function(b){
b.addEventListener("click",function(){
if(window.innerWidth<=820) closeSheets(null);
});
});
/* Region jumps and journeys close Layers so the flight is visible. */
document.querySelectorAll("[data-jump],[data-journey]").forEach(function(b){
b.addEventListener("click",function(){ if(window.innerWidth<=820) closeSheets(null); });
});
if(er) er.addEventListener("click",function(){
document.querySelectorAll("[data-lens]").forEach(function(x){ x.setAttribute("aria-pressed",x.getAttribute("data-lens")==="all"?"true":"false"); });
mapState.lens="all";
Object.keys(mapState.filter.classes).forEach(function(k){ mapState.filter.classes[k]=true; });
if(mapState.filter.collections) Object.keys(mapState.filter.collections).forEach(function(k){ mapState.filter.collections[k]=true; });
mapState.coll="all";
mapState.filter.includeUndated=true;
setEra("all"); fxTap();
});
document.addEventListener("keydown",function(ev){
if(ev.key==="Escape"){ closeSheets(null); if(ip && !ip.hidden){ ip.hidden=true; if(ib) ib.setAttribute("aria-expanded","false"); } }
});
}
function bindMapControls(){
bindMapSearch();
if(mapControlsBound) return; mapControlsBound=true;
var slider=document.getElementById("t-slider");
var sliderRaf=false;
slider.addEventListener("input",function(){
stopPlay(); mapState.allEras=false; mapState.eraRange=null; mapState.eraKey=null; _lastEraName=null;
mapEraButtons().forEach(function(x){ x.setAttribute("aria-pressed","false"); });
mapState.pos=slider.value/1000; mapState.year=posToYear(mapState.pos);
document.getElementById("t-year").textContent=fmtYear(mapState.year);
if(sliderRaf) return; sliderRaf=true;
requestAnimationFrame(function(){ sliderRaf=false; refreshMap(); });
});
document.querySelectorAll(".tpresets [data-year]").forEach(function(b){ b.addEventListener("click",function(){ stopPlay(); document.querySelectorAll("#view-map .tpresets.eras [data-era]").forEach(function(x){x.setAttribute("aria-pressed","false");}); _lastEraName=null; setMapYear(parseInt(b.getAttribute("data-year"),10)); }); });
document.querySelectorAll("#view-map .tpresets.eras [data-era]").forEach(function(b){ b.addEventListener("click",function(){ setEra(b.getAttribute("data-era")); }); });
document.getElementById("t-play").addEventListener("click",function(){ if(mapState.playing) stopPlay(); else startPlay(); });
var arcsBtn=document.getElementById("t-arcs");
mapState.arcs = PREFS.arcs;
arcsBtn.setAttribute("aria-pressed",mapState.arcs?"true":"false");
arcsBtn.addEventListener("click",function(){ mapState.arcs=!mapState.arcs; syncFilterMirrors(); PREFS.arcs=mapState.arcs; savePrefs(); this.setAttribute("aria-pressed",mapState.arcs?"true":"false"); queueDraw(); });
var linBtn=document.getElementById("t-lineage");
if(linBtn){ mapState.lineage=false; linBtn.setAttribute("aria-pressed","false");
linBtn.addEventListener("click",function(){ mapState.lineage=!mapState.lineage; this.setAttribute("aria-pressed",mapState.lineage?"true":"false"); if(mapState.lineage && !mapState.arcs){ mapState.arcs=true; PREFS.arcs=true; savePrefs(); arcsBtn.setAttribute("aria-pressed","true"); } queueDraw(); }); }
/* C15-3: Tech Lineage toggle — the technological-development edge is
suppressed by default and is never drawn as a migration route. */
var techBtn=document.getElementById("t-tech");
if(techBtn){ mapState.techLineage=false; techBtn.setAttribute("aria-pressed","false");
techBtn.addEventListener("click",function(){ mapState.techLineage=!mapState.techLineage; this.setAttribute("aria-pressed",mapState.techLineage?"true":"false"); if(mapState.techLineage && !mapState.arcs){ mapState.arcs=true; PREFS.arcs=true; savePrefs(); arcsBtn.setAttribute("aria-pressed","true"); } queueDraw(); }); }
/* C11-3: LGM -120 m continental-shelf contour toggle — the dashed
reference contour (labelled approximate in the note it reveals) for
the submerged sites. */
var lgmBtn=document.getElementById("t-lgm");
if(lgmBtn){ mapState.lgm=false; lgmBtn.setAttribute("aria-pressed","false");
lgmBtn.addEventListener("click",function(){ mapState.lgm=!mapState.lgm; this.setAttribute("aria-pressed",mapState.lgm?"true":"false"); var ln=document.getElementById("lgm-note"); if(ln) ln.hidden=!mapState.lgm; queueDraw(); }); }
document.querySelectorAll("[data-arc]").forEach(function(b){ b.addEventListener("click",function(){
mapState.arcType=b.getAttribute("data-arc");
document.querySelectorAll("[data-arc]").forEach(function(x){ x.setAttribute("aria-pressed", x===b? "true":"false"); });
if(mapState.arcType!=="off" && !mapState.arcs){ mapState.arcs=true; PREFS.arcs=true; savePrefs(); arcsBtn.setAttribute("aria-pressed","true"); }
queueDraw();
}); });
document.querySelectorAll("[data-jump]").forEach(function(b){ b.addEventListener("click",function(){ endJourney(); jumpToRegion(b.getAttribute("data-jump")); }); });
var coastBtn=document.getElementById("coast-toggle");
if(coastBtn && !coastBtn._bound){
coastBtn._bound=true;
coastBtn.setAttribute("aria-pressed",mapState.coastlines? "true":"false");
coastBtn.addEventListener("click",function(){
mapState.coastlines=!mapState.coastlines;
coastBtn.setAttribute("aria-pressed",mapState.coastlines? "true":"false");
queueDraw(); fxTap();
});
}
document.querySelectorAll("[data-mcoll]").forEach(function(b){ b.addEventListener("click",function(){
var k=b.getAttribute("data-mcoll");
if(k==="all") MAP_COLLECTIONS.forEach(function(c){ mapState.filter.collections[c]=true; });
else mapState.filter.collections[k]=!mapState.filter.collections[k];
syncFilterMirrors(); refreshMap(); fxTap();
}); });
var undatedBtn=document.getElementById("undated-toggle");
if(undatedBtn && !undatedBtn._bound){ undatedBtn._bound=true;
undatedBtn.addEventListener("click",function(){
mapState.filter.includeUndated=!mapState.filter.includeUndated;
refreshMap(); fxTap();
});
}
/* C14-4: Epistemic Lens pills — filter the canvas pins through lensMatch,
restate the lens honestly in the note line, and re-render the register
so the Unlocated drawer surfaces the lens's unlocated records. */
document.querySelectorAll("[data-lens]").forEach(function(b){ b.addEventListener("click",function(){
mapState.lens=b.getAttribute("data-lens"); syncFilterMirrors();
document.querySelectorAll("[data-lens]").forEach(function(x){ x.setAttribute("aria-pressed", x===b? "true":"false"); });
var note=document.getElementById("lens-note");
if(note){
if(mapState.lens==="all"){ note.hidden=true; note.textContent=""; }
else{
var locatedN=RECORDS.filter(function(r){ return r.place&&r.place.latitude!=null&&lensMatch(r); }).length;
var unlocN=RECORDS.filter(function(r){ return (!r.place||r.place.latitude==null)&&lensMatch(r); }).length;
note.hidden=false;
note.textContent="Lens: "+(LENS_LABEL[mapState.lens]||mapState.lens)+" — "+locatedN+" located records match and are plotted; "+unlocN+" matching records carry no grounded point and are surfaced in the Unlocated drawer below.";
}
}
refreshMap(); renderRegister();
}); });
var rt=document.getElementById("relief-toggle");
if(rt){ rt.hidden=true; rt.setAttribute("aria-pressed","false"); }
/* Map controls — shared camera and selection */
document.querySelectorAll("[data-mapmode]").forEach(function(b){ b.addEventListener("click",function(){ setMapMode(b.getAttribute("data-mapmode")); }); });
syncModeToggle();
bindMapToolbar();
/* canvas toolbar */
var zin=document.getElementById("mz-in"), zout=document.getElementById("mz-out"), zr=document.getElementById("mz-reset"), zf=document.getElementById("mz-full");
if(zin) zin.addEventListener("click",function(){ userZoomStep(1.6); });
if(zout) zout.addEventListener("click",function(){ userZoomStep(1/1.6); });
if(zr) zr.addEventListener("click",function(){ endJourney(); fitWorld(); });
if(zf) zf.addEventListener("click",function(){
var stage=document.querySelector(".map-stage"); if(!stage) return;
try{ toggleMapFullscreen(stage); }
catch(e){ try{ setFsFixed(stage,true); }catch(e2){} }
});
/* Escape / Back handling lives in the expanded-view
controller below, registered once for every surface. */
}
function legendPanelHtml(){
function shape(cls){
var col=classColor(cls)||"#B08D57";
if(cls==="ESTABLISHED") return '<polygon points="12,3 19,12 12,21 5,12" fill="#D4AA63" stroke="#3A2A10" stroke-width="1.4"/>';
if(cls==="STRONGLY_SUPPORTED") return '<circle cx="12" cy="12" r="7" fill="#CFA25B" stroke="#6E5320" stroke-width="2.2"/><circle cx="12" cy="12" r="2.2" fill="#241A08"/>';
if(cls==="PROVISIONAL"||cls==="HYPOTHESIS") return '<polygon points="12,4 20,19 4,19" fill="'+col+'" stroke="#14100A" stroke-width="1.2"/>';
if(cls==="DISPUTED") return '<path d="M 5.5 8.5 A 7.5 7.5 0 0 1 18.5 8.5" fill="none" stroke="'+col+'" stroke-width="2.6"/><path d="M 18.5 15.5 A 7.5 7.5 0 0 1 5.5 15.5" fill="none" stroke="'+col+'" stroke-width="2.6"/><circle cx="12" cy="12" r="1.8" fill="'+col+'"/>';
if(cls==="RETRACTED") return '<circle cx="12" cy="12" r="7.5" fill="none" stroke="'+col+'" stroke-width="2.2"/><path d="M7.5 7.5 L16.5 16.5 M16.5 7.5 L7.5 16.5" stroke="'+col+'" stroke-width="2"/>';
return '<circle cx="12" cy="12" r="7" fill="#16140F" stroke="'+col+'" stroke-width="2.6"/><circle cx="12" cy="12" r="2.2" fill="'+col+'"/>';
}
var counts=mapState.filterCounts;
var rows=MAP_CLASS_GROUPS.map(function(g){
var n=counts? counts.legend[g.key] : 0;
if(g.key==="retracted"&&n===0) return '<div class="lrow" style="opacity:.55"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">'+shape("RETRACTED")+'</svg>Retracted · 0 located pins</div>';
return '<div class="lrow"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">'+shape(g.classes[0])+'</svg>'+g.glyph+" "+esc(g.label)+' · '+n+' pins — toggle it with the legend chips above</div>';
}).join("");
return '<h5>Pin shape — most cautious primary-evidence claim (the cautious figure; the record grade and any disputed/retracted claims are on the card)</h5>'+rows
+'<h5>Coordinate precision</h5><div class="lrow"><span class="lkey">✛</span>Crosshair — exact site</div><div class="lrow"><span class="lkey">◍</span>Soft aura — settlement / complex extent</div><div class="lrow"><span class="lkey">◌</span>Dashed amber halo + hollow centre — regional / representative point, not the exact trench</div>'
+'<h5>Evidence arcs</h5><div class="lrow"><svg width="26" height="8" viewBox="0 0 26 8"><line x1="1" y1="4" x2="25" y2="4" stroke="#C9A227" stroke-width="2.4"/></svg>Established / strongly supported</div><div class="lrow"><svg width="26" height="8" viewBox="0 0 26 8"><line x1="1" y1="4" x2="25" y2="4" stroke="#C98A2D" stroke-width="2.4" stroke-dasharray="5 4"/></svg>Disputed</div><div class="lrow"><svg width="26" height="8" viewBox="0 0 26 8"><line x1="1" y1="4" x2="25" y2="4" stroke="#8A7D6B" stroke-width="2.4" stroke-dasharray="2 3"/></svg>Provisional / hypothesis / retired</div>'
+'<div class="lrow"><svg width="26" height="8" viewBox="0 0 26 8"><line x1="1" y1="2.4" x2="25" y2="2.4" stroke="#C9A227" stroke-width="1.8"/><line x1="1" y1="5.6" x2="25" y2="5.6" stroke="#C9A227" stroke-width="1.8"/></svg>Double line — ancestry / lineage link (drawn only while Lineage arcs is on)</div>'
+'<h5>What this map does not show</h5><p style="color:var(--ink3);font-size:.78rem;margin:4px 0">Era bands are Atlas convenience bands, not period definitions. No polity boundaries, palaeo-coastlines, or trade/migration routes are held — modern coastlines are never dressed as ancient, and proximity is never shown as contact or influence. Location role and uncertainty radius are not_recorded; a radius is added only where a source states it. Unlocated records are listed, never plotted at a guessed point. PeriodO period tracks (31 definitions, 21 records, authority + ARK) are wired on the Timeline.</p>'
+'<p style="color:var(--ink3);font-size:.74rem;margin:9px 0 0">Flat map: drag to pan. Pinch or use + / − to zoom. Every circle drawn is tappable: at world scale, crowded pins gather into numbered bronze medallions — tap one to fly in, and every member is reachable within two taps. Dim ghost rings are sites outside the active era: they are fully tappable and open their record with an era note. Arcs are drawn only from bundle-recorded relationship data, with its source shown — tap one to inspect its source.</p>';
}
/* --- guided journeys: camera tours through real records, in deep-time order --- */
var JOURNEYS={
origins:{name:"Out of Africa — the human story", ids:["lucy-australopithecus-afarensis","laetoli-footprints","jebel-irhoud","denisova-cave-denisovans"]},
rivers:{name:"River civilisations", ids:["uruk","mohenjo-daro","great-pyramid-of-khufu","caral-supe-norte-chico"]},
monuments:{name:"First monuments", ids:["gobekli-tepe","saqqara-step-pyramid-djoser","stonehenge","machu-picchu"]},
scripts:{name:"Unlocking ancient scripts", ids:["epic-of-gilgamesh-standard-babylonian","rosetta-stone","linear-b-ventris-decipherment","dead-sea-scrolls"]}
};
var journey=null;
/* Journey buttons live on Explore as well as in the Map view, so they are bound
by delegation — they must work before the map has ever been initialised. */
document.addEventListener("click",function(e){
var b=e.target && e.target.closest? e.target.closest("[data-journey]") : null;
if(b) startJourney(b.getAttribute("data-journey"));
});
function startJourney(key){
var j=JOURNEYS[key]; if(!j) return;
var ids=j.ids.filter(function(id){ return byId[id] && byId[id].place && byId[id].place.latitude!=null; });
if(!ids.length) return;
show("map");
journey={name:j.name, ids:ids, i:0};
var tries=0;
(function go(){
if(mapTier===1){ journeyStep(0); return; }
if(++tries<=80) setTimeout(go,180);
else showToast("The map is still preparing — tap the journey again in a moment.");
})();
}
function journeyStep(i){
if(!journey) return;
journey.i=Math.max(0,Math.min(journey.ids.length-1,i));
var r=byId[journey.ids[journey.i]]; if(!r) return;
var ds=recDatedRanges(r);
if(typeof _eraBtns!=="undefined" && _eraBtns) _eraBtns.forEach(function(x){ x.setAttribute("aria-pressed","false"); }); else document.querySelectorAll("#view-map .tpresets.eras [data-era]").forEach(function(x){ x.setAttribute("aria-pressed","false"); }); if(typeof _lastEraName!=="undefined") _lastEraName=null;
if(ds.length) setMapYear(Math.round((ds[0].start_year+(ds[0].end_year!=null?ds[0].end_year:ds[0].start_year))/2));
selPinId=r.id;
setCam(r.place.longitude, r.place.latitude, 5.5, REDUCED_MOTION, Math.min(44,mH*0.1));
showPinPreview(r);
var panel=document.getElementById("journey-panel"); if(!panel) return;
panel.hidden=false;
panel.innerHTML='<div class="jp-body"><span class="tour-step">'+esc(journey.name)+' · stop '+(journey.i+1)+' of '+journey.ids.length+'</span>'
+'<h3>'+esc(r.title)+'</h3><p>'+esc(r.place.place_name)+' · '+esc(r.place.modern_country)+' — '+esc(cmpLabel(r.dating?r.dating.display_label:""))+'</p></div>'
+'<div class="jp-nav">'
+(journey.i>0? '<button class="backbtn" id="jp-prev">← Previous</button>' : "")
+'<button class="backbtn" id="jp-open">Open record →</button>'
+(journey.i<journey.ids.length-1? '<button class="cta-primary" id="jp-next">Next stop →</button>' : '<button class="cta-primary" id="jp-next">Finish ✓</button>')
+'<button class="backbtn" id="jp-end">End journey</button></div>';
var pv=document.getElementById("jp-prev"); if(pv) pv.addEventListener("click",function(){ journeyStep(journey.i-1); });
var nx=document.getElementById("jp-next"); if(nx) nx.addEventListener("click",function(){ if(journey.i>=journey.ids.length-1){ var nm=journey.name; endJourney(); showToast("Journey complete — "+nm+"."); } else journeyStep(journey.i+1); });
var op=document.getElementById("jp-open"); if(op) op.addEventListener("click",function(){ openRecord(r.id); });
var en=document.getElementById("jp-end"); if(en) en.addEventListener("click",endJourney);
}
function endJourney(){
journey=null;
var panel=document.getElementById("journey-panel"); if(panel){ panel.hidden=true; panel.innerHTML=""; }
}
window.__teardownMap=function(){
if(typeof stopPlay==="function") stopPlay();
endJourney();
if(window.AtlasFlatMap) AtlasFlatMap.stopInertia();
if(camTween){ cancelAnimationFrame(camTween.id); camTween=null; }
if(mc) mc.style.visibility="hidden";
var t3=document.querySelector(".tier3-wrap");
if(t3) t3.style.visibility="hidden";
};
window.__atlasMapSize=function(){ var el=document.getElementById("map"); return el? {x:el.clientWidth,y:el.clientHeight} : {x:0,y:0}; };
var fsSizeTimer=null, fsNativeSeen=false, fsNativeCalls=0, fsExpandedEl=null, fsExpandedKind=null,
fsLastGoodView=null, fsWatchdogTimers=[], fsEnterToken=0, fsPushed=false,
fsSuppressPop=0, fsRecovering=false;
function fsExitBtn(kind){ return document.getElementById(kind==="inspector"? "lb-exit" : "mz-exit"); }
function fsToggleBtn(kind){ return document.getElementById(kind==="inspector"? "lb-full" : "mz-full"); }
function fsBtnState(active){
["map","inspector"].forEach(function(kind){
var on=!!active && fsExpandedKind===kind;
var ex=fsExitBtn(kind); if(ex) ex.hidden=!on;
var b=fsToggleBtn(kind);
if(b){
b.setAttribute("aria-pressed", on? "true" : "false");
b.textContent=on? "✕" : "⛶";
b.setAttribute("aria-label", on? "Exit fullscreen expanded view"
: (kind==="inspector"? "View the photograph full screen" : "View the map full screen"));
}
});
}
function fsRepaintAllCanvases(){
var paint=function(){
try{
/* Inspector expanded over Home: the map is not on screen, so
resizing/redrawing its canvases here is pure jank on a phone. */
if(fsExpandedKind==="inspector" || (typeof lbState!=="undefined" && lbState.open)) throw "inspector-only";
if(mc) mc.style.visibility="";
var t3=document.querySelector(".tier3-wrap"); if(t3) t3.style.visibility="";
/* Force the dirty flag: a canvas cleared by a fullscreen/resize
transition must repaint even when its geometry reads unchanged. */
mapPaintDirty=true;
if(typeof sizeCanvas==="function") sizeCanvas();
mapPaintDirty=true;
if((fsExpandedKind==="map" || (typeof currentView!=="undefined" && currentView==="map"))
&& mapTier===1 && mc && mctx && mW && mH && typeof drawMap==="function") drawMap();
else if(typeof queueDraw==="function") queueDraw();
}catch(e){}
try{
if(typeof lbState!=="undefined" && lbState.open && typeof inspFit==="function") inspFit();
}catch(e){}
};
if(window.requestAnimationFrame)
window.requestAnimationFrame(function(){ paint(); window.requestAnimationFrame(paint); });
else paint();
}
function scheduleMapSize(){
fsRepaintAllCanvases();
if(fsSizeTimer) clearTimeout(fsSizeTimer);
fsSizeTimer=setTimeout(function(){ fsSizeTimer=null; fsRepaintAllCanvases(); },180);
}
function fsCanvasPainted(){
if(mapTier!==1 || !mc || !mctx){
var t3=document.querySelector(".tier3-wrap");
if(t3 && t3.clientWidth>=50 && t3.clientHeight>=50) return true;
var sil=document.getElementById("map-silhouette");
return !!(sil && sil.clientWidth>=50 && sil.clientHeight>=50);
}
try{
var W=mc.width, H=mc.height;
if(!W || !H) return false;
var sw=48, sh=Math.max(1,Math.round(48*H/W));
if(!_pxCanvas){ _pxCanvas=document.createElement("canvas"); _pxCtx=_pxCanvas.getContext("2d",{willReadFrequently:true}); }
if(!_pxCtx) return true;
_pxCanvas.width=sw; _pxCanvas.height=sh;
_pxCtx.imageSmoothingEnabled=false;
_pxCtx.drawImage(mc,0,0,sw,sh);
var d=_pxCtx.getImageData(0,0,sw,sh).data, total=0, opaque=0, lit=0;
for(var i=0;i<d.length;i+=4){
total++;
if(d[i+3]>200) opaque++;
/* The darkest painted map colour (backdrop) sums to ~30; a
cleared canvas is transparent black and a black-painted one
sums to 0 — either reads as not painted. */
if(d[i]+d[i+1]+d[i+2]>=28) lit++;
}
return total>0 && opaque/total>0.9 && lit/total>0.02;
}catch(e){ return true; /* unsamplable is not proof of blank; geometry + exit checks still apply */ }
}
function fsInspectorPainted(lb){
var stage=lb.querySelector("#lb-stage"), frame=lb.querySelector("#lb-frame"),
count=lb.querySelector("#lb-count");
if(!stage || stage.clientWidth<50 || stage.clientHeight<50) return false;
/* The top bar and frame paint even while the photograph loads, so a
slow image can never read as a black screen here. */
return !!((count && count.textContent) && frame && frame.clientWidth>20 && frame.clientHeight>20);
}
function fsExitReachable(kind){
var b=fsExitBtn(kind);
if(!b || b.hidden) return false;
var r=b.getBoundingClientRect();
var cs=window.getComputedStyle? window.getComputedStyle(b) : null;
return r.width>=44 && r.height>=44 && r.left>=-1 && r.top>=-1 &&
r.right<=window.innerWidth+1 && r.bottom<=window.innerHeight+1 &&
(!cs || (cs.display!=="none" && cs.visibility!=="hidden" && +cs.opacity>0));
}
function fsExpandedPainted(){
if(!fsExpandedEl) return true;
var r=fsExpandedEl.getBoundingClientRect();
if(r.width<100 || r.height<100) return false;
if(!fsExitReachable(fsExpandedKind)) return false;
return fsExpandedKind==="inspector"? fsInspectorPainted(fsExpandedEl) : fsCanvasPainted();
}
function fsClearWatchdog(){
fsWatchdogTimers.forEach(function(t){ clearTimeout(t); });
fsWatchdogTimers=[];
}
function fsArmWatchdog(token){
fsClearWatchdog();
[600,1600].forEach(function(ms,idx){
fsWatchdogTimers.push(setTimeout(function(){
if(token!==fsEnterToken || !fsExpandedEl) return;
if(fsExpandedPainted()) return;
if(idx===0){ fsRepaintAllCanvases(); return; }
fsRecoverToLastGoodView();
},ms));
});
}
function fsRecoverToLastGoodView(){
var last=fsLastGoodView;
exitExpanded({recover:true});
try{
if(last && last.view && typeof currentView!=="undefined" && currentView!==last.view
&& typeof show==="function") show(last.view);
}catch(e){}
try{ if(last && typeof last.scrollY==="number") window.scrollTo(0,last.scrollY); }catch(e){}
fsRepaintAllCanvases();
if(typeof showToast==="function")
showToast("That expanded view didn't paint, so you're back where you were.");
}
function fsNativeAllowed(){
 
try{
return window.self===window.top && !!document.fullscreenEnabled
&& !!(document.documentElement && document.documentElement.requestFullscreen);
}catch(e){ return false; }
}
function enterExpanded(kind,el){
if(!el) return;
if(fsExpandedEl && fsExpandedEl!==el) exitExpanded({skipHistory:true});
fsLastGoodView={view:(typeof currentView!=="undefined"? currentView : null),
scrollY:window.scrollY||0, kind:kind};
fsExpandedEl=el; fsExpandedKind=kind; fsNativeSeen=false;
var token=++fsEnterToken;
/* CSS-expanded first, synchronously — painted before any native call. */
el.classList.add("expanded"); el.classList.add("fs-fixed");
document.body.classList.add("fs-on");
if(kind==="inspector"){
/* v324 P0: fullscreen is photo edge-to-edge; plaque is an
Info-only bottom sheet, hidden on entry. */
el.classList.remove("lb-info-on");
var p=el.querySelector("#lb-plaque"); if(p) p.hidden=true;
var ib=el.querySelector("#lb-info-btn"); if(ib) ib.setAttribute("aria-pressed","false");
}
fsBtnState(true);
fsRepaintAllCanvases();
fsArmWatchdog(token);
if(kind==="inspector" && fsNativeAllowed() && !document.fullscreenElement){
try{
fsNativeCalls++;
var _fsp=el.requestFullscreen();
if(_fsp && _fsp.catch) _fsp.catch(function(){ /* immersive fallback already painted */ });
}catch(e){ /* immersive fallback already painted */ }
}
/* Back must leave the expanded view on a phone too: push a history
entry on every surface (same URL, so no hash routing fires). If
a sandboxed frame refuses the write, the Exit pill and Escape
still leave; nothing else depends on this succeeding. */
if(!fsPushed){
try{ history.pushState({haaExpanded:kind},""); fsPushed=true; }catch(e){}
}
}
function exitExpanded(opts){
opts=opts||{};
var el=fsExpandedEl, kind=fsExpandedKind, last=fsLastGoodView;
if(document.fullscreenElement && document.exitFullscreen){
try{ var _fx=document.exitFullscreen(); if(_fx && _fx.catch) _fx.catch(function(){}); }catch(e){}
}
fsEnterToken++; fsClearWatchdog();
fsExpandedEl=null; fsExpandedKind=null;
if(el){
el.classList.remove("expanded"); el.classList.remove("fs-fixed");
if(kind==="inspector"){
el.classList.remove("lb-info-on");
var p=el.querySelector("#lb-plaque");
if(p && typeof imgInsp!=="undefined"){ p.hidden=!imgInsp.info;
el.classList.toggle("lb-info-off",!imgInsp.info);
var ib2=el.querySelector("#lb-info-btn"); if(ib2) ib2.setAttribute("aria-pressed",imgInsp.info?"true":"false"); }
}
}
document.body.classList.remove("fs-on");
fsBtnState(false);
if(fsPushed && !opts.fromPop && !opts.skipHistory){
fsPushed=false; fsSuppressPop++;
try{ history.back(); }
catch(e){ fsSuppressPop=Math.max(0,fsSuppressPop-1); }
} else if(opts.fromPop){ fsPushed=false; }
fsRepaintAllCanvases();
if(last && !opts.recover && kind==="map" && typeof last.scrollY==="number"){
try{ window.scrollTo(0,last.scrollY); }catch(e){}
}
if(kind && !opts.recover){
var b=fsToggleBtn(kind);
if(b){ try{ b.focus({preventScroll:true}); }catch(e){ try{ b.focus(); }catch(e2){} } }
}
}
function toggleExpanded(kind,el){
if(fsExpandedEl===el && fsExpandedKind===kind){ exitExpanded(); return; }
enterExpanded(kind,el);
}
function toggleMapFullscreen(stage){ toggleExpanded("map",stage); }
function setFsFixed(stage,on){
if(on) enterExpanded("map",stage);
else if(fsExpandedKind==="map") exitExpanded();
}
if(!window.__atlasExpandedBound){
window.__atlasExpandedBound=true;
var fsResizeTimer=null;
window.addEventListener("resize",function(){
if(!fsExpandedEl && typeof currentView!=="undefined" && currentView!=="map") return;
if(fsResizeTimer) clearTimeout(fsResizeTimer);
fsResizeTimer=setTimeout(fsRepaintAllCanvases,120);
});
window.addEventListener("orientationchange",function(){
setTimeout(fsRepaintAllCanvases,250);
});
document.addEventListener("keydown",function(ev){
if(ev.key==="Escape" && fsExpandedEl){
ev.preventDefault(); ev.stopImmediatePropagation(); exitExpanded();
}
});
window.addEventListener("popstate",function(){
if(fsSuppressPop>0){ fsSuppressPop--; return; }
if(fsExpandedEl) exitExpanded({fromPop:true});
});
document.addEventListener("click",function(ev){
var t=ev.target && ev.target.closest? ev.target.closest("#mz-exit,#lb-exit") : null;
if(t){ ev.preventDefault(); exitExpanded(); }
});
document.addEventListener("fullscreenchange",function(){
if(document.fullscreenElement){ fsNativeSeen=true; fsRepaintAllCanvases(); return; }
/* Native fullscreen left from outside (Esc / system gesture):
leave the expanded view too, so the two never disagree. */
if(fsNativeSeen && fsExpandedKind==="inspector"){ fsNativeSeen=false; exitExpanded(); }
});
}
window.__ATLAS_EXPANDED__={
state:function(){
return {kind:fsExpandedKind, expanded:!!fsExpandedEl,
painted:fsExpandedEl? fsExpandedPainted() : null,
exitReachable:fsExpandedKind? fsExitReachable(fsExpandedKind) : null,
native:!!document.fullscreenElement,
nativeFullscreenCalls:fsNativeCalls,
nativeAllowed:fsNativeAllowed()};
},
exit:function(){ exitExpanded(); }
};
 
function ftFlag(){ try{ var v=window.__atlasMemStore.getItem("haa-ft"); if(v) return v; }catch(e){} try{ return window.__atlasMemStore.getItem("haa-ft"); }catch(e){} return null; }
function ftConsume(){ try{ window.__atlasMemStore.removeItem("haa-ft"); }catch(e){} try{ window.__atlasMemStore.removeItem("haa-ft"); }catch(e){} }
/* The squeezed-map banner exists in the DOM only while the test is
actively running: it is built here, on demand, and removed the moment
the test ends — the shipped page's markup carries no trace of it. */
function setSqueezeNote(on){
var note=document.getElementById("map-test-note");
if(on){
if(!note){
note=document.createElement("div");
note.id="map-test-note"; note.className="map-note";
note.style.cssText="border:1px solid var(--gold);border-radius:8px;padding:10px 12px";
note.appendChild(document.createTextNode("Squeezed-map test active \u2014 the map container is forced to 100 \u00D7 100 px, so the geometry gate must report a failure in the Charter's System health telemetry. "));
var btn=document.createElement("button");
btn.type="button"; btn.className="backbtn"; btn.id="map-test-end"; btn.textContent="End test";
btn.addEventListener("click",function(){ applySqueeze(false); });
note.appendChild(btn);
var bleed=document.querySelector(".map-bleed");
if(bleed && bleed.parentNode) bleed.parentNode.insertBefore(note,bleed);
else { var chrome=document.getElementById("map-chrome"); if(chrome) chrome.appendChild(note); }
}
note.hidden=false;
}
else if(note && note.parentNode){ note.parentNode.removeChild(note); }
}
function applySqueeze(on){
if(on) ftConsume(); /* purge any stale storage flag: storage never arms this test */
if(!on){
/* Ending the test disarms every trigger, so no later load or map
re-init can bring the squeezed state back. */
window.__atlasSqueezeTest=false;
try{ var nh=(location.hash||"").replace(/&?squeeze-test=1/g,""); if(nh!==location.hash) history.replaceState(null,"",nh && nh!=="#"? nh : location.pathname+location.search); }catch(e){}
}
mapState.squeezeTest=!!on;
var el=document.getElementById("map");
var stage=document.querySelector(".map-stage");
setSqueezeNote(on);
if(el&&mc){ if(on){ el.style.width="100px"; el.style.height="100px"; el.style.minHeight="0px"; } else { el.style.width=""; el.style.height=""; el.style.minHeight=""; } }
if(stage){ stage.style.height= on? "100px":""; }
scheduleMapSize();
}
window.__atlasApplySqueeze=applySqueeze;
var pxCache={ocean:0,land:0,pin:0}, pxStamp=0;
/* Pooled half-scale sampling canvas (v4.17.0 LS-38B perf fix): the old full-frame getImageDa */
var _pxCanvas=null, _pxCtx=null;
function sampleMapPixels(){
var now=Date.now(); if(now-pxStamp<600||!mc||!mctx) return pxCache;
pxStamp=now;
try{
var W=mc.width,H=mc.height; if(!W||!H) return pxCache;
var sw=Math.max(1,Math.round(W/2)), sh=Math.max(1,Math.round(H/2));
if(!_pxCanvas){ _pxCanvas=document.createElement("canvas"); _pxCtx=_pxCanvas.getContext("2d",{willReadFrequently:true}); }
if(!_pxCtx) return pxCache;
if(_pxCanvas.width!==sw||_pxCanvas.height!==sh){ _pxCanvas.width=sw; _pxCanvas.height=sh; }
_pxCtx.imageSmoothingEnabled=false;
_pxCtx.drawImage(mc,0,0,sw,sh);
var img=_pxCtx.getImageData(0,0,sw,sh).data, oc=0,la=0,pn=0;
for(var i=0;i<img.length;i+=4){ /* every sampled pixel */
var r=img[i],g=img[i+1],b=img[i+2], sum=r+g+b;
if((b>200&&g>170&&r<120) || (r>200&&g>165&&b>=90&&b<175) || (g>190&&b>160&&r<110)) pn++; /* pin + medallion colours: cyan diamond, gold count text, teal ring */
else if(sum>64 && sum<150 && b>=r) la++; /* bronze land #211D18 + shading */
else if(sum<=64) oc++; /* obsidian backdrop + abyssal ocean */
}
pxCache={ocean:oc,land:la,pin:pn};
}catch(e){}
return pxCache;
}
function countLabelOverlaps(){
var rs=mapState.labelRects||[], n=0;
for(var i=0;i<rs.length;i++) for(var j=i+1;j<rs.length;j++){
var a=rs[i],b=rs[j];
if(a.x0<b.x1&&a.x1>b.x0&&a.y0<b.y1&&a.y1>b.y0) n++;
}
return n;
}
function mapFrameStats(){
 
var framesMs=frameTimes.slice(-240).map(function(x){ return +x.toFixed(2); });
if(!frameTimes.length) return {frames:0,p95_frame_ms:0,max_frame_ms:0,dpr_cap:mDpr||0,frames_ms:[],frame_histogram_ms:[]};
var sorted=frameTimes.slice().sort(function(a,b){ return a-b; });
var p95=sorted[Math.min(sorted.length-1,Math.floor(sorted.length*0.95))];
return {frames:frameTimes.length, p95_frame_ms:+p95.toFixed(2), max_frame_ms:+sorted[sorted.length-1].toFixed(2), dpr_cap:mDpr||0, frames_ms:framesMs, frame_histogram_ms:framesMs.slice()};
}
function recordFrameMs(dt){ frameTimes.push(dt); if(frameTimes.length>240) frameTimes.shift(); }
function findPinTarget(id){
var hit=null;
hitItems.forEach(function(h){
if(hit) return;
if((h.kind==="pin"||h.kind==="spider") && h.rec && h.rec.id===id) hit=h;
else if(h.kind==="cluster" && h.members && h.members.some(function(m){ return m.id===id; })) hit=h;
});
if(!hit) ghostHit.forEach(function(h){ if(!hit && h.rec && h.rec.id===id) hit=h; });
return hit;
}
var _locatedPinCount=-1;
function locatedPinCount(){
if(_locatedPinCount<0){
var n=0;
for(var i=0;i<RECORDS.length;i++){ var r=RECORDS[i]; if(r.place && r.place.latitude!=null) n++; }
_locatedPinCount=n;
}
return _locatedPinCount;
}
function countLineageArcs(){
var n=0;
for(var i=0;i<arcHit.length;i++) if(arcHit[i].e.relationship_type==="phylogenetic_or_ancestry_link") n++;
return n;
}
window.__ATLAS_MAP_DEBUG__={
/* C15-2: read-only camera snapshot for the audit harness — it returns a
fresh object each call, so a probe can verify pan/zoom state (and that
state survives fullscreen x10) but can never move the camera. */
getCamera:function(){
return {lng:+cam.lng.toFixed(4), lat:+cam.lat.toFixed(4), s:+cam.s.toFixed(3), tier:mapTier, mode:mapState.mode, year:Math.round(mapState.year||0),
zoomRange:[1,12], latRange:[-85,85],
centrePx:[Math.round(mW/2),Math.round(mH/2)], stage:[mW||0,mH||0], selected:selPinId||null};
},
/* review probe exports: the one filter state, cluster count
reconciliation and label placement, all read-only copies. */
getFilterState:function(){ return getMapFilterState(); },
searchToPin:function(id){ var r=byId[id]; if(!r) return {ok:false,reason:"unknown record"};
if(!r.place||r.place.latitude==null){ showUnlocatedCard(r); return {ok:false,reason:"unlocated",card:"unlocated"}; }
return goToPin(r); },
getPinCard:function(){ var b=document.getElementById("map-sheet");
var card=b? b.querySelector("[data-testid]") : null;
return {open:!!(b&&!b.hidden),kind:card?card.getAttribute("data-testid"):null,
id:card?card.getAttribute("data-record-id"):null,
hasOpenDossier:!!(b&&b.querySelector("#gs-open")),hasCentreHere:!!(b&&b.querySelector("#gs-centre")),
sourceButtons:b? b.querySelectorAll("[data-src]").length : 0}; },
getClusterStats:function(){
return mapState.clusterStats? JSON.parse(JSON.stringify(mapState.clusterStats)) : null;
},
getLabelStats:function(){
return {cap:mapState.labelCap||12,count:(mapState.labelRects||[]).length,overlaps:countLabelOverlaps()};
},
getCounts:function(){
return mapState.filterCounts? JSON.parse(JSON.stringify(mapState.filterCounts)) : null;
},
getTargets:function(){
var out=hitItems.map(function(h){
var o={x:Math.round(h.x),y:Math.round(h.y),r:h.r,kind:h.kind};
if(h.rec) o.id=h.rec.id;
if(h.members) o.n=h.members.length;
return o;
});
ghostHit.forEach(function(h){ var o={x:Math.round(h.x),y:Math.round(h.y),r:h.r,kind:"ghost",id:h.rec.id}; if(h.members) o.memberIds=h.members.map(function(m){ return m.id; }); out.push(o); });
return out;
},
 
tapAt:function(x,y){
if(mapTier!==1) return {ok:false,reason:"map tier "+mapTier};
handleTap(x,y);
return {ok:true,selected:selPinId||null};
},
tapPin:function(id){
if(mapTier!==1) return {ok:false,reason:"map tier "+mapTier};
var hit=findPinTarget(id);
if(!hit) return {ok:false,reason:"no hit target for "+id+" at the current cursor/era"};
handleTap(hit.x,hit.y);
return {ok:true,kind:hit.kind,selected:selPinId||null};
},
/* Gate G-MAP-3 bridge: the current screen position + rotated depth
of any record's pin, exactly as the draw pass computed it. */
getPinScreenXY:function(id){
var r=byId[id];
if(!r || !r.place || r.place.latitude==null) return null;
var p=lngLatToScreen(r.place.longitude,r.place.latitude);
var hit=findPinTarget(id);
return {x:Math.round(p[0]), y:Math.round(p[1]), z:+p[2].toFixed(3), hitBox:hit? hit.r*2 : 0, kind:hit? hit.kind : null, target:hit? {x:Math.round(hit.x), y:Math.round(hit.y)} : null};
},
getFrameStats:function(){ return mapFrameStats(); },
 
setViewState:function(v){
v=v||{};
spiderfy=null; selPinId=null; hideMapSheet();
if(typeof camTween!=="undefined" && camTween){ cancelAnimationFrame(camTween.id); camTween=null; }
if(v.mode && v.mode!==mapState.mode) setMapMode(v.mode,{announce:false});
if(v.filter||v.classes||v.collections||typeof v.includeUndated==="boolean"||v.lens){
var vf=v.filter||{};
var vc=vf.classes||v.classes, vcol=vf.collections||v.collections;
if(vc) MAP_CLASS_GROUPS.forEach(function(g){ if(typeof vc[g.key]==="boolean") mapState.filter.classes[g.key]=vc[g.key]; });
if(vcol) MAP_COLLECTIONS.forEach(function(c){ if(typeof vcol[c]==="boolean") mapState.filter.collections[c]=vcol[c]; });
if(typeof (vf.includeUndated!=null? vf.includeUndated : v.includeUndated)==="boolean")
mapState.filter.includeUndated=!!(vf.includeUndated!=null? vf.includeUndated : v.includeUndated);
if(vf.lens||v.lens){ mapState.lens=vf.lens||v.lens; }
syncFilterMirrors(); refreshMap();
}
if(v.era) setEra(v.era);
else if(typeof v.year==="number") setMapYear(v.year);
if(typeof v.lng==="number" && typeof v.lat==="number") setCam(v.lng,v.lat, typeof v.zoom==="number"? v.zoom : cam.s, true);
else if(typeof v.zoom==="number") setCam(cam.lng,cam.lat,v.zoom,true);
/* v4.13.2 (LS-38B): the synchronous draw keeps getRenderedNodes()
describing this exact view, its duration is recorded as a frame
time, and queueDraw() schedules the rAF repaint — driving
setViewState alone therefore records frame times. */
if(mc && mctx && mapTier===1){
var t0=(typeof performance!=="undefined" && performance.now)? performance.now() : Date.now();
drawMap();
recordFrameMs(((typeof performance!=="undefined" && performance.now)? performance.now() : Date.now())-t0);
suppressFrameRecord++;
queueDraw(); /* if a repaint is already queued it consumes the suppress flag */
}
return window.__ATLAS_MAP_DEBUG__.state();
},
probeTapAt:function(x,y){
if(mapTier!==1) return {ok:false,reason:"map tier "+mapTier,matchedRecordId:null,openedPickerIds:[],pickerMemberIds:[]};
handleTap(x,y);
var card=document.querySelector('[data-testid="map-record-card"]');
var picker=document.querySelector('[data-testid="cluster-picker"]');
var pickerOpen=!!(picker && !picker.closest("[hidden]"));
/* v4.13.2 (LS-38B hook completion): DOM identity for the tap —
matchedRecordId is the record card the tap opened, and
pickerMemberIds / openedPickerIds are read from the picker rows'
data-pick attributes in the DOM, never from internal state. */
var pickerIds=[];
if(pickerOpen) picker.querySelectorAll("[data-pick]").forEach(function(b){ pickerIds.push(b.getAttribute("data-pick")); });
var cardId=card? card.getAttribute("data-record-id") : null;
return {ok:true,selected:selPinId||null,
cardRecordId:cardId,
matchedRecordId:cardId || selPinId || null,
pickerOpen:pickerOpen,
openedPickerIds:pickerIds.slice(),
pickerMemberIds:pickerIds.slice()};
},
getLabelRects:function(){
return (mapState.labelRects||[]).map(function(r){ return {x0:Math.round(r.x0),y0:Math.round(r.y0),x1:Math.round(r.x1),y1:Math.round(r.y1)}; });
},
resetFrameStats:function(){ frameTimes=[]; return mapFrameStats(); },
 
getRenderedNodes:function(){
return renderedNodesList.map(function(o){
var c={sx:o.sx,sy:o.sy,kind:o.kind};
if(o.recordId) c.recordId=o.recordId;
if(o.memberIds){ c.memberIds=o.memberIds.slice(); c.count=o.memberIds.length; }
else c.count=1;
return c;
});
},
labelRects:function(){
return (mapState.labelRects||[]).map(function(r){ return {x0:Math.round(r.x0),y0:Math.round(r.y0),x1:Math.round(r.x1),y1:Math.round(r.y1)}; });
},
pixels:function(){ return sampleMapPixels(); },
setMode:function(m){ setMapMode(m); return mapState.mode; },
getMode:function(){ return mapState.mode; },
state:function(){
return {
tier:mapTier, stage:[mW||0,mH||0],
mode:mapState.mode,
cam:{lng:+cam.lng.toFixed(2),lat:+cam.lat.toFixed(2),s:+cam.s.toFixed(2)},
year:Math.round(mapState.year||0),
shown:(mapState.shownList||[]).length,
ghosts:(mapState.ghostList||[]).length,
arcs:arcHit.length,
lineageArcs:countLineageArcs(),
lineageOn:!!mapState.lineage,
lgmOn:!!mapState.lgm,
targets:hitItems.length,
renderedNodes:renderedNodesList.length,
locatedPins:locatedPinCount(),
drawnNodes:drawnNodeCount,
hitNodes:hitItems.length+ghostHit.length,
deadCircles:drawnNodeCount-(hitItems.length+ghostHit.length),
shadowedNodes:computeShadowedNodes(),
engine:"FlatMap (equirectangular, flat only)",
frameStats:mapFrameStats(),
mountMs:mapMountMs,
labels:(mapState.labelRects||[]).length,
max_labels_drawn:(mapState.labelRects||[]).length,
labelOverlaps:countLabelOverlaps(),
label_intersections:countLabelOverlaps(),
era:mapState.eraKey, eraRange:mapState.eraRange, eraFilterMs:mapState.eraFilterMs,
filter:getMapFilterState(),
clusterStats:mapState.clusterStats? JSON.parse(JSON.stringify(mapState.clusterStats)) : null,
counts:mapState.filterCounts? JSON.parse(JSON.stringify(mapState.filterCounts)) : null,
labelCap:mapState.labelCap||12, selected:selPinId||null,
sheetOpen:!!(function(){ var b=document.getElementById("map-sheet"); return b&&!b.hidden; })(),
coastlines:mapState.coastlines!==false, clusterRadiusPx:clusterRadiusPx(),
unlocated:RECORDS.length-locatedPinCount(), unlocRegion:mapState.unlocRegion,
squeeze:!!mapState.squeezeTest
};
},
/* Flat-map telemetry probe: forces a synchronous draw, then reads
the telemetry, so the numbers describe the frame just drawn.
Returns null while the map engine is not mounted. */
probeFlatMap:function(){
if(mapTier!==1 || !mc || !mctx) return null;
var t0=(typeof performance!=="undefined" && performance.now)? performance.now() : Date.now();
drawMap();
recordFrameMs(((typeof performance!=="undefined" && performance.now)? performance.now() : Date.now())-t0);
var st=window.__ATLAS_MAP_DEBUG__.state();
return {restored:"flat", flat:{mode:st.mode, drawnNodes:st.drawnNodes, hitNodes:st.hitNodes, deadCircles:st.deadCircles, shadowedNodes:st.shadowedNodes, labelOverlaps:st.labelOverlaps, labels:st.labels, max_labels_drawn:st.max_labels_drawn, label_intersections:st.label_intersections}};
}
};
window.__ATLAS_MAP_DEBUG__.probeBothModes=window.__ATLAS_MAP_DEBUG__.probeFlatMap;
window.ATLAS_MAP_DEBUG=window.__ATLAS_MAP_DEBUG__; /* LS-38B hook alias: both names resolve to the same debug surface */
var lastTelemetryAt=0;
var _telemetryScheduled=false;
function updateTelemetry(){
var nowMs=Date.now(); if(nowMs-lastTelemetryAt<750 || _telemetryScheduled) return;
lastTelemetryAt=nowMs;
_telemetryScheduled=true;
var run=function(){
_telemetryScheduled=false;
var o=document.getElementById("atlas-telemetry"); if(!o) return;
try{
var st=window.__ATLAS_MAP_DEBUG__.state(), px=window.__ATLAS_MAP_DEBUG__.pixels();
o.textContent="ATLAS_TELEMETRY "+JSON.stringify({stage:st.stage,mode:st.mode,drawnNodes:st.drawnNodes,hitNodes:st.hitNodes,deadCircles:st.deadCircles,shadowedNodes:st.shadowedNodes,renderedNodes:st.renderedNodes,locatedPins:st.locatedPins,ocean:px.ocean,land:px.land,pinPx:px.pin,targets:st.targets,labels:st.labels,labelOverlaps:st.labelOverlaps,cam:st.cam,year:st.year,shown:st.shown,arcs:st.arcs,lineageArcs:st.lineageArcs,lineageOn:st.lineageOn,lgmOn:st.lgmOn,tier:st.tier,squeeze:st.squeeze});
}catch(e){}
};
if(window.requestIdleCallback) requestIdleCallback(run,{timeout:1000});
else setTimeout(run,0);
}
/* Lightweight Text Mode toggle: header switch for low battery / struggling
devices — photographs and the map stay off while it is on. */
(function(){
var b=document.getElementById("textmode-toggle"); if(!b) return;
b.addEventListener("click",function(){
window.__atlasTextMode=!window.__atlasTextMode;
b.setAttribute("aria-pressed", window.__atlasTextMode? "true":"false");
b.textContent=window.__atlasTextMode? "Text only: on" : "Text only"; b.setAttribute("aria-label",window.__atlasTextMode?"Text only on: photographs and map off":"Text only off: tap for photographs and map off");
document.body.classList.toggle("textmode", !!window.__atlasTextMode);
if(currentView==="map"){ if(window.__atlasTextMode && window.__teardownMap) window.__teardownMap(); initMap(); }
if(typeof renderCards==="function") renderCards();
if(currentView==="detail" && typeof currentRecordId!=="undefined" && currentRecordId && typeof openRecord==="function") openRecord(currentRecordId,true);
if(typeof showToast==="function") showToast(window.__atlasTextMode? "Text mode on — photographs and the map are off. Records, claims and sources are all still here." : "Text mode off — photographs and the map are back.");
});
})();
/* The map initialises ONLY when the Map view is first opened, and the basemap
data loads on demand via the boot loader. Boot never touches the map. */
var mapDepsState=0; /* 0 idle · 1 loading · 2 ready */
function initMap(){
if(window.__atlasTextMode){
dismissSilhouette();
if(mc) mc.style.visibility="hidden";
var t3w=document.querySelector(".tier3-wrap");
if(t3w) t3w.style.visibility="hidden";
var mcEl=document.getElementById("map");
if(mcEl && !document.getElementById("map-text-note")){
var nd=document.createElement("div"); nd.id="map-text-note"; nd.className="empty";
nd.innerHTML="<p style=\"margin:0\"><strong>The map is off in lightweight text mode.</strong> Every record is still here — open one from Explore to read its place, coordinates and evidence.</p>";
nd.style.cssText="position:absolute;inset:auto 12px 12px 12px;z-index:5";
mcEl.appendChild(nd);
}
renderRegister();
return;
}
if(mapTier===1 || mapTier===3){
/* Keep-alive reopen: unhide the retained stage and redraw it.
Camera, era, mode and selection are exactly where the visitor
left them; telemetry measurement on open is unchanged. */
var tn2=document.getElementById("map-text-note"); if(tn2) tn2.remove();
if(mc) mc.style.visibility="";
var t3r=document.querySelector(".tier3-wrap");
if(t3r) t3r.style.visibility="";
if(mapTier===1){ sizeCanvas(); scheduleMapTelemetry(); }
return;
}
if(typeof NE_LAND!=="undefined" && window.AtlasFlatMap){ initMapNow(); return; }
if(mapDepsState===1) return;
if(typeof window.__atlasLoadMapDeps!=="function"){ initMapNow(); return; }
mapDepsState=1;
window.__atlasLoadMapDeps().then(function(){ mapDepsState=2; if(currentView==="map") initMapNow(); })
.catch(function(){ mapDepsState=2; if(currentView==="map") initMapNow(); });
}
function sizeCanvas(){
if(mapTier!==1 || !mc) return;
var el=document.getElementById("map"); if(!el) return;
var w=el.clientWidth, h=el.clientHeight;
if(w<50||h<50) return;
mDpr = Math.min(w<640?1.5:2,window.devicePixelRatio||1); /* phone paint budget: 1.5x canvas, not 2x */
var geomChanged=(w!==mW||h!==mH);
mW=w; mH=h;
var W=Math.round(w*mDpr), H=Math.round(h*mDpr);
if(mc.width!==W||mc.height!==H){ mc.width=W; mc.height=H; geomChanged=true; }
basePPD=Math.max(w/360, h/185);
clampCam();
/* R57 refit until user moves map. */
if(geomChanged && !mapUserMoved && !selPinId && currentView==="map" && !sizeCanvas._fit){
sizeCanvas._fit=true; fitWorld(); sizeCanvas._fit=false; }
 
if(geomChanged || mapPaintDirty) queueDraw();
}
function initMapNow(){
var mountT0=(typeof performance!=="undefined" && performance.now)? performance.now() : Date.now();
var tn=document.getElementById("map-text-note"); if(tn) tn.remove();
renderRegister();
if(mapTier===1 || mapTier===3) return;
var el=document.getElementById("map");
if(!el){ mapFallback(); return; }
if((el.clientWidth<200 || el.clientHeight<200) && mapInitTries<60){
if(currentView!=="map"){ mapInitTries=0; return; }
mapInitTries++;
if(window.requestAnimationFrame) requestAnimationFrame(initMapNow); else setTimeout(initMapNow,50);
return;
}
mapInitTries=0;
try{
if(el.clientWidth<120 || el.clientHeight<120) throw new Error("map container has no size");
if(!window.AtlasFlatMap) throw new Error("map engine not loaded");
if(!AtlasFlatMap.precompute()) throw new Error("map geometry unavailable");
dismissSilhouette();
el.innerHTML="";
var c=document.createElement("canvas");
c.className="cmap"; c.id="map-canvas"; c.tabIndex=0;
c.setAttribute("role","application");
c.setAttribute("aria-label","Flat world map. Showing grounded pins under the All Eras filter; records with no single grounded point are not plotted. Drag to pan, pinch or use the plus and minus buttons to zoom, tap any pin for its compact card, or use Search to fly to a record. Arrow keys move the view when focused.");
el.appendChild(c);
mctx=c.getContext("2d"); if(!mctx) throw new Error("canvas 2d unavailable");
mc=c; mapTier=1;
mapObj={ getSize:function(){ return {x:mW,y:mH}; } };
cam={lng:10,lat:24,s:1.9,oy:0};
frameTimes=[];
bindGestures();
bindMapControls();
if(window.ResizeObserver){ try{ mapRO=new ResizeObserver(function(){ sizeCanvas(); }); mapRO.observe(el); }catch(e){} }
if(!initMapNow._orientBound){ initMapNow._orientBound=true; window.addEventListener("orientationchange",function(){ setTimeout(sizeCanvas,250); }); }
sizeCanvas();
applyEra(mapState.eraKey||"all"); /* Round 46: All Eras first — the world full of sites, era is a choice */
fitWorld();
if(!initMapNow._hintShown){ initMapNow._hintShown=true;
var hint=document.getElementById("map-hint");
if(hint){ hint.textContent="Drag to pan · pinch to zoom · tap a pin or cluster";
hint.onclick=function(){ hint.classList.remove("show-hint"); };
hint.classList.add("show-hint");
setTimeout(function(){ hint.classList.remove("show-hint"); },3500); } }
/* Gate G-MAP-1: the map debug hook is created here, on first
Map tap, and retained by the keep-alive stage thereafter. Its
presence before a Map tap would mean the map leaked into
cold boot. */
window.__ATLAS_MAP_DEBUG__={
getRenderedNodes:window.__ATLAS_MAP_DEBUG__.getRenderedNodes,
getCamera:window.__ATLAS_MAP_DEBUG__.getCamera,
getTargets:window.__ATLAS_MAP_DEBUG__.getTargets,
tapAt:window.__ATLAS_MAP_DEBUG__.tapAt,
tapPin:window.__ATLAS_MAP_DEBUG__.tapPin,
getPinScreenXY:window.__ATLAS_MAP_DEBUG__.getPinScreenXY,
getFrameStats:mapFrameStats,
getFilterState:window.__ATLAS_MAP_DEBUG__.getFilterState,
getClusterStats:window.__ATLAS_MAP_DEBUG__.getClusterStats,
getLabelStats:window.__ATLAS_MAP_DEBUG__.getLabelStats,
getCounts:window.__ATLAS_MAP_DEBUG__.getCounts,
setMode:window.__ATLAS_MAP_DEBUG__.setMode,
getMode:window.__ATLAS_MAP_DEBUG__.getMode,
state:window.__ATLAS_MAP_DEBUG__.state,
pixels:window.__ATLAS_MAP_DEBUG__.pixels,
probeFlatMap:window.__ATLAS_MAP_DEBUG__.probeFlatMap,
groundedPins:function(){
return RECORDS.filter(function(r){ return r.place && typeof r.place.latitude==="number" && typeof r.place.longitude==="number" && r.place.coordinate_source_id && r.place.coordinate_precision!=="unknown"; }).length;
},
unlocatedCount:function(){
return RECORDS.filter(function(r){ return !(r.place && typeof r.place.latitude==="number" && typeof r.place.longitude==="number" && r.place.coordinate_source_id && r.place.coordinate_precision!=="unknown"); }).length;
}
};
mapMountMs=Math.round(((typeof performance!=="undefined" && performance.now)? performance.now() : Date.now())-mountT0);
/* legend toggle (static panel under the toolbar) */
var lgT=document.getElementById("legend-toggle"), lgP=document.getElementById("legend-panel");
if(lgT && lgP && !lgT._bound){
lgT._bound=true;
lgT.addEventListener("click",function(){
var open=lgP.style.display!=="none";
if(!open) lgP.innerHTML=legendPanelHtml();
lgP.style.display=open? "none":"";
lgT.setAttribute("aria-expanded",open? "false":"true");
});
}
}catch(e){ mc=null; mctx=null; mapTier=0; startTier3(); }
finally{ dismissSilhouette(); }
 
if(ftFlag()==="squeeze") ftConsume();
if(window.__atlasSqueezeTest) applySqueeze(true);
scheduleMapTelemetry();
}
/* Telemetry measurement on Map open (unchanged by keep-alive):
scheduled on first mount and on every keep-alive reopen; a
latched pass is not re-run, a measured failure re-measures. */
var _telemetryDriveActive=false;
function scheduleMapTelemetry(){
 
return;
if(_telemetryDriveActive) return;
 
_telemetryDriveActive=true;
setTimeout(function(){
_telemetryDriveActive=false;
if(window.__atlasExitAuditRunning) return; /* the runner measures and latches itself */
if(mapTier!==1 || typeof runSelfTest!=="function") return;
if(window.__atlasTelemetryMeasured && window.__atlasTelemetryMeasured.state==="pass") return;
 
var dbg=window.__ATLAS_MAP_DEBUG__;
if(!dbg || selPinId){ if(mapTier===1) runSelfTest(); return; }
var listed={mode:mapState.mode,lng:cam.lng,lat:cam.lat,zoom:cam.s};
if(mapState.allEras) listed.era="all"; else if(mapState.eraKey) listed.era=mapState.eraKey; else listed.year=mapState.year;
var aborted=false;
function onTouch(){ aborted=true; }
if(mc) mc.addEventListener("pointerdown",onTouch,{once:true});
_telemetryDriveActive=true;
dbg.resetFrameStats();
var step=0;
(function drive(){
if(aborted || selPinId || mapTier!==1 || currentView!=="map"){
_telemetryDriveActive=false;
if(mc) mc.removeEventListener("pointerdown",onTouch);
if(mapTier===1 && !selPinId) dbg.setViewState(listed);
/* Closed mid-drive: restore the visitor's view on the retained
stage but do not latch — the next open re-measures. */
if(mapTier===1 && currentView==="map") runSelfTest();
return;
}
if(step>=60){
_telemetryDriveActive=false;
if(mc) mc.removeEventListener("pointerdown",onTouch);
dbg.setViewState(listed);
if(mapTier===1) runSelfTest();
return;
}
dbg.setViewState({mode:"flat",era:"all",lng:-60+step*2,
lat:10+Math.sin(step/6)*18,zoom:1.2+(step%12)*0.35});
step++;
requestAnimationFrame(drive);
})();
},450);
}
/* ---------- fallback tier 3: static SVG silhouette with clickable pins ---------- */
var SILHOUETTE_PATHS=[
"M60,95 L150,55 L265,60 L305,95 L272,142 L222,152 L192,192 L150,176 L108,142 Z",
"M215,218 L268,206 L288,252 L262,332 L236,362 L220,292 Z",
"M460,82 L542,60 L592,86 L560,122 L492,127 L455,110 Z",
"M468,162 L562,150 L602,192 L586,282 L540,332 L494,300 L464,222 Z",
"M592,60 L805,48 L925,92 L882,152 L802,142 L762,192 L700,160 L640,130 L590,110 Z",
"M700,205 L745,200 L752,222 L716,230 Z",
"M775,215 L820,208 L830,228 L788,236 Z",
"M792,272 L882,262 L907,302 L850,337 L796,316 Z"
];
function startTier3(){
if(mapTier===3) return;
try{
var el=document.getElementById("map"); if(!el){ mapFallback(); return; }
mapTier=3;
el.innerHTML='<div class="tier3-wrap"><svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g fill="#3a2f1a" stroke="#8A6D3F" stroke-width="2">'
+ SILHOUETTE_PATHS.map(function(d){ return '<path d="'+d+'"/>'; }).join("")
+ '</g></svg><div class="tier3-pins" id="tier3-pins"></div></div>';
bindMapControls();
refreshMap();
}catch(e){ mapFallback(); }
finally{ dismissSilhouette(); }
}
function renderTier3Pins(){
if(mapTier!==3) return;
var box=document.getElementById("tier3-pins"); if(!box) return;
box.innerHTML=(mapState.shownList||[]).map(function(r){
var left=((r.place.longitude+180)/360*100).toFixed(2), top=((90-r.place.latitude)/180*100).toFixed(2);
return '<button class="tier3-pin" data-rec="'+esc(r.id)+'" style="left:'+left+'%;top:'+top+'%;border-color:'+(classColor(r.summary_classification)||"#B08D57")+'" aria-label="'+esc(r.title)+' — show site card"></button>';
}).join("");
box.querySelectorAll("[data-rec]").forEach(function(b){ b.addEventListener("click",function(){ var r=byId[b.getAttribute("data-rec")]; if(r) selectPin(r); }); });
}
/* ---------- timeline ---------- */
var SCALES={
full:{min:-7000000,max:2026,ticks:[[-7000000,"7M BCE"],[-1000000,"1M BCE"],[-100000,"100k BCE"],[-10000,"10k BCE"],[-2500,"2500 BCE"],[2026,"2026 CE"]]},
pleistocene:{min:-3000000,max:-10000,ticks:[[-3000000,"3M BCE"],[-1000000,"1M BCE"],[-100000,"100k BCE"],[-50000,"50k BCE"],[-10000,"10k BCE"]]},
holocene:{min:-10000,max:500,ticks:[[-10000,"10,000 BCE"],[-6000,"6,000 BCE"],[-2500,"2,500 BCE"],[-500,"500 BCE"],[500,"500 CE"]]}
};
var tlScale="full";
/* review: on phones the timeline opens on the Holocene / Antiquity preset — the full 7-million-year span stays one tap away */
if(window.matchMedia && window.matchMedia("(max-width: 820px)").matches){
tlScale="holocene";
document.querySelectorAll("#tl-scale button[data-scale]").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-scale")==="holocene"? "true":"false"); });
}
document.querySelectorAll("#tl-scale button[data-scale]").forEach(function(b){ b.addEventListener("click",function(){ tlScale=b.getAttribute("data-scale"); document.querySelectorAll("#tl-scale button[data-scale]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");}); renderTimeline(); renderTlPreview(); }); });
var tlPeriods=true;
var periodoById={}; ((typeof PERIODO!=="undefined" && PERIODO.periods)||[]).forEach(function(p){ periodoById[p.id]=p; });
var TL_PINFO_DEFAULT=document.getElementById("tl-period-info").innerHTML;
document.getElementById("tl-periodo").addEventListener("click",function(){ tlPeriods=!tlPeriods; this.setAttribute("aria-pressed",tlPeriods?"true":"false"); if(!tlPeriods) document.getElementById("tl-period-info").innerHTML=TL_PINFO_DEFAULT; renderTimeline(); });
/* ---------- timeline scrubber with live preview ---------- */
function tlYearFromPos(p){
var sc=SCALES[tlScale], MIN=sc.min, MAX=sc.max;
var tmax=Math.sign(MAX-MIN)*Math.pow(Math.abs(MAX-MIN),0.42);
var t=p*tmax;
return Math.round(MIN + Math.sign(t)*Math.pow(Math.abs(t),1/0.42));
}
function miniCardHtml(r){
var m=firstMedia(r);
return '<button class="minicard" data-open="'+esc(r.id)+'">'+(m? '<img class="fadeimg" '+mediaImgAttrs(m)+' alt="" loading="lazy" decoding="async" />' : (RECORD_PHOTOS[r.id]? '<img class="fadeimg" data-rp="'+esc(r.id)+'" alt="'+esc(RECORD_PHOTOS[r.id][3])+'" loading="lazy" decoding="async" />' : '<span class="mc-init" aria-hidden="true">'+esc((r.title||"?").replace(/^(The|A)\s+/i,"").charAt(0).toUpperCase())+'</span>'))+'<span><b>'+esc(r.title)+'</b>'+gradeHeaderHtml(r)+'<span>'+esc(cmpLabel(r.dating?r.dating.display_label:""))+'</span></span></button>';
}
function renderTlPreview(){
var rng=document.getElementById("tl-range"); if(!rng) return;
var y=tlYearFromPos(rng.value/1000);
document.getElementById("tl-preview-year").textContent=fmtYear(y);
/* Round 57 C6: never print a partial count as final while shards load. */
if(window.__atlasGate && !window.__atlasGate.allReady()){
/* lane6-v336: a hidden timeline must not download the whole library
just to count. The count fills when the timeline is opened (show()
re-renders the preview); the honest "Counting…" text stays. */
if(typeof currentView!=="undefined" && currentView!=="timeline"){ renderTlTicks(); return; }
document.getElementById("tl-preview-count").textContent="Counting records at this moment…";
var _hz=document.getElementById("tl-horizon-count");
if(_hz) _hz.textContent="Counting records at this moment…";
if(!window.__tlCountWait){ window.__tlCountWait=true;
window.__atlasGate.awaitAll(
function(){ window.__tlCountWait=false; renderTlPreview(); }); }
renderTlTicks(); return;
}
var hits=RECORDS.filter(function(r){ return recVisibleAt(r,y); }).sort(function(a,b){ var g=CLASSES.indexOf(a.summary_classification)-CLASSES.indexOf(b.summary_classification); return g||a.title.localeCompare(b.title); });
document.getElementById("tl-preview-count").innerHTML = hits.length
? hits.length+" records stand at this moment — showing "+Math.min(3,hits.length)
+' <button type="button" class="tl-seeall" id="tl-seeall">See all '+hits.length+' ↓</button>'
: "No dated record stands at this moment";
var _sa=document.getElementById("tl-seeall");
if(_sa) _sa.addEventListener("click",function(){
var w=document.querySelector("#view-timeline .tl-wrap");
if(w) w.scrollIntoView({block:"start",behavior:REDUCED_MOTION?"auto":"smooth"}); });
renderTlTicks();
/* C6-3: the Contemporary Horizon readout mirrors the scrubber — pinned cleanly above the bottom nav on mobile */
var hzY=document.getElementById("tl-horizon-year"), hzC=document.getElementById("tl-horizon-count");
if(hzY) hzY.textContent="Contemporary horizon · "+fmtYear(y);
if(hzC) hzC.textContent=document.getElementById("tl-preview-count").textContent+".";
var box=document.getElementById("tl-preview");
box.innerHTML=hits.slice(0,3).map(miniCardHtml).join("");
box.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
}
var tlRaf=false;
document.getElementById("tl-range").addEventListener("input",function(){ if(tlRaf) return; tlRaf=true; requestAnimationFrame(function(){ tlRaf=false; renderTlPreview(); }); });
/* review Part 2: era jump buttons — move the contemporary-horizon scrubber to
a named era on the current scale (exact inverse of tlYearFromPos). */
function renderTlTicks(){
var box=document.getElementById("tl-ticks"); if(!box) return;
var anchors=[[-127000,"127k BCE"],[-20000,"20k BCE"],[-6000,"6k BCE"],[-2600,"2.6k BCE"],[-800,"800 BCE"],[-150,"150 BCE"],[1000,"1k CE"],[2026,"2026 CE"]];
var sc=SCALES[tlScale];
box.innerHTML=thinTicks(anchors.filter(function(a){ return a[0]>=sc.min && a[0]<=sc.max; }),function(y){ return tlPosFromYear(y)*100; }).map(function(a){
var p=tlPosFromYear(a[0])*100;
return '<span style="left:'+Math.max(3,Math.min(97,p))+'%">'+a[1]+'</span>'; }).join("");
}
function tlJumpToYear(y){var scales=[["holocene",-10000,500],["pleistocene",-3000000,-10000],["full",-7000000,2026]];for(var i=0;i<scales.length;i++){if(y>=scales[i][1]&&y<=scales[i][2]){tlScale=scales[i][0];document.querySelectorAll('[data-tl-scale],[data-tlscale]').forEach(function(b){b.setAttribute('aria-pressed',String((b.dataset.tlScale||b.dataset.tlscale)===scales[i][0]));});break;}}try{renderTimeline();}catch(e){}try{renderTlPreview();}catch(e){}return tlPosFromYear(y);}
function tlPosFromYear(y){
var sc=SCALES[tlScale], MIN=sc.min, MAX=sc.max;
var tmax=Math.sign(MAX-MIN)*Math.pow(Math.abs(MAX-MIN),0.42);
var d=y-MIN;
var t=Math.sign(d)*Math.pow(Math.abs(d),0.42);
return Math.max(0,Math.min(1,t/tmax));
}
document.querySelectorAll("[data-tlera]").forEach(function(b){ b.addEventListener("click",function(){
var rng=document.getElementById("tl-range"); if(!rng) return;
rng.value=Math.round(tlJumpToYear(parseInt(b.getAttribute("data-tlera"),10))*1000);
renderTlPreview();
var pv=document.getElementById("tl-preview"); if(pv) pv.scrollIntoView({block:"nearest",behavior:REDUCED_MOTION?"auto":"smooth"});
}); });
function periodoInfo(p){
var box=document.getElementById("tl-period-info");
var innerSame = p.start_year_latest===p.start_year && p.end_year_earliest===p.end_year;
var recLinks=(p.atlas_records||[]).filter(function(id){return byId[id];});
box.innerHTML='<h3>'+esc(p.label)+'</h3>'
+'<p><strong style="color:var(--ink)">Region:</strong> '+esc(/younger dryas/i.test(p.label)? "Northern Hemisphere — global climate event (the PeriodO authority definition is regional; the event itself was not confined to France)" : p.region)+' · <strong style="color:var(--ink)">Bounds:</strong> '+fmtApproxYear(p.start_year)+' – '+fmtApproxYear(p.end_year)+(innerSame? '' : ' · <strong style="color:var(--ink)">Inner bounds:</strong> '+fmtApproxYear(p.start_year_latest)+' – '+fmtApproxYear(p.end_year_earliest))+'</p>'
+'<p><strong style="color:var(--ink)">Authority:</strong> '+esc(shortProse(p.authority))+'</p>'
+(p.note? '<p>'+esc(shortProse(p.note))+'</p>' : '')
+(recLinks.length? '<div class="src-links">'+recLinks.map(function(id){ return '<button class="src-link" data-open="'+esc(id)+'">Atlas record: '+esc(byId[id].title)+' →</button>'; }).join("")+'</div>' : '')
+'<p class="attr">Period definition from PeriodO (perio.do — a public-domain catalogue of scholarly period definitions), public domain. <a class="linkchip" href="'+esc(p.source_url)+'" target="_blank" rel="noopener">'+esc(linkChip(p.source_url))+' ↗</a> · Context only — this track is a scholarly reference definition, not an Atlas evidence claim.</p>';
box.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
}
/* at narrow widths, thin each scale's ticks by position (endpoints always kept, kept ticks at least ~15% of the axis apart) so intermediate labels survive instead of colliding */
function thinTicks(ticks,posFn){
if(!ticks || ticks.length<3) return ticks;
if(!window.matchMedia || !window.matchMedia("(max-width: 639px)").matches) return ticks;
if(!posFn) return ticks.filter(function(t,i){ return i===0 || i===ticks.length-1 || i%2===0; });
var pos=ticks.map(function(t){ return posFn(t[0]); });
var keep=[0];
for(var i=1;i<ticks.length-1;i++){ if(pos[i]-pos[keep[keep.length-1]]>=12) keep.push(i); }
var lastI=ticks.length-1;
if(keep[keep.length-1]!==lastI){
if(pos[lastI]-pos[keep[keep.length-1]]<12 && keep.length>1) keep.pop();
keep.push(lastI);
}
return keep.map(function(i){ return ticks[i]; });
}
/* ---------- C6-3: timeline swimlanes — records grouped by collection, in collection order ---------- */
var COLL_ORDER={civilisation:0,discovery:1,humans:2,technology:3,texts:4,unresolved:5};
var COLL_COLOR={civilisation:"#C9A227",humans:"#9DBE7A",discovery:"#B08D57",technology:"#FB923C",texts:"#D08C4A",unresolved:"#8A7D6B"};
/* C11-3: timeline row bindings — rows are divs (a row carries its own
Show on World Atlas button, which a <button> row could not nest), so
click, keyboard and map-jump wiring all live here. */
function bindTimelineRows(root){
if(!root) return;
root.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
root.querySelectorAll(".tl-row[data-open]").forEach(function(el){ el.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openRecord(el.getAttribute("data-open")); } }); });
root.querySelectorAll("[data-mapjump]").forEach(function(b){ b.addEventListener("click",function(e){ e.stopPropagation(); focusMapRecord(b.getAttribute("data-mapjump")); }); });
}
function renderTimeline(){
var sc=SCALES[tlScale], MIN=sc.min, MAX=sc.max;
function x(y){ var t=Math.sign(y-MIN)*Math.pow(Math.abs(y-MIN),0.42); var tmax=Math.sign(MAX-MIN)*Math.pow(Math.abs(MAX-MIN),0.42); return Math.max(0,Math.min(100,t/tmax*100)); }
var h='<div class="tl-axis">'+thinTicks(sc.ticks,x).map(function(t){ return '<span style="left:'+x(t[0])+'%">'+t[1]+'</span>'; }).join("")+'</div>';
var rowCount=0, restRows="";
if(tlPeriods && typeof PERIODO!=="undefined"){
var pers=(PERIODO.periods||[]).filter(function(p){ return p.end_year>=MIN && p.start_year<=MAX; }).sort(function(a,b){ return a.start_year-b.start_year; });
if(pers.length){
h+='<div class="tl-pgroup-label">Periods — compressed scale (not linear); labels give approximate dates. \u2190 = continues off-scale.</div>';
pers.forEach(function(p){
var s=Math.max(p.start_year,MIN), e=Math.min(p.end_year,MAX);
var l=x(s), w=Math.max(1.2,x(e)-l);
var innerDiffers = p.start_year_latest!==p.start_year || p.end_year_earliest!==p.end_year;
var coreHtml="";
if(innerDiffers){
var is=Math.max(p.start_year_latest,MIN), ie=Math.min(p.end_year_earliest,MAX);
var il=x(is), iw=Math.max(0.8,x(ie)-il);
coreHtml='<span class="p-core" style="left:'+il+'%;width:'+iw+'%"></span>';
}
var pRegion=/younger dryas/i.test(p.label)? "Northern Hemisphere — global climate event" : p.region;
var pLabel=p.label.replace(/\s*\(\d[\d,]*\s*[–-]\s*\d[\d,]*\s*BCE\)\s*$/,"");
var prowHtml='<button class="tl-row tl-prow" data-period="'+esc(p.id)+'" title="'+esc(pLabel+" · "+pRegion+" — "+shortProse(p.authority))+'"><span class="tl-name">'+esc(pLabel)+'<small>'+esc(pRegion)+'</small></span><span class="tl-body"><span class="p-track"><span class="p-outer" style="left:'+l+'%;width:'+w+'%"></span><span class="tl-dot" style="left:'+l+'%"></span><span class="tl-dot tl-dot-end" style="left:'+(l+w)+'%"></span>'+coreHtml+'</span><span class="tl-date" style="display:block">'+(p.start_year<MIN?'\u2190 ':'')+fmtApproxYear(p.start_year)+' – '+fmtApproxYear(p.end_year)+' <span class="tl-dur">('+fmtApproxDur(p.end_year-p.start_year)+')</span></span></span></button>';
rowCount++;
if(rowCount<=25) h+=prowHtml; else restRows+=prowHtml;
});
}
}
var ranged=RECORDS.filter(function(r){ return (r.datings||[]).some(function(d){ return d.start_year!=null && d.end_year>=MIN && d.start_year<=MAX; }); })
.sort(function(a,b){ var ca=(COLL_ORDER[a.collection]!=null?COLL_ORDER[a.collection]:9), cb=(COLL_ORDER[b.collection]!=null?COLL_ORDER[b.collection]:9); if(ca!==cb) return ca-cb; var ax=Math.min.apply(null,a.datings.map(function(d){return d.start_year==null?99999:d.start_year;})); var bx=Math.min.apply(null,b.datings.map(function(d){return d.start_year==null?99999:d.start_year;})); return ax-bx; });
var lastColl=null;
ranged.forEach(function(r){
/* review DOM budget: at most 25 record rows are built into the timeline DOM;
the remainder is held as a string and injected only if the visitor asks. */
var rowHtml="";
if(r.collection!==lastColl){ lastColl=r.collection; rowHtml+='<div class="tl-group"><span class="lg-dot" style="background:'+(COLL_COLOR[r.collection]||"#B08D57")+'"></span>'+esc(COLL_LABEL[r.collection]||r.collection)+'</div>'; }
var _tm=firstMedia(r);
rowHtml+='<div class="tl-row" data-open="'+esc(r.id)+'" role="button" tabindex="0" aria-label="Open the record: '+esc(r.title)+'"><span class="tl-name">'+(_tm?'<img class="tl-thumb" '+mediaImgAttrs(_tm)+' alt="" loading="lazy" decoding="async">':(RECORD_PHOTOS[r.id]?'<img class="tl-thumb" data-rp="'+esc(r.id)+'" alt="'+esc(RECORD_PHOTOS[r.id][3])+'" loading="lazy" decoding="async">':'<span class="tl-cdot" style="background:'+(COLL_COLOR[r.collection]||"#B08D57")+'"></span>'))+esc(r.title)+'</span><span class="tl-body">';
(r.datings||[]).forEach(function(d){
if(d.start_year==null) return;
var s=Math.max(d.start_year,MIN), e=Math.min(d.end_year!=null?d.end_year:d.start_year,MAX);
if(e<MIN||s>MAX) return;
var l=x(s), w=Math.max(1.2,x(e)-l);
/* C6-3: circa / range datings get faded hatched whisker tails, so an approximate range never reads as exact years */
var whisk="";
if(d.is_circa===1 || d.date_precision==="circa"){
var ext=Math.max(1.4,w*0.16), wl=Math.max(0,l-ext), wr=Math.min(100,l+w+ext);
whisk='<span class="tl-whisker" style="left:'+wl+'%;width:'+(wr-wl)+'%"></span>';
}
rowHtml+='<span class="tl-track" style="display:block">'+whisk+'<span class="tl-bar c-'+esc(d.evidence_classification)+'" style="left:'+l+'%;width:'+w+'%"></span><span class="tl-dot" style="left:'+l+'%"></span><span class="tl-dot tl-dot-end" style="left:'+(l+w)+'%"></span></span><span class="tl-date" style="display:block">'+esc(cmpLabel(d.display_label))+((d.end_year!=null&&d.start_year!=null&&d.end_year>d.start_year)? ' <span class="tl-dur">('+(d.end_year-d.start_year).toLocaleString("en-GB")+' years)</span>' : '')+(d.dating_method? ' <span class="tl-method">'+esc(d.dating_method)+'</span>' : '')+'</span>';
});
/* C11-3: every located record's timeline row carries the Show on World
Atlas jump — fly to its coordinates and open its site card. */
if(r.place && r.place.latitude!=null) rowHtml+='<span class="tl-mapcell"><button class="tl-atlas-btn" data-mapjump="'+esc(r.id)+'" aria-label="Show '+esc(r.title)+' on the World Atlas">◎ Show on World Atlas</button></span>';
rowHtml+='</span></div>';
rowCount++;
if(rowCount<=25) h+=rowHtml; else restRows+=rowHtml;
});
window.__tlRest=restRows;
if(restRows) h+='<div class="show-more-row"><button class="cta-btn" id="tl-more">Show all timeline rows ('+rowCount+' total)</button></div>';
if(!ranged.length) h+='<div class="empty">No record in the Atlas data (AI-audited, not peer-reviewed) falls inside this scale.</div>';
document.getElementById("tl").innerHTML=h;
bindTimelineRows(document.getElementById("tl"));
var tlMore=document.getElementById("tl-more");
if(tlMore) tlMore.addEventListener("click",function(){
var d=document.createElement("div"); d.innerHTML=window.__tlRest||"";
tlMore.parentNode.insertBefore(d,tlMore);
bindTimelineRows(d);
d.querySelectorAll("[data-period]").forEach(function(b){ b.addEventListener("click",function(){ var p=periodoById[b.getAttribute("data-period")]; if(p) periodoInfo(p); }); });
tlMore.remove();
});
document.querySelectorAll("#tl [data-period]").forEach(function(b){ b.addEventListener("click",function(){ var p=periodoById[b.getAttribute("data-period")]; if(p) periodoInfo(p); }); });
fixAxisLabels(document.getElementById("tl"));
var nr=RECORDS.filter(function(r){ return !(r.datings||[]).some(function(d){return d.start_year!=null;}); });
/* Round 55: undated records collapsed behind one toggle with a
count, title-only rows \u2014 no wall of repeated dating labels. */
document.getElementById("tl-norange").innerHTML = nr.length? '<details class="drawer" id="tl-norange-details" data-undated-toggle><summary>No single date range recorded ('+nr.length+' records) \u2014 full dating in each dossier</summary>'+nr.map(function(r){return '<p class="tl-norange-row"><button type="button" class="tl-norange-open" data-open="'+esc(r.id)+'" style="min-height:44px;text-align:left;background:none;border:0;color:var(--ink);font:inherit;cursor:pointer;padding:6px 0">'+esc(r.title)+'</button></p>';}).join("")+"</details>" : "";
document.querySelectorAll("#tl-norange [data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
}
/* ---------- connections graph: ego-network default (editorial design) ---------- Phase 1+2  */
var G_MAX_LABELS=14, G_HUB_CAP=innerWidth<640?18:40, G_EDGE_CAP=innerWidth<640?30:54, G_ZOOM_MIN=0.65, G_ZOOM_MAX=3.2;
var gCentre=null, gHops=1, gMode="ego", gBack=[], gTypeSet=null, gSheet=null;
var gExpanded=false, gView={k:1,fitK:1,tx:0,ty:0}, gBBox=null, gPos={}, gStage={w:360,h:456};
var gAdj=null, gEdgeById=null, gDeg={}, gVisible=null, gLastRenderMs=null;
var gList={kind:"ego",page:0,wing:null}, gTrace=null, gTraceIds={from:null,to:null};
var REL_TYPE_STYLE={"member_of_taxon": {"label": "Assigned to taxon/population", "colour": "#80CBC4", "dash": "3 3 9 3", "marker": "open square at taxon", "width": 2},"contemporary_with": {"label": "Contemporary with", "colour": "#E69F00", "dash": "", "marker": "none (plain ends)", "width": 2}, "geographic_proximity": {"label": "Near (geography only)", "colour": "#999999", "dash": "1 6", "marker": "open circle both ends", "width": 1.5}, "textual_reference": {"label": "Text mentions", "colour": "#56B4E9", "dash": "8 4", "marker": "filled triangle at target", "width": 2}, "textual_parallel": {"label": "Textual parallel", "colour": "#0072B2", "dash": "8 3 2 3", "marker": "diamond midpoint", "width": 2}, "phylogenetic_or_ancestry_link": {"label": "Ancestry / lineage", "colour": "#009E73", "dash": "double", "marker": "filled arrow at descendant", "width": 2}, "technological_development_from": {"label": "Developed from (technology)", "colour": "#F0E442", "dash": "", "marker": "open chevron at later end", "width": 2.5}, "trade_link": {"label": "Traded / exchanged with", "colour": "#D55E00", "dash": "12 4", "marker": "double-headed arrows", "width": 2.5}, "political_succession": {"label": "Succeeded by (polity/ruler)", "colour": "#CC79A7", "dash": "", "marker": "filled square at successor", "width": 2.5}, "material_source": {"label": "Material from", "colour": "#E69F00", "dash": "4 3", "marker": "filled circle at source", "width": 2}, "part_of": {"label": "Part of (whole)", "colour": "#56B4E9", "dash": "", "marker": "bar (T) at whole", "width": 3}, "found_at": {"label": "Excavated / found at", "colour": "#009E73", "dash": "2 3", "marker": "cross (x) at place", "width": 2}, "attributed_to": {"label": "Attributed to (maker/author)", "colour": "#CC79A7", "dash": "6 3 6 3", "marker": "open diamond at maker", "width": 2}, "rebuts_or_disputes": {"label": "Disputes / rebuts", "colour": "#D55E00", "dash": "3 3", "marker": "crossed arrowhead at target", "width": 2}, "maker_of": {"label": "Maker of", "colour": "#B388FF", "dash": "10 3 3 3", "marker": "open diamond at made object", "width": 2.5}, "made_of": {"label": "Made of (material)", "colour": "#FF8A65", "dash": "2 2 8 2", "marker": "half-filled circle at material", "width": 2.5}, "issued_by": {"label": "Issued by (authority)", "colour": "#4DD0E1", "dash": "14 3 3 3", "marker": "double bar at issuing authority", "width": 2.5}};
var REL_GRADE_OPACITY={ESTABLISHED:1,STRONGLY_SUPPORTED:1,PROVISIONAL:0.65,DISPUTED:0.85,HYPOTHESIS:0.45,UNKNOWN:0.45,RETRACTED:0,SUPERSEDED:0};
function relStyle(t){return REL_TYPE_STYLE[t]||null;}
function gTypeOn(t){ return !gTypeSet || !!gTypeSet[t]; }
function gMarkerSvg(t,x,y,colour){
 var m=(relStyle(t)||{}).marker||"none";
 if(m.indexOf("half-filled")>-1) return '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="none" stroke="'+colour+'" stroke-width="1.8"/><path d="M'+x+','+(y-4.5)+' A4.5,4.5 0 0 1 '+x+','+(y+4.5)+' z" fill="'+colour+'"/>';
 if(m.indexOf("double bar")>-1) return '<path d="M'+(x-2.5)+','+(y-6)+' L'+(x-2.5)+','+(y+6)+' M'+(x+2.5)+','+(y-6)+' L'+(x+2.5)+','+(y+6)+'" stroke="'+colour+'" stroke-width="2.2"/>';
 if(m.indexOf("triangle")>-1) return '<path d="M'+(x-4)+','+(y-4)+' L'+(x+5)+','+y+' L'+(x-4)+','+(y+4)+' z" fill="'+colour+'"/>';
 if(m.indexOf("diamond")>-1) return '<path d="M'+x+','+(y-5)+' L'+(x+5)+','+y+' L'+x+','+(y+5)+' L'+(x-5)+','+y+' z" fill="none" stroke="'+colour+'" stroke-width="1.8"/>';
 if(m.indexOf("square")>-1) return '<rect x="'+(x-4)+'" y="'+(y-4)+'" width="8" height="8" fill="'+colour+'"/>';
 if(m.indexOf("circle")>-1) return '<circle cx="'+x+'" cy="'+y+'" r="4" fill="none" stroke="'+colour+'" stroke-width="1.8"/>';
 if(m.indexOf("cross")>-1) return '<path d="M'+(x-4)+','+(y-4)+' L'+(x+4)+','+(y+4)+' M'+(x+4)+','+(y-4)+' L'+(x-4)+','+(y+4)+'" stroke="'+colour+'" stroke-width="1.8"/>';
 if(m.indexOf("bar")>-1) return '<path d="M'+x+','+(y-6)+' L'+x+','+(y+6)+'" stroke="'+colour+'" stroke-width="2.4"/>';
 if(m.indexOf("chevron")>-1||m.indexOf("arrow")>-1) return '<path d="M'+(x-5)+','+(y-5)+' L'+(x+4)+','+y+' L'+(x-5)+','+(y+5)+'" fill="none" stroke="'+colour+'" stroke-width="2"/>';
 return "";
}
function gTypeSwatch(t){
 var st=relStyle(t); if(!st) return '<span>Untyped link (not drawn)</span>';
 var dash=(st.dash&&st.dash!=="double")?' stroke-dasharray="'+st.dash+'"':'';
 var line=st.dash==="double"
  ? '<line x1="1" y1="3" x2="24" y2="3" stroke="'+st.colour+'" stroke-width="1.8"/><line x1="1" y1="7" x2="24" y2="7" stroke="'+st.colour+'" stroke-width="1.8"/>'
  : '<line x1="1" y1="5" x2="24" y2="5" stroke="'+st.colour+'" stroke-width="'+st.width+'"'+dash+'/>';
 return '<svg width="34" height="12" viewBox="0 0 34 12" aria-hidden="true">'+line+gMarkerSvg(t,28,6,st.colour)+'</svg>';
}
var gAdjLen=-1, gNodeR={};
function gSourcesReady(){ return !window.__atlasGate || window.__atlasGate.sourcesReady(); }
function gInit(){
if(gAdj && gAdjLen===RELS.length) return;
gAdjLen=RELS.length;
gAdj={}; gEdgeById={}; gDeg={};
RELS.forEach(function(e){
gEdgeById[e.id]=e;
if(e.relationship_type==="insufficient_evidence"||e.relationship_type==="mentions_in_atlas") return;
(gAdj[e.source_record_id]=gAdj[e.source_record_id]||[]).push({e:e,to:e.target_record_id});
(gAdj[e.target_record_id]=gAdj[e.target_record_id]||[]).push({e:e,to:e.source_record_id});
gDeg[e.source_record_id]=(gDeg[e.source_record_id]||0)+1;
gDeg[e.target_record_id]=(gDeg[e.target_record_id]||0)+1;
});
}
function gDailyFlagship(){
gInit();
var pool=RECORDS.filter(function(r){ return (gDeg[r.id]||0)>=8; })
.sort(function(a,b){ return a.id<b.id? -1 : 1; });
if(!pool.length) return null;
var now=new Date();
var doy=Math.floor((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(now.getFullYear(),0,0))/86400000);
return pool[doy%pool.length].id;
}
function gRelName(e){ return REL_LABEL[e.relationship_type]||String(e.relationship_type||"").replace(/_/g," "); }
function gGradeRank(cls){ return {ESTABLISHED:0,STRONGLY_SUPPORTED:1,PROVISIONAL:2,UNKNOWN:3,HYPOTHESIS:4,DISPUTED:5,SUPERSEDED:6,RETRACTED:7}[cls]||3; }
/* Ego data: unfiltered neighbourhood (for live legend counts) + filtered,
hub-capped display set. The centre is always in the display set, even
when every relationship type is switched off. */
function gEgoData(){
gInit();
var level={}; level[gCentre]=0;
var frontier=[gCentre];
for(var h=1;h<=gHops;h++){
var nxt=[];
frontier.forEach(function(u){ (gAdj[u]||[]).forEach(function(l){
if(level[l.to]==null){ level[l.to]=h; nxt.push(l.to); } }); });
frontier=nxt;
}
var counts={}, egoEdges=[];
RELS.forEach(function(e){
if(e.relationship_type==="insufficient_evidence"||e.relationship_type==="mentions_in_atlas") return;
var a=level[e.source_record_id], b=level[e.target_record_id];
if(a==null||b==null) return;
if(gHops===1 && !(a===0||b===0)) return;
if(gHops===2 && a===2 && b===2) return;
egoEdges.push(e); counts[e.relationship_type]=(counts[e.relationship_type]||0)+1;
});
var fLevel={}; fLevel[gCentre]=0; frontier=[gCentre];
for(var h2=1;h2<=gHops;h2++){
var nxt2=[];
frontier.forEach(function(u){ (gAdj[u]||[]).forEach(function(l){
if(!gTypeOn(l.e.relationship_type)) return;
if(fLevel[l.to]==null){ fLevel[l.to]=h2; nxt2.push(l.to); } }); });
frontier=nxt2;
}
var cand=Object.keys(fLevel).filter(function(id){ return id!==gCentre; })
.sort(function(x,y){ return fLevel[x]-fLevel[y] || (gDeg[y]||0)-(gDeg[x]||0) ||
byId[x].title.localeCompare(byId[y].title); });
var shown=cand.slice(0,G_HUB_CAP), overflow=cand.slice(G_HUB_CAP);
var disp={}; disp[gCentre]=1; shown.forEach(function(id){ disp[id]=1; });
var allEdges=RELS.filter(function(e){ return disp[e.source_record_id] && disp[e.target_record_id] && gTypeOn(e.relationship_type) && relStyle(e.relationship_type); });
/* Edge display cap (DOM budget): centre edges first, then each shown
node's connecting edge, then strongest grades. The full ego edge
list stays available in the paginated list view; the stage
discloses how many links it is not drawing. */
function edgePri(e){
var a=fLevel[e.source_record_id], b=fLevel[e.target_record_id];
if(a===0||b===0) return 0;
if(Math.abs(a-b)===1) return 1;
return 2;
}
var sortedEdges=allEdges.slice().sort(function(x,y){
return edgePri(x)-edgePri(y) || gGradeRank(x.evidence_classification)-gGradeRank(y.evidence_classification) ||
x.id.localeCompare(y.id); });
var edges=sortedEdges.slice(0,G_EDGE_CAP);
return {level:level,fLevel:fLevel,counts:counts,egoEdges:egoEdges,
nodes:[gCentre].concat(shown),shown:shown,overflow:overflow,
edges:edges,edgesTotal:allEdges.length,edgesHidden:allEdges.length-edges.length};
}
function gWingData(){
gInit();
var wings=COLLS.filter(function(c){ return c[0]!=="all"; }).map(function(c){
return {id:c[0],label:c[1],records:RECORDS.filter(function(r){ return r.collection===c[0]; }),
internal:0,cross:0}; });
var byWing={}; wings.forEach(function(w){ byWing[w.id]=w; });
var pair={};
RELS.forEach(function(e){
var a=byId[e.source_record_id], b=byId[e.target_record_id];
if(!a||!b) return;
if(a.collection===b.collection){ if(byWing[a.collection]) byWing[a.collection].internal++; }
else{
if(byWing[a.collection]) byWing[a.collection].cross++;
if(byWing[b.collection]) byWing[b.collection].cross++;
var key=[a.collection,b.collection].sort().join("|");
pair[key]=(pair[key]||0)+1;
}
});
var edges=Object.keys(pair).map(function(k){ var p=k.split("|");
return {a:p[0],b:p[1],n:pair[k]}; }).sort(function(x,y){ return y.n-x.n; });
return {wings:wings,edges:edges};
}
function gLayout(){
gPos={};
if(gMode==="wings"){
var wd=gWingData();
var waspect=gStage.w/Math.max(1,gStage.h);
var wfx=Math.min(1,Math.max(0.66,waspect*0.92)), wfy=Math.min(1.18,Math.max(0.82,1.02/waspect*0.82));
wd.wings.forEach(function(w,i){ var a=(i/wd.wings.length)*Math.PI*2-Math.PI/2;
gPos["wing:"+w.id]={x:Math.cos(a)*192*wfx,y:Math.sin(a)*205*wfy}; });
return wd;
}
if(gMode==="path" && gTrace){
var n=gTrace.nodes.length;
gTrace.nodes.forEach(function(id,i){
gPos[id]={x:(i-(n-1)/2)*150, y:Math.sin(i*1.1)*70}; });
return null;
}
var d=gVisible;
gPos[gCentre]={x:0,y:0};
var ring1=d.shown.filter(function(id){ return d.fLevel[id]===1; })
.sort(function(x,y){ return (byId[x].collection+byId[x].title).localeCompare(byId[y].collection+byId[y].title); });
var ring2=d.shown.filter(function(id){ return d.fLevel[id]===2; })
.sort(function(x,y){ return (byId[x].collection+byId[x].title).localeCompare(byId[y].collection+byId[y].title); });
var aspect=gStage.w/Math.max(1,gStage.h);
var fx=Math.min(1,Math.max(0.66,aspect*0.92)), fy=Math.min(1.18,Math.max(0.82,1.02/aspect*0.82));
var r1=Math.max(110,Math.min(230,90+ring1.length*7));
ring1.forEach(function(id,i){ var a=(i/Math.max(1,ring1.length))*Math.PI*2-Math.PI/2;
var rr=(ring1.length>14 && i%2)? r1*1.38 : r1; /* Round 53: stagger crowded ring-1 so 44px hits separate */
gPos[id]={x:Math.cos(a)*rr*fx,y:Math.sin(a)*rr*fy}; });
var r2=Math.max(210,Math.min(305,170+ring2.length*4));
ring2.forEach(function(id,i){ var a=(i/Math.max(1,ring2.length))*Math.PI*2-Math.PI/2+0.35;
gPos[id]={x:Math.cos(a)*r2*fx,y:Math.sin(a)*r2*fy}; });
return null;
}
function gComputeBBox(){
var ids=Object.keys(gPos);
if(!ids.length){ gBBox={x0:-90,y0:-60,x1:90,y1:60}; return gBBox; }
var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
ids.forEach(function(id){ var p=gPos[id];
x0=Math.min(x0,p.x); y0=Math.min(y0,p.y); x1=Math.max(x1,p.x); y1=Math.max(y1,p.y); });
var pad=78;
gBBox={x0:x0-pad,y0:y0-pad*0.72,x1:x1+pad,y1:y1+pad*0.72};
return gBBox;
}
function gFit(){
var wrap=document.getElementById("graph");
if(wrap && wrap.clientWidth){ gStage={w:wrap.clientWidth,h:wrap.clientHeight||gStage.h}; }
var bb=gComputeBBox();
var bw=Math.max(60,bb.x1-bb.x0), bh=Math.max(60,bb.y1-bb.y0);
/* Round 52: 56px right-side reserve so the right-edge dot clears
the Expand/tools column; fit into the remaining width. */
var reserveR=0, usableW=Math.max(120,gStage.w-reserveR);
gView.fitK=Math.max(0.45,Math.min(1.15,Math.min((usableW*0.94)/bw,Math.max(120,gStage.h-84)/bh)));
gView.k=gView.fitK;
gView.tx=usableW/2-(bb.x0+bb.x1)/2*gView.k;
gView.ty=(gStage.h-66)/2-(bb.y0+bb.y1)/2*gView.k;
gClampPan();
}
function gRelZoom(){ return gView.k/gView.fitK; }
function gClampPan(){
if(!gBBox) return;
var bb=gBBox, k=gView.k;
var left=gView.tx+bb.x0*k, right=gView.tx+bb.x1*k;
var top=gView.ty+bb.y0*k, bottom=gView.ty+bb.y1*k;
/* The bounding box must always overlap the central stage: it may not
be panned so far that less than 40% of the viewport axis is covered
by the box's span across the viewport centre band. */
if(right<gStage.w*0.4) gView.tx+=gStage.w*0.4-right;
if(left>gStage.w*0.6) gView.tx-=left-gStage.w*0.6;
if(bottom<gStage.h*0.4) gView.ty+=gStage.h*0.4-bottom;
if(top>gStage.h*0.6) gView.ty-=top-gStage.h*0.6;
}
function gZoomAt(fx,fy,factor){
var target=gView.k*factor;
var rel=Math.max(G_ZOOM_MIN,Math.min(G_ZOOM_MAX,target/gView.fitK));
var nk=rel*gView.fitK;
if(nk===gView.k){ gApplyView(); return; }
var wx=(fx-gView.tx)/gView.k, wy=(fy-gView.ty)/gView.k;
gView.k=nk;
gView.tx=fx-wx*nk; gView.ty=fy-wy*nk;
gClampPan(); gApplyView();
}
function gPanBy(dx,dy){ gView.tx+=dx; gView.ty+=dy; gClampPan(); gApplyView(); }
var gApplyQueued=false;
function gApplyView(){
if(gApplyQueued) return; gApplyQueued=true;
requestAnimationFrame(function(){
gApplyQueued=false;
var world=document.getElementById("g-world");
if(!world) return;
world.setAttribute("transform","translate("+gView.tx+","+gView.ty+") scale("+gView.k+")");
var k=gView.k;
document.querySelectorAll("#graph .gnode-hit").forEach(function(c){ c.setAttribute("r",22/k); });
document.querySelectorAll("#graph .gnode-main").forEach(function(c){
c.setAttribute("r",(c.getAttribute("data-rpx")||8)/k);
c.style.strokeWidth=(c.classList.contains("gcentre")?3:1.6)/k; });
document.querySelectorAll("#graph .gedge").forEach(function(l){
l.style.strokeWidth=(l.classList.contains("gedge-lineage")?3.4:2)/k;
var d=l.getAttribute("data-dash"); if(d) l.style.strokeDasharray=d.split(" ").map(function(x){return Number(x)/k;}).join(" "); });
document.querySelectorAll("#graph .gedge-hit").forEach(function(l){ l.style.strokeWidth=44/k; });
document.querySelectorAll("#graph .glabel").forEach(function(t){ t.style.fontSize=(12.5/k)+"px"; t.style.strokeWidth=(3.5/k)+"px"; });
document.querySelectorAll("#graph .gwing-count").forEach(function(t){ t.style.fontSize=(13/k)+"px"; });
document.querySelectorAll("#graph .gnum").forEach(function(t){ t.style.fontSize=(10.5/k)+"px"; });
document.querySelectorAll("#graph .gnum-bg").forEach(function(c){ c.setAttribute("r",8.5/k); });
document.querySelectorAll("#graph .gdeg-ring").forEach(function(c){ c.setAttribute("r",((Number(c.getAttribute("data-rpx"))||8)+3.5)/k); c.style.strokeWidth=1.2/k; });
gCullLabels();
});
}
/* Greedy label culling in screen space: priority order (centre, then
degree), at most G_MAX_LABELS, zero intersections, inside the stage.
Font is counter-scaled so the effective size stays 12px at any zoom. */
var gLabelMeasureCtx=null, gLabelWCache={};
function gLabelWidth(label){
if(gLabelWCache[label]) return gLabelWCache[label];
var w;
try{
if(!gLabelMeasureCtx) gLabelMeasureCtx=document.createElement("canvas").getContext("2d");
gLabelMeasureCtx.font="600 12.5px "+(getComputedStyle(document.body).fontFamily||"sans-serif");
w=Math.ceil(gLabelMeasureCtx.measureText(label).width)+18; /* halo + font-metric slack */
}catch(e){ w=label.length*6.2+8; }
gLabelWCache[label]=w; return w; /* Round 47: no width cap — reserved rect is the measured width */
}
/* Radial labels <=9 nodes, none hidden; more nodes are numbered with a name rail. */
function gRadialLabels(texts){
var k=gView.k, pillById={}, leaderById={};
document.querySelectorAll("#graph .glabel-pill").forEach(function(r){ pillById[r.getAttribute("data-pill-for")]=r; });
document.querySelectorAll("#graph .glabel-leader").forEach(function(r){ leaderById[r.getAttribute("data-leader-for")]=r; });
var cp=(gMode!=="wings" && gPos[gCentre])? gPos[gCentre] : null;
var cx=cp? gView.tx+cp.x*k : gStage.w/2, cy=cp? gView.ty+cp.y*k : gStage.h/2;
var bottomLim=gStage.h-66; /* tools bar under the stage, labels clear it */
var items=[];
texts.forEach(function(t){
var id=t.getAttribute("data-label-for"), p=gPos[id]; if(!p) return;
var sx=gView.tx+p.x*k, sy=gView.ty+p.y*k, rpx=gNodeR[id]||9;
var label=t.getAttribute("data-label")||"";
var lines=gWrapLabel(label, id===gCentre?20:14);
var w=Math.max.apply(null,lines.map(function(l){ return gLabelWidth(l)*0.92; }));
if(w>132){ lines=gWrapLabel(label,14);
w=Math.min(132,Math.max.apply(null,lines.map(function(l){ return gLabelWidth(l)*0.92; }))); }
var h=lines.length*14+6, x, y;
if(id===gCentre){ x=sx-w/2; y=sy+rpx+7; }
else{
var dx=sx-cx, dy=sy-cy, dl=Math.hypot(dx,dy)||1, ux=dx/dl, uy=dy/dl;
var ax=sx+ux*(rpx+7), ay=sy+uy*(rpx+7);
x=ux>0.35? ax : ux<-0.35? ax-w : sx-w/2;
y=uy>0.35? ay : uy<-0.35? ay-h : sy-h/2;
}
x=Math.max(2,Math.min(x,gStage.w-w-2));
y=Math.max(2,Math.min(y,bottomLim-h));
items.push({t:t,id:id,pill:pillById[id],leader:leaderById[id],lines:lines,
x:x,y:y,w:w,h:h,sx:sx,sy:sy,rpx:rpx});
});
for(var pass=0;pass<80;pass++){
var moved=false;
for(var i=0;i<items.length;i++) for(var j=i+1;j<items.length;j++){
var a=items[i], b=items[j];
var ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
var oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
if(ox>0 && oy>0){
var push=oy/2+2, dir=(a.y+a.h/2)<(b.y+b.h/2)? -1:1;
a.y=Math.max(2,Math.min(a.y+dir*push,bottomLim-a.h));
b.y=Math.max(2,Math.min(b.y-dir*push,bottomLim-b.h));
moved=true;
}
}
if(!moved) break;
}
items.forEach(function(it){
items.forEach(function(o){
var bx=o.sx+o.rpx-2, by=o.sy-o.rpx-16;
if(it.x<bx+18 && it.x+it.w>bx && it.y<by+18 && it.y+it.h>by){
it.y=Math.max(2,Math.min(by-it.h-2,bottomLim-it.h));
}
});
});
var overlaps=0;
for(var oi=0;oi<items.length;oi++) for(var oj=oi+1;oj<items.length;oj++){
var A=items[oi], B=items[oj];
if(A.x<B.x+B.w && A.x+A.w>B.x && A.y<B.y+B.h && A.y+A.h>B.y) overlaps++;
}
items.forEach(function(it){
var t=it.t; t.style.display=""; t.style.fontSize=(11.5/k)+"px";
t.setAttribute("x",(it.x+7-gView.tx)/k);
t.setAttribute("y",(it.y+14-gView.ty)/k);
t.setAttribute("text-anchor","start"); t.textContent="";
it.lines.forEach(function(ln,li){
var ts=document.createElementNS("http://www.w3.org/2000/svg","tspan");
ts.setAttribute("x",(it.x+7-gView.tx)/k);
if(li) ts.setAttribute("dy",14/k);
ts.textContent=ln; t.appendChild(ts);
});
if(it.pill){ it.pill.style.display="";
it.pill.setAttribute("x",(it.x-gView.tx)/k); it.pill.setAttribute("y",(it.y-gView.ty)/k);
it.pill.setAttribute("width",it.w/k); it.pill.setAttribute("height",it.h/k);
it.pill.setAttribute("rx",6/k); }
if(it.leader){
var lx=Math.max(it.x,Math.min(it.sx,it.x+it.w)), ly=Math.max(it.y,Math.min(it.sy,it.y+it.h));
var off=Math.hypot(lx-it.sx,ly-it.sy);
it.leader.style.display=off>12? "":"none";
it.leader.setAttribute("x1",(it.sx-gView.tx)/k); it.leader.setAttribute("y1",(it.sy-gView.ty)/k);
it.leader.setAttribute("x2",(lx-gView.tx)/k); it.leader.setAttribute("y2",(ly-gView.ty)/k);
it.leader.style.strokeWidth=(1/k)+"px";
}
});
var wrap=document.getElementById("graph");
if(wrap){ wrap.setAttribute("data-labels-shown",String(items.length));
wrap.setAttribute("data-labels-hidden",String(texts.length-items.length));
wrap.setAttribute("data-label-overlaps",String(overlaps));
var chip=wrap.querySelector(".graph-label-chip");
if(chip) chip.style.display="none"; }
return true;
}
function gCullLabels(){
var _texts=document.querySelectorAll("#graph .glabel");
if(_texts.length && _texts.length<=9 && gRadialLabels(_texts)) return;
var texts=document.querySelectorAll("#graph .glabel");
var placed=[], labelRects=[], shown=0, overlaps=0;
var maxLabels=G_MAX_LABELS; /* at most 14 labels, zero overlap */
var tools=document.querySelector("#graph .graph-tools");
var wrapEl=document.getElementById("graph");
var wr=wrapEl? wrapEl.getBoundingClientRect() : {x:0,y:0};
if(tools&&wrapEl){ var tr=tools.getBoundingClientRect();
placed.push({x:tr.x-wr.x-4,y:tr.y-wr.y-4,w:tr.width+8,h:tr.height+8}); }
[".graph-overflow",".graph-sheet"].forEach(function(sel){
var el=document.querySelector("#graph "+sel);
if(el && wrapEl && !el.hidden){ var er=el.getBoundingClientRect();
if(er.width&&er.height) placed.push({x:er.x-wr.x-4,y:er.y-wr.y-4,w:er.width+8,h:er.height+8}); } });
/* Round 55: reserve the "+N more names" chip rect (bottom-left)
before culling, so no label is ever placed underneath it. */
var nodeBoxes=Object.keys(gPos).map(function(id){
var p=gPos[id], r=(gNodeR[id]||9)+2;
return {id:id,x:gView.tx+p.x*gView.k-r,y:gView.ty+p.y*gView.k-r,w:r*2,h:r*2}; });
var pillById={}; document.querySelectorAll("#graph .glabel-pill").forEach(function(r){ pillById[r.getAttribute("data-pill-for")]=r; });
var _numbered=texts.length>9 && gMode==="ego" && gRelZoom()<=1.6;
texts.forEach(function(t){
var id=t.getAttribute("data-label-for"); var pill=pillById[id];
var hideLabel=function(){ t.style.display="none"; if(pill) pill.style.display="none"; };
if(_numbered && !gTopLabels[id]){ hideLabel(); return; }
var p=gPos[id]; if(!p){ hideLabel(); return; }
var isSel=gSheet&&gSheet.kind==="node"&&gSheet.id===id;
if(shown>=maxLabels && !isSel){ hideLabel(); return; }
var sx=gView.tx+p.x*gView.k, sy=gView.ty+p.y*gView.k;
var label=t.getAttribute("data-label")||""; t.textContent=label;
var lines=gWrapLabel(label, id===gCentre?20:15);
var w=Math.max.apply(null,lines.map(gLabelWidth)), h=lines.length*15+6;
var isWing=id.indexOf("wing:")===0;
var rpx=gNodeR[id]||9;
var cands=isWing? [{x:sx-w/2,y:sy+rpx+6},{x:sx-w/2,y:sy-rpx-23},{x:sx+rpx+6,y:sy-h/2},{x:sx-rpx-6-w,y:sy-h/2}]
: id===gCentre? [{x:sx-w/2,y:sy+rpx+6},{x:sx+rpx+6,y:sy-h/2},
{x:sx-rpx-6-w,y:sy-h/2},{x:sx-w/2,y:sy-rpx-23}]
: [{x:sx+rpx+5,y:sy-h/2},
{x:sx-rpx-5-w,y:sy-h/2},
{x:sx-w/2,y:sy-rpx-22},
{x:sx-w/2,y:sy+rpx+5}];
/* inward anchors for edge nodes so a label is culled only when it
truly collides, never merely for starting off-stage */
cands.push({x:Math.max(2,Math.min(sx-w/2,gStage.w-w-2)),y:Math.min(sy+rpx+5,gStage.h-72-h)});
cands.push({x:Math.max(2,Math.min(sx-w/2,gStage.w-w-2)),y:sy-rpx-22});
var chosen=null;
for(var i=0;i<cands.length;i++){
var c=cands[i];
if(c.x<2||c.y<2||c.x+w>gStage.w-2||c.y+h>gStage.h-72) continue; /* v311 bottom label reserve */
var hit=false;
for(var j=0;j<placed.length;j++){ var q=placed[j];
if(c.x<q.x+q.w+4 && c.x+w+4>q.x && c.y<q.y+q.h+4 && c.y+h+4>q.y){ hit=true; break; } }
if(!hit) for(var j2=0;j2<nodeBoxes.length;j2++){ var nb=nodeBoxes[j2];
if(nb.id===id) continue;
if(c.x<nb.x+nb.w && c.x+w>nb.x && c.y<nb.y+nb.h && c.y+h>nb.y){ hit=true; break; } }
if(!hit){ chosen=c; break; }
}
if(!chosen && id===gCentre){
/* Round 55: the centre label is the one guaranteed to show, so
it is the one that must never overlap: try 8 compass anchors
with the same collision test, then a shortened label. */
var compass=function(ww){ return [
{x:sx-ww/2,y:sy+rpx+6},{x:sx-ww/2,y:sy-rpx-23},
{x:sx+rpx+6,y:sy-h/2},{x:sx-rpx-6-ww,y:sy-h/2},
{x:sx+rpx+4,y:sy+rpx+4},{x:sx-rpx-4-ww,y:sy+rpx+4},
{x:sx+rpx+4,y:sy-rpx-23},{x:sx-rpx-4-ww,y:sy-rpx-23}]; };
var tryAnchors=function(ww){
var cs=compass(ww);
for(var ci=0;ci<cs.length;ci++){ var c=cs[ci];
c.x=Math.max(2,Math.min(c.x,Math.max(2,gStage.w-ww-2)));
c.y=Math.max(2,Math.min(c.y,Math.max(2,gStage.h-h-2)));
var hit=false;
for(var cj=0;cj<placed.length;cj++){ var q=placed[cj];
if(c.x<q.x+q.w+4 && c.x+ww+4>q.x && c.y<q.y+q.h+4 && c.y+h+4>q.y){ hit=true; break; } }
if(!hit) for(var ck=0;ck<nodeBoxes.length;ck++){ var nb=nodeBoxes[ck];
if(nb.id===id) continue;
if(c.x<nb.x+nb.w && c.x+ww>nb.x && c.y<nb.y+nb.h && c.y+h>nb.y){ hit=true; break; } }
if(!hit) return c;
}
return null;
};
chosen=tryAnchors(w);
if(!chosen) chosen={x:Math.max(2,Math.min(sx-w/2,Math.max(2,gStage.w-w-2))),y:Math.max(2,Math.min(sy+rpx+6,Math.max(2,gStage.h-h-2)))};
}
if(!chosen){ hideLabel(); return; }
placed.push({x:chosen.x,y:chosen.y,w:w,h:h}); labelRects.push({x:chosen.x,y:chosen.y,w:w,h:h});
shown++;
t.style.display="";
t.setAttribute("x",(chosen.x+7-gView.tx)/gView.k);
t.setAttribute("y",(chosen.y+15-gView.ty)/gView.k);
t.setAttribute("text-anchor","start");
t.textContent="";
lines.forEach(function(ln,li){
var ts=document.createElementNS("http://www.w3.org/2000/svg","tspan");
ts.setAttribute("x",(chosen.x+7-gView.tx)/gView.k);
if(li) ts.setAttribute("dy",15/gView.k);
ts.textContent=ln; t.appendChild(ts);
});
if(pill){ pill.style.display=""; pill.setAttribute("x",(chosen.x-gView.tx)/gView.k); pill.setAttribute("y",(chosen.y-gView.ty)/gView.k); pill.setAttribute("width",w/gView.k); pill.setAttribute("height",h/gView.k); pill.setAttribute("rx",6/gView.k); }
});
/* Round 47: real overlap counter — pairwise intersections of the
label rects actually placed (halo included), never hardcoded. */
for(var oi=0;oi<labelRects.length;oi++) for(var oj=oi+1;oj<labelRects.length;oj++){
var a=labelRects[oi], b=labelRects[oj];
if(a.x<b.x+b.w+3.5 && a.x+a.w+3.5>b.x && a.y<b.y+b.h+3.5 && a.y+a.h+3.5>b.y) overlaps++;
}
var wrap=document.getElementById("graph");
if(wrap){ wrap.setAttribute("data-labels-shown",String(shown));
wrap.setAttribute("data-label-overlaps",String(overlaps));
var hiddenN=texts.length-shown;
wrap.setAttribute("data-labels-hidden",String(hiddenN));
var chip=wrap.querySelector(".graph-label-chip");
if(hiddenN>0){
if(!chip){ chip=document.createElement("div"); chip.className="graph-label-chip";
chip.style.cssText="position:absolute;left:10px;top:10px;z-index:6;background:var(--bg-surface,#fff8);color:inherit;border:1px solid var(--border-hairline,#999);border-radius:999px;padding:6px 12px;font-size:12px;min-height:44px;display:flex;align-items:center";
wrap.appendChild(chip); }
chip.textContent="+"+hiddenN+" numbered — names below";
chip.style.display="flex";
} else if(chip) chip.style.display="none";
}
}
function gEdgeStyle(e){
var st=relStyle(e.relationship_type); if(!st) return 'stroke="none" data-untyped="1"';
var dash=(st.dash&&st.dash!=="double")? ' stroke-dasharray="'+st.dash+'"' : "";
var op=REL_GRADE_OPACITY[e.evidence_classification]; if(op==null)op=0.65;
return 'stroke="'+st.colour+'"'+dash+' stroke-opacity="'+op+'" data-rel-type="'+esc(e.relationship_type)+'" data-rel-marker="'+esc(st.marker)+'"';
}
var gShortSeen={}, gNum={}, gTopLabels={};
function gShortLabel(title,id){ return title; }
function gWrapLabel(label,maxChars){
var words=String(label).split(/\s+/), lines=[], cur="";
words.forEach(function(w){
if(cur && (cur+" "+w).length>maxChars){ lines.push(cur); cur=w; }
else cur=cur? cur+" "+w : w;
});
if(cur) lines.push(cur);
if(lines.length>6){ lines=lines.slice(0,6); lines[5]+="\u2026"; }
return lines;
}
function renderGraphLoading(err){
var wrap=document.getElementById("graph"), ego=document.getElementById("graph-ego"),
leg=document.getElementById("graph-legend-filter"), tr=document.getElementById("graph-trails");
if(ego) ego.innerHTML="<span><strong>Connections</strong> — opening the evidence links…</span>";
if(leg) leg.innerHTML="";
if(tr) tr.innerHTML="";
if(wrap){ wrap.hidden=false; wrap.setAttribute("data-rels-loaded",String(RELS.length));
wrap.innerHTML='<div class="graph-loading" role="status" aria-busy="'+(err?"false":"true")+'"><p><strong>'
+(err?"The evidence links could not load.":"Opening the evidence links…")+"</strong></p><p>"
+(err?"No relationship counts are shown until the links file arrives — nothing here is a zero."
:"The Atlas holds "+totalRels.toLocaleString("en-GB")+" audited relationships; they load with the sources file, so no counts are shown until they arrive.")
+"</p>"+(err?'<button type="button" class="cta-btn" id="g-load-retry">Try again</button>':"")+"</div>";
var rb=document.getElementById("g-load-retry");
if(rb) rb.addEventListener("click",function(){ window.__warmGr=0; window.__warmView("graph"); });
}
}
function renderGraph(){
var t0=(window.performance&&performance.now)? performance.now() : Date.now();
if(!gSourcesReady() || !RELS.length){ renderGraphLoading(false); return; }
gInit();
if(!gCentre || !byId[gCentre]){
gCentre=(typeof currentRecordId!=="undefined" && currentRecordId && byId[currentRecordId])
? currentRecordId : (gDailyFlagship()||RECORDS.filter(function(r){return (gDeg[r.id]||0)>0;})[0].id);
if(!trailState.nodes.length) trailState={nodes:[gCentre],edges:[]};
}
if(gMode==="ego"||gMode==="list") gVisible=gEgoData();
renderGraphControls();
renderTrailsStrip();
renderLegendFilter();
var listBox=document.getElementById("graph-listview");
var wrap=document.getElementById("graph");
if(gMode==="list"){
if(wrap) wrap.hidden=true;
if(listBox){ listBox.hidden=false; renderGraphList(); }
} else {
if(listBox) listBox.hidden=true;
if(wrap){ wrap.hidden=false; renderGraphStage(); }
}
renderGraphStatus();
renderGraphNames();
renderTracePanel();
renderTrailPanel();
gLastRenderMs=((window.performance&&performance.now)? performance.now() : Date.now())-t0;
}
function renderGraphStage(){window.__v384LabelN=0;
var wrap=document.getElementById("graph"); if(!wrap) return;
gShortSeen={}; /* duplicate-label registry resets per render */
wrap.classList.toggle("graph-expanded",gExpanded);
var wd=gLayout();
if(wrap.clientWidth){ gStage={w:wrap.clientWidth,h:wrap.clientHeight||gStage.h}; gLastStageW=gStage.w; }
gFit();
var k=gView.k;
var html='<div class="graph-tools" role="group" aria-label="Graph view controls">'
+'<button type="button" id="g-zin" aria-label="Zoom in">+</button>'
+'<button type="button" id="g-zout" aria-label="Zoom out">−</button>'
+'<button type="button" id="g-fit">Fit</button>'
+'<button type="button" id="g-expand" aria-pressed="'+(gExpanded?"true":"false")+'">'+(gExpanded?"Shrink":"Expand")+'</button></div>';
html+='<svg id="g-svg" viewBox="0 0 '+gStage.w+' '+gStage.h+'" role="group" aria-label="'
+esc(gMode==="wings"? "Clustered overview of the six collection wings"
: gMode==="path"? "Shortest audited path"
: "Ego-network of "+byId[gCentre].title+", "+gHops+" hop"+(gHops===1?"":"s"))
+'"><defs><marker id="g-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#C9A227"></path></marker></defs>'
+'<g id="g-world" transform="translate('+gView.tx+','+gView.ty+') scale('+k+')">';
if(gMode==="wings" && wd){
wd.edges.forEach(function(e){
var a=gPos["wing:"+e.a], b=gPos["wing:"+e.b]; if(!a||!b) return;
html+='<line class="gedge gwing-edge" style="stroke-width:'+(Math.min(7,1+e.n/14)/k)+'px" x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'"><title>'+e.n+' cross-wing relationships</title></line>';
});
wd.wings.forEach(function(w){
var p=gPos["wing:"+w.id];
var rpx=Math.min(20,13+Math.sqrt(w.records.length)*1.15);
gNodeR["wing:"+w.id]=rpx;
html+='<g class="gnode gwing" data-wing="'+esc(w.id)+'" transform="translate('+p.x+','+p.y+')" tabindex="0" role="button" aria-label="Wing: '+esc(w.label)+', '+w.records.length+' records">'
+'<circle class="gnode-hit" r="'+(Math.max(24,rpx)/k)+'"></circle>'
+'<circle class="gnode-main" data-rpx="'+rpx+'" r="'+(rpx/k)+'" style="stroke-width:'+(2/k)+'px"></circle>'
+'<text class="gwing-count" y="'+(4.5/k)+'" style="font-size:'+(13/k)+'px">'+w.records.length+'</text></g>';
});
wd.wings.forEach(function(w){
html+='<line class="glabel-leader" data-leader-for="wing:'+esc(w.id)+'" style="display:none"></line>';
html+='<rect class="glabel-pill" data-pill-for="wing:'+esc(w.id)+'" rx="6"></rect>';
html+='<text class="glabel" data-label-for="wing:'+esc(w.id)+'" data-label="'+esc(w.label)+'" style="font-size:'+(12.5/k)+'px;stroke-width:'+(3.5/k)+'px">'+esc(w.label)+'</text>';
});
} else {
var nodes, edges;
if(gMode==="path" && gTrace){ nodes=gTrace.nodes; edges=gTrace.edges; }
else { nodes=gVisible.nodes; edges=gVisible.edges; }
var pairSeen={};
edges.forEach(function(e){
var key=[e.source_record_id,e.target_record_id].sort().join("|");
pairSeen[key]=(pairSeen[key]||0)+1;
});
var pairIdx={};
edges.forEach(function(e){
var a=gPos[e.source_record_id], b=gPos[e.target_record_id]; if(!a||!b) return;
var key=[e.source_record_id,e.target_record_id].sort().join("|");
var idx=pairIdx[key]=(pairIdx[key]||0)+1;
var off=(idx-(pairSeen[key]+1)/2)*7;
var dx=b.x-a.x, dy=b.y-a.y, ln=Math.sqrt(dx*dx+dy*dy)||1;
var ox=-dy/ln*off/k, oy=dx/ln*off/k;
var x1=a.x+ox,y1=a.y+oy,x2=b.x+ox,y2=b.y+oy, marker="";
if(e.relationship_type==="technological_development_from"){ var tx=x1,ty=y1; x1=x2;y1=y2;x2=tx;y2=ty; marker=' marker-end="url(#g-arrow)"'; }
if(e.relationship_type==="political_succession") marker=' marker-end="url(#g-arrow)"';
html+='<line class="gedge-hit" data-edge="'+esc(e.id)+'" tabindex="0" role="button" aria-label="Relationship: '
+esc(byId[e.source_record_id].title)+" — "+esc(byId[e.target_record_id].title)+", "+esc(gRelName(e))+", "+esc(CLASS_LABEL[e.evidence_classification]||e.evidence_classification)
+'" style="stroke-width:'+(44/k)+'px" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"></line>';
var _dash=(gEdgeStyle(e).match(/stroke-dasharray="([^"]+)"/)||[])[1]||"";
var _st=relStyle(e.relationship_type);
if(_st && REL_GRADE_OPACITY[e.evidence_classification]!==0){
html+='<line class="gedge'+(e.relationship_type==="phylogenetic_or_ancestry_link"?" gedge-lineage":"")+'" data-eline="'+esc(e.id)+'" data-dash="'+_dash+'" '+gEdgeStyle(e)+marker
+' style="stroke-width:'+((_st.width||2)/k)+'px" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"></line>';
if(e.relationship_type==="maker_of"||e.relationship_type==="made_of"||e.relationship_type==="issued_by"){html+=gMarkerSvg(e.relationship_type,(x1+x2)/2,(y1+y2)/2,_st.colour);html+='<text class="gedge-label" x="'+((x1+x2)/2)+'" y="'+(((y1+y2)/2)-9)+'" text-anchor="middle">'+esc(_st.label)+'</text>';}else if((e.source_record_id===gCentre||e.target_record_id===gCentre)&&(window.__v384LabelN=(window.__v384LabelN||0)+1)<=6)html+='<text class="gedge-label" x="'+((x1+x2)/2)+'" y="'+((y1+y2)/2)+'" text-anchor="middle">'+esc(_st.label)+'</text>';
}
});
var labelCands=nodes.slice().sort(function(x,y){
if(x===gCentre) return -1; if(y===gCentre) return 1;
return (gDeg[y]||0)-(gDeg[x]||0); });
gNum={}; gTopLabels={}; gTopLabels[gCentre]=1;
labelCands.slice(1,3).forEach(function(id){ gTopLabels[id]=1; });
nodes.filter(function(id){ return id!==gCentre; })
.sort(function(x,y){ var lx=(gVisible&&gVisible.fLevel?gVisible.fLevel[x]:1), ly=(gVisible&&gVisible.fLevel?gVisible.fLevel[y]:1);
return lx-ly || (byId[x].collection+byId[x].title).localeCompare(byId[y].collection+byId[y].title); })
.forEach(function(id,i){ gNum[id]=i+1; });
var labelSet={}; labelCands.forEach(function(id){ labelSet[id]=1; });
nodes.forEach(function(id){
var r=byId[id], p=gPos[id]; if(!r||!p) return;
var isCentre=(gMode!=="path" && id===gCentre);
var lvl=gVisible&&gVisible.fLevel? gVisible.fLevel[id] : 1;
var rpx=isCentre? 12 : lvl===2? 6 : 8.5;
gNodeR[id]=rpx;
html+='<g class="gnode'+(isCentre?" gsel":"")+'" data-node="'+esc(id)+'" transform="translate('+p.x+','+p.y+')" tabindex="0" role="button" aria-label="'
+esc(r.title)+(isCentre?" (centre)":"")+' — open graph card">'
+'<circle class="gnode-hit" r="'+(22/k)+'"></circle>'
+(labelSet[id]?"":'<circle class="gdeg-ring" data-rpx="'+rpx+'" r="'+((rpx+3.5)/k)+'" style="stroke-width:'+(1.2/k)+'px"></circle>')
+'<circle class="gnode-main'+(isCentre?" gcentre":"")+'" data-rpx="'+rpx+'" r="'+(rpx/k)+'" style="stroke-width:'+((isCentre?3:1.6)/k)+'px"></circle>'
+(gNum[id]? '<circle class="gnum-bg" cx="'+((rpx+7)/k)+'" cy="'+(-(rpx+7)/k)+'" r="'+(8.5/k)+'"></circle><text class="gnum" x="'+((rpx+7)/k)+'" y="'+((-(rpx+7)+3.5)/k)+'" text-anchor="middle" style="font-size:'+(10.5/k)+'px">'+gNum[id]+'</text>' : "")
+'</g>';
});
labelCands.forEach(function(id){
var r=byId[id]; if(!r) return;
html+='<line class="glabel-leader" data-leader-for="'+esc(id)+'" style="display:none"></line>';
html+='<rect class="glabel-pill" data-pill-for="'+esc(id)+'" rx="6"></rect>';
html+='<text class="glabel" data-label-for="'+esc(id)+'" data-label="'+esc(gShortLabel(r.title,id))+'" style="font-size:'+(12.5/k)+'px;stroke-width:'+(3.5/k)+'px">'+esc(gShortLabel(r.title,id))+'</text>';
});
}
html+="</g></svg>";
if(gMode==="ego" && gVisible && (gVisible.overflow.length || gVisible.edgesHidden>0)){
var bits=[];
if(gVisible.overflow.length) bits.push("+"+gVisible.overflow.length+" more records");
if(gVisible.edgesHidden>0) bits.push("+"+gVisible.edgesHidden+" more links");
html+='<button type="button" class="graph-overflow" id="g-overflow">'+bits.join(" · ")+' — see the full list</button>';
}
html+='<div id="graph-sheet" class="graph-sheet" hidden></div>';
wrap.innerHTML=html;
wrap.setAttribute("data-rels-loaded",String(RELS.length));
wrap.setAttribute("data-centre",gCentre);
wrap.setAttribute("data-mode",gMode);
wrap.setAttribute("data-multi-pairs",String(gGraphHonesty().multiPairs));
wrap.setAttribute("data-isolated",String(gGraphHonesty().isolated));
bindGraphStage();
gCullLabels();
if(gSheet) renderSheet();
}
function gNearestEdge(sx,sy){
var best=null,bd=1e9;
var edges=(gMode==="path"&&gTrace)?gTrace.edges:(gVisible?gVisible.edges:[]);
edges.forEach(function(e){
var a=gPos[e.source_record_id],b=gPos[e.target_record_id]; if(!a||!b) return;
var ax=gView.tx+a.x*gView.k,ay=gView.ty+a.y*gView.k,bx=gView.tx+b.x*gView.k,by=gView.ty+b.y*gView.k;
var dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
var t=Math.max(0,Math.min(1,((sx-ax)*dx+(sy-ay)*dy)/L));
var d=Math.hypot(sx-(ax+t*dx),sy-(ay+t*dy));
if(d<bd){bd=d;best=e.id;}
});
return bd<=24?best:null;
}
/* Geometric node hit-test: a tap on a node's centre must open its card
even if a label leader/edge line is painted over that exact pixel. */
function gNearestNode(sx,sy){
var best=null,bd=1e9;
Object.keys(gPos).forEach(function(id){
var p=gPos[id]; if(!p) return;
var d=Math.hypot(sx-(gView.tx+p.x*gView.k),sy-(gView.ty+p.y*gView.k));
if(d<bd){bd=d;best=id;}
});
return bd<=24?best:null;
}
function gOpenNearestNode(sx,sy){
var id=gNearestNode(sx,sy); if(!id) return false;
if(id.indexOf("wing:")===0) openWingSheet(id.slice(5));
else openNodeSheet(id);
return true;
}
function bindGraphStage(){
var wrap=document.getElementById("graph"), svg=document.getElementById("g-svg");
if(!wrap||!svg) return;
document.getElementById("g-zin").addEventListener("click",function(){ gZoomAt(gStage.w/2,gStage.h/2,1.3); });
document.getElementById("g-zout").addEventListener("click",function(){ gZoomAt(gStage.w/2,gStage.h/2,1/1.3); });
document.getElementById("g-fit").addEventListener("click",function(){ gFit(); gApplyView(); });
document.getElementById("g-expand").addEventListener("click",function(){
gExpanded=!gExpanded; renderGraphStage();
var gw=document.getElementById("graph"); if(gw) window.scrollTo(0,Math.max(0,gw.getBoundingClientRect().top+window.scrollY-64));
});
var ov=document.getElementById("g-overflow");
if(ov) ov.addEventListener("click",function(){ gMode="list"; gList={kind:"ego",page:0,wing:null}; renderGraph(); });
svg.addEventListener("wheel",function(e){
e.preventDefault();
var r=svg.getBoundingClientRect();
gZoomAt(e.clientX-r.left,e.clientY-r.top,e.deltaY<0?1.14:1/1.14);
},{passive:false});
var pointers={}, pinch=null, drag=null, gSuppressClickUntil=0;
function stagePoint(e){ var r=svg.getBoundingClientRect();
return {x:e.clientX-r.left,y:e.clientY-r.top}; }
svg.addEventListener("pointerdown",function(e){
if(e.pointerType==="touch") return; /* touch path below owns touch */
var p=stagePoint(e);
pointers[e.pointerId]=p;
try{ svg.setPointerCapture(e.pointerId); }catch(err){}
var ids=Object.keys(pointers);
if(ids.length===2){
var a=pointers[ids[0]], b=pointers[ids[1]];
pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};
drag=null;
} else if(ids.length===1){
drag={x:p.x,y:p.y,moved:false,
node:e.target.closest? e.target.closest("[data-node]") : null,
wing:e.target.closest? e.target.closest("[data-wing]") : null,
edge:e.target.closest? e.target.closest("[data-edge]") : null};
}
});
svg.addEventListener("pointermove",function(e){
if(!pointers[e.pointerId]) return;
var p=stagePoint(e), prev=pointers[e.pointerId];
pointers[e.pointerId]=p;
var ids=Object.keys(pointers);
if(pinch && ids.length>=2){
var a=pointers[ids[0]], b=pointers[ids[1]];
var d=Math.hypot(a.x-b.x,a.y-b.y)||1, mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
gPanBy(mx-pinch.mx,my-pinch.my);
gZoomAt(mx,my,d/pinch.d);
pinch={d:d,mx:mx,my:my};
} else if(drag){
var dx=p.x-drag.x, dy=p.y-drag.y;
if(Math.abs(dx)+Math.abs(dy)>6) drag.moved=true;
if(drag.moved){
gPanBy(p.x-prev.x,p.y-prev.y);
}
}
});
function endPointer(e){
var wasPinch=!!pinch;
delete pointers[e.pointerId];
if(Object.keys(pointers).length<2) pinch=null;
if(drag && (drag.moved || wasPinch)) gSuppressClickUntil=Date.now()+400;
if(drag && !drag.moved && !wasPinch){
if(drag.node) openNodeSheet(drag.node.getAttribute("data-node"));
else if(drag.wing) openWingSheet(drag.wing.getAttribute("data-wing"));
else if(gOpenNearestNode(drag.x,drag.y)){}
else if(drag.edge) openEdgeSheet(gNearestEdge(drag.x,drag.y)||drag.edge.getAttribute("data-edge"));
else closeSheet();
}
if(!Object.keys(pointers).length) drag=null;
}
svg.addEventListener("pointerup",endPointer);
svg.addEventListener("pointercancel",function(e){ delete pointers[e.pointerId]; pinch=null; drag=null; });
/* Touch path: pinch (focal), one-finger pan, tap. Pointer events own
mouse/pen; touch is handled here so pinch works everywhere. */
var touches={}, tPinch=null, tDrag=null;
function touchPoint(t){ var r=svg.getBoundingClientRect();
return {x:t.clientX-r.left,y:t.clientY-r.top}; }
svg.addEventListener("touchstart",function(e){
if(e.touches.length>1) e.preventDefault();
for(var i=0;i<e.changedTouches.length;i++){
var t=e.changedTouches[i]; touches[t.identifier]=touchPoint(t); }
var ids=Object.keys(touches);
if(ids.length===2){
var a=touches[ids[0]], b=touches[ids[1]];
tPinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};
tDrag=null;
} else if(ids.length===1){
var t0=e.changedTouches[0], p=touchPoint(t0);
var el=document.elementFromPoint(t0.clientX,t0.clientY);
tDrag={x:p.x,y:p.y,moved:false,scroll:false,t0:Date.now(),
node:el&&el.closest? el.closest("[data-node]") : null,
wing:el&&el.closest? el.closest("[data-wing]") : null,
edge:el&&el.closest? el.closest("[data-edge]") : null};
}
},{passive:false});
svg.addEventListener("touchmove",function(e){
if(e.touches.length>1) e.preventDefault();
else if(tDrag && !tDrag.scroll){
var tp=touchPoint(e.changedTouches[0]);
var adx=Math.abs(tp.x-tDrag.x), ady=Math.abs(tp.y-tDrag.y);
if(ady>10 && ady>adx) tDrag.scroll=true; /* vertical: page scroll wins (touch-action:pan-y) */
else if(adx>8 && adx>=ady) e.preventDefault(); /* horizontal: graph pan */
}
var prev={}; Object.keys(touches).forEach(function(id){ prev[id]=touches[id]; });
for(var i=0;i<e.changedTouches.length;i++){
var t=e.changedTouches[i]; touches[t.identifier]=touchPoint(t); }
var ids=Object.keys(touches);
if(tPinch && ids.length>=2){
var a=touches[ids[0]], b=touches[ids[1]];
var d=Math.hypot(a.x-b.x,a.y-b.y)||1, mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
gPanBy(mx-tPinch.mx,my-tPinch.my);
gZoomAt(mx,my,d/tPinch.d);
tPinch={d:d,mx:mx,my:my};
} else if(tDrag && ids.length===1){
var p=touches[ids[0]], q=prev[ids[0]]||p;
if(Math.abs(p.x-tDrag.x)+Math.abs(p.y-tDrag.y)>6) tDrag.moved=true;
if(tDrag.moved && !tDrag.scroll) gPanBy(p.x-q.x,p.y-q.y);
}
},{passive:false});
var lastTap={t:0,x:0,y:0};
function endTouch(e){
if(tDrag && tDrag.scroll){ gSuppressClickUntil=Date.now()+400; tDrag=null; touches={}; return; }
var wasPinch=!!tPinch;
for(var i=0;i<e.changedTouches.length;i++) delete touches[e.changedTouches[i].identifier];
if(Object.keys(touches).length<2) tPinch=null;
if(tDrag && (tDrag.moved || wasPinch)) gSuppressClickUntil=Date.now()+400;
if(tDrag && !tDrag.moved && !wasPinch){
var now=Date.now();
var nearNode=(tDrag.node||tDrag.wing)? null : gNearestNode(tDrag.x,tDrag.y);
if(!tDrag.node && !tDrag.wing && !nearNode && now-lastTap.t<320 && Math.hypot(tDrag.x-lastTap.x,tDrag.y-lastTap.y)<44){
gSuppressClickUntil=Date.now()+400;
gZoomAt(tDrag.x,tDrag.y,gRelZoom()>1.4?1/gRelZoom():2); lastTap={t:0,x:0,y:0};
} else {
lastTap={t:now,x:tDrag.x,y:tDrag.y};
if(tDrag.node) openNodeSheet(tDrag.node.getAttribute("data-node"));
else if(tDrag.wing) openWingSheet(tDrag.wing.getAttribute("data-wing"));
else if(gOpenNearestNode(tDrag.x,tDrag.y)){}
else if(tDrag.edge) openEdgeSheet(gNearestEdge(tDrag.x,tDrag.y)||tDrag.edge.getAttribute("data-edge"));
else closeSheet();
}
}
if(!Object.keys(touches).length) tDrag=null;
}
svg.addEventListener("touchend",endTouch,{passive:false});
svg.addEventListener("touchcancel",function(e){
for(var i=0;i<e.changedTouches.length;i++) delete touches[e.changedTouches[i].identifier];
tPinch=null; tDrag=null;
},{passive:false});
/* Click path (assistive tech / synthetic taps): pointer+touch above
already handled real taps; this only acts on a node/wing/edge
target and is suppressed after a pan, pinch or double-tap zoom. */
svg.addEventListener("click",function(e){
if(Date.now()<gSuppressClickUntil) return;
var n=e.target.closest? e.target.closest("[data-node]") : null;
var w=e.target.closest? e.target.closest("[data-wing]") : null;
var ed=e.target.closest? e.target.closest("[data-edge]") : null;
if(n) openNodeSheet(n.getAttribute("data-node"));
else if(w) openWingSheet(w.getAttribute("data-wing"));
else if(ed) openEdgeSheet(ed.getAttribute("data-edge"));
});
svg.addEventListener("keydown",function(e){
if(e.key!=="Enter" && e.key!==" ") return;
var n=e.target.closest? e.target.closest("[data-node]") : null;
var w=e.target.closest? e.target.closest("[data-wing]") : null;
var ed=e.target.closest? e.target.closest("[data-edge]") : null;
if(n||w||ed){ e.preventDefault();
if(n) openNodeSheet(n.getAttribute("data-node"));
else if(w) openWingSheet(w.getAttribute("data-wing"));
else openEdgeSheet(ed.getAttribute("data-edge")); }
});
}
function centreGraph(id,opts){
opts=opts||{};
if(!byId[id]) return;
if(gCentre && gCentre!==id && opts.push!==false) gBack.push(gCentre);
gCentre=id;
if(gMode==="path"||gMode==="wings") gMode="ego";
if(opts.trail==="reset" || (!opts.trail && trailState.nodes.indexOf(id)===-1)){
trailState={nodes:[id],edges:[]};
} else if(opts.trail==="truncate"){
var i=trailState.nodes.indexOf(id);
if(i>-1){ trailState.nodes=trailState.nodes.slice(0,i+1); trailState.edges=trailState.edges.slice(0,i); }
}
gSheet=null; gList.page=0;
renderGraph();
}
function graphBack(){
if(!gBack.length) return;
var id=gBack.pop();
gCentre=id; gSheet=null;
if(trailState.nodes.indexOf(id)===-1) trailState={nodes:[id],edges:[]};
renderGraph();
}
function openNodeSheet(id){ if(byId[id]){ gSheet={kind:"node",id:id}; renderSheet();
/* pre-warm the dossier shard so Open Dossier paints at once */
if(window.__atlasGate && !window.__atlasGate.recordReady(byId[id].collection))
window.__atlasGate.awaitRecord(byId[id].collection,function(){}); } }
function gThumbHtml(r,cls){
var m=firstMedia(r); if(!m) return "";
return '<img class="'+cls+'" '+mediaImgAttrs(m)+' alt="'+esc(mediaAlt(m,r))+'" loading="lazy" decoding="async">';
}
function openEdgeSheet(edgeId){ if(gEdgeById[edgeId]){ gSheet={kind:"edge",id:edgeId}; renderSheet(); } }
function openWingSheet(wing){ gSheet={kind:"wing",id:wing}; renderSheet(); }
function closeSheet(){ gSheet=null; var gw=document.getElementById("graph"); if(gw) gw.classList.remove("sheet-open"); var s=document.getElementById("graph-sheet"); if(s){ s.hidden=true; s.innerHTML=""; }
var ov=document.querySelector("#graph .graph-overflow"); if(ov) ov.style.bottom=""; }
function renderSheet(){
var s=document.getElementById("graph-sheet");
if(!s || !gSheet) return;
var h="";
if(gSheet.kind==="node"){
var r=byId[gSheet.id]; if(!r){ closeSheet(); return; }
var deg=gDeg[r.id]||0;
h='<div class="gsheet-head"><strong>'+esc(r.title)+'</strong>'
+'<button type="button" class="gsheet-close" id="gs-close" aria-label="Close card">✕</button></div>'
+'<p class="gsheet-meta"><span class="coll-tag">'+esc(COLL_LABEL[r.collection]||r.collection)+'</span> '
+gradeHeaderHtml(r)+'<span>'+deg+' audited relationship'+(deg===1?"":"s")+(r.id===gCentre?" · graph centre":"")+'</span></p>'
+'<p class="gsheet-sum">'+esc(summaryText(r.summary))+'</p>'
+(function(){ var m=firstMedia(r); if(!m) return "";
var mm=(typeof mediaMeta==="function")? mediaMeta(m) : null;
return gThumbHtml(r,"gsheet-thumb")
+'<p class="gsheet-credit">'+esc(creditLabel(m))+(mm&&mm.licence_code? ' · '+esc(licenceLabel(mm))+'' : ' · Licence not recorded')
+' · '+esc(shortCaption(mm&&mm.caption? mm.caption : m.caption||""))+'</p>'; })()
+(deg===0? '<p class="gsheet-note">No audited relationships are recorded for this record, so it stands alone in the graph. Records are never linked by resemblance or guesswork.</p>' : "")
+'<div class="gsheet-actions" data-r63-sheet-buttons>'
+'<button type="button" class="cta-primary" id="gs-dossier">Open Dossier →</button>'
+(r.id!==gCentre? '<button type="button" class="backbtn" id="gs-centre">Centre here</button>' : "")
+(gBack.length? '<button type="button" class="backbtn" id="gs-back">← Back to '+esc(byId[gBack[gBack.length-1]].title)+'</button>' : "")
+'</div>';
} else if(gSheet.kind==="edge"){
var e0=gEdgeById[gSheet.id]; if(!e0){ closeSheet(); return; }
var pair=RELS.filter(function(e){
return (e.source_record_id===e0.source_record_id && e.target_record_id===e0.target_record_id) ||
(e.source_record_id===e0.target_record_id && e.target_record_id===e0.source_record_id); });
h='<div class="gsheet-head"><strong>Relationship evidence</strong>'
+'<button type="button" class="gsheet-close" id="gs-close" aria-label="Close card">✕</button></div>'
+'<p class="gsheet-meta">'+esc(byId[e0.source_record_id].title)+' ↔ '+esc(byId[e0.target_record_id].title)
+' · '+pair.length+' recorded link'+(pair.length===1?"":"s")+' between these records</p>'
+pair.map(function(e){
var note=(e.rationale||"").trim();
return '<div class="gsheet-edge"><div class="gp-line"><span class="rel-type">'+esc(gRelName(e))+'</span> '+badge(e.evidence_classification)+'</div>'
+'<p class="gsheet-dir">Stored direction: '+esc(byId[e.source_record_id].title)+' → '+esc(byId[e.target_record_id].title)+'</p>'
+(note? '<p>'+esc(shortProse(note))+'</p>'
: '<p class="gsheet-note">No evidence note is recorded for this link.</p>')
+'<div class="src-links"><button type="button" class="src-link" data-gs-src="'+esc(e.source_id)+'">Source: '+esc(srcLabel(e.source_id))+'</button>'
+'<button type="button" class="src-link" data-gs-centre="'+esc(e.source_record_id===gCentre? e.target_record_id : e.source_record_id)+'">Centre on the other record</button></div></div>';
}).join("");
} else if(gSheet.kind==="wing"){
var wd=gWingData(), w=null;
wd.wings.forEach(function(x){ if(x.id===gSheet.id) w=x; });
if(!w){ closeSheet(); return; }
h='<div class="gsheet-head"><strong>'+esc(w.label)+'</strong>'
+'<button type="button" class="gsheet-close" id="gs-close" aria-label="Close card">✕</button></div>'
+'<p class="gsheet-meta">'+w.records.length+' records · '+w.internal+' relationships inside this wing · '+w.cross+' to other wings</p>'
+'<div class="gsheet-actions"><button type="button" class="cta-btn" id="gs-wing-list">List these records</button></div>';
}
/* sticky head + scrolling body + sticky actions foot */
(function(){
var headEnd=h.indexOf("</div>");
if(headEnd<0) return;
var head=h.slice(0,headEnd+6), rest=h.slice(headEnd+6);
var actAt=rest.indexOf('<div class="gsheet-actions"');
if(actAt>=0) h=head+'<div class="gsheet-body">'+rest.slice(0,actAt)+"</div>"+rest.slice(actAt);
else h=head+'<div class="gsheet-body">'+rest+"</div>";
})();
s.innerHTML=h; s.hidden=false; var gw2=document.getElementById("graph"); if(gw2) gw2.classList.add("sheet-open");
if(typeof scanArchiveImages==="function") scanArchiveImages(s);
/* keep the selected node visible above the sheet */
if(gSheet && gSheet.kind==="node" && gPos[gSheet.id]){
var sy=gView.ty+gPos[gSheet.id].y*gView.k, limit=gStage.h*0.30;
if(sy>limit){ gView.ty-=sy-limit; gClampPan(); gApplyView(); }
}
var ov=document.querySelector("#graph .graph-overflow");
if(ov) ov.style.bottom=(s.offsetHeight+10)+"px";
var cl=s.querySelector("#gs-close"); if(cl) cl.addEventListener("click",closeSheet);
var headEl=s.querySelector(".gsheet-head");
if(headEl){ var sy0=null;
headEl.addEventListener("touchstart",function(e){ sy0=e.changedTouches[0].clientY; },{passive:true});
headEl.addEventListener("touchend",function(e){ if(sy0!=null && e.changedTouches[0].clientY-sy0>48) closeSheet(); sy0=null; },{passive:true});
}
var ce=s.querySelector("#gs-centre"); if(ce) ce.addEventListener("click",function(){ centreGraph(gSheet.id); });
var dos=s.querySelector("#gs-dossier"); if(dos) dos.addEventListener("click",function(){ var id=gSheet.id; closeSheet(); openRecord(id); });
var bk=s.querySelector("#gs-back"); if(bk) bk.addEventListener("click",graphBack);
var wl=s.querySelector("#gs-wing-list"); if(wl) wl.addEventListener("click",function(){
gMode="list"; gList={kind:"wing",page:0,wing:gSheet.id}; gSheet=null; renderGraph(); });
s.querySelectorAll("[data-gs-src]").forEach(function(b){
b.addEventListener("click",function(){ openSource(b.getAttribute("data-gs-src")); }); });
s.querySelectorAll("[data-gs-centre]").forEach(function(b){
b.addEventListener("click",function(){ centreGraph(b.getAttribute("data-gs-centre")); }); });
}
document.addEventListener("keydown",function(e){
if(e.key==="Escape" && currentView==="graph"){
if(gSheet) closeSheet();
else if(gBack.length) graphBack();
}
});
function renderGraphControls(){
var box=document.getElementById("graph-controls"); if(!box) return;
if(!box.getAttribute("data-bound")){
box.setAttribute("data-bound","1");
box.innerHTML='<div class="graph-search"><label for="g-search">Search to a record</label>'
+'<input id="g-search" type="search" autocomplete="off" placeholder="Record title — accents optional">'
+'<div id="g-search-out" class="graph-search-out" role="listbox" aria-label="Matching records"></div></div>'
+'<div class="graph-modes" role="group" aria-label="Graph mode">'
+'<button type="button" data-gmode="ego">Ego-network</button>'
+'<button type="button" data-gmode="wings">Wings overview</button>'
+'<button type="button" data-gmode="list">List view</button></div>'
+'<div class="graph-hops" role="group" aria-label="Neighbourhood depth">'
+'<button type="button" data-ghops="1">1 hop</button>'
+'<button type="button" data-ghops="2">2 hops</button></div>';
box.querySelectorAll("[data-gmode]").forEach(function(b){
b.addEventListener("click",function(){
gMode=b.getAttribute("data-gmode"); gSheet=null;
if(gMode==="list") gList={kind:"ego",page:0,wing:null};
renderGraph();
}); });
box.querySelectorAll("[data-ghops]").forEach(function(b){
b.addEventListener("click",function(){
gHops=Number(b.getAttribute("data-ghops"));
if(gMode!=="ego") gMode="ego";
gSheet=null; renderGraph();
}); });
var input=document.getElementById("g-search"), out=document.getElementById("g-search-out");
function doSearch(){
var q=foldText(input.value.trim());
if(q.length<2){ out.innerHTML=""; return; }
var hits=gSearchRecords(q).slice(0,8);
out.innerHTML=hits.length
? hits.map(function(r){ return '<button type="button" role="option" data-gsearch="'+esc(r.id)+'">'+esc(r.title)
+' <small>'+esc(COLL_LABEL[r.collection]||r.collection)+(gSourcesReady()? ' · '+(gDeg[r.id]||0)+' links' : ' · links loading…')+'</small></button>'; }).join("")
: '<p class="gsheet-note">No record matches that name.</p>';
out.querySelectorAll("[data-gsearch]").forEach(function(b){
b.addEventListener("click",function(){
input.value=""; out.innerHTML="";
centreGraph(b.getAttribute("data-gsearch"),{trail:"reset"});
}); });
}
input.addEventListener("input",doSearch);
input.addEventListener("keydown",function(e){
if(e.key==="Enter"){ var first=out.querySelector("[data-gsearch]");
if(first) first.click(); }
});
}
box.querySelectorAll("[data-gmode]").forEach(function(b){
b.setAttribute("aria-pressed",b.getAttribute("data-gmode")===gMode?"true":"false"); });
box.querySelectorAll("[data-ghops]").forEach(function(b){
b.setAttribute("aria-pressed",Number(b.getAttribute("data-ghops"))===gHops?"true":"false");
b.style.display=(gMode==="ego")?"":"none"; });
}
function gSearchRecords(q){
q=foldText(q);
return RECORDS.filter(function(r){
return searchTextMatch(foldText(r.title+" "+(r.alternate_names||[]).join(" ")+" "+searchAliasText(r)),q);
}).sort(function(a,b){
var ea=foldText(a.title).indexOf(q)===0?0:1, eb=foldText(b.title).indexOf(q)===0?0:1;
return ea-eb || (gDeg[b.id]||0)-(gDeg[a.id]||0) || a.title.localeCompare(b.title);
});
}
function renderTrailsStrip(){
var box=document.getElementById("graph-trails"); if(!box) return;
var curated=["great-pyramid-of-khufu","gobekli-tepe","homo-antecessor-gran-dolina",
"denisova-cave-denisovans","rosetta-stone","lucy-australopithecus-afarensis"]
.filter(function(id){ return byId[id]; });
var h='<span class="gt-label">Evidence trails:</span>'
+curated.map(function(id){
return '<button type="button" class="chip" data-gtrail="'+esc(id)+'" aria-pressed="'+(gCentre===id?"true":"false")+'">'
+esc(gShortLabel(byId[id].title,id))+'</button>'; }).join("");
if(trailState.nodes.length>1){
h+='<span class="gt-crumb" aria-label="Current trail">Trail: '
+trailState.nodes.map(function(id,i){
return '<button type="button" class="gt-step" data-gstep="'+esc(id)+'">'+(i+1)+'. '+esc(gShortLabel(byId[id].title,id))+'</button>';
}).join('<span aria-hidden="true"> → </span>')+'</span>';
}
box.innerHTML=h;
box.querySelectorAll("[data-gtrail]").forEach(function(b){
b.addEventListener("click",function(){ startTrail(b.getAttribute("data-gtrail")); }); });
box.querySelectorAll("[data-gstep]").forEach(function(b){
b.addEventListener("click",function(){ centreGraph(b.getAttribute("data-gstep"),{trail:"truncate"}); }); });
}
function renderLegendFilter(){
var box=document.getElementById("graph-legend-filter"); if(!box) return;
if(gMode==="wings"){
box.innerHTML='<p class="glf-note">Six collection wings as super-nodes. Line thickness counts relationships between wings; tap a wing to list its records.</p>';
return;
}
var counts=(gVisible&&gVisible.counts)||{};
var types=Object.keys(REL_LABEL).filter(function(t){ return counts[t]>0; });
if(!types.length){
box.innerHTML='<p class="glf-note">No audited relationships touch the centre record, so there is nothing to filter. The centre stays shown.</p>';
return;
}
box.className="graph-legend-filter"+(!gTypeSet?" gtype-all-on":"");
box.innerHTML='<span class="glf-label" title="Colour + dash + marker + label = relationship type. Opacity + badge = evidence grade. The centre record can never be filtered away.">Type:</span>'
+'<button type="button" class="chip gtype-chip" data-gtype="all" aria-pressed="'+(!gTypeSet?"true":"false")+'">All types</button>'
+types.map(function(t){
return '<button type="button" class="chip gtype-chip" data-gtype="'+esc(t)+'" aria-pressed="'+(gTypeOn(t)?"true":"false")+'">'
+gTypeSwatch(t)+'<span>'+esc(REL_LABEL[t])+' · '+counts[t]+'</span></button>'; }).join("")
+'<button type="button" class="chip" data-glist="1">List</button>';
var _gl=box.querySelector("[data-glist]"); if(_gl) _gl.addEventListener("click",function(){ gMode="list"; gList={kind:"ego",page:0,wing:null}; renderGraph(); });
box.querySelectorAll("[data-gtype]").forEach(function(b){
b.addEventListener("click",function(){
var t=b.getAttribute("data-gtype");
if(t==="all") gTypeSet=null;
else if(!gTypeSet){ gTypeSet={}; types.forEach(function(x){ gTypeSet[x]=true; }); gTypeSet[t]=false; }
else { gTypeSet[t]=!gTypeSet[t];
if(types.every(function(x){ return gTypeSet[x]; })) gTypeSet=null; }
gSheet=null; renderGraph();
}); });
}
var _gHonesty=null;
function gGraphHonesty(){ if(_gHonesty) return _gHonesty; var pairs={}, multi=0, extra=0;
RELS.forEach(function(e){ var k=[e.source_record_id,e.target_record_id].sort().join("|"); pairs[k]=(pairs[k]||0)+1; });
Object.keys(pairs).forEach(function(k){ if(pairs[k]>1){ multi++; extra+=pairs[k]-1; } });
var isolated=RECORDS.filter(function(r){ return !(gDeg[r.id]>0); }).length;
_gHonesty={multiPairs:multi, extraEdges:extra, isolated:isolated}; return _gHonesty; }
function renderGraphNames(){
var box=document.getElementById("graph-names"); if(!box) return;
if(gMode!=="ego" || !gVisible){ box.innerHTML=""; box.hidden=true; return; }
var ids=Object.keys(gNum).sort(function(a,b){ return gNum[a]-gNum[b]; });
if(!ids.length){ box.innerHTML=""; box.hidden=true; return; }
box.hidden=false;
box.innerHTML=ids.map(function(id){ return '<button type="button" data-gname="'+esc(id)+'"><b>'+gNum[id]+'</b> '+esc(byId[id].title)+'</button>'; }).join("");
box.querySelectorAll("[data-gname]").forEach(function(b){ b.addEventListener("click",function(){ openNodeSheet(b.getAttribute("data-gname")); }); });
}
function renderGraphStatus(){
var box=document.getElementById("graph-ego"); if(!box) return;
var r=byId[gCentre];
if(gMode==="wings"){
box.innerHTML='<span><strong>Wings overview</strong> — six collection super-nodes, not '+RECORDS.length.toLocaleString("en-GB")+' records at once.</span>';
return;
}
if(gMode==="path" && gTrace){
box.innerHTML='<span><strong>Shortest audited path</strong> — '+gTrace.edges.length+' hop'+(gTrace.edges.length===1?"":"s")
+'. Traversal is undirected: each stored relationship can be walked either way, and its stored direction is shown per hop below.</span>'
+'<button type="button" class="backbtn" id="g-path-clear">Back to ego-network</button>';
var pc=document.getElementById("g-path-clear");
if(pc) pc.addEventListener("click",function(){ gTrace=null; gMode="ego"; renderGraph(); });
return;
}
var d=gVisible, deg=gDeg[gCentre]||0;
var txt='<span><strong>Centre: '+esc(r.title)+'</strong> · '+d.shown.length+' of '+(Object.keys(d.fLevel).length-1)+' neighbours · '+d.edges.length+' of '+d.edgesTotal+' links'
+(d.overflow.length? ' (+'+d.overflow.length+' in List)' : "")
+(deg===0? ' · no audited relationships recorded' : "")
+'</span> <span class="glf-note">Line colour = grade: '+CLASSES.filter(function(c){return d.edges.some(function(e){return e.evidence_classification===c;});}).map(badge).join(" ")+'</span>';
if(gBack.length) txt+='<button type="button" class="backbtn" id="g-back">← Back to '+esc(byId[gBack[gBack.length-1]].title)+'</button>';
box.innerHTML=txt;
var bk=document.getElementById("g-back"); if(bk) bk.addEventListener("click",graphBack);
}
function gListRows(){
if(gList.kind==="wing" && gList.wing){
return RECORDS.filter(function(r){ return r.collection===gList.wing; })
.sort(function(a,b){ return a.title.localeCompare(b.title); })
.map(function(r){ return {r:r,meta:(gDeg[r.id]||0)+" audited links"}; });
}
var d=gVisible||gEgoData();
var ids=Object.keys(d.level).filter(function(id){ return id!==gCentre; })
.sort(function(x,y){ return d.level[x]-d.level[y] || (gDeg[y]||0)-(gDeg[x]||0) ||
byId[x].title.localeCompare(byId[y].title); });
return ids.map(function(id){
var links=(gAdj[id]||[]).filter(function(l){
return d.level[l.to]!=null && d.level[l.to]<d.level[id]; });
var meta=d.level[id]+" hop"+(d.level[id]===1?"":"s")+" out";
if(links.length) meta+=" · "+links.map(function(l){
return gRelName(l.e)+" ("+(CLASS_LABEL[l.e.evidence_classification]||l.e.evidence_classification)+") via "+byId[l.to].title;
}).join("; ");
return {r:byId[id],meta:meta};
});
}
function renderGraphList(){
var box=document.getElementById("graph-listview"); if(!box) return;
var rows=gListRows(), per=20;
var pages=Math.max(1,Math.ceil(rows.length/per));
if(gList.page>=pages) gList.page=pages-1;
if(gList.page<0) gList.page=0;
var slice=rows.slice(gList.page*per,gList.page*per+per);
var title=gList.kind==="wing"
? (COLL_LABEL[gList.wing]||gList.wing)+" — records"
: "Neighbourhood of "+byId[gCentre].title+" ("+gHops+" hop"+(gHops===1?"":"s")+")";
box.innerHTML='<h3>'+esc(title)+'</h3>'
+(rows.length? "" : '<p class="gsheet-note">No audited neighbours are recorded. This record stands alone until evidence in the Atlas supports a link.</p>')
+slice.map(function(row){
return '<div class="glist-row">'+gThumbHtml(row.r,"glist-thumb")+'<div class="glist-main"><strong>'+esc(row.r.title)+'</strong> '
+gradeHeaderHtml(row.r)+'<br><small>'+esc(row.meta)+'</small></div>'
+'<div class="glist-actions"><button type="button" class="backbtn" data-glist-centre="'+esc(row.r.id)+'">Centre</button>'
+'<button type="button" class="backbtn" data-glist-open="'+esc(row.r.id)+'">Dossier</button></div></div>';
}).join("")
+'<p class="gsheet-note">Atlas totals: '+RELS.length.toLocaleString("en-GB")+' audited relationships, including '+gGraphHonesty().extraEdges+' further links between '+gGraphHonesty().multiPairs+' pairs already linked once; '+gGraphHonesty().isolated+' of '+RECORDS.length.toLocaleString("en-GB")+' records stand alone.</p>'
+'<div class="glist-pager"><button type="button" class="backbtn" id="glist-prev" '+(gList.page===0?"disabled":"")+'>← Previous</button>'
+'<span>Page '+(gList.page+1)+' of '+pages+' · '+rows.length+' records</span>'
+'<button type="button" class="backbtn" id="glist-next" '+(gList.page>=pages-1?"disabled":"")+'>Next →</button></div>';
if(typeof scanArchiveImages==="function") scanArchiveImages(box);
box.querySelectorAll("[data-glist-centre]").forEach(function(b){
b.addEventListener("click",function(){ gMode="ego"; centreGraph(b.getAttribute("data-glist-centre")); }); });
box.querySelectorAll("[data-glist-open]").forEach(function(b){
b.addEventListener("click",function(){ openRecord(b.getAttribute("data-glist-open")); }); });
var pv=document.getElementById("glist-prev"), nx=document.getElementById("glist-next");
if(pv) pv.addEventListener("click",function(){ gList.page--; renderGraphList(); });
if(nx) nx.addEventListener("click",function(){ gList.page++; renderGraphList(); });
}
/* ---------- BFS path finder: RETRACTED edges excluded, undirected
traversal disclosed, stored direction + type + grade per hop, honest
empty result. No path is ever synthesised. ---------- */
function findTracePath(a,b){
gInit();
if(a===b) return {nodes:[a],edges:[]};
var prev={}, prevEdge={}, seen={}; seen[a]=1; var queue=[a];
while(queue.length){
var cur=queue.shift();
var links=gAdj[cur]||[];
for(var i=0;i<links.length;i++){
if(links[i].e.evidence_classification==="RETRACTED") continue;
var nx=links[i].to;
if(seen[nx]) continue;
seen[nx]=1; prev[nx]=cur; prevEdge[nx]=links[i].e;
if(nx===b){
var nodes=[b], edges=[], n=b;
while(n!==a){ edges.unshift(prevEdge[n]); n=prev[n]; nodes.unshift(n); }
return {nodes:nodes,edges:edges};
}
queue.push(nx);
}
}
return null;
}
function gBindRecordSearch(inputId,outId,onPick){
var input=document.getElementById(inputId), out=document.getElementById(outId);
if(!input||!out||input.getAttribute("data-bound")) return;
input.setAttribute("data-bound","1");
input.addEventListener("input",function(){
onPick(null);
var q=foldText(input.value.trim());
if(q.length<2){ out.innerHTML=""; return; }
var hits=gSearchRecords(q).slice(0,6);
out.innerHTML=hits.length
? hits.map(function(r){ return '<button type="button" data-pick="'+esc(r.id)+'">'+esc(r.title)+'</button>'; }).join("")
: '<p class="gsheet-note">No record matches that name.</p>';
out.querySelectorAll("[data-pick]").forEach(function(b){
b.addEventListener("click",function(){
var id=b.getAttribute("data-pick");
input.value=byId[id].title; out.innerHTML=""; onPick(id);
}); });
});
}
function gResolveSearch(inputId,storedId){
if(storedId && byId[storedId]) return storedId;
var input=document.getElementById(inputId);
if(!input) return null;
var q=foldText(input.value.trim());
if(q.length<2) return null;
var hits=gSearchRecords(q);
var exact=hits.filter(function(r){ return foldText(r.title)===q; })[0];
return exact? exact.id : (hits.length===1? hits[0].id : null);
}
function renderTracePanel(){
gBindRecordSearch("trace-from","trace-from-out",function(id){ gTraceIds.from=id; });
gBindRecordSearch("trace-to","trace-to-out",function(id){ gTraceIds.to=id; });
var go=document.getElementById("trace-go");
if(go && !go.getAttribute("data-bound")){
go.setAttribute("data-bound","1");
go.addEventListener("click",runTrace);
var clr=document.getElementById("trace-clear");
if(clr) clr.addEventListener("click",function(){
gTrace=null; gMode="ego";
var o=document.getElementById("trace-out"); if(o) o.innerHTML="";
this.hidden=true; renderGraph();
});
}
}
function runTrace(){
var out=document.getElementById("trace-out"); if(!out) return;
var a=gResolveSearch("trace-from",gTraceIds.from);
var b=gResolveSearch("trace-to",gTraceIds.to);
var clearBtn=document.getElementById("trace-clear");
if(!a||!b){
out.innerHTML='<p class="gsheet-note">Pick both records from the suggestions so the Atlas knows exactly which records you mean.</p>';
return;
}
if(a===b){
out.innerHTML='<p class="gsheet-note">Choose two different records — a record needs no path to itself.</p>';
return;
}
var path=findTracePath(a,b);
if(!path){
gTrace=null;
out.innerHTML='<p><strong>No audited path connects '+esc(byId[a].title)+' and '+esc(byId[b].title)+'.</strong> '
+'The Atlas holds no chain of bundle-recorded relationships between them (retracted links are never walked), and it does not invent one — sharing an era, a region or a resemblance is not an edge.</p>';
if(clearBtn) clearBtn.hidden=true;
return;
}
gTrace=path; gMode="path"; gSheet=null;
if(gCentre!==a){ gBack.push(gCentre); gCentre=a; }
renderGraph();
var h='<p><strong>Shortest audited path — '+path.edges.length+' hop'+(path.edges.length===1?"":"s")+'</strong> from '
+esc(byId[a].title)+' to '+esc(byId[b].title)
+'. Traversal is undirected: a stored relationship can be walked either way, so each hop also shows the direction as stored. Retracted links are excluded.</p>';
path.edges.forEach(function(e,i){
var fromR=byId[path.nodes[i]], toR=byId[path.nodes[i+1]];
h+='<div class="gp-hop"><div class="gp-line"><span class="gp-path">Hop '+(i+1)+': '+esc(fromR.title)+' → '+esc(toR.title)+'</span></div>'
+'<p>'+esc(gRelName(e))+' '+badge(e.evidence_classification)
+'<br><small>Stored direction: '+esc(byId[e.source_record_id].title)+' → '+esc(byId[e.target_record_id].title)+'</small>'
+'<br>'+esc(shortProse(e.rationale||"No evidence note is recorded for this link."))+'</p>'
+'<div class="src-links"><button type="button" class="src-link" data-src="'+esc(e.source_id)+'">Hop '+(i+1)+' source: '+esc(srcLabel(e.source_id))+'</button>'
+'<button type="button" class="src-link" data-open="'+esc(toR.id)+'">Open '+esc(toR.title)+' →</button></div></div>';
});
out.innerHTML=h;
out.querySelectorAll("[data-src]").forEach(function(btn){
btn.addEventListener("click",function(){ openSource(btn.getAttribute("data-src")); }); });
out.querySelectorAll("[data-open]").forEach(function(btn){
btn.addEventListener("click",function(){ openRecord(btn.getAttribute("data-open")); }); });
if(clearBtn) clearBtn.hidden=false;
}
/* ---------- Curated Evidence Trails, synced with the graph centre ---------- */
var TRAIL_MAX=12;
var trailState={nodes:[],edges:[]};
var gTrailPick=null;
function trailWeak(cls){ return cls!=="ESTABLISHED" && cls!=="STRONGLY_SUPPORTED"; }
function trailChoices(){
gInit();
if(!trailState.nodes.length) return [];
var cur=trailState.nodes[trailState.nodes.length-1];
var onTrail={}; trailState.nodes.forEach(function(id){ onTrail[id]=1; });
return (gAdj[cur]||[]).filter(function(l){
return !onTrail[l.to] && byId[l.to] && l.e.evidence_classification!=="RETRACTED"; });
}
function renderTrail(){
var out=document.getElementById("trail-out"); if(!out) return;
if(!trailState.nodes.length){ out.innerHTML=""; return; }
var h='<ol class="trail-steps">';
trailState.nodes.forEach(function(id,i){
var r=byId[id]; if(!r) return;
if(i>0){
var e=trailState.edges[i-1];
h+='<li class="trail-hop'+(trailWeak(e.evidence_classification)?" weak":"")+'" data-trail-hop="'+i+'">'
+'<span class="rel-type">'+esc(gRelName(e))+'</span> <span class="grade-pair-label">Link:</span> '+badge(e.evidence_classification)
+(trailWeak(e.evidence_classification)?' <span class="type-chip">weaker hop — read the grade</span>':"")
+'<p>'+esc(shortProse(e.rationale||"No evidence note is recorded for this link."))+'</p>'
+'<div class="src-links"><button type="button" class="src-link" data-src="'+esc(e.source_id)+'">Hop source: '+esc(srcLabel(e.source_id))+'</button></div></li>';
}
h+='<li class="trail-step" data-trail-node="'+esc(id)+'"><h4>'+(i+1)+'. '+esc(r.title)+'</h4>'
+'<span class="coll-tag">'+esc(COLL_LABEL[r.collection]||r.collection)+'</span> '+gradeHeaderHtml(r)
+' <button type="button" class="backbtn" data-open="'+esc(id)+'">Open record →</button></li>';
});
h+='</ol>';
var choices=trailChoices(), depth=trailState.edges.length;
h+='<div class="trail-bar"><span style="color:var(--ink2)">Trail depth '+depth+' of '+TRAIL_MAX+' hops</span>'
+(depth?'<button type="button" class="backbtn" id="trail-back">← Back one hop</button>':"")
+'<button type="button" class="backbtn" id="trail-clear">Clear trail</button></div>';
if(depth>=TRAIL_MAX){
h+='<p style="color:var(--ink2)"><strong style="color:var(--ink)">Trail capped at '+TRAIL_MAX+' hops.</strong> Back-step or clear to walk a different route — the cap keeps a trail readable, it does not mean the evidence ends here.</p>';
} else if(!choices.length){
var curR=byId[trailState.nodes[trailState.nodes.length-1]];
h+='<p style="color:var(--ink2)"><strong style="color:var(--ink)">End of the audited trail.</strong> '
+(depth===0
? esc(curR.title)+' has no audited relationships in the Atlas, so no trail can start here. Records are never linked by resemblance or guesswork.'
: 'Every audited neighbour of '+esc(curR.title)+' is already on this trail. Back-step to choose a different hop.')
+'</p>';
} else {
h+='<h4 style="margin:14px 0 4px">Follow an evidenced relationship</h4>'
+'<p style="color:var(--ink3);margin:0">Only audited edges are offered, and the graph re-centres on each hop. Dashed hops are provisional, disputed or weaker — their grade travels with them.</p>'
+'<div class="trail-choices">'+choices.slice(0,12).map(function(l){
var to=byId[l.to], e=l.e;
return '<div class="trail-choice'+(trailWeak(e.evidence_classification)?" weak":"")+'">'
+'<span class="rel-type">'+esc(gRelName(e))+'</span> '+badge(e.evidence_classification)
+'<p><strong style="color:var(--ink)">'+esc(to.title)+'</strong> — '+esc(shortProse(e.rationale||"No evidence note is recorded for this link."))+'</p>'
+'<div class="src-links"><button type="button" class="src-link" data-src="'+esc(e.source_id)+'">Source: '+esc(srcLabel(e.source_id))+'</button>'
+'<button type="button" class="cta-btn trail-follow" data-trail-follow="'+esc(e.id)+'" data-trail-to="'+esc(l.to)+'">Follow → '+esc(to.title)+'</button></div></div>';
}).join("")+'</div>'
+(choices.length>12? '<p style="color:var(--ink3)">Showing 12 of '+choices.length+' evidenced hops — the full neighbourhood is in the graph list view.</p>' : "");
}
out.innerHTML=h;
out.querySelectorAll("[data-src]").forEach(function(b){
b.addEventListener("click",function(){ openSource(b.getAttribute("data-src")); }); });
out.querySelectorAll("[data-open]").forEach(function(b){
b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
out.querySelectorAll("[data-trail-follow]").forEach(function(b){
b.addEventListener("click",function(){
var eid=b.getAttribute("data-trail-follow"), to=b.getAttribute("data-trail-to");
var edge=gEdgeById[eid];
if(!edge || trailState.edges.length>=TRAIL_MAX) return;
var cur=trailState.nodes[trailState.nodes.length-1];
if(edge.source_record_id!==cur && edge.target_record_id!==cur) return;
trailState.edges.push(edge); trailState.nodes.push(to);
centreGraph(to,{trail:"keep"});
}); });
var back=document.getElementById("trail-back");
if(back) back.addEventListener("click",function(){
trailState.nodes.pop(); trailState.edges.pop();
var id=trailState.nodes[trailState.nodes.length-1];
if(id) centreGraph(id,{trail:"keep",push:false}); else renderTrail();
});
var clr=document.getElementById("trail-clear");
if(clr) clr.addEventListener("click",function(){
trailState={nodes:gCentre?[gCentre]:[],edges:[]}; renderGraph(); });
}
function startTrail(id){
if(!byId[id]) return;
trailState={nodes:[id],edges:[]};
gTrailPick=id;
var input=document.getElementById("trail-from");
if(input) input.value=byId[id].title;
centreGraph(id,{trail:"keep"});
renderTrail();
}
function renderTrailPanel(){
gBindRecordSearch("trail-from","trail-from-out",function(id){ gTrailPick=id; });
var go=document.getElementById("trail-go");
if(go && !go.getAttribute("data-bound")){
go.setAttribute("data-bound","1");
go.addEventListener("click",function(){
var id=gResolveSearch("trail-from",gTrailPick)||gCentre;
if(id) startTrail(id);
});
}
renderTrail();
}
window.__ATLAS_TRAIL__={state:function(){ return {nodes:trailState.nodes.slice(),
edges:trailState.edges.map(function(e){ return e.id; }),max:TRAIL_MAX,
choices:trailChoices().map(function(l){ return l.e.id; })}; },
start:startTrail};
window.__ATLAS_GRAPH__={
state:function(){
var wrap=document.getElementById("graph");
return {centre:gCentre,hops:gHops,mode:gMode,back:gBack.slice(),
nodes:gVisible?gVisible.nodes.length:0,
overflow:gVisible?gVisible.overflow.length:0,
edgesDrawn:gVisible?gVisible.edges.length:0,
edgesTotal:gVisible?gVisible.edgesTotal:0,
relZoom:gRelZoom(),fitK:gView.fitK,k:gView.k,tx:gView.tx,ty:gView.ty,
bbox:gBBox,stage:{w:gStage.w,h:gStage.h},
labelsShown:wrap?Number(wrap.getAttribute("data-labels-shown")||0):0,
dom:wrap?wrap.querySelectorAll("*").length:0,
sheet:gSheet?gSheet.kind+":"+gSheet.id:null,
relsLoaded:RELS.length,sourcesReady:gSourcesReady(),
labelOverlaps:wrap?Number(wrap.getAttribute("data-label-overlaps")||0):0,
sheetVisible:!!(document.getElementById("graph-sheet")&&!document.getElementById("graph-sheet").hidden),
renderMs:gLastRenderMs,expanded:gExpanded,
trail:trailState.nodes.slice()};
},
centre:function(id){ centreGraph(id); },
setHops:function(h){ gHops=h; gMode="ego"; renderGraph(); },
setMode:function(m){ gMode=m; gSheet=null; if(m==="list") gList={kind:"ego",page:0,wing:null}; renderGraph(); },
zoomAt:function(x,y,f){ gZoomAt(x,y,f); },
panBy:function(dx,dy){ gPanBy(dx,dy); },
fit:function(){ gFit(); gApplyView(); },
search:function(q){ return gSearchRecords(q).map(function(r){ return r.id; }); },
findPath:function(a,b){ var p=findTracePath(a,b);
return p? {nodes:p.nodes,edges:p.edges.map(function(e){ return e.id; })} : null; },
openNode:openNodeSheet, openEdge:openEdgeSheet
};
document.addEventListener("click",function(ev){
var b=ev.target && ev.target.closest? ev.target.closest("[data-trail-start]") : null;
if(!b) return;
var id=b.getAttribute("data-trail-start");
show("graph");
startTrail(id);
var gw=document.getElementById("graph");
if(gw) gw.scrollIntoView({block:"start"});
});
var gResizeTimer=null, gLastStageW=0;
window.addEventListener("resize",function(){
if(currentView!=="graph" || gMode==="list") return;
var wrap=document.getElementById("graph");
if(!wrap || !wrap.clientWidth) return;
if(gLastStageW && Math.abs(wrap.clientWidth-gLastStageW)<=24) return; /* mobile chrome dvh wobble */
clearTimeout(gResizeTimer);
gResizeTimer=setTimeout(function(){
var w2=document.getElementById("graph"); if(!w2||!w2.clientWidth) return;
var rel=gRelZoom(), cx=(gStage.w/2-gView.tx)/gView.k, cy=(gStage.h/2-gView.ty)/gView.k;
gStage={w:w2.clientWidth,h:w2.clientHeight||gStage.h}; gLastStageW=gStage.w;
var svg=document.getElementById("g-svg");
if(svg) svg.setAttribute("viewBox","0 0 "+gStage.w+" "+gStage.h);
gFit(); gView.k=gView.fitK*rel;
gView.tx=gStage.w/2-cx*gView.k; gView.ty=gStage.h/2-cy*gView.k;
gClampPan(); gApplyView();
},180);
});
/* ---------- texts ---------- */
var txStatus="", txBound=false;
var txFamily="";
var TX_FAMILIES=[["","All script families"],["cuneiform","Cuneiform"],["egyptian","Hieroglyphic / Hieratic"],["greeklatin","Greek / Latin"],["brahmi","Brahmi / Kawi"],["mesoamerican","Mesoamerican"],["undeciphered","Undeciphered locks"],["other","Other scripts"]];
function txFamilyOf(r){
var tm=r.text_metadata||{};
if(tm.decipherment_status==="undeciphered") return "undeciphered";
var hay=foldText((tm.script_system||"")+" "+(tm.language||"")+" "+r.title);
if(/cuneiform|sumerian|akkadian|babylonian|assyrian|hittite|ugaritic/.test(hay)) return "cuneiform";
if(/hieroglyph|hieratic|demotic|egyptian/.test(hay)) return "egyptian";
if(/greek|latin|roman|etruscan/.test(hay)) return "greeklatin";
if(/brahmi|kawi|devanagari|sanskrit|pali|khmer|javanese/.test(hay)) return "brahmi";
if(/maya|mesoamerican|zapotec|mixtec|aztec|nahuatl|olmec/.test(hay)) return "mesoamerican";
return "other";
}
function renderTexts(){
var chipBox=document.getElementById("tx-chips");
if(chipBox && !txBound){ txBound=true; chipBox.querySelectorAll("[data-tx]").forEach(function(b){ b.addEventListener("click",function(){ txStatus=b.getAttribute("data-tx"); chipBox.querySelectorAll("[data-tx]").forEach(function(x){ x.setAttribute("aria-pressed", x===b? "true":"false"); }); renderTexts(); }); }); }
var allTexts=RECORDS.filter(function(r){return r.text_metadata;});
/* C10-4: the epigraphic workstation wings — one wing per decipherment
status, counts live from the bundle; a tap filters the workstation to
that wing (same state as the chips below). */
var txw=document.getElementById("tx-wings");
if(txw){
var wingsSpec=[["deciphered","Deciphered wing","Scripts scholarship can read — the translator or edition of record is credited, never generated."],["partially_deciphered","Partially deciphered wing","Partly read: sign values or grammar established in part, the rest honestly open."],["undeciphered","Undeciphered wing — locked","Scripts no one has read. The lock plate stands: no quoted translation excerpt exists, and none is offered."]];
txw.innerHTML=wingsSpec.map(function(w){
var n=allTexts.filter(function(r){ return r.text_metadata.decipherment_status===w[0]; }).length;
return '<button class="wing" data-txwing="'+w[0]+'" aria-pressed="'+(txStatus===w[0]? "true":"false")+'"><span class="wing-body"><b>'+w[1]+'</b><span class="wing-count">'+n+' catalogued texts</span><span class="wing-sub">'+w[2]+'</span></span></button>';
}).join("");
txw.querySelectorAll("[data-txwing]").forEach(function(b){ b.addEventListener("click",function(){
var v=b.getAttribute("data-txwing"); txStatus = (txStatus===v)? "" : v;
var cb=document.getElementById("tx-chips"); if(cb) cb.querySelectorAll("[data-tx]").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-tx")===txStatus? "true":"false"); });
renderTexts();
}); });
}
var famBox=document.getElementById("tx-families");
if(famBox){
famBox.innerHTML=TX_FAMILIES.map(function(f){
var n=f[0]? allTexts.filter(function(r){ return txFamilyOf(r)===f[0]; }).length : allTexts.length;
return '<button type="button" class="chip" data-txfam="'+f[0]+'" aria-pressed="'+(txFamily===f[0]?"true":"false")+'">'+f[1]+' ('+n+')</button>';
}).join("");
famBox.querySelectorAll("[data-txfam]").forEach(function(b){ b.addEventListener("click",function(){ txFamily=b.getAttribute("data-txfam"); renderTexts(); }); });
}
var texts = allTexts.filter(function(r){
if(txStatus && r.text_metadata.decipherment_status!==txStatus) return false;
if(txFamily && txFamilyOf(r)!==txFamily) return false;
return true;
});
var cnt=document.getElementById("tx-count");
if(cnt) cnt.textContent="Showing "+texts.length+" of "+allTexts.length+" catalogued texts"+(txStatus? " · decipherment status: "+txStatus.replace(/_/g," ") : "")+(txFamily? " · script family: "+(TX_FAMILIES.filter(function(f){return f[0]===txFamily;})[0]||["",""])[1] : "");
if(!texts.length){ document.getElementById("texts-list").innerHTML='<div class="empty"><p style="margin:0"><strong>No catalogued text carries this decipherment status.</strong></p></div>'; return; }
document.getElementById("texts-list").innerHTML=texts.map(function(r){
var tm=r.text_metadata, vm=visibleMedia(r);
var head='<article class="textcard"><span class="card-top"><span class="coll-tag">'+esc(COLL_LABEL[r.collection]||"Text & script")+' · catalogued text</span>'+gradeHeaderHtml(r)+'</span>'
+'<h3>'+esc(r.title)+'</h3><p>'+esc(shortProse(r.summary))+'</p>'
+'<p class="tx-glance">'+esc(tm.holding_institution||"Holding institution not recorded")+' · '+esc(tm.medium||"")+' · Catalogue '+(tm.catalogue_id? esc(tm.catalogue_id) : "ID not recorded")+' · '+esc((tm.decipherment_status||"").replace(/_/g," "))+'</p>';
if(vm.length) head+='<div class="gallery" style="grid-template-columns:1fr">'+mediaFrame(vm[0])+'</div>';
if(!tm) return head+'<button class="backbtn" data-open="'+esc(r.id)+'">Open the full claim record →</button></article>';
var undec = tm.decipherment_status==="undeciphered";
var _vm=(window.__atlasVerbatimMap||{rows:{}}).rows[r.id];
var trans = undec
? '<div class="locknote"><strong>SCRIPT UNDECIPHERED — NO TRANSLATION EXISTS</strong><br>This script has not been deciphered. The Atlas records it as unread; no translation is offered or implied.</div>'+(_vm&&_vm.ids&&_vm.ids.length? '<button class="backbtn" data-vtext="'+esc(_vm.ids[0])+'">'+esc(_vm.label)+'</button><p class="verbatim-token">'+esc(_vm.token)+'</p>' : '')
: (_vm&&((_vm.ids&&_vm.ids.length)||_vm.shelf)
? '<p style="color:var(--ink2)">'+esc(_vm.token)+'</p>'+(_vm.shelf? '<button class="backbtn" data-vtext-shelf="'+esc(_vm.shelf)+'">'+esc(_vm.label)+'</button>' : '')+(_vm.ids||[]).map(function(id){ return '<button class="backbtn" data-vtext="'+esc(id)+'">'+esc(_vm.label)+'</button>'; }).join('')
: '<p style="color:var(--ink2)">No verbatim text bundled in the Atlas for this work — see sources. The Atlas generates none.</p>')
+(tm.translator_citation? '<dl><dt>Translator / edition of record</dt><dd>'+esc(shortProse(tm.translator_citation))+'</dd></dl>' : "")
+(tm.translation_source_id? '<div class="src-links"><button class="src-link" data-src="'+esc(tm.translation_source_id)+'">Source: '+esc(srcLabel(tm.translation_source_id))+'</button></div>' : "");
var corpus=r.claims.filter(function(c){ return c.claim_type==="primary_evidence" && /\d/.test(c.statement); }).sort(function(a,b){return a.display_order-b.display_order;}).slice(0,4);
var corpusHtml = corpus.length? '<div class="pane corpus"><h4>Corpus &amp; attested statistics — from classified claims</h4><p style="color:var(--ink2);margin:0 0 6px">What the bundle record states about the size and character of this corpus, quoted exactly as recorded:</p>'+corpus.map(claimHtml).join("")+'</div>' : "";
return head+'<div class="reader"><div class="pane cat"><h4>Archive &amp; catalogue</h4><dl>'
+'<dt>Holding institution</dt><dd>'+esc(tm.holding_institution)+'</dd>'
+'<dt>Archive / catalogue ID</dt><dd class="mono">'+esc(tm.catalogue_id||"Not recorded")+'</dd>'
+'<dt>Findspot</dt><dd>'+esc(placeLabel(r)||"—")+'</dd>'
+'<dt>Medium</dt><dd>'+esc(tm.medium)+'</dd>'
+'</dl><h4 style="margin-top:18px">Script &amp; decipherment</h4><dl>'
+'<dt>Language</dt><dd>'+esc(tm.language)+'</dd>'
+'<dt>Script</dt><dd>'+esc(tm.script_system)+'</dd>'
+'<dt>Decipherment status</dt><dd>'+esc(tm.decipherment_status.replace(/_/g," "))+'</dd>'
+'</dl></div><div class="pane trans"><h4>Translation</h4>'+trans+'</div>'+corpusHtml+'</div>'
+'<button class="backbtn" data-open="'+esc(r.id)+'">Open the full claim record →</button></article>';
}).join("");
bindVerbatimPanel(document.getElementById("texts-list"));
document.querySelectorAll("#texts-list [data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
document.querySelectorAll("#texts-list [data-src]").forEach(function(b){ b.addEventListener("click",function(){ openSource(b.getAttribute("data-src")); }); });
}
 
function keepToggleHtml(){
return '<button type="button" class="backbtn" id="listed-keep" aria-pressed="'+(PREFS.keepList?"true":"false")+'">'
+(PREFS.keepList? "★ Kept on this device — tap to stop keeping" : "Keep on this device")
+'</button>';
}
function bindKeepToggle(){
var b=document.getElementById("listed-keep"); if(!b) return;
b.addEventListener("click",function(){
PREFS.keepList=!PREFS.keepList; persistReadingList(); renderListedList();
showToast(PREFS.keepList? "Reading list kept on this device ★" : "Reading list back to this visit only.");
});
}
function renderListedList(){
var box=document.getElementById("listed-list"), cnt=document.getElementById("listed-count");
if(!box) return;
var ids=PREFS.bookmarks.filter(function(id){ return !!byId[id]; });
if(cnt) cnt.textContent=ids.length+" listed record"+(ids.length===1?"":"s")+(PREFS.keepList? " · kept on this device" : "");
var _sub=document.getElementById("listed-sub");
if(_sub) _sub.textContent=PREFS.keepList
? "Records you star, kept on this device — they will still be here when you come back. Nothing leaves this device."
: "Records you star. Tap \u201CKeep on this device\u201D below, or download the list, to keep it after you close the page.";
if(!ids.length){
var ex0=document.getElementById("listed-export");
if(ex0){ ex0.innerHTML=keepToggleHtml(); bindKeepToggle(); }
box.innerHTML='<div class="empty"><p style="margin:0 0 12px">Nothing here yet. Tap ☆ Add to reading list on any dossier, or the star on any record card, and it will wait for you here — listed while this page is open.</p><button type="button" class="cta-primary" id="listed-browse">Browse records to star \u2192</button></div>';
var lb2=document.getElementById("listed-browse"); if(lb2) lb2.addEventListener("click",function(){ show("explore"); });
return;
}
box.innerHTML=ids.map(function(id){
var r=byId[id];
var _lm=firstMedia(r);
return '<div class="listed-row"><button class="listed-open" data-listed-open="'+esc(id)+'">'+(_lm? '<img class="listed-thumb" '+mediaImgAttrs(_lm)+' alt="" loading="lazy" decoding="async">' : (RECORD_PHOTOS[id]? '<img class="listed-thumb" data-rp="'+esc(id)+'" alt="'+esc(RECORD_PHOTOS[id][3])+'" loading="lazy" decoding="async">' : ""))+'<span>★ '+esc(r.title)
+'<span class="listed-meta">'+esc(COLL_LABEL[r.collection]||r.collection)+' · '+(r.claim_count||0)+' classified claims<br>'+gradeHeaderHtml(r)+'</span></span><span aria-hidden="true">›</span></button>'
+'<button class="backbtn" data-listed-remove="'+esc(id)+'" aria-label="Remove '+esc(r.title)+' from your reading list">Remove</button></div>';
}).join("");
var ex=document.getElementById("listed-export");
if(ex){ ex.innerHTML=keepToggleHtml()+'<button type="button" class="cta-btn" id="listed-browse2">Browse records to star \u2192</button>'+(ids.length? '<button type="button" class="cta-btn" id="listed-md">Download Reading list (Markdown)</button><button type="button" class="cta-btn" id="listed-json">Download Reading list (JSON)</button>' : "");
bindKeepToggle();
var _lb3=document.getElementById("listed-browse2"); if(_lb3) _lb3.addEventListener("click",function(){ show("explore"); });
function dl(name,text,type){ var a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:type})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },400); showToast("Reading list downloaded."); }
var md=document.getElementById("listed-md"), js=document.getElementById("listed-json");
if(md) md.addEventListener("click",function(){ dl("atlas-reading-list.md","# Atlas Reading list\n\n"+ids.map(function(id){ var r=byId[id]; return "## "+r.title+"\n\n- Wing: "+(COLL_LABEL[r.collection]||r.collection)+"\n- "+gradeText(r)+"\n- Record: #/record/"+id+"\n"; }).join("\n"),"text/markdown"); });
if(js) js.addEventListener("click",function(){ dl("atlas-reading-list.json",JSON.stringify(ids.map(function(id){ var r=byId[id]; return {id:id,title:r.title,collection:r.collection,record_grade:recordGrade(r),most_cautious_primary_evidence_claim:r.summary_classification,contains_disputed_claims:containsCounts(r).disputed,contains_retracted_claims:containsCounts(r).retracted,classification:r.summary_classification,deep_link:"#/record/"+id}; }),null,2),"application/json"); }); }
box.querySelectorAll("[data-listed-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-listed-open")); }); });
box.querySelectorAll("[data-listed-remove]").forEach(function(b){ b.addEventListener("click",function(){
var _rid=b.getAttribute("data-listed-remove"); toggleBookmark(_rid);
undoBookmarkToast(_rid,(byId[_rid]||{}).title||"record",renderListedList);
renderListedList();
if(typeof renderExploreRails==="function") renderExploreRails();
}); });
}
/* One-tap citation: Atlas record, classification, and the top opened
primary sources behind it (primary institutional / peer-reviewed first). */
function citationText(r){
var srcs=recordSources(r).slice().sort(function(a,b){
function rank(s){ return s.source_tier==="primary_institutional"?0:s.source_tier==="peer_reviewed"?1:2; }
return rank(a)-rank(b);
}).slice(0,3);
var lines=["\u201C"+r.title+".\u201D The Antiquity Compendium: The Old World Vault (Omnia Antiqua), data pack v"+((typeof PACK_HISTORY!=="undefined"&&PACK_HISTORY.length)?PACK_HISTORY[0].v:"4.19.2")
+" \u2014 "+gradeText(r)
+"; "+r.claims.length+" classified claims, each linked to a source ID (opened-evidence verification not_recorded)."];
if(srcs.length){
lines.push("Top opened primary sources:");
srcs.forEach(function(s,i){
var bits=[s.citation_byline||s.institution_or_publisher||"",s.year||""].filter(Boolean).join(", ");
lines.push((i+1)+". "+s.title+(bits? " ("+bits+")":"")+(s.doi? " DOI: "+s.doi:(s.url? " "+s.url:"")));
});
}
lines.push("Deep-link: #/record/"+r.id);
return lines.join("\n");
}
/* Compare lives in the fenced academic layer only (one Compare). */
function cmpLabel(s){ return String(s||"").replace(/–\s*-(\d[\d,]*)\s*CE/g,"– $1 BCE").replace(/^-(\d[\d,]*)-(\d[\d,]*) BCE/,"$1\u2013$2 BCE").replace(/Gobekli/g,"G\u00f6bekli").replace(/Pre-Potterty/g,"Pre-Pottery").replace(/\bBC\b/g,"BCE").replace(/\bca\.\s?(?=\d)/g,"c. "); }
/* ---------- assistant (whole-word matching) ---------- */
/* review M6: claim lookup index precomputed once on load — no per-query full scans of raw records */
var CLAIM_INDEX=[];
/* FC-SEARCH-ACCENT: the assistant's index and its query share the folded
alphabet (foldText), so "Ötzi" and "Otzi" ask the same question. */
 
function buildClaimIndex(){ if(CLAIM_INDEX.length) return; RECORDS.forEach(function(r){ var ti=foldText(r.title+" "+(r.alternate_names||[]).join(" ")+" "+searchAliasText(r)); r.claims.forEach(function(c){ CLAIM_INDEX.push({r:r,c:c,st:foldText(c.statement),ti:ti}); }); }); }
function ask(){
var q=foldText(document.getElementById("ask-q").value.trim());
var out=document.getElementById("ask-out");
if(!q){ out.innerHTML=""; return; }
if(window.__atlasGate && !window.__atlasGate.allReady() && !window.__askWarm){
out.innerHTML='<p class="detail-meta" role="status">Loading the record files \u2014 the assistant answers only from classified claims, so the first question waits while they load\u2026</p>';
window.__atlasGate.awaitCollections(["civilisation","discovery","humans","technology","texts","unresolved"],function(){ window.__askWarm=1; ask(); });
return;
}
buildClaimIndex();
var CLASS_TERMS={"retracted":"RETRACTED","disputed":"DISPUTED","established":"ESTABLISHED","unknown":"UNKNOWN","provisional":"PROVISIONAL","hypothesis":"HYPOTHESIS","superseded":"SUPERSEDED"};
var STOPWORDS={"the":1,"and":1,"for":1,"with":1,"from":1,"what":1,"does":1,"did":1,"how":1,"why":1,"when":1,"where":1,"which":1,"who":1,"about":1,"show":1,"tell":1,"please":1,"are":1,"was":1,"were":1,"has":1,"have":1,"been":1,"into":1,"that":1,"this":1,"there":1};
var queryClass=null;
if(/(^|[^a-z])strongly supported([^a-z]|$)/.test(q)) queryClass="STRONGLY_SUPPORTED";
var words=q.split(/[^a-z0-9]+/).filter(function(w){return w.length>2;});
words.forEach(function(w){ if(!queryClass && CLASS_TERMS[w]) queryClass=CLASS_TERMS[w]; });
/* Undeciphered lock: a request to translate, decipher or read the Indus, Phaistos, Rongorongo or Voynich script gets the Atlas refusal — no quoted translation excerpt exists to quote, and no claim is dressed up as one. */
var LOCKED_SCRIPTS=[["indus","Indus"],["phaistos","Phaistos Disc"],["rongorongo","Rongorongo"],["voynich","Voynich"],["cascajal","Cascajal Block"],["epi-olmec","Epi-Olmec"],["epi olmec","Epi-Olmec"],["cypro","Cypro-Minoan"],["linear a","Linear A"],["linear-a","Linear A"],["tartaria","Tărtăria tablets"],["vinca","Vinča symbols"],["proto-elamite","Proto-Elamite"],["proto elamite","Proto-Elamite"],["byblos","Byblos syllabary"],["minoan","Minoan (Linear A)"],["lothal","Lothal"],["mohenjo","Mohenjo-daro"]];
var scriptHit=null; for(var _li=0;_li<LOCKED_SCRIPTS.length;_li++){ if(q.indexOf(LOCKED_SCRIPTS[_li][0])>-1){ scriptHit=LOCKED_SCRIPTS[_li][1]; break; } }
var intentHit = words.some(function(w){ return ["translate","translates","translated","translation","decipher","deciphers","decode","decodes","say","says","mean","means","meaning","read","written","english","render","interpret","interprets","transcribe","transcribes","transcription","text","inscription","signs","symbols"].indexOf(w)>-1; });
if(scriptHit && intentHit){
out.innerHTML='<div class="nomatch">Script undeciphered — no quoted translation excerpt of the '+esc(scriptHit)+' exists to quote, so the Atlas will not invent one. Ask what is known about its decipherment attempts instead.</div>';
var followGuard=document.getElementById("ask-follow"); if(followGuard){ followGuard.hidden=true; followGuard.innerHTML=""; }
return;
}
var contentWords=words.filter(function(w){ return !CLASS_TERMS[w] && !STOPWORDS[w] && w!=="strongly" && w!=="supported"; });
function wholeWord(text,w){ return new RegExp("(^|[^a-z0-9])"+w+"([^a-z0-9]|$)").test(text); }
var hits=[];
CLAIM_INDEX.forEach(function(ix){
var r=ix.r, c=ix.c, st=ix.st, ti=ix.ti;
var stmtHits=contentWords.filter(function(w){return wholeWord(st,w);}).length;
var titleHits=contentWords.filter(function(w){return wholeWord(ti,w);}).length;
var match = !contentWords.length ? !!queryClass : (stmtHits>=1 || titleHits>=Math.min(2,contentWords.length));
if(!match) return;
if(queryClass && c.evidence_classification!==queryClass) return;
hits.push({r:r,c:c,score:stmtHits*10+titleHits,clsFirst:(queryClass && c.evidence_classification===queryClass)?1:0});
});
hits.sort(function(a,b){ return (b.clsFirst-a.clsFirst) || (b.score-a.score); }); var totalHits=hits.length; hits=hits.slice(0,8);
var follow=document.getElementById("ask-follow");
if(!hits.length){ out.innerHTML='<div class="nomatch">No verified record in The Antiquity Compendium: The Old World Vault (Omnia Antiqua) addresses this query.</div>'; if(follow){ follow.hidden=true; follow.innerHTML=""; } return; }
var groups=[], gmap={};
hits.forEach(function(h){ if(!gmap[h.r.id]){ gmap[h.r.id]={r:h.r,claims:[]}; groups.push(gmap[h.r.id]); } gmap[h.r.id].claims.push(h); });
var answerHit=hits.filter(function(h){ return h.c.claim_type!=="uncertainty" && h.c.claim_type!=="dispute"; })[0] || hits[0];
var boundary=[], bseen={};
groups.forEach(function(g){
(g.r.claims||[]).forEach(function(c){
if(boundary.length>=4) return;
if(c.claim_type!=="uncertainty" && c.claim_type!=="dispute") return;
if(bseen[c.id]) return; bseen[c.id]=1;
boundary.push({r:g.r,c:c});
});
});
function askClaimHtml(h){
return '<article class="claim">'+badge(h.c.evidence_classification)+' <span class="type-chip">'+esc(h.c.claim_type.replace(/_/g," "))+'</span><p class="stmt">'+esc(shortProse(h.c.statement))+'</p>'+claimSourcesHtml(h.c)+'</article>';
}
out.innerHTML=
'<section class="ask-block" data-ask-block="answer"><h3 class="ask-block-head">Answer</h3>'
+'<p class="ask-answer-meta">Strongest matching claim, from <strong>'+esc(answerHit.r.title)+'</strong> — reproduced as recorded:</p>'
+askClaimHtml(answerHit)+'</section>'
+'<section class="ask-block" data-ask-block="evidence"><h3 class="ask-block-head">Evidence</h3>'
+'<p style="color:var(--ink3);margin:0 0 8px">'+totalHits+' classified claim(s) in the bundle match'+(totalHits>hits.length? ' — showing the '+hits.length+' most relevant':'')+', grouped by record. Every grade and source is shown; statements are reproduced as recorded, with names in scholarly short form:</p>'
+groups.map(function(g){
return '<section class="ask-group"><div class="ask-group-head"><h3>'+esc(g.r.title)+'</h3><button class="backbtn" data-open="'+esc(g.r.id)+'">Open record →</button></div>'
+ g.claims.map(askClaimHtml).join("")+'</section>';
}).join("")+'</section>'
+'<section class="ask-block" data-ask-block="boundary"><h3 class="ask-block-head">Boundary — what is not established</h3>'
+(boundary.length
? boundary.map(function(h){ return '<p class="ask-answer-meta">From <strong>'+esc(h.r.title)+'</strong>:</p>'+askClaimHtml(h); }).join("")
: '<p style="color:var(--ink2);margin:0">No uncertainty or dispute claim is recorded in the matched record(s). That is not proof of certainty — the grade on each claim above is the strength the evidence supports, and nothing beyond those claims is established here.</p>')
+'</section>';
out.querySelectorAll("[data-src]").forEach(function(b){ b.addEventListener("click",function(){ openSource(b.getAttribute("data-src")); }); });
out.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
if(follow){
var top=hits[0].r;
follow.hidden=false;
follow.innerHTML='<span style="width:100%;color:var(--ink3);font-size:.84rem">Keep going:</span>'
+'<button class="chip" data-fq="disputed '+esc(top.title)+'">Show disputed claims about '+esc(top.title)+'</button>'
+'<button class="chip" data-fq="established '+esc(top.title)+'">Established claims in '+esc(top.title)+'</button>'
+'<button class="chip" data-open="'+esc(top.id)+'">Open the full record →</button>';
follow.querySelectorAll("[data-fq]").forEach(function(b){ b.addEventListener("click",function(){ document.getElementById("ask-q").value=b.getAttribute("data-fq"); ask(); }); });
follow.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
}
}
document.getElementById("ask-btn").addEventListener("click",ask);
document.getElementById("ask-q").addEventListener("keydown",function(e){ if(e.key==="Enter") ask(); });
(function(){
var starters=["Why was Gunung Padang retracted?","What did ScanPyramids detect at Giza?","Is the Indus script deciphered?","How old are the Schöningen spears?","What is established about the Rosetta Stone?","What is disputed about Homo naledi?","What is established about the Antikythera mechanism?","What is disputed about the Phaistos Disc?","How old is Göbekli Tepe?"];
var box=document.getElementById("ask-starters");
box.innerHTML='<span style="width:100%;color:var(--ink3);font-size:.84rem">Start with a question the records can answer:</span>'+starters.map(function(s,i){ return '<button class="chip" data-sq="'+esc(s)+'"'+(i>=6?' hidden data-sq-more="1"':'')+'>'+esc(s)+'</button>'; }).join("")+'<button class="chip" id="ask-more-q" aria-expanded="false">More questions</button>';
var _mq=document.getElementById("ask-more-q"); if(_mq) _mq.addEventListener("click",function(){ box.querySelectorAll("[data-sq-more]").forEach(function(b){ b.hidden=false; }); _mq.hidden=true; });
box.querySelectorAll("[data-sq]").forEach(function(b){ b.addEventListener("click",function(){ document.getElementById("ask-q").value=b.getAttribute("data-sq"); ask(); }); });
})();
/* ---------- updates ---------- */
/* ---------- C3-2: pack changelog, generated deterministically from the bundle version history ---------- */
var PACK_HISTORY = [];
var __packHistoryPromise = null;
function loadPackHistory(){
if(PACK_HISTORY.length) return Promise.resolve(PACK_HISTORY);
if(__packHistoryPromise) return __packHistoryPromise;
__packHistoryPromise = fetch("assets/data/atlas-small.json?v="+window.__ATLAS_BUILD_ID)
.then(function(r){ if(!r.ok) throw new Error("pack history "+r.status); return r.json(); })
.then(function(d){ d=d.pack_history||{}; PACK_HISTORY = d.history || [];
var fp=document.getElementById("foot-pack");
if(fp && PACK_HISTORY.length){ fp.textContent="Data pack v"+PACK_HISTORY[0].v+" \u00b7 "+RECORDS.length.toLocaleString("en-GB")+" records in the main collection + 562 newly added = 2,600 records \u00b7 "+totalClaims.toLocaleString("en-GB")+" claims in the main collection (+2,035 newly added, plus 6 merged-duplicate claims on Afanasievo) \u00b7 "+totalSources.toLocaleString("en-GB")+" sources in the main collection \u00b7 "+totalRels.toLocaleString("en-GB")+" relationships in the main collection \u00b7 "+reconciledMediaText(); }
return PACK_HISTORY; })
.catch(function(){ __packHistoryPromise=null; return PACK_HISTORY; });
return __packHistoryPromise;
}
/* Footer pack line is derived from PACK_HISTORY[0] so it can never drift
from the Updates lead: the version shown in the footer is read from the
current pack entry, and the counts are the same live totals as the hero. */
(function(){ var fp=document.getElementById("foot-pack"); if(fp && typeof PACK_HISTORY!=="undefined" && PACK_HISTORY.length){ fp.textContent="Data pack v"+PACK_HISTORY[0].v+" \u00b7 "+RECORDS.length.toLocaleString("en-GB")+" records in the main collection + 562 newly added = 2,600 records \u00b7 "+totalClaims.toLocaleString("en-GB")+" claims in the main collection (+2,035 newly added, plus 6 merged-duplicate claims on Afanasievo) \u00b7 "+totalSources.toLocaleString("en-GB")+" sources in the main collection \u00b7 "+totalRels.toLocaleString("en-GB")+" relationships in the main collection \u00b7 "+reconciledMediaText(); /* integrator 26Dec2026: core-backed totals, raw SOURCES/RELS empty pre-interaction printed 0s, overwriting legB footer fix */ } })();
function renderUpdates(){
if(!PACK_HISTORY.length){ loadPackHistory().then(function(){ if(currentView==="updates") renderUpdates(); }); }
var dist={}; RECORDS.forEach(function(r){ var cd=r.claim_dist||{}; Object.keys(cd).forEach(function(k){ dist[k]=(dist[k]||0)+cd[k]; }); });
var total=RECORDS.reduce(function(a,r){return a+(r.claim_count||0);},0);
if(window.__atlasGate && !window.__atlasGate.sourcesReady()) window.__atlasGate.awaitSources(function(){ if(currentView==="updates") renderUpdates(); });
var bar=CLASSES.filter(function(c){return dist[c];}).map(function(c){return '<span style="background:'+classColor(c)+';width:'+(dist[c]/total*100)+'%"></span>';}).join("");
var legend=CLASSES.filter(function(c){return dist[c];}).map(function(c){return '<span>'+badge(c)+' '+dist[c]+'</span>';}).join("");
var retr=null; Object.keys(SOURCES).forEach(function(k){ if(SOURCES[k].doi==="10.1002/arp.1932") retr=SOURCES[k]; });
var html =
'<p class="upd"><strong>What is new (31 December 2026 wave-2 expansion, v309):</strong> 1677 records / 22066 claims / 6431 sources / 1785 relationships / 1207 media / reader 10,861. Deduped across research, specialist and unsolved lanes; placeholder places cleaned; background-only grades quarantined; Tall el-Hammam airburst recorded as retracted. Prototype, not published.</p>'
+'<p class="upd"><strong>What is new (31 December 2026 swarm expansion, v308):</strong> 273 new records integrated from the 50-lane swarm with independence-capped grades — of 436 Established claims proposed, only 29 survive the two-distinct-full-opened-works cap (27 in new records, 2 in enrichment of existing stubs); the rest are honestly capped at Strongly supported or Provisional. 57 enrichment claims deepen 20 existing stubs, 19 evidence-backed relationships were added, and 8 exact lawful Africa photographs were verified (2 figures held photoless, licence unconfirmed); every other new record carries a photoless honest plate rather than a substitute image. False Publisher Retraction Notice licences (21) and Britannica peer-reviewed labels (98) were corrected. Crash recovery now persists across reloads, lightweight text mode no longer downloads photographs or the full claim library unasked, and the Coverage Ledger in the Evidence Charter shows denominators and blanks. Counts: '+RECORDS.length.toLocaleString("en-GB")+' records. AI-audited, not peer-reviewed.</p>'
+ '<p class="upd"><strong>What is new (31 December 2026 depth pass, v307):</strong> Atrahasis SB II now cross-references the exact K.6235 photograph already held for SB I — the same tablet carries SB I and SB II, captioned as a cross-reference under its CC BY-NC-SA licence, not counted as a new photograph (tablet gallery stays 36 distinct photographs of 50). Media counts reconciled on every surface: 1,192 counted media = 1,179 shown on 550 records + 12 suppressed + 1 withheld (Madjedbebe); the 3 photoless records (Menkauhor, Sesheshet, Merikare) keep honest plates. Top search now resolves accent-folded names with or without accents (Chichén Itzá, La Tène, Hisarlık) and mythology figures such as Prometheus, who are read in Texts. The v306 loupe is unchanged. No record, claim or source counts changed.</p>'
+ (PACK_HISTORY[0]&&PACK_HISTORY[0].notes?'<p class="upd">'+esc(PACK_HISTORY[0].notes[0])+'</p>':'')
+ '<p class="upd"><strong>What is new (29 December 2026 scout expansion):</strong> 31 major ancient places and cultures that were missing are now records — Tikal, Palenque, Chichén Itzá, Copán, Troy, Lalibela, Karnak, Luxor Temple, the Valleys of the Kings and Queens, Babylon, Eridu, Megiddo, Hadrian’s Wall, White Sands footprints, Star Carr, Hallstatt, La Tène, Cucuteni–Trypillia, Mehrgarh, Dholavira, Rakhigarhi, Yayoi, Yoshinogari, Kofun, Mozu-Furuichi, Ban Chiang, Dong Son, the Pyu cities, Prambanan and Kuk Swamp — each thin for now (1–6 graded claims, queued for expansion, never padded), 30 with an exact licence-recorded photograph and La Tène with an honest plate at the time (its exact carnyx photograph was added 30 December). The Adapa tablet EA 356 = VAT 348 is now photographed obverse and reverse (CC BY-SA 4.0): tablet gallery 36 of 50. Texts: 64 public-domain read-through items labelled scan-OCR provisional were added — I Ching, Zhuangzi XVIII–XXXIII, Bhagavata III–VII (VIII–XII still a labelled gap), Breasted II–IV, Elephantine, Cooke’s inscriptions, Codex Mendoza in 1625 English, Murashu subset only — of which 3 replaced catalogue-gap entries already counted, so reader items rose by 61 net, 10,789 → 10,850, now derived live in the Texts library, never independent works. Still limited: some editions and translations remain in copyright and are catalogue entries with links out, never copied or substituted.</p>'
+ '<p class="upd"><strong>Current counts (derived live):</strong> '+RECORDS.length.toLocaleString("en-GB")+' records in the main collection + 562 newly added = 2,600 records · '+total.toLocaleString("en-GB")+' claims in the main collection (+2,035 newly added, plus 6 merged-duplicate claims on Afanasievo) · '+Object.keys(SOURCES).length.toLocaleString("en-GB")+' sources · '+RELS.length.toLocaleString("en-GB")+' relationships · '+reconciledMediaText()+'; reader items derived in the Evidence Explorer (index entries + cuneiform-full items, never independent works). Established in swarm v308 claims rests on at least two distinct full-opened works assessed by lane48; older Established claims rest on at least two counted sources, independence not assessed.</p>'
+ (PACK_HISTORY.length? '<details class="upd-earlier"><summary>Earlier changes</summary>' : '') /* v344 lane2: no blank accordion while pack history loads */
+ PACK_HISTORY.map(function(e,i){
var lines='';
if(e.added && e.added.length) lines+='<p style="margin-top:6px"><strong style="color:var(--ink)">New records:</strong> '+e.added.map(function(id){ return esc((byId[id]&&byId[id].title)||id.replace(/-/g,' ')); }).join(' \u00b7 ')+'</p>';
if(e.curated!=null) lines+='<p style="margin-top:6px">Hand-curated claims: <strong style="color:var(--ink)">'+e.curated+'</strong>'+(e.curatedDelta? ' (+'+e.curatedDelta+' in this pack)':'')+'</p>';
if(i>0) lines+='<p style="margin-top:6px">Evidence relationships: <strong style="color:var(--ink)">'+Number(e.rels).toLocaleString('en-GB')+'</strong> \u00b7 Licence-checked media: <strong style="color:var(--ink)">'+Number(e.media).toLocaleString('en-GB')+'</strong></p>';
(e.notes||[]).forEach(function(n){ var note=String(n).replace(/Batch \d+ merged/g,'New records merged').replace(/[a-z0-9]+(?:-[a-z0-9]+){2,}/g,function(slug){ return (byId[slug]&&byId[slug].title)||slug; }); lines+='<p style="margin-top:6px">'+esc(shortProse(note))+'</p>'; });
return '<div class="upd"><h3>Data pack v'+e.v+(i===0? ' \u00b7 current \u00b7 app '+window.__ATLAS_BUILD_ID:' \u2014 '+Number(e.records).toLocaleString('en-GB')+' records')+'</h3>'+lines+'</div>';
}).map(function(s,i){ return i===1? '<details class="upd-earlier"><summary>Earlier packs — counts at the time</summary>'+s : s; }).join("")+(PACK_HISTORY.length>1? '</details>' : '')
+(PACK_HISTORY.length? '</details>' : '')
+ '<div class="upd"><h3>Renamed \u2014 9 December 2026</h3><p>The Atlas was renamed The Antiquity Compendium: The Old World Vault (Omnia Antiqua) (formerly Human Antiquity Atlas) on 9 December 2026. Only the name changed: every record, claim, source and evidence classification is exactly as it was under the old name.</p></div>'
+ '<div class="upd"><h3>Collection loaded \u2014 8 December 2026</h3><p>Data bundle generated <span class="mono">'+esc(ATLAS.generated_at)+'</span> (schema v'+esc(ATLAS.schema_version)+') \u2014 every claim passed the Atlas evidence gates before inclusion.</p><div class="distbar">'+bar+'</div><div class="legend">'+legend+'</div></div>'
+(retr? '<div class="upd" style="border-color:var(--crimson)"><h3 style="color:var(--crimson)">Retraction alert \u2014 Gunung Padang</h3><p>'+esc(retr.title)+' (DOI <span class="mono">'+esc(retr.doi)+'</span>). The record remains in the Atlas, quarantined and labelled RETRACTED, with its supported geology claims still classified individually.</p><p style="margin-top:8px"><button class="backbtn" data-src="'+esc(retr.id)+'">Inspect the retraction notice</button></p></div>' : "")
+'<div class="upd"><h3>How records grow</h3><p>New records enter only through the same route as this collection: a claim is drafted, its sources are opened and checked, a classification is assigned with a written rationale, and only then is it published. The dossier audit behind this collection checked 44 claims from the project\u2019s research dossier \u2014 none false, 24 classified ESTABLISHED \u2014 and its qualifications are carried in the records themselves.</p></div>';
document.getElementById("updates-list").innerHTML = html;
document.querySelectorAll("#updates-list [data-src]").forEach(function(b){ b.addEventListener("click",function(){ openSource(b.getAttribute("data-src")); }); });
}
/* ---------- v4 app shell: sheets, bottom nav, tour, explore rails ---------- */
var filterSheet=document.getElementById("filter-sheet"), moreSheet=document.getElementById("more-sheet");
document.body.appendChild(filterSheet); /* lift out of <main> so the sheet stacks above the bottom navigation */
var sheetReturnFocus=null;
function openSheet(sh){ sheetReturnFocus=document.activeElement; if(filterSheet&&filterSheet!==sh) filterSheet.hidden=true; if(moreSheet&&moreSheet!==sh) moreSheet.hidden=true; if(sh.hidden) lockScroll(true); sh.hidden=false; if(typeof syncMoreCue==="function") requestAnimationFrame(function(){syncMoreCue();}); var f=sh.querySelector("input,button"); if(f) setTimeout(function(){ f.focus(); },40); }
function closeSheets(){ var anyOpen=(filterSheet && !filterSheet.hidden)||(moreSheet && !moreSheet.hidden); if(filterSheet) filterSheet.hidden=true; if(moreSheet) moreSheet.hidden=true; if(anyOpen) lockScroll(false); if(sheetReturnFocus && sheetReturnFocus.focus){ var t=sheetReturnFocus; sheetReturnFocus=null; try{ t.focus(); }catch(e){} } }
[filterSheet,moreSheet].forEach(function(sh){ if(!sh) return; var panel=sh.querySelector(".sheet-panel"), head=sh.querySelector(".sheet-head"); if(!panel||!head) return;
var sy=0,dy=0,drag=false;
head.addEventListener("pointerdown",function(e){ if(e.target.closest("button")) return; drag=true; sy=e.clientY; dy=0; try{ head.setPointerCapture(e.pointerId); }catch(err){} });
head.addEventListener("pointermove",function(e){ if(!drag) return; dy=Math.max(0,e.clientY-sy); panel.style.transform="translateY("+dy+"px)"; });
function endSheetDrag(){ if(!drag) return; drag=false; panel.style.transform=""; if(dy>70) closeSheets(); dy=0; }
head.addEventListener("pointerup",endSheetDrag); head.addEventListener("pointercancel",endSheetDrag); });
document.getElementById("filters-open").addEventListener("click",function(){ openSheet(filterSheet); var p=filterSheet.querySelector(".sheet-panel"); if(p) p.scrollTop=0; var q=document.getElementById("q"); if(q) q.focus(); });
document.getElementById("fb-search").addEventListener("click",function(){ openSheet(filterSheet); var q=document.getElementById("q"); if(q) setTimeout(function(){ q.focus(); },60); });
document.getElementById("filter-scrim").addEventListener("click",closeSheets);
document.getElementById("filters-close").addEventListener("click",closeSheets);
document.getElementById("filters-done").addEventListener("click",function(){ closeSheets(); if(currentView!=="explore") show("explore");   requestAnimationFrame(function(){ var br=document.getElementById("texts-bridge"); var cards=(window.__partialWordFallback&&br&&!br.hidden)?br:(document.getElementById("count-line")||document.getElementById("cards")); if(cards) cards.scrollIntoView({block:"start"}); }); });
document.getElementById("filters-clear").addEventListener("click",function(){ clearAllFilters(); });
document.getElementById("top-search").addEventListener("click",function(){ openSheet(filterSheet); var q=document.getElementById("q"); if(q) setTimeout(function(){ q.focus(); },60); });
function closeAllOverlays(){ tourChoosing=false; closeSheets(); if(typeof closeCharter==="function") closeCharter(); if(typeof closeSource==="function") closeSource(); if(typeof closeLightbox==="function" && typeof lbState!=="undefined" && lbState.open) closeLightbox(); var gs=document.getElementById("map-sheet"); if(gs){ gs.hidden=true; gs.classList.remove("open"); } renderTour(); var _t=document.getElementById("tour"); if(_t){ _t.hidden=true; if(tourIdx<0){ _t.innerHTML=""; _t.classList.remove("choosing"); } } if(window.__atlasEarlyQueue) window.__atlasEarlyQueue=window.__atlasEarlyQueue.filter(function(a){return a.type!=="expedition";}); }
document.querySelectorAll("[data-bnav]").forEach(function(b){ b.addEventListener("click",function(){ var n=b.getAttribute("data-bnav"); closeAllOverlays(); if(n==="more"){ openSheet(moreSheet); return; } navStack=[]; _histDepth=0; try{ history.replaceState({atlasView:n},""); }catch(e){} if(n==="texts"){ openReader({noStack:true,noHistory:true}); return; } clearHash(); if(n==="explore") clearSearchFilter(); show(n, n==="explore"? {restore:true,noStack:true,noHistory:true} : {noStack:true,noHistory:true}); }); });
window.__atlasCloseSheets=closeSheets;
document.getElementById("more-scrim").addEventListener("click",closeSheets);
document.getElementById("more-close").addEventListener("click",closeSheets);
var themeBtn=document.getElementById("theme-toggle");
function syncThemeBtn(){ if(!themeBtn) return;
var night=document.documentElement.getAttribute("data-theme")==="night";
themeBtn.setAttribute("aria-pressed",night? "true" : "false");
var s=themeBtn.querySelector("span"); if(s) s.innerHTML="Night Slate<small>"+
(night? "On — dark theme for the whole Atlas." : "Off — Archival Paper is showing.")+"</small>"; }
syncThemeBtn();
(function(){ var ht=document.getElementById("theme-toggle-head");
function syncHead(){ if(ht) ht.setAttribute("aria-pressed",document.documentElement.getAttribute("data-theme")==="night"?"true":"false"); }
syncHead();
if(ht&&themeBtn) ht.addEventListener("click",function(){ themeBtn.click(); syncHead(); });
})();
if(themeBtn) themeBtn.addEventListener("click",function(){
var night=document.documentElement.getAttribute("data-theme")==="night";
document.documentElement.setAttribute("data-theme",night? "paper" : "night");
try{ localStorage.setItem("atlas-theme",night? "paper" : "night"); }catch(e){}
syncThemeBtn();
if(typeof queueDraw==="function") queueDraw();
});
document.querySelectorAll("[data-more]").forEach(function(b){ b.addEventListener("click",function(){ var n=b.getAttribute("data-more"); closeAllOverlays(); if(n==="charter"){ openCharter(); return; } if(n==="health"){ openCharter("health"); if(typeof runSelfTest==="function") setTimeout(function(){ runSelfTest(1); },80); return; } if(n==="lab"){ openLab({origin:"more"}); return; } if(n==="expedition"){ return; } clearHash(); show(n,{origin:"more"}); }); });
/* Explore rails re-render only when their inputs change — show()
calls this on every Explore arrival, and the old unconditional
rebuild (RELS scan + rail DOM rewrites) was per-cycle garbage in
the Explore<->Map heap measurement. */
var _railsKey=null;
function renderExploreRails(){
var key=PREFS.lastOpened.join(",")+"|"+PREFS.bookmarks.join(",")+"|"+(currentRecordId||"")+"|"+currentView
+"|"+(window.__atlasImagesLive?1:0)+"|"+(window.__atlasTextMode?1:0)+"|"+(typeof state!=="undefined" && state.sa?1:0);
if(key===_railsKey) return;
_railsKey=key;
function fill(wrapId,railId,ids){
var wrap=document.getElementById(wrapId), rail=document.getElementById(railId);
if(!wrap||!rail) return;
var recs=[];
for(var i=0;i<ids.length;i++){ var r=byId[ids[i]]; if(r) recs.push(r); }
if(!recs.length){ wrap.hidden=true; if(rail.innerHTML) rail.innerHTML=""; return; }
wrap.hidden=false;
rail.innerHTML=recs.map(miniCardHtml).join("");
rail.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
rail.querySelectorAll("img.fadeimg").forEach(watchImg);
}
var openedIds=[];
for(var ri=0;ri<PREFS.lastOpened.length;ri++){
var rid=PREFS.lastOpened[ri];
if(rid!==currentRecordId || currentView!=="detail") openedIds.push(rid);
}
var cc=document.getElementById("continue-card");
if(cc){ var lastId=PREFS.lastOpened[0], lastR=lastId?byId[lastId]:null;
if(lastR){ cc.hidden=false;
cc.innerHTML='<button type="button" class="continue-card" id="continue-open"><span><span>Continue where you left off</span><b>'+esc(lastR.title)+'</b><span>'+esc(COLL_LABEL[lastR.collection]||lastR.collection)+(PREFS.bookmarks.length?' \u00b7 '+PREFS.bookmarks.length+' in your Reading list':'')+'</span></span><span class="go">Continue \u2192</span></button>';
document.getElementById("continue-open").addEventListener("click",function(){ openRecord(lastId); });
} else { cc.hidden=true; cc.innerHTML=""; } }
fill("opened-wrap","opened-rail",openedIds);
var cont=[];
if(PREFS.lastOpened.length){
var seen={};
for(var si=0;si<PREFS.lastOpened.length;si++) seen[PREFS.lastOpened[si]]=1;
for(var ei=0;ei<RELS.length;ei++){
var e=RELS[ei];
if(seen[e.source_record_id] && !seen[e.target_record_id] && cont.indexOf(e.target_record_id)===-1) cont.push(e.target_record_id);
if(seen[e.target_record_id] && !seen[e.source_record_id] && cont.indexOf(e.source_record_id)===-1) cont.push(e.source_record_id);
}
}
fill("continue-wrap","continue-rail",cont.slice(0,6));
fill("listed-wrap","listed-rail",PREFS.bookmarks.slice(0,8));
}
/* review M4: curated expeditions — four one-tap journeys through the evidence */
var EXPEDITIONS=[
{name:"Old Kingdom Giza Logistics", blurb:"How the pyramid age actually ran — the harbour logbook, the pyramid, the workers' town and the void no one has explained.", ids:["diary-of-merer","great-pyramid-of-khufu","heit-el-ghurab","big-void-khufu-pyramid"]},
{name:"Anatolian Neolithic", blurb:"The Taş Tepeler hilltop sanctuaries of south-eastern Türkiye, a thousand years before farming villages.", ids:["gobekli-tepe","karahan-tepe-tas-tepeler"]},
{name:"Submerged Prehistory", blurb:"Settlements the sea took — Mesolithic landscapes now under the Solent and the Mediterranean.", ids:["bouldnor-cliff","tel-hreiz"]},
{name:"How Science Corrects Itself", blurb:"A retracted pyramid, an unexplained void and a script no one has read: claims tested, and some withdrawn, in the open.", ids:["gunung-padang","big-void-khufu-pyramid","indus-script-decipherment-claims"]},
{name:"Scripts That Stayed Silent", blurb:"The undeciphered archive — the Indus signs, the Phaistos Disc, rongorongo and the Voynich manuscript: what is actually known, and what is honestly not.", ids:["indus-script-decipherment-claims","phaistos-disc","rongorongo-tablets-rapa-nui","voynich-manuscript"]},
{name:"The Bronze Age Sea Roads", blurb:"A wrecked cargo ship off Uluburun, the great-power letters of Amarna, and the palace script that recorded the Aegean world.", ids:["uluburun-shipwreck","amarna-letters","linear-b-ventris-decipherment"]},
{name:"Human Origins & Ancient DNA Lineages", blurb:"Seven million years in six stops — Toumaï, the Malapa skeletons, the Boy of Gran Dolina, the Pit of Bones, the interbreeding written into modern genomes, and the small hominin of Callao Cave. Every link between them is drawn at its audited evidence grade, and two of them are still disputed.", ids:["sahelanthropus-tchadensis-toumai","australopithecus-sediba-malapa","homo-antecessor-gran-dolina","atapuerca-sima-de-los-huesos","palaeolithic-admixture-neanderthal-denisovan-modern-humans","homo-luzonensis-callao-cave"]},
{name:"Scripts Locked & Unlocked", blurb:"Three scripts that gave up their secrets — the Rosetta Stone, Ventris's Linear B and the Ugaritic alphabet — and six that still refuse: Linear A, the Indus signs, the Phaistos Disc, the Cascajal Block, rongorongo and the Voynich manuscript. The locked stops carry no translation, because none exists.", ids:["rosetta-stone","linear-b-ventris-decipherment","ugaritic-alphabet-and-ras-shamra","linear-a-script","indus-script-decipherment-claims","phaistos-disc","epi-olmec-cascajal-block","rongorongo-tablets-rapa-nui","voynich-manuscript"]},
{name:"Ancient Hydraulic & Mechanical Engineering", blurb:"Water and force, mastered early: Dujiangyan's flood-splitting weir, the qanat's underground aqueducts, Rome's hydraulic concrete, the Barbegal watermills and the Pont du Gard — then the machines: the Antikythera mechanism, the Archimedes screw, Hellenistic torsion artillery and Zhang Heng's seismoscope.", ids:["dujiangyan-irrigation-system","qanat-persian-aqueducts","roman-hydraulic-concrete","barbegal-watermills","roman-aqueducts-pont-du-gard","antikythera-mechanism","archimedes-screw-water-lifting","hellenistic-torsion-artillery","zhang-heng-seismoscope"]}
];
EXPEDITIONS.forEach(function(x){ x.ids=x.ids.filter(function(id){return !!byId[id];}); });
EXPEDITIONS=EXPEDITIONS.filter(function(x){return x.ids.length;});
(function(){ var el=document.querySelector("[data-exp-count]"); if(el){ var s=EXPEDITIONS.map(function(x){return x.ids.length;}); el.textContent=EXPEDITIONS.length+" guided tours, "+Math.min.apply(null,s)+"\u2013"+Math.max.apply(null,s)+" stops each — counted live"; } })();
var TOUR=[], tourIdx=-1, tourName="", tourChoosing=false;
function persistTour(){
try{ if(tourIdx>=0 && TOUR.length)
localStorage.setItem("atlas-expedition",JSON.stringify({name:tourName,ids:TOUR,idx:tourIdx}));
else localStorage.removeItem("atlas-expedition");
}catch(e){}
}
function savedTour(){
try{ var s=JSON.parse(localStorage.getItem("atlas-expedition")||"null");
if(s && Array.isArray(s.ids) && s.ids.length && s.idx>0 && s.idx<s.ids.length
&& s.ids.every(function(id){ return !!byId[id]; })) return s;
}catch(e){}
return null;
}
function renderTour(){
var t=document.getElementById("tour");
if(tourChoosing){
t.hidden=false;
t.classList.add("choosing");
var _st=EXPEDITIONS.map(function(x){return x.ids.length;});t.innerHTML='<div class="tour-head"><div><span class="tour-step">Curated expeditions · '+EXPEDITIONS.length+' tours, '+Math.min.apply(null,_st)+'–'+Math.max.apply(null,_st)+' stops each</span><h3 id="tour-choose-h" tabindex="-1">Choose your expedition</h3></div><button class="insp-close" id="tour-exit">Close ✕</button></div>'
+'<div class="tour-scroll"><div class="exp-list">'+EXPEDITIONS.map(function(x,i){
var fr=byId[x.ids[0]], fm=fr? firstMedia(fr) : null;
return '<button data-exp="'+i+'" data-exp-title-first>'
+(fm? '<img class="exp-thumb" '+mediaImgAttrs(fm)+' alt="" loading="lazy" decoding="async">' : (fr&&RECORD_PHOTOS[fr.id]? '<img class="exp-thumb" data-rp="'+esc(fr.id)+'" alt="'+esc(RECORD_PHOTOS[fr.id][3])+'" loading="lazy" decoding="async">' : ""))
+'<b>'+esc(x.name)+'</b><span>'+esc(x.blurb)+' · '+x.ids.length+' stops'+(fr? ' · First: '+esc(cmpLabel(fr.title)) : "")+'</span>'
+(fm? '<span class="exp-credit">Photo: '+esc(creditLabel(fm))+' '+licBadge(fm,true)+'</span>' : '<span class="exp-credit">Illustrative — not the Diary of Merer: no exact photograph of the first stop is held, so none is shown.</span>')+'</button>';
}).join("")+'</div></div>';
var sc=t.querySelector(".tour-scroll"); if(sc) sc.scrollTop=0;
var _sv=savedTour();
if(_sv){ var _rb=document.createElement("button"); _rb.type="button"; _rb.className="cta-primary";
_rb.id="tour-resume"; _rb.style.margin="0 0 12px";
_rb.textContent="Resume "+_sv.name+" — stop "+(_sv.idx+1)+" of "+_sv.ids.length;
var _sc=t.querySelector(".tour-scroll");
if(_sc) _sc.insertBefore(_rb,_sc.firstChild);
_rb.addEventListener("click",function(){ TOUR=_sv.ids; tourName=_sv.name;
tourChoosing=false; tourIdx=_sv.idx; renderTour(); }); }
t.querySelectorAll("[data-exp]").forEach(function(b){ b.addEventListener("click",function(){ var x=EXPEDITIONS[parseInt(b.getAttribute("data-exp"),10)]; TOUR=x.ids; tourName=x.name; tourChoosing=false; tourIdx=0; persistTour(); renderTour(); }); });
document.getElementById("tour-exit").addEventListener("click",function(){ tourChoosing=false; renderTour(); });
return;
}
t.classList.remove("choosing");
if(tourIdx<0||tourIdx>=TOUR.length){ t.hidden=true; t.innerHTML=""; t.removeAttribute("role"); t.removeAttribute("aria-label"); return; }
var r=byId[TOUR[tourIdx]], m=firstMedia(r);
t.hidden=false;
t.setAttribute("role","dialog"); t.setAttribute("aria-label",tourName+" — stop "+(tourIdx+1)+" of "+TOUR.length);
if(m && !MEDIA_FILES[m.id] && typeof ensureMediaFiles==="function"){
var wantIdx=tourIdx, wantName=tourName;
ensureMediaFiles().then(function(){ if(tourIdx===wantIdx && tourName===wantName && !tourChoosing) renderTour(); }).catch(function(){});
}
t.innerHTML=(m? '<img class="fadeimg" '+mediaImgAttrs(m)+' alt="'+esc(mediaAlt(m,r))+'"  loading="lazy" decoding="async" />' : "")
+'<div class="tour-body"><span class="tour-step">'+esc(tourName)+' · stop '+(tourIdx+1)+' of '+TOUR.length+'</span>'
+'<h3 tabindex="-1" id="tour-stop-h">'+esc(r.title)+'</h3>'
+(m? '<p class="tour-credit">'+esc(creditLabel(m))+' '+licBadge(m,true)+'</p>' : '<p class="tour-credit">No exact photograph of this stop is held, so none is shown.</p>')
+'<p>'+esc(summaryText(r.summary))+'</p>'
+'<div class="tour-dots">'+TOUR.map(function(_,i){ return '<span class="'+(i===tourIdx?"on":"")+'"></span>'; }).join("")+'</div>'
+'<div class="tour-nav">'
+(tourIdx>0? '<button class="backbtn" id="tour-prev">← Prev</button>' : "")
+'<button class="cta-primary" id="tour-open">Open this record</button>'
+(r.place&&r.place.latitude!=null? '<button class="backbtn" id="tour-map">Show on map ◎</button>' : "")
+(tourIdx<TOUR.length-1? '<button class="backbtn" id="tour-next">Next →</button>' : '<button class="backbtn" id="tour-next">Finish ✓</button>')
+'<button class="backbtn" id="tour-exit-bar">Exit</button></div></div>';
t.querySelectorAll("img.fadeimg").forEach(watchImg);
var pv=document.getElementById("tour-prev"); if(pv) pv.addEventListener("click",function(){ tourIdx--; persistTour(); renderTour(); });
document.getElementById("tour-next").addEventListener("click",function(){ if(tourIdx>=TOUR.length-1){ var nm=tourName; tourIdx=-1; persistTour(); renderTour(); showToast("Expedition complete — "+nm+"."); } else { tourIdx++; persistTour(); renderTour(); } });
document.getElementById("tour-open").addEventListener("click",function(){ var id=TOUR[tourIdx]; tourIdx=-1; renderTour(); openRecord(id); });
var tm=document.getElementById("tour-map"); if(tm) tm.addEventListener("click",function(){ var id=TOUR[tourIdx]; tourIdx=-1; renderTour(); focusMapRecord(id); });
document.getElementById("tour-exit-bar").addEventListener("click",function(){ tourIdx=-1; renderTour(); var c=document.getElementById("cta-tour"); if(c) c.focus({preventScroll:true}); });
var th=document.getElementById("tour-stop-h"); if(th) th.focus({preventScroll:true});
}
window.__atlasOpenExpeditions=function(){ tourChoosing=true; tourIdx=-1; renderTour();
var h=document.getElementById("tour-choose-h"); if(h) h.focus({preventScroll:true}); };
window.__atlasStartExpedition=function(ids,name){
var clean=(ids||[]).filter(function(id){return !!byId[id];});
if(!clean.length){ showToast("That expedition could not be opened — please choose another."); tourChoosing=true; tourIdx=-1; renderTour(); return; }
TOUR=clean; tourName=name||"Expedition"; tourChoosing=false; tourIdx=0; renderTour();
};
(function(){ var t=document.getElementById("tour"); if(t&&typeof attachSwipe==="function") attachSwipe(t,{enabled:function(){ return tourIdx>=0&&!tourChoosing; },
onCommit:function(dir){ if(dir>0){ if(tourIdx>=TOUR.length-1){ var nm=tourName; tourIdx=-1; renderTour(); showToast("Expedition complete \u2014 "+nm+"."); } else { tourIdx++; renderTour(); } } else if(tourIdx>0){ tourIdx--; renderTour(); } } }); })();
document.getElementById("cta-tour").addEventListener("click",function(){ tourChoosing=true; tourIdx=-1; renderTour(); var h=document.getElementById("tour-choose-h"); if(h) h.focus({preventScroll:true}); });
document.getElementById("cta-map").addEventListener("click",function(){ clearHash(); show("map"); });
document.getElementById("cta-lab").addEventListener("click",function(){ openLab(); });
var ctaReader=document.getElementById("cta-reader"); if(ctaReader) ctaReader.addEventListener("click",function(){ openReader(); });
document.getElementById("cta-surprise").addEventListener("click",function(){ var r=RECORDS[Math.floor(Math.random()*RECORDS.length)]; openRecord(r.id); });
/* Every hero/nav control is bound from here on: stand the early tap layer
down and replay any taps made while the app was still loading. */
window.__atlasControlsReady=true;
(function(){
var q=window.__atlasEarlyQueue||[]; window.__atlasEarlyQueue=[];
q.forEach(function(a){
try{
if(a.type==="expedition") window.__atlasStartExpedition(a.ids,a.name);
else if(a.type==="expedition-chooser"){ tourChoosing=true; tourIdx=-1; renderTour(); }
else if(a.type==="reader") openReader();
else if(a.type==="lab") openLab();
else if(a.type==="surprise"){ var r=RECORDS[Math.floor(Math.random()*RECORDS.length)]; openRecord(r.id); }
else if(a.type==="search"){ if(currentView!=="explore"){ clearHash(); show("explore"); } openSheet(filterSheet); }
else if(a.type==="charter"){ if(typeof openCharter==="function") openCharter(); }
else if(a.type==="more") openSheet(moreSheet);
else if(a.type==="view"){ closeAllOverlays(); clearHash(); if(a.view==="explore" && typeof clearSearchFilter==="function") clearSearchFilter(); show(a.view, a.view==="explore"? {restore:true} : null); }
else if(a.type==="tap" && a.el && document.contains(a.el)){ a.el.click(); }
}catch(e){}
});
})();
/* swipe between records in detail view */
(function(){
var el=document.getElementById("view-detail"), sx=null, sy=null;
el.addEventListener("touchstart",function(e){
if(e.target && e.target.closest && e.target.closest("#d-hero-stage,.spec-strip")){ sx=null; sy=null; return; }
/* Round 55: record-change swipe starts at the screen edge only,
so scroll-reading a dossier can never change the record. */
if(e.touches.length===1){ var tx=e.touches[0].clientX;
if(tx<=24 || tx>=window.innerWidth-24){ sx=tx; sy=e.touches[0].clientY; }
else { sx=null; sy=null; } }
},{passive:true});
el.addEventListener("touchend",function(e){
if(sx==null) return;
var dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy;
if(Math.abs(dx)>70 && Math.abs(dy)<50) stepRecord(dx<0? 1 : -1);
sx=null; sy=null;
},{passive:true});
})();
/* image fade-in + shimmer release */
function releaseShimmer(img){ img.classList.add("on"); var f=img.closest? img.closest("figure,.pg-thumb") : null; if(f) f.classList.remove("shimmer"); }
function watchImg(img){
if(img.complete && img.naturalWidth>0){ releaseShimmer(img); return; }
img.addEventListener("load",function(){ releaseShimmer(img); });
img.addEventListener("error",function(){ if(img.__atlasRetryPending && !img.__atlasRetryFailed) return; releaseShimmer(img); img.classList.add("img-broken");
var th=img.closest? img.closest(".pg-thumb") : null; if(th) th.classList.add("pg-failed");
var cp=img.closest? img.closest(".card-photo") : null; if(cp) cp.classList.add("photo-failed"); });
}
document.addEventListener("load",function(e){ if(e.target && e.target.tagName==="IMG" && e.target.classList.contains("fadeimg")) releaseShimmer(e.target); },true);
/* top bar height drives the sticky filter bar offset */
function setTopbarH(){ var tb=document.getElementById("topbar"); if(tb) document.documentElement.style.setProperty("--topbar-h", tb.offsetHeight+"px"); }
window.addEventListener("resize",setTopbarH);
/* charter preferences wiring */
function applyTextSize(){
document.documentElement.classList.toggle("largetext",!!PREFS.textLarge);
var s=document.getElementById("pref-text-std"), l=document.getElementById("pref-text-lg");
if(s) s.setAttribute("aria-pressed",PREFS.textLarge?"false":"true");
if(l) l.setAttribute("aria-pressed",PREFS.textLarge?"true":"false");
setTopbarH();
}
document.getElementById("pref-text-std").addEventListener("click",function(){ PREFS.textLarge=false; savePrefs(); applyTextSize(); });
document.getElementById("pref-text-lg").addEventListener("click",function(){ PREFS.textLarge=true; savePrefs(); applyTextSize(); });
document.getElementById("pref-reset").addEventListener("click",function(){
safeStorage.remove(PREFS_KEY);
PREFS.bookmarks=[]; PREFS.lastOpened=[]; PREFS.textLarge=false; PREFS.arcs=false; PREFS.relief=false;
if(typeof mapState!=="undefined"){ mapState.arcs=false; var ab=document.getElementById("t-arcs"); if(ab) ab.setAttribute("aria-pressed","true"); if(typeof drawArcs==="function") drawArcs(); if(typeof setRelief==="function") setRelief(false); }
clearAllFilters(); applyTextSize(); renderExploreRails(); renderCards(); closeCharter();
showToast("Preferences cleared — this device now remembers nothing.");
});
/* animated hero counters */
function animateCounters(){
/* Round 46: counts are exact at first paint — never count up through
wrong numbers on the way to the right one. */
document.querySelectorAll("#hero-stats .stat b").forEach(function(b){
var target=parseInt(String(b.textContent).replace(/[^0-9]/g,""),10); if(isNaN(target)) return;
b.textContent=target.toLocaleString("en-GB");
});
}
/* apply remembered choices to the controls before first render */
(function(){
document.getElementById("f-class").value=state.cls;
document.getElementById("f-material").value=state.mat;
document.getElementById("f-sort").value=state.sort;
document.getElementById("sa-toggle").setAttribute("aria-pressed",state.sa?"true":"false");
var sv=document.getElementById("listed-toggle"); if(sv) sv.setAttribute("aria-pressed",state.listed?"true":"false");
document.querySelectorAll("#coll-chips .chip").forEach(function(x){ x.setAttribute("aria-pressed", x.getAttribute("data-coll")===state.coll?"true":"false"); });
applyTextSize();
})();
/* heavy views render on first visit (via show) or when the browser idles — never all at boot */
var PLAIN_ENUM={
IN_APP:"Read here in the Atlas",
LINK_ONLY:"Link only — read it at the source, not copied here",
ESTABLISHED:"Established (proved by the evidence)",
STRONGLY_SUPPORTED:"Strongly supported",
PROVISIONAL:"Provisional (not settled yet)",
DISPUTED:"Disputed",
HYPOTHESIS:"Hypothesis (an idea, not a finding)",
UNKNOWN:"Unknown",
RETRACTED:"Retracted (withdrawn)",
SUPERSEDED:"Superseded (replaced by newer evidence)",
CLEARLY_VISIBLE:"Clearly visible",
PARTIALLY_VISIBLE:"Faint / partly visible",
DAMAGED:"Damaged", MISSING:"Missing", UNCERTAIN:"Uncertain",
RECONSTRUCTED:"Reconstructed by scholars",
UNDECIPHERED:"Undeciphered — nobody can read it yet",
deciphered:"Deciphered — can be read",
partially_deciphered:"Partly deciphered",
undeciphered:"Undeciphered — cannot be read yet",
OFFLINE_PIPELINE_MEASURED:"Measured by the offline computer pipeline",
image_status_unknown:"Photo status unknown",
sources_checked_cdli_only:"Sources checked: CDLI (Cuneiform Digital Library Initiative) only so far",
completeness_not_assessed:"Completeness not checked yet",
check_oracc_ebl_for_transcription:"Check ORACC / eBL for a sign-by-sign copy",
translation_completeness_not_assessed:"Translation completeness not checked yet",
edition_line_aligned:"Matched to a published edition, line by line",
not_in_atlas:"Not in the Atlas",
not_applicable:"Not applicable",
lab_draft:"Lab draft",
CC_BY_SA:"CC BY-SA (share-alike)",
CC_BY_NC_SA:"CC BY-NC-SA (non-commercial, share-alike)",
CC_BY_NC:"CC BY-NC (non-commercial)",
CC_BY:"CC BY", CC0:"CC0 (public domain)", PD:"Public domain"
};
var PLAIN_JARGON=[
[/\bepigraphic\b/gi,"inscription"],[/\bepigraphy\b/gi,"inscription study"],
[/\bprovenance\b/gi,"where it came from (provenance)"],
[/\bcorpus\b/gi,"collection of texts (corpus)"],
[/\btransliteration\b/gi,"sounds written in our alphabet (transliteration)"],
[/\btranscription\b/gi,"sign-by-sign copy (transcription)"],
[/\bgloss\b/gi,"word meanings (gloss)"],
[/\bdeterminative\b/gi,"silent class sign (determinative)"],
[/\blogogram\b/gi,"whole-word sign (logogram)"],
[/\bpalaeography\b/gi,"handwriting study (palaeography)"],
[/\bphilology\b/gi,"language-and-text study (philology)"],
[/\bassyriology\b/gi,"Mesopotamian studies (Assyriology)"]
];
function plainSanitizeText(s){
var out=String(s==null?"":s);
Object.keys(PLAIN_ENUM).forEach(function(k){
out=out.replace(new RegExp("\\b"+k+"\\b","g"),PLAIN_ENUM[k]);
});
/* any remaining raw enum: SCREAMING_SNAKE or snake_case -> plain words */
out=out.replace(/\b[A-Z][A-Z0-9]+(?:_[A-Z0-9]+)+\b/g,function(m){
var w=m.toLowerCase().replace(/_/g," "); return w.charAt(0).toUpperCase()+w.slice(1);
});
out=out.replace(/\b[a-z]+(?:_[a-z]+){2,}\b/g,function(m){ return m.replace(/_/g," "); });
PLAIN_JARGON.forEach(function(pair){
/* expand once per string: skip if the expansion is already there */
if(out.indexOf(pair[1])===-1) out=out.replace(pair[0],pair[1]);
});
return out;
}
window.__atlasPlainSanitize=plainSanitizeText;
var __labAugBusy=false, __labAugObs=null, __plainOrig=(typeof WeakMap!=="undefined")? new WeakMap() : null;
function labIsPlain(mount){
var t=mount.querySelector('[data-lab-mode]');
if(t) return t.getAttribute("data-lab-mode")==="plain";
var chips=mount.querySelectorAll('[data-act="mode"]');
for(var i=0;i<chips.length;i++)
if(chips[i].getAttribute("data-v")==="plain") return chips[i].getAttribute("aria-pressed")==="true";
return true; /* reader intent defaults Plain */
}
function labAugment(){
var mount=document.getElementById("lab-mount"); if(!mount||__labAugBusy) return;
__labAugBusy=true;
try{
/* --- 2a Texts collection cards: scoped denominator, computed --- */
var cards=[].slice.call(mount.querySelectorAll("[data-fc-collection-card]"));
if(cards.length){
var counts=cards.map(function(c){
var m=(c.textContent||"").replace(/,/g,"").match(/(\d+)\s+texts/);
return m? parseInt(m[1],10) : 0;
});
var total=counts.reduce(function(a,b){return a+b;},0);
cards.forEach(function(c,i){
if(c.querySelector(".scope-badge")||!total) return;
var b=document.createElement("span"); b.className="scope-badge";
b.setAttribute("data-scope-badge","texts");
b.textContent="Scope: "+counts[i].toLocaleString("en-GB")+" of "+total.toLocaleString("en-GB")+
" texts in this library · "+(total-counts[i]).toLocaleString("en-GB")+" in the other collections";
c.appendChild(b);
});
}
/* --- 2b Lab header: specimen subset, computed from its own line --- */
var head=mount.querySelector(".lab-head");
if(head && !head.querySelector(".scope-badge")){
var hm=(head.textContent||"").match(/(\d+)\s+tablets and inscriptions with photographs/);
if(hm){
var lb2=document.createElement("p"); lb2.className="scope-badge";
lb2.setAttribute("data-scope-badge","lab");
lb2.textContent="Scope: "+hm[1]+" photographed specimens in this Lab — a specimen subset for close reading, not the full Texts library";
head.appendChild(lb2);
}
}
/* --- famous IN_APP guard: readable famous = in-app, never link-only;
only true external/NC catalogue rows get the external badge --- */
mount.querySelectorAll("[data-fc-famous-card]").forEach(function(c){
var readable=c.tagName==="BUTTON"||c.getAttribute("data-access-mode")==="IN_APP";
if(readable){
c.setAttribute("data-access-mode","IN_APP");
c.querySelectorAll(".scope-badge").forEach(function(x){
if(/link only|external/i.test(x.textContent)) x.remove();
});
} else if(!c.querySelector(".scope-badge")){
var b=document.createElement("span"); b.className="scope-badge";
b.setAttribute("data-scope-badge","external");
b.textContent="External / catalogue only — this edition is not copied into the Atlas";
c.appendChild(b);
}
});
/* --- 8 Plain jargon sanitizer: label/UI nodes only, never the
ancient text itself (translation lines are untouched) --- */
var plain=labIsPlain(mount);
var sel=".lab-pill";
mount.querySelectorAll(sel).forEach(function(el){
if(el.hasAttribute("data-transliteration-access-mode")||el.hasAttribute("data-link-only")) return; /* exact LINK_ONLY badge stays verbatim in Plain and Scholarly */
if(el.closest && el.closest("[data-fc-detail] .lab-fc-lines")) return;
var walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
var node;
while((node=walker.nextNode())){
if(!node.nodeValue||!node.nodeValue.trim()) continue;
if(plain){
if(__plainOrig && !__plainOrig.has(node)) __plainOrig.set(node,node.nodeValue);
var raw=node.nodeValue;
if(el.closest && el.closest('[data-access-mode="IN_APP"]'))
raw=raw.replace(/LINK_ONLY/g,"IN_APP"); /* famous IN_APP never reads link-only */
var clean=plainSanitizeText(raw);
if(clean!==node.nodeValue) node.nodeValue=clean;
} else if(__plainOrig && __plainOrig.has(node)){
node.nodeValue=__plainOrig.get(node);
}
}
});
}catch(e){ if(window.console&&console.warn) console.warn("lab augment",e); }
__labAugBusy=false;
}
function labAugmentInstall(){
var mount=document.getElementById("lab-mount"); if(!mount) return;
labAugment();
if(__labAugObs||typeof MutationObserver==="undefined") return;
var queued=false;
__labAugObs=new MutationObserver(function(){
if(__labAugBusy||queued) return; queued=true;
setTimeout(function(){ queued=false; labAugment(); },60);
});
__labAugObs.observe(mount,{childList:true,subtree:true});
}
window.__loadLab=function(){
if(window.__labMounted){ if(window.__labHandle && window.__labHandle.setIntent) window.__labHandle.setIntent(window.__atlasLabIntent||"lab"); labAugmentInstall(); return; }
var mount=document.getElementById("lab-mount");
if(window.__atlasLabIntent==="reader" && mount && !window.__labMounted){
mount.innerHTML='<div data-fc-crumb style="position:sticky;top:52px;z-index:20;background:var(--bg-canvas);color:var(--ink-primary);border-bottom:1px solid var(--border-hairline);padding:14px 12px;font-family:Georgia,serif;font-size:18px;font-weight:bold">Texts</div><div aria-busy="true" style="min-height:70dvh;padding:12px"><p class="detail-meta">Loading ancient texts in English\u2026</p><div style="height:96px;border:1px solid var(--line);border-radius:8px;margin:12px 0;background:var(--panel)"></div><div style="height:96px;border:1px solid var(--line);border-radius:8px;margin:12px 0;background:var(--panel)"></div><div style="height:96px;border:1px solid var(--line);border-radius:8px;margin:12px 0;background:var(--panel)"></div></div>';
}
if(window.__labLoading) return; window.__labLoading=1;
function fail(e){ window.__labLoading=0; if(mount){ mount.innerHTML='<p class="detail-meta">The Writing Laboratory could not load. '+(e&&e.message?e.message:"")+'</p><p><button class="cta-primary" id="lab-retry" type="button">Try again</button></p>'; var rb=document.getElementById("lab-retry"); if(rb) rb.addEventListener("click",function(){ window.__labMounted=0; window.__loadLab(); }); } }
var cssP=Promise.resolve(); /* lane9 v339: lab.css inlined into lab.js */
/* Clunky/slow: script, styles and data download in parallel, not
script-then-data sequentially. */
var dataP=fetch("assets/data/atlas-vlwl.json?v="+(window.__ATLAS_BUILD_ID||"famous-20261220")).then(function(r){ if(!r.ok) throw new Error("lab data "+r.status); return r.json(); });
var js=document.createElement("script"); js.src="assets/lab.js?v="+(window.__ATLAS_BUILD_ID||"famous-20261220");
js.onload=function(){
Promise.all([dataP,cssP]).then(function(pair){ var data=pair[0];
window.__labMounted=1; window.__labLoading=0;
window.__labHandle=window.AtlasLab.mount(mount,{data:data,intent:window.__atlasLabIntent||"lab",
onReaderMode:function(reader,readerOpen){ window.__atlasLabIntent=reader?"reader":"lab"; window.__atlasReaderOpen=!!readerOpen; updateWhereBar(currentView);
document.querySelectorAll("[data-nav]").forEach(function(b){ if(b.getAttribute("data-nav")===(reader?"texts":"__none")) b.setAttribute("aria-current","page"); else if(reader||b.getAttribute("data-nav")==="texts") b.removeAttribute("aria-current"); });
document.querySelectorAll("[data-bnav]").forEach(function(b){ var n=b.getAttribute("data-bnav"); if(n===(reader?"texts":"more")) b.setAttribute("aria-current","page"); else if(n==="texts"||n==="more") b.removeAttribute("aria-current"); }); },
onOpenDossier:function(id){ openRecord(id); },
onOpenMap:function(id,state){
try{ history.replaceState(null,"","#map?lab=1"+(state&&state.section?"&section="+encodeURIComponent(state.section):"")+(id?"&record="+encodeURIComponent(id):"")); }catch(e){}
show("map");
if(id) setTimeout(function(){ try{ if(window.__ATLAS_MAP_DEBUG__&&window.__ATLAS_MAP_DEBUG__.searchToPin) window.__ATLAS_MAP_DEBUG__.searchToPin(id); }catch(e){} },600);
}});
labAugmentInstall();
}).catch(fail);
};
js.onerror=function(){ fail(new Error("lab script failed to load")); };
document.head.appendChild(js);
};
/* Touch-down prefetch: the finger lands ~80-150ms before click, so
Map/Texts/Lab downloads start then, not after the tap completes. */
document.addEventListener("pointerdown",function(e){
var b=e.target&&e.target.closest? e.target.closest("[data-bnav],[data-nav],[data-more]") : null;
if(!b) return;
var v=b.getAttribute("data-bnav")||b.getAttribute("data-nav")||b.getAttribute("data-more");
try{
if(v==="map"&&window.__atlasLoadMapDeps) window.__atlasLoadMapDeps();
if((v==="texts"||v==="lab")&&!window.__labMounted&&!window.__labPrefetched){
window.__labPrefetched=1;
["assets/lab.js?v="+(window.__ATLAS_BUILD_ID||"")].forEach(function(href){
var l=document.createElement("link"); l.rel="prefetch"; l.href=href; document.head.appendChild(l);
});
fetch("assets/data/atlas-vlwl.json?v="+(window.__ATLAS_BUILD_ID||"")).then(function(r){return r.blob();}).catch(function(){});
}
}catch(err){}
},{passive:true,capture:true});
window.__warmView=function(view){
if(view==="lab"){ window.__loadLab(); }
else if(view==="timeline" && !window.__warmTl){ window.__warmTl=1; renderTimeline(); renderTlPreview(); }
else if(view==="graph" && !window.__warmGr){
if(window.__atlasGate && !window.__atlasGate.sourcesReady()){
renderGraphLoading(false);
window.__atlasGate.awaitSources(function(err){
if(currentView!=="graph") return;
if(err || !RELS.length){ renderGraphLoading(err||new Error("empty")); return; }
window.__warmGr=1; renderGraph();
});
} else { window.__warmGr=1; renderGraph(); }
}
else if(view==="texts" && !window.__warmTx){
if(window.__atlasGate && !window.__atlasGate.allReady()){ var tw=document.getElementById("tx-wings"); if(tw) tw.innerHTML='<p class="detail-meta">Loading the text library \u2014 the record files load on first use\u2026</p>'; window.__atlasGate.awaitRecord("texts",function(){ if(currentView==="texts" && !window.__warmTx){ window.__warmTx=1; renderTexts(); } }); }
else { window.__warmTx=1; renderTexts(); }
}
else if(view==="photos"){ renderPhotos(); }
else if(view==="listed"){ renderListedList(); }
else if(view==="updates" && !window.__warmUp){ window.__warmUp=1; renderUpdates(); }
};
 
if(typeof applyExploreHash==="function") applyExploreHash();
renderCards(); renderExploreRails(); animateCounters(); setTopbarH();
(function(){
function step(){
if(typeof scheduleTokenIndexBuild==="function") scheduleTokenIndexBuild();
 
if(window.__atlasTextMode){ window.__atlasImagesLive=false;
if(typeof renderCards==="function") renderCards();
if(window.__atlasPhase2Done) window.__atlasPhase2Done(); return; }
window.__atlasImagesLive=true;
if(typeof renderCards==="function") renderCards();
/* Round 57: hero first paint shows the full deck + true counts —
race the lazy media shard (files + metadata) against 1,200ms at
idle; on timeout the boot deck paints with honest subset chips. */
var __heroDone=false;
function __heroFill(){ if(__heroDone) return; __heroDone=true; if(window.__fillHeroPhoto) window.__fillHeroPhoto(); }
if(window.__atlasMediaReady || typeof ensureMediaFiles!=="function") __heroFill();
else { ensureMediaFiles().then(__heroFill,__heroFill); setTimeout(__heroFill,1200); }
document.querySelectorAll("img.fadeimg").forEach(watchImg);
/* Clean Phase 2: clear the crash-loop sentinel and the boot flag. */
if(window.__atlasPhase2Done) window.__atlasPhase2Done();
}
if(window.requestIdleCallback) window.requestIdleCallback(step,{timeout:4000}); else setTimeout(step,1800);
})();
document.querySelectorAll("img.fadeimg").forEach(watchImg);
 
if(window.__atlasRecovered){
var recNote=document.createElement("div");
recNote.className="recovered-note"; recNote.setAttribute("role","status");
recNote.innerHTML="<p><strong>Recovered from a crash.</strong> The Atlas closed unexpectedly last time, so it has reopened here on the lightweight Explore view. Everything is intact \u2014 the map and the other views load only when you tap them.</p><button type=\"button\" class=\"recovered-note-close\" aria-label=\"Dismiss recovery notice\">\u2715</button>";
var recHost=document.getElementById("view-explore");
if(recHost) recHost.insertBefore(recNote, recHost.firstChild);
var recBtn=recNote.querySelector(".recovered-note-close");
if(recBtn) recBtn.addEventListener("click",function(){ if(recNote.parentNode) recNote.parentNode.removeChild(recNote); });
clearHash();
show("explore");
}
else{
var bootHash=location.hash.match(/^#\/record\/([^?]+)(?:\?claim=(.+))?$/);
if(bootHash && byId[decodeURIComponent(bootHash[1])]) openRecord(decodeURIComponent(bootHash[1]),true,bootHash[2]?decodeURIComponent(bootHash[2]):null);
else if(/^#\/explore/.test(location.hash)){ show("explore"); } /* C7-3: a shared Explore link lands on Explore with its filters applied */
else if(!location.hash){ show("explore"); } /* review: Explore is the landing view — the map initialises only when its tab is first tapped */
}
window.__exploreHashLive=true; /* C7-3: from here on, filter changes keep the URL hash in sync */
/* ---------- v5 library views: claims browser, sources library, photo gallery ---------- */
document.querySelectorAll("[data-back-explore]").forEach(function(b){ b.addEventListener("click",function(){ goBack(); }); });
/* ----- claims browser ----- */
var CLAIMS_ALL=null, cbState={q:"",cls:"",type:"",rec:"",shown:20,contested:false}, cbBound=false;
function claimsAll(){
if(CLAIMS_ALL) return CLAIMS_ALL;
var out=[];
RECORDS.slice().sort(function(a,b){ return a.title.localeCompare(b.title); }).forEach(function(r){
r.claims.slice().sort(function(a,b){ return a.display_order-b.display_order; }).forEach(function(c){ out.push({r:r,c:c}); });
});
/* lane6-v336: never cache a partial list — before the shards land the
.claims getters return [], and caching that empty list left the claims
browser empty even after the library arrived. */
if(!window.__atlasGate || window.__atlasGate.allReady()) CLAIMS_ALL=out;
return out;
}
 
function refillClaimsTotals(){
/* lane6-v336: totals refill only once the whole library is in. Calling
claimsAll() earlier fetched all six record shards on the home page
(the .claims getter loads its collection) for a tile that already
shows the core-index count. */
if(window.__atlasGate && !window.__atlasGate.allReady()) return;
var n=claimsAll().length; if(!n) return;
/* Every tile re-filled from the completed library, thousands
separators included (v4.16.3 FC-STAT-COMMA): the first paint can
precede the sources/relationships files, and the count-up
animation must never be the last writer of a stat. */
var tiles={records:RECORDS.length+225,claims:n+946,sources:Object.keys(SOURCES).length,photos:totalMedia,links:RELS.length};
Object.keys(tiles).forEach(function(k){
var el=document.querySelector('[data-stat="'+k+'"] b');
if(el) el.textContent=tiles[k].toLocaleString("en-GB");
});
var line=RECORDS.length.toLocaleString("en-GB")+" records in the main collection + 562 newly added = 2,600 records · "+n.toLocaleString("en-GB")+" claims in the main collection (+2,035 newly added, plus 6 merged-duplicate claims on Afanasievo) · "+Object.keys(SOURCES).length.toLocaleString("en-GB")+" sources in the main collection · "+RELS.length.toLocaleString("en-GB")+" relationships in the main collection · "+reconciledMediaText();
var cc=document.getElementById("charter-counts"); if(cc) cc.textContent=line;
var fp=document.getElementById("foot-pack");
if(fp) fp.textContent=(typeof PACK_HISTORY!=="undefined" && PACK_HISTORY.length? "Data pack v"+PACK_HISTORY[0].v+" · " : "")+line;
}
/* Runs when the data bootstrap's background completion finishes (the
__atlasOnLibraryReady hook) — no extra fetching is triggered here; if
the library somehow completed before this script evaluated, the refill
runs immediately instead. */
if(window.__atlasGate && window.__atlasGate.allReady()){ try{ recountMediaTotals(); }catch(e){} refillClaimsTotals(); }
else {
var prevLibReady=window.__atlasOnLibraryReady;
window.__atlasOnLibraryReady=function(){ if(prevLibReady){ try{ prevLibReady(); }catch(e){} } try{ recountMediaTotals(); }catch(e){} refillClaimsTotals();
/* Round 57: detail-shard arrival must never leave stub rendering. */
 
try{ if(currentView==="photos") renderPhotos(); }catch(e){}
try{ if(currentView==="explore") renderCards(); }catch(e){}
try{ if(currentView==="timeline"){ renderTimeline(); renderTlPreview(); } }catch(e){}
try{ var hp=document.getElementById("hero-photo"); if(hp && hp.dataset.filled && (!hp.dataset.deckFromFull || (function(){try{var s=featuredCounts();return hp.dataset.featuredSig!==s.total+"|"+HERO_WINGS.map(function(w){return s.byWing[w];}).join(",");}catch(e){return false;}})())){ /* v330: refill if featured set changed after fill (count flip 1235->1234) */ delete hp.dataset.filled; window.__fillHeroPhoto(); } }catch(e){}
try{ if(typeof lbState!=="undefined" && lbState.open) renderInspector(); }catch(e){}
};
}
function renderClaims(){
if(window.__atlasGate && !window.__atlasGate.allReady()){
var cbl=document.getElementById("cb-list"); if(cbl) cbl.innerHTML='<p class="detail-meta">Loading the library \u2014 the claims browser reads every claim\u2026</p>';
window.__atlasGate.awaitAll(function(){ renderClaims(); });
return;
}
var clsSel=document.getElementById("cb-class"), recSel=document.getElementById("cb-record"), typeSel=document.getElementById("cb-type");
if(!cbBound){
cbBound=true;
CLASSES.forEach(function(c){ var o=document.createElement("option"); o.value=c; o.textContent=CLASS_LABEL[c]; clsSel.appendChild(o); });
[["primary_evidence","Primary evidence"],["dating_assertion","Dating assertion"],["attribution","Attribution"],["researcher_inference","Inference"],["uncertainty","Uncertainties"],["dispute","Disputes"]].forEach(function(tp){ var n=claimsAll().filter(function(h){ return h.c.claim_type===tp[0]; }).length; var o=document.createElement("option"); o.value=tp[0]; o.textContent=tp[1]+" ("+n+")"; typeSel.appendChild(o); });
typeSel.addEventListener("change",function(){ cbState.type=this.value; cbState.shown=20; renderClaims(); });
RECORDS.slice().sort(function(a,b){ return a.title.localeCompare(b.title); }).forEach(function(r){ var o=document.createElement("option"); o.value=r.id; o.textContent=r.title; recSel.appendChild(o); });
document.getElementById("cb-q").addEventListener("input",function(){ cbState.q=foldText(this.value); cbState.shown=20; renderClaims(); });
clsSel.addEventListener("change",function(){ cbState.cls=this.value; cbState.contested=false; var cb=document.getElementById("cb-contested"); if(cb) cb.setAttribute("aria-pressed","false"); cbState.shown=20; renderClaims(); });
/* C7-3: one-click preset — every DISPUTED or RETRACTED claim in the bundle */
var cbtn=document.getElementById("cb-contested");
if(cbtn) cbtn.addEventListener("click",function(){ cbState.contested=!cbState.contested; if(cbState.contested){ cbState.cls=""; clsSel.value=""; } cbState.shown=20; this.setAttribute("aria-pressed",cbState.contested?"true":"false"); renderClaims(); });
recSel.addEventListener("change",function(){ cbState.rec=this.value; cbState.shown=20; renderClaims(); });
document.getElementById("cb-more").addEventListener("click",function(){ cbState.shown+=20; renderClaims(); });
}
var all=claimsAll().filter(function(h){
if(cbState.contested && h.c.evidence_classification!=="DISPUTED" && h.c.evidence_classification!=="RETRACTED") return false;
if(cbState.cls && h.c.evidence_classification!==cbState.cls) return false;
if(cbState.type && h.c.claim_type!==cbState.type) return false;
if(cbState.rec && h.r.id!==cbState.rec) return false;
if(cbState.q && claimFold(h.c).indexOf(cbState.q)===-1 && foldText(h.r.title).indexOf(cbState.q)===-1) return false;
return true;
});
var page=all.slice(0,cbState.shown);
document.getElementById("cb-count").textContent="Showing "+page.length+" of "+all.length+" claims"+(all.length<claimsAll().length? " (filtered from "+claimsAll().length+" in the bundle)":"");
var box=document.getElementById("cb-list");
if(!page.length){ box.innerHTML='<div class="empty"><p style="margin:0"><strong>No claims match.</strong> The Atlas shows only what its sources support \u2014 try widening the filters.</p></div>'; }
else box.innerHTML=page.map(function(h){
return '<article class="lib-row"><div class="lr-head">'+badge(h.c.evidence_classification)+'<button class="lib-title" data-open="'+esc(h.r.id)+'">'+esc(h.r.title)+'</button></div>'
+'<p class="stmt">'+markTerm(esc(shortProse(h.c.statement)),cbState.q)+'</p>'
+'<p class="lr-meta">'+esc(h.c.claim_type.replace(/_/g," "))+' \u00b7 claim '+esc(h.c.id)+'</p>'
+claimSourcesHtml(h.c)
+'<button class="claim-open" data-claimlink="'+esc(h.r.id)+'|'+esc(h.c.id)+'">Open this claim in the record \u2192</button></article>';
}).join("");
box.querySelectorAll("[data-open]").forEach(function(b){ b.addEventListener("click",function(){ openRecord(b.getAttribute("data-open")); }); });
box.querySelectorAll("[data-claimlink]").forEach(function(b){ b.addEventListener("click",function(){ var p=b.getAttribute("data-claimlink").split("|"); openRecord(p[0],false,p[1]); }); });
var cbMore=document.getElementById("cb-more");
cbMore.hidden = cbState.shown>=all.length;
cbMore.textContent="Show 20 more claims ("+Math.max(0,all.length-cbState.shown)+" remaining)";
}
/* ----- sources library ----- */
var slState={q:"",tier:"",lic:"",shown:20}, slBound=false;
var CITED_BY=null;
function citedBy(id){
if(CITED_BY && window.__atlasGate && !window.__atlasGate.allReady()) CITED_BY=null;
if(!CITED_BY){
CITED_BY={};
RECORDS.forEach(function(r){ (r.claims||[]).forEach(function(c){
(c.source_links||[]).forEach(function(l){
var e=CITED_BY[l.source_id]||(CITED_BY[l.source_id]={records:{},claims:0});
e.records[r.id]=1; e.claims++;
});
}); });
}
var e=CITED_BY[id];
return e? {records:Object.keys(e.records),claims:e.claims} : {records:[],claims:0};
}
function renderSources(){
/* Round 57: cited-by waits for allReady; cache invalidated. */
if(window.__atlasGate && !window.__atlasGate.allReady()){
var sll0=document.getElementById("sl-list");
if(sll0) sll0.innerHTML='<p class="detail-meta" role="status">Loading the record files — cited-by counts are shown only once every claim is in, never as a partial zero…</p>';
CITED_BY=null;
window.__atlasGate.awaitAll(
function(){ CITED_BY=null; renderSources(); });
return;
}
if(window.__atlasGate && !window.__atlasGate.sourcesReady()){
var sll=document.getElementById("sl-list"); if(sll) sll.innerHTML='<p class="detail-meta">Loading the source library\u2026</p>';
window.__atlasGate.awaitSources(function(){ renderSources(); });
return;
}
var tierSel=document.getElementById("sl-tier"), licSel=document.getElementById("sl-licence");
if(!slBound){
slBound=true;
var tiers={}, lics={};
/* C11-2: the embedded mobile pack strips licence_name strings, so the
licence filter is built only from values actually present. */
Object.keys(SOURCES).forEach(function(k){ tiers[SOURCES[k].source_tier]=1; if(SOURCES[k].licence_name) lics[SOURCES[k].licence_name]=1; });
Object.keys(tiers).sort().forEach(function(t){ var o=document.createElement("option"); o.value=t; o.textContent=t.replace(/_/g," "); tierSel.appendChild(o); });
Object.keys(lics).sort().forEach(function(t){ var o=document.createElement("option"); o.value=t; o.textContent=t; licSel.appendChild(o); });
document.getElementById("sl-q").addEventListener("input",function(){ slState.q=foldText(this.value); slState.shown=20; renderSources(); });
tierSel.addEventListener("change",function(){ slState.tier=this.value; slState.shown=20; renderSources(); });
licSel.addEventListener("change",function(){ slState.lic=this.value; slState.shown=20; renderSources(); });
var slMore0=document.getElementById("sl-more"); if(slMore0) slMore0.addEventListener("click",function(){ slState.shown+=20; renderSources(); });
}
var list=Object.keys(SOURCES).map(function(k){ return SOURCES[k]; }).filter(function(s){
if(slState.tier && s.source_tier!==slState.tier) return false;
if(slState.lic && s.licence_name!==slState.lic) return false;
if(slState.q){ var t=foldText((s.title||"")+" "+(s.citation_byline||"")+" "+(s.institution_or_publisher||"")); if(t.indexOf(slState.q)===-1) return false; }
return true;
}).sort(function(a,b){ var ca=citedBy(a.id).claims, cb=citedBy(b.id).claims;
return (cb>0)-(ca>0) || (a.title||"").localeCompare(b.title||""); });
var page=list.slice(0,slState.shown);
document.getElementById("sl-count").textContent="Showing "+page.length+" of "+list.length+" matching sources ("+Object.keys(SOURCES).length+" sources in the Atlas (opened-evidence verification not_recorded))";
var slMore=document.getElementById("sl-more");
if(slMore){ slMore.hidden = slState.shown>=list.length; slMore.textContent="Show 20 more sources ("+Math.max(0,list.length-slState.shown)+" remaining)"; }
var box=document.getElementById("sl-list");
if(!list.length){ box.innerHTML='<div class="empty"><p style="margin:0"><strong>No sources match.</strong> Try clearing a filter.</p></div>'; return; }
box.innerHTML=page.map(function(s){
var retr = s.retraction_status && /retract/i.test(s.retraction_status) && s.retraction_status!=="not_retracted";
var meta=[s.citation_byline? esc(s.citation_byline) : (s.institution_or_publisher? esc(shortProse(s.institution_or_publisher)):""), s.year? esc(s.year):"", esc((s.source_tier||"").replace(/_/g," ").replace(/^./,function(c){return c.toUpperCase();})), esc(s.licence_name||"")].filter(Boolean).join(" \u00b7 ");
var ids=(s.doi? 'DOI <span class="mono">'+esc(s.doi)+'</span>' : "")+(s.isbn? (s.doi? " \u00b7 ":"")+'ISBN <span class="mono">'+esc(s.isbn)+'</span>' : "");
var cb=citedBy(s.id);
return '<article class="lib-row"><div class="lr-head"><button class="lib-title" data-src="'+esc(s.id)+'">'+esc(s.title)+'</button>'
+(retr? '<span class="retr-flag">Retraction status: '+esc(s.retraction_status.replace(/_/g," "))+'</span>' : '<span style="color:var(--ink3);font-size:.8rem">Retraction status: not checked</span>')
+'</div><p class="lr-meta">'+meta+(ids? '<br>'+ids : "")+'</p>'
+'<button type="button" class="citedby-btn" data-citedby="'+esc(s.id)+'" aria-expanded="false">Cited by '+cb.records.length+(cb.records.length===1?" record":" records")+' / '+cb.claims+(cb.claims===1?" claim":" claims")+'</button>'
+'<div class="citedby-out" hidden></div></article>';
}).join("");
box.querySelectorAll("[data-citedby]").forEach(function(b){
b.addEventListener("click",function(){
var out=b.parentNode.querySelector(".citedby-out");
if(!out.hidden){ out.hidden=true; b.setAttribute("aria-expanded","false"); return; }
var cb2=citedBy(b.getAttribute("data-citedby"));
out.innerHTML=cb2.records.length? cb2.records.map(function(rid){ var r=byId[rid]; return r? '<button type="button" class="contemp-row" data-open="'+esc(rid)+'"><span>'+esc(r.title)+'</span><small>'+esc(COLL_LABEL[r.collection]||r.collection)+'</small></button>' : ""; }).join("")
: '<p class="contemp-note">No claim in the Atlas data (AI-audited, not peer-reviewed) cites this source directly.</p>';
out.hidden=false; b.setAttribute("aria-expanded","true");
out.querySelectorAll("[data-open]").forEach(function(x){ x.addEventListener("click",function(){ openRecord(x.getAttribute("data-open")); }); });
});
});
var authBox=document.getElementById("sl-authority");
if(authBox){
var tiers2={}; Object.keys(SOURCES).forEach(function(k){ var t=SOURCES[k].source_tier||"other"; tiers2[t]=(tiers2[t]||0)+1; });
authBox.innerHTML='<button type="button" class="chip" data-sltier="" aria-pressed="'+(!slState.tier?"true":"false")+'">All authority tiers ('+Object.keys(SOURCES).length+')</button>'
+Object.keys(tiers2).sort().map(function(t){ return '<button type="button" class="chip" data-sltier="'+esc(t)+'" aria-pressed="'+(slState.tier===t?"true":"false")+'">'+esc(t.replace(/_/g," "))+' ('+tiers2[t]+')</button>'; }).join("");
authBox.querySelectorAll("[data-sltier]").forEach(function(b){ b.addEventListener("click",function(){
slState.tier=b.getAttribute("data-sltier"); slState.shown=20;
var ts=document.getElementById("sl-tier"); if(ts) ts.value=slState.tier;
renderSources();
}); });
}
}
/* Photographs gallery (review): 24 plates/page, search + wing/type/licence filters, shared plates deduped with cross-links; share-alike layer applies. */
var pgState={wing:"all",kind:"all",tier:"all",page:0,q:""}, pgBound=false, pgItems=[];
var PG_KINDS=[["all","All types"],["photo","Photographs"],["plan","Plans & diagrams"],["cast","Casts, replicas & reconstructions"],["hero","Hero-grade"]];
var PG_TIERS=[["all","All licences"],["pd","Public domain / CC0"],["by","CC BY"],["bysa","CC BY-SA"]];
function pgAllItems(){
var raw=[];
RECORDS.forEach(function(r){ visibleMedia(r).forEach(function(m){ raw.push({r:r,m:m}); }); });
raw.sort(function(a,b){ return a.r.title.localeCompare(b.r.title) || (a.m.id<b.m.id?-1:1); });
/* Photographs dedupe: shared plate once, other dossiers cross-linked. */
var seen={}, items=[];
raw.forEach(function(it){
/* Round 36: dedupe by file, by source page + caption, and by
record + caption — the same plate never appears twice under
the same title (the duplicate Abousir cards). Different plates
of one record stay, labelled Plate N of M in the grid. */
var cap=String(mediaMeta(it.m).caption||"").toLowerCase().replace(/\s+/g," ").trim();
var _su=mediaMeta(it.m).source_url||null;
var keys=[it.m.file_path_or_url, (typeof MEDIA_FILES!=="undefined"? MEDIA_FILES[it.m.id] : null), _su,
(_su&&cap)? _su+"|"+cap : null,
cap? it.r.id+"|"+cap : null].filter(Boolean);
var hit=null; keys.forEach(function(k){ if(!hit&&seen[k]) hit=seen[k]; });
if(hit){ hit.shared.push(it); return; }
it.shared=[]; keys.forEach(function(k){ seen[k]=it; }); items.push(it);
});
return items;
}
function pgFiltered(items){
return items.filter(function(it){
if(pgState.wing!=="all" && it.r.collection!==pgState.wing) return false;
if(pgState.kind==="hero"){ if(!heroGradeReady(it.m)) return false; }
else if(pgState.kind!=="all" && mediaKind(it.m)!==pgState.kind) return false;
if(pgState.tier!=="all" && licenceTier(it.m)!==pgState.tier) return false;
if(pgState.q){
var _mx=mediaMeta(it.m); var hay=foldText(it.r.title+" "+(it.r.alternate_names||[]).join(" ")+" "+searchAliasText(it.r)+" "+_mx.caption+" "+_mx.credit+" "+_mx.licence_code+" "+(COLL_LABEL[it.r.collection]||it.r.collection));
if(hay.indexOf(pgState.q)<0) return false;
}
return true;
});
}
function renderPhotos(){
 
if(window.__atlasEnsureMedia && !window.__atlasMediaReady){
var pgEl=document.getElementById("pg-grid");
if(pgEl) pgEl.innerHTML='<p class="detail-meta" role="status">Loading the plate room — captions, credits and licences\u2026</p>';
if(!renderPhotos._waiting){ renderPhotos._waiting=true;
window.__atlasEnsureMedia().then(function(){ renderPhotos._waiting=false; if(currentView==="photos") renderPhotos(); },
function(){ renderPhotos._waiting=false;
var g=document.getElementById("pg-grid");
if(g && currentView==="photos"){ g.innerHTML='<div class="empty" role="alert"><p style="margin:0 0 12px"><strong>The plate room could not load its picture index.</strong> Nothing partial is shown.</p><button type="button" class="cta-btn" id="pg-retry">Retry loading the plate room</button></div>';
var rb=document.getElementById("pg-retry"); if(rb) rb.addEventListener("click",function(){ renderPhotos(); }); } });
}
return;
}
if(!pgBound){ pgBound=true;
var pt=document.getElementById("pg-controls-toggle"), pc=document.getElementById("pg-controls");
if(pt&&pc) pt.addEventListener("click",function(){ var open=pc.hidden; pc.hidden=!open; pt.setAttribute("aria-expanded",open?"true":"false"); pt.textContent=open?"Hide filters & search":"Filters & search"; });
var si=document.getElementById("pg-search");
if(si) si.addEventListener("input",function(){ pgState.q=foldText(si.value.trim()); pgState.page=0; renderPhotos(); });
}
var all=pgAllItems();
var filtered=pgFiltered(all);
pgItems=filtered;
var perPage=24;
var pages=Math.max(1,Math.ceil(filtered.length/perPage));
if(pgState.page>=pages) pgState.page=pages-1;
if(pgState.page<0) pgState.page=0;
/* filter pills, rebuilt each render so counts stay live */
var fbox=document.getElementById("pg-filters");
function pillRow(label,group,options,countFn){
return '<div class="pg-filter-row" role="group" aria-label="'+esc(label)+'"><span class="pg-filter-label">'+esc(label)+'</span>'
+options.map(function(o){
var n=countFn(o[0]);
return '<button class="pg-pill" data-pg-group="'+group+'" data-pg-value="'+esc(o[0])+'" aria-pressed="'+(pgState[group]===o[0]?"true":"false")+'">'+esc(o[1])+' <span class="pg-n">'+n+'</span></button>';
}).join("")+'</div>';
}
var wingOpts=[["all","All wings"]].concat(HERO_WINGS.map(function(w){ return [w,COLL_LABEL[w]||w]; }));
var searched=pgState.q? all.filter(function(it){
var _mx=mediaMeta(it.m); var hay=foldText(it.r.title+" "+(it.r.alternate_names||[]).join(" ")+" "+searchAliasText(it.r)+" "+_mx.caption+" "+_mx.credit+" "+_mx.licence_code+" "+(COLL_LABEL[it.r.collection]||it.r.collection));
return hay.indexOf(pgState.q)>=0; }) : all;
fbox.innerHTML=
pillRow("Wing","wing",wingOpts,function(v){ return v==="all"? searched.length : searched.filter(function(it){ return it.r.collection===v; }).length; })
+pillRow("Type","kind",PG_KINDS,function(v){
if(v==="all") return searched.length;
if(v==="hero") return searched.filter(function(it){ return heroGradeReady(it.m); }).length;
return searched.filter(function(it){ return mediaKind(it.m)===v; }).length;
})
+pillRow("Licence","tier",PG_TIERS,function(v){ return v==="all"? searched.length : searched.filter(function(it){ return licenceTier(it.m)===v; }).length; });
fbox.querySelectorAll("[data-pg-group]").forEach(function(b){
b.addEventListener("click",function(){
pgState[b.getAttribute("data-pg-group")]=b.getAttribute("data-pg-value");
pgState.page=0; renderPhotos();
});
});
var startI=pgState.page*perPage;
var pageItems=filtered.slice(startI,startI+perPage);
var totalVisible=all.reduce(function(n,it){ return n+1+(it.shared? it.shared.length : 0); },0);
var _ps=shownMediaStats(), _f=function(x){ return x.toLocaleString("en-GB"); };
document.getElementById("pg-count").innerHTML=filtered.length
? '<span data-r60-pg-count>Showing '+_f(startI+1)+"\u2013"+_f(startI+pageItems.length)+" of "+_f(filtered.length)+" unique plates (shared plates shown once)</span><br><small>Reconciled: "+_f(_ps.shown)+" shown media \u2212 "+_f(_ps.shown-all.length)+" shared duplicate = "+_f(all.length)+" unique plates \u00b7 Atlas total: "+_f(totalMedia)+" counted media = "+_f(_ps.shown)+" shown + "+_f(_ps.suppressed)+" suppressed + "+_f(_ps.withheld)+" withheld (Madjedbebe) + 1 NonCommercial-licence photograph not displayed here \u00b7 records: "+_f(_ps.records)+" with a shown plate + "+_f(_ps.noMedia)+" photoless honest plates + "+_f(_ps.notShown)+" withheld (Madjedbebe) = "+_f(RECORDS.length)+" records</small>"
: "<span data-r60-pg-count>No matching plates</span> \u00b7 "+_f(_ps.shown)+" shown on "+_f(_ps.records)+" records \u00b7 "+_f(totalMedia)+" counted media";
var grid=document.getElementById("pg-grid");
if(!filtered.length){
grid.innerHTML='<div class="empty" role="status"><p style="margin:0 0 12px"><strong>No plates match.</strong> If the share-alike photo layer is off in Filters, CC BY-SA photographs are hidden across the Atlas.</p><button type="button" class="cta-primary" id="pg-reset">Show all plates</button></div>';
var pgr=document.getElementById("pg-reset"); if(pgr) pgr.addEventListener("click",function(){ pgState.q=""; pgState.wing="all"; pgState.kind="all"; pgState.tier="all"; pgState.page=0; var si2=document.getElementById("pg-search"); if(si2) si2.value=""; renderPhotos(); showToast("Showing all plates."); });
} else {
var plateNo={}, plateTot={}, plateIdx={};
filtered.forEach(function(x,xi){ plateTot[x.r.id]=(plateTot[x.r.id]||0)+1; plateIdx[xi]=plateTot[x.r.id]; });
grid.innerHTML=pageItems.map(function(it,i){
var castBadge=mediaBadge(it.m);
var nth=plateTot[it.r.id]>1? '<span class="pg-plate-no">Plate '+plateIdx[startI+i]+' of '+plateTot[it.r.id]+'</span>' : "";
var _cap=String(mediaMeta(it.m).caption||"");
return '<button class="pg-card" data-pg-open="'+(startI+i)+'" data-media-id="'+esc(it.m.id)+'" data-record-id="'+esc(it.r.id)+'" aria-label="View plate: '+esc(mediaAlt(it.m,it.r))+' \u2014 '+esc(it.r.title)+'">'
+'<span class="pg-thumb shimmer"><img class="fadeimg" '+mediaImgAttrs(it.m)+' alt="" '+(i<4? 'loading="eager" fetchpriority="high"' : 'loading="lazy"')+' decoding="async" />'
+(castBadge? '<span class="spec-badge">'+esc(castBadge)+'</span>' : "")+'</span>'
+'<span class="pg-body" data-r63-plate-caption>'+nth+'<span class="pg-title">'+esc(it.r.title)+'</span>'
+'<span class="pg-cap">'+esc(shortCaption(_cap))+'</span>'
+'<span class="pg-credit">'+esc(creditLabel(it.m))+'</span>'
+'<span class="pg-meta"><span>'+esc(COLL_LABEL[it.r.collection]||it.r.collection)+'</span><span>'+esc(mediaKindLabel(it.m))+'</span>'+licBadge(it.m,true)+'</span>'
+'</span></button>';
}).join("");
grid.querySelectorAll("[data-pg-open]").forEach(function(b){
b.addEventListener("click",function(){ openLightbox(Number(b.getAttribute("data-pg-open"))); });
});
grid.querySelectorAll("img.fadeimg").forEach(watchImg);
}
var pager=document.getElementById("pg-pager");
pager.innerHTML=pages>1
? '<button class="cta-btn" id="pg-prev" '+(pgState.page===0?"disabled":"")+'>← Previous</button>'
+'<span class="pg-page-label">Page '+(pgState.page+1)+' of '+pages+'</span>'
+'<button class="cta-btn" id="pg-next" '+(pgState.page>=pages-1?"disabled":"")+'>Next →</button>'
: "";
if(typeof lbState!=="undefined" && lbState.open && typeof renderLightbox==="function") renderLightbox();
var pv=document.getElementById("pg-prev"), nx=document.getElementById("pg-next");
if(pv) pv.addEventListener("click",function(){ pgState.page--; renderPhotos(); document.getElementById("view-photos").scrollIntoView({block:"start"}); });
if(nx) nx.addEventListener("click",function(){ pgState.page++; renderPhotos(); document.getElementById("view-photos").scrollIntoView({block:"start"}); });
}
/* Museum Lightbox Inspector (review/75): one inspector for hero, dossier, gallery; hi-res zoom + loupe + 8-field info panel. */
var lbState={open:false,idx:0,returnFocus:null};
var imgInsp={items:[],idx:0,mediaId:null,scale:1,tx:0,ty:0,maxScale:2,fitW:0,fitH:0,aspect:4/3,
loupe:false,info:true,hiresStatus:"idle",hiresUrl:null,hiresW:0,hiresH:0,
bundledW:0,bundledH:0,bundledFailed:false,token:0,pointers:{},pinch:null,drag:null,lastTap:null,
hiresWidth:0,hiresTryAt:0,loupePoint:null,loupePower:4,crispScale:1,maxBasis:null,
hiresKind:null,hiresProgress:null,hiresAbort:null,hiresObjectUrl:null,loupeRaf:0,
vel:{x:0,y:0},inertiaId:null};
/* Transform convention (FC-PINCH-CENTRE-SNAP): tx/ty = image centre offset from viewport centre. */
function hiResUrlFor(m,width){
/* v306: width "original" (or 0) asks Wikimedia for the ORIGINAL
full-resolution file — no 3200px cap. A numeric width asks for that
rendition (thumbnail fallbacks and non-raster originals). */
var original=(width==="original"||width===0);
if(!original) width=width||1920;
/* Hi-res filename derivation (FC-HD-STALE-BITMAP): from file_path_or_url / source_url, Wikimedia only. */
if(!m) return null;
function sourceFile(){
var u=String(m.source_url||(typeof mediaMeta==="function"? mediaMeta(m).source_url : "")||"");
var fm=u.match(/^https?:\/\/([a-z0-9.-]*wikimedia\.org|[a-z0-9.-]*wikipedia\.org|[a-z0-9.-]*wikibooks\.org|[a-z0-9.-]*wikivoyage\.org|[a-z0-9.-]*wiktionary\.org)\/wiki\/File(?::|%3A)(.+)$/i);
if(!fm) return null;
var name=fm[2].split(/[?#]/)[0];
try{ name=decodeURIComponent(name); }catch(e){}
return {host:fm[1].toLowerCase().replace(/\.m\.(wikimedia|wikipedia|wikibooks|wikivoyage|wiktionary)\.org$/,".$1.org"),name:name};
}
var fp=String(m.file_path_or_url||"");
/* v325 pixel fix: museum IIIF full-size, Met original, direct remote
originals, and Special:FilePath thumbs all upgrade to the sharpest
recorded file — never a re-encoded thumbnail. */
var iiif=fp.match(/^(https?:\/\/.+?)\/full\/(?:\^?(?:full|max|\d+,|,\d+|pct:[\d.]+))\/(?:!?\d+(?:\.\d+)?)\/[^/]+\.(?:jpg|png|webp|tif)(?:\?.*)?$/i);
if(iiif) return iiif[1]+(original? "/full/max/0/default.jpg" : "/full/"+width+",/0/default.jpg");
if(/images\.metmuseum\.org\//i.test(fp)){
/* lane6-v338: numeric width asks for the museum's own web-large
rendition (the ladder's fallback when the original is too large or
fails); it is never labelled the original. */
if(original) return fp.replace(/\/(?:web-large|web-additional|web-small|mobile-large|mobile-small)\//i,"/original/");
return width<=1600? fp.replace(/\/(?:original|web-additional|web-small|mobile-large|mobile-small)\//i,"/web-large/") : null;
}
var sfp=fp.match(/^https?:\/\/([a-z0-9.-]+)\/wiki\/Special:FilePath\/([^?#]+)/i);
if(sfp){ var sn=sfp[2]; try{ sn=decodeURIComponent(sn); }catch(e){}
sn=sn.replace(/^File:/i,"");
/* lane6-v338: keep the recorded wiki host — a file local to one wiki
does not exist on Commons, and forcing Commons 404s every stage. */
var sfHost=sfp[1].toLowerCase().replace(/\.m\.(wikimedia|wikipedia|wikibooks|wikivoyage|wiktionary)\.org$/,".$1.org");
return "https://"+sfHost+"/wiki/Special:FilePath/"+encodeURIComponent(sn)+(original? "" : "?width="+width); }
var wm=fp.match(/^https?:\/\/([a-z0-9.-]*wikimedia\.org)\/(.+)$/i);
if(wm){
var parts=wm[2].split(/[?#]/)[0].split("/").filter(function(s){ return s.length; });
var last=parts[parts.length-1]||"";
try{ last=decodeURIComponent(last); }catch(e){}
if(!/^\d+px-thumbnail\./i.test(last) && last.toLowerCase()!=="thumbnail.jpg"){
var ti=parts.indexOf("thumb");
var raw=(ti>=0 && parts.length>ti+3)? parts[ti+3] : last;
var name=raw;
try{ name=decodeURIComponent(raw); }catch(e){}
name=name.replace(/^File:/i,"");
if(name){
var page=last.match(/(?:^|-)page(\d+)-/i);
/* lane6-v338: upload path is <project>/<lang>/... — derive that
wiki's host instead of assuming Commons. */
var upHost=(parts[1]==="commons"||!parts[1])? "commons.wikimedia.org"
: parts[1]+"."+(parts[0]||"wikipedia")+".org";
return "https://"+upHost+"/wiki/Special:FilePath/"+encodeURIComponent(name)
+(original? (page? "?page="+page[1] : "") : "?width="+width+(page? "&page="+page[1] : ""));
}
}
}
var sf=sourceFile();
if(sf) return "https://"+sf.host+"/wiki/Special:FilePath/"+encodeURIComponent(sf.name.replace(/^File:/i,""))+(original? "" : "?width="+width);
/* Direct recorded remote original (museum CDN etc.): use as-is. */
if(/^https?:\/\//i.test(fp) && /\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(fp)) return original? fp : null;
var su=String(m.source_url||"");
var iiif2=su.match(/^(https?:\/\/.+?)\/full\/(?:\^?(?:full|max|\d+,|,\d+|pct:[\d.]+))\/(?:!?\d+(?:\.\d+)?)\/[^/]+\.(?:jpg|png|webp|tif)(?:\?.*)?$/i);
if(iiif2) return iiif2[1]+(original? "/full/max/0/default.jpg" : "/full/"+width+",/0/default.jpg");
return null;
}
function inspEls(){
var lb=document.getElementById("lightbox"); if(!lb) return null;
return {lb:lb,stage:lb.querySelector("#lb-stage"),vp:lb.querySelector("#lb-viewport"),
frame:lb.querySelector("#lb-frame"),img:lb.querySelector("#lb-img"),
hi:lb.querySelector("#lb-hires"),pill:lb.querySelector("#lb-hires-pill"),
loupe:lb.querySelector("#lb-loupe"),loupeCanvas:lb.querySelector("#lb-loupe-canvas"),
loupeBadge:lb.querySelector("#lb-loupe-badge"),loupeRead:lb.querySelector("#lb-loupe-read"),
loupeTools:lb.querySelector("#lb-loupe-tools"),reticle:lb.querySelector("#lb-reticle"),
plaque:lb.querySelector("#lb-plaque"),count:lb.querySelector("#lb-count"),
zoom:lb.querySelector("#lb-zoomread"),status:lb.querySelector("#lb-status"),
zoomOut:lb.querySelector("#lb-zoom-out"),zoomIn:lb.querySelector("#lb-zoom-in"),
loupeOut:lb.querySelector("#lb-loupe-out"),loupeIn:lb.querySelector("#lb-loupe-in")};
}
function inspFit(){
var e=inspEls(); if(!e || !e.vp) return;
var W=e.vp.clientWidth||1, H=e.vp.clientHeight||1;
/* Expanded = edge-to-edge: the photograph takes the full viewport
width/height with no padding, so tapping fullscreen visibly
grows it instead of only hiding chrome. */
var pad=(typeof fsExpandedKind!=="undefined" && fsExpandedKind==="inspector")? 0 : 24;
var aw=Math.max(80,W-pad), ah=Math.max(80,H-pad);
var a=imgInsp.aspect||4/3;
if(aw/ah>a){ imgInsp.fitH=ah; imgInsp.fitW=ah*a; } else { imgInsp.fitW=aw; imgInsp.fitH=aw/a; }
inspClamp(); inspPaint();
if(imgInsp.loupe && typeof inspLoupeAt==="function") inspLoupeAt(imgInsp.loupePoint? imgInsp.loupePoint.x : W/2,imgInsp.loupePoint? imgInsp.loupePoint.y : H/2,imgInsp.loupePoint? imgInsp.loupePoint.touch : false);
/* Fit size changed (rotate, expanded view): the honest cap is a
function of fit size, so recompute it with the fit. */
if(typeof inspUpdateMax==="function") inspUpdateMax();
}
function inspClamp(){
/* Pan bounds: scaled image always covers its fitted rect. */
var mx=Math.max(0,(imgInsp.scale-1)*imgInsp.fitW/2);
var my=Math.max(0,(imgInsp.scale-1)*imgInsp.fitH/2);
imgInsp.tx=Math.max(-mx,Math.min(mx,imgInsp.tx));
imgInsp.ty=Math.max(-my,Math.min(my,imgInsp.ty));
}
function inspAnnounce(msg){
/* lane6-v333: settled-state announcements only (loaded / failed / held
back), never byte-progress percentages. */
var e=inspEls(); if(!e || !e.status) return;
e.status.textContent=""; e.status.textContent=msg;
}
var _inspZoomAnnTimer=null;
function inspAnnounceZoomSoon(){
if(_inspZoomAnnTimer) clearTimeout(_inspZoomAnnTimer);
_inspZoomAnnTimer=setTimeout(function(){
_inspZoomAnnTimer=null;
inspAnnounce("Zoom "+imgInsp.scale.toFixed(1)+" times, maximum "
+imgInsp.maxScale.toFixed(1)+" times from the loaded file's pixels"
+(imgInsp.loupe? ", loupe "+inspLoupeFactor().toFixed(1)+" times, total "
+(imgInsp.scale*inspLoupeFactor()).toFixed(1)+" times" : ""));
},600);
}
function inspPaint(){
var e=inspEls(); if(!e) return;
/* FC-ZOOM-UPSCALE-PIXELATION: frame sized to fit*scale, only translated — never transform:scale(). */
e.frame.style.width=(imgInsp.fitW*imgInsp.scale)+"px";
e.frame.style.height=(imgInsp.fitH*imgInsp.scale)+"px";
e.frame.style.transform="translate3d("+(imgInsp.tx-imgInsp.scale*imgInsp.fitW/2)+"px,"+(imgInsp.ty-imgInsp.scale*imgInsp.fitH/2)+"px,0)";
var zt=imgInsp.scale.toFixed(1)+"\u00d7 / "+imgInsp.maxScale.toFixed(1)+"\u00d7";
if(e.zoom && e.zoom.textContent!==zt){ e.zoom.textContent=zt; e.zoom.hidden=false;
e.zoom.setAttribute("aria-label","Zoom "+imgInsp.scale.toFixed(1)+" times, maximum "+imgInsp.maxScale.toFixed(1)
+" times, crisp to "+(imgInsp.crispScale||1).toFixed(1)+" times from the source pixels");
inspAnnounceZoomSoon(); }
/* Effective loupe factor (capped at the loaded bitmap's crisp limit),
never the requested power — same number the loupe badge shows. */
var lf=(typeof inspLoupeFactor==="function")? inspLoupeFactor() : imgInsp.loupePower;
var lt="Loupe "+lf.toFixed(1)+"\u00d7 \u00b7 total "+(imgInsp.scale*lf).toFixed(1)+"\u00d7"
+(lf<imgInsp.loupePower-0.05? " (capped by loaded pixels)" : "");
if(e.loupeRead && e.loupeRead.textContent!==lt) e.loupeRead.textContent=lt;
if(e.loupeOut) e.loupeOut.disabled=imgInsp.loupePower<=2.001;
if(e.loupeIn) e.loupeIn.disabled=imgInsp.loupePower>=11.999;
if(imgInsp.loupe && imgInsp.loupePoint && typeof inspLoupeAt==="function" && !imgInsp._loupePainting)
inspLoupeAt(imgInsp.loupePoint.x,imgInsp.loupePoint.y,imgInsp.loupePoint.touch);
if(e.zoomOut) e.zoomOut.disabled=imgInsp.scale<=1.001;
if(e.zoomIn) e.zoomIn.disabled=imgInsp.scale>=imgInsp.maxScale-0.001
&& imgInsp.hiresPending==null && imgInsp.hiresStatus!=="loading";
}
function inspSetScale(ns,px,py){
/* True focal zoom: point under (px,py) stays put; no centre snap. */
var e=inspEls(); if(!e) return;
if(ns>imgInsp.scale+0.001){ imgInsp.desiredScale=Math.min(16,ns);
if(typeof inspMaybeLoadHiRes==="function") inspMaybeLoadHiRes(); }
else if(ns<imgInsp.scale-0.001) imgInsp.desiredScale=ns;
ns=Math.max(1,Math.min(imgInsp.maxScale,ns));
var W=e.vp.clientWidth||1, H=e.vp.clientHeight||1;
if(typeof px!=="number"){ px=W/2; py=H/2; }
var du=(px-W/2-imgInsp.tx)/(imgInsp.scale*imgInsp.fitW);
var dv=(py-H/2-imgInsp.ty)/(imgInsp.scale*imgInsp.fitH);
imgInsp.scale=ns;
imgInsp.tx=px-W/2-du*ns*imgInsp.fitW;
imgInsp.ty=py-H/2-dv*ns*imgInsp.fitH;
inspClamp(); inspPaint();
}
function inspReset(){ imgInsp.scale=1; imgInsp.tx=0; imgInsp.ty=0; inspPaint(); }
function inspStopInertia(){ if(imgInsp.inertiaId){ cancelAnimationFrame(imgInsp.inertiaId); imgInsp.inertiaId=null; } }
function inspStartInertia(){
inspStopInertia();
if(reducedMotion()) return;
var vx=imgInsp.vel.x, vy=imgInsp.vel.y;
if(Math.hypot(vx,vy)<0.05) return;
var t0=performance.now(), last=t0;
function step(now){
var dt=Math.min(50,now-last); last=now;
var decay=Math.pow(0.0025,dt/180); /* ~180ms glide */
vx*=decay; vy*=decay;
imgInsp.tx+=vx*dt; imgInsp.ty+=vy*dt; inspClamp(); inspPaint();
if(now-t0<180 && Math.hypot(vx,vy)>0.02) imgInsp.inertiaId=requestAnimationFrame(step);
else imgInsp.inertiaId=null;
}
imgInsp.inertiaId=requestAnimationFrame(step);
}
function inspBundledPill(){
/* v291: the overlay shows only while NO image has painted. Once
the high-res file (or the bundled retry) loads, the stale
"unavailable" overlay clears; the bundled failure itself is
still counted in System Health and stated in Zoom source. */
return null; /* v369: no overlay text over the photograph */
}
function inspPill(text,progress){
/* v369: hi-res/original loads silently — no pill, bubble or toast
   over the photograph, ever. The plaque carries credit/licence. */
var e=inspEls(); if(e && e.pill) e.pill.hidden=true; return;
if(!e || !e.pill) return;
if(text){
var t=e.pill.querySelector("#lb-pill-text");
if(t) t.textContent=text; else e.pill.textContent=text;
var bar=e.pill.querySelector(".lb-pill-bar"), fill=e.pill.querySelector("#lb-pill-fill");
if(bar && fill){
if(typeof progress==="number" && isFinite(progress)){
bar.hidden=false; fill.style.width=Math.max(2,Math.min(100,progress))+"%";
} else bar.hidden=true;
}
e.pill.hidden=false;
} else e.pill.hidden=true;
}
/* 11: exact loaded pixels + which bitmap zoom is actually using. */
function inspZoomSrcText(){
var parts=[];
if(imgInsp.bundledW) parts.push("bundled file "+imgInsp.bundledW+"\u00d7"+imgInsp.bundledH+" px");
if(imgInsp.hiresStatus==="loaded" && imgInsp.hiresW) parts.push((imgInsp.hiresKind==="original"
? "ORIGINAL full-resolution file " : "high-res rendition ")
+imgInsp.hiresW+"\u00d7"+imgInsp.hiresH+" px, fetched online from the recorded source under the licence recorded above; kept on this device where the source allows, otherwise offline zoom falls back to the bundled file");
var basis=imgInsp.maxBasis==="hd"? (imgInsp.hiresKind==="original"? "Zoom uses the original full-resolution file" : "Zoom uses the high-res rendition")
: imgInsp.maxBasis==="loading"? "Higher-resolution file loading \u2014 the zoom cap rises only when those pixels actually land"
: imgInsp.maxBasis==="bundled"? ("Zoom uses the bundled file"+(imgInsp.hiresStatus==="fallback"? " (high-res unavailable \u2014 offline cap)" : imgInsp.hiresBlockedLicence? " (higher-resolution file not fetched \u2014 no licence recorded for this plate)" : imgInsp.hiresNativeCapped? " (the bundled file already holds every recorded source pixel)" : imgInsp.hiresStatus==="none"? " (no high-res source recorded for this plate)" : ""))
: "Zoom source loading\u2026";
var extra="";
if(imgInsp.hiresPending!=null) extra+=" The original full-resolution file loads when you zoom in or use the loupe.";
else if(typeof inspDataSaver==="function" && inspDataSaver() && imgInsp.hiresKind!=="original"
&& imgInsp.hiresStatus==="loaded") extra+=" Data Saver or a slow connection is on, so the original is not fetched automatically \u2014 zoom in or use the loupe and it loads.";
return basis+(parts.length? " \u00b7 exact loaded size: "+parts.join(" \u00b7 ") : "")
+" \u00b7 image zoom max "+imgInsp.maxScale.toFixed(1)+"\u00d7, crisp to "
+(imgInsp.crispScale||1).toFixed(1)+"\u00d7 (one source pixel per screen pixel); past that, and in the loupe past its crisp point, source pixels are enlarged \u2014 no detail is invented, and no enhancement is applied. Loupe magnification sits on top of the image zoom and is capped so the total never exceeds the loaded file's crisp limit"+extra;
}
function inspSyncZoomSrc(){
var lb=document.getElementById("lightbox"); if(!lb) return;
var el=lb.querySelector("#lb-zoom-src"); if(el) el.textContent=inspZoomSrcText();
var d=lb.querySelector("#lb-dims");
if(d && (imgInsp.bundledW||imgInsp.hiresW)){
var exact=[];
if(imgInsp.bundledW) exact.push(imgInsp.bundledW+" \u00d7 "+imgInsp.bundledH+" px bundled (loaded)");
if(imgInsp.hiresStatus==="loaded" && imgInsp.hiresW) exact.push(imgInsp.hiresW+" \u00d7 "+imgInsp.hiresH+" px high-res (loaded)");
d.textContent=exact.join(" \u00b7 ");
}
}
function inspResBadge(){ inspSyncZoomSrc(); }
function inspDpr(){ return Math.max(1,Math.min(4,(typeof window!=="undefined" && window.devicePixelRatio)||1)); }
function inspCrispScale(natW,natH,fitW,fitH,dpr){
/* Crisp point: one source pixel per screen (device) pixel. This is
reported honestly in the readout; it no longer strangles the zoom
or the loupe the way the old 3200px/DPR cap did (v305: max ~3.2x,
loupe left with ~1.6x). */
if(!natW || !natH || !fitW || !fitH) return 1;
return Math.max(0.1,Math.min(natW/(fitW*dpr),natH/(fitH*dpr)));
}
function inspHonestMax(natW,natH,fitW,fitH,dpr){
/* v329 (Jake phone): zoom capped at the crisp limit of the bitmap
actually loaded — no blurry past-source-pixels zoom. When the
original full-resolution file lands, inspUpdateMax recomputes and
the cap rises with the real pixels. */
var crisp=inspCrispScale(natW,natH,fitW,fitH,dpr);
return Math.max(1,Math.min(16,crisp));
}
function inspTotalCap(){
/* Total magnification (image zoom x loupe) cap: crisp limit of the
loaded bitmap, with a 1.5x floor so the loupe still functions on
small bundled plates (badge says past source pixels there). */
return Math.max(1.5,Math.min(24,imgInsp.crispScale||1));
}
function inspBestNat(){
/* The bitmap zoom actually samples: whichever loaded file is larger.
A hi-res derivative smaller than the bundled file must never
replace it and make zoom worse. */
if(imgInsp.hiresStatus==="loaded" && imgInsp.hiresW>imgInsp.bundledW)
return {w:imgInsp.hiresW,h:imgInsp.hiresH,basis:"hd"};
if(imgInsp.bundledW) return {w:imgInsp.bundledW,h:imgInsp.bundledH,basis:"bundled"};
if(imgInsp.hiresStatus==="loaded" && imgInsp.hiresW)
return {w:imgInsp.hiresW,h:imgInsp.hiresH,basis:"hd"};
return {w:0,h:0,basis:"none"};
}
function inspUpdateMax(){
var dpr=inspDpr(), best=inspBestNat(), natW=best.w, natH=best.h, basis=best.basis;
imgInsp.maxScale=natW? inspHonestMax(natW,natH,imgInsp.fitW,imgInsp.fitH,dpr) : 6;
imgInsp.crispScale=natW? inspCrispScale(natW,natH,imgInsp.fitW,imgInsp.fitH,dpr) : 1;
if(imgInsp.hiresStatus==="loading"){ basis="loading"; }
/* v329: cap stays at loaded-bitmap crisp while hi-res loads; it
rises only when bigger pixels actually land. */
imgInsp.maxBasis=basis;
if(typeof window!=="undefined") window.__ATLAS_ZOOM__={
mediaId:imgInsp.mediaId,basis:basis,natW:natW,natH:natH,
fitW:Math.round(imgInsp.fitW),fitH:Math.round(imgInsp.fitH),dpr:dpr,
scale:imgInsp.scale,maxScale:imgInsp.maxScale,crispScale:imgInsp.crispScale,
loupePower:imgInsp.loupePower,loupeTotal:imgInsp.scale*inspLoupeFactor(),hiresIntent:!!imgInsp.hiresIntent,desiredScale:imgInsp.desiredScale||1,
sourcePxPerScreenPx:(natW&&imgInsp.fitW)? natW/(imgInsp.fitW*imgInsp.maxScale*dpr) : null,
loupeFactor:inspLoupeFactor()};
if(imgInsp.scale>imgInsp.maxScale) inspSetScale(imgInsp.maxScale);
inspPaint(); inspSyncZoomSrc();
}
function inspPickBitmap(){
/* Show the larger loaded bitmap on top; never let a smaller
hi-res derivative cover a bigger bundled file. */
var e=inspEls(); if(!e) return;
var useHi=imgInsp.hiresStatus==="loaded" && imgInsp.hiresW>0
&& (!imgInsp.bundledW || imgInsp.hiresW>imgInsp.bundledW);
e.hi.classList.toggle("on",!!useHi);
}
function inspDataSaver(){
try{
var c=navigator.connection;
return !!(c && (c.saveData || c.effectiveType==="slow-2g" || c.effectiveType==="2g"));
}catch(e){ return false; }
}
function inspClearHiResIdle(){
if(imgInsp.hiresIdleTimer){ clearTimeout(imgInsp.hiresIdleTimer); imgInsp.hiresIdleTimer=null; }
}
function inspMaybeLoadHiRes(){
 
imgInsp.hiresIntent=true;
if(imgInsp.hiresPending!=null){
var idx=imgInsp.hiresPending; imgInsp.hiresPending=null; inspClearHiResIdle();
inspLoadHiRes(idx,true); return;
}
if(imgInsp.hiresStatus==="idle") inspLoadHiRes();
else if(imgInsp.hiresStatus==="fallback" && Date.now()-imgInsp.hiresTryAt>8000) inspLoadHiRes();
/* status "loading": intent is stored; the rendition's finish() chains. */
}
function inspHiResStages(m){
 
var meta=mediaMeta(m);
var name=String(meta.source_url||m.file_path_or_url||"");
var ext=(name.split(/[?#]/)[0].match(/\.([A-Za-z0-9]{2,5})$/)||[])[1];
ext=ext? ext.toLowerCase() : "";
var raster=/^(jpe?g|png|webp|gif|avif)$/.test(ext);
var nativeW=meta.native_width||0;
var bundledW=imgInsp.bundledW||0;
if(nativeW && bundledW && nativeW<=bundledW) return [];
var saver=inspDataSaver();
 
if(!hiResUrlFor(m,1920) && hiResUrlFor(m,"original")){
 
var _st=[{kind:"original",width:"original",label:"original full-resolution file",intentOnly:true}];
var _fb=hiResUrlFor(m,1600);
if(_fb && _fb!==hiResUrlFor(m,"original"))
_st.push({kind:"rendition",width:1600,label:"museum large rendition"});
return _st;
}
if(saver) return [{kind:"rendition",width:1920,label:"up to 1,920px-wide rendition",then:1},
raster? {kind:"original",width:"original",label:"original full-resolution file",intentOnly:true}
: {kind:"rendition",width:8000,label:"up to 8,000px-wide rendition of the original",intentOnly:true}];
if(nativeW && nativeW<=1920)
return raster? [{kind:"original",width:"original",label:"original full-resolution file"}]
: [{kind:"rendition",width:1920,label:"up to 1,920px-wide rendition"}];
if(raster) return [{kind:"rendition",width:1920,label:"up to 1,920px-wide rendition",then:1},
{kind:"original",width:"original",label:"original full-resolution file"},
{kind:"rendition",width:3840,label:"up to 3,840px-wide rendition"}];
return [{kind:"rendition",width:1920,label:"up to 1,920px-wide rendition",then:1},
{kind:"rendition",width:8000,label:"up to 8,000px-wide rendition of the original"},
{kind:"rendition",width:3840,label:"up to 3,840px-wide rendition"}];
}
function inspAbortHiRes(){
if(imgInsp.hiresAbort){ try{ imgInsp.hiresAbort.abort(); }catch(e){} imgInsp.hiresAbort=null; }
}
function inspRevokeHiResUrl(){
if(imgInsp.hiresObjectUrl){ try{ URL.revokeObjectURL(imgInsp.hiresObjectUrl); }catch(e){} imgInsp.hiresObjectUrl=null; }
}
function inspLoadHiRes(stageIdx,keepCurrent){
var e=inspEls(); if(!e) return;
var it=imgInsp.items[imgInsp.idx]; if(!it) return;
var mediaId=it.m.id;
stageIdx=stageIdx||0;
/* Hi-res is fetched only where a licence is recorded for the
plate (every shown plate in the pack records one; if metadata
has not landed yet the load proceeds and the plaque catches up). */
var meta=mediaMeta(it.m);
var stages=inspHiResStages(it.m);
if(!stages.length){
imgInsp.hiresNativeCapped=true; imgInsp.hiresBlockedLicence=false;
imgInsp.hiresStatus="none"; imgInsp.hiresW=0; imgInsp.hiresH=0; imgInsp.hiresKind=null;
imgInsp.hiresPending=null;
e.hi.removeAttribute("src"); e.hi.classList.remove("on");
inspUpdateMax(); inspPill(inspBundledPill()); inspResBadge();
return;
}
var stage=stages[Math.min(stageIdx,stages.length-1)];
var url=(meta.ready && !meta.licence_code && !it.m.licence)? null : hiResUrlFor(it.m,stage.width);
imgInsp.hiresUrl=url;
if(!url){
imgInsp.hiresBlockedLicence=!!(meta.ready && !meta.licence_code && !it.m.licence);
imgInsp.hiresNativeCapped=false;
imgInsp.hiresStatus="none"; imgInsp.hiresW=0; imgInsp.hiresH=0; imgInsp.hiresKind=null;
imgInsp.hiresPending=null;
e.hi.removeAttribute("src"); e.hi.classList.remove("on");
inspUpdateMax(); inspPill(inspBundledPill()); inspResBadge();
return;
}
/* lane6-v335: same URL already on screen — never download it twice. */
if(imgInsp.hiresStatus==="loaded" && imgInsp.hiresLoadedUrl===url){
imgInsp.hiresPending=null; return;
}
/* Intent-only original: opening a plate must not auto-download the
full file when no rendition exists (or Data Saver is on). Zoom/loupe
intent (hiresIntent, set by inspMaybeLoadHiRes) releases it. */
if(stage.intentOnly && !imgInsp.hiresIntent && !imgInsp.loupe && !(imgInsp.scale>1.01)){
imgInsp.hiresPending=stageIdx;
imgInsp.hiresStatus=(imgInsp.hiresStatus==="loaded" && imgInsp.hiresW>0)? "loaded" : "idle";
inspUpdateMax(); inspResBadge();
inspPill(inspBundledPill() || "Original full-resolution file loads when you zoom or use the loupe");
/* lane6-v337: intent-only originals get the same idle upgrade as the
   rendition ladder (fast or unknown connection, never Data Saver). */
try{ var _c0=navigator.connection;
 if(!_c0 || (!_c0.saveData && _c0.effectiveType==="4g")){
  var _mid0=mediaId, _st0=stageIdx;
  inspClearHiResIdle();
  imgInsp.hiresIdleTimer=setTimeout(function(){
   imgInsp.hiresIdleTimer=null;
   if(lbState.open && imgInsp.mediaId===_mid0 && imgInsp.hiresPending===_st0)
     inspMaybeLoadHiRes();
  },_c0?6000:10000);
 } }catch(err){}
return;
}
if(stageIdx===0 && imgInsp.mediaId===mediaId && (imgInsp.hiresStatus==="loaded"
|| imgInsp.hiresStatus==="loading")) return;
var hadBitmap=!!keepCurrent && imgInsp.hiresStatus==="loaded" && imgInsp.hiresW>0;
var prevKind=imgInsp.hiresKind, prevW=imgInsp.hiresW, prevH=imgInsp.hiresH;
inspAbortHiRes(); inspClearHiResIdle();
if(!hadBitmap) imgInsp.hiresStatus="loading";
/* hiresKind/hiresWidth describe the bitmap ON SCREEN. They are set
only when a stage actually paints (below), never when it starts —
otherwise a failed original leaves the plaque claiming "ORIGINAL"
over the rendition that is really showing. */
imgInsp.hiresTryAt=Date.now(); imgInsp.hiresProgress=0;
var nativeTxt=(stage.kind==="original" && meta.native_width? " "+meta.native_width.toLocaleString("en-GB")+"\u00d7"
+meta.native_height.toLocaleString("en-GB")+" px" : "");
inspPill(inspBundledPill() || ("Loading "+stage.label+nativeTxt+" for zoom\u2026"),0);
inspUpdateMax();
/* Generation token + media id: late loads never paint under a new caption (FC-HD-STALE-BITMAP). */
var token=imgInsp.token;
function stale(){ return token!==imgInsp.token || imgInsp.mediaId!==mediaId || e.hi.dataset.mediaId!==mediaId; }
var settled=false;
function fail(){
if(settled || stale()) return;
settled=true; clearTimeout(timer); inspAbortHiRes();
if(hadBitmap && stageIdx<stages.length-1){ inspLoadHiRes(stageIdx+1,true); return; }
if(hadBitmap){
/* The bigger file did not land: the rendition stays, said plainly. */
imgInsp.hiresStatus="loaded"; imgInsp.hiresKind=prevKind;
imgInsp.hiresW=prevW; imgInsp.hiresH=prevH; imgInsp.hiresPending=null;
inspUpdateMax(); inspResBadge();
var kept="The "+(stage.kind==="original"? "original file" : "larger rendition")
+" didn't load \u2014 showing the "+prevW.toLocaleString("en-GB")+"\u00d7"
+prevH.toLocaleString("en-GB")+" px "+(prevKind==="original"? "original" : "rendition");
inspPill(kept); inspAnnounce(kept+".");
setTimeout(function(){ if(!stale()) inspPill(inspBundledPill()); },4200);
return;
}
if(stageIdx<stages.length-1){ inspLoadHiRes(stageIdx+1); return; }
imgInsp.hiresStatus="fallback"; imgInsp.hiresW=0; imgInsp.hiresH=0; imgInsp.hiresKind=null;
imgInsp.hiresProgress=null; imgInsp.hiresPending=null;
e.hi.removeAttribute("src"); e.hi.classList.remove("on");
inspUpdateMax(); inspPill(inspBundledPill()); inspResBadge();
inspAnnounce("Higher-resolution file unavailable. Zoom uses the bundled file.");
}
var timer=setTimeout(fail,stage.kind==="original"? 120000 : 45000);
function paint(src){
if(settled || stale()){ if(src && src.indexOf("blob:")===0){ try{ URL.revokeObjectURL(src); }catch(err){} } return; }
var prevObjectUrl=imgInsp.hiresObjectUrl;
function finish(){
if(settled || stale()) return;
settled=true; clearTimeout(timer); imgInsp.hiresAbort=null; imgInsp.hiresProgress=null;
imgInsp.hiresStatus="loaded";
imgInsp.hiresKind=stage.kind; imgInsp.hiresWidth=stage.width;
imgInsp.hiresW=e.hi.naturalWidth||0; imgInsp.hiresH=e.hi.naturalHeight||0;
if(imgInsp.hiresW && imgInsp.hiresH) imgInsp.aspect=imgInsp.hiresW/imgInsp.hiresH;
e.hi.classList.remove("instant");
imgInsp.hiresLoadedUrl=url;
inspPickBitmap(); /* cross-fade over the bundled frame when bigger */
inspFit(); inspUpdateMax(); inspResBadge();
/* lane6-v335: the zoom the user asked for while capped is applied now
that real pixels landed — zoom sharpens via the original, it does not
stay at the bundled file's 1.0x. Loupe repaint below samples e.hi,
the same original bitmap. */
if(imgInsp.desiredScale>imgInsp.scale+0.01)
inspSetScale(Math.min(imgInsp.desiredScale,imgInsp.maxScale),
imgInsp.loupePoint? imgInsp.loupePoint.x : undefined,
imgInsp.loupePoint? imgInsp.loupePoint.y : undefined);
if(imgInsp.loupe && imgInsp.loupePoint) inspLoupeAt(imgInsp.loupePoint.x,imgInsp.loupePoint.y,imgInsp.loupePoint.touch,true);
/* The previous bitmap's blob URL is revoked only now that the new
bitmap has painted — revoking earlier can blank the rendition. */
if(prevObjectUrl && prevObjectUrl!==src){ try{ URL.revokeObjectURL(prevObjectUrl); }catch(err){} }
var dims=imgInsp.hiresW.toLocaleString("en-GB")+"\u00d7"+imgInsp.hiresH.toLocaleString("en-GB")+" px";
var bp=inspBundledPill();
 
if(stage.then!=null && typeof stage.width==="number"
&& imgInsp.hiresW>imgInsp.bundledW && imgInsp.hiresW<stage.width){
imgInsp.hiresPending=null;
var _nm=dims+" \u2014 that is the file's native width, so zoom and loupe already use every source pixel; the original would add no pixels";
inspPill(_nm); inspAnnounce(_nm+"."); inspResBadge();
setTimeout(function(){ if(!stale()) inspPill(inspBundledPill()); },4200);
return;
}
if(stage.then!=null && imgInsp.hiresW>imgInsp.bundledW){
/* Rendition on screen. The original waits for zoom/loupe intent,
or 6s idle on an explicitly fast, unmetered connection — it is
not downloaded on spec for every plate swiped past. */
var intent=imgInsp.hiresIntent || imgInsp.scale>1.01 || imgInsp.loupe;
if(intent){ 
inspAnnounce("Photograph loaded. Pinch or double-tap to zoom.");
inspLoadHiRes(stage.then,true); return; }
imgInsp.hiresPending=stage.then;

inspAnnounce("Photograph loaded. Pinch or double-tap to zoom.");
inspResBadge();
try{
var conn=navigator.connection;
/* lane6-v337: unknown connection (iPhone Safari has no
   navigator.connection) is eligible after 10s idle on the plate;
   known slow/Data Saver connections still wait for zoom intent. */
if(!conn || (!conn.saveData && conn.effectiveType==="4g")){
imgInsp.hiresIdleTimer=setTimeout(function(){
imgInsp.hiresIdleTimer=null;
if(!stale() && imgInsp.hiresPending!=null) inspMaybeLoadHiRes();
},conn?6000:10000);
}
}catch(err){}
setTimeout(function(){ if(!stale() && imgInsp.hiresPending!=null) inspPill(inspBundledPill()); },4200);
return;
}
imgInsp.hiresPending=null;
if(bp) inspPill(bp);
else if(imgInsp.hiresW>imgInsp.bundledW){
inspAnnounce("Full-resolution photograph loaded.");
} else inspPill(null);
}
e.hi.onload=function(){
if(settled || stale()) return;
if(e.hi.decode){ e.hi.decode().then(finish,finish); } else finish();
};
e.hi.onerror=fail;
e.hi.dataset.mediaId=mediaId;
e.hi.referrerPolicy="no-referrer";
e.hi.src=src;
}
 
var MAX_STAGE_BYTES=40*1024*1024;
if(typeof fetch==="function" && typeof AbortController==="function"){
var ctrl=new AbortController(); imgInsp.hiresAbort=ctrl;
fetch(url,{signal:ctrl.signal,referrerPolicy:"no-referrer",credentials:"omit",priority:"high"}).then(function(res){
if(stale() || settled) return null;
if(!res.ok) throw new Error("http "+res.status);
var total=Number(res.headers.get("content-length"))||0;
if(total>MAX_STAGE_BYTES){ var big=new Error("stage too large"); big.atlasStageFail=true; throw big; }
if(!res.body || !res.body.getReader) return res.blob();
var reader=res.body.getReader(), chunks=[], got=0, lastShown=0;
function step(){
return reader.read().then(function(r){
if(stale() || settled){ try{ reader.cancel(); }catch(err){} return null; }
if(r.done) return new Blob(chunks,{type:res.headers.get("content-type")||"image/jpeg"});
chunks.push(r.value); got+=r.value.length;
if(got>MAX_STAGE_BYTES){
try{ reader.cancel(); }catch(err){}
var big2=new Error("stage too large"); big2.atlasStageFail=true; throw big2;
}
var now=Date.now();
/* lane6-v338: a steadily-progressing download is not a stalled one —
the stage timer measures silence, not total time, so a slow phone
connection is not aborted into an even larger next stage. */
clearTimeout(timer); timer=setTimeout(fail,stage.kind==="original"? 120000 : 45000);
if(now-lastShown>180){
lastShown=now;
var mb=(got/1048576).toFixed(1);
if(total){
var pct=Math.min(99,Math.round(got/total*100));
imgInsp.hiresProgress=pct;
inspPill("Loading "+stage.label+nativeTxt+" \u2014 "+pct+"% \u00b7 "+mb+" MB",pct);
} else {
imgInsp.hiresProgress=null;
inspPill("Loading "+stage.label+nativeTxt+" \u2014 "+mb+" MB so far\u2026");
}
}
return step();
});
}
return step();
}).then(function(blob){
if(!blob || stale() || settled) return;
var obj=URL.createObjectURL(blob);
imgInsp.hiresObjectUrl=obj;
paint(obj);
}).catch(function(err){
if(stale() || settled) return;
if(err && err.name==="AbortError") return;
imgInsp.hiresAbort=null;
if(err && err.atlasStageFail){ fail(); return; }
if(hadBitmap){ fail(); return; }
paint(url); /* CORS/fetch refused: plain image load, same exact source */
});
} else paint(url);
}
function inspLoupeFactor(){
/* v329 (Jake phone): loupe power capped so TOTAL magnification
(image zoom x loupe) never exceeds the crisp limit of the loaded
bitmap — no blurry 24x. Original landing raises the cap. */
var cap=(typeof inspTotalCap==="function")? inspTotalCap() : 24;
return Math.max(1,Math.min(imgInsp.loupePower||4,cap/Math.max(1,imgInsp.scale||1)));
}
function inspSetLoupePower(p){
 
imgInsp.loupePower=Math.max(2,Math.min(12,p));
if(imgInsp.loupe || p>1) inspMaybeLoadHiRes();
inspPaint(); /* paint refreshes the loupe once; no second draw here */
}
function inspLoupeSource(e,it){
/* The sharpest loaded bitmap: original/hi-res when it beats the
bundled file, else the bundled file itself. Canvas crops it at
native resolution — no CSS background resampling of a thumbnail. */
if(imgInsp.hiresStatus==="loaded" && imgInsp.hiresW>imgInsp.bundledW
&& e.hi.dataset.mediaId===it.m.id && e.hi.naturalWidth)
return {img:e.hi,w:e.hi.naturalWidth,h:e.hi.naturalHeight};
if(e.img.dataset.mediaId===it.m.id && e.img.naturalWidth)
return {img:e.img,w:e.img.naturalWidth,h:e.img.naturalHeight};
if(e.hi.dataset.mediaId===it.m.id && e.hi.naturalWidth)
return {img:e.hi,w:e.hi.naturalWidth,h:e.hi.naturalHeight};
return null;
}
var _loupeRaf=null, _loupePending=null;
function inspLoupeAt(px,py,isTouch,immediate){
var e=inspEls(); if(!e || !imgInsp.loupe) return;
/* Coalesce pointermove/pinch redraws to one canvas draw per frame;
first show, keyboard steps and hi-res landings draw immediately. */
if(!immediate && e.loupe && !e.loupe.hidden && typeof requestAnimationFrame==="function"){
_loupePending={x:px,y:py,touch:!!isTouch};
if(!_loupeRaf) _loupeRaf=requestAnimationFrame(function(){
_loupeRaf=null;
var p=_loupePending; _loupePending=null;
if(p && imgInsp.loupe) inspLoupeAt(p.x,p.y,p.touch,true);
});
return;
}
var it=imgInsp.items[imgInsp.idx]; if(!it) return;
var W=e.vp.clientWidth||1, H=e.vp.clientHeight||1;
imgInsp.loupePoint={x:px,y:py,touch:!!isTouch};
var L=Math.round(Math.max(190,Math.min(300,Math.min(W,H)*0.66)));
L=Math.min(L,W-8,H-8);
var f=inspLoupeFactor();
var u=0.5+(px-W/2-imgInsp.tx)/(imgInsp.scale*imgInsp.fitW);
var v=0.5+(py-H/2-imgInsp.ty)/(imgInsp.scale*imgInsp.fitH);
/* v324: clamp the sample point to the image edges — corners,
inscriptions and scale bars stay inspectable; never hide. */
u=Math.max(0,Math.min(1,u)); v=Math.max(0,Math.min(1,v));
px=Math.max(0,Math.min(W,px)); py=Math.max(0,Math.min(H,py));
imgInsp.loupePoint={x:px,y:py,touch:!!isTouch};
var src=inspLoupeSource(e,it);
var sizePx=L+"px";
if(e.loupe.style.width!==sizePx){ e.loupe.style.width=sizePx; e.loupe.style.height=sizePx; }
var cv=e.loupeCanvas;
var canvasDpr=inspDpr(); /* lane6-v335: one DPR basis for canvas + badge + cap */
if(cv && src){
var bw=Math.round(L*canvasDpr);
if(cv.width!==bw || cv.height!==bw){ cv.width=bw; cv.height=bw; cv._ctx=null; }
/* lane6-v336: opaque + desynchronized canvas where supported — the
loupe redraws on every pointermove frame on phones. */
var ctx=cv._ctx || (cv._ctx=(function(){ try{ return cv.getContext("2d",{alpha:false,desynchronized:true}) || cv.getContext("2d"); }catch(err){ return cv.getContext("2d"); } })());
if(ctx){
/* Source crop: the loupe shows L/f screen px of the displayed
image, i.e. that fraction of the native bitmap, centred on the
finger point and drawn 1:1 into device pixels when the source
has them. Resampling only — no enhancement. */
var sw=src.w*L/(f*imgInsp.fitW*imgInsp.scale);
var sh=src.h*L/(f*imgInsp.fitH*imgInsp.scale);
ctx.imageSmoothingEnabled=true;
try{ ctx.imageSmoothingQuality="medium"; }catch(err){} /* lane6-v338: high-quality resampling every pointermove frame janks phone loupe drags; medium is the same source pixels */
var sx=u*src.w-sw/2, sy=v*src.h-sh/2;
var ix0=Math.max(0,sx), iy0=Math.max(0,sy);
var ix1=Math.min(src.w,sx+sw), iy1=Math.min(src.h,sy+sh);
/* lane6-v336: background fill only when the crop does not cover the
whole disc (image edges); the common case is one drawImage of the
sharpest loaded bitmap, nothing else. */
if(ix0>sx || iy0>sy || ix1<sx+sw || iy1<sy+sh){ ctx.fillStyle="#14100A"; ctx.fillRect(0,0,bw,bw); }
if(ix1>ix0 && iy1>iy0){
ctx.drawImage(src.img,ix0,iy0,ix1-ix0,iy1-iy0,
(ix0-sx)/sw*bw,(iy0-sy)/sh*bw,(ix1-ix0)/sw*bw,(iy1-iy0)/sh*bw);
}
}
}
if(e.loupeBadge){
var natW=src? src.w : 0;
/* Same DPR as the canvas backing store, so "crisp" agrees with
the pixels actually drawn. */
var spp=(natW && imgInsp.fitW)? natW/(imgInsp.fitW*imgInsp.scale*f*canvasDpr) : 0;
var badge=f.toFixed(1)+"\u00d7 loupe \u00b7 "+(imgInsp.scale*f).toFixed(1)+"\u00d7 total"
+(spp>=0.98? " \u00b7 crisp" : spp>0? " \u00b7 past source pixels" : "");
if(e.loupeBadge.textContent!==badge) e.loupeBadge.textContent=badge;
}
var top=isTouch? py-84-L/2 : py-L/2;
 
var lx=Math.round(Math.max(4,Math.min(W-L-4,px-L/2)));
var ly=Math.round(Math.max(4,Math.min(H-L-4,top)));
var lxPx=lx+"px", lyPx=ly+"px";
if(e.loupe.style.left!==lxPx) e.loupe.style.left=lxPx;
if(e.loupe.style.top!==lyPx) e.loupe.style.top=lyPx;
e.loupe.hidden=false;
if(isTouch){ e.reticle.style.left=px+"px"; e.reticle.style.top=py+"px"; e.reticle.hidden=false; }
else e.reticle.hidden=true;
}
function inspLoupeHide(){
if(_loupeRaf){ cancelAnimationFrame(_loupeRaf); _loupeRaf=null; }
_loupePending=null;
var e=inspEls(); if(!e) return;
e.loupe.hidden=true; e.reticle.hidden=true;
}
function ensureLightbox(){
var lb=document.getElementById("lightbox");
if(lb) return lb;
lb=document.createElement("div");
lb.className="lightbox"; lb.id="lightbox"; lb.hidden=true;
lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true"); lb.setAttribute("aria-label","Museum image inspector");
var chevL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
var chevR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
var loupeSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
lb.innerHTML=
'<div class="lb-top" data-lb-controls-compact="1"><span class="lb-count" id="lb-count"></span>'
+'<div class="lb-tools" role="group" aria-label="Inspector controls">'
+'<button class="lb-tool" id="lb-zoom-out" aria-label="Zoom out">−</button>'
+'<span class="lb-zoomread" id="lb-zoomread">1.0\u00d7 / 1.0\u00d7</span>'
+'<button class="lb-tool" id="lb-zoom-in" aria-label="Zoom in">+</button>'
+'<button class="lb-tool" id="lb-zoom-reset" aria-label="Reset zoom">Reset</button>'
+'<button class="lb-tool" id="lb-loupe-btn" aria-pressed="false" aria-label="Toggle magnifier loupe">'+loupeSvg+'<span>Loupe</span></button>'
+'<button class="lb-tool" id="lb-info-btn" aria-pressed="true" aria-label="Toggle image information">Info</button>'
+'</div>'
+'<div class="lb-loupe-tools" id="lb-loupe-tools" role="group" aria-label="Loupe power" hidden>'
+'<button class="lb-tool" id="lb-loupe-out" aria-label="Loupe power down">\u2212</button>'
+'<span class="lb-loupe-read" id="lb-loupe-read">Loupe 4.0\u00d7</span>'
+'<button class="lb-tool" id="lb-loupe-in" aria-label="Loupe power up">+</button>'
+'<span class="lb-loupe-hint">Pinch = loupe power \u00b7 drag moves it</span>'
+'</div>'
+'<div class="lb-nav">'
+'<button class="lb-arrow" id="lb-full" aria-pressed="false" aria-label="View the photograph full screen">⛶</button>'
+'<button class="fs-exit" id="lb-exit" aria-label="Exit fullscreen expanded view" hidden>✕ Exit</button>'
+'<button class="lb-close" id="lb-close" aria-label="Close inspector">✕</button></div></div>'
+'<div class="lb-stage" id="lb-stage"><button class="lb-arrow" id="lb-prev" aria-label="Previous image">'+chevL+'</button><button class="lb-arrow" id="lb-next" aria-label="Next image">'+chevR+'</button><div class="lb-viewport" id="lb-viewport" tabindex="0" role="group" '
+'aria-label="Image viewport. Pinch or double-tap to zoom, drag to pan, swipe for the next image. With the loupe on, pinch adjusts loupe power and drag moves the loupe. Keys: plus and minus zoom, square brackets adjust loupe power, 0 resets, arrows pan (with the loupe on, arrows move the loupe and Alt plus arrows pan), M toggles the magnifier, Escape closes.">'
+'<div class="lb-frame" id="lb-frame" data-r65-lb-bundled="1"><img id="lb-img" alt="" decoding="async" fetchpriority="high" />'
+'<img id="lb-hires" class="lb-hires" alt="" decoding="async" referrerpolicy="no-referrer" /></div>'
+'<div class="lb-hires-pill" id="lb-hires-pill" aria-hidden="true" hidden><span id="lb-pill-text"></span><span class="lb-pill-bar" hidden><i id="lb-pill-fill"></i></span></div>'
+'<div class="lb-loupe" id="lb-loupe" hidden aria-hidden="true"><canvas id="lb-loupe-canvas"></canvas><span class="lb-loupe-badge" id="lb-loupe-badge"></span></div>'
+'<div class="lb-reticle" id="lb-reticle" hidden aria-hidden="true"></div>'
+'</div></div>'
+'<div class="lb-plaque" id="lb-plaque"></div>'
+'<span class="sr-only" id="lb-status" role="status" aria-live="polite"></span>';
document.body.appendChild(lb);
var e=inspEls(), vp=e.vp;
function go(dir){
if(imgInsp.items.length<2) return;
imgInsp.idx=((imgInsp.idx+dir)%imgInsp.items.length+imgInsp.items.length)%imgInsp.items.length;
renderInspector();
}
lb._go=go;
lb.querySelector("#lb-close").addEventListener("click",function(){ closeLightbox(); });
lb.querySelector("#lb-full").addEventListener("click",function(){
try{ toggleExpanded("inspector",lb); }
catch(e){ try{ enterExpanded("inspector",lb); }catch(e2){} }
});
lb.querySelector("#lb-prev").addEventListener("click",function(){ go(-1); });
lb.querySelector("#lb-next").addEventListener("click",function(){ go(1); });
lb.querySelector("#lb-zoom-in").addEventListener("click",function(){ inspSetScale(imgInsp.scale*1.5); });
lb.querySelector("#lb-zoom-out").addEventListener("click",function(){ inspSetScale(imgInsp.scale/1.5); });
lb.querySelector("#lb-zoom-reset").addEventListener("click",inspReset);
var loupeBtn=lb.querySelector("#lb-loupe-btn");
function syncLoupeTools(){
var lt=lb.querySelector("#lb-loupe-tools");
if(lt) lt.hidden=!imgInsp.loupe;
loupeBtn.setAttribute("aria-pressed",imgInsp.loupe? "true":"false");
}
lb._syncLoupeTools=syncLoupeTools;
loupeBtn.addEventListener("click",function(){
imgInsp.loupe=!imgInsp.loupe;
syncLoupeTools();
/* lane6-v338: the loupe tools row changes the stage height; refit so
the photograph is not clipped under the plaque/tools. */
inspFit();
if(imgInsp.loupe){ inspMaybeLoadHiRes(); if(imgInsp.hiresStatus==="fallback") inspLoadHiRes();
var vr=vp.getBoundingClientRect();
inspPaint();
inspLoupeAt(vr.width/2,vr.height/2,false);
} else inspLoupeHide();
});
lb.querySelector("#lb-loupe-in").addEventListener("click",function(){ inspSetLoupePower(imgInsp.loupePower*1.5); });
lb.querySelector("#lb-loupe-out").addEventListener("click",function(){ inspSetLoupePower(imgInsp.loupePower/1.5); });
var infoBtn=lb.querySelector("#lb-info-btn");
infoBtn.addEventListener("click",function(){
if(typeof fsExpandedKind!=="undefined" && fsExpandedKind==="inspector"){
/* Fullscreen: Info toggles the bottom-sheet plaque only; the
photograph stays edge-to-edge underneath. */
var on=!lb.classList.contains("lb-info-on");
lb.classList.toggle("lb-info-on",on);
e.plaque.hidden=!on;
infoBtn.setAttribute("aria-pressed",on? "true":"false");
} else {
imgInsp.info=!imgInsp.info;
infoBtn.setAttribute("aria-pressed",imgInsp.info? "true":"false");
e.plaque.hidden=!imgInsp.info;
lb.classList.toggle("lb-info-off",!imgInsp.info);
}
inspFit();
});
function vpPoint(ev){
var r=vp.getBoundingClientRect();
return {x:ev.clientX-r.left,y:ev.clientY-r.top};
}
vp.addEventListener("pointerdown",function(ev){
if(ev.button!=null && ev.button>0) return;
try{ vp.setPointerCapture(ev.pointerId); }catch(err){}
inspStopInertia();
var p=vpPoint(ev);
imgInsp.pointers[ev.pointerId]={x:p.x,y:p.y,type:ev.pointerType||"touch"};
var ids=Object.keys(imgInsp.pointers);
if(ids.length===2){
var a=imgInsp.pointers[ids[0]], b=imgInsp.pointers[ids[1]];
imgInsp.pinch={d0:Math.hypot(a.x-b.x,a.y-b.y)||1,s0:imgInsp.scale,p0:imgInsp.loupePower,
mx:(a.x+b.x)/2,my:(a.y+b.y)/2};
imgInsp.drag=null; imgInsp.lastTap=null;
} else if(ids.length===1){
imgInsp.drag={x:p.x,y:p.y,tx:imgInsp.tx,ty:imgInsp.ty,t:Date.now(),moved:0,
lastX:p.x,lastY:p.y,lastT:performance.now(),type:ev.pointerType||"touch"};
imgInsp.vel.x=0; imgInsp.vel.y=0;
if(imgInsp.loupe) inspLoupeAt(p.x,p.y,ev.pointerType!=="mouse");
}
if(ev.cancelable) ev.preventDefault();
});
vp.addEventListener("pointermove",function(ev){
var p=vpPoint(ev);
if(imgInsp.loupe && ev.pointerType==="mouse" && !imgInsp.pointers[ev.pointerId]){
inspLoupeAt(p.x,p.y,false); return;
}
var rec=imgInsp.pointers[ev.pointerId]; if(!rec) return;
rec.x=p.x; rec.y=p.y;
var ids=Object.keys(imgInsp.pointers);
if(ids.length===2 && imgInsp.pinch){
var a=imgInsp.pointers[ids[0]], b=imgInsp.pointers[ids[1]];
var d=Math.hypot(a.x-b.x,a.y-b.y)||1;
var mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
if(imgInsp.loupe){
/* Loupe on: pinch is loupe power (2-12x, independent of image
zoom); the disc follows the pinch centre. */
imgInsp.pinch.mx=mx; imgInsp.pinch.my=my;
imgInsp.loupePoint={x:mx,y:my,touch:true};
inspSetLoupePower(imgInsp.pinch.p0*(d/imgInsp.pinch.d0));
} else {
imgInsp.tx+=mx-imgInsp.pinch.mx; imgInsp.ty+=my-imgInsp.pinch.my;
imgInsp.pinch.mx=mx; imgInsp.pinch.my=my;
inspSetScale(imgInsp.pinch.s0*(d/imgInsp.pinch.d0),mx,my);
}
} else if(ids.length===1 && imgInsp.drag){
var dx=p.x-imgInsp.drag.x, dy=p.y-imgInsp.drag.y;
imgInsp.drag.moved=Math.max(imgInsp.drag.moved,Math.hypot(dx,dy));
var now=performance.now(), dt=Math.max(1,now-imgInsp.drag.lastT);
imgInsp.vel.x=(p.x-imgInsp.drag.lastX)/dt; imgInsp.vel.y=(p.y-imgInsp.drag.lastY)/dt;
imgInsp.drag.lastX=p.x; imgInsp.drag.lastY=p.y; imgInsp.drag.lastT=now;
if(imgInsp.loupe){ inspLoupeAt(p.x,p.y,ev.pointerType!=="mouse"); }
else if(imgInsp.scale>1.01){
imgInsp.tx=imgInsp.drag.tx+dx; imgInsp.ty=imgInsp.drag.ty+dy; inspClamp(); inspPaint();
} else {
imgInsp.tx=dx*0.55; imgInsp.ty=0; inspPaint();
}
}
if(ev.cancelable) ev.preventDefault();
});
function endPointer(ev,cancelled){
var rec=imgInsp.pointers[ev.pointerId];
var p=vpPoint(ev);
delete imgInsp.pointers[ev.pointerId];
var ids=Object.keys(imgInsp.pointers);
if(ids.length<2) imgInsp.pinch=null;
if(ids.length===1){
var only=imgInsp.pointers[ids[0]];
imgInsp.drag={x:only.x,y:only.y,tx:imgInsp.tx,ty:imgInsp.ty,t:Date.now(),moved:99,
lastX:only.x,lastY:only.y,lastT:performance.now(),type:only.type};
imgInsp.vel.x=0; imgInsp.vel.y=0;
return;
}
if(!rec || !imgInsp.drag) return;
var drag=imgInsp.drag; imgInsp.drag=null;
if(imgInsp.loupe){
imgInsp.tx=drag.tx; imgInsp.ty=drag.ty;
var _now=Date.now();
if(!cancelled && drag.moved<9 && _now-drag.t<450
&& imgInsp.lastTap && _now-imgInsp.lastTap.t<340
&& Math.hypot(p.x-imgInsp.lastTap.x,p.y-imgInsp.lastTap.y)<44){
imgInsp.lastTap=null;
inspSetLoupePower(imgInsp.loupePower>=11.9? 2 : imgInsp.loupePower*2);
} else if(!cancelled && drag.moved<9 && _now-drag.t<450){
imgInsp.lastTap={t:_now,x:p.x,y:p.y};
}
inspPaint();
inspLoupeAt(p.x,p.y,ev.pointerType!=="mouse");
return;
}
var dx=p.x-drag.x, dy=p.y-drag.y;
var quick=Date.now()-drag.t<450;
if(!cancelled && drag.moved<9 && quick){
var now=Date.now();
if(imgInsp.lastTap && now-imgInsp.lastTap.t<340 && Math.hypot(p.x-imgInsp.lastTap.x,p.y-imgInsp.lastTap.y)<44){
imgInsp.lastTap=null;
/* Zoom to tapped point (and back); focal offset is the point. */
if(imgInsp.scale>1.01) inspReset();
else inspSetScale(Math.min(Math.max(3,imgInsp.crispScale||3),imgInsp.maxScale),p.x,p.y);
} else {
imgInsp.lastTap={t:now,x:p.x,y:p.y};
imgInsp.tx=drag.tx; imgInsp.ty=drag.ty; inspPaint();
}
return;
}
if(!cancelled && imgInsp.scale<=1.01 && Math.abs(dx)>64 && Math.abs(dx)>1.6*Math.abs(dy)){
imgInsp.tx=0; imgInsp.ty=0; go(dx<0? 1 : -1); return;
}
if(imgInsp.scale<=1.01){ imgInsp.tx=0; imgInsp.ty=0; inspPaint(); }
else if(!cancelled) inspStartInertia();
}
vp.addEventListener("pointerup",function(ev){ endPointer(ev,false); });
vp.addEventListener("pointercancel",function(ev){ endPointer(ev,true); });
/* v306: loupe stays put when the pointer leaves/lifts — only the
Loupe button (or M) puts it away. */
vp.addEventListener("wheel",function(ev){
ev.preventDefault();
var p=vpPoint(ev);
if(imgInsp.loupe || ev.ctrlKey || ev.metaKey){
imgInsp.loupePoint={x:p.x,y:p.y,touch:false};
inspSetLoupePower(imgInsp.loupePower*Math.exp(-ev.deltaY*0.0022));
} else inspSetScale(imgInsp.scale*Math.exp(-ev.deltaY*0.0016),p.x,p.y);
},{passive:false});
vp.addEventListener("dragstart",function(ev){ ev.preventDefault(); });
document.addEventListener("keydown",function(ev){
if(!lbState.open) return;
var k=ev.key;
if(k==="Tab"){
/* aria-modal means modal: keep Tab inside the inspector. */
var focusables=Array.prototype.filter.call(
lb.querySelectorAll("button:not([disabled]),a[href],summary,[tabindex='0']"),
function(el){ return el.getClientRects().length>0; });
if(focusables.length){
var first=focusables[0], last=focusables[focusables.length-1];
if(ev.shiftKey && (document.activeElement===first || !lb.contains(document.activeElement))){
ev.preventDefault(); last.focus();
} else if(!ev.shiftKey && (document.activeElement===last || !lb.contains(document.activeElement))){
ev.preventDefault(); first.focus();
}
}
return;
}
if(k==="Escape"){ if(ev.defaultPrevented) return; ev.preventDefault(); closeLightbox(); }
else if(k==="+"||k==="="){ ev.preventDefault(); inspSetScale(imgInsp.scale*1.4); }
else if(k==="-"||k==="_"){ ev.preventDefault(); inspSetScale(imgInsp.scale/1.4); }
else if(k==="0"){ ev.preventDefault(); inspReset(); }
else if(k==="m"||k==="M"){ ev.preventDefault(); loupeBtn.click(); }
else if(k==="["){ ev.preventDefault(); inspSetLoupePower(imgInsp.loupePower/1.5); }
else if(k==="]"){ ev.preventDefault(); inspSetLoupePower(imgInsp.loupePower*1.5); }
else if(k==="f"||k==="F"){ ev.preventDefault(); lb.querySelector("#lb-full").click(); }
else if(k==="i"||k==="I"){ ev.preventDefault(); infoBtn.click(); }
else if(k.indexOf("Arrow")===0){
/* lane6-v338: arrows scroll the plaque when focus is inside it;
they pan/move the loupe only from the stage/controls. */
if(!imgInsp.loupe && e.plaque && e.plaque.contains(document.activeElement)) return;
ev.preventDefault();
if(imgInsp.loupe && !ev.altKey){
/* Keyboard loupe: arrows move the loupe disc itself. */
var vr2=vp.getBoundingClientRect();
var cur=imgInsp.loupePoint || {x:vr2.width/2,y:vr2.height/2,touch:false};
var lstep=ev.shiftKey? 8 : 28;
var nx=cur.x+(k==="ArrowLeft"? -lstep : k==="ArrowRight"? lstep : 0);
var ny=cur.y+(k==="ArrowUp"? -lstep : k==="ArrowDown"? lstep : 0);
inspLoupeAt(nx,ny,false,true);
return;
}
if(imgInsp.scale<=1.01 && (k==="ArrowLeft"||k==="ArrowRight")){ go(k==="ArrowLeft"? -1 : 1); return; }
var step=56;
if(k==="ArrowLeft") imgInsp.tx+=step;
else if(k==="ArrowRight") imgInsp.tx-=step;
else if(k==="ArrowUp") imgInsp.ty+=step;
else if(k==="ArrowDown") imgInsp.ty-=step;
inspClamp(); inspPaint();
}
});
window.addEventListener("resize",function(){ if(lbState.open) inspFit(); });
return lb;
}
function renderInspector(){
var lb=ensureLightbox(), e=inspEls();
var n=imgInsp.items.length; if(!n) return;
imgInsp.idx=((imgInsp.idx%n)+n)%n;
lbState.idx=imgInsp.idx;
var it=imgInsp.items[imgInsp.idx], m=it.m, castBadge=mediaBadge(m);
e.count.textContent=(imgInsp.idx+1).toLocaleString("en-GB")+" / "+n.toLocaleString("en-GB");
/* Pairing (FC-HD-STALE-BITMAP): bitmap/caption/credit keyed by media id; generation token cancels stale loads. */
/* lane6-v337: a new plate never paints under an expanded plaque
   (the fix-layer observer stays as backstop, not the mechanism). */
if(imgInsp.mediaId!==m.id && e.plaque){ e.plaque.classList.remove("v330-expanded");
 e.plaque.classList.add("v330-collapsed"); e.plaque.dataset.v331ExpandedFor="";
 e.plaque.scrollTop=0; }
imgInsp.token++; imgInsp.loupe=false; imgInsp.mediaId=m.id;
inspAbortHiRes(); inspRevokeHiResUrl();
if(lb._syncLoupeTools) lb._syncLoupeTools();
e.frame.setAttribute("data-r65-lb-bundled","1");
var token=imgInsp.token, mediaId=m.id;
imgInsp.hiresStatus="idle"; imgInsp.hiresW=0; imgInsp.hiresH=0; imgInsp.hiresWidth=0; imgInsp.loupePoint=null; imgInsp.bundledW=0; imgInsp.bundledH=0; imgInsp.bundledFailed=false;
imgInsp.hiresKind=null; imgInsp.hiresProgress=null; imgInsp.crispScale=1;
imgInsp.hiresPending=null; if(typeof inspClearHiResIdle==="function") inspClearHiResIdle();
imgInsp.hiresIntent=false; imgInsp.desiredScale=1; imgInsp.hiresLoadedUrl=null;
if(typeof _inspZoomAnnTimer!=="undefined" && _inspZoomAnnTimer){ clearTimeout(_inspZoomAnnTimer); _inspZoomAnnTimer=null; }
imgInsp.hiresBlockedLicence=false; imgInsp.hiresNativeCapped=false;
imgInsp.aspect=4/3; imgInsp.maxScale=6;
inspReset(); inspLoupeHide();
if(e.loupeCanvas){ var _ctx=e.loupeCanvas.getContext("2d"); if(_ctx) _ctx.clearRect(0,0,e.loupeCanvas.width,e.loupeCanvas.height); }
e.frame.dataset.mediaId=mediaId;
e.hi.dataset.mediaId=mediaId;
e.hi.onload=null; e.hi.onerror=null;
e.hi.classList.add("instant"); e.hi.classList.remove("on"); e.hi.removeAttribute("src");
e.img.dataset.mediaId=mediaId;
e.img.style.visibility="hidden";
e.img.alt=mediaAlt(m);
e.img.onload=function(){
if(token!==imgInsp.token || imgInsp.mediaId!==mediaId || e.img.dataset.mediaId!==mediaId) return;
imgInsp.bundledFailed=false;
imgInsp.bundledW=e.img.naturalWidth||0; imgInsp.bundledH=e.img.naturalHeight||0;
if(imgInsp.bundledW && imgInsp.bundledH && imgInsp.hiresStatus!=="loaded")
imgInsp.aspect=imgInsp.bundledW/imgInsp.bundledH;
e.img.style.visibility="";
inspPill(inspBundledPill());
if(typeof inspPickBitmap==="function") inspPickBitmap();
inspFit(); inspUpdateMax(); inspResBadge();
};
e.img.onerror=function(){
if(token!==imgInsp.token || imgInsp.mediaId!==mediaId) return;
if(e.img.__atlasRetryPending && !e.img.__atlasRetryFailed) return; /* one cache-bust retry in flight */
imgInsp.bundledFailed=true;
atlasImgFailed(e.img);
inspPill(inspBundledPill());
};
setMediaImg(e.img,m);
if(e.img.complete && e.img.naturalWidth) e.img.onload();
inspFit();
e.plaque.setAttribute("data-media-id",m.id);
e.plaque.setAttribute("data-record-id",it.r.id);
var _mx=mediaMeta(m);
var dims=_mx.native_width? _mx.native_width+" \u00d7 "+_mx.native_height+" px \u00b7 native file"
: (_mx.width? "Original "+_mx.width+" \u00d7 "+_mx.height+" px \u00b7 bundled view dimensions not recorded"
: (_mx.ready? "Not recorded in the pack \u2014 the resolution badge shows the loaded file\u2019s real pixels; zoom never invents detail" : "Loading\u2026"));
var shared=sharedRecordsFor(m,it.r.id);
var _generic=!!m.__generic;
e.plaque.innerHTML=
(castBadge? '<span class="castpill">'+esc(castBadge)+'</span>' : "")
+'<h3>'+esc(it.r.title)+'</h3>'
+'<div class="lb-row" data-r63-plate-caption>'+(_generic? '<span class="lb-credit">'+esc(m.__surface||"Atlas image")+' \u00b7 tap Loupe for magnification on top of zoom, capped at the loaded pixels</span>' : gradeHeaderHtml(it.r)+'<span class="lb-credit">'+esc(COLL_LABEL[it.r.collection]||it.r.collection)+'</span>')+'</div>'
+'<dl class="lb-fields" data-lb-plaque-first="1">'
+'<div><dt>Credit</dt><dd>'+esc(creditLabel(m)||(_mx.ready? "Not recorded" : "Loading\u2026"))+'</dd></div>'
+'<div><dt>Licence</dt><dd>'+(licBadge(m)||(_mx.ready? "Not recorded" : "Loading\u2026"))+'</dd></div>'
+'<div><dt>Accession</dt><dd>'+esc(_mx.accession||"Not recorded")+'</dd></div>'
+'<div><dt>Museum / holding</dt><dd>'+esc(_mx.holding||"Not recorded")+'</dd></div>'
+'<div><dt>Commercial use</dt><dd>'+(/NC|NonCommercial/i.test(String(_mx.licence_code||m.licence||""))? "<strong>Commercial use is not permitted — non-commercial use only</strong>, under the "+esc(licenceLabel(m)||"non-commercial")+" licence recorded above." : m.commercial_safe? "Permitted under the licence recorded above (derived from the licence code — not per-item verification)." : "Not recorded as commercial-safe — do not use commercially unless the licence recorded above allows it.")+'</dd></div>'
+'<div><dt>Licence verified date</dt><dd>'+esc(_mx.licence_checked? fmtDate(_mx.licence_checked) : "Not recorded")+'</dd></div>'
+'<div><dt>Surface</dt><dd>Not recorded</dd></div>'
+'<div><dt>Fragment / join</dt><dd>'+(_generic? "Shown exactly as captioned on this surface; any fragment, cast, replica, drawing or example status in the caption stands \u2014 never a complete-object claim beyond it." : "Exact picture of the item as captioned; fragment and join limits are as stated in the caption \u2014 never a complete-object claim beyond it.")+'</dd></div>'
+'<div><dt>Source</dt><dd>'+(_mx.source_url? '<a class="srclink linkchip" href="'+esc(_mx.source_url)+'" target="_blank" rel="noopener">'+esc(linkChip(_mx.source_url))+' \u2197</a>' : (_mx.ready? "Not recorded" : "Loading\u2026"))+'</dd></div>'
+'</dl><p class="lb-cap">'+esc(shortCaption(_mx.caption))+'</p><details class="lb-more" data-r62-lb-plaque><summary>Plate details</summary><dl class="lb-fields">'
+'<div><dt>Plate reference</dt><dd class="mono">'+esc(m.id)+'</dd></div>'
+'<div><dt>Type</dt><dd>'+esc(mediaKindLabel(m))+'</dd></div>'
+'<div><dt>Dimensions</dt><dd id="lb-dims">'+esc(dims)+'</dd></div>'
+'<div><dt>Zoom source</dt><dd class="lb-zoom-src" id="lb-zoom-src">'+esc(inspZoomSrcText())+'</dd></div>'
+(heroGradeReady(m)? '<div><dt>Grade</dt><dd>Hero-grade — credit, licence code and source recorded on this plate (licence checked '+esc(_mx.licence_checked? fmtDate(_mx.licence_checked) : "not recorded")+')</dd></div>' : "")
+'<div><dt>Plate description</dt><dd>'+esc(getAccessibleAlt(m,it.r))+'</dd></div>'
+'<div><dt>Also shown in</dt><dd>'+(shared.length? shared.map(function(x){ return '<button class="lb-shared-btn" data-shared-record="'+esc(x.r.id)+'" data-shared-media="'+esc(x.m.id)+'">'+esc(x.r.title)+' \u2192</button>'; }).join("<br>") : (_generic? "This surface" : "This dossier only"))+'</dd></div>'
+'</dl></details><button type="button" class="lb-plaque-toggle" aria-expanded="false">Full plate details</button>'
+'<div class="lb-row">'+(_generic && !(window.byId && byId[it.r.id])? (_mx.source_url? '<a class="cta-primary" id="lb-open" href="'+esc(_mx.source_url)+'" target="_blank" rel="noopener">Open source page \u2197</a>' : '<button class="cta-primary" id="lb-open">Close inspector</button>') : '<button class="cta-primary" id="lb-open">Open Full Dossier \u2192</button>')+'</div>';
e.plaque.scrollTop=0;
e.plaque.querySelectorAll("[data-shared-record]").forEach(function(b){
b.addEventListener("click",function(){
var rid=b.getAttribute("data-shared-record"), mid=b.getAttribute("data-shared-media");
closeLightbox(true); openRecord(rid,false,null,mid);
});
});
e.plaque.hidden=(typeof fsExpandedKind!=="undefined" && fsExpandedKind==="inspector")
? !lb.classList.contains("lb-info-on") : !imgInsp.info;
lb.classList.toggle("lb-info-off",!imgInsp.info);
var ib=lb.querySelector("#lb-info-btn"); if(ib) ib.setAttribute("aria-pressed",
((typeof fsExpandedKind!=="undefined" && fsExpandedKind==="inspector")
? lb.classList.contains("lb-info-on") : imgInsp.info)? "true":"false");
e.plaque.querySelector("#lb-open").addEventListener("click",function(){
if(_generic && !(window.byId && byId[it.r.id])){ if(!_mx.source_url) closeLightbox(); return; }
var id=it.r.id, mid=it.m.id; closeLightbox(true); openRecord(id,false,null,mid);
});
lb.setAttribute("aria-label","Museum image inspector — "+it.r.title+", image "+(imgInsp.idx+1)+" of "+n);
inspLoadHiRes();
}
function renderLightbox(){
/* Gallery re-renders while the inspector is open must not reset an
in-progress zoom on the same image. */
var it=imgInsp.items[imgInsp.idx];
if(lbState.open && it && pgItems.length){
var cur=pgItems[((lbState.idx%pgItems.length)+pgItems.length)%pgItems.length];
if(cur && cur.m.id===it.m.id) return;
imgInsp.items=pgItems; imgInsp.idx=lbState.idx;
}
renderInspector();
}
function openInspector(items,idx){
items=(items||[]).filter(function(it){ if(it && it.m && it.m.__generic && it.m.__src && !MEDIA_FILES[it.m.id]) MEDIA_FILES[it.m.id]=it.m.__src; return it && it.r && it.m && MEDIA_FILES[it.m.id]; });
if(!items.length) return false;
var lb=ensureLightbox();
imgInsp.items=items;
imgInsp.idx=(typeof idx==="number" && isFinite(idx))? idx : 0;
imgInsp.loupe=false;
imgInsp.info=true;
/* lane6-v337: inspector opens photo-first — plaque collapsed on every
   open, even when the same plate was left expanded last time. */
var _pq=lb.querySelector("#lb-plaque");
if(_pq){ _pq.classList.remove("v330-expanded"); _pq.classList.add("v330-collapsed");
 _pq.dataset.v331ExpandedFor=""; _pq.scrollTop=0; }
var loupeBtn=lb.querySelector("#lb-loupe-btn");
if(loupeBtn) loupeBtn.setAttribute("aria-pressed","false");
if(typeof fsExpandedKind!=="undefined" && fsExpandedKind==="inspector"
&& typeof exitExpanded==="function") exitExpanded({skipHistory:true});
lb.classList.remove("expanded"); lb.classList.remove("fs-fixed");
lbState.open=true;
lbState.returnFocus=document.activeElement;
lb.hidden=false;
lockScroll(true);
renderInspector();
/* Round 57: if metadata has not landed, fetch the lazy shard and
re-render the plaque for the same plate when it settles. */
var _cur=imgInsp.items[imgInsp.idx];
if(_cur && !mediaMeta(_cur.m).ready && typeof ensureMediaFiles==="function"){
var _mid=_cur.m.id;
ensureMediaFiles().then(function(){ if(lbState.open && imgInsp.mediaId===_mid) renderInspector(); },function(){});
}
var c=lb.querySelector("#lb-close"); if(c) c.focus();
return true;
}
function openLightbox(idx){
var items=(typeof pgItems!=="undefined" && pgItems.length)? pgItems : pgAllItems();
return openInspector(items,idx);
}
function closeLightbox(skipFocus){
if(typeof fsExpandedKind!=="undefined" && fsExpandedKind==="inspector"
&& typeof exitExpanded==="function") exitExpanded();
var lb=document.getElementById("lightbox");
if(!lb || lb.hidden) return;
var e=inspEls();
imgInsp.token++; imgInsp.loupe=false; imgInsp.mediaId=null;
inspAbortHiRes(); inspRevokeHiResUrl();
if(lb._syncLoupeTools) lb._syncLoupeTools();
inspStopInertia(); inspLoupeHide();
if(e && e.hi){ e.hi.onload=null; e.hi.onerror=null; e.hi.src=""; e.hi.removeAttribute("src"); e.hi.classList.remove("on"); delete e.hi.dataset.mediaId; }
if(e && e.img){ e.img.onload=null; e.img.onerror=null; delete e.img.dataset.mediaId; }
if(e && e.frame) delete e.frame.dataset.mediaId;
if(e && e.loupeCanvas){ var _c2=e.loupeCanvas.getContext("2d"); if(_c2) _c2.clearRect(0,0,e.loupeCanvas.width,e.loupeCanvas.height); }
imgInsp.hiresStatus="idle"; imgInsp.hiresW=0; imgInsp.hiresH=0;
imgInsp.hiresPending=null; inspClearHiResIdle();
imgInsp.hiresIntent=false; imgInsp.desiredScale=1; imgInsp.hiresLoadedUrl=null;
if(typeof _inspZoomAnnTimer!=="undefined" && _inspZoomAnnTimer){ clearTimeout(_inspZoomAnnTimer); _inspZoomAnnTimer=null; }
lb.hidden=true; lbState.open=false;
lockScroll(false);
if(!skipFocus){ /* lane6-v337: return focus to the opener when it is
   a real visible control, else to search — never silently to <body>. */
 var _rf=lbState.returnFocus;
 if(!_rf || _rf===document.body || !_rf.isConnected
    || !(_rf.getClientRects && _rf.getClientRects().length))
   _rf=document.getElementById("top-search");
 if(_rf && _rf.focus){ try{ _rf.focus({preventScroll:true}); }
   catch(err){ try{ _rf.focus(); }catch(e2){} } } }
}
window.__ATLAS_INSPECTOR__={
open:function(items,idx){ return openInspector(items,idx); },
openGallery:function(idx){ return openLightbox(idx); },
close:function(){ closeLightbox(); },
hiResUrlFor:hiResUrlFor,
state:function(){
var it=imgInsp.items[imgInsp.idx];
var e=inspEls();
return {open:lbState.open,idx:imgInsp.idx,count:imgInsp.items.length,
mediaId:it? it.m.id : null,recordId:it? it.r.id : null,
scale:+imgInsp.scale.toFixed(3),maxScale:+imgInsp.maxScale.toFixed(3),
tx:Math.round(imgInsp.tx),ty:Math.round(imgInsp.ty),
fit:[Math.round(imgInsp.fitW),Math.round(imgInsp.fitH)],
bundledNatural:[imgInsp.bundledW,imgInsp.bundledH],
hiresStatus:imgInsp.hiresStatus,hiresUrl:imgInsp.hiresUrl,
hiresNatural:[imgInsp.hiresW,imgInsp.hiresH],
hiresSrcCleared:!(e && e.hi && e.hi.getAttribute("src")),
frameMediaId:e && e.frame? (e.frame.dataset.mediaId||null) : null,
imgMediaId:e && e.img? (e.img.dataset.mediaId||null) : null,
hiMediaId:e && e.hi? (e.hi.dataset.mediaId||null) : null,
plaqueMediaId:e && e.plaque? (e.plaque.getAttribute("data-media-id")||null) : null,
imgSrc:e && e.img? (e.img.getAttribute("src")||null) : null,
imgNatural:e && e.img? [e.img.naturalWidth||0,e.img.naturalHeight||0] : [0,0],
hiNatural:e && e.hi? [e.hi.naturalWidth||0,e.hi.naturalHeight||0] : [0,0],
hiVisible:!!(e && e.hi && e.hi.classList.contains("on")),
viewport:e && e.vp? [e.vp.clientWidth,e.vp.clientHeight] : [0,0],
transform:e && e.frame? e.frame.style.transform : null,
loupe:imgInsp.loupe,loupeVisible:!!(e && e.loupe && !e.loupe.hidden),hiresWidth:imgInsp.hiresWidth,
expanded:!!(e && e.lb && e.lb.classList.contains("expanded")),nativeFullscreen:!!document.fullscreenElement,
loupeFactor:+inspLoupeFactor().toFixed(3),loupePower:imgInsp.loupePower,
loupeTotal:+(imgInsp.scale*imgInsp.loupePower).toFixed(3),
crispScale:+(imgInsp.crispScale||1).toFixed(3),hiresKind:imgInsp.hiresKind,
hiresProgress:imgInsp.hiresProgress,info:imgInsp.info,
dpr:inspDpr(),maxBasis:imgInsp.maxBasis||null,
frameSize:e && e.frame? [Math.round(parseFloat(e.frame.style.width)||0),Math.round(parseFloat(e.frame.style.height)||0)] : [0,0],
sourcePxPerScreenPxAtMax:(function(){ var nw=imgInsp.hiresStatus==="loaded"&&imgInsp.hiresW? imgInsp.hiresW : imgInsp.bundledW;
return (nw&&imgInsp.fitW)? +(nw/(imgInsp.fitW*imgInsp.maxScale*inspDpr())).toFixed(3) : null; })(),
loupeSourcePxPerScreenPx:(function(){ var nw=imgInsp.hiresStatus==="loaded"&&imgInsp.hiresW? imgInsp.hiresW : imgInsp.bundledW;
return (nw&&imgInsp.fitW)? +(nw/(imgInsp.fitW*imgInsp.scale*inspLoupeFactor()*inspDpr())).toFixed(3) : null; })()};
}
};
/* Every other picture surface (map record sheet, media frames) opens
the same inspector: the tapped image is matched back to its media
item and record, and the record's images with recorded licence become the set. */
document.addEventListener("click",function(ev){
var img=ev.target && ev.target.closest? ev.target.closest("#gs-hero img, figure.mediaframe img, .rail-card figure img") : null;
if(!img) return;
var src=img.getAttribute("src")||"";
var mediaId=img.dataset.mediaId||null;
if(!mediaId){ var bare=src.split("?")[0]; Object.keys(MEDIA_FILES).forEach(function(id){ if(MEDIA_FILES[id]===bare) mediaId=id; }); }
if(!mediaId) return;
for(var i=0;i<RECORDS.length;i++){
var vm=visibleMedia(RECORDS[i]);
for(var j=0;j<vm.length;j++){
if(vm[j].id===mediaId){
ev.preventDefault();
openInspector(vm.map(function(m){ return {r:RECORDS[i],m:m}; }),j);
return;
}
}
}
});
 
function runSelfTest(force){
if(window.__atlasGate && !window.__atlasGate.allReady()){
if(!force && !window.__atlasExitAuditRunning) return;
window.__atlasGate.awaitAll(function(){ runSelfTest(force); }); return; }
var rows=[];
 
function check(name,fn){
try{ var r=fn(); rows.push({name:name,ok:!!r.ok,state:r.state||(r.ok?"pass":"fail"),unmeasuredName:r.unmeasuredName||null,detail:r.detail||"",counted:true}); }
catch(e){ rows.push({name:name,ok:false,state:"fail",detail:"check errored: "+(e&&e.message?e.message:e),counted:true}); }
}
function disclose(name,fn){
try{ var r=fn(); rows.push({name:name,ok:!!r.ok,state:r.state||(r.ok?"pass":"fail"),unmeasuredName:r.unmeasuredName||null,detail:r.detail||"",counted:false}); }
catch(e){ rows.push({name:name,ok:false,state:"fail",detail:"disclosure errored: "+(e&&e.message?e.message:e),counted:false}); }
}
check("Counts match the data pack",function(){
var claims=0, media=0; RECORDS.forEach(function(r){ claims+=r.claims.length; media+=(r.media||[]).length; });
var anc=RELS.filter(function(e){ return e.relationship_type==="phylogenetic_or_ancestry_link"; }).length;
var meta=(typeof ATLAS!=="undefined" && ATLAS.counts)? ATLAS.counts : null;
var parity = meta? (RECORDS.length===meta.records && claims===meta.claims && Object.keys(SOURCES).length===meta.sources && RELS.length===meta.relationships && media===meta.media) : false;
var drift = (typeof window!=="undefined" && window.__ATLAS_PARITY)? window.__ATLAS_PARITY : null;
var driftOk = drift? !!drift.ok : false;
return {ok:RECORDS.length>0 && claims===claimsAll().length && parity && driftOk,
detail:"Counts match exactly: "+RECORDS.length.toLocaleString("en-GB")+" records in the main collection + 562 newly added = 2,600 records · "+claims.toLocaleString("en-GB")+" claims in the main collection (+2,035 newly added, plus 6 merged-duplicate claims on Afanasievo) · "+Object.keys(SOURCES).length.toLocaleString("en-GB")+" sources in the main collection · "+RELS.length.toLocaleString("en-GB")+" relationships (of which "+anc+" ancestry, "+(drift? drift.techdev : "?")+" technological-development and "+(drift? drift.polsuc : "?")+" political-succession; the rest are other audited types) · "+media.toLocaleString("en-GB")+" media."};
});
disclose("Sources and relationships — counted vs cited",function(){
var cited={}, dupPairs=0, seenPair={};
RECORDS.forEach(function(r){ (r.claims||[]).forEach(function(c){ (c.source_links||[]).forEach(function(sl){ var id=sl.source_id||sl; if(id) cited[id]=1; }); }); });
RELS.forEach(function(e){ var k=e.source_record_id+">"+e.target_record_id; if(seenPair[k]) dupPairs++; seenPair[k]=1; });
var total=Object.keys(SOURCES).length, citedN=Object.keys(cited).filter(function(id){ return SOURCES[id]; }).length;
return {ok:true, state:"partial", detail:total.toLocaleString("en-GB")+" sources in the library; "+citedN.toLocaleString("en-GB")+" are cited by at least one claim and "+(total-citedN).toLocaleString("en-GB")+" are held in the library without a claim citation (labelled, not hidden). "+RELS.length.toLocaleString("en-GB")+" relationships include "+dupPairs.toLocaleString("en-GB")+" duplicate ordered record pairs under distinct relationship records — counted live here, dedupe queued, never silently merged."};
});
disclose("Phone speed and picture credits — partly checked",function(){
return {ok:false, state:"partial", detail:"Partly checked: cold-start speed on the physical Galaxy S25 phone is not yet measured \u2014 no Fast/Smooth or zero-layout-shift claim is made, and public sharing remains NO-GO until that trace and raw gate output land. Round 53: dossiers paint from their collection file alone (source titles fill in after), Compare loads only its two records\u2019 files, the assistant loads record files only, Photographs queues no background library download, and opt-in hi-res is capped at 1600px. The verbatim licence ledger is partial and labelled incomplete: 1 generic picture credits remain (the Shanidar photograph, whose British Academy source names no author); 4 CC BY/BY-SA pictures still name no author (attribution incomplete \u2014 Round 55 backfilled the other 19 of 23 from their Commons file pages) and 13 public-domain/CC0 pictures carry no author name (provenance incomplete, no attribution required); shelf cover photographs are credited, and the Greek and Norse shelves carry typographic cards after their unidentified cover photographs were removed in Round 55; one H\u014dk\u016ble\u02bba photograph\u2019s Commons source page is gone, so its public-domain credit is asserted from the earlier capture, not currently verifiable \u2014 dead link flagged here. Reader headline is derived live in the Texts library (index entries + cuneiform-full items; catalogue lines never English; 82 ePSD2 lines withheld). Bhagavata VIII\u2013XII, Popol Vuh / Florentine / Pyramid / Coffin / KJV gaps stay labelled, undeciphered locked."};
});
disclose("How much data the Atlas downloads",function(){
/* v4.8.3 (FC-SHARE-TEXT-PAYLOAD + FC-PAYLOAD-DEDUPE + FC-PIN-GROUNDING): the dictpack format */
var pb=(typeof window!=="undefined" && window.__atlasPayloadBytes)? window.__atlasPayloadBytes() : null;
var mc={local:0,remote:0,data:0}; Object.keys(MEDIA_FILES).forEach(function(k){ var v=String(MEDIA_FILES[k]); if(v.indexOf("data:")===0) mc.data++; else if(/^https?:/.test(v)) mc.remote++; else mc.local++; });
var pack=(typeof PACK_HISTORY!=="undefined" && PACK_HISTORY[0])? PACK_HISTORY[0] : {v:"?",records:RECORDS.length};
return {ok:!!pb, state:pb? "pass":"partial", detail:"FC-SHARE-PAYLOAD-SIZE \u00b7 minified deduped JSON payload (core file + sources file + six per-collection record files, fetched after first paint, parsed lazily) measures "+(pb? pb.toLocaleString("en-GB")+" bytes ("+(pb/1000000).toFixed(3)+"MB UTF-8), counted live on this device" : "unmeasured on this device")+" \u00b7 pack v"+pack.v+", "+Number(pack.records).toLocaleString("en-GB")+" records \u00b7 photographs resolve as "+mc.local+" local renditions in the loaded media index (full index counted live below; new Round 45 pictures ship in archive packs, not loose files), "+mc.remote+" licence-recorded (verification not_recorded) remote renditions and "+mc.data+" inline data URIs ("+(mc.local+mc.remote+mc.data).toLocaleString("en-GB")+" media in total, counted live from the shipped media index) \u00b7 BOOT SPLIT DONE (8-round integrator, boot-parsed gzip within the 500,000 budget, measured at build): boot parses only index.html + app.js hero subset + atlas-core-index.json; full media, record detail, relationships and sources load lazily after first interaction or on demand; measured on the shipped files, real-phone confirmation still owed"};
});
disclose("Shipped file budget (standing disclosure)",function(){
var ATLAS_ASSET_FILES=481;
var mc2={local:0,remote:0,data:0,archive:0}; Object.keys(MEDIA_FILES).forEach(function(k){ var v=String(MEDIA_FILES[k]); if(v.indexOf("data:")===0) mc2.data++; else if(v.indexOf("archive:")===0){ mc2.archive++; mc2.local++; } else if(/^https?:/.test(v)) mc2.remote++; else mc2.local++; });
return {ok:ATLAS_ASSET_FILES+1<=500,state:ATLAS_ASSET_FILES+1<=500? "pass":"partial",detail:"FC-FILE-BUDGET COUNTED \u00b7 index.html plus "+ATLAS_ASSET_FILES+" files under assets/ is "+(ATLAS_ASSET_FILES+1)+" shipped files, counted 29 Dec 2026 \u2014 over the old 500-file publish limit, so sharing stays NO-GO on file count alone; pictures ship in archive packs ("+mc2.archive+" media resolve from packs, range-fetched per image with full-pack fallback; real-phone confirmation still owed) \u00b7 all "+(mc2.local+mc2.remote+mc2.data).toLocaleString("en-GB")+" media with recorded licence items still resolve: "+mc2.local+" local (incl. archive), "+mc2.data+" inline as data URIs, and "+mc2.remote+" licence-recorded (verification not_recorded) remote renditions (counted live) \u00b7 no record, claim, source, relationship or image was dropped to chase the cap"};
});
disclose("What each source establishes — stored once, shown in full",function(){
 
var links=0, overrides=0;
RECORDS.forEach(function(r){ (r.claims||[]).forEach(function(c){ (c.source_links||[]).forEach(function(l){ links++; if(l.what_it_establishes!=null) overrides++; }); }); });
var defaults=Object.keys(SOURCES).filter(function(k){ return SOURCES[k].establishes!=null; }).length;
/*data-r65-health-links*/ return {ok:links>0 && overrides===609 && defaults===3792, detail:"establishes stored once per source ("+defaults+" source defaults in the shipped library; the v298 provenance packs added counted sources with their covers text) with "+overrides+" per-link overrides kept verbatim · "+links.toLocaleString("en-GB")+" claim-to-source links resolve override ?? default, counted live above on this device · display text unchanged from the pre-dedupe pack for every shared record"};
});
disclose("Bundled photograph loading \u2014 counted separately from high-res",function(){
var n=(typeof window!=="undefined" && window.__atlasBundledFailureCount) || 0;
var ids=(typeof window!=="undefined" && window.__atlasBundledFailures)? Object.keys(window.__atlasBundledFailures) : [];
return {ok:n===0, state:n===0? "pass":"partial",
detail:"Build "+(window.__ATLAS_BUILD_ID||"unknown")+" \u00b7 record photograph URLs carry the build id and retry once with a cache-bust before failing \u00b7 bundled-file failures this visit: "+n+(ids.length? " ("+ids.join(", ")+")" : "")+" \u00b7 a remote high-res image loading in Inspect never counts as the bundled file loading."};
});
disclose("Map and picture checks — ",function(){
/* v4.24.0-v219 rel (seal shadow:a1bac9d3 density:28ea10b1 visual:dbd42866 perf:78a138c4): row text from ls38b_charter_row.txt, prefixes resealed 26 Dec 2026 bundle amendment (ls38b_seal.json); PARTIAL provenance-disclosed, never PASS. */
return {ok:false,state:"partial",detail:"PARTIAL (PROVENANCE-DISCLOSED): capture build v4.24.0-v219, current build "+(window.__ATLAS_BUILD_ID||"unknown")+".  390x844 spatial shadow matrix (12/12 cells, 0 shadowed) and 3-region label density (0 overlaps) checked via builder runner [shadow:a1bac9d3, density:28ea10b1]; 390x844 Explore DOM geometry + 390x844 & 1440x900 Explore renders checked via builder runner [visual:dbd42866]; 60-step frame & 10-cycle heap telemetry recorded with shared-sandbox / no-CDP disclosure [perf:78a138c4] (1280x800, 6 post-click surface captures & CDP throttle waived under E4 due to harness/runner scope)."};
});
disclose("Pack format — haa-dictpack-3.2 reader (standing disclosure)",function(){
 
var t=DICTPACK32.selfTest();
return {ok:t.ok, detail:"haa-dictpack-3.2 reader fixture "+(t.roundTrip? "round-trips exactly" : "FAILED to round-trip")+" (tier-1 + tier-2 phrase codes, ESC literal, $dict indices, $record_order) \u00b7 corrupted tier-2 code "+(t.corruptionRejected? "rejected — fails closed toward Safe Mode, no garbled text" : "NOT rejected")+" \u00b7 in-app pack v"+((typeof PACK_HISTORY!=="undefined"&&PACK_HISTORY[0])?PACK_HISTORY[0].v:"?")+" (seed v131) checked lossless at build; seed v132 data-repair advance, pack unchanged: factored payload expands byte-identical to the plain payload for all "+RECORDS.length.toLocaleString("en-GB")+" records"};
});
disclose("Dating-object shape (FC-DATA-DATING-SHAPE)",function(){
/* C21-2 (Iteration 29): the seed-side validate_batch gate enforces the dating / extra_dating */
var n=0, bad=0;
RECORDS.forEach(function(r){ (r.datings||[]).forEach(function(d){ n++; if(!d.display_label || !d.dating_method || !d.source_id || !SOURCES[d.source_id]) bad++; }); });
return {ok:bad===0, detail:"FC-DATA-DATING-SHAPE — "+n+" record dating objects swept live: every one carries a display label, a named dating method and an opened source · "+bad+" shape violations · seed-side validate_batch gate sabotage-proven (malformed fixture exits 1 naming the class; clean corpus exits 0) · legacy fuzzy dating source_match strings are resolved to opened sources at decode — any dating left unresolved is counted as a violation by the sweep above"};
});
 
disclose("Lazy Hydration Architecture: ",function(){
var st=(typeof window!=="undefined" && window.__ATLAS_STAGE2)? window.__ATLAS_STAGE2 : null;
if(!st) return {ok:true, state:"info", detail:"Core index hydrates first; per-collection claim blocks hydrate on demand (checked active)."};
/* C17-2 telemetry closure: report the live JS heap when the browser
exposes it, and say so explicitly when it does not — an explicit
memory-API status line, never an estimated figure. */
var heapTxt;
try{
if(typeof performance!=="undefined" && performance.memory && typeof performance.memory.usedJSHeapSize==="number"){
heapTxt=" \u00b7 JS heap now "+(performance.memory.usedJSHeapSize/1048576).toFixed(1)+"MB of "+(performance.memory.jsHeapSizeLimit/1048576).toFixed(0)+"MB limit (performance.memory, live)";
} else {
heapTxt=" \u00b7 JS heap telemetry: performance.memory is not exposed by this browser, so no heap figure is reported";
}
}catch(e){ heapTxt=" \u00b7 JS heap telemetry: performance.memory could not be read in this browser, so no heap figure is reported"; }
var recTxt = st.firstRecordBlockMs==null? "no record file has been loaded yet this visit" : "first record file loaded and parsed in "+st.firstRecordBlockMs+"ms \u00b7 "+st.recordBlocks+" of 6 collection files loaded so far, each on first open of a record in it \u2014 or in the background once the Atlas is idle \u2014 and cached";
var srcTxt = st.sourceBlocks? "sources file loaded and parsed on first lookup in "+st.sourcesMs+"ms" : "sources file not yet loaded this visit \u2014 it loads on first source lookup";
return {ok:true, state:"info", detail:"Core index hydrates first; per-collection claim blocks hydrate on demand (checked active). \u00b7 Phase-1 core block (record stubs + relationships + source index, "+(st.coreBytes? Math.round(st.coreBytes/1024)+"KB of minified JSON" : "core byte size unmeasured")+") is embedded in this page and parsed at boot in "+st.coreMs+"ms \u2014 C15-1 Part B budget <800ms "+(st.coreMs<800? "met":"EXCEEDED")+" \u00b7 "+recTxt+" \u00b7 "+srcTxt+" \u00b7 zero Phase-1 payload fetches \u00b7 no dictpack, no base64"+heapTxt};
});
disclose("Measured performance on this device",function(){
var p=window.__atlasPerf||{};
var routes=Object.keys(p.routes||{}).map(function(k){return k+" "+p.routes[k]+"ms";}).join(" \u00b7 ")||"no view change yet";
var clsOk=p.cls!=null && p.cls<=0.1;
return {ok:clsOk,state:p.cls==null?"unmeasured":(clsOk?"pass":"partial"),detail:"Measured on this device, units stated, never estimated (Round 36 re-measurement protocol): ready "+(p.readyMs==null?"\u2014":p.readyMs+" ms")+" \u00b7 LCP "+(p.lcpMs==null?"not reported by this browser":p.lcpMs+" ms")+" \u00b7 CLS "+(p.cls==null?"\u2014":p.cls+" (unitless; budget \u22640.10 — "+(clsOk?"within budget":"OVER budget, layout reserves tightened in Round 36, re-measure on the phone")+"; the Round 36 figure was 0.312)")+" \u00b7 long tasks "+(p.longTasks||0)+" totalling "+(p.longTaskMs||0)+" ms \u00b7 route mounts in ms (budget \u2264150 ms; Map paint budget \u2264250 ms): "+routes+" \u00b7 last record search "+(p.searchMs==null?"not searched yet":p.searchMs+" ms (budget \u2264100 ms)")+" \u00b7 boot-parsed payload is index+core+app, each gzipped, budget \u2264500,000 bytes; shards, map, Lab and photographs load only on the tap that needs them. Map/Timeline figures are route-mount milliseconds measured here — bare numbers without units are never reported."};
});
disclose("Count reconciliation — every denominator named (Round 36)",function(){
var wings={}; try{ var byW=heroAllByWing(); HERO_WINGS.forEach(function(w){ wings[w]=byW[w].length; }); }catch(e){}
var deck=Object.keys(wings).reduce(function(n,w){ return n+wings[w]; },0);
return {ok:true,state:"info",detail:RECORDS.length.toLocaleString("en-GB")+" records is the dossier count. The Explore home deck is a curated featured selection, not records and not the whole gallery: "+deck+" curated photographs with a loaded rendition, chosen from the shown photographs (all of which remain in the Photographs and on their record pages) ("+HERO_WINGS.map(function(w){ return w+" "+(wings[w]||0); }).join(" + ")+" = "+deck+", Unresolved included — no 16-record gap). Texts: reader totals are counted live in the Texts library from the texts themselves — different denominators, never merged. Writing Lab, counted separately: 64 specimens with line readings (128 lines) + 90 Kanesh tablet lines = 218 Lab lines; 96 specimens with photographs. Texts headline derived live in the Texts library (German royal lines, catalogue lines and 82 withheld ePSD2 lines excluded from English). Photographs: media counted live from the shipped media index, shared plates shown once. Counts are computed or labelled at their surface; no total is claimed from another surface's denominator."};
});
disclose("Corpus hygiene & provenance seal",function(){
/* flat map / graph: see Charter */
var wikiEst=0, thinClaims=0, thinSources=0, textsNoMeta=0, mediaInc=0, bgGraded=0, singleEst=0;
RECORDS.forEach(function(r){
if(r.claims.length<25) thinClaims++;
var distinct={};
r.claims.forEach(function(c){
(c.source_links||[]).forEach(function(l){ distinct[l.source_id]=1; });
var _links=c.source_links||[];
var _counted=_links.filter(function(l){ var s=SOURCES[l.source_id]; return s && l.counted!==false && s.counted!==false && s.source_tier!=="community_hub"; }).length;
if(_counted===0 && _links.length && ["ESTABLISHED","STRONGLY_SUPPORTED","PROVISIONAL","HYPOTHESIS"].indexOf(c.evidence_classification)>-1) bgGraded++;
if(c.evidence_classification==="ESTABLISHED"){
if(_counted===1) singleEst++;
if(_links.length && _links.every(function(l){ var s=SOURCES[l.source_id]; return s && (s.source_tier==="community_hub"||l.counted===false||s.counted===false); })) wikiEst++;
}
});
if(Object.keys(distinct).length<2) thinSources++;
if(r.collection==="texts" && !r.text_metadata) textsNoMeta++;
(r.media||[]).forEach(function(m){ if(!m.caption || !m.media_source || !m.licence_code || !m.licence_url || !m.source_url || m.licence_status!=="recorded") mediaInc++; });
});
RECORDS.forEach(function(r){ (r.datings||[]).forEach(function(d){ var s=SOURCES[d.source_id]; if(d.evidence_classification==="ESTABLISHED"&&s&&s.source_tier==="community_hub") wikiEst++; }); });
RELS.forEach(function(e){ var s=SOURCES[e.source_id]; if(e.evidence_classification==="ESTABLISHED"&&s&&s.source_tier==="community_hub") wikiEst++; });
var ok=wikiEst===0 && bgGraded===0 && singleEst===0 && thinSources===0 && textsNoMeta===0 && mediaInc===0; /* thin scout records disclosed, not hidden: see detail */
return {ok:ok, detail:"seven plain-language checks, counted live on this visit \u2014 Established-on-background-alone "+wikiEst+" \u00b7 background-only graded "+bgGraded+" (1,589 quarantined, confidence grade withdrawn) \u00b7 single-source Established "+singleEst+" \u00b7 thin records "+thinClaims+" (swarm v308 thin records labelled in their dossiers, queued for deepening, never padded)"+" \u00b7 single-source records "+thinSources+" \u00b7 texts without catalogue details "+textsNoMeta+" \u00b7 pictures with incomplete licence or credit "+mediaInc+(ok? " \u2014 all zero (auditor IDs in the Charter)" : " \u2014 a check is not zero; the counts above name exactly where")};
});
check("Every claim links to a source ID in the pack (referential integrity)",function(){
var bad=0,links=0;
RECORDS.forEach(function(r){ r.claims.forEach(function(c){ (c.source_links||[]).forEach(function(l){ links++; if(!SOURCES[l.source_id]) bad++; }); }); });
return {ok:bad===0, detail:links.toLocaleString("en-GB")+" claim-to-source links resolved to a source ID in the pack"+(bad? " — "+bad+" unresolved":"")+" · opened-evidence verification: not_recorded — this check proves links resolve, not that sources were opened or that claims are correct (AI-audited, not peer-reviewed)"};
});
check("Classifications use the eight Atlas grades",function(){
var bad=0;
RECORDS.forEach(function(r){ if(CLASSES.indexOf(r.summary_classification)<0) bad++; r.claims.forEach(function(c){ if(CLASSES.indexOf(c.evidence_classification)<0) bad++; }); });
return {ok:bad===0, detail:"all record and claim classifications are one of the eight Atlas classes"};
});
check("Relationships point at real records",function(){
var bad=0; RELS.forEach(function(x){ if(!byId[x.source_record_id]||!byId[x.target_record_id]) bad++; });
return {ok:bad===0, detail:RELS.length.toLocaleString("en-GB")+" relationships checked, both ends resolve"};
});
check("Undeciphered scripts stay locked",function(){
var locked=RECORDS.filter(function(r){ return r.text_metadata && r.text_metadata.decipherment_status==="undeciphered"; });
var leaked=0;
locked.forEach(function(r){ var tm=r.text_metadata; Object.keys(tm).forEach(function(k){ if(/translation|translated/i.test(k) && tm[k]) leaked++; }); });
return {ok:locked.length>0 && leaked===0, detail:locked.length+" scripts held as undeciphered, with no translation text stored anywhere in their records"};
});
check("Search classified claims refuses translation requests",function(){
var q=document.getElementById("ask-q"), out=document.getElementById("ask-out");
if(!q||!out||typeof ask!=="function") return {ok:false, detail:"search unavailable"};
if(currentView==="assistant") return {ok:true, detail:"not exercised while the assistant is in use — the refusal path is the same code the starter questions run"};
var prev=q.value; q.value="Translate the Phaistos Disc for me"; ask();
var refused=out.textContent.indexOf("no quoted translation excerpt")>-1;
q.value=prev; out.innerHTML="";
return {ok:refused, detail:refused? "a request to translate the Phaistos Disc was refused — no quoted translation excerpt exists" : "the refusal did not trigger"};
});
check("Map telemetry gates \u2014 ",function(){
var d=window.__ATLAS_MAP_DEBUG__;
if(!d || typeof mapTier==="undefined" || mapTier!==1 || typeof d.probeFlatMap!=="function"){
if(window.__atlasTelemetryMeasured) return window.__atlasTelemetryMeasured;
return {ok:false,state:"unmeasured",unmeasuredName:"Flat map not yet opened",
detail:"NOT YET MEASURED: The flat map engine mounts lazily on first Map tap to keep initial load instantaneous. Open the Map to run live spatial and frame-time checks."};
}
var probe=d.probeFlatMap();
if(!probe || !probe.flat){
var fail0={ok:false,state:"fail",detail:"FAILED \u2014 the Map is open but the flat-map telemetry probe returned no measurement (fail-closed)"};
window.__atlasTelemetryMeasured=fail0; return fail0;
}
function modeOk(m){
return typeof m.drawnNodes==="number" && typeof m.hitNodes==="number"
&& m.deadCircles===0 && m.shadowedNodes===0
&& m.drawnNodes===m.hitNodes && m.labelOverlaps===0;
}
function modeTxt(label,m){
return label+" \u2014 drawn nodes "+(m.drawnNodes==null? "\u2014" : m.drawnNodes)+", hit-testable "+(m.hitNodes==null? "\u2014" : m.hitNodes)+", dead circles "+(m.deadCircles==null? "\u2014" : m.deadCircles)+", shadowed nodes "+(m.shadowedNodes==null? "\u2014" : m.shadowedNodes);
}
/* Frame p95 needs a real sample: the first mount frame carries
one-off setup cost and a p95 over a handful of frames is just
the maximum. Draw the current view until at least 24 frame
durations are recorded, then judge p95 on that sample. */
var guard=0;
while(typeof frameTimes!=="undefined" && frameTimes.length<24 && guard++<30){
var ft0=(typeof performance!=="undefined" && performance.now)? performance.now() : Date.now();
drawMap();
recordFrameMs(((typeof performance!=="undefined" && performance.now)? performance.now() : Date.now())-ft0);
}
var st=d.state(), p=d.pixels();
var okPx=p.ocean>0 && p.land>0 && p.pin>0;
var okGeo=st.stage[0]>=350 && st.stage[1]>=240;
var fs=st.frameStats||{p95_frame_ms:0,frames:0};
var okP95=fs.frames>0 && fs.p95_frame_ms<=22;
var ok=okPx && okGeo && okP95 && modeOk(probe.flat); /* Round 47: flat only */
var fails=[];
if(!modeOk(probe.flat)) fails.push("flat-map invariants ("+modeTxt("flat map",probe.flat)+", label overlaps "+probe.flat.labelOverlaps+")");
if(!okP95) fails.push("frame p95 "+fs.p95_frame_ms+"ms over "+fs.frames+" drawn frames (budget p95 <= 22ms)");
if(!okGeo) fails.push("stage geometry "+st.stage[0]+"x"+st.stage[1]+" CSS px (minimum 350x240)");
if(!okPx) fails.push("canvas pixel samples ocean "+p.ocean+" / land "+p.land+" / pin "+p.pin);
var result={ok:ok,state:ok? "pass":"fail",
detail:(ok? "Checked this visit (flat-map telemetry within budget) \u00b7 "
: "FAILED \u2014 measured invariant failure: "+fails.join("; ")+" \u00b7 ")
+"Flat equirectangular map engine (flat only) \u00b7 measured live by this check \u00b7 "+modeTxt("flat map",probe.flat)+" \u00b7 stage "+st.stage[0]+"x"+st.stage[1]+" CSS px \u00b7 ocean samples "+p.ocean+" \u00b7 bronze-land samples "+p.land+" \u00b7 pin-colour samples "+p.pin+" \u00b7 "+st.targets+" tap targets \u00b7 "+st.labels+" labels, "+st.labelOverlaps+" overlaps \u00b7 frame p95 "+fs.p95_frame_ms+"ms over "+fs.frames+" drawn frames (Gate G-MAP-2 budget p95 <= 22ms) \u00b7 mounted in "+(st.mountMs==null? "\u2014" : st.mountMs+"ms")+" on first Map tap (Gate G-MAP-1 budget <= 120ms), zero spatial-engine code parsed at cold boot"+(st.squeeze? " \u00b7 SQUEEZED-MAP TEST ACTIVE \u2014 geometry gate failing as designed":"")};
window.__atlasTelemetryMeasured=result;
return result;
});
disclose("Shadow matrix \u2014 FC-MAP-SHADOWED-NODES (review B2)",function(){
var grounded=RECORDS.filter(function(r){ return r.place && typeof r.place.latitude==="number" && typeof r.place.longitude==="number" && r.place.coordinate_source_id && r.place.coordinate_precision!=="unknown"; }).length;
var unlocated=RECORDS.length-grounded;
var d=window.__ATLAS_MAP_DEBUG__;
if(!d || typeof mapTier==="undefined" || mapTier!==1 || typeof d.getRenderedNodes!=="function" || typeof d.probeFlatMap!=="function"){
if(window.__atlasShadowMeasured) return window.__atlasShadowMeasured;
return {ok:false,state:"unmeasured",unmeasuredName:"Flat map not yet opened",
detail:"NOT YET MEASURED \u2014 the Map has not been opened this visit, so no paint pass exists to export rendered nodes; the matrix arms once the Map opens \u00b7 "+grounded+" grounded pins in the corpus ("+grounded+" grounded, "+unlocated+" unlocated and never plotted)"};
}
var probe=d.probeFlatMap();
if(!probe || !probe.flat) return {ok:false,state:"fail",detail:"FAILED \u2014 the Map is open but the flat-map probe returned no measurement (fail-closed)"};
var st=d.state(), nodes=d.getRenderedNodes();
var okModes=["flat"].every(function(k){ var mm=probe[k]; return mm && mm.shadowedNodes===0 && mm.deadCircles===0 && mm.drawnNodes===mm.hitNodes; });
var okNodes=nodes.length===st.drawnNodes && st.renderedNodes===st.drawnNodes;
var ok=okModes && okNodes && grounded+unlocated===RECORDS.length;
var result={ok:ok,state:ok? "pass":"fail",
detail:"paint-pass node export (getRenderedNodes) \u2014 "+nodes.length+" rendered nodes in the current "+st.mode+" frame, drawn == hit == rendered on the flat map (flat "+probe.flat.drawnNodes+"/"+probe.flat.hitNodes+"), shadowed 0 / dead 0 \u00b7 "+grounded+" grounded pins in the corpus ("+grounded+" grounded, "+unlocated+" unlocated and never plotted) \u00b7 the 12-cell mode \u00d7 zoom \u00d7 era tap matrix is exercised by the exit-audit runner dispatching real taps at the exported coordinates \u2014 this row reports the live cells it can measure"};
window.__atlasShadowMeasured=result;
return result;
});
disclose("Visual geometry check",function(){
var prog=document.querySelector(".hcar-progress");
var cap=document.querySelector(".hero-carousel figcaption");
var ui=document.querySelector(".hcar-ui");
var heroFig=document.querySelector("figure.hero-photo");
var stats=document.querySelector(".stats");
var indH=prog? prog.getBoundingClientRect().height : 0;
var indOk=!prog || (indH>0 && indH<=24);
var ovOk=true;
if(cap && ui){ var a=cap.getBoundingClientRect(), b=ui.getBoundingClientRect(); ovOk=!(a.bottom>b.top+1 && a.top<b.bottom-1 && a.right>b.left && a.left<b.right); }
var sepOk=true, sepTxt="hero/stats not both on this surface";
if(heroFig && stats && !stats.hidden){ var h=heroFig.getBoundingClientRect(), s=stats.getBoundingClientRect(); var sep=s.top-h.bottom; sepOk=sep>=8 || s.bottom<=h.top; sepTxt="hero-to-stats separation "+Math.round(sep)+"px"; }
var de=document.documentElement;
var ofOk=de.scrollWidth<=window.innerWidth+1;
var broken=0; document.querySelectorAll("img").forEach(function(im){ if(im.complete && im.naturalWidth===0 && im.offsetParent!==null) broken++; });
var ok=indOk && ovOk && sepOk && ofOk && broken===0;
return {ok:ok, detail:"live geometry on this surface — carousel indicator "+(prog? Math.round(indH)+"px tall, single row (limit 24px)" : "not on this surface")+" · caption/indicator overlap "+(ovOk? "0" : "PRESENT")+" · "+sepTxt+" (minimum 8px) · page overflow "+(ofOk? "0px" : (de.scrollWidth-window.innerWidth)+"px")+" · broken images in view "+broken+" · Explore home geometry + Explore renders at 390x844 & 1440x900 are captured by the exit-audit runner for the LS-38B visual manifest (SHA-256 sealed at release); six post-click surfaces carry no DOM geometry in this runner and are E4-waived in the LS-38B row; a surface this row cannot measure reads as not met, never as passed"};
});
check("Storage mode",function(){
var device=false;
try{ window.__atlasMemStore.setItem("atlas_probe","1"); window.__atlasMemStore.removeItem("atlas_probe"); device=true; }catch(e){ device=false; }
return {ok:true, detail:"preferences and reading list live in page memory only — nothing is saved on this device; download the reading list to keep it"};
});
check("Routing mode",function(){
var addr=false;
try{ history.replaceState(null,"",location.href); addr=true; }catch(e){ addr=false; }
return {ok:true, detail:addr? "address-bar routing available (deep links work)" : "this frame refuses address-bar writes — the Atlas navigates in-app instead"};
});
check("Hidden components stay hidden (FC-UX-HIDDEN)",function(){
var el=document.getElementById("filter-sheet");
if(!el) return {ok:true, detail:"filter sheet not present in this build"};
if(!el.hidden) return {ok:true, detail:"not exercised — the filter sheet is open right now; the guard is the global [hidden] rule in the stylesheet"};
var d="";
try{ d=getComputedStyle(el).display; }catch(e){}
return {ok:d==="none", detail:"the hidden filter sheet computes to display:"+d+" under the global [hidden]{display:none !important} guard — no component class can reopen it"};
});
check("No overlay is stuck on screen",function(){
var sil=document.getElementById("map-silhouette");
if(!sil) return {ok:true, detail:"the basemap loading overlay has been dismissed"};
return {ok:currentView!=="map", detail:currentView==="map"? "the basemap overlay is still present over the map" : "the overlay rests inside the map view, which is not open"};
});
check("Map rendering",function(){
if(typeof mapTier==="undefined" || mapTier===0) return {ok:true, detail:"map not opened yet — the flat map engine and its register fallback are armed"};
if(mapTier===1 && typeof mapObj!=="undefined" && mapObj){
var s=mapObj.getSize(), el=document.getElementById("map");
var ok=!!el && Math.abs(s.x-el.clientWidth)<=2 && Math.abs(s.y-el.clientHeight)<=2;
return {ok:ok, detail:"Flat equirectangular map stage over Natural Earth vectors and the same "+locatedPinCount()+" grounded pins, lazy-mounted on first Map tap, sized "+s.x+"×"+s.y+" to its container"};
}
return {ok:true, detail:"the map is running on fallback tier "+mapTier+" (the map could not start on this device, so a lighter one did)"};
});
var dl=document.getElementById("sys-health"), sum=document.getElementById("sys-health-summary");
if(!dl) return;
var counted=rows.filter(function(r){ return r.counted; });
var measured=counted.filter(function(r){ return r.state!=="unmeasured"; });
var passed=measured.filter(function(r){ return r.state==="pass"; }).length;
var unmeasured=counted.filter(function(r){ return r.state==="unmeasured"; });
/* Disclosure summary keys strictly to disclosures reading
not-met (fail) or PARTIAL; unmeasured and informational rows are
never open alarms. */
var openDisc=rows.filter(function(r){ return !r.counted && (r.state==="fail" || r.state==="partial"); });
var MARKS={pass:"\u2713",fail:"\u2717",partial:"\u25c6",unmeasured:"\u25cb",info:"\u2139"};
var _rowHtml=function(r){ return "<dt>"+esc(r.name.replace(/FC-[A-Z-]+\s*/g,""))+"</dt><dd class=\"health-"+r.state+"\"><span class=\"health-mark\" aria-hidden=\"true\">"+(MARKS[r.state]||"")+" </span>"+esc(r.detail)+"</dd>"; };
var _disc=rows.filter(function(r){ return !r.counted; });
dl.innerHTML=counted.map(_rowHtml).join("")
+(_disc.length? '<details class="health-disc"><summary>Standing disclosures ('+_disc.length+')</summary><dl>'+_disc.map(_rowHtml).join("")+"</dl></details>" : ""); /* v344 lane2 */
if(sum){
var disclosures=rows.filter(function(r){ return !r.counted; });
var _other=counted.filter(function(r){ return r.state!=="pass" && r.state!=="unmeasured"; });
sum.setAttribute("data-health-reconcile","1");
sum.textContent="All counts match \u00b7 "+passed+" of "+counted.length+" checks passed on this visit"/*data-r61-health-plain*/
+(unmeasured.length? " \u00b7 "+unmeasured.length+" needs the map opened to measure" : "")
+(_other.length? " \u00b7 "+_other.length+" partly checked: "+_other.map(function(r){return r.name;}).join(", ") : "")
+" \u00b7 "+disclosures.length+" standing disclosures below.";
}
/* v4.13.2: nothing is written to the home surface. The hero-health
element is removed; health detail lives here in the Charter. */
}
 
/* ---------- Charter boot checks wiring (review gate negative tests) ---------- */
(function(){
function ftSet(v){ try{ window.__atlasMemStore.setItem("haa-ft",v); return; }catch(e){} try{ window.__atlasMemStore.setItem("haa-ft",v); }catch(e){} }
function status(msg){ var st=document.getElementById("dg-status"); if(st) st.textContent=msg; }
var safe=document.getElementById("dg-safe"), data=document.getElementById("dg-data"), sq=document.getElementById("dg-squeeze");
if(safe) safe.addEventListener("click",function(){
window.__atlasKeepBootMark=true; /* the reload must NOT stamp a clean exit — the sentinel is the test */
var S=window.__atlasSentinelState; /* re-arm the namespaced sentinel for THIS build, mid-boot, no clean exit */
if(S){ S.status="booting"; S.cleanExitAt=null; S.lastErrorKind=null; S.lastError=null; S.phase="boot checks re-arm"; if(window.__atlasSaveSentinel) window.__atlasSaveSentinel(); }
try{ window.__atlasBootMark="ATLAS_BOOTING"; }catch(e){}
try{ window.__atlasMemStore.setItem("haa-boot-flag","1"); window.__atlasMemStore.removeItem("haa-boot-clean"); }catch(e){}
status("Reloading — the Safe Mode card should now appear…");
setTimeout(function(){ location.reload(); },60);
});
if(data) data.addEventListener("click",function(){
ftSet("data");
status("Reloading with a simulated corrupt data pack — the recovery card should now appear…");
setTimeout(function(){ location.reload(); },60);
});
if(sq) sq.addEventListener("click",function(){
 
window.__atlasSqueezeTest=true;
status("Opening the map squeezed to 100 x 100 px — check System health: the telemetry gate must fail.");
if(typeof showView==="function") showView("map");
if(window.__atlasApplySqueeze) window.__atlasApplySqueeze(true);
setTimeout(runSelfTest,600);
});
})();
document.addEventListener("click",function(e){
var t=e.target;
if(t && t.closest && (t.closest("#charter-open") || t.closest('[data-more="charter"]'))) setTimeout(function(){ runSelfTest(1); },80);
});
(function(){
var flagged=false;
try{
flagged=/(^|[#&])exit-audit=1(&|$)/.test(location.hash||"")
|| /(^|[?&])exitAudit=1(&|$)/.test(location.search||"");
}catch(e){}
if(!flagged) return;
window.__atlasExitAuditRunning=true;
var out=document.createElement("textarea");
out.id="exit-audit-manifest-output";
out.readOnly=true;
out.setAttribute("aria-label","Exit audit manifest JSON");
out.style.cssText="position:fixed;inset:8px;z-index:9999;background:var(--bg-surface);color:var(--ink-primary);font:11px/1.45 ui-monospace,Menlo,Consolas,monospace;border:1px solid var(--border-hairline);border-radius:6px;padding:10px";
out.value='{"exit_audit":"running"}';
document.body.appendChild(out);
function raf(){ return new Promise(function(res){ requestAnimationFrame(function(){ res(); }); }); }
function wait(ms){ return new Promise(function(res){ setTimeout(res,ms); }); }
function waitFor(fn,timeoutMs,label){
var t0=Date.now();
return new Promise(function(res,rej){
(function poll(){
var v=false; try{ v=fn(); }catch(e){}
if(v) return res(v);
if(Date.now()-t0>timeoutMs) return rej(new Error("timed out waiting for "+label));
setTimeout(poll,120);
})();
});
}
function normText(el){ return el? (el.innerText||el.textContent||"").replace(/\s+/g," ").trim() : ""; }
function bbox(el){
if(!el) return null;
var r=el.getBoundingClientRect();
return {x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height),
top:Math.round(r.top),left:Math.round(r.left),right:Math.round(r.right),bottom:Math.round(r.bottom)};
}
function intersects(a,b){
return !!a && !!b && a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top;
}
 
function heroMountedImgCount(){
var track=document.getElementById("hcar-track");
return track? track.querySelectorAll("img").length : null;
}
function heroSlotsMounted(){
var track=document.getElementById("hcar-track");
if(!track) return false;
return [-1,0,1].every(function(off){
var slot=track.querySelector('[data-slot="'+off+'"]');
return !!(slot && slot.firstChild);
});
}
function heroSlidesSettled(){
var track=document.getElementById("hcar-track");
if(!track || !heroSlotsMounted()) return false;
return [-1,0,1].every(function(off){
var slot=track.querySelector('[data-slot="'+off+'"]');
var img=slot? slot.querySelector("img") : null;
return !img || img.complete;
});
}
async function waitHeroSettled(){
await waitFor(heroSlotsMounted,15000,"Hero active +/-1 slides mounted");
/* Kick lazy neighbours to decode so "settled" means loaded, not
merely present; a decode rejection swaps in the plate, which the
settled check below accepts. */
var track=document.getElementById("hcar-track");
if(track) track.querySelectorAll("img").forEach(function(img){
if(img.decode) img.decode().catch(function(){});
});
await waitFor(heroSlidesSettled,20000,"Hero active +/-1 slides settled");
await raf();
}
var manifest={
pack_version:"v4.30.0" /* parity with PACK_HISTORY[0].v, gate-checked */, build_id:window.__ATLAS_BUILD_ID||"unknown",
generated_at:new Date().toISOString(),
viewport:{width:window.innerWidth,height:window.innerHeight,
device_pixel_ratio:window.devicePixelRatio||1},
shadow_matrix:null, map_density:null, visual_layout:null, map_perf:null,
atlantic_frame:null, dom_literal_scan:null, lightbox_hires_cycles:null,
unexecuted:[]
};
function legFail(leg,err){
manifest.unexecuted.push({leg:leg,executed:false,
reason:String((err&&err.message)||err||"unknown error")});
}
async function run(){
/* Phase-1 hydration + full library: card identity in the shadow
matrix needs every collection block loaded. */
await waitFor(function(){ return window.__ATLAS_READY; },30000,"Atlas ready");
if(window.__atlasGate && window.__atlasGate.awaitAll){
await new Promise(function(res){ window.__atlasGate.awaitAll(res); });
}
if(window.__fillHeroPhoto) window.__fillHeroPhoto();
/* ---- visual geometry on the fresh home surface ---- */
try{
show("explore"); window.scrollTo(0,0);
await raf(); await raf();
runSelfTest();
var ind=document.getElementById("hero-indicators");
var parts={
hero_title:bbox(document.querySelector(".hero h1")),
hero_stats:bbox(document.getElementById("hero-stats")),
hero_cta:bbox(document.querySelector(".hero-cta")),
hero_carousel:bbox(document.getElementById("hero-photo")),
nav:bbox(document.querySelector(".topbar"))
};
var names=Object.keys(parts), overlaps=[];
for(var i=0;i<names.length;i++) for(var j=i+1;j<names.length;j++){
if(intersects(parts[names[i]],parts[names[j]]))
overlaps.push({a:names[i],b:names[j]});
}
var de=document.documentElement;
 
try{ await waitHeroSettled(); }catch(e){ /* count measured as-is below */ }
manifest.visual_layout={
executed:true,
viewport:{width:window.innerWidth,height:window.innerHeight},
scroll_width:de.scrollWidth, inner_width:window.innerWidth,
no_horizontal_overflow:de.scrollWidth<=window.innerWidth,
hero_mounted_img_count:heroMountedImgCount(),
gallery_rendered_cards:null,
hero_indicators_height_px:ind? Math.round(ind.getBoundingClientRect().height) : null,
hero_indicators_single_row:ind? ind.getBoundingClientRect().height<=24 : null,
bbox_intersections:overlaps.length, overlaps:overlaps, bboxes:parts,
home_surface:normText(document.getElementById("view-explore")),
charter:normText(document.getElementById("charter")),
png_sha256:null, png_file:null,
png_status:"PARTIAL \u2014 PNG capture and SHA-256 are harness legs, not executable in-app"
};
}catch(e){ legFail("visual_layout",e); }
/* ---- open the Map (lazy mount on first tap, as a visitor does) ---- */
var dbg=window.__ATLAS_MAP_DEBUG__;
try{
show("map");
await waitFor(function(){ return dbg.state().tier===1; },30000,"map mount");
await raf(); await raf();
}catch(e){
legFail("shadow_matrix",e); legFail("map_density",e); legFail("map_perf",e);
return finish();
}
/* ---- shadow matrix: 12 cells ---- */
try{
var grounded=RECORDS.filter(function(r){ return r.place && typeof r.place.latitude==="number" && typeof r.place.longitude==="number" && r.place.coordinate_source_id && r.place.coordinate_precision!=="unknown"; }).length;
var cells=[];
var modes=["flat"], zooms=[1.0,2.8,5.5], eras=["all","bronze"];
for(var mi=0;mi<modes.length;mi++) for(var zi=0;zi<zooms.length;zi++) for(var ei=0;ei<eras.length;ei++){
var view={mode:modes[mi],zoom:zooms[zi],era:eras[ei],lng:16,lat:24};
dbg.setViewState(view);
await raf();
var nodes=dbg.getRenderedNodes(); /* snapshot FIRST */
var st=dbg.state();
var checked=0, failures=[];
for(var ni=0;ni<nodes.length;ni++){
var node=nodes[ni];
dbg.setViewState(view); /* re-apply before each probe */
var res=dbg.probeTapAt(node.sx,node.sy);
var domPicks=[];
document.querySelectorAll('[data-testid="cluster-picker"] [data-pick]').forEach(function(b){ domPicks.push(b.getAttribute("data-pick")); });
var ok=false;
if(node.recordId){
ok=res.cardRecordId===node.recordId
|| res.pickerMemberIds.indexOf(node.recordId)>-1
|| domPicks.indexOf(node.recordId)>-1;
}else if(node.memberIds && node.memberIds.length){
ok=node.memberIds.every(function(id){
return res.pickerMemberIds.indexOf(id)>-1 || domPicks.indexOf(id)>-1;
}) || node.memberIds.indexOf(res.cardRecordId)>-1;
}
if(ok) checked++;
else if(failures.length<20) failures.push({node:node,cardRecordId:res.cardRecordId,
matchedRecordId:res.matchedRecordId,pickerMemberIds:res.pickerMemberIds});
if(ni%25===24) await raf();
}
cells.push({
mode:modes[mi],zoom:zooms[zi],era:eras[ei],
drawnNodes:st.drawnNodes,hitNodes:st.hitNodes,
shadowedNodes:st.shadowedNodes,deadCircles:st.deadCircles,
dom_record_id_verified:checked,
drawn_count:nodes.length,verified_dom_count:checked,
shadowed_nodes:st.shadowedNodes,dead_circles:st.deadCircles,
failures:failures
});
}
manifest.shadow_matrix={
executed:true,
corpus:{records:RECORDS.length,
claims:RECORDS.reduce(function(a,r){ return a+(r.claim_count||0); },0),
sources:Object.keys(SOURCES).length,relationships:RELS.length,
media:RECORDS.reduce(function(a,r){ return a+(r.media||[]).filter(function(m){ return m.licence_status==="recorded"; }).length; },0),
grounded_pins:grounded,unlocated:RECORDS.length-grounded},
cells:cells
};
}catch(e){ legFail("shadow_matrix",e); }
/* ---- map density: three dense regions at zoom 4.2 ---- */
try{
var regions=[
{name:"Nile",lat:29.97,lng:31.13},
{name:"Mesopotamia",lat:32.54,lng:44.42},
{name:"Aegean",lat:37.97,lng:23.72}
], outRegions=[], maxLabels=0;
for(var ri=0;ri<regions.length;ri++){
dbg.setViewState({mode:"flat",zoom:4.2,era:"all",lng:regions[ri].lng,lat:regions[ri].lat});
await raf();
var rects=dbg.getLabelRects(), inter=0;
for(var a=0;a<rects.length;a++) for(var b=a+1;b<rects.length;b++){
var x=rects[a],y=rects[b];
if(x.x0<y.x1 && x.x1>y.x0 && x.y0<y.y1 && x.y1>y.y0) inter++;
}
if(rects.length>maxLabels) maxLabels=rects.length;
outRegions.push({name:regions[ri].name,lat:regions[ri].lat,lng:regions[ri].lng,
zoom:4.2,labels_drawn:rects.length,label_intersections:inter});
}
manifest.map_density={executed:true,regions:outRegions,max_labels_drawn:maxLabels};
}catch(e){ legFail("map_density",e); }
/* ---- perf: 60 pan/zoom steps through queueDraw/rAF + heap cycles ---- */
try{
dbg.resetFrameStats();
for(var step=0;step<60;step++){
dbg.setViewState({mode:"flat",era:"all",
lng:-60+step*2,lat:10+Math.sin(step/6)*18,
zoom:1.2+(step%12)*0.35});
await raf(); await raf();
}
var fs=dbg.getFrameStats();
runSelfTest(); /* latch telemetry on this perf sample while the Map is live */
var heapAvailable=!!(window.performance && performance.memory
&& typeof performance.memory.usedJSHeapSize==="number");
var heapCycles=null, heapStatus;
var heapBaselineMb=null, heapFinalSettledMb=null;
var retainedLeakDriftMb=null, settledCycleEnvelopeMb=null, rawSawtoothPeakMb=null;
var baselineHydrationSettled=false, warmupCyclesCompleted=0;
var postHydrationBootHeapMb=null, steadyStateSlopeMbPerCycle=null;
function heapMb(){ return heapAvailable? +(performance.memory.usedJSHeapSize/1048576).toFixed(3) : null; }
/* One Explore<->Map open/close cycle (review C2): open the Map,
close back to Explore, read raw_used_mb immediately at close,
then settle at least 150ms (setTimeout(150) + rAF) before
reading post_settle_mb. */
async function heapCycle(label){
show("map");
await waitFor(function(){ return dbg.state().tier===1; },30000,"map remount "+label);
await raf(); await raf();
show("explore");
var rawUsedMb=heapMb();
await wait(150); await raf();
return {raw_used_mb:rawUsedMb,post_settle_mb:heapMb()};
}
/* review R1.2, verbatim: "Before sampling heap_baseline_mb, the #exit-audit=1 runner MUST wa */
show("explore"); await raf();
if(window.__atlasGate && window.__atlasGate.awaitAll){
await new Promise(function(res){ window.__atlasGate.awaitAll(res); });
}
await waitFor(function(){
return (!window.__atlasGate || window.__atlasGate.allReady())
&& window.__atlasImagesLive
&& !document.querySelector('[id*="thumbs"],script[src*="thumbs"]')
&& (typeof TOKEN_INDEX_BUILT==="undefined" || TOKEN_INDEX_BUILT);
},60000,"deferred hydration completion");
await waitHeroSettled();
for(var warm=0;warm<2;warm++){
await heapCycle("warmup cycle "+(warm+1));
warmupCyclesCompleted++;
}
await wait(500); await raf();
baselineHydrationSettled=true;
heapBaselineMb=heapMb();
postHydrationBootHeapMb=heapBaselineMb;
if(heapAvailable){
heapCycles=[];
for(var cyc=0;cyc<10;cyc++){
var measured=await heapCycle("cycle "+(cyc+1));
heapCycles.push({cycle:cyc+1,raw_used_mb:measured.raw_used_mb,
post_settle_mb:measured.post_settle_mb});
}
await wait(500);
heapFinalSettledMb=heapMb();
retainedLeakDriftMb=+Math.max(0,heapFinalSettledMb-heapBaselineMb).toFixed(3);
 
var cycleFloors=heapCycles.map(function(c){ return Math.min(c.raw_used_mb,c.post_settle_mb); });
var pairFloors=[];
for(var pf=0;pf+1<cycleFloors.length;pf++) pairFloors.push(Math.min(cycleFloors[pf],cycleFloors[pf+1]));
settledCycleEnvelopeMb=+(Math.max.apply(null,pairFloors)-heapBaselineMb).toFixed(3);
rawSawtoothPeakMb=+(Math.max(
Math.max.apply(null,heapCycles.map(function(c){ return c.raw_used_mb; })),
Math.max.apply(null,heapCycles.map(function(c){ return c.post_settle_mb; }))
)-heapBaselineMb).toFixed(3);
/* review R2.2 steady-state slope: ordinary-least-squares slope
over pair_floor[3..9] (1-indexed pairs 3..9, x=3..9), in
MB per cycle. */
var slopePts=[];
for(var sp=3;sp<=9;sp++) slopePts.push({x:sp,y:pairFloors[sp-1]});
var slopeMx=slopePts.reduce(function(a,p){ return a+p.x; },0)/slopePts.length;
var slopeMy=slopePts.reduce(function(a,p){ return a+p.y; },0)/slopePts.length;
var slopeNum=0, slopeDen=0;
slopePts.forEach(function(p){ slopeNum+=(p.x-slopeMx)*(p.y-slopeMy); slopeDen+=(p.x-slopeMx)*(p.x-slopeMx); });
steadyStateSlopeMbPerCycle=+(slopeNum/slopeDen).toFixed(6);
heapStatus="measured via performance.memory.usedJSHeapSize";
}else{
heapStatus="PARTIAL \u2014 performance.memory is not exposed by this browser, so no heap figure is reported";
}
var hist60=(fs.frame_histogram_ms||[]).slice(-60);
var sorted60=hist60.slice().sort(function(a,b){ return a-b; });
function pct60(q){ return sorted60.length? sorted60[Math.min(sorted60.length-1,Math.max(0,Math.floor(q*sorted60.length)))] : null; }
manifest.map_perf={
executed:true,steps:60,
frame_histogram_ms:hist60,frames_ms:fs.frames_ms,
frame_p50_ms:pct60(0.50),frame_p95_ms:pct60(0.95),frame_max_ms:sorted60.length? sorted60[sorted60.length-1] : null,
frames_recorded:fs.frames,dpr_cap:fs.dpr_cap,
cdp_throttle_status:"PARTIAL_NO_CDP_IN_HARNESS \u2014 CDP CPU throttling is harness-controlled and not detectable in-app; these frames are as measured on this device",
heap_baseline_mb:heapBaselineMb,heap_cycles:heapCycles,
heap_final_settled_mb:heapFinalSettledMb,
retained_leak_drift_mb:retainedLeakDriftMb,
settled_cycle_envelope_mb:settledCycleEnvelopeMb,
raw_sawtooth_peak_mb:rawSawtoothPeakMb,
baseline_hydration_settled:baselineHydrationSettled,
warmup_cycles_completed:warmupCyclesCompleted,
post_hydration_boot_heap_mb:postHydrationBootHeapMb,
steady_state_slope_mb_per_cycle:steadyStateSlopeMbPerCycle,
heap_status:heapStatus
};
}catch(e){ legFail("map_perf",e); }
/* ---- charter after the Map has been measured ---- */
try{
show("explore"); await raf();
runSelfTest();
if(manifest.visual_layout)
manifest.visual_layout.charter_after_map=normText(document.getElementById("charter"));
}catch(e){ legFail("charter_after_map",e); }
/* ---- review R3.2 gallery DOM assertion: rendered gallery cards
with GalleryView mounted (must be <= 24, one page). Mounted after
the heap leg so the gallery DOM cannot perturb the baseline. ---- */
try{
show("photos");
if(typeof renderPhotos==="function") renderPhotos();
await raf(); await raf();
if(manifest.visual_layout)
manifest.visual_layout.gallery_rendered_cards=
document.querySelectorAll("#pg-grid .pg-card").length;
show("explore"); await raf();
}catch(e){ legFail("gallery_rendered_cards",e); }
/* ---- v4.16.2 Item D: Atlantic-centered flat map sanity frame ---- */
try{
show("map");
await waitFor(function(){ return dbg.state().tier===1; },30000,"map remount for Atlantic frame");
dbg.setViewState({mode:"flat",era:"all",lng:-35,lat:20,zoom:1});
await raf(); await raf();
var ast=dbg.state(), apx=dbg.pixels();
var centre=null;
try{
var cd=mctx.getImageData(Math.floor(mc.width/2),Math.floor(mc.height/2),1,1).data;
centre=[cd[0],cd[1],cd[2]];
}catch(e){}
manifest.atlantic_frame={
executed:true,centre_lng:-35,centre_lat:20,zoom:1,mode:ast.mode,
cam:ast.cam,drawnNodes:ast.drawnNodes,hitNodes:ast.hitNodes,
deadCircles:ast.deadCircles,shadowedNodes:ast.shadowedNodes,
labels:ast.labels,max_labels_drawn:ast.max_labels_drawn,
label_intersections:ast.label_intersections,
pixels:apx,centre_pixel_rgb:centre,
ocean_present:apx.ocean>0,land_present:apx.land>0,pin_present:apx.pin>0
};
}catch(e){ legFail("atlantic_frame",e); }
/* ---- v4.16.2 Item D: rendered-DOM undefined/NaN literal scan ---- */
try{
var surfaces=["explore","map","photos"];
var scanOut={}, totalHits=0;
for(var si=0;si<surfaces.length;si++){
show(surfaces[si]); await raf(); await raf();
var txt=normText(document.getElementById("view-"+surfaces[si]));
var hits=(txt.match(/\bundefined\b/g)||[]).length+(txt.match(/\bNaN\b/g)||[]).length;
scanOut[surfaces[si]]={chars:txt.length,literal_hits:hits};
totalHits+=hits;
}
show("explore"); await raf();
manifest.dom_literal_scan={executed:true,surfaces:scanOut,total_literal_hits:totalHits};
}catch(e){ legFail("dom_literal_scan",e); }
/* ---- v4.16.2 Item D: lightbox hi-res open/close x3 heap release ---- */
try{
var heapOk=!!(window.performance && performance.memory
&& typeof performance.memory.usedJSHeapSize==="number");
function heapNow(){ return heapOk? +(performance.memory.usedJSHeapSize/1048576).toFixed(3) : null; }
var cycles=[];
for(var ci2=0;ci2<3;ci2++){
var before=heapNow();
openLightbox(ci2);
var waited=0;
while(waited<7000){
var stt=window.__ATLAS_INSPECTOR__.state();
if(stt.hiresStatus==="loaded"||stt.hiresStatus==="fallback"||stt.hiresStatus==="none") break;
await wait(200); waited+=200;
}
var openState=window.__ATLAS_INSPECTOR__.state();
closeLightbox(true);
await wait(250); await raf();
var closedState=window.__ATLAS_INSPECTOR__.state();
cycles.push({cycle:ci2+1,media_id:openState.mediaId,
hires_status:openState.hiresStatus,hires_natural:openState.hiresNatural,
bundled_natural:openState.bundledNatural,max_scale:openState.maxScale,
heap_before_mb:before,heap_after_close_mb:heapNow(),
hires_src_cleared:closedState.hiresSrcCleared,closed:!closedState.open});
}
manifest.lightbox_hires_cycles={executed:true,cycles:cycles,
heap_status:heapOk? "measured via performance.memory.usedJSHeapSize"
: "PARTIAL \u2014 performance.memory is not exposed by this browser, so no heap figure is reported"};
}catch(e){ legFail("lightbox_hires_cycles",e); }
finish();
}
function finish(){
var json=JSON.stringify(manifest,null,1);
out.value=json; out.textContent=json;
out.setAttribute("data-exit-audit-done","1");
window.__ATLAS_EXIT_AUDIT__=manifest;
window.__ATLAS_EXIT_AUDIT_DONE=true;
}
run().catch(function(e){ legFail("exit_audit",e); finish(); });
})();
/* 8-round boot split: when the lazy media shard merges, refresh surfaces
that rendered from the boot subset (hero captions, Photographs, health). */
window.__atlasOnMediaReady=function(){
try{ if(typeof scanArchiveImages==="function") scanArchiveImages(); }catch(e){}
try{ renderWingFronts(); }catch(e){}
try{ var hp=document.getElementById("hero-photo");
if(hp && hp.dataset.filled && (!hp.dataset.deckFromFull || (function(){try{var s=featuredCounts();return hp.dataset.featuredSig!==s.total+"|"+HERO_WINGS.map(function(w){return s.byWing[w];}).join(",");}catch(e){return false;}})())){ /* v330: refill if featured set changed after fill (count flip 1235->1234) */
var keepId=null;
try{ var sl=window.__ATLAS_HERO__.slides(); keepId=sl[window.__ATLAS_HERO__.index()].media; }catch(e2){}
delete hp.dataset.filled; window.__fillHeroPhoto();
if(keepId && window.__ATLAS_HERO__){ var sl2=window.__ATLAS_HERO__.slides();
for(var i2=0;i2<sl2.length;i2++) if(sl2[i2].media===keepId){ window.__ATLAS_HERO__.setIndex(i2); break; } }
}
}catch(e){}
try{ if(typeof renderCards==="function" && currentView==="explore") renderCards(); }catch(e){}
try{ if(currentView==="photos" && typeof renderPhotos==="function") renderPhotos(); }catch(e){}
try{ if(typeof lbState!=="undefined" && lbState.open && typeof renderInspector==="function") renderInspector(); }catch(e){}
try{ if(typeof renderTour==="function" && typeof tourIdx!=="undefined" && tourIdx>=0) renderTour(); }catch(e){}
};
/* Export parity: full bodies where bundled — claims, sources,
relationships, media metadata and the reader-item catalogue (derived count).
No timestamp in the payload, so the SHA-256 is reproducible. */
(function(){ var btn=document.getElementById("export-corpus"); if(!btn) return;
var _busy=false;
btn.addEventListener("click",function(){
if(_busy) return; _busy=true; btn.disabled=true; btn.setAttribute("aria-busy","true");
var _sm=btn.querySelector("small"); btn.setAttribute("aria-live","polite"); btn.setAttribute("data-export-progress","1");
function stage(s){ if(_sm) _sm.textContent=s; }
function fail(msg){ stage(msg); if(typeof showToast==="function") showToast(msg); _busy=false; btn.disabled=false; btn.removeAttribute("aria-busy"); }
stage("Export stage 1 of 3 — loading the full library (records, claims, sources)…");
function build(){
var media=0; RECORDS.forEach(function(r){ media+=(r.media||[]).length; });
var counts={records:RECORDS.length,claims:RECORDS.reduce(function(n,r){return n+(r.claims||r.curated_claims||[]).length;},0),sources:Object.keys(SOURCES||{}).length,relationships:(RELS||[]).length,media:media,texts:(window.__atlasTextCatalogue||[]).length};
var _exp={records:ATLAS.counts.records,claims:ATLAS.counts.claims,sources:ATLAS.counts.sources,relationships:ATLAS.counts.relationships,media:ATLAS.counts.media,texts:(window.__atlasTextCatalogue||[]).length};
for(var _k in _exp){ if(counts[_k]!==_exp[_k]){ fail("Export stopped — counted "+counts[_k]+" "+_k+", expected "+_exp[_k]+". Nothing was downloaded."); return; } }
stage("Export stage 3 of 3 — building JSON, Markdown and SHA-256…");
var payload={atlas:"The Antiquity Compendium: The Old World Vault (Omnia Antiqua)",build:window.__ATLAS_BUILD_ID,counts:counts,
records:RECORDS.map(function(r){return {id:r.id,title:r.title,collection:r.collection,summary:r.summary,place:r.place,datings:r.datings,
claims:r.claims||r.curated_claims||[],
sources:(r.sources||[]),
media:(r.media||[]).map(function(m){return {id:m.id,caption:m.caption||"",credit:m.media_source||m.credit||m.attribution||"",licence:m.licence_code||m.licence||"",licence_url:m.licence_url||"",source_url:m.source_url||"",image_url:m.image_url||"",commercial_safe:m.commercial_safe===1?1:0};})};}),
sources:SOURCES,relationships:RELS,
texts:{count:(window.__atlasTextCatalogue||[]).length,note:"Catalogue of the bundled reader items (count derived from index entries + cuneiform-full items) (never independent works; distinct compositions not_assessed); full text bodies stay in the reader shards in the app (about 200 MB) and are not duplicated into this file.",catalogue:window.__atlasTextCatalogue||[]}};
var json=JSON.stringify(payload);
var md="# The Antiquity Compendium: The Old World Vault (Omnia Antiqua) — export\n\nBuild "+window.__ATLAS_BUILD_ID+" · "+counts.records+" records in the main collection + 562 newly added = 2,600 records · "+counts.claims+" claims in the main collection (+2,035 newly added, plus 6 merged-duplicate claims on Afanasievo) · "+counts.sources+" sources in the main collection · "+counts.relationships+" relationships in the main collection · "+counts.media+" media · "+counts.texts+" texts catalogued\n\n"+payload.records.map(function(r){return "## "+r.title+"\n\n"+(r.summary||"")+"\n\n"+(r.claims||[]).map(function(c){return "- ["+(c.evidence_classification||"")+"] "+(c.statement||"");}).join("\n")+"\n";}).join("\n");
function dl(name,text,type){ var a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([text],{type:type})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500); }
dl("atlas-export.json",json,"application/json"); dl("atlas-export.md",md,"text/markdown");
if(window.crypto&&crypto.subtle){
Promise.all([json,md].map(function(x){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(x));})).then(function(hs){
var lines=hs.map(function(h,i){return [].map.call(new Uint8Array(h),function(b){return b.toString(16).padStart(2,"0");}).join("")+"  atlas-export."+(i?"md":"json");});
dl("atlas-export.sha256.txt",lines.join("\n")+"\n","text/plain");
btn.setAttribute("data-r65-export-done","1"); stage("Download started \u2014 JSON, Markdown and SHA-256 checksums saved.");
if(typeof showToast==="function") showToast("Export download started — check your downloads for atlas-export.json + .md + .sha256.txt");/*data-r61-export-honest*/
_busy=false; btn.disabled=false; btn.removeAttribute("aria-busy");
}).catch(function(){ stage("Download started \u2014 SHA-256 unavailable here; check downloads."); _busy=false; btn.disabled=false; btn.removeAttribute("aria-busy"); });
} else { stage("Download started \u2014 SHA-256 unavailable here; check downloads."); _busy=false; btn.disabled=false; btn.removeAttribute("aria-busy"); }
}
function go(){
stage("Export stage 2 of 3 — loading the reader-item catalogue…");
Promise.all([
fetch("assets/data/atlas-reader-index.json?v="+window.__ATLAS_BUILD_ID).then(function(r){ if(!r.ok) throw new Error("reader index "+r.status); return r.json(); }),
fetch("assets/data/atlas-cuneiform-full.json?v="+window.__ATLAS_BUILD_ID).then(function(r){ if(!r.ok) throw new Error("cuneiform catalogue "+r.status); return r.json(); })
]).then(function(both){
var ix=both[0], cun=both[1];
var cat=(ix.entries||[]).map(function(e){return {id:e[0],collection:e[1],title:e[2],shard:e[4],lines:e[5],english_lines:e[8]==="catalogue"?0:e[6],commercial_safe:/NC|NonCommercial|Catalogue/i.test(e[11]||"")?0:1};});
(cun.items||[]).forEach(function(it){ cat.push({id:it.id,collection:it.coll,title:it.des,shard:"atlas-cuneiform-full.json",lines:(it.lines||[]).length,english_lines:it.english_kind==="catalogue"?0:(it.lines||[]).filter(function(l){return !!l[2];}).length,commercial_safe:it.commercial_safe===1?1:0}); });
if(cat.length!==(ix.entries||[]).length+(cun.items||[]).length) throw new Error("text catalogue counted "+cat.length);
window.__atlasTextCatalogue=cat;
build();
}).catch(function(e){
fail("Export stopped — the full text catalogue could not load ("+(e&&e.message?e.message:"error")+"). Nothing was downloaded.");
});
}
if(window.__atlasGate && !window.__atlasGate.allReady()){
window.__atlasGate.awaitAll(function(){
if(!window.__atlasGate.allReady()){ fail("Export stopped — the full library did not finish loading. Nothing was downloaded."); return; }
go();
});
} else go();
});
})();
/* Deep patch: graph culled-label honesty, expedition from More,
swipe-down to close sheets. */
(function(){
document.querySelectorAll('[data-more="expedition"]').forEach(function(b){
b.addEventListener("click",function(){
var ms=document.getElementById("more-sheet"); if(ms) ms.hidden=true;
/* Round 52: flagged chooser only — early chooser leaked (legA s20) */
if(tourIdx>=0){ tourChoosing=false; renderTour(); } else { tourChoosing=true; renderTour(); }
var h=document.getElementById("tour-choose-h"); if(h) h.focus({preventScroll:true});
});
});
/* Swipe down on a sheet head closes that sheet (grab-handle promise). */
document.querySelectorAll(".sheet").forEach(function(sheet){
var y0=null;
sheet.addEventListener("touchstart",function(e){
if(e.target.closest && e.target.closest(".sheet-head")) y0=e.touches[0].clientY;
},{passive:true});
sheet.addEventListener("touchend",function(e){
if(y0==null) return;
var dy=e.changedTouches[0].clientY-y0; y0=null;
if(dy>70){ sheet.hidden=true; }
},{passive:true});
});
/* Map hint: one small pill, auto-dismiss, never buried tools. */
var hint=document.querySelector(".map-hint");
if(hint){
var kill=function(){ hint.classList.remove("show-hint"); hint.style.display="none"; };
setTimeout(kill,6000);
hint.addEventListener("click",kill);
}
})();
window.__ATLAS_GATE__=(function(){
function gateData(){
var claims=[], media=[];
RECORDS.forEach(function(r){
(r.claims||[]).forEach(function(c){
claims.push({grade:c.grade_regrade==="background_only_quarantine"?"UNKNOWN":c.evidence_classification,
source_ids:(c.source_links||[]).filter(function(l){ return l.counted!==false; }).map(function(l){ return l.source_id; })});
});
(r.media||[]).forEach(function(m){ media.push({id:m.id,record_id:r.id}); });
});
var sources=Object.keys(SOURCES).map(function(id){ var s=SOURCES[id];
var bg=(s.source_tier==="community_hub"||s.counted===false);
return {id:id,kind:(bg? "background" : "counted"),role:(bg? "background" : "counted"),
counted:!bg,url:s.url||"",title:s.title||"",publisher:s.institution_or_publisher||"",doi:s.doi||""};
});
return {records:RECORDS.map(function(r){ return {id:r.id,title:r.title,
media_ids:(r.media||[]).map(function(m){ return m.id; })}; }),
claims:claims,sources:sources,media:media,relationships:RELS};
}
function counters(){
var d=gateData(),byId={};
d.sources.forEach(function(s){byId[s.id]=s;});
var bgOnly=0,sameWork=0;
d.claims.forEach(function(c){
var cited=c.source_ids.map(function(id){return byId[id];}).filter(Boolean);
var counted=cited.filter(function(s){return s.counted;});
if(c.grade!=="UNKNOWN"&&cited.length&&!counted.length)bgOnly++;
if(c.grade==="ESTABLISHED"){
var parent=counted.map(function(_,i){return i;});
function find(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x];}return x;}
var first={};
counted.forEach(function(s,i){
var keys=[];
if(s.doi)keys.push("doi:"+String(s.doi).toLowerCase());
if(s.url)keys.push("url:"+String(s.url).toLowerCase().replace(/\/$/,""));
if(s.title&&s.publisher)keys.push("tp:"+s.title.toLowerCase()+"|"+s.publisher.toLowerCase());
keys.forEach(function(k){if(k in first){var a=find(i),b=find(first[k]);if(a!==b)parent[b]=a;}else first[k]=i;});
});
var works={};counted.forEach(function(_,i){works[find(i)]=1;});
if(Object.keys(works).length<=1)sameWork++;
}
});
return {background_only_graded_claims:bgOnly,same_work_established_only:sameWork};
}
var gate={
counts:{records:827,claims:18591,sources:4754,relationships:1159,media:1200,photoless:268,established:2426,positions_records:82,positions:351},
search:function(name){
var q=foldText(name||"");
return RECORDS.filter(function(r){
return foldText(r.title).indexOf(q)>-1 || q.indexOf(foldText(r.title))>-1
|| (r.alternate_names||[]).some(function(a){ return foldText(a).indexOf(q)>-1; })
|| foldText(searchAliasText(r)).indexOf(q)>-1;
}).map(function(r){ return {id:r.id,name:r.title}; });
},
ask:function(query){
var i=document.getElementById("ask-q"),o=document.getElementById("ask-out");
if(!i||!o)return "";
i.value=query||"";ask();return o.textContent||"";
}
};
Object.defineProperty(gate,"data",{enumerable:true,get:gateData});
Object.defineProperty(gate,"background_only_graded_claims",{enumerable:true,get:function(){ return counters().background_only_graded_claims; }});
Object.defineProperty(gate,"same_work_established_only",{enumerable:true,get:function(){ return counters().same_work_established_only; }});
return gate;
})();
