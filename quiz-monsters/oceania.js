/********************************************************************
 * oceania.js
 * Module 7/10: Oceania Region (8 Areas — Expandable)
 ********************************************************************/

registerWorldMaps({
  AUSTRALIA: {
    id: 'AUSTRALIA',
    name: 'Cinnabar Outback',
    subtitle: 'SWIM EXITS: N-Atoll • S-Fjord • W-Caldera • E-Valley • 2x2 PORTAL',
    region: 'OCEANIA',
    theme: { groundA: '#c2410c', groundB: '#9a3412', path: '#fde68a', grass: '#15803d', grassTip: '#84cc16', tree: '#431407', treeTop: '#22c55e', rock: '#7c2d12', rockLight: '#fdba74', rockDark: '#431407' },
    encounters: ['skorupi', 'gible', 'komala', 'cyclizar', 'heatmor', 'bramblin'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..11..~~~~PPPP~~~~..11..WW",
      "WW..GGGG....P..P....GGGG..WW",
      "WW..GGGGPPPPPPPPPPPPGGGG..WW",
      "WW......P..HHHHHH..P......WW",
      "WW..*1..P..HDDDDH..P..1*..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..~~~~P..PPPPPP..P~~~~..WW",
      "EWW.~~~~P..P....P..P~~~~.WWE",
      "EWW.~~~~P..P....P..P~~~~.WWE",
      "WW..~~~~P..PPPPPP..P~~~~..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..11......P..P......11..WW",
      "WW..GGGG....P..P....GGGG..WW",
      "WW..GGGG..PPPPPPPP..GGGG..WW",
      "WW..11....P......P....11..WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'TUVALU',      spawnX: 13, spawnY: 18 },
      south: { targetMap: 'NEW_ZEALAND', spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'VANUATU',     spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'FIJI',        spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'au_nurse_joy', name: 'NURSE JOY (AUSTRALIA)', topic: 'NURSE • PARTY HEAL', x: 14, y: 7, skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true, fact: "NURSE JOY: G'day and welcome to Cinnabar Outback! Your party is healed! Every island border in Oceania is surrounded by ocean waves, so Surf across the water to explore!" },
      { id: 'overworld_heatran', name: 'MAGMA HEATRAN', topic: 'LEGENDARY POKEMON • ULURU PLUME', x: 20, y: 14, isMonster: true, monsterId: 'heatran', isLegendary: true, fact: "HEATRAN: Grr-gaaah! (Heatran's steel body surges with boiling magma deep beneath the continental crust!)" }
    ]
  },

  NEW_ZEALAND: {
    id: 'NEW_ZEALAND',
    name: 'Mossy Fjord',
    subtitle: 'SWIM EXITS: N-Outback • E-Trench • GEOTHERMAL GEYSERS & MAORI POU',
    region: 'OCEANIA',
    theme: { groundA: '#065f46', groundB: '#047857', path: '#d6d3d1', grass: '#15803d', grassTip: '#4ade80', tree: '#064e3b', treeTop: '#34d399', rock: '#334155', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['starly', 'mareep', 'snover', 'cetoddle', 'frigibax', 'wooloo'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..22..GGGG....GGGG..SS..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..22......P..P......SS..WW",
      "WW......PPPPP..PPPPP......WW",
      "WW..GGGGP...2..2...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......P..PPPPPP..P......WW",
      "WW.........P....P........WWE",
      "WW.........P....P........WWE",
      "WW......PPPPPPPPPPPP......WW",
      "WW..GGGGP...S..S...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..22......P..P......22..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'AUSTRALIA', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'TONGA',     spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'nz_physicist_rutherford', name: 'ERNEST RUTHERFORD', topic: 'NUCLEAR PHYSICIST • ATOMIC NUCLEUS', x: 11, y: 8, skinColor: '#fed7aa', hatColor: '#1e3a8a', shirtColor: '#bae6fd', fact: "ERNEST RUTHERFORD: Born in Nelson, New Zealand! My gold foil alpha-scattering experiment proved that an atom is mostly empty space with a tiny, dense, positively charged nucleus!" }
    ]
  },

  TUVALU: {
    id: 'TUVALU',
    name: 'Celadon Atoll',
    subtitle: 'SWIM EXITS: S-Outback • W-Strait • E-Lagoon',
    region: 'OCEANIA',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#fef08a', grass: '#0d9488', grassTip: '#5eead4', tree: '#15803d', treeTop: '#4ade80', rock: '#38bdf8', rockLight: '#e0f2fe', rockDark: '#0369a1' },
    encounters: ['finneon', 'shellos', 'wishiwashi', 'pincurchin'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWW3333WWWWWWWWWWWW",
      "WWWWWWWWWWWWPPPPWWWWWWWWWWWW",
      "WWWWWWWWWWWWPPPPWWWWWWWWWWWW",
      "WWWWWWWWWWWGGPPPWWWWWWWWWWWW",
      "WWWWWWWWWWWGGPPPWWWWWWWWWWWW",
      "WWWWWWWWWWWWPPPPWWWWWWWWWWWW",
      "WWWWWWWWWWWWPPPPWWWWWWWWWWWW",
      "EWWWWWWWWWWWPPPPWWWWWWWWWWWE",
      "EWWWWWWWWWWWPPPPWWWWWWWWWWWE",
      "WWWWWWWWWWWWPPPPWWWWWWWWWWWW",
      "WWWWWWWWWWWPPGGGWWWWWWWWWWWW",
      "WWWWWWWWWWWPPGGGWWWWWWWWWWWW",
      "WWWWWWWWWWWWPPPPWWWWWWWWWWWW",
      "WWWWWWWWWWWWPPPPWWWWWWWWWWWW",
      "WWWWWWWWWWWW3333WWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      south: { targetMap: 'AUSTRALIA',       spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'SOLOMON_ISLANDS', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'SAMOA',           spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'tv_climatologist_teafa', name: 'WALKER TEAFA (FUNAFUTI)', topic: 'CLIMATOLOGIST • ATOLL ELEVATION', x: 12, y: 8, skinColor: '#ca8a5b', hatColor: '#0284c7', shirtColor: '#fef08a', fact: "WALKER TEAFA: You can walk across narrow Funafuti Atoll from the southern tip to the northern tip! Coral atolls average under 2 meters above sea level, making tide gauge monitoring vital!" },
      { id: 'overworld_manaphy', name: 'PRINCE MANAPHY', topic: 'LEGENDARY POKEMON • LAGOON HEART', x: 13, y: 4, isMonster: true, monsterId: 'manaphy', isLegendary: true, fact: "MANAPHY: Mana-phy! (Born on the warm tropical seafloor, Manaphy's body is 80% pure ocean water!)" },
      { id: 'overworld_phione', name: 'SEA DRIFT PHIONE', topic: 'LEGENDARY POKEMON • WARM CURRENTS', x: 14, y: 4, isMonster: true, monsterId: 'phione', isLegendary: true, fact: "PHIONE: Phio-ne! (Phione inflates the flotation sac on its head to drift along warm ocean currents right beside Manaphy!)" }
    ]
  },

  SAMOA: {
    id: 'SAMOA',
    name: 'Beryl Lagoon',
    subtitle: 'SWIM EXITS: W-Atoll • S-Valley • OPEN-AIR FALES & OCEAN TRENCH',
    region: 'OCEANIA',
    theme: { groundA: '#0d9488', groundB: '#0f766e', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['mareanie', 'frillish', 'veluza', 'pansear'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..44..GGGG....GGGG..44..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..44......P..P......44..WW",
      "WW......PPPPP..PPPPP......WW",
      "WW..GGGGP...4..4...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "EWW.........PPPP..........WW",
      "EWW.........PPPP..........WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..GGGGP...l..l...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..44......P..P......44..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      west:  { targetMap: 'TUVALU', spawnX: 26, spawnY: 9 },
      south: { targetMap: 'FIJI',   spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'ws_navigator_tupaia', name: 'WAYFINDER TUPAIA', topic: 'POLYNESIAN CELESTIAL NAVIGATION', x: 12, y: 8, skinColor: '#ca8a5b', hatColor: '#dc2626', shirtColor: '#fef08a', fact: "WAYFINDER TUPAIA: Polynesian navigators crossed thousands of kilometers of open Pacific Ocean by reading zenith star paths, ocean swell refraction patterns off islands, and seabird flight vectors!" }
    ]
  },

  FIJI: {
    id: 'FIJI',
    name: 'Orchid Valley',
    subtitle: 'SWIM EXITS: N-Lagoon • W-Outback • S-Trench',
    region: 'OCEANIA',
    theme: { groundA: '#0369a1', groundB: '#0284c7', path: '#fef08a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#4ade80', rock: '#d946ef', rockLight: '#f5d0fe', rockDark: '#701a75' },
    encounters: ['carnivine', 'pikipek', 'bounsweet', 'jangmo_o'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..55..GGGG....GGGG..KK..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..55......P..P......KK..WW",
      "WW......PPPPP..PPPPP......WW",
      "WW..GGGGP...5..5...PGGGG..WW",
      "WW..GGGGP..FFFFFF..PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "EWW.........PPPP..........WW",
      "EWW.........PPPP..........WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..GGGGP...K..K...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..55......P..P......KK..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'SAMOA',     spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'AUSTRALIA', spawnX: 26, spawnY: 9 },
      south: { targetMap: 'TONGA',     spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'fj_botanist_nadi', name: 'GUIDE RATU (NADI)', topic: 'BOTANIST • SLEEPING GIANT ORCHIDS & KUATA', x: 12, y: 8, skinColor: '#784212', hatColor: '#16a34a', shirtColor: '#dcfce7', fact: "GUIDE RATU: Bula from Nadi, the Fiji Culture Village, the Garden of the Sleeping Giant, and Barefoot Kuata Island! Over 2,000 orchid hybrids thrive in our humid tropical foothills while reef sharks patrol the Kuata channels!" },
      { id: 'overworld_shaymin', name: 'GRATITUDE SHAYMIN', topic: 'LEGENDARY POKEMON • ORCHID BLOOM', x: 14, y: 7, isMonster: true, monsterId: 'shaymin', isLegendary: true, fact: "SHAYMIN: Shay-min! (Shaymin absorbs airborne toxins in the Garden of the Sleeping Giant and bursts them into fragrant Gracidea flowers!)" }
    ]
  },

  TONGA: {
    id: 'TONGA',
    name: 'Midnight Trench',
    subtitle: 'SWIM EXITS: N-Valley • W-Fjord • HUMPBACK WHALES & FIRE DANCES',
    region: 'OCEANIA',
    theme: { groundA: '#1e3a8a', groundB: '#1d4ed8', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#d6d3d1', rockLight: '#f5f5f4', rockDark: '#57534e' },
    encounters: ['wailmer', 'inkay', 'dhelmise', 'bombirdier', 'drifloon'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..66..GGGG....GGGG..66..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..66......P..P......66..WW",
      "WW......PPPPP..PPPPP......WW",
      "WW..GGGGP...6..6...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "EWW.........PPPP..........WW",
      "EWW.........PPPP..........WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..GGGGP...L..L...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..66......P..P......66..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'FIJI',        spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'NEW_ZEALAND', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      { id: 'to_cetologist_sione', name: 'CETOLOGIST SIONE', topic: 'MARINE BIOLOGIST • HUMPBACK WHALES & FIRE DANCE', x: 12, y: 8, skinColor: '#ca8a5b', hatColor: '#dc2626', shirtColor: '#fee2e2', fact: "CETOLOGIST SIONE: Malo e lelei! Every winter, Antarctic Humpback Whales (Megaptera novaeangliae) migrate to Tonga's warm, predator-free coral waters to calve—and at night we spin flaming Me'etu'upaki fire-dance torches!" }
    ]
  },

  VANUATU: {
    id: 'VANUATU',
    name: 'Ashen Caldera',
    subtitle: 'SWIM EXITS: N-Strait • E-Outback • TANNA ACTIVE VOLCANO',
    region: 'OCEANIA',
    theme: { groundA: '#450a0a', groundB: '#7f1d1d', path: '#fca5a5', grass: '#15803d', grassTip: '#f97316', tree: '#1c1917', treeTop: '#dc2626', rock: '#44403c', rockLight: '#f97316', rockDark: '#1c1917' },
    encounters: ['slugma', 'larvesta', 'salandit', 'turtonator'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..77..GGGG....GGGG..LL..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..77......P..P......LL..WW",
      "WW......PPPPP..PPPPP......WW",
      "WW..GGGGP...7..7...PGGGG..WW",
      "WW..GGGGP...LLLL...PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..........PPPP.........WWE",
      "WW..........PPPP.........WWE",
      "WW......PPPPPPPPPPPP......WW",
      "WW..GGGGP...7..7...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..77......P..P......LL..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'SOLOMON_ISLANDS', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'AUSTRALIA',       spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'vu_volcanologist_tanna', name: 'VOLCANOLOGIST TARI (TANNA)', topic: 'VOLCANOLOGIST • MOUNT YASUR & NAGHOL', x: 12, y: 8, skinColor: '#5c3317', hatColor: '#ea580c', shirtColor: '#fed7aa', fact: "VOLCANOLOGIST TARI: From Port Vila and Pentecost land-diving vines to Tanna Island! Walking right up to the rim of active Mount Yasur lets you feel shockwaves from Strombolian lava fountains erupting every few minutes!" }
    ]
  },

  SOLOMON_ISLANDS: {
    id: 'SOLOMON_ISLANDS',
    name: 'Malachite Strait',
    subtitle: 'SWIM EXITS: E-Atoll • S-Caldera • DOUBLE-BARRIER REEF LAGOON',
    region: 'OCEANIA',
    theme: { groundA: '#047857', groundB: '#0284c7', path: '#fef08a', grass: '#15803d', grassTip: '#4ade80', tree: '#064e3b', treeTop: '#34d399', rock: '#0369a1', rockLight: '#67e8f9', rockDark: '#0c4a6e' },
    encounters: ['tirtouga', 'binacle', 'wiglett', 'klawf'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..88..GGGG....GGGG..KK..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..88......P..P......KK..WW",
      "WW......PPPPP..PPPPP......WW",
      "WW..GGGGP...8..8...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..........PPPP.........WWE",
      "WW..........PPPP.........WWE",
      "WW......PPPPPPPPPPPP......WW",
      "WW..GGGGP...K..K...PGGGG..WW",
      "WW..GGGGP..........PGGGG..WW",
      "WW......PPPPPPPPPPPP......WW",
      "WW..88......P..P......KK..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      east:  { targetMap: 'TUVALU',  spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'VANUATU', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'sb_ecologist_marovo', name: 'ECOLOGIST GIDEON', topic: 'MARINE ECOLOGIST • MAROVO LAGOON', x: 12, y: 8, skinColor: '#5c3317', hatColor: '#0284c7', shirtColor: '#bae6fd', fact: "ECOLOGIST GIDEON: Marovo Lagoon in the Solomon Islands is the largest saltwater double-barrier reef lagoon in the world, sheltering bioluminescent corals and giant clams!" }
    ]
  }
});