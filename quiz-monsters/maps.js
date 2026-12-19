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

// 9. Mediterranean 3x3 Grand Map (8 Countries)
const MEDITERRANEAN_MAP_GRID = [
  ['SWITZERLAND',  'AUSTRIA', 'CROATIA'],
  ['VATICAN_CITY', 'ITALY',   'SAN_MARINO'],
  [null,           'MALTA',   'CYPRUS']
];

const MEDITERRANEAN_MAP_IDS = new Set([
  'ITALY', 'VATICAN_CITY', 'SAN_MARINO', 'MALTA', 'CYPRUS', 'AUSTRIA', 'SWITZERLAND', 'CROATIA'
]);

// 10. South Asia 3x3 Grand Map (8 Countries)
const SOUTH_ASIA_MAP_GRID = [
  ['PAKISTAN', 'NEPAL',      'BHUTAN'],
  ['INDIA',    'BANGLADESH', 'MYANMAR'],
  ['MALDIVES', 'SRI_LANKA',  null]
];

const SOUTH_ASIA_MAP_IDS = new Set([
  'INDIA', 'PAKISTAN', 'NEPAL', 'BHUTAN', 'BANGLADESH', 'MYANMAR', 'MALDIVES', 'SRI_LANKA'
]);

// All 19 Island Nations (surrounded by water; accessible only after Surf is unlocked)
const ISLAND_NATION_MAP_IDS = new Set([
  // East Asia
  'TAIWAN', 'JAPAN',
  // West Europe
  'UK', 'IRELAND',
  // North America / Caribbean
  'BAHAMAS', 'CUBA', 'JAMAICA', 'HAITI', 'DOMINICAN_REPUBLIC',
  // Oceania
  'AUSTRALIA', 'NEW_ZEALAND', 'TUVALU', 'SAMOA', 'FIJI', 'TONGA', 'VANUATU', 'SOLOMON_ISLANDS',
  // Mediterranean
  'MALTA', 'CYPRUS',
  // South Asia
  'MALDIVES', 'SRI_LANKA'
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
  VOSTOK_DOME:        { name: 'Vostok Dome',        bg: '#0f172a' },

  // Mediterranean
  ITALY:              { name: 'Roman Forum',        bg: '#b45309' },
  VATICAN_CITY:       { name: 'Marble Basilica',    bg: '#78716c' },
  SAN_MARINO:         { name: 'Titano Towers',      bg: '#475569' },
  MALTA:              { name: 'Valletta Cove',      bg: '#d97706' },
  CYPRUS:             { name: 'Limassol Grove',     bg: '#0f766e' },
  AUSTRIA:            { name: 'Alpine Symphony',    bg: '#15803d' },
  SWITZERLAND:        { name: 'Glacier Pass',       bg: '#0284c7' },
  CROATIA:            { name: 'Adriatic Coast',     bg: '#0891b2' },

  // South Asia
  INDIA:              { name: 'Saffron Palace',     bg: '#c2410c' },
  PAKISTAN:           { name: 'Indus Bastion',      bg: '#047857' },
  NEPAL:              { name: 'Everest Ridge',      bg: '#1d4ed8' },
  BHUTAN:             { name: 'Thunder Dragon',     bg: '#d97706' },
  BANGLADESH:         { name: 'Bengal Delta',       bg: '#15803d' },
  MYANMAR:            { name: 'Golden Bagan',       bg: '#b45309' },
  MALDIVES:           { name: 'Coral Atolls',       bg: '#0284c7' },
  SRI_LANKA:          { name: 'Ceylon Mist',        bg: '#0f766e' }
};

const REGION_PORTAL_TIERS = [
  { id: 'EAST_ASIA',       name: 'EAST ASIA REGION',       hubMap: 'HONG_KONG',   requiredDex: 50 },
  { id: 'WEST_EUROPE',     name: 'WEST EUROPE REGION',     hubMap: 'UK',          requiredDex: 60 },
  { id: 'NORTH_AMERICA',   name: 'NORTH AMERICA REGION',   hubMap: 'CANADA',      requiredDex: 70 },
  { id: 'SOUTHERN_AFRICA', name: 'SOUTHERN AFRICA REGION', hubMap: 'SOUTH_AFRICA',requiredDex: 90 },
  { id: 'OCEANIA',         name: 'OCEANIA REGION',         hubMap: 'AUSTRALIA',   requiredDex: 100 },
  { id: 'SOUTH_AMERICA',   name: 'SOUTH AMERICA REGION',   hubMap: 'ECUADOR',     requiredDex: 110 },
  { id: 'ANTARCTICA',      name: 'ANTARCTICA REGION',      hubMap: 'PARADISE_BAY',requiredDex: 120 },
  { id: 'WEST_ASIA',       name: 'WEST ASIA REGION',       hubMap: 'UAE',         requiredDex: 130 },
  { id: 'NORTH_EUROPE',    name: 'NORTH EUROPE REGION',    hubMap: 'DENMARK',     requiredDex: 140 },
  { id: 'MEDITERRANEAN',   name: 'MEDITERRANEAN REGION',   hubMap: 'ITALY',       requiredDex: 150 },
  { id: 'SOUTH_ASIA',      name: 'SOUTH ASIA REGION',      hubMap: 'INDIA',       requiredDex: 160 }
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
  'fezandipiti', 'ogerpon', 'terapagos', 'pecharunt', 'type_null',
  'nihilego', 'buzzwole', 'pheromosa', 'xurkitree', 'celesteela', 'kartana', 'guzzlord'
]);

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

const WORLD_MAPS = {};

function registerWorldMaps(mapBatch) {
  if (!mapBatch || typeof mapBatch !== 'object') return;
  Object.keys(mapBatch).forEach(key => {
    WORLD_MAPS[key] = mapBatch[key];
  });
}
