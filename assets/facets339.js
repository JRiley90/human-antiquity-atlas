/* Atlas v339 lane12 — faceted explore + type-ahead + derived entity views.
   Deferred, additive. BOOT-SAFE: no fetch at boot; the core index
   (assets/data/atlas-core-index.json, already precached by sw.js) loads on
   first facet/entity tap, first search focus, or a #/facets / #/entity deep
   link. The alias/place detail index loads only when type-ahead or place
   entities are first used. Overlay (newly added) records ship as a slim
   derived index below because v338 exposes only their ids + open().
   HONESTY: every grouping is derived from existing fields and labelled so.
   Region is derived from the first-named modern country; culture groups are
   derived from title wording; there is no person field in the records, so
   no people pages are invented. Counts are computed live, never hardcoded. */
(function () {
  "use strict";
  if (window.__atlasFacets339) return;

  /* [id,title,wing,grade,country,start,end,pinned,photo,aliases] x94 */
  var OVERLAY = [["talayotic-menorca","Talayotic Menorca","civilisation","ESTABLISHED","Spain",-1600,-123,0,1,[]],["gumelnita-culture","Gumelnița culture","civilisation","ESTABLISHED","Romania and Bulgaria",-4700,-3900,0,1,[]],["unetice-culture","Únětice culture","civilisation","ESTABLISHED","Czech Republic, Germany, Austria and Poland",-2200,-1600,0,1,[]],["gonur-depe","Gonur Depe","civilisation","ESTABLISHED","Turkmenistan",-2300,-1500,1,1,[]],["chenla","Chenla","civilisation","ESTABLISHED","Cambodia and Laos",550,657,0,1,[]],["maungaroa-rarotonga","Maungaroa Cultural Landscape, Rarotonga","civilisation","STRONGLY_SUPPORTED","Cook Islands",1300,1823,0,0,[]],["khaemwaset-isetnofret-saqqara-shaft-2026","Khaemwaset and Isetnofret sarcophagi shaft, Saqqara","discovery","PROVISIONAL","Egypt",-1292,-1189,0,0,[]],["tenea-archaic-temple-cemetery-2026","Archaic two-entrance temple and expanded cemetery at ancient Tenea","discovery","PROVISIONAL","Greece",-600,-480,0,0,[]],["colosseum-ghost-inscription-domitian-2026","Colosseum ghost inscription re-read as a Domitian dedication","unresolved","PROVISIONAL","Italy",81,96,0,1,[]],["hallan-cemi","Hallan Çemi","civilisation","STRONGLY_SUPPORTED","Türkiye",-9700,-9300,1,0,[]],["hassuna-culture","Hassuna culture","civilisation","STRONGLY_SUPPORTED","Iraq",-6000,-5000,0,1,[]],["funnel-beaker-culture","Funnel Beaker culture (TRB)","civilisation","STRONGLY_SUPPORTED","Denmark, Germany, Netherlands, Poland, Sweden and Norway (modern states across the TRB area)",-4100,-2800,0,1,[]],["lchashen-metsamor-culture","Lchashen-Metsamor culture","civilisation","ESTABLISHED","Armenia (with related material in neighbouring South Caucasus)",-1550,-800,0,1,[]],["dian-culture","Dian culture","civilisation","STRONGLY_SUPPORTED","China",-800,-109,0,1,[]],["kodumanal","Kodumanal","civilisation","STRONGLY_SUPPORTED","India",-300,300,1,0,[]],["dorset-culture","Dorset culture","civilisation","STRONGLY_SUPPORTED","Canada and Greenland",-800,1400,0,1,[]],["unguja-ukuu","Unguja Ukuu, Zanzibar","civilisation","ESTABLISHED","Tanzania",550,1100,0,1,[]],["satsumon-culture","Satsumon culture","civilisation","STRONGLY_SUPPORTED","Japan",700,1200,0,1,[]],["manteno-culture","Manteño culture","civilisation","STRONGLY_SUPPORTED","Ecuador",800,1531,0,1,[]],["oneota-culture","Oneota culture","civilisation","STRONGLY_SUPPORTED","United States",1100,1650,0,0,[]],["begho","Begho (Hani-Begho)","civilisation","STRONGLY_SUPPORTED","Ghana",1100,1700,0,0,[]],["kortik-tepe","Körtik Tepe","civilisation","STRONGLY_SUPPORTED","Türkiye",-9660,-9320,1,1,[]],["capsian-culture","Capsian culture","civilisation","STRONGLY_SUPPORTED","Algeria / Tunisia",-9000,-5400,0,1,[]],["starcevo-culture","Starčevo culture","civilisation","STRONGLY_SUPPORTED","Serbia / Croatia / Bosnia and Herzegovina / North Macedonia / Kosovo",-6200,-5300,0,1,[]],["narva-culture","Narva culture (Narva stage)","civilisation","STRONGLY_SUPPORTED","Estonia / Latvia / Lithuania / Russia / Belarus",-5200,-3900,0,1,[]],["ozieri-culture","Ozieri culture","civilisation","STRONGLY_SUPPORTED","Italy",-4200,-2800,0,1,[]],["ahar-banas-culture","Ahar-Banas culture","civilisation","STRONGLY_SUPPORTED","India",-3600,-1500,0,0,[]],["globular-amphora-culture","Globular Amphora culture","civilisation","STRONGLY_SUPPORTED","Germany / Poland / Ukraine / Moldova",-3100,-2600,0,1,[]],["urewe-culture","Urewe culture","civilisation","STRONGLY_SUPPORTED","Rwanda / Burundi / Kenya / Tanzania",-800,700,0,1,[]],["karasuk-culture","Karasuk culture","civilisation","STRONGLY_SUPPORTED","Russia",-1400,-800,0,1,[]],["koban-culture","Koban culture","civilisation","STRONGLY_SUPPORTED","Russia / Georgia",-1200,-400,0,1,[]],["villanovan-culture","Villanovan culture","civilisation","STRONGLY_SUPPORTED","Italy",-1000,-700,0,1,[]],["michelsberg-culture","Michelsberg culture","civilisation","STRONGLY_SUPPORTED","Germany / France / Belgium / Netherlands",-4250,-3500,0,1,[]],["baden-culture","Baden culture","civilisation","STRONGLY_SUPPORTED","Hungary / Slovakia / Austria / Croatia / Serbia / Romania",-3500,-2900,0,1,[]],["jorwe-culture","Jorwe culture","civilisation","STRONGLY_SUPPORTED","India",-1400,-800,0,0,["Jorwe ware","Inamgaon","Daimabad"]],["malwa-culture","Malwa culture","civilisation","STRONGLY_SUPPORTED","India",-1700,-1400,0,1,["Malwa ware","Navdatoli"]],["tagar-culture","Tagar culture","civilisation","STRONGLY_SUPPORTED","Russia",-800,-100,0,1,[]],["kintampo-tradition","Kintampo Tradition","civilisation","STRONGLY_SUPPORTED","Ghana",-2100,-1400,0,1,[]],["wankarani-complex","Wankarani Complex","civilisation","PROVISIONAL","Bolivia",-1800,400,0,1,["Wankarani","Iroco. Do not stage house counts","house paint colours","copper smelting or 'peaceful society' claims from search snippets - not in opened abstracts"]],["thulamela","Thulamela","civilisation","STRONGLY_SUPPORTED","South Africa",1447,1643,0,1,[]],["jiroft-konar-sandal","Jiroft / Konar Sandal (Halil Rud)","civilisation","STRONGLY_SUPPORTED","Iran",-2880,-2200,0,1,[]],["mureybet","Mureybet (Tell Mureybit)","civilisation","STRONGLY_SUPPORTED","Syria",-10150,-7950,0,1,[]],["bianfu-cave-denisovans","Bianfu Cave Denisovans","humans","STRONGLY_SUPPORTED","China",-167000,-134000,0,0,[]],["salzgitter-lebenstedt-ochre-lissoirs","Salzgitter-Lebenstedt Neanderthal ochre hide-working","discovery","STRONGLY_SUPPORTED","Germany",null,null,0,0,[]],["dhofar-nubian-levallois-stalled-expansion","Dhofar Nubian Levallois — a stalled expansion out of Africa","humans","STRONGLY_SUPPORTED","Oman",-109200,-95100,0,0,[]],["lynsted-anglo-saxon-die-stamp","Lynsted Anglo-Saxon die stamp","discovery","STRONGLY_SUPPORTED","United Kingdom",570,630,0,0,[]],["tashtyk-culture","Tashtyk culture","civilisation","STRONGLY_SUPPORTED","Russia",1,700,0,1,["Tashtyk","Oglakhty","Minusinsk Basin Iron Age"]],["kelteminar-culture","Kelteminar culture","civilisation","STRONGLY_SUPPORTED","Uzbekistan / Turkmenistan",-6000,-3000,0,1,["Kelteminar","Kaltaminor","Kel'teminar","Akcha Darya Neolithic"]],["samarra-culture","Samarra culture","civilisation","PROVISIONAL","Iraq / Syria",-5500,-4800,0,1,["Samarra","Samarran","Tell es-Sawwan","Choga Mami","Baghouz"]],["lengyel-culture","Lengyel culture","civilisation","STRONGLY_SUPPORTED","Hungary / Slovakia / Austria",-4940,-4195,0,1,["Lengyel","rondel","Kreisgrabenanlage","circular ditch enclosure","Velm","Alsónyék"]],["fatyanovo-balanovo-culture","Fatyanovo-Balanovo culture","civilisation","STRONGLY_SUPPORTED","Russia",-2900,-2050,0,1,["Fatyanovo","Balanovo","Fatyanovo-Balanovo","eastern Corded Ware"]],["srubnaya-culture","Srubnaya (Timber Grave) culture","civilisation","STRONGLY_SUPPORTED","Russia / Ukraine",-1900,-1200,0,1,["Srubnaya","Timber Grave","Zrubna","Srubna"]],["jeulmun-pottery-period","Jeulmun (Chulmun) pottery period","civilisation","STRONGLY_SUPPORTED","South Korea / North Korea",-8000,-1500,0,1,["Jeulmun","Chulmun","comb-pattern pottery","Korean Neolithic"]],["okhotsk-culture","Okhotsk culture","civilisation","STRONGLY_SUPPORTED","Japan / Russia",401,1200,0,1,["Okhotsk culture","Hokkaido Okhotsk","Sakhalin Okhotsk"]],["machalilla-culture","Machalilla culture","civilisation","STRONGLY_SUPPORTED","Ecuador",-1430,-830,0,1,["Machalilla","La Ponga","La Cabuya","Ecuador Early Formative"]],["qohaito","Qohaito (Qoahito) cultural landscape","civilisation","PROVISIONAL","Eritrea",-700,900,0,1,["Qohaito","Qoahito","Koloe (identification not staged)","Eritrean highlands","Adulis-Aksum route"]],["barnham-earliest-fire-making","Barnham — earliest evidence of making fire (Suffolk)","technology","STRONGLY_SUPPORTED","United Kingdom",-400000,-400000,0,0,["Barnham","earliest fire-making","pyrite fire striking"]],["latnija-malta-hunter-gatherer-sea-voyages","Latnija Cave, Malta — hunter-gatherer sea voyages 8,500 years ago","humans","STRONGLY_SUPPORTED","Malta",null,null,0,1,["Latnija","Malta hunter-gatherers","Mellieha cave"]],["bete-i-wet-tropical-forest-cote-divoire","Bété I, Côte d'Ivoire — wet tropical forest occupation c.150,000 years ago","humans","STRONGLY_SUPPORTED","Côte d'Ivoire",-150000,-20000,0,0,["Bete I","Bété","rainforest Homo sapiens","Abidjan stone tools"]],["caleta-huelen-42-spear-throwers","Caleta Huelén 42, Chile — directly dated wooden spear-throwers c.5,000 cal BP","discovery","STRONGLY_SUPPORTED","Chile",-4550,-2050,0,0,["Caleta Huelen","spear-thrower Chile","Loa River atlatl"]],["deinham-iron-bars-danube","Deinham, Austria — La Tène iron-bar assemblage from the Danube","discovery","STRONGLY_SUPPORTED","Austria",-450,-1,0,0,["Deinham","bipyramidal iron bars","Danube iron bars"]],["catacomb-culture","Catacomb culture","civilisation","PROVISIONAL","Ukraine / Russia / Moldova / Romania",-2800,-2000,0,1,["Catacomb culture","Katakombna kultura","Donets Catacomb","Inhul Catacomb"]],["pit-comb-ware-culture","Pit-Comb Ware (Comb Ceramic) culture","civilisation","STRONGLY_SUPPORTED","Ukraine and north-eastern Europe (opened evidence centred on Ukraine)",-4900,-3500,0,1,["Pit-Comb Ware","Comb Ceramic culture","CCC","PCW. Not Pitted Ware"]],["patayan-culture","Patayan (Hakataya) culture","civilisation","PROVISIONAL","United States (Arizona, California, Nevada) and Mexico (Baja California)",700,1900,0,0,["Patayan","Hakataya","Pataya","lower Colorado River culture"]],["chorrera-culture","Chorrera culture","civilisation","PROVISIONAL","Ecuador",-1300,-300,0,1,["Chorrera","Engoroy (regional name in one opened source; do not treat as exact synonym everywhere)"]],["peiligang-culture","Peiligang culture","civilisation","STRONGLY_SUPPORTED","China",-7000,-5000,0,1,["Peiligang","Tanghu (site)","middle Yellow River early Neolithic"]],["daxi-culture","Daxi culture","civilisation","STRONGLY_SUPPORTED","China",-4500,-3500,0,1,["Daxi","Daixi (variant spelling seen in literature lists)","Chengtoushan Daxi period"]],["wilton-industry","Wilton industry","civilisation","STRONGLY_SUPPORTED","South Africa and southern Africa",-6000,-2000,0,0,["Wilton industry","Holocene microlithic","southern African Later Stone Age"]],["safety-harbor-culture","Safety Harbor culture","civilisation","STRONGLY_SUPPORTED","United States (Florida)",900,1725,0,0,["Safety Harbor","Tocobaga (historic group","not exact synonym)","Circum-Tampa Bay"]],["ezero-culture","Ezero culture","civilisation","STRONGLY_SUPPORTED","Bulgaria",-3100,-2500,0,0,["Ezero","Tell Ezero","Nova Zagora Ezero. Not Sadovec-Ezero/Kale"]],["baodun-culture","Baodun culture","civilisation","STRONGLY_SUPPORTED","China",-2700,-2000,0,1,["Baodun","Chengdu Plain walled sites","Xinjin Baodun (type site)"]],["zhaigou-loess-highland-shaanxi","Zhaigou, Loess Highland, Shaanxi","civilisation","STRONGLY_SUPPORTED","",-1300,-1050,0,0,[]],["sanam-temple-faience-workshop-napata-kush","Sanam Temple faience workshop, Napata, Kush","technology","STRONGLY_SUPPORTED","",null,null,0,0,[]],["tapeh-tyalineh-seal-impression-corpus-western-iran","Tapeh Tyalineh seal-impression corpus, western Iran","discovery","STRONGLY_SUPPORTED","",-3000,-2000,0,0,[]],["semiyarka-bronze-age-settlement-kazakh-steppe","Semiyarka Bronze Age settlement, Kazakh steppe","civilisation","STRONGLY_SUPPORTED","",-1600,-1600,0,1,[]],["melsonby-hoard-north-yorkshire","Melsonby Hoard, North Yorkshire","discovery","STRONGLY_SUPPORTED","",1,100,0,1,[]],["unknown-abydos-dynasty-king-s-tomb-anubis-mountain","Unknown Abydos Dynasty king's tomb, Anubis Mountain","discovery","STRONGLY_SUPPORTED","",-1640,-1540,0,0,[]],["kach-kouch-farming-settlement-north-west-morocco","Kach Kouch farming settlement, north-west Morocco","civilisation","STRONGLY_SUPPORTED","",-2200,-600,0,1,[]],["glazkovo-culture","Glazkovo culture","civilisation","ESTABLISHED","Russia (Cis-Baikal, Siberia)",-2650,-1780,0,0,["Glazkovo","Glazkov","Glazkovskaya","Baikal Early Bronze Age"]],["shangshan-culture","Shangshan culture","civilisation","ESTABLISHED","China",-8000,-6000,0,0,["Shangshan","Shangshan culture","Lower Yangzi early Neolithic","Qiaotou Shangshan"]],["xianrendong-cave","Xianrendong Cave","civilisation","ESTABLISHED","China",-18000,-17000,0,0,["Xianrendong","Xianren Cave","Xianrendong Cave Jiangxi"]],["kulli-culture","Kulli culture","civilisation","PROVISIONAL","Pakistan",-2600,-1900,0,0,["Kulli","Kulli culture","Nindowari","Kulli-Mehi"]],["jama-coaque-culture","Jama-Coaque culture","civilisation","ESTABLISHED","Ecuador",-240,1532,0,0,["Jama-Coaque","Jama Coaque","Jama-Coaque culture","San Isidro Jama"]],["vicus-culture","Vicus culture","civilisation","STRONGLY_SUPPORTED","Peru",-100,700,0,0,["Vicus","Vicús","Cerro Vicus","Upper Piura"]],["kansyore-tradition","Kansyore tradition","civilisation","STRONGLY_SUPPORTED","Kenya, Uganda and Tanzania",-6000,500,0,0,["Kansyore","Kansyore pottery","Kansyore Island","Oltome facies (not exact synonym)"]],["ingombe-ilede","Ingombe Ilede","civilisation","STRONGLY_SUPPORTED","Zambia",1300,1665,0,0,["Ingombe Ilede","Ing'ombe Ilede","Ng'ombe Ilede"]],["palau-earthworks-babeldaob","Palau earthworks (Babeldaob)","civilisation","ESTABLISHED","Palau",-450,850,0,0,["Palau earthworks","Babeldaob terraces","Palau crowns","Earthwork Era Palau"]],["curak-copper-mine-jarmovac-serbia","Curak copper mine, Jarmovac Valley, Serbia","discovery","STRONGLY_SUPPORTED","Serbia",-3800,-3500,0,0,[]],["wadi-nafun-collective-tomb-dm28-46-oman","Wadi Nafun collective Neolithic tomb DM28.46, Oman","discovery","STRONGLY_SUPPORTED","Oman",-5000,-4500,0,0,[]],["tel-dor-iron-age-ship-cargoes","Tel Dor Iron Age ship cargoes (Dor M, L1, L2)","discovery","STRONGLY_SUPPORTED","Israel",-1100,-600,0,0,[]],["san-isidro-bolinas-figurines-el-salvador","San Isidro Bolinas figurines, El Salvador","discovery","STRONGLY_SUPPORTED","El Salvador",-410,-380,0,0,[]],["oued-beht-farming-society-morocco","Oued Beht early farming society, Morocco","discovery","STRONGLY_SUPPORTED","Morocco",-3400,-2900,0,0,[]],["koskarli-cave-epipalaeolithic-turkiye","Koskarli Cave Epipalaeolithic occupation, Turkiye","discovery","STRONGLY_SUPPORTED","Turkiye",-12900,-12000,0,0,[]],["ursoaia-kiln-cucuteni-trypillia-romania","Ursoaia Chalcolithic kiln, Romania","discovery","STRONGLY_SUPPORTED","Romania",-3963,-3651,0,0,[]]];
  var WINGS = [["civilisation","Civilisation"],["discovery","Discovery"],
    ["humans","Humans"],["technology","Technology"],["texts","Texts"],
    ["unresolved","Unresolved"]];
  var GRADES = ["ESTABLISHED","STRONGLY_SUPPORTED","PROVISIONAL","DISPUTED",
    "HYPOTHESIS","UNKNOWN","RETRACTED","SUPERSEDED"];
  var GRADE_LABEL = {ESTABLISHED:"Established",STRONGLY_SUPPORTED:"Strongly supported",
    PROVISIONAL:"Provisional",DISPUTED:"Disputed",HYPOTHESIS:"Hypothesis",
    UNKNOWN:"Unknown",RETRACTED:"Retracted",SUPERSEDED:"Superseded"};
  var ERAS = [["pre10000","Before 10,000 BCE"],["b10000-3000","10,000–3,000 BCE"],
    ["b3000-1000","3,000–1,000 BCE"],["b1000-1","1,000 BCE–1 CE"],
    ["ce1-500","1–500 CE"],["ce500-1500","500–1,500 CE"],
    ["post1500","After 1,500 CE"],["undated","Undated"]];
  /* Region derived from modern country only — a finding aid, not a claim
     about the ancient world. Unmapped countries stay "Not stated". */
  var REGION = {};
  ("Egypt,Sudan,Ethiopia,Nigeria,South Africa,Kenya,Tanzania,Libya,Morocco," +
   "Algeria,Tunisia,Mali,Ghana,Eritrea,Zambia,Zimbabwe,Chad,Cameroon," +
   "Madagascar,Namibia,Uganda,Mauritania,Democratic Republic of the Congo," +
   "Senegal,Niger,Somalia,Djibouti,Mozambique,Angola,Botswana,Benin,Guinea,Malawi,Rwanda,The Gambia,Côte d'Ivoire").split(",")
   .forEach(function (c) { REGION[c] = "Africa"; });
  ("Iraq,Israel,Syria,Jordan,Lebanon,Saudi Arabia,Yemen,Oman,Cyprus," +
   "United Arab Emirates,Qatar,Kuwait,Bahrain,Palestine,West Bank").split(",")
   .forEach(function (c) { REGION[c] = "Near East / Arabia"; });
  ("China,Japan,South Korea,Mongolia,Taiwan,North Korea,Korea").split(",")
   .forEach(function (c) { REGION[c] = "East Asia"; });
  ("India,Pakistan,Nepal,Sri Lanka,Bangladesh,Bhutan,Maldives").split(",")
   .forEach(function (c) { REGION[c] = "South Asia"; });
  ("Indonesia,Philippines,Thailand,Vietnam,Cambodia,Laos,Myanmar,Malaysia," +
   "Singapore,Brunei,Timor-Leste").split(",")
   .forEach(function (c) { REGION[c] = "Southeast Asia"; });
  ("Iran,Afghanistan,Kazakhstan,Uzbekistan,Turkmenistan,Tajikistan," +
   "Kyrgyzstan,Georgia,Armenia,Azerbaijan,Türkiye").split(",")
   .forEach(function (c) { REGION[c] = "Central & West Asia"; });
  ("United Kingdom,Ireland,France,Spain,Portugal,Italy,Greece,Germany," +
   "Denmark,Sweden,Norway,Iceland,Finland,Netherlands,Belgium,Switzerland," +
   "Austria,Poland,Czechia,Slovakia,Hungary,Romania,Bulgaria,Croatia," +
   "Serbia,Bosnia and Herzegovina,Slovenia,Ukraine,Belarus,Estonia,Latvia," +
   "Lithuania,Malta,Albania,North Macedonia,Montenegro,Luxembourg,Gibraltar,Faroe Islands,Vatican City").split(",")
   .forEach(function (c) { REGION[c] = "Europe"; });
  REGION["Russia"] = "Russia / northern Eurasia";
  ("United States,Canada,Mexico,Guatemala,Belize,Honduras,El Salvador," +
   "Nicaragua,Costa Rica,Panama,Greenland,Cuba,Haiti,Dominican Republic," +
   "Jamaica,Bahamas").split(",")
   .forEach(function (c) { REGION[c] = "North & Central America"; });
  ("Peru,Chile,Bolivia,Ecuador,Colombia,Brazil,Argentina,Venezuela," +
   "Paraguay,Uruguay,Guyana,Suriname").split(",")
   .forEach(function (c) { REGION[c] = "South America"; });
  ("Australia,New Zealand,Papua New Guinea,Tonga,Samoa,Fiji,Vanuatu,Palau," +
   "Solomon Islands,Federated States of Micronesia,Kiribati,Marshall Islands," +
   "Nauru,Tuvalu,Pitcairn Islands,French Polynesia,Niue,Norfolk Island,Wallis,American Samoa,Guam,Cook Islands").split(",")
   .forEach(function (c) { REGION[c] = "Oceania / Pacific"; });
  var COUNTRY_ALIAS = {"Turkey":"Türkiye","United States of America":"United States",
    "Republic of Korea":"South Korea","Aotearoa New Zealand":"New Zealand",
    "Wales":"United Kingdom","England":"United Kingdom","Scotland":"United Kingdom",
    "Hawai'i":"United States","USA":"United States","UK":"United Kingdom",
    "Turkiye":"Türkiye","Bosnia":"Bosnia and Herzegovina","Czech Republic":"Czechia"};

  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function fold(s){return String(s||"").toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/['’]/g,"");}
  /* First-named modern country, derived: strips parentheticals and any
     second country. "Romania and Bulgaria" -> "Romania" (labelled in UI). */
  function normCountry(raw){
    if(!raw) return "";
    var s=String(raw).trim();
    if(/^(unknown|multiple|not applicable|europe|—|-)/i.test(s)) return "";
    s=s.split("(")[0].split(";")[0].split(",")[0].trim();
    s=s.replace(/\s+and\s+.*$/i,"").replace(/\s*\/.*$/,"").trim();
    return COUNTRY_ALIAS[s]||s;
  }
  function regionOf(country){ return REGION[country]||""; }
  function eraBand(start){
    if(start==null) return "undated";
    if(start<-10000) return "pre10000";
    if(start<=-3000) return "b10000-3000";
    if(start<=-1000) return "b3000-1000";
    if(start<=0) return "b1000-1";
    if(start<=500) return "ce1-500";
    if(start<=1500) return "ce500-1500";
    return "post1500";
  }
  function yr(y){return y==null?"undated":y<0?Math.abs(y).toLocaleString("en-GB")+" BCE":y+" CE";}

  var records=null, loadP=null, detailP=null, overlayIds={};
  OVERLAY.forEach(function(r){overlayIds[r[0]]=1;});
  function overlayRecords(){
    return OVERLAY.map(function(r){return {id:r[0],title:r[1],wing:r[2],
      grade:r[3],country:normCountry(r[4]),start:r[5],end:r[6],
      pinned:!!r[7],photo:!!r[8],aliases:r[9]||[],overlay:true};});
  }
  function load(){
    if(records) return Promise.resolve(records);
    if(loadP) return loadP;
    loadP=fetch("assets/data/atlas-core-index.json?v="+(window.__ATLAS_BUILD_ID||""))
      .then(function(r){if(!r.ok)throw new Error("core index "+r.status);return r.json();})
      .then(function(d){
        var c={}; d.columns.forEach(function(name,i){c[name]=i;});
        records=d.records.map(function(row){return {
          id:row[c.id],title:row[c.title],
          wing:d.collections[row[c.collection]],
          grade:d.classes[row[c.grade]],
          country:normCountry(row[c.modern_country]),
          start:row[c.dating_start],end:row[c.dating_end],
          pinned:row[c.latitude]!=null,photo:row[c.media_count]>0,
          aliases:[],place:""};}).concat(overlayRecords());
        records.forEach(function(r){r.region=regionOf(r.country);
          r.era=eraBand(r.start);});
        return records;
      });
    return loadP;
  }
  /* Aliases + place names: only for type-ahead / place entities. */
  function loadDetail(){
    if(detailP) return detailP;
    detailP=load().then(function(){
      return fetch("assets/data/atlas-core-detail.json?v="+(window.__ATLAS_BUILD_ID||""));
    }).then(function(r){if(!r.ok)throw new Error("detail "+r.status);return r.json();})
    .then(function(d){
      var c={}; d.columns.forEach(function(name,i){c[name]=i;});
      var byId={}; records.forEach(function(r){byId[r.id]=r;});
      d.records.forEach(function(row){var r=byId[row[c.id]];if(!r)return;
        r.aliases=row[c.alternate_names]||[]; r.place=row[c.place_name]||""; if(r.id==="afanasievo-culture"){ if(r.aliases.indexOf("Afanasevo")<0)r.aliases.push("Afanasevo"); if(r.aliases.indexOf("Afanasievo")<0)r.aliases.push("Afanasievo"); if(r.aliases.indexOf("Afanasyevo")<0)r.aliases.push("Afanasyevo"); if(r.aliases.indexOf("Afanas'yevskaya")<0)r.aliases.push("Afanas'yevskaya");}});
      return records;
    }).catch(function(){ detailP=null; return records; });
    return detailP;
  }

  /* ---- facet logic (pure; unit-tested) ---- */
  function emptyState(){return {wing:[],grade:[],era:[],region:[],
    country:"",photo:false,dated:false,pinned:false};}
  function matches(r,st,skip){
    if(skip!=="wing"&&st.wing.length&&st.wing.indexOf(r.wing)<0)return false;
    if(skip!=="grade"&&st.grade.length&&st.grade.indexOf(r.grade)<0)return false;
    if(skip!=="era"&&st.era.length&&st.era.indexOf(r.era)<0)return false;
    if(skip!=="region"&&st.region.length&&st.region.indexOf(r.region||"")<0)return false;
    if(skip!=="country"&&st.country&&r.country!==st.country)return false;
    if(skip!=="photo"&&st.photo&&!r.photo)return false;
    if(skip!=="dated"&&st.dated&&r.start==null)return false;
    if(skip!=="pinned"&&st.pinned&&!r.pinned)return false;
    return true;
  }
  function filter(recs,st){return recs.filter(function(r){return matches(r,st,null);});}
  /* Live counts: each facet counted against all OTHER active facets, so a
     count is exactly what tapping that value would add/show. */
  function counts(recs,st){
    var out={wing:{},grade:{},era:{},region:{},country:{},
             photo:0,dated:0,pinned:0,total:filter(recs,st).length};
    recs.forEach(function(r){
      if(matches(r,st,"wing"))out.wing[r.wing]=(out.wing[r.wing]||0)+1;
      if(matches(r,st,"grade"))out.grade[r.grade]=(out.grade[r.grade]||0)+1;
      if(matches(r,st,"era"))out.era[r.era]=(out.era[r.era]||0)+1;
      if(matches(r,st,"region"))out.region[r.region||""]=(out.region[r.region||""]||0)+1;
      if(matches(r,st,"country")&&r.country)out.country[r.country]=(out.country[r.country]||0)+1;
      if(matches(r,st,"photo")&&r.photo)out.photo++;
      if(matches(r,st,"dated")&&r.start!=null)out.dated++;
      if(matches(r,st,"pinned")&&r.pinned)out.pinned++;
    });
    return out;
  }
  function stateToHash(st){
    var p=[];
    ["wing","grade","era","region"].forEach(function(k){
      if(st[k].length)p.push(k+"="+st[k].map(function(x){return encodeURIComponent(x===""?"~none":x);}).join(","));});
    if(st.country)p.push("country="+encodeURIComponent(st.country));
    ["photo","dated","pinned"].forEach(function(k){if(st[k])p.push(k+"=1");});
    return "#/facets"+(p.length?"?"+p.join("&"):"");
  }
  function hashToState(hash){
    var m=/^#\/facets(?:\?(.*))?$/.exec(hash||""); if(!m)return null;
    var st=emptyState(), valid={wing:WINGS.map(function(w){return w[0];}),
      grade:GRADES,era:ERAS.map(function(e){return e[0];})};
    (m[1]||"").split("&").forEach(function(kv){
      var i=kv.indexOf("="); if(i<0)return;
      var k=kv.slice(0,i),v=decodeURIComponent(kv.slice(i+1));
      if(valid[k])st[k]=v.split(",").filter(function(x){return valid[k].indexOf(x)>-1;});
      else if(k==="region")st.region=v.split(",").map(function(x){return x==="~none"?"":x;});
      else if(k==="country")st.country=v;
      else if(k==="photo"||k==="dated"||k==="pinned")st[k]=v==="1";
    });
    return st;
  }

  /* ---- type-ahead (pure; unit-tested) ---- */
  function suggest(recs,q,cap){
    q=fold(q).trim(); if(q.length<2)return [];
    var scored=[];
    recs.forEach(function(r){
      var t=fold(r.title), score=-1, via="";
      if(t.indexOf(q)===0)score=0;
      else if(t.split(/[^a-z0-9]+/).some(function(w){return w.indexOf(q)===0;}))score=1;
      else{
        var hit=(r.aliases||[]).filter(function(a){
          var fa=fold(a);return fa.indexOf(q)===0||
            fa.split(/[^a-z0-9]+/).some(function(w){return w.indexOf(q)===0;});})[0];
        if(hit){score=2;via=hit;}
      }
      if(score>-1)scored.push({id:r.id,title:r.title,via:via,score:score,
        overlay:!!r.overlay});
    });
    scored.sort(function(a,b){return a.score-b.score||
      a.title.localeCompare(b.title);});
    return scored.slice(0,cap||8);
  }

  /* ---- derived entities (pure; unit-tested) ---- */
  function entities(recs,kind){
    var groups={};
    recs.forEach(function(r){
      var key="";
      if(kind==="country")key=r.country;
      else if(kind==="wing")key=r.wing;
      else if(kind==="culture"){
        var m=/^(.+?)\s+culture\b/i.exec(r.title);
        if(m)key=m[1].replace(/\s*\(.*$/,"").trim();
      }
      else if(kind==="place")key=r.place||"";
      if(!key)return;
      (groups[key]=groups[key]||[]).push(r);
    });
    return Object.keys(groups).map(function(k){
      return {name:k,records:groups[k]};})
      .sort(function(a,b){return b.records.length-a.records.length||
        a.name.localeCompare(b.name);});
  }

  function openRecord(id){
    if(overlayIds[id]&&window.__atlasV332&&window.__atlasV332.open){
      window.__atlasV332.open(id);return;}
    if(window.__atlasOpenRecord){window.__atlasOpenRecord(id);return;}
    location.hash="#/record/"+encodeURIComponent(id);
  }

  /* ---- UI ---- */
  var CSS="#l12{margin:10px 0;padding:12px;border:1px solid var(--line,#c9b896);"+
    "border-radius:12px;background:var(--panel,#171310);color:var(--ink,#f3ead8)}"+
    "#l12 h2{margin:0 0 4px;font-size:19px}#l12 h3{margin:14px 0 6px;font-size:15px}"+
    "#l12 p{margin:4px 0;font-size:14px;line-height:1.45}"+
    ".l12-btn{min-height:44px;padding:9px 14px;border-radius:10px;cursor:pointer;"+
    "border:1px solid var(--bronze-dim,#8a6d3f);background:var(--panel2,#241c12);"+
    "color:var(--ink,#f3ead8);font:inherit;font-size:14px;font-weight:600}"+
    ".l12-btn[aria-pressed=true]{background:var(--bronze,#8a6d3f);color:#171310}"+
    ".l12-btn:focus-visible,.l12-row:focus-visible{outline:3px solid var(--gold,#c9a45c);outline-offset:2px}"+
    ".l12-chips{display:flex;flex-wrap:wrap;gap:8px}"+
    ".l12-row{display:flex;flex-direction:column;gap:2px;width:100%;text-align:left;"+
    "min-height:44px;padding:10px 12px;border:0;border-top:1px solid var(--line,#c9b896);"+
    "background:none;color:var(--ink,#f3ead8);font:inherit;cursor:pointer;box-sizing:border-box}"+
    ".l12-meta{font-size:13px;opacity:.82;overflow-wrap:anywhere}"+
    ".l12-title{font-weight:700;overflow-wrap:anywhere}"+
    "#l12 select{min-height:44px;max-width:100%;font:inherit;padding:8px;"+
    "background:var(--panel2,#241c12);color:var(--ink,#f3ead8);"+
    "border:1px solid var(--bronze-dim,#8a6d3f);border-radius:10px}"+
    "#l12-suggest{list-style:none;margin:6px 0 0;padding:0;border:1px solid var(--bronze-dim,#8a6d3f);"+
    "border-radius:10px;background:var(--panel,#171310);max-height:320px;overflow:auto}"+
    "#l12-suggest li{min-height:44px;display:flex;flex-direction:column;justify-content:center;"+
    "padding:8px 12px;cursor:pointer;color:var(--ink,#f3ead8)}"+
    "#l12-suggest li[aria-selected=true]{background:var(--panel2,#241c12);"+
    "outline:2px solid var(--gold,#c9a45c);outline-offset:-2px}"+
    "@media(max-width:480px){#l12{padding:10px}.l12-btn{flex:1 1 42%}}";
  var st=emptyState(), panel=null, bodyEl=null, mode="facets", entityKind="country";

  function chip(facet,value,label,n,pressed){
    return '<button type="button" class="l12-btn" data-l12-facet="'+facet+
      '" data-l12-value="'+esc(value)+'" aria-pressed="'+(!!pressed)+'">'+
      esc(label)+' · '+n.toLocaleString("en-GB")+"</button>";
  }
  function recordRows(list,cap){
    var shown=list.slice(0,cap||60);
    return shown.map(function(r){
      return '<button type="button" class="l12-row" data-l12-open="'+esc(r.id)+'">'+
        '<span class="l12-title">'+esc(r.title)+"</span>"+
        '<span class="l12-meta">'+esc(GRADE_LABEL[r.grade]||r.grade)+" · "+
        esc(r.wing)+(r.country?" · "+esc(r.country):" · country not stated")+
        " · "+yr(r.start)+(r.end!=null&&r.end!==r.start?" – "+yr(r.end):"")+
        (r.pinned?" · coordinates recorded":"")+(r.photo?" · has photo/media":"")+
        (r.overlay?" · newly added":"")+"</span></button>";
    }).join("")+(list.length>shown.length?
      '<p>Showing first '+shown.length+" of "+list.length.toLocaleString("en-GB")+
      " — narrow the filters to see the rest.</p>":"");
  }
  function render(){
    if(!bodyEl||!records)return;
    if(mode==="entity")return renderEntityList();
    if(mode==="entity-one")return renderEntityOne();
    var c=counts(records,st), res=filter(records,st)
      .sort(function(a,b){return a.title.localeCompare(b.title);});
    var countries=Object.keys(c.country).sort(function(a,b){
      return c.country[b]-c.country[a]||a.localeCompare(b);});
    bodyEl.innerHTML=
      '<p role="status"><strong>'+c.total.toLocaleString("en-GB")+" of "+
      records.length.toLocaleString("en-GB")+" records</strong> match. Counts on "+
      "each button are live: what that choice shows alongside your other filters. "+
      "Region and country are derived from the first-named modern country in each "+
      "record — a finding aid, not an ancient boundary. Dated, coordinates and "+
      "photo counts come from the record index fields; newly added records with "+
      "coordinates are not plotted on the map yet.</p>"+
      "<h3>Wing</h3><div class='l12-chips'>"+WINGS.map(function(w){
        return chip("wing",w[0],w[1],c.wing[w[0]]||0,st.wing.indexOf(w[0])>-1);}).join("")+"</div>"+
      "<h3>Evidence grade</h3><div class='l12-chips'>"+GRADES.filter(function(g){
        return c.grade[g]||st.grade.indexOf(g)>-1;}).map(function(g){
        return chip("grade",g,GRADE_LABEL[g],c.grade[g]||0,st.grade.indexOf(g)>-1);}).join("")+"</div>"+
      "<h3>Era (by start of the dated span)</h3><div class='l12-chips'>"+ERAS.map(function(e){
        return chip("era",e[0],e[1],c.era[e[0]]||0,st.era.indexOf(e[0])>-1);}).join("")+"</div>"+
      "<h3>Region (derived from modern country)</h3><div class='l12-chips'>"+
        Object.keys(c.region).sort().map(function(rg){
          return chip("region",rg,rg===""?"Not stated / multiple":rg,
            c.region[rg],st.region.indexOf(rg)>-1);}).join("")+"</div>"+
      "<h3>Modern country (first named)</h3>"+
      '<label>Country <select id="l12-country"><option value="">All countries</option>'+
        countries.map(function(ct){return '<option value="'+esc(ct)+'"'+
          (st.country===ct?" selected":"")+">"+esc(ct)+" · "+
          c.country[ct].toLocaleString("en-GB")+"</option>";}).join("")+
        "</select></label>"+
      "<h3>Record features</h3><div class='l12-chips'>"+
        chip("photo","1","Has photo / recorded media",c.photo,st.photo)+
        chip("dated","1","Dated",c.dated,st.dated)+
        chip("pinned","1","Coordinates recorded",c.pinned,st.pinned)+"</div>"+
      '<div class="l12-chips" style="margin-top:12px">'+
        '<button type="button" class="l12-btn" data-l12-clear>Clear all filters</button>'+
        '<button type="button" class="l12-btn" data-l12-copy>Copy link to this filter</button></div>'+
      "<h3>Matching records</h3>"+(res.length?recordRows(res):
        "<p>No records match that combination. Clear a filter above — every "+
        "count shows what removing choices would bring back.</p>");
    var sel=document.getElementById("l12-country");
    if(sel)sel.addEventListener("change",function(){
      st.country=sel.value;syncHash();render();});
  }
  var ENTITY_KINDS=[["country","Countries"],["wing","Wings"],
    ["culture","Culture-named"],["place","Shared place names"]];
  var ENTITY_NOTE={
    country:"Grouped by the first-named modern country in each record. Derived grouping — modern borders, not ancient ones.",
    wing:"The six Atlas wings, as recorded on each record.",
    culture:"Derived from title wording only (titles of the form “X culture”). Records carry no culture field, so this is a name grouping, not a claim that every such culture is one entity.",
    place:"Exact place_name values shared by two or more records (the placeholder “Place named in summary and claims” is excluded). Most place names belong to a single record, so they are not listed as pages."};
  var currentEntity=null, showAllEntities=false;
  function renderEntityList(){
    var list=entities(records,entityKind);
    if(entityKind==="place")list=list.filter(function(e){return e.records.length>=2&&e.name!=="Place named in summary and claims";});
    if(entityKind==="wing")list=list.map(function(e){
      var w=WINGS.filter(function(x){return x[0]===e.name;})[0];
      return {name:w?w[1]:e.name,key:e.name,records:e.records};});
    var shown=showAllEntities?list:list.slice(0,30);
    bodyEl.innerHTML='<div class="l12-chips" role="group" aria-label="Entity kind">'+
      ENTITY_KINDS.map(function(k){return '<button type="button" class="l12-btn" '+
        'data-l12-kind="'+k[0]+'" aria-pressed="'+(entityKind===k[0])+'">'+k[1]+"</button>";}).join("")+
      "</div><p>"+esc(ENTITY_NOTE[entityKind])+"</p>"+
      "<p>People pages are not derived: records have no person field, so grouping "+
      "by names in titles would be guesswork dressed as fact.</p>"+
      '<p role="status">'+list.length.toLocaleString("en-GB")+" derived groups.</p>"+
      shown.map(function(e){return '<button type="button" class="l12-row" '+
        'data-l12-entity="'+esc(e.key||e.name)+'"><span class="l12-title">'+
        esc(e.name)+'</span><span class="l12-meta">'+
        e.records.length.toLocaleString("en-GB")+" linked records</span></button>";}).join("")+
      (list.length>shown.length?'<button type="button" class="l12-btn" data-l12-all>'+
        "Show all "+list.length.toLocaleString("en-GB")+" groups</button>":"");
  }
  function renderEntityOne(){
    var e=currentEntity; if(!e){mode="entity";return renderEntityList();}
    var list=e.records.slice().sort(function(a,b){
      return a.title.localeCompare(b.title);});
    bodyEl.innerHTML='<button type="button" class="l12-btn" data-l12-back>'+
      "← All "+esc(entityKind)+" groups</button>"+
      "<h3>"+esc(e.name)+"</h3><p>"+esc(ENTITY_NOTE[entityKind])+"</p>"+
      '<p role="status">'+list.length.toLocaleString("en-GB")+
      " linked records.</p>"+recordRows(list,120);
  }
  function syncHash(){
    try{history.replaceState(null,"",mode==="facets"?stateToHash(st):
      "#/entity/"+entityKind+(currentEntity?
        "/"+encodeURIComponent(currentEntity.key||currentEntity.name):""));}
    catch(e){}
  }
  function ensurePanel(){
    if(panel)return panel;
    var host=document.getElementById("view-explore"); if(!host)return null;
    var style=document.createElement("style");style.textContent=CSS;
    document.head.appendChild(style);
    panel=document.createElement("section");panel.id="l12";
    panel.setAttribute("aria-label","Filter by facets and browse derived groups");
    panel.innerHTML="<h2>Filter &amp; browse</h2>"+
      "<p>Combine wing, grade, era, region, country and record features — "+
      "or browse derived country, wing, culture-named and place groups. "+
      "Nothing loads until you tap.</p>"+
      '<div class="l12-chips">'+
      '<button type="button" class="l12-btn" data-l12-mode="facets">Faceted filter</button>'+
      '<button type="button" class="l12-btn" data-l12-mode="entity">Browse groups</button></div>'+
      '<div id="l12-body"></div>';
    var hub=document.getElementById("lane5-hub");
    if(hub&&hub.parentNode===host)host.insertBefore(panel,hub.nextSibling);
    else host.appendChild(panel);
    bodyEl=panel.querySelector("#l12-body");
    panel.addEventListener("click",function(ev){
      var b=ev.target.closest?ev.target.closest("button"):null; if(!b)return;
      if(b.hasAttribute("data-l12-open")){openRecord(b.getAttribute("data-l12-open"));return;}
      if(b.hasAttribute("data-l12-mode")){
        mode=b.getAttribute("data-l12-mode");currentEntity=null;
        bodyEl.innerHTML="<p role='status'>Loading the record index…</p>";
        var p=mode==="entity"&&entityKind==="place"?loadDetail():load();
        p.then(function(){syncHash();render();})
         .catch(function(){bodyEl.innerHTML="<p>The record index could not load. "+
           "Check your connection and tap again.</p>";loadP=null;});
        return;}
      if(b.hasAttribute("data-l12-kind")){
        entityKind=b.getAttribute("data-l12-kind");showAllEntities=false;
        var go=function(){syncHash();render();};
        if(entityKind==="place")loadDetail().then(go);else go();
        return;}
      if(b.hasAttribute("data-l12-entity")){
        var key=b.getAttribute("data-l12-entity");
        var list=entities(records,entityKind);
        currentEntity=list.filter(function(e){return e.name===key;})[0]||null;
        if(currentEntity&&entityKind==="wing"){
          var w=WINGS.filter(function(x){return x[0]===key;})[0];
          currentEntity={name:w?w[1]:key,key:key,records:currentEntity.records};}
        mode="entity-one";syncHash();render();return;}
      if(b.hasAttribute("data-l12-back")){mode="entity";currentEntity=null;syncHash();render();return;}
      if(b.hasAttribute("data-l12-all")){showAllEntities=true;render();return;}
      if(b.hasAttribute("data-l12-clear")){st=emptyState();syncHash();render();return;}
      if(b.hasAttribute("data-l12-copy")){
        var url=location.origin+location.pathname+stateToHash(st);
        if(navigator.clipboard&&navigator.clipboard.writeText)
          navigator.clipboard.writeText(url).then(function(){
            b.textContent="Link copied";},function(){b.textContent=url;});
        else b.textContent=url;
        return;}
      var facet=b.getAttribute("data-l12-facet"); if(!facet)return;
      var value=b.getAttribute("data-l12-value");
      if(facet==="photo"||facet==="dated"||facet==="pinned")st[facet]=!st[facet];
      else{var i=st[facet].indexOf(value);
        if(i>-1)st[facet].splice(i,1);else st[facet].push(value);}
      syncHash();render();
    });
    return panel;
  }

  /* ---- type-ahead on the existing #q search (additive) ---- */
  function attachTypeahead(){
    var q=document.getElementById("q");
    if(!q||q.dataset.l12)return; q.dataset.l12="1";
    var list=document.createElement("ul");list.id="l12-suggest";
    list.setAttribute("role","listbox");list.setAttribute("aria-label","Record suggestions");
    list.hidden=true;
    var label=q.closest? q.closest("label"):null;
    if(label&&label.parentNode)label.parentNode.insertBefore(list,label.nextSibling);
    else if(q.parentNode)q.parentNode.appendChild(list);
    q.setAttribute("role","combobox");q.setAttribute("aria-expanded","false");
    q.setAttribute("aria-controls","l12-suggest");q.setAttribute("aria-autocomplete","list");
    var items=[],active=-1,timer=null;
    function close(){list.hidden=true;active=-1;
      q.setAttribute("aria-expanded","false");q.removeAttribute("aria-activedescendant");}
    function show(){
      if(!items.length){close();return;}
      list.innerHTML=items.map(function(it,i){
        return '<li role="option" id="l12-opt-'+i+'" aria-selected="'+(i===active)+
          '" data-l12-sug="'+esc(it.id)+'"><span class="l12-title">'+esc(it.title)+
          "</span>"+(it.via?'<span class="l12-meta">also known as '+esc(it.via)+
          "</span>":"")+"</li>";}).join("");
      list.hidden=false;q.setAttribute("aria-expanded","true");
      if(active>-1)q.setAttribute("aria-activedescendant","l12-opt-"+active);
      else q.removeAttribute("aria-activedescendant");
    }
    function refresh(){
      if(!records)return;
      items=suggest(records,q.value,8);active=-1;show();
    }
    q.addEventListener("focus",function(){
      load().then(refresh).catch(function(){});loadDetail().then(refresh);});
    q.addEventListener("input",function(){
      clearTimeout(timer);
      timer=setTimeout(function(){
        if(!records){load().then(refresh).catch(close);}else refresh();
      },80);
    });
    q.addEventListener("keydown",function(ev){
      if(list.hidden||!items.length)return;
      if(ev.key==="ArrowDown"||ev.key==="ArrowUp"){
        ev.preventDefault();
        active=ev.key==="ArrowDown"?(active+1)%items.length:
          (active-1+items.length)%items.length;show();}
      else if(ev.key==="Enter"&&active>-1){
        ev.preventDefault();var id=items[active].id;close();openRecord(id);}
      else if(ev.key==="Escape"){close();}
    });
    list.addEventListener("mousedown",function(ev){
      var li=ev.target.closest?ev.target.closest("[data-l12-sug]"):null;
      if(!li)return;ev.preventDefault();close();
      openRecord(li.getAttribute("data-l12-sug"));});
    q.addEventListener("blur",function(){setTimeout(close,150);});
  }

  function route(){
    var hash=location.hash||"";
    var fs=hashToState(hash);
    var em=/^#\/entity\/(country|wing|culture|place)(?:\/(.+))?$/.exec(hash);
    if(!fs&&!em)return;
    ensurePanel(); if(!panel)return;
    var goExplore=document.querySelector('[data-bnav="explore"]');
    var view=document.getElementById("view-explore");
    if(view&&view.hidden&&goExplore)goExplore.click();
    bodyEl.innerHTML="<p role='status'>Loading the record index…</p>";
    var p=(em&&em[1]==="place")?loadDetail():load();
    p.then(function(){
      if(fs){st=fs;mode="facets";currentEntity=null;}
      else{entityKind=em[1];
        if(em[2]){var key=decodeURIComponent(em[2]);
          var found=entities(records,entityKind)
            .filter(function(e){return e.name===key;})[0];
          if(found){currentEntity=found;mode="entity-one";}
          else{currentEntity=null;mode="entity";}}
        else{currentEntity=null;mode="entity";}}
      render();
      panel.scrollIntoView({block:"start"});
    }).catch(function(){bodyEl.innerHTML="<p>The record index could not load.</p>";loadP=null;});
  }
  function init(){
    ensurePanel();attachTypeahead();route();
    window.addEventListener("hashchange",route);
    /* explore view / search sheet may be built after us */
    var tries=0,iv=setInterval(function(){
      tries++;ensurePanel();attachTypeahead();
      if((panel&&document.getElementById("q"))||tries>20)clearInterval(iv);
    },500);
  }
  if(document.readyState==="loading")
    document.addEventListener("DOMContentLoaded",function(){setTimeout(init,800);});
  else setTimeout(init,800);

  window.__atlasFacets339={load:load,loadDetail:loadDetail,filter:filter,
    counts:counts,suggest:suggest,entities:entities,eraBand:eraBand,
    normCountry:normCountry,regionOf:regionOf,stateToHash:stateToHash,
    hashToState:hashToState,emptyState:emptyState,overlayCount:OVERLAY.length,
    _records:function(){return records;}};
})();
