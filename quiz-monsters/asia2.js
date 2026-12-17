/********************************************************************
 * asia2.js
 * Module 3B/10: West Asia / Arabian Peninsula Region (8 Areas)
 * - Jordan, United Arab Emirates (Hub), Qatar, Kuwait,
 *   Bahrain, Saudi Arabia, Yemen & Oman
 * - 8 New 16x16 Outline-Free Regional Obstacles
 * - Regional NPCs, Country Chefs, West Asia Trivia Bank &
 *   Automatic Region Tier / World Map Tab Registration
 ********************************************************************/

const WEST_ASIA_MAP_IDS = new Set([
  'JORDAN',
  'UAE',
  'QATAR',
  'KUWAIT',
  'BAHRAIN',
  'SAUDI_ARABIA',
  'YEMEN',
  'OMAN'
]);

// Register WEST_ASIA into REGION_PORTAL_TIERS (120 Dex unlock tier)
(function registerWestAsiaRegionTier() {
  if (typeof REGION_PORTAL_TIERS !== 'undefined' && Array.isArray(REGION_PORTAL_TIERS)) {
    if (!REGION_PORTAL_TIERS.some(r => r && r.id === 'WEST_ASIA')) {
      REGION_PORTAL_TIERS.push({
        id: 'WEST_ASIA',
        name: 'West Asia',
        label: 'WEST ASIA',
        hub: 'UAE',
        requiredDex: 120
      });
    }
  }
  if (typeof DEEP_SEA_MAP_IDS !== 'undefined' && DEEP_SEA_MAP_IDS && typeof DEEP_SEA_MAP_IDS.add === 'function') {
    DEEP_SEA_MAP_IDS.add('BAHRAIN');
    DEEP_SEA_MAP_IDS.add('OMAN');
  }
})();

/********************************************************************
 * 8 NEW WEST ASIA 16x16 PIXEL-ART OBSTACLES (OUTLINE-FREE)
 ********************************************************************/
if (typeof registerObstacles === 'function') {
  registerObstacles({
    // Jordan: Petra Rose-Red Carved Sandstone Temple Pillar
    '¤': {
      id: '¤', name: 'PETRA ROSE PILLAR', walkable: false,
      palette: { p: '#e11d48', d: '#9f1239', l: '#fda4af', b: '#4c0519', s: '#f59e0b', t: '#fde68a' },
      grid: [
        "................",
        "......tttt......",
        "....ssllllss....",
        "..llppppppppll..",
        "..dddddddddddd..",
        "...lppd..dppl...",
        "...lppd..dppl...",
        "...lppdttdppl...",
        "...lppdssdppd...",
        "...lppdbbdppd...",
        "...lppdbbdppd...",
        "...lppdbbdppd...",
        "..llppdbbdppll..",
        "..pppppppppppp..",
        ".dddddddddddddd.",
        "................"
      ]
    },
    // UAE: Futuristic Burj Glass & Gold Spire
    '§': {
      id: '§', name: 'MIRAGE SKYTOWER', walkable: false,
      palette: { p: '#38bdf8', d: '#0369a1', l: '#e0f2fe', b: '#1e293b', s: '#facc15', t: '#f8fafc' },
      grid: [
        ".......tt.......",
        ".......tt.......",
        "......lttl......",
        "......lssl......",
        ".....llppll.....",
        ".....lppddl.....",
        "....llppppdd....",
        "....lppttpdd....",
        "...llppppppdd...",
        "...lppsttspdd...",
        "..llppppppppdd..",
        "..lppddppddppd..",
        ".llppppppppppdd.",
        ".ddssssssssssdd.",
        ".bbbbbbbbbbbbbb.",
        "................"
      ]
    },
    // Qatar: Desert Rose Gypsum Crystal Rosette
    '£': {
      id: '£', name: 'DESERT ROSE CRYSTAL', walkable: false,
      palette: { p: '#f59e0b', d: '#b45309', l: '#fef3c7', b: '#78350f', s: '#fb7185', t: '#fde68a' },
      grid: [
        "................",
        "......llll......",
        "....llttttll....",
        "...lttppppddl...",
        "..llppssssppdd..",
        ".llppsttttsppdd.",
        ".lppstttttssppd.",
        ".lppstpppdtsppd.",
        "..ddppddddppdd..",
        "..llppsttsppll..",
        ".llttppppppttdd.",
        "..ddppppppppdd..",
        "...ddbbbbbbdd...",
        "....bbbbbbbb....",
        "................",
        "................"
      ]
    },
    // Kuwait: Iconic Twin-Sphere Azure Water Tower
    '¥': {
      id: '¥', name: 'AZURE WATER TOWER', walkable: false,
      palette: { p: '#0284c7', d: '#0c4a6e', l: '#7dd3fc', b: '#cbd5e1', s: '#38bdf8', t: '#f8fafc' },
      grid: [
        ".......tt.......",
        ".......tt.......",
        "......tbtt......",
        ".....llssll.....",
        "....llppppdd....",
        "....lppddppd....",
        ".....ddppdd.....",
        "......tbtt......",
        "....llssssll....",
        "...llppppppdd...",
        "...lppddddppd...",
        "....ddppppdd....",
        "......tbbt......",
        ".....ttbbtt.....",
        "....bbbbbbbb....",
        "................"
      ]
    },
    // Bahrain: Dilmun Pearl Oyster Shell Monument
    '¢': {
      id: '¢', name: 'DILMUN PEARL SHELL', walkable: false,
      palette: { p: '#f8fafc', d: '#94a3b8', l: '#ffffff', b: '#334155', s: '#38bdf8', t: '#fef08a' },
      grid: [
        "................",
        "....dddddddd....",
        "..ddppppppppdd..",
        ".ddpppllllpppdd.",
        ".dppllpddpllpdd.",
        ".dppplllllpppdd.",
        "..ddppsttsppdd..",
        "...ddpttttppd...",
        "..ddppsttsppdd..",
        ".ddpppllllpppdd.",
        ".dppppddddppppd.",
        "..ddddppppdddd..",
        "...bbbddddbbb...",
        "..ssssssssssss..",
        "................",
        "................"
      ]
    },
    // Saudi Arabia: Al-Ahsa Oasis Date Palm Tree
    '¶': {
      id: '¶', name: 'OASIS DATE PALM', walkable: false,
      palette: { p: '#16a34a', d: '#14532d', l: '#86efac', b: '#92400e', s: '#f59e0b', t: '#fde047' },
      grid: [
        "................",
        "....ll....ll....",
        "..llppllllppll..",
        ".lppppppppppppl.",
        "ddpppddppddpppdd",
        ".dd..ssttss..dd.",
        ".....ssttss.....",
        "......bbbb......",
        "......bttb......",
        "......bbbb......",
        ".....bbttbb.....",
        ".....bbbbbb.....",
        ".....bttttb.....",
        "....bbbbbbbb....",
        "....bbbbbbbb....",
        "................"
      ]
    },
    // Yemen: Socotra Umbrella Dragon's Blood Tree
    '«': {
      id: '«', name: 'DRAGON BLOOD TREE', walkable: false,
      palette: { p: '#15803d', d: '#14532d', l: '#4ade80', b: '#78350f', s: '#dc2626', t: '#991b1b' },
      grid: [
        "................",
        "....llllllll....",
        "..llppppppppll..",
        ".lppppppppppppl.",
        ".pppppppppppppp.",
        ".dddddddddddddd.",
        "...bb..bb..bb...",
        "....bb.bb.bb....",
        ".....bbbbbb.....",
        "......btbb......",
        "......bsbb......",
        "......btbb......",
        ".....bbbsbb.....",
        "....bbbbbbbb....",
        "....tttttttt....",
        "................"
      ]
    },
    // Oman: Dhofar Golden Frankincense Censer (Majmar)
    '»': {
      id: '»', name: 'FRANKINCENSE BURNER', walkable: false,
      palette: { p: '#d97706', d: '#78350f', l: '#fde047', b: '#ef4444', s: '#f8fafc', t: '#cbd5e1' },
      grid: [
        ".......ss.......",
        "......sstt......",
        ".......ss.......",
        "......ttss......",
        ".......ss.......",
        "....llllllll....",
        "...llppppppdd...",
        "...lppbbbbppd...",
        "....ddppppdd....",
        ".....ddppdd.....",
        "....llppppdd....",
        "...lppplpppdd...",
        "..ddppbbbbppdd..",
        "..dddddddddddd..",
        "................",
        "................"
      ]
    }
  });
}

if (typeof OBSTACLE_FACTS_MAP !== 'undefined' && OBSTACLE_FACTS_MAP) {
  OBSTACLE_FACTS_MAP['¤'] = "PETRA ROSE PILLAR: The Nabataeans carved Petra's rose-red temples directly into iron-oxide-rich sandstone cliffs in Jordan over 2,000 years ago!";
  OBSTACLE_FACTS_MAP['§'] = "MIRAGE SKYTOWER: Modern desert skyscrapers in the UAE use stepped aerodynamic profiles to confuse wind vortices and double-glazed glass to block solar heat!";
  OBSTACLE_FACTS_MAP['£'] = "DESERT ROSE CRYSTAL: Formed when gypsum minerals crystallize around windblown desert sand grains, Desert Roses inspired the architecture of Qatar's National Museum!";
  OBSTACLE_FACTS_MAP['¥'] = "AZURE WATER TOWER: Kuwait's iconic twin-sphere towers store millions of liters of desalinated water while glazed blue steel panels reflect the Gulf sun!";
  OBSTACLE_FACTS_MAP['¢'] = "DILMUN PEARL SHELL: Bahrain's natural Gulf oyster beds produced prized lustrous pearls for 4,000 years where freshwater springs rise beneath salty seas!";
  OBSTACLE_FACTS_MAP['¶'] = "OASIS DATE PALM: Saudi Arabia's Al-Ahsa is the world's largest oasis, sustaining over 2.5 million date palms fed by deep underground artesian aquifers!";
  OBSTACLE_FACTS_MAP['«'] = "DRAGON BLOOD TREE: Endemic to Yemen's Socotra Island, this umbrella-shaped tree shades its own roots, harvests ocean mist, and produces crimson medicinal resin!";
  OBSTACLE_FACTS_MAP['»'] = "FRANKINCENSE BURNER: Oman's Dhofar region harvests aromatic Boswellia sacra tree resin—once traded across ancient spice routes as prized Frankincense!";
}

/********************************************************************
 * 8 WEST ASIA / ARABIAN PENINSULA MAPS (28x20 GRID EACH)
 * Grid Layout:
 *   Row 0: JORDAN (0,0)        <-> KUWAIT (1,0)   <->(SWIM) BAHRAIN (2,0)
 *             |                       |                        | (SWIM)
 *   Row 1: SAUDI_ARABIA (0,1)  <-> QATAR (1,1)    <->       UAE [HUB] (2,1)
 *             |                                                |
 *   Row 2: YEMEN (0,2)         <--------------------------> OMAN (2,2)
 ********************************************************************/
registerWorldMaps({
  JORDAN: {
    id: 'JORDAN',
    name: 'Rose Canyon',
    subtitle: 'E: Towers • S: Sands • PETRA SANDSTONE & DEAD SEA',
    region: 'WEST_ASIA',
    theme: { groundA: '#9f1239', groundB: '#be123c', path: '#fde68a', grass: '#b45309', grassTip: '#fbbf24', tree: '#881337', treeTop: '#fb7185', rock: '#9f1239', rockLight: '#fda4af', rockDark: '#4c0519' },
    encounters: ['sigilyph', 'baltoy', 'yamask', 'glimmet', 'nacli', 'rockruff'],
    waterEncounters: ['staryu', 'corsola', 'wingull'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..¤¤..GGGG......GGGG..¤¤..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..¤¤.......P..P.......¤¤..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....¤..¤....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..¤¤....¤¤..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPPPPPPPPPPPPPE",
      "R...........PPPPPPPPPPPPPPPE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....¤..¤....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..¤¤.......P..P.......¤¤..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..¤¤..GGGG..PP..GGGG..¤¤..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      east:  { targetMap: 'KUWAIT',       spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'SAUDI_ARABIA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'jo_archaeologist_petra', name: 'ARCHAEOLOGIST TARIQ (PETRA)', topic: 'HYDRO-ARCHAEOLOGIST • NABATAEAN CISTERNS', x: 10, y: 8,
        skinColor: '#e59866', hatColor: '#9f1239', shirtColor: '#fde68a',
        fact: "ARCHAEOLOGIST TARIQ: Over 2,000 years ago, the Nabataeans carved Petra into Jordan's rose-red cliffs and engineered ceramic pipelines, flash-flood dams, and rock-cut cisterns to sustain a desert metropolis!"
      },
      {
        id: 'jo_chemist_deadsea', name: 'CHEMIST RANIA (DEAD SEA)', topic: 'CHEMIST • HYPERSALINE BUOYANCY', x: 13, y: 11,
        skinColor: '#f5cba7', hatColor: '#0284c7', shirtColor: '#e0f2fe',
        fact: "CHEMIST RANIA: At 430 meters below sea level, the Dead Sea is nearly 34% salt—almost ten times saltier than the ocean! That high water density increases buoyant force so swimmers float effortlessly!"
      },
      {
        id: 'chef_country_jo', name: 'CHEF FADI (JORDAN)', topic: 'COUNTRY CHEF • MANSAF & KNAFEH', x: 16, y: 8,
        skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fecdd3', healsParty: true,
        fact: "CHEF FADI: Jordan's national feast is Mansaf! Tender lamb is slow-simmered in Jameed (rehydrated sun-dried fermented goat yogurt), served over aromatic turmeric rice and paper-thin Shrak flatbread, topped with toasted pine nuts and almonds!"
      }
    ]
  },

  KUWAIT: {
    id: 'KUWAIT',
    name: 'Azure Towers',
    subtitle: 'W: Canyon • E(SWIM): Atoll • S: Peninsula • GULF DESALINATION',
    region: 'WEST_ASIA',
    theme: { groundA: '#0369a1', groundB: '#0284c7', path: '#fef08a', grass: '#0f766e', grassTip: '#5eead4', tree: '#0c4a6e', treeTop: '#38bdf8', rock: '#334155', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['helioptile', 'magnemite', 'sandygast', 'wattrel', 'finizen', 'voltorb'],
    waterEncounters: ['wingull', 'tentacool', 'finizen', 'arrokuda'],
    rows: [
      "HHHHHHHHHHHHHHHHHHHHHHHHHHHH",
      "H..¥¥..GGGG......GGGG..¥¥..H",
      "H......GGGG.PPPP.GGGG......H",
      "H..¥¥.......P..P.......¥¥..H",
      "H......PPPPPP..PPPPPP......H",
      "H..GGGGP....¥..¥....PGGGG..H",
      "H..GGGGP............PGGGG..H",
      "H......P..¥¥....¥¥..P......H",
      "H......PPPPPPPPPPPPPP......H",
      "EPPPPPPPPPPPPPPPPPPPPPPPWWWE",
      "EPPPPPPPPPPPPPPPPPPPPPPPWWWE",
      "H......PPPPPPPPPPPPPP......H",
      "H..GGGGP....¥..¥....PGGGG..H",
      "H..GGGGP............PGGGG..H",
      "H......PPPPPPPPPPPPPP......H",
      "H..¥¥.......P..P.......¥¥..H",
      "H......GGGG.PPPP.GGGG......H",
      "H..¥¥..GGGG..PP..GGGG..¥¥..H",
      "H............PP............H",
      "HHHHHHHHHHHHHEEHHHHHHHHHHHHH"
    ],
    exits: {
      west:  { targetMap: 'JORDAN',  spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'BAHRAIN', spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'QATAR',   spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'kw_engineer_towers', name: 'ENGINEER NASSER (KUWAIT CITY)', topic: 'CIVIL ENGINEER • DESALINATION & WATER PRESSURE', x: 10, y: 8,
        skinColor: '#e59866', hatColor: '#0284c7', shirtColor: '#f8fafc',
        fact: "ENGINEER NASSER: Kuwait's iconic water towers store millions of liters of freshwater purified from Persian Gulf seawater via multi-stage flash distillation and reverse osmosis membranes!"
      },
      {
        id: 'kw_shipwright_dhow', name: 'SHIPWRIGHT JASSIM (DHOW YARD)', topic: 'MARITIME HISTORIAN • TEAKWOOD BOOM DHOWS', x: 13, y: 11,
        skinColor: '#ca8a5b', hatColor: '#78350f', shirtColor: '#fef3c7',
        fact: "SHIPWRIGHT JASSIM: Kuwaiti master boatbuilders crafted double-ended teakwood Boom dhows with triangular lateen sails that tacked against Indian Ocean monsoon winds!"
      },
      {
        id: 'chef_country_kw', name: 'CHEF DALAL (KUWAIT)', topic: 'COUNTRY CHEF • MUTABBAQ SAMAK & GERS OGAILI', x: 16, y: 8,
        skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#bae6fd', healsParty: true,
        fact: "CHEF DALAL: Kuwait's beloved dish is Mutabbaq Samak! Fresh Gulf Zobaidy (silver pomfret) is rubbed with Baharat spices, turmeric, and dried black lime (Loomi), pan-seared golden, and served over fragrant basmati rice cooked in fish broth with caramelized onions!"
      }
    ]
  },

  BAHRAIN: {
    id: 'BAHRAIN',
    name: 'Dilmun Atoll',
    subtitle: 'SWIM EXITS: W-Towers • S-Spire • NATURAL PEARL BEDS',
    region: 'WEST_ASIA',
    theme: { groundA: '#0e7490', groundB: '#0891b2', path: '#fef3c7', grass: '#0d9488', grassTip: '#99f6e4', tree: '#155e75', treeTop: '#67e8f9', rock: '#475569', rockLight: '#f8fafc', rockDark: '#0f172a' },
    encounters: ['clamperl', 'shellder', 'corsola', 'mareanie', 'staryu', 'wiglett'],
    waterEncounters: ['clamperl', 'shellder', 'corsola', 'chinchou', 'luvdisc'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..¢¢..GGGG....GGGG..¢¢..WW",
      "WW......GGGGPPPPGGGG..¢¢..WW",
      "WW..¢¢......P..P......¢¢..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....¢..¢....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "EWW....P....PPPP....P.....WW",
      "EWW....P....PPPP....P.....WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP............P..¢¢.WW",
      "WW.GGGGP....¢..¢....P..¢¢.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........P..P..........WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW.....GGGG..PP..GGGG.....WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      west:  { targetMap: 'KUWAIT', spawnX: 26, spawnY: 9 },
      south: { targetMap: 'UAE',    spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'bh_pearl_diver', name: 'PEARL DIVER SALMAN (MUHARRAQ)', topic: 'FREEDIVER • NACRE & TWO SEAS', x: 10, y: 8,
        skinColor: '#ca8a5b', hatColor: '#0284c7', shirtColor: '#f8fafc',
        fact: "PEARL DIVER SALMAN: 'Bahrain' means Two Seas—freshwater springs bubble up beneath our salty seabed! Natural oysters coat tiny irritants in layered calcium carbonate nacre to form luminous Gulf pearls!"
      },
      {
        id: 'bh_archaeologist_dilmun', name: 'ARCHAEOLOGIST MARIAM (DILMUN)', topic: 'ARCHAEOLOGIST • DILMUN TRADE HUB', x: 13, y: 11,
        skinColor: '#e59866', hatColor: '#be123c', shirtColor: '#ffe4e6',
        fact: "ARCHAEOLOGIST MARIAM: Over 4,000 years ago, the Dilmun civilization connected ancient Mesopotamia and the Indus Valley through Bahrain's harbors, trading copper ingots, dates, and pearls!"
      },
      {
        id: 'chef_country_bh', name: 'CHEF HUDA (BAHRAIN)', topic: 'COUNTRY CHEF • MUHAMMAR & BAHRAINI HALWA', x: 16, y: 8,
        skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef9c3', healsParty: true,
        fact: "CHEF HUDA: Bahrain's iconic pairing is Muhammar with spiced grilled Hammour fish! Muhammar caramelizes basmati rice in rich date molasses (Dibs), cardamom, rosewater, and saffron for a sweet-and-savory island classic!"
      }
    ]
  },

  SAUDI_ARABIA: {
    id: 'SAUDI_ARABIA',
    name: 'Crimson Sands',
    subtitle: 'N: Canyon • E: Peninsula • S: Isle • EMPTY QUARTER & ALULA',
    region: 'WEST_ASIA',
    theme: { groundA: '#b45309', groundB: '#92400e', path: '#fde68a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#78350f', rockLight: '#fbbf24', rockDark: '#451a03' },
    encounters: ['trapinch', 'sandile', 'hippopotas', 'silicobra', 'rellor', 'cacnea', 'bramblin'],
    waterEncounters: ['barboach', 'wooper', 'shellos'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..¶¶..GGGG..PP..GGGG..¶¶..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..~~.......P..P.......~~..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....¶..¶....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..~~....~~..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPPPPPPPPPPPPPE",
      "R...........PPPPPPPPPPPPPPPE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....¶..¶....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..¶~.......P..P.......~¶..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..~~..GGGG..PP..GGGG..~~..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'JORDAN', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'QATAR',  spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'YEMEN',  spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'sa_geologist_rub', name: 'GEOLOGIST FAISAL (EMPTY QUARTER)', topic: 'GEOLOGIST • STAR DUNES & ARTESIAN OASES', x: 10, y: 8,
        skinColor: '#ca8a5b', hatColor: '#15803d', shirtColor: '#f8fafc',
        fact: "GEOLOGIST FAISAL: Saudi Arabia's Rub' al Khali is the world's largest continuous sand sea! Shifting winds sculpt star dunes over 250 meters high, while Al-Ahsa Oasis taps ancient artesian aquifers!"
      },
      {
        id: 'sa_astronomer_alula', name: 'ASTRONOMER LAYLA (ALULA)', topic: 'ASTRONOMER • DESERT DARK SKIES', x: 13, y: 11,
        skinColor: '#e59866', hatColor: '#1e3a8a', shirtColor: '#e0f2fe',
        fact: "ASTRONOMER LAYLA: In AlUla's sandstone desert, dry air and vast horizons made medieval Arabian astronomers pioneers of astrolabes, star catalogs, and algebra!"
      },
      {
        id: 'chef_country_sa', name: 'CHEF SULTAN (SAUDI ARABIA)', topic: 'COUNTRY CHEF • KABSA & JAREESH', x: 16, y: 8,
        skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#dcfce7', healsParty: true,
        fact: "CHEF SULTAN: Saudi Arabia's signature dish is Kabsa! Long-grain rice and tender spiced chicken or lamb are cooked in one pot with black lime (Loomi), cardamom, cloves, cinnamon, bay leaves, tomatoes, and toasted raisins and almonds!"
      }
    ]
  },

  QATAR: {
    id: 'QATAR',
    name: 'Pearl Peninsula',
    subtitle: 'N: Towers • W: Sands • E: Spire • DESERT ROSE ARCHITECTURE',
    region: 'WEST_ASIA',
    theme: { groundA: '#881337', groundB: '#9f1239', path: '#fef3c7', grass: '#0f766e', grassTip: '#5eead4', tree: '#4c0519', treeTop: '#fb7185', rock: '#78350f', rockLight: '#fde68a', rockDark: '#451a03' },
    encounters: ['flittle', 'dwebble', 'bronzor', 'elgyem', 'sandshrew', 'orthworm'],
    waterEncounters: ['wingull', 'wimpod', 'binacle', 'veluza'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "W..££..GGGG..PP..GGGG..££..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..££.......P..P.......££..W",
      "W......PPPPPP..PPPPPP......W",
      "W..GGGGP....£..£....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......P..££....££..P......W",
      "W......PPPPPPPPPPPPPP......W",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....£..£....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPPPPPPPPPP......W",
      "W..££.......P..P.......££..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..££..GGGG......GGGG..££..W",
      "W..........................W",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'KUWAIT',       spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'SAUDI_ARABIA', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'UAE',          spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'qa_architect_doha', name: 'ARCHITECT NOURA (DOHA)', topic: 'ARCHITECT • DESERT ROSE & WIND-CATCHERS', x: 10, y: 8,
        skinColor: '#e59866', hatColor: '#881337', shirtColor: '#fef3c7',
        fact: "ARCHITECT NOURA: Traditional Qatari Barjeel wind-catchers channel breezes downward to cool courtyards passively, while Doha's National Museum mirrors interlocking Desert Rose gypsum crystals!"
      },
      {
        id: 'qa_marine_biologist', name: 'BIOLOGIST HAMAD (AL SHAHEEN)', topic: 'MARINE BIOLOGIST • WHALE SHARK AGGREGATION', x: 13, y: 11,
        skinColor: '#ca8a5b', hatColor: '#0284c7', shirtColor: '#bae6fd',
        fact: "BIOLOGIST HAMAD: Every summer off Qatar's northern coast, hundreds of gentle Whale Sharks—Earth's largest fish—gather to filter-feed on nutrient-rich tuna spawn!"
      },
      {
        id: 'chef_country_qa', name: 'CHEF KHALID (QATAR)', topic: 'COUNTRY CHEF • MAJBOOS & BALALEET', x: 16, y: 8,
        skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#fce7f3', healsParty: true,
        fact: "CHEF KHALID: Qatar's classic dishes are Machboos and Balaleet! Balaleet tosses vermicelli noodles in saffron, cardamom, and rosewater and tops them with a savory spiced omelette for a beloved Gulf breakfast!"
      }
    ]
  },

  UAE: {
    id: 'UAE',
    name: 'Mirage Spire',
    subtitle: 'N(SWIM): Atoll • W: Peninsula • S: Cove • 2x2 PORTAL: Hub',
    region: 'WEST_ASIA',
    theme: { groundA: '#0f172a', groundB: '#1e293b', path: '#facc15', grass: '#0d9488', grassTip: '#2dd4bf', tree: '#0f172a', treeTop: '#38bdf8', rock: '#334155', rockLight: '#e0f2fe', rockDark: '#020617' },
    encounters: ['charcadet', 'larvesta', 'gimmighoul', 'litleo', 'varoom', 'flittle'],
    waterEncounters: ['finizen', 'chewtle', 'wingull', 'cramorant'],
    rows: [
      "HHHHHHHHHHHHHEEHHHHHHHHHHHHH",
      "H..§§..PPPPPPPPPP....§§....H",
      "H.GGGGGG.P..HHHH..P.GGGGGG.H",
      "H.GGGGGG.P..HDDH..P.GGGGGG.H",
      "H........P........P........H",
      "H..§§§§..PPPPPPPPPP..§§§§..H",
      "H........P........P........H",
      "H.GGGGGG.P.PPPPPP.P.GGGGGG.H",
      "H........P.P....P.P........H",
      "EPPPPPPPPP.P....P.P........H",
      "EPPPPPPPPP.P....P.P........H",
      "H........P.PPPPPP.P........H",
      "HWWWWWWWWP........PWWWWWWWWH",
      "HWWWWWWWWBBBBBBBBBBWWWWWWWWH",
      "HWWWWWWWWPPPPPPPPPPWWWWWWWWH",
      "H..§§§§......PP......§§§§..H",
      "H.GGGGGGG.PPPPPPPP.GGGGGGG.H",
      "H.GGGGGGG.P..FF..P.GGGGGGG.H",
      "H.........P..PP..P.........H",
      "HHHHHHHHHHHHHEEHHHHHHHHHHHHH"
    ],
    exits: {
      north: { targetMap: 'BAHRAIN', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'QATAR',   spawnX: 26, spawnY: 9 },
      south: { targetMap: 'OMAN',    spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'ae_nurse_joy', name: 'NURSE JOY (UAE)', topic: 'NURSE • PARTY HEAL', x: 14, y: 4,
        skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true,
        fact: "NURSE JOY: Welcome to Mirage Spire, the West Asia Portal Hub! Your party is fully healed! Step onto the 2x2 Portal in the center to warp across all unlocked world regions!"
      },
      {
        id: 'ae_architect_dubai', name: 'ARCHITECT ZAYED (DUBAI)', topic: 'STRUCTURAL ENG. • BUTTRESSED CORE TOWERS', x: 10, y: 5,
        skinColor: '#e59866', hatColor: '#facc15', shirtColor: '#f8fafc',
        fact: "ARCHITECT ZAYED: Dubai's supertall spires use a Y-shaped buttressed core and spiral setbacks to break up wind vortices over 800 meters above the desert floor!"
      },
      {
        id: 'ae_falconer_rashid', name: 'FALCONER RASHID (ABU DHABI)', topic: 'ORNITHOLOGIST • PEREGRINE AERODYNAMICS', x: 11, y: 11,
        skinColor: '#ca8a5b', hatColor: '#78350f', shirtColor: '#fef3c7',
        fact: "FALCONER RASHID: Falconry has been part of Emirati desert heritage for centuries! A diving Peregrine Falcon folds its wings into a teardrop profile to exceed 320 km/h!"
      },
      {
        id: 'chef_country_ae', name: 'CHEF AMNA (UAE)', topic: 'COUNTRY CHEF • MACHBOOS & LUQAIMAT', x: 17, y: 5,
        skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
        fact: "CHEF AMNA: Welcome to the Emirates! Our treasured dishes are Emirati Machboos spiced with Bezarr and dried lime, followed by crispy golden Luqaimat dumplings drizzled with warm date syrup and toasted sesame seeds!"
      }
    ]
  },

  YEMEN: {
    id: 'YEMEN',
    name: 'Cinnabar Isle',
    subtitle: 'N: Sands • E: Cove • SOCOTRA DRAGON BLOOD TREES',
    region: 'WEST_ASIA',
    theme: { groundA: '#7c2d12', groundB: '#9a3412', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#7f1d1d', treeTop: '#dc2626', rock: '#57534e', rockLight: '#d6d3d1', rockDark: '#1c1917' },
    encounters: ['tropius', 'capsakid', 'sizzlipede', 'torkoal', 'salandit', 'skarmory'],
    waterEncounters: ['qwilfish', 'horsea', 'pyukumuku', 'bruxish'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..««..GGGG..PP..GGGG..««..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..««.......P..P.......««..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....«..«....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..««....««..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPPPPPPPPPPPPPE",
      "R...........PPPPPPPPPPPPPPPE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....«..«....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..««.......P..P.......««..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..««..GGGG......GGGG..««..R",
      "RWWWWWWWWWWWWWWWWWWWWWWWWWWR",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'SAUDI_ARABIA', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'OMAN',         spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'ye_botanist_socotra', name: 'BOTANIST ARWA (SOCOTRA)', topic: 'ENDEMIC BOTANIST • DRAGON BLOOD CANOPY', x: 10, y: 8,
        skinColor: '#a16236', hatColor: '#991b1b', shirtColor: '#bbf7d0',
        fact: "BOTANIST ARWA: Over one-third of all plant species on Yemen's Socotra Island exist nowhere else on Earth! The Dragon's Blood Tree's upturned umbrella branches funnel sea mist straight to its roots!"
      },
      {
        id: 'ye_roaster_mocha', name: 'ROASTER YAHYA (MOCHA)', topic: 'AGRONOMIST • HIGHLAND ARABICA COFFEE', x: 13, y: 11,
        skinColor: '#ca8a5b', hatColor: '#78350f', shirtColor: '#fde68a',
        fact: "ROASTER YAHYA: The word 'Mocha' comes from Yemen's historic Red Sea port of Al-Mokha! Highland stone terraces grew some of the world's earliest cultivated Coffea arabica!"
      },
      {
        id: 'chef_country_ye', name: 'CHEF BILQIS (YEMEN)', topic: 'COUNTRY CHEF • MANDI & SALTAH', x: 16, y: 8,
        skinColor: '#a16236', hatColor: '#ffffff', shirtColor: '#ffedd5', healsParty: true,
        fact: "CHEF BILQIS: Yemen's famous feast is Mandi and bubbling Saltah! Mandi slow-smokes spiced lamb or chicken suspended inside a deep underground clay Tandoor pit over glowing embers while saffron rice catches every drop beneath!"
      }
    ]
  },

  OMAN: {
    id: 'OMAN',
    name: 'Frankincense Cove',
    subtitle: 'N: Spire • W: Isle • AFLAJ SPRINGS & HAJAR OPHIOLITE',
    region: 'WEST_ASIA',
    theme: { groundA: '#0f766e', groundB: '#115e59', path: '#fde68a', grass: '#15803d', grassTip: '#86efac', tree: '#78350f', treeTop: '#f59e0b', rock: '#57534e', rockLight: '#e7e5e4', rockDark: '#292524' },
    encounters: ['torkoal', 'numel', 'nosepass', 'aron', 'maractus', 'mudbray'],
    waterEncounters: ['mantine', 'wailmer', 'skrelp', 'relicanth'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "W..»»..GGGG..PP..GGGG..»»..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..»».......P..P.......»»..W",
      "W......PPPPPP..PPPPPP......W",
      "W..GGGGP....»..»....PGGGG..W",
      "W..GGGGP...W9999W...PGGGG..W",
      "W......P...WWWWWW...P......W",
      "W......PPPPPPPPPPPPPP......W",
      "EPPPPPPPPPPPPPPPP..........W",
      "EPPPPPPPPPPPPPPPP..........W",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....»..»....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPPPPPPPPPP......W",
      "W..»».......P..P.......»»..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..»»..GGGG......GGGG..»»..W",
      "W..........................W",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'UAE',   spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'YEMEN', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'om_hydrologist_aflaj', name: 'HYDROLOGIST SAID (NIZWA)', topic: 'HYDROLOGIST • GRAVITY AFLAJ IRRIGATION', x: 10, y: 8,
        skinColor: '#ca8a5b', hatColor: '#d97706', shirtColor: '#f8fafc',
        fact: "HYDROLOGIST SAID: Oman's UNESCO-listed Aflaj irrigation channels use gentle gravity gradients to carry mountain spring water kilometers underground to oasis date groves without a single mechanical pump!"
      },
      {
        id: 'om_geologist_ophiolite', name: 'GEOLOGIST MAHA (HAJAR MOUNTAINS)', topic: 'GEOLOGIST • SEMAIL OPHIOLITE MANTLE ROCK', x: 13, y: 11,
        skinColor: '#e59866', hatColor: '#0f766e', shirtColor: '#ccfbf1',
        fact: "GEOLOGIST MAHA: Oman's Hajar Mountains expose the Semail Ophiolite—a giant slice of ancient oceanic crust and Earth's upper mantle thrust onto dry land by tectonic plate collision!"
      },
      {
        id: 'chef_country_om', name: 'CHEF KHALFAN (OMAN)', topic: 'COUNTRY CHEF • SHUWA & OMANI HALWA', x: 16, y: 8,
        skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#fef3c7', healsParty: true,
        fact: "CHEF KHALFAN: Oman's celebratory masterpiece is Shuwa! Marinated goat or lamb wrapped in banana and palm leaves is slow-roasted for up to 48 hours inside a sealed underground sand oven, followed by saffron-cardamom Omani Halwa and Kahwa coffee!"
      }
    ]
  }
});

/********************************************************************
 * WEST ASIA REGIONAL TRIVIA QUESTION BANK
 ********************************************************************/
const WEST_ASIA_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'Which ancient rose-red city in Jordan is famous for temples carved directly into sandstone cliffs?', options: ['Petra', 'Babylon', 'Palmyra', 'Persepolis'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which city in the United Arab Emirates is home to the Burj Khalifa, the world\'s tallest skyscraper?', options: ['Dubai', 'Muscat', 'Doha', 'Amman'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'What is the capital city of Oman?', options: ['Muscat', 'Manama', 'Riyadh', 'Sanaa'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Arabic, what does "Marhaba" (مرحبا) mean in English?', options: ['Hello / Welcome', 'Goodbye', 'Thank you', 'Goodnight'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Arabic, what does "Shukran" (شكراً) mean in English?', options: ['Thank you', 'Please', 'Sorry', 'Water'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'What does the name "Bahrain" (البحرين) translate to in English?', options: ['Two Seas', 'Golden Dunes', 'High Mountains', 'Green Oasis'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'If a desert express train from Dubai to Abu Dhabi covers 140 km in 1.4 hours, what is its average speed?', options: ['100 km/h', '80 km/h', '120 km/h', '70 km/h'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'A rectangular oasis date grove measures 45 m by 20 m. What is its area?', options: ['900 m²', '130 m²', '650 m²', '450 m²'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which iconic umbrella-shaped tree is endemic to Yemen\'s Socotra Island?', options: ['Dragon\'s Blood Tree', 'Baobab Tree', 'Sugar Maple', 'Giant Sequoia'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Which aromatic tree resin harvested in Oman\'s Dhofar region was traded for millennia along ancient spice routes?', options: ['Frankincense', 'Maple sap', 'Ambergris', 'Cinnamon bark'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Why do swimmers float so easily in Jordan\'s Dead Sea?', options: ['Extremely high salt concentration increases water density', 'Strong upward ocean geysers', 'Frozen ice layer underneath', 'Zero gravity near the shore'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Which process removes dissolved salts from Gulf seawater to produce drinking water in Kuwait and the UAE?', options: ['Desalination (reverse osmosis / distillation)', 'Photosynthesis', 'Sublimation', 'Fermentation'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'Which crystalline gypsum mineral rosette forms in Qatari desert sands and inspired the National Museum of Qatar?', options: ['Desert Rose', 'Obsidian', 'Pumice', 'Slate'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What rare geological formation exposed in Oman\'s Hajar Mountains consists of ancient oceanic crust pushed onto land?', options: ['Ophiolite (Semail Ophiolite)', 'Coral Atoll', 'Limestone Sinkhole', 'Glacial Moraine'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'What is the vast sand desert spanning southern Saudi Arabia, Oman, UAE, and Yemen called?', options: ['Rub\' al Khali (Empty Quarter)', 'Gobi Desert', 'Atacama Desert', 'Mojave Desert'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'Which valley in Jordan is famous for red sandstone mesas and Martian-like landscapes?', options: ['Wadi Rum', 'Death Valley', 'Rift Valley', 'Loire Valley'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'Which ancient civilization centered on Bahrain served as a major Bronze Age trade hub between Mesopotamia and the Indus Valley?', options: ['Dilmun Civilization', 'Inca Empire', 'Viking League', 'Ming Dynasty'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'Which historic Yemeni port city gave its name to the famous "Mocha" coffee trade?', options: ['Al-Mokha (Mocha)', 'Muscat', 'Jeddah', 'Kuwait City'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which body of water borders Kuwait, Bahrain, Qatar, Saudi Arabia, and the UAE?', options: ['Persian Gulf (Arabian Gulf)', 'Baltic Sea', 'Caribbean Sea', 'Hudson Bay'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'Which narrow strategic waterway connects the Persian Gulf to the Gulf of Oman?', options: ['Strait of Hormuz', 'Strait of Gibraltar', 'Bering Strait', 'Strait of Magellan'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'Which regional organization unites Bahrain, Kuwait, Oman, Qatar, Saudi Arabia, and the UAE?', options: ['Gulf Cooperation Council (GCC)', 'Mercosur', 'ASEAN', 'European Union'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'What is the capital city of Saudi Arabia?', options: ['Riyadh', 'Jeddah', 'Dammam', 'Mecca'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'Before oil discovery in the 20th century, what marine treasure drove the economies of Bahrain, Qatar, Kuwait, and the UAE?', options: ['Natural pearl diving', 'Whale oil lamps', 'Kelp farming', 'Ice harvesting'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'Why are many Gulf nations investing heavily in solar energy, tourism, and tech hubs?', options: ['Economic diversification beyond petroleum', 'Eliminating all international trade', 'Replacing sunlight with coal', 'Closing all seaports'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which traditional desert heritage sport in the UAE and Qatar involves training fast birds of prey?', options: ['Falconry', 'Curling', 'Rowing', 'Bobsledding'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'Why do desert endurance athletes schedule outdoor training near dawn or dusk?', options: ['Lower ambient temperatures reduce heat exhaustion risk', 'Air has no oxygen at noon', 'Gravity is weaker at sunrise', 'Sweat freezes instantly at dusk'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'Which intricate geometric and floral decorative art style is celebrated across Arabian Peninsula architecture?', options: ['Arabesque & geometric tilework', 'Impressionist oil landscapes only', 'Totem wood carving', 'Neon graffiti only'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'Why are traditional Yemeni mud-brick tower houses in Shibam often whitewashed with lime plaster on top?', options: ['Protects upper walls from rain erosion and reflects heat', 'Attracts heavy snowfall', 'Turns mud into glass', 'Prevents sunlight from reaching windows'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'Which pear-shaped stringed lute is a foundational instrument of traditional Arabic music across West Asia?', options: ['Oud', 'Bagpipes', 'Banjo', 'Didgeridoo'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'What is the traditional Arabian system of melodic modes used in classical and folk songs called?', options: ['Maqam', 'Polka', 'Sonata form', 'Bluegrass scale'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'Which traditional sword-and-poetry group dance is performed at celebrations across Saudi Arabia, Qatar, and the UAE?', options: ['Ardah', 'Waltz', 'Haka', 'Tango'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What traditional wooden sailing vessel with a triangular lateen sail sailed the Gulf and Indian Ocean for centuries?', options: ['Dhow', 'Longship', 'Gondola', 'Canoe'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'In programming, which structure checks a condition and branches to different code paths?', options: ['If / Else statement', 'Power cable', 'Color palette', 'Font file'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'Why do smart desert solar farms use automated tracking algorithms?', options: ['Rotate panels to follow the sun and maximize power output', 'Turn panels away from daylight', 'Freeze the batteries', 'Delete telemetry logs'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'How do traditional Arabian wind-catchers (Barjeel) cool buildings without electricity?', options: ['Capture high breezes and funnel cooler air down indoors', 'Burn coal on the roof', 'Pump seawater through walls', 'Seal all air vents shut'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'How do Oman\'s ancient Aflaj channels move mountain spring water across arid valleys?', options: ['Carefully engineered gravity-fed slopes', 'Diesel pumps', 'Steam locomotives', 'Magnetic rails'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'In traditional Arabian hospitality (Majlis), what warm spiced drink is commonly offered first to welcome guests?', options: ['Cardamom-spiced Arabic coffee (Kahwa) with dates', 'Iced soda only', 'Plain cold seawater', 'Vinegar broth'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What practical habit helps travelers stay safe and respectful across diverse desert and coastal countries?', options: ['Stay hydrated, learn local customs, and plan for heat', 'Skip drinking water until night', 'Ignore weather advisories', 'Never ask locals for guidance'], answer: 0 }
];

/********************************************************************
 * WORLD MAP MODAL INTEGRATION + 120 DEX UNLOCK NOTIFICATION
 * (Ensures West Asia appears in the World Map / Fly picker seamlessly)
 ********************************************************************/
(function installWestAsiaMapIntegration() {
  const WEST_ASIA_GRID_LAYOUT = [
    { key: 'JORDAN',       col: 1, row: 1, tag: 'JORDAN' },
    { key: 'KUWAIT',       col: 2, row: 1, tag: 'KUWAIT' },
    { key: 'BAHRAIN',      col: 3, row: 1, tag: 'BAHRAIN' },
    { key: 'SAUDI_ARABIA', col: 1, row: 2, tag: 'SAUDI ARABIA' },
    { key: 'QATAR',        col: 2, row: 2, tag: 'QATAR' },
    { key: 'UAE',          col: 3, row: 2, tag: 'UAE • HUB' },
    { key: 'YEMEN',        col: 1, row: 3, tag: 'YEMEN' },
    { key: 'OMAN',         col: 3, row: 3, tag: 'OMAN' }
  ];

  window.openWestAsiaFlyModal = function() {
    let modal = document.getElementById('westAsiaMapModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'westAsiaMapModal';
      modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-[60] hidden items-center justify-center p-3';
      modal.innerHTML = `
        <div class="w-full max-w-2xl retro-box p-4 sm:p-5 flex flex-col gap-3 border-4 border-amber-500">
          <div class="flex items-center justify-between border-b-2 border-slate-300 pb-2">
            <div>
              <h2 class="text-xs sm:text-sm font-bold text-amber-900">WEST ASIA REGION MAP (ARABIAN PENINSULA)</h2>
              <p class="text-[8px] text-slate-600 mt-0.5">Click any area to Fly there directly • Hub: Mirage Spire (UAE)</p>
            </div>
            <button id="closeWestAsiaMapModalBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
          </div>
          <div id="westAsiaGridCards" class="grid grid-cols-3 gap-2.5"></div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById('closeWestAsiaMapModalBtn')?.addEventListener('click', () => {
        if (typeof sfx !== 'undefined') sfx.blip();
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      });
    }

    const grid = document.getElementById('westAsiaGridCards');
    if (grid) {
      grid.innerHTML = '';
      for (let r = 1; r <= 3; r++) {
        for (let c = 1; c <= 3; c++) {
          const slot = WEST_ASIA_GRID_LAYOUT.find(s => s.col === c && s.row === r);
          if (!slot) {
            const spacer = document.createElement('div');
            spacer.className = 'rounded border-2 border-dashed border-amber-300/60 bg-amber-100/30 flex items-center justify-center text-[7px] text-amber-800/70 font-bold p-2 text-center';
            spacer.textContent = 'ARABIAN DESERT';
            grid.appendChild(spacer);
            continue;
          }
          const mapObj = (typeof WORLD_MAPS !== 'undefined') ? WORLD_MAPS[slot.key] : null;
          if (!mapObj) continue;
          const isHere = (typeof state !== 'undefined' && state.currentMapId === slot.key);
          const comp = (typeof getAreaCompletionStatus === 'function') ? getAreaCompletionStatus(mapObj) : { html: '', caught: 0, total: 0 };

          const card = document.createElement('button');
          card.type = 'button';
          card.className = `pixel-btn ${isHere ? 'bg-amber-300 text-slate-950 border-amber-600' : 'bg-slate-800 hover:bg-slate-700 text-white'} p-2.5 flex flex-col items-start justify-between gap-1 text-left`;
          card.innerHTML = `
            <div class="w-full flex items-center justify-between gap-1">
              <span class="text-[8px] font-bold truncate">${mapObj.name}${comp.html}</span>
              ${isHere ? '<span class="text-[7px] bg-slate-950 text-amber-300 px-1 rounded">HERE</span>' : ''}
            </div>
            <div class="text-[7px] ${isHere ? 'text-amber-950' : 'text-amber-300'} font-bold">${slot.tag}</div>
            <div class="text-[7px] ${isHere ? 'text-slate-800' : 'text-slate-300'}">${comp.total > 0 ? `DEX ${comp.caught}/${comp.total}` : 'FLY READY'}</div>
          `;
          card.addEventListener('click', () => {
            if (typeof sfx !== 'undefined') sfx.blip();
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            const worldModal = document.getElementById('worldMapModal');
            if (worldModal) {
              worldModal.classList.add('hidden');
              worldModal.classList.remove('flex');
            }
            if (isHere) return;
            const doFly = () => {
              if (typeof clearAreaLegendaryStateOnTransit === 'function') clearAreaLegendaryStateOnTransit();
              state.currentMapId = slot.key;
              if (typeof rollLegendaryRespawnsForMap === 'function') rollLegendaryRespawnsForMap(slot.key);
              if (slot.key === 'UAE' && typeof placePlayerAndPartnerBelowPortal === 'function') {
                placePlayerAndPartnerBelowPortal();
              } else if (typeof teleportPlayerToGrid === 'function') {
                teleportPlayerToGrid(13, 10);
              }
              if (typeof spawnFloorItemsForCurrentMap === 'function') spawnFloorItemsForCurrentMap();
              if (typeof sfx !== 'undefined') sfx.startBGM(state.currentMapId);
              if (typeof updateOverworldHUD === 'function') updateOverworldHUD();
              if (typeof saveGameProgress === 'function') saveGameProgress();
              if (typeof setOverworldDialogue === 'function') {
                setOverworldDialogue(`Flew to ${mapObj.name} (${slot.tag})!`, 'FLY FAST-TRAVEL', 'WEST ASIA');
              }
            };
            if (typeof runShutterTransition === 'function') {
              runShutterTransition(`FLYING TO ${mapObj.name.toUpperCase()}...`, doFly);
            } else {
              doFly();
            }
          });
          grid.appendChild(card);
        }
      }
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  function injectWestAsiaButtonIntoWorldMap() {
    const worldModal = document.getElementById('worldMapModal');
    if (!worldModal || worldModal.classList.contains('hidden')) return;
    if (document.getElementById('westAsiaWorldMapTabBtn')) {
      const btn = document.getElementById('westAsiaWorldMapTabBtn');
      const unlocked = (typeof isRegionUnlocked === 'function') ? isRegionUnlocked('WEST_ASIA') : false;
      btn.disabled = !unlocked;
      btn.textContent = unlocked ? 'WEST ASIA (8)' : 'WEST ASIA (120 DEX)';
      btn.className = `pixel-btn text-[8px] px-2.5 py-1.5 font-bold ${unlocked ? 'bg-amber-600 hover:bg-amber-500 text-white' : 'bg-slate-600 text-slate-300 opacity-70 cursor-not-allowed'}`;
      return;
    }

    // Find the tab row inside worldMapModal (looks for Antarctica or East Asia tab button)
    const buttons = Array.from(worldModal.querySelectorAll('button'));
    const anchorBtn = buttons.find(b => /ANTARCTICA|SOUTH AMERICA|OCEANIA|EAST ASIA/i.test(b.textContent || ''));
    if (!anchorBtn || !anchorBtn.parentElement) return;

    const btn = document.createElement('button');
    btn.id = 'westAsiaWorldMapTabBtn';
    btn.type = 'button';
    const unlocked = (typeof isRegionUnlocked === 'function') ? isRegionUnlocked('WEST_ASIA') : false;
    btn.disabled = !unlocked;
    btn.textContent = unlocked ? 'WEST ASIA (8)' : 'WEST ASIA (120 DEX)';
    btn.className = `pixel-btn text-[8px] px-2.5 py-1.5 font-bold ${unlocked ? 'bg-amber-600 hover:bg-amber-500 text-white' : 'bg-slate-600 text-slate-300 opacity-70 cursor-not-allowed'}`;
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      if (typeof sfx !== 'undefined') sfx.blip();
      window.openWestAsiaFlyModal();
    });
    anchorBtn.parentElement.appendChild(btn);
  }

  window.addEventListener('load', () => {
    const mapBtn = document.getElementById('overworldMapBtn');
    if (mapBtn && !mapBtn._westAsiaBound) {
      mapBtn._westAsiaBound = true;
      mapBtn.addEventListener('click', () => setTimeout(injectWestAsiaButtonIntoWorldMap, 30));
    }

    // Wrap checkMilestoneUnlocks to announce the 120-Dex West Asia region unlock
    if (typeof window.checkMilestoneUnlocks === 'function' && !window.checkMilestoneUnlocks._westAsiaWrapped) {
      const origCheck = window.checkMilestoneUnlocks;
      window.checkMilestoneUnlocks = function(...args) {
        const res = origCheck.apply(this, args);
        if (typeof state !== 'undefined' && Array.isArray(state.dex) && state.dex.length >= 120) {
          const storageKey = 'qm_west_asia_unlocked_announced';
          if (!state.westAsiaUnlockAnnounced && !localStorage.getItem(storageKey)) {
            state.westAsiaUnlockAnnounced = true;
            try { localStorage.setItem(storageKey, '1'); } catch (e) {}
            if (typeof setOverworldDialogue === 'function') {
              setOverworldDialogue(
                'NEW REGION UNLOCKED! West Asia (Jordan, UAE, Qatar, Kuwait, Bahrain, Saudi Arabia, Yemen & Oman) is now open via the 2x2 Dimensional Portal and World Map!',
                'WEST ASIA UNLOCKED!',
                '120 DEX MILESTONE'
              );
            }
          }
        }
        return res;
      };
      window.checkMilestoneUnlocks._westAsiaWrapped = true;
    }
  });
})();