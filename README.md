# The Antiquity Compendium: The Old World Vault (Omnia Antiqua)

**Live public version: https://jriley90.github.io/human-antiquity-atlas/**

An evidence-based atlas of the ancient world. Every claim carries an evidence
label and its sources; what is known, disputed and unknown is labelled, never
harmonised away. Provisional and partial where labelled — this is not a
scholarly edition and does not claim to be one.

## Current version and counts (single truth)

- **Version: v5.24.0-v386** (2 January 2027). `VERSION.txt` in this package is
  the version truth for the package; the live site's own `VERSION.txt` is the
  truth for what is actually live.
- **2,600 records · 25,555 graded claims**
  (2,038 main-collection records + 562 newly added records).
- Wings: **I Civilisation 875 · II Discoveries 624 · III Ancient humans 219 ·
  IV Tools & technology 246 · V Texts & scripts 245 · VI Unresolved 391**
  (875 + 624 + 219 + 246 + 245 + 391 = 2,600).
- Claim-count reconciliation: the per-record claim files sum to 25,549
  (23,454 main collection + 2,095 newly added); the headline 25,555 adds the
  6 merged-duplicate supplement claims preserved on the Afanasievo record.
  Both numbers are shown so neither has to be taken on trust.
- Photographs in the swipe deck: 1,909. Texts: 10,877 reader items
  (10,693 readable, 184 catalogue/link-only).

## What is live, what is in-app, what this package is

Three different things have shared one name, so they are separated here:

1. **Live (public):** the GitHub Pages site above. This is the version anyone
   in the world can open and share. It changes only when a package is pushed
   to the `human-antiquity-atlas` repository and GitHub Pages rebuilds.
2. **This package:** the static source that mirrors to that live site
   (`index.html`, the six `wing-*.html` pages, `assets/`, `sitemap.xml`,
   `feed.xml`, `manifest.webmanifest`, `robots.txt`). A package sitting in a
   folder or a zip is **not** live until it is pushed and the live
   `VERSION.txt` shows its version.
3. **In-app (private):** the Muse app build Jake uses on his phone. It is a
   separate surface, may be ahead of or behind the live site, and its share
   link is not the public version. "Loaded in-app" never means "live".

Per-record static pages under `records/` (oldest first, generated in
increments from package data, each linking back to its app record) are being
added for discoverability; `sitemap-records.xml` lists the generated pages.
Until `records/` is pushed, those URLs are staged, not live.

## Evidence rules (unchanged in every version)

- Grades are strict and per-claim: Established, Strongly Supported,
  Provisional, Disputed, Hypothesis, Unknown, Retracted, Superseded. A record
  is never stronger than its claims, and discrepancies are shown, not merged.
- Undeciphered scripts: sign shapes only — no reading is presented as fact.
- Images: exact, lawfully reusable photographs with credit and licence, or an
  honest plate saying no such photograph is shown. NonCommercial-licence
  images are not displayed in the public package (see the NC appendix below).
- Nothing is invented: no discoveries, dates, translations or coordinates
  without an opened source behind them.

---

## Build history (historical — read before quoting any line below)

Everything below this heading is a dated build log. Entries describe
**private in-app builds at the time they were written**; their "NOT
published / NOT shared / NOT GitHub" lines were true of those builds on those
dates and are **not** the current publication status. Current status is the
head of this README only. Counts in old entries are the counts of their day
and are superseded by the single truth above. The log is kept verbatim,
including its old headings, so the record of how the Compendium grew is not
rewritten.

# The Antiquity Compendium: The Old World Vault (Omnia Antiqua) — v5.15.0-v371

v371 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +20 records (18 READY ESTABLISHED + Jeju PROVISIONAL 9,522 vs 18,846 ha + Koguryo PROVISIONAL 63 vs 30 tombs, both shown never harmonised; 13 Civilisation + 4 Tools & technology + 3 Discoveries; all pin-null HOLD, honest plates; Meiji wartime-labour flag kept) = 2,442 records, 25,081 claims; wings 783/584/210/239/238/388; map 815 plotted + 1,627 no pin; +20 Met CC0 photographs, each object page opened and Object Number verified, guards verbatim. Product blockers fixed: All-sections sheet full-height own-scroll opens at top with bottom nav visible, record sheet opaque/visible/Close sticky, inspector photo fills stage with compact controls and credit at rest, hero box reserved (no shift), wing nav wraps at 44px, map caption below canvas, white surfaces darkened. Version v5.15.0-v371.

2,422 records unchanged (wings 770+581+210+235+238+388=2,422). v370 phone-fault round: no splash/loading screen (first paint is Home, first tap works), museum inspector (full-bleed centred photograph on an ambient backdrop, no white bubbles/toasts, close/prev/next/zoom − Reset +/Loupe/Info, credit+licence inside collapsed Info only), five-tab nav Home/Map/Timeline/Texts/All sections with Find your way + All sections directory, breadcrumb layer killed, header logo inner dropped, Back walks the real chain, white/cream surfaces killed systemically, Writing Lab vs Texts separated, Evidence Charter + Newly added routed with unique hashes, wing pages carry the five tabs, search decluttered, Map/Timeline/Connections content-first, essay walls trimmed, heading = label on every part. NOT published/shared/GitHub in this build.

2,422 records (2,038 main collection + 384 newly added) · 25,021 graded claims. Wings: Civilisation 770 · Discoveries 581 · Ancient humans 210 · Tools & technology 235 · Texts & scripts 238 · Unresolved 388. Map: 815 plotted + 1,607 no pin = 2,422. Golden Valley face. NOT published to GitHub in this build.

v367 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +20 records (19 READY ESTABLISHED + Old Town of Ávila PROVISIONAL labelled, 87 vs 82 towers shown) = 2,422 records, 25,021 claims; +14 pins (2 READY Durham/Plantin-Moretus + 12 PROVISIONAL-labelled Canterbury/Venice/Florence/Prague/Matera/Siena/Segovia/Brugge/Kinderdijk/Carcassonne/Lorsch/Nessebar) = 815 plotted, 14 pins HOLD unplotted + all 20 new pin-null; +8 licence-first texts (Eusebius extract, Arthashastra, Euclid partial, Pliny, Horace partial, Einhard/Notker, Utopia Burnet, Panchatantra Ryder; 84 listed); +20 Met CC0 photographs, each object page opened and Object Number verified. Product P0: invisible-text contrast token pass + gate sampler, timeline duration wrap, sheet layering/scroll-lock/visible close, home height round-trip reset. Version v5.11.0-v367.

v366 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +20 records (17 READY ESTABLISHED — Amiens, Chartres, Mont-Saint-Michel, Carcassonne, Durham, Canterbury, Venice, Florence, Prague, Rhodes, Matera, Toledo, Santiago, Brugge, Plantin-Moretus Texts, Kinderdijk + Struve Technology — + Meteora, Siena, Segovia PROVISIONAL labelled with their discrepancies shown) = 2,402 records, 24,961 claims; +8 pins (3 READY Cologne/Malbork/Ghadames + 5 PROVISIONAL-labelled Maulbronn/Kutna Hora/Gadara/Bostra/Lugo) = 801 plotted, 17 pins HOLD unplotted + all 20 new pin-null; +8 licence-first PD texts (Geoffrey extract, Nennius, Froissart selection, Decameron Payne, Quixote Ormsby both volumes, Rabelais Urquhart/Motteux, Sakuntala Monier-Williams verse+prose, Katha Sarit Sagara Tawney; 76 listed, no doubles vs 68, 14 HOLD traps out); +20 Met CC0 photographs with untrimmed guards. Product P0: sticky jump-row occlusion killed, home recomposed face->wings->featured->explore doors->12-card new teaser (browse grid + full newly-added + photos/guide/journeys behind doors, all searchable/reachable), Texts nav in-app, wing-page stale 2,362/229 fixed, inspector opens plate/grade/date/place first with scroll reset; white islands dark-tokened, header clip fixed, contrast raised. Cinematic P0: iteration-cap allowlist, animated filter/box-shadow banned, IO/visibility pause, <=2 infinite transform/opacity beats per view, distinct beats map/timeline/graph/texts/record/search, reduced-motion 0. Version v5.10.0-v366.

v365 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +20 READY records (Speyer, Lorsch, Bamberg, Quedlinburg, Regensburg, Hildesheim, Rammelsberg/Goslar/Upper Harz technology, Maulbronn, Cologne, Lübeck, Stralsund/Wismar, Salzburg, Kraków, Toruń, Malbork, Split/Diocletian, Dubrovnik, Kutná Hora, Český Krumlov, Nessebar) = 2,382 records, 24,901 claims; +2 PROVISIONAL pins (Somapura discrepancy shown, Assos weak-source) = 793 plotted, 32 pins HOLD unplotted incl. all 20 new records; +8 licence-first PD texts (Vitruvius Morgan, Ammianus Yonge surviving-books-labelled, Dante Longfellow verse-labelled, Machiavelli Marriott, Chaucer Skeat Middle English, Nibelungenlied Armour prose, Alberuni's India Sachau, Masudi Sprenger Vol. I only; 68 listed, no doubles vs 60); +20 Met CC0 photographs with untrimmed guards. Product fixes: timeline drawer and reader-sheet white islands closed at the root-cause specificity, map canvas dark umber/gold, compact six-wing index with counts directly under the Golden Valley face (wings no longer ~15 screens down), jump row wraps in full, distinct cinematic beat per surface (map cluster glow, timeline band sweep, texts shelf glow, wing-page motion), timeline axis years at true era-anchor positions with band-count arithmetic behind a toggle, graph node name labels, texts shelf naming. Version v5.09.0-v365.

v364 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +40 records (v363 staged 20 — 16 READY + Uthina/Rajgir/Argos/Jiangzhai PROVISIONAL labelled — plus v364 20 READY: Verona, Maison Carrée, Asklepieion of Kos, Nicopolis ad Istrum, Philippopolis basilica, Caričin Grad, Carnuntum, Stratonikeia, Assos, Korykos, Bet She'an, Ghadamès, El Jem, Ghirza, Lugo walls, Xanten Limes, Vaishali, Vikramshila, Somapura, Shushtar) = 2,362 records, 24,841 claims; +25 map pins (3 ready + 16 provisional labelled triangles with precision/component text + 6 sourced v364 pins; Failaka HOLD unplotted, conflict shown on the record) = 791 plotted; +8 licence-first PD texts (Xenophon Hellenica Dakyns, Lucretius Munro prose-labelled, Apuleius Adlington 1566, Epictetus Long selection-labelled, Cicero De Officiis Miller, Pausanias Frazer Vol. I, Marco Polo Yule/Cordier, Song of Roland Scott Moncrieff; 60 listed, no doubles vs 52); +40 Met CC0 photographs (v363 + v364 lanes) with untrimmed guards. Product BLOCKERs fixed: Golden Valley face promoted to the first viewport as the animated push-in hero (square logo demoted to header/footer mark), invisible cream-on-white text killed on timeline PeriodO/minicards/drawer, inspector grade panel, close-looking sheet, home grade pills and stats, sustained cinematic motion on map/timeline/graph/texts/inspector/wing cards with legacy torch deleted and reduced-motion off, wing cards show the same totals as hero pills incl. newly added, map canvas recoloured dark umber/gold. Version v5.08.0-v364.

v363 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): Golden Valley combined face (Jake: face 3 Golden Map most, 2 One Valley also; Six Strata brick rejected) — animated hero face-golden-valley.webp slow push-in + glow, logo-golden-valley mark boot/header/footer/charter/wing pages/sw/icon/og, logo-strata refs 0. Counts unchanged from v362: 2,322 records, 24,649 claims. Version v5.07.0-v363.

v362 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +20 records (18 Civilisation, 2 Discoveries; 9 READY — Dokki Gel, Mustis, Tiermes, Cástulo, Claros, Anemurium, Terqa, Gadara, Bostra — + 11 PROVISIONAL labelled; Gadara pin held, UTM only) = 2,322 records, 24,649 claims; +22 map pins (4 ready + 18 provisional labelled triangles with precision text incl. Thapsus/Tiddis/Pupput/Saldae; Hippo Regius HOLD — snippet-only coordinate conflicting ~1.5 km, conflict shown on the record, unplotted; Banasa/Garni/Stobi/Gamzigrad-Romuliana/Durankulak/Manda/Soluntum HOLD unplotted) = 766 plotted; +8 licence-first PD texts (Tacitus Annals Church & Brodribb survival-labelled, Suetonius, Ovid Metamorphoses Riley, Hesiod Evelyn-White, Song Celestial Arnold, Book of the Dead Budge partial-labelled, Kalevala compilation-labelled, Arrian Chinnock; 52 listed, no doubles vs 44); +20 Met CC0 photographs with untrimmed guards, accession+credit in caption, data attributes and inspector plaque. Product blockers fixed: invisible cream-on-white text killed (#v330-close, .mfh-strip, Full plate details, map legend, timeline drawer/caption, honest-plate cards), search sheet visible-by-default with watchdog, one dark page ground, finite entry motion in all parts with reduced-motion off, home newly-added rail door + jump-row fade, timeline axis labels, graph names strip, texts shelf cards with reader voice (no audit jargon), exact-name search first (Lilybaeum), chip/mz clipping inside 390. Version v5.06.0-v362.

v361 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +20 records (15 Civilisation, 5 Discoveries; 14 READY + 6 PROVISIONAL labelled — Banasa, Caesarea Mauretaniae, Hippo Regius, Tamuda, Lilybaeum, Conimbriga; Banasa upgraded from v360 HELD to PROVISIONAL only) = 2,302 records, 24,552 claims; +33 map pins (10 ready + 23 provisional labelled triangles with precision text; Garni/Stobi/Gamzigrad-Romuliana/Durankulak/Manda/Soluntum HOLD unplotted) = 744 plotted; +11 licence-first PD texts wired of 13 staged (Dhammapada and Tao Teh King already listed — not double-wired; 44 listed; Gilbert Murray/Livy-Foster/modern Tao translations HOLD out); +20 Met CC0 photographs with verbatim guards, accession+credit in inspector plaque. Product blockers fixed: reveal never hides in-viewport content (opacity end-state + watchdog), malformed map-tools CSS repaired (dark pills, text-fill AA), search answers core records in-sheet with honest empty state on a dark sheet, graph first in viewport with reserved height, one finite motion system in all parts (legacy infinite killed, reduced-motion off), dark surfaces throughout (search/inspector plaque/cite/graph centre/timeline/wing cards), one count truth everywhere, brand line legible, wing jump row under hero, inspector/caption voice cleaned. Version v5.05.0-v361.

v360 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +19 records (15 Civilisation, 4 Discoveries; 18 READY + Tauromenium PROVISIONAL labelled, Banasa HELD source-upgrade-required and absent; duplicate-lane superseded set not used; Hieron 475/476 BC conflict flagged on Catana/Leontini, not merged) = 2,282 records, 24,474 claims; +18 map pins (9 ready + 9 provisional labelled triangles with precision text, Lychnidos/Ingombe Ilede/Syracuse-Pantalica HOLD unplotted) = 711 plotted; +8 licence-first PD texts staged, Wilson anthology wired per-work (Mencius/Shi-King/Sorrows of Han; Analects/Fa-Hien not double-wired; 33 listed; Sun Tzu/Tacitus/Bede/Enchiridion/Politics HOLD out); +20 Met CC0 photographs with verbatim guards, accession+credit in inspector plaque. Complementary texts-map-v360 staging NOT integrated (future pool). Product P0: one motion system with watchdog and no blank content, header Back unclipped/Search right, real graph/map in first viewport with readable labels, dark controls, AA Edition links, wing pills are links, debug leftovers removed at source, reduced-motion live toggle. Version v5.04.0-v360.

v359 (1 Jan 2027, private in-app build, NOT published/shared/GitHub): +16 records (13 Civilisation, 3 Discoveries; Filitosa/Mactaris/Cucuruzzu/Soluntum HELD source-upgrade-required, Ammaedara PROVISIONAL labelled) = 2,263 records, 24,400 claims; +18 map pins (11 ready + 7 provisional labelled, Durankulak/Manda HOLD unplotted) = 693 plotted; +8 licence-first PD texts (23 total); +20 Met CC0 photographs with verbatim guards. Gemini previous-build FAIL fixes: one cinematic motion system all parts + reduced-motion, header unclipped, dark ancient modals, debug dumps hidden, AA credits/pills, wing order I II III IV V VI in DOM, overlay records findable by name in search. Version v5.03.0-v359.

v359 (1 Jan 2027, private quick fix, NOT published): six-wing cards below the hero keyed by wing — Discoveries 564 and Ancient humans 210 were swapped by a positional count patcher; card aria counts and collection-chip newly-added splits now match wing totals 619/564/210/229/237/388 = 2,263; claim caps labelled main-collection; copy-link controls hidden inside an embedded frame where the copied address is dead, kept standalone. Version v5.03.0-v359.

---


v351 (1 Jan 2027, private pilot, NOT loaded, NOT published): Gemini v350 FAIL 18 faults fixed — routes Lab/Sources/Wings/Inspector capture+real, Texts opacity, brand/hero/in-brief contrast, counts single truth 2,263 (583/551/205/227/236/386), hero loaded, badges unrotated, Ipuwer Provisional, canonical citations, graph/timeline/map labelled (fake v350 constellation/era bars hidden), mobile brand, magnifier badge, recent-search/audit jargon, wing chrome/counts, white blocks. Entirety atlas-entirety-v351 for Gemini re-audit before Jake pilot.

# Antiquity Compendium v351 (v5.03.0-v359, data pack v4.36.0)

v349 (31 Dec 2026, private pilot, NOT loaded, NOT published): Jake redirect — ancient temple / stone / bronze / parchment professional identity with torchlight glow, carved inscriptions, subtle dust/light rays, cinematic animation on ALL surfaces (map/timeline/graph/texts/lab/records/wings/search/inspector), not front only. Lane9 ancient system appended last to assets/identity341.css superseding lane5 charcoal/gold tokens; lane5 motion + lane6 structural polish beneath it; JS folded into assets/lane20-connected.js (no extra script tag, 29 script tags as v348). 28 new records via newly-added overlay (lane1 10 + lane3 18 discoveries, honest plates, no fabricated coords/photos): 2,263 records (2,038 main + 209 newly added), 24,400 claims (23,454 + 609 + 6 merged), wing totals civilisation 568 / discovery 545 / humans 205 / technology 227 / texts 235 / unresolved 386 everywhere incl. wing pages. Gemini faults addressed: hero controls, Inspect icon-only, blank wing thumbs, timeline labels, bottom-nav clearance, seam/empty band, stats wrap + counters snap to honest finals, No pin chip legible (live 1,585; plotted 625 + no-pin 1,585 = 2,210 vs 2,263 records — pre-existing +50 overcount in v348 too, flagged for Gemini, not silently harmonised). Lane7 Chenla end-date staged (lane itself requires academic pin before shipping); lane2 pins/photos staged (Pleiades/licence re-verification owed, none verified-labelled). 491 files. Gate: atlas-judge-v349 phone390+desk1440 every view, overflow 0; motion proof off front page; entirety batches atlas-entirety-v349 for Gemini before Jake. NOT loaded, NOT published.


v348 (31 Dec 2026, private, NOT published): Jake rejected v346 purple; all purple/porphyry killed, motion/layout kept, professional charcoal/black + gold/cream + deep-red accent only. Based on v346 WOW motion round after Jake rejected v345 as boring with no animations. 20 research lanes (lane14 errored, 19 delivered) integrated by single writer: charcoal & gold-leaf identity (lane12, tasteful — dark hero slab, stats band and phone bottom nav; reading surfaces stay ivory/ink, no blue, no muddy brown), full-bleed cinematic hero with 26s Ken Burns drift + clamped scroll parallax + pause control, scroll reveals with capped stagger, animated counters landing on exact honest totals (2,132 records / 23,963 claims / 7,207 sources / 1,678 counted media / 2,277 relationships), card/wing hover-lift + image breathe + press squash, swipe-snap rails, view-enter transitions, map/timeline/graph chrome motion, timeline bar grow, loupe/lightbox zoom-in, gold scroll-progress thread, micro-interactions, prefers-reduced-motion fully static with all content visible. CSS appended to assets/identity341.css, JS appended to assets/lane20-connected.js (no extra script tag); earlier v346 fault fixes (map palette, hint bars, footer, wing tabs) retained. Records unchanged: 2,132. 491 files. Gate: atlas-judge-v346 20 shots phone390+desk1440 overflow 0; motion proof frame sequence + gif/mp4 in atlas-judge-v346. NOT loaded, NOT published — Jake phone verdict + Gemini exact audit owed.

v343: v340 defect fixes merged into v341 Epigraphic Astrolabe identity. 2,132 records. identity341.js folded into assets/lane20-connected.js (no extra script); desktop Home nav contrast fixed.


v340 (31 Dec 2026, private, NOT published): defect-fix round, theme-agnostic (no theme change; Jake rejected all three mockups). 2,132 records total (2,038 main collection + 94 newly added; Afanasevo/Afanasievo duplicate merged zero-loss into afanasievo-culture, its 6 claims preserved as a labelled supplement; claims 23,454 main + 503 newly added + 6 merged = 23,963; newly added 55 exact images / 39 honest plates; main counted media 1,678 = 1,608 shown on 977 records + 68 suppressed + 1 withheld + 1 NC not displayed, 1,060 photoless plates). Fixes: bottom-nav icons restored, header brand line restored at phone width, record title is H1 above utilities (dialog too), In-Brief now record-specific from own summary/claims (2,038/2,038 distinct), search dialog no longer clipped on desktop, hero right-column void closed, blank disclosure-row minting stopped, claim/media counts reconciled on footer/hero/browse/featured/trust/manifest/map/timeline surfaces, stray .orig files removed. 491 files.

v339 (31 Dec 2026, private, NOT published): benchmark-gap round, 20 lanes. 2,133 records total (2,038 main collection + 95 newly added, 509 newly-added claims, 55 exact photographs, 40 honest plates). Findability: robots.txt, sitemap.xml (7 real URLs), 6 static wing landing pages listing all 2,133 records, canonical/OG/JSON-LD, Atom feed.xml. Featured deck curated 1,234 -> 96 of 1,608 shown main photographs (Plate Room unchanged). 25 Met Museum CC0 exact photographs added (23 main photoless + 2 newly added; newly added now 55 exact images / 40 honest plates; main counted media 1,678 = 1,608 shown + 68 suppressed + 1 withheld + 1 NC not displayed). 105 reviewed Pleiades pins (CC BY 3.0 representative points; core pinned 575 -> 680 before audit, then 59 pre-existing unreviewed pins (calculated/unknown/verify) unpinned, total plotted 625). Dating labels 95/95 newly added, timeline includes overlay, 24 main spot-dates. Authority renderer (39 links, exact/close labelled), trust/cite/rights, Made-Found-Held, in-brief/FAQ/Basics/2-min Today, facets/type-ahead/entities, Journey Checkpoints/learner state, Close-Looking/boards/notes/share, RSS/.ics/read-aloud, Map&Time duration bands/play/semantic zoom/layers, chronology matrix, accessibility patch, teacher pack, derived Connected links (labelled, not evidence). File consolidation 499 -> 464 zero-loss before additions; final 490 files (492 before removing 2 stray .orig backups). Staged with reasons in v339 REPORT: per-record static pages (file ceiling), people entities (no person field), 7 sourced relationship edges (shard parity), dataset licence/contact route (Jake decisions).

v338 (31 Dec 2026, private): 17 new source-opened records via the newly-added overlay (lane2 10 gap cultures + lane3 7 recent discoveries, honest plates), 2,133 records total (2,038 main collection + 95 newly added, 509 newly-added claims, 53 exact photographs or other exact images, 42 honest plates); lane1 62 fact/dating/source ops applied (Sanam span nulled with dating label, URL/DOI canonicalisation; 4 DOI-adds staged pending resolution); lane4 14 further exact lawful photographs bundled into existing photo pack (Gumelnita already photographed, skipped); lane5 Plate Room/Sources shareable-state links folded; lane6 inspector hi-res/offline/keyboard patch; lane7 wing-filter disclosure + hero loading plate + no-blue; lane8 phone-critic P0 patch (search replace-not-merge, first-tap auto-close, modal edges, landscape nav, staging notes stripped). Lane9 authority links verified 39/41 ship-ready, staged not yet rendered. Not published.

v337 (31 Dec 2026, private): 2,116 records total (2,038 main + 78 newly added, 414 claims, 39 exact images, 39 honest plates counted in v338 audit). Not published at build time.


v335 (31 Dec 2026, private): 14 new source-opened records added via the newly-added overlay (lane2 10 cultures + lane3 4 ready discoveries, all honest plates), 2,084 records total (2,038 main collection + 46 newly added, 258 newly-added claims, 6 exact photographs, 40 honest plates); lane1 dating corrections (17) applied incl. core-index loadCore surfaces, Ahar-Banas URL encoded, backwards Villanovan edge dropped; lane5 exact-state links + lane7 hierarchy/no-blue folded; lane6 loupe/offline/a11y patch applied; lane8 landscape header overlap + Back-closes-layers fixes; no-blue warm replacements + grade token rename. Lane4 NC/repack items, lane9 authority IDs (public:false) staged, not shipped unverified. Not published.


v334 (31 Dec 2026, private): 11 new source-opened records added via the newly-added overlay (Namazga-Depe held — modern source owed), 2,070 records total (2,038 main collection + 32 newly added, 187 newly-added claims, 6 exact photographs, 26 honest plates); lane1 dating corrections (9) + Chenla relationship drop + claim-text fixes; lane8 P0 Back-closes-record, one honest total everywhere, landscape topbar, search-apply lands on newly-added match; lane4 verified licence fixes applied (7 core media + 2 text photos), Codex Alexandrinus photo suppressed (licence unclear); lane5 deep-link/search-memory/journey-resume layer folded; lane6 focus trap + SW navigation timeout; lane7 hint slimming. Lane3 discoveries, lane9 authority IDs, lane4 NC/ORACC/VLWL reader-layer items staged, not shipped unverified. Not published.


v333 (31 Dec 2026, private): 10-lane round integrated — 12 new source-opened records (2,059 total), fact-check dating/source corrections, 56 empty-licence record photos suppressed to honest plates, lane5 deep links/coverage, lane6 honest hi-res/offline/a11y patch, lane7 first-use hierarchy. Lane3 discoveries and lane9 authority IDs staged, not shipped unverified.

v332 (31 Dec 2026, private): clears every remaining Gemini PASS-WITH-FIXES item from the v331 re-audit — map No-pin count reconciles (575 plotted + 1,472 no pin = 2,047; the 9 newly added records counted and listed in the no-pin drawer, marker overlap pairs 17 to 7); zoom-upgrade toast cream on near-black on every inspector route; newly added record plaque parity with core (record-grade pill with dot, Civilisation wing tag, loupe helper small in expanded view, no carousel arrows on a 1/1 deck); circular emblem round-masked with no black square on cream; search match card full width aligned with the dropdowns, match counts explain the newly added split computed live, clear control in palette with zero blue; record modal bottom fade; home shuffle/previous controls as legible as counter/next; attribution separator consistent (", via Wikimedia Commons") at source; honest-plate record modal and grid card verified. Records unchanged: 2,047 in the app (2,038 main collection + 9 newly added, 6 with exact photographs, 3 honest plates). Featured total 1,234 stable.

v331 (31 Dec 2026, private): fixes every Gemini FAIL defect from the v329 exact-surface audit — collapsed inspector plaque anchored flush to the bottom edge showing title, record grade and exact credit/licence; home hero dark loading plate with legible metadata/counter/licence and chips clear of the bottom nav; search sheet anchored below the header with the newly added records searchable in the real search input; map world-zoom declutter (wider cluster join radius), compact hint/controls, reader-facing register heading; all internal overlay/staged/core-pack terminology removed from reader copy; Texts image slots never blank and wing chart on a labelled logarithmic scale; photo-grid credits/licence pills resized, Las Médulas accent fixed at display layer; timeline coverage scoped to all 2,047 records (1,128 dated); newly added record cards equal-height with consistent grade casing. Records unchanged: 2,047 in the app (2,038 main collection + 9 newly added, 6 with exact photographs, 3 honest plates). Featured total 1,234 stable.

v330 (31 Dec 2026): exact licence-verified photographs for 6 of the 9 v329 overlay records (Talayotic Menorca, Gumelnita, Unetice, Gonur Depe, Chenla, Colosseum ghost inscription); Maungaroa, Khaemwaset/Isetnofret shaft and Tenea remain honest plates. Featured-count flip fixed (dedupe key + refill on featured-set change; deterministic 1,234). Records 2,038 core + 9 overlay = 2,047; 6 overlay photographs additional to core media count.

2,038 records · 23,454 claims · 7,207 sources · 2,277 relationships · 1,655 counted record media = 1,249 core media + 406 record photographs: 1,641 shown + 12 suppressed + 1 withheld (Madjedbebe) + 1 NonCommercial-licence record photograph not displayed here (Singa) = 1,655. Records: 1,012 with a shown photograph + 1,025 photoless honest plates + 1 withheld (Madjedbebe) = 2,038. A further 20 NonCommercial-licence tablet photographs are not displayed here either; honest plates link to source pages. NC wording: not displayed here due to non-commercial licence restrictions.

v329 critic-P0 fixes (31 Dec 2026): Texts hash route (#/texts) fixed; image-first home caption readable on dark; inspector plaque collapsed by default (tap to expand, credit/licence in slim view); map coverage collapsed + hint fades + legend compact; timeline era chips wrap unclipped with dates; Texts wing labels full names. Staged 9 competitor-gap records applied as transparent overlay (packed files not hand-edited): 2,038 core + 9 overlay = 2,047 records in app, honest plates, graded claims with opened sources, search-by-name + #/record/<id> route; +11 Sahure/Girsu claims staged for next pack build.

v328 image-first home (31 Dec 2026): the exact licence-checked photograph carousel is now the first home surface, merged with Today in Deep Time (one primary action), search/starts and evidence-label/compare/map-list/dataset disclosures in one shell; duplicate Record-of-the-day entry removed. Carousel caption, credit, licence, wing filters, count honesty and universal inspector/loupe preserved. Counts/data untouched: 2,038 records.

v327 private package (31 Dec 2026): v323 + swarm4 integration — lane8 P0 fullscreen fixed (photograph edge-to-edge, plaque is an Info-only bottom sheet ≤40dvh, info-off stage fills height), loupe sample point clamped to image edges/corners instead of hiding, featured count reconciled (one canonical eligibility-then-dedupe list feeds chips and deck; deck marked full only when media + library complete, so 1,234/1,235 timing flip cannot recur), lane7 no-blue token sweep (cyan/teal/violet/slate UI hexes → bronze/gold/olive/rust/warm stone, zero blue-dominant UI hexes), lane5 quiz offers every evidence grade incl. Retracted/Hypothesis/Superseded (no unwinnable questions), lane6 graph chip 38px→44px + noscript explanation. Counts/data untouched: 2,038 records. Not published; Gemini audit, Jake phone verdict and GitHub push tap owed.

v323 private package (31 Dec 2026): v322 + universal image inspection — every content photograph in every category (record cards, wings, featured, journeys, rails, timeline, map sheet, compare, Texts shelves/wings/galleries/reader/tablets, Writing Lab) opens the museum inspector with fullscreen, pinch/buttons/double-tap zoom, drag pan and independent 2–12× loupe cropping the sharpest loaded bitmap (original full-resolution file where licence/source recorded, otherwise bundled exact file). Star/save remains separate; titles/bodies still open their record/category/text. Counts/data untouched: 2,038 records. Not published; Gemini audit, Jake phone verdict and GitHub push tap owed.

v320 prototype (31 Dec 2026): v316 base + v317 count/NC-copy fixes + swarm3 integration — 362 new records (lane47 dedupe merge unions, lane48 grade caps, weak/dev/copy-host URLs stripped), B28 35 + B26 7 exact lawful images with caption caveats, design P0 subset (home search door/5-door hierarchy, era-weighted docked map slider, Texts sticky/covers contain, search era chip, claims/sources styling, cyan/teal palette out, working large-text, plate contain + fullscreen caption, lazy paint, dialog bounds, declutter). Prototype only — not published; Jake phone verdict, Gemini audit and GitHub push tap owed.

Counts: assets/data/atlas-manifest.json. NC excluded: appendix at end of this README (formerly NC-SUPPRESSED.md, folded v339).

v320 (31 Dec 2026): phone fixes only — epistemic-wing/era rows no longer overflow 20px at 390px (2-column grid, label stacked over count); "What the evidence labels mean" dialog title no longer runs under Close and card clears bottom nav/host bottom padding. Counts unchanged: 2,038 records.

v327 pixel fix (31 Dec 2026): inspector/loupe progressive sharpening — 2,048px rendition paints first, original full-resolution file loads behind and swaps in; IIIF full/max, Met original, Special:FilePath and direct remote originals upgrade; source URLs extracted from credits; sharp rendition preloads at touch-down. Fallback honest: bundled exact file, no invented detail.

v327 benchmark layer (31 Dec 2026): Today in Deep Time daily prediction discovery + gentle streak, five-minute journeys, Meanwhile-elsewhere grouped contemporaries, Near-me (location stays on device), Fading spaced review, offline shell (https). Lawful mechanics benchmark only; no competitor content copied. Counts unchanged: 2,038 records.

---

<!-- lane9 v339: NC-SUPPRESSED.md folded verbatim below -->

# NC-SUPPRESSED — v315

21 CC BY-NC-SA files excluded from public package:
- `assets/rm-0b478c887476.webp`
- `assets/rm-0b6e8af5cc5c.webp`
- `assets/rm-115986617866.webp`
- `assets/rm-3c9982a7542f.webp`
- `assets/rm-62f118d07c3b.webp`
- `assets/rm-785f6eca37e1.webp`
- `assets/rm-8a03a20d56c8.webp`
- `assets/rm-96b5e27bd306.webp`
- `assets/rm-96f361e2ebe9.webp`
- `assets/rm-986b15e330c5.webp`
- `assets/rm-99e8d1e7ac4f.webp`
- `assets/rm-a398d99fa0ba.webp`
- `assets/rm-aac25a274490.webp`
- `assets/rm-b4a37ce8438a.webp`
- `assets/rm-c3120e57d35f.webp`
- `assets/rm-c97663cb67f8.webp`
- `assets/rm-d1d0cb6d21e2.webp`
- `assets/rm-e4dcfd063316.webp`
- `assets/rm-eba4fe0a9d6c.webp`
- `assets/rm-f514fdf52fa9.webp`
- `assets/singa-cranium-fig2-1985.webp`

## v386 (2 January 2027)

- Cuneiform deep-link (`#/cuneiform`, `#/cuneiform/<id>`) works cold; slim
  index + hashed detail shards; null-skeleton counts, single data manifest.
- 18 exact cuneiform tablet photographs (17 hi-res with natural-resolution
  tile pyramids for loupe/pinch, no distortion, zoom capped at natural
  pixels) + 11 honest plates. Enuma Elish IV and Nergal/Ereshkigal EA 357
  (British Museum part only) filled from public-domain plates.
- Continuous scroll reader for texts/tablets; duplicate bars/captions,
  ghosting and right-column bleed fixed; white-button contrast tokens;
  self-hosted Noto Sans Cuneiform (OFL) subset.
- 20 new global records / 60 graded claims (9 exact lawful photographs,
  11 honest plates, all pin-null), 643 relationship retypes
  (mentions_in_atlas list-only, member_of_taxon), 10 claim grade/statement
  caps, SEO record pages 300. AI audit, not peer review.
