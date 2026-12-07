/********************************************************************
 * antarctica.js
 * Module 9/10: Antarctica Region (5 Areas — Expandable)
 ********************************************************************/

registerWorldMaps({
  PARADISE_BAY: {
    id: 'PARADISE_BAY',
    name: 'Paradise Bay',
    subtitle: 'N: Passage • S: Dome • W: Pack • E: Shelf • 2x2 PORTAL',
    region: 'ANTARCTICA',
    theme: { groundA: '#bae6fd', groundB: '#7dd3fc', path: '#f0f9ff', grass: '#0284c7', grassTip: '#e0f2fe', tree: '#0f172a', treeTop: '#38bdf8', rock: '#0369a1', rockLight: '#e0f2fe', rockDark: '#0c4a6e' },
    encounters: ['spheal', 'delibird', 'castform', 'pachirisu', 'stantler', 'shinx', 'stunky'],
    rows: [
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII",
      "I..IIII..PPPPPPPPPP..IIII..I",
      "I.GGGGGG.P..HHHH..P.GGGGGG.I",
      "I.GGGGGG.P..HDDH..P.GGGGGG.I",
      "I........P........P........I",
      "I..IIII..PPPPPPPPPP..IIII..I",
      "I........P........P........I",
      "I.GGGGGG.P.PPPPPP.P.GGGGGG.I",
      "I........P.P....P.P........I",
      "EPPPPPPPPP.P....P.PPPPPPPPPE",
      "EPPPPPPPPP.P....P.PPPPPPPPPE",
      "I........P.PPPPPP.P........I",
      "IWWWWWWWWP........PWWWWWWWWI",
      "IWWWWWWWWBBBBBBBBBBWWWWWWWWI",
      "IWWWWWWWWPPPPPPPPPPWWWWWWWWI",
      "I..IIII......PP......IIII..I",
      "I.GGGGGGG.PPPPPPPP.GGGGGGG.I",
      "I.GGGGGGG.P......P.GGGGGGG.I",
      "I.........P..PP..P.........I",
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII"
    ],
    exits: {
      north: { targetMap: 'DRAKE_ICEBERG', spawnX: 13, spawnY: 18 },
      south: { targetMap: 'VOSTOK_DOME',   spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'WEDDELL_PACK',  spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'ROSS_SHELF',    spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'aq_nurse_joy', name: 'NURSE JOY (PARADISE BAY)', topic: 'EXPEDITION NURSE • PARTY HEAL', x: 14, y: 4, skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true, fact: "NURSE JOY: Welcome to Paradise Bay Research Hub in the heart of Antarctica! I've warmed and healed your entire party! Watch out—Ultra Wormholes have opened across Antarctica, and the Ultra Beasts respawn every time you re-enter an area!" },
      { id: 'chef_country_aq', name: 'CHEF ROALD (ANTARCTICA)', topic: 'EXPEDITION CHEF • PEMMICAN & HOOSH STEW', x: 10, y: 5, skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', fact: "CHEF ROALD: At Paradise Bay Station, our high-calorie polar ration is Polar Hoosh! We melt glacier ice and simmer Pemmican (dried lean beef pounded with rendered suet fat and dried cranberries) with crushed sledging biscuits and butter to fuel 5,000-calorie polar treks!" },
      { id: 'ub_nihilego_paradise', name: 'UB-01 NIHILEGO', topic: 'ULTRA BEAST • PARASITE GLASS', x: 20, y: 7, isMonster: true, monsterId: 'nihilego', isLegendary: true, isUltraBeast: true, fact: "NIHILEGO: Vwooo-shhh! (UB-01 Nihilego drifts out of an Ultra Wormhole above Paradise Bay! It respawns whenever you re-enter the bay!)" },
      { id: 'ub_celesteela_paradise', name: 'UB-04 CELESTEELA', topic: 'ULTRA BEAST • BLASTER ROCKET', x: 7, y: 7, isMonster: true, monsterId: 'celesteela', isLegendary: true, isUltraBeast: true, fact: "CELESTEELA: Zzz-booom! (UB-04 Celesteela towers over the glacier! It respawns whenever you re-enter the bay!)" }
    ]
  },

  DRAKE_ICEBERG: {
    id: 'DRAKE_ICEBERG',
    name: 'Drake Passage',
    subtitle: 'S: Bay • CIRCUMPOLAR CURRENT & ULTRA BEAST PHEROMOSA',
    region: 'ANTARCTICA',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#e0f2fe', grass: '#075985', grassTip: '#7dd3fc', tree: '#0f172a', treeTop: '#38bdf8', rock: '#bae6fd', rockLight: '#ffffff', rockDark: '#0284c7' },
    encounters: ['lapras', 'vanillite', 'lileep', 'anorith', 'wobbuffet', 'dreepy'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "W..II..GGGG......GGGG..II..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..II.......P..P.......II..W",
      "W......PPPPPP..PPPPPP......W",
      "W..GGGGP....I..I....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......P..II....II..P......W",
      "W......PPPPPPPPPPPPPP......W",
      "W...........PPPP...........W",
      "W...........PPPP...........W",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....I..I....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPPPPPPPPPP......W",
      "W..II.......P..P.......II..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..II..GGGG..PP..GGGG..II..W",
      "W............PP............W",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      south: { targetMap: 'PARADISE_BAY', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'ub_pheromosa_drake', name: 'UB-02 PHEROMOSA', topic: 'ULTRA BEAST • LIGHTNING AGILITY', x: 13, y: 8, isMonster: true, monsterId: 'pheromosa', isLegendary: true, isUltraBeast: true, fact: "PHEROMOSA: Shhh-riii! (UB-02 Beauty darts across the icebergs at 120 mph! It respawns whenever you re-enter this area!)" }
    ]
  },

  WEDDELL_PACK: {
    id: 'WEDDELL_PACK',
    name: 'Weddell Pack',
    subtitle: 'E: Bay • ABYSSAL BOTTOM WATER & ULTRA BEAST BUZZWOLE',
    region: 'ANTARCTICA',
    theme: { groundA: '#7dd3fc', groundB: '#38bdf8', path: '#f8fafc', grass: '#0369a1', grassTip: '#bae6fd', tree: '#0f172a', treeTop: '#7dd3fc', rock: '#0284c7', rockLight: '#e0f2fe', rockDark: '#0c4a6e' },
    encounters: ['snorunt', 'swinub', 'snom', 'pineco', 'whismur', 'makuhita', 'toxtricity'],
    rows: [
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII",
      "I..II..GGGG......GGGG..II..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..II.......P..P.......II..I",
      "I......PPPPPP..PPPPPP......I",
      "I..GGGGP....I..I....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......P..II....II..P......I",
      "I......PPPPPPPPPPPPPP......I",
      "I...........PPPPPPPPPPPPPPPE",
      "I...........PPPPPPPPPPPPPPPE",
      "I......PPPPPPPPPPPPPP......I",
      "I..GGGGP....I..I....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......PPPPPPPPPPPPPP......I",
      "I..II.......P..P.......II..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..II..GGGG......GGGG..II..I",
      "I..........................I",
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII"
    ],
    exits: {
      east: { targetMap: 'PARADISE_BAY', spawnX: 1, spawnY: 9 }
    },
    npcs: [
      { id: 'ub_buzzwole_weddell', name: 'UB-02 BUZZWOLE', topic: 'ULTRA BEAST • ABSORPTION', x: 13, y: 8, isMonster: true, monsterId: 'buzzwole', isLegendary: true, isUltraBeast: true, fact: "BUZZWOLE: Bzzz-flex! (UB-02 Absorption flexes its swollen muscles on the pack ice! It respawns whenever you re-enter this area!)" }
    ]
  },

  ROSS_SHELF: {
    id: 'ROSS_SHELF',
    name: 'Ross Shelf',
    subtitle: 'W: Bay • TABULAR GLACIER & ULTRA BEASTS XURKITREE & KARTANA',
    region: 'ANTARCTICA',
    theme: { groundA: '#e0f2fe', groundB: '#bae6fd', path: '#ffffff', grass: '#0284c7', grassTip: '#7dd3fc', tree: '#0f172a', treeTop: '#38bdf8', rock: '#0369a1', rockLight: '#f0f9ff', rockDark: '#0c4a6e' },
    encounters: ['sneasel', 'snover', 'jynx', 'eiscue', 'rotom', 'litwick', 'gothita', 'impidimp'],
    rows: [
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII",
      "I..II..GGGG......GGGG..II..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..II.......P..P.......II..I",
      "I......PPPPPP..PPPPPP......I",
      "I..GGGGP....I..I....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......P..II....II..P......I",
      "I......PPPPPPPPPPPPPP......I",
      "EPPPPPPPPPPPPPPPP..........I",
      "EPPPPPPPPPPPPPPPP..........I",
      "I......PPPPPPPPPPPPPP......I",
      "I..GGGGP....I..I....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......PPPPPPPPPPPPPP......I",
      "I..II.......P..P.......II..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..II..GGGG......GGGG..II..I",
      "I..........................I",
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII"
    ],
    exits: {
      west: { targetMap: 'PARADISE_BAY', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      { id: 'ub_xurkitree_ross', name: 'UB-03 XURKITREE', topic: 'ULTRA BEAST • HIGH VOLTAGE', x: 11, y: 8, isMonster: true, monsterId: 'xurkitree', isLegendary: true, isUltraBeast: true, fact: "XURKITREE: Zzzt-krack! (UB-03 Lighting discharges 1,000,000 volts into the ice shelf! It respawns whenever you re-enter this area!)" },
      { id: 'ub_kartana_ross', name: 'UB-04 KARTANA', topic: 'ULTRA BEAST • ORIGAMI BLADE', x: 16, y: 8, isMonster: true, monsterId: 'kartana', isLegendary: true, isUltraBeast: true, fact: "KARTANA: Shing-shing! (UB-04 Blade's paper-thin edges slice through glacial ice! It respawns whenever you re-enter this area!)" }
    ]
  },

  VOSTOK_DOME: {
    id: 'VOSTOK_DOME',
    name: 'Vostok Dome',
    subtitle: 'N: Bay • ICE CORE ARCHIVE & ULTRA BEAST GUZZLORD',
    region: 'ANTARCTICA',
    theme: { groundA: '#0f172a', groundB: '#1e293b', path: '#7dd3fc', grass: '#0369a1', grassTip: '#38bdf8', tree: '#020617', treeTop: '#a855f7', rock: '#334155', rockLight: '#bae6fd', rockDark: '#0f172a' },
    encounters: ['bergmite', 'cryogonal', 'amaura', 'spiritomb', 'shuppet', 'duskull', 'deino'],
    rows: [
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII",
      "I..AA..GGGG..PP..GGGG..AA..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..AA.......P..P.......AA..I",
      "I......PPPPPP..PPPPPP......I",
      "I..GGGGP....A..A....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......P..AA....AA..P......I",
      "I......PPPPPPPPPPPPPP......I",
      "I...........PPPP...........I",
      "I...........PPPP...........I",
      "I......PPPPPPPPPPPPPP......I",
      "I..GGGGP....I..I....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......PPPPPPPPPPPPPP......I",
      "I..AA.......P..P.......AA..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..AA..GGGG......GGGG..AA..I",
      "I..........................I",
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII"
    ],
    exits: {
      north: { targetMap: 'PARADISE_BAY', spawnX: 13, spawnY: 18 }
    },
    npcs: [
      { id: 'ub_guzzlord_vostok', name: 'UB-05 GUZZLORD', topic: 'ULTRA BEAST • GLUTTONY', x: 13, y: 8, isMonster: true, monsterId: 'guzzlord', isLegendary: true, isUltraBeast: true, fact: "GUZZLORD: Gaaah-gulp! (UB-05 Glutton devours entire mountains of subglacial ice! It respawns whenever you re-enter this area!)" }
    ]
  }
});