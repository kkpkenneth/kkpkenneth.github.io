/********************************************************************
 * europe2.js (v=4 — unified native map-ui.js integration)
 * Module 4B/10: North Europe Region (Nordic & Baltic — 8 Areas)
 * - Iceland, Denmark (Hub), Norway, Sweden,
 *   Finland (4x4 Christmas Tree Monument), Estonia, Latvia & Lithuania
 * - 8 New 16x16 Outline-Free Regional Obstacles
 * - Regional NPCs, Country Chefs, North Europe Trivia Bank &
 *   Automatic Region Tier / World Map Tab Registration
 ********************************************************************/

const NORTH_EUROPE_MAP_IDS = new Set([
  'ICELAND',
  'DENMARK',
  'NORWAY',
  'SWEDEN',
  'FINLAND',
  'ESTONIA',
  'LATVIA',
  'LITHUANIA'
]);

// Register NORTH_EUROPE into REGION_PORTAL_TIERS (130 Dex unlock tier)
(function registerNorthEuropeRegionTier() {
  if (typeof REGION_PORTAL_TIERS !== 'undefined' && Array.isArray(REGION_PORTAL_TIERS)) {
    if (!REGION_PORTAL_TIERS.some(r => r && r.id === 'NORTH_EUROPE')) {
      REGION_PORTAL_TIERS.push({
        id: 'NORTH_EUROPE',
        name: 'North Europe',
        label: 'NORTH EUROPE',
        hub: 'DENMARK',
        requiredDex: 130
      });
    }
  }
  if (typeof DEEP_SEA_MAP_IDS !== 'undefined' && DEEP_SEA_MAP_IDS && typeof DEEP_SEA_MAP_IDS.add === 'function') {
    DEEP_SEA_MAP_IDS.add('ICELAND');
    DEEP_SEA_MAP_IDS.add('NORWAY');
  }
})();

/********************************************************************
 * 8 NEW NORTH EUROPE 16x16 PIXEL-ART OBSTACLES (OUTLINE-FREE)
 ********************************************************************/
if (typeof registerObstacles === 'function') {
  registerObstacles({
    // Iceland: Hexagonal Basalt Geothermal Geyser
    'ø': {
      id: 'ø', name: 'BASALT GEYSER', walkable: false,
      palette: { p: '#475569', d: '#1e293b', l: '#94a3b8', b: '#0f172a', s: '#7dd3fc', t: '#f8fafc' },
      grid: [
        "......tttt......",
        ".....ttsstt.....",
        "......stts......",
        ".....ssstss.....",
        "......stts......",
        ".....llssll.....",
        "....llsttsll....",
        "...lppsttsppd...",
        "..llppsttsppdd..",
        "..lppddssddppd..",
        ".llppddppddppdd.",
        ".lppddppppddppd.",
        ".ddpppddddpppdd.",
        ".bbddddppppddbb.",
        "..bbbbbbbbbbbb..",
        "................"
      ]
    },
    // Denmark: Viking Longship Prow & Striped Sail
    'æ': {
      id: 'æ', name: 'VIKING LONGSHIP', walkable: false,
      palette: { p: '#92400e', d: '#451a03', l: '#d97706', b: '#dc2626', s: '#f8fafc', t: '#facc15' },
      grid: [
        ".......pp.......",
        ".....bbssbb.....",
        "....bbssssbb....",
        "....bbssssbb....",
        "....bbssssbb....",
        "....bbssssbb....",
        ".....bbssbb.....",
        "..tt...pp...ll..",
        ".tll...pp...lp..",
        "..llpppppppplp..",
        "..lppppppppppd..",
        "...ddpttttpdd...",
        "...dddddddddd...",
        "....dddddddd....",
        "................",
        "................"
      ]
    },
    // Norway: Tiered Timber Stave Church Spire
    'å': {
      id: 'å', name: 'STAVE TIMBER SPIRE', walkable: false,
      palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#1e293b', s: '#e2e8f0', t: '#facc15' },
      grid: [
        ".......tt.......",
        "......tttt......",
        ".......pp.......",
        ".....llppll.....",
        "....ddppppdd....",
        ".....bbppbb.....",
        "...llppppppll...",
        "..ddppppppppdd..",
        "....bbpttpbb....",
        "..llppppppppll..",
        ".ddppppppppppdd.",
        "...bbppbbppbb...",
        "...bbppbbppbb...",
        "..ssddddddddss..",
        ".ssssssssssssss.",
        "................"
      ]
    },
    // Sweden: Painted Red Dala Wooden Horse
    'ö': {
      id: 'ö', name: 'DALA WOODEN HORSE', walkable: false,
      palette: { p: '#dc2626', d: '#991b1b', l: '#f87171', b: '#1d4ed8', s: '#facc15', t: '#f8fafc' },
      grid: [
        "................",
        "....ll..........",
        "...lpp..........",
        "..lpppp.........",
        "..dpplp.........",
        "....lpp.........",
        "....lppppppl....",
        "...lppbsbtppl...",
        "...pppsbtsppp...",
        "...pppbtsbppp...",
        "...ddddppppdd...",
        "...dpp....ppd...",
        "...dpp....ppd...",
        "...ddd....ddd...",
        "..bbbbbbbbbbbb..",
        "................"
      ]
    },
    // Finland: Cozy Snowy Lapland Log Sauna
    'ä': {
      id: 'ä', name: 'LAPLAND SNOW SAUNA', walkable: false,
      palette: { p: '#b45309', d: '#78350f', l: '#f8fafc', b: '#bae6fd', s: '#facc15', t: '#cbd5e1' },
      grid: [
        "..........tt....",
        ".........ttt....",
        "......llllll....",
        "....llllllllll..",
        "..llllbbbbllll..",
        ".lllbbbbbbbblll.",
        "..dddddddddddd..",
        "..pppppppppppp..",
        "..pppssddssppp..",
        "..pppssddssppp..",
        "..dddddddddddd..",
        "..pppppddppppp..",
        "..pppppddppppp..",
        ".llppppddppppll.",
        ".bbbbbbbbbbbbbb.",
        "................"
      ]
    },
    // Estonia: Medieval Tallinn Red-Roof Watchtower
    'õ': {
      id: 'õ', name: 'TALLINN WATCHTOWER', walkable: false,
      palette: { p: '#cbd5e1', d: '#64748b', l: '#f8fafc', b: '#dc2626', s: '#991b1b', t: '#334155' },
      grid: [
        ".......bb.......",
        "......bbbb......",
        ".....bbbbss.....",
        "....bbbbbbss....",
        "...bbbbbbbbss...",
        "..ssssssssssss..",
        "...llppppppdd...",
        "...lppptttppd...",
        "...lppptttppd...",
        "...lppppppppd...",
        "...lppptttppd...",
        "...lppppppppd...",
        "..llppppppppdd..",
        "..ddppptttppdd..",
        "..dddddddddddd..",
        "................"
      ]
    },
    // Latvia: Golden Baltic Amber Fossil Pillar
    'ā': {
      id: 'ā', name: 'BALTIC AMBER PILLAR', walkable: false,
      palette: { p: '#f59e0b', d: '#b45309', l: '#fef08a', b: '#78350f', s: '#ea580c', t: '#ffffff' },
      grid: [
        "................",
        ".......ll.......",
        "......lttl......",
        ".....llppll.....",
        "....llppppdd....",
        "...llppttppdd...",
        "...lpppssddpd...",
        "...lpppsddppd...",
        "...lppppspppd...",
        "...ddppppppdd...",
        "....ddppppdd....",
        "....ddssssdd....",
        "...bbbbbbbbbb...",
        "..bbbbddddbbbb..",
        "................",
        "................"
      ]
    },
    // Lithuania: Carved Baltic Oak Sun-Arch
    'ž': {
      id: 'ž', name: 'BALTIC OAK SUN-ARCH', walkable: false,
      palette: { p: '#92400e', d: '#451a03', l: '#d97706', b: '#15803d', s: '#facc15', t: '#fef08a' },
      grid: [
        "......stts......",
        "....ssstttss....",
        "...sstttttss....",
        "....ssstttss....",
        "......lttl......",
        "....llppppll....",
        "...llppppppdd...",
        "......lppd......",
        "....llppppdd....",
        "......lppd......",
        "......lppd......",
        "......lppd......",
        ".....llppdd.....",
        "...bbdddddbbb...",
        "..bbbbbbbbbbbb..",
        "................"
      ]
    }
  });
}

if (typeof OBSTACLE_FACTS_MAP !== 'undefined' && OBSTACLE_FACTS_MAP) {
  OBSTACLE_FACTS_MAP['ø'] = "BASALT GEYSER: Iceland sits directly atop the Mid-Atlantic Ridge where diverging tectonic plates fuel geothermal geysers and hexagonal volcanic basalt columns!";
  OBSTACLE_FACTS_MAP['æ'] = "VIKING LONGSHIP: Danish and Nordic clinker-built oak longships had shallow drafts that let navigators cross open oceans and glide straight up shallow rivers!";
  OBSTACLE_FACTS_MAP['å'] = "STAVE TIMBER SPIRE: Norway's medieval Borgund Stave Church was framed entirely from pine posts (staves) coated in pine tar to resist 800+ years of snow and rain!";
  OBSTACLE_FACTS_MAP['ö'] = "DALA WOODEN HORSE: Hand-carved in Sweden's Dalarna province and painted with Kurbits floral motifs, the Dala horse became an iconic symbol of Scandinavian folk craft!";
  OBSTACLE_FACTS_MAP['ä'] = "LAPLAND SNOW SAUNA: Finland has over 3 million saunas—ladling water onto heated olivine stones releases a burst of steam (Löyly) that warms skin by condensation!";
  OBSTACLE_FACTS_MAP['õ'] = "TALLINN WATCHTOWER: Estonia's medieval Old Town of Tallinn preserves towering limestone defensive walls and red clay spires overlooking the Baltic Sea!";
  OBSTACLE_FACTS_MAP['ā'] = "BALTIC AMBER PILLAR: Latvia's beaches wash up 45-million-year-old Baltic Amber—fossilized conifer tree resin that often preserves ancient prehistoric insects!";
  OBSTACLE_FACTS_MAP['ž'] = "BALTIC OAK SUN-ARCH: Lithuanian Kryždirbystė woodcarving blends sun-ray solar symbols and oak carpentry—a UNESCO-recognized traditional craft!";
}

/********************************************************************
 * 8 NORTH EUROPE MAPS (28x20 GRID EACH)
 * Grid Layout:
 *   Row 0: ICELAND (0,0, SWIM) <->(SWIM) NORWAY (1,0)   <->       FINLAND (2,0) [4x4 Christmas Tree!]
 *             | (SWIM)                      |                        | (SWIM)
 *   Row 1: DENMARK [HUB] (0,1) <->       SWEDEN (1,1)   <->(SWIM) ESTONIA (2,1)
 *                                                                    |
 *   Row 2:                               LITHUANIA (1,2)<->       LATVIA (2,2)
 ********************************************************************/
registerWorldMaps({
  ICELAND: {
    id: 'ICELAND',
    name: 'Geyser Atoll',
    subtitle: 'SWIM EXITS: E-Fjords • S-Harbor • VOLCANIC ICE & AURORAS',
    region: 'NORTH_EUROPE',
    theme: { groundA: '#0f172a', groundB: '#1e293b', path: '#bae6fd', grass: '#0369a1', grassTip: '#38bdf8', tree: '#0f172a', treeTop: '#22d3ee', rock: '#334155', rockLight: '#cbd5e1', rockDark: '#020617' },
    encounters: ['cetoddle', 'snom', 'slugma', 'bergmite', 'eiscue', 'torkoal'],
    waterEncounters: ['spheal', 'seel', 'lapras', 'shellder'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..øø..GGGG....GGGG..øø..WW",
      "WW......GGGGPPPPGGGG..øø..WW",
      "WW..øø......P..P......II..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....ø..ø....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.....P....PPPP....P....WWE",
      "WW.....P....PPPP....P....WWE",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP............P..øø.WW",
      "WW.GGGGP....ø..ø....P..øø.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........P..P..........WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW.....GGGG..PP..GGGG.....WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      east:  { targetMap: 'NORWAY',  spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'DENMARK', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'is_volcanologist_katrin', name: 'VOLCANOLOGIST KATRÍN (REYKJAVÍK)', topic: 'VOLCANOLOGIST • MID-ATLANTIC RIDGE', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#dc2626', shirtColor: '#bae6fd',
        fact: "VOLCANOLOGIST KATRÍN: Iceland straddles the divergent boundary between the North American and Eurasian tectonic plates! Over 85% of Icelandic homes are heated by natural geothermal water!"
      },
      {
        id: 'is_glaciologist_bjorn', name: 'GLACIOLOGIST BJÖRN (VATNAJÖKULL)', topic: 'GLACIOLOGIST • SUBGLACIAL VOLCANOES', x: 13, y: 11,
        skinColor: '#fde68a', hatColor: '#0284c7', shirtColor: '#f8fafc',
        fact: "GLACIOLOGIST BJÖRN: Vatnajökull is Europe's largest glacier by volume! Beneath its blue ice sit active volcanic calderas whose meltwater carves shimmering glacial ice caves!"
      },
      {
        id: 'chef_country_is', name: 'CHEF SIGRÍÐUR (ICELAND)', topic: 'COUNTRY CHEF • PLOKKFISKUR & SKYR', x: 16, y: 8,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
        fact: "CHEF SIGRÍÐUR: Iceland's cozy national dishes are Plokkfiskur and creamy Skyr! Plokkfiskur folds flaky North Atlantic cod and boiled potatoes into a warm nutmeg-onion white sauce served with sweet geothermal-baked rye bread (Rúgbrauð)!"
      }
    ]
  },

  DENMARK: {
    id: 'DENMARK',
    name: 'Nordic Harbor',
    subtitle: 'N(SWIM): Atoll • E: Pines • 2x2 PORTAL: Hub',
    region: 'NORTH_EUROPE',
    theme: { groundA: '#065f46', groundB: '#047857', path: '#fde68a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['mareep', 'wooloo', 'wattrel', 'ducklett', 'smoliv', 'fidough'],
    waterEncounters: ['wingull', 'ducklett', 'spheal', 'shellder'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "W..ææ..PPPPPPPPPP....ææ....W",
      "W.GGGGGG.P..HHHH..P.GGGGGG.W",
      "W.GGGGGG.P..HDDH..P.GGGGGG.W",
      "W........P........P........W",
      "W..ææææ..PPPPPPPPPP..ææææ..W",
      "W........P........P........W",
      "W.GGGGGG.P.PPPPPP.P.GGGGGG.W",
      "W........P.P....P.P........W",
      "W........P.P....P.PPPPPPPPPE",
      "W........P.P....P.PPPPPPPPPE",
      "W........P.PPPPPP.P........W",
      "WWWWWWWWWP........PWWWWWWWWW",
      "WWWWWWWWWBBBBBBBBBBWWWWWWWWW",
      "WWWWWWWWWPPPPPPPPPPWWWWWWWWW",
      "W..ææææ......PP......ææææ..W",
      "W.GGGGGGG.PPPPPPPP.GGGGGGG.W",
      "W.GGGGGGG.P..FF..P.GGGGGGG.W",
      "W.........P......P.........W",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'ICELAND', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'SWEDEN',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'dk_nurse_joy', name: 'NURSE JOY (DENMARK)', topic: 'NURSE • PARTY HEAL', x: 14, y: 4,
        skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true,
        fact: "NURSE JOY: Velkommen to Nordic Harbor, the North Europe Portal Hub! Your party is fully healed! Head northeast to Finland to decorate the giant 4x4 Christmas Tree Monument!"
      },
      {
        id: 'dk_engineer_freja', name: 'ENGINEER FREJA (COPENHAGEN)', topic: 'WIND ENGINEER • OFFSHORE TURBINES', x: 10, y: 5,
        skinColor: '#fed7aa', hatColor: '#dc2626', shirtColor: '#f8fafc',
        fact: "ENGINEER FREJA: Denmark pioneered offshore wind energy! Wind turbines convert kinetic energy of North Sea breezes into clean alternating current—supplying over half of Denmark's electricity!"
      },
      {
        id: 'dk_designer_ole', name: 'DESIGNER OLE (BILLUND)', topic: 'INDUSTRIAL DESIGNER • INTERLOCKING BRICKS', x: 11, y: 11,
        skinColor: '#fde68a', hatColor: '#eab308', shirtColor: '#2563eb',
        fact: "DESIGNER OLE: In Billund, Denmark, precision ABS plastic molds accurate to 0.002 mm create interlocking toy bricks—just 6 standard 2x4 bricks can combine in over 915 million ways!"
      },
      {
        id: 'chef_country_dk', name: 'CHEF RENÉ (DENMARK)', topic: 'COUNTRY CHEF • SMØRREBRØD & ÆBLESKIVER', x: 17, y: 5,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fee2e2', healsParty: true,
        fact: "CHEF RENÉ: Denmark's beloved classics are Smørrebrød and warm Æbleskiver! Smørrebrød layers dense sourdough rye bread with butter, pickled herring, smoked salmon, crisp radishes, dill, and remoulade!"
      }
    ]
  },

  NORWAY: {
    id: 'NORWAY',
    name: 'Glacier Fjords',
    subtitle: 'W(SWIM): Atoll • E: Lapland • S: Pines • DEEP GLACIAL FJORDS',
    region: 'NORTH_EUROPE',
    theme: { groundA: '#1e3a8a', groundB: '#1d4ed8', path: '#e2e8f0', grass: '#0f766e', grassTip: '#5eead4', tree: '#0f172a', treeTop: '#38bdf8', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['perrserker', 'meowth', 'cubchoo', 'spheal', 'cetoddle', 'sneasel'],
    waterEncounters: ['spheal', 'lapras', 'wailmer', 'seel'],
    rows: [
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII",
      "I..åå..GGGG......GGGG..åå..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..åå.......P..P.......åå..I",
      "I......PPPPPP..PPPPPP......I",
      "I..GGGGP....W99W....PGGGG..I",
      "I..GGGGP...WWWWWW...PGGGG..I",
      "I......P...WWWWWW...P......I",
      "I......PPPPPPPPPPPPPP......I",
      "EWWWPPPPPPPPPPPPPPPPPPPPPPPE",
      "EWWWPPPPPPPPPPPPPPPPPPPPPPPE",
      "I......PPPPPPPPPPPPPP......I",
      "I..GGGGP....å..å....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......PPPPPPPPPPPPPP......I",
      "I..åå.......P..P.......åå..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..åå..GGGG..PP..GGGG..åå..I",
      "I............PP............I",
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII"
    ],
    exits: {
      west:  { targetMap: 'ICELAND', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'FINLAND', spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'SWEDEN',  spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'no_oceanographer_ingrid', name: 'OCEANOGRAPHER INGRID (BERGEN)', topic: 'GLACIAL GEOLOGIST • U-SHAPED FJORDS', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#1d4ed8', shirtColor: '#f8fafc',
        fact: "OCEANOGRAPHER INGRID: Norway's deep U-shaped fjords like Sognefjord were carved over ice ages by massive retreating glaciers, plunging over 1,300 meters below sea level!"
      },
      {
        id: 'no_explorer_roald', name: 'EXPLORER ROALD (TROMSØ)', topic: 'POLAR NAVIGATOR • MIDNIGHT SUN', x: 13, y: 11,
        skinColor: '#f5cba7', hatColor: '#dc2626', shirtColor: '#dbeafe',
        fact: "EXPLORER ROALD: Above the Arctic Circle in northern Norway, Earth's 23.5° axial tilt produces the Midnight Sun in summer and glowing Polar Night auroras in winter!"
      },
      {
        id: 'chef_country_no', name: 'CHEF HENRIK (NORWAY)', topic: 'COUNTRY CHEF • FÅRIKÅL & BRUNOST', x: 16, y: 8,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
        fact: "CHEF HENRIK: Norway's national dish is Fårikål alongside sweet caramelized Brunost (brown whey cheese)! Fårikål slow-simmers bone-in mutton and crisp green cabbage with whole black peppercorns and boiled potatoes!"
      }
    ]
  },

  SWEDEN: {
    id: 'SWEDEN',
    name: 'Amber Pines',
    subtitle: 'N: Fjords • W: Harbor • E(SWIM): Spires • AURORA & NOBEL HALL',
    region: 'NORTH_EUROPE',
    theme: { groundA: '#1d4ed8', groundB: '#1e40af', path: '#facc15', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['stantler', 'deerling', 'teddiursa', 'amaura', 'snover', 'skwovet'],
    waterEncounters: ['seel', 'barboach', 'buizel', 'piplup'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..öö..GGGG..PP..GGGG..öö..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..öö.......P..P.......öö..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....ö..ö....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..öö....öö..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "EPPPPPPPPPPPPPPPPPPPPPPPWWWE",
      "EPPPPPPPPPPPPPPPPPPPPPPPWWWE",
      "T......PPPPPPPPPPPPPP......T",
      "T..GGGGP....ö..ö....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..öö.......P..P.......öö..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..öö..GGGG......GGGG..öö..T",
      "T..........................T",
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'NORWAY',  spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'DENMARK', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'ESTONIA', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'se_chemist_alfred', name: 'CHEMIST ALFRED (STOCKHOLM)', topic: 'CHEMIST • NOBEL PRIZES & DISCOVERY', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#1d4ed8', shirtColor: '#fde047',
        fact: "CHEMIST ALFRED: Every December 10 in Stockholm, Sweden, the Nobel Prizes honor breakthroughs in Physics, Chemistry, Physiology or Medicine, Literature, and Economic Sciences!"
      },
      {
        id: 'se_physicist_astrid', name: 'PHYSICIST ASTRID (KIRUNA)', topic: 'SPACE PHYSICIST • AURORA BOREALIS', x: 13, y: 11,
        skinColor: '#fde68a', hatColor: '#0284c7', shirtColor: '#fef08a',
        fact: "PHYSICIST ASTRID: Up in Kiruna, green auroras shine when solar wind electrons excite atmospheric oxygen atoms ~100 km high, while crimson glows come from higher-altitude oxygen!"
      },
      {
        id: 'chef_country_se', name: 'CHEF KARIN (SWEDEN)', topic: 'COUNTRY CHEF • KÖTTBULLAR & KANELBULLAR', x: 16, y: 8,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef9c3', healsParty: true,
        fact: "CHEF KARIN: Sweden's cozy Fika & dinner icons are Köttbullar (Swedish meatballs with creamy gravy, mashed potatoes, and tart lingonberry jam) and cardamom-spiced Kanelbullar cinnamon buns!"
      }
    ]
  },

  FINLAND: {
    id: 'FINLAND',
    name: 'Lapland Grove',
    subtitle: 'W: Fjords • S(SWIM): Spires • CENTER: 4x4 CHRISTMAS TREE!',
    region: 'NORTH_EUROPE',
    theme: { groundA: '#e0f2fe', groundB: '#bae6fd', path: '#f8fafc', grass: '#0284c7', grassTip: '#7dd3fc', tree: '#14532d', treeTop: '#4ade80', rock: '#64748b', rockLight: '#ffffff', rockDark: '#334155' },
    encounters: ['delibird', 'snover', 'vanillite', 'snorunt', 'swinub', 'cryogonal', 'stantler'],
    waterEncounters: ['spheal', 'seel', 'piplup', 'feebas'],
    rows: [
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII",
      "I..ää..GGGG......GGGG..ää..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..ää.......P..P.......ää..I",
      "I......PPPPPP..PPPPPP......I",
      "I..GGGGP............PGGGG..I",
      "I..GGGGP.PPPPPPPPPP.PGGGG..I",
      "I......P.P........P.P......I",
      "I......P.P........P.P......I",
      "EPPPPPPP.P........P.P......I",
      "EPPPPPPP.P........P.P......I",
      "I......P.PPPPPPPPPP.P......I",
      "I..GGGGP.....PP.....PGGGG..I",
      "I..GGGGP.....PP.....PGGGG..I",
      "I......PPPPPPPPPPPPPP......I",
      "I..ää.......P..P.......ää..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..ää..GGGG..PP..GGGG..ää..I",
      "I...........WWWW...........I",
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII"
    ],
    exits: {
      west:  { targetMap: 'NORWAY',  spawnX: 26, spawnY: 9 },
      south: { targetMap: 'ESTONIA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'fi_santa_joulupukki', name: 'JOULUPUKKI (ROVANIEMI)', topic: 'SANTA CLAUS • CHRISTMAS TREE DECORATOR', x: 9, y: 11,
        skinColor: '#fed7aa', hatColor: '#dc2626', shirtColor: '#dc2626',
        fact: "JOULUPUKKI: Ho ho ho! Welcome to Rovaniemi on Finland's Arctic Circle! Step onto the glowing festive mat below our giant 4x4 Christmas Tree to decorate it with ANY Pokémon sprite sticker and export your masterpiece!"
      },
      {
        id: 'fi_physicist_mikko', name: 'SAUNA MASTER MIKKO (HELSINKI)', topic: 'THERMODYNAMICS • LÖYLY STEAM', x: 18, y: 8,
        skinColor: '#fde68a', hatColor: '#0284c7', shirtColor: '#f8fafc',
        fact: "SAUNA MASTER MIKKO: Finland has over 187,000 lakes and 3 million saunas! Throwing water onto hot sauna rocks creates Löyly—latent heat of condensation warms you gently without scorching!"
      },
      {
        id: 'chef_country_fi', name: 'CHEF AINO (FINLAND)', topic: 'COUNTRY CHEF • LOHIKEITTO & KARJALANPIIRAKKA', x: 18, y: 11,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', healsParty: true,
        fact: "CHEF AINO: Finland's winter comfort classics are Lohikeitto (creamy Nordic salmon soup with potatoes, leeks, allspice, and fresh dill) and crisp Karelian rye rice pies (Karjalanpiirakka) topped with egg butter!"
      }
    ]
  },

  ESTONIA: {
    id: 'ESTONIA',
    name: 'Tallinn Spires',
    subtitle: 'N(SWIM): Lapland • W(SWIM): Pines • S: Amber Coast • DIGITAL FOREST',
    region: 'NORTH_EUROPE',
    theme: { groundA: '#1e3a8a', groundB: '#0f172a', path: '#e2e8f0', grass: '#15803d', grassTip: '#86efac', tree: '#0f172a', treeTop: '#38bdf8', rock: '#64748b', rockLight: '#f8fafc', rockDark: '#1e293b' },
    encounters: ['porygon', 'rotom', 'hoothoot', 'foongus', 'shroomish', 'magnemite'],
    waterEncounters: ['wingull', 'piplup', 'buizel', 'finneon'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "W..õõ..GGGG.WWWW.GGGG..õõ..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..õõ.......P..P.......õõ..W",
      "W......PPPPPP..PPPPPP......W",
      "W..GGGGP....õ..õ....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......P..õõ....õõ..P......W",
      "W......PPPPPPPPPPPPPP......W",
      "EWWWPPPPPPPPPPPPP..........W",
      "EWWWPPPPPPPPPPPPP..........W",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....õ..õ....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPPPPPPPPPP......W",
      "W..õõ.......P..P.......õõ..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..õõ..GGGG..PP..GGGG..õõ..W",
      "W............PP............W",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'FINLAND', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'SWEDEN',  spawnX: 26, spawnY: 9 },
      south: { targetMap: 'LATVIA',  spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'ee_architect_kaja', name: 'CYBER ARCHITECT KAJA (TALLINN)', topic: 'COMPUTER SCIENTIST • E-ESTONIA CRYPTOGRAPHY', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#1d4ed8', shirtColor: '#f8fafc',
        fact: "CYBER ARCHITECT KAJA: Estonia is a pioneer of digital society—99% of public services run online using public-key cryptography and X-Road secure data exchange!"
      },
      {
        id: 'ee_botanist_mart', name: 'ECOLOGIST MART (SOOMAA BOGS)', topic: 'WETLAND ECOLOGIST • PEATLAND CARBON SINKS', x: 13, y: 11,
        skinColor: '#f5cba7', hatColor: '#15803d', shirtColor: '#dcfce7',
        fact: "ECOLOGIST MART: Over 20% of Estonia is covered by raised Sphagnum peat bogs! Acidic, waterlogged peat slows decomposition and locks away vast amounts of atmospheric carbon!"
      },
      {
        id: 'chef_country_ee', name: 'CHEF KADRI (ESTONIA)', topic: 'COUNTRY CHEF • KAMA & VERIVORST', x: 16, y: 8,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#dbeafe', healsParty: true,
        fact: "CHEF KADRI: Estonia's traditional flavors are roasted-grain Kama whipped into tangy kefir with wild bilberries, hearty dark rye bread (Leib), and winter barley-and-marjoram sausages with lingonberries!"
      }
    ]
  },

  LATVIA: {
    id: 'LATVIA',
    name: 'Amber Coast',
    subtitle: 'N: Spires • W: Sun Arch • BALTIC AMBER & SONG FESTIVALS',
    region: 'NORTH_EUROPE',
    theme: { groundA: '#881337', groundB: '#9f1239', path: '#fde68a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#92400e', rockLight: '#fde047', rockDark: '#451a03' },
    encounters: ['kricketot', 'chatot', 'yanma', 'combee', 'pineco', 'joltik'],
    waterEncounters: ['wingull', 'ducklett', 'barboach', 'shellos'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..āā..GGGG..PP..GGGG..āā..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..āā.......P..P.......āā..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....ā..ā....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..āā....āā..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "EPPPPPPPPPPPPPPPP..........T",
      "EPPPPPPPPPPPPPPPP..........T",
      "T......PPPPPPPPPPPPPP......T",
      "T..GGGGP....ā..ā....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..āā.......P..P.......āā..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..āā..GGGG......GGGG..āā..T",
      "T..........................T",
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'ESTONIA',   spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'LITHUANIA', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'lv_geologist_liga', name: 'GEOLOGIST LĪGA (JŪRMALA)', topic: 'PALEOBOTANIST • BALTIC AMBER FOSSILS', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#b45309', shirtColor: '#fef08a',
        fact: "GEOLOGIST LĪGA: Baltic Amber is 45-million-year-old fossilized resin from Eocene conifer forests! Rubbing amber with wool builds static electricity—the Greek word for amber, 'elektron', gave us 'electricity'!"
      },
      {
        id: 'lv_conductor_janis', name: 'CONDUCTOR JĀNIS (RIGA)', topic: 'ACOUSTICIAN • CHORAL HARMONY', x: 13, y: 11,
        skinColor: '#fde68a', hatColor: '#9f1239', shirtColor: '#f8fafc',
        fact: "CONDUCTOR JĀNIS: Latvia's Song and Dance Festival gathers over 15,000 choir singers under a single acoustic shell in Riga—constructive wave interference makes their folk harmonies soar!"
      },
      {
        id: 'chef_country_lv', name: 'CHEF MĀRTIŅŠ (LATVIA)', topic: 'COUNTRY CHEF • PELĒKIE ZIRŅI & RUPJMAIZE', x: 16, y: 8,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fecdd3', healsParty: true,
        fact: "CHEF MĀRTIŅŠ: Latvia's beloved traditional feast is Pelēkie Zirņi ar Speķi (hearty grey peas simmered with smoked bacon and caramelized onions) paired with dense scalded rye bread (Rupjmaize)!"
      }
    ]
  },

  LITHUANIA: {
    id: 'LITHUANIA',
    name: 'Sun Arch',
    subtitle: 'E: Amber Coast • CURONIAN SPIT DUNES & OAK FORESTS',
    region: 'NORTH_EUROPE',
    theme: { groundA: '#3f6212', groundB: '#365314', path: '#fde047', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#84cc16', rock: '#78350f', rockLight: '#fde68a', rockDark: '#451a03' },
    encounters: ['phantump', 'trevenant', 'deerling', 'passimian', 'sudowoodo', 'sunflora'],
    waterEncounters: ['ducklett', 'wooper', 'poliwag', 'buizel'],
    rows: [
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT",
      "T..žž..GGGG......GGGG..žž..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..žž.......P..P.......žž..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....ž..ž....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..žž....žž..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "T...........PPPPPPPPPPPPPPPE",
      "T...........PPPPPPPPPPPPPPPE",
      "T......PPPPPPPPPPPPPP......T",
      "T..GGGGP....ž..ž....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..žž.......P..P.......žž..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..žž..GGGG......GGGG..žž..T",
      "T..........................T",
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT"
    ],
    exits: {
      east: { targetMap: 'LATVIA', spawnX: 1, spawnY: 9 }
    },
    npcs: [
      {
        id: 'lt_geographer_birute', name: 'GEOGRAPHER BIRUTĖ (CURONIAN SPIT)', topic: 'COASTAL GEOLOGIST • MIGRATING SAND DUNES', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#15803d', shirtColor: '#fde047',
        fact: "GEOGRAPHER BIRUTĖ: Lithuania's 98-kilometer Curonian Spit is a narrow ribbon of wind-sculpted Baltic sand dunes stabilized by planted mountain pines!"
      },
      {
        id: 'lt_coach_arvydas', name: 'COACH ARVYDAS (VILNIUS)', topic: 'BASKETBALL COACH • PARABOLIC ARCS', x: 13, y: 11,
        skinColor: '#f5cba7', hatColor: '#dc2626', shirtColor: '#16a34a',
        fact: "COACH ARVYDAS: Basketball is Lithuania's national passion! Launching a free throw at roughly a 45°–52° angle with backspin softens its rebound off the rim!"
      },
      {
        id: 'chef_country_lt', name: 'CHEF ONA (LITHUANIA)', topic: 'COUNTRY CHEF • CEPELINAI & ŠALTIBARŠČIAI', x: 16, y: 8,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef08a', healsParty: true,
        fact: "CHEF ONA: Lithuania's iconic dishes are Cepelinai (zeppelin-shaped grated potato dumplings stuffed with savory minced meat or curd cheese and topped with sour cream) and vibrant pink Šaltibarščiai cold beetroot-kefir soup!"
      }
    ]
  }
});

/********************************************************************
 * NORTH EUROPE REGIONAL TRIVIA QUESTION BANK (38 QUESTIONS)
 ********************************************************************/
const NORTH_EUROPE_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'Which Nordic country is home to Rovaniemi, the official Arctic Circle hometown of Santa Claus?', options: ['Finland', 'Denmark', 'Latvia', 'Lithuania'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'What is the capital city of Iceland?', options: ['Reykjavík', 'Oslo', 'Helsinki', 'Tallinn'], answer: 0 },
  { type: 'NORMAL', difficulty: 2, q: 'Which three Baltic nations sit along the eastern shore of the Baltic Sea?', options: ['Estonia, Latvia, and Lithuania', 'Norway, Sweden, and Denmark', 'Iceland, Finland, and Greenland', 'Belgium, Netherlands, and Luxembourg'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Swedish, Norwegian, and Danish, what does "Tack" or "Takk" mean in English?', options: ['Thank you', 'Goodbye', 'Please', 'Goodnight'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Finnish, what does "Kiitos" mean in English?', options: ['Thank you', 'Hello', 'Water', 'Snow'], answer: 0 },
  { type: 'FIRE', difficulty: 2, q: 'Which two North European languages belong to the Finno-Ugric language family rather than Germanic or Baltic?', options: ['Finnish and Estonian', 'Swedish and Danish', 'Latvian and Lithuanian', 'Norwegian and Icelandic'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 1, q: 'If a ferry crosses the 80 km Gulf of Finland from Helsinki to Tallinn in 2 hours, what is its average speed?', options: ['40 km/h', '30 km/h', '60 km/h', '80 km/h'], answer: 0 },
  { type: 'ELECTRIC', difficulty: 2, q: 'A Nordic wind farm has 12 turbines, each generating 5 MW of power. What is the total output?', options: ['60 MW', '17 MW', '48 MW', '72 MW'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which tart red Nordic woodland berry is traditionally served as jam with Swedish meatballs?', options: ['Lingonberry', 'Mango', 'Papaya', 'Dragonfruit'], answer: 0 },
  { type: 'GRASS', difficulty: 2, q: 'Why are Estonian and Finnish Sphagnum peat bogs important in global ecology?', options: ['They store vast amounts of carbon in slow-decaying peat', 'They boil seawater into lava', 'They grow tropical banana palms', 'They prevent snow from melting'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Which natural fossilized conifer resin from the Baltic coast gave its Greek name ("elektron") to electricity?', options: ['Baltic Amber', 'Quartz crystal', 'Table salt', 'Obsidian glass'], answer: 0 },
  { type: 'POISON', difficulty: 2, q: 'Which Swedish chemist invented dynamite and endowed the world-famous Nobel Prizes?', options: ['Alfred Nobel', 'Carl Linnaeus', 'Niels Bohr', 'Tycho Brahe'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'Which Danish physicist developed the quantized model of the hydrogen atom?', options: ['Niels Bohr', 'Isaac Newton', 'Galileo Galilei', 'Michael Faraday'], answer: 0 },
  { type: 'ROCK', difficulty: 2, q: 'What causes the glowing green curtains of the Aurora Borealis across northern Norway, Sweden, Iceland, and Finland?', options: ['Charged solar wind particles exciting upper-atmosphere oxygen atoms', 'Moonlight bouncing off glaciers', 'Volcanic ash reflecting ocean waves', 'Wind turbines glowing at night'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which tectonic boundary runs directly across Iceland, powering its volcanoes and geothermal geysers?', options: ['Mid-Atlantic Ridge (divergent boundary)', 'San Andreas Fault', 'Mariana Trench', 'Himalayan Thrust'], answer: 0 },
  { type: 'GROUND', difficulty: 2, q: 'What are the deep, steep-walled sea inlets carved by ancient glaciers along Norway\'s coast called?', options: ['Fjords', 'Atolls', 'Cenotes', 'Estuaries'], answer: 0 },
  { type: 'GHOST', difficulty: 1, q: 'Which seafaring Nordic explorers sailed clinker-built longships across the North Atlantic to Iceland and beyond?', options: ['The Vikings', 'The Inca', 'The Phoenicians', 'The Samurai'], answer: 0 },
  { type: 'GHOST', difficulty: 2, q: 'Which historic 1989 peaceful demonstration saw two million people join hands across Estonia, Latvia, and Lithuania?', options: ['The Baltic Way', 'The Boston Tea Party', 'The Salt March', 'The Velvet Split'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which sea separates Sweden and Finland from Estonia, Latvia, and Lithuania?', options: ['Baltic Sea', 'Mediterranean Sea', 'Red Sea', 'Black Sea'], answer: 0 },
  { type: 'WATER', difficulty: 2, q: 'What is the capital city of Norway?', options: ['Oslo', 'Stockholm', 'Copenhagen', 'Riga'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'What is the name of Iceland\'s historic parliament, founded in 930 CE at Þingvellir?', options: ['Alþingi (Althing)', 'Bundestag', 'Diet', 'Senate'], answer: 0 },
  { type: 'ICE', difficulty: 2, q: 'Which Nobel Prize is awarded annually in Oslo, Norway, rather than Stockholm, Sweden?', options: ['Nobel Peace Prize', 'Nobel Prize in Physics', 'Nobel Prize in Chemistry', 'Nobel Prize in Literature'], answer: 0 },
  { type: 'DARK', difficulty: 1, q: 'Which country is a global pioneer in offshore wind turbine manufacturing and renewable electricity?', options: ['Denmark', 'Bolivia', 'Paraguay', 'Lesotho'], answer: 0 },
  { type: 'DARK', difficulty: 2, q: 'Which iconic interlocking plastic construction toy was invented in Billund, Denmark?', options: ['LEGO', 'Origami', 'Jenga', 'Rubik\'s Cube'], answer: 0 },
  { type: 'FIGHTING', difficulty: 1, q: 'Which team sport is a passionate national favorite in Lithuania, producing many Olympic medalists?', options: ['Basketball', 'Cricket', 'Surfing', 'Polo'], answer: 0 },
  { type: 'FIGHTING', difficulty: 2, q: 'In Nordic winter sports, which event combines cross-country skiing endurance with rifle target shooting?', options: ['Biathlon', 'Curling', 'Luge', 'Rowing'], answer: 0 },
  { type: 'FAIRY', difficulty: 1, q: 'Which famous Norwegian expressionist artist painted "The Scream"?', options: ['Edvard Munch', 'Claude Monet', 'Pablo Picasso', 'Rembrandt'], answer: 0 },
  { type: 'FAIRY', difficulty: 2, q: 'Which bright red painted wooden horse from Dalarna is a famous symbol of Swedish folk art?', options: ['Dala horse', 'Trojan horse', 'Porcelain crane', 'Matryoshka doll'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'Which traditional Finnish and Baltic plucked string zither is played across Finland, Estonia, Latvia, and Lithuania?', options: ['Kantele / Kannel / Kokles / Kanklės', 'Bagpipes', 'Marimba', 'Didgeridoo'], answer: 0 },
  { type: 'BUG', difficulty: 2, q: 'Which famous Finnish classical composer wrote the patriotic tone poem "Finlandia"?', options: ['Jean Sibelius', 'Ludwig van Beethoven', 'Wolfgang Mozart', 'Antonio Vivaldi'], answer: 0 },
  { type: 'DRAGON', difficulty: 1, q: 'Which Danish author wrote beloved fairy tales like "The Little Mermaid" and "The Snow Queen"?', options: ['Hans Christian Andersen', 'William Shakespeare', 'Jules Verne', 'Mark Twain'], answer: 0 },
  { type: 'DRAGON', difficulty: 2, q: 'What is the Finnish national epic compiled from oral folk poetry that inspired writers and musicians?', options: ['Kalevala', 'Odyssey', 'Beowulf', 'Aeneid'], answer: 0 },
  { type: 'STEEL', difficulty: 1, q: 'Which Finnish software engineer created the Linux operating system kernel and Git version control?', options: ['Linus Torvalds', 'Alan Turing', 'Tim Berners-Lee', 'Grace Hopper'], answer: 0 },
  { type: 'STEEL', difficulty: 2, q: 'Which Baltic nation is renowned worldwide as "e-Estonia" for offering 99% of public services securely online?', options: ['Estonia', 'Iceland', 'Norway', 'Denmark'], answer: 0 },
  { type: 'FLYING', difficulty: 1, q: 'Which famous bridge-and-tunnel link connects Copenhagen (Denmark) directly to Malmö (Sweden)?', options: ['Øresund Bridge', 'Golden Gate Bridge', 'Tower Bridge', 'Brooklyn Bridge'], answer: 0 },
  { type: 'FLYING', difficulty: 2, q: 'Why were traditional Norwegian stave churches coated with dark pine tar?', options: ['Waterproofs timber against snow, rain, and rot', 'Makes wood magnetic', 'Turns wood into steel', 'Attracts lightning'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 1, q: 'What Danish cultural concept ("Hygge") celebrates coziness, warmth, and enjoying simple moments with friends?', options: ['Hygge', 'Sprinting', 'Bartering', 'Debating'], answer: 0 },
  { type: 'PSYCHIC', difficulty: 2, q: 'What Finnish concept ("Sisu") describes calm determination and grit when facing tough challenges?', options: ['Sisu', 'Procrastination', 'Confusion', 'Panic'], answer: 0 }
];