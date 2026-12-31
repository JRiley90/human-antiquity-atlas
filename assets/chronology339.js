/* Atlas v339 Lane 17 — Chronology matrix (staged, apply-ready).
   Rows = Atlas wings (default) or map-register region buckets; columns =
   era bands. The five bands and ranges are the Atlas's existing MAP_ERAS
   convenience bands (assets/app.js), plus one disclosed "After 1600"
   column because dated records run past 1600 and the shipped bands stop
   there. A record is counted in every era its date span overlaps — the
   same overlap rule as the map era scrubber (recInEraRange) — so era
   cells add to more than the dated-record total; the view says so.
   Counts are computed live from the core index (fetched lazily on first
   open, never at boot) plus the 95 overlay records embedded below
   (derived mechanically from v338-fix.js OVERLAY.new; the 3 overlay
   "updates" append claims to existing core records and are not separate
   records). 47 core date spans are corrected by the dating-fix layer
   already shipped in critic25.js / best326.js / v338-fix.js; 9 of those
   corrections remove the numeric span, so those records count as
   undated here, exactly as in Contemporaries. Undated = no numeric
   span in the core index or overlay; undated records are never placed
   in an era cell and their count is disclosed in its own column.
   Region buckets reuse the shipped unlocRegionOf country-text regex;
   a disclosed fallback extension (plain country names that fell into
   Global/Thematic, e.g. United Kingdom, Australia) applies ONLY when
   the shipped regex matches nothing, so no shipped assignment changes.
   Russia and Georgia country text alone does not place a record in one
   bucket (transcontinental / ambiguous), so they stay Global/Thematic.
   Bronze heat scale on cream/ink only. */
(function () {
"use strict";

/* ---- era bands: first five verbatim from MAP_ERAS (app.js) ---- */
var ERAS = [
  { key: "deep",      label: "Deep Time >100ka",          range: [-7000000, -100000], span: "before 100,000 BCE" },
  { key: "palaeoneo", label: "Palaeolithic–Neolithic",    range: [-100000, -3000],    span: "100,000–3,000 BCE" },
  { key: "bronze",    label: "Bronze Age",                range: [-3300, -1200],      span: "3,300–1,200 BCE" },
  { key: "ironclass", label: "Iron Age & Classical",      range: [-1200, 500],        span: "1,200 BCE–500 CE" },
  { key: "late",      label: "Late Antique–Postclassic",  range: [500, 1600],         span: "500–1600 CE" },
  { key: "post1600",  label: "After 1600",                range: [1600, 2100],        span: "1600 CE–today" }
];
var WINGS = [
  ["civilisation", "Civilisation"], ["discovery", "Discovery"],
  ["humans", "Ancient humans"], ["technology", "Tools & technology"],
  ["texts", "Text & script"], ["unresolved", "Unresolved"]
];
var REGIONS = [
  ["africa", "Africa"], ["neareast", "Near East"], ["europe", "Europe"],
  ["asia", "Asia & Oceania"], ["americas", "Americas"],
  ["global", "Global/Thematic"]
];
/* Shipped unlocRegionOf regexes (app.js), country text only: the core
   index holds no place_name, so this can differ from the map register
   where a place name would have decided the bucket. */
var REGION_SHIPPED = [
  ["neareast", /Iraq|Syria|Turkey|Türkiye|Iran|Yemen|Jordan|Saudi|Israel|Palestine|Lebanon|Armenia|Anatolia|Mesopotamia|Levant|Arabia/i],
  ["africa", /Egypt|Sudan|Libya|Nigeria|Ethiopia|Kenya|South Africa|Chad|Cameroon|Mali|Mauritania|Zimbabwe|Zambia|Algeria|Tunisia|Morocco|Nubia|Kush|Africa/i],
  ["europe", /Greece|Italy|Spain|France|Britain|England|Scotland|Wales|Ireland|Germany|Croatia|Bulgaria|Romania|Ukraine|Cyprus|Malta|Portugal|Europe/i],
  ["asia", /China|India|Pakistan|Indonesia|Vietnam|Cambodia|Mongolia|Turkmenistan|Uzbekistan|Kazakhstan|Afghanistan|Nepal|Thailand|Myanmar|Japan|Korea|Papua|Solomon|Vanuatu|Fiji|Samoa|Asia/i],
  ["americas", /United States|Mexico|Peru|Bolivia|Chile|Guatemala|Honduras|Ecuador|Colombia|Brazil|Argentina|Americas|Mesoamerica|Andes/i]
];
/* Fallback extension: consulted only when the shipped regex matches
   nothing. \bOman\b so "Roman"/"Romania" can never match; Guinea only
   at a list boundary so "Papua New Guinea" stays Asia & Oceania. */
var REGION_EXT = [
  ["neareast", /\bOman\b|United Arab Emirates|Bahrain|Qatar|Kuwait|West Bank|Turkiye|Azerbaijan/i],
  ["africa", /Tanzania|Eritrea|Madagascar|Ghana|Namibia|Uganda|Congo|\bNiger\b|Senegal|Gambia|Botswana|Benin|Angola|(?:^|,\s*|;\s*)Guinea\b|Malawi|Côte d.Ivoire|Mozambique|Djibouti/i],
  ["americas", /Canada|Greenland|El Salvador|Bahamas|Costa Rica|Jamaica|Suriname|Uruguay|Cuba|Haiti|Panama|Nicaragua|Paraguay|Venezuela|Guyana|Dominican Republic|Puerto Rico|Belize/i],
  ["europe", /United Kingdom|Denmark|Sweden|Iceland|Serbia|Austria|Poland|Czechia|Czech Republic|Netherlands|Norway|Estonia|Latvia|Lithuania|Belarus|Albania|Bosnia|Switzerland|Hungary|Slovakia|North Macedonia|Finland|Faroe|Gibraltar|Vatican|Moldova|Slovenia|German waters/i],
  ["asia", /Australia|New Zealand|Aotearoa|Philippines|Tonga|Palau|Micronesia|Marshall Islands|Pitcairn|Niue|Cook Islands|French Polynesia|Guam|Timor-Leste|Sri Lanka|Laos|Malaysia|Taiwan|Bangladesh|Tajikistan|Kyrgyzstan|Maldives|Tibetan Plateau|Kamchatka|Siberia|Oceania|Norfolk Island/i]
];
function regionOf(country) {
  var s = country || "", i;
  for (i = 0; i < REGION_SHIPPED.length; i++)
    if (REGION_SHIPPED[i][1].test(s)) return REGION_SHIPPED[i][0];
  for (i = 0; i < REGION_EXT.length; i++)
    if (REGION_EXT[i][1].test(s)) return REGION_EXT[i][0];
  return "global";
}
function isDated(r) { return r.ds != null && r.de != null; }
function inEra(r, era) {
  return isDated(r) && r.ds <= era.range[1] && r.de >= era.range[0];
}
function rowKey(r, mode) { return mode === "regions" ? regionOf(r.country) : r.collection; }
function compute(records, mode) {
  var defs = mode === "regions" ? REGIONS : WINGS;
  var rows = defs.map(function (d) {
    return { key: d[0], label: d[1], cells: ERAS.map(function () { return 0; }),
             undated: 0, dated: 0, total: 0 };
  });
  var byKey = {};
  rows.forEach(function (row) { byKey[row.key] = row; });
  var colTotals = ERAS.map(function () { return 0; });
  var dated = 0, undated = 0, cellSum = 0, maxCell = 0;
  records.forEach(function (r) {
    var row = byKey[rowKey(r, mode)];
    if (!row) return;
    row.total++;
    if (!isDated(r)) { row.undated++; undated++; return; }
    row.dated++; dated++;
    ERAS.forEach(function (era, i) {
      if (inEra(r, era)) {
        row.cells[i]++; colTotals[i]++; cellSum++;
        if (row.cells[i] > maxCell) maxCell = row.cells[i];
      }
    });
  });
  return { mode: mode, rows: rows, colTotals: colTotals, dated: dated,
           undated: undated, total: dated + undated, cellSum: cellSum,
           maxCell: maxCell };
}
function cellRecords(records, mode, key, eraKey) {
  var era = null;
  ERAS.forEach(function (e) { if (e.key === eraKey) era = e; });
  return records.filter(function (r) {
    if (rowKey(r, mode) !== key) return false;
    return eraKey === "undated" ? !isDated(r) : inEra(r, era);
  }).sort(function (a, b) {
    var da = a.ds == null ? Infinity : a.ds, db = b.ds == null ? Infinity : b.ds;
    if (da !== db) return da - db;
    return a.title < b.title ? -1 : a.title > b.title ? 1 : 0;
  });
}

/* [id, title, collection, modern_country, dating_start, dating_end] */
var OVERLAY95 = [["talayotic-menorca","Talayotic Menorca","civilisation","Spain",-1600,-123],["gumelnita-culture","Gumelnița culture","civilisation","Romania and Bulgaria",-4700,-3900],["unetice-culture","Únětice culture","civilisation","Czech Republic, Germany, Austria and Poland",-2200,-1600],["gonur-depe","Gonur Depe","civilisation","Turkmenistan",-2300,-1500],["chenla","Chenla","civilisation","Cambodia and Laos",550,657],["maungaroa-rarotonga","Maungaroa Cultural Landscape, Rarotonga","civilisation","Cook Islands",1300,1823],["khaemwaset-isetnofret-saqqara-shaft-2026","Khaemwaset and Isetnofret sarcophagi shaft, Saqqara","discovery","Egypt",-1292,-1189],["tenea-archaic-temple-cemetery-2026","Archaic two-entrance temple and expanded cemetery at ancient Tenea","discovery","Greece",-600,-480],["colosseum-ghost-inscription-domitian-2026","Colosseum ghost inscription re-read as a Domitian dedication","unresolved","Italy",81,96],["hallan-cemi","Hallan Çemi","civilisation","Türkiye",-9700,-9300],["hassuna-culture","Hassuna culture","civilisation","Iraq",-6000,-5000],["funnel-beaker-culture","Funnel Beaker culture (TRB)","civilisation","Denmark, Germany, Netherlands, Poland, Sweden and Norway (modern states across the TRB area)",-4100,-2800],["lchashen-metsamor-culture","Lchashen-Metsamor culture","civilisation","Armenia (with related material in neighbouring South Caucasus)",-1550,-800],["dian-culture","Dian culture","civilisation","China",-800,-109],["kodumanal","Kodumanal","civilisation","India",-300,300],["dorset-culture","Dorset culture","civilisation","Canada and Greenland",-800,1400],["unguja-ukuu","Unguja Ukuu, Zanzibar","civilisation","Tanzania",550,1100],["satsumon-culture","Satsumon culture","civilisation","Japan",700,1200],["manteno-culture","Manteño culture","civilisation","Ecuador",800,1531],["oneota-culture","Oneota culture","civilisation","United States",1100,1650],["begho","Begho (Hani-Begho)","civilisation","Ghana",1100,1700],["kortik-tepe","Körtik Tepe","civilisation","Türkiye",-9660,-9320],["capsian-culture","Capsian culture","civilisation","Algeria / Tunisia",-9000,-5400],["starcevo-culture","Starčevo culture","civilisation","Serbia / Croatia / Bosnia and Herzegovina / North Macedonia / Kosovo",-6200,-5300],["narva-culture","Narva culture (Narva stage)","civilisation","Estonia / Latvia / Lithuania / Russia / Belarus",-5200,-3900],["ozieri-culture","Ozieri culture","civilisation","Italy",-4200,-2800],["ahar-banas-culture","Ahar-Banas culture","civilisation","India",-3600,-1500],["globular-amphora-culture","Globular Amphora culture","civilisation","Germany / Poland / Ukraine / Moldova",-3100,-2600],["urewe-culture","Urewe culture","civilisation","Rwanda / Burundi / Kenya / Tanzania",-800,700],["karasuk-culture","Karasuk culture","civilisation","Russia",-1400,-800],["koban-culture","Koban culture","civilisation","Russia / Georgia",-1200,-400],["villanovan-culture","Villanovan culture","civilisation","Italy",-1000,-700],["michelsberg-culture","Michelsberg culture","civilisation","Germany / France / Belgium / Netherlands",-4250,-3500],["baden-culture","Baden culture","civilisation","Hungary / Slovakia / Austria / Croatia / Serbia / Romania",-3500,-2900],["jorwe-culture","Jorwe culture","civilisation","India",-1400,-800],["malwa-culture","Malwa culture","civilisation","India",-1700,-1400],["tagar-culture","Tagar culture","civilisation","Russia",-800,-100],["kintampo-tradition","Kintampo Tradition","civilisation","Ghana",-2100,-1400],["wankarani-complex","Wankarani Complex","civilisation","Bolivia",-1800,400],["thulamela","Thulamela","civilisation","South Africa",1447,1643],["jiroft-konar-sandal","Jiroft / Konar Sandal (Halil Rud)","civilisation","Iran",-2880,-2200],["mureybet","Mureybet (Tell Mureybit)","civilisation","Syria",-10150,-7950],["bianfu-cave-denisovans","Bianfu Cave Denisovans","humans","China",-167000,-134000],["salzgitter-lebenstedt-ochre-lissoirs","Salzgitter-Lebenstedt Neanderthal ochre hide-working","discovery","Germany",null,null],["dhofar-nubian-levallois-stalled-expansion","Dhofar Nubian Levallois — a stalled expansion out of Africa","humans","Oman",-109200,-95100],["lynsted-anglo-saxon-die-stamp","Lynsted Anglo-Saxon die stamp","discovery","United Kingdom",570,630],["tashtyk-culture","Tashtyk culture","civilisation","Russia",1,700],["kelteminar-culture","Kelteminar culture","civilisation","Uzbekistan / Turkmenistan",-6000,-3000],["samarra-culture","Samarra culture","civilisation","Iraq / Syria",-5500,-4800],["lengyel-culture","Lengyel culture","civilisation","Hungary / Slovakia / Austria",-4940,-4195],["fatyanovo-balanovo-culture","Fatyanovo-Balanovo culture","civilisation","Russia",-2900,-2050],["srubnaya-culture","Srubnaya (Timber Grave) culture","civilisation","Russia / Ukraine",-1900,-1200],["jeulmun-pottery-period","Jeulmun (Chulmun) pottery period","civilisation","South Korea / North Korea",-8000,-1500],["okhotsk-culture","Okhotsk culture","civilisation","Japan / Russia",401,1200],["machalilla-culture","Machalilla culture","civilisation","Ecuador",-1430,-830],["qohaito","Qohaito (Qoahito) cultural landscape","civilisation","Eritrea",-700,900],["barnham-earliest-fire-making","Barnham — earliest evidence of making fire (Suffolk)","technology","United Kingdom",-400000,-400000],["latnija-malta-hunter-gatherer-sea-voyages","Latnija Cave, Malta — hunter-gatherer sea voyages 8,500 years ago","humans","Malta",null,null],["bete-i-wet-tropical-forest-cote-divoire","Bété I, Côte d'Ivoire — wet tropical forest occupation c.150,000 years ago","humans","Côte d'Ivoire",-150000,-20000],["caleta-huelen-42-spear-throwers","Caleta Huelén 42, Chile — directly dated wooden spear-throwers c.5,000 cal BP","discovery","Chile",-4550,-2050],["deinham-iron-bars-danube","Deinham, Austria — La Tène iron-bar assemblage from the Danube","discovery","Austria",-450,-1],["catacomb-culture","Catacomb culture","civilisation","Ukraine / Russia / Moldova / Romania",-2800,-2000],["pit-comb-ware-culture","Pit-Comb Ware (Comb Ceramic) culture","civilisation","Ukraine and north-eastern Europe (opened evidence centred on Ukraine)",-4900,-3500],["patayan-culture","Patayan (Hakataya) culture","civilisation","United States (Arizona, California, Nevada) and Mexico (Baja California)",700,1900],["chorrera-culture","Chorrera culture","civilisation","Ecuador",-1300,-300],["peiligang-culture","Peiligang culture","civilisation","China",-7000,-5000],["daxi-culture","Daxi culture","civilisation","China",-4500,-3500],["wilton-industry","Wilton industry","civilisation","South Africa and southern Africa",-6000,-2000],["safety-harbor-culture","Safety Harbor culture","civilisation","United States (Florida)",900,1725],["ezero-culture","Ezero culture","civilisation","Bulgaria",-3100,-2500],["baodun-culture","Baodun culture","civilisation","China",-2700,-2000],["zhaigou-loess-highland-shaanxi","Zhaigou, Loess Highland, Shaanxi","civilisation","",-1300,-1050],["sanam-temple-faience-workshop-napata-kush","Sanam Temple faience workshop, Napata, Kush","technology","",null,null],["tapeh-tyalineh-seal-impression-corpus-western-iran","Tapeh Tyalineh seal-impression corpus, western Iran","discovery","",-3000,-2000],["semiyarka-bronze-age-settlement-kazakh-steppe","Semiyarka Bronze Age settlement, Kazakh steppe","civilisation","",-1600,-1600],["melsonby-hoard-north-yorkshire","Melsonby Hoard, North Yorkshire","discovery","",1,100],["unknown-abydos-dynasty-king-s-tomb-anubis-mountain","Unknown Abydos Dynasty king's tomb, Anubis Mountain","discovery","",-1640,-1540],["kach-kouch-farming-settlement-north-west-morocco","Kach Kouch farming settlement, north-west Morocco","civilisation","",-2200,-600],["afanasevo-culture","Afanasevo culture","civilisation","Russia (Altai and Middle Yenisei, southern Siberia)",-3100,-2400],["glazkovo-culture","Glazkovo culture","civilisation","Russia (Cis-Baikal, Siberia)",-2650,-1780],["shangshan-culture","Shangshan culture","civilisation","China",-8000,-6000],["xianrendong-cave","Xianrendong Cave","civilisation","China",-18000,-17000],["kulli-culture","Kulli culture","civilisation","Pakistan",-2600,-1900],["jama-coaque-culture","Jama-Coaque culture","civilisation","Ecuador",-240,1532],["vicus-culture","Vicus culture","civilisation","Peru",-100,700],["kansyore-tradition","Kansyore tradition","civilisation","Kenya, Uganda and Tanzania",-6000,500],["ingombe-ilede","Ingombe Ilede","civilisation","Zambia",1300,1665],["palau-earthworks-babeldaob","Palau earthworks (Babeldaob)","civilisation","Palau",-450,850],["curak-copper-mine-jarmovac-serbia","Curak copper mine, Jarmovac Valley, Serbia","discovery","Serbia",-3800,-3500],["wadi-nafun-collective-tomb-dm28-46-oman","Wadi Nafun collective Neolithic tomb DM28.46, Oman","discovery","Oman",-5000,-4500],["tel-dor-iron-age-ship-cargoes","Tel Dor Iron Age ship cargoes (Dor M, L1, L2)","discovery","Israel",-1100,-600],["san-isidro-bolinas-figurines-el-salvador","San Isidro Bolinas figurines, El Salvador","discovery","El Salvador",-410,-380],["oued-beht-farming-society-morocco","Oued Beht early farming society, Morocco","discovery","Morocco",-3400,-2900],["koskarli-cave-epipalaeolithic-turkiye","Koskarli Cave Epipalaeolithic occupation, Turkiye","discovery","Turkiye",-12900,-12000],["ursoaia-kiln-cucuteni-trypillia-romania","Ursoaia Chalcolithic kiln, Romania","discovery","Romania",-3963,-3651]];
/* Atlas dating-fix layer, verbatim from critic25.js ATLAS_DATING_FIX. */
var DATING_FIX = {"clovis-pre-clovis-debate":[-21050,-10800],"seleucia-on-the-tigris":[-307,215],"etruscans":[-900,-264],"tikopia-polynesian-outlier-sequence":[-900,1800],"mahabharata":[-400,400],"sacsayhuaman-inca-stonework":[900,1536],"senet-egyptian-board-game":[-3100,-332],"damascus-steel":[null,null],"astrolabe-greek-islamic":[null,null],"funan-oc-eo":[1,627],"lejja-iron-smelting":[null,null],"pukara-culture-titicaca":[-500,400],"tiwanaku-pumapunku":[110,1000],"sao-civilisation":[-1800,1800],"meroe-north-cemetery-pyramids":[-270,350],"nok-culture":[-1500,-1],"corleck-head":[1,200],"fremont-culture-change-and-abandonment":[1,1300],"ertebolle-culture":[-5400,-3950],"chan-chan":[850,1470],"maiden-castle-hillfort":[-600,43],"champa-my-son":[192,1832],"xiongnu-confederation":[-209,100],"mali-empire-niani-timbuktu":[1235,1550],"west-mexico-shaft-tomb-tradition":[-300,400],"sarai-nahar-rai":[null,null],"uan-muhuggiag":[-3400,-2700],"co-loa-ancient-citadel":[-300,950],"templo-mayor-of-tenochtitlan":[1325,1521],"nippur":[-5000,800],"akwanshi-ikom-monoliths-cross-river":[null,null],"ngarrabullgan-cave-north-queensland":[null,null],"jubbah-and-shuwaymis":[null,null],"fort-rock-cave-oregon":[-8450,-7150],"xinglongwa-culture-xinglonggou-chahai":[-6350,-5450],"sintashta-chariots":[-2050,-1750],"upano-valley-garden-urbanism":[-500,600],"pech-merle-cave-and-the-spotted-horses":[-27050,-14050],"hoyo-negro-and-naia":[-11050,-10050],"manis-mastodon-bone-point":[-12045,-11840],"hjortspring-boat":[-381,-161],"dur-sharrukin":[-717,-705],"tomb-of-fu-hao":[-1200,-1200],"wrangel-island":[-2000,-1400],"great-serpent-mound":[null,null],"solutrean-hypothesis-clovis-origins":[null,null],"meadowcroft-rockshelter":[-14000,-6060]};

function normalizeCore(d) {
  var cols = d.columns, ix = {};
  cols.forEach(function (c, i) { ix[c] = i; });
  return d.records.map(function (row) {
    var r = { id: row[ix.id], title: row[ix.title],
              collection: d.collections[row[ix.collection]],
              country: row[ix.modern_country],
              ds: row[ix.dating_start], de: row[ix.dating_end], src: "core" };
    var fix = DATING_FIX[r.id];
    if (fix) { r.ds = fix[0]; r.de = fix[1]; }
    return r;
  });
}
function overlayRecords() {
  return OVERLAY95.map(function (t) {
    return { id: t[0], title: t[1], collection: t[2], country: t[3],
             ds: t[4], de: t[5], src: "overlay" };
  });
}

var api = { ERAS: ERAS, WINGS: WINGS, REGIONS: REGIONS, regionOf: regionOf,
            compute: compute, cellRecords: cellRecords,
            normalizeCore: normalizeCore, overlayRecords: overlayRecords,
            OVERLAY95: OVERLAY95, DATING_FIX: DATING_FIX };
if (typeof module !== "undefined" && module.exports) { module.exports = api; }
if (typeof document === "undefined") return;
window.__atlasChronology339 = api;

/* ---------------- browser layer (deferred, zero boot fetch) ---------------- */
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function n(x) { return Number(x || 0).toLocaleString("en-GB"); }
function yr(y) {
  if (y == null) return "no numeric span recorded";
  return y < 0 ? n(Math.abs(y)) + " BCE" : n(y) + " CE";
}
function spanLabel(r) {
  if (!isDated(r)) return yr(null);
  return yr(r.ds) + (r.de !== r.ds ? " – " + yr(r.de) : "");
}
var records = null, recordsP = null, mode = "wings", dlg = null, lastFocus = null;
function loadRecords() {
  if (records) return Promise.resolve(records);
  if (recordsP) return recordsP;
  recordsP = fetch("assets/data/atlas-core-index.json?v=" +
                   encodeURIComponent(window.__ATLAS_BUILD_ID || ""))
    .then(function (r) { if (!r.ok) throw new Error("core index " + r.status); return r.json(); })
    .then(function (d) {
      records = normalizeCore(d).concat(overlayRecords());
      return records;
    })
    .catch(function (e) { recordsP = null; throw e; });
  return recordsP;
}
function style() {
  if (document.getElementById("c339-style")) return;
  var st = document.createElement("style");
  st.id = "c339-style";
  st.textContent =
    ".c339-dlg{width:min(960px,96vw);max-height:92dvh;overflow:auto;padding:0;" +
    "border:1px solid var(--line2,rgba(207,162,91,.38));border-radius:16px;" +
    "background:var(--panel,#171310);color:var(--ink,#f3ead8)}" +
    ".c339-dlg::backdrop{background:rgba(10,8,5,.72)}" +
    ".c339-wrap{padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px))}" +
    ".c339-head{display:flex;align-items:flex-start;gap:12px}" +
    ".c339-head h2{margin:0;font-size:1.35rem;line-height:1.2;flex:1}" +
    ".c339-close{min-width:44px;min-height:44px;padding:10px 14px;border-radius:10px;" +
    "border:1px solid var(--line2,rgba(207,162,91,.38));background:var(--panel2,#201a14);" +
    "color:var(--ink,#f3ead8);cursor:pointer;font-size:15px}" +
    ".c339-note{color:var(--ink2,#cbbfa5);line-height:1.5;font-size:.92rem}" +
    ".c339-toggle{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}" +
    ".c339-toggle button{min-height:44px;padding:10px 16px;border-radius:999px;cursor:pointer;" +
    "border:1px solid var(--line2,rgba(207,162,91,.38));background:var(--panel2,#201a14);" +
    "color:var(--ink,#f3ead8);font-size:15px}" +
    ".c339-toggle button[aria-pressed='true']{background:rgba(207,162,91,.9);color:#171310;font-weight:700}" +
    ".c339-scroll{overflow:auto;max-height:min(54dvh,560px);overscroll-behavior:contain;" +
    "-webkit-overflow-scrolling:touch;border:1px solid var(--line,rgba(207,162,91,.16));border-radius:12px}" +
    ".c339-table{border-collapse:separate;border-spacing:0;min-width:100%}" +
    ".c339-table caption{text-align:left;padding:8px;color:var(--ink2,#cbbfa5);font-size:.85rem}" +
    ".c339-table td{padding:2px}" +
    ".c339-colhead{position:sticky;top:0;z-index:3;background:var(--panel2,#201a14);" +
    "color:var(--ink,#f3ead8);font-size:.8rem;line-height:1.25;padding:8px 6px;" +
    "min-width:78px;max-width:110px;vertical-align:bottom;text-align:center;border-radius:8px}" +
    ".c339-colhead small{display:block;color:var(--ink3,#9a8f7d);font-weight:400;margin-top:2px}" +
    ".c339-rowhead{position:sticky;left:0;z-index:2;background:var(--panel2,#201a14);" +
    "color:var(--ink,#f3ead8);font-size:.85rem;line-height:1.25;padding:8px;" +
    "min-width:104px;max-width:132px;text-align:left;border-radius:8px}" +
    ".c339-rowhead small{display:block;color:var(--ink3,#9a8f7d);font-weight:400;margin-top:2px}" +
    ".c339-corner{position:sticky;left:0;top:0;z-index:4}" +
    ".c339-cell{min-width:56px;min-height:44px;width:100%;height:100%;padding:10px 6px;" +
    "border:1px solid var(--line,rgba(207,162,91,.16));border-radius:8px;cursor:pointer;" +
    "font-size:16px;font-variant-numeric:tabular-nums}" +
    ".c339-cell[disabled]{cursor:default;opacity:.55}" +
    ".c339-undated{border-left:3px dashed rgba(207,162,91,.55)}" +
    ".c339-total{font-weight:700;color:var(--ink,#f3ead8);text-align:center;padding:8px 6px;" +
    "font-variant-numeric:tabular-nums}" +
    ".c339-legend{display:flex;align-items:center;gap:8px;margin:10px 2px;" +
    "color:var(--ink2,#cbbfa5);font-size:.82rem}" +
    ".c339-grad{flex:0 1 160px;height:12px;border-radius:6px;border:1px solid var(--line,rgba(207,162,91,.16));" +
    "background:linear-gradient(90deg,rgba(207,162,91,.08),rgba(207,162,91,.9))}" +
    ".c339-list{margin:12px 0 0;padding:0;list-style:none}" +
    ".c339-list li{border-top:1px solid var(--line,rgba(207,162,91,.16));padding:8px 2px}" +
    ".c339-list a,.c339-list button.c339-open{color:var(--ink,#f3ead8);font-size:15px;" +
    "background:none;border:0;padding:6px 0;min-height:44px;text-align:left;cursor:pointer;" +
    "text-decoration:underline;text-underline-offset:3px}" +
    ".c339-meta{display:block;color:var(--ink3,#9a8f7d);font-size:.82rem;line-height:1.4}" +
    ".c339-more{min-height:44px;padding:10px 16px;margin-top:10px;border-radius:10px;cursor:pointer;" +
    "border:1px solid var(--line2,rgba(207,162,91,.38));background:var(--panel2,#201a14);" +
    "color:var(--ink,#f3ead8);font-size:15px}" +
    ".c339-dlg button:focus-visible,.c339-dlg a:focus-visible{outline:3px solid #e8c877;outline-offset:2px}";
  document.head.appendChild(st);
}
function heat(count, maxCell) {
  if (!count) return "background:transparent;color:var(--ink3,#9a8f7d)";
  var t = Math.sqrt(count / Math.max(1, maxCell));
  var alpha = (0.10 + 0.80 * t).toFixed(3);
  return "background:rgba(207,162,91," + alpha + ");color:" +
         (t >= 0.55 ? "#171310" : "var(--ink,#f3ead8)") +
         (t >= 0.55 ? ";font-weight:700" : "");
}
function renderMatrix(m) {
  var h = '<div class="c339-scroll" tabindex="0" aria-label="Chronology matrix, scrollable">' +
    '<table class="c339-table"><caption>' +
    (m.mode === "regions"
      ? "Dated records by region bucket and era. Scroll sideways for later eras; row and era headings stay in place."
      : "Dated records by Atlas wing and era. Scroll sideways for later eras; row and era headings stay in place.") +
    '</caption><thead><tr><th class="c339-rowhead c339-corner" scope="col">' +
    (m.mode === "regions" ? "Region" : "Wing") + "</th>";
  ERAS.forEach(function (era) {
    h += '<th class="c339-colhead" scope="col">' + esc(era.label) +
         "<small>" + esc(era.span) + "</small></th>";
  });
  h += '<th class="c339-colhead c339-undated" scope="col">Undated' +
       "<small>no numeric span recorded</small></th></tr></thead><tbody>";
  m.rows.forEach(function (row) {
    h += '<tr><th class="c339-rowhead" scope="row">' + esc(row.label) +
         "<small>" + n(row.dated) + " dated · " + n(row.total) + " total</small></th>";
    row.cells.forEach(function (count, i) {
      h += '<td><button type="button" class="c339-cell" style="' + heat(count, m.maxCell) + '"' +
           (count ? "" : " disabled") +
           ' data-c339-row="' + esc(row.key) + '" data-c339-era="' + ERAS[i].key + '"' +
           ' aria-label="' + esc(row.label + ", " + ERAS[i].label + ": " + n(count) +
             " dated records" + (count ? ". Tap to list them." : "")) + '">' +
           n(count) + "</button></td>";
    });
    h += '<td><button type="button" class="c339-cell c339-undated" ' +
         'style="background:transparent;color:var(--ink2,#cbbfa5)"' +
         (row.undated ? "" : " disabled") +
         ' data-c339-row="' + esc(row.key) + '" data-c339-era="undated"' +
         ' aria-label="' + esc(row.label + ", undated: " + n(row.undated) +
           " records with no numeric span recorded" +
           (row.undated ? ". Tap to list them." : "")) + '">' +
         n(row.undated) + "</button></td></tr>";
  });
  h += '<tr><th class="c339-rowhead" scope="row">All ' +
       (m.mode === "regions" ? "regions" : "wings") +
       "<small>" + n(m.dated) + " dated · " + n(m.total) + " total</small></th>";
  m.colTotals.forEach(function (count) {
    h += '<td class="c339-total">' + n(count) + "</td>";
  });
  h += '<td class="c339-total c339-undated">' + n(m.undated) + "</td></tr>";
  h += "</tbody></table></div>";
  h += '<div class="c339-legend"><span>Fewer dated records</span>' +
       '<span class="c339-grad" aria-hidden="true"></span><span>More</span></div>';
  return h;
}
function summaryHtml(m) {
  return "<p class=\"c339-note\"><strong>" + n(m.dated) + " dated</strong> and <strong>" +
    n(m.undated) + " undated</strong> of <strong>" + n(m.total) +
    " records</strong> (core index plus the 95 newly added overlay records). " +
    "Only dated records are placed in era cells. A record whose span crosses " +
    "several eras is counted in each era it overlaps, so the era cells add to " +
    n(m.cellSum) + ", not " + n(m.dated) + ". Era bands are Atlas convenience " +
    "bands, not period definitions, and neighbouring bands overlap at their " +
    "edges. Tap any cell to list its records.</p>";
}
function notesHtml() {
  return '<p class="c339-note">Dating is the numeric span in the core index or ' +
    "overlay layer, with the Atlas dating-fix corrections already used by " +
    "Contemporaries applied (47 spans corrected; 9 become undated). " +
    "“Undated” here means no numeric span is recorded there — it does not " +
    "prove no date is known anywhere. Region buckets come from modern-country " +
    "text (the same buckets as the map register, plus plain country names " +
    "that used to fall into Global/Thematic); Asia &amp; Oceania is one bucket, " +
    "and Russia or Georgia country text alone stays in Global/Thematic " +
    "because it does not place a record in a single region. Wing rows are " +
    "exact. Counts describe what the Atlas holds, not how much survives " +
    "from each era or place.</p>";
}
function render() {
  var body = dlg.querySelector(".c339-body");
  var m = compute(records, mode);
  body.innerHTML =
    '<div class="c339-toggle" role="group" aria-label="Matrix rows">' +
    '<button type="button" data-c339-mode="wings" aria-pressed="' + (mode === "wings") + '">By wing</button>' +
    '<button type="button" data-c339-mode="regions" aria-pressed="' + (mode === "regions") + '">By region</button></div>' +
    summaryHtml(m) + renderMatrix(m) +
    '<div class="c339-celllist" aria-live="polite"></div>' + notesHtml();
}
function renderCellList(rowKey, eraKey, showAll) {
  var list = cellRecords(records, mode, rowKey, eraKey);
  var defs = mode === "regions" ? REGIONS : WINGS;
  var rowLabel = rowKey, eraLabel = "Undated";
  defs.forEach(function (d) { if (d[0] === rowKey) rowLabel = d[1]; });
  ERAS.forEach(function (e) { if (e.key === eraKey) eraLabel = e.label + " (" + e.span + ")"; });
  var shown = showAll ? list : list.slice(0, 60);
  var h = "<h3>" + esc(rowLabel) + " · " + esc(eraLabel) + " — " + n(list.length) +
          (eraKey === "undated" ? " undated records" : " dated records") + "</h3>";
  if (!list.length) h += '<p class="c339-note">No records in this cell.</p>';
  h += '<ul class="c339-list">' + shown.map(function (r) {
    var meta = '<span class="c339-meta">' + esc(spanLabel(r)) +
      (r.country ? " · " + esc(r.country) : "") +
      (r.src === "overlay" ? " · newly added record" : "") + "</span>";
    if (r.src === "overlay")
      return '<li><button type="button" class="c339-open" data-c339-overlay="' +
             esc(r.id) + '">' + esc(r.title) + "</button>" + meta + "</li>";
    return '<li><a href="#/record/' + esc(r.id) + '" data-c339-record="' +
           esc(r.id) + '">' + esc(r.title) + "</a>" + meta + "</li>";
  }).join("") + "</ul>";
  if (!showAll && list.length > shown.length)
    h += '<button type="button" class="c339-more" data-c339-showall="1">Show all ' +
         n(list.length) + " records</button>";
  var host = dlg.querySelector(".c339-celllist");
  host.innerHTML = h;
  host.setAttribute("data-c339-row", rowKey);
  host.setAttribute("data-c339-era", eraKey);
}
function ensureDlg() {
  if (dlg) return dlg;
  style();
  dlg = document.createElement("dialog");
  dlg.className = "c339-dlg";
  dlg.setAttribute("aria-label", "Chronology matrix");
  dlg.innerHTML = '<div class="c339-wrap"><div class="c339-head">' +
    "<h2>Chronology matrix</h2>" +
    '<button type="button" class="c339-close">Close ✕</button></div>' +
    '<div class="c339-body"><p class="c339-note">Loading the record index…</p></div></div>';
  document.body.appendChild(dlg);
  dlg.querySelector(".c339-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) { dlg.close(); return; }
    var modeBtn = e.target.closest && e.target.closest("[data-c339-mode]");
    if (modeBtn) { mode = modeBtn.getAttribute("data-c339-mode"); render(); return; }
    var cell = e.target.closest && e.target.closest("[data-c339-row][data-c339-era]");
    if (cell && cell.classList.contains("c339-cell")) {
      renderCellList(cell.getAttribute("data-c339-row"),
                     cell.getAttribute("data-c339-era"), false);
      var host = dlg.querySelector(".c339-celllist");
      if (host && host.scrollIntoView) host.scrollIntoView({ block: "nearest" });
      return;
    }
    if (e.target.closest && e.target.closest("[data-c339-showall]")) {
      var h2 = dlg.querySelector(".c339-celllist");
      renderCellList(h2.getAttribute("data-c339-row"),
                     h2.getAttribute("data-c339-era"), true);
      return;
    }
    var ov = e.target.closest && e.target.closest("[data-c339-overlay]");
    if (ov) {
      var id = ov.getAttribute("data-c339-overlay");
      dlg.close();
      if (window.__atlasV332 && window.__atlasV332.open) window.__atlasV332.open(id);
      else location.hash = "#/record/" + id;
      return;
    }
    if (e.target.closest && e.target.closest("[data-c339-record]")) dlg.close();
  });
  dlg.addEventListener("close", function () {
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
  return dlg;
}
function openMatrix() {
  lastFocus = document.activeElement;
  ensureDlg();
  if (!dlg.open) dlg.showModal();
  var body = dlg.querySelector(".c339-body");
  if (records) { render(); return; }
  body.innerHTML = '<p class="c339-note">Loading the record index…</p>';
  loadRecords().then(render).catch(function () {
    body.innerHTML = '<p class="c339-note">The record index could not be loaded, ' +
      "so the matrix cannot be counted honestly right now.</p>" +
      '<button type="button" class="c339-more" data-c339-retry="1">Try again</button>';
    var retry = body.querySelector("[data-c339-retry]");
    if (retry) retry.addEventListener("click", openMatrix);
  });
}
api.open = openMatrix;

/* Entry point: More sheet, directly after Compare. Idempotent; the
   observer disconnects once injected or after 15s, whichever is first. */
function injectEntry() {
  if (document.querySelector("[data-c339-entry]")) return true;
  var list = document.querySelector(".more-list");
  if (!list) return false;
  var compare = list.querySelector('[data-academic="compare"]');
  if (!compare) return false;
  var btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("data-c339-entry", "1");
  btn.innerHTML = "Chronology matrix<small>Dated records by wing or region " +
                  "and era — undated counted, never hidden</small>";
  btn.addEventListener("click", function () {
    if (window.__atlasCloseSheets) window.__atlasCloseSheets();
    openMatrix();
  });
  compare.parentNode.insertBefore(btn, compare.nextSibling);
  return true;
}
if (!injectEntry() && typeof MutationObserver !== "undefined") {
  var obs = new MutationObserver(function () { if (injectEntry()) obs.disconnect(); });
  obs.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(function () { obs.disconnect(); injectEntry(); }, 15000);
}
})();
