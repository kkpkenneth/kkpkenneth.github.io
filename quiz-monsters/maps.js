/********************************************************************
 * maps.js
 * 77 Areas across 8 World Regions:
 * - Chroma Archipelago (25), East Asia (8), West Europe (8),
 *   North America (8), Southern Africa (8), Oceania (8),
 *   South America (7), Antarctica (5)
 * - 4 Corner Areas (TUNDRA, ZONE, OCEAN, BADLANDS)
 *   and NORTH_KOREA are detached and accessible ONLY via Fly.
 * - All 17 Island Nations are surrounded by water (W) and require Surf.
 * - Regional Water & Deep-Sea Encounters divided across all 8 worlds.
 ********************************************************************/

const MAP_COLS = 28;
const MAP_ROWS = 20;
const TILE_SIZE = 32;

// 1. Chroma Archipelago (Original Region - 5x5 Grand Map = 25 Walkable Areas)
const OG_REGION_FULL_NAME = 'CHROMA ARCHIPELAGO';

const GRAND_MAP_5X5_GRID = [
  ['TUNDRA',    'TAIGA',  'CLIFF',    'LAKE',     'ZONE'],
  ['CAVE',      'PINES',  'MOUNTAIN', 'DESERT',   'TOWN'],
  ['SHRUBLAND', 'FOREST', 'VILLAGE',  'SAVANNA',  'GEYSER'],
  ['JUNGLE',    'SWAMP',  'COAST',    'REEF',     'VOLCANO'],
  ['OCEAN',     'WOODS',  'ABYSS',    'DISTRICT', 'BADLANDS']
];

const OG_REGION_AREA_NAMES = {
  TUNDRA:    'Onyx Tundra',
  TAIGA:     'Azure Taiga',
  CLIFF:     'Cyan Cliff',
  LAKE:      'Indigo Lake',
  ZONE:      'Neon Zone',
  CAVE:      'Magenta Cave',
  PINES:     'Cobalt Pines',
  MOUNTAIN:  'Slate Mountain',
  DESERT:    'Amber Desert',
  TOWN:      'Gray Town',
  SHRUBLAND: 'Fuchsia Shrubland',
  FOREST:    'Teal Forest',
  VILLAGE:   'Beige Village',
  SAVANNA:   'Scarlet Savanna',
  GEYSER:    'Silver Geyser',
  JUNGLE:    'Jade Jungle',
  SWAMP:     'Emerald Swamp',
  COAST:     'Golden Coast',
  REEF:      'Bronze Reef',
  VOLCANO:   'Crimson Volcano',
  OCEAN:     'Sapphire Ocean',
  WOODS:     'Purple Woods',
  ABYSS:     'Navy Abyss',
  DISTRICT:  'Obsidian District',
  BADLANDS:  'Ruby Badlands'
};

// 2. East Asia Region 3x3 Grand Map (8 Areas)
const EAST_ASIA_MAP_GRID = [
  ['NORTH_KOREA', 'MONGOLIA',  'SOUTH_KOREA'],
  [null,          'CHINA',     'JAPAN'],
  ['MACAU',       'HONG_KONG', 'TAIWAN']
];

const EAST_ASIA_MAP_IDS = new Set([
  'HONG_KONG', 'MACAU', 'CHINA', 'TAIWAN', 'JAPAN', 'SOUTH_KOREA', 'MONGOLIA', 'NORTH_KOREA'
]);

// 3. West Europe Region 3x3 Grand Map (8 Areas)
const WEST_EUROPE_MAP_GRID = [
  ['IRELAND',  'UK',     'NETHERLANDS'],
  [null,       'FRANCE', 'BELGIUM'],
  ['PORTUGAL', 'SPAIN',  'GERMANY']
];

const WEST_EUROPE_MAP_IDS = new Set([
  'UK', 'FRANCE', 'SPAIN', 'PORTUGAL', 'IRELAND', 'GERMANY', 'NETHERLANDS', 'BELGIUM'
]);

// 4. North America 3x3 Grand Map (8 Areas)
const NORTH_AMERICA_MAP_GRID = [
  ['JAMAICA', 'CANADA', 'BAHAMAS'],
  ['CUBA',    'USA',    'HAITI'],
  [null,      'MEXICO', 'DOMINICAN_REPUBLIC']
];

const NORTH_AMERICA_MAP_IDS = new Set([
  'CANADA', 'USA', 'MEXICO', 'CUBA', 'HAITI', 'JAMAICA', 'BAHAMAS', 'DOMINICAN_REPUBLIC'
]);

// 5. Southern Africa 3x3 Grand Map (8 Countries)
const SOUTHERN_AFRICA_MAP_GRID = [
  [null,           'ZAMBIA',   'MOZAMBIQUE'],
  ['NAMIBIA',      'BOTSWANA', 'ZIMBABWE'],
  ['SOUTH_AFRICA', 'LESOTHO',  'ESWATINI']
];

const SOUTHERN_AFRICA_MAP_IDS = new Set([
  'SOUTH_AFRICA', 'LESOTHO', 'ESWATINI', 'MOZAMBIQUE', 'ZIMBABWE', 'ZAMBIA', 'BOTSWANA', 'NAMIBIA'
]);

// 6. Oceania 3x3 Grand Map (8 Countries)
const OCEANIA_MAP_GRID = [
  ['SOLOMON_ISLANDS', 'TUVALU',      'SAMOA'],
  ['VANUATU',         'AUSTRALIA',   'FIJI'],
  [null,              'NEW_ZEALAND', 'TONGA']
];

const OCEANIA_MAP_IDS = new Set([
  'AUSTRALIA', 'NEW_ZEALAND', 'TUVALU', 'SAMOA', 'FIJI', 'TONGA', 'VANUATU', 'SOLOMON_ISLANDS'
]);

// 7. South America 3x3 Grand Map (7 Countries)
const SOUTH_AMERICA_MAP_GRID = [
  ['ECUADOR', 'PERU',      null],
  ['BOLIVIA', 'PARAGUAY',  null],
  ['CHILE',   'ARGENTINA', 'URUGUAY']
];

const SOUTH_AMERICA_MAP_IDS = new Set([
  'ECUADOR', 'PERU', 'BOLIVIA', 'PARAGUAY', 'CHILE', 'ARGENTINA', 'URUGUAY'
]);

// 8. Antarctica Separate 3x3 Grand Map (5 Areas)
const ANTARCTICA_MAP_GRID = [
  [null,           'DRAKE_ICEBERG', null],
  ['WEDDELL_PACK', 'PARADISE_BAY',  'ROSS_SHELF'],
  [null,           'VOSTOK_DOME',   null]
];

const ANTARCTICA_MAP_IDS = new Set([
  'PARADISE_BAY', 'DRAKE_ICEBERG', 'WEDDELL_PACK', 'ROSS_SHELF', 'VOSTOK_DOME'
]);

// All 17 Island Nations (surrounded by water; accessible only after Surf is unlocked)
const ISLAND_NATION_MAP_IDS = new Set([
  // East Asia
  'TAIWAN', 'JAPAN',
  // West Europe
  'UK', 'IRELAND',
  // North America / Caribbean
  'BAHAMAS', 'CUBA', 'JAMAICA', 'HAITI', 'DOMINICAN_REPUBLIC',
  // Oceania
  'AUSTRALIA', 'NEW_ZEALAND', 'TUVALU', 'SAMOA', 'FIJI', 'TONGA', 'VANUATU', 'SOLOMON_ISLANDS'
]);

const ULTRA_BEAST_IDS = new Set([
  'nihilego', 'buzzwole', 'pheromosa', 'xurkitree', 'celesteela', 'kartana', 'guzzlord'
]);

const DEEP_SEA_MAP_IDS = new Set([
  'ABYSS', 'OCEAN', 'TONGA', 'DRAKE_ICEBERG', 'WEDDELL_PACK',
  'ROSS_SHELF', 'MOZAMBIQUE', 'BAHAMAS', 'PORTUGAL', 'SOLOMON_ISLANDS', 'TUVALU'
]);

const FRESHWATER_ONLY_FISH_IDS = new Set([
  'magikarp', 'feebas', 'goldeen', 'poliwag', 'lotad', 'tympole',
  'barboach', 'corphish', 'wooper', 'psyduck', 'totodile', 'mudkip',
  'piplup', 'oshawott', 'froakie', 'buizel', 'panpour', 'ducklett', 'bidoof', 'chewtle', 'tadbulb'
]);

const FALLBACK_AREA_META = {
  VILLAGE:            { name: 'Beige Village',      bg: '#d6b37c' },

  // East Asia
  HONG_KONG:          { name: 'Ivory Metro',        bg: '#1e293b' },
  MACAU:              { name: 'Gilded Casino',      bg: '#064e3b' },
  CHINA:              { name: 'Vermilion Wall',     bg: '#7f1d1d' },
  TAIWAN:             { name: 'Viridian Isle',      bg: '#065f46' },
  JAPAN:              { name: 'Monster Island',     bg: '#4c1d95' },
  SOUTH_KOREA:        { name: 'Electric Plaza',     bg: '#1e1b4b' },
  MONGOLIA:           { name: 'Khaki Steppe',       bg: '#ca8a04' },
  NORTH_KOREA:        { name: 'Granite Monolith',   bg: '#334155' },

  // West Europe
  UK:                 { name: 'Royal Wharf',        bg: '#1e293b' },
  IRELAND:            { name: 'Clover Causeway',    bg: '#14532d' },
  FRANCE:             { name: 'Lavender Fields',    bg: '#4c1d95' },
  GERMANY:            { name: 'Charcoal Glade',     bg: '#1e293b' },
  SPAIN:              { name: 'Saffron Sierra',     bg: '#b45309' },
  PORTUGAL:           { name: 'Cerulean Harbor',    bg: '#0369a1' },
  NETHERLANDS:        { name: 'Tangerine Polder',   bg: '#047857' },
  BELGIUM:            { name: 'Copper Square',      bg: '#334155' },

  // North America
  CANADA:             { name: 'Maple Boreal',       bg: '#7f1d1d' },
  USA:                { name: 'Rust Canyon',        bg: '#1e3a8a' },
  MEXICO:             { name: 'Ochre Pyramid',      bg: '#b45309' },
  BAHAMAS:            { name: 'Turquoise Cay',      bg: '#0284c7' },
  CUBA:               { name: 'Coral Malecon',      bg: '#0f766e' },
  JAMAICA:            { name: 'Verdant Ridge',      bg: '#14532d' },
  HAITI:              { name: 'Maroon Peak',        bg: '#1e3a8a' },
  DOMINICAN_REPUBLIC: { name: 'Topaz Cove',         bg: '#0369a1' },

  // Southern Africa
  SOUTH_AFRICA:       { name: 'Terracotta Mesa',    bg: '#065f46' },
  LESOTHO:            { name: 'Cloudy Plateau',     bg: '#1e3a8a' },
  ESWATINI:           { name: 'Olive Crag',         bg: '#3f6212' },
  BOTSWANA:           { name: 'Aqua Delta',         bg: '#0284c7' },
  NAMIBIA:            { name: 'Sienna Dunes',       bg: '#c2410c' },
  ZIMBABWE:           { name: 'Basalt Ruins',       bg: '#57534e' },
  ZAMBIA:             { name: 'Misty Falls',        bg: '#0f766e' },
  MOZAMBIQUE:         { name: 'Lapis Shoal',        bg: '#0369a1' },

  // Oceania
  AUSTRALIA:          { name: 'Cinnabar Outback',   bg: '#c2410c' },
  NEW_ZEALAND:        { name: 'Mossy Fjord',        bg: '#065f46' },
  TUVALU:             { name: 'Celadon Atoll',      bg: '#0284c7' },
  SAMOA:              { name: 'Beryl Lagoon',       bg: '#0d9488' },
  FIJI:               { name: 'Orchid Valley',      bg: '#0369a1' },
  TONGA:              { name: 'Midnight Trench',    bg: '#1e3a8a' },
  VANUATU:            { name: 'Ashen Caldera',      bg: '#7f1d1d' },
  SOLOMON_ISLANDS:    { name: 'Malachite Strait',   bg: '#047857' },

  // South America
  ECUADOR:            { name: 'Chartreuse Haven',   bg: '#065f46' },
  PERU:               { name: 'Quartz Sanctuary',   bg: '#57534e' },
  BOLIVIA:            { name: 'Alabaster Flats',    bg: '#0284c7' },
  PARAGUAY:           { name: 'Sage Wetlands',      bg: '#14532d' },
  CHILE:              { name: 'Starlight Basin',    bg: '#7c2d12' },
  ARGENTINA:          { name: 'Glacial Pampas',     bg: '#0284c7' },
  URUGUAY:            { name: 'Pearl Estuary',      bg: '#0369a1' },

  // Antarctica
  PARADISE_BAY:       { name: 'Paradise Bay',       bg: '#0284c7' },
  DRAKE_ICEBERG:      { name: 'Drake Passage',      bg: '#0369a1' },
  WEDDELL_PACK:       { name: 'Weddell Pack',       bg: '#0284c7' },
  ROSS_SHELF:         { name: 'Ross Shelf',         bg: '#0369a1' },
  VOSTOK_DOME:        { name: 'Vostok Dome',        bg: '#0f172a' }
};

const REGION_PORTAL_TIERS = [
  { id: 'EAST_ASIA',       name: 'EAST ASIA REGION',       hubMap: 'HONG_KONG',   requiredDex: 50 },
  { id: 'WEST_EUROPE',     name: 'WEST EUROPE REGION',     hubMap: 'UK',          requiredDex: 60 },
  { id: 'NORTH_AMERICA',   name: 'NORTH AMERICA REGION',   hubMap: 'CANADA',      requiredDex: 70 },
  { id: 'SOUTHERN_AFRICA', name: 'SOUTHERN AFRICA REGION', hubMap: 'SOUTH_AFRICA',requiredDex: 80 },
  { id: 'OCEANIA',         name: 'OCEANIA REGION',         hubMap: 'AUSTRALIA',   requiredDex: 90 },
  { id: 'SOUTH_AMERICA',   name: 'SOUTH AMERICA REGION',   hubMap: 'ECUADOR',     requiredDex: 100 },
  { id: 'ANTARCTICA',      name: 'ANTARCTICA REGION',      hubMap: 'PARADISE_BAY',requiredDex: 110 }
];

const LEGENDARY_MONSTER_IDS = new Set([
  'articuno', 'zapdos', 'moltres', 'mewtwo', 'mew', 'deoxys',
  'raikou', 'entei', 'suicune', 'lugia', 'ho_oh', 'celebi',
  'regirock', 'regice', 'registeel', 'latias', 'latios',
  'kyogre', 'groudon', 'rayquaza', 'jirachi',
  'uxie', 'mesprit', 'azelf', 'dialga', 'palkia', 'heatran',
  'regigigas', 'giratina', 'cresselia', 'phione', 'manaphy',
  'darkrai', 'shaymin', 'arceus',
  'victini', 'cobalion', 'terrakion', 'virizion', 'tornadus',
  'thundurus', 'reshiram', 'zekrom', 'landorus', 'kyurem',
  'keldeo', 'meloetta', 'genesect', 'xerneas', 'yveltal',
  'zygarde', 'diancie', 'hoopa', 'volcanion',
  'tapu_koko', 'tapu_lele', 'tapu_bulu', 'tapu_fini',
  'cosmog', 'cosmoem', 'solgaleo', 'lunala', 'necrozma',
  'magearna', 'marshadow', 'zeraora', 'meltan', 'melmetal',
  'zacian', 'zamazenta', 'eternatus', 'kubfu', 'urshifu',
  'zarude', 'regieleki', 'regidrago', 'glastrier', 'spectrier',
  'calyrex', 'enamorus', 'wo_chien', 'chien_pao', 'ting_lu',
  'chi_yu', 'koraidon', 'miraidon', 'okidogi', 'munkidori',
  'fezandipiti', 'ogerpon', 'terapagos', 'pecharunt',
  'nihilego', 'buzzwole', 'pheromosa', 'xurkitree', 'celesteela', 'kartana', 'guzzlord'
]);

const WORLD_MAPS = {
  // ====================================================================
  // ROW 0: ['TUNDRA', 'TAIGA', 'CLIFF', 'LAKE', 'ZONE']
  // ====================================================================

  // (0,0) DETACHED CORNER — FLY ONLY
  TUNDRA: {
    id: 'TUNDRA',
    name: 'Onyx Tundra',
    subtitle: 'DETACHED CORNER • ACCESSIBLE BY FLY ONLY',
    theme: { groundA: '#0f172a', groundB: '#1e293b', path: '#7dd3fc', grass: '#0369a1', grassTip: '#38bdf8', tree: '#020617', treeTop: '#a855f7', rock: '#334155', rockLight: '#bae6fd', rockDark: '#0f172a' },
    encounters: ['turtwig', 'chimchar', 'piplup'],
    rows: [
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII",
      "I..AA..GGGG......GGGG..AA..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..AA.......P..P.......AA..I",
      "I......PPPPPP..PPPPPP......I",
      "I..GGGGP....I..I....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......P..II....II..P......I",
      "I......PPPPPPPPPPPPPP......I",
      "I...........PPPP...........I",
      "I...........PPPP...........I",
      "I......PPPPPPPPPPPPPP......I",
      "I......P..II....II..P......I",
      "I..GGGGP............PGGGG..I",
      "I..GGGGP....I..I....PGGGG..I",
      "I......PPPPPPPPPPPPPP......I",
      "I..AA.......P..P.......AA..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..AA..GGGG..PP..GGGG..AA..I",
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII"
    ],
    exits: {},
    npcs: [
      {
        id: 'astrophysicist_vera', name: 'DR. VERA RUBIN', topic: 'ASTROPHYSICIST • AURORAS', x: 13, y: 5,
        skinColor: '#fed7aa', hatColor: '#7e22ce', shirtColor: '#c084fc',
        fact: "DR. VERA RUBIN: Auroras occur when charged solar wind particles collide with oxygen and nitrogen gases in Earth's magnetosphere!"
      }
    ]
  },

  // (0,1) E: Cyan Cliff • S: Cobalt Pines
  TAIGA: {
    id: 'TAIGA',
    name: 'Azure Taiga',
    subtitle: 'E: Cyan Cliff • S: Cobalt Pines',
    theme: { groundA: '#0369a1', groundB: '#0284c7', path: '#f0f9ff', grass: '#0d9488', grassTip: '#99f6e4', tree: '#0f172a', treeTop: '#38bdf8', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['chikorita', 'cyndaquil', 'totodile'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..AA..GGGG......GGGG..AA..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..AA.......P..P.......AA..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....A..A....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..AA....AA..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPPPPPPPPPPPPPE",
      "R...........PPPPPPPPPPPPPPPE",
      "R......PPPPPPPPPPPPPP......R",
      "R......P..AA....AA..P......R",
      "R..GGGGP............PGGGG..R",
      "R..GGGGP....A..A....PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..AA.......P..P.......AA..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..AA..GGGG..PP..GGGG..AA..R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      east:  { targetMap: 'CLIFF', spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'PINES', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'meteorologist_fujita', name: 'DR. FUJITA', topic: 'METEOROLOGIST • JET STREAM', x: 13, y: 8,
        skinColor: '#fde68a', hatColor: '#0284c7', shirtColor: '#bae6fd',
        fact: "DR. FUJITA: High-altitude Jet Streams blow from west to east in the upper Troposphere due to thermal gradients and the Coriolis Effect!"
      }
    ]
  },

  // (0,2) W: Azure Taiga • E: Indigo Lake • S: Slate Mountain
  CLIFF: {
    id: 'CLIFF',
    name: 'Cyan Cliff',
    subtitle: 'W: Azure Taiga • E: Indigo Lake • S: Slate Mountain',
    theme: { groundA: '#bae6fd', groundB: '#7dd3fc', path: '#f0f9ff', grass: '#0284c7', grassTip: '#e0f2fe', tree: '#0f172a', treeTop: '#38bdf8' },
    encounters: ['seel', 'shellder', 'jynx'],
    rows: [
      "IIIIIIIIIIIIIIIIIIIIIIIIIIII",
      "I..IIII....PPPPPP....IIII..I",
      "I.GGGGGG...P....P...GGGGGG.I",
      "I.GGGGGG..PP.FF.PP..GGGGGG.I",
      "I.GGGGGG..P......P..GGGGGG.I",
      "I.........PPPPPPPP.........I",
      "I........PP......PP........I",
      "I..GGGGPPP..IIII..PPPGGGG..I",
      "I..GGGGP...IIIIII...PGGGG..I",
      "EPPPPPPP...IIIIII...PPPPPPPE",
      "EPPPPPPP....IIII....PPPPPPPE",
      "I..III..PPPPPPPPPPPP..III..I",
      "I..........PP..PP..........I",
      "I.GGGGGGG..PP..PP..GGGGGGG.I",
      "I.GGGGGGG..PP..PP..GGGGGGG.I",
      "I.GGGGGGG.PPP..PPP.GGGGGGG.I",
      "I.........P......P.........I",
      "I..IIII...PPPPPPPP...IIII..I",
      "I............PP............I",
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII"
    ],
    exits: {
      west:  { targetMap: 'TAIGA',    spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'LAKE',     spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'MOUNTAIN', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'biathlete_sven', name: 'BIATHLETE SVEN', topic: 'BIATHLETE • GLACIOLOGY', x: 13, y: 11,
        skinColor: '#fed7aa', hatColor: '#0284c7', shirtColor: '#bae6fd',
        fact: "BIATHLETE SVEN: Cross-country skiing and marksmanship! Ground that remains at or below 0°C for two or more consecutive years is called Permafrost!"
      },
      {
        id: 'overworld_articuno', name: 'ARTICUNO', topic: 'LEGENDARY POKéMON • HEXAGONAL ICE', x: 13, y: 5,
        isMonster: true, monsterId: 'articuno', isLegendary: true,
        fact: "ARTICUNO: Kyaaah! (Ordinary water ice forms a Hexagonal crystal structure at standard atmospheric pressure, and Antarctica holds most of Earth's glacial ice!)"
      }
    ]
  },

  // (0,3) W: Cyan Cliff • S: Amber Desert
  LAKE: {
    id: 'LAKE',
    name: 'Indigo Lake',
    subtitle: 'W: Cyan Cliff • S: Amber Desert',
    theme: { groundA: '#312e81', groundB: '#1e1b4b', path: '#cbd5e1', grass: '#4338ca', grassTip: '#818cf8', tree: '#0f172a', treeTop: '#6366f1', rock: '#3730a3', rockLight: '#a5b4fc', rockDark: '#1e1b4b' },
    encounters: ['treecko', 'torchic', 'mudkip'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..RR..GGGG......GGGG..RR..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..RR.......P..P.......RR..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....WWWW....PGGGG..R",
      "R..GGGGP...WWWWWW...PGGGG..R",
      "R......P...WWWWWW...P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EPPPPPPPPPPPPPPPP..........R",
      "EPPPPPPPPPPPPPPPP..........R",
      "R......PPPPPPPPPPPPPP......R",
      "R......P..RR....RR..P......R",
      "R..GGGGP............PGGGG..R",
      "R..GGGGP....R..R....PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..RR.......P..P.......RR..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..RR..GGGG..PP..GGGG..RR..R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      west:  { targetMap: 'CLIFF',  spawnX: 26, spawnY: 9 },
      south: { targetMap: 'DESERT', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'paleontologist_grant', name: 'DR. GRANT', topic: 'PALEONTOLOGIST • CHICXULUB', x: 13, y: 11,
        skinColor: '#e59866', hatColor: '#78350f', shirtColor: '#fde68a',
        fact: "DR. GRANT: The Chicxulub asteroid impact 66 million years ago ended the Cretaceous Period and drove non-avian dinosaurs to extinction!"
      }
    ]
  },

  // (0,4) DETACHED CORNER — FLY ONLY
  ZONE: {
    id: 'ZONE',
    name: 'Neon Zone',
    subtitle: 'DETACHED CORNER • ACCESSIBLE BY FLY ONLY',
    theme: { groundA: '#090d16', groundB: '#111827', path: '#38bdf8', grass: '#0f766e', grassTip: '#2dd4bf', tree: '#1e293b', treeTop: '#06b6d4', rock: '#1e293b', rockLight: '#7dd3fc', rockDark: '#020617' },
    encounters: ['snivy', 'tepig', 'oshawott'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..VV..GGGG......GGGG..VV..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..VV.......P..P.......VV..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....V..V....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..VV....VV..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPP...........R",
      "R...........PPPP...........R",
      "R......PPPPPPPPPPPPPP......R",
      "R......P..VV....VV..P......R",
      "R..GGGGP............PGGGG..R",
      "R..GGGGP....V..V....PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..VV.......P..P.......VV..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..VV..GGGG..PP..GGGG..VV..R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {},
    npcs: [
      {
        id: 'ai_researcher_turing', name: 'DR. TURING', topic: 'COMPUTER SCIENTIST • AI & LOGIC', x: 13, y: 8,
        skinColor: '#fed7aa', hatColor: '#0284c7', shirtColor: '#e0f2fe',
        fact: "DR. TURING: All digital data is encoded in Binary bits (0s and 1s), and Transistors amplify or switch electronic signals inside CPUs!"
      },
      {
        id: 'overworld_dialga', name: 'TEMPORAL DIALGA', topic: 'LEGENDARY POKéMON • TIME & RELATIVITY', x: 13, y: 11,
        isMonster: true, monsterId: 'dialga', isLegendary: true,
        fact: "DIALGA: Gggaaah! (Dialga governs the flow of time! According to Einstein's Relativity, time moves slower near massive gravitational fields!)"
      }
    ]
  },

  // ====================================================================
  // ROW 1: ['CAVE', 'PINES', 'MOUNTAIN', 'DESERT', 'TOWN']
  // ====================================================================

  // (1,0) E: Cobalt Pines • S: Fuchsia Shrubland
  CAVE: {
    id: 'CAVE',
    name: 'Magenta Cave',
    subtitle: 'E: Cobalt Pines • S: Fuchsia Shrubland',
    theme: { groundA: '#311042', groundB: '#4a1d66', path: '#fbcfe8', grass: '#701a75', grassTip: '#f472b6', tree: '#1e1b4b', treeTop: '#e879f9' },
    encounters: ['drowzee', 'mr_mime', 'aerodactyl'],
    rows: [
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT",
      "T..AA..GGGG..PP..GGGG..AA..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..AA.......P..P.......AA..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....A..A....PGGGG..T",
      "T..GGGGP....FFFF....PGGGG..T",
      "T......P..AAFFFFAA..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "T...........PPPPPPPPPPPPPPPE",
      "T..AA.......P..PPPPPPPPPPPPE",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....A..A....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..AA.......P..P.......AA..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..AA..GGGG..PP..GGGG..AA..T",
      "T............PP............T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      east:  { targetMap: 'PINES',     spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'SHRUBLAND', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'overworld_mewtwo', name: 'LEGENDARY MEWTWO', topic: 'LEGENDARY POKéMON • GENETIC ENGINEERING', x: 13, y: 9,
        isMonster: true, monsterId: 'mewtwo', isLegendary: true,
        fact: "MEWTWO: Who am I? What is my purpose? (Mewtwo was created by genetic manipulation based on Mew's genetic code!)"
      },
      {
        id: 'publisher_pulitzer', name: 'PUBLISHER PERRY', topic: 'PUBLISHER • PRINT & FOLKLORE', x: 9, y: 4,
        skinColor: '#fed7aa', hatColor: '#581c87', shirtColor: '#e9d5ff',
        fact: "PUBLISHER PERRY: Publishing timeless stories! Traditional tales passed down orally before being written are called Folklore—like the Brothers Grimm collections!"
      },
      {
        id: 'journalist_lois', name: 'JOURNALIST LOIS', topic: 'JOURNALIST • INVESTIGATIVE', x: 18, y: 4,
        skinColor: '#f5cba7', hatColor: '#0284c7', shirtColor: '#bae6fd',
        fact: "JOURNALIST LOIS: Investigating the truth! An Antonym is a word with the exact opposite meaning of another word, and the English alphabet has 26 letters!"
      },
      {
        id: 'reporter_clark', name: 'REPORTER CLARK', topic: 'REPORTER • BREAKING NEWS', x: 9, y: 8,
        skinColor: '#e59866', hatColor: '#dc2626', shirtColor: '#fecaca',
        fact: "REPORTER CLARK: Live from the Celestial Spire! Assigning human emotions or traits to non-human nature in writing is called Anthropomorphism!"
      },
      {
        id: 'correspondent_erin', name: 'CORRESPONDENT ERIN', topic: 'CORRESPONDENT • FIELD DISPATCH', x: 18, y: 8,
        skinColor: '#ca8a5b', hatColor: '#d97706', shirtColor: '#fef3c7',
        fact: "CORRESPONDENT ERIN: Reporting across regions! In quantum physics, Quantum Entanglement links particles across vast cosmic distances!"
      },
      {
        id: 'social_worker_clara', name: 'SOCIAL WORKER CLARA', topic: 'SOCIAL WORKER • PUBLIC HEALTH', x: 10, y: 14,
        skinColor: '#a16236', hatColor: '#0d9488', shirtColor: '#99f6e4',
        fact: "SOCIAL WORKER CLARA: Supporting community wellness! Proper nutrition prevents deficiency disorders like Anemia (Iron) and Rickets (Vitamin D)!"
      },
      {
        id: 'counselor_troi', name: 'COUNSELOR DEANNA', topic: 'COUNSELOR • EMPATHY & MEMORY', x: 17, y: 14,
        skinColor: '#784212', hatColor: '#7e22ce', shirtColor: '#f3e8ff',
        fact: "COUNSELOR DEANNA: Listening with empathy! Sensory signals are received by a neuron's branch-like Dendrites and sent along its Axon!"
      }
    ]
  },

  // (1,1) N: Azure Taiga • S: Teal Forest • W: Magenta Cave • E: Slate Mountain
  PINES: {
    id: 'PINES',
    name: 'Cobalt Pines',
    subtitle: 'N: Azure Taiga • S: Teal Forest • W: Magenta Cave • E: Slate Mountain',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#e0f2fe', grass: '#15803d', grassTip: '#86efac', tree: '#1e293b', treeTop: '#38bdf8', rock: '#64748b', rockLight: '#cbd5e1', rockDark: '#334155' },
    encounters: ['spearow', 'magikarp', 'goldeen'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..TTTT....PPPPPP....TTTT..R",
      "R.GGGGGG...P....P...GGGGGG.R",
      "R.GGGGGG..PP.FF.PP..GGGGGG.R",
      "R.GGGGGG..P......P..GGGGGG.R",
      "R.........PPPPPPPP.........R",
      "R........PP......PP........R",
      "R..GGGGPPP..WWWW..PPPGGGG..R",
      "R..GGGGP...WWWWWW...PGGGG..R",
      "EPPPPPPP...WWWWWW...PPPPPPPE",
      "EPPPPPPP....WWWW....PPPPPPPE",
      "R..RRR..PPPPPPPPPPPP..RRR..R",
      "R..........PP..PP..........R",
      "R.GGGGGGG..PP..PP..GGGGGGG.R",
      "R.GGGGGGG..PP..PP..GGGGGGG.R",
      "R.GGGGGGG.PPP..PPP.GGGGGGG.R",
      "R.........P......P.........R",
      "R..RRRR...PPPPPPPP...RRRR..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'TAIGA',    spawnX: 13, spawnY: 18 },
      south: { targetMap: 'FOREST',   spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'CAVE',     spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'MOUNTAIN', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'pilot_amelia', name: 'PILOT AMELIA', topic: 'PILOT • AERODYNAMICS', x: 11, y: 5,
        skinColor: '#fde68a', hatColor: '#1e3a8a', shirtColor: '#93c5fd',
        fact: "PILOT AMELIA: Four forces govern flight: Lift pushes upward, Gravity pulls down, Thrust propels forward, and Drag resists motion! Bernoulli's principle explains wing lift!"
      },
      {
        id: 'flight_attendant_sky', name: 'ATTENDANT SKY', topic: 'FLIGHT ATTENDANT • ATMOSPHERE', x: 16, y: 5,
        skinColor: '#fed7aa', hatColor: '#3b82f6', shirtColor: '#dbeafe',
        fact: "ATTENDANT SKY: Weather occurs in the Troposphere, while commercial jets often cruise in the lower Stratosphere near the Jet Stream!"
      },
      {
        id: 'cyclist_lance', name: 'CYCLIST LANCE', topic: 'CYCLIST • BIOMECHANICS', x: 13, y: 11,
        skinColor: '#ca8a5b', hatColor: '#f59e0b', shirtColor: '#fde68a',
        fact: "CYCLIST LANCE: Tendons connect skeletal muscles to bones, while Ligaments connect bones to other bones at your joints!"
      },
      {
        id: 'cosmologist_stephen', name: 'COSMOLOGIST STEPHEN', topic: 'COSMOLOGIST • UNIVERSE', x: 9, y: 15,
        skinColor: '#784212', hatColor: '#5f7478', shirtColor: '#4d5354',
        fact: "COSMOLOGIST STEPHEN: Did you know? 63 Earths can fit inside Uranus! And did you know? Uranus surface smells like rotten eggs due to hydrogen sulfide clouds. I have always wanted to have a closer look at Uranus."
      },
      {
        id: 'cop_branco', name: 'COP BRANCO', topic: 'ARMED • JUSTICE', x: 18, y: 1,
        skinColor: '#000000', hatColor: '#5f7478', shirtColor: '#4d5354',
        fact: "COP BRANCO: If I see those jerks, I will shoot them dead for you."
      }
    ]
  },

  // (1,2) N: Cyan Cliff • S: Beige Village • W: Cobalt Pines • E: Amber Desert
  MOUNTAIN: {
    id: 'MOUNTAIN',
    name: 'Slate Mountain',
    subtitle: 'N: Cyan Cliff • S: Beige Village • W: Cobalt Pines • E: Amber Desert',
    theme: { groundA: '#57534e', groundB: '#44403c', path: '#a8a29e', grass: '#3f6212', grassTip: '#a3e635', tree: '#292524', treeTop: '#78716c', rock: '#78716c', rockLight: '#d6d3d1', rockDark: '#292524' },
    encounters: ['clefairy', 'jigglypuff', 'machop', 'hitmonlee', 'hitmonchan'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..RRRR....PPPPPP....RRRR..R",
      "R.GGGGGG...P....P...GGGGGG.R",
      "R.GGGGGG..PP.FF.PP..GGGGGG.R",
      "R.GGGGGG..P......P..GGGGGG.R",
      "R...RR....PPPPPPPP....RR...R",
      "R........PP......PP........R",
      "R..GGGGPPP..RRRR..PPPGGGG..R",
      "R..GGGGP...RRRRRR...PGGGG..R",
      "EPPPPPPP...RRRRRR...PPPPPPPE",
      "EPPPPPPP....RRRR....PPPPPPPE",
      "R..RRR..PPPPPPPPPPPP..RRR..R",
      "R..........PP..PP..........R",
      "R.GGGGGGG..PP..PP..GGGGGGG.R",
      "R.GGGGGGG..PP..PP..GGGGGGG.R",
      "R.GGGGGGG.PPP..PPP.GGGGGGG.R",
      "R.........P......P.........R",
      "R..RRRR...PPPPPPPP...RRRR..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'CLIFF',   spawnX: 13, spawnY: 18 },
      south: { targetMap: 'VILLAGE', spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'PINES',   spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'DESERT',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'geologist_cole', name: 'GEOLOGIST COLE', topic: 'GEOLOGIST • EARTH SCIENCE', x: 13, y: 5,
        skinColor: '#a16236', hatColor: '#78350f', shirtColor: '#d97706',
        fact: "GEOLOGIST COLE: Igneous rock formed from cooled lava on Earth's surface is called Extrusive rock, and Diamond rates a 10 on the Mohs hardness scale!"
      },
      {
        id: 'fireman_bravo', name: 'CHIEF BRAVO', topic: 'FIREMAN • THERMODYNAMICS', x: 11, y: 11,
        skinColor: '#fed7aa', hatColor: '#dc2626', shirtColor: '#fca5a5',
        fact: "CHIEF BRAVO: Putting out fires is my job! Remember: Combustion rapidly combines oxygen with fuel, and the hottest part of a standard burner flame is Blue!"
      },
      {
        id: 'runner_bolt', name: 'RUNNER BOLT', topic: 'RUNNER • AEROBIC RESPIRATION', x: 16, y: 11,
        skinColor: '#e59866', hatColor: '#ef4444', shirtColor: '#fecaca',
        fact: "RUNNER BOLT: Training at high altitude! During strenuous anaerobic sprinting, Lactic Acid (lactate) builds up in skeletal muscle tissue!"
      },
      {
        id: 'overworld_clefairy', name: 'WILD CLEFAIRY', topic: 'OVERWORLD POKéMON • LUNAR', x: 14, y: 3,
        isMonster: true, monsterId: 'clefairy',
        fact: "CLEFAIRY: ♪ Clef-clef! ♪ (Clefairy dances under the mountain sky! The Moon's gravitational pull is the primary force driving Earth's ocean tides!)"
      },
      {
        id: 'no_name_1', name: 'NO NAME', topic: 'JOBLESS • NOTHING TO LOSE', x: 26, y: 5,
        skinColor: '#000000', hatColor: '#78350f', shirtColor: '#d97706',
        fact: "NO NAME: Chines! Chines! Chines!(Slap with machete)"
      },
      {
        id: 'no_name_2', name: 'NO NAME', topic: 'JOBLESS • NOTHING TO LOSE', x: 25, y: 6,
        skinColor: '#000000', hatColor: '#d97706', shirtColor: '#78350f',
        fact: "NO NAME: Kwanza! Kwanza! Kwanza!(Pulls your poncho and throws it on the floor)"
      }
    ]
  },

  // (1,3) N: Indigo Lake • S: Scarlet Savanna • W: Slate Mountain • E: Gray Town
  DESERT: {
    id: 'DESERT',
    name: 'Amber Desert',
    subtitle: 'N: Indigo Lake • S: Scarlet Savanna • W: Slate Mountain • E: Gray Town',
    theme: { groundA: '#78350f', groundB: '#92400e', path: '#fde68a', grass: '#b45309', grassTip: '#facc15', tree: '#451a03', treeTop: '#d97706', rock: '#92400e', rockLight: '#fbbf24', rockDark: '#451a03' },
    encounters: ['geodude', 'onix'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R....GGGG....PP....GGGG....R",
      "R...GGGGGG..RRRR..GGGGGG...R",
      "R...GGGGGG........GGGGGG...R",
      "R...........PPPP...........R",
      "R..RRR.....PP..PP.....RRR..R",
      "R.........PP....PP.........R",
      "R..GGGG..PP..FF..PP..GGGG..R",
      "R..GGGG.PP...FF...PP.GGGG..R",
      "EPPPPPPPP..........PPPPPPPPE",
      "EPPPPPPPP..........PPPPPPPPE",
      "R..GGGG..PPPPPPPPPP..GGGG..R",
      "R..GGGG......PP......GGGG..R",
      "R............PP............R",
      "R...RRR.....PPPP.....RRR...R",
      "R..........PP..PP..........R",
      "R..GGGGGG..P....P..GGGGGG..R",
      "R..GGGGGG..PPPPPP..GGGGGG..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'LAKE',     spawnX: 13, spawnY: 18 },
      south: { targetMap: 'SAVANNA',  spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'MOUNTAIN', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'TOWN',     spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'blacksmith_ferris', name: 'BLACKSMITH FERRIS', topic: 'BLACKSMITH • METALLURGY', x: 11, y: 11,
        skinColor: '#a16236', hatColor: '#1f2937', shirtColor: '#9ca3af',
        fact: "BLACKSMITH FERRIS: Steel is an alloy of Iron (Fe) and Carbon! Quenching cools hot steel rapidly to increase hardness, while Tempering relieves internal stress!"
      },
      {
        id: 'sculptor_rodin', name: 'SCULPTOR RODIN', topic: 'SCULPTOR • MINERALOGY', x: 16, y: 11,
        skinColor: '#e59866', hatColor: '#78716c', shirtColor: '#e7e5e4',
        fact: "SCULPTOR RODIN: Basalt is a dark, fine-grained igneous rock that makes up most oceanic crust, while Granite is coarse-grained continental rock!"
      },
      {
        id: 'product_designer_jony', name: 'DESIGNER JONY', topic: 'PRODUCT DESIGNER • MATERIALS', x: 13, y: 4,
        skinColor: '#fed7aa', hatColor: '#1e293b', shirtColor: '#e2e8f0',
        fact: "DESIGNER JONY: Ductility describes a material's ability to deform under tensile stress without fracturing, while Chromium makes stainless steel corrosion-resistant!"
      },
      {
        id: 'policeman_nero', name: 'POLICEMAN NERO', topic: 'POLICE • CORRUPTED', x: 26, y: 14,
        skinColor: '#000000', hatColor: '#1e293b', shirtColor: '#e7e5e4',
        fact: "POLICEMAN NERO: I know you lost your phones, passports and computer. Now you can pay for my taxi :)"
      }
    ]
  },

  // (1,4) W: Amber Desert • S: Silver Geyser
  TOWN: {
    id: 'TOWN',
    name: 'Gray Town',
    subtitle: 'W: Amber Desert • S: Silver Geyser',
    theme: { groundA: '#1e293b', groundB: '#334155', path: '#94a3b8', grass: '#ca8a04', grassTip: '#fef08a', tree: '#0f172a', treeTop: '#38bdf8', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['magnemite', 'voltorb', 'electabuzz', 'lucario'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..VV..GGGG......GGGG..VV..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..VV.......P..P.......VV..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....V..V....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..VV....VV..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EPPPPPPPP...PPPP...PPPPPPPPR",
      "EPPPPPPPP...PPPP...PPPPPPPPR",
      "R......PPPPPPPPPPPPPP......R",
      "R......P..VV....VV..P......R",
      "R..GGGGP............PGGGG..R",
      "R..GGGGP....V..V....PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..VV.......P..P.......VV..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..VV..GGGG..PP..GGGG..VV..R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      west:  { targetMap: 'DESERT', spawnX: 26, spawnY: 9 },
      south: { targetMap: 'GEYSER', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'developer_linus', name: 'DEVELOPER LINUS', topic: 'DEVELOPER • SOFTWARE LOGIC', x: 9, y: 4,
        skinColor: '#fed7aa', hatColor: '#2563eb', shirtColor: '#93c5fd',
        fact: "DEVELOPER LINUS: Writing clean code! Every computer processor relies on billions of microscopic semiconductor Transistors to switch binary signals!"
      },
      {
        id: 'contractor_bob', name: 'CONTRACTOR BOB', topic: 'CONTRACTOR • STRUCTURAL STEEL', x: 18, y: 4,
        skinColor: '#e59866', hatColor: '#eab308', shirtColor: '#fde047',
        fact: "CONTRACTOR BOB: Building this facility! Iron alloyed with Carbon makes structural Steel, the most widely used metal in construction!"
      },
      {
        id: 'engineer_tesla', name: 'ENGINEER NIKOLA', topic: 'ENGINEER • POWER SYSTEMS', x: 11, y: 8,
        skinColor: '#f5cba7', hatColor: '#0284c7', shirtColor: '#bae6fd',
        fact: "ENGINEER NIKOLA: One Watt of electrical power equals one Joule of energy per second! Smelting extracts usable metal from raw mineral ore!"
      },
      {
        id: 'technician_maya', name: 'TECHNICIAN MAYA', topic: 'TECHNICIAN • DIAGNOSTICS', x: 16, y: 8,
        skinColor: '#ca8a5b', hatColor: '#0d9488', shirtColor: '#99f6e4',
        fact: "TECHNICIAN MAYA: Calibrating instruments! We use a Voltmeter to measure electrical potential difference and an Ammeter to measure current in Amperes!"
      },
      {
        id: 'mechanic_cid', name: 'MECHANIC CID', topic: 'MECHANIC • ALLOY HARDNESS', x: 9, y: 15,
        skinColor: '#a16236', hatColor: '#1e3a8a', shirtColor: '#ef4444',
        fact: "MECHANIC CID: Tuning heavy gears! Hardness measures a metal's resistance to scratching or indentation, while Tempering increases toughness!"
      },
      {
        id: 'elec_engineer_faraday', name: 'ELEC. ENG. FARADAY', topic: 'ELECTRICAL ENGINEER • CIRCUITS', x: 14, y: 15,
        skinColor: '#fed7aa', hatColor: '#4f46e5', shirtColor: '#c7d2fe',
        fact: "ELEC. ENG. FARADAY: Electrons carry a negative charge! According to Ohm's Law, Voltage equals Current multiplied by Resistance!"
      },
      {
        id: 'electrician_sparky', name: 'ELECTRICIAN SPARK', topic: 'ELECTRICIAN • CIRCUIT SAFETY', x: 19, y: 15,
        skinColor: '#e59866', hatColor: '#f59e0b', shirtColor: '#fef08a',
        fact: "ELECTRICIAN SPARK: Safety first! Conductors let electricity flow easily, while a Fuse contains a thin wire that melts if current gets too high!"
      },
      {
        id: 'the_punisher', name: 'THE PUNISHER', topic: 'JUST BEING HUMAN • NOT MARVEL', x: 25, y: 8,
        skinColor: '#e59866', hatColor: '#f59e0b', shirtColor: '#000000',
        fact: "THE PUNISHER: In certain extreme situations, the law is inadequate. In order to shame its inadequacy, it is necessary to act outside the law. To pursue... natural justice."
      }
    ]
  },
  // ====================================================================
  // ROW 2: ['SHRUBLAND', 'FOREST', 'VILLAGE', 'SAVANNA', 'GEYSER']
  // ====================================================================

  // (2,0) N: Magenta Cave • S: Jade Jungle • E: Teal Forest
  SHRUBLAND: {
    id: 'SHRUBLAND',
    name: 'Fuchsia Shrubland',
    subtitle: 'N: Magenta Cave • S: Jade Jungle • E: Teal Forest',
    theme: { groundA: '#2e1065', groundB: '#3b0764', path: '#c084fc', grass: '#4c1d95', grassTip: '#e879f9', tree: '#090d16', treeTop: '#7e22ce', rock: '#4c1d95', rockLight: '#c084fc', rockDark: '#1e1b4b' },
    encounters: ['abra', 'gastly', 'nidoran_f', 'nidoran_m'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T.RRRR..GGGG.PP.GGGG..RRRR.T",
      "T.RRRR..GGGG.PP.GGGG..RRRR.T",
      "T..FF...GGGG.PP.GGGG...FF..T",
      "T..GGG..PPPPPPPPPPPP..GGG..T",
      "T..GGG..P..RRRRRR..P..GGG..T",
      "T..GGG..P..RRRRRR..P..GGG..T",
      "T..FF...P....FF....P...FF..T",
      "T.RRRR..PPPPPPPPPPPP.......T",
      "T.RRRR.......PP.....PPPPPPPE",
      "T............PP.....PPPPPPPE",
      "T..GGGGGGG...PP...GGGGGGG..T",
      "T..GGGGGGG..PPPP..GGGGGGG..T",
      "T..GGGGGGG.PP..PP.GGGGGGG..T",
      "T...FF.....P.FF.P.....FF...T",
      "T.RRRR....PP....PP....RRRR.T",
      "T.RRRR....PPPPPPPP....RRRR.T",
      "T......GGGG..PP..GGGG......T",
      "T......GGGG..PP..GGGG......T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'CAVE',   spawnX: 13, spawnY: 18 },
      south: { targetMap: 'JUNGLE', spawnX: 13, spawnY: 1 },
      east:  { targetMap: 'FOREST', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'priest_gabriel', name: 'PRIEST GABRIEL', topic: 'PRIEST • VITAMIN K & HEALING', x: 9, y: 4,
        skinColor: '#fed7aa', hatColor: '#f8fafc', shirtColor: '#fde047',
        fact: "PRIEST GABRIEL: Peace be with you! Remember: if the human body lacks Vitamin K, blood clotting and bleeding disorders will develop!"
      },
      {
        id: 'monk_tenzin', name: 'MONK TENZIN', topic: 'MONK • MINDFULNESS & BRAIN', x: 16, y: 4,
        skinColor: '#ca8a5b', hatColor: '#f97316', shirtColor: '#fed7aa',
        fact: "MONK TENZIN: Deep in the temporal lobe, the Hippocampus plays a major role in memory formation, while the Frontal Lobe governs reasoning!"
      },
      {
        id: 'witch_morgana', name: 'WITCH MORGANA', topic: 'WITCH • FOLKLORE & FAE', x: 10, y: 8,
        skinColor: '#fde68a', hatColor: '#581c87', shirtColor: '#d8b4fe',
        fact: "WITCH MORGANA: A ring of mushrooms in woodland folklore is called a Fairy Ring! Hans Christian Andersen wrote 'The Little Mermaid', and the Brothers Grimm compiled 'Cinderella'!"
      },
      {
        id: 'wizard_merlin', name: 'WIZARD MERLIN', topic: 'WIZARD • QUANTUM & COSMOS', x: 16, y: 8,
        skinColor: '#f5cba7', hatColor: '#1d4ed8', shirtColor: '#93c5fd',
        fact: "WIZARD MERLIN: Dark Matter makes up ~85% of the universe's mass, Dark Energy drives cosmic expansion, and the Event Horizon is a Black Hole's point of no return!"
      },
      {
        id: 'overworld_mew', name: 'MYTHICAL MEW', topic: 'LEGENDARY POKéMON • GENETICS', x: 13, y: 12,
        isMonster: true, monsterId: 'mew', isLegendary: true,
        fact: "MEW: Mew~ (DNA carries genetic information using four nitrogenous bases: Adenine, Thymine, Cytosine, and Guanine!)"
      },
      {
        id: 'human_ecologist_kim', name: 'HUMAN ECOLOGIST KIM', topic: 'HUMAN EXPERIMENTS • GATE OF TRUTH', x: 5, y: 17,
        skinColor: '#f5cba7', hatColor: '#000000', shirtColor: '#555555',
        fact: "HUMAN ECOLOGIST KIM: You kill some of them, they come back stronger. You kill them all, you end their pain. You keep them uneducated, they will keep killing each other, keep torturing each other, keep giving themselves a sustainable life in hell. That is the beauty of tragedy farming."
      }
    ]
  },

  // (2,1) N: Cobalt Pines • S: Emerald Swamp • W: Fuchsia Shrubland • E: Beige Village
  FOREST: {
    id: 'FOREST',
    name: 'Teal Forest',
    subtitle: 'N: Cobalt Pines • S: Emerald Swamp • W: Fuchsia Shrubland • E: Beige Village',
    theme: { groundA: '#3f6212', groundB: '#365314', path: '#a16207', grass: '#14532d', grassTip: '#22c55e', tree: '#052e16', treeTop: '#15803d' },
    encounters: ['bulbasaur', 'caterpie', 'weedle', 'exeggcute'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T.TTTT..GGGG.PP.GGGG..TTTT.T",
      "T.TTTT..GGGG.PP.GGGG..TTTT.T",
      "T..FF...GGGG.PP.GGGG...FF..T",
      "T..GGG..PPPPPPPPPPPP..GGG..T",
      "T..GGG..P..TTTTTT..P..GGG..T",
      "T..GGG..P..TTTTTT..P..GGG..T",
      "T..FF...P....FF....P...FF..T",
      "T.TTTT..PPPPPPPPPPPP.......T",
      "EPPPPPPP.....PP.....PPPPPPPE",
      "EPPPPPPP.....PP.....PPPPPPPE",
      "T..GGGGGGG...PP...GGGGGGG..T",
      "T..GGGGGGG..PPPP..GGGGGGG..T",
      "T..GGGGGGG.PP..PP.GGGGGGG..T",
      "T...FF.....P.FF.P.....FF...T",
      "T.TTTT....PP....PP....TTTT.T",
      "T.TTTT....PPPPPPPP....TTTT.T",
      "T......GGGG..PP..GGGG......T",
      "T......GGGG..PP..GGGG......T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'PINES',     spawnX: 13, spawnY: 18 },
      south: { targetMap: 'SWAMP',     spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'SHRUBLAND', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'VILLAGE',   spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'botanist_elena', name: 'BOTANIST ELENA', topic: 'BOTANIST • PLANT SCIENCE', x: 13, y: 8,
        skinColor: '#fed7aa', hatColor: '#84cc16', shirtColor: '#bef264',
        fact: "BOTANIST ELENA: Xylem transports water upward from roots, Phloem distributes sugars, and Stomata are tiny leaf pores for gas exchange!"
      },
      {
        id: 'entomologist_bugsy', name: 'ENTOMOLOGIST BUGSY', topic: 'ENTOMOLOGIST • ARTHROPODS', x: 9, y: 4,
        skinColor: '#f5cba7', hatColor: '#65a30d', shirtColor: '#d9f99d',
        fact: "ENTOMOLOGIST BUGSY: Adult insects have 6 legs, 3 body segments (head, thorax, abdomen), breathe through Spiracles/Tracheae, and have Chitin exoskeletons!"
      },
      {
        id: 'farmer_giles', name: 'FARMER GILES', topic: 'FARMER • SOIL & MYCORRHIZA', x: 16, y: 4,
        skinColor: '#a16236', hatColor: '#ca8a04', shirtColor: '#fef08a',
        fact: "FARMER GILES: Mycorrhiza is a beneficial symbiotic relationship between plant roots and fungi that helps crops absorb water and minerals!"
      },
      {
        id: 'carpenter_oakley', name: 'CARPENTER OAKLEY', topic: 'CARPENTER • CELLULOSE WALLS', x: 11, y: 12,
        skinColor: '#5c3317', hatColor: '#92400e', shirtColor: '#fde68a',
        fact: "CARPENTER OAKLEY: Rigid Cell Walls give wood its strength, and a Climax Community is the stable final stage of ecological succession!"
      },
      {
        id: 'overworld_bulbasaur', name: 'FRIENDLY BULBASAUR', topic: 'OVERWORLD POKéMON • BOTANY', x: 15, y: 12,
        isMonster: true, monsterId: 'bulbasaur',
        fact: "BULBASAUR: ♪ Bulba-saur! ♪ (Angiosperms produce seeds enclosed within a fruit, and Chlorophyll absorbs light for photosynthesis!)"
      }
    ]
  },

  // (2,2) N: Slate Mountain • E: Scarlet Savanna • S: Golden Coast • W: Teal Forest
  VILLAGE: {
    id: 'VILLAGE',
    name: 'Beige Village',
    subtitle: 'N: Slate Mountain • E: Scarlet Savanna • S: Golden Coast • W: Teal Forest',
    theme: { groundA: '#65a30d', groundB: '#6dab14', path: '#d6b37c', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e' },
    encounters: ['pikachu', 'pidgey', 'rattata', 'eevee', 'chansey', 'ditto'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..FFFF..PPPPPPPPPP..FFFF..T",
      "T.GGGGGG.P..HHHH..P.GGGGGG.T",
      "T.GGGGGG.P..HDDH..P.GGGGGG.T",
      "T.GGGGGG.P........P.GGGGGG.T",
      "T.GGGGGG.PPPPPPPPPP.GGGGGG.T",
      "T........P........P........T",
      "T..TTTT..P..FFFF..P..TTTT..T",
      "T........PPPPPPPPPP........T",
      "EPPPPPPPPPPPP..PPPPPPPPPPPPE",
      "EPPPPPPPPPPPP..PPPPPPPPPPPPE",
      "T.GGGGGG.P........P.WWWWWW.T",
      "T........P.FFFFFF.P.BBBBBB.T",
      "T..TTTT..P.FFFFFF.P.WWWWWW.T",
      "T........PPPPPPPPPP........T",
      "T.GGGGGGG....PP....GGGGGGG.T",
      "T.GGGGGGG.PPPPPPPP.GGGGGGG.T",
      "T.GGGGGGG.P..FF..P.GGGGGGG.T",
      "T.........P..PP..P.........T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'MOUNTAIN', spawnX: 13, spawnY: 18 },
      south: { targetMap: 'COAST',    spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'FOREST',   spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'SAVANNA',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'nurse_joy', name: 'NURSE JOY', topic: 'NURSE • HEAL & CELL FACT', x: 14, y: 5,
        skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true,
        fact: "NURSE JOY: Welcome to the Hub Center! I've fully restored your Party's HP! Remember: the Mitochondria is the powerhouse organelle of a eukaryotic cell that generates ATP!"
      },
      {
        id: 'teacher_cherry', name: 'TEACHER CHERRY', topic: 'TEACHER • CRITICAL THINKING', x: 12, y: 5,
        skinColor: '#f5cba7', hatColor: '#8b5cf6', shirtColor: '#c084fc',
        fact: "TEACHER CHERRY: Welcome back to the Hub Center! Always analyze primary and secondary sources critically before jumping to conclusions!"
      },
      {
        id: 'politician_regina', name: 'POLITICIAN REGINA', topic: 'POLITICIAN • CIVICS & MAVIS', x: 16, y: 5,
        skinColor: '#e59866', hatColor: '#ec4899', shirtColor: '#fbcfe8',
        fact: "POLITICIAN REGINA: I love my jigglypuff so much that I named it Mavis <3<3<3"
      },
      {
        id: 'mavis_jigglypuff', name: 'MAVIS (JIGGLYPUFF)', topic: 'PARTNER POKéMON • SOUND WAVES', x: 17, y: 5,
        isMonster: true, monsterId: 'jigglypuff',
        fact: "MAVIS THE JIGGLYPUFF: ♪ Puuuff~ ♪ (Mavis sings a soothing 440 Hz lullaby! Sound waves are longitudinal mechanical waves that require a medium to travel!)"
      },
      {
        id: 'professor_oak', name: 'PROFESSOR OAK', topic: 'PROFESSOR • MONSTER FACT', x: 13, y: 8,
        skinColor: '#ca8a5b', hatColor: '#0284c7', shirtColor: '#e0f2fe',
        fact: "PROFESSOR OAK: As a professor, I research quiz monsters daily. Remember: You will encounter wild monsters if you walk into the tall grass!"
      },
      {
        id: 'officer_jenny', name: 'OFFICER JENNY', topic: 'POLICEMAN • LOGIC & LAWS', x: 19, y: 6,
        skinColor: '#fde68a', hatColor: '#1e3a8a', shirtColor: '#60a5fa',
        fact: "OFFICER JENNY: Law and order! In binary code, the decimal number 10 is represented as 1010, and an AND Logic Gate outputs TRUE only when both inputs are TRUE!"
      },
      {
        id: 'student_leo', name: 'STUDENT LEO', topic: 'STUDENT • STUDY HABITS', x: 9, y: 8,
        skinColor: '#a16236', hatColor: '#eab308', shirtColor: '#fef08a',
        fact: "STUDENT LEO: I'm revising for my science exam! Did you know Homo sapiens have 32 permanent adult teeth including wisdom teeth?"
      },
      {
        id: 'mathematician_ada', name: 'MATHEMATICIAN ADA', topic: 'MATHEMATICIAN • ALGORITHMS', x: 18, y: 8,
        skinColor: '#fed7aa', hatColor: '#4f46e5', shirtColor: '#c7d2fe',
        fact: "MATHEMATICIAN ADA: According to Ohm's Law, Voltage (V) equals Current (I) multiplied by Resistance (R)!"
      },
      {
        id: 'cleaner_stan', name: 'CLEANER STAN', topic: 'CLEANER • HYGIENE & CHEMISTRY', x: 10, y: 14,
        skinColor: '#784212', hatColor: '#0d9488', shirtColor: '#99f6e4',
        fact: "CLEANER STAN: Keeping the town spotless! Soaps work because their molecules have a hydrophilic head that bonds with water and a hydrophobic tail that traps grease!"
      },
      {
        id: 'game_designer_ken', name: 'GAME DESIGNER KEN', topic: 'GAME DESIGNER • PIXEL SYSTEMS', x: 17, y: 14,
        skinColor: '#fde68a', hatColor: '#db2777', shirtColor: '#f472b6',
        fact: "GAME DESIGNER KEN: A 16x16 sprite grid contains 256 individual pixels! Transistors act as microscopic electronic switches inside every game console!"
      }
    ]
  },

  // (2,3) N: Amber Desert • S: Bronze Reef • W: Beige Village • E: Silver Geyser
  SAVANNA: {
    id: 'SAVANNA',
    name: 'Scarlet Savanna',
    subtitle: 'N: Amber Desert • S: Bronze Reef • W: Beige Village • E: Silver Geyser',
    theme: { groundA: '#d97706', groundB: '#b45309', path: '#fde68a', grass: '#9a3412', grassTip: '#fb923c', tree: '#15803d', treeTop: '#4ade80', rock: '#b45309', rockLight: '#fcd34d', rockDark: '#78350f' },
    encounters: ['sandshrew', 'diglett', 'mankey', 'doduo', 'cubone', 'rhyhorn'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..C.GGGG....PP....GGGG.C..R",
      "R...GGGGGG..PPPP..GGGGGG...R",
      "R.C.GGGGGG...PP...GGGGGG.C.R",
      "R...........PPPP...........R",
      "R..CCC.....PP..PP.....CCC..R",
      "R.........PP.WW.PP.........R",
      "R..GGGG..PP.WWWW.PP..GGGG..R",
      "R..GGGG.PP..WWWW..PP.GGGG..R",
      "EPPPPPPPP....WW....PPPPPPPPE",
      "EPPPPPPPP..........PPPPPPPPE",
      "R..GGGG..PPPPPPPPPP..GGGG..R",
      "R..GGGG......PP......GGGG..R",
      "R.C..........PP..........C.R",
      "R...CCC.....PPPP.....CCC...R",
      "R..........PP..PP..........R",
      "R..GGGGGG..P....P..GGGGGG..R",
      "R..GGGGGG..PPPPPP..GGGGGG..R",
      "R..C.........PP.........C..R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'DESERT',  spawnX: 13, spawnY: 18 },
      south: { targetMap: 'REEF',    spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'VILLAGE', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'GEYSER',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'psychologist_adler', name: 'DR. ADLER', topic: 'PSYCHOLOGIST • COGNITION', x: 13, y: 11,
        skinColor: '#f5cba7', hatColor: '#4338ca', shirtColor: '#a5b4fc',
        fact: "DR. ADLER: Neurons transmit signals across a microscopic gap called a Synapse using chemical Neurotransmitters, while Myelin insulates axons!"
      },
      {
        id: 'football_player_pele', name: 'FOOTBALLER PELÉ', topic: 'FOOTBALL PLAYER • KINESIOLOGY', x: 8, y: 11,
        skinColor: '#ca8a5b', hatColor: '#16a34a', shirtColor: '#fde047',
        fact: "FOOTBALLER PELÉ: Actin and Myosin are the specialized protein filaments that slide past each other inside muscle fibers, triggered by Calcium ions (Ca2+)!"
      },
      {
        id: 'basketball_player_kobe', name: 'BALLER KOBE', topic: 'BASKETBALL PLAYER • SKELETAL', x: 18, y: 11,
        skinColor: '#784212', hatColor: '#7e22ce', shirtColor: '#facc15',
        fact: "BALLER KOBE: If the body lacks Calcium over time, Osteoporosis will develop, weakening bones! And lacking Vitamin D causes Rickets!"
      },
      {
        id: 'influencer_chloe', name: 'INFLUENCER CHLOE', topic: 'INFLUENCER • COMMUNICATIONS', x: 11, y: 4,
        skinColor: '#fde68a', hatColor: '#ec4899', shirtColor: '#fbcfe8',
        fact: "INFLUENCER CHLOE: Hey besties! Did you know a Portmanteau blends two words together—like 'brunch' or 'podcast'—and a Palindrome reads the same backward?"
      }
    ]
  },

  // (2,4) N: Gray Town • S: Crimson Volcano • W: Scarlet Savanna
  GEYSER: {
    id: 'GEYSER',
    name: 'Silver Geyser',
    subtitle: 'N: Gray Town • S: Crimson Volcano • W: Scarlet Savanna',
    theme: { groundA: '#334155', groundB: '#475569', path: '#fed7aa', grass: '#0f766e', grassTip: '#5eead4', tree: '#7c2d12', treeTop: '#fb923c', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['vulpix', 'magmar', 'lickitung'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..SS..WWWW..PP..WWWW..SS..R",
      "R.GGGG.WWWW.PPPP.WWWW.GGGG.R",
      "R.GGGG......P..P......GGGG.R",
      "R..SS..PPPPPP..PPPPPP..SS..R",
      "R......P....S..S....P......R",
      "R.WWWW.P..GGGGGGGG..P.WWWW.R",
      "R.WWWW.P..GGGGGGGG..P.WWWW.R",
      "R......P....S..S....P......R",
      "EPPPPPPPPPPPPPPPPPPPP..SS..R",
      "EPPPPPPPPPPPPPPPPPPPP......R",
      "R..GGGG.....P..P.....GGGG..R",
      "R..GGGG..SS.P..P.SS..GGGG..R",
      "R..GGGG.....P..P.....GGGG..R",
      "R........PPPPPPPPPP........R",
      "R..WWWW..P........P..WWWW..R",
      "R..WWWW..P..S..S..P..WWWW..R",
      "R........PPPP..PPPP........R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'TOWN',    spawnX: 13, spawnY: 18 },
      south: { targetMap: 'VOLCANO', spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'SAVANNA', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'plumber_mario', name: 'PLUMBER MARIO', topic: 'PLUMBER • FLUID PRESSURE', x: 10, y: 4,
        skinColor: '#fde68a', hatColor: '#dc2626', shirtColor: '#2563eb',
        fact: "PLUMBER MARIO: Maintaining the hot spring pipes! Water boils at 100°C at standard pressure, and evaporation turns liquid water into steam!"
      },
      {
        id: 'painter_ross', name: 'PAINTER ROSS', topic: 'PAINTER • PIGMENTS & STEAM', x: 17, y: 4,
        skinColor: '#fed7aa', hatColor: '#f59e0b', shirtColor: '#f8fafc',
        fact: "PAINTER ROSS: Painting happy little steam clouds! When warm moist air hits cool mountain air, water vapor condenses into visible mist!"
      },
      {
        id: 'decorator_vera', name: 'DECORATOR VERA', topic: 'DECORATOR • MINERAL DESIGN', x: 8, y: 8,
        skinColor: '#e59866', hatColor: '#a855f7', shirtColor: '#f3e8ff',
        fact: "DECORATOR VERA: I designed this resort with Quartz and Granite tiles! Quartz is the most abundant mineral in Earth's continental crust!"
      },
      {
        id: 'housekeeper_marta', name: 'HOUSEKEEPER MARTA', topic: 'HOUSEKEEPER • THERMAL CARE', x: 19, y: 9,
        skinColor: '#a16236', hatColor: '#0284c7', shirtColor: '#e0f2fe',
        fact: "HOUSEKEEPER MARTA: Fresh towels for the baths! The First Law of Thermodynamics states that energy cannot be created or destroyed—only transformed!"
      },
      {
        id: 'janitor_scruffy', name: 'JANITOR GLENN', topic: 'JANITOR • SANITATION SCIENCE', x: 11, y: 14,
        skinColor: '#784212', hatColor: '#15803d', shirtColor: '#86efac',
        fact: "JANITOR GLENN: Scrubbing mineral deposits! Hard water contains dissolved Calcium and Magnesium ions picked up from underground Limestone!"
      },
      {
        id: 'spy_bond', name: 'AGENT CIPHER (SPY)', topic: 'SPY • COVERT RECONNAISSANCE', x: 16, y: 14,
        skinColor: '#ca8a5b', hatColor: '#0f172a', shirtColor: '#334155',
        fact: "AGENT CIPHER: Shh—I'm undercover in the steam! Neutrinos are ghostly subatomic particles that pass right through solid matter almost undetected!"
      }
    ]
  },

  // ====================================================================
  // ROW 3: ['JUNGLE', 'SWAMP', 'COAST', 'REEF', 'VOLCANO']
  // ====================================================================

  // (3,0) N: Fuchsia Shrubland • E: Emerald Swamp
  JUNGLE: {
    id: 'JUNGLE',
    name: 'Jade Jungle',
    subtitle: 'N: Fuchsia Shrubland • E: Emerald Swamp',
    theme: { groundA: '#14532d', groundB: '#166534', path: '#fde047', grass: '#15803d', grassTip: '#86efac', tree: '#052e16', treeTop: '#4ade80' },
    encounters: ['chespin', 'fennekin', 'froakie', 'budew'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..FF..GGGG..PP..GGGG..FF..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..FF.......P..P.......FF..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....F..F....PGGGG..T",
      "T..GGGGP....FFFF....PGGGG..T",
      "T......P..FFFFFFFF..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "T...........PPPPPPPPPPPPPPPE",
      "T...........PPPPPPPPPPPPPPPE",
      "T......PPPPPPPPPPPPPP......T",
      "T..GGGGP....F..F....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..FF.......P..P.......FF..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..FF..GGGG..PP..GGGG..FF..T",
      "T............PP............T",
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'SHRUBLAND', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'SWAMP',     spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'chef_auguste', name: 'CHEF AUGUSTE', topic: 'CULINARY SCIENTIST • MAILLARD', x: 13, y: 8,
        skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#f8fafc',
        fact: "CHEF AUGUSTE: Bon appétit! Welcome to the Kalos starter grove! Plants store solar energy as glucose carbohydrates in their chloroplasts!"
      },
      {
        id: 'f1_racer_jonathan', name: 'F1 RACER JONATHAN', topic: 'F1 RACER • BUDSUM BUDDY', x: 7, y: 5,
        skinColor: '#f5cba7', hatColor: '#dc2626', shirtColor: '#ffffff',
        fact: "F1 RACER JONATHAN: Vroom! Vroom! I Love my buddy so much I named her Budsum!"
      },
      {
        id: 'budsum_budew', name: 'BUDSUM (BUDEW)', topic: 'PARTNER POKéMON • BUDEW', x: 8, y: 5,
        isMonster: true, monsterId: 'budew',
        fact: "BUDSUM THE BUDEW: I love Jonathan too. Budew~ Budew~ <3"
      }
    ]
  },

  // (3,1) N: Teal Forest • S: Purple Woods • W: Jade Jungle • E: Golden Coast
  SWAMP: {
    id: 'SWAMP',
    name: 'Emerald Swamp',
    subtitle: 'N: Teal Forest • S: Purple Woods • W: Jade Jungle • E: Golden Coast',
    theme: { groundA: '#134e4a', groundB: '#115e59', path: '#99f6e4', grass: '#065f46', grassTip: '#34d399', tree: '#042f2e', treeTop: '#0d9488' },
    encounters: ['paras', 'venonat', 'tangela', 'grimer'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T.TTTT..GGGG.PP.GGGG..TTTT.T",
      "T.TTTT..GGGG.PP.GGGG..TTTT.T",
      "T..MM...GGGG.PP.GGGG...MM..T",
      "T..GGG..PPPPPPPPPPPP..GGG..T",
      "T..GGG..P..MMMMMM..P..GGG..T",
      "T..GGG..P..MMMMMM..P..GGG..T",
      "T.......P....FF....P.......T",
      "T.TTTT..PPPPPPPPPPPP.......T",
      "EPPPPPPPPPPPPPPPP...PPPPPPPE",
      "EPPPPPPPPPPPPPPPP...PPPPPPPE",
      "T..GGGGGGG...PP...GGGGGGG..T",
      "T..GGGGGGG..PPPP..GGGGGGG..T",
      "T..GGGGGGG.PP..PP.GGGGGGG..T",
      "T...MM.....P.FF.P.....MM...T",
      "T.TTTT....PP....PP....TTTT.T",
      "T.TTTT....PPPPPPPP....TTTT.T",
      "T......GGGG..PP..GGGG......T",
      "T......GGGG..PP..GGGG......T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'FOREST', spawnX: 13, spawnY: 18 },
      south: { targetMap: 'WOODS',  spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'JUNGLE', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'COAST',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'painter_monet', name: 'PAINTER MONET', topic: 'PAINTER • IMPRESSIONISM', x: 10, y: 8,
        skinColor: '#fde68a', hatColor: '#ec4899', shirtColor: '#fbcfe8',
        fact: "PAINTER MONET: Underground layers of water-bearing permeable rock are called Aquifers! And Iodine deficiency causes Goiter!"
      },
      {
        id: 'fashion_designer_coco', name: 'DESIGNER COCO', topic: 'FASHION DESIGNER • TEXTILES', x: 15, y: 8,
        skinColor: '#a16236', hatColor: '#be185d', shirtColor: '#fbcfe8',
        fact: "DESIGNER COCO: Severe dietary protein deficiency causes Kwashiorkor, while Niacin (Vitamin B3) deficiency causes Pellagra!"
      },
      {
        id: 'graphic_designer_saul', name: 'DESIGNER SAUL', topic: 'GRAPHIC DESIGNER • COLOR THEORY', x: 13, y: 12,
        skinColor: '#fed7aa', hatColor: '#7c3aed', shirtColor: '#ddd6fe',
        fact: "DESIGNER SAUL: In traditional subtractive pigment mixing, Red, Yellow, and Blue are the primary colors!"
      },
      {
        id: 'psychopath_rafiki', name: 'PSYCHOPATH RAFIKI', topic: 'FROM FAR FAR AWAY • MANDRILL', x: 2, y: 3,
        skinColor: '#555555', hatColor: '#7c3aed', shirtColor: '#ddd6fe',
        fact: "PSYCHOPATH RAFIKI: Did you know? A psychopath gives birth to another psychopath without the birds and the bees! That is the circle of psychopathic life."
      }
    ]
  },

  // (3,2) N: Beige Village • S: Navy Abyss • W: Emerald Swamp • E: Bronze Reef
  COAST: {
    id: 'COAST',
    name: 'Golden Coast',
    subtitle: 'N: Beige Village • S: Navy Abyss • W: Emerald Swamp • E: Bronze Reef',
    theme: { groundA: '#fde047', groundB: '#facc15', path: '#fef08a', grass: '#0d9488', grassTip: '#5eead4', tree: '#15803d', treeTop: '#4ade80' },
    encounters: ['squirtle', 'psyduck', 'poliwag', 'krabby'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..K........PPPP........K..T",
      "T..GGGGGG...PPPP...GGGGGG..T",
      "T..GGGGGG....PP....GGGGGG..T",
      "T..GGGGGG...PPPP...GGGGGG..T",
      "T..K.......PP..PP.......K..T",
      "T..FFFF...PP....PP...FFFF..T",
      "T........PPPPPPPPPP........T",
      "T..GGGG..K...PP...K..GGGG..T",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "EPPPPPPPPPPPPBBPPPPPPPPPPPPE",
      "TWWWWWWWWKKKKBBKKKKWWWWWWWWT",
      "TWWWWWWWWWWWWBBWWWWWWWWWWWWT",
      "TWWWWWWWWWWWWBBWWWWWWWWWWWWT",
      "TWWWWWWWW...PPPP...WWWWWWWWT",
      "TWWWWWWWK..GGGGGG..KWWWWWWWT",
      "TWWWWWWWK..GGGGGG..KWWWWWWWT",
      "TWWWWWWWW...PPPP...WWWWWWWWT",
      "TWWWWWWWWWWWWPPWWWWWWWWWWWWT",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'VILLAGE', spawnX: 13, spawnY: 18 },
      south: { targetMap: 'ABYSS',   spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'SWAMP',   spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'REEF',    spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'ecologist_lin', name: 'ECOLOGIST LIN', topic: 'ECOLOGIST • MARINE HABITATS', x: 13, y: 7,
        skinColor: '#e59866', hatColor: '#16a34a', shirtColor: '#4ade80',
        fact: "ECOLOGIST LIN: Water covers 71% of Earth! An Estuary is a coastal body where fresh river water meets salt ocean water!"
      },
      {
        id: 'swimmer_marina', name: 'SWIMMER MARINA', topic: 'SWIMMER • HYDROLOGY', x: 10, y: 8,
        skinColor: '#fed7aa', hatColor: '#0284c7', shirtColor: '#7dd3fc',
        fact: "SWIMMER MARINA: Osmosis is the movement of water molecules across a semipermeable membrane, and pure water boils at 100°C at standard pressure!"
      },
      {
        id: 'triathlete_troy', name: 'TRIATHLETE TROY', topic: 'TRIATHLETE • NUTRITION', x: 16, y: 8,
        skinColor: '#a16236', hatColor: '#ea580c', shirtColor: '#fdba74',
        fact: "TRIATHLETE TROY: Swim, bike, run! If the body lacks Thiamine (Vitamin B1), Beriberi will develop; if it lacks Vitamin C, Scurvy will occur!"
      },
      {
        id: 'overworld_squirtle', name: 'FRIENDLY SQUIRTLE', topic: 'OVERWORLD POKéMON • SHELL', x: 13, y: 14,
        isMonster: true, monsterId: 'squirtle',
        fact: "SQUIRTLE: ♪ Squirtle-squirt! ♪ (Limestone is a sedimentary rock formed largely from the skeletal remains of marine organisms!)"
      }
    ]
  },

  // (3,3) N: Scarlet Savanna • S: Obsidian District • W: Golden Coast • E: Crimson Volcano
  REEF: {
    id: 'REEF',
    name: 'Bronze Reef',
    subtitle: 'N: Scarlet Savanna • S: Obsidian District • W: Golden Coast • E: Crimson Volcano',
    theme: { groundA: '#f59e0b', groundB: '#d97706', path: '#fef3c7', grass: '#0284c7', grassTip: '#38bdf8', tree: '#15803d', treeTop: '#4ade80' },
    encounters: ['tentacool', 'staryu', 'meowth', 'snorlax', 'kangaskhan'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..K........PPPP........K..T",
      "T..GGGGGG...PPPP...GGGGGG..T",
      "T..GGGGGG....PP....GGGGGG..T",
      "T..GGGGGG...PPPP...GGGGGG..T",
      "T..........PP..PP..........T",
      "T..FFFF...PP....PP...FFFF..T",
      "T........PPPPPPPPPP........T",
      "T..GGGG..K...PP...K..GGGG..T",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "EPPPPPPPPPPPPBBPPPPPPPPPPPPE",
      "TWWWWWWWWKKKKBBKKKKWWWWWWWWT",
      "TWWWWWWWWWWWWBBWWWWWWWWWWWWT",
      "TWWWWWWWWWWWWBBWWWWWWWWWWWWT",
      "TWWWWWWWW...PPPP...WWWWWWWWT",
      "TWWWWWWWK..GGGGGG..KWWWWWWWT",
      "TWWWWWWWK..GGGGGG..KWWWWWWWT",
      "TWWWWWWWW...PPPP...WWWWWWWWT",
      "TWWWWWWWWWWWWBBWWWWWWWWWWWWT",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'SAVANNA',  spawnX: 13, spawnY: 18 },
      south: { targetMap: 'DISTRICT', spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'COAST',    spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'VOLCANO',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'actor_olivier', name: 'ACTOR OLIVIER', topic: 'ACTOR • DRAMATIC LITERATURE', x: 11, y: 7,
        skinColor: '#f5cba7', hatColor: '#991b1b', shirtColor: '#fecaca',
        fact: "ACTOR OLIVIER: 'Deafening silence' is a classic Oxymoron! And using symbolic characters to express a deeper moral truth is known as an Allegory!"
      },
      {
        id: 'photographer_ansel', name: 'PHOTOGRAPHER ANSEL', topic: 'PHOTOGRAPHER • OPTICS', x: 16, y: 7,
        skinColor: '#fed7aa', hatColor: '#334155', shirtColor: '#cbd5e1',
        fact: "PHOTOGRAPHER ANSEL: The Occipital Lobe of the human brain processes visual information, and lack of Vitamin A causes Night Blindness!"
      },
      {
        id: 'videographer_zack', name: 'VIDEOGRAPHER ZACK', topic: 'VIDEOGRAPHER • PHASE CHANGES', x: 13, y: 10,
        skinColor: '#a16236', hatColor: '#475569', shirtColor: '#e2e8f0',
        fact: "VIDEOGRAPHER ZACK: When water vapor turns directly into ice crystals without becoming liquid first, that phase transition is called Deposition!"
      },
      {
        id: 'chauffeur_jarvis', name: 'CHAUFFEUR JARVIS', topic: 'CHAUFFEUR • KINEMATICS', x: 9, y: 5,
        skinColor: '#e59866', hatColor: '#1e293b', shirtColor: '#94a3b8',
        fact: "CHAUFFEUR JARVIS: Smooth driving relies on physics! Aerodynamic Drag resists a vehicle's forward Thrust, and seatbelts protect passengers against inertia!"
      },
      {
        id: 'captain_ahab', name: 'CAPTAIN AHAB', topic: 'CAPTAIN • CORIOLIS NAVIGATION', x: 12, y: 14,
        skinColor: '#784212', hatColor: '#1e3a8a', shirtColor: '#fde047',
        fact: "CAPTAIN AHAB: Navigating the high seas! The Coriolis Effect deflects moving winds and ocean currents due to Earth's rotation!"
      },
      {
        id: 'sailor_popeye', name: 'SAILOR MARCO', topic: 'SAILOR • SCURVY & NUTRITION', x: 15, y: 14,
        skinColor: '#ca8a5b', hatColor: '#0284c7', shirtColor: '#f8fafc',
        fact: "SAILOR MARCO: Ahoy! Sailors on long ocean voyages eat citrus fruits because lacking Vitamin C causes Scurvy, and lacking Iron causes Anemia!"
      },
      {
        id: 'judge_judith', name: 'JUDGE JUDITH', topic: 'JUDGE • LOGIC & EVIDENCE', x: 18, y: 5,
        skinColor: '#fde68a', hatColor: '#0f172a', shirtColor: '#e2e8f0',
        fact: "JUDGE JUDITH: Order in the court! Sound legal reasoning requires weighing evidence objectively with the Frontal Lobe—the seat of executive judgment!"
      }
    ]
  },

  // (3,4) N: Silver Geyser • W: Bronze Reef
  VOLCANO: {
    id: 'VOLCANO',
    name: 'Crimson Volcano',
    subtitle: 'N: Silver Geyser • W: Bronze Reef',
    theme: { groundA: '#450a0a', groundB: '#7f1d1d', path: '#fca5a5', grass: '#991b1b', grassTip: '#f97316', tree: '#1c1917', treeTop: '#dc2626', rock: '#450a0a', rockLight: '#ef4444', rockDark: '#1c1917' },
    encounters: ['charmander', 'growlithe', 'ponyta'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..LLGGGG....PP....GGGGLL..R",
      "R...GGGGGG..PPPP..GGGGGG...R",
      "R...GGGGGG...PP...GGGGGG...R",
      "R...........PPPP...........R",
      "R..RRR.....PP..PP.....RRR..R",
      "R.........PP.LL.PP.........R",
      "R..GGGG..PP.LLLL.PP..GGGG..R",
      "R..GGGG.PP..LLLL..PP.GGGG..R",
      "EPPPPPPPP....LL....PPPPPPPPR",
      "EPPPPPPPP..........PPPPPPPPR",
      "R..GGGG..PPPPPPPPPP..GGGG..R",
      "R..GGGG......PP......GGGG..R",
      "R............PP............R",
      "R...RRR.....PPPP.....RRR...R",
      "R..........PP..PP..........R",
      "R..GGGGGG..P....P..GGGGGG..R",
      "R..GGGGGG..PPPPPP..GGGGGG..R",
      "R..LL..................LL..R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'GEYSER', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'REEF',   spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'dj_nova', name: 'DJ NOVA', topic: 'DJ • ACOUSTICS & ELECTRONICS', x: 9, y: 9,
        skinColor: '#f5cba7', hatColor: '#06b6d4', shirtColor: '#cffafe',
        fact: "DJ NOVA: Dropping the bass! Capacitors store energy in an electric field, and Kirchhoff's Current Law states that current entering a node equals current leaving it!"
      },
      {
        id: 'singer_paris', name: 'SINGER PARIS', topic: 'SINGER • VOCAL RESONANCE', x: 11, y: 5,
        skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#ffe4e6',
        fact: "SINGER PARIS: Heating a gas until its atoms become ionized creates Plasma—the fourth state of matter! And the Kelvin scale starts at Absolute Zero! Do you know who was in Paris before?"
      },
      {
        id: 'guitarist_slash', name: 'GUITARIST AXEL', topic: 'GUITARIST • ELECTROMAGNETISM', x: 16, y: 5,
        skinColor: '#a16236', hatColor: '#111827', shirtColor: '#fca5a5',
        fact: "GUITARIST AXEL: Electric guitar pickups turn string vibrations into current! Current is measured in Amperes, Potential in Volts, and Power in Watts!"
      },
      {
        id: 'drummer_bonzo', name: 'DRUMMER BONZO', topic: 'DRUMMER • RHYTHM & CEREBELLUM', x: 18, y: 9,
        skinColor: '#5c3317', hatColor: '#d97706', shirtColor: '#fef3c7',
        fact: "DRUMMER BONZO: Keeping complex polyrhythms requires the Cerebellum—the part of the brain that coordinates voluntary movement, balance, and timing!"
      },
      {
        id: 'breakdancer_spin', name: 'B-BOY SPIN', topic: 'BREAKDANCER • ANGULAR MOMENTUM', x: 13, y: 12,
        skinColor: '#ca8a5b', hatColor: '#eab308', shirtColor: '#fef08a',
        fact: "B-BOY SPIN: Molten rock underground is Magma, and once it erupts onto the surface it's Lava! Subduction occurs when one tectonic plate sinks under another!"
      },
      {
        id: 'overworld_moltres', name: 'MOLTRES', topic: 'LEGENDARY POKéMON • THERMODYNAMICS', x: 13, y: 4,
        isMonster: true, monsterId: 'moltres', isLegendary: true,
        fact: "MOLTRES: Gyaoooh! (An Endothermic reaction absorbs heat from its surroundings, while an Exothermic reaction releases heat!)"
      },
      {
        id: 'overworld_groudon', name: 'GROUDON', topic: 'LEGENDARY POKéMON • TECTONIC PLATES', x: 16, y: 11,
        isMonster: true, monsterId: 'groudon', isLegendary: true,
        fact: "GROUDON: Grraaah! (Groudon shaped the continents! Orogeny is the geological process where tectonic plate compression builds mountain ranges!)"
      },
      {
        id: 'homeless_nobody', name: 'HOMELESS NOBODY', topic: 'STRANDED • REFUGEE', x: 26, y: 16,
        skinColor: '#ca8a5b', hatColor: 'gray', shirtColor: 'brown',
        fact: "HOMELESS NOBODY: I HAVE NOTHING! I HAVE NOTHING TO LOSE! I HAVE NOTHING TO LOSE! I HAVE NOTHING TO LOSE! I HAVE NOTHING TO LOSE!!!!!!!!!!!"
      }
    ]
  },

  // ====================================================================
  // ROW 4: ['OCEAN', 'WOODS', 'ABYSS', 'DISTRICT', 'BADLANDS']
  // ====================================================================

  // (4,0) DETACHED CORNER — FLY ONLY
  OCEAN: {
    id: 'OCEAN',
    name: 'Sapphire Ocean',
    subtitle: 'DETACHED CORNER • ACCESSIBLE BY FLY ONLY',
    theme: { groundA: '#083344', groundB: '#164e63', path: '#67e8f9', grass: '#0e7490', grassTip: '#22d3ee', tree: '#042f2e', treeTop: '#06b6d4', rock: '#155e75', rockLight: '#a5f3fc', rockDark: '#083344' },
    encounters: ['omanyte', 'kabuto'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..KK..GGGG..PP..GGGG..KK..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..KK.......P..P.......KK..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....K..K....PGGGG..R",
      "R..GGGGP....WWWW....PGGGG..R",
      "R......P..KKWWWWKK..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPP...........R",
      "R...........PPPP...........R",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....K..K....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..KK.......P..P.......KK..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..KK..GGGG......GGGG..KK..R",
      "R..........................R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {},
    npcs: [
      {
        id: 'archaeologist_indy', name: 'DR. INDIANA', topic: 'MARINE ARCHAEOLOGIST • FOSSILS', x: 13, y: 8,
        skinColor: '#e59866', hatColor: '#78350f', shirtColor: '#fde68a',
        fact: "DR. INDIANA: Sedimentary rock layers preserve marine fossils over millions of years! Ancient Helix and Dome fossils rest in this subtidal reef!"
      },
      {
        id: 'overworld_kyogre', name: 'KYOGRE', topic: 'LEGENDARY POKéMON • HYDROSPHERE', x: 14, y: 7,
        isMonster: true, monsterId: 'kyogre', isLegendary: true,
        fact: "KYOGRE: Vwooooh! (Kyogre expanded the seas! The hydrosphere covers 71% of Earth's surface and regulates global climate!)"
      }
    ]
  },

  // (4,1) N: Emerald Swamp • E: Navy Abyss
  WOODS: {
    id: 'WOODS',
    name: 'Purple Woods',
    subtitle: 'N: Emerald Swamp • E: Navy Abyss',
    theme: { groundA: '#2e1065', groundB: '#14532d', path: '#a855f7', grass: '#15803d', grassTip: '#c084fc', tree: '#1e1b4b', treeTop: '#22c55e' },
    encounters: ['oddish', 'bellsprout', 'ekans', 'zubat', 'koffing'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..UU..GGGG..PP..GGGG..UU..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..UU.......P..P.......UU..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....U..U....PGGGG..T",
      "T..GGGGP....MMMM....PGGGG..T",
      "T......P..UUMMMMUU..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "T...........PPPPPPPPPPPPPPPE",
      "T..UU.......P..PPPPPPPPPPPPE",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....U..U....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..UU.......P..P.......UU..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..UU..GGGG..PP..GGGG..UU..T",
      "T............PP............T",
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'SWAMP', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'ABYSS', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'game_tester_zack', name: 'GAME TESTER ZACK', topic: 'GAME TESTER • QA & DEBUGGING', x: 10, y: 4,
        skinColor: '#fed7aa', hatColor: '#16a34a', shirtColor: '#86efac',
        fact: "GAME TESTER ZACK: Testing collision boxes around these giant toadstools! Complete metamorphosis in insects goes Egg, Larva, Pupa, and Adult!"
      },
      {
        id: 'sweet_tester_willy', name: 'SWEET TESTER CANDY', topic: 'SWEET TESTER • PLANT SUGARS', x: 17, y: 4,
        skinColor: '#e59866', hatColor: '#ec4899', shirtColor: '#fbcfe8',
        fact: "SWEET TESTER CANDY: Tasting botanical nectars! In vascular plants, Phloem is the tissue that distributes sweet sugars made during photosynthesis!"
      },
      {
        id: 'toy_tester_woody', name: 'TOY TESTER TOBY', topic: 'TOY TESTER • MATERIAL SAFETY', x: 13, y: 8,
        skinColor: '#f5cba7', hatColor: '#ef4444', shirtColor: '#fde047',
        fact: "TOY TESTER TOBY: Checking durability! Arthropods have tough external skeletons made of Chitin, while plant cells are reinforced by Cell Walls!"
      }
    ]
  },

  // (4,2) N: Golden Coast • W: Purple Woods • E: Obsidian District
  ABYSS: {
    id: 'ABYSS',
    name: 'Navy Abyss',
    subtitle: 'N: Golden Coast • W: Purple Woods • E: Obsidian District',
    theme: { groundA: '#0f172a', groundB: '#1e3a8a', path: '#38bdf8', grass: '#0369a1', grassTip: '#2dd4bf', tree: '#020617', treeTop: '#0284c7', rock: '#1e293b', rockLight: '#64748b', rockDark: '#020617' },
    encounters: ['horsea', 'slowpoke', 'dratini'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..K........PPPP........K..R",
      "R..GGGGGG...PPPP...GGGGGG..R",
      "R..GGGGGG....PP....GGGGGG..R",
      "R..GGGGGG...PPPP...GGGGGG..R",
      "R..........PP..PP..........R",
      "R..WWWW...PP....PP...WWWW..R",
      "R..KKKK..PPPPPPPPPP..KKKK..R",
      "R..GGGG......PP......GGGG..R",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "EPPPPPPPPPPPPBBPPPPPPPPPPPPE",
      "RWWWWWWWWKKKKBBKKKKWWWWWWWWR",
      "RWWWWWWWWWWWWBBWWWWWWWWWWWWR",
      "RWWWWWWWWWWWWBBWWWWWWWWWWWWR",
      "RWWWWWWWW...PPPP...WWWWWWWWR",
      "RWWWWWWWK..GGGGGG..KWWWWWWWR",
      "RWWWWWWWK..GGGGGG..KWWWWWWWR",
      "RWWWWWWWW..........WWWWWWWWR",
      "RWWWWWWWWWWWWWWWWWWWWWWWWWWR",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'COAST',    spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'WOODS',    spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'DISTRICT', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'scuba_diver_cousteau', name: 'DIVER COUSTEAU', topic: 'SCUBA DIVER • THERMOHALINE', x: 11, y: 7,
        skinColor: '#e59866', hatColor: '#0284c7', shirtColor: '#38bdf8',
        fact: "DIVER COUSTEAU: Thermohaline circulation is the global deep-ocean conveyor belt driven by differences in water temperature and salinity!"
      },
      {
        id: 'overworld_zapdos', name: 'ZAPDOS', topic: 'LEGENDARY POKéMON • BIOELECTRICITY', x: 13, y: 14,
        isMonster: true, monsterId: 'zapdos', isLegendary: true,
        fact: "ZAPDOS: Zzaaap! (Saltwater conducts electricity because dissolved sodium and chloride ions are free to move and carry electric charge!)"
      }
    ]
  },

  // (4,3) N: Bronze Reef • W: Navy Abyss
  DISTRICT: {
    id: 'DISTRICT',
    name: 'Obsidian District',
    subtitle: 'N: Bronze Reef • W: Navy Abyss',
    theme: {
      groundA: '#090d16', groundB: '#111827', path: '#27272a',
      grass: '#1e1b4b', grassTip: '#dc2626', tree: '#020617',
      treeTop: '#3f3f46', rock: '#18181b', rockLight: '#52525b', rockDark: '#09090b'
    },
    encounters: ['umbreon', 'murkrow', 'houndoom', 'absol'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..NN..GGGG..PP..GGGG..NN..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..NN.......P..P.......NN..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....N..N....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..NN....NN..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EPPPPPPPPPPPPPPP...........R",
      "EPPPPPPPPPPPPPPP...........R",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....N..N....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..NN.......P..P.......NN..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..NN..GGGG......GGGG..NN..R",
      "R..........................R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'REEF',  spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'ABYSS', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'cereal_killer_crunch', name: 'CEREAL KILLER CRUNCH', topic: 'CEREAL KILLER • GRAIN & NUTRITION', x: 9, y: 4,
        skinColor: '#fed7aa', hatColor: '#dc2626', shirtColor: '#fde047',
        fact: "CEREAL KILLER CRUNCH: Muahaha! I just demolished three boxes of frosted cornflakes! Whole-grain cereals are rich in Thiamine (Vitamin B1), which prevents Beriberi!"
      },
      {
        id: 'gangster_vinnie', name: 'GANGSTER VINNIE', topic: 'GANGSTER • BLACK HOLES & GRAVITY', x: 18, y: 4,
        skinColor: '#ca8a5b', hatColor: '#18181b', shirtColor: '#71717a',
        fact: "GANGSTER VINNIE: Watch your step in these dark alleys, kid! Nothing escapes a Black Hole once it crosses the Event Horizon—not even light, down to the Gravitational Singularity!"
      },
      {
        id: 'criminal_bandit', name: 'CRIMINAL NIGAR', topic: 'CRIMINAL • DARK ENERGY & COSMOS', x: 10, y: 14,
        skinColor: '#000000', hatColor: '#3f3f46', shirtColor: '#e4e4e7',
        fact: "CRIMINAL NIGAR: Hiding in the shadows! Are you Chinese? Give me all your money! Give me your computer! Give me your phones! Give me your passports!"
      },
      {
        id: 'overworld_umbreon', name: 'SHADOW UMBREON', topic: 'DARK POKéMON • BIOLUMINESCENCE', x: 17, y: 8,
        isMonster: true, monsterId: 'umbreon',
        fact: "UMBREON: ★ Umbree-on! ★ (Umbreon's golden rings glow in the dark! A Pulsar is a rapidly rotating neutron star that sweeps beams of radiation across dark space!)"
      },
      {
        id: 'overworld_houndoom', name: 'WILD HOUNDOOM', topic: 'DARK POKéMON • SUPERNOVA', x: 8, y: 8,
        isMonster: true, monsterId: 'houndoom',
        fact: "HOUNDOOM: ★ Awooooo! ★ (Houndoom prowls the midnight alley! When a massive supergiant star explodes at the end of its life cycle, it triggers a Supernova!)"
      },
      {
        id: 'overworld_murkrow', name: 'SCHEMING MURKROW', topic: 'DARK POKéMON • QUASARS', x: 14, y: 14,
        isMonster: true, monsterId: 'murkrow',
        fact: "MURKROW: ♪ Krow-krow! ♪ (Murkrow collects shiny trinkets in the dark! A Quasar is an extremely luminous active galactic nucleus powered by a supermassive black hole!)"
      },
      {
        id: 'overworld_absol', name: 'MYSTIC ABSOL', topic: 'DARK POKéMON • SEISMOLOGY', x: 17, y: 14,
        isMonster: true, monsterId: 'absol',
        fact: "ABSOL: ★ Sol-sol! ★ (Absol senses impending natural disasters! Earthquakes are measured on the Moment Magnitude Scale—formerly the Richter Scale!)"
      }
    ]
  },

  // (4,4) DETACHED CORNER — FLY ONLY
  BADLANDS: {
    id: 'BADLANDS',
    name: 'Ruby Badlands',
    subtitle: 'DETACHED CORNER • ACCESSIBLE BY FLY ONLY',
    theme: {
      groundA: '#9a3412', groundB: '#c2410c', path: '#fde68a',
      grass: '#7c2d12', grassTip: '#38bdf8', tree: '#431407',
      treeTop: '#f97316', rock: '#b91c1c', rockLight: '#fca5a5', rockDark: '#450a0a'
    },
    encounters: ['porygon'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..QQ..GGGG......GGGG..QQ..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..QQ.......P..P.......QQ..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....Q..Q....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..QQ....QQ..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPP...........R",
      "R...........PPPP...........R",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....Q..Q....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..QQ.......P..P.......QQ..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..QQ..GGGG......GGGG..QQ..R",
      "R..........................R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {},
    npcs: [
      {
        id: 'alien_commander_xylar', name: 'ALIEN COMMANDER XYLAR', topic: 'ALIEN • LUNAR EROSION & GEOLOGY', x: 10, y: 4,
        isAlien: true, skinColor: '#4ade80', hatColor: '#22c55e', shirtColor: '#a855f7',
        fact: "COMMANDER XYLAR: Greetings, Earthling! We landed at Ruby Badlands because its red ochre cliffs and gullies carved by wind and rain erosion look just like the Moon!"
      },
      {
        id: 'alien_navigator_zog', name: 'ALIEN NAVIGATOR ZOG', topic: 'ALIEN • GRAVITY & TIDES', x: 17, y: 4,
        isAlien: true, skinColor: '#4ade80', hatColor: '#4ade80', shirtColor: '#38bdf8',
        fact: "NAVIGATOR ZOG: Bleep-blorp! From this Moon Viewpoint, remember that the Moon's gravitational pull is the primary force driving ocean tides on Earth!"
      },
      {
        id: 'alien_biologist_blorp', name: 'ALIEN SCIENTIST VEX', topic: 'ALIEN • ASTROBIOLOGY & DNA', x: 10, y: 15,
        isAlien: true, skinColor: '#4ade80', hatColor: '#10b981', shirtColor: '#f472b6',
        fact: "SCIENTIST VEX: Scanning terrestrial lifeforms! Earth organisms encode genetic information in DNA using four nitrogenous bases: Adenine, Thymine, Cytosine, and Guanine!"
      },
      {
        id: 'alien_scout_orion', name: 'ALIEN SCOUT ORION', topic: 'ALIEN • WORMHOLES & SPACETIME', x: 17, y: 15,
        isAlien: true, skinColor: '#4ade80', hatColor: '#84cc16', shirtColor: '#fde047',
        fact: "SCOUT ORION: Our saucer warped here through an Einstein-Rosen bridge—also known in physics as a Wormhole connecting distant points in spacetime!"
      },
      {
        id: 'overworld_deoxys', name: 'COSMIC DEOXYS', topic: 'EXTRATERRESTRIAL POKéMON • COSMOS', x: 13, y: 8,
        isMonster: true, monsterId: 'deoxys', isLegendary: true,
        fact: "DEOXYS: Vwooo-shhh! (Deoxys crystallized from a space virus inside a meteor! Gamma rays are the highest-energy electromagnetic radiation in the cosmos!)"
      }
    ]
  },

  // ====================================================================
  // EAST ASIA REGION (LINKED TO BEIGE VILLAGE VIA 2x2 PORTAL AT 50 DEX)
  // ====================================================================

  // E1. HONG_KONG -> Ivory Metro
  HONG_KONG: {
    id: 'HONG_KONG',
    name: 'Ivory Metro',
    subtitle: 'N: Vermilion Wall • E(SWIM): Viridian Isle • W: Gilded Casino • PORTAL: Beige Village',
    region: 'EAST_ASIA',
    theme: { groundA: '#1e293b', groundB: '#334155', path: '#f43f5e', grass: '#0d9488', grassTip: '#2dd4bf', tree: '#0f172a', treeTop: '#fb7185', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['mienfoo', 'stufful', 'greavard', 'patrat', 'pidove', 'trubbish'],
    rows: [
      "HHHHHHHHHHHHHEEHHHHHHHHHHHHH",
      "H..YYYY..PPPPPPPPPP..YYYY..H",
      "H.GGGGGG.P..HHHH..P.GGGGGG.H",
      "H.GGGGGG.P..HDDH..P.GGGGGG.H",
      "H........P........P........H",
      "H..YYYY..PPPPPPPPPP..YYYY..H",
      "H........P........P........H",
      "H.GGGGGG.P.PPPPPP.P.GGGGGG.H",
      "H........P.P....P.P........H",
      "EPPPPPPPPP.P....P.PPPPPPWWWE",
      "EPPPPPPPPP.P....P.PPPPPPWWWE",
      "H........P.PPPPPP.P........H",
      "HWWWWWWWWP........PWWWWWWWWH",
      "HWWWWWWWWBBBBBBBBBBWWWWWWWWH",
      "HWWWWWWWWPPPPPPPPPPWWWWWWWWH",
      "H..YYYY......PP......YYYY..H",
      "H.GGGGGGG.PPPPPPPP.GGGGGGG.H",
      "H.GGGGGGG.P..FF..P.GGGGGGG.H",
      "H.........P......P.........H",
      "HHHHHHHHHHHHHHHHHHHHHHHHHHHH"
    ],
    exits: {
      north: { targetMap: 'CHINA',  spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'MACAU',  spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'TAIWAN', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'hk_investment_banker', name: 'BANKER KEVIN (CENTRAL)', topic: 'INVESTMENT BANKER • COMPOUND INTEREST', x: 10, y: 5,
        skinColor: '#fde68a', hatColor: '#0f172a', shirtColor: '#38bdf8',
        fact: "INVESTMENT BANKER KEVIN: Time is money in Central IFC! Compound interest grows exponentially, and the Hang Seng Index tracks the largest companies on the Hong Kong Stock Exchange!"
      },
      {
        id: 'hk_lion_dancer', name: 'SIFU WONG (LION DANCER)', topic: 'LION DANCER • ACOUSTICS & KINEMATICS', x: 17, y: 5,
        skinColor: '#f5cba7', hatColor: '#dc2626', shirtColor: '#facc15',
        fact: "LION DANCER SIFU WONG: Kung Hei Fat Choy! High-pole Lion Dancing requires explosive skeletal muscle ATP and precise balance coordinated by the brain's Cerebellum!"
      },
      {
        id: 'hk_dim_sum_chef', name: 'DIM SUM MASTER CHAN', topic: 'DIM SUM CHEF • STEAM CONVECTION', x: 11, y: 8,
        skinColor: '#fed7aa', hatColor: '#f8fafc', shirtColor: '#ffffff',
        fact: "DIM SUM MASTER CHAN: Har Gow and Siu Mai! Bamboo steamers cook dumplings evenly because rising water vapor releases latent heat of vaporization when it condenses!"
      },
      {
        id: 'hk_star_ferry_captain', name: 'CAPTAIN LEUNG (STAR FERRY)', topic: 'FERRY CAPTAIN • BUOYANCY', x: 12, y: 13,
        skinColor: '#e59866', hatColor: '#15803d', shirtColor: '#f8fafc',
        fact: "CAPTAIN LEUNG: Crossing Victoria Harbour since 1888! By Archimedes' Principle, our Star Ferry floats because the upward buoyant force equals the weight of displaced seawater!"
      },
      {
        id: 'hk_ding_ding_driver', name: 'DRIVER UNCLE HO (DING DING)', topic: 'TRAM DRIVER • OVERHEAD CIRCUITS', x: 18, y: 11,
        skinColor: '#ca8a5b', hatColor: '#166534', shirtColor: '#4ade80',
        fact: "UNCLE HO: Ding-Ding! Hong Kong's double-decker trams draw direct current (DC) electricity from overhead pantograph wires and complete the circuit through the steel rails!"
      },
      {
        id: 'hk_nurse_joy', name: 'NURSE JOY (HK)', topic: 'NURSE • PARTY HEAL', x: 14, y: 4,
        skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true,
        fact: "NURSE JOY: Welcome to Ivory Metro! I've fully healed your Pokémon party! Step into the glowing 2×2 Portal in the center whenever you want to warp back to Beige Village!"
      },
      {
        id: 'overworld_lugia', name: 'GUARDIAN LUGIA', topic: 'LEGENDARY POKéMON • OCEAN STORMS', x: 25, y: 13,
        isMonster: true, monsterId: 'lugia', isLegendary: true,
        fact: "LUGIA: Gyaaaoh! (Lugia calms raging typhoons across Victoria Harbour! The character 水 [shuǐ] means Water and 風 [fēng] means Wind!)"
      }
    ]
  },

  // E2. MACAU -> Gilded Casino
  MACAU: {
    id: 'MACAU',
    name: 'Gilded Casino',
    subtitle: 'E: Ivory Metro • SLOT MACHINES & NEON LIGHTS',
    region: 'EAST_ASIA',
    theme: { groundA: '#064e3b', groundB: '#047857', path: '#fde047', grass: '#0f766e', grassTip: '#5eead4', tree: '#022c22', treeTop: '#fbbf24', rock: '#1e293b', rockLight: '#fef08a', rockDark: '#0f172a' },
    encounters: ['nickit', 'gimmighoul', 'purrloin', 'klefki', 'tandemaus', 'minccino'],
    rows: [
      "HHHHHHHHHHHHHHHHHHHHHHHHHHHH",
      "H..XX..GGGG......GGGG..XX..H",
      "H......GGGG.PPPP.GGGG......H",
      "H..YY.......P..P.......YY..H",
      "H......PPPPPP..PPPPPP......H",
      "H..GGGGP....X..X....PGGGG..H",
      "H..GGGGP....HHHH....PGGGG..H",
      "H......P..YYHHHHYY..P......H",
      "H......PPPPPPPPPPPPPP......H",
      "H...........PPPPPPPPPPPPPPPE",
      "H...........PPPPPPPPPPPPPPPE",
      "H......PPPPPPPPPPPPPP......H",
      "H..GGGGP....X..X....PGGGG..H",
      "H..GGGGP............PGGGG..H",
      "H......PPPPPPPPPPPPPP......H",
      "H..XX.......P..P.......XX..H",
      "H......GGGG.PPPP.GGGG......H",
      "H..XX..GGGG......GGGG..XX..H",
      "HWWWWWWWWWWWWWWWWWWWWWWWWWWH",
      "HHHHHHHHHHHHHHHHHHHHHHHHHHHH"
    ],
    exits: {
      east: { targetMap: 'HONG_KONG', spawnX: 1, spawnY: 9 }
    },
    npcs: [
      {
        id: 'macau_egg_tart_baker', name: 'BAKER FERNANDO', topic: 'PASTRY CHEF • CARAMELIZATION', x: 11, y: 5,
        skinColor: '#f5cba7', hatColor: '#f59e0b', shirtColor: '#fef3c7',
        fact: "BAKER FERNANDO: Pastéis de Nata! Baking Portuguese egg tarts at high heat triggers the Maillard reaction and caramelization of sucrose!"
      },
      {
        id: 'macau_probability_prof', name: 'PROFESSOR PASCAL', topic: 'MATHEMATICIAN • PROBABILITY', x: 16, y: 11,
        skinColor: '#fed7aa', hatColor: '#7e22ce', shirtColor: '#e9d5ff',
        fact: "PROFESSOR PASCAL: Expected Value in probability theory proves the house always has a mathematical edge over the long run!"
      },
      {
        id: 'overworld_palkia', name: 'PALKIA', topic: 'LEGENDARY POKéMON • SPATIAL DIMENSIONS', x: 13, y: 11,
        isMonster: true, monsterId: 'palkia', isLegendary: true,
        fact: "PALKIA: Gggaaah! (Palkia warps space across Gilded Casino! The Chinese character 天 [tiān] means Sky/Heaven!)"
      }
    ]
  },

  // E3. CHINA -> Vermilion Wall
  CHINA: {
    id: 'CHINA',
    name: 'Vermilion Wall',
    subtitle: 'S: Ivory Metro • N: Khaki Steppe • E(SWIM): Monster Island',
    region: 'EAST_ASIA',
    theme: { groundA: '#7f1d1d', groundB: '#991b1b', path: '#facc15', grass: '#b91c1c', grassTip: '#fde047', tree: '#450a0a', treeTop: '#ef4444', rock: '#57534e', rockLight: '#d6d3d1', rockDark: '#1c1917' },
    encounters: ['pancham', 'axew', 'drampa', 'falinks', 'darumaka', 'charcadet', 'sawk'],
    rows: [
      "ZZZZZZZZZZZZZEEZZZZZZZZZZZZZ",
      "Z............PP............Z",
      "ZZZZZZZZZZZZZPPPPPPZZZZZZZZZ",
      "ZZZZZZZZZZZZZZZZZPPGGGGGGGGZ",
      "R..GGGG..PPPPPPPPPP..GGGG..R",
      "R..GGGG..P........P..GGGG..R",
      "R........P..ZZZZ..P........R",
      "R..ZZZZ..P..ZZZZ..P..ZZZZ..R",
      "R........PPPPPPPPPP........R",
      "R...........PPPPPPPPPPPPWWWE",
      "R...........PPPPPPPPPPPPWWWE",
      "R..GGGG..PPPPPPPPPP..GGGG..R",
      "R..GGGG..P........P..GGGG..R",
      "R........P..FFFF..P........R",
      "R..ZZZZ..P..FFFF..P..ZZZZ..R",
      "R........PPPPPPPPPP........R",
      "R..GGGGGG....PP....GGGGGG..R",
      "R..GGGGGG....PP....GGGGGG..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      south: { targetMap: 'HONG_KONG', spawnX: 13, spawnY: 1 },
      north: { targetMap: 'MONGOLIA',  spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'JAPAN',     spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'china_wall_historian', name: 'HISTORIAN SIMA', topic: 'HISTORIAN • GREAT WALL ENGINEERING', x: 13, y: 4,
        skinColor: '#fde68a', hatColor: '#dc2626', shirtColor: '#fde047',
        fact: "HISTORIAN SIMA: Behold the Great Wall across the northern ridge! Ancient builders mixed sticky rice mortar (amylopectin starch) with slaked lime (calcium carbonate) to bind the stone bricks!"
      },
      {
        id: 'china_botanist_li', name: 'HERBALIST LI SHIZHEN', topic: 'BOTANIST • PHARMACOGNOSY', x: 10, y: 12,
        skinColor: '#f5cba7', hatColor: '#15803d', shirtColor: '#bbf7d0',
        fact: "HERBALIST LI: Tea leaves (Camellia sinensis) contain caffeine and polyphenols! Boiling water also sterilized drinking water throughout ancient history!"
      },
      {
        id: 'overworld_rayquaza', name: 'JADE RAYQUAZA', topic: 'LEGENDARY POKéMON • CELESTIAL DRAGON', x: 13, y: 8,
        isMonster: true, monsterId: 'rayquaza', isLegendary: true,
        fact: "RAYQUAZA: Kyuraaaah! (Rayquaza soars above Vermilion Wall! The Chinese character for Dragon is 龍 [lóng]!)"
      }
    ]
  },

  // E4. TAIWAN -> Viridian Isle
  TAIWAN: {
    id: 'TAIWAN',
    name: 'Viridian Isle',
    subtitle: 'SWIM EXITS: W-Ivory Metro • N-Monster Island • PLUM BLOSSOMS',
    region: 'EAST_ASIA',
    theme: { groundA: '#065f46', groundB: '#047857', path: '#fcd34d', grass: '#15803d', grassTip: '#86efac', tree: '#064e3b', treeTop: '#34d399', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['pansage', 'applin', 'poltchageist', 'sewaddle', 'petilil', 'fomantis', 'ledyba', 'spinarak'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..OO..GGGG....GGGG..OO..WW",
      "WW......GGGGPPPPGGGG..OO..WW",
      "WW..OO......P..P......RR..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....O..O....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "EWW....P....PPPP....P.....WW",
      "EWW....P....PPPP....P.....WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP............P..OO.WW",
      "WW.GGGGP....O..O....P..OO.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........P..P..........WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW.....GGGG......GGGG.....WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      west:  { targetMap: 'HONG_KONG', spawnX: 26, spawnY: 9 },
      north: { targetMap: 'JAPAN',     spawnX: 13, spawnY: 18 }
    },
    npcs: [
      {
        id: 'taiwan_chip_engineer', name: 'ENGINEER MORRIS', topic: 'SEMICONDUCTOR ENG. • PHOTOLITHOGRAPHY', x: 10, y: 5,
        skinColor: '#fde68a', hatColor: '#0284c7', shirtColor: '#e0f2fe',
        fact: "ENGINEER MORRIS: Viridian Isle fabricates the world's most advanced microchips! Extreme Ultraviolet (EUV) photolithography etches silicon transistors smaller than 3 nanometers!"
      },
      {
        id: 'taiwan_boba_vendor', name: 'VENDOR MEI (NIGHT MARKET)', topic: 'FOOD SCIENTIST • TAPIOCA POLYMERS', x: 16, y: 11,
        skinColor: '#fed7aa', hatColor: '#d97706', shirtColor: '#fef3c7',
        fact: "VENDOR MEI: Bubble tea pearls are made from cassava root starch! Boiling gelatinizes the starch polymers into chewy, elastic spheres!"
      },
      {
        id: 'overworld_suicune', name: 'SUICUNE', topic: 'LEGENDARY POKéMON • PURE SPRING WATER', x: 13, y: 8,
        isMonster: true, monsterId: 'suicune', isLegendary: true,
        fact: "SUICUNE: Shuuu-aaah! (Suicune purifies mountain springs among the Plum Blossoms! The character 花 [huā] means Flower!)"
      }
    ]
  },

  // E5. JAPAN -> Monster Island
  JAPAN: {
    id: 'JAPAN',
    name: 'Monster Island',
    subtitle: 'SWIM EXITS: W-Vermilion Wall • S-Viridian Isle • N-Electric Plaza',
    region: 'EAST_ASIA',
    theme: { groundA: '#4c1d95', groundB: '#5b21b6', path: '#fbcfe8', grass: '#be185d', grassTip: '#f9a8d4', tree: '#3b0764', treeTop: '#f472b6', rock: '#64748b', rockLight: '#f8fafc', rockDark: '#1e293b' },
    encounters: ['panpour', 'tatsugiri', 'dondozo', 'zorua', 'throh', 'cherubi'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..JJ..GGGGPPPPGGGG..SS..WW",
      "WW..JJ..GGGGP..PGGGG..SS..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP...RRRRRR...PGGGG.WW",
      "WW.GGGGP..RIIIIIIR..PGGGG.WW",
      "WW.....P..RIIIIIIR..P.....WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "EWW....PPPPPPPPPP.........WW",
      "EWW....PPPPPPPPPP.........WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..SS.P....J..J....P.JJ..WW",
      "WW..SS.P............P.JJ..WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........P..P..........WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW..JJ.GGGG..PP..GGGG.JJ..WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      west:  { targetMap: 'CHINA',       spawnX: 26, spawnY: 9 },
      south: { targetMap: 'TAIWAN',      spawnX: 13, spawnY: 1 },
      north: { targetMap: 'SOUTH_KOREA', spawnX: 13, spawnY: 18 }
    },
    npcs: [
      {
        id: 'japan_shinkansen_eng', name: 'ENGINEER HIDEO (SHINKANSEN)', topic: 'RAILWAY ENG. • BIOMIMICRY & MAGLEV', x: 10, y: 8,
        skinColor: '#fde68a', hatColor: '#1d4ed8', shirtColor: '#f8fafc',
        fact: "ENGINEER HIDEO: The Shinkansen bullet train's nose cone was modeled after a Kingfisher's beak to eliminate sonic booms when exiting tunnels!"
      },
      {
        id: 'japan_seismologist', name: 'DR. OMORI', topic: 'SEISMOLOGIST • PACIFIC RING OF FIRE', x: 17, y: 8,
        skinColor: '#f5cba7', hatColor: '#dc2626', shirtColor: '#fde047',
        fact: "DR. OMORI: Mount Fuji is a stratovolcano formed along a tectonic subduction zone! Monster Island uses base-isolation shock absorbers so skyscrapers sway safely during earthquakes!"
      },
      {
        id: 'overworld_ho_oh', name: 'RAINBOW HO-OH', topic: 'LEGENDARY POKéMON • SACRED PHOENIX', x: 13, y: 4,
        isMonster: true, monsterId: 'ho_oh', isLegendary: true,
        fact: "HO-OH: Kyaaaooh! (Ho-Oh's wings glow in seven rainbow colors above the Cherry Blossoms! The character 火 [huǒ] means Fire!)"
      }
    ]
  },

  // E6. SOUTH_KOREA -> Electric Plaza
  SOUTH_KOREA: {
    id: 'SOUTH_KOREA',
    name: 'Electric Plaza',
    subtitle: 'S(SWIM): Monster Island • KIMCHI ONGGI JARS & ESPORTS ARENA',
    region: 'EAST_ASIA',
    theme: { groundA: '#1e1b4b', groundB: '#312e81', path: '#93c5fd', grass: '#1d4ed8', grassTip: '#60a5fa', tree: '#0f172a', treeTop: '#ec4899', rock: '#334155', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['joltik', 'emolga', 'dedenne', 'togedemaru', 'morpeko', 'pawmi', 'klink', 'tynamo'],
    rows: [
      "HHHHHHHHHHHHHHHHHHHHHHHHHHHH",
      "H..kk..GGGG......GGGG..YY..H",
      "H......GGGG.PPPP.GGGG......H",
      "H..kk.......P..P.......YY..H",
      "H......PPPPPP..PPPPPP......H",
      "H..GGGGP....k..k....PGGGG..H",
      "H..GGGGP............PGGGG..H",
      "H......P..kk....kk..P......H",
      "H......PPPPPPPPPPPPPP......H",
      "HWWWWWWWWWWWBBBBWWWWWWWWWWWH",
      "HWWWWWWWWWWWBBBBWWWWWWWWWWWH",
      "H......PPPPPPPPPPPPPP......H",
      "H..GGGGP....Y..Y....PGGGG..H",
      "H..GGGGP............PGGGG..H",
      "H......PPPPPPPPPPPPPP......H",
      "H..kk.......P..P.......YY..H",
      "H......GGGG.PPPP.GGGG......H",
      "H..kk..GGGG..PP..GGGG..YY..H",
      "H...........WWWW...........H",
      "HHHHHHHHHHHHHEEHHHHHHHHHHHHH"
    ],
    exits: {
      south: { targetMap: 'JAPAN', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'korea_food_microbiologist', name: 'CHEF JI-YOON', topic: 'MICROBIOLOGIST • LACTIC FERMENTATION', x: 11, y: 5,
        skinColor: '#fde68a', hatColor: '#e11d48', shirtColor: '#ffe4e6',
        fact: "CHEF JI-YOON: Traditional Kimchi is preserved by Lactobacillus bacteria! Through anaerobic fermentation, they convert sugars into lactic acid, lowering pH and boosting Vitamin C!"
      },
      {
        id: 'korea_pro_gamer', name: 'PRO GAMER SANG-HYEOK', topic: 'ESPORTS PRO • REFLEX ARCS & MYELIN', x: 16, y: 12,
        skinColor: '#fed7aa', hatColor: '#2563eb', shirtColor: '#dbeafe',
        fact: "PRO GAMER SANG-HYEOK: Hitting 400 Actions Per Minute relies on myelinated motor neurons conducting action potentials from the motor cortex to your fingers in milliseconds!"
      },
      {
        id: 'overworld_raikou', name: 'THUNDER RAIKOU', topic: 'LEGENDARY POKéMON • LIGHTNING SPEED', x: 13, y: 8,
        isMonster: true, monsterId: 'raikou', isLegendary: true,
        fact: "RAIKOU: Raaai-kou! (Raikou rides thunderclouds across the Han River! The character 電 [diàn] means Electricity!)"
      }
    ]
  },

  // E7. MONGOLIA -> Khaki Steppe
  MONGOLIA: {
    id: 'MONGOLIA',
    name: 'Khaki Steppe',
    subtitle: 'S: Vermilion Wall • MONGOLIAN YURTS & STEPPE',
    region: 'EAST_ASIA',
    theme: { groundA: '#ca8a04', groundB: '#a16207', path: '#fef08a', grass: '#4d7c0f', grassTip: '#a3e635', tree: '#365314', treeTop: '#84cc16', rock: '#78350f', rockLight: '#fde68a', rockDark: '#451a03' },
    encounters: ['blitzle', 'bouffalant', 'vullaby', 'maschiff'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..gg..GGGG......GGGG..gg..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..gg.......P..P.......gg..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....g..g....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..gg....gg..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPP...........R",
      "R...........PPPP...........R",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....g..g....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..gg.......P..P.......gg..R",
      "R..GGGGGGGG.PPPP.GGGGGGGG..R",
      "R..GGGGGGGG..PP..GGGGGGGG..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      south: { targetMap: 'CHINA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'mongolia_throat_singer', name: 'KHOOMEI MASTER BATBAYAR', topic: 'ACOUSTICIAN • OVERTONE HARMONICS', x: 10, y: 8,
        skinColor: '#e59866', hatColor: '#0284c7', shirtColor: '#fde047',
        fact: "MASTER BATBAYAR: Traditional Mongolian throat singing (Khoomei) shapes the vocal tract as a resonator to amplify two distinct harmonic frequencies at the exact same time!"
      },
      {
        id: 'mongolia_gobi_paleo', name: 'NOMADIC RANGER ALTAN', topic: 'PALEONTOLOGIST • GOBI DINOSAUR EGGS', x: 16, y: 12,
        skinColor: '#ca8a5b', hatColor: '#78350f', shirtColor: '#fed7aa',
        fact: "RANGER ALTAN: The Flaming Cliffs of the Gobi Desert were where the first fossilized dinosaur eggs and Velociraptor skeletons were discovered in the 1920s!"
      },
      {
        id: 'overworld_entei', name: 'VOLCANIC ENTEI', topic: 'LEGENDARY POKéMON • STEPPE FLAME', x: 13, y: 8,
        isMonster: true, monsterId: 'entei', isLegendary: true,
        fact: "ENTEI: Bwooo-oh! (Entei races across Khaki Steppe! The character 山 [shān] means Mountain!)"
      }
    ]
  },

  // E8. NORTH_KOREA -> Granite Monolith
  NORTH_KOREA: {
    id: 'NORTH_KOREA',
    name: 'Granite Monolith',
    subtitle: 'LANDLOCKED FORTRESS • ACCESSIBLE BY FLY ONLY',
    region: 'EAST_ASIA',
    theme: { groundA: '#334155', groundB: '#1e293b', path: '#94a3b8', grass: '#475569', grassTip: '#ef4444', tree: '#0f172a', treeTop: '#dc2626', rock: '#1e293b', rockLight: '#cbd5e1', rockDark: '#020617' },
    encounters: ['rolycoly', 'ferroseed', 'durant', 'duraludon', 'pawniard', 'varoom', 'orthworm'],
    rows: [
      "ZZZZZZZZZZZZZZZZZZZZZZZZZZZZ",
      "Z..uu..GGGG......GGGG..uu..Z",
      "Z......GGGG.PPPP.GGGG......Z",
      "Z..uu.......P..P.......uu..Z",
      "Z......PPPPPP..PPPPPP......Z",
      "Z..GGGGP....u..u....PGGGG..Z",
      "Z..GGGGP............PGGGG..Z",
      "Z......P..uu....uu..P......Z",
      "Z......PPPPPPPPPPPPPP......Z",
      "Z...........PPPP...........Z",
      "Z...........PPPP...........Z",
      "Z......PPPPPPPPPPPPPP......Z",
      "Z..GGGGP....u..u....PGGGG..Z",
      "Z..GGGGP............PGGGG..Z",
      "Z......PPPPPPPPPPPPPP......Z",
      "Z..uu.......P..P.......uu..Z",
      "Z......GGGG.PPPP.GGGG......Z",
      "Z..uu..GGGG......GGGG..uu..Z",
      "Z..........................Z",
      "ZZZZZZZZZZZZZZZZZZZZZZZZZZZZ"
    ],
    exits: {},
    npcs: [
      { id: 'nk_rocket_1', name: 'UNIFORM GRUNT #01', topic: 'SYNCHRONIZED BRIGADE - CONFORMITY', x: 9,  y: 4,  skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626', fact: "UNIFORM GRUNT #01: Prepare for trouble in strict formation! We all wear the exact same black-and-red Team Rocket uniform!" },
      { id: 'nk_rocket_2', name: 'UNIFORM GRUNT #02', topic: 'SYNCHRONIZED BRIGADE - MARCHING',   x: 18, y: 4,  skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626', fact: "UNIFORM GRUNT #02: Make it double in unison! When marching Soldiers step in cadence on a bridge, mechanical resonance can amplify oscillations!" },
      { id: 'nk_rocket_3', name: 'UNIFORM GRUNT #03', topic: 'SYNCHRONIZED BRIGADE - OPTICS',     x: 9,  y: 8,  skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626', fact: "UNIFORM GRUNT #03: Standing at attention! In stadium card stunts, thousands of people flip colored placards like pixels on a giant raster display!" },
      { id: 'nk_rocket_4', name: 'UNIFORM GRUNT #04', topic: 'SYNCHRONIZED BRIGADE - RADIO',      x: 18, y: 8,  skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626', fact: "UNIFORM GRUNT #04: All borders are sealed! Only shortwave radio frequencies reflect off the Earth's ionosphere via skywave propagation!" },
      { id: 'nk_rocket_5', name: 'UNIFORM GRUNT #05', topic: 'SYNCHRONIZED BRIGADE - ACOUSTICS',  x: 9,  y: 14, skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626', fact: "UNIFORM GRUNT #05: Loudspeakers broadcast across the plaza! Sound intensity follows the inverse-square law as distance increases!" },
      { id: 'nk_rocket_6', name: 'UNIFORM GRUNT #06', topic: 'SYNCHRONIZED BRIGADE - STATICS',    x: 18, y: 14, skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626', fact: "UNIFORM GRUNT #06: No exits by land—you could only Fly in and must Fly out! Granite monuments resist compressive stress for centuries!" },
      { id: 'overworld_registeel', name: 'IRON REGISTEEL', topic: 'LEGENDARY POKEMON - TEMPERED ALLOY', x: 13, y: 8, isMonster: true, monsterId: 'registeel', isLegendary: true, fact: "REGISTEEL: Zzz-klink! (Registeel's body was forged under immense subterranean pressure into an indestructible metal lattice!)" }
    ]
  },
  // ====================================================================
  // WEST EUROPE REGION (UK, IRELAND, FRANCE, GERMANY, SPAIN, PORTUGAL, NETHERLANDS, BELGIUM)
  // ====================================================================

  // W1. UK -> Royal Wharf
  UK: {
    id: 'UK',
    name: 'Royal Wharf',
    subtitle: 'SWIM EXITS: W-Clover Causeway • E-Tangerine Polder • S-Lavender Fields',
    region: 'WEST_EUROPE',
    theme: { groundA: '#1e293b', groundB: '#334155', path: '#cbd5e1', grass: '#15803d', grassTip: '#4ade80', tree: '#0f172a', treeTop: '#16a34a', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['hoothoot', 'togepi', 'grookey', 'scorbunny', 'sobble', 'stonjourner', 'sinistea'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW.GGGG.PP..HHHH..PP.GGGG.WW",
      "WW.GGGG.PP..HDDH..PP.GGGG.WW",
      "WW......P..........P......WW",
      "WW..NN..PPPPPPPPPPPP..NN..WW",
      "WW......P..........P......WW",
      "WW.GGGG.P..PPPPPP..P.GGGG.WW",
      "WW......P..P....P..P......WW",
      "EWW.....PPPP....PPPP.....WWE",
      "EWW.....PPPP....PPPP.....WWE",
      "WW......PPPPPPPPPPPP......WW",
      "WW.GGGG.P..........P.GGGG.WW",
      "WW.GGGG.PPPPPPPPPPPP.GGGG.WW",
      "WW..NN......P..P......NN..WW",
      "WW.GGGG...PPPPPPPP...GGGG.WW",
      "WW.GGGG...P..FF..P...GGGG.WW",
      "WW........P..PP..P........WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      west:  { targetMap: 'IRELAND',     spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'NETHERLANDS', spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'FRANCE',      spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'uk_physicist_newton', name: 'SIR ISAAC', topic: 'PHYSICIST • CLASSICAL MECHANICS', x: 10, y: 5,
        skinColor: '#fed7aa', hatColor: '#1e3a8a', shirtColor: '#dc2626',
        fact: "SIR ISAAC: Every object in the universe attracts every other object with a gravitational force proportional to their masses and inversely proportional to the square of the distance between them!"
      },
      {
        id: 'uk_nurse_joy', name: 'NURSE JOY (UK)', topic: 'NURSE • PARTY HEAL', x: 14, y: 4,
        skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true,
        fact: "NURSE JOY: Welcome to Royal Wharf! Your party is fully restored! Surf across the surrounding ocean waters to explore Ireland, France, and the Netherlands!"
      }
    ]
  },

  // W2. IRELAND -> Clover Causeway
  IRELAND: {
    id: 'IRELAND',
    name: 'Clover Causeway',
    subtitle: 'SWIM EXITS: E-Royal Wharf • BASALT COLUMNS & LUSH MEADOWS',
    region: 'WEST_EUROPE',
    theme: { groundA: '#14532d', groundB: '#166534', path: '#d6d3d1', grass: '#15803d', grassTip: '#86efac', tree: '#052e16', treeTop: '#22c55e', rock: '#334155', rockLight: '#94a3b8', rockDark: '#0f172a' },
    encounters: ['deerling', 'skiddo', 'skwovet'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..FF..GGGG....GGGG..FF..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..FF......P..P......FF..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....F..F....PGGGG.WW",
      "WW.GGGGP....WWWW....PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........PPPP.........WWE",
      "WW..........PPPP.........WWE",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP....R..R....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..FF......P..P......FF..WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW..FF.GGGG......GGGG.FF..WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      east: { targetMap: 'UK', spawnX: 1, spawnY: 9 }
    },
    npcs: [
      {
        id: 'ireland_chemist_boyle', name: 'CHEMIST BOYLE', topic: 'CHEMIST • GAS LAWS & BASALT', x: 11, y: 5,
        skinColor: '#fde68a', hatColor: '#15803d', shirtColor: '#86efac',
        fact: "CHEMIST BOYLE: Boyle's Law states that at constant temperature, the pressure of an ideal gas is inversely proportional to its volume! And Giant's Causeway is made of hexagonal volcanic basalt columns!"
      },
      {
        id: 'overworld_celebi', name: 'GUARDIAN CELEBI', topic: 'LEGENDARY POKEMON • FOREST TIME TRAVEL', x: 13, y: 11,
        isMonster: true, monsterId: 'celebi', isLegendary: true,
        fact: "CELEBI: Biii-bi! (Celebi travels through time protecting emerald forests! Dendrochronology studies tree ring growth to reconstruct past climates!)"
      }
    ]
  },

  // W3. FRANCE -> Lavender Fields
  FRANCE: {
    id: 'FRANCE',
    name: 'Lavender Fields',
    subtitle: 'N(SWIM): Royal Wharf • E: Copper Square • S: Saffron Sierra • PORTAL: Beige Village',
    region: 'WEST_EUROPE',
    theme: { groundA: '#4c1d95', groundB: '#5b21b6', path: '#fef08a', grass: '#6d28d9', grassTip: '#d8b4fe', tree: '#2e1065', treeTop: '#a855f7', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['flabebe', 'furfrou', 'indeedee'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T...........WWWW...........T",
      "T.GGGGGG.P..HHHH..P.GGGGGG.T",
      "T.GGGGGG.P..HDDH..P.GGGGGG.T",
      "T........P........P........T",
      "T..FF....PPPPPPPPPP....FF..T",
      "T........P........P........T",
      "T.GGGGGG.P.PPPPPP.P.GGGGGG.T",
      "T........P.P....P.P........T",
      "T........P.P....P.PPPPPPPPPE",
      "T........P.P....P.PPPPPPPPPE",
      "T........P.PPPPPP.P........T",
      "T..GGGG..P........P..GGGG..T",
      "T..GGGG..PPPPPPPPPP..GGGG..T",
      "T...........P..P...........T",
      "T..FF.......P..P.......FF..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..FF..GGGG..PP..GGGG..FF..T",
      "T............PP............T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'UK',      spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'BELGIUM', spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'SPAIN',   spawnX: 13, spawnY: 1 }
    },
    npcs: [
      {
        id: 'france_microbiologist_pasteur', name: 'DR. PASTEUR', topic: 'MICROBIOLOGIST • PASTEURIZATION', x: 10, y: 5,
        skinColor: '#fed7aa', hatColor: '#1d4ed8', shirtColor: '#f8fafc',
        fact: "DR. PASTEUR: Pasteurization heats liquids to eliminate pathogenic microbes, and vaccines train the adaptive immune system to produce antibodies!"
      },
      {
        id: 'france_physicist_curie', name: 'MADAME CURIE', topic: 'PHYSICIST • RADIOACTIVITY', x: 16, y: 11,
        skinColor: '#fde68a', hatColor: '#7e22ce', shirtColor: '#f3e8ff',
        fact: "MADAME CURIE: I discovered Polonium and Radium! Radioactive decay occurs when an unstable atomic nucleus emits alpha, beta, or gamma radiation!"
      },
      {
        id: 'fr_nurse_joy', name: 'NURSE JOY (FRANCE)', topic: 'NURSE • PARTY HEAL', x: 14, y: 4,
        skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true,
        fact: "NURSE JOY: Welcome to Lavender Fields, the West Europe Hub! Your party is fully restored! Unlock Surf at 70 Dex to cross the English Channel to the UK and Ireland!"
      }
    ]
  },

  // W4. GERMANY -> Charcoal Glade
  GERMANY: {
    id: 'GERMANY',
    name: 'Charcoal Glade',
    subtitle: 'N: Copper Square • W: Saffron Sierra • ALPINE WOODS & PRECISION ENGINEERING',
    region: 'WEST_EUROPE',
    theme: { groundA: '#1e293b', groundB: '#0f172a', path: '#fde047', grass: '#14532d', grassTip: '#22c55e', tree: '#052e16', treeTop: '#15803d', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['karrablast', 'shelmet', 'blipbug', 'nymble'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..VV..GGGG..PP..GGGG..TT..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..VV.......P..P.......TT..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....V..V....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..VV....VV..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "EPPPPPPPPPPPPPPPP..........T",
      "EPPPPPPPPPPPPPPPP..........T",
      "T......PPPPPPPPPPPPPP......T",
      "T..GGGGP....T..T....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..TT.......P..P.......TT..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..TT..GGGG..PP..GGGG..TT..T",
      "T..........................T",
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'BELGIUM', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'SPAIN',   spawnX: 26, spawnY: 9 }
    },
    npcs: [
      {
        id: 'germany_physicist_planck', name: 'PROFESSOR PLANCK', topic: 'THEORETICAL PHYSICIST • QUANTUM THEORY', x: 13, y: 8,
        skinColor: '#fed7aa', hatColor: '#0f172a', shirtColor: '#eab308',
        fact: "PROFESSOR PLANCK: Electromagnetic energy is quantized! The energy of a photon is directly proportional to its frequency multiplied by Planck's constant (E = hf)!"
      }
    ]
  },

  // W5. SPAIN -> Saffron Sierra
  SPAIN: {
    id: 'SPAIN',
    name: 'Saffron Sierra',
    subtitle: 'N: Lavender Fields • W: Cerulean Harbor • E: Charcoal Glade',
    region: 'WEST_EUROPE',
    theme: { groundA: '#b45309', groundB: '#d97706', path: '#fef08a', grass: '#15803d', grassTip: '#fde047', tree: '#78350f', treeTop: '#22c55e', rock: '#92400e', rockLight: '#fcd34d', rockDark: '#451a03' },
    encounters: ['sprigatito', 'fuecoco', 'quaxly', 'lechonk', 'smoliv'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..FF..GGGG..PP..GGGG..FF..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..FF.......P..P.......FF..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....R..R....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..FF....FF..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....F..F....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "RWWWWWWWW...P..P...WWWWWWWWR",
      "RWWWWWWWWGG.PPPP.GGWWWWWWWWR",
      "RWWWWWWWWGG......GGWWWWWWWWR",
      "RWWWWWWWWWWWWWWWWWWWWWWWWWWR",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'FRANCE',   spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'PORTUGAL', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'GERMANY',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      {
        id: 'spain_neuroscientist_cajal', name: 'DR. RAMON Y CAJAL', topic: 'NEUROSCIENTIST • NEURON DOCTRINE', x: 11, y: 5,
        skinColor: '#e59866', hatColor: '#dc2626', shirtColor: '#fde047',
        fact: "DR. RAMON Y CAJAL: From Zaragoza to Madrid, my drawings proved the Neuron Doctrine: the nervous system is made of discrete individual cells (neurons) communicating across synapses!"
      },
      {
        id: 'spain_wind_engineer_tarifa', name: 'ENGINEER CARMEN (TARIFA)', topic: 'RENEWABLE ENERGY • STRAIT WIND', x: 16, y: 12,
        skinColor: '#f5cba7', hatColor: '#ea580c', shirtColor: '#fef3c7',
        fact: "ENGINEER CARMEN: Along the Strait of Tarifa where the Mediterranean meets the Atlantic, Venturi wind funneling drives clean kinetic wind turbines!"
      }
    ]
  },

  // W6. PORTUGAL -> Cerulean Harbor
  PORTUGAL: {
    id: 'PORTUGAL',
    name: 'Cerulean Harbor',
    subtitle: 'E: Saffron Sierra • AZULEJO COAST & GRANITE VALLEYS',
    region: 'WEST_EUROPE',
    theme: { groundA: '#0369a1', groundB: '#0284c7', path: '#fef3c7', grass: '#15803d', grassTip: '#38bdf8', tree: '#14532d', treeTop: '#4ade80', rock: '#475569', rockLight: '#bae6fd', rockDark: '#0f172a' },
    encounters: ['psyduck', 'alomomola', 'finizen', 'arrokuda', 'cramorant', 'shuckle'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "RWWWWWWGGGG......GGGG..KK..R",
      "RWWWWWWGGGG.PPPP.GGGG......R",
      "RWWWWWW.....P..P.......KK..R",
      "RWWWWWWPPPPPP..PPPPPP......R",
      "RWWWWWWP....K..K....PGGGG..R",
      "RWWWWWWP............PGGGG..R",
      "RWWWWWWP..KK....KK..P......R",
      "RWWWWWWPPPPPPPPPPPPPP......R",
      "RBBBBBBBBBBBBPPPPPPPPPPPPPPE",
      "RBBBBBBBBBBBBPPPPPPPPPPPPPPE",
      "RWWWWWWPPPPPPPPPPPPPP......R",
      "RWWWWWWP....R..R....PGGGG..R",
      "RWWWWWWP............PGGGG..R",
      "RWWWWWWPPPPPPPPPPPPPP......R",
      "RWWWWWW.....P..P.......FF..R",
      "RWWWWWWGGGG.PPPP.GGGG......R",
      "RWWWWWWGGGG......GGGG..FF..R",
      "RWWWWWWWWWWWWWWWWWWWWWWWWWWR",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      east: { targetMap: 'SPAIN', spawnX: 1, spawnY: 9 }
    },
    npcs: [
      {
        id: 'portugal_navigator_henrique', name: 'NAVIGATOR HENRIQUE (PORTO)', topic: 'OCEANOGRAPHER • ATLANTIC GYRES & ASTROLABE', x: 13, y: 8,
        skinColor: '#e59866', hatColor: '#1e3a8a', shirtColor: '#38bdf8',
        fact: "NAVIGATOR HENRIQUE: From the Douro bridges of Porto to the granite hills of Viseu! Early maritime navigators used the astrolabe to measure star altitude and determine latitude across the Atlantic!"
      },
      {
        id: 'portugal_forester_duarte', name: 'ECOLOGIST DUARTE', topic: 'BOTANIST • QUERCUS SUBER (CORK OAK)', x: 16, y: 12,
        skinColor: '#f5cba7', hatColor: '#166534', shirtColor: '#bbf7d0',
        fact: "ECOLOGIST DUARTE: Portugal's Cork Oak (Quercus suber) regenerates its outer bark every 9 years! Suberin makes cork cells impermeable, buoyant, and fire-resistant!"
      },
      {
        id: 'prince_joao_portugal', name: 'PRINCE JOAO', topic: 'ROYALTY • GERMAN PSYDUCK LORE', x: 13, y: 5,
        skinColor: '#fed7aa', hatColor: '#eab308', shirtColor: '#dc2626',
        fact: "PRINCE JOAO: You know Psyducks in Germany are called Entons? I love my Entons!"
      },
      { id: 'pt_psyduck_1',  name: 'ENTON (PSYDUCK #1)',  topic: 'OVERWORLD PSYDUCK', x: 13, y: 4,  isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #1: Psy-yi-yi! (ENTON waddles happily along the Douro riverbank!)" },
      { id: 'pt_psyduck_2',  name: 'ENTON (PSYDUCK #2)',  topic: 'OVERWORLD PSYDUCK', x: 10, y: 4,  isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #2: Quack? Psy-duck! (ENTON is holding its head in deep thought!)" },
      { id: 'pt_psyduck_3',  name: 'ENTON (PSYDUCK #3)',  topic: 'OVERWORLD PSYDUCK', x: 11, y: 4,  isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #3: Psy-psy! (ENTON admires the blue Azulejo tiles!)" },
      { id: 'pt_psyduck_4',  name: 'ENTON (PSYDUCK #4)',  topic: 'OVERWORLD PSYDUCK', x: 12, y: 4,  isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #4: Duck-duck! (ENTON splashes near the Atlantic bridge!)" },
      { id: 'pt_psyduck_5',  name: 'ENTON (PSYDUCK #5)',  topic: 'OVERWORLD PSYDUCK', x: 12, y: 6,  isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #5: Psy~ (ENTON is listening to Prince Joao!)" },
      { id: 'pt_psyduck_6',  name: 'ENTON (PSYDUCK #6)',  topic: 'OVERWORLD PSYDUCK', x: 10, y: 5,  isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #6: Psy-yi! (ENTON tilts its head curiously!)" },
      { id: 'pt_psyduck_7',  name: 'ENTON (PSYDUCK #7)',  topic: 'OVERWORLD PSYDUCK', x: 11, y: 5,  isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #7: Quack! (ENTON is taking a sunny afternoon nap!)" },
      { id: 'pt_psyduck_8',  name: 'ENTON (PSYDUCK #8)',  topic: 'OVERWORLD PSYDUCK', x: 13, y: 6,  isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #8: Psy-duck~ (ENTON dances in a circle!)" },
      { id: 'pt_psyduck_9',  name: 'ENTON (PSYDUCK #9)',  topic: 'OVERWORLD PSYDUCK', x: 15, y: 15, isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #9: Psy-yi-yi! (ENTON unleashes a tiny harmless water splash!)" },
      { id: 'pt_psyduck_10', name: 'ENTON (PSYDUCK #10)', topic: 'OVERWORLD PSYDUCK', x: 19, y: 15, isMonster: true, monsterId: 'psyduck', fact: "PSYDUCK #10: ENTON! Eh, Psyduck! (All 10 ENTONs are accounted for!)" }
    ]
  },

  // W7. NETHERLANDS -> Tangerine Polder
  NETHERLANDS: {
    id: 'NETHERLANDS',
    name: 'Tangerine Polder',
    subtitle: 'W(SWIM): Royal Wharf • S: Copper Square',
    region: 'WEST_EUROPE',
    theme: { groundA: '#047857', groundB: '#065f46', path: '#fde047', grass: '#16a34a', grassTip: '#f97316', tree: '#064e3b', treeTop: '#fb923c', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['roselia', 'surskit', 'wingull', 'gossifleur', 'comfey', 'scatterbug', 'tarountula'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "W..nn..GGGG......GGGG..nn..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..nn.......P..P.......nn..W",
      "W......PPPPPP..PPPPPP......W",
      "W..GGGGP....n..n....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......P..nn....nn..P......W",
      "W......PPPPPPPPPPPPPP......W",
      "EWWWPPPPPPPPPPPPP..........W",
      "EWWWPPPPPPPPPPPPP..........W",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....n..n....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPPPPPPPPPP......W",
      "W..nn.......P..P.......nn..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..nn..GGGG..PP..GGGG..nn..W",
      "W............PP............W",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      west:  { targetMap: 'UK',      spawnX: 26, spawnY: 9 },
      south: { targetMap: 'BELGIUM', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'nl_microscopist_leeuwenhoek', name: 'VAN LEEUWENHOEK', topic: 'MICROSCOPIST • MICROBIOLOGY', x: 13, y: 8, skinColor: '#fed7aa', hatColor: '#ea580c', shirtColor: '#fed7aa', fact: "VAN LEEUWENHOEK: By grinding precision glass lenses in Delft, I became the first human to observe single-celled bacteria and protozoa ('animalcules')!" }
    ]
  },

  // W8. BELGIUM -> Copper Square
  BELGIUM: {
    id: 'BELGIUM',
    name: 'Copper Square',
    subtitle: 'N: Tangerine Polder • W: Lavender Fields • S: Charcoal Glade',
    region: 'WEST_EUROPE',
    theme: { groundA: '#334155', groundB: '#1e293b', path: '#fde68a', grass: '#15803d', grassTip: '#facc15', tree: '#0f172a', treeTop: '#ef4444', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['carbink', 'cufant', 'mawile', 'plusle', 'minun', 'spritzee', 'swirlix', 'milcery', 'espurr', 'hatenna'],
    rows: [
      "HHHHHHHHHHHHHEEHHHHHHHHHHHHH",
      "H..bb..GGGG..PP..GGGG..bb..H",
      "H......GGGG.PPPP.GGGG......H",
      "H..bb.......P..P.......bb..H",
      "H......PPPPPP..PPPPPP......H",
      "H..GGGGP....b..b....PGGGG..H",
      "H..GGGGP............PGGGG..H",
      "H......P..bb....bb..P......H",
      "H......PPPPPPPPPPPPPP......H",
      "EPPPPPPPPPPPPPPPP..........H",
      "EPPPPPPPPPPPPPPPP..........H",
      "H......PPPPPPPPPPPPPP......H",
      "H..GGGGP....b..b....PGGGG..H",
      "H..GGGGP............PGGGG..H",
      "H......PPPPPPPPPPPPPP......H",
      "H..bb.......P..P.......bb..H",
      "H......GGGG.PPPP.GGGG......H",
      "H..bb..GGGG..PP..GGGG..bb..H",
      "H............PP............H",
      "HHHHHHHHHHHHHEEHHHHHHHHHHHHH"
    ],
    exits: {
      north: { targetMap: 'NETHERLANDS', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'FRANCE',      spawnX: 26, spawnY: 9 },
      south: { targetMap: 'GERMANY',     spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'be_cosmologist_lemaitre', name: 'GEORGES LEMAITRE', topic: 'COSMOLOGIST • BIG BANG THEORY', x: 13, y: 8, skinColor: '#fed7aa', hatColor: '#0f172a', shirtColor: '#f8fafc', fact: "GEORGES LEMAITRE: I proposed the 'Primeval Atom' hypothesis—that the expanding universe originated from a single dense point, now known as the Big Bang!" }
    ]
  },

  // ====================================================================
  // NORTH AMERICA REGION (CANADA HUB + USA, MEXICO, CUBA, HAITI, JAMAICA, BAHAMAS, DOMINICAN REP.)
  // ====================================================================

  // N1. CANADA -> Maple Boreal
  CANADA: {
    id: 'CANADA',
    name: 'Maple Boreal',
    subtitle: 'S: Rust Canyon • 2x2 PORTAL: Beige Village',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#7f1d1d', groundB: '#991b1b', path: '#fef3c7', grass: '#14532d', grassTip: '#4ade80', tree: '#450a0a', treeTop: '#ef4444', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['spheal', 'cubchoo', 'basculin', 'teddiursa'],
    rows: [
      "mmmmmmmmmmmmmmmmmmmmmmmmmmmm",
      "m..mmmm..PPPPPPPPPP..mmmm..m",
      "m.GGGGGG.P..HHHH..P.GGGGGG.m",
      "m.GGGGGG.P..HDDH..P.GGGGGG.m",
      "m........P........P........m",
      "m..mmmm..PPPPPPPPPP..mmmm..m",
      "m........P........P........m",
      "m.GGGGGG.P.PPPPPP.P.GGGGGG.m",
      "m........P.P....P.P........m",
      "m........P.P....P.P........m",
      "m........P.P....P.P........m",
      "m........P.PPPPPP.P........m",
      "mWWWWWWWWP........PWWWWWWWWm",
      "mWWWWWWWWBBBBBBBBBBWWWWWWWWm",
      "mWWWWWWWWPPPPPPPPPPWWWWWWWWm",
      "m..mmmm......PP......mmmm..m",
      "m.GGGGGGG.PPPPPPPP.GGGGGGG.m",
      "m.GGGGGGG.P..FF..P.GGGGGGG.m",
      "m.........P..PP..P.........m",
      "mmmmmmmmmmmmmEEmmmmmmmmmmmmm"
    ],
    exits: {
      south: { targetMap: 'USA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'ca_doctor_banting', name: 'DR. BANTING', topic: 'ENDOCRINOLOGIST • INSULIN', x: 10, y: 5, skinColor: '#fed7aa', hatColor: '#dc2626', shirtColor: '#ffffff', fact: "DR. BANTING: Our discovery of Insulin in Toronto revolutionized medicine! Insulin is a peptide hormone produced by beta cells of the pancreas to regulate blood glucose!" },
      { id: 'ca_nurse_joy', name: 'NURSE JOY (CANADA)', topic: 'NURSE • PARTY HEAL', x: 14, y: 4, skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true, fact: "NURSE JOY: Welcome to Maple Boreal! I've healed your party to full HP! Step onto the 2x2 Portal in the center to cycle regions!" },
      { id: 'overworld_regice', name: 'CRYSTAL REGICE', topic: 'LEGENDARY POKEMON • ABSOLUTE ZERO', x: 22, y: 8, isMonster: true, monsterId: 'regice', isLegendary: true, fact: "REGICE: Jii-jii-jii! (Regice cloaks itself in air at -200C! Even molten magma cannot melt its Antarctic ice crystal body!)" }
    ]
  },

  // N2. USA -> Rust Canyon
  USA: {
    id: 'USA',
    name: 'Rust Canyon',
    subtitle: 'N: Maple Boreal • S: Ochre Pyramid • W(SWIM): Coral Malecon • E(SWIM): Maroon Peak',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#1e3a8a', groundB: '#1d4ed8', path: '#f8fafc', grass: '#15803d', grassTip: '#86efac', tree: '#0f172a', treeTop: '#38bdf8', rock: '#78350f', rockLight: '#fca5a5', rockDark: '#451a03' },
    encounters: ['taillow', 'tyrunt', 'rockruff', 'yungoos', 'rufflet'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..ss..GGGG..PP..GGGG..ss..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..ss.......P..P.......ss..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....s..s....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..ss....ss..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EWWWPPPPPPPPPPPPPPPPPPPPWWWE",
      "EWWWPPPPPPPPPPPPPPPPPPPPWWWE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....s..s....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..ss.......P..P.......ss..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..ss..GGGG..PP..GGGG..ss..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'CANADA', spawnX: 13, spawnY: 18 },
      south: { targetMap: 'MEXICO', spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'CUBA',   spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'HAITI',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'usa_physicist_feynman', name: 'PROF. FEYNMAN', topic: 'QUANTUM ELECTRODYNAMICS', x: 13, y: 8, skinColor: '#fed7aa', hatColor: '#1d4ed8', shirtColor: '#f8fafc', fact: "PROF. FEYNMAN: Surely you're joking! Feynman diagrams visualize how subatomic particles interact by exchanging virtual photons!" },
      { id: 'overworld_latios', name: 'EON LATIOS', topic: 'LEGENDARY POKEMON • JET STREAM', x: 18, y: 12, isMonster: true, monsterId: 'latios', isLegendary: true, fact: "LATIOS: Kii-yaaah! (By folding its wings, Latios overtakes jet planes by minimizing aerodynamic form drag!)" }
    ]
  },

  // N3. MEXICO -> Ochre Pyramid
  MEXICO: {
    id: 'MEXICO',
    name: 'Ochre Pyramid',
    subtitle: 'N: Rust Canyon • E(SWIM): Topaz Cove • AGAVE HIGHLANDS & CENOTES',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#b45309', groundB: '#92400e', path: '#fde047', grass: '#15803d', grassTip: '#4ade80', tree: '#451a03', treeTop: '#22c55e', rock: '#78350f', rockLight: '#fcd34d', rockDark: '#451a03' },
    encounters: ['lotad', 'maractus', 'hawlucha', 'capsakid'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..ff..GGGG..PP..GGGG..CC..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..ff.......P..P.......CC..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....f..f....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..ff....ff..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPPPPPPPPPPWWWE",
      "R...........PPPPPPPPPPPPWWWE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....C..C....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..ff.......P..P.......CC..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..ff..GGGG......GGGG..CC..R",
      "R..........................R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'USA',                spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'DOMINICAN_REPUBLIC', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'mx_chemist_molina', name: 'DR. MARIO MOLINA', topic: 'ATMOSPHERIC CHEMIST • OZONE LAYER', x: 13, y: 8, skinColor: '#e59866', hatColor: '#16a34a', shirtColor: '#f8fafc', fact: "DR. MARIO MOLINA: My research showed how CFC gases catalytically destroy stratospheric Ozone (O3), which shields Earth from ultraviolet radiation!" },
      { id: 'overworld_regirock', name: 'DESERT REGIROCK', topic: 'LEGENDARY POKEMON • LITHOSPHERE', x: 10, y: 12, isMonster: true, monsterId: 'regirock', isLegendary: true, fact: "REGIROCK: Zuu-zuu! (If Regirock is chipped in battle, it repairs itself by fusing new igneous and sedimentary rocks onto its body!)" }
    ]
  },

  // N4. BAHAMAS -> Turquoise Cay
  BAHAMAS: {
    id: 'BAHAMAS',
    name: 'Turquoise Cay',
    subtitle: 'SWIM EXITS: S-Maroon Peak • CONCH SALAD & FESTIVAL MUSEUM',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#fef08a', grass: '#0d9488', grassTip: '#5eead4', tree: '#14532d', treeTop: '#4ade80', rock: '#f472b6', rockLight: '#fce7f3', rockDark: '#be185d' },
    encounters: ['pyukumuku', 'bruxish','clamperl'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..qq..GGGG....GGGG..qq..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..qq......P..P......qq..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....q..q....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........PPPP..........WW",
      "WW..........PPPP..........WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP....q..q....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..qq......P..P......qq..WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW..qq.GGGG..PP..GGGG.qq..WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      south: { targetMap: 'HAITI', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'bs_nassau_curator', name: 'CURATOR MARCUS (NASSAU)', topic: 'JUNKANOO FESTIVAL MUSEUM & CONCH', x: 13, y: 8, skinColor: '#784212', hatColor: '#f43f5e', shirtColor: '#fde047', fact: "CURATOR MARCUS: Welcome to Nassau's Junkanoo Festival Museum! Fresh Bahamian conch salad uses citrus acid (lime juice) to denature proteins in raw queen conch—just like ceviche!" }
    ]
  },

  // N5. CUBA -> Coral Malecon
  CUBA: {
    id: 'CUBA',
    name: 'Coral Malecon',
    subtitle: 'SWIM EXITS: N-Verdant Ridge • E-Rust Canyon',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#0f766e', groundB: '#115e59', path: '#fde68a', grass: '#15803d', grassTip: '#86efac', tree: '#064e3b', treeTop: '#22c55e', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['oricorio', 'squawkabilly', 'flamigo'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..aa..GGGG....GGGG..aa..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..aa......P..P......aa..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....a..a....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........PPPP.........WWE",
      "WW..........PPPP.........WWE",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP....a..a....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..aa......P..P......aa..WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW..aa.GGGG......GGGG.aa..WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'JAMAICA', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'USA',     spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'cu_doctor_finlay', name: 'DR. CARLOS FINLAY', topic: 'EPIDEMIOLOGIST • VECTOR BIOLOGY', x: 13, y: 8, skinColor: '#f5cba7', hatColor: '#f8fafc', shirtColor: '#38bdf8', fact: "DR. CARLOS FINLAY: In Havana, I discovered that Yellow Fever is transmitted by Aedes aegypti mosquitoes, founding modern vector epidemiology!" }
    ]
  },

  // N6. JAMAICA -> Verdant Ridge
  JAMAICA: {
    id: 'JAMAICA',
    name: 'Verdant Ridge',
    subtitle: 'SWIM EXITS: S-Coral Malecon • REGGAE ACOUSTICS & CLOUD FORESTS',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#14532d', groundB: '#166534', path: '#facc15', grass: '#15803d', grassTip: '#fde047', tree: '#052e16', treeTop: '#22c55e', rock: '#1e293b', rockLight: '#facc15', rockDark: '#0f172a' },
    encounters: ['noibat', 'grubbin', 'venipede', 'foongus', 'morelull'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..jj..GGGG....GGGG..ll..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..jj......P..P......ll..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....j..j....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..........PPPP..........WW",
      "WW..........PPPP..........WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP....l..l....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..jj......P..P......ll..WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW..jj.GGGG..PP..GGGG.ll..WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      south: { targetMap: 'CUBA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'jm_sound_engineer_king', name: 'DUB ENGINEER OSBOURNE', topic: 'ACOUSTICAL ENGINEER • BASS FREQUENCIES', x: 13, y: 8, skinColor: '#5c3317', hatColor: '#dc2626', shirtColor: '#facc15', fact: "DUB ENGINEER OSBOURNE: Reggae dub music pioneered spring reverb and high-pass/low-pass frequency filtering! Sub-bass sound waves (20-60 Hz) have wavelengths up to 17 meters long!" }
    ]
  },

  // N7. HAITI -> Maroon Peak
  HAITI: {
    id: 'HAITI',
    name: 'Maroon Peak',
    subtitle: 'SWIM EXITS: N-Turquoise Cay • W-Rust Canyon • S-Topaz Cove',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#1e3a8a', groundB: '#7f1d1d', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#334155', rockLight: '#94a3b8', rockDark: '#0f172a' },
    encounters: ['yamask', 'mimikyu', 'phantump', 'pumpkaboo', 'woobat'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..hh..GGGG....GGGG..hh..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..hh......P..P......hh..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....h..h....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "EWW.........PPPP..........WW",
      "EWW.........PPPP..........WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP....h..h....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..hh......P..P......hh..WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW..hh.GGGG..PP..GGGG.hh..WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'BAHAMAS',            spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'USA',                spawnX: 26, spawnY: 9 },
      south: { targetMap: 'DOMINICAN_REPUBLIC', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'ht_historian_toussaint', name: 'ARCHITECT HENRI', topic: 'MOUNTAIN FORTIFICATION & BALLISTICS', x: 13, y: 8, skinColor: '#5c3317', hatColor: '#1e3a8a', shirtColor: '#dc2626', fact: "ARCHITECT HENRI: Built atop Pic Laferriere at 900 meters elevation, the Citadelle's angled stone bastions deflect cannonball kinetic energy!" }
    ]
  },

  // N8. DOMINICAN_REPUBLIC -> Topaz Cove
  DOMINICAN_REPUBLIC: {
    id: 'DOMINICAN_REPUBLIC',
    name: 'Topaz Cove',
    subtitle: 'SWIM EXITS: N-Maroon Peak • W-Ochre Pyramid • FOSSIL AMBER MINES & CORAL LIMESTONE',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#0369a1', groundB: '#b45309', path: '#fef3c7', grass: '#15803d', grassTip: '#fde047', tree: '#14532d', treeTop: '#4ade80', rock: '#d97706', rockLight: '#fef08a', rockDark: '#78350f' },
    encounters: ['archen', 'wimpod', 'dwebble', 'sandygast', 'crabrawler'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..dd..GGGG....GGGG..ll..WW",
      "WW......GGGGPPPPGGGG......WW",
      "WW..dd......P..P......ll..WW",
      "WW.....PPPPPP..PPPPPP.....WW",
      "WW.GGGGP....d..d....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "EWW.........PPPP..........WW",
      "EWW.........PPPP..........WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW.GGGGP....l..l....PGGGG.WW",
      "WW.GGGGP............PGGGG.WW",
      "WW.....PPPPPPPPPPPPPP.....WW",
      "WW..dd......P..P......ll..WW",
      "WW.....GGGG.PPPP.GGGG.....WW",
      "WW..dd.GGGG......GGGG.ll..WW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      north: { targetMap: 'HAITI',  spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'MEXICO', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      { id: 'do_paleontologist_amber', name: 'PALEONTOLOGIST SOFIA', topic: 'FOSSILIZATION • DOMINICAN AMBER', x: 13, y: 8, skinColor: '#e59866', hatColor: '#d97706', shirtColor: '#fef3c7', fact: "PALEONTOLOGIST SOFIA: Dominican Amber is fossilized resin from the extinct Hymenaea protera tree! Free-radical polymerization preserved 20-million-year-old Miocene insects in 3D detail!" },
      { id: 'overworld_latias', name: 'EON LATIAS', topic: 'LEGENDARY POKEMON • REFRACTION', x: 18, y: 12, isMonster: true, monsterId: 'latias', isLegendary: true, fact: "LATIAS: Shuu-aaah! (Latias coats its glass-like down feathers to refract light and become invisible!)" }
    ]
  },

  // ====================================================================
  // SOUTHERN AFRICA REGION (SOUTH AFRICA HUB, LESOTHO, ESWATINI, MOZAMBIQUE, ZIMBABWE, ZAMBIA, BOTSWANA, NAMIBIA)
  // ====================================================================

  // ====================================================================
  // SOUTHERN AFRICA REGION (SOUTH AFRICA HUB, LESOTHO, ESWATINI, MOZAMBIQUE, ZIMBABWE, ZAMBIA, BOTSWANA, NAMIBIA)
  // ====================================================================

  // A1. SOUTH_AFRICA -> Terracotta Mesa
  SOUTH_AFRICA: {
    id: 'SOUTH_AFRICA',
    name: 'Terracotta Mesa',
    subtitle: 'N: Sienna Dunes • E: Cloudy Plateau • PORTAL: Beige Village',
    region: 'SOUTHERN_AFRICA',
    theme: { groundA: '#065f46', groundB: '#047857', path: '#fde047', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#78716c', rockLight: '#d6d3d1', rockDark: '#292524' },
    encounters: ['girafarig', 'phanpy', 'tauros', 'rhyhorn', 'doduo', 'litleo', 'flittle'],
    rows: [
      "vvvvvvvvvvvvvEEvvvvvvvvvvvvv",
      "v..vvvv..PPPPPPPPPP..vvvv..v",
      "v.GGGGGG.P..HHHH..P.GGGGGG.v",
      "v.GGGGGG.P..HDDH..P.GGGGGG.v",
      "v........P........P........v",
      "v..vvvv..PPPPPPPPPP..vvvv..v",
      "v........P........P........v",
      "v.GGGGGG.P.PPPPPP.P.GGGGGG.v",
      "v........P.P....P.P........v",
      "v........P.P....P.PPPPPPPPPE",
      "v........P.P....P.PPPPPPPPPE",
      "v........P.PPPPPP.P........v",
      "vWWWWWWWWP........PWWWWWWWWv",
      "vWWWWWWWWBBBBBBBBBBWWWWWWWWv",
      "vWWWWWWWWPPPPPPPPPPWWWWWWWWv",
      "v..vvvv......PP......vvvv..v",
      "v.GGGGGGG.PPPPPPPP.GGGGGGG.v",
      "v.GGGGGGG.P..FF..P.GGGGGGG.v",
      "v.........P......P.........v",
      "vvvvvvvvvvvvvvvvvvvvvvvvvvvv"
    ],
    exits: {
      north: { targetMap: 'NAMIBIA', spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'LESOTHO', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'za_surgeon_barnard', name: 'DR. BARNARD (CAPE TOWN)', topic: 'CARDIAC SURGEON • HEART TRANSPLANT', x: 10, y: 5, skinColor: '#fed7aa', hatColor: '#0284c7', shirtColor: '#bae6fd', fact: "DR. BARNARD: At Groote Schuur Hospital in Cape Town, our team performed the world's first successful human-to-human heart transplant in 1967!" },
      { id: 'za_nurse_joy', name: 'NURSE JOY (SOUTH AFRICA)', topic: 'NURSE • PARTY HEAL', x: 14, y: 4, skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true, fact: "NURSE JOY: Welcome to Terracotta Mesa! Your party is fully healed! Step onto the 2x2 Portal in the center to warp between regions!" },
      { id: 'chef_country_za', name: 'CHEF ZANELE (SOUTH AFRICA)', topic: 'COUNTRY CHEF • BOBOTIE & BILTONG', x: 17, y: 5, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef08a', fact: "CHEF ZANELE: South Africa's national dish is Cape Malay Bobotie! Spiced minced beef or lamb is simmered with curry powder, turmeric, ginger, garlic, onions, chutney, and raisins, topped with a savory custard of egg and milk and baked with bay leaves, served over yellow turmeric rice!" }
    ]
  },

  // A2. LESOTHO -> Cloudy Plateau
  LESOTHO: {
    id: 'LESOTHO',
    name: 'Cloudy Plateau',
    subtitle: 'N: Aqua Delta • W: Terracotta Mesa • E: Olive Crag • HIGHLAND PLATEAU ABOVE 1,400M',
    region: 'SOUTHERN_AFRICA',
    theme: { groundA: '#1e3a8a', groundB: '#1d4ed8', path: '#e2e8f0', grass: '#15803d', grassTip: '#86efac', tree: '#0f172a', treeTop: '#38bdf8', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['minior', 'wattrel', 'swablu', 'cutiefly', 'scatterbug', 'tarountula'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..tt..GGGG..PP..GGGG..tt..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..tt.......P..P.......tt..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....t..t....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..tt....tt..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....t..t....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..tt.......P..P.......tt..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..tt..GGGG......GGGG..tt..R",
      "R..........................R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'BOTSWANA',     spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'SOUTH_AFRICA', spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'ESWATINI',     spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'ls_hydrologist_katse', name: 'ENGINEER LETSIE', topic: 'HYDROELECTRIC ENG. • HIGHLAND DAMS', x: 13, y: 8, skinColor: '#5c3317', hatColor: '#1d4ed8', shirtColor: '#f8fafc', fact: "ENGINEER LETSIE: Lesotho is the only country on Earth that lies entirely above 1,000 meters elevation! Our high-altitude Katse Dam converts gravitational potential energy into hydroelectric power!" },
      { id: 'chef_country_ls', name: 'CHEF MPHO (LESOTHO)', topic: 'COUNTRY CHEF • PAPA LE MOROHO & OXTAIL', x: 16, y: 8, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#dbeafe', fact: "CHEF MPHO: Lesotho's mountain staple is Papa le Moroho with braised Oxtail! We cook white maize meal (Papa) until fluffy and serve it with braised leafy spinach/chard greens (Moroho) sautéed with onions, tomatoes, and garlic alongside slow-simmered oxtail stew!" }
    ]
  },

  // A3. ESWATINI -> Olive Crag
  ESWATINI: {
    id: 'ESWATINI',
    name: 'Olive Crag',
    subtitle: 'N: Basalt Ruins • W: Cloudy Plateau • SIBEBE GRANITE MONOLITH',
    region: 'SOUTHERN_AFRICA',
    theme: { groundA: '#3f6212', groundB: '#365314', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#57534e', rockLight: '#d6d3d1', rockDark: '#292524' },
    encounters: ['oranguru', 'passimian', 'roggenrola'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..tt..GGGG..PP..GGGG..RR..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..tt.......P..P.......RR..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....t..t....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..tt....tt..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EPPPPPPPPPPPPPPPP..........R",
      "EPPPPPPPPPPPPPPPP..........R",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....R..R....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..tt.......P..P.......RR..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..tt..GGGG......GGGG..RR..R",
      "R..........................R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'ZIMBABWE', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'LESOTHO',  spawnX: 26, spawnY: 9 }
    },
    npcs: [
      { id: 'sz_geologist_sibebe', name: 'GEOLOGIST THANDI', topic: 'GEOLOGIST • PLUTONIC GRANITE DOME', x: 13, y: 8, skinColor: '#5c3317', hatColor: '#ca8a04', shirtColor: '#fef08a', fact: "GEOLOGIST THANDI: Eswatini's Sibebe Rock is a 3-billion-year-old Archean granite batholith—the second-largest exposed monolith in the world!" },
      { id: 'chef_country_sz', name: 'CHEF SIPHO (ESWATINI)', topic: 'COUNTRY CHEF • SISHWALA & UMBIDVO', x: 16, y: 8, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef3c7', fact: "CHEF SIPHO: Eswatini's traditional dish is Sishwala with Umbidvo weMaswati! Sishwala is a thick porridge of maize meal and slow-simmered beef or goat, paired with pumpkin leaves (Umbidvo) cooked with finely ground roasted peanuts!" }
    ]
  },

  // A4. BOTSWANA -> Aqua Delta
  BOTSWANA: {
    id: 'BOTSWANA',
    name: 'Aqua Delta',
    subtitle: 'N: Misty Falls • S: Cloudy Plateau • W: Sienna Dunes • E: Basalt Ruins',
    region: 'SOUTHERN_AFRICA',
    theme: { groundA: '#0284c7', groundB: '#ca8a04', path: '#fef08a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#78350f', rockLight: '#fde68a', rockDark: '#451a03' },
    encounters: ['basculin', 'stunfisk', 'tympole', 'dewpider', 'farfetchd'],
    rows: [
      "pppppppppppppEEppppppppppppp",
      "p..pp..GGGG..PP..GGGG..pp..p",
      "p......GGGG.PPPP.GGGG......p",
      "p..pp.......P..P.......pp..p",
      "p......PPPPPP..PPPPPP......p",
      "p..GGGGP....W..W....PGGGG..p",
      "p..GGGGP...WWWWWW...PGGGG..p",
      "p......P...WWWWWW...P......p",
      "p......PPPPPPPPPPPPPP......p",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "p......PPPPPPPPPPPPPP......p",
      "p..GGGGP....p..p....PGGGG..p",
      "p..GGGGP............PGGGG..p",
      "p......PPPPPPPPPPPPPP......p",
      "p..pp.......P..P.......pp..p",
      "p......GGGG.PPPP.GGGG......p",
      "p..pp..GGGG..PP..GGGG..pp..p",
      "p............PP............p",
      "pppppppppppppEEppppppppppppp"
    ],
    exits: {
      south: { targetMap: 'LESOTHO',  spawnX: 13, spawnY: 1 },
      west:  { targetMap: 'NAMIBIA',  spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'ZIMBABWE', spawnX: 1,  spawnY: 9 },
      north: { targetMap: 'ZAMBIA',   spawnX: 13, spawnY: 18 }
    },
    npcs: [
      { id: 'bw_ecologist_okavango', name: 'ECOLOGIST KABELO', topic: 'WETLAND ECOLOGIST • ENDORHEIC DELTA', x: 13, y: 8, skinColor: '#5c3317', hatColor: '#0284c7', shirtColor: '#e0f2fe', fact: "ECOLOGIST KABELO: The Okavango Delta is one of the world's largest inland endorheic deltas—instead of flowing into the ocean, seasonal floodwaters fan out across the Kalahari Desert sands!" },
      { id: 'chef_country_bw', name: 'CHEF LORATO (BOTSWANA)', topic: 'COUNTRY CHEF • SESWAA & SORGHUM BOGOBE', x: 16, y: 8, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#e0f2fe', fact: "CHEF LORATO: Botswana's national dish is Seswaa! Beef or goat meat on the bone is boiled in a three-legged cast-iron pot with just water, onion, bay leaf, and salt until tender, then pounded with a wooden pestle until shredded and served over fermented sorghum porridge (Ting)!" }
    ]
  },

  // A5. NAMIBIA -> Sienna Dunes
  NAMIBIA: {
    id: 'NAMIBIA',
    name: 'Sienna Dunes',
    subtitle: 'E: Aqua Delta • S: Terracotta Mesa • IRON-OXIDE STAR DUNES & SKELETON COAST',
    region: 'SOUTHERN_AFRICA',
    theme: { groundA: '#c2410c', groundB: '#9a3412', path: '#fde68a', grass: '#b45309', grassTip: '#facc15', tree: '#431407', treeTop: '#f97316', rock: '#7c2d12', rockLight: '#fdba74', rockDark: '#431407' },
    encounters: ['trapinch', 'cacnea', 'helioptile', 'sandile', 'silicobra', 'rellor'],
    rows: [
      "yyyyyyyyyyyyyyyyyyyyyyyyyyyy",
      "y..yy..GGGG......GGGG..yy..y",
      "y......GGGG.PPPP.GGGG......y",
      "y..yy.......P..P.......yy..y",
      "y......PPPPPP..PPPPPP......y",
      "y..GGGGP....y..y....PGGGG..y",
      "y..GGGGP............PGGGG..y",
      "y......P..yy....yy..P......y",
      "y......PPPPPPPPPPPPPP......y",
      "y...........PPPPPPPPPPPPPPPE",
      "y...........PPPPPPPPPPPPPPPE",
      "y......PPPPPPPPPPPPPP......y",
      "y..GGGGP....y..y....PGGGG..y",
      "y..GGGGP............PGGGG..y",
      "y......PPPPPPPPPPPPPP......y",
      "y..yy.......P..P.......yy..y",
      "y......GGGG.PPPP.GGGG......y",
      "y..yy..GGGG..PP..GGGG..yy..y",
      "y............PP............y",
      "yyyyyyyyyyyyyEEyyyyyyyyyyyyy"
    ],
    exits: {
      east:  { targetMap: 'BOTSWANA',     spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'SOUTH_AFRICA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'na_botanist_welwitschia', name: 'BOTANIST LUKAS', topic: 'BOTANIST • WELWITSCHIA MIRABILIS', x: 13, y: 8, skinColor: '#e59866', hatColor: '#ea580c', shirtColor: '#ffedd5', fact: "BOTANIST LUKAS: In the Namib Desert, Welwitschia mirabilis plants live over 1,500 years with only two continuously growing strap-like leaves that harvest coastal fog moisture!" },
      { id: 'chef_country_na', name: 'CHEF TJENGO (NAMIBIA)', topic: 'COUNTRY CHEF • KAPANA & OSHIFIMA', x: 16, y: 8, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ffedd5', fact: "CHEF TJENGO: Namibia's famous street dish is Kapana! Freshly cut strips of beef are grilled over hot open coals, dipped into spicy chili-onion-salt seasoning powder, and served with a salsa of diced tomatoes, onions, chili, and vinegar alongside pearl millet porridge (Oshifima)!" }
    ]
  },

  // A6. ZIMBABWE -> Basalt Ruins
  ZIMBABWE: {
    id: 'ZIMBABWE',
    name: 'Basalt Ruins',
    subtitle: 'N: Lapis Shoal • W: Aqua Delta • S: Olive Crag',
    region: 'SOUTHERN_AFRICA',
    theme: { groundA: '#57534e', groundB: '#44403c', path: '#fde047', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#78716c', rockLight: '#d6d3d1', rockDark: '#292524' },
    encounters: ['golett', 'timburr', 'drilbur', 'nosepass', 'aron'],
    rows: [
      "rrrrrrrrrrrrrEErrrrrrrrrrrrr",
      "r..rr..GGGG..PP..GGGG..pp..r",
      "r......GGGG.PPPP.GGGG......r",
      "r..rr.......P..P.......pp..r",
      "r......PPPPPP..PPPPPP......r",
      "r..GGGGP....r..r....PGGGG..r",
      "r..GGGGP............PGGGG..r",
      "r......P..rr....rr..P......r",
      "r......PPPPPPPPPPPPPP......r",
      "EPPPPPPPPPPPPPPPP..........r",
      "EPPPPPPPPPPPPPPPP..........r",
      "r......PPPPPPPPPPPPPP......r",
      "r..GGGGP....p..p....PGGGG..r",
      "r..GGGGP............PGGGG..r",
      "r......PPPPPPPPPPPPPP......r",
      "r..rr.......P..P.......pp..r",
      "r......GGGG.PPPP.GGGG......r",
      "r..rr..GGGG..PP..GGGG..pp..r",
      "r............PP............r",
      "rrrrrrrrrrrrrEErrrrrrrrrrrrr"
    ],
    exits: {
      west:  { targetMap: 'BOTSWANA',   spawnX: 26, spawnY: 9 },
      north: { targetMap: 'MOZAMBIQUE', spawnX: 13, spawnY: 18 },
      south: { targetMap: 'ESWATINI',   spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'zw_archaeologist_munhumutapa', name: 'ARCHAEOLOGIST TENDAI', topic: 'ARCHAEOLOGIST • MORTARLESS GRANITE', x: 13, y: 8, skinColor: '#5c3317', hatColor: '#78350f', shirtColor: '#fef08a', fact: "ARCHAEOLOGIST TENDAI: The Great Enclosure of Great Zimbabwe was constructed in the 11th-15th centuries using interlocking exfoliated granite blocks with zero mortar!" },
      { id: 'chef_country_zw', name: 'CHEF RUVIMBO (ZIMBABWE)', topic: 'COUNTRY CHEF • SADZA NE NYAMA & DOVI', x: 16, y: 8, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef9c3', fact: "CHEF RUVIMBO: Zimbabwe's beloved dish is Sadza ne Nyama with Peanut Butter Stew (Dovi)! White cornmeal Sadza is served with chicken or beef braised in roasted peanut butter paste, tomatoes, onions, garlic, and collard greens (Covo)!" }
    ]
  },

  // A7. ZAMBIA -> Misty Falls
  ZAMBIA: {
    id: 'ZAMBIA',
    name: 'Misty Falls',
    subtitle: 'S: Aqua Delta • E: Lapis Shoal',
    region: 'SOUTHERN_AFRICA',
    theme: { groundA: '#0f766e', groundB: '#115e59', path: '#fed7aa', grass: '#15803d', grassTip: '#5eead4', tree: '#042f2e', treeTop: '#14b8a6', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['tadbulb', 'volbeat', 'illumise', 'yanma', 'tropius'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "W..SS..GGGG......GGGG..SS..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..SS.......P..P.......SS..W",
      "W......PPPPPP..PPPPPP......W",
      "W..GGGGP....S..S....PGGGG..W",
      "W..GGGGP...WWWWWW...PGGGG..W",
      "W......P...WWWWWW...P......W",
      "W......PPPPPPPPPPPPPP......W",
      "W...........PPPPPPPPPPPPPPPE",
      "W...........PPPPPPPPPPPPPPPE",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....S..S....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPPPPPPPPPP......W",
      "W..SS.......P..P.......SS..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..SS..GGGG..PP..GGGG..SS..W",
      "W............PP............W",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      south: { targetMap: 'BOTSWANA',   spawnX: 13, spawnY: 1 },
      east:  { targetMap: 'MOZAMBIQUE', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'zm_geologist_zambezi', name: 'HYDROLOGIST CHANDA', topic: 'HYDROLOGIST • VICTORIA FALLS GORGE', x: 13, y: 8, skinColor: '#5c3317', hatColor: '#0d9488', shirtColor: '#ccfbf1', fact: "HYDROLOGIST CHANDA: Mosi-oa-Tunya ('The Smoke That Thunders') plunges 108 meters into a basalt gorge along the Zambezi River, creating permanent updraft mist rainbows!" },
      { id: 'chef_country_zm', name: 'CHEF MUTALE (ZAMBIA)', topic: 'COUNTRY CHEF • NSHIMA & IFISASHI', x: 16, y: 8, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ccfbf1', fact: "CHEF MUTALE: Zambia's essential meal is Nshima with Ifisashi and Kapenta! Nshima (pounded white maize meal) is eaten with Ifisashi—pumpkin leaves and spinach simmered in pounded raw peanuts, tomatoes, and onions—alongside crispy pan-fried Lake Tanganyika sardines (Kapenta)!" }
    ]
  },

  // A8. MOZAMBIQUE -> Lapis Shoal
  MOZAMBIQUE: {
    id: 'MOZAMBIQUE',
    name: 'Lapis Shoal',
    subtitle: 'W: Misty Falls • S: Basalt Ruins • INDIAN OCEAN DHOWS',
    region: 'SOUTHERN_AFRICA',
    theme: { groundA: '#0284c7', groundB: '#eab308', path: '#fef08a', grass: '#0d9488', grassTip: '#5eead4', tree: '#15803d', treeTop: '#4ade80', rock: '#0369a1', rockLight: '#7dd3fc', rockDark: '#0c4a6e' },
    encounters: ['corphish', 'corsola', 'mantine', 'skrelp', 'clobbopus'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "W..oo..GGGG......GGGG..KK..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..oo.......P..P.......KK..W",
      "W......PPPPPP..PPPPPP......W",
      "W..GGGGP....o..o....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......P..oo....oo..P......W",
      "W......PPPPPPPPPPPPPP......W",
      "EPPPPPPPPPPPPPPPP..........W",
      "EPPPPPPPPPPPPPPPP..........W",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....K..K....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPPPPPPPPPP......W",
      "W..oo.......P..P.......KK..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..oo..GGGG..PP..GGGG..KK..W",
      "W............PP............W",
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW"
    ],
    exits: {
      west:  { targetMap: 'ZAMBIA',   spawnX: 26, spawnY: 9 },
      south: { targetMap: 'ZIMBABWE', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'mz_marine_biologist_dugong', name: 'BIOLOGIST SAMORA', topic: 'MARINE BIOLOGIST • SEAGRASS & DUGONGS', x: 13, y: 8, skinColor: '#5c3317', hatColor: '#0284c7', shirtColor: '#bae6fd', fact: "BIOLOGIST SAMORA: The Bazaruto Archipelago protects the last viable population of Dugongs in East Africa, which graze exclusively on shallow subtidal seagrass meadows!" },
      { id: 'chef_country_mz', name: 'CHEF FATIMA (MOZAMBIQUE)', topic: 'COUNTRY CHEF • MATAPA & PERI-PERI PRAWNS', x: 16, y: 8, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef08a', fact: "CHEF FATIMA: Mozambique's signature dishes are Matapa and Grilled Peri-Peri Prawns! Matapa slow-cooks young cassava leaves with garlic, onion, fresh coconut milk, cashew nuts, and crab or shrimp; while Queen Prawns are basted in bird's-eye chili (Peri-Peri), lemon juice, garlic, and olive oil!" }
    ]
  },
  // ====================================================================
  // OCEANIA REGION (ALL BORDERS SURROUNDED BY WATER 'W' -> REQUIRES SURF/SWIM!)
  // ====================================================================

  // O1. AUSTRALIA -> Cinnabar Outback
  AUSTRALIA: {
    id: 'AUSTRALIA',
    name: 'Cinnabar Outback',
    subtitle: 'SWIM EXITS: N-Celadon Atoll • S-Mossy Fjord • W-Ashen Caldera • E-Orchid Valley • 2x2 PORTAL',
    region: 'OCEANIA',
    theme: { groundA: '#c2410c', groundB: '#9a3412', path: '#fde68a', grass: '#15803d', grassTip: '#84cc16', tree: '#431407', treeTop: '#22c55e', rock: '#7c2d12', rockLight: '#fdba74', rockDark: '#431407' },
    encounters: ['kangaskhan', 'skorupi', 'gible', 'komala', 'cyclizar', 'heatmor'],
    rows: [
      "WWWWWWWWWWWWWEEWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW..11..~~~~PPPP~~~~..11..WW",
      "WW..GGGG....P..P....GGGG..WW",
      "WW..GGGGPPPPPPPPPPPPGGGG..WW",
      "WW......P..HHHHHH..P......WW",
      "WW..11..P..HDDDDH..P..11..WW",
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
      { id: 'chef_country_au', name: 'CHEF KYLIE (AUSTRALIA)', topic: 'COUNTRY CHEF • MEAT PIE & LAMINGTON', x: 11, y: 7, skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef08a', fact: "CHEF KYLIE: Australia's iconic dishes are the Aussie Meat Pie and Lamington! Our flaky shortcrust and puff pastry pie is filled with minced beef, rich onion-and-beef gravy, Worcestershire sauce, and black pepper; Lamingtons dip sponge cake in chocolate icing and desiccated coconut!" },
      { id: 'overworld_heatran', name: 'MAGMA HEATRAN', topic: 'LEGENDARY POKEMON • ULURU PLUME', x: 20, y: 14, isMonster: true, monsterId: 'heatran', isLegendary: true, fact: "HEATRAN: Grr-gaaah! (Heatran's steel body surges with boiling magma deep beneath the continental crust!)" }
    ]
  },

  // O2. NEW_ZEALAND -> Mossy Fjord
  NEW_ZEALAND: {
    id: 'NEW_ZEALAND',
    name: 'Mossy Fjord',
    subtitle: 'SWIM EXITS: N-Cinnabar Outback • E-Midnight Trench • GEOTHERMAL GEYSERS & MAORI POU',
    region: 'OCEANIA',
    theme: { groundA: '#065f46', groundB: '#047857', path: '#d6d3d1', grass: '#15803d', grassTip: '#4ade80', tree: '#064e3b', treeTop: '#34d399', rock: '#334155', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['piplup', 'starly', 'mareep', 'snover', 'cetoddle', 'frigibax'],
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
      { id: 'nz_physicist_rutherford', name: 'ERNEST RUTHERFORD', topic: 'NUCLEAR PHYSICIST • ATOMIC NUCLEUS', x: 11, y: 8, skinColor: '#fed7aa', hatColor: '#1e3a8a', shirtColor: '#bae6fd', fact: "ERNEST RUTHERFORD: Born in Nelson, New Zealand! My gold foil alpha-scattering experiment proved that an atom is mostly empty space with a tiny, dense, positively charged nucleus!" },
      { id: 'chef_country_nz', name: 'CHEF HEMI (NEW ZEALAND)', topic: 'COUNTRY CHEF • MAORI HANGI & PAVLOVA', x: 16, y: 8, skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#dcfce7', fact: "CHEF HEMI: New Zealand's traditional feast is the Maori Hangi and Pavlova! In a Hangi earth oven, baskets of lamb, pork, chicken, kumara (sweet potato), taro, and pumpkin are steamed underground over volcanic stones; Pavlova bakes whipped egg-white meringue topped with whipped cream and kiwifruit!" }
    ]
  },

  // O3. TUVALU -> Celadon Atoll
  TUVALU: {
    id: 'TUVALU',
    name: 'Celadon Atoll',
    subtitle: 'SWIM EXITS: S-Cinnabar Outback • W-Malachite Strait • E-Beryl Lagoon',
    region: 'OCEANIA',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#fef08a', grass: '#0d9488', grassTip: '#5eead4', tree: '#15803d', treeTop: '#4ade80', rock: '#38bdf8', rockLight: '#e0f2fe', rockDark: '#0369a1' },
    encounters: ['finneon', 'mantyke', 'shellos', 'wingull', 'wishiwashi', 'pincurchin'],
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
      { id: 'chef_country_tv', name: 'CHEF MELE (TUVALU)', topic: 'COUNTRY CHEF • PULAKA & TUNA PALUSAMI', x: 14, y: 11, skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#e0f2fe', fact: "CHEF MELE: Tuvalu's staple is Pulaka (swamp taro) and Tuna Palusami! We bake giant swamp taro corms and fresh yellowfin tuna wrapped in taro leaves with thick pressed coconut cream, onion, and sea salt!" },
      { id: 'overworld_manaphy', name: 'PRINCE MANAPHY', topic: 'LEGENDARY POKEMON • LAGOON HEART', x: 13, y: 4, isMonster: true, monsterId: 'manaphy', isLegendary: true, fact: "MANAPHY: Mana-phy! (Born on the warm tropical seafloor, Manaphy's body is 80% pure ocean water!)" },
      { id: 'overworld_phione', name: 'SEA DRIFT PHIONE', topic: 'LEGENDARY POKEMON • WARM CURRENTS', x: 14, y: 4, isMonster: true, monsterId: 'phione', isLegendary: true, fact: "PHIONE: Phio-ne! (Phione inflates the flotation sac on its head to drift along warm ocean currents right beside Manaphy!)" }
    ]
  },

  // O4. SAMOA -> Beryl Lagoon
  SAMOA: {
    id: 'SAMOA',
    name: 'Beryl Lagoon',
    subtitle: 'SWIM EXITS: W-Celadon Atoll • S-Orchid Valley • OPEN-AIR FALES & OCEAN TRENCH',
    region: 'OCEANIA',
    theme: { groundA: '#0d9488', groundB: '#0f766e', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['mareanie', 'frillish', 'veluza', 'pansear', 'munchlax'],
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
      { id: 'ws_navigator_tupaia', name: 'WAYFINDER TUPAIA', topic: 'POLYNESIAN CELESTIAL NAVIGATION', x: 12, y: 8, skinColor: '#ca8a5b', hatColor: '#dc2626', shirtColor: '#fef08a', fact: "WAYFINDER TUPAIA: Polynesian navigators crossed thousands of kilometers of open Pacific Ocean by reading zenith star paths, ocean swell refraction patterns off islands, and seabird flight vectors!" },
      { id: 'chef_country_ws', name: 'CHEF TAVITA (SAMOA)', topic: 'COUNTRY CHEF • OKA I\'A & PALUSAMI', x: 15, y: 11, skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#ccfbf1', fact: "CHEF TAVITA: Samoa's signature dish is Oka I'a with Umu-baked Palusami! Fresh cubed yellowfin tuna is marinated in lime juice and tossed with fresh coconut cream, diced cucumber, tomatoes, onions, and chili!" }
    ]
  },

  // O5. FIJI -> Orchid Valley
  FIJI: {
    id: 'FIJI',
    name: 'Orchid Valley',
    subtitle: 'SWIM EXITS: N-Beryl Lagoon • W-Cinnabar Outback • S-Midnight Trench',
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
      { id: 'chef_country_fj', name: 'CHEF SERU (FIJI)', topic: 'COUNTRY CHEF • FIJIAN KOKODA & LOVO', x: 15, y: 11, skinColor: '#784212', hatColor: '#ffffff', shirtColor: '#e0f2fe', fact: "CHEF SERU: Fiji's national dish is Kokoda served in a half coconut shell! We cure diced Mahi-Mahi or Spanish Mackerel (Walu) in fresh lime and lemon juice, then fold in rich miti (thick coconut cream), diced tomatoes, spring onions, red chilies, and sea salt!" },
      { id: 'overworld_shaymin', name: 'GRATITUDE SHAYMIN', topic: 'LEGENDARY POKEMON • ORCHID BLOOM', x: 14, y: 7, isMonster: true, monsterId: 'shaymin', isLegendary: true, fact: "SHAYMIN: Shay-min! (Shaymin absorbs airborne toxins in the Garden of the Sleeping Giant and bursts them into fragrant Gracidea flowers!)" }
    ]
  },

  // O6. TONGA -> Midnight Trench
  TONGA: {
    id: 'TONGA',
    name: 'Midnight Trench',
    subtitle: 'SWIM EXITS: N-Orchid Valley • W-Mossy Fjord • HUMPBACK WHALES & FIRE DANCES',
    region: 'OCEANIA',
    theme: { groundA: '#1e3a8a', groundB: '#1d4ed8', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#d6d3d1', rockLight: '#f5f5f4', rockDark: '#57534e' },
    encounters: ['wailmer', 'finneon', 'inkay', 'dhelmise', 'bombirdier', 'drifloon'],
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
      { id: 'to_cetologist_sione', name: 'CETOLOGIST SIONE', topic: 'MARINE BIOLOGIST • HUMPBACK WHALES & FIRE DANCE', x: 12, y: 8, skinColor: '#ca8a5b', hatColor: '#dc2626', shirtColor: '#fee2e2', fact: "CETOLOGIST SIONE: Malo e lelei! Every winter, Antarctic Humpback Whales (Megaptera novaeangliae) migrate to Tonga's warm, predator-free coral waters to calve—and at night we spin flaming Me'etu'upaki fire-dance torches!" },
      { id: 'chef_country_to', name: 'CHEF SALOTE (TONGA)', topic: 'COUNTRY CHEF • LU PULU & OTA IKA', x: 15, y: 11, skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#fee2e2', fact: "CHEF SALOTE: Tonga's beloved feast is Lu Pulu baked in an Umu! Corned beef, diced onions, tomatoes, and rich coconut cream are wrapped inside tender young taro leaves (Lu) and banana leaves, then slow-baked over hot volcanic rocks!" }
    ]
  },

  // O7. VANUATU -> Ashen Caldera
  VANUATU: {
    id: 'VANUATU',
    name: 'Ashen Caldera',
    subtitle: 'SWIM EXITS: N-Malachite Strait • E-Cinnabar Outback • TANNA ACTIVE VOLCANO',
    region: 'OCEANIA',
    theme: { groundA: '#450a0a', groundB: '#7f1d1d', path: '#fca5a5', grass: '#15803d', grassTip: '#f97316', tree: '#1c1917', treeTop: '#dc2626', rock: '#44403c', rockLight: '#f97316', rockDark: '#1c1917' },
    encounters: ['magby', 'slugma', 'crabrawler', 'larvesta', 'salandit', 'turtonator'],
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
      { id: 'vu_volcanologist_tanna', name: 'VOLCANOLOGIST TARI (TANNA)', topic: 'VOLCANOLOGIST • MOUNT YASUR & NAGHOL', x: 12, y: 8, skinColor: '#5c3317', hatColor: '#ea580c', shirtColor: '#fed7aa', fact: "VOLCANOLOGIST TARI: From Port Vila and Pentecost land-diving vines to Tanna Island! Walking right up to the rim of active Mount Yasur lets you feel shockwaves from Strombolian lava fountains erupting every few minutes!" },
      { id: 'chef_country_vu', name: 'CHEF KALTACK (VANUATU)', topic: 'COUNTRY CHEF • VANUATU LAP LAP', x: 15, y: 11, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ffedd5', fact: "CHEF KALTACK: Vanuatu's national dish is Lap Lap! We grate fresh yam, taro, or manioc (cassava) into a paste, layer it with island cabbage (bele), fresh coconut cream, and pork, beef, or flying fox, wrap it in heliconia leaves, and bake it under hot volcanic stones!" }
    ]
  },

  // O8. SOLOMON_ISLANDS -> Malachite Strait
  SOLOMON_ISLANDS: {
    id: 'SOLOMON_ISLANDS',
    name: 'Malachite Strait',
    subtitle: 'SWIM EXITS: E-Celadon Atoll • S-Ashen Caldera • DOUBLE-BARRIER REEF LAGOON',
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
      { id: 'sb_ecologist_marovo', name: 'ECOLOGIST GIDEON', topic: 'MARINE ECOLOGIST • MAROVO LAGOON', x: 12, y: 8, skinColor: '#5c3317', hatColor: '#0284c7', shirtColor: '#bae6fd', fact: "ECOLOGIST GIDEON: Marovo Lagoon in the Solomon Islands is the largest saltwater double-barrier reef lagoon in the world, sheltering bioluminescent corals and giant clams!" },
      { id: 'chef_country_sb', name: 'CHEF JOYCE (SOLOMON ISLANDS)', topic: 'COUNTRY CHEF • CASSAVA PUDDING & POI', x: 15, y: 11, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#dcfce7', fact: "CHEF JOYCE: In the Solomon Islands, our signature dish is Cassava Pudding (Kakake) and Fish in Coconut Milk! Grated cassava root, taro, and ripe bananas are mixed with rich coconut cream and ngali nuts, wrapped in banana leaves, and baked in a stone Motu oven!" }
    ]
  },

  // ====================================================================
  // SOUTH AMERICA REGION (7 COUNTRIES: ECUADOR HUB, PERU, BOLIVIA, PARAGUAY, CHILE, ARGENTINA, URUGUAY)
  // ====================================================================

  // S1. ECUADOR -> Chartreuse Haven
  ECUADOR: {
    id: 'ECUADOR',
    name: 'Chartreuse Haven',
    subtitle: 'E: Quartz Sanctuary • S: Alabaster Flats • 2x2 PORTAL: Beige Village',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#065f46', groundB: '#047857', path: '#fde047', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['turtwig', 'torkoal', 'wingull', 'chatot', 'carnivine', 'chewtle'],
    rows: [
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTT",
      "T..KKKK..PPPPPPPPPP..KKKK..T",
      "T.GGGGGG.P..HHHH..P.GGGGGG.T",
      "T.GGGGGG.P..HDDH..P.GGGGGG.T",
      "T........P........P........T",
      "T..KKKK..PPPPPPPPPP..KKKK..T",
      "T........P........P........T",
      "T.GGGGGG.P.PPPPPP.P.GGGGGG.T",
      "T........P.P....P.P........T",
      "T........P.P....P.PPPPPPPPPE",
      "T........P.P....P.PPPPPPPPPE",
      "T........P.PPPPPP.P........T",
      "TWWWWWWWWP........PWWWWWWWWT",
      "TWWWWWWWWBBBBBBBBBBWWWWWWWWT",
      "TWWWWWWWWPPPPPPPPPPWWWWWWWWT",
      "T..KKKK......PP......KKKK..T",
      "T.GGGGGGG.PPPPPPPP.GGGGGGG.T",
      "T.GGGGGGG.P..FF..P.GGGGGGG.T",
      "T.........P..PP..P.........T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      east:  { targetMap: 'PERU',    spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'BOLIVIA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'ec_biologist_darwin', name: 'NATURALIST DARWIN', topic: 'EVOLUTIONARY BIOLOGIST • GALAPAGOS FINCHES', x: 10, y: 5, skinColor: '#fed7aa', hatColor: '#78350f', shirtColor: '#fef3c7', fact: "NATURALIST DARWIN: On the Galapagos Islands of Ecuador, adaptive radiation shaped 13 finch species with distinct beak morphologies specialized for different seeds and insects!" },
      { id: 'ec_nurse_joy', name: 'NURSE JOY (ECUADOR)', topic: 'NURSE • PARTY HEAL', x: 14, y: 4, skinColor: '#fed7aa', hatColor: '#f43f5e', shirtColor: '#fda4af', healsParty: true, fact: "NURSE JOY: Welcome to Chartreuse Haven! Your party is fully healed! Step onto the 2x2 Portal in the center to warp between regions!" },
      { id: 'chef_country_ec', name: 'CHEF RODRIGO (ECUADOR)', topic: 'COUNTRY CHEF • ENCEBOLLADO & LLAPINGACHOS', x: 17, y: 5, skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a', fact: "CHEF RODRIGO: Ecuador's national dish is Encebollado! We poach fresh albacore tuna in a broth of cassava root (yuca), tomatoes, cumin, and chili pepper, topped with lime-pickled red onions, cilantro, and crispy plantain chifles!" }
    ]
  },

  // S2. PERU -> Quartz Sanctuary
  PERU: {
    id: 'PERU',
    name: 'Quartz Sanctuary',
    subtitle: 'W: Chartreuse Haven • S: Sage Wetlands',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#57534e', groundB: '#44403c', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#78716c', rockLight: '#d6d3d1', rockDark: '#292524' },
    encounters: ['natu', 'sigilyph', 'glimmet', 'carvanha', 'elgyem', 'tinkatink'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..ff..GGGG......GGGG..ff..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..ff.......P..P.......ff..R",
      "R......PPPPPP..PPPPPP......R",
      "R..WWWWP....f..f....PGGGG..R",
      "R..WWWWP............PGGGG..R",
      "R......P..ff....ff..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EPPPPPPPPPPPPPPPP..........R",
      "EPPPPPPPPPPPPPPPP..........R",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....f..f....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..ff.......P..P.......ff..R",
      "R......GGGG.PPPP.WWWW......R",
      "R..ff..GGGG..PP..WWWW..ff..R",
      "R............PP............R",
      "RRRRRRRRRRRRREERRRRRRRRRRRRR"
    ],
    exits: {
      west:  { targetMap: 'ECUADOR',  spawnX: 26, spawnY: 9 },
      south: { targetMap: 'PARAGUAY', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'pe_agronomist_cusco', name: 'AGRONOMIST INCA', topic: 'AGRONOMIST • TERRACE MICROCLIMATES', x: 13, y: 8, skinColor: '#ca8a5b', hatColor: '#dc2626', shirtColor: '#fde047', fact: "AGRONOMIST INCA: Inca agricultural terraces (Andenes) at Moray create 15C temperature gradients from bottom to top, domesticating over 3,000 varieties of native Andean potatoes!" },
      { id: 'chef_country_pe', name: 'CHEF GASTON (PERU)', topic: 'COUNTRY CHEF • CEVICHE PERUANO & LOMO SALTADO', x: 16, y: 8, skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fee2e2', fact: "CHEF GASTON: Peru's world-famous dish is Ceviche Clasico! Cubes of fresh sea bass (Corvina) are cured in Leche de Tigre—freshly squeezed key lime juice, aji limo chili, garlic, and fish stock—tossed with julienned red onion and cilantro, and served with giant Andean corn (Choclo) and sweet potato (Camote)!" }
    ]
  },

  // S3. BOLIVIA -> Alabaster Flats
  BOLIVIA: {
    id: 'BOLIVIA',
    name: 'Alabaster Flats',
    subtitle: 'N: Chartreuse Haven • E: Sage Wetlands • S: Starlight Basin • LITHIUM BRINE MIRROR',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#e0f2fe', groundB: '#bae6fd', path: '#f8fafc', grass: '#0284c7', grassTip: '#7dd3fc', tree: '#0f172a', treeTop: '#38bdf8', rock: '#94a3b8', rockLight: '#ffffff', rockDark: '#475569' },
    encounters: ['magnemite', 'carbink', 'nacli', 'solrock', 'lunatone'],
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
      "I...........PPPPPPPPPPPPPPPE",
      "I...........PPPPPPPPPPPPPPPE",
      "I......PPPPPPPPPPPPPP......I",
      "I..GGGGP....A..A....PGGGG..I",
      "I..GGGGP............PGGGG..I",
      "I......PPPPPPPPPPPPPP......I",
      "I..AA.......P..P.......AA..I",
      "I......GGGG.PPPP.GGGG......I",
      "I..AA..GGGG..PP..GGGG..AA..I",
      "I............PP............I",
      "IIIIIIIIIIIIIEEIIIIIIIIIIIII"
    ],
    exits: {
      north: { targetMap: 'ECUADOR',  spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'PARAGUAY', spawnX: 1,  spawnY: 9 },
      south: { targetMap: 'CHILE',    spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'bo_chemist_uyuni', name: 'CHEMIST NAYRA', topic: 'INORGANIC CHEMIST • SALAR DE UYUNI LITHIUM', x: 13, y: 8, skinColor: '#ca8a5b', hatColor: '#0284c7', shirtColor: '#f8fafc', fact: "CHEMIST NAYRA: Salar de Uyuni is the world's largest salt flat! Beneath its halite (NaCl) crust lies brine rich in Lithium ions (Li+), the lightest metal on the periodic table and key to rechargeable batteries!" },
      { id: 'chef_country_bo', name: 'CHEF KAMILA (BOLIVIA)', topic: 'COUNTRY CHEF • SALTENAS BOLIVIANAS', x: 16, y: 8, skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#e0f2fe', fact: "CHEF KAMILA: Bolivia's signature morning pastry is the Saltena! We fill braided sweet-savory dough with diced beef or chicken, potatoes, peas, hard-boiled egg, olives, raisins, and spicy aji sauce set in chilled gelatin—which melts into steaming juicy broth inside the oven!" }
    ]
  },

  // S4. PARAGUAY -> Sage Wetlands
  PARAGUAY: {
    id: 'PARAGUAY',
    name: 'Sage Wetlands',
    subtitle: 'N: Quartz Sanctuary • W: Alabaster Flats • S: Glacial Pampas',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#14532d', groundB: '#166534', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#052e16', treeTop: '#22c55e', rock: '#57534e', rockLight: '#d6d3d1', rockDark: '#292524' },
    encounters: ['toedscool'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..MM..GGGG..PP..GGGG..MM..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..MM.......P..P.......MM..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....M..M....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..MM....MM..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "EPPPPPPPPPPPPPPPP..........T",
      "EPPPPPPPPPPPPPPPP..........T",
      "T......PPPPPPPPPPPPPP......T",
      "T..GGGGP....M..M....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..MM.......P..P.......MM..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..MM..GGGG..PP..GGGG..MM..T",
      "T............PP............T",
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT"
    ],
    exits: {
      north: { targetMap: 'PERU',      spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'BOLIVIA',   spawnX: 26, spawnY: 9 },
      south: { targetMap: 'ARGENTINA', spawnX: 13, spawnY: 1 }
    },
    npcs: [
      { id: 'py_engineer_itaipu', name: 'ENGINEER ARNALDO', topic: 'HYDROELECTRIC ENG. • PARANA TURBINES', x: 13, y: 8, skinColor: '#e59866', hatColor: '#1d4ed8', shirtColor: '#bae6fd', fact: "ENGINEER ARNALDO: Along the Parana River, giant Francis hydro-turbines convert the kinetic energy of falling water into clean alternating current (AC) electricity for the entire country!" },
      { id: 'chef_country_py', name: 'CHEF SOLEDAD (PARAGUAY)', topic: 'COUNTRY CHEF • SOPA PARAGUAYA & CHIPA', x: 16, y: 8, skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#dcfce7', fact: "CHEF SOLEDAD: Paraguay's national dish is Sopa Paraguaya—the only 'soup' in the world that is a solid cornbread! We bake fine yellow cornmeal, sauteed onions, milk, eggs, butter, and generous chunks of Paraguayan cheese into a rich, savory cake alongside cassava-starch Chipa!" }
    ]
  },

  // S5. CHILE -> Starlight Basin
  CHILE: {
    id: 'CHILE',
    name: 'Starlight Basin',
    subtitle: 'N: Alabaster Flats • E: Glacial Pampas',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#7c2d12', groundB: '#9a3412', path: '#fde68a', grass: '#b45309', grassTip: '#facc15', tree: '#431407', treeTop: '#f97316', rock: '#57534e', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['sandygast'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..~~..GGGG..PP..GGGG..~~..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..~~.......P..P.......~~..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....~..~....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..~~....~~..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "R...........PPPPPPPPPPPPPPPE",
      "R...........PPPPPPPPPPPPPPPE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....~..~....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..~~.......P..P.......~~..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..~~..GGGG......GGGG..~~..R",
      "R..........................R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'BOLIVIA',   spawnX: 13, spawnY: 18 },
      east:  { targetMap: 'ARGENTINA', spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'cl_astronomer_alma', name: 'ASTRONOMER VALENTINA', topic: 'RADIO ASTRONOMER • ATACAMA INTERFEROMETRY', x: 13, y: 8, skinColor: '#f5cba7', hatColor: '#1e3a8a', shirtColor: '#e0f2fe', fact: "ASTRONOMER VALENTINA: Because the high-altitude Atacama Desert has near-zero humidity and zero light pollution, our 66 ALMA radio telescopes combine signals via interferometry to image protoplanetary disks!" },
      { id: 'chef_country_cl', name: 'CHEF MATIAS (CHILE)', topic: 'COUNTRY CHEF • PASTEL DE CHOCLO & EMPANADAS', x: 16, y: 8, skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#fef3c7', fact: "CHEF MATIAS: Chile's signature comfort dish is Pastel de Choclo baked in a clay Paila bowl! A savory base of minced beef (Pino), onions, cumin, smoked paprika (Merquen), black olives, raisins, and hard-boiled egg is topped with sweet basil-infused ground corn puree and baked golden!" }
    ]
  },

  // S6. ARGENTINA -> Glacial Pampas
  ARGENTINA: {
    id: 'ARGENTINA',
    name: 'Glacial Pampas',
    subtitle: 'N: Sage Wetlands • W: Starlight Basin • E: Pearl Estuary',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#0284c7', groundB: '#15803d', path: '#fef08a', grass: '#16a34a', grassTip: '#86efac', tree: '#14532d', treeTop: '#4ade80', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['mudbray', 'dracozolt', 'arctozolt', 'dracovish', 'arctovish'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..FF..GGGG..PP..GGGG..FF..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..FF.......P..P.......FF..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....F..F....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......P..FF....FF..P......R",
      "R......PPPPPPPPPPPPPP......R",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "EPPPPPPPPPPPPPPPPPPPPPPPPPPE",
      "R......PPPPPPPPPPPPPP......R",
      "R..GGGGP....I..I....PGGGG..R",
      "R..GGGGP............PGGGG..R",
      "R......PPPPPPPPPPPPPP......R",
      "R..II.......P..P.......II..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..II..GGGG......GGGG..II..R",
      "R..........................R",
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR"
    ],
    exits: {
      north: { targetMap: 'PARAGUAY', spawnX: 13, spawnY: 18 },
      west:  { targetMap: 'CHILE',    spawnX: 26, spawnY: 9 },
      east:  { targetMap: 'URUGUAY',  spawnX: 1,  spawnY: 9 }
    },
    npcs: [
      { id: 'ar_paleontologist_patagonia', name: 'DR. CORIA (PATAGONIA)', topic: 'PALEONTOLOGIST • ARGENTINOSAURUS', x: 13, y: 8, skinColor: '#fed7aa', hatColor: '#0284c7', shirtColor: '#f8fafc', fact: "DR. CORIA: In the Cretaceous rock formations of Patagonia, we unearthed Argentinosaurus—one of the largest land animals to ever walk the Earth at over 70 metric tons!" },
      { id: 'chef_country_ar', name: 'CHEF FRANCIS (ARGENTINA)', topic: 'COUNTRY CHEF • ASADO CRIOLLO & CHIMICHURRI', x: 16, y: 8, skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe', fact: "CHEF FRANCIS: Argentina's culinary heart is the Asado Criollo! Grass-fed Pampas beef short ribs (Tira de Asado) and flank steak (Vacio) are slow-grilled over quebracho wood embers and served with Chimichurri—finely chopped flat-leaf parsley, garlic, oregano, chili flakes, olive oil, and red wine vinegar!" }
    ]
  },

  // S7. URUGUAY -> Pearl Estuary
  URUGUAY: {
    id: 'URUGUAY',
    name: 'Pearl Estuary',
    subtitle: 'W: Glacial Pampas • RIO DE LA PLATA ESTUARY',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#0369a1', groundB: '#0284c7', path: '#fde047', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#64748b', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['ducklett'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "W..FF..GGGG......GGGG..FF..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..FF.......P..P.......FF..W",
      "W......PPPPPP..PPPPPP......W",
      "W..GGGGP....F..F....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......P..FF....FF..P......W",
      "W......PPPPPPPPPPPPPP......W",
      "EPPPPPPPPPPPPPPPP..........W",
      "EPPPPPPPPPPPPPPPP..........W",
      "W......PPPPPPPPPPPPPP......W",
      "W..GGGGP....F..F....PGGGG..W",
      "W..GGGGP............PGGGG..W",
      "W......PPPPPPPPPPPPPP......W",
      "W..FF.......P..P.......FF..W",
      "W......GGGG.PPPP.GGGG......W",
      "W..FF..GGGG......GGGG..FF..W",
      "W..........................W",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW"
    ],
    exits: {
      west: { targetMap: 'ARGENTINA', spawnX: 26, spawnY: 9 }
    },
    npcs: [
      { id: 'uy_engineer_wind', name: 'ENGINEER LUCIA (MONTEVIDEO)', topic: 'RENEWABLE GRID ENG. • 98% CLEAN POWER', x: 13, y: 8, skinColor: '#fed7aa', hatColor: '#0284c7', shirtColor: '#fef08a', fact: "ENGINEER LUCIA: Uruguay generates over 98% of its national electricity from renewable hydropower, coastal wind turbines, and biomass!" },
      { id: 'chef_country_uy', name: 'CHEF MATEO (URUGUAY)', topic: 'COUNTRY CHEF • CHIVITO URUGUAYO & DULCE DE LECHE', x: 16, y: 8, skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#dbeafe', fact: "CHEF MATEO: Uruguay's national sandwich is the Chivito! Thinly sliced grilled beef tenderloin (Lomo) is stacked on a toasted bun with cured ham, bacon, melted mozzarella, a fried egg, tomatoes, lettuce, olives, and mayonnaise!" }
    ]
  },

  // ====================================================================
  // ANTARCTICA SEPARATE REGION (PARADISE BAY HUB + RESPAWNING ULTRA BEASTS)
  // ====================================================================

  PARADISE_BAY: {
    id: 'PARADISE_BAY',
    name: 'Paradise Bay',
    subtitle: 'N: Drake Passage • S: Vostok Dome • W: Weddell Pack • E: Ross Shelf • 2x2 PORTAL',
    region: 'ANTARCTICA',
    theme: { groundA: '#bae6fd', groundB: '#7dd3fc', path: '#f0f9ff', grass: '#0284c7', grassTip: '#e0f2fe', tree: '#0f172a', treeTop: '#38bdf8', rock: '#0369a1', rockLight: '#e0f2fe', rockDark: '#0c4a6e' },
    encounters: ['spheal', 'delibird'],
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
    subtitle: 'S: Paradise Bay • CIRCUMPOLAR CURRENT & ULTRA BEAST PHEROMOSA',
    region: 'ANTARCTICA',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#e0f2fe', grass: '#075985', grassTip: '#7dd3fc', tree: '#0f172a', treeTop: '#38bdf8', rock: '#bae6fd', rockLight: '#ffffff', rockDark: '#0284c7' },
    encounters: ['lapras','vanillite'],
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
    subtitle: 'E: Paradise Bay • ABYSSAL BOTTOM WATER & ULTRA BEAST BUZZWOLE',
    region: 'ANTARCTICA',
    theme: { groundA: '#7dd3fc', groundB: '#38bdf8', path: '#f8fafc', grass: '#0369a1', grassTip: '#bae6fd', tree: '#0f172a', treeTop: '#7dd3fc', rock: '#0284c7', rockLight: '#e0f2fe', rockDark: '#0c4a6e' },
    encounters: ['snorunt', 'swinub', 'snom'],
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
    subtitle: 'W: Paradise Bay • TABULAR GLACIER & ULTRA BEASTS XURKITREE & KARTANA',
    region: 'ANTARCTICA',
    theme: { groundA: '#e0f2fe', groundB: '#bae6fd', path: '#ffffff', grass: '#0284c7', grassTip: '#7dd3fc', tree: '#0f172a', treeTop: '#38bdf8', rock: '#0369a1', rockLight: '#f0f9ff', rockDark: '#0c4a6e' },
    encounters: ['sneasel', 'snover', 'jynx', 'eiscue'],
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
    subtitle: 'N: Paradise Bay • ICE CORE ARCHIVE & ULTRA BEAST GUZZLORD',
    region: 'ANTARCTICA',
    theme: { groundA: '#0f172a', groundB: '#1e293b', path: '#7dd3fc', grass: '#0369a1', grassTip: '#38bdf8', tree: '#020617', treeTop: '#a855f7', rock: '#334155', rockLight: '#bae6fd', rockDark: '#0f172a' },
    encounters: ['bergmite', 'cryogonal', 'amaura'],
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
};

/********************************************************************
 * COUNTRY CHEF NPCs (24 COUNTRIES ACROSS EAST ASIA, WEST EUROPE & NORTH AMERICA)
 ********************************************************************/
const COUNTRY_CHEF_NPCS = {
  // --- EAST ASIA (8 COUNTRIES / TERRITORIES) ---
  HONG_KONG: {
    id: 'chef_country_hk', name: 'CHEF MAK (HONG KONG)', topic: 'COUNTRY CHEF • WONTON NOODLES & HAR GOW', x: 16, y: 8,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#f8fafc',
    fact: "CHEF MAK: Hong Kong's signature dishes are Cantonese Har Gow and Wonton Noodles! Har Gow wraps fresh shrimp, bamboo shoots, and pork fat in a translucent wheat-and-tapioca starch skin, while Wonton broth is simmered from roasted flounder, pork bones, yellow chives, and egg noodles!"
  },
  MACAU: {
    id: 'chef_country_mo', name: 'CHEF AFONSO (MACAU)', topic: 'COUNTRY CHEF • MINCHI & PASTEIS DE NATA', x: 13, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#fef3c7',
    fact: "CHEF AFONSO: Macau's iconic Macanese dish is Minchi alongside Pasteis de Nata! Minchi sautes minced beef or pork with cubed fried potatoes, onions, garlic, soy sauce, Worcestershire sauce, and molasses, topped with a sunny-side-up egg over white rice!"
  },
  CHINA: {
    id: 'chef_country_cn', name: 'CHEF DONGPO (CHINA)', topic: 'COUNTRY CHEF • PEKING ROAST DUCK', x: 16, y: 12,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#fee2e2',
    fact: "CHEF DONGPO: China's imperial signature dish is Peking Roast Duck! A whole duck is glazed with maltose syrup, five-spice, and vinegar, air-dried, and roasted over fruitwood until crispy, then wrapped in thin wheat pancakes with scallions, cucumber, and sweet bean sauce (Tianmianjiang)!"
  },
  TAIWAN: {
    id: 'chef_country_tw', name: 'CHEF LIN (TAIWAN)', topic: 'COUNTRY CHEF • TAIWANESE BEEF NOODLE SOUP', x: 13, y: 11,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e0f2fe',
    fact: "CHEF LIN: Taiwan's national comfort dish is Red-Braised Beef Noodle Soup (Niu Rou Mian)! We slow-simmer beef shank with spicy broad-bean paste (Doubanjiang), soy sauce, star anise, ginger, garlic, and tomatoes, served over chewy wheat noodles with bok choy and pickled mustard greens!"
  },
  JAPAN: {
    id: 'chef_country_jp', name: 'CHEF JIRO (JAPAN)', topic: 'COUNTRY CHEF • TAKOYAKI & KATSUO NO TATAKI', x: 13, y: 11,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#f1f5f9',
    fact: "CHEF JIRO: In Japan we celebrate Osaka Takoyaki and Kochi Katsuo no Tataki! Takoyaki grills dashi-seasoned wheat batter around diced octopus (tako), pickled red ginger (beni shoga), tenkasu tempura scraps, and green onions; Katsuo no Tataki sears skipjack tuna over straw fire with garlic, ginger, and ponzu!"
  },
  SOUTH_KOREA: {
    id: 'chef_country_kr', name: 'CHEF MIN-JUN (SOUTH KOREA)', topic: 'COUNTRY CHEF • BIBIMBAP & KIMCHI', x: 13, y: 11,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#ffe4e6',
    fact: "CHEF MIN-JUN: South Korea's classic dish is Dolsot Bibimbap with Napa Kimchi! Steamed white rice is topped with sauteed fernbrake, spinach, bean sprouts, julienned carrots, shiitake mushrooms, marinated bulgogi beef, a raw egg yolk, toasted sesame oil, and fermented red chili paste (Gochujang)!"
  },
  MONGOLIA: {
    id: 'chef_country_mn', name: 'CHEF TEMUULEN (MONGOLIA)', topic: 'COUNTRY CHEF • KHUUSHUUR & BUUZ', x: 13, y: 11,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a',
    fact: "CHEF TEMUULEN: Across the Mongolian steppe, our most famous dishes are Buuz and Khuushuur! We knead wheat flour and water into dough pockets filled with minced mutton or beef, wild steppe onion, garlic, salt, and black pepper, then steam or pan-fry them until golden!"
  },
  NORTH_KOREA: {
    id: 'chef_country_kp', name: 'UNIFORM CHEF #07 (NORTH KOREA)', topic: 'COUNTRY CHEF • PYONGYANG NAENGMYEON', x: 13, y: 11,
    skinColor: '#fde68a', hatColor: '#111827', shirtColor: '#dc2626',
    fact: "UNIFORM CHEF #07: Even the kitchen brigade wears the uniform! Our most famous dish is Pyongyang Raengmyon (Cold Buckwheat Noodles), made from buckwheat and sweet potato starch noodles in an icy beef-and-pheasant broth with dongchimi radish water, sliced Korean pear, cucumber, and half a boiled egg!"
  },

  // --- WEST EUROPE (8 COUNTRIES) ---
  UK: {
    id: 'chef_country_uk', name: 'CHEF GORDON (UK)', topic: 'COUNTRY CHEF • FISH AND CHIPS', x: 17, y: 5,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#e2e8f0',
    fact: "CHEF GORDON: Britain's iconic dish is Fish and Chips! Fresh Atlantic cod or haddock fillets are dipped in a cold batter of wheat flour, baking powder, and sparkling beer or water, deep-fried until crisp alongside thick-cut Maris Piper potato chips, crushed marrowfat mushy peas, and malt vinegar!"
  },
  IRELAND: {
    id: 'chef_country_ie', name: 'CHEF SIOBHAN (IRELAND)', topic: 'COUNTRY CHEF • TRADITIONAL IRISH STEW', x: 16, y: 8,
    skinColor: '#fde68a', hatColor: '#ffffff', shirtColor: '#dcfce7',
    fact: "CHEF SIOBHAN: Ireland's national dish is Traditional Irish Lamb Stew (Stobhach Gaelach)! We slow-braise pasture-raised lamb shoulder with floury potatoes, carrots, onions, leeks, pearl barley, fresh thyme, and parsley in rich stock until the potatoes naturally thicken the gravy!"
  },
  FRANCE: {
    id: 'chef_country_fr', name: 'CHEF ESCOFFIER (FRANCE)', topic: 'COUNTRY CHEF • BOEUF BOURGUIGNON', x: 13, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#f8fafc',
    fact: "CHEF ESCOFFIER: France's celebrated classic is Boeuf Bourguignon! Charolais beef is slowly braised in red Burgundy wine and beef stock with smoked lardons (bacon), pearl onions, button mushrooms, carrots, garlic, and a bouquet garni of thyme and bay leaf!"
  },
  GERMANY: {
    id: 'chef_country_de', name: 'CHEF HANS (GERMANY)', topic: 'COUNTRY CHEF • SAUERBRATEN & SPATZLE', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef9c3',
    fact: "CHEF HANS: Germany's signature roast is Rheinischer Sauerbraten with Spatzle! Beef is marinated for days in wine vinegar, water, juniper berries, cloves, bay leaves, and onions, then braised and served with egg-and-flour Spatzle noodles and braised red cabbage (Rotkohl)!"
  },
  SPAIN: {
    id: 'chef_country_es', name: 'CHEF FERRAN (SPAIN)', topic: 'COUNTRY CHEF • PAELLA DE ARROZ NEGRO & GAZPACHO', x: 13, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#fef08a',
    fact: "CHEF FERRAN: In Spain we love Paella de Arroz Negro, Salmorejo, and Andalusian Gazpacho! Arroz Negro simmers short-grain Bomba rice in seafood stock with cuttlefish, squid ink, prawns, garlic, olive oil, and paprika; Gazpacho and Salmorejo blend ripe tomatoes, extra-virgin olive oil, garlic, bread, and sherry vinegar!"
  },
  PORTUGAL: {
    id: 'chef_country_pt', name: 'CHEF AVILLEZ (PORTUGAL)', topic: 'COUNTRY CHEF • BACALHAU A BRAS & FRANCESINHA', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#dbeafe',
    fact: "CHEF AVILLEZ: Welcome to Portugal! Our most famous dish is Bacalhau a Bras (and Porto's Francesinha)! We shred desalted Atlantic cod (bacalhau) and bind it over low heat with thinly sliced matchstick potatoes, caramelized onions, garlic, extra-virgin olive oil, lightly scrambled eggs, black olives, and fresh parsley!"
  },
  NETHERLANDS: {
    id: 'chef_country_nl', name: 'CHEF PIETER (NETHERLANDS)', topic: 'COUNTRY CHEF • STAMPPOT & STROOPWAFELS', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#ffedd5',
    fact: "CHEF PIETER: The Netherlands' heartiest dish is Boerenkool Stamppot! Floury potatoes are boiled and mashed together with finely chopped curly kale, butter, and milk, served steaming hot with a smoked Rookworst sausage and a pool of savory gravy!"
  },
  BELGIUM: {
    id: 'chef_country_be', name: 'CHEF BENOIT (BELGIUM)', topic: 'COUNTRY CHEF • MOULES-FRITES & CARBONADE', x: 16, y: 8,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef3c7',
    fact: "CHEF BENOIT: Belgium's national dish is Moules-Frites! Fresh North Sea black mussels are steamed in white wine with shallots, celery, garlic, parsley, and butter, served alongside twice-fried Bintje potatoes cooked first at low heat and crisped at high heat!"
  },

  // --- NORTH AMERICA & CARIBBEAN (8 COUNTRIES) ---
  CANADA: {
    id: 'chef_country_ca', name: 'CHEF MARTIN (CANADA)', topic: 'COUNTRY CHEF • QUEBEC POUTINE', x: 17, y: 5,
    skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fee2e2',
    fact: "CHEF MARTIN: Canada's iconic dish is Quebecois Poutine! Crispy hand-cut Russet potato fries are topped with fresh, squeaky cheddar cheese curds and smothered in hot brown beef-and-chicken gravy thickened with a toasted wheat flour roux!"
  },
  USA: {
    id: 'chef_country_us', name: 'CHEF TERESSA (USA)', topic: 'COUNTRY CHEF • BUFFALO WINGS', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#e0f2fe',
    fact: "CHEF TERESSA: America's favorite game-day dish is crispy Buffalo Wings! Unbreaded chicken wings (flats and drumettes) are deep-fried until the skin renders crisp, then tossed in a glossy emulsion of aged cayenne pepper hot sauce, melted butter, white vinegar, Worcestershire sauce, and garlic powder, served with celery sticks and blue cheese dressing!"
  },
  MEXICO: {
    id: 'chef_country_mx', name: 'CHEF ENRIQUE (MEXICO)', topic: 'COUNTRY CHEF • MOLE POBLANO & TACOS', x: 16, y: 8,
    skinColor: '#e59866', hatColor: '#ffffff', shirtColor: '#dcfce7',
    fact: "CHEF ENRIQUE: Mexico's culinary masterpiece is Mole Poblano with corn tortillas! Over 20 ingredients—including mulato, pasilla, and ancho chilies, toasted sesame seeds, pumpkin seeds, almonds, plantains, cinnamon, tomatoes, and dark cacao chocolate—are ground into a rich sauce over turkey or chicken!"
  },
  CUBA: {
    id: 'chef_country_cu', name: 'CHEF PALADAR (CUBA)', topic: 'COUNTRY CHEF • ROPA VIEJA & MOROS', x: 16, y: 8,
    skinColor: '#f5cba7', hatColor: '#ffffff', shirtColor: '#fef9c3',
    fact: "CHEF PALADAR: Cuba's national dish is Ropa Vieja! Flank steak is simmered until shreddable in a Criollo sofrito sauce of bell peppers, onions, garlic, plum tomatoes, cumin, oregano, bay leaves, and dry white wine, served with black beans, white rice, and fried sweet plantains (Maduros)!"
  },
  HAITI: {
    id: 'chef_country_ht', name: 'CHEF NADEGE (HAITI)', topic: 'COUNTRY CHEF • GRIOT, PIKLIZ & DIRI DJONDJON', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#ffe4e6',
    fact: "CHEF NADEGE: Haiti's beloved feast is Griot with Pikliz and Diri ak Djondjon! Pork shoulder is marinated in sour Seville orange juice, Epis (blended scallions, garlic, peppers, and herbs), boiled, and fried crisp, served with fiery pickled cabbage-carrot-habanero Pikliz and black mushroom rice!"
  },
  JAMAICA: {
    id: 'chef_country_jm', name: 'CHEF RASTA LEVI (JAMAICA)', topic: 'COUNTRY CHEF • ACKEE & SALTFISH & JERK', x: 16, y: 8,
    skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#fef08a',
    fact: "CHEF RASTA LEVI: Jamaica's national dish is Ackee and Saltfish alongside Jerk Chicken! Sun-ripened Ackee fruit pods are sauteed with flaked salted cod, Scotch bonnet peppers, onions, tomatoes, sweet bell peppers, and thyme; while Jerk seasoning combines allspice (pimento) and Scotch bonnets!"
  },
  BAHAMAS: {
    id: 'chef_country_bs', name: 'CHEF SHERELLE (BAHAMAS)', topic: 'COUNTRY CHEF • CONCH SALAD & BAHAMA MAMA', x: 16, y: 8,
    skinColor: '#784212', hatColor: '#ffffff', shirtColor: '#fce7f3',
    fact: "CHEF SHERELLE: Right here in Nassau, our signature dish is Tropical Conch Salad paired with a Bahama Mama! We dice fresh raw Queen Conch and marinate it in freshly squeezed lime and sour orange juice with diced green bell peppers, ripe tomatoes, onions, cucumber, and goat pepper!"
  },
  DOMINICAN_REPUBLIC: {
    id: 'chef_country_do', name: 'CHEF ESPERANZA (DOMINICAN REP.)', topic: 'COUNTRY CHEF • LA BANDERA & SANCOCHO', x: 16, y: 8,
    skinColor: '#ca8a5b', hatColor: '#ffffff', shirtColor: '#e0f2fe',
    fact: "CHEF ESPERANZA: The Dominican Republic's daily pride is La Bandera Dominicana and Sancocho! La Bandera combines white rice, red kidney beans stewed with pumpkin (auyama), oregano, and cilantro, and braised chicken or beef, served with crispy twice-fried green plantains (Tostones)!"
  }
};

(function registerCountryChefs() {
  if (typeof WORLD_MAPS === 'undefined') return;
  Object.keys(COUNTRY_CHEF_NPCS).forEach(mapKey => {
    const mapObj = WORLD_MAPS[mapKey];
    if (!mapObj) return;
    if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];
    const chef = COUNTRY_CHEF_NPCS[mapKey];
    if (!mapObj.npcs.some(n => n.id === chef.id)) {
      mapObj.npcs.push(chef);
    }
  });
})();

/********************************************************************
 * OVERWORLD DISTRIBUTION FOR ALL REMAINING LEGENDARIES, MYTHICALS,
 * ULTRA BEASTS & PARADOX POKEMON (GEN 4 - GEN 9)
 ********************************************************************/
const REMAINING_OVERWORLD_LEGENDARIES_BY_MAP = {
  // --- CHROMA ARCHIPELAGO ---
  TUNDRA: [
    { monsterId: 'uxie',         name: 'KNOWLEDGE UXIE',        x: 10, y: 8,  fact: "(Uxie embodies knowledge and memory formation in the brain's cortex!)" },
    { monsterId: 'arceus',       name: 'ALPHA ARCEUS',          x: 13, y: 11, fact: "(Arceus shaped the cosmos with 1,000 arms at the dawn of spacetime!)" }
  ],
  TAIGA: [
    { monsterId: 'tornadus',     name: 'CYCLONE TORNADUS',      x: 10, y: 8,  fact: "(Tornadus whips up 200 mph jet-stream gales across the upper troposphere!)" },
    { monsterId: 'enamorus',     name: 'HERALD ENAMORUS',       x: 17, y: 8,  fact: "(Enamorus brings the spring thaw across the northern taiga!)" }
  ],
  CLIFF: [
    { monsterId: 'kyurem',       name: 'BOUNDARY KYUREM',       x: 10, y: 11, fact: "(Kyurem generates ultracold cryo-energy near Absolute Zero!)" }
  ],
  LAKE: [
    { monsterId: 'azelf',        name: 'WILLPOWER AZELF',       x: 10, y: 8,  fact: "(Azelf sleeps at the bottom of Indigo Lake to maintain the world's willpower!)" },
    { monsterId: 'jirachi',      name: 'WISH JIRACHI',          x: 17, y: 8,  fact: "(Jirachi awakens for seven days every thousand years when a comet passes!)" }
  ],
  ZONE: [
    { monsterId: 'genesect',     name: 'PALEO GENESECT',        x: 10, y: 8,  fact: "(Genesect is a 300-million-year-old Paleozoic insect upgraded with a cybernetic cannon!)" },
    { monsterId: 'miraidon',     name: 'IRON SERPENT MIRAIDON', x: 17, y: 8,  fact: "(Miraidon propels itself with quark-drive plasma thrusters from the future!)" }
  ],
  CAVE: [
    { monsterId: 'giratina',     name: 'RENEGADE GIRATINA',     x: 13, y: 14, fact: "(Giratina gazes from the Distortion World where antimatter and gravity invert!)" },
    { monsterId: 'lunala',       name: 'MOONE LUNALA',          x: 15, y: 8,  fact: "(Lunala absorbs ambient photons like a nocturnal solar sail!)" }
  ],
  PINES: [
    { monsterId: 'thundurus',    name: 'BOLT THUNDURUS',        x: 13, y: 5,  fact: "(Thundurus discharges megavolt lightning bolts from cumulonimbus storm clouds!)" }
  ],
  MOUNTAIN: [
    { monsterId: 'regigigas',    name: 'COLOSSAL REGIGIGAS',    x: 9,  y: 9,  fact: "(Regigigas towed the continents into place using immense tectonic force!)" },
    { monsterId: 'terrakion',    name: 'CAVERN TERRAKION',      x: 18, y: 9,  fact: "(Terrakion's charge can shatter the thickest reinforced castle ramparts!)" }
  ],
  DESERT: [
    { monsterId: 'landorus',     name: 'ABUNDANCE LANDORUS',    x: 13, y: 11, fact: "(Landorus enriches arid desert soil with nitrogen and phosphorus nutrients!)" }
  ],
  TOWN: [
    { monsterId: 'cobalion',     name: 'IRON WILL COBALION',    x: 13, y: 8,  fact: "(Cobalion has a body and heart of tempered cobalt-steel alloy!)" },
    { monsterId: 'magearna',     name: 'CLOCKWORK MAGEARNA',    x: 13, y: 11, fact: "(Magearna's Soul-Heart is an artificial mechanical life-core built 500 years ago!)" }
  ],
  SHRUBLAND: [
    { monsterId: 'cresselia',    name: 'LUNAR CRESSELIA',       x: 13, y: 4,  fact: "(Cresselia's veil releases glowing particles that dispel nightmares!)" },
    { monsterId: 'mesprit',      name: 'EMOTION MESPRIT',       x: 13, y: 8,  fact: "(Mesprit taught humankind the nobility of sorrow, pain, and joy!)" }
  ],
  FOREST: [
    { monsterId: 'virizion',     name: 'MEADOW VIRIZION',       x: 13, y: 4,  fact: "(Virizion darts through dense canopy forests faster than the eye can follow!)" },
    { monsterId: 'zarude',       name: 'JUNGLE ZARUDE',         x: 9,  y: 9,  fact: "(Zarude swings from liana vines and heals wounded trees with its bark!)" }
  ],
  SAVANNA: [
    { monsterId: 'solgaleo',     name: 'SUNNE SOLGALEO',        x: 13, y: 4,  fact: "(Solgaleo's body shines like a miniature main-sequence star undergoing nuclear fusion!)" }
  ],
  GEYSER: [
    { monsterId: 'volcanion',    name: 'STEAM VOLCANION',       x: 13, y: 8,  fact: "(Volcanion flash-vaporizes water into superheated high-pressure steam jets!)" }
  ],
  JUNGLE: [
    { monsterId: 'xerneas',      name: 'LIFE XERNEAS',          x: 13, y: 11, fact: "(When Xerneas's horns shine in seven colors, it shares eternal life energy!)" }
  ],
  SWAMP: [
    { monsterId: 'wo_chien',     name: 'RUIN WO-CHIEN',         x: 13, y: 8,  fact: "(Wo-Chien's ancient wooden tablets drain surrounding vegetation to sprout dark moss!)" }
  ],
  COAST: [
    { monsterId: 'keldeo',       name: 'COLT KELDEO',           x: 13, y: 9,  fact: "(Keldeo jets water from its hooves to gallop across ocean waves via hydro-propulsion!)" },
    { monsterId: 'phione',       name: 'SEA DRIFT PHIONE',      x: 16, y: 14, fact: "(Phione inflates the flotation sac on its head to drift along warm ocean currents!)" }
  ],
  REEF: [
    { monsterId: 'tapu_fini',    name: 'GUARDIAN TAPU FINI',    x: 13, y: 9,  fact: "(Tapu Fini cloaks Bronze Reef in purifying sea mist and ocean currents!)" }
  ],
  VOLCANO: [
    { monsterId: 'reshiram',     name: 'VAST WHITE RESHIRAM',   x: 13, y: 10, fact: "(Reshiram's turbo-jet tail flares with thermal energy that shifts global weather!)" },
    { monsterId: 'chi_yu',       name: 'RUIN CHI-YU',           x: 11, y: 11, fact: "(Chi-Yu swims through pools of 3,000°F molten basaltic lava!)" }
  ],
  OCEAN: [
    { monsterId: 'walking_wake', name: 'PARADOX WALKING WAKE',  x: 13, y: 11, fact: "(Walking Wake bipedal hydro-strider from a prehistoric aquatic era!)" }
  ],
  WOODS: [
    { monsterId: 'pecharunt',    name: 'SUBJUGATION PECHARUNT', x: 13, y: 11, fact: "(Pecharunt's toxic purple shell conceals a mythical binding power!)" }
  ],
  ABYSS: [
    { monsterId: 'darkrai',      name: 'PITCH-BLACK DARKRAI',   x: 16, y: 7,  fact: "(Darkrai casts protective shadows on moonless nights above the abyss!)" }
  ],
  DISTRICT: [
    { monsterId: 'yveltal',      name: 'DESTRUCTION YVELTAL',   x: 13, y: 8,  fact: "(Yveltal spreads its crimson wings in the dark urban night!)" },
    { monsterId: 'marshadow',    name: 'GLOOMDWEL MARSHADOW',   x: 13, y: 11, fact: "(Marshadow slips into shadows to copy the martial arts of any challenger!)" }
  ],
  BADLANDS: [
    { monsterId: 'necrozma',     name: 'PRISM NECROZMA',        x: 13, y: 11, fact: "(Necrozma refracts laser light through its crystalline prism armor!)" },
    { monsterId: 'cosmog',       name: 'NEBULA COSMOG',         x: 11, y: 8,  fact: "(Cosmog's gaseous body collects interstellar dust to grow like a protostar!)" }
  ],

  // --- EAST ASIA REGION ---
  HONG_KONG: [
    { monsterId: 'zeraora',      name: 'THUNDERCLAP ZERAORA',   x: 13, y: 6,  fact: "(Zeraora rides electromagnetic fields at the speed of lightning!)" }
  ],
  MACAU: [
    { monsterId: 'victini',      name: 'VICTORY VICTINI',       x: 13, y: 8,  fact: "(Victini generates infinite energy and brings victory to any trainer it befriends!)" }
  ],
  CHINA: [
    { monsterId: 'kubfu',        name: 'WUSHU KUBFU',           x: 10, y: 8,  fact: "(Kubfu trains rigorously in martial arts high in the misty mountain temples!)" },
    { monsterId: 'urshifu',      name: 'WUSHU URSHIFU',         x: 16, y: 8,  fact: "(Urshifu masters both the single-strike and rapid-strike kung fu styles!)" },
    { monsterId: 'ting_lu',      name: 'RUIN TING-LU',          x: 13, y: 14, fact: "(Ting-Lu's ancient bronze vessel can cleave 150-foot fissures into the earth!)" }
  ],
  TAIWAN: [
    { monsterId: 'ogerpon',      name: 'MASK OGERPON',          x: 10, y: 8,  fact: "(Ogerpon dances among the mountain blossoms wearing its sparkling Teal Mask!)" }
  ],
  JAPAN: [
    { monsterId: 'okidogi',      name: 'RETAINER OKIDOGI',      x: 10, y: 11, fact: "(Okidogi gained immense muscular strength from its toxic chain!)" },
    { monsterId: 'munkidori',    name: 'RETAINER MUNKIDORI',    x: 13, y: 8,  fact: "(Munkidori's psychic foresight lets it predict every move from a safe distance!)" },
    { monsterId: 'fezandipiti',  name: 'RETAINER FEZANDIPITI',  x: 16, y: 11, fact: "(Fezandipiti flaps its glossy wings to scatter enchanting pheromones!)" }
  ],
  SOUTH_KOREA: [
    { monsterId: 'meloetta',     name: 'MELODY MELOETTA',       x: 10, y: 8,  fact: "(Meloetta's soprano aria controls the emotions of everyone who hears its song!)" },
    { monsterId: 'regieleki',    name: 'ELECTRON REGIELEKI',    x: 16, y: 8,  fact: "(Regieleki is a living cluster of pure electrical energy bound by insulating rings!)" }
  ],
  MONGOLIA: [
    { monsterId: 'zekrom',       name: 'DEEP BLACK ZEKROM',     x: 16, y: 8,  fact: "(Zekrom's tail functions as a giant electromagnetic turbine generator!)" }
  ],
  NORTH_KOREA: [
    { monsterId: 'stakataka',    name: 'UB ASSEMBLY STAKATAKA', x: 13, y: 11, fact: "(Stakataka is an Ultra Beast formed from 150 stone-like lifeforms stacked into a fortress!)" }
  ],

  // --- WEST EUROPE REGION ---
  UK: [
    { monsterId: 'zacian',       name: 'CROWNED ZACIAN',        x: 11, y: 11, fact: "(Zacian's gleaming fairy blade can cleave through any dragon's armor in a single flash!)" },
    { monsterId: 'zamazenta',    name: 'CROWNED ZAMAZENTA',     x: 16, y: 11, fact: "(Zamazenta's golden aegis shield deflects even the most powerful attacks!)" },
    { monsterId: 'eternatus',    name: 'DYNAMAX ETERNATUS',     x: 13, y: 6,  fact: "(Eternatus fell to Galar inside a meteor 20,000 years ago, radiating Dynamax energy!)" }
  ],
  IRELAND: [
    { monsterId: 'calyrex',      name: 'HIGH KING CALYREX',     x: 10, y: 8,  fact: "(Calyrex ruled the ancient emerald isles and can make entire forests bloom overnight!)" },
    { monsterId: 'spectrier',    name: 'SWIFT SPECTRIER',       x: 16, y: 11, fact: "(Spectrier gallops through the midnight mist, probing surroundings with its sixth sense!)" }
  ],
  FRANCE: [
    { monsterId: 'diancie',      name: 'JEWEL DIANCIE',         x: 13, y: 11, fact: "(Diancie compresses airborne carbon atoms between its hands to create pure diamonds!)" },
    { monsterId: 'zygarde',      name: 'ORDER ZYGARDE',         x: 16, y: 8,  fact: "(Zygarde monitors the balance of the regional ecosystem from deep within caves!)" }
  ],
  GERMANY: [
    { monsterId: 'iron_valiant', name: 'PARADOX IRON VALIANT',  x: 10, y: 8,  fact: "(Iron Valiant is a futuristic cybernetic knight combining Gardevoir and Gallade!)" },
    { monsterId: 'iron_crown',   name: 'PARADOX IRON CROWN',    x: 16, y: 11, fact: "(Iron Crown launches glowing tachyon blades from its metallic horns!)" }
  ],
  SPAIN: [
    { monsterId: 'koraidon',     name: 'WINGED KING KORAIDON',  x: 13, y: 11, fact: "(Koraidon's ancient pulse powers its feathered crest with prehistoric strength!)" },
    { monsterId: 'terapagos',    name: 'TERA TERAPAGOS',        x: 16, y: 8,  fact: "(Terapagos crystallizes Terastal energy into a prism shell of all 18 elemental types!)" }
  ],
  PORTUGAL: [
    { monsterId: 'roaring_moon', name: 'PARADOX ROARING MOON',  x: 13, y: 11, fact: "(Roaring Moon soars on crescent wings reminiscent of a primordial mega-dragon!)" }
  ],
  NETHERLANDS: [
    { monsterId: 'iron_leaves',  name: 'PARADOX IRON LEAVES',   x: 10, y: 8,  fact: "(Iron Leaves wields photonic psi-blades atop its polished metallic frame!)" }
  ],
  BELGIUM: [
    { monsterId: 'meltan',       name: 'HEX NUT MELTAN',        x: 10, y: 8,  fact: "(Meltan's liquid gallium-steel body dissolves and absorbs raw metal ore!)" },
    { monsterId: 'melmetal',     name: 'TITAN MELMETAL',        x: 16, y: 11, fact: "(Melmetal was worshipped 3,000 years ago for its ability to forge iron from nothing!)" }
  ],

  // --- NORTH AMERICA & CARIBBEAN ---
  CANADA: [
    { monsterId: 'glastrier',    name: 'FIERCE GLASTRIER',      x: 13, y: 6,  fact: "(Glastrier's hooves freeze the ground solid with belligerent sub-zero power!)" },
    { monsterId: 'chien_pao',    name: 'RUIN CHIEN-PAO',        x: 18, y: 8,  fact: "(Chien-Pao's broken sword fangs whip up avalanches of powdery snow!)" }
  ],
  USA: [
    { monsterId: 'iron_hands',   name: 'PARADOX IRON HANDS',    x: 10, y: 8,  fact: "(Iron Hands can hurl a giant truck with a single plasma-charged palm thrust!)" },
    { monsterId: 'iron_thorns',  name: 'PARADOX IRON THORNS',   x: 10, y: 12, fact: "(Iron Thorns is a futuristic mecha-titan armed with high-voltage dorsal spines!)" }
  ],
  MEXICO: [
    { monsterId: 'gouging_fire', name: 'PARADOX GOUGING FIRE',  x: 16, y: 12, fact: "(Gouging Fire's crowned horns erupt with primordial volcanic magma!)" }
  ],
  BAHAMAS: [
    { monsterId: 'scream_tail',  name: 'PARADOX SCREAM TAIL',   x: 10, y: 8,  fact: "(Scream Tail is an ancient ancestor of Jigglypuff from a billion years ago!)" }
  ],
  CUBA: [
    { monsterId: 'slither_wing', name: 'PARADOX SLITHER WING',  x: 10, y: 8,  fact: "(Slither Wing is a primordial bipedal Volcarona covered in warm fiery scales!)" }
  ],
  JAMAICA: [
    { monsterId: 'blacephalon',  name: 'UB BURST BLACEPHALON',  x: 10, y: 8,  fact: "(Blacephalon dazzles foes with neon fireworks before detonating its own sparkling head!)" }
  ],
  HAITI: [
    { monsterId: 'flutter_mane', name: 'PARADOX FLUTTER MANE',  x: 10, y: 8,  fact: "(Flutter Mane's ghostly pterosaur ribbons drift through ancient mountain fortresses!)" }
  ],
  DOMINICAN_REPUBLIC: [
    { monsterId: 'regidrago',    name: 'DRAGON ORB REGIDRAGO',  x: 10, y: 8,  fact: "(Regidrago's arms are forged from crystallized ancient dragon-energy!)" }
  ],

  // --- SOUTHERN AFRICA ---
  SOUTH_AFRICA: [
    { monsterId: 'great_tusk',   name: 'PARADOX GREAT TUSK',    x: 20, y: 8,  fact: "(Great Tusk is a prehistoric mammoth-donphan with colossal armored tusks!)" }
  ],
  LESOTHO: [
    { monsterId: 'raging_bolt',  name: 'PARADOX RAGING BOLT',   x: 10, y: 8,  fact: "(Raging Bolt stretches its towering neck into the thunderclouds of the sky kingdom!)" }
  ],
  ESWATINI: [
    { monsterId: 'brute_bonnet', name: 'PARADOX BRUTE BONNET',  x: 10, y: 8,  fact: "(Brute Bonnet combines dinosaurian ferocity with ancient spore caps!)" }
  ],
  NAMIBIA: [
    { monsterId: 'hoopa',        name: 'DJINN HOOPA',           x: 10, y: 8,  fact: "(Hoopa's golden rings warp spacetime to teleport objects across desert dunes!)" },
    { monsterId: 'sandy_shocks', name: 'PARADOX SANDY SHOCKS',  x: 16, y: 12, fact: "(Sandy Shocks walks on magnetic iron-filings legs across the ancient red dunes!)" }
  ],
  ZIMBABWE: [
    { monsterId: 'iron_boulder', name: 'PARADOX IRON BOULDER',  x: 10, y: 8,  fact: "(Iron Boulder charges with solar-charged chrome horns through granite ruins!)" }
  ],

  // --- OCEANIA ---
  NEW_ZEALAND: [
    { monsterId: 'iron_treads',  name: 'PARADOX IRON TREADS',   x: 13, y: 11, fact: "(Iron Treads curls into a motorized cyber-wheel that carves trails across fjords!)" }
  ],
  SAMOA: [
    { monsterId: 'tapu_koko',    name: 'GUARDIAN TAPU KOKO',    x: 13, y: 8,  fact: "(Tapu Koko stores lightning inside its twin wooden shell shields!)" }
  ],
  FIJI: [
    { monsterId: 'tapu_lele',    name: 'GUARDIAN TAPU LELE',    x: 13, y: 11, fact: "(Tapu Lele scatters glowing scales that revitalize tired travelers across the islands!)" }
  ],
  VANUATU: [
    { monsterId: 'tapu_bulu',    name: 'GUARDIAN TAPU BULU',    x: 13, y: 11, fact: "(Tapu Bulu rings its tail bell and commands lush island vegetation to grow!)" },
    { monsterId: 'iron_moth',    name: 'PARADOX IRON MOTH',     x: 10, y: 8,  fact: "(Iron Moth hovers above volcanic calderas using solar-panel wings!)" }
  ],
  SOLOMON_ISLANDS: [
    { monsterId: 'poipole',      name: 'UB ADHESIVE POIPOLE',   x: 13, y: 11, fact: "(Poipole cackles cheerfully while spraying glowing adhesive venom from its head!)" },
    { monsterId: 'naganadel',    name: 'UB STINGER NAGANADEL',  x: 10, y: 11, fact: "(Naganadel stores hundreds of liters of luminous venom inside its dragon abdomen!)" }
  ],

  // --- SOUTH AMERICA & ANTARCTICA ---
  ECUADOR: [
    { monsterId: 'iron_jugulis', name: 'PARADOX IRON JUGULIS',  x: 20, y: 8,  fact: "(Iron Jugulis is a futuristic three-headed cyber-dragon that rules the skies!)" }
  ],
  VOSTOK_DOME: [
    { monsterId: 'iron_bundle',  name: 'PARADOX IRON BUNDLE',   x: 10, y: 8,  fact: "(Iron Bundle skis across subglacial ice domes on cryogenic hydro-jets!)" }
  ]
};

const PARADOX_MONSTER_IDS = new Set([
  'great_tusk', 'scream_tail', 'brute_bonnet', 'flutter_mane',
  'slither_wing', 'sandy_shocks', 'roaring_moon', 'walking_wake',
  'gouging_fire', 'raging_bolt', 'iron_treads', 'iron_bundle',
  'iron_hands', 'iron_jugulis', 'iron_moth', 'iron_thorns',
  'iron_valiant', 'iron_leaves', 'iron_boulder', 'iron_crown'
]);

['poipole', 'naganadel', 'stakataka', 'blacephalon'].forEach(id => ULTRA_BEAST_IDS.add(id));
PARADOX_MONSTER_IDS.forEach(id => LEGENDARY_MONSTER_IDS.add(id));
ULTRA_BEAST_IDS.forEach(id => LEGENDARY_MONSTER_IDS.add(id));

(function registerRemainingOverworldLegendaries() {
  if (typeof WORLD_MAPS === 'undefined') return;
  Object.keys(REMAINING_OVERWORLD_LEGENDARIES_BY_MAP).forEach(mapKey => {
    const mapObj = WORLD_MAPS[mapKey];
    if (!mapObj) return;
    if (!Array.isArray(mapObj.npcs)) mapObj.npcs = [];

    REMAINING_OVERWORLD_LEGENDARIES_BY_MAP[mapKey].forEach(leg => {
      const cleanMonId = leg.monsterId.toLowerCase();
      const npcId = 'overworld_' + cleanMonId;
      if (mapObj.npcs.some(n => n.id === npcId || (n.monsterId && n.monsterId.toLowerCase() === cleanMonId))) {
        return;
      }

      let tx = leg.x;
      let ty = leg.y;
      const rowStr = (mapObj.rows && mapObj.rows[ty]) ? mapObj.rows[ty] : '';
      const chAtSpot = rowStr.charAt(tx);
      const isSpotWalkable = (chAtSpot === 'P' || chAtSpot === '.' || chAtSpot === 'G' || chAtSpot === '~');

      if (!isSpotWalkable || mapObj.npcs.some(n => n.x === tx && n.y === ty)) {
        const offsets = [[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,1],[1,-1],[-1,-1]];
        for (const [dx, dy] of offsets) {
          const nx = tx + dx, ny = ty + dy;
          if (ny <= 1 || ny >= MAP_ROWS - 2 || nx <= 1 || nx >= MAP_COLS - 2) continue;
          const rStr = mapObj.rows && mapObj.rows[ny] ? mapObj.rows[ny] : '';
          const ch = rStr.charAt(nx);
          if ((ch === 'P' || ch === '.' || ch === 'G' || ch === '~') && !mapObj.npcs.some(n => n.x === nx && n.y === ny)) {
            tx = nx;
            ty = ny;
            break;
          }
        }
      }

      const isUB = ULTRA_BEAST_IDS.has(cleanMonId);
      const isParadox = PARADOX_MONSTER_IDS.has(cleanMonId);

      mapObj.npcs.push({
        id: npcId,
        name: leg.name,
        topic: isUB
          ? 'ULTRA BEAST • RESPAWNS ON RE-ENTRY'
          : (isParadox ? 'PARADOX POKéMON • RESPAWNS ON RE-ENTRY' : 'LEGENDARY POKéMON • PRESS SPACE TO CHALLENGE'),
        x: tx,
        y: ty,
        isMonster: true,
        monsterId: cleanMonId,
        isLegendary: true,
        isUltraBeast: isUB,
        isParadox: isParadox,
        fact: `${leg.name}: ${leg.fact}`
      });
    });
  });
})();

/********************************************************************
 * REGIONAL WATER & DEEP-SEA ENCOUNTERS (DIVIDED ACROSS ALL 8 WORLDS)
 * - Deep-sea species are strictly assigned to DEEP_SEA_MAP_IDS.
 * - Freshwater & coastal species are divided across all other water maps.
 ********************************************************************/
const WATER_ENCOUNTERS_BY_MAP = {
  // --- CHROMA ARCHIPELAGO (FRESH / COASTAL) ---
  VILLAGE:            ['magikarp', 'poliwag', 'goldeen'],
  LAKE:               ['barboach', 'feebas', 'wooper'],
  PINES:              ['psyduck', 'buizel', 'lotad'],
  SAVANNA:            ['corphish', 'mudkip', 'tympole'],
  GEYSER:             ['slowpoke', 'shellos', 'ducklett'],
  COAST:              ['krabby', 'squirtle', 'wingull'],
  REEF:               ['staryu', 'tentacool', 'horsea'],

  // --- CHROMA ARCHIPELAGO (DEEP SEA) ---
  ABYSS:              ['chinchou', 'clamperl', 'relicanth', 'qwilfish'],
  OCEAN:              ['omanyte', 'kabuto', 'tirtouga', 'luvdisc'],

  // --- EAST ASIA (FRESH / COASTAL) ---
  HONG_KONG:          ['oshawott', 'panpour', 'remoraid'],
  MACAU:              ['finneon', 'binacle', 'chewtle'],
  CHINA:              ['feebas', 'barboach', 'poliwag'],
  JAPAN:              ['magikarp', 'horsea', 'tatsugiri'],
  TAIWAN:             ['surskit', 'froakie', 'dewpider'],
  SOUTH_KOREA:        ['basculin', 'tynamo', 'inkay'],

  // --- WEST EUROPE (FRESH / COASTAL & DEEP SEA) ---
  UK:                 ['sobble', 'arrokuda', 'cramorant'],
  IRELAND:            ['piplup', 'marill', 'azurill'],
  FRANCE:             ['clauncher', 'skrelp', 'froakie'],
  SPAIN:              ['quaxly', 'wiglett', 'wattrel'],
  NETHERLANDS:        ['wingull', 'surskit', 'ducklett'],
  PORTUGAL:           ['alomomola', 'finizen', 'veluza', 'corsola'], // DEEP SEA

  // --- NORTH AMERICA (FRESH / COASTAL & DEEP SEA) ---
  CANADA:             ['bidoof', 'buizel', 'spheal'],
  USA:                ['corphish', 'totodile', 'buizel'],
  MEXICO:             ['wooper', 'lotad', 'corphish'],
  CUBA:               ['totodile', 'clauncher', 'skrelp'],
  JAMAICA:            ['poliwag', 'lotad', 'corphish'],
  HAITI:              ['corsola', 'krabby', 'staryu'],
  DOMINICAN_REPUBLIC: ['wimpod', 'sandygast', 'krabby'],
  BAHAMAS:            ['pyukumuku', 'bruxish', 'mareanie', 'corsola'], // DEEP SEA

  // --- SOUTHERN AFRICA (FRESH / COASTAL & DEEP SEA) ---
  SOUTH_AFRICA:       ['mantyke', 'wingull', 'chewtle'],
  BOTSWANA:           ['tympole', 'barboach', 'stunfisk'],
  ZAMBIA:             ['tadbulb', 'dewpider', 'basculin'],
  MOZAMBIQUE:         ['mantine', 'skrelp', 'clobbopus', 'carvanha'], // DEEP SEA

  // --- OCEANIA (COASTAL & DEEP SEA) ---
  AUSTRALIA:          ['carvanha', 'wimpod', 'binacle'],
  NEW_ZEALAND:        ['seel', 'spheal', 'piplup'],
  SAMOA:              ['frillish', 'mareanie', 'veluza'],
  FIJI:               ['finneon', 'clauncher', 'pyukumuku'],
  VANUATU:            ['qwilfish', 'tentacool', 'horsea'],
  TUVALU:             ['wishiwashi', 'pincurchin', 'luvdisc'], // DEEP SEA
  TONGA:              ['wailmer', 'dhelmise', 'inkay'], // DEEP SEA
  SOLOMON_ISLANDS:    ['relicanth', 'clamperl', 'chinchou'], // DEEP SEA

  // --- SOUTH AMERICA (FRESH / COASTAL) ---
  ECUADOR:            ['chewtle', 'wingull', 'tirtouga'],
  PERU:               ['carvanha', 'barboach', 'wooper'],
  URUGUAY:            ['ducklett', 'buizel', 'shellos'],

  // --- ANTARCTICA (POLAR & DEEP SEA) ---
  PARADISE_BAY:       ['spheal', 'seel', 'eiscue'],
  DRAKE_ICEBERG:      ['lapras', 'shellder', 'wailmer'], // DEEP SEA
  WEDDELL_PACK:       ['spheal', 'seel', 'bergmite'], // DEEP SEA
  ROSS_SHELF:         ['lapras', 'chinchou', 'eiscue'] // DEEP SEA
};

(function registerRegionalWaterEncounters() {
  if (typeof WORLD_MAPS === 'undefined') return;
  Object.keys(WATER_ENCOUNTERS_BY_MAP).forEach(mapKey => {
    if (WORLD_MAPS[mapKey]) {
      WORLD_MAPS[mapKey].waterEncounters = WATER_ENCOUNTERS_BY_MAP[mapKey];
    }
  });
})();