/********************************************************************
 * mediterranean.js
 * Module 4C/11: Mediterranean Region (8 Areas — Italy Hub)
 * - Italy (Hub + Colosseum), Vatican City, San Marino (Spiral Mountain),
 *   Malta, Cyprus, Austria, Switzerland & Croatia
 * - 8 Outline-Free 16x16 Mediterranean Obstacles + Vertical/Horizontal Stairs
 * - Exact 28x20 map format matching asia.js
 ********************************************************************/

/********************************************************************
 * 8 MEDITERRANEAN 16x16 PIXEL-ART OBSTACLES (OUTLINE-FREE)
 ********************************************************************/
if (typeof registerObstacles === 'function') {
  registerObstacles({
    // Italy: Broken Roman Marble Pillar Ruins
    'Π': {
      id: 'Π', name: 'ROMAN PILLAR RUINS', walkable: false,
      palette: { p: '#e7e5e4', d: '#78716c', l: '#ffffff', b: '#57534e', s: '#d6d3d1', t: '#16a34a' },
      grid: [
        "................",
        "....llll........",
        "...lppppss......",
        "...lppsppd......",
        "....lppspd......",
        "....lppspd......",
        "....lppspd......",
        "....lppspd..tt..",
        "....lppspd.lpp..",
        "....lppspd.spd..",
        "....lppspd.ddd..",
        "...llpppsdd.....",
        "..llppppppdd....",
        "..dddddddddd....",
        ".bbbbbbbbbbbb...",
        "................"
      ]
    },
    // Vatican City: Classical White Marble Pillar (Colonnade Border)
    '▯': {
      id: '▯', name: 'WHITE MARBLE PILLAR', walkable: false,
      palette: { p: '#f1f5f9', d: '#94a3b8', l: '#ffffff', b: '#64748b', s: '#cbd5e1', t: '#e2e8f0' },
      grid: [
        "................",
        "..llllllllllll..",
        "..lttttttttttd..",
        "...ssssssssss...",
        "....llpspsdd....",
        "....llpspsdd....",
        "....llpspsdd....",
        "....llpspsdd....",
        "....llpspsdd....",
        "....llpspsdd....",
        "....llpspsdd....",
        "....llpspsdd....",
        "...lttttttttd...",
        "..llllllllllll..",
        "..dddddddddddd..",
        "................"
      ]
    },
    // Vatican City: Sculpted Marble Statue of an Angel
    '†': {
      id: '†', name: 'ANGEL STATUE', walkable: false,
      palette: { p: '#f8fafc', d: '#94a3b8', l: '#ffffff', b: '#475569', s: '#cbd5e1', t: '#facc15' },
      grid: [
        "......tttt......",
        "......lttl......",
        "......lppd......",
        "..ll..lppd..ll..",
        ".llps.lppd.spll.",
        ".lpppslppdspppl.",
        "..lppplppdpppd..",
        "...ddplppdpdd...",
        ".....llppdd.....",
        ".....lppppd.....",
        "....llppppdd....",
        "....lppppppd....",
        "...ssssssssss...",
        "...sdddddddds...",
        "..bbbbbbbbbbbb..",
        "................"
      ]
    },
    // San Marino: Mount Titano Stone Watchtower
    '▲': {
      id: '▲', name: 'TITANO WATCHTOWER', walkable: false,
      palette: { p: '#94a3b8', d: '#475569', l: '#e2e8f0', b: '#1e293b', s: '#38bdf8', t: '#dc2626' },
      grid: [
        ".......ss.......",
        ".......ssll.....",
        "......tttt......",
        ".....tttttt.....",
        "....ll.ll.ll....",
        "....dddddddd....",
        ".....lppppd.....",
        ".....lpbbpd.....",
        ".....lpbbpd.....",
        ".....lppppd.....",
        "....llppppdd....",
        "....lppbbppd....",
        "....lppbbppd....",
        "...dddddddddd...",
        "..bbbbbbbbbbbb..",
        "................"
      ]
    },
    // Malta: Traditional Colorful Luzzu Fishing Boat
    '♦': {
      id: '♦', name: 'MALTESE LUZZU BOAT', walkable: false,
      palette: { p: '#0284c7', d: '#1e3a8a', l: '#facc15', b: '#dc2626', s: '#ffffff', t: '#16a34a' },
      grid: [
        ".......ss.......",
        "......ssss......",
        ".....ssssss.....",
        ".....ssssss.....",
        ".......dd.......",
        "..llllllllllll..",
        ".llbbllllllbbll.",
        ".lpsbppppppbspl.",
        ".pppppppppppppp.",
        "..tttttttttttt..",
        "..dddddddddddd..",
        "...dddddddddd...",
        "....ssssssss....",
        "................",
        "................",
        "................"
      ]
    },
    // Cyprus: Ancient Copper & Terracotta Amphora
    '◊': {
      id: '◊', name: 'CYPRIOT COPPER AMPHORA', walkable: false,
      palette: { p: '#d97706', d: '#78350f', l: '#fde68a', b: '#451a03', s: '#0d9488', t: '#f59e0b' },
      grid: [
        "................",
        ".....llllll.....",
        "......lppd......",
        "....llppppdd....",
        "...lp.lppd.pd...",
        "...lp.lppd.pd...",
        "....llppppdd....",
        "...llpsssspdd...",
        "...lppsttsppd...",
        "...lpppsspppd...",
        "....lppppppd....",
        ".....lppppd.....",
        "......lppd......",
        "....dddddddd....",
        "...bbbbbbbbbb...",
        "................"
      ]
    },
    // Austria: Vienna Classical Music Gazebo
    '♠': {
      id: '♠', name: 'VIENNA MUSIC PAVILION', walkable: false,
      palette: { p: '#dc2626', d: '#991b1b', l: '#f8fafc', b: '#450a0a', s: '#facc15', t: '#cbd5e1' },
      grid: [
        ".......ss.......",
        "......ssss......",
        "....pppppppp....",
        "..pppppppppppp..",
        ".dddddddddddddd.",
        "..ll..ssss..ll..",
        "..lt..s..s..tl..",
        "..lt..s.ss..tl..",
        "..lt..ssss..tl..",
        "..lt..s.....tl..",
        "..ll........ll..",
        "..llllllllllll..",
        ".tttttttttttttt.",
        ".dddddddddddddd.",
        "................",
        "................"
      ]
    },
    // Switzerland: Alpine Clock Chalet
    '♣': {
      id: '♣', name: 'ALPINE CLOCK CHALET', walkable: false,
      palette: { p: '#92400e', d: '#451a03', l: '#ffffff', b: '#dc2626', s: '#facc15', t: '#bae6fd' },
      grid: [
        ".......ll.......",
        ".....llllll.....",
        "...llllllllll...",
        ".llllttllttllll.",
        "lllbbbbbbbbbblll",
        "..pppppppppppp..",
        "..ppppsssspppp..",
        "..pppslbbspppp..",
        "..pppsllllpppp..",
        "..ppppsssspppp..",
        "..pppppppppppp..",
        "..pppddddddppp..",
        "..pppdttttdppp..",
        "..dddddddddddd..",
        ".tttttttttttttt.",
        "................"
      ]
    },
    // Croatia: Adriatic Stone Harbor Lantern
    '★': {
      id: '★', name: 'ADRIATIC HARBOR TOWER', walkable: false,
      palette: { p: '#e2e8f0', d: '#64748b', l: '#ffffff', b: '#1e293b', s: '#38bdf8', t: '#ea580c' },
      grid: [
        ".......tt.......",
        "......tttt......",
        ".....tttttt.....",
        "....tttttttt....",
        "....llllllll....",
        "....lppssppd....",
        "....lppssppd....",
        "....lppppppd....",
        "....lppppppd....",
        "....lppbbppd....",
        "....lppbbppd....",
        "...llppppppdd...",
        "...dddddddddd...",
        "..ssssssssssss..",
        "................",
        "................"
      ]
    }
  });
}

if (typeof OBSTACLE_FACTS_MAP !== 'undefined' && OBSTACLE_FACTS_MAP) {
  OBSTACLE_FACTS_MAP['Π'] = ["Ancient Roman travertine and marble pillar ruins! Fluted columns distribute massive roof loads downward into concrete foundations!", "ROMAN PILLAR RUINS", "CLASSICAL ARCHITECTURE"];
  OBSTACLE_FACTS_MAP['▯'] = ["Bernini's white travertine marble colonnade pillars encircle St. Peter's Square in Vatican City, symbolizing welcoming arms!", "WHITE MARBLE PILLAR", "BAROQUE ARCHITECTURE"];
  OBSTACLE_FACTS_MAP['†'] = ["Sculpted marble angel statue inspired by Bernini's Ponte Sant'Angelo and St. Peter's Square colonnade in Vatican City!", "ANGEL STATUE", "RENAISSANCE SCULPTURE"];
  OBSTACLE_FACTS_MAP['▲'] = ["Medieval Mount Titano stone watchtower! San Marino's limestone battlements guarded its mountain republic for over 1,700 years!", "TITANO WATCHTOWER", "MEDIEVAL ENGINEERING"];
  OBSTACLE_FACTS_MAP['♦'] = ["Traditional Maltese Luzzu fishing boat painted in bright primary colors with the protective Eye of Osiris on its bow!", "MALTESE LUZZU BOAT", "MARITIME HERITAGE"];
  OBSTACLE_FACTS_MAP['◊'] = ["Ancient Cypriot copper-and-terracotta amphora! Cyprus's Bronze Age copper mines gave the element Copper (Cu) its Latin name 'cuprum'!", "CYPRIOT AMPHORA", "ARCHAEOLOGY & CHEMISTRY"];
  OBSTACLE_FACTS_MAP['♠'] = ["Classical Vienna music pavilion! Wooden acoustic canopies reflect symphonic sound waves clearly across open park plazas!", "VIENNA MUSIC PAVILION", "ACOUSTICS & MUSIC"];
  OBSTACLE_FACTS_MAP['♣'] = ["Swiss Alpine chalet with a precision mechanical clock! Steep pitched roofs shed heavy winter snow while pendulum gears keep exact time!", "ALPINE CLOCK CHALET", "HOROLOGY & DESIGN"];
  OBSTACLE_FACTS_MAP['★'] = ["Adriatic limestone harbor tower with terracotta roof tiles inspired by Dubrovnik's medieval coastal walls in Croatia!", "ADRIATIC HARBOR TOWER", "COASTAL ARCHITECTURE"];
}

registerWorldMaps({
  ITALY: {
    id: 'ITALY',
    name: 'Roman Forum',
    subtitle: 'N: Alpine Pass • W: Basilica • E: Titano • S(SWIM): Valletta • 2x2 PORTAL',
    region: 'MEDITERRANEAN',
    theme: { groundA: '#b45309', groundB: '#92400e', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#78716c', rockLight: '#e7e5e4', rockDark: '#292524' },
    encounters: ['smoliv', 'fidough', 'growlithe', 'sunflora', 'flabebe', 'eevee'],
    waterEncounters: ['wingull', 'clauncher', 'horsea', 'finizen'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..ΠΠ..PPPPPPPPPP....ΠΠ....R",
      "R.GGGGGG.P........P.GGGGGG.R",
      "R.GGGGGG.P........P.GGGGGG.R",
      "R........P........P........R",
      "R..ΠΠΠΠ..P........P..ΠΠΠΠ..R",
      "R........PPPPPPPPPP........R",
      "R.GGGGGG.P........P.GGGGGG.R",
      "R....ΠΠ..P..Π≡≡Π..P..ΠΠ....R",
      "EPPPP║║PPP..║..║..PPP║║PPPPE",
      "EPPPP║║PPP..║..║..PPP║║PPPPE",
      "R....ΠΠ..P..Π≡≡Π..P..ΠΠ....R",
      "RWWWWWWWWP........PWWWWWWWWR",
      "RWWWWWWWWBBBBBBBBBBWWWWWWWWR",
      "RWWWWWWWWPPPPPPPPPPWWWWWWWWR",
      "R..ΠΠΠΠΠΠΠΠΠΠ≡≡ΠΠΠΠΠΠΠΠΠΠ..R",
      "R.GGGGGGG.PPPPPPPP.GGGGGGG.R",
      "R.GGGGGGG.P..FF..P.GGGGGGG.R",
      "R...........WWWW...........R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'AUSTRIA',      spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'VATICAN_CITY', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'SAN_MARINO',   spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'MALTA',        spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'it_historian_marcus', name: 'HISTORIAN MARCUS (ROME)', topic: 'ROMAN ARCHAEOLOGIST • COLOSSEUM ARCHES', x: 10, y: 6,
        skinColor: '#f5cba7', hatColor: '#b91c1c', shirtColor: '#fef3c7',
        fact: "HISTORIAN MARCUS: The Colosseum used 80 travertine limestone arches and Roman pozzolana volcanic concrete—which actually grows stronger over centuries when exposed to moisture!"
      },
      {
        id: 'overworld_arcanine_it', name: 'FORUM ARCANINE', topic: 'OVERWORLD POKéMON • ROMAN GUARDIAN', x: 16, y: 11,
        isMonster: true, monsterId: 'arcanine',
        fact: "ARCANINE: (Roman aqueducts carried fresh mountain spring water dozens of kilometers into Rome using gentle gravity slopes!)"
      }
    ]
  },

  VATICAN_CITY: {
    id: 'VATICAN_CITY',
    name: 'Marble Basilica',
    subtitle: 'N: Glacier Pass • E: Roman Forum • ANGEL STATUES & BASILICA',
    region: 'MEDITERRANEAN',
    theme: { groundA: '#e7e5e4', groundB: '#d6d3d1', path: '#facc15', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#78716c', rockLight: '#ffffff', rockDark: '#44403c' },
    encounters: ['togetic', 'ralts', 'espeon', 'swablu', 'smeargle', 'audino'],
    waterEncounters: ['ducklett', 'poliwag', 'goldeen'],
    rows: [
      "▯▯▯▯▯▯▯▯▯▯▯▯▯EE▯▯▯▯▯▯▯▯▯▯▯▯▯",
      "▯..††..GGGG..PP..GGGG..††..▯",
      "▯......GGGG.PPPP.GGGG......▯",
      "▯..††.......P..P.......††..▯",
      "▯......PPPPPPPPPPPPPP......▯",
      "▯..GGGGP.....PP.....PGGGG..▯",
      "▯..GGGGP....†≡≡†....PGGGG..▯",
      "▯......P..▀▀▀▀▀▀▀▀..P......▯",
      "▯......PP†▀▀▀▀▀▀▀▀†.P......▯",
      "▯......PP║▀▀▀▀▀▀▀▀║PPPPPPPPE",
      "▯......PP║▀▀▀▀▀▀▀▀║PPPPPPPPE",
      "▯......PP†▀▀▀▀▀▀▀▀†.P......▯",
      "▯..GGGGP..▀▀▀▀▀▀▀▀..PGGGG..▯",
      "▯..GGGGP....†≡≡†....PGGGG..▯",
      "▯......PPPPPPPPPPPPPP......▯",
      "▯..††.......P..P.......††..▯",
      "▯......GGGG.PPPP.GGGG......▯",
      "▯..††..GGGG......GGGG..††..▯",
      "▯..........................▯",
      "▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯▯"
    ],
    exits: {
      north: { targetMap: 'SWITZERLAND', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'ITALY',       spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'va_conservator_elena', name: 'CONSERVATOR ELENA (VATICAN)', topic: 'ART CONSERVATOR • BUON FRESCO CHEMISTRY', x: 5, y: 8,
        skinColor: '#fed7aa', hatColor: '#ca8a04', shirtColor: '#f8fafc',
        fact: "CONSERVATOR ELENA: Renaissance frescoes are painted onto wet lime plaster! As calcium hydroxide dries and absorbs CO2 from air, it turns into solid limestone locking the pigments in place!"
      },
      {
        id: 'overworld_togekiss_va', name: 'BASILICA TOGEKISS', topic: 'OVERWORLD POKéMON • MARBLE DOME', x: 13, y: 11,
        isMonster: true, monsterId: 'togekiss',
        fact: "TOGEKISS: (Vatican City is the smallest independent state in the world by both area and population!)"
      }
    ]
  },

  SAN_MARINO: {
    id: 'SAN_MARINO',
    name: 'Titano Towers',
    subtitle: 'N: Adriatic Coast • W: Roman Forum • SPIRAL MOUNTAIN & GUAITA FORTRESS',
    region: 'MEDITERRANEAN',
    theme: { groundA: '#475569', groundB: '#334155', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#1e293b', treeTop: '#38bdf8', rock: '#64748b', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['pidgeotto', 'skarmory', 'noctowl', 'corvisquire', 'rockruff', 'lycanroc'],
    waterEncounters: ['wingull', 'buizel', 'barboach'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R▲.PPPPPPPPPPPPPPPPPPPPPP.▲R",
      "R..PGGGGGGGGGGGGGGGGGGGGP..R",
      "R..PRRRRRRRRRRRRRRRRRRRRP..R",
      "R..PRPPPPPPPPPPPPPPPPPPRP..R",
      "R..PRPGGGGGGGGGGGGGGGGPRP..R",
      "R..PRPRRRRRRRRRRRRR≡≡RPRP..R",
      "R..PRPR▀▀▀▀▀▀▀▀▀▀▀▀▀▀.PRP..R",
      "R..PRPR▀▀▀▀▀▀▀▀▀▀▀▀▀▀.PRP..R",
      "EPPP║PR▀▀▀▀▀▀▀▀▀▀▀▀▀▀.PRP..R",
      "EPPP║PR▀▀▀▀▀▀▀▀▀▀▀▀▀▀.PRP..R",
      "R..PRPR▀▀▀▀▀▀▀▀▀▀▀▀▀▀.PRP..R",
      "R..PRPR▀▀▀▀▀▀▀▀▀▀▀▀▀▀.PRP..R",
      "R..PRPRRRRRRRRRRRRRRRRRRP..R",
      "R..PRPGGGGGGGGGGGGGGGGP║P..R",
      "R..PRPPPPPPPPPPPPPPPPPP║P..R",
      "R..PRRRRRRRRRRRRRRRRRRRRP..R",
      "R..PGGGGGGGGGGGGGGGGGGGGP..R",
      "R▲.PPPPPPPPPPPPPPPPPPPPPP.▲R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'CROATIA', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'ITALY',   spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'sm_historian_paolo', name: 'HISTORIAN PAOLO (MOUNT TITANO)', topic: 'CIVICS HISTORIAN • OLDEST REPUBLIC', x: 10, y: 8,
        skinColor: '#f5cba7', hatColor: '#1d4ed8', shirtColor: '#f8fafc',
        fact: "HISTORIAN PAOLO: Founded in 301 CE atop Mount Titano, San Marino is one of the world's oldest surviving republics, guarded by its Three Towers—Guaita, Cesta, and Montale!"
      },
      {
        id: 'overworld_skarmory_sm', name: 'TITANO SKARMORY', topic: 'OVERWORLD POKéMON • RIDGE SENTINEL', x: 13, y: 11,
        isMonster: true, monsterId: 'skarmory',
        fact: "SKARMORY: (Strong updrafts along Mount Titano's limestone cliffs let mountain birds soar effortlessly!)"
      }
    ]
  },

  MALTA: {
    id: 'MALTA',
    name: 'Valletta Cove',
    subtitle: 'SWIM EXITS: N-Roman Forum • E-Olive Grove • LUZZU HARBOR',
    region: 'MEDITERRANEAN',
    theme: { groundA: '#d97706', groundB: '#b45309', path: '#fef3c7', grass: '#0d9488', grassTip: '#5eead4', tree: '#115e59', treeTop: '#2dd4bf', rock: '#a16207', rockLight: '#fde68a', rockDark: '#451a03' },
    encounters: ['corsola', 'wingull', 'sandygast', 'bellibolt', 'wattrel', 'lumineon'],
    waterEncounters: ['corsola', 'lapras', 'wingull', 'finizen', 'staryu'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..♦♦..GGGGP≡≡PGGGG..♦♦..WW",
      "WW......GGGGP..PGGGG..♦♦..WW",
      "WW..♦♦......P..P......♦♦..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....♦..♦....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.....P....PPPP....P║║..WWE",
      "WW.....P....PPPP....P║║..WWE",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP............P..♦♦.WW",
      "WW.GGGGP....♦..♦....P..♦♦.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........P..P..........WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW.....GGGG......GGGG.....WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'ITALY',  spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'CYPRUS', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'mt_geologist_borg', name: 'GEOLOGIST BORG (VALLETTA)', topic: 'GEOLOGIST • GLOBIGERINA LIMESTONE', x: 10, y: 8,
        skinColor: '#e59866', hatColor: '#dc2626', shirtColor: '#fef3c7',
        fact: "GEOLOGIST BORG: Malta's golden honey-colored fortresses are carved from Globigerina limestone formed millions of years ago from microscopic marine plankton shells!"
      },
      {
        id: 'overworld_corsola_mt', name: 'HARBOR CORSOLA', topic: 'OVERWORLD POKéMON • BLUE GROTTO', x: 13, y: 11,
        isMonster: true, monsterId: 'corsola',
        fact: "CORSOLA: (Malta's Blue Grotto glows bright turquoise as sunlight reflects off white seabed sand through crystal-clear Mediterranean water!)"
      }
    ]
  },

  CYPRUS: {
    id: 'CYPRUS',
    name: 'Limassol Grove',
    subtitle: 'SWIM EXIT: W-Valletta Cove • COPPER AMPHORAS & OLIVE GROVES',
    region: 'MEDITERRANEAN',
    theme: { groundA: '#0f766e', groundB: '#115e59', path: '#fde68a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#4ade80', rock: '#92400e', rockLight: '#fed7aa', rockDark: '#451a03' },
    encounters: ['tropius', 'comfey', 'lilligant', 'cufant', 'smoliv', 'volcarona'],
    waterEncounters: ['corsola', 'chinchou', 'luvdisc', 'shellder'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..◊◊..GGGG....GGGG..◊◊..WW",
      "WW......GGGGPPPPGGGG..◊◊..WW",
      "WW..◊◊......P..P......◊◊..WW",
      "WW.....PPPPPP≡≡PPPPPP.....WW",
      "WW.GGGGP....◊..◊....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "EWW..║║P....PPPP....P.....WW",
      "EWW..║║P....PPPP....P.....WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP............P..◊◊.WW",
      "WW.GGGGP....◊..◊....P..◊◊.WW",
      "WW.....PPPPPP≡≡PPPPPP.....WW",
      "WW..........P..P..........WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW.....GGGG......GGGG.....WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      west: { targetMap: 'MALTA', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'cy_metallurgist_elena', name: 'METALLURGIST ELENA (TROODOS)', topic: 'CHEMIST • COPPER (Cu) & BRONZE AGE', x: 10, y: 8,
        skinColor: '#ca8a5b', hatColor: '#d97706', shirtColor: '#fef3c7',
        fact: "METALLURGIST ELENA: The chemical element Copper (Cu) gets its name from Cyprus (Latin 'cuprum')! Ancient Cypriot copper mines fueled the entire Mediterranean Bronze Age!"
      },
      {
        id: 'overworld_cufant_cy', name: 'COPPER CUFANT', topic: 'OVERWORLD POKéMON • TROODOS MINES', x: 13, y: 11,
        isMonster: true, monsterId: 'cufant',
        fact: "CUFANT: (Copper conducts electricity and heat with high efficiency and turns green with patina when oxidized!)"
      }
    ]
  },

  AUSTRIA: {
    id: 'AUSTRIA',
    name: 'Alpine Symphony',
    subtitle: 'W: Glacier Pass • E: Adriatic Coast • S: Roman Forum • VIENNA PAVILIONS',
    region: 'MEDITERRANEAN',
    theme: { groundA: '#15803d', groundB: '#166534', path: '#fef9c3', grass: '#16a34a', grassTip: '#86efac', tree: '#14532d', treeTop: '#4ade80', rock: '#64748b', rockLight: '#f8fafc', rockDark: '#1e293b' },
    encounters: ['ponyta', 'deerling', 'ampharos', 'kricketune', 'chatot', 'luxray'],
    waterEncounters: ['ducklett', 'barboach', 'buizel'],
    rows: [
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT",
      "T..♠♠..GGGG......GGGG..♠♠..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..♠♠.......P..P.......♠♠..T",
      "T......PPPPPP≡≡PPPPPP......T",
      "T..GGGGP....♠..♠....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..♠♠....♠♠..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "EPPPP║║PPPPPPPPPPPPPP║║PPPPE",
      "EPPPP║║PPPPPPPPPPPPPP║║PPPPE",
      "T......PPPPPPPPPPPPPP......T",
      "T..GGGGP....♠..♠....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPP≡≡PPPPPP......T",
      "T..♠♠.......P..P.......♠♠..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..♠♠..GGGG..≡≡..GGGG..♠♠..T",
      "T............PP............T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      west:  { targetMap: 'SWITZERLAND', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'CROATIA',     spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'ITALY',       spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'at_maestro_mozart', name: 'MAESTRO WOLFGANG (VIENNA)', topic: 'MUSICIAN • HARMONIC ACOUSTICS', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#dc2626', shirtColor: '#f8fafc',
        fact: "MAESTRO WOLFGANG: Vienna's concert halls were home to Mozart, Beethoven, and Haydn! Doubling a string's vibration frequency raises its pitch by exactly one musical octave!"
      },
      {
        id: 'overworld_kricketune_at', name: 'VIENNA KRICKETUNE', topic: 'OVERWORLD POKéMON • SYMPHONY HALL', x: 13, y: 11,
        isMonster: true, monsterId: 'kricketune',
        fact: "KRICKETUNE: (Acoustic concert halls use wooden diffusers to scatter sound waves evenly to every seat!)"
      }
    ]
  },

  SWITZERLAND: {
    id: 'SWITZERLAND',
    name: 'Glacier Pass',
    subtitle: 'E: Alpine Symphony • S: Marble Basilica • ALPINE CHALETS & CERN',
    region: 'MEDITERRANEAN',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#f8fafc', grass: '#0f766e', grassTip: '#5eead4', tree: '#0f172a', treeTop: '#bae6fd', rock: '#475569', rockLight: '#ffffff', rockDark: '#0f172a' },
    encounters: ['snover', 'abomasnow', 'glalie', 'delibird', 'klink', 'cryogonal'],
    waterEncounters: ['seel', 'spheal', 'piplup'],
    rows: [
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII",
      "I..♣♣..GGGG......GGGG..♣♣..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..♣♣.......P..P.......♣♣..I",
      "I......PPPPPP≡≡PPPPPP......I",
      "I..GGGGP....♣..♣....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......P..♣♣....♣♣..P......I",
      "I......PPPPPPPPPPPPPP......I",
      "I...........PPPPPPP║║PPPPPPE",
      "I...........PPPPPPP║║PPPPPPE",
      "I......PPPPPPPPPPPPPP......I",
      "I..GGGGP....♣..♣....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......PPPPPP≡≡PPPPPP......I",
      "I..♣♣.......P..P.......♣♣..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..♣♣..GGGG..≡≡..GGGG..♣♣..I",
      "I............PP............I",
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII"
    ],
    exits: {
      east:  { targetMap: 'AUSTRIA',      spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'VATICAN_CITY', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'ch_physicist_cern', name: 'PHYSICIST CLARA (GENEVA)', topic: 'PARTICLE PHYSICIST • LARGE HADRON COLLIDER', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#ef4444', shirtColor: '#f8fafc',
        fact: "PHYSICIST CLARA: Beneath Geneva lies CERN's 27-kilometer Large Hadron Collider! Superconducting magnets cooled to 1.9 Kelvin accelerate protons to 99.999999% the speed of light!"
      },
      {
        id: 'overworld_abomasnow_ch', name: 'ALPINE ABOMASNOW', topic: 'OVERWORLD POKéMON • MATTERHORN PEAK', x: 13, y: 11,
        isMonster: true, monsterId: 'abomasnow',
        fact: "ABOMASNOW: (The Matterhorn's sharp pyramidal peak was sculpted by glaciers eroding three sides simultaneously!)"
      }
    ]
  },

  CROATIA: {
    id: 'CROATIA',
    name: 'Adriatic Coast',
    subtitle: 'W: Alpine Symphony • S: Titano Towers • HARBOR TOWERS & PLITVICE',
    region: 'MEDITERRANEAN',
    theme: { groundA: '#0891b2', groundB: '#0e7490', path: '#fef3c7', grass: '#059669', grassTip: '#34d399', tree: '#064e3b', treeTop: '#2dd4bf', rock: '#64748b', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['feebas', 'mantyke', 'horsea', 'pelipper', 'wingull', 'buizel'],
    waterEncounters: ['milotic', 'mantyke', 'kingdra', 'pelipper', 'finizen'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "W..★★..GGGG......GGGG..★★..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..★★.......P..P.......★★..W",
      "W......PPPPPP≡≡PPPPPP......W",
      "W..GGGGP...W9999W...PGGGG..W",
      "W..GGGGP...WWWWWW...PGGGG..W",
      "W......P..★★....★★..P......W",
      "W......PPPPPPPPPPPPPP......W",
      "EPPPP║║PPPPPPPPPP..........W",
      "EPPPP║║PPPPPPPPPP..........W",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....★..★....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPP≡≡PPPPPP......W",
      "W..★★.......P..P.......★★..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..★★..GGGG..≡≡..GGGG..★★..W",
      "W............PP............W",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      west:  { targetMap: 'AUSTRIA',    spawnX: 26, spawnY: 9 },
      south: { targetMap: 'SAN_MARINO', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'hr_hydrologist_nikola', name: 'ENGINEER NIKOLA (ADRIATIC)', topic: 'ELECTRICAL ENGINEER • ALTERNATING CURRENT', x: 10, y: 8,
        skinColor: '#f5cba7', hatColor: '#1d4ed8', shirtColor: '#e0f2fe',
        fact: "ENGINEER NIKOLA: Born in Smiljan, Croatia, Nikola Tesla pioneered alternating current (AC) induction motors and polyphase power grids that light cities worldwide!"
      },
      {
        id: 'overworld_milotic_hr', name: 'PLITVICE MILOTIC', topic: 'OVERWORLD POKéMON • TRAVERTINE LAKES', x: 13, y: 11,
        isMonster: true, monsterId: 'milotic',
        fact: "MILOTIC: (Plitvice's 16 turquoise terraced lakes are formed by moss and bacteria depositing natural travertine limestone dams!)"
      }
    ]
  }
});

/********************************************************************
 * MEDITERRANEAN REGIONAL TRIVIA QUESTION BANK
 ********************************************************************/
const MEDITERRANEAN_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'Which iconic ancient amphitheater stands in the heart of Rome, Italy?', options: ['The Colosseum', 'The Parthenon', 'Stonehenge', 'Machu Picchu'], answer: 0 },
  { type: 'NORMAL', difficulty: 1, q: 'Which is the smallest independent country in the world by both area and population?', options: ['Vatican City', 'San Marino', 'Malta', 'Monaco'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Italian, what does "Grazie" mean in English?', options: ['Thank you', 'Goodbye', 'Please', 'Goodnight'], answer: 0 },
  { type: 'FIRE', difficulty: 1, q: 'In Italian, what does "Buongiorno" mean in English?', options: ['Good morning / Good day', 'Goodnight', 'Excuse me', 'See you tomorrow'], answer: 0 },
  { type: 'POISON', difficulty: 1, q: 'Which chemical element (symbol Cu) takes its name from the Mediterranean island of Cyprus?', options: ['Copper', 'Carbon', 'Calcium', 'Cobalt'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'Which massive 27-kilometer particle accelerator is located at CERN near Geneva, Switzerland?', options: ['Large Hadron Collider', 'Hubble Telescope', 'Hoover Dam', 'Panama Canal'], answer: 0 },
  { type: 'BUG', difficulty: 1, q: 'Which Austrian capital city is world-famous as the historic center of classical composers like Mozart and Beethoven?', options: ['Vienna', 'Zurich', 'Zagreb', 'Valletta'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which sea borders Italy, Malta, Cyprus, and Croatia?', options: ['Mediterranean Sea', 'Baltic Sea', 'North Sea', 'Arctic Ocean'], answer: 0 }
];
