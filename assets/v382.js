/* v382: every image tappable + swipeable, texts read paged in-app,
   pictured readable first content, one-truth counts. Classic script. */
(function(){"use strict";
var DATA={"photos": [{"id": "naveta-des-tudons", "title": "Naveta des Tudons — boat-shaped collective tomb, Menorca", "file": "assets/v382-naveta-des-tudons.jpg", "caption": "Naveta des Tudons, Menorca — exterior of the boat-shaped collective tomb.", "guard": "Exterior only; NOT the interior chamber or burials, and not another Menorcan naveta.", "credit": "Swisskoen, via Wikimedia Commons, CC0", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File%3ANaveta_tudons_menorca_seitl.jpg"}, {"id": "sillustani-chullpas", "title": "Sillustani chullpas — Qolla funerary towers", "file": "assets/v382-sillustani-chullpas.jpg", "caption": "Funerary towers (chullpas) at Sillustani, Peru.", "guard": "Two towers in frame; NOT every chullpa at Sillustani and not a burial interior.", "credit": "Unukorno, via Wikimedia Commons, CC BY 3.0", "licence": "CC BY 3.0", "source": "https://commons.wikimedia.org/wiki/File%3APeru_Sillustani_Chullpas.jpg"}, {"id": "su-nuraxi-di-barumini", "title": "Su Nuraxi di Barumini Nuragic Complex", "file": "assets/v382-su-nuraxi-di-barumini.jpg", "caption": "Su Nuraxi nuragic complex, Barumini, Sardinia.", "guard": "The central complex only; NOT a generic nuraghe elsewhere in Sardinia.", "credit": "Norbert Nagel, via Wikimedia Commons, CC BY-SA 3.0", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File%3ANuraghe_Su_Nuraxi_-_Barumini_-_Sardinia_-_Italy_-_07.jpg"}, {"id": "itchan-kala-khiva", "title": "Itchan Kala, Khiva — walled inner town of Khorezm", "file": "assets/v382-itchan-kala-khiva.jpg", "caption": "Mud-brick wall of Itchan Kala, Khiva.", "guard": "Wall/citadel exterior only; NOT the madrasas/minarets inside or modern Khiva.", "credit": "Bgag, via Wikimedia Commons, CC0", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File%3AItchan_Kala_wall_01.jpg"}, {"id": "vat-phou-champasak", "title": "Vat Phou and Associated Ancient Settlements, Champasak", "file": "assets/v382-vat-phou-champasak.jpg", "caption": "Ruined Khmer Hindu temple of Wat/Vat Phou, Champasak, Laos.", "guard": "One temple building; NOT the whole Champasak cultural landscape or Mekong settlements.", "credit": "Basile Morin, via Wikimedia Commons, CC BY-SA 4.0", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File%3AThree_quarter_view_of_the_ruined_Khmer_Hindu_temple_of_Wat_Phou_with_blue_sky_in_Champasak_Laos.jpg"}, {"id": "leptis-magna", "title": "Leptis Magna — Punic port turned Severan marble city", "file": "assets/v382-leptis-magna.jpg", "caption": "Arched Severan-era ruins at Leptis Magna, Libya.", "guard": "One ruined structure; file page does not name the building, so NOT to be captioned as a named basilica/market.", "credit": "Ali tanumah, via Wikimedia Commons, CC BY-SA 4.0", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File%3ALeptis_Magna%2C2.jpg"}, {"id": "uplistsikhe-cave-town", "title": "Uplistsikhe — rock-hewn town of Kartli", "file": "assets/v382-uplistsikhe-cave-town.jpg", "caption": "Metal staircase in a carved rock tunnel at Uplistsikhe cave city, Georgia.", "guard": "Modern staircase inside an ancient tunnel; NOT an untouched ancient stair and not the whole cave town.", "credit": "lumoplank, via Wikimedia Commons, CC0", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File%3AUplistsikhe_-_Uplistsikhe8155.jpg"}, {"id": "housesteads-roman-fort", "title": "Housesteads Roman Fort — Hadrian's Wall", "file": "assets/v382-housesteads-roman-fort.jpg", "caption": "Northern barrack foundations in the praetentura of Housesteads Roman fort, Hadrian's Wall.", "guard": "Barrack foundations only; NOT Hadrian's Wall itself or the fort's headquarters building.", "credit": "Tony Grist, via Wikimedia Commons, Public domain", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File%3AHousesteads.jpg"}, {"id": "kernave-piliakalniai", "title": "Kernavė — five piliakalniai and medieval town", "file": "assets/v382-kernave-piliakalniai.jpg", "caption": "Aerial view of Kernavė hillfort mounds (piliakalniai), Lithuania, with later church/town.", "guard": "Modern aerial with church and town; NOT a medieval reconstruction and mounds are grassed, not excavated structures.", "credit": "kaributas, via Wikimedia Commons, CC BY-SA 3.0", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File%3AKernav%C4%97_air.jpg"}, {"id": "sarmizegetusa-regia", "title": "Sarmizegetusa Regia Dacian Capital", "file": "assets/v382-sarmizegetusa-regia.jpg", "caption": "Sanctuaries at Sarmizegetusa Regia, Dacian capital, Romania.", "guard": "Sanctuary terrace only; NOT Ulpia Traiana Sarmizegetusa (the separate Roman colony) — do not confuse the two.", "credit": "User:Oroles, via Wikimedia Commons, Public domain", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File%3ASarmizegetusa_Regia.JPG"}, {"id": "tamgaly-petroglyphs", "title": "Tamgaly — petroglyph landscape of the Chu-Ili mountains", "file": "assets/v382-tamgaly-petroglyphs.jpg", "caption": "Petroglyph panel at Tamgaly, Kazakhstan.", "guard": "One engraved panel; NOT the whole Tamgaly gorge or a dated single-phase work.", "credit": "Ninaras, via Wikimedia Commons, CC BY-SA 4.0", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File%3APetroglyphs_in_Tamgaly%2C_Kazakhstan_01.jpg"}, {"id": "thimlich-ohinga", "title": "Thimlich Ohinga — dry-stone ohingni enclosures", "file": "assets/v382-thimlich-ohinga.jpg", "caption": "Dry-stone walling enclosure at Thimlich Ohinga, Migori County, Kenya.", "guard": "One enclosure wall/entrance with modern sign; NOT the full ohingni complex.", "credit": "Wycondi, via Wikimedia Commons, CC BY-SA 3.0", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File%3AThimlich_Ohinga_Cultural_Landscape-_Kenya.JPG"}, {"id": "tierradentro-hypogea-colombia", "title": "Tierradentro Hypogea — painted shaft-and-chamber tombs", "file": "assets/v382-tierradentro-hypogea-colombia.jpg", "caption": "Painted interior of a hypogeum (shaft-and-chamber tomb), Tierradentro, Colombia.", "guard": "One tomb interior, dim; NOT San Agustín statues and not every hypogeum in the park.", "credit": "Anfecaro, via Wikimedia Commons, CC0", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File%3ATierradentro_Hypogea.jpg"}, {"id": "twyfelfontein-ui-aes-rock-art", "title": "Twyfelfontein / /Ui-//aes — petroglyph concentration", "file": "assets/v382-twyfelfontein-ui-aes-rock-art.jpg", "caption": "Rock engravings at Twyfelfontein (/Ui-//aes), Namibia.", "guard": "One engraved slab; NOT the farmhouse ruins, wildlife or Organ Pipes nearby.", "credit": "Philipp Schäufele - User: (WT-shared) Flip666 at wts wikivoyage, via Wikimedia Commons, CC BY-SA 3.0", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File%3ATwyfelfontein_flip666.jpg"}, {"id": "patara", "title": "Patara", "file": "assets/v382-patara.jpg", "caption": "Ruined stone building at Patara, Türkiye (photographed 2005).", "guard": "File page names only 'Patara'; building NOT named there, so do not caption as theatre/bouleuterion without further verification.", "credit": "Lisaehl at German Wikipedia, via Wikimedia Commons, Public domain", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File%3APatara_02.jpg"}, {"id": "kourion", "title": "Kourion", "file": "assets/v382-kourion.jpg", "caption": "Roman theatre at Kourion, Cyprus.", "guard": "Theatre seating/ruins only; NOT the Sanctuary of Apollo or the mosaics at Kourion.", "credit": "Don Christie, via Wikimedia Commons, CC BY-SA 4.0", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File%3ARoman_theatre_at_Kourion_Cyprus.jpg"}, {"id": "sarazm", "title": "Sarazm — proto-urban settlement of the Zeravshan", "file": "assets/v382-sarazm.jpg", "caption": "Necklace from Sarazm (museum object NMAT SZM5-190 1147-365).", "guard": "Museum object photograph, NOT the Sarazm settlement itself; accession-style number is from file title.", "credit": "Marie-Lan Nguyen, via Wikimedia Commons, CC BY 4.0", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File%3ANecklace_Sarazm_NMAT_SZM5-190_1147-365_%28cleanup%29.jpg"}, {"id": "seahenge-holme-i-timber-circle", "title": "'Seahenge' Holme I timber circle", "file": "assets/v382-seahenge-holme-i-timber-circle.jpg", "caption": "Seahenge (Holme I) split-oak timbers displayed in museum.", "guard": "MUSEUM DISPLAY of conserved timbers; NOT in situ on Holme beach and not a reconstruction in original circle form.", "credit": "-JvL-, via Wikimedia Commons, CC BY 2.0", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File%3ASeahenge_-_52052877684.jpg"}, {"id": "kotosh-crossed-hands-peru", "title": "Kotosh and the Temple of the Crossed Hands — Huánuco, Peru", "file": "assets/v382-kotosh-crossed-hands-peru.jpg", "caption": "Kotosh archaeological site, Huánuco, Peru, with protective roof over temple area.", "guard": "Site overview; the crossed-hands relief itself is NOT visible in this frame — do not caption as the relief.", "credit": "Gustavo Madico, via Wikimedia Commons, CC BY 2.0", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File%3AKotosh_2.jpg"}, {"id": "piilanihale-heiau-maui", "title": "Pi'ilanihale Heiau (Hale o Pi'ilani), Maui", "file": "assets/v382-piilanihale-heiau-maui.jpg", "caption": "Side view of Piʻilanihale Heiau tiered stone wall, Kahanu Garden, Maui.", "guard": "Tiered wall side view; NOT the full heiau platform top or a Hawaiian heiau elsewhere.", "credit": "Joel Bradshaw, via Wikimedia Commons, CC0", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File%3AMaui-Piilanihale-Heiau-side.JPG"}], "texts": [{"id": "dante-inferno-canto-i-lines-1-36", "title": "Dante, Inferno, Canto I, lines 1–36", "scope": "PARTIAL: Inferno Canto I, lines 1–36 only (first twelve tercets). Not the whole canto and not the Divine Comedy.", "translator": "Henry Wadsworth Longfellow", "translation_date": "1867", "licence": "Public domain. CCEL edition states: Rights: Public Domain; translator Henry Wadsworth Longfellow (1807–1882). Underlying Project Gutenberg e-text #1001.", "source_url": "https://ccel.org/ccel/d/dante/divinecomedy/cache/divinecomedy.txt", "body": "Midway upon the journey of our life\nI found myself within a forest dark,\nFor the straightforward pathway had been lost.\n\nAh me! how hard a thing it is to say\nWhat was this forest savage, rough, and stern,\nWhich in the very thought renews the fear.\n\nSo bitter is it, death is little more;\nBut of the good to treat, which there I found,\nSpeak will I of the other things I saw there.\n\nI cannot well repeat how there I entered,\nSo full was I of slumber at the moment\nIn which I had abandoned the true way.\n\nBut after I had reached a mountain's foot,\nAt that point where the valley terminated,\nWhich had with consternation pierced my heart,\n\nUpward I looked, and I beheld its shoulders,\nVested already with that planet's rays\nWhich leadeth others right by every road.\n\nThen was the fear a little quieted\nThat in my heart's lake had endured throughout\nThe night, which I had passed so piteously.\n\nAnd even as he, who, with distressful breath,\nForth issued from the sea upon the shore,\nTurns to the water perilous and gazes;\n\nSo did my soul, that still was fleeing onward,\nTurn itself back to re-behold the pass\nWhich never yet a living person left.\n\nAfter my weary body I had rested,\nThe way resumed I on the desert slope,\nSo that the firm foot ever was the lower.\n\nAnd lo! almost where the ascent began,\nA panther light and swift exceedingly,\nWhich with a spotted skin was covered o'er!\n\nAnd never moved she from before my face,\nNay, rather did impede so much my way,\nThat many times I to return had turned.", "notes": "Line breaks follow the CCEL/Longfellow e-text; blank lines separate tercets.", "image_note": "Pictured plate candidate: Page from the Divine Comedy edition with Landino commentary and Baccio Baldini engravings, printed by Nicolaus Laurentii, Florence, 30 August 1481, BnF Réserve des livres rares RES-YD-17, f. 15r (2,050 × 3,140). Caption as an early printed page, NOT a manuscript. Image licence: Public domain in the United States as a faithful reproduction of a two-dimensional public-domain work (PD-Art); reuse in other jurisdictions may be restricted — integrator to re-check before publication. The candidate image itself is not bundled until re-checked; no substitute picture is claimed."}, {"id": "vitruvius-book-i-chapter-i-1-3", "title": "Vitruvius, The Ten Books on Architecture, Book I, Chapter I, §§1–3", "scope": "PARTIAL: Book I, Chapter I (The Education of the Architect), §§1–3 only. The chapter continues beyond §3; §§4 onwards are omitted.", "translator": "Morris Hicky Morgan", "translation_date": "1914 (Harvard University Press)", "licence": "Public domain translation (Morgan, 1914; Project Gutenberg underlying text, as stated on the opened source page).", "source_url": "https://www.readingdesign.org/ten-books-architect", "body": "CHAPTER I — THE EDUCATION OF THE ARCHITECT\n\n1. The architect should be equipped with knowledge of many branches of study and varied kinds of learning, for it is by his judgement that all work done by the other arts is put to test. This knowledge is the child of practice and theory. Practice is the continuous and regular exercise of employment where manual work is done with any necessary material according to the design of a drawing. Theory, on the other hand, is the ability to demonstrate and explain the productions of dexterity on the principles of proportion.\n\n2. It follows, therefore, that architects who have aimed at acquiring manual skill without scholarship have never been able to reach a position of authority to correspond to their pains, while those who relied only upon theories and scholarship were obviously hunting the shadow, not the substance. But those who have a thorough knowledge of both, like men armed at all points, have the sooner attained their object and carried authority with them.\n\n3. In all matters, but particularly in architecture, there are these two points:—the thing signified, and that which gives it its significance. That which is signified is the subject of which we may be speaking; and that which gives significance is a demonstration on scientific principles. It appears, then, that one who professes himself an architect should be well versed in both directions. He ought, therefore, to be both naturally gifted and amenable to instruction. Neither natural ability without instruction nor instruction without natural ability can make the perfect artist. Let him be educated, skilful with the pencil, instructed in geometry, know much history, have followed the philosophers with attention, understand music, have some knowledge of medicine, know the opinions of the jurists, and be acquainted with astronomy and the theory of the heavens.", "notes": "No illustration captions fall inside §§1–3.", "image_note": "Pictured plate candidate: Metropolitan Museum of Art object 41.100.1, De Architectura manuscript, British, 1400–50, vellum, 93 leaves, bequest of W. Gedney Beatty, 1941. Use this object’s own image from the Met page, not “More Artwork” thumbnails. Caption as a 1400–50 manuscript of De Architectura. Image licence: Met Open Access: public-domain images available for unrestricted commercial and noncommercial use without permission or fee (as stated on the opened object page). The candidate image itself is not bundled until re-checked; no substitute picture is claimed."}, {"id": "marco-polo-prologue-chapter-i", "title": "Marco Polo, The Travels of Marco Polo, Prologue and Chapter I", "scope": "PARTIAL: Prologue and Chapter I only. Chapters II onwards are omitted.", "translator": "Sir Henry Yule, revised by Henri Cordier", "translation_date": "Yule–Cordier 3rd edition, 1903", "licence": "Public domain. Opened source states Project Gutenberg eBooks #10636 and #12410, Yule–Cordier edition (3rd ed., 1903), notes/introduction/illustrations omitted, public domain. Yule 1820–1889; Cordier 1849–1925.", "source_url": "https://classicslaunch.org/works/the-travels-of-marco-polo/read/", "body": "PROLOGUE.\n\nGreat Princes, Emperors, and Kings, Dukes and Marquises, Counts, Knights, and Burgesses! and People of all degrees who desire to get knowledge of the various races of mankind and of the diversities of the sundry regions of the World, take this Book and cause it to be read to you. For ye shall find therein all kinds of wonderful things, and the divers histories of the Great Hermenia, and of Persia, and of the Land of the Tartars, and of India, and of many another country of which our Book doth speak, particularly and in regular succession, according to the description of Messer Marco Polo, a wise and noble citizen of Venice, as he saw them with his own eyes. Some things indeed there be therein which he beheld not; but these he heard from men of credit and veracity. And we shall set down things seen as seen, and things heard as heard only, so that no jot of falsehood may mar the truth of our Book, and that all who shall read it or hear it read may put full faith in the truth of all its contents.\n\nFor let me tell you that since our Lord God did mould with his hands our first Father Adam, even until this day, never hath there been Christian, or Pagan, or Tartar, or Indian, or any man of any nation, who in his own person hath had so much knowledge and experience of the divers parts of the World and its Wonders as hath had this Messer Marco! And for that reason he bethought himself that it would be a very great pity did he not cause to be put in writing all the great marvels that he had seen, or on sure information heard of, so that other people who had not these advantages might, by his Book, get such knowledge. And I may tell you that in acquiring this knowledge he spent in those various parts of the World good six-and-twenty years. Now, being thereafter an inmate of the Prison at Genoa, he caused Messer Rusticiano of Pisa, who was in the said Prison likewise, to reduce the whole to writing; and this befell in the year 1298 from the birth of Jesus.\n\nCHAPTER I. HOW THE TWO BROTHERS POLO SET FORTH FROM CONSTANTINOPLE TO TRAVERSE THE WORLD.\n\nIt came to pass in the year of Christ 1260, when Baldwin was reigning at Constantinople, that Messer Nicolas Polo, the father of my lord Mark, and Messer Maffeo Polo, the brother of Messer Nicolas, were at the said city of CONSTANTINOPLE, whither they had gone from Venice with their merchants’ wares. Now these two Brethren, men singularly noble, wise, and provident, took counsel together to cross the GREATER SEA on a venture of trade; so they laid in a store of jewels and set forth from Constantinople, crossing the Sea to SOLDAIA.", "notes": "Footnote markers {1}, {2} in the source e-text removed; disclosed here. No words changed.", "image_note": "Pictured plate candidate: BnF MS fr. 2810, Livre des merveilles, Paris 1410–1412, f. 58, illumination of the battle of the King of Burma/Mien against the Mongols, source BnF Gallica (982 × 1,419). This folio shows Chapters CXXIII–CXXIV, a later part of the work, NOT the Prologue/Chapter I printed here. Caption must say so. Image licence: Public domain in the United States as a faithful reproduction of a two-dimensional public-domain work (PD-Art); reuse in other jurisdictions may be restricted — integrator to re-check before publication. The candidate image itself is not bundled until re-checked; no substitute picture is claimed."}, {"id": "pliny-natural-history-book-ii-chapters-1-2", "title": "Pliny the Elder, Natural History, Book II, Chapters 1–2", "scope": "PARTIAL: Book II, Chapter 1 and Chapter 2 only. Chapter 3 onwards omitted.", "translator": "John Bostock and Henry T. Riley", "translation_date": "1855 (Bohn’s Classical Library)", "licence": "Public domain translation (Bostock 1773–1846; Riley 1816–1878). Opened source is the Project Gutenberg text (ebook #57493) of the Bostock–Riley translation.", "source_url": "https://novel.plus/book/the-natural-history-of-pliny-volume-1-of-6/chapter-8/", "body": "CHAP. 1. (1.)—WHETHER THE WORLD BE FINITE, AND WHETHER THERE BE MORE THAN ONE WORLD.\n\nThe world, and whatever that be which we otherwise call the heavens, by the vault of which all things are enclosed, we must conceive to be a Deity, to be eternal, without bounds, neither created, nor subject, at any time, to destruction. To inquire what is beyond it is no concern of man, nor can the human mind form any conjecture respecting it. It is sacred, eternal, and without bounds, all in all; indeed including everything in itself; finite, yet like what is infinite; the most certain of all things, yet like what is uncertain, externally and internally embracing all things in itself; it is the work of nature, and itself constitutes nature.\n\nIt is madness to harass the mind, as some have done, with attempts to measure the world, and to publish these attempts; or, like others, to argue from what they have made out, that there are innumerable other worlds, and that we must believe there to be so many other natures, or that, if only one nature produced the whole, there will be so many suns and so many moons, and that each of them will have immense trains of other heavenly bodies. As if the same question would not recur at every step of our inquiry, anxious as we must be to arrive at some termination; or, as if this infinity, which we ascribe to nature, the former of all things, cannot be more easily comprehended by one single formation, especially when that is so extensive. It is madness, perfect madness, to go out of this world and to search for what is beyond it, as if one who is ignorant of his own dimensions could ascertain the measure of any thing else, or as if the human mind could see what the world itself cannot contain.\n\nCHAP. 2. (2.)—OF THE FORM OF THE WORLD.\n\nThat it has the form of a perfect globe we learn from the name which has been uniformly given to it, as well as from numerous natural arguments. For not only does a figure of this kind return everywhere into itself and sustain itself, also including itself, requiring no adjustments, not sensible of either end or beginning in any of its parts, and is best fitted for that motion, with which, as will appear hereafter, it is continually turning round; but still more, because we perceive it, by the evidence of the sight, to be, in every part, convex and central, which could not be the case were it of any other figure.", "notes": "Footnote numerals such as [86] in the source e-text removed; disclosed here. The translators’ chapter-division note before Chapter 1 is not part of Pliny’s text and is omitted.", "image_note": "Pictured plate candidate: First page of the editio princeps of Pliny’s Historia Naturalis, Johann of Speyer, Venice, 1469, BnF Réserve VELINS-493 (1,590 × 2,422). Caption as the 1469 editio princeps first page, NOT a manuscript, and note it is the work’s first page, not Book II. Image licence: Public domain in the United States as a faithful reproduction of a two-dimensional public-domain work (PD-Art); reuse in other jurisdictions may be restricted — integrator to re-check before publication. The candidate image itself is not bundled until re-checked; no substitute picture is claimed."}, {"id": "arrian-anabasis-book-i-chapter-i", "title": "Arrian, The Anabasis of Alexander, Book I, Chapter I", "scope": "PARTIAL: Book I, Chapter I complete (Death of Philip and Accession of Alexander.—His Wars with the Thracians). The rest of the Anabasis is omitted.", "translator": "E. J. Chinnock", "translation_date": "1884 (London: Hodder and Stoughton)", "licence": "Public domain translation (Chinnock, 1884).", "source_url": "https://moderntranslationproject.com/arrian/anabasis-of-alexander/chinnock/book-1/", "body": "Chapter 1 — Death of Philip and Accession of Alexander.—His Wars with the Thracians.\n\nIt is said that Philip died when Pythodemus was archon at Athens, and that his son Alexander, being then about twenty years of age, marched into Peloponnesus as soon as he had secured the regal power. There he assembled all the Greeks who were within the limits of Peloponnesus, and asked from them the supreme command of the expedition against the Persians, an office which they had already conferred upon Philip. He received the honour which he asked from all except the Lacedaemonians, who replied that it was an hereditary custom of theirs, not to follow others but to lead them. The Athenians also attempted to bring about some political change; but they were so alarmed at the very approach of Alexander, that they conceded to him even more ample public honours than those which had been bestowed upon Philip. He then returned into Macedonia and busied himself in preparing for the expedition into Asia.\n\nHowever, at the approach of spring (B.C. 335), he marched towards Thrace, into the lands of the Triballians and Illyrians, because he ascertained that these nations were meditating a change of policy; and at the same time, as they were lying on his frontier, he thought it inexpedient, when he was about to start on a campaign so far away from his own land, to leave them behind him without being entirely subjugated. Setting out then from Amphipolis, he invaded the land of the people who were called independent Thracians, keeping the city of Philippi and mount Orbelus on the left. Crossing the river Nessus, they say he arrived at mount Haemus on the tenth day. Here, along the defiles up the ascent to the mountain, he was met by many of the traders equipped with arms, as well as by the independent Thracians, who had made preparations to check the further advance of his expedition by seizing the summit of the Haemus, along which was the route for the passage of his army. They had collected their waggons, and placed them in front of them, not only using them as a rampart from which they might defend themselves, in case they should be forced back, but also intending to let them loose upon the phalanx of the Macedonians, where the mountain was most precipitous, if they tried to ascend. They had come to the conclusion that the denser the phalanx was with which the waggons rushing down came into collision, the more easily would they scatter it by the violence of their fall upon it.\n\nBut Alexander formed a plan by which he might cross the mountain with the least danger possible; and since he was resolved to run all risks, knowing that there were no means of passing elsewhere, he ordered the heavy-armed soldiers, as soon as the waggons began to rush down the declivity, to open their ranks, and directed that those whom the road was sufficiently wide to permit to do so should stand apart, so that the waggons might roll through the gap; but that those who were hemmed in on all sides should either stoop down together or even fall flat on the ground, and lock their shields compactly together, so that the waggons rushing down upon them, and in all probability by their very impetus leaping over them, might pass on without injuring them. And it turned out just as Alexander had conjectured and exhorted. For some of the men made gaps in the phalanx, and others locked their shields together. The waggons rolled over the shields without doing much injury, not a single man being killed under them. Then the Macedonians regained their courage, inasmuch as the waggons, which they had excessively dreaded, had inflicted no damage upon them. With a loud cry they assaulted the Thracians. Alexander ordered his archers to march from the right wing in front of the rest of the phalanx, because there the passage was easier, and to shoot at the Thracians where they advanced. He himself took his own guard, the shield-bearing infantry and the Agrianians, and led them to the left. Then the archers shot at the Thracians who sallied forward, and repulsed them; and the phalanx, coming to close fighting, easily drove away from their position men who were light-armed and badly equipped barbarians. The consequence was, they no longer waited to receive Alexander marching against them from the left, but casting away their arms they fled down the mountain as each man best could. About 1,500 of them were killed; but only a few were taken prisoners on account of their swiftness of foot and acquaintance with the country. However, all the women who were accompanying them were captured, as were also their children and all their booty.", "notes": "Footnote numerals in the source e-text removed; disclosed here. No words changed.", "image_note": "Honest plate: no exact lawful manuscript image verified — no substitute picture is claimed."}, {"id": "didache-chapters-i-ii", "title": "Didache (The Teaching of the Twelve Apostles), Chapters I–II", "scope": "PARTIAL: Chapters I–II only, of sixteen chapters. Chapters III–XVI omitted.", "translator": "M. B. Riddle, in Ante-Nicene Fathers vol. 7 (Roberts–Donaldson, ed. Schaff)", "translation_date": "1886", "licence": "Public domain. Opened e-text states: Translation: Ante-Nicene Fathers vol. 7 (Roberts-Donaldson, ed. Schaff, 1886). Public domain. Source CCEL anf07; footnote apparatus stripped in that e-text.", "source_url": "https://www.jnous.com/bible/fathers/didache.txt", "body": "The Teaching of the Twelve Apostles. The Lord's Teaching Through the Twelve Apostles to the Nations.\n\nChapter I.--The Two Ways; The First Commandment.\n\n1. There are two ways, one of life and one of death; but a great difference between the two ways. 2. The way of life, then, is this: First, thou shalt love God who made thee; second, thy neighbour as thyself; and all things whatsoever thou wouldst should not occur to thee, thou also to another do not do. 3. And of these sayings the teaching is this: Bless them that curse you, and pray for your enemies, and fast for them that persecute you. For what thank is there, if ye love them that love you? Do not also the Gentiles do the same? But do ye love them that hate you; and ye shall not have an enemy. 4. Abstain thou from fleshly and worldly lusts. If one give thee a blow upon thy right cheek, turn to him the other also; and thou shalt be perfect. If one impress thee for one mile, go with him two. If one take away thy cloak, give him also thy coat. If one take from thee thine own, ask it not back, for indeed thou art not able. 5. Give to every one that asketh thee, and ask it not back; for the Father willeth that to all should be given of our own blessings (free gifts). Happy is he that giveth according to the commandment; for he is guiltless. Woe to him that receiveth; for if one having need receiveth, he is guiltless; but he that receiveth not having need, shall pay the penalty, why he received and for what, and, coming into straits (confinement), he shall be examined concerning the things which he hath done, and he shall not escape thence until he pay back the last farthing. 6. But also now concerning this, it hath been said, Let thine alms sweat in thy hands, until thou know to whom thou shouldst give.\n\nChapter II. --The Second Commandment: Gross Sin Forbidden.\n\n1. And the second commandment of the Teaching; 2. Thou shalt not commit murder, thou shalt not commit adultery, thou shalt not commit pæderasty, thou shalt not commit fornication, thou shalt not steal, thou shalt not practice magic, thou shalt not practice witchcraft, thou shalt not murder a child by abortion nor kill that which is begotten. Thou shalt not covet the things of thy neighbour, 3. thou shalt not forswear thyself, thou shalt not bear false witness, thou shalt not speak evil, thou shalt bear no grudge. 4. Thou shalt not be double-minded nor double-tongued; for to be double-tongued is a snare of death. 5. Thy speech shall not be false, nor empty, but fulfilled by deed. 6. Thou shalt not be covetous, nor rapacious, nor a hypocrite, nor evil disposed, nor haughty. Thou shalt not take evil counsel against thy neighbour. 7. Thou shalt not hate any man; but some thou shalt reprove, and concerning some thou shalt pray, and some thou shalt love more than thy own life.", "notes": "Verse numbers retained. Scope stops before Chapter III, so the known e-text typo in III.4 does not arise here.", "image_note": "Honest plate: no exact lawful manuscript image verified — no substitute picture is claimed."}, {"id": "laws-of-manu-chapter-i-verses-1-15", "title": "Laws of Manu (Manu Smriti), Chapter I, verses 1–15", "scope": "PARTIAL: Chapter I, verses 1–15 only. Verse 16 onwards and all later chapters omitted.", "translator": "Georg Bühler", "translation_date": "1886 (Sacred Books of the East, vol. 25, Oxford: Clarendon Press)", "licence": "Public domain translation (Bühler, Sacred Books of the East vol. 25, 1886), as reproduced on Wikisource.", "source_url": "https://en.wikisource.org/wiki/Laws_of_Manu", "body": "1. The great sages approached Manu, who was seated with a collected mind, and, having duly worshipped him, spoke as follows:\n\n2. 'Deign, divine one, to declare to us precisely and in due order the sacred laws of each of the (four chief) castes (varna) and of the intermediate ones.\n\n3. 'For thou, O Lord, alone knowest the purport, (i.e.) the rites, and the knowledge of the soul, (taught) in this whole ordinance of the Self-existent (Svayambhu), which is unknowable and unfathomable.'\n\n4. He, whose power is measureless, being thus asked by the high-minded great sages, duly honoured them, and answered, 'Listen!'\n\n5. This (universe) existed in the shape of Darkness, unperceived, destitute of distinctive marks, unattainable by reasoning, unknowable, wholly immersed, as it were, in deep sleep.\n\n6. Then the divine Self-existent (Svayambhu, himself) indiscernible, (but) making (all) this, the great elements and the rest, discernible, appeared with irresistible (creative) power, dispelling the darkness.\n\n7. He who can be perceived by the internal organ (alone), who is subtile, indiscernible, and eternal, who contains all created beings and is inconceivable, shone forth of his own (will).\n\n8. He, desiring to produce beings of many kinds from his own body, first with a thought created the waters, and placed his seed in them.\n\n9. That (seed) became a golden egg, in brilliancy equal to the sun; in that (egg) he himself was born as Brahman, the progenitor of the whole world.\n\n10. The waters are called narah, (for) the waters are, indeed, the offspring of Nara; as they were his first residence (ayana), he thence is named Narayana.\n\n11. From that (first) cause, which is indiscernible, eternal, and both real and unreal, was produced that male (Purusha), who is famed in this world (under the appellation of) Brahman.\n\n12. The divine one resided in that egg during a whole year, then he himself by his thought (alone) divided it into two halves;\n\n13. And out of those two halves he formed heaven and earth, between them the middle sphere, the eight points of the horizon, and the eternal abode of the waters.\n\n14. From himself (atmanah) he also drew forth the mind, which is both real and unreal, likewise from the mind egoism, which possesses the function of self-consciousness (and is) lordly;\n\n15. Moreover, the great one, the soul, and all (products) affected by the three qualities, and, in their order, the five organs which perceive the objects of sensation.", "notes": "Modern Wikisource introductory paragraphs before verse 1 are not Bühler’s translation and are omitted. Parentheses are Bühler’s.", "image_note": "Honest plate: no exact lawful manuscript image verified — no substitute picture is claimed."}, {"id": "sallust-war-with-catiline-chapters-i-ii", "title": "Sallust, The War with Catiline (Conspiracy of Catiline), Chapters I–II", "scope": "PARTIAL: Chapters I–II only (opening of the Introduction). Chapter III onwards omitted.", "translator": "John Selby Watson", "translation_date": "1852 (Bohn)", "licence": "Public domain translation (Watson, 1852; underlying Project Gutenberg #7990).", "source_url": "https://moderntranslationproject.com/sallust/war-with-catiline/watson/war-with-catiline/", "body": "1 It becomes all men, who desire to excel other animals, to strive, to the utmost of their power, not to pass through life in obscurity, like the beasts of the field, which nature has formed grovelling and subservient to appetite.\n\nAll our power is situate in the mind and in the body. Of the mind we rather employ the government; of the body, the service. The one is common to us with the gods; the other with the brutes. It appears to me, therefore, more reasonable to pursue glory by means of the intellect than of bodily strength, and, since the life which we enjoy is short, to make the remembrance of us as lasting as possible. For the glory of wealth and beauty is fleeting and perishable; that of intellectual power is illustrious and immortal.\n\nYet it was long a subject of dispute among mankind, whether military efforts were more advanced by strength of body, or by force of intellect. For, in affairs of war, it is necessary to plan before beginning to act, and, after planning, to act with promptitude and vigour. Thus, each being insufficient of itself, the one requires the assistance of the other.\n\n2 In early times, accordingly, kings (for that was the first title of sovereignty in the world) applied themselves in different ways; some exercised the mind, others the body. At that period, however, the life of man was passed without covetousness; every one was satisfied with his own. But after Cyrus in Asia and the Lacedæmonians and Athenians in Greece, began to subjugate cities and nations, to deem the lust of dominion a reason for war, and to imagine the greatest glory to be in the most extensive empire, it was then at length discovered, by proof and experience, that mental power has the greatest effect in military operations. And, indeed, if the intellectual ability of kings and magistrates were exerted to the same degree in peace as in war, human affairs would be more orderly and settled, and you would not see governments shifted from hand to hand, and things universally changed and confused. For dominion is easily secured by those qualities by which it was at first obtained. But when sloth has introduced itself in the place of industry, and covetousness and pride in that of moderation and equity, the fortune of a state is altered together with its morals; and thus authority is always transferred from the less to the more deserving.\n\nEven in agriculture, in navigation, and in architecture, whatever man performs owns the dominion of intellect. Yet many human beings, resigned to sensuality and indolence, uninstructed and unimproved, have passed through life like travellers in a strange country; to whom, certainly, contrary to the intention of nature, the body was a gratification, and the mind a burden. Of these I hold the life and death in equal estimation; for silence is maintained concerning both. But he only, indeed, seems to me to live, and to enjoy life, who, intent upon some employment, seeks reputation from some ennobling enterprise, or honourable pursuit.\n\nBut in the great abundance of occupations, nature points out different paths to different individuals.", "notes": "Footnote numerals in the source e-text removed; disclosed here. Two stray closing quote marks at the end of Chapter I in the source page (“vigour.’”, “other.”) omitted as e-text artefacts, disclosed here; a semicolon after “covetousness” is retained from the sense of the printed punctuation.", "image_note": "Honest plate: no exact lawful manuscript image verified — no substitute picture is claimed."}], "pins": [{"id": "palmyra-tadmor", "lat": 34.553, "lon": 38.268, "precision": "Settlement point (Getty TGN deserted settlement), not a single building — Pin palmyra-tadmor only in this lane; do not also pin palmyrene-empire-zenobia at the same point without explicit co-location labelling. UNESCO property point N34 33 15 E38 16 0.1 is a different, nearby property point — do not mix."}, {"id": "xanthos-letoon", "lat": 36.3565, "lon": 29.3182, "precision": "Xanthos component point only — Letoon sanctuary about 4 km south is NOT at this point. UNESCO Xanthos centre N36°21′22.20″ E29°19′6.90″ (=36.35617, 29.31858) corroborates within ~40 m."}, {"id": "dilmun-bahrain", "lat": 26.149717, "lon": 50.512778, "precision": "Serial-property component point (1 of 21 components) — A’ali East component (59.38 ha) representative point only; not the whole Dilmun record and not all 21 mound fields. Conversion: 26+8/60+58.98/3600=26.149717; 50+30/60+46/3600=50.512778."}, {"id": "bandelier-cavates", "lat": 35.779113, "lon": -106.270886, "precision": "Frijoles Canyon / Tyuonyi entrance point — Visitor Center to entrance of Tyuonyi Pueblo in Frijoles Canyon; not the whole 33,677-acre monument. Do not mix with the commonly listed monument coordinate further west."}, {"id": "sabaean-kingdom-marib-dam", "lat": 15.397556, "lon": 45.268722, "precision": "Ancient-dam subcomponent point (representative for the record) — Southern Sluice point only; not the extent of the Sabaean kingdom. The modern dam upstream is a different structure — do not use its coordinate. Conversion: 15+23/60+51.2/3600=15.397556; 45+16/60+7.4/3600=45.268722."}, {"id": "chachapoya-kuelap", "lat": -6.418, "lon": -77.923, "precision": "Representative site point (Kuelap) for the wider Chachapoya record — UNESCO page calls Kuelap the most important/representative Chachapoyas site (136.88 ha component). Pin is Kuelap, not the whole Chachapoya polity area. UTM zone was not stated on the UNESCO page, so the decimal Getty point is used and the UTM is recorded verbatim."}, {"id": "bouldnor-cliff", "lat": 50.712342, "lon": -1.474417, "precision": "Computed midpoint of the stated site extent (submerged) — Underwater cliff, depth 11–14 m, five discrete areas. Midpoint working: lat minutes (42.706+42.775)/2=42.7405, 50+42.7405/60=50.712342; lon minutes (28.624+28.306)/2=28.465, -(1+28.465/60)=-1.474417. Label as midpoint of stated extent, never as a single feature."}, {"id": "tarascan-purepecha-empire", "lat": 19.623653, "lon": -101.573296, "precision": "Representative capital archaeological-zone point (Tzintzuntzan) — Archaeological-zone point only; not the extent of the Tarascan/Purepecha empire and not the modern town centre point."}, {"id": "himyarite-kingdom", "lat": 14.211389, "lon": 44.404722, "precision": "Representative capital point (Zafar/Dhafar) — UNESCO page states Dhafar was seat of the Himyarite Kingdom. Capital point only, not kingdom extent. Conversion: 14+12/60+41/3600=14.211389; 44+24/60+17/3600=44.404722. Use UNESCO longitude as opened, not the differing secondary figure."}, {"id": "quirigua", "lat": 15.270358, "lon": -89.040433, "precision": "Archaeological park / site point — Site/park point for the 34-hectare archaeological park; not the whole ancient city’s full extent. Getty TGN 7007805 gives a coarser settlement point 15.2833, -89.0667 — do not mix; the USF project point is used."}], "newRecords": [{"id": "denisova-25-genome", "title": "Denisova 25 genome, Denisova Cave, Siberia", "wing": "Ancient humans", "grade": "PROVISIONAL", "when": "Man who lived about 200,000 years ago (2025 preprint)"}, {"id": "leang-tedongnge-pig-painting", "title": "Leang Tedongnge warty-pig painting, Sulawesi, Indonesia", "wing": "Discoveries", "grade": "STRONGLY_SUPPORTED", "when": "Minimum age 45,500 years (uranium-series on calcite over the paint)"}, {"id": "san-lazaro-ochre-fingerprint", "title": "San Lazaro ochre fingerprint pebble, Segovia, Spain", "wing": "Discoveries", "grade": "PROVISIONAL", "when": "Mousterian layer, more than 42,000 years old (AMS radiocarbon)"}, {"id": "peruacu-canyon-rock-art", "title": "Peruacu River Canyon rock art, Minas Gerais, Brazil", "wing": "Discoveries", "grade": "ESTABLISHED", "when": "Occupation 11,000-12,000 years ago; oldest paintings 9,000-7,000 years ago"}, {"id": "dabous-giraffes", "title": "Dabous Giraffes, Air Mountains, Niger", "wing": "Discoveries", "grade": "PROVISIONAL", "when": "No direct date; estimated 7,000-10,000 years old (Clottes)"}, {"id": "dadiwan-early-millet", "title": "Dadiwan early millet farming, Gansu, China", "wing": "Civilisation", "grade": "STRONGLY_SUPPORTED", "when": "Phase 1, 7900-7200 cal BP (about 5950-5250 BC)"}, {"id": "altyn-depe", "title": "Altyn Depe (Altin Tepe), Turkmenistan", "wing": "Civilisation", "grade": "STRONGLY_SUPPORTED", "when": "Continuous occupation 5th to early 2nd millennium BC; flourishing late 3rd-early 2nd millennium BC"}, {"id": "tunnug-1-royal-tomb", "title": "Tunnug 1 (Arzhan 0) royal tomb, Tuva, Russia", "wing": "Civilisation", "grade": "ESTABLISHED", "when": "Late 9th century BC (radiocarbon and dendrochronology)"}, {"id": "eleke-sazy-kurgan-4", "title": "Eleke Sazy Kurgan 4 gold burial, East Kazakhstan", "wing": "Civilisation", "grade": "ESTABLISHED", "when": "8th-6th century BC (stag plaque); radiocarbon reported 800-550 BC"}, {"id": "dhofari-script", "title": "Dhofari script, Oman, Yemen and Socotra", "wing": "Texts & scripts", "grade": "PROVISIONAL", "when": "Originated end of 1st millennium BCE; out of use before Islam (7th century CE)"}, {"id": "bada-valley-megaliths", "title": "Bada Valley megaliths, Central Sulawesi, Indonesia", "wing": "Discoveries", "grade": "PROVISIONAL", "when": "No secure direct carving date; regional framework still uncertain"}, {"id": "matara-ancient-city", "title": "Matara ancient city and stele, Eritrea", "wing": "Civilisation", "grade": "STRONGLY_SUPPORTED", "when": "Stele 3rd century AD; town mainly 6th-7th century AD, earlier levels 1st millennium BC"}, {"id": "ancient-khuttal-sites", "title": "Cultural Heritage Sites of Ancient Khuttal, Tajikistan", "wing": "Civilisation", "grade": "ESTABLISHED", "when": "Medieval kingdom, 7th-16th century CE; UNESCO inscribed 12 July 2025"}, {"id": "xbaatun-maya-city", "title": "X'baatun Maya city, Yucatan, Mexico", "wing": "Civilisation", "grade": "STRONGLY_SUPPORTED", "when": "Occupation reported AD 700-1200 (Late-Terminal Classic to Early Postclassic)"}, {"id": "shanga-swahili-town", "title": "Shanga, Pate Island, Kenya", "wing": "Civilisation", "grade": "ESTABLISHED", "when": "Mosque sequence from AD 780; town abandoned about 1425"}, {"id": "xixia-imperial-tombs", "title": "Xixia Imperial Tombs, Ningxia, China", "wing": "Civilisation", "grade": "ESTABLISHED", "when": "Western Xia dynasty 1038-1227; UNESCO inscribed 11 July 2025"}, {"id": "mapela-hill", "title": "Mapela Hill terraced town, Zimbabwe", "wing": "Civilisation", "grade": "STRONGLY_SUPPORTED", "when": "Flourished CE 1055-1400 (Bayesian chronology); terraces from 11th century"}, {"id": "yen-tu-truc-lam-sites", "title": "Yen Tu - Vinh Nghiem - Con Son, Kiep Bac, Viet Nam", "wing": "Civilisation", "grade": "ESTABLISHED", "when": "Truc Lam Buddhism founded 13th century; UNESCO inscribed 2025, criteria (iii) and (vi)"}, {"id": "engaruka-irrigation-terraces", "title": "Engaruka irrigation terraces, Tanzania", "wing": "Tools & technology", "grade": "ESTABLISHED", "when": "15th-18th century AD; occupied about 400 years"}, {"id": "vilnius-cathedral-crypt-regalia", "title": "Vilnius Cathedral crypt regalia, Lithuania", "wing": "Civilisation", "grade": "ESTABLISHED", "when": "Burial regalia of rulers who died 1506-1551; hidden 1939, rediscovered December 2024"}]};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
var PHOTO_BY_ID={};DATA.photos.forEach(function(p){PHOTO_BY_ID[p.id]=p});

/* ---------- one truth counts ---------- */
var SWAPS=[[/2,560 records/g,"2,580 records"],[/2,560(?= records| graded| plotted)/g,"2,580"],
 [/25,435/g,"25,495"],[/522 newly added/g,"542 newly added"],[/Newly added records \(522\)/g,"Newly added records (542)"],
 [/849 of 2,580/g,"861 of 2,580"],[/849 grounded pins/g,"861 grounded pins"],[/849 plotted/g,"861 plotted"],
 [/1,711/g,"1,719"],[/1,293 carry/g,"1,313 carry"],[/10,869/g,"10,877"],
 [/See all 522/g,"See all 542"],[/522 records newly/g,"542 records newly"],
 [/Civilisations\s*854 records/g,"Civilisations 866 records"],
 [/Discoveries\s*615 records/g,"Discoveries 620 records"],
 [/Ancient humans\s*216 records/g,"Ancient humans 217 records"],
 [/Tools & technology\s*243 records/g,"Tools & technology 244 records"],
 [/Texts & scripts\s*242 records/g,"Texts & scripts 243 records"],
 [/holds 2,560/g,"holds 2,580"],[/2,560(?=\b)/g,"2,580"]];
function counts(){
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
 while(n=w.nextNode()){var t=n.nodeValue;if(!t)continue;
  var f=t;SWAPS.forEach(function(s){f=f.replace(s[0],s[1])});
  if(f!==t)n.nodeValue=f;}
}

/* ---------- contrast: no light-on-light, no blank white ---------- */
function lum(c){var m=String(c).match(/[\d.]+/g);if(!m||m.length<3)return 0;
 return (0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255}
function contrast(){
 $$("body *").forEach(function(e){
  if(e.dataset&&e.dataset.v382c)return;
  var s;try{s=getComputedStyle(e)}catch(x){return}
  var bg=s.backgroundColor;if(!bg||bg==="transparent"||bg==="rgba(0, 0, 0, 0)")return;
  if(lum(bg)>0.78){
   var r=e.getBoundingClientRect();
   if(r.width<8||r.height<8)return;
   if(e.tagName==="IMG")return; /* museum photo plate: matte handled by figure bg */
   e.dataset.v382c="1";
   e.style.setProperty("background","#241B10","important");
   e.style.setProperty("color","#FFF8E8","important");
  }});
 $$("img").forEach(function(i){
  if(!i.getAttribute("src")){i.remove();return}
  if(i.complete&&i.naturalWidth===0&&!/^data:image\/gif/.test(i.getAttribute("src")||"")){
   i.style.display="none";}});
}

/* ---------- pins (precision-labelled; HOLDs stay unpinned) ---------- */
function pins(){
 try{
  DATA.pins.forEach(function(p){
   var r=(window.byId&&window.byId[p.id])||null;
   if(!r&&window.RECORDS)r=RECORDS.filter(function(x){return x.id===p.id})[0];
   if(r){r.place=r.place||{};r.place.latitude=p.lat;r.place.longitude=p.lon;
    r.place.coordinate_precision=p.precision;r.latitude=p.lat;r.longitude=p.lon;}
  });
 }catch(e){}
}

/* ---------- inspector: swipe through every image ---------- */
var insp=null,items=[],idx=0,scale=1,lastScroll=0;
function buildInsp(){
 if(insp)return insp;
 insp=document.createElement("div");insp.id="v382-insp";insp.hidden=true;
 insp.setAttribute("role","dialog");insp.setAttribute("aria-modal","true");
 insp.setAttribute("aria-label","Photograph inspector — swipe left or right");
 insp.innerHTML='<div class="bar"><b id="v382-ititle"></b>'
  +'<button type="button" id="v382-loupe" aria-label="Loupe magnify">Loupe</button>'
  +'<button type="button" id="v382-iclose">✕ Close</button></div>'
  +'<div class="stage" id="v382-stage"><button type="button" class="nav prev" id="v382-prev" aria-label="Previous image">‹</button>'
  +'<img id="v382-iimg" alt=""><button type="button" class="nav next" id="v382-next" aria-label="Next image">›</button></div>'
  +'<div class="plaque"><p id="v382-icap"></p><small id="v382-icredit"></small></div>';
 document.body.appendChild(insp);
 insp.querySelector("#v382-iclose").addEventListener("click",closeInsp);
 insp.querySelector("#v382-prev").addEventListener("click",function(){show(idx-1)});
 insp.querySelector("#v382-next").addEventListener("click",function(){show(idx+1)});
 insp.querySelector("#v382-loupe").addEventListener("click",function(){
  scale=scale>1?1:2.5;applyScale();});
 var stage=insp.querySelector("#v382-stage"),img=insp.querySelector("#v382-iimg");
 var pts={},startX=null,startY=null,pinchD=0;
 stage.addEventListener("pointerdown",function(e){
  pts[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(pts).length===1){startX=e.clientX;startY=e.clientY}
  if(Object.keys(pts).length===2){var a=Object.values(pts);
   pinchD=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
 });
 stage.addEventListener("pointermove",function(e){
  if(!pts[e.pointerId])return;pts[e.pointerId]={x:e.clientX,y:e.clientY};
  var ks=Object.keys(pts);
  if(ks.length===2){var a=Object.values(pts);
   var d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
   if(pinchD)scale=Math.min(5,Math.max(1,scale*d/pinchD));pinchD=d;applyScale();}
  else if(scale>1){var r=stage.getBoundingClientRect();
   img.style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%";}
 });
 function up(e){
  var was=Object.keys(pts).length;delete pts[e.pointerId];
  if(was===1&&startX!=null&&scale===1){
   var dx=e.clientX-startX,dy=e.clientY-startY;
   if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4)show(idx+(dx<0?1:-1));
  }
  if(!Object.keys(pts).length){startX=null;pinchD=0}
 }
 stage.addEventListener("pointerup",up);stage.addEventListener("pointercancel",up);
 img.addEventListener("dblclick",function(){scale=scale>1?1:2.5;applyScale()});
 document.addEventListener("keydown",function(e){
  if(!insp||insp.hidden)return;
  if(e.key==="Escape")closeInsp();
  if(e.key==="ArrowRight")show(idx+1);
  if(e.key==="ArrowLeft")show(idx-1);
 });
 return insp;
}
function applyScale(){var img=insp&&insp.querySelector("#v382-iimg");
 if(img)img.style.transform="scale("+scale+")"}
function show(i){
 if(!items.length)return;
 idx=((i%items.length)+items.length)%items.length;scale=1;
 var it=items[idx],img=insp.querySelector("#v382-iimg");
 img.style.transform="";img.src=it.src;img.alt=it.caption||it.title||"";
 insp.querySelector("#v382-ititle").textContent=(idx+1)+" / "+items.length+" · "+(it.title||"Photograph");
 insp.querySelector("#v382-icap").textContent=it.caption||it.title||"";
 insp.querySelector("#v382-icredit").innerHTML=esc(it.credit||"")
  +(it.licence?" · Licence: "+esc(it.licence):"")
  +(it.grade?" · Grade: "+esc(it.grade):"")
  +(it.source?' · <a href="'+esc(it.source)+'" target="_blank" rel="noopener">Source page ↗</a>':"")
  +"<br>Swipe, use ‹ › or arrow keys. Pinch or double-tap to zoom; Loupe magnifies.";
 insp.querySelector("#v382-prev").style.display=items.length>1?"":"none";
 insp.querySelector("#v382-next").style.display=items.length>1?"":"none";
}
function openInsp(list,start){
 buildInsp();items=list;lastScroll=window.scrollY;
 insp.hidden=false;document.body.style.overflow="hidden";show(start||0);
 insp.querySelector("#v382-iclose").focus();
}
function closeInsp(){if(!insp)return;insp.hidden=true;
 document.body.style.overflow="";window.scrollTo(0,lastScroll)}
function itemOf(img){
 var fig=img.closest("figure");
 var cap=img.getAttribute("data-inspect-caption")
  ||(fig&&fig.querySelector("figcaption")?fig.querySelector("figcaption").textContent.trim():"")
  ||img.alt||"";
 var credit=img.getAttribute("data-inspect-credit")||img.getAttribute("data-credit")||"";
 var lic=img.getAttribute("data-inspect-licence")||"";
 var src=img.getAttribute("data-inspect-hires")||img.currentSrc||img.src;
 var title=img.getAttribute("data-inspect-title")||img.alt||"Photograph";
 var grade=img.getAttribute("data-inspect-grade")||"";
 if(!credit){var card=img.closest("button,a,article,li,section");
  if(card){var c=card.querySelector("[class*='credit'],small");
   if(c&&/CC|Public domain|©|via/.test(c.textContent))credit=c.textContent.trim().slice(0,220)}}
 return {src:src,title:title,caption:cap,credit:credit,licence:lic,grade:grade,
  source:img.getAttribute("data-inspect-source")||""};
}
function usable(img){
 var src=img.getAttribute("src")||"";
 if(!src||/^data:image\/gif/.test(src)||img.hasAttribute("data-pack"))return false;
 var r=img.getBoundingClientRect();
 if(r.width<56||r.height<40)return false;
 if(img.closest("#v382-insp,#v382-reader,.bottomnav"))return false;
 if(/logo/i.test(src)&&r.width<120)return false;
 return true;
}
document.addEventListener("click",function(e){
 var img=e.target.closest?e.target.closest("img"):null;
 if(!img||!usable(img))return;
 e.preventDefault();e.stopPropagation();
 var scope=img.closest("section,article,[id^='view-'],main")||document.body;
 var imgs=$$("img",scope).filter(usable);
 if(imgs.indexOf(img)<0)imgs=[img];
 var seen={},list=[];
 imgs.forEach(function(i){var it=itemOf(i);if(!seen[it.src]){seen[it.src]=1;list.push(it)}});
 var start=list.findIndex(function(it){return it.src===itemOf(img).src});
 openInsp(list,Math.max(0,start));
},true);
/* honest plates open their evidence, never nothing */
document.addEventListener("click",function(e){
 var plate=e.target.closest?e.target.closest(".v330-plate,.v382-honest"):null;
 if(!plate||plate.closest("button,a"))return;
 var card=plate.closest("article,section,li,div");
 var title=card?(card.querySelector("h1,h2,h3,b,strong")||{}).textContent:"Honest plate";
 openInsp([{src:"",title:(title||"Honest plate").trim(),
  caption:plate.textContent.trim()+" No exact lawful photograph is claimed for this record; the graded claims and sources are on the record itself.",
  credit:"Honest plate — no substitute image",licence:"",grade:"",source:""}],0);
 var img=insp.querySelector("#v382-iimg");img.removeAttribute("src");img.alt=plate.textContent.trim();
},true);

/* ---------- reader: actual deciphered text, paged ---------- */
var reader=null,pages=[],page=0,curText=null;
function buildReader(){
 if(reader)return reader;
 reader=document.createElement("div");reader.id="v382-reader";reader.hidden=true;
 reader.setAttribute("role","dialog");reader.setAttribute("aria-modal","true");
 reader.innerHTML='<div class="rbar"><b id="v382-rtitle"></b>'
  +'<button type="button" id="v382-rclose">✕ Close</button></div>'
  +'<div class="prog"><i id="v382-rprog"></i></div>'
  +'<div class="page" id="v382-rpage"></div>'
  +'<div class="rfoot"><button type="button" id="v382-rprev">‹ Previous</button>'
  +'<span id="v382-rnum"></span><button type="button" id="v382-rnext">Next ›</button></div>';
 document.body.appendChild(reader);
 reader.querySelector("#v382-rclose").addEventListener("click",function(){
  reader.hidden=true;document.body.style.overflow=""});
 reader.querySelector("#v382-rprev").addEventListener("click",function(){showPage(page-1)});
 reader.querySelector("#v382-rnext").addEventListener("click",function(){showPage(page+1)});
 var sx=null;
 reader.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
 reader.addEventListener("touchend",function(e){
  if(sx==null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;
  if(Math.abs(dx)>56)showPage(page+(dx<0?1:-1));},{passive:true});
 document.addEventListener("keydown",function(e){
  if(!reader||reader.hidden)return;
  if(e.key==="Escape"){reader.hidden=true;document.body.style.overflow=""}
  if(e.key==="ArrowRight")showPage(page+1);
  if(e.key==="ArrowLeft")showPage(page-1);});
 return reader;
}
function paginate(body){
 var paras=String(body||"").split(/\n{2,}/),out=[],cur="";
 paras.forEach(function(p){
  if(cur&&cur.length+p.length>950){out.push(cur);cur=p}
  else cur=cur?cur+"\n\n"+p:p;});
 if(cur)out.push(cur);
 return out.length?out:[""];
}
function showPage(i){
 page=Math.min(pages.length-1,Math.max(0,i));
 var el=reader.querySelector("#v382-rpage");
 var html="";
 if(page===0)html+='<div class="scope">'+esc(curText.scope)
  +" English translation first — read the actual text, page by page (swipe or Next).</div>";
 html+=esc(pages[page]);
 if(page===pages.length-1){
  html+='<details open><summary>Edition, licence and source</summary>'
   +"<p><strong>Translator:</strong> "+esc(curText.translator)+" ("+esc(curText.translation_date)+")</p>"
   +"<p><strong>Licence:</strong> "+esc(curText.licence)+"</p>"
   +(curText.notes?"<p>"+esc(curText.notes)+"</p>":"")
   +(curText.image_note?"<p>"+esc(curText.image_note)+"</p>":"")
   +'<p><a href="'+esc(curText.source_url)+'" target="_blank" rel="noopener">Source edition ↗</a></p></details>';
 }
 el.innerHTML=html;el.scrollTop=0;
 reader.querySelector("#v382-rnum").textContent="Page "+(page+1)+" of "+pages.length;
 reader.querySelector("#v382-rprog").style.width=((page+1)/pages.length*100)+"%";
 reader.querySelector("#v382-rprev").disabled=page===0;
 reader.querySelector("#v382-rnext").disabled=page===pages.length-1;
}
function openText(t){
 buildReader();curText=t;pages=paginate(t.body);
 reader.querySelector("#v382-rtitle").textContent=t.title;
 reader.hidden=false;document.body.style.overflow="hidden";showPage(0);
 reader.querySelector("#v382-rclose").focus();
}
/* existing reader: licence below text + page controls, no scroll wall */
function oldReader(){
 var r=document.getElementById("v377-reader");
 if(!r||r.hidden||r.dataset.v382)return;
 var body=r.querySelector(".rbody");if(!body)return;
 r.dataset.v382="1";
 var meta=body.querySelector(".rmeta");
 if(meta)body.appendChild(meta);
 var foot=document.createElement("div");foot.className="v382-rfoot";
 foot.innerHTML='<button type="button">‹ Previous page</button><span></span><button type="button">Next page ›</button>';
 r.appendChild(foot);
 var btns=foot.querySelectorAll("button"),num=foot.querySelector("span");
 function upd(){var total=Math.max(1,Math.ceil(body.scrollHeight/Math.max(1,body.clientHeight)));
  var cur=Math.min(total,Math.floor(body.scrollTop/Math.max(1,body.clientHeight))+1);
  num.textContent="Page "+cur+" of "+total;}
 btns[0].addEventListener("click",function(){body.scrollBy({top:-body.clientHeight*0.9,behavior:"smooth"});setTimeout(upd,350)});
 btns[1].addEventListener("click",function(){body.scrollBy({top:body.clientHeight*0.9,behavior:"smooth"});setTimeout(upd,350)});
 body.addEventListener("scroll",upd);upd();
}

/* ---------- pictured first content ---------- */
function honestPlate(title,sub){
 return '<span class="v382-honest"><span class="ini" aria-hidden="true">'
  +esc(title.replace(/^(The|A)\s+/,"").charAt(0))+"</span><b>"+esc(title)+"</b><small>"
  +esc(sub||"Honest plate — no exact lawful photograph claimed")+"</small></span>";
}
function textsSection(hostId,secId){
 var host=document.getElementById(hostId);if(!host||document.getElementById(secId))return;
 var sec=document.createElement("section");sec.id=secId;sec.className="v382-sec";
 sec.setAttribute("aria-label","Newly added texts — read the actual text");
 sec.innerHTML="<h2>Read the actual texts — newly added</h2>"
  +"<p>Eight public-domain translations with the words themselves in the app, paged chapter by chapter. "
  +"Partial excerpts are labelled partial; licence sits below the text, never as a wall in front of it. "
  +"Reader total: 10,877 texts.</p>"
  +'<div class="v382-grid">'+DATA.texts.map(function(t,i){
    return '<button type="button" class="v382-tcard" data-v382-text="'+i+'" aria-label="Read: '+esc(t.title)+'">'
     +honestPlate(t.title,t.image_note||"Honest plate — manuscript image not claimed")
     +"<b>"+esc(t.title)+"</b><small>"+esc(t.translator)+", "+esc(t.translation_date)
     +" · "+esc(t.scope)+"</small></button>";}).join("")+"</div>";
 host.insertBefore(sec,host.firstChild);
 sec.addEventListener("click",function(e){
  var b=e.target.closest("[data-v382-text]");
  if(b)openText(DATA.texts[parseInt(b.getAttribute("data-v382-text"),10)]);});
}
function gallery(){
 var grid=document.getElementById("pg-grid");
 if(!grid||document.getElementById("v382-plates"))return;
 var sec=document.createElement("section");sec.id="v382-plates";sec.className="v382-sec";
 sec.setAttribute("aria-label","Newest exact photographs");
 sec.innerHTML="<h2>Newest plates — exact photographs, credited</h2>"
  +"<p>Tap any photograph to inspect it; swipe through the whole set.</p>"
  +'<div class="v382-grid">'+DATA.photos.map(function(p){
    return '<button type="button" class="v382-plate" data-v382-photo="'+esc(p.id)+'" aria-label="Inspect photograph: '+esc(p.title)+'">'
     +'<img src="'+esc(p.file)+'" alt="'+esc(p.caption)+'" loading="lazy" decoding="async" data-inspect-title="'+esc(p.title)
     +'" data-inspect-caption="'+esc(p.caption+" "+p.guard)+'" data-inspect-credit="'+esc(p.credit)
     +'" data-inspect-licence="'+esc(p.licence)+'" data-inspect-source="'+esc(p.source)+'">'
     +"<span>"+esc(p.title)+"<small>"+esc(p.credit)+" · "+esc(p.licence)+"</small></span></button>";
   }).join("")+"</div>";
 grid.parentNode.insertBefore(sec,grid);
}
function recordPhoto(){
 var m=(location.hash||"").match(/^#\/record\/([a-z0-9-]+)$/);if(!m)return;
 var p=PHOTO_BY_ID[m[1]];if(!p)return;
 var view=document.getElementById("view-detail");
 if(!view||view.hidden||view.querySelector("#v382-recfig"))return;
 var fig=document.createElement("figure");fig.id="v382-recfig";fig.className="v382-recfig";
 fig.innerHTML='<img src="'+esc(p.file)+'" alt="'+esc(p.caption)+'" data-inspect-title="'+esc(p.title)
  +'" data-inspect-caption="'+esc(p.caption+" "+p.guard)+'" data-inspect-credit="'+esc(p.credit)
  +'" data-inspect-licence="'+esc(p.licence)+'" data-inspect-source="'+esc(p.source)+'">'
  +"<figcaption>"+esc(p.caption)+" "+esc(p.guard)+"<br>Credit: "+esc(p.credit)
  +" · Licence: "+esc(p.licence)+' · <a href="'+esc(p.source)+'" target="_blank" rel="noopener">Source page ↗</a>'
  +" · Tap photograph to inspect and swipe.</figcaption>";
 var h=view.querySelector("h1,h2");
 if(h&&h.parentNode)h.parentNode.insertBefore(fig,h.nextSibling);
 else view.insertBefore(fig,view.firstChild);
}
/* cards that were licence walls get a pictured plate on top */
function pictureCards(){
 $$("#view-lab .lab-card, #view-lab article, #view-texts article, .tour-card, .exp-card").forEach(function(card){
  if(card.dataset.v382pic||card.querySelector("img,.v382-honest"))return;
  var title=(card.querySelector("h1,h2,h3,h4,b,strong")||{}).textContent;
  if(!title||title.trim().length<3)return;
  card.dataset.v382pic="1";
  var d=document.createElement("div");
  d.innerHTML=honestPlate(title.trim().slice(0,90),"Pictured plate — tap the card to read; licence below the text");
  card.insertBefore(d.firstChild,card.firstChild);
  /* drop credit lines for photos not shown */
  $$("p,small,span",card).forEach(function(el){
   if(!el.children.length&&/^Photo:/.test(el.textContent.trim()))el.remove();});
 });
 /* Dead Sea label readable: scrim is in CSS; ensure lead labels have one */
 $$(".v381-lead figcaption").forEach(function(c){
  c.style.setProperty("background","linear-gradient(transparent,rgba(10,7,3,.94))","important");
  c.style.setProperty("color","#FFF8E8","important");});
 /* duplicate pictured lead on Texts: keep one Rosetta / one Gilgamesh per screen */
 var seen={};
 $$(".v381-lead figure").forEach(function(f){
  var t=f.textContent.trim();
  if(seen[t])f.remove();else seen[t]=1;});
}

/* ---------- no scroll walls: paginate long grids ---------- */
function paginateGrid(gridSel,shown){
 var grid=document.querySelector(gridSel);if(!grid||grid.dataset.v382page)return;
 var cards=Array.prototype.slice.call(grid.children);
 if(cards.length<=shown)return;
 grid.dataset.v382page="1";
 cards.forEach(function(c,i){if(i>=shown)c.classList.add("v382-hide")});
 var btn=document.createElement("button");btn.type="button";btn.className="v382-more";
 var left=cards.length-shown;
 btn.textContent="Show more ("+left+" more — pictured, tap any card)";
 grid.parentNode.insertBefore(btn,grid.nextSibling);
 btn.addEventListener("click",function(){
  var hidden=cards.filter(function(c){return c.classList.contains("v382-hide")});
  hidden.slice(0,48).forEach(function(c){c.classList.remove("v382-hide")});
  var remain=hidden.length-48;
  if(remain<=0)btn.remove();
  else btn.textContent="Show more ("+remain+" more — pictured, tap any card)";});
}

/* ---------- distinct doors ---------- */
function banner(id,html,hostSel){
 if(document.getElementById(id))return;
 var host=document.querySelector(hostSel)||document.querySelector("main");
 if(!host)return;
 var d=document.createElement("div");d.id=id;d.className="v382-banner";d.innerHTML=html;
 host.insertBefore(d,host.firstChild);
}
function doors(){
 var h=location.hash||"";
 if(/^#\/browse/.test(h)){
  banner("v382-browse","<h2>Browse all records</h2><p>2,580 records in six wings. "
   +"Pick a wing, or search by name — every card is pictured or carries a readable honest plate.</p>"
   +'<div class="v382-doors">'
   +'<a href="wing-civilisation.html">I · Civilisations<small>866 records</small></a>'
   +'<a href="wing-discovery.html">II · Discoveries<small>620 records</small></a>'
   +'<a href="wing-humans.html">III · Ancient humans<small>217 records</small></a>'
   +'<a href="wing-technology.html">IV · Tools &amp; technology<small>244 records</small></a>'
   +'<a href="wing-texts.html">V · Texts &amp; scripts<small>243 records</small></a>'
   +'<a href="wing-unresolved.html">VI · Unresolved<small>390 records</small></a></div>',
   "#view-explore");
 }
 if(/^#\/updates/.test(h)){
  banner("v382-updates","<h2>Updates — newest in the vault</h2><p>20 new records, 20 exact photographs "
   +"and 8 readable texts in this cycle. Tap a photograph to inspect and swipe; tap a record to read its graded claims.</p>"
   +'<div class="v382-grid">'+DATA.photos.slice(0,6).map(function(p){
     return '<button type="button" class="v382-plate"><img src="'+esc(p.file)+'" alt="'+esc(p.caption)
      +'" data-inspect-title="'+esc(p.title)+'" data-inspect-caption="'+esc(p.caption+" "+p.guard)
      +'" data-inspect-credit="'+esc(p.credit)+'" data-inspect-licence="'+esc(p.licence)
      +'" data-inspect-source="'+esc(p.source)+'"><span>'+esc(p.title)+"<small>"
      +esc(p.credit)+" · "+esc(p.licence)+"</small></span></button>";}).join("")+"</div>"
   +'<div class="v382-doors" style="margin-top:10px">'+DATA.newRecords.map(function(r){
     return '<a href="#/record/'+esc(r.id)+'">'+esc(r.title)+"<small>"+esc(r.wing)+" · "
      +esc(r.grade.replace(/_/g," "))+" · "+esc(r.when)+"</small></a>";}).join("")+"</div>",
   "#view-updates, #view-photos, main");
 }
 if(/^#\/(connections|graph)/.test(h)){
  banner("v382-explore","<h2>Connections — how records link</h2><p>Relationships between records, "
   +"graded like every claim. For the pictured chronological finds, go Home; for every wing, Browse.</p>"
   +'<div class="v382-doors"><a href="#/home">Home<small>Most important finds, oldest first</small></a>'
   +'<a href="#/browse">Browse all records<small>Six wings, 2,580 records</small></a></div>',
   "#view-graph, main");
 }
 /* record deep links land on the record, not Home */
 var m=h.match(/^#\/record\/([a-z0-9-]+)$/);
 if(m&&window.__atlasOpenRecord){
  var detail=document.getElementById("view-detail");
  var dlg=document.getElementById("v330-dialog");
  if((!detail||detail.hidden)&&!(dlg&&dlg.open)){
   try{window.__atlasOpenRecord(m[1])}catch(e){}
  }
 }
}

/* ---------- cinematic reveal (reduced-motion off in CSS) ---------- */
var io=null;
function reveal(){
 if(!("IntersectionObserver" in window))return;
 if(!io)io=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("v382-reveal");io.unobserve(e.target)}});
 },{rootMargin:"40px"});
 $$(".v382-plate,.v382-tcard,.v330-card:not(.v382-hide)").slice(0,120).forEach(function(el){
  if(!el.dataset.v382rev){el.dataset.v382rev="1";io.observe(el)}});
}

var tickN=0;
function tick(){tickN++;
 if(tickN<=24||tickN%10===0){try{counts()}catch(e){}try{contrast()}catch(e){}}
 try{pins()}catch(e){}
 try{textsSection("view-lab","v382-texts");textsSection("view-texts","v382-texts-ws")}catch(e){}
 try{gallery()}catch(e){}
 try{recordPhoto()}catch(e){}
 try{pictureCards()}catch(e){}
 try{paginateGrid("#v330-new .v330-grid",24)}catch(e){}
 try{doors()}catch(e){}
 try{oldReader()}catch(e){}
 try{reveal()}catch(e){}
}
tick();
var timer=setInterval(function(){if(!document.hidden)tick()},1200);
window.addEventListener("hashchange",function(){
 [200,800,1800,3200].forEach(function(t){setTimeout(tick,t)});});
document.addEventListener("click",function(){setTimeout(tick,500)},true);
window.__v382={openText:function(i){openText(DATA.texts[i])},photos:DATA.photos.length,
 texts:DATA.texts.length,pins:DATA.pins.length,total:2580,claims:25495,plotted:861,nopin:1719};
})();
