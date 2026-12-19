/********************************************************************
 * asia3.js
 * Module 4D/12: South Asia Region (8 Areas — India Hub)
 * - India (Hub), Pakistan, Nepal, Bhutan, Bangladesh, Myanmar,
 *   Maldives (Island) & Sri Lanka (Island)
 * - 8 Outline-Free 16x16 South Asia Obstacles + Vertical/Horizontal Stairs
 * - Signature obstacles placed on all blocked sides of stairs
 * - Exact 28x20 map format matching mediterranean.js
 ********************************************************************/

/********************************************************************
 * 8 SOUTH ASIA 16x16 PIXEL-ART OBSTACLES (OUTLINE-FREE)
 ********************************************************************/
if (typeof registerObstacles === 'function') {
  registerObstacles({
    // India: White Marble Lotus Arch
    '⊞': {
      id: '⊞', name: 'MARBLE LOTUS ARCH', walkable: false,
      palette: { p: '#f8fafc', d: '#94a3b8', l: '#ffffff', b: '#475569', s: '#f59e0b', t: '#38bdf8' },
      grid: [
        ".......ss.......",
        "......ssss......",
        ".....llppll.....",
        "....llppppll....",
        "...llppppppdd...",
        "..llppppppppdd..",
        "..lppddddddppd..",
        "..lppd....dppd..",
        "..lppd....dppd..",
        "..lppd....dppd..",
        "..lppd....dppd..",
        "..lppd....dppd..",
        "..lppd....dppd..",
        ".llppd....dppdd.",
        ".dddddttttddddd.",
        "................"
      ]
    },
    // Pakistan: Red Sandstone Minaret
    '⊟': {
      id: '⊟', name: 'SANDSTONE MINARET', walkable: false,
      palette: { p: '#dc2626', d: '#7f1d1d', l: '#f8fafc', b: '#450a0a', s: '#facc15', t: '#fca5a5' },
      grid: [
        ".......ss.......",
        "......lssl......",
        ".....llppll.....",
        "....llllllll....",
        ".....pppppp.....",
        "....llppppdd....",
        ".....pppppp.....",
        ".....ppbbpp.....",
        ".....pppppp.....",
        "....llppppdd....",
        ".....pppppp.....",
        ".....ppbbpp.....",
        "....llppppdd....",
        "...lppppppppd...",
        "..dddddddddddd..",
        "................"
      ]
    },
    // Nepal: Himalayan White Stupa
    '⊠': {
      id: '⊠', name: 'HIMALAYAN STUPA', walkable: false,
      palette: { p: '#f8fafc', d: '#94a3b8', l: '#ffffff', b: '#1e293b', s: '#facc15', t: '#dc2626' },
      grid: [
        ".......ss.......",
        "......ssss......",
        ".....ssttss.....",
        ".....ssssss.....",
        "....ssbbbbss....",
        "....ssbllbss....",
        "...llllllllll...",
        "..llppppppppdd..",
        ".llppppppppppdd.",
        ".lppppppppppppd.",
        ".lppppppppppppd.",
        ".dddddddddddddd.",
        ".llppppppppppdd.",
        ".dddddddddddddd.",
        "bbbbbbbbbbbbbbbb",
        "................"
      ]
    },
    // Bhutan: Dzong Prayer Wheel Shrine
    '⊡': {
      id: '⊡', name: 'PRAYER WHEEL SHRINE', walkable: false,
      palette: { p: '#f59e0b', d: '#991b1b', l: '#fef08a', b: '#450a0a', s: '#dc2626', t: '#f8fafc' },
      grid: [
        "......ssss......",
        "....ssssssss....",
        "..ssddddddddss..",
        ".sdddddddddddds.",
        "...tttttttttt...",
        "...ttlllllltt...",
        "...ttpppppppt...",
        "...ttpssssppt...",
        "...ttpppppppt...",
        "...ttpssssppt...",
        "...ttpppppppt...",
        "...ttdddddtpt...",
        "..tttttttttttt..",
        "..dddddddddddd..",
        ".bbbbbbbbbbbbbb.",
        "................"
      ]
    },
    // Bangladesh: Sundarbans Wooden River Boat
    '⊢': {
      id: '⊢', name: 'BENGAL RIVER BOAT', walkable: false,
      palette: { p: '#92400e', d: '#451a03', l: '#fde68a', b: '#1e293b', s: '#16a34a', t: '#0284c7' },
      grid: [
        "................",
        ".....llllll.....",
        "....llssssll....",
        "...llssssssll...",
        "...lssssssssl...",
        "...dddddddddd...",
        ".llppppppppppdd.",
        "lppppppppppppppd",
        ".pppppppppppppp.",
        "..dddddddddddd..",
        "...bbbbbbbbbb...",
        "..tttttttttttt..",
        ".ttllttttttlltt.",
        "................",
        "................",
        "................"
      ]
    },
    // Myanmar: Golden Bagan Pagoda
    '⊣': {
      id: '⊣', name: 'GOLDEN PAGODA', walkable: false,
      palette: { p: '#f59e0b', d: '#b45309', l: '#fef08a', b: '#78350f', s: '#facc15', t: '#dc2626' },
      grid: [
        ".......ll.......",
        ".......ss.......",
        "......lssd......",
        "......lssd......",
        ".....llssdd.....",
        ".....llppdd.....",
        "....llppppdd....",
        "...llppppppdd...",
        "...lssssssssd...",
        "..llppppppppdd..",
        "..lppppppppppd..",
        ".llppppppppppdd.",
        ".lpppppbbpppppd.",
        ".dddddddddddddd.",
        "bbbbbbbbbbbbbbbb",
        "................"
      ]
    },
    // Maldives: Coral Lagoon Overwater Bungalow
    '⊤': {
      id: '⊤', name: 'LAGOON BUNGALOW', walkable: false,
      palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#451a03', s: '#06b6d4', t: '#f8fafc' },
      grid: [
        "......llll......",
        "....llppppdd....",
        "..llppppppppdd..",
        ".lppppppppppppd.",
        "dddddddddddddddd",
        "..tttttttttttt..",
        "..ttbbbbbbbbtt..",
        "..ttbssssssbtt..",
        "..ttbssssssbtt..",
        "..tttttttttttt..",
        ".pppppppppppppp.",
        "..dd...dd...dd..",
        "..dd...dd...dd..",
        "ssssssssssssssss",
        "ssllssssssssllss",
        "................"
      ]
    },
    // Sri Lanka: Ceylon Tea Terrace Bush
    '⊥': {
      id: '⊥', name: 'CEYLON TEA TERRACE', walkable: false,
      palette: { p: '#16a34a', d: '#14532d', l: '#86efac', b: '#052e16', s: '#22c55e', t: '#fde047' },
      grid: [
        "................",
        "....llllllll....",
        "..llssssssssdd..",
        ".llssppppppssdd.",
        ".lssppptppppssd.",
        ".lsppppppppppsd.",
        ".dppppppppppppd.",
        "..dddddddddddd..",
        ".llssssssssssdd.",
        "llssppppppppssdd",
        "lssppppppppppssd",
        "dppppppppppppppd",
        ".dddddddddddddd.",
        "..bbbbbbbbbbbb..",
        "................",
        "................"
      ]
    }
  });
}

if (typeof OBSTACLE_FACTS_MAP !== 'undefined' && OBSTACLE_FACTS_MAP) {
  OBSTACLE_FACTS_MAP['⊞'] = ["Carved white Makrana marble lotus arch! Mughal architects used symmetrical geometric domes and pietra dura gemstone inlays!", "MARBLE LOTUS ARCH", "MUGHAL ARCHITECTURE"];
  OBSTACLE_FACTS_MAP['⊟'] = ["Red sandstone minaret inspired by Lahore's Badshahi Mosque! Tall cylindrical towers use interlocking brick ribs to withstand earthquakes!", "SANDSTONE MINARET", "ISLAMIC ARCHITECTURE"];
  OBSTACLE_FACTS_MAP['⊠'] = ["Whitewashed Himalayan stupa topped with a gilded spire! Its hemispherical dome symbolizes stability across Nepal's high mountain valleys!", "HIMALAYAN STUPA", "HIMALAYAN HERITAGE"];
  OBSTACLE_FACTS_MAP['⊡'] = ["Traditional Bhutanese prayer wheel shrine! Rotating copper cylinders spin smoothly on low-friction vertical axles!", "PRAYER WHEEL SHRINE", "BHUTANESE DESIGN"];
  OBSTACLE_FACTS_MAP['⊢'] = ["Traditional wooden nouka river boat built to glide through the braided tidal channels of Bangladesh's Sundarbans mangrove delta!", "BENGAL RIVER BOAT", "RIVERINE ECOLOGY"];
  OBSTACLE_FACTS_MAP['⊣'] = ["Gilded Bagan pagoda spire! Thousands of ancient brick temples rise across Myanmar's central plains, coated in thin hammered gold leaf!", "GOLDEN PAGODA", "ARCHAEOLOGY"];
  OBSTACLE_FACTS_MAP['⊤'] = ["Maldivian overwater lagoon bungalow perched on timber stilts above crystal-clear turquoise coral atoll waters!", "LAGOON BUNGALOW", "CORAL ATOLL DESIGN"];
  OBSTACLE_FACTS_MAP['⊥'] = ["Ceylon highland tea terrace! Camellia sinensis bushes thrive in Sri Lanka's cool, misty mountain slopes and acidic volcanic soils!", "CEYLON TEA TERRACE", "AGRONOMY & BOTANY"];
}

registerWorldMaps({
  INDIA: {
    id: 'INDIA',
    name: 'Saffron Palace',
    subtitle: 'N: Indus Bastion • E: Bengal Delta • S(SWIM): Coral Atolls • 2x2 PORTAL',
    region: 'SOUTH_ASIA',
    theme: { groundA: '#c2410c', groundB: '#9a3412', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#78716c', rockLight: '#f8fafc', rockDark: '#431407' },
    encounters: ['cufant', 'copperajah', 'meditite', 'torkoal', 'growlithe', 'sunflora'],
    waterEncounters: ['lotad', 'slowpoke', 'magikarp', 'finizen'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..⊞⊞..PPPPPPPPPP....⊞⊞....R",
      "R.GGGGGG.P........P.GGGGGG.R",
      "R.GGGGGG.P........P.GGGGGG.R",
      "R........P........P........R",
      "R..⊞⊞⊞⊞..P........P..⊞⊞⊞⊞..R",
      "R........PPPPPPPPPP........R",
      "R......P..⊞⊞....⊞⊞..P......R",
      "R......PPPPPPPPPPPPPP⊞⊞....R",
      "R...........P..P....P║║PPPPE",
      "R...........P..P....P║║PPPPE",
      "R......PPPPPPPPPPPPPP⊞⊞....R",
      "RWWWWWWWWP........PWWWWWWWWR",
      "RWWWWWWWWBBBBBBBBBBWWWWWWWWR",
      "RWWWWWWWWPPPPPPPPPPWWWWWWWWR",
      "R..⊞⊞⊞⊞⊞⊞⊞⊞⊞⊞≡≡⊞⊞⊞⊞⊞⊞⊞⊞⊞⊞..R",
      "R.GGGGGGG.PPPPPPPP.GGGGGGG.R",
      "R.GGGGGGG.P..FF..P.GGGGGGG.R",
      "R...........WWWW...........R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'PAKISTAN',   spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'BANGLADESH', spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'MALDIVES',   spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'in_astronomer_aryabhata', name: 'ASTRONOMER ARYA (JAIPUR)', topic: 'MATHEMATICIAN • ZERO & ASTRONOMY', x: 10, y: 6,
        skinColor: '#a16236', hatColor: '#f59e0b', shirtColor: '#fef3c7',
        fact: "ASTRONOMER ARYA: Ancient Indian mathematicians formalized the decimal place-value system and the concept of Zero (0), revolutionizing mathematics and astronomy worldwide!"
      },
      {
        id: 'overworld_copperajah_in', name: 'PALACE COPPERAJAH', topic: 'OVERWORLD POKéMON • ROYAL ELEPHANT', x: 16, y: 11,
        isMonster: true, monsterId: 'copperajah',
        fact: "COPPERAJAH: (Indian elephants use their sensitive trunks—packed with over 40,000 muscles—to drink, lift timber, and greet their herd!)"
      }
    ]
  },

  PAKISTAN: {
    id: 'PAKISTAN',
    name: 'Indus Bastion',
    subtitle: 'E: Everest Ridge • S: Saffron Palace • KARAKORAM & BADSHAHI MINARETS',
    region: 'SOUTH_ASIA',
    theme: { groundA: '#047857', groundB: '#065f46', path: '#fde68a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#4ade80', rock: '#9a3412', rockLight: '#fed7aa', rockDark: '#450a0a' },
    encounters: ['sandshrew', 'hippopotas', 'skarmory', 'medicham', 'rhyhorn', 'lycanroc'],
    waterEncounters: ['barboach', 'buizel', 'goldeen'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..⊟⊟..GGGG......GGGG..⊟⊟..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..⊟⊟.......P..P.......⊟⊟..R",
      "R......PPPPP⊟≡≡⊟PPPPP......R",
      "R..GGGGP....⊟..⊟....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..⊟⊟....⊟⊟..P......R",
      "R......PPPPPPPPPPPPPP⊟⊟....R",
      "R...........PPPPPPPPP║║PPPPE",
      "R...........PPPPPPPPP║║PPPPE",
      "R......PPPPPPPPPPPPPP⊟⊟....R",
      "R..GGGGP....⊟..⊟....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPP⊟≡≡⊟PPPPP......R",
      "R..⊟⊟.......P..P.......⊟⊟..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..⊟⊟..GGGG.⊟≡≡⊟.GGGG..⊟⊟..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      east:  { targetMap: 'NEPAL', spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'INDIA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'pk_archaeologist_tariq', name: 'ARCHAEOLOGIST TARIQ (MOHENJO-DARO)', topic: 'CIVIL ENGINEERING • INDUS VALLEY', x: 10, y: 8,
        skinColor: '#ca8a5b', hatColor: '#047857', shirtColor: '#f8fafc',
        fact: "ARCHAEOLOGIST TARIQ: Over 4,500 years ago, the Indus Valley city of Mohenjo-daro featured grid-planned brick streets, public baths, and covered underground drainage!"
      },
      {
        id: 'overworld_medicham_pk', name: 'KARAKORAM MEDICHAM', topic: 'OVERWORLD POKéMON • K2 SUMMIT', x: 13, y: 11,
        isMonster: true, monsterId: 'medicham',
        fact: "MEDICHAM: (K2 in Pakistan's Karakoram range is the second-highest mountain on Earth at 8,611 meters!)"
      }
    ]
  },

  NEPAL: {
    id: 'NEPAL',
    name: 'Everest Ridge',
    subtitle: 'W: Indus Bastion • E: Thunder Dragon • S: Bengal Delta • HIMALAYAN STUPAS',
    region: 'SOUTH_ASIA',
    theme: { groundA: '#1d4ed8', groundB: '#1e3a8a', path: '#f8fafc', grass: '#0f766e', grassTip: '#5eead4', tree: '#0f172a', treeTop: '#bae6fd', rock: '#475569', rockLight: '#ffffff', rockDark: '#0f172a' },
    encounters: ['snover', 'abomasnow', 'sneasel', 'delibird', 'skarmory', 'cryogonal'],
    waterEncounters: ['seel', 'spheal', 'piplup'],
    rows: [
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII",
      "I..⊠⊠..GGGG......GGGG..⊠⊠..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..⊠⊠.......P..P.......⊠⊠..I",
      "I......PPPPP⊠≡≡⊠PPPPP......I",
      "I..GGGGP....⊠..⊠....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......P..⊠⊠....⊠⊠..P......I",
      "I....⊠⊠PPPPPPPPPPPPPP⊠⊠....I",
      "EPPPP║║PPPPPPPPPPPPPP║║PPPPE",
      "EPPPP║║PPPPPPPPPPPPPP║║PPPPE",
      "I....⊠⊠PPPPPPPPPPPPPP⊠⊠....I",
      "I..GGGGP....⊠..⊠....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......PPPPP⊠≡≡⊠PPPPP......I",
      "I..⊠⊠.......P..P.......⊠⊠..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..⊠⊠..GGGG.⊠≡≡⊠.GGGG..⊠⊠..I",
      "I............PP............I",
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII"
    ],
    exits: {
      west:  { targetMap: 'PAKISTAN',   spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'BHUTAN',     spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'BANGLADESH', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'np_sherpa_tenzing', name: 'MOUNTAINEER PEMBA (KATHMANDU)', topic: 'TECTONICS • HIMALAYAN UPLIFT', x: 10, y: 8,
        skinColor: '#e59866', hatColor: '#dc2626', shirtColor: '#f8fafc',
        fact: "MOUNTAINEER PEMBA: Mount Everest (Sagarmatha) rises 8,848.86 meters above sea level—and still grows a few millimeters every year as the Indian tectonic plate pushes into Eurasia!"
      },
      {
        id: 'overworld_abomasnow_np', name: 'SAGARMATHA ABOMASNOW', topic: 'OVERWORLD POKéMON • ROOF OF THE WORLD', x: 13, y: 11,
        isMonster: true, monsterId: 'abomasnow',
        fact: "ABOMASNOW: (At 8,848 meters, atmospheric pressure is only about one-third of sea level pressure!)"
      }
    ]
  },

  BHUTAN: {
    id: 'BHUTAN',
    name: 'Thunder Dragon',
    subtitle: 'W: Everest Ridge • S: Golden Bagan • CARBON-NEGATIVE MOUNTAIN KINGDOM',
    region: 'SOUTH_ASIA',
    theme: { groundA: '#d97706', groundB: '#b45309', path: '#fef3c7', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#78716c', rockLight: '#fde68a', rockDark: '#451a03' },
    encounters: ['dratini', 'jangmo_o', 'altaria', 'deerling', 'togetic', 'noctowl'],
    waterEncounters: ['buizel', 'ducklett', 'barboach'],
    rows: [
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT",
      "T..⊡⊡..GGGG......GGGG..⊡⊡..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..⊡⊡.......P..P.......⊡⊡..T",
      "T......PPPPP⊡≡≡⊡PPPPP......T",
      "T..GGGGP....⊡..⊡....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..⊡⊡....⊡⊡..P......T",
      "T....⊡⊡PPPPPPPPPPPPPP......T",
      "EPPPP║║PPPPPPPPPP..........T",
      "EPPPP║║PPPPPPPPPP..........T",
      "T....⊡⊡PPPPPPPPPPPPPP......T",
      "T..GGGGP....⊡..⊡....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPP⊡≡≡⊡PPPPP......T",
      "T..⊡⊡.......P..P.......⊡⊡..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..⊡⊡..GGGG.⊡≡≡⊡.GGGG..⊡⊡..T",
      "T............PP............T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      west:  { targetMap: 'NEPAL',   spawnX: 26, spawnY: 9 },
      south: { targetMap: 'MYANMAR', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'bt_ecologist_karma', name: 'ECOLOGIST KARMA (THIMPHU)', topic: 'FORESTRY • CARBON-NEGATIVE NATION', x: 10, y: 8,
        skinColor: '#e59866', hatColor: '#f59e0b', shirtColor: '#dc2626',
        fact: "ECOLOGIST KARMA: Bhutan's constitution mandates that at least 60% of the country remain forested—making Bhutan the world's first carbon-negative nation!"
      },
      {
        id: 'overworld_kommo_o_bt', name: 'DZONG KOMMO-O', topic: 'OVERWORLD POKéMON • THUNDER DRAGON', x: 13, y: 11,
        isMonster: true, monsterId: 'kommo_o',
        fact: "KOMMO-O: (Bhutan is called Druk Yul—'Land of the Thunder Dragon'—for the dramatic storms echoing through its valleys!)"
      }
    ]
  },

  BANGLADESH: {
    id: 'BANGLADESH',
    name: 'Bengal Delta',
    subtitle: 'N: Everest Ridge • W: Saffron Palace • E: Golden Bagan • S(SWIM): Ceylon Mist',
    region: 'SOUTH_ASIA',
    theme: { groundA: '#15803d', groundB: '#166534', path: '#fde68a', grass: '#059669', grassTip: '#34d399', tree: '#064e3b', treeTop: '#10b981', rock: '#57534e', rockLight: '#d6d3d1', rockDark: '#1c1917' },
    encounters: ['lotad', 'mudkip', 'wooper', 'raikou', 'incineroar', 'tropius'],
    waterEncounters: ['mudkip', 'swampert', 'barboach', 'pelipper', 'lotad'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "W..⊢⊢..GGGG..PP..GGGG..⊢⊢..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..⊢⊢.......P..P.......⊢⊢..W",
      "W......PPPPP⊢≡≡⊢PPPPP......W",
      "W..GGGGP....⊢..⊢....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......P..⊢⊢....⊢⊢..P......W",
      "W....⊢⊢PPPPPPPPPPPPPP⊢⊢....W",
      "EPPPP║║PPPPPPPPPPPPPP║║PPPPE",
      "EPPPP║║PPPPPPPPPPPPPP║║PPPPE",
      "W....⊢⊢PPPPPPPPPPPPPP⊢⊢....W",
      "W..GGGGP....⊢..⊢....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPP⊢≡≡⊢PPPPP......W",
      "W..⊢⊢.......P..P.......⊢⊢..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..⊢⊢..GGGG.⊢≡≡⊢.GGGG..⊢⊢..W",
      "W...........WWWW...........W",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'NEPAL',     spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'INDIA',     spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'MYANMAR',   spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'SRI_LANKA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'bd_biologist_nadia', name: 'BIOLOGIST NADIA (SUNDARBANS)', topic: 'WETLAND ECOLOGY • MANGROVE FOREST', x: 10, y: 8,
        skinColor: '#a16236', hatColor: '#15803d', shirtColor: '#dc2626',
        fact: "BIOLOGIST NADIA: The Sundarbans in Bangladesh is the largest mangrove forest on Earth! Mangrove roots filter saltwater and shield coastal villages from tropical cyclones!"
      },
      {
        id: 'overworld_swampert_bd', name: 'DELTA SWAMPERT', topic: 'OVERWORLD POKéMON • GANGES-BRAHMAPUTRA', x: 13, y: 11,
        isMonster: true, monsterId: 'swampert',
        fact: "SWAMPERT: (Over 700 rivers weave through Bangladesh's fertile Bengal Delta!)"
      }
    ]
  },

  MYANMAR: {
    id: 'MYANMAR',
    name: 'Golden Bagan',
    subtitle: 'N: Thunder Dragon • W: Bengal Delta • ANCIENT PAGODAS & IRRAWADDY',
    region: 'SOUTH_ASIA',
    theme: { groundA: '#b45309', groundB: '#92400e', path: '#fef08a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#78350f', rockLight: '#fde68a', rockDark: '#451a03' },
    encounters: ['ekans', 'ho_oh', 'gimmighoul', 'pidgeotto', 'tropius', 'chatot'],
    waterEncounters: ['feebas', 'milotic', 'magikarp', 'goldeen'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..⊣⊣..GGGG..PP..GGGG..⊣⊣..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..⊣⊣.......P..P.......⊣⊣..T",
      "T......PPPPP⊣≡≡⊣PPPPP......T",
      "T..GGGGP....⊣..⊣....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..⊣⊣....⊣⊣..P......T",
      "T....⊣⊣PPPPPPPPPPPPPP......T",
      "EPPPP║║PPPPPPPPPP..........T",
      "EPPPP║║PPPPPPPPPP..........T",
      "T....⊣⊣PPPPPPPPPPPPPP......T",
      "T..GGGGP....⊣..⊣....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPP⊣≡≡⊣PPPPP......T",
      "T..⊣⊣.......P..P.......⊣⊣..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..⊣⊣..GGGG......GGGG..⊣⊣..T",
      "T..........................T",
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'BHUTAN',     spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'BANGLADESH', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'mm_historian_kyaw', name: 'HISTORIAN KYAW (BAGAN)', topic: 'ARCHAEOLOGY • 2,000 PAGODAS', x: 10, y: 8,
        skinColor: '#ca8a5b', hatColor: '#f59e0b', shirtColor: '#fef3c7',
        fact: "HISTORIAN KYAW: Between the 9th and 13th centuries, builders constructed over 10,000 brick temples and pagodas across the plains of Bagan, and more than 2,200 still stand today!"
      },
      {
        id: 'overworld_milotic_mm', name: 'INLE MILOTIC', topic: 'OVERWORLD POKéMON • FLOATING GARDENS', x: 13, y: 11,
        isMonster: true, monsterId: 'milotic',
        fact: "MILOTIC: (On Myanmar's Inle Lake, farmers grow tomatoes on buoyant floating hydroponic gardens woven from water hyacinths!)"
      }
    ]
  },

  MALDIVES: {
    id: 'MALDIVES',
    name: 'Coral Atolls',
    subtitle: 'SWIM EXITS: N-Saffron Palace • E-Ceylon Mist • TURQUOISE LAGOONS',
    region: 'SOUTH_ASIA',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#fef3c7', grass: '#0d9488', grassTip: '#5eead4', tree: '#0f766e', treeTop: '#2dd4bf', rock: '#0e7490', rockLight: '#bae6fd', rockDark: '#083344' },
    encounters: ['corsola', 'mantyke', 'finizen', 'sandygast', 'wingull', 'lumineon'],
    waterEncounters: ['corsola', 'mantine', 'lapras', 'finizen', 'staryu'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..⊤⊤..GGGG⊤≡≡⊤GGGG..⊤⊤..WW",
      "WW......GGGGP..PGGGG..⊤⊤..WW",
      "WW..⊤⊤......P..P......⊤⊤..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....⊤..⊤....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP⊤⊤...WW",
      "WW.....P....PPPP....P║║..WWE",
      "WW.....P....PPPP....P║║..WWE",
      "WW.....PPPPPPPPPPPPPP⊤⊤...WW",
      "WW.GGGGP............P..⊤⊤.WW",
      "WW.GGGGP....⊤..⊤....P..⊤⊤.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........P..P..........WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW.....GGGG......GGGG.....WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'INDIA',     spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'SRI_LANKA', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'mv_marine_amina', name: 'MARINE BIOLOGIST AMINA (MALE)', topic: 'OCEANOGRAPHY • CORAL ATOLLS', x: 10, y: 8,
        skinColor: '#a16236', hatColor: '#0284c7', shirtColor: '#f8fafc',
        fact: "MARINE BIOLOGIST AMINA: The Maldives consists of 26 natural ring-shaped coral atolls and over 1,190 islands—making it the lowest-lying nation on Earth!"
      },
      {
        id: 'overworld_corsola_mv', name: 'ATOLL CORSOLA', topic: 'OVERWORLD POKéMON • BIOLUMINESCENT REEF', x: 13, y: 11,
        isMonster: true, monsterId: 'corsola',
        fact: "CORSOLA: (Bioluminescent dinoflagellate plankton make Maldivian beaches glow electric blue at night when waves disturb them!)"
      }
    ]
  },

  SRI_LANKA: {
    id: 'SRI_LANKA',
    name: 'Ceylon Mist',
    subtitle: 'SWIM EXITS: N-Bengal Delta • W-Coral Atolls • HIGHLAND TEA & SIGIRIYA',
    region: 'SOUTH_ASIA',
    theme: { groundA: '#0f766e', groundB: '#115e59', path: '#fde68a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#4ade80', rock: '#78716c', rockLight: '#e7e5e4', rockDark: '#292524' },
    encounters: ['sinistea', 'polteageist', 'cufant', 'tropius', 'comfey', 'lilligant'],
    waterEncounters: ['corsola', 'wingull', 'horsea', 'finizen'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..⊥⊥..GGGG⊥≡≡⊥GGGG..⊥⊥..WW",
      "WW......GGGGP..PGGGG..⊥⊥..WW",
      "WW..⊥⊥......P..P......⊥⊥..WW",
      "WW.....PPPPP⊥≡≡⊥PPPPP.....WW",
      "WW.GGGGP....⊥..⊥....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW...⊥⊥PPPPPPPPPPPPPP.....WW",
      "EWW..║║P....PPPP....P.....WW",
      "EWW..║║P....PPPP....P.....WW",
      "WW...⊥⊥PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP............P..⊥⊥.WW",
      "WW.GGGGP....⊥..⊥....P..⊥⊥.WW",
      "WW.....PPPPP⊥≡≡⊥PPPPP.....WW",
      "WW..........P..P..........WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW.....GGGG......GGGG.....WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'BANGLADESH', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'MALDIVES',   spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'lk_botanist_rohan', name: 'BOTANIST ROHAN (KANDY)', topic: 'BOTANY • CEYLON TEA & CINNAMON', x: 10, y: 8,
        skinColor: '#784212', hatColor: '#15803d', shirtColor: '#fef3c7',
        fact: "BOTANIST ROHAN: True Cinnamon (Cinnamomum verum) is native to Sri Lanka! Alongside Ceylon tea from misty central highlands, it made the island a jewel of ancient spice routes!"
      },
      {
        id: 'overworld_polteageist_lk', name: 'CEYLON POLTEAGEIST', topic: 'OVERWORLD POKéMON • HIGHLAND TEA', x: 13, y: 11,
        isMonster: true, monsterId: 'polteageist',
        fact: "POLTEAGEIST: (Green, oolong, and black teas all come from the exact same plant—Camellia sinensis—differing only in oxidation!)"
      }
    ]
  }
});

/********************************************************************
 * SOUTH ASIA REGIONAL TRIVIA QUESTION BANK
 ********************************************************************/
const SOUTH_ASIA_QUESTIONS = [
  { type: 'NORMAL', difficulty: 1, q: 'Which iconic white marble mausoleum stands in Agra, India?', options: ['Taj Mahal', 'Colosseum', 'Parthenon', 'Petra'], answer: 0 },
  { type: 'ICE', difficulty: 1, q: 'Which country is home to Mount Everest (Sagarmatha), the highest peak on Earth?', options: ['Nepal', 'Maldives', 'Sri Lanka', 'Bangladesh'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which Himalayan kingdom is famous as the world\'s first carbon-negative nation?', options: ['Bhutan', 'Pakistan', 'Myanmar', 'Maldives'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which South Asian island nation is made up of 26 ring-shaped coral atolls in the Indian Ocean?', options: ['Maldives', 'Nepal', 'Bhutan', 'Pakistan'], answer: 0 },
  { type: 'WATER', difficulty: 1, q: 'Which country is home to the Sundarbans, the largest mangrove forest on Earth?', options: ['Bangladesh', 'Bhutan', 'Nepal', 'Pakistan'], answer: 0 },
  { type: 'GRASS', difficulty: 1, q: 'Which island nation south of India is world-famous for Ceylon tea and true cinnamon?', options: ['Sri Lanka', 'Maldives', 'Myanmar', 'Bhutan'], answer: 0 },
  { type: 'ROCK', difficulty: 1, q: 'Which ancient Indus Valley city in Pakistan featured grid-planned streets and covered drainage?', options: ['Mohenjo-daro', 'Pompeii', 'Machu Picchu', 'Bagan'], answer: 0 },
  { type: 'GROUND', difficulty: 1, q: 'Which country is famous for the ancient plain of Bagan with over 2,200 surviving brick pagodas?', options: ['Myanmar', 'Maldives', 'Nepal', 'Sri Lanka'], answer: 0 }
];
