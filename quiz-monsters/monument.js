/********************************************************************
 * monument.js
 * Non-Interactive 4x4 (64x64) World Monuments + Universal Offscreen
 * Canvas Cache for Fast Overworld Rendering
 * Includes:
 *  - France: Eiffel Tower
 *  - Japan: Mount Fuji
 *  - Portugal: Quinta da Regaleira
 *  - Plus UK, Italy, Greece, Egypt, USA, Peru, Australia (Uluru),
 *    South Korea, Mongolia, Taiwan, Macau & Antarctica
 *  - Shared getCachedMonumentCanvas(mon) with automatic Studio cache
 *    invalidation so edits stay fast and live!
 ********************************************************************/
const MONUMENT_DESCRIPTIONS = {
  netherlands_windmill: {
    topic: 'NETHERLANDS MONUMENT • WINDMILL',
    description: "KINDERDIJK WINDMILL: A classic Dutch polder windmill surrounded by tulip beds! Step onto the entrance mat to plant flowers across the Netherlands with Flower Pokemon!"
  },
  botswana_meerkats: {
    topic: 'BOTSWANA MONUMENT • AQUA DELTA',
    description: "MEERKAT TRIPLETS: Three vigilant Kalahari meerkats standing lookout! Step onto the entrance mat to farm crops across Aqua Delta with Farming Pokemon!"
  },
  ryugyong_tower: {
    topic: "NORTH KOREA MONUMENT \u2022 PYONGYANG",
    description: "RYUGYONG PYRAMID: A towering 330-meter triangular glass pyramid rising 105 stories above Pyongyang!"
  },
  blarney_castle: {
    topic: "IRELAND MONUMENT \u2022 MEDIEVAL",
    description: "BLARNEY CASTLE: A 15th-century limestone keep in County Cork famous for the Blarney Stone set into its battlements!"
  },
  brandenburg_gate: {
    topic: "GERMANY MONUMENT \u2022 BERLIN",
    description: "BRANDENBURG GATE: An 18th-century neoclassical sandstone triumphal arch in Berlin crowned by the bronze Quadriga!"
  },
  atomium: {
    topic: "BELGIUM MONUMENT \u2022 BRUSSELS",
    description: "ATOMIUM: Built for Expo 58 in Brussels, this 102-meter stainless-steel structure magnifies an iron crystal unit cell 165 billion times!"
  },
  cn_tower: {
    topic: "CANADA MONUMENT \u2022 TORONTO",
    description: "CN TOWER: Rising 553 meters above Toronto, its concrete shaft and SkyPod observation deck held the world height record for 32 years!"
  },
  nassau_lighthouse: {
    topic: "BAHAMAS MONUMENT \u2022 NASSAU",
    description: "HOG ISLAND LIGHTHOUSE: Built in 1817 at the entrance to Nassau Harbour, it is the oldest surviving lighthouse in the Bahamas!"
  },
  el_morro: {
    topic: "CUBA MONUMENT \u2022 HAVANA",
    description: "CASTILLO DEL MORRO: Guarding the entrance to Havana Bay since 1589, its iconic stone lighthouse guides ships along the Malecon!"
  },
  devon_house: {
    topic: "JAMAICA MONUMENT \u2022 KINGSTON",
    description: "DEVON HOUSE: A historic 1881 Jamaican Georgian mansion in Kingston celebrated for its heritage architecture and famous tropical patties!"
  },
  citadelle_haiti: {
    topic: "HAITI MONUMENT \u2022 HERITAGE",
    description: "CITADELLE LAFERRIERE: A massive mountaintop stone fortress in northern Haiti and the largest fortress in the Americas!"
  },
  faro_colon: {
    topic: "DOMINICAN REP. \u2022 SANTO DOMINGO",
    description: "ALCAZAR DE COLON: The oldest viceregal residence in the Americas, built from coral limestone overlooking the Ozama River!"
  },
  table_mountain: {
    topic: "SOUTH AFRICA \u2022 CAPE TOWN",
    description: "TABLE MOUNTAIN: A flat-topped sandstone plateau overlooking Cape Town, often draped in a dramatic white 'tablecloth' of clouds!"
  },
  mokorotlo_hut: {
    topic: "LESOTHO MONUMENT \u2022 HIGHLANDS",
    description: "MOKOROTLO PAVILION: Modeled after the traditional conical woven Basotho hat inspired by Mount Qiloane!"
  },
  sibebe_kraal: {
    topic: "ESWATINI MONUMENT \u2022 HERITAGE",
    description: "ROYAL KRAAL: Traditional beehive reed dwellings nestled beneath Sibebe Rock, the world's second-largest granite monolith!"
  },
  deadvlei_dunes: {
    topic: "NAMIBIA MONUMENT \u2022 NAMIB DESERT",
    description: "SOSSUSVLEI DUNES: Towering rust-red sand dunes\u2014some over 300 meters high\u2014colored by ancient iron oxide!"
  },
  great_zimbabwe: {
    topic: "ZIMBABWE MONUMENT \u2022 MASONRY",
    description: "GREAT ZIMBABWE: A medieval stone city built without mortar, featuring its iconic 10-meter Conical Tower!"
  },
  victoria_falls: {
    topic: "ZAMBIA MONUMENT \u2022 MOSI-OA-TUNYA",
    description: "VICTORIA FALLS: Known locally as 'The Smoke That Thunders', this 1.7-kilometer curtain of falling water creates perpetual rainbows!"
  },
  maputo_fort: {
    topic: "MOZAMBIQUE MONUMENT \u2022 COAST",
    description: "FORTALEZA DE MAPUTO: A historic terracotta-walled coastal fortress overlooking Maputo Bay and the Indian Ocean!"
  },
  sky_tower_nz: {
    topic: "NEW ZEALAND \u2022 AUCKLAND",
    description: "AUCKLAND SKY TOWER: At 328 meters, it is the tallest freestanding structure in the Southern Hemisphere!"
  },
  tuvalu_atoll: {
    topic: "TUVALU MONUMENT \u2022 PACIFIC",
    description: "FUNAFUTI ATOLL: A slender coral-ring lagoon pavilion celebrating Tuvalu's traditional voyaging canoes and ocean heritage!"
  },
  samoa_fale: {
    topic: "SAMOA MONUMENT \u2022 ARCHITECTURE",
    description: "SAMOAN FALE: An open-sided oval pavilion with a domed thatched roof lashed together with coconut sennit!"
  },
  fiji_sri_siva_temple: {
    topic: "FIJI MONUMENT \u2022 NADI TEMPLE",
    description: "SRI SIVA SUBRAMANIYA SWAMI TEMPLE: Located in Nadi, Fiji, this vibrant rainbow-tiered Dravidian Hindu temple is the largest in the Southern Hemisphere, crowned with golden kalasam finials and intricate carved deities!"
  },
  tonga_trilithon: {
    topic: "TONGA MONUMENT \u2022 MEGALITH",
    description: "HA'AMONGA 'A MAUI: A 13th-century coral-limestone trilithon arch aligned with the summer and winter solstices!"
  },
  mount_yasur: {
    topic: "VANUATU MONUMENT \u2022 VOLCANOLOGY",
    description: "MOUNT YASUR: One of the world's most accessible active Strombolian volcanoes, glowing bright orange on Tanna Island!"
  },
  solomon_shrine: {
    topic: "SOLOMON ISLANDS \u2022 MARITIME",
    description: "WAR CANOE HOUSE: A carved coastal pavilion housing ornate mother-of-pearl inlaid Tomoko voyaging canoes!"
  },
  mitad_del_mundo: {
    topic: "ECUADOR MONUMENT \u2022 EQUATOR",
    description: "MITAD DEL MUNDO: A 30-meter stone monument topped with a brass globe marking the Equatorial Line (0\u00b00'0\") near Quito!"
  },
  salar_uyuni_arch: {
    topic: "BOLIVIA MONUMENT \u2022 ALTIPLANO",
    description: "SALAR DE UYUNI: The world's largest salt flat\u2014over 10,000 square kilometers of blinding white salt crust that turns into a giant sky mirror!"
  },
  palacio_lopez: {
    topic: "PARAGUAY MONUMENT \u2022 ASUNCION",
    description: "PALACIO DE LOPEZ: The neoclassical presidential palace of Paraguay overlooking the Bay of Asuncion!"
  },
  easter_moai: {
    topic: "CHILE MONUMENT \u2022 RAPA NUI",
    description: "RAPA NUI MOAI: Monolithic volcanic tuff statues carved by the Rapa Nui people between 1250 and 1500 CE!"
  },
  obelisco_ba: {
    topic: "ARGENTINA MONUMENT \u2022 BUENOS AIRES",
    description: "OBELISCO DE BUENOS AIRES: A 67.5-meter white stone obelisk standing proudly at the heart of Avenida 9 de Julio!"
  },
  la_mano_uruguay: {
    topic: "URUGUAY MONUMENT \u2022 SCULPTURE",
    description: "LA MANO: Five giant concrete fingers emerging from Brava Beach in Punta del Este, sculpted by Mario Irarrazabal in 1982!"
  },
  fighting_dojo: {
    topic: 'CHINA MONUMENT • MARTIAL ARTS',
    description: "CHINA FIGHTING DOJO: A traditional timber-and-tile martial arts hall inspired by Shaolin and Wudang architecture. Step onto the golden entrance mat to challenge caught Fighting-type Pokemon in 2D combat!"
  },
  ivory_institute: {
    topic: 'HONG KONG MONUMENT • ACADEMY',
    description: "IVORY INSTITUTE (HKU MAIN): Modeled after the historic Edwardian Baroque Main Building of The University of Hong Kong, featuring red brick, white granite columns, and a central clock tower. Step onto the entrance mat for the 100-Level IQ Aptitude Test!"
  },
  eiffel_tower: {
    topic: 'FRANCE MONUMENT • ENGINEERING',
    description: "EIFFEL TOWER: Built in Paris for the 1889 World's Fair by Gustave Eiffel's engineers, this 330-meter wrought-iron lattice tower expands up to 15 cm taller in summer heat due to thermal expansion!"
  },
  mount_fuji: {
    topic: 'JAPAN MONUMENT • STRATOVOLCANO',
    description: "MOUNT FUJI: Japan's highest peak at 3,776 meters—a symmetrical snow-capped stratovolcano formed along the Pacific Ring of Fire where three tectonic plates converge!"
  },
  quinta_da_regaleira: {
    topic: 'PORTUGAL MONUMENT • SINTRA',
    description: "QUINTA DA REGALEIRA: A Gothic-Manueline estate in Sintra famous for its 27-meter subterranean Initiation Well—an inverted spiral tower descending into mossy limestone tunnels!"
  },
  natural_museum: {
    topic: 'UK MONUMENT • NATURAL HISTORY',
    description: "NATURAL HISTORY MUSEUM & BIG BEN: London's Romanesque cathedral of nature with Big Ben rising beside it! Step onto the entrance mat to explore the Giant Visual Encyclopedia Book and test your knowledge!"
  },
  big_ben: {
    topic: 'UK MONUMENT • HOROLOGY',
    description: "ELIZABETH TOWER (BIG BEN): Rising 96 meters above Westminster in London, its Great Clock uses a double three-legged gravity escapement—and engineers still fine-tune its pendulum by adding or removing old pennies!"
  },
  park_guell: {
    topic: 'SPAIN MONUMENT • GAUDI ARCHITECTURE',
    description: "PARK GUELL: Designed by Antoni Gaudi in Barcelona, Spain, this modernist park blends nature and geometry with trencadis broken-tile mosaics, a 86-column Hypostyle Hall that collects rainwater, and El Drac—the iconic mosaic salamander fountain!"
  },
  parthenon: {
    topic: 'GREECE MONUMENT • CLASSICAL OPTICS',
    description: "PARTHENON: Built atop the Athenian Acropolis in 438 BCE from Pentelic marble, its Doric columns subtly curve inward (entasis) so the temple appears perfectly straight to the human eye!"
  },
  chichen_itza: {
    topic: 'MEXICO MONUMENT • MAYA ASTRONOMY',
    description: "CHICHEN ITZA (EL CASTILLO): Built by the Maya in Yucatan, Mexico, this stepped pyramid has 91 steps on each of its 4 sides plus the top platform—totaling 365 steps for the days of the solar year! On the equinoxes, sunlight casts a serpent shadow slithering down the balustrade!"
  },
  statue_of_liberty: {
    topic: 'USA MONUMENT • CHEMISTRY',
    description: "STATUE OF LIBERTY: Gifted by France in 1886 and standing in New York Harbor, her copper skin turned its iconic blue-green color through atmospheric oxidation, forming a protective patina called verdigris!"
  },
  machu_picchu: {
    topic: 'PERU MONUMENT • INCA CITADEL',
    description: "MACHU PICCHU: Perched 2,430 meters high in the Andes, Inca masons cut interlocking granite stones (ashlar masonry) so tightly without mortar that the walls flex safely during earthquakes!"
  },
  uluru: {
    topic: 'AUSTRALIA MONUMENT • GEOLOGY',
    description: "ULURU: A sacred 348-meter-tall arkose sandstone inselberg in Australia's Red Centre! Iron minerals in the rock oxidize like rust, making it glow brilliant crimson and gold at sunset!"
  },
  n_seoul_tower: {
    topic: 'SOUTH KOREA MONUMENT • BROADCASTING',
    description: "GYEONGBOKGUNG PALACE: Built in 1395 as the main royal palace of the Joseon Dynasty in Seoul, featuring sweeping curved tiled roofs and vibrant dancheong painted eaves!"
  },
  steppe_ger: {
    topic: 'MONGOLIA MONUMENT • NOMADIC DESIGN',
    description: "MONGOLIAN GER & CAIRN: A portable circular felt dwelling engineered with a collapsible wooden lattice (khana) and aerodynamic roof that resists fierce steppe winds while retaining warmth!"
  },
  taiwan_food_stall: {
    topic: 'TAIWAN MONUMENT • NIGHT MARKET',
    description: "TAIWAN NIGHT MARKET STALL & SKY LANTERNS: Glowing Pingxi sky lanterns float above steaming bamboo dim sum baskets! Step onto the entrance mat to cook timed dim sum orders for Foodie Pokemon!"
  },
  taipei_101: {
    topic: 'TAIWAN MONUMENT • STRUCTURAL ENG.',
    description: "TAIPEI 101: Inspired by segmented bamboo stalks, this 508-meter skyscraper houses a giant 660-metric-ton suspended steel tuned mass damper pendulum to counter typhoons and earthquakes!"
  },
  st_pauls_ruins: {
    topic: 'MACAU MONUMENT • HERITAGE',
    description: "RUINS OF ST. PAUL'S: The carved 17th-century granite facade of Mater Dei Church in Macau, blending European Renaissance stonework with Asian motifs like chrysanthemums and Chinese characters!"
  },
  vatican_basilica: {
    topic: 'VATICAN CITY MONUMENT • RENAISSANCE',
    description: "ST. PETER'S BASILICA: Designed by Bramante, Michelangelo, and Bernini, its soaring 136-meter travertine dome crowns the heart of Vatican City!"
  },
  san_marino_fortress: {
    topic: 'SAN MARINO MONUMENT • MOUNT TITANO',
    description: "GUAITA FORTRESS: Perched atop the craggy spiral summit of Mount Titano since the 11th century, Guaita is the oldest of San Marino's iconic Three Towers!"
  },
  cyprus_kourion: {
    topic: 'CYPRUS MONUMENT • KOURION',
    description: "KOURION AMPHITHEATRE: Built in the 2nd century BCE on a coastal limestone cliff in Cyprus, this Greco-Roman open-air theatre overlooks the turquoise Mediterranean Sea with remarkable natural acoustics!"
  },
  polar_dome: {
    topic: 'ANTARCTICA MONUMENT • POLAR SCIENCE',
    description: "POLAR RESEARCH DOME: An aerodynamic geodesic research station built to withstand -60°C katabatic winds while scientists drill ancient ice cores preserving 800,000 years of atmospheric history!"
  }
};

const INTERACTIVE_MONUMENT_DEFS = {
  fighting_dojo: {
 id: 'fighting_dojo',
 name: 'China Fighting Dojo',
 mapId: 'CHINA',
 tilesW: 4,
 tilesH: 4,
 size: 64,
 x: 12,
 y: 6,
 doorX: 13,
 doorW: 2,
 doorY: 10,
 palette: {
 p: '#dc2626',
 d: '#7f1d1d',
 l: '#fef3c7',
 b: '#0f172a',
 s: '#facc15',
 t: '#94a3b8'
 },
 grid: [
 "................................................................",
 "...............................ss...............................",
 "...............................ss...............................",
 "..............................ssss..............................",
 "..............................ssss..............................",
 ".............................ssssss.............................",
 ".......................ssssssssssssssssss.......................",
 ".......................pppppppppppppppppp.......................",
 ".................d.pdppdppdppdppppdppdppdppdp.d.................",
 ".................d.pdppdppdppdppppdppdppdppdp.d.................",
 "..........sss....d.pdppdppdppdppppdppdppdppdp.d....sss..........",
 "..........sss.pppdppdppdppdppdppppdppdppdppdppdppp.sss..........",
 "..........sssssppdppdppdppdppdppppdppdppdppdppdppsssss..........",
 "...........ssssppdppdppdppdppdppppdppdppdppdppdppssss...........",
 "...........ssssssssssssssssssssssssssssssssssssssssss...........",
 ".............dddddddddddddddddddddddddddddddddddddd.............",
 "................ppppddddddddddddddddddddddddpppp................",
 "................pdpplllllddlsssssssslddlllllppdp................",
 "................pdppdddddddlsbbbbbbsldddddddppdp................",
 "................pdppdbsbdddlsbssssbsldddbsbdppdp................",
 "................pdppdsssdddlsbsppsbsldddsssdppdp................",
 "................pdppdbsbdddlsbssssbsldddbsbdppdp................",
 "................pdppdddddddlsbbbbbbsldddddddppdp................",
 "................pdsplsllsddssssssssssddsllslpsdp................",
 "...............dddsddsddsddsddsddsddsddsddsddsddd...............",
 "...........ssssssssssssssssssssssssssssssssssssssssss...........",
 "...........pppdppdppdppdppdppdppppdppdppdppdppdppdppp...........",
 "...........pppdppdppdppdppdppdppppdppdppdppdppdppdppp...........",
 "sss....pdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdp....sss",
 "sss....pdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdp....sss",
 "sss....pdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdp....sss",
 "ssssssppdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdppssssss",
 ".sssssppdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdppsssss.",
 ".sssssppdppdppdppdppdppdppdppdppppdppdppdppdppdppdppdppdppsssss.",
 ".ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss.",
 "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....",
 "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....",
 "......pppppdddddddddppppddddddddddddddddppppdddddddddppppp......",
 "......pppppddddsddddppppddddddddddddddddppppddddsddddppppp......",
 "......pdppplllssslllpdpplsssssssssssssslppdplllssslllpppdp......",
 "......pdppplllpsplllpdpplsbbsbbbbbbsbbslppdplllpsplllpppdp......",
 "......pdppplllpsplllpdpplsbsssbppbsssbslppdplllpsplllpppdp......",
 "......pdppplllssslllpdpplsbbsbbbbbbsbbslppdplllssslllpppdp......",
 "......pdpppldddpdddlpdpplsssssssssssssslppdpldddpdddlpppdp......",
 "......pdpppldbbsbbdlpdppldssssssssssssdlppdpldbbsbbdlpppdp......",
 "......pdpppldbbsbbdlpdppldssbbbbbbbbssdlppdpldbbsbbdlpppdp......",
 "......pdpppldsssssdlpdppldssbbbbbbbbssdlppdpldsssssdlpppdp......",
 "......pdpppldbbsbbdlpdppldbbbbbbbbbbbbdlppdpldbbsbbdlpppdp......",
 "......pdpppldsssssdlpdppldbbbbbbbbbbbbdlppdpldsssssdlpppdp......",
 "......pdpppldbbsbbdlpdppldbbbbbbbbbbbbdlppdpldbbsbbdlpppdp......",
 "......pdpppldbbsbbdlpdppldbbbbbbbbbbbbdlppdpldbbsbbdlpppdp......",
 "......pdpppldddddddlpdppldbbbbbbbbbbbbdlppdpldddddddlpppdp......",
 "......pdppplllllllllpdppldbbbbbbbbbbbbdlppdplllllllllpppdp......",
 "......pdppplllllllllpdppldbbbbbbbbbbbbdlppdplllllllllpppdp......",
 "......pdppplllllllllpdppldbbbbbbbbbbbbdlppdplllllllllpppdp......",
 "......pdpppllllllllllllpldbbddddddddbbdlpllllllllllllpppdp......",
 "......tttttllllllllltsttldbbdppppppdbbdlttstlllllllllttttt......",
 "......tttttllllllllltsttldbbdppppppdbbdlttstlllllllllttttt......",
 "....lllllllllllllllltttlssssssssssssssssltttllllllllllllllll....",
 "....ttttbtttbtttbtttttttlllllllllllllllltttttttbtttbtttbtttt....",
 "....ttttbtttbtttbttttttttttttttttttttttttttttttbtttbtttbtttt....",
 "....ttttbtttbtttbtttttttlllllllllllllllltttttttbtttbtttbtttt....",
 "....ttttbtttbtttbtttbbbttttttttttttttttttbbbtttbtttbtttbtttt....",
 "....bbbbbbbbbbbbbbbbbbbbllllllllllllllllbbbbbbbbbbbbbbbbbbbb...."
 ]
 },
  ivory_institute: {
 id: 'ivory_institute',
 name: 'Ivory Institute (HKU Main)',
 mapId: 'HONG_KONG',
 tilesW: 4,
 tilesH: 4,
 size: 64,
 x: 12,
 y: 3,
 doorX: 13,
 doorW: 2,
 doorY: 7,
 slotNames: {
 p: 'HKU Red Brick',
 d: 'Deep Brick Shade',
 l: 'White Granite',
 b: 'Arches & Windows',
 s: 'Granite Trim',
 t: 'Clock & Crest Gold'
 },
 palette: {
 p: '#b91c1c',
 d: '#7f1d1d',
 l: '#ffffff',
 b: '#0f172a',
 s: '#cbd5e1',
 t: '#facc15'
 },
 grid: [
 "...............................tt...............................",
 "...............................tt...............................",
 "...............................tt...............................",
 "..............................llll..............................",
 "..............................llll..............................",
 "............................ssssssss............................",
 "............................ssssssss............................",
 "..........................llllllllllll..........................",
 "..........................lddllllllddl..........................",
 "..........................llllllllllll..........................",
 ".........................tttttttttttttt.........................",
 ".........................tttttttttttttt.........................",
 ".........................llppppppppppll.........................",
 "..........................spppppppppps..........................",
 ".........................llppllllllppll.........................",
 "........tt................spllbbbbllps................tt........",
 "........tt...............llplbbttbblpll...............tt........",
 ".......llll...............splbbttbblps...............llll.......",
 ".......llll..............llplbttttblpll..............llll.......",
 ".....ssssssss.............splbbbbbblps.............ssssssss.....",
 ".....ssssssss............llpllbbbbllpll............ssssssss.....",
 ".....ssssssss.............sppllllllpps.............ssssssss.....",
 "....llllllllll..........llllllllllllllll..........llllllllll....",
 ".....lpbbbbpl.............spbbbppbbbps.............lpbbbbpl.....",
 ".....lpbbbbpl............llpbtbppbtbpll............lpbbbbpl.....",
 ".....lpbbbbpl.............spbtbppbtbps.............lpbbbbpl.....",
 "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..",
 "..dsdsdsdsdsdsdsdsdsdsdsdsdsdsdssdsdsdsdsdsdsdsdsdsdsdsdsdsdsd..",
 "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..",
 "...dddddddddddddddddddddddddddddddddddddddddddddddddddddddddd...",
 "...dddddddddlldddddddlldllddddddddddddlldlldddddddllddddddddd...",
 "...llppppppplsppppppplsplsddddddddddddslpslpppppppslpppppppll...",
 "...spplllllplsplllllplsplsdbllllllllbdslpslplllllpslplllllpps...",
 "...llplbbblplsplbbblplsplsdblbbbbbblbdslpslplbbblpslplbbblpll...",
 "...spplbsblplsplbsblplsplsdblbbttbblbdslpslplbsblpslplbsblpps...",
 "...llplbsblplsplbsblplsplsdbbbbttbbbbdslpslplbsblpslplbsblpll...",
 "...spplssslplsplssslplsplsdbbbbttbbbbdslpslplssslpslplssslpps...",
 "...llplbsblplsplbsblplsplsdbbbbttbbbbdslpslplbsblpslplbsblpll...",
 "...spplbsblplsplbsblplsplsdbbbbttbbbbdslpslplbsblpslplbsblpps...",
 "...llplbbblplsplbbblplsplsdbbbbttbbbbdslpslplbbblpslplbbblpll...",
 "...spplllllplsplllllplsplsdbbbbbbbbbbdslpslplllllpslplllllpps...",
 "...llppppppplsppppppplspllllllllllllllllpslpppppppslpppppppll...",
 "...sppppppppllpppppppllpllllllllllllllllpllpppppppllpppppppps...",
 "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..",
 "...dddddddddddddddddddddddddddddddddddddddddddddddddddddddddd...",
 "...llddddddlllddddddllldlllllllllllllllldlllddddddlllddddddll...",
 "...ssppppppsssppppppssspsslbsssttsssblsspsssppppppsssppppppss...",
 "...llplsslplllplsslplllplllbsssttsssblllplllplsslplllplsslpll...",
 "...ssplbblpsssplbblpssspsslbbbbbbbbbblsspsssplbblpsssplbblpss...",
 "...llplbblplllplbblplllplllbbddddddbblllplllplbblplllplbblpll...",
 "...ssplbblpsssplbblpssspsslbbdtbbtdbblsspsssplbblpsssplbblpss...",
 "...llplbblplllplbblplllplllbbdtbbtdbblllplllplbblplllplbblpll...",
 "...ssplbblpsssplbblpssspsslbbdtbbtdbblsspsssplbblpsssplbblpss...",
 "...llplbblplllplbblplllplllbbdtbbtdbblllplllplbblplllplbblpll...",
 "...ssplbblpsssplbblpssspsslbbdtbbtdbblsspsssplbblpsssplbblpss...",
 "...llplbblplllplbblplllplllbbdtbbtdbblllplllplbblplllplbblpll...",
 "...ssplbblpsssplbblpssspsslbbdtbbtdbblsspsssplbblpsssplbblpss...",
 "...llplbblplllplbblplllplllbbdtbbtdbblllplllplbblplllplbblpll...",
 "...llplbblplllplbblplllplllbbdtbbtdbblllplllplbblplllplbblpll...",
 "..ssssssssssssssssssssssttttttttttttttttssssssssssssssssssssss..",
 "..llllldlllllldlllllldllsssssssssssssssslldlllllldlllllldlllll..",
 "..llllldlllllldlllllldlllllllllllllllllllldlllllldlllllldlllll..",
 "..llllldlllllldlllllldllsssssssssssssssslldlllllldlllllldlllll..",
 "..bbbbbbbbbbbbbbbbbbbbbbllllllllllllllllbbbbbbbbbbbbbbbbbbbbbb.."
 ]
},
  eiffel_tower: {
    id: 'eiffel_tower',
    name: 'Eiffel Tower',
    mapId: 'FRANCE',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    doorX: 13,
    doorW: 2,
    doorY: 10,
    slotNames: {"p": "Wrought Iron", "d": "Iron Shade", "l": "Iron Highlight", "b": "Deep Shadow", "s": "Sky Accent", "t": "Gold Lights"},
    palette: {"p": "#475569", "d": "#1e293b", "l": "#94a3b8", "b": "#0f172a", "s": "#38bdf8", "t": "#facc15"},
    grid: [
      "................................................................",
      "...............................lt...............................",
      "...............................lp...............................",
      "...............................ld...............................",
      "...............................tt...............................",
      "..............................llld..............................",
      "..............................pppb..............................",
      ".............................lllldb.............................",
      ".............................lddddb.............................",
      "............................lllllldb............................",
      "............................lttttttb............................",
      "............................bbbbbbbb............................",
      "..............................lldb..............................",
      ".............................lpp.db.............................",
      ".............................lp..db.............................",
      ".............................lppddb.............................",
      ".............................lp.pdb.............................",
      ".............................lllddb.............................",
      "............................lplddddb............................",
      "............................lp.p.ddb............................",
      "............................lp..p.db............................",
      "...........................lpldpddddb...........................",
      "...........................lllllddddb...........................",
      "...........................lpl.p.d.db...........................",
      "..........................lpldddpddddb..........................",
      "..........................lp.l.p.d.ddb..........................",
      ".........................lp...l...d..db.........................",
      ".........................lllllllddddddb.........................",
      "........................lp..l...p...d.db........................",
      "........................lp.l.l.p.d.d.ddb........................",
      ".......................lpdldddldddddddddb.......................",
      "....................llllllllllllllpppppppppb....................",
      "...................lptpptpptpptpptpptpptpptpb...................",
      "....................pddddddddddddddddddddddb....................",
      ".....................bbbbbbbbbbbbbbbbbbbbbb.....................",
      ".....................llldppdppd..pppbddbddb.....................",
      ".....................lddlddpddd..pbbpbbdbbb.....................",
      "....................ldlldppdpd....ppbpdbddbb....................",
      "...................lldlldppdpd....ppbppbddbdb...................",
      "...................ldlddpddpd......ppbbdbbdbb...................",
      "..................llldlpdppdd......pbppbddbddb..................",
      ".................ldlldppdppd........pppbpdbddbb.................",
      ".................llddlddpddd........pbbpbbdbbdb.................",
      "................lldlldppdppd........pppbpdbddbdb................",
      "...............llldlpdppdpd..........ppbppbddbddb...............",
      "............llllllllllllllllllllllpppppppppppppppppb............",
      "...........lptpptpptpptpptpptpptpptpptpptpptpptpptppb...........",
      "............pddddddddddddddddddddddddddddddddddddddb............",
      ".............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.............",
      ".............llldpdldpdldpd..........dbpbdbpbdbpbbb.............",
      "............llldpdldpdlll..............bbbpbdbpbdbbb............",
      "............lldpdldpdlll................bbbdbpbdbpbb............",
      "...........lldpdldpdlll..................bbbpbdbpbdbb...........",
      "..........lldpdldpdlll....................bbbdbpbdbpbb..........",
      "..........llpdldpdlll......................bbbpbdbpbbb..........",
      ".........llpdldpdlll........................bbbdbpbdbbb.........",
      "........llpdldpdldll........................bbdbpbdbpbbb........",
      ".......llpdldpdldll..........................bbpbdbpbdbbb.......",
      ".......lldldpdldpll..........................bbbdbpbdbpbb.......",
      "......lldldpdldpdll..........................bbdbpbdbpbdbb......",
      ".....lldldpdldpdlll..........................bbbpbdbpbdbpbb.....",
      "....lldldpdldpdldll..........................bbpbdbpbdbpbdbb....",
      "...lllllllllllddddd..........................pppppppppbbbbbbb...",
      "..bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.."
    ]
  },
  chichen_itza: {
    id: 'chichen_itza',
    name: 'Chichen Itza',
    mapId: 'MEXICO',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    doorX: 13,
    doorW: 2,
    doorY: 10,
    slotNames: {"p": "Limestone Terrace", "d": "Shaded Steps", "l": "Sunlit Ledge", "b": "Temple Shadow", "s": "Yucatan Plaza", "t": "Golden Stone"},
    palette: {"p": "#d97706", "d": "#92400e", "l": "#fef08a", "b": "#451a03", "s": "#fde68a", "t": "#facc15"},
    grid: [
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      ".........................llllllllllllll.........................",
      "........................llllllllllllllll........................",
      "........................dbdbdbdbdbdbdbdd........................",
      ".........................lttllllllllppdb........................",
      ".........................ltttbbddbbpppdb........................",
      ".........................ltttbbbbbbpppdb........................",
      ".........................ltttbbbbbbpppdb........................",
      ".........................ltttbbbbbbpppdb........................",
      "........................bbbbltlllpdbbbbb........................",
      "......................llllllltdddddbbbtttp......................",
      "......................ltttptltlllpdbbbdbdb......................",
      "......................ltttptltdddddbbbdbdb......................",
      "......................pdddddltlllpdbbbbbbb......................",
      "....................llllllllltdddddbbbtttttp....................",
      "....................ltttptttltlllpdbbbdbdddb....................",
      "....................ltttpttltdddddddbbbbdddb....................",
      "....................pddddddltlllllpdbbbbbbbb....................",
      "..................lllllllllltdddddddbbbttttttp..................",
      "..................ltttptttpltlllllpdbbbbdddbdb..................",
      "..................ltttptttpltdddddddbbbbdddbdb..................",
      "..................pddddddddltlllllpdbbbbbbbbbb..................",
      "................lllllllllllltdddddddbbbttttttttp................",
      "................ltttptttpttltlllllpdbbbbdddbdddb................",
      "................ltttptttpttltdddddddbbbbdddbdddb................",
      "................pddddddddddltlllllpdbbbbbbbbbbbb................",
      "..............lllllllllllllltdddddddbbbttttttttttp..............",
      "..............ltttptttptttpltlllllpdbbbbdddbdddbdb..............",
      "..............ltttptttptttpltdddddddbbbbdddbdddbdb..............",
      "..............pdddddddddddltlllllllpdbbbbbbbbbbbbb..............",
      "............llllllllllllllltdddddddddbbbtttttttttttp............",
      "............ltttptttptttptltlllllllpdbbbdddbdddbdddb............",
      "............ltttptttptttptltdddddddddbbbdddbdddbdddb............",
      "............pdddddddddddddltlllllllpdbbbbbbbbbbbbbbb............",
      "..........llllllllllllllllltdddddddddbbbtttttttttttttp..........",
      "..........ltttptttptttptttltlllllllpdbbbdddbdddbdddbdb..........",
      "..........ltttptttptttptttltdddddddddbbbdddbdddbdddbdb..........",
      "..........pdddddddddddddddltlllllllpdbbbbbbbbbbbbbbbbb..........",
      "........llllllllllllllllllltdddddddddbbbtttttttttttttttp........",
      "........ltttptttptttptttptltlllllllpdbbbdddbdddbdddbdddb........",
      "........ltttptttptttptttptltdddddddddbbbdddbdddbdddbdddb........",
      "........pdddddddddddddddddltlllllllpdbbbbbbbbbbbbbbbbbbb........",
      "......llllllllllllllllllllltdddddddddbbbtttttttttttttttttp......",
      "......ltttptttptttptttpttltlllllllllpdbbbddbdddbdddbdddbdb......",
      "......ltttptttptttptttpttltdddddddddddbbbddbdddbdddbdddbdb......",
      "......pddddddddddddddddddltlllllllllpdbbbbbbbbbbbbbbbbbbbb......",
      ".........................ltdddddddddddbbb.......................",
      ".......................llptlllllllllpdllp.......................",
      ".......................ppbtdddddddddddbpp.......................",
      "..ssssdddddddddddddddddppptlllllllllpdpppdddddddddddddddddssss..",
      "..ssssssbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbss..",
      "..sssssspsssssspsssssspsssssspsssssspsssssspsssssspsssssspssss..",
      "..ssspsssssspsssssspsssssspsssssspsssssspsssssspsssssspssssssp..",
      "..psssssspsssssspsssssspsssssspsssssspsssssspsssssspsssssspsss..",
      "..sssspsssssspsssssspsssssspsssssspsssssspsssssspsssssspssssss..",
      "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd..",
      "................................................................"
    ]
  },
  natural_museum: {
    id: 'natural_museum',
    name: 'Natural History Museum & Big Ben',
    mapId: 'UK',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 3,
    doorX: 13,
    doorW: 2,
    doorY: 7,
    slotNames: {"p": "Terracotta & Stone", "d": "Deep Shade", "l": "Limestone & Clock", "b": "Arches & Windows", "s": "Slate Roof", "t": "Gilded Spire"},
    palette: {"p": "#d97706", "d": "#78350f", "l": "#fef3c7", "b": "#0f172a", "s": "#3b82f6", "t": "#facc15"},
    grid: ["................................................................", ".....................................................tt.........", ".....................................................tt.........", ".....................................................tt.........", ".....................................................tt.........", ".....................................................tt.........", "....................................................dddd........", "....................................................dddd........", "...................................................dddddd.......", "...................................................dddddd.......", "...................................................dddddd.......", "..................................................bbbbbbbb......", "..................................................bbbbbbbb......", "..................................................bbbbbbbb......", ".................................................tttttttttt.....", "................tt..............tt...............tttttttttt.....", "................tt..............tt..............lppppppppppd....", "................tt..............tt..............lppppppppppd....", "...............ssss............ssss.............lpllllllllpd....", "...............ssss............ssss.............lplbbbbbblpd....", "...............ssss............ssss.............lplbllblblpd....", "...............ssss.....ss.....ssss.............lplbllblblpd....", "..............ssssss...ssss...ssssss............lplbllbbblpd....", "..............ssssss..ssssss..ssssss............lplbllllblpd....", "..............ssssss.ssssssss.ssssss............lplbbbbbblpd....", "..............ssssssssssssssssssssss............lpllllllllpd....", "..............lppppssssssssssssppppd............lppppppppppd....", "....llllllllllllllllllllllllllllllllllllllllll..lppppppppppd....", "...ssssssssssssssssssssssssssssssssssssssssssss.tttttttttttt....", "...ssssssssssssssssssssssssssssssssssssssssssss.tttttttttttt....", "...ssssssssssssssssssssssssssssssssssssssssssss..lppppppppd.....", "...ssssssssssssssssssssssssssssssssssssssssssss..lppppppppd.....", "...ssssssssssssssssssssssssssssssssssssssssssss..lpbbppbbpd.....", "..llllllllllllllllllllllllllllllllllllllllllllll.lpbbppbbpd.....", "..dddddddddddddddddddddddddddddddddddddddddddddd.lpbbppbbpd.....", "...llppppppppppppppppppppppppppppppppppppppppdd..lppppppppd.....", "...llplllpplllpppppppppppppppppppplllpplllpppdd..lppppppppd.....", "...llpbbbppbbbppppppppppppppppppppbbbppbbbpppdd..lpbbppbbpd.....", "...lllbbbllbbbllllllllllllllllllllbbbllbbbllldd..lpbbppbbpd.....", "...llpbsbppbsbppppppppppppppppppppbsbppbsbpppdd..lpbbppbbpd.....", "...llpbbbppbbbppppppppppppppppppppbbbppbbbpppdd..lppppppppd.....", "...llpbbbppbbbppppppppppppppppppppbbbppbbbpppdd..lppppppppd.....", "...llpbbbppbbbppppllllllllllllllppbbbppbbbpppdd..lpbbppbbpd.....", "...llppppppppppppplddddddddddddlpppppppppppppdd..lpbbppbbpd.....", "...llllllllllllllllddttttttttddlllllllllllllldd..lpbbppbbpd.....", "...llpppppppppppppldbttttttttbdlpppppppppppppdd..lppppppppd.....", "...llplllpplllppppldbbbbbbbbbbdlpplllpplllpppdd..lppppppppd.....", "...llpbbbppbbbppppldbbbbbbbbbbdlppbbbppbbbpppdd..lpbbppbbpd.....", "...llpbbbppbbbppppldbbbbbbbbbbdlppbbbppbbbpppdd..lpbbppbbpd.....", "...llpbbbppbbbppppldbbbbbbbbbbdlppbbbppbbbpppdd..lpbbppbbpd.....", "...lllbsbllbsbllllldbbttttttbbdlllbsbllbsbllldd..lppppppppd.....", "...llpbbbppbbbppppldbbttttttbbdlppbbbppbbbpppdd..lppppppppd.....", "...llpbbbppbbbppppldbbtlllltbbdlppbbbppbbbpppdd..lpbbppbbpd.....", "...llpbbbppbbbppppldbbtlllltbbdlppbbbppbbbpppdd..lpbbppbbpd.....", "...llpppppppppppppldbbtlllltbbdlpppppppppppppdd..lpbbppbbpd.....", "...llpppppppppppppldbbtlllltbbdlpppppppppppppdd..lppppppppd.....", "...lllllllllllllllldbbtlllltbbdlllllllllllllldd..lppppppppd.....", "...llpppppppppppppldbbtlllltbbdlpppppppppppppdd..lpbbppbbpd.....", "...llpppppppppppppldbbtlllltbbdlpppppppppppppdd..lpbbppbbpd.....", "...llpppppppppppppldbbtlllltbbdlpppppppppppppdd..lpbbppbbpd.....", "...llpppppppppppppldbbtlllltbbdlpppppppppppppdd..lppppppppd.....", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllll....", ".ddddddddddddddddddlllllllllllldddddddddddddddddddddddddddddd...", ".bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..."]
  },
  taiwan_food_stall: {
    id: 'taiwan_food_stall',
    name: 'Taiwan Night Market Stall & Sky Lanterns',
    mapId: 'TAIWAN',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    doorX: 13,
    doorW: 2,
    doorY: 10,
    slotNames: {"p": "Crimson Roof", "d": "Teak Wood Shade", "l": "Lantern Glow", "b": "Dark Outline", "s": "Sky Lanterns", "t": "Bamboo & Wood"},
    palette: {"p": "#dc2626", "d": "#78350f", "l": "#fef08a", "b": "#0f172a", "s": "#f97316", "t": "#b45309"},
    grid: ["................................................................", "..............................ddddd.............................", ".............................ppppppp............................", ".........ppppp.......l......pllppppdd...........................", "....l...sssssss.............pllppppdd.....l.......ppppp.........", ".......sllsssspp............pppppppdd............sssssss...l....", ".......sllsssspp............pppppppdd...........sllsssspp.......", ".......ssssssspp.............plllldd............sllsssspp.......", ".......ssssssspp.............plllldd............ssssssspp.......", "........sllllpp...............ddddd.............ssssssspp.......", "........sllllpp..................................sllllpp........", ".........ddddd...................................sllllpp........", "..................................................ddddd.........", ".......................l........................................", ".........................................l......................", "................................................................", "................................................................", "................................................................", "..............ddlllllllllllllllllllllllllllllllldd..............", "..............dddddddddddddddddddddddddddddddddddd..............", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "......pppppppppppppppppppppppppppppppppppppppppppppppppppp......", "....ppppppppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppdspppppp....", "....pppp.sppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsp.pppp....", "........dsppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppdspp........", ".......pdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppd.......", "......ppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppdsppds......", ".....pppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpp.....", "....dpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdppp....", "...dddddddddddddddddddddddddddddddddddddddddddddddddddddddddd...", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "...bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...", "......tddb.dd.........bbbbbbbbbbbbbbbbbbbb.........dd.tddb......", "......tddbllll........bddddddddddddddddddb........lllltddb......", "......tddbpppdd.......bdlplppllppllpplpldb.......ppppdtddb......", "......tddbllpdd.......bdldlddllddllddldldb.......pllpdtddb......", "......tddbllpdd.......bddddddddddddddddddb.......pllpdtddb......", "......tddbpppdd.......bbbbbbbbbbbbbbbbbbbb.......ppppdtddb......", "......tddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbtddb......", "......tddbbdddddddddddddddddlllllllldddddddddddddddddbtddb......", "......tddbbddtttttltttttttttllllllllttttttttlttttttddbtddb......", "......tddbbddttsslsslsssssssssssssssssssssslsslssttddbtddb......", "......tddbbddttssssssssssssssssssssssssssssssssssttddbtddb......", "......tddbbddttllllllddssssssssssssssssssllllllddttddbtddb......", "......tddbbddttttttttddssssssssssssssssssttttttddttddbtddb......", "......tddbbddttttttttddssssssssssssssssssttttttddttddbtddb......", "......tddbbddtllllllllddsssslllslllsssssllllllllddtddbtddb......", "......tddbbddtttttttttddtttblllblllbbtttttttttttddtddbtddb......", "......tddbbdddttttttttdddddbbbbbbbbbbdddttttttttdddddbtddb......", ".....llllllllllllllllllllllllllllllllllllllllllllllllllllll.....", ".....llllllllllllllllllllllllllllllllllllllllllllllllllllll.....", ".....dddddddddddddddddddddddddddddddddddddddddddddddddddddd.....", "......tttttttttttttttttttbbbbbbbbbbbbbbttttttttttttttttttt......", "......tttbbbbbbbbbbbbbbttbddddddddddddbttbbbbbbbbbbbbbbttt......", "......tttbppppppppppppbttbdlllllllllldbttbppppppppppppbttt......", "......tttbpsssssssssspbttbdlssssssssldbttbpsssssssssspbttt......", "......tttbpsssssssssspbttbdlssssssssldbttbpsssssssssspbttt......", "......tttbppppppppppppbttbdlssssssssldbttbppppppppppppbttt......", "......tttbbbbbbbbbbbbbbttbdlssssssssldbttbbbbbbbbbbbbbbttt......", "......tttttttttttttttttttbdlssssssssldbttttttttttttttttttt......", "......tttttttttttttttttttbdlssssssssldbttttttttttttttttttt......", "....dddddddddddddddddddddddllllllllllddddddddddddddddddddddd....", "...bbbbbbbbbbbbbbbbbbbbbbbbllllllllllbbbbbbbbbbbbbbbbbbbbbbbb...", "...bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..."]
  },
  netherlands_windmill: {
    id: 'netherlands_windmill',
    name: 'Kinderdijk Windmill & Tulip Field',
    mapId: 'NETHERLANDS',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    doorX: 13,
    doorW: 2,
    doorY: 10,
    slotNames: {"p": "Windmill Brick", "d": "Timber Shade", "l": "Canvas Sails", "b": "Deep Shadow", "s": "Tulip Meadow", "t": "Tulip Blooms"},
    palette: {"p": "#b45309", "d": "#78350f", "l": "#f8fafc", "b": "#0f172a", "s": "#16a34a", "t": "#ef4444"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "...............lll..............................................", "...............llll.............................................", "..............d.llll..............................d.............", "..............bd.llll............................dblll..........", "...............bd.llll..........................dbllll..........", "................bd.llll........................dbllll...........", ".................bd.llll......................dbllll............", "..................bd.llll....................dbllll.............", "...................bd.llll.....ld...........dbllll..............", "....................bd.llll...lppd.........dbllll...............", ".....................bd.llll.lppppd.......dbllll................", "......................bd.llllppppppd.....dbllll.................", ".......................bd.llppppppppd...dbllll..................", "........................bdlppppppppppd.dbllll...................", ".........................lppppppppppppdbllll....................", "........................lppppppppppppppdlll.....................", ".......................ppppppppppppppppppl......................", ".......................pppppppppppppppppp.......................", ".......................pppppppttttppppppp.......................", ".......................pppppppttttppppppp.......................", ".......................pppppppttttppppppp.......................", "........................llppppppppppppdd........................", "........................llppppppppppppdd........................", "........................llppppppppppppddl.......................", ".......................llppppppppppppppddl......................", ".......................llppppppppppppppddll.....................", ".......................llppppppppppppppddlll....................", "......................llpppppbbbbbbpppppddlll...................", "......................llpppppbttttbpppppddllll..................", "......................llpppppbttttbpppppdd.llll.................", ".....................llppppppbttttbppppppdd.llll................", ".....................llppppppbttttbppppppddd.llll...............", "....................dllppppppbbbbbbppppppddbd.llll..............", "...................dllppppppppppppppppppppddbd.llll.............", "..................dbllppppppppppppppppppppdd.bd.llll............", ".................dblllppppppppppppppppppppdd..bd.llll...........", "..............llllllllllllllllllllllllllllllllllllllll..........", "..............dddddddddddddddddddddddddddddddddddd.lll..........", "..............ddddddddddddddddddddddddddddddddddddd.............", "..............blllllppppppppppppppppppppppppdd....b.............", "...............lllllppppppppppppppppppppppppdd..................", "..................llppppppppppppppppppppppppdd..................", ".................llppppppppppppppppppppppppppdd.................", ".................llppppppppppppppppppppppppppdd.................", ".................llppppppppppppppppppppppppppdd.................", "................llpppppppppbbbbbbbbbbpppppppppdd................", "................llpppppppppbddddddddbpppppppppdd................", "................llpppppppppbddddddddbpppppppppdd................", "...............llppppppppppbdttttttdbppppppppppdd...............", "...............llppppppppppbdttttttdbppppppppppdd...............", "...............llppppppppppbdttttttdbppppppppppdd...............", "..............llpppppppppppbdttttttdbpppppppppppdd..............", "..............llpppppppppppbdttttttdbpppppppppppdd..............", "..............llpppppppppppbdttttttdbpppppppppppdd..............", "......t.l..t.llptplpptplpptblttttltdtplpptplpptplddt.l..t.l.....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  botswana_meerkats: {
    id: 'botswana_meerkats',
    name: 'Aqua Delta Meerkat Triplets',
    mapId: 'BOTSWANA',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    doorX: 13,
    doorW: 2,
    doorY: 10,
    slotNames: {"p": "Meerkat Fur", "d": "Termite Mound", "l": "Cream Belly", "b": "Eye Patches", "s": "Warm Burrow", "t": "Savanna Grass"},
    palette: {"p": "#d97706", "d": "#78350f", "l": "#fef3c7", "b": "#0f172a", "s": "#f59e0b", "t": "#16a34a"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "............................ppppppppp...........................", "............................plllllllp...........................", "............................pbblllbbp...........................", "............................pbblllbbp...........................", "............................plllblllp...........................", "............................ppppppppp...........................", "............................ppppppppp...........................", "............................pplllllpp...........................", ".............ppppppppp......dplllllpd...........................", ".............plllllllp......pddlllddp......ppppppppp............", ".............pbblllbbp......pddlllddp......plllllllp............", ".............pbblllbbp......dplllllpd......pbblllbbp............", ".............plllblllp......pplllllpp......pbblllbbp............", ".............ppppppppp......pplllllpp......plllblllp............", ".............ppppppppp......dplllllpd......ppppppppp............", ".............pplllllpp......pplllllpp......ppppppppp............", ".............dplllllpd......pplllllpp......pplllllpp............", ".............pddlllddp......dplllllpd......dplllllpd............", ".............pddlllddp......pplllllpp......pddlllddp............", ".............dplllllpd......pplllllpp......pddlllddp............", ".............pplllllpp......dplllllpd......dplllllpd............", ".............pplllllpp......pplllllpp......pplllllpp............", ".............dplllllpd......pplllllpp......pplllllpp............", ".............pplllllpp......dplllllpd......dplllllpd............", ".............pplllllpp......pplllllpp......pplllllpp............", ".............dplllllpd......pplllllpp......pplllllpp............", ".............pplllllppdddddddplllllpddddddddplllllpd............", ".............pplllllppddddddpplllllppddddddpplllllppdd..........", ".............dplllllpdddddddpplllllppddddddpplllllppdd..........", ".............pplllllppdddddddplllllpddddddddplllllpddd..........", ".............pplllllppddddddpplllllppddddddpplllllppdd..........", ".............dpppppppdddddddpppppppppddddddpppppppppdd..........", ".............ppppddddddddddddddddddddddddddddddbbbb.............", "............ppppddddddddddddddddddddddddddddddddbbbb............", "...........ppppddddddddddbbbbbbbbbbbbbbddddddddddbbbb...........", "...........ppppddddddddddbssssssssssssbddddddddddbbbb...........", "..........ppppdddddddddddbssssssssssssbdddddddddddbbbb..........", ".........ppppddddddddddddbssllllllllssbddddddddddddbbbb.........", ".........ppppddddddddddddbssllllllllssbddddddddddddbbbb.........", "........ppppdddddddddddddbssllllllllssbdddddddddddddbbbb........", ".......ppppddddddddddddddbssllllllllssbddddddddddddddbbbb.......", ".......ppppddddddddddddddbssllllllllssbddddddddddddddbbbb.......", "......ppppdddddddddddddddbssllllllllssbdddddddddddddddbbbb......", ".....ppppddddddddddddddddbssllllllllssbddddddddddddddddbbbb.....", ".....ptttdtttddddddddddddbssllllllllssbdddddddddddddtttbttt.....", "....pptttdtttddddddddddddbssllllllllssbdddddddddddddtttdtttb....", "...ppptttdtttddddddddddddbssllllllllssbdddddddddddddtttdtttbb...", "...ppppddddddddddddddddddbssllllllllssbddddddddddddddddddbbbb...", "................................................................", "................................................................"]
  }
};

const NON_INTERACTIVE_MONUMENT_DEFS = {
  ryugyong_tower: {
    id: "ryugyong_tower",
    name: "Ryugyong Pyramid",
    mapId: "NORTH_KOREA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#475569", "d": "#1e293b", "l": "#cbd5e1", "b": "#0f172a", "s": "#38bdf8", "t": "#facc15"},
    grid: ["................................................................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "..............................lttd..............................", "..............................lldd..............................", "..............................llsd..............................", ".............................llppdd.............................", ".............................llppdd.............................", "............................llppppdd............................", "............................llssssdd............................", "...........................llppppppdd...........................", "...........................llppppppdd...........................", "..........................llppppppppdd..........................", "..........................llssssssssdd..........................", "..........................llppppppppdd..........................", ".........................llppppppppppdd.........................", ".........................llppppppppppdd.........................", "........................llssssssssssssdd........................", "........................llppppppppppppdd........................", ".......................llppppppppppppppdd.......................", ".......................llppppppppppppppdd.......................", "......................llssssssssssssssssdd......................", "......................llppppppppppppppppdd......................", ".....................llppppppppppppppppppdd.....................", ".....................llppppppppppppppppppdd.....................", ".....................llssssssssssssssssssdd.....................", "....................llppppppppppppppppppppdd....................", "....................llppppppppppppppppppppdd....................", "...................llppppppppppppppppppppppdd...................", "...................llssssssssssssssssssssssdd...................", "..................llppppppppppppppppppppppppdd..................", "..................llppppppppppppppppppppppppdd..................", ".................llppppppppppppppppppppppppppdd.................", ".................llssssssssssssssssssssssssssdd.................", ".................llppppppppppppppppppppppppppdd.................", "................llppppppppppppppppppppppppppppdd................", "................llppppppppppppppppppppppppppppdd................", "...............llssssssssssssssssssssssssssssssdd...............", "...............llppppppppppppppppppppppppppppppdd...............", "..............llppppppppppppppppppppppppppppppppdd..............", "..............llppppppppppppppppppppppppppppppppdd..............", ".............llssssssssssssssssssssssssssssssssssdd.............", ".............llppppppppppppppppppppppppppppppppppdd.............", "............llppppppppppppppppppppppppppppppppppppdd............", "............llppppppppppppppppppppppppppppppppppppdd............", "............llssssssssssssssssssssssssssssssssssssdd............", "...........llppppppppppppppppppppppppppppppppppppppdd...........", "...........llppppppppppppppppppppppppppppppppppppppdd...........", "..........llppppppppppppppppppppppppppppppppppppppppdd..........", "..........llssssssssssssssssssssssssssssssssssssssssdd..........", ".........llppppppppppppppppppppppppppppppppppppppppppdd.........", ".........llppppppppppppppppppppppppppppppppppppppppppdd.........", "........llppppppppppppppppppppppppppppppppppppppppppppdd........", "........llssssssssssssssssssssssssssssssssssssssssssssdd........", "........llppppppppppppppppppppppppppppppppppppppppppppdd........", ".......llppppppppppppppppppppppppppppppppppppppppppppppdd.......", ".......llpppppppddddddddddddddddddddddddddddddddpppppppdd.......", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..............", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.............."]
  },
  blarney_castle: {
    id: "blarney_castle",
    name: "Blarney Castle",
    mapId: "IRELAND",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#94a3b8", "d": "#475569", "l": "#e2e8f0", "b": "#0f172a", "s": "#16a34a", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppddll..ll..ll..ll..ll..llppppppppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddpppppbbbbbbbbbbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  brandenburg_gate: {
    id: "brandenburg_gate",
    name: "Brandenburg Gate",
    mapId: "GERMANY",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#d6d3d1", "d": "#78716c", "l": "#fafaf9", "b": "#0f172a", "s": "#64748b", "t": "#ca8a04"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "............................llllllll............................", "............................llllllll............................", "..........................ttlllllllltt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "........llllllllllllllllllllllllllllllllllllllllllllllll........", "........llllllllllllllllllllllllllllllllllllllllllllllll........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........dddddddddddddddddddddddddddddddddddddddddddddddd........", "........dddddddddddddddddddddddddddddddddddddddddddddddd........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  atomium: {
    id: "atomium",
    name: "Atomium",
    mapId: "BELGIUM",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#94a3b8", "d": "#475569", "l": "#f8fafc", "b": "#0f172a", "s": "#38bdf8", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "...........................pppppppppp...........................", "...........................pllllppppp...........................", "...........................pllllppppp...........................", "...........................pllllppppp...........................", "...........................pllllppppp...........................", "...........................pppppppppp...........................", "...........................pppppppppp...........................", "..........................dpppppppbbb...........................", "........................dddpppppppbbbdd.........................", ".......................ddddpppppppbbbddd........................", "......................ddd......dd.....ddd.......................", ".....................ddd.......dd......ddd......................", "....................dddd.......dd.......ddd.....................", "..................dddd.........dd........dddd...................", ".........ppppppppppdd..........dd.........dddpppppppppp.........", ".........pllllppppp............dd...........dpllllppppp.........", ".........pllllppppp............dd............pllllppppp.........", ".........pllllppppp............dd............pllllppppp.........", ".........pllllppppp............dd............pllllppppp.........", ".........pppppppppp............dd............pppppppppp.........", ".........ppppppppppdd..........dd.........dddpppppppppp.........", ".........pppppppbbbdddd........dd.......dddddpppppppbbb.........", ".........pppppppbbb.ddddd..pppppppppp.ddddd..pppppppbbb.........", ".........pppppppbbb...dddddpllllpppppddddd...pppppppbbb.........", ".............dd.........dddpllllpppppdd..........dd.............", ".............dd...........dpllllppppp............dd.............", ".............dd............pllllppppp............dd.............", ".............dd............pppppppppp............dd.............", ".............dd............pppppppppp............dd.............", ".............dd............pppppppbbb............dd.............", ".............dd............pppppppbbb............dd.............", ".............dd............pppppppbbb............dd.............", ".............dd................dd................dd.............", ".............dd................dd................dd.............", ".........pppppppppp............dd............pppppppppp.........", ".........pllllppppp............dd............pllllppppp.........", ".........pllllppppp............dd............pllllppppp.........", ".........pllllppppp............dd............pllllppppp.........", ".........pllllppppp............dd............pllllppppp.........", ".........pppppppppp............dd............pppppppppp.........", ".........pppppppppp............dd...........dpppppppppp.........", ".........pppppppbbbdd..........dd.........dddpppppppbbb.........", ".........pppppppbbbdddd........dd.......dddddpppppppbbb.........", ".........pppppppbbb.dddd.......dd......dddd..pppppppbbb.........", "......................dddd.ppppppppppddddd......................", ".......................ddddpllllpppppddd........................", ".........................ddpllllpppppd..........................", "...........................pllllppppp...........................", "...........................pllllppppp...........................", "...........................pppppppppp...........................", "...........................pppppppppp...........................", "...........................pppppppbbb...........................", "...........................pppppppbbb...........................", "...........................pppppppbbb...........................", "................................................................", "..................dddddddddddddddddddddddddddd..................", "..................dddddddddddddddddddddddddddd..................", "..................dddddddddddddddddddddddddddd..................", "................................................................"]
  },
  cn_tower: {
    id: "cn_tower",
    name: "CN Tower",
    mapId: "CANADA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#cbd5e1", "d": "#64748b", "l": "#ffffff", "b": "#0f172a", "s": "#ef4444", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", "........................llllllbbbbdlllll........................", "........................llllllppppdlllll........................", "........................lsssslppppdssssl........................", "........................lsssslppppdssssl........................", "........................llllllppppdlllll........................", "........................llllllppppdlllll........................", "..........................ddlbbbbbbddd..........................", "..........................ddlppppppddd..........................", "..........................ddlppppppddd..........................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lbbbbbbd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lbbbbbbbbd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lbbbbbbbbd...........................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lbbbbbbbbbbd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", ".........................lbbbbbbbbbbbbd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..............", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.............."]
  },
  nassau_lighthouse: {
    id: "nassau_lighthouse",
    name: "Hog Island Lighthouse",
    mapId: "BAHAMAS",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#ef4444", "d": "#991b1b", "l": "#ffffff", "b": "#0f172a", "s": "#0284c7", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "...............................lb...............................", "..............................lddb..............................", ".............................lddddb.............................", "............................lddddddb............................", "...........................lddddddddb...........................", "..........................lddddddddddb..........................", "...........................tttttttttt...........................", "...........................tttttttttt...........................", "...........................ttlllllltt...........................", "...........................ttlllllltt...........................", "...........................ttlllllltt...........................", "...........................ttlllllltt...........................", "...........................tttttttttt...........................", "...........................tttttttttt...........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", "....................ppppppppppppppppppppppdd....................", "....................ppppppppppppppppppppppdd....................", "....................ppppppppppppppppppppppdd....................", "......ssssssssssssssssssssssssssssssssssssssssssssssssssss......", "......ssssssssssssssssssssssssssssssssssssssssssssssssssss......", "......ssssssssssssssssssssssssssssssssssssssssssssssssssss......", "......ssssssssssssssssssssssssssssssssssssssssssssssssssss......", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  el_morro: {
    id: "el_morro",
    name: "El Morro Lighthouse",
    mapId: "CUBA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#d97706", "d": "#78350f", "l": "#fef3c7", "b": "#0f172a", "s": "#0d9488", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "...............................lb...............................", "..............................lddb..............................", ".............................lddddb.............................", "............................lddddddb............................", "...........................lddddddddb...........................", "..........................lddddddddddb..........................", "...........................tttttttttt...........................", "...........................tttttttttt...........................", "...........................ttlllllltt...........................", "...........................ttlllllltt...........................", "...........................ttlllllltt...........................", "...........................ttlllllltt...........................", "...........................tttttttttt...........................", "...........................tttttttttt...........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", "..........................ppppppppppdd..........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", ".........................lllllllllllldd.........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", "........................ppppppppppppppdd........................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", ".......................lllllllllllllllldd.......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", "......................ppppppppppppppppppdd......................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", ".....................lllllllllllllllllllldd.....................", "....................ppppppppppppppppppppppdd....................", "....................ppppppppppppppppppppppdd....................", "....................ppppppppppppppppppppppdd....................", "......ssssssssssssssssssssssssssssssssssssssssssssssssssss......", "......ssssssssssssssssssssssssssssssssssssssssssssssssssss......", "......ssssssssssssssssssssssssssssssssssssssssssssssssssss......", "......ssssssssssssssssssssssssssssssssssssssssssssssssssss......", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  devon_house: {
    id: "devon_house",
    name: "Devon House Pavilion",
    mapId: "JAMAICA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#facc15", "d": "#b45309", "l": "#ffffff", "b": "#0f172a", "s": "#15803d", "t": "#ef4444"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "...............................ld...............................", "..............................lppd..............................", ".............................lppppd.............................", "............................lppppppd............................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", ".........................lppppppppppppd.........................", "........................lppppppppppppppd........................", ".......................lppppppppppppppppd.......................", "......................lppppppppppppppppppd......................", ".....................lppppppppppppppppppppd.....................", "....................lppppppppppppppppppppppd....................", "...................lppppppppppppppppppppppppd...................", "..................lppppppppppppppppppppppppppd..................", ".................lppppppppppppppppppppppppppppd.................", "................lppppppppppppppppppppppppppppppd................", "...............lppppppppppppppppppppppppppppppppd...............", "..............lppppppppppppppppppppppppppppppppppd..............", ".............lppppppppppppppppppppppppppppppppppppd.............", "............lppppppppppppppppppppppppppppppppppppppd............", "...........lppppppppppppppppppppppppppppppppppppppppd...........", "..........lppppppppppppppppppppppppppppppppppppppppppd..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  citadelle_haiti: {
    id: "citadelle_haiti",
    name: "Citadelle Laferriere",
    mapId: "HAITI",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#a8a29e", "d": "#57534e", "l": "#f5f5f4", "b": "#0f172a", "s": "#16a34a", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppddll..ll..ll..ll..ll..llppppppppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddpppppbbbbbbbbbbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  faro_colon: {
    id: "faro_colon",
    name: "Alcazar de Colon",
    mapId: "DOMINICAN_REPUBLIC",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#d97706", "d": "#92400e", "l": "#fef3c7", "b": "#0f172a", "s": "#0284c7", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "............................llllllll............................", "............................llllllll............................", "..........................ttlllllllltt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "........llllllllllllllllllllllllllllllllllllllllllllllll........", "........llllllllllllllllllllllllllllllllllllllllllllllll........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........dddddddddddddddddddddddddddddddddddddddddddddddd........", "........dddddddddddddddddddddddddddddddddddddddddddddddd........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  table_mountain: {
    id: "table_mountain",
    name: "Table Mountain",
    mapId: "SOUTH_AFRICA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#78716c", "d": "#44403c", "l": "#f8fafc", "b": "#0f172a", "s": "#15803d", "t": "#f59e0b"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd...."]
  },
  mokorotlo_hut: {
    id: "mokorotlo_hut",
    name: "Mokorotlo Pavilion",
    mapId: "LESOTHO",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#ca8a04", "d": "#78350f", "l": "#fef08a", "b": "#0f172a", "s": "#1d4ed8", "t": "#16a34a"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "...............................ld...............................", "..............................lppd..............................", ".............................lppppd.............................", "............................lppppppd............................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", ".........................lppppppppppppd.........................", "........................lppppppppppppppd........................", ".......................lppppppppppppppppd.......................", "......................lppppppppppppppppppd......................", ".....................lppppppppppppppppppppd.....................", "....................lppppppppppppppppppppppd....................", "...................lppppppppppppppppppppppppd...................", "..................lppppppppppppppppppppppppppd..................", ".................lppppppppppppppppppppppppppppd.................", "................lppppppppppppppppppppppppppppppd................", "...............lppppppppppppppppppppppppppppppppd...............", "..............lppppppppppppppppppppppppppppppppppd..............", ".............lppppppppppppppppppppppppppppppppppppd.............", "............lppppppppppppppppppppppppppppppppppppppd............", "...........lppppppppppppppppppppppppppppppppppppppppd...........", "..........lppppppppppppppppppppppppppppppppppppppppppd..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  sibebe_kraal: {
    id: "sibebe_kraal",
    name: "Royal Kraal & Sibebe",
    mapId: "ESWATINI",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#b45309", "d": "#78350f", "l": "#fde68a", "b": "#0f172a", "s": "#3f6212", "t": "#dc2626"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "...............................ld...............................", "..............................lppd..............................", ".............................lppppd.............................", "............................lppppppd............................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", ".........................lppppppppppppd.........................", "........................lppppppppppppppd........................", ".......................lppppppppppppppppd.......................", "......................lppppppppppppppppppd......................", ".....................lppppppppppppppppppppd.....................", "....................lppppppppppppppppppppppd....................", "...................lppppppppppppppppppppppppd...................", "..................lppppppppppppppppppppppppppd..................", ".................lppppppppppppppppppppppppppppd.................", "................lppppppppppppppppppppppppppppppd................", "...............lppppppppppppppppppppppppppppppppd...............", "..............lppppppppppppppppppppppppppppppppppd..............", ".............lppppppppppppppppppppppppppppppppppppd.............", "............lppppppppppppppppppppppppppppppppppppppd............", "...........lppppppppppppppppppppppppppppppppppppppppd...........", "..........lppppppppppppppppppppppppppppppppppppppppppd..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  deadvlei_dunes: {
    id: "deadvlei_dunes",
    name: "Deadvlei Camel Thorn Trees",
    mapId: "NAMIBIA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#ea580c", "d": "#9a3412", "l": "#f8fafc", "b": "#0f172a", "s": "#cbd5e1", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "........................ppppppddddddddddddddddddddddddddddddddd.", ".......................pppppppddddddddddddddddddddddddddddddddd.", "......................ppppppppddddddddddddddddddddddddddddddddd.", ".....................ppppppppppdddddddddddddddddddddddddddddddd.", "....................pppppppppppdddddddddddddddddddddddddddddddd.", "...................pppppppppppppddddddddddddddddddddddddddddddd.", "..................ppppppppppppppddddddddddddddddddddddddddddddd.", ".................pppppppppppppppddddddddddddddddddddddddddddddd.", "................pppppppppppppppppdddddddddddddddddddddddddddddd.", "...............ppppppppppppppppppdddddddddddddddddddddddddddddd.", "..............ppppppppppppppppppppddddddddddddddddddddddddddddd.", ".............pppppppppppppppppppppddddddddddddddddddddddddddddd.", "............ppppppppppppppppppppppddddddddddddddddddddddddddddd.", "...........ppppppppppppppppppppppppddddddbdbddddddddddddddddddd.", "..........pppppppppppppppppppppppppddddddbbdddddddddddddddddddd.", ".........ppppppppppppppppbpbpppppbbbddbbbdddddddddddddddddddddd.", "........pppppppppppppppbpbbbpppppbbbdbbdddddddddddddddddddddddd.", ".......ppppppppppppppppbbpppbbbppbbbbdddddddddddddddddddddddddd.", "......pbpbpppppbbbppbbbpppppppbbpbbbpddddddddddddddddddddbdbddd.", ".....pppbbpppppbbbpbbpppppppppppbbbbpddddddddddddddddddddbbdddd.", "....ppppppbbbppbbbbppppppppppppppbbbppdddbdbdddddbbbddbbbdddddd.", "...pppppppppbbpbbbpppppppppppppppbbbppddddbbdddddbbbdbbdddddddd.", "..ppppppppppppbbbbpppppppppppppppbbbppddddddbbbddbbbbdddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbpppdddddddbbdbbbddddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbpppdddddddddbbbbddddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbppppdddddddddbbbddddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbppppdddddddddbbbddddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbppppdddddddddbbbddddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbpppppddddddddbbbddddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbpppppddddddddbbbddddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbppppppdddddddbbbddddddddddd.", ".ppppppppppppppbbbpppppppppppppppbbbppppppdddddddbbbddddddddddd.", ".llllllllllllllbbblllllllllllllllbbblllllllllllllbbblllllllllll.", ".llllllllllllllbbblllllllllllllllbbblllllllllllllbbblllllllllll.", ".llllllllllllllbbblllllllllllllllbbblllllllllllllbbblllllllllll.", ".llllllllllllllbbblllllllllllllllbbblllllllllllllbbblllllllllll.", ".lllssssslllllsbbbslllllsssssllllbbbssslllllsssssbbbllsssssllll.", ".llllllllllllllbbblllllllllllllllbbblllllllllllllbbblllllllllll.", ".llllllllllllllbbblllllllllllllllbbblllllllllllllbbblllllllllll.", ".llllllllllllllbbblllllllllllllllbbblllllllllllllbbblllllllllll.", ".llllllllllllllbbblllllllllllllllbbblllllllllllllllssssssslllll.", ".lllssssslllllsbbbslllllsssssllllbbbssslllllsssssllssssssssllll.", ".llllllllllllllllssssssslllllllllbbblllllllllllllllllllllllllll.", ".llllllllllllllllssssssslllllllllbbblllllllllllllllllllllllllll.", ".llllllllllllllllllllllllllllllllbbblllllllllllllllllllllllllll.", ".llllllllllllllllllllllllllllllllllssssssslllllllllllllllllllll.", ".lllssssslllllssssslllllssssslllllssssssssllssssslllllsssssllll.", ".llllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll.", ".dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd.", ".dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd.", ".dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd.", ".dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd."]
  },
  great_zimbabwe: {
    id: "great_zimbabwe",
    name: "Great Zimbabwe Tower",
    mapId: "ZIMBABWE",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#78716c", "d": "#44403c", "l": "#e7e5e4", "b": "#0f172a", "s": "#16a34a", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppddll..ll..ll..ll..ll..llppppppppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddpppppbbbbbbbbbbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  victoria_falls: {
    id: "victoria_falls",
    name: "Victoria Falls",
    mapId: "ZAMBIA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#57534e", "d": "#292524", "l": "#f0f9ff", "b": "#0f172a", "s": "#0284c7", "t": "#22c55e"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd...."]
  },
  maputo_fort: {
    id: "maputo_fort",
    name: "Fortaleza de Maputo",
    mapId: "MOZAMBIQUE",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#b91c1c", "d": "#7f1d1d", "l": "#fef3c7", "b": "#0f172a", "s": "#0284c7", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppddll..ll..ll..ll..ll..llppppppppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddpppppbbbbbbbbbbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  sky_tower_nz: {
    id: "sky_tower_nz",
    name: "Auckland Sky Tower",
    mapId: "NEW_ZEALAND",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#cbd5e1", "d": "#475569", "l": "#ffffff", "b": "#0f172a", "s": "#0d9488", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", "........................llllllbbbbdlllll........................", "........................llllllppppdlllll........................", "........................lsssslppppdssssl........................", "........................lsssslppppdssssl........................", "........................llllllppppdlllll........................", "........................llllllppppdlllll........................", "..........................ddlbbbbbbddd..........................", "..........................ddlppppppddd..........................", "..........................ddlppppppddd..........................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lbbbbbbd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lbbbbbbbbd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lbbbbbbbbd...........................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lbbbbbbbbbbd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", ".........................lbbbbbbbbbbbbd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..............", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.............."]
  },
  tuvalu_atoll: {
    id: "tuvalu_atoll",
    name: "Funafuti Atoll Shrine",
    mapId: "TUVALU",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#d97706", "d": "#78350f", "l": "#fef08a", "b": "#0f172a", "s": "#0284c7", "t": "#22c55e"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "...............................ld...............................", "..............................lppd..............................", ".............................lppppd.............................", "............................lppppppd............................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", ".........................lppppppppppppd.........................", "........................lppppppppppppppd........................", ".......................lppppppppppppppppd.......................", "......................lppppppppppppppppppd......................", ".....................lppppppppppppppppppppd.....................", "....................lppppppppppppppppppppppd....................", "...................lppppppppppppppppppppppppd...................", "..................lppppppppppppppppppppppppppd..................", ".................lppppppppppppppppppppppppppppd.................", "................lppppppppppppppppppppppppppppppd................", "...............lppppppppppppppppppppppppppppppppd...............", "..............lppppppppppppppppppppppppppppppppppd..............", ".............lppppppppppppppppppppppppppppppppppppd.............", "............lppppppppppppppppppppppppppppppppppppppd............", "...........lppppppppppppppppppppppppppppppppppppppppd...........", "..........lppppppppppppppppppppppppppppppppppppppppppd..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  samoa_fale: {
    id: "samoa_fale",
    name: "Traditional Samoan Fale",
    mapId: "SAMOA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#b45309", "d": "#78350f", "l": "#fef3c7", "b": "#0f172a", "s": "#0d9488", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "...............................ld...............................", "..............................lppd..............................", ".............................lppppd.............................", "............................lppppppd............................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", ".........................lppppppppppppd.........................", "........................lppppppppppppppd........................", ".......................lppppppppppppppppd.......................", "......................lppppppppppppppppppd......................", ".....................lppppppppppppppppppppd.....................", "....................lppppppppppppppppppppppd....................", "...................lppppppppppppppppppppppppd...................", "..................lppppppppppppppppppppppppppd..................", ".................lppppppppppppppppppppppppppppd.................", "................lppppppppppppppppppppppppppppppd................", "...............lppppppppppppppppppppppppppppppppd...............", "..............lppppppppppppppppppppppppppppppppppd..............", ".............lppppppppppppppppppppppppppppppppppppd.............", "............lppppppppppppppppppppppppppppppppppppppd............", "...........lppppppppppppppppppppppppppppppppppppppppd...........", "..........lppppppppppppppppppppppppppppppppppppppppppd..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  fiji_sri_siva_temple: {
    id: "fiji_sri_siva_temple",
    name: "Sri Siva Subramaniya Temple (Nadi)",
    mapId: "FIJI",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Gopuram Magenta", "d": "Crimson Shade", "l": "Ivory Stone", "b": "Sanctum Shadow", "s": "Turquoise Tier", "t": "Sacred Gold"},
    palette: {"p": "#ec4899", "d": "#9d174d", "l": "#fef9c3", "b": "#1e1b4b", "s": "#06b6d4", "t": "#facc15"},
    grid: ["................................................................", "...............................ll...............................", ".......................ll..ll..tt..ll..ll.......................", ".......................tt..tt..tt..tt..tt.......................", ".......................tt..tt..tt..tt..tt.......................", ".......................tt..tt..tt..tt..tt.......................", "......................tttttttttttttttttttt......................", "......................tttttttttttttttttttt......................", "....................plllllllltbbbbtllllllllp....................", "....................ppppppppptbllbtppppppppp....................", "...................dddddddddddddddddddddddddd...................", "..................tttttttttttttttttttttttttttt..................", "..................tttttttttttttttttttttttttttt..................", "...................ssstttssssttttttsssstttsss...................", "...................ssslblsssstbllbtsssslblsss...................", "...................ssslblsssstbllbtsssslblsss...................", "................tt.dddddddddddddddddddddddddd.tt................", "...............tttttttttttttttttttttttttttttttttt...............", "................ptttpptttppppttttttpppptttpptttp................", "................plblpplblpppptbllbtpppplblpplblp................", "................plblpplblpppptbllbtpppplblpplblp................", "................plblpplblpppptbllbtpppplblpplblp................", ".............tt.dddddddddddddddddddddddddddddddd.tt.............", "............tttttttttttttttttttttttttttttttttttttttt............", ".............sssstttsstttssssttttttsssstttsstttssss.............", ".............sssslblsslblsssstbllbtsssslblsslblssss.............", ".............sssslblsslblsssstbllbtsssslblsslblssss.............", ".............sssslblsslblsssstbllbtsssslblsslblssss.............", "..........tt.dddddddddddddddddddddddddddddddddddddd.tt..........", ".........tttttttttttttttttttttttttttttttttttttttttttttt.........", "..........pptttpptttpptttppppttttttpppptttpptttpptttpp..........", "..........pplblpplblpplblpppptbllbtpppplblpplblpplblpp..........", "..........pplblpplblpplblpppptbllbtpppplblpplblpplblpp..........", "..........pplblpplblpplblpppptbllbtpppplblpplblpplblpp..........", ".......tt.dddddddddddddddddddddddddddddddddddddddddddd.tt.......", "......tttttttttttttttttttttttttttttttttttttttttttttttttttt......", ".......ssssstttsstttsstttssssttttttsssstttsstttsstttsssss.......", ".......ssssslblsslblsslblsssstbllbtsssslblsslblsslblsssss.......", ".......ssssslblsslblsslblsssstbllbtsssslblsslblsslblsssss.......", ".......ssssslblsslblsslblsssstbllbtsssslblsslblsslblsssss.......", ".......dddddddddddddddddddddddddddddddddddddddddddddddddd.......", ".....tttttttttttttttttttttttttttttttttttttttttttttttttttttt.....", ".....tttttttttttttttttttttttttttttttttttttttttttttttttttttt.....", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "......pppppppppppppppppppppppppppppppppppppppppppppppppppp......", "......ddllddlllplddlllddlttttttttttttttlddlllddlplllddlldd......", "......ddllddlllplttlllttltddddddddddddtlttlllttlplllddlldd......", "......ddllddlllplttpppttltdbbbbbbbbbbdtlttpppttlplllddlldd......", "......ddllddlllplttbbbttltdbbbbbbbbbbdtlttbbbttlplllddlldd......", "......ddllddlllplttbtbttltdbbbbbbbbbbdtlttbtbttlplllddlldd......", "......ddllddlllplttbtbttltdbbbbbbbbbbdtlttbtbttlplllddlldd......", "......ddllddlllplttbtbttltdbbbttttbbbdtlttbtbttlplllddlldd......", "......ddllddlllplttbtbttltdbbbtlltbbbdtlttbtbttlplllddlldd......", "......ddllddlllplttbbbttltdbbbtlltbbbdtlttbbbttlplllddlldd......", "......ddllddlllplttlllttltdbbbttttbbbdtlttlllttlplllddlldd......", "......ddllddlllplttlllttltdbbbbddbbbbdtlttlllttlplllddlldd......", "......ddllddlllplddlllddltdbbbbddbbbbdtlddlllddlplllddlldd......", "......lllllllllpppppppppptdbbbbddbbbbdtpppppppppplllllllll......", "....dddddddddddddddddddddddttttttttttddddddddddddddddddddddd....", "....ddddddddddddddddddddddppppppppppppdddddddddddddddddddddd....", "...llllllllllllllllllllllttttttttttttttllllllllllllllllllllll...", "...lllllllllllllllllllllpppppppppppppppplllllllllllllllllllll...", "..bbbbbbbbbbbbbbbbbbbbbttttttttttttttttttbbbbbbbbbbbbbbbbbbbbb..", "..bbbbbbbbbbbbbbbbbbbbbttttttttttttttttttbbbbbbbbbbbbbbbbbbbbb.."]
  },
  tonga_trilithon: {
    id: "tonga_trilithon",
    name: "Ha'amonga 'a Maui",
    mapId: "TONGA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#a8a29e", "d": "#57534e", "l": "#e7e5e4", "b": "#0f172a", "s": "#15803d", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "............................llllllll............................", "............................llllllll............................", "..........................ttlllllllltt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "..........................tttttttttttt..........................", "........llllllllllllllllllllllllllllllllllllllllllllllll........", "........llllllllllllllllllllllllllllllllllllllllllllllll........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........dddddddddddddddddddddddddddddddddddddddddddddddd........", "........dddddddddddddddddddddddddddddddddddddddddddddddd........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "..........lpppd.....lpppd.....lpppd.....lpppd.....lpppd.........", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "......dddddddddddddddddddddddddddddddddddddddddddddddddddd......", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  mount_yasur: {
    id: "mount_yasur",
    name: "Mount Yasur Volcano",
    mapId: "VANUATU",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#57534e", "d": "#292524", "l": "#fde047", "b": "#0f172a", "s": "#ef4444", "t": "#f97316"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........lllllllllllllllllllllllllllllllllllllllldddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "........ppppppppppppppppsssllllllllllsssppppppppdddddddd........", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd...."]
  },
  solomon_shrine: {
    id: "solomon_shrine",
    name: "Solomon Canoe House",
    mapId: "SOLOMON_ISLANDS",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#92400e", "d": "#451a03", "l": "#fef3c7", "b": "#0f172a", "s": "#047857", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "...............................ld...............................", "..............................lppd..............................", ".............................lppppd.............................", "............................lppppppd............................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", ".........................lppppppppppppd.........................", "........................lppppppppppppppd........................", ".......................lppppppppppppppppd.......................", "......................lppppppppppppppppppd......................", ".....................lppppppppppppppppppppd.....................", "....................lppppppppppppppppppppppd....................", "...................lppppppppppppppppppppppppd...................", "..................lppppppppppppppppppppppppppd..................", ".................lppppppppppppppppppppppppppppd.................", "................lppppppppppppppppppppppppppppppd................", "...............lppppppppppppppppppppppppppppppppd...............", "..............lppppppppppppppppppppppppppppppppppd..............", ".............lppppppppppppppppppppppppppppppppppppd.............", "............lppppppppppppppppppppppppppppppppppppppd............", "...........lppppppppppppppppppppppppppppppppppppppppd...........", "..........lppppppppppppppppppppppppppppppppppppppppppd..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..........tttttttttttttttttttttttttttttttttttttttttttt..........", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddd.......ddd...........ddd.......ddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "..............ddbbbbbbbbllllllllllllllllbbbbbbbbddd.............", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  mitad_del_mundo: {
    id: "mitad_del_mundo",
    name: "Mitad del Mundo",
    mapId: "ECUADOR",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#a8a29e", "d": "#57534e", "l": "#f5f5f4", "b": "#0f172a", "s": "#dc2626", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lbbbbd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", "............................lbbbbbbd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lbbbbbbd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lbbbbbbbbd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lbbbbbbbbd...........................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lbbbbbbbbbbd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", ".........................lbbbbbbbbbbbbd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..............", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.............."]
  },
  salar_uyuni_arch: {
    id: "salar_uyuni_arch",
    name: "Salar de Uyuni Mirror Flats",
    mapId: "BOLIVIA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#cbd5e1", "d": "#64748b", "l": "#ffffff", "b": "#0f172a", "s": "#38bdf8", "t": "#fef08a"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..sssssssssssllllllllsssssssssssssssssssssssssssssssssssssssss..", "..sssssssssssllllllllsssssssssssssssssssssssssssssssssssssssss..", "..ssssssssllllllllllllllssssssssssssssssssssllllllllssssssssss..", "..ssssssssllllllllllllllssssssssssssssssssssllllllllssssssssss..", "..ssssssssllllllllllllllssssssssssssssssllllllllllllllllssssss..", "..ssssssssllllllllllllllssssssssssssssssllllllllllllllllssssss..", "..ssssssssssssssssssssssssssssssssssssssllllllllllllllllssssss..", "..ssssssssssssssssssssssssssssssssssssssllllllllllllllllssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssddddllllllllddddssssssssssssssssssssss..", "..sssssssssssssssssssssdddddlllllllldddddsssssssssssssssssssss..", "..ssssssssssssssssssssddddddddddddddddddddssssssssssssssssssss..", "..sssssssssssssssssssddddddddddddddddddddddsssssssssssssssssss..", "....................dddddddddddddddddddddddd....................", "...................dddddddddddddddddddddddddd...................", "..................dddddddddddddddddddddddddddd..................", ".................dddddddddddddddddddddddddddddd.................", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..llplllllllplllllllplllllllplllllllplllllllplllllllplllllllll..", "..lllplllllllplllllllplllllllplllllllplllllllplllllllpllllllll..", "..llllllllppppppppppppppppppppppppppppppppppppppppppppllllllll..", "..llllllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..llllllllsssssssssddddddddddddddddddddddddddsssssssssllllllll..", "..llllllllssssssssssddddddddddddddddddddddddssssssssssllllllll..", "..llplllllsssssssssssddddddddddddddddddddddsssssssssssllllllll..", "..lllpllllssssssssssssddddddddddddddddddddssssssssssssllllllll..", "..llllllllsssssssssssssddddddddddddddddddsssssssssssssllllllll..", "..llllllllssssssssssssssddddddddddddddddssssssssssssssllllllll..", "..llllllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..llllllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..llplllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..lllpllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..llllllllssssllllllllllllssssssssssssssssssssssssssssllllllll..", "..llllllllssssllllllllllllssssssssssssssssssssssssssssllllllll..", "..llllllllssssllllllllllllssssssssssssllllllllllllllssllllllll..", "..llllllllssssssssssssssssssssssssssssllllllllllllllssllllllll..", "..llplllllssssssssssssssssssssssssssssllllllllllllllssllllllll..", "..lllpllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..llllllllssssssssssssssssssttttttttssssssssssssssssssllllllll..", "..llllllllssssssssssssssssssttttttttssssssssssssssssssllllllll..", "..llllllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..llllllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..llplllllssssssssssssssssssssssssssssssssssssssssssssllllllll..", "..lllpllllppppppppppppppppppppppppppppppppppppppppppppllllllll..", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..llplllllllplllllllplllllllplllllllplllllllplllllllplllllllll..", "..lllplllllllplllllllplllllllplllllllplllllllplllllllpllllllll..", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd.."]
  },
  palacio_lopez: {
    id: "palacio_lopez",
    name: "Palacio de Lopez",
    mapId: "PARAGUAY",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#fef3c7", "d": "#b45309", "l": "#ffffff", "b": "#0f172a", "s": "#15803d", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........ll..ll..ll......................ll..ll..ll............", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppdd....................llppppppppdd..........", "..........llppppppppddll..ll..ll..ll..ll..llppppppppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddll..ll..ll..ll..ll..llppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppbbbbppddppppppppppppppppppppllppbbbbppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddppppppppppppppppppppllppppppppdd..........", "..........llppppppppddpppppbbbbbbbbbbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "..........llppppppppddpppppbddddddddbpppppllppppppppdd..........", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb....", "....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb...."]
  },
  easter_moai: {
    id: "easter_moai",
    name: "Easter Island Moai",
    mapId: "CHILE",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#78716c", "d": "#44403c", "l": "#d6d3d1", "b": "#0f172a", "s": "#16a34a", "t": "#a8a29e"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "............................llppppppppdd........................", "............................llppppppppdd........................", "............................llppppppppdd........................", "............................llppppppppdd........................", "............................llppppppppdd........................", "............................llppppppppdd........................", "............................llppppppppdd........................", "............................llppppppppdd........................", "...........................llllllllllllll.......................", "...........................llllllllllllll.......................", "..............llppppddp....llllllllllllll.......................", "..............llppppddp.....lbbbbbbbbbbd........................", "..............llppppddp.....lbbbllllbbbd......llppppddp.........", "..............llppppddp.....lbbbllllbbbd......llppppddp.........", "..............llppppddp.....llppllllppdd......llppppddp.........", "..............llppppddp.....llppllllppdd......llppppddp.........", ".............lllllllllll....llppllllppdd......llppppddp.........", ".............lllllllllll....llppllllppdd......llppppddp.........", ".............llbbbbbbbll....llppllllppdd.....lllllllllll........", "..............lbllllbbp.....llppllllppdd.....lllllllllll........", "..............lbllllbbp.....llppllllppdd.....llbbbbbbbll........", "..............llllllddp.....llppllllppdd......lbllllbbp.........", "..............llllllddp.....llppppppppdd......lbllllbbp.........", "..............llllllddp.....llppppppppdd......llllllddp.........", "..............llllllddp.....llppppppppdd......llllllddp.........", "..............llllllddp.....llppppppppdd......llllllddp.........", "..............llllllddp.....llppppppppdd......llllllddp.........", "..............llppppddp.....llppppppppdd......llllllddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.....llppppppppdd......llppppddp.........", "..............llppppddp.......................llppppddp.........", "................................................................", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd...."]
  },
  obelisco_ba: {
    id: "obelisco_ba",
    name: "Obelisco de Buenos Aires",
    mapId: "ARGENTINA",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#e2e8f0", "d": "#64748b", "l": "#ffffff", "b": "#0f172a", "s": "#38bdf8", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", "...............................tt...............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lbbbbd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", ".............................lppppd.............................", "............................lbbbbbbd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lbbbbbbd............................", "............................lppppppd............................", "............................lppppppd............................", "............................lppppppd............................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lbbbbbbbbd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lppppppppd...........................", "...........................lbbbbbbbbd...........................", "...........................lppppppppd...........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lbbbbbbbbbbd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", "..........................lppppppppppd..........................", ".........................lbbbbbbbbbbbbd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", ".........................lppppppppppppd.........................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..............", "..............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.............."]
  },
  la_mano_uruguay: {
    id: "la_mano_uruguay",
    name: "La Mano de Punta del Este",
    mapId: "URUGUAY",
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Primary", "d": "Shade", "l": "Highlight", "b": "Outline", "s": "Accent 1", "t": "Accent 2"},
    palette: {"p": "#cbd5e1", "d": "#64748b", "l": "#f8fafc", "b": "#0f172a", "s": "#fde68a", "t": "#e2e8f0"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "..............................ppllldd...........................", "..............................ppllldd...........................", "..............................ptttttd...........................", "..............................ptttttd...........................", "..............................ptttttd..ppllldd..................", "..............................ptttttd..ppllldd..................", ".....................ppllldd..ppllldd..ptttttd..................", ".....................ppllldd..ppllldd..ptttttd..................", ".....................ptttttd..ppllldd..ptttttd..................", ".....................ptttttd..ppllldd..ptttttd..................", ".....................ptttttd..ppllldd..ppllldd..................", ".....................ptttttd..ppllldd..ppllldd..................", ".....................ppllldd..ppllldd..ppllldd..ppllldd.........", ".....................ppllldd..ppllldd..ppllldd..ppllldd.........", ".....................ppllldd..ppllldd..ppllldd..ptttttd.........", ".....................ppllldd..ppllldd..ppllldd..ptttttd.........", ".....................ppllldd..ppllldd..ppllldd..ptttttd.........", ".....................ppllldd..ppllldd..ppllldd..ptttttd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ptttttd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ptttttd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ptttttd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ptttttd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "............ppllldd..ppllldd..ppllldd..ppllldd..ppllldd.........", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd...."]
  },
  mount_fuji: {
    id: 'mount_fuji',
    name: 'Mount Fuji',
    mapId: 'JAPAN',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Volcanic Slope", "d": "Deep Ridge", "l": "Snow Cap", "b": "Summit Rim", "s": "Snow Shade", "t": "Horizon Glow"},
    palette: {"p": "#2563eb", "d": "#1e3a8a", "l": "#ffffff", "b": "#0f172a", "s": "#38bdf8", "t": "#dc2626"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "............................llllllls............................", "............................llllllls............................", "............................llllllls............................", "............................llllllls............................", "...........................llllllllss...........................", "...........................llllllllss...........................", "...........................llllllllss...........................", "..........................lllllllllsss..........................", "..........................lllllllllsss..........................", ".........................llllllllllssss.........................", ".........................llllllllllssss.........................", "........................lllllllllllsssss........................", "........................lllllllllllsssss........................", ".......................llllllllllllssssss.......................", ".......................pppppppppppppppddd.......................", "......................ppppppppppppppppdddd......................", "......................ppppppppppppppppdddd......................", ".....................pppppppppppppppppddddd.....................", "....................ppppppppppppppppppdddddd....................", "....................ppppppppppppppppppdddddd....................", "...................pppppppppppppppppppddddddd...................", "..................ppppppppppppppppppppdddddddd..................", "..................ppppppppppppppppppppdddddddd..................", ".................pppppppppppppppppppppddddddddd.................", ".................pppppppppppppppppppppddddddddd.................", "................ppppppppppppppppppppppdddddddddd................", "...............pppppppppppppppppppppppddddddddddd...............", "..............ppppppppppppppppppppppppdddddddddddd..............", "..............ppppppppppppppppppppppppdddddddddddd..............", ".............pppbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddd.............", "............pppptbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbtdddd............", "............pppppttttttttttttttttttttttttttttttddddd............", "...........pppppppttttttttttttttttttttttttttttddddddd...........", "..........ppppppppttttttttttttttttttttttttttttdddddddd..........", ".........pppppppppppppptttppppbbbbpppptttdddddddddddddd.........", ".........pppppppppppppptttppppbllbpppptttdddddddddddddd.........", "........ppppppppppppttttttttttbllbttttttttttdddddddddddd........", ".......pppppppppppppttttttttttbbbbttttttttttddddddddddddd.......", "......ppppppppppppppppptttpppppppppppptttddddddddddddddddd......", ".....pppppppppppppppppptttpppppppppppptttdddddddddddddddddd.....", ".....pppppppppppppppppptttpppppppppppptttdddddddddddddddddd.....", "....ppppppppppppppppppptttpppppppppppptttddddddddddddddddddd....", "...pppppppppppppppppppptttpppppppppppptttdddddddddddddddddddd...", "..ppppppppppppppppppppptttpppppppppppptttddddddddddddddddddddd..", ".pppppppppppppppppppppptttpppppppppppptttdddddddddddddddddddddd.", ".pppppppppppppppppppppptttpppppppppppptttdddddddddddddddddddddd.", "ssssssssssssssssssssssstttsssssssssssstttsssssssssssssssssssssss", "ssssssssssssssssssssssstttsssssssssssstttsssssssssssssssssssssss", "ssssssssssssssssssssssbbbbbssssssssssbbbbbssssssssssssssssssssss", "ssssssssssssssssssssssbbbbbssssssssssbbbbbssssssssssssssssssssss", "ssssssssssssssssssssssbbbbbssssssssssbbbbbssssssssssssssssssssss", "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd", "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd", "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"]
  },
  quinta_da_regaleira: {
    id: 'quinta_da_regaleira',
    name: 'Quinta da Regaleira',
    mapId: 'PORTUGAL',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Sintra Stone", "d": "Well Shadow", "l": "Carved Trim", "b": "Abyss / Arch", "s": "Moss & Ivy", "t": "Gilded Accent"},
    palette: {"p": "#94a3b8", "d": "#475569", "l": "#e2e8f0", "b": "#0f172a", "s": "#15803d", "t": "#f59e0b"},
    grid: ["................................................................", "................................................................", "................................................................", "................................t...............................", "...............................lb...............................", "..............................lddb..............................", ".............................lddddb.............................", "............................lddddddb............................", "...........................lddddddddb...........................", "..........................lddddddddddb..........................", ".........................lddddddddddddb.........................", "...............t........lddddddddddddddb.........t..............", "..............lb..........llppppppppdd..........lb..............", ".............lddb.........llppppppppdd.........lddb.............", "............lddddb........llpppptpppdd........lddddb............", "...........lddddddb.......llpppbbbppdd.......lddddddb...........", "..........lddddddddb......llpppbbbppdd......lddddddddb..........", ".........lddddddddddb.....llpppbbbppdd.....lddddddddddb.........", "........lddddddddddddb....llpppbbbppdd....lddddddddddddb........", ".......lddddddddddddddb...llpppbbbppdd...lddddddddddddddb.......", "..........llppppppdd......llpppbbbppdd......llppppppdd..........", "..........llppppppdd......llppppppppdd......llppppppdd..........", "..........llppptppdd......llppppppppdd......llppptppdd..........", "..........llppbbbpdd......llppppppppdd......llppbbbpdd..........", "..........llppbbbpdd......llppppppppdd......llppbbbpdd..........", "..........llppbbbpdd......llppppppppdd......llppbbbpdd..........", "........llllllllllllllllllllllllllllllllllllllllllllllll........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........ppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbp........", "........ppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbp........", "........ppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbp........", "........ppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbp........", "........ppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbpppbbbp........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "..........lldddddddddddddddddddddddddddddddddddddddddd..........", "..........llddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddd..........", "............ddbllllllllllllllllllllllllllllllllllbdd............", "............ddbllllllllllllllllllllllllllllllllllbdd............", "............ddbssssssssssssssssssssssssssssssssssbdd............", "............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdd............", "............ddbbbllllllllllllllllllllllllllllllbbbdd............", "............ddbbbllllllllllllllllllllllllllllllbbbdd............", "............ddbbbssssssssssssssssssssssssssssssbbbdd............", "............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdd............", "............ddbbbbbllllllllllllllllllllllllllbbbbbdd............", "............ddbbbbbllllllllllllllllllllllllllbbbbbdd............", "............ddbbbbbssssssssssssssssssssssssssbbbbbdd............", "............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdd............", "............ddbbbbbbbllllllllllllllllllllllbbbbbbbdd............", "............ddbbbbbbbllllllllllllllllllllllbbbbbbbdd............", "............ddbbbbbbbssssssssssssssssssssssbbbbbbbdd............", "............ddbbbbbbbbbbbbbbbbbttbbbbbbbbbbbbbbbbbdd............", "............ddbbbbbbbbbllllllllttllllllllbbbbbbbbbdd............", "............ddbbbbbbbbbllllllttttttllllllbbbbbbbbbdd............", "............ddbbbbbbbbbssssssttttttssssssbbbbbbbbbdd............", "............ddbbbbbbbbbbbbbbbbbttbbbbbbbbbbbbbbbbbdd............", "............ddbbbbbbbbbbbbbbbbbttbbbbbbbbbbbbbbbbbdd............", "............ddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdd............", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd....", "....dddddddddddddddddddddddddddddddddddddddddddddddddddddddd...."]
  },
  park_guell: {
    id: 'park_guell',
    name: 'Park Guell',
    mapId: 'SPAIN',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Warm Sandstone", "d": "Deep Terracotta", "l": "White Mosaic", "b": "Arch Shadow", "s": "Trencadis Blue", "t": "Mosaic Gold"},
    palette: {"p": "#d97706", "d": "#92400e", "l": "#f8fafc", "b": "#0f172a", "s": "#0284c7", "t": "#facc15"},
    grid: [
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "............l...................................................",
      "............l...................................................",
      "..........lltll.................................................",
      "............l...................................................",
      "............l...................................................",
      "...........lsb.....................................l............",
      "..........lslsb....................................t............",
      "..........llslb....................................l............",
      "..........lslsb....................................l............",
      ".........lslslsb.................................lltdb..........",
      "........lslslsldb...............................lltssdb.........",
      "........llslslssb.............................lsltsldsdsb.......",
      "........lslslsldb............................lsltsltsdsdsb......",
      ".......lslslslssdb..........................lsltsltsdsdsdsb.....",
      "......lslslslsldsdb........................lsltsltslsdsdsdsb....",
      "......llslslslssdsb.......................lsltsltsltdsdsdsdsb...",
      "......lslslslsldsdb.......................lltsltsltssdsdsdsdb...",
      ".....lslslslslssdsdb......................ltsltsltsldsdsdsdsb...",
      "....lllllllllllllllll.....................lsltsltsltsdsdsdsdb...",
      "....ttttttttttttttttt......................lllllllllllllllll....",
      ".....bbbbbbbbbbbbbbb........................bbbbbbbbbbbbbbb.....",
      "......lppppppdddddb..........................lppppppdddddb......",
      "......lpptpppdtdddb..........................lppppptdddddb......",
      "......lplllpplllddb..........................lpppllllldddb......",
      "......lpbbbppbbbddb..........................lpppbbbbbdddb......",
      "......lpbbbppbbbddb........llll........lllll.lpppbbbbbdddb......",
      "......lpbbbppbbbddbl.....lltsltll....lltsltsllpppbbbbbdddb......",
      "......lpbbbppbbbddbslllllsltstsslllllsltststllpppbbbbbdddb......",
      "......lpbbbppbbbddbtltslttspppptstslttsdddddslpppbbbbbdddb......",
      "......lpbbbppbbbddbpststsppbbbbpptstsddbbbbbdlpppbbbbbdddb......",
      "......lppppppdddddbbpppppbb....bbpdddbb.....blppppppdddddb......",
      "......lppppppdddddb.bbbbb........bbbb........lppppppdddddb......",
      ".....llllllllllllllllllllllllllllllllllllllllllllllllllllll.....",
      ".....ppppppppppppppppplpdpppppppppppppppdbppppppppppppppppp.....",
      ".....dddddddddddddddddlpdllllllllllldddpdbddddddddddddddddd.....",
      ".....blllllllllllllllbltdpppppppppppppppdblllllllllllllllbb.....",
      ".....bbtttbbtttbbtttbblpdllllllllllldddpdbbtttbbtttbbtttbbb.....",
      ".....bblpdbblpdbblpdbblpdpppppppppppppppdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbbltdllllllllllldddpdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbblpdpppbbbbbbbbppppdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbblpdlllbbststbbdddpdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbbltdpppbllstltbppppdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbblpdlllblsbbtsbdddpdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbblpdpppbltststbppppdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbbltdlllblststsbdddpdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbblpdpppbltststbppppdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbblpdlllblststsbdddpdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbbltdpppbltststbppppdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbblpdlllblststsbdddpdbblpdbblpdbblpdbbb.....",
      ".....bblpdbblpdbblpdbblpdpppbltststbppppdbblpdbblpdbblpdbbb.....",
      ".....bpppppppppppppppbltdlllbslsslsbdddpdbpppppppppppppppbb.....",
      ".....bdddddddddddddddblpdpppbbbbbbbbppppdbdddddddddddddddbb.....",
      "...llllllllllllllllllllpdllllllllllldddpdbppppppppppppppppppp...",
      "...pppppppppppppppppppltdpppppppppppppppdbddddddddddddddddddd...",
      "...pplppplppplppplpppplpdllllllllllldddpdbddpdddpdddpdddpdddd...",
      "...ppppppppppppppppppplpdpppppppppppppppdbddddddddddddddddddd...",
      "...pppdpppdpppdpppdpppltdllllllllllldddpdbdddbdddbdddbdddbddd...",
      "...ppppppppppppppppppp....................ddddddddddddddddddd...",
      "..bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..",
      "...bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..."
    ]
  },
  parthenon: {
    id: 'parthenon',
    name: 'Parthenon',
    mapId: 'GREECE',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Marble Trim", "d": "Stone Shade", "l": "Pentelic Marble", "b": "Inner Cella", "s": "Pediment Relief", "t": "Gold Frieze"},
    palette: {"p": "#e2e8f0", "d": "#94a3b8", "l": "#ffffff", "b": "#1e293b", "s": "#cbd5e1", "t": "#facc15"},
    grid: [
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "...............................ll...............................",
      "............................llllllll............................",
      ".........................llllllssllllll.........................",
      "......................lllllllsssssslllllll......................",
      "...................llllllllssssssssssllllllll...................",
      "................lllllllllsssssssssssssslllllllll................",
      ".............llllllllllssssssssssssssssssllllllllll.............",
      "..........lllllllllllsssssssssssssssssssssslllllllllll..........",
      ".......llllllllllllllllllllllllllllllllllllllllllllllllll.......",
      "....llllllllllllllllllllllllllllllllllllllllllllllllllllllll....",
      "...llllllllllllllllllllllllllllllllllllllllllllllllllllllllll...",
      "...lttttttttttttttttttttttttttttttttttttttttttttttttttttttttl...",
      "...llllllllllllllllllllllllllllllllllllllllllllllllllllllllll...",
      ".....lllbbblllbbblllbbblllbbblllbbblllbbblllbbblllbbblllbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....llsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbbbllsbb......",
      ".....lllbbblllbbblllbbblllbbblllbbblllbbblllbbblllbbblllbb......",
      "...llllllllllllllllllllllllllllllllllllllllllllllllllllllllll...",
      "...llllllllllllllllllllllllllllllllllllllllllllllllllllllllll...",
      "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..",
      "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..",
      ".llllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll.",
      ".llllllllllllllllllllllllllllllllllllllllllllllllllllllllllllll.",
      "................................................................"
    ]
  },
  statue_of_liberty: {
    id: 'statue_of_liberty',
    name: 'Statue of Liberty',
    mapId: 'USA',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Pedestal Stone", "d": "Copper Patina Shade", "l": "Granite Plinth", "b": "Visor Shadow", "s": "Verdi-Gris Copper", "t": "Torch Flame"},
    palette: {"p": "#94a3b8", "d": "#0f766e", "l": "#e2e8f0", "b": "#0f172a", "s": "#2dd4bf", "t": "#facc15"},
    grid: [
    "................................................................",
    "................................................................",
    "................................................................",
    "...............................................t................",
    "................................l.............tlt...............",
    "...........................l....ls...........tlllt..............",
    "...........................ll..sls...l.......ttltt..............",
    "......................l.....sd.sssd.dd...l...tlllt..............",
    "......................lls...ssdssddss..sdd...tlllt..............",
    ".......................llsddssdssdssddsds....ttltt..............",
    "......................dssssdssssssssssds.....ttttt..............",
    "...................lsslllllsssssssdddddds.stbtbtbtbt............",
    ".....................sssdbssdbssdbssbdssss..dtdtdtdt............",
    ".......................dbbbbbbbbbbbbbbbb....sssdddb.............",
    "........................lsdsddsddsdsddb.....dsssssd.............",
    "........................lslllllsssssddb.....lssssbs.............",
    "........................ssllsssssssssdb....lsssssbd.............",
    "........................dsldddllddddsdb...lsssssbdd.............",
    "........................dssddsslsddssdb...lssssdbd..............",
    "........................dslsbbsldbbssdb..lssssdbd...............",
    "........................dslsbbsldbbssdb..lsssdbd................",
    "........................dslllsssbssdddb.lsssdbd.................",
    "........................dssssssssssdddb.lsssdbd.................",
    "........................dssssdbbdssdddblsssdbd..................",
    "........................dsssssllssssddblsssdbd..................",
    ".........................sssssssssssssdsssdbd...................",
    "..........................sbbbbbbbbbsssssdbd....................",
    "............................sldddddsssssdbd.....................",
    "............................bbbbbbsssssdbd......................",
    ".......................sslllldddddsssldbd.......................",
    "......................sssldsssssssdsldbd........................",
    "....................ssssdslssldssssldbd.........................",
    "....................ssssddslssldssssdd..........................",
    "..................llllllsbsdlssldssldd..........................",
    "..................lppppbslbdslssldssssd.........................",
    "..................lpbbpbblsbdslssldsssdd........................",
    "..................lpddpbblsdbdslssldssdd........................",
    "..................lpbbpbblsdbbdslssldsddd.......................",
    "..................lpddpbblsdbsbsdlsslddddd......................",
    "..................lpbbpbblsdbslbdslssldddd......................",
    "..................lppppbblsdbslsbdslssldddd.....................",
    "..................bbbbbbblsdbslsdbdslsdlddd.....................",
    "...................sssssblsdbslsdsbdslddlbdd....................",
    "...................sssssdlsdbslsdssbdsdddddd....................",
    "..................ssssssdlsdbslsdsssbdddddddd...................",
    "..................bbbbbbbbbbbbbbbbbbbbbbbbbbb...................",
    "..............lllllllllllllllllllllppppppppppppppp..............",
    "..............pbpbpbpbpbpbpbpbpbpbpbpbpbpbpbpbpbpp..............",
    "................bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb................",
    "................lllllllllllllllllllppppppppppppp................",
    "................llpdpbblpdbblpdbblpdbblpdbblpdbb................",
    "................llpdpbdlpdbdlpdbdlpdbdlpdbdlpdbb................",
    "................llpdpbdlpdbdlpdbdlpdbdlpdbdlpdbb................",
    "................llpdpbdlpdbdlpdbdlpdbdlpdbdlpdbb................",
    "................llpdpbdlpdbdlpdbdlpdbdlpdbdlpdbb................",
    "................lllllllllllllllllllppppppppppppp................",
    "................bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb................",
    "............lllllllllllllllllllllllppppppppppppppppp............",
    "............lllpdpppdpppdppplllllllldpppdpppdpppddbb............",
    "............lllpppdpppdpppdplbbbbbbdppdpppdpppdpddbb............",
    "............lllpdpppdpppdppplbbbbbbddpppdpppdpppddbb............",
    "............lllpppdpppdpppdplbbbbbbdppdpppdpppdpddbb............",
    "............bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb............",
    "................................................................"
    ]
  },
  machu_picchu: {
    id: 'machu_picchu',
    name: 'Machu Picchu',
    mapId: 'PERU',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Andean Terrace", "d": "Terrace Wall", "l": "Granite Edge", "b": "Stone Crevice", "s": "Mountain & Grass", "t": "Sun Stone"},
    palette: {"p": "#78716c", "d": "#44403c", "l": "#e7e5e4", "b": "#0f172a", "s": "#16a34a", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "..................lldd..........................................", "..................lldd..........................................", "..................llsdd.........................................", ".................llssdd.........................................", ".................llsssdd........................................", "................llssssdd........................................", "................lllsssddd.......................................", "...............lllssssddd.......................................", "...............lllsssssddd......................................", "..............llllssssdddd......................................", "..............llllsssssdddd...............sssddd................", "..............llllssssssdddd..............sssddd................", ".............lllllsssssddddd..............ssssddd...............", ".............lllllssssssddddd............sssssddd...............", "............lllllsssssssddddd............ssssssddd..............", "............llllllssssssdddddd..........sssssssddd..............", "...........llllllsssssssdddddd..........ssssssssddd.............", "...........llllllssssssssdddddd......ld.ssssssssdld.............", "..........lllllllsssssssddddddd.....lttdsssssssslttd............", "..........lllllllssssssssddddddd...lttttdsssssslttttd...........", ".........llllllllssssssssdddddddd.lttttttdsssslttttttd..........", ".........llllllllssssssssddddddddlttttttttdsslttttttttd.........", ".........llllllllsssssssssddddddddlpppppppdssslpppppppd.........", "........llllllllssssssssssddddddddlpppppppdssslpppppppd.........", "........lllllllllsssssssssddddddddlppbbbppdssslppbbbppd.........", ".......lllllllllssssssssssddddddddlppbbbppdssslppbbbppd.........", ".......lllllllllsssssssssssdddddddlppbbbppdssslppbbbppdd........", "......llllllllllssssssssssddddddddlppbbbppdssslppbbbppdd........", "......llllllllllsssssssssssdddddddlppbbbppdssslppbbbppddd.......", ".....lllllllllssssssssssssssssssssssssssssssssssssssssssss......", ".....lllllllllssssssssssssssssssssssssssssssssssssssssssss......", ".....lllllllllllllllllllllllllllllllllllllllllllllllllllll......", "....lllllllllldpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdppp......", "....llllllllllpbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpp......", "...lllllllllsssssssssssssssssssssssssssssssssssssssssssssss.....", "...lllllllllsssssssssssssssssssssssssssssssssssssssssssssss.....", "............lllllllllllllllllllllllllllllllllllllllllllllll.....", "............dpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpp.....", "............pbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbp.....", "..........ssssssssssssssssssssssssssssssssssssssssssssssssss....", "..........ssssssssssssssssssssssssssssssssssssssssssssssssss....", "..........llllllllllllllllllllllllllllllllllllllllllllllllll....", "..........dpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdp....", "..........pbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppb....", "........sssssssssssssssssssssssssssssssssssssssssssssssssssss...", "........sssssssssssssssssssssssssssssssssssssssssssssssssssss...", "........lllllllllllllllllllllllllllllllllllllllllllllllllllll...", "........dpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppd...", "........pbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppb..", "......ssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "......ssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "......llllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "......dpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdpppdppp..", "......pbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpppbpp..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd.."]
  },
  uluru: {
    id: 'uluru',
    name: 'Uluru',
    mapId: 'AUSTRALIA',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Terracotta Stone", "d": "Sandstone Shade", "l": "Sunlit Ridge", "b": "Deep Groove", "s": "Outback Sand", "t": "Sunset Glow"},
    palette: {"p": "#c2410c", "d": "#7c2d12", "l": "#fb923c", "b": "#431407", "s": "#f59e0b", "t": "#fde047"},
    grid: [
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "...............................tt...............................",
      "...................lplpttttttttttttttttttdddd...................",
      "...............plplpllllllllllllllllllllllllddddd...............",
      "............plplpllllllllllllllllllllllllllllldddddd............",
      "...........plplpllllllllllllllllllllllllllllllldddddd...........",
      ".........lplplpdplpldlplpdpppppdpppppdppddddddddddddddd.........",
      ".........plplpldlplpdplpldlppppdpppppdppddddddddddddddd.........",
      "........plplplpdplpldlplpdpppppdpppppdppdddddddddddddddd........",
      "........lplplplblplpbplplblppppbpppppbppddbddddbdddddddd........",
      "........plplplpdplpldlplpdpppppdpppppdppdddddddddddddddd........",
      "........lplplpldlplpdplpldlppppdpppppdppdddddddddddddddd........",
      "........plplplpdplpldlplpdpppppdpppppdppdddddddddddddddd........",
      "........lplplplblplpbplplblppppbpppppbppddbddddbdddddddd........",
      "........plplplpdplpldlplpdpppppdpppppdppdddddddddddddddd........",
      "........lplplpldlplpdplpldlppppdpppppdppdddddddddddddddd........",
      "........plplplpdplpldlplpdpppppdpppppdppdddddddddddddddd........",
      "........lplplplblplpbplplblppppbpppppbppddbddddbdddddddd........",
      "........plplplpdplpldlplpdpppppdpppppdppdddddddddddddddd........",
      "........lplplpldlplpdplpldlppppdpppppdppdddddddddddddddd........",
      "........plplplpdplpldlplpdpppppdpppppdppdddddddddddddddd........",
      ".......plplplplblplpbplplblppppbpppppbppddbddddbddddddddd.......",
      ".......lplplplpdplpldlplpdpppppdpppppdppddddddddddddddddd.......",
      ".......plplplpldlplpdplpldlppppdpppppdppddddddddddddddddd.......",
      ".......lplplplpdplpldlplpdpppppdpppppdppddddddddddddddddd.......",
      ".......plplplplblplpbplplblppppbpppppbppddbddddbddddddddd.......",
      ".......lplplplpdplpldlplpdpppppdpppppdppddddddddddddddddd.......",
      ".......plplplpldlplpdplpldlppppdpppppdppddddddddddddddddd.......",
      ".......lplplplpdplpldlplpdpppppdpppppdppddddddddddddddddd.......",
      ".......plplplplblplpbplplblppppbpppppbppddbddddbddddddddd.......",
      ".......lplplplpdplpldlplpdpppppdpppppdppddddddddddddddddd.......",
      ".......plplplpldlplpdplpldlppppdpppppdppddddddddddddddddd.......",
      ".......lplplplpdplpldlplpdpppppdpppppdppddddddddddddddddd.......",
      "......lplplplplblplpbplplbpppppbpppppbpppdbddddbdddddddddd......",
      "......bbddddddddddddddddddddddddddddddddddddddddddddddddbb......",
      "......bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb......",
      "sssstssssstssssstssssstssssstssssstssssstssssstssssstssssstsssss",
      "sssdsssssdsssssdsssssdsssssdsssssdsssssdsssssdsssssdsssssdssssss",
      "sssssstssssstssssstssssstssssstssssstssssstssssstssssstssssstsss",
      "sssssdsssssdsssssdsssssdsssssdsssssdsssssdsssssdsssssdsssssdssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp",
      "pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp",
      "pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp",
      "pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp"
    ]
  },
  n_seoul_tower: {
    id: 'n_seoul_tower',
    name: "Gyeongbokgung Palace",
    mapId: 'SOUTH_KOREA',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Observatory Pod", "d": "Pavilion Base", "l": "Tower Shaft", "b": "Window Band", "s": "Namsan Hill", "t": "Beacon Ring"},
    palette: {"p": "#dc2626", "d": "#334155", "l": "#f8fafc", "b": "#0f172a", "s": "#10b981", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "..................llllllllllllllllllllllllllll..................", "..................llllllllllllllllllllllllllll..................", "................dddddddddddddddddddddddddddddddd................", "................dddddddddddddddddddddddddddddddd................", "................bddbddbddbddbddbddbddbddbddbddbd................", "...............bddbddbddbddbddbddbddbddbddbddbddb...............", "..............bddbddbddbddbddbddbddbddbddbddbddbdd..............", ".............bddbddbddbddbddbddbddbddbddbddbddbddbd.............", "............bddbddbddbddbddbddbddbddbddbddbddbddbddb............", "...........bddbddbddbddbddbddbddbddbddbddbddbddbddbdd...........", "..........bddbddbddbddbddbddbddbddbddbddbddbddbddbddbd..........", "..........bddbddbddbddbddbddbddbddbddbddbddbddbddbddbd..........", "........ssssssssssssssssssssssssssssssssssssssssssssssss........", "........ssssssssssssssssssssssssssssssssssssssssssssssss........", "............pppppppppppppppppppppppppppppppppppppppp............", "............pptttppptttppptttppptttppptttppptttppppp............", "............pptttppptttppptttppptttppptttppptttppppp............", "............pptttppptttppptttppptttppptttppptttppppp............", "............pptttppptttppptttppptttppptttppptttppppp............", "............pppppppppppppppppppppppppppppppppppppppp............", "............bddbddbddbddbddbddbddbddbddbddbddbddbddb............", "...........bddbddbddbddbddbddbddbddbddbddbddbddbddbdd...........", "..........bddbddbddbddbddbddbddbddbddbddbddbddbddbddbd..........", ".........bddbddbddbddbddbddbddbddbddbddbddbddbddbddbddb.........", "........bddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbdd........", ".......bddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbd.......", "......bddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddb......", ".....bddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbdd.....", "....bddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbd....", "...bddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddbddb...", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "....tttttttttttttttttttttttttttttttttttttttttttttttttttttttt....", "........pppbbbbbpppbbbbbpppbbbbbbbbbbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbbbbbbbbbbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbttttttttbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "........pppbbbbbpppbbbbbpppbtpppppptbbpppbbbbbpppbbbbbppp.......", "....lllllllllllllllllllllttttttttttttttlllllllllllllllllllll....", "....llllllllllllllllllllltlllllllllllltlllllllllllllllllllll....", "....lllllllllllllllllllllttttttttttttttlllllllllllllllllllll....", "....llllllllllllllllllllltlllllllllllltlllllllllllllllllllll....", "..lllllllllllllllllllllllttttttttttttttlllllllllllllllllllllll..", "..llllllllllllllllllllllltlllllllllllltlllllllllllllllllllllll..", "..lllllllllllllllllllllllttttttttttttttlllllllllllllllllllllll..", "..llllllllllllllllllllllltlllllllllllltlllllllllllllllllllllll..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd.."]
  },
  steppe_ger: {
    id: 'steppe_ger',
    name: 'Mongolian Ger & Cairn',
    mapId: 'MONGOLIA',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Lattice & Trim", "d": "Doorway", "l": "White Felt", "b": "Deep Shade", "s": "Steppe Grass", "t": "Gold Accents"},
    palette: {"p": "#dc2626", "d": "#78350f", "l": "#f8fafc", "b": "#0f172a", "s": "#4d7c0f", "t": "#facc15"},
    grid: [
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "...............................dd...............................",
      "...............................dd...............................",
      "...............................dd...............................",
      "...............................dd...............................",
      "...............................dd...............................",
      ".....................plllllllllllllllllllld.....................",
      "....................plllllllllllllllllllllld....................",
      "...................plllllllllllllllllllllllld...................",
      "..................tttttttttttttttttttttttttttt..................",
      ".................plllllllllllllllllllllllllllld.................",
      "................plllllllllllllllllllllllllllllld................",
      "...............plllllllllllllllllllllllllllllllld...............",
      "..............plllllllllllllllllllllllllllllllllld..............",
      ".............tttttttttttttttttttttttttttttttttttttt.............",
      "............plllllllllllllllllllllllllllllllllllllld............",
      "......t..t.ptllllllllllllllllllllllllllllllllllllllld...........",
      "......pp.pplppllllllllllllllllllllllllllllllllllllllld..........",
      "......pp.pplpplllllllllllllllllllllllllllllllllllllllld.........",
      "......pplpplpplllllllllllllllllllllllllllllllllllllllllld.......",
      ".................pppppppppppppppppppppppppppppp.................",
      ".................pllllllllllllllllllllllllllllp.................",
      ".................pllllllllllllllllllllllllllllp.................",
      ".................pllllllllllllllllllllllllllllp.................",
      ".................plllllllllllddddddlllllllllllp.................",
      ".................pllllllllllldttttdlllllllllllp.................",
      ".................pllllllllllldttttdlllllllllllp.................",
      ".................pllllllllllldttttdlllllllllllp.................",
      ".................pllllllllllldttttdlllllllllllp.................",
      ".................pllllllllllldttttdlllllllllllp.................",
      ".................pllllllllllldttttdlllllllllllp.................",
      "ppppppppppppppppppllllllllllldttttdlllllllllllpppppppppppppppppp",
      "pppppppppppppppppppppppppppppdttttdppppppppppppppppppppppppppppp",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss",
      "ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss"
    ]
  },
  st_pauls_ruins: {
    id: 'st_pauls_ruins',
    name: "Ruins of St. Paul's",
    mapId: 'MACAU',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Granite Facade", "d": "Wall Shadow", "l": "Carved Pillars", "b": "Deep Niches", "s": "Steps & Trim", "t": "Gilded Details"},
    palette: {"p": "#a8a29e", "d": "#57534e", "l": "#f5f5f4", "b": "#0f172a", "s": "#d6d3d1", "t": "#facc15"},
    grid: [
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "................................................................",
      "...............................tt...............................",
      "...............................tt...............................",
      "...............................tt...............................",
      "...............................tt...............................",
      "...............................tt...............................",
      ".............................llllll.............................",
      ".............................llllll.............................",
      "............................pppppppp............................",
      "..........................pppppppppppp..........................",
      "........................pppppppppppppppp........................",
      "......................pppppppppppppppppppp......................",
      "....................pppppppppppppppppppppppp....................",
      "..................pppppppppppppppppppppppppppp..................",
      "................llllllllllllllllllllllllllllllll................",
      "................llllllllllllllllllllllllllllllll................",
      "................dlldddlldddlldddlldddlldddlldddd................",
      "................dllddtllddtllddtllddtllddtlldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldddlldddlldddlldddlldddlldddd................",
      "................dlldddlldddlldddlldddlldddlldddd................",
      "................dllddtllddtllddtllddtllddtlldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldddlldddlldddlldddlldddlldddd................",
      "................dlldddlldddlldddlldddlldddlldddd................",
      "................dllddtllddtllddtllddtllddtlldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldbbbldbbbldbbbldbbbldbbbldddd................",
      "................dlldddlldddlldddlldddlldddlldddd................",
      "...............ssssssssssssssssssssssssssssssssss...............",
      "..............llllllllllllllllllllllllllllllllllll..............",
      ".............ssssssssssssssssssssssssssssssssssssss.............",
      "............llllllllllllllllllllllllllllllllllllllll............",
      "...........ssssssssssssssssssssssssssssssssssssssssss...........",
      "..........llllllllllllllllllllllllllllllllllllllllllll..........",
      ".........ssssssssssssssssssssssssssssssssssssssssssssss.........",
      "........llllllllllllllllllllllllllllllllllllllllllllllll........",
      ".......ssssssssssssssssssssssssssssssssssssssssssssssssss......."
    ]
  },
  vatican_basilica: {
    id: 'vatican_basilica',
    name: "St. Peter's Basilica",
    mapId: 'VATICAN_CITY',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 8,
    slotNames: {"p": "Travertine Stone", "d": "Facade Shade", "l": "Marble Columns", "b": "Arches & Portals", "s": "Lead Dome", "t": "Gilded Cross & Trim"},
    palette: {"p": "#e7e5e4", "d": "#78716c", "l": "#ffffff", "b": "#1e293b", "s": "#64748b", "t": "#facc15"},
    grid: ["................................................................", "................................................................", "...............................tt...............................", "...............................tt...............................", ".............................tttttt.............................", ".............................tttttt.............................", "...............................tt...............................", "...............................tt...............................", ".............................llllll.............................", ".............................lbllbl.............................", ".............................lbllbl.............................", ".............................lbllbl.............................", "............................tttttttt............................", "............................tttttttt............................", "............................llsslsdd............................", "..........................lllssslsssdd..........................", "........................llsslssslssslsdd........................", ".......................llssslssslssslssdd.......................", "......................lllssslssslssslsssdd......................", "......................lllssslssslssslsssdd......................", ".....................llslssslssslssslsssldd.....................", "....................llsslssslssslssslssslsdd....................", "....................llsslssslssslssslssslsdd....................", "............tt.....llssslssslssslssslssslssdd.....tt............", "............tt.....llssslssslssslssslssslssdd.....tt............", "............tt....lllssslssslssslssslssslsssdd....tt............", "...........ssss..llslssslssslssslssslssslsssldd..ssss...........", "..........ssssss.llslssslssslssslssslssslsssldd.ssssss..........", ".........ssssssss..tttttttttttttttttttttttttt..ssssssss.........", ".........ssssssss..llllllllllllllllllllllllll..ssssssss.........", "........ssssssssss.llbblbblbblbblbblbblbblbbl.ssssssssss........", "........ssssssssss.llbblbblbblbblbblbblbblbbl.ssssssssss........", ".......ssssssssssssllbblbblbblbblbblbblbblbblssssssssssss.......", "........llllllllll.llllllllllllllllllllllllll.llllllllll........", "........llbbllllll.dllddddllllllllllddllddddllllbbllbbllll......", "........llbbllllll..ll....lllllllllll.ll....llllbbllbbllll......", ".....llllllllllllllllllllllttttttttttllllllllllllllllllllll.....", ".....ppppppppppppppppppppllttttttttttllpppppppppppppppppppp.....", ".....ppppppppppppppppppplllttttttttttlllppppppppppppppppppp.....", ".....ppppppppppppppppppllllllllllllllllllpppppppppppppppppp.....", ".....dddddddddddddddddddddddddddddddddddddddddddddddddddddd.....", "....llllllllllllllllllllllllllllllllllllllllllllllllllllllll....", "....pplldppplldppplldppplldppplldppplldppplldppplldppplldppp....", "....pplldppplldppplldppplldppplldppplldppplldppplldppplldppp....", "....pplldbbplldbbplldbbplldbbplldbbplldbbplldbbplldbbplldppp....", "....pplldbbplldbbplldbbplldbbplldbbplldbbplldbbplldbbplldppp....", "....pplldbbplldbbplldbbplldbbplldbbplldbbplldbbplldbbplldppp....", "....pplldppplldppplldppplldpttttttttlldppplldppplldppplldppp....", "....pplldppplldppplldppplldpbbbbbbbblldppplldppplldppplldppp....", "....pplldppplldppplldppplldpbddddddblldppplldppplldppplldppp....", "....pplldbbplldbbplldbbplldbbdbbbbdblldbbplldbbplldbbplldppp....", "....pplldbbplldbbplldbbplldbbdbbbbdblldbbplldbbplldbbplldppp....", "....pplldbbplldbbplldbbplldbbdbbbbdblldbbplldbbplldbbplldppp....", "....pplldbbplldbbplldbbplldbbdbbbbdblldbbplldbbplldbbplldppp....", "....pplldbbplldbbplldbbplldbbdbbbbdblldbbplldbbplldbbplldppp....", "....ppppppppppppppppppppppppbdbbbbdbpppppppppppppppppppppppp....", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", "..llllllllllllllllllllllllllllllllllllllllllllllllllllllllllll..", ".ppppppppppppppppppppppppppppppttpppppppppppppppppppppppppppppp.", ".ppppppppppppppppppppppppppppppttpppppppppppppppppppppppppppppp.", ".llllllllllllllllllllllllllllllttllllllllllllllllllllllllllllll.", ".llllllllllllllllllllllllllllllttllllllllllllllllllllllllllllll.", "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd", "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"]
  },
  san_marino_fortress: {
    id: 'san_marino_fortress',
    name: 'Guaita Fortress (Mount Titano)',
    mapId: 'SAN_MARINO',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 8,
    slotNames: {"p": "Limestone Keep", "d": "Cliff & Wall Shade", "l": "Battlements", "b": "Embrasures & Gate", "s": "San Marino Blue", "t": "Terracotta Roof"},
    palette: {"p": "#94a3b8", "d": "#475569", "l": "#f8fafc", "b": "#0f172a", "s": "#38bdf8", "t": "#dc2626"},
    grid: ["................................................................", "................................................................", "...............................d................................", "...............................dllllllll........................", "...............................dllllllll........................", "...............................dssssssss........................", "...............................dssssssss........................", "...............................d................................", "...............................d................................", "...............................d................................", "...............................d................................", ".............................tttttt.............................", "............................tttttttt............................", "...........................tttttttttt...........................", "..........................tttttttttttt..........................", ".........................tttttttttttttt.........................", "........................tttttttttttttttt........................", ".......................ll.ll.ll.ll.ll.ll........................", ".......................ll.ll.ll.ll.ll.ll........................", ".......................ll.ll.ll.ll.ll.ll........................", ".......................dddddddddddddddddd.......................", ".......................dddddddddddddddddd.......................", "........................llppppppppppppdd........................", ".............tttt.......llppppppppppppdd........................", "............tttttt......llppppppppppppdd........................", "...........tttttttt.....llpppppbbpppppdd.......tttt.............", "..........tttttttttt....llpppppbbpppppdd......tttttt............", ".........ll.ll.ll.ll....llpppppbbpppppdd.....tttttttt...........", ".........ll.ll.ll.ll....llpppppbbpppppdd....tttttttttt..........", "..........llppppppdd....llppppppppppppdd...ll.ll.ll.ll..........", "..........llppppppdd....llppppppppppppdd...ll.ll.ll.ll..........", "..........llppppppdd....llppppppppppppdd....llppppppdd..........", "..........llppppppdd....llppbbppppbbppdd....llppppppdd..........", "..........llppbbppdd....llppbbppppbbppdd....llppppppdd..........", "..........llppbbppdd....llppbbppppbbppdd....llppppppdd..........", "........llllllbbllddll..llppllppllppllddll..llppllppll..........", "........llllllbbllddll..llppllppllppllddll..llppllppll..........", "........llllllllllllllllllllllllllllllllllllllllllllllll........", "........pppppppppppppppppppppppppppppppppppppppppppppppp........", "........ppdpppppdpppppdpppppdbbbbbbpppppdpppppdpppppdppp........", "........ppppppppppppppppppppbbbbbbbbpppppppppppppppppppp........", "........ppppppppppppppppppppbbddddbbpppppppppppppppppppp........", "........ppdpppppdpppppdpppppbbddddbbppppdpppppdpppppdppp........", "........ppppppppppppppppppppbbddddbbpppppppppppppppppppp........", "........ppppppppppppppppppppbbddddbbpppppppppppppppppppp........", "........ddddddddddddddddddddbbddddbbdddddddddddddddddddd........", "......pppblpppplbppplppbdlddddlddddldbddldddblddddlbdddldd......", "......bppplppbplpppplpppdldbdlllldblddddlbdddlddbdlddddldd......", "......pppplpppplpbpplpppblddddlbdddlddbdlddddlddddldbddldd......", ".....ppbppppppbppppppbppddddbdlllldbddddddbddddddbddddddbdd.....", ".....ppppppbppppppbpppppdbddddddbddddddbddddddbddddddbddddd.....", "....ppppbppppppbppppppbpdddddbdlllldbddddddbddddddbddddddbdd....", "....pbppppppbppppppbppppddbddddddbddddddbddddddbddddddbddddd....", "...ppppppbppppppbppppppbdddddllllddddbddddddbddddddbddddddbdd...", "...pppbppppppbppppppbpppdddbddddddbddddddbddddddbddddddbddddd...", "..pbppppppbppppppbppppppbdddddllllddddbddddddbddddddbddddddbdd..", "..pppppbppppppbppppppbppddddbddddddbddddddbddddddbddddddbddddd..", "..ppbppppppbppppppbpppppdbdddddllllddddbddddddbddddddbddddddbd..", ".bppppppbppppppbppppppbpdddddbddddddbddddddbddddddbddddddbddddd.", ".ppppbppppppbppppppbppppddbddllllbddddddbddddddbddddddbddddddbd.", ".pbppppppbppppppbppppppbddddddbddddddbddddddbddddddbddddddbdddd.", ".pppppbppppppbppppppbpppdddbddllllbddddddbddddddbddddddbddddddb.", ".ppbppppppbppppppbppppppbddddddbddddddbddddddbddddddbddddddbddd.", ".ppppppbppppppbppppppbppddddbddddddbddddddbddddddbddddddbdddddd."]
  },
  cyprus_kourion: {
    id: 'cyprus_kourion',
    name: 'Kourion Amphitheatre',
    mapId: 'CYPRUS',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 8,
    slotNames: {"p": "Limestone Tiers", "d": "Cliff Shade", "l": "Sunlit Marble", "b": "Aisles & Shadow", "s": "Mediterranean Sea", "t": "Stage Mosaic"},
    palette: {"p": "#d6d3d1", "d": "#78716c", "l": "#fafaf9", "b": "#292524", "s": "#0284c7", "t": "#f59e0b"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssssssssssssssssssssssssssssssssssssssssssssssssssssss....", "....ssssllllsssslllllllllllllllllllllllllllllllsllllssssssss....", "....ssssssssssssslllllllllllllllllllllllllllllllssssssssssss....", "....ssssssssssssspppppppppppppppppppppppppppppplssssssssssss....", "....ssssssssssssssllpsssssllpsssssssllpsssssllpsssssssssssss....", "....ssssslllllssssllpsssssllpsssssssllpsssssllpsssslllllssss....", "....sssssllllllsssllpllsssllpllsssslllpsssslllpsssslllllssss....", "....ssssssllpsssssllpsssssllpsssssssllpsssssllpsssssllpsssss....", "....ssssssllpsssssllpsssssllpsssssssllpsssssllpsssssllpsssss....", "....ssssssllpsssssllpsssssllpsssssssllpsssssllpsssssllpsssss....", "....ssssssllpsssssllpsssssllpsssssssllpsssssllpsssssllpsssss....", "....ssssssllpsssssllpsssssllpsssssssllpsssssllpsssssllpsssss....", "....ssssssllpsssssllpsssssllpsssssssllpsssssllpsssssllpsssss....", "....ssssssllpsssssllpsssssllpsssssssllpsssssllpsssssllpsssss....", "....llllllllllllllllllllllllllllllllllllllllllllllllllllllll....", "....spppppppppppppppppppppppppppppppppppppppppppppppppppppps....", ".....ppppppppppppppppblpppppppppblpppppppppblpppppppppppppp.....", ".....ddddddddddddddddbldddddddddbldddddddddbldddddddddddddd.....", ".....llllllllllllllllbllllllllllbllllllllllblllllllllllllll.....", ".....ppppppppppppppppblpppppppppblpppppppppblpppppppppppppp.....", "......pppppppppppppppblpppppppppblpppppppppblppppppppppppp......", "......dddddddddddddddbldddddddddbldddddddddblddddddddddddd......", "......llllllllllllllllblllllllllblllllllllblllllllllllllll......", "......ppppppppppppppppblppppppppblppppppppblpppppppppppppp......", "......ppppppppppppppppblppppppppblppppppppblpppppppppppppp......", ".......dddddddddddddddblddddddddblddddddddblddddddddddddd.......", ".......lllllllllllllllblllllllllblllllllllbllllllllllllll.......", ".......pppppppppppppppblppppppppblppppppppblppppppppppppp.......", ".......pppppppppppppppblppppppppblppppppppblppppppppppppp.......", ".......ddddddddddddddddbldddddddbldddddddbldddddddddddddd.......", "........lllllllllllllllbllllllllbllllllllbllllllllllllll........", "........pppppppppppppppblpppppppblpppppppblppppppppppppp........", "........pppppppppppppppblpppppppblpppppppblppppppppppppp........", "........dddddddddddddddbldddptppptppdddddblddddddddddddd........", "........lllllllllllllllbllpptppptppptplllbllllllllllllll........", ".........ppppppppppppppbppptppptppptppptpblpppppppppppp.........", ".........ppppppppppppppppptppptppptppptpplppppppppppppp.........", ".........ddddddddddddddpptppptppptppptppplddddddddddddd.........", ".........lllllllllllllpptppptppptppptppptplllllllllllll.........", ".........pppppppppppppptppptppptppptppptppppppppppppppp.........", "..........pppppppppppptppptppptppptppptppptppppppppppp..........", "..........ddddddddddptppptppptppptppptppptppdddddddddd..........", "..........lllllllllltppptppptppptppptppptpppllllllllll..........", "..........ppppppppppppptppptppptppptppptppptpppppppppp..........", "..........pppppppppppptppptppptppptppptppptppppppppppp..........", "...................llllllllllllllllllllllllll...................", "...................llllllllllllllllllllllllll...................", "....pppppppppppppppppppppppppppppppppppppppppppppppppppppppp....", "....pppppppppppppppppppppppppppppppppppppppppppppppppppppppp....", "....pppppppppppppppppppppppppppppppppppppppppppppppppppppppp....", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd..", "..bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb..", "..bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.."]
  },
  polar_dome: {
    id: 'polar_dome',
    name: 'Polar Research Dome',
    mapId: 'ANTARCTICA',
    tilesW: 4,
    tilesH: 4,
    size: 64,
    x: 12,
    y: 6,
    slotNames: {"p": "Ice Shelf", "d": "Dome Shade", "l": "Snow Dome", "b": "Airlock Door", "s": "Glacial Blue", "t": "Warm Beacon"},
    palette: {"p": "#38bdf8", "d": "#0369a1", "l": "#f0f9ff", "b": "#0f172a", "s": "#bae6fd", "t": "#f59e0b"},
    grid: ["................................................................", "................................................................", "................................................................", "................................................................", "................................................................", "..........pp...pp...pp...pp...pp...pp...pp...pp...pp...p........", "........p.sspp.sspp.sspp.sspp.sspp.sspp.sspp.sspp.sspp.s........", "........sp..ssp..ssp..ssp..ssp..ssp..ssp..ssp..ssp..ssp.........", ".........s....s....s....s....s....s....s....s....s....s.........", "................................................................", "................................................................", "...................................................t............", "................................................................", "...............................................llllllll.........", "...............................................lppppppl.........", "...............................................lppppppl.........", "...............................................llllllll.........", "..................................................dd............", "..................................................dd............", "..................................................dd............", "........................pppppppppppp..............dd............", ".....................plllllplllllpllsss...........dd............", "...................plllllplllllplllllpsss.........dd............", ".................plllllplllllplllllplllssps.......dd............", "................plllllplllllplllllplllllpsss......dd............", "...............pppppppppppppppppppppppppppppp.....dd............", ".............plllllplllllplllllplllllpllllspsss...dd............", "............plllllplllllplllllplllllplllllpsssss..dd............", "............plllllplllllplllllplllllplllllpsssss..dd............", "...........plllllplllllplllllplllllplllllplssssps.dd............", "..........ppppppppppppppppppppppppppppppppppppppppdd............", ".........plllllplllllplllllplllllplllllpllllspsssssd............", ".........plllllplllllplllllplllllplllllpllllspsssssd............", "........plllllplllllplllllplllllplllllplllllpsssssps............", "........plllllplllllplllllplllllplllllplllllpsssssps............", ".......pppppppppppppppppppppppppppppppppppppppppppppp...........", ".......plllllplllllplllllplllllplllllplllllpllssspsss...........", "......plllllplllllplllllplllllplllllplllllplllsspsssss..........", "......plllllplllllplllllplllllplllllplllllplllsspsssss..........", "......plllllplllllplllllplllllplllllplllllplllsspsssss..........", "......ppppppppppbbbbbbbbppppppppppppbbbbbbbbpppppppppp..........", ".....plllllpllllbttttttblllllplllllpbttttttblllpsssssps.........", ".....plllllpllllbttttttbllbbbbbbbblpbttttttblllpsssssps.........", ".....plllllpllllbttttttbllbddddddblpbttttttblllpsssssps.........", ".....plllllpllllbbbbbbbbllbddddddblpbbbbbbbblllpsssssps.........", ".....pppppppppppppppppppppbdttttdbppppppppppppppppppppp.........", ".....plllllplllllplllllpllbdttttdblplllllplllllpsssssps.........", ".....plllllplllllplllllpllbdttttdblplllllplllllpsssssps.........", "..........................bdttttdb..............................", "..........................bdttttdb..............................", "..........................bdttttdb..............................", "..........................bbbbbbbb..............................", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssllllsssssllllsssssllllsssssllllsssssllllsssssllllsssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss..", "..pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp..", "..pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp..", "..pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp..", "..pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp..", "..pppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd..", "..dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd.."]
  }
};

const MONUMENT_DEFS = {};
const DEFAULT_MONUMENT_DEFS = {};

function ensureAllMonumentsRegistered() {
  Object.keys(INTERACTIVE_MONUMENT_DEFS).forEach(k => {
    if (!MONUMENT_DEFS[k]) MONUMENT_DEFS[k] = JSON.parse(JSON.stringify(INTERACTIVE_MONUMENT_DEFS[k]));
    if (!DEFAULT_MONUMENT_DEFS[k]) DEFAULT_MONUMENT_DEFS[k] = JSON.parse(JSON.stringify(INTERACTIVE_MONUMENT_DEFS[k]));
  });
  Object.keys(NON_INTERACTIVE_MONUMENT_DEFS).forEach(k => {
    if (!MONUMENT_DEFS[k]) MONUMENT_DEFS[k] = JSON.parse(JSON.stringify(NON_INTERACTIVE_MONUMENT_DEFS[k]));
    if (!DEFAULT_MONUMENT_DEFS[k]) DEFAULT_MONUMENT_DEFS[k] = JSON.parse(JSON.stringify(NON_INTERACTIVE_MONUMENT_DEFS[k]));
  });
  window.MONUMENT_DEFS = MONUMENT_DEFS;
  window.DEFAULT_MONUMENT_DEFS = DEFAULT_MONUMENT_DEFS;
}
ensureAllMonumentsRegistered();
window.ensureAllMonumentsRegistered = ensureAllMonumentsRegistered;

/********************************************************************
 * UNIVERSAL OFFSCREEN MONUMENT CACHE (FAST 60 FPS DRAWING)
 ********************************************************************/
const _monumentOffscreenCache = new Map();

function invalidateMonumentCache(monId) {
  if (monId) {
    _monumentOffscreenCache.delete(monId);
  } else {
    _monumentOffscreenCache.clear();
  }
}
window.invalidateMonumentCache = invalidateMonumentCache;

function getCachedMonumentCanvas(monument) {
  if (!monument || !Array.isArray(monument.grid) || !monument.palette) return null;
  const rows = monument.grid.length;
  const cols = rows > 0 ? monument.grid[0].length : 64;
  if (rows <= 0 || cols <= 0) return null;

  const key = monument.id || '__anon_monument';
  const sig = `${cols}x${rows}|${JSON.stringify(monument.palette)}|${monument.grid.join('|')}`;

  const cached = _monumentOffscreenCache.get(key);
  if (cached && cached.sig === sig && cached.canvas) {
    return cached.canvas;
  }

  const off = document.createElement('canvas');
  off.width = cols;
  off.height = rows;
  const octx = off.getContext('2d');
  octx.imageSmoothingEnabled = false;

  for (let r = 0; r < rows; r++) {
    const rowStr = monument.grid[r] || '';
    for (let c = 0; c < cols; c++) {
      const ch = rowStr.charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const color = monument.palette[ch] || monument.palette[ch.toLowerCase()];
      if (!color) continue;
      octx.fillStyle = color;
      octx.fillRect(c, r, 1, 1);
    }
  }

  _monumentOffscreenCache.set(key, { sig, canvas: off });
  return off;
}
window.getCachedMonumentCanvas = getCachedMonumentCanvas;

// Override drawMonumentPixelGrid to blit the cached offscreen canvas in a single drawImage call
function drawMonumentPixelGrid(ctx, monument, dx, dy, widthPx, heightPx) {
  if (!monument || !Array.isArray(monument.grid) || !monument.palette) return;
  const off = getCachedMonumentCanvas(monument);
  if (off) {
    const prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, Math.round(dx), Math.round(dy), Math.round(widthPx), Math.round(heightPx));
    ctx.imageSmoothingEnabled = prevSmooth;
    return;
  }
  const rows = monument.grid.length;
  const cols = rows > 0 ? monument.grid[0].length : 64;
  const scaleX = widthPx / cols;
  const scaleY = heightPx / rows;
  for (let r = 0; r < rows; r++) {
    const rowStr = monument.grid[r] || '';
    for (let c = 0; c < cols; c++) {
      const ch = rowStr.charAt(c);
      if (!ch || ch === '.' || ch === ' ') continue;
      const color = monument.palette[ch] || monument.palette[ch.toLowerCase()];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(dx + c * scaleX), Math.floor(dy + r * scaleY), Math.ceil(scaleX), Math.ceil(scaleY));
    }
  }
}
window.drawMonumentPixelGrid = drawMonumentPixelGrid;

/********************************************************************
 * NON-INTERACTIVE MONUMENT PLACEMENT & OVERWORLD RENDERER
 ********************************************************************/
const _resolvedMonumentPlacementCache = new Map();

function ensureNonInteractiveMonumentsRegistered() {
  if (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) {
    Object.keys(NON_INTERACTIVE_MONUMENT_DEFS).forEach(k => {
      if (!MONUMENT_DEFS[k]) {
        MONUMENT_DEFS[k] = JSON.parse(JSON.stringify(NON_INTERACTIVE_MONUMENT_DEFS[k]));
      }
    });
  } else {
    window.MONUMENT_DEFS = JSON.parse(JSON.stringify(NON_INTERACTIVE_MONUMENT_DEFS));
  }

  if (typeof DEFAULT_MONUMENT_DEFS !== 'undefined' && DEFAULT_MONUMENT_DEFS) {
    Object.keys(NON_INTERACTIVE_MONUMENT_DEFS).forEach(k => {
      if (!DEFAULT_MONUMENT_DEFS[k]) {
        DEFAULT_MONUMENT_DEFS[k] = JSON.parse(JSON.stringify(NON_INTERACTIVE_MONUMENT_DEFS[k]));
      }
    });
  } else {
    window.DEFAULT_MONUMENT_DEFS = JSON.parse(JSON.stringify(NON_INTERACTIVE_MONUMENT_DEFS));
  }
}

window.addEventListener('DOMContentLoaded', ensureNonInteractiveMonumentsRegistered);
window.addEventListener('load', ensureNonInteractiveMonumentsRegistered);

function doesMonumentMatchMap(mon, mapId, mapObj) {
  if (!mon || !mon.mapId) return false;
  const target = String(mon.mapId).toUpperCase().trim();
  const idUpper = String(mapId || '').toUpperCase().trim();
  const nameUpper = String(mapObj?.name || '').toUpperCase();

  if (idUpper === target) return true;
  if (idUpper.includes(target) || nameUpper.includes(target)) return true;

  const aliases = {
    FRANCE: ['FRANCE', 'PARIS', 'EIFFEL', 'LAVENDER FIELDS'],
    JAPAN: ['JAPAN', 'FUJI', 'TOKYO', 'MONSTER ISLAND'],
    PORTUGAL: ['PORTUGAL', 'LISBON', 'SINTRA', 'REGALEIRA', 'CERULEAN HARBOR'],
    UK: ['UK', 'UNITED KINGDOM', 'BRITAIN', 'LONDON', 'BIG BEN', 'ROYAL WHARF'],
    SPAIN: ['SPAIN', 'BARCELONA', 'PARK GUELL', 'GUELL', 'SAFFRON SIERRA'],
    GREECE: ['GREECE', 'ATHENS', 'PARTHENON'],
    MEXICO: ['MEXICO', 'CHICHEN', 'ITZA', 'YUCATAN', 'MAYA'],
    USA: ['USA', 'UNITED STATES', 'AMERICA', 'NEW YORK', 'LIBERTY'],
    PERU: ['PERU', 'CUSCO', 'MACHU PICCHU', 'QUARTZ SANCTUARY'],
    AUSTRALIA: ['AUSTRALIA', 'ULURU', 'SYDNEY', 'OUTBACK', 'CINNABAR OUTBACK'],
    FIJI: ['FIJI', 'NADI', 'ORCHID VALLEY', 'ORCHID', 'SRI SIVA', 'SUBRAMANIYA'],
    SOUTH_KOREA: ['SOUTH_KOREA', 'SOUTH KOREA', 'KOREA', 'SEOUL', 'ELECTRIC PLAZA'],
    MONGOLIA: ['MONGOLIA', 'STEPPE', 'ULAANBAATAR', 'KHAKI STEPPE'],
    TAIWAN: ['TAIWAN', 'TAIPEI', 'VIRIDIAN ISLE'],
    MACAU: ['MACAU', 'MACAO', 'GILDED CASINO'],
    ANTARCTICA: ['ANTARCTICA', 'POLAR', 'PARADISE BAY'],
    VATICAN_CITY: ['VATICAN_CITY', 'VATICAN', 'MARBLE BASILICA', 'BASILICA'],
    SAN_MARINO: ['SAN_MARINO', 'SAN MARINO', 'TITANO TOWERS', 'TITANO'],
    CYPRUS: ['CYPRUS', 'LIMASSOL', 'LIMASSOL GROVE', 'KOURION']
  };

  const list = aliases[target] || [target];
  return list.some(tok => idUpper.includes(tok) || nameUpper.includes(tok));
}

function isTerrainOkForMonument(ch) {
  if (!ch) return false;
  // Disallow open ocean/water tiles and outer border walls
  if (ch === 'W' || ch === 'w' || ch === 'H' || ch === 'Z' || ch === 'R' || ch === 'T' || ch === 'I') {
    return false;
  }
  return true;
}

function scoreMonumentFootprint(mapObj, col, row, w, h, avoidPortal) {
  const numRows = (typeof MAP_ROWS !== 'undefined') ? MAP_ROWS : (Array.isArray(mapObj?.rows) ? mapObj.rows.length : 20);
  const numCols = (typeof MAP_COLS !== 'undefined') ? MAP_COLS : (mapObj?.rows?.[0]?.length || 28);

  if (col < 1 || row < 1 || (col + w) > (numCols - 1) || (row + h) > (numRows - 1)) {
    return -1;
  }
  if (avoidPortal && col <= 14 && (col + w) >= 14 && row <= 10 && (row + h) >= 10) {
    return -1;
  }

  const rows = Array.isArray(mapObj?.rows) ? mapObj.rows : [];
  const npcs = Array.isArray(mapObj?.npcs) ? mapObj.npcs : [];
  const pokeNpcs = Array.isArray(mapObj?.pokeNpcs) ? mapObj.pokeNpcs : [];

  let score = 100;
  for (let r = row; r < row + h; r++) {
    const rStr = rows[r] || '';
    for (let c = col; c < col + w; c++) {
      const ch = rStr.charAt(c);
      if (ch === 'W' || ch === 'w') return -1;
      if (ch === '.' || ch === 'P' || ch === 'G' || ch === '~') {
        score += 4;
      } else if (isTerrainOkForMonument(ch)) {
        score += 1;
      } else {
        score -= 10;
      }
      if (npcs.some(n => n.x === c && n.y === r)) score -= 25;
      if (pokeNpcs.some(p => p.x === c && p.y === r)) score -= 25;
    }
  }
  return score;
}

const MONUMENT_PORTAL_HUB_IDS = new Set([
  'VILLAGE', 'HONG_KONG', 'UAE', 'UK', 'DENMARK',
  'CANADA', 'SOUTH_AFRICA', 'AUSTRALIA', 'ECUADOR', 'PARADISE_BAY', 'ITALY'
]);

const _clearedMonumentMaps = new Set();

function findNearestOpenTileOutsideFootprint(mapObj, startX, startY, mx, my, mw, mh, occupiedSet) {
  const rows = Array.isArray(mapObj?.rows) ? mapObj.rows : [];
  const numRows = rows.length || 20;
  const numCols = (rows[0] && rows[0].length) || 28;

  const isInsideMonument = (c, r) => c >= mx && c < (mx + mw) && r >= my && r < (my + mh);
  const isPortal = (c, r) => MONUMENT_PORTAL_HUB_IDS.has(mapObj.id) && (c === 13 || c === 14) && (r === 9 || r === 10);
  const isWalkable = (ch) => ch === '.' || ch === 'P' || ch === 'G' || ch === '~' || ch === '▀';

  for (let radius = 1; radius <= 8; radius++) {
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        if (Math.abs(dx) !== radius && Math.abs(dy) !== radius) continue;
        const c = startX + dx;
        const r = startY + dy;
        if (c <= 1 || c >= numCols - 2 || r <= 1 || r >= numRows - 2) continue;
        if (isInsideMonument(c, r) || isPortal(c, r)) continue;
        if (occupiedSet.has(`${c},${r}`)) continue;
        const ch = (rows[r] || '').charAt(c);
        if (isWalkable(ch)) return { x: c, y: r };
      }
    }
  }
  return { x: Math.max(2, mx - 1), y: Math.min(numRows - 3, my + mh) };
}

function clearSpaceForMonumentOnMap(mapObj, mx, my, mw, mh) {
  if (!mapObj || !Array.isArray(mapObj.rows)) return;
  const clearKey = `${mapObj.id}::${mx},${my},${mw},${mh}`;
  if (_clearedMonumentMaps.has(clearKey)) return;
  _clearedMonumentMaps.add(clearKey);

  // 1. Clear obstacles inside the 4x4 monument footprint so nothing pokes through
  for (let r = my; r <= my + mh; r++) {
    if (!mapObj.rows[r]) continue;
    const chars = mapObj.rows[r].split('');
    for (let c = mx; c < mx + mw; c++) {
      if (c > 0 && c < chars.length - 1 && chars[c] !== 'P' && chars[c] !== '.' && chars[c] !== '▀') {
        chars[c] = '.';
      }
    }
    mapObj.rows[r] = chars.join('');
  }

  // 2. Relocate any NPCs or overworld Pokemon overlapping the monument footprint
  const allEntities = [
    ...(Array.isArray(mapObj.npcs) ? mapObj.npcs : []),
    ...(Array.isArray(mapObj.pokeNpcs) ? mapObj.pokeNpcs : [])
  ];
  const occupied = new Set(allEntities.map(e => `${e.x},${e.y}`));

  allEntities.forEach(ent => {
    const inside = ent.x >= mx && ent.x < (mx + mw) && ent.y >= my && ent.y < (my + mh);
    if (!inside) return;
    occupied.delete(`${ent.x},${ent.y}`);
    const spot = findNearestOpenTileOutsideFootprint(mapObj, ent.x, ent.y, mx, my, mw, mh, occupied);
    ent.x = spot.x;
    ent.y = spot.y;
    if (typeof ent.pixelX === 'number') ent.pixelX = spot.x * (typeof TILE_SIZE !== 'undefined' ? TILE_SIZE : 32);
    if (typeof ent.pixelY === 'number') ent.pixelY = spot.y * (typeof TILE_SIZE !== 'undefined' ? TILE_SIZE : 32);
    occupied.add(`${spot.x},${spot.y}`);
  });
}

function resolveMonumentCoordsOnMap(mon, mapId, mapObj) {
  const w = Number(mon.tilesW) || 4;
  const h = Number(mon.tilesH) || 4;
  const numRows = (typeof MAP_ROWS !== 'undefined') ? MAP_ROWS : (Array.isArray(mapObj?.rows) ? mapObj.rows.length : 20);
  const numCols = (typeof MAP_COLS !== 'undefined') ? MAP_COLS : (mapObj?.rows?.[0]?.length || 28);

  // Center of map (12, 8), or just above the 2x2 portal (12, 4) on hub maps
  const isPortalHub = MONUMENT_PORTAL_HUB_IDS.has(String(mapId || '').toUpperCase());
  const cx = Math.floor((numCols - w) / 2); // 12
  const cy = isPortalHub ? 4 : Math.floor((numRows - h) / 2); // 4 on hubs, 8 on standard maps

  clearSpaceForMonumentOnMap(mapObj, cx, cy, w, h);
  return { x: cx, y: cy };
}

function getNonInteractiveMonumentsForMap(mapId) {
  ensureNonInteractiveMonumentsRegistered();
  if (typeof WORLD_MAPS === 'undefined' || !WORLD_MAPS || !mapId) return [];
  const mapObj = WORLD_MAPS[mapId];
  if (!mapObj) return [];

  const bank = (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) ? MONUMENT_DEFS : NON_INTERACTIVE_MONUMENT_DEFS;
  const interactiveIds = new Set(['fighting_dojo', 'ivory_institute', 'eiffel_tower', 'chichen_itza', 'natural_museum', 'taiwan_food_stall', 'netherlands_windmill', 'botswana_meerkats']);
  const out = [];

  Object.values(bank).forEach(mon => {
    if (!mon || !mon.id || interactiveIds.has(mon.id)) return;
    if (doesMonumentMatchMap(mon, mapId, mapObj)) {
      const coords = resolveMonumentCoordsOnMap(mon, mapId, mapObj);
      out.push({
        mon,
        x: coords.x,
        y: coords.y,
        w: Number(mon.tilesW) || 4,
        h: Number(mon.tilesH) || 4
      });
    }
  });
  return out;
}

function getNonInteractiveMonumentsOnCurrentMap() {
  if (!window.state) return [];
  return getNonInteractiveMonumentsForMap(window.state.currentMapId);
}

function isNonInteractiveMonumentBlockedTile(col, row) {
  if (typeof isEiffelBlockedTile === 'function' && isEiffelBlockedTile(col, row)) return true;
  if (typeof isChichenBlockedTile === 'function' && isChichenBlockedTile(col, row)) return true;
  if (typeof isTaiwanStallBlockedTile === 'function' && isTaiwanStallBlockedTile(col, row)) return true;
  if (typeof isUKMuseumBlockedTile === 'function' && isUKMuseumBlockedTile(col, row)) return true;
  if (typeof isNetherlandsWindmillBlockedTile === 'function' && isNetherlandsWindmillBlockedTile(col, row)) return true;
  if (typeof isBotswanaMeerkatBlockedTile === 'function' && isBotswanaMeerkatBlockedTile(col, row)) return true;
  const entries = getNonInteractiveMonumentsOnCurrentMap();
  if (!entries || entries.length === 0) return false;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (col >= e.x && col < (e.x + e.w) && row >= e.y && row < (e.y + e.h)) {
      return true;
    }
  }
  return false;
}
window.isNonInteractiveMonumentBlockedTile = isNonInteractiveMonumentBlockedTile;

function drawNonInteractiveMonumentsOnCanvas(ctx, animTick) {
  const entries = getNonInteractiveMonumentsOnCurrentMap();
  if (!entries || entries.length === 0) return;

  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  ctx.save();

  entries.forEach(({ mon, x: x0, y: y0, w: wTiles, h: hTiles }) => {
    const x = x0 * ts;
    const y = y0 * ts;
    const w = wTiles * ts;
    const h = hTiles * ts;

    // Grounded drop shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
    ctx.fillRect(x + 6, y + h - 4, w - 12, 7);

    // Fast cached 64x64 monument draw
    drawMonumentPixelGrid(ctx, mon, x, y, w, h);

    // Subtle beacon shimmer on Eiffel Tower top, N Seoul Tower, or Uluru summit
    if (mon.id === 'eiffel_tower' || mon.id === 'n_seoul_tower' || mon.id === 'uluru') {
      const alpha = (animTick % 2 === 0) ? 0.35 : 0.14;
      ctx.fillStyle = `rgba(250, 204, 21, ${alpha})`;
      ctx.beginPath();
      const cyRatio = mon.id === 'uluru' ? (21 / 64) : (4 / 64);
      ctx.arc(x + Math.round(w / 2), y + Math.round(h * cyRatio), 7, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  ctx.restore();
}
window.drawNonInteractiveMonumentsOnCanvas = drawNonInteractiveMonumentsOnCanvas;
/********************************************************************
 * NON-GIMMICK MONUMENT DESCRIPTION INTERACTION (SPACE / A)
 ********************************************************************/
function getFacingNonInteractiveMonument() {
  if (typeof state === 'undefined' || !state || !state.playerWorld) return null;
  const entries = getNonInteractiveMonumentsOnCurrentMap();
  if (!entries || entries.length === 0) return null;
  const pw = state.playerWorld;
  const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
  const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
  const fx = pw.gridX + dx;
  const fy = pw.gridY + dy;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (fx >= e.x && fx < (e.x + e.w) && fy >= e.y && fy < (e.y + e.h)) {
      return e.mon;
    }
  }
  return null;
}

window.addEventListener('load', () => {
  setTimeout(() => {
    if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._monDescWrapped) {
      const origInteract = window.interactWithFacingNPC;
      window.interactWithFacingNPC = function(...args) {
        const mon = getFacingNonInteractiveMonument();
        if (mon) {
          if (typeof sfx !== 'undefined') sfx.npcChime();
          const info = MONUMENT_DESCRIPTIONS[mon.id] || {
            topic: 'WORLD MONUMENT',
            description: `${mon.name}: An iconic landmark of ${mon.mapId}!`
          };
          if (typeof setOverworldDialogue === 'function') {
            setOverworldDialogue(info.description, mon.name.toUpperCase(), info.topic);
          }
          return;
        }
        return origInteract.apply(this, args);
      };
      window.interactWithFacingNPC._monDescWrapped = true;
    }
  }, 200);
});