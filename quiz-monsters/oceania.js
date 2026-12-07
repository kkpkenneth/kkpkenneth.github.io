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
    encounters: ['kangaskhan', 'skorupi', 'gible', 'komala', 'cyclizar', 'heatmor'],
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
      { id: 'chef_country_au', name: 'CHEF KYLIE (AUSTRALIA)', topic: 'COUNTRY CHEF • MEAT PIE & LAMINGTON', x: 11, y: 7, skinColor: '#fed7aa', hatColor: '#ffffff', shirtColor: '#fef08a', fact: "CHEF KYLIE: Australia's iconic dishes are the Aussie Meat Pie and Lamington! Our flaky shortcrust and puff pastry pie is filled with minced beef, rich onion-and-beef gravy, Worcestershire sauce, and black pepper; Lamingtons dip sponge cake in chocolate icing and desiccated coconut!" },
      { id: 'overworld_heatran', name: 'MAGMA HEATRAN', topic: 'LEGENDARY POKEMON • ULURU PLUME', x: 20, y: 14, isMonster: true, monsterId: 'heatran', isLegendary: true, fact: "HEATRAN: Grr-gaaah! (Heatran's steel body surges with boiling magma deep beneath the continental crust!)" }
    ]
  },

  NEW_ZEALAND: {
    id: 'NEW_ZEALAND',
    name: 'Mossy Fjord',
    subtitle: 'SWIM EXITS: N-Outback • E-Trench • GEOTHERMAL GEYSERS & MAORI POU',
    region: 'OCEANIA',
    theme: { groundA: '#065f46', groundB: '#047857', path: '#d6d3d1', grass: '#15803d', grassTip: '#4ade80', tree: '#064e3b', treeTop: '#34d399', rock: '#334155', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['piplup', 'starly', 'mareep', 'snover', 'cetoddle', 'frigibax', 'wooloo'],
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

  TUVALU: {
    id: 'TUVALU',
    name: 'Celadon Atoll',
    subtitle: 'SWIM EXITS: S-Outback • W-Strait • E-Lagoon',
    region: 'OCEANIA',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#fef08a', grass: '#0d9488', grassTip: '#5eead4', tree: '#15803d', treeTop: '#4ade80', rock: '#38bdf8', rockLight: '#e0f2fe', rockDark: '#0369a1' },
    encounters: ['finneon', 'shellos', 'wingull', 'wishiwashi', 'pincurchin'],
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

  SAMOA: {
    id: 'SAMOA',
    name: 'Beryl Lagoon',
    subtitle: 'SWIM EXITS: W-Atoll • S-Valley • OPEN-AIR FALES & OCEAN TRENCH',
    region: 'OCEANIA',
    theme: { groundA: '#0d9488', groundB: '#0f766e', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['mareanie', 'frillish', 'veluza', 'pansear', 'popplio'],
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

  FIJI: {
    id: 'FIJI',
    name: 'Orchid Valley',
    subtitle: 'SWIM EXITS: N-Lagoon • W-Outback • S-Trench',
    region: 'OCEANIA',
    theme: { groundA: '#0369a1', groundB: '#0284c7', path: '#fef08a', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#4ade80', rock: '#d946ef', rockLight: '#f5d0fe', rockDark: '#701a75' },
    encounters: ['carnivine', 'pikipek', 'bounsweet', 'jangmo_o', 'rowlet'],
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

  TONGA: {
    id: 'TONGA',
    name: 'Midnight Trench',
    subtitle: 'SWIM EXITS: N-Valley • W-Fjord • HUMPBACK WHALES & FIRE DANCES',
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

  VANUATU: {
    id: 'VANUATU',
    name: 'Ashen Caldera',
    subtitle: 'SWIM EXITS: N-Strait • E-Outback • TANNA ACTIVE VOLCANO',
    region: 'OCEANIA',
    theme: { groundA: '#450a0a', groundB: '#7f1d1d', path: '#fca5a5', grass: '#15803d', grassTip: '#f97316', tree: '#1c1917', treeTop: '#dc2626', rock: '#44403c', rockLight: '#f97316', rockDark: '#1c1917' },
    encounters: ['slugma', 'crabrawler', 'larvesta', 'salandit', 'turtonator', 'litten'],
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
      { id: 'sb_ecologist_marovo', name: 'ECOLOGIST GIDEON', topic: 'MARINE ECOLOGIST • MAROVO LAGOON', x: 12, y: 8, skinColor: '#5c3317', hatColor: '#0284c7', shirtColor: '#bae6fd', fact: "ECOLOGIST GIDEON: Marovo Lagoon in the Solomon Islands is the largest saltwater double-barrier reef lagoon in the world, sheltering bioluminescent corals and giant clams!" },
      { id: 'chef_country_sb', name: 'CHEF JOYCE (SOLOMON ISLANDS)', topic: 'COUNTRY CHEF • CASSAVA PUDDING & POI', x: 15, y: 11, skinColor: '#5c3317', hatColor: '#ffffff', shirtColor: '#dcfce7', fact: "CHEF JOYCE: In the Solomon Islands, our signature dish is Cassava Pudding (Kakake) and Fish in Coconut Milk! Grated cassava root, taro, and ripe bananas are mixed with rich coconut cream and ngali nuts, wrapped in banana leaves, and baked in a stone Motu oven!" }
    ]
  }
});
