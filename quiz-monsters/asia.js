/********************************************************************
 * asia.js
 * Module 3/10: Asia Region (8 Areas — Expandable)
 ********************************************************************/

registerWorldMaps({
  HONG_KONG: {
    id: 'HONG_KONG',
    name: 'Ivory Metro',
    subtitle: 'N: Wall • E(SWIM): Isle • W: Casino • PORTAL: Beige Village',
    region: 'EAST_ASIA',
    theme: { groundA: '#1e293b', groundB: '#334155', path: '#f43f5e', grass: '#0d9488', grassTip: '#2dd4bf', tree: '#0f172a', treeTop: '#fb7185', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['mienfoo', 'stufful', 'greavard', 'patrat', 'pidove', 'trubbish'],
    rows: [
      "HHHHHHHHHHHHHEEHHHHHHHHHHHHH",
      "H..!YYY..PPPPPPPPPP..YYY!..H",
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
      "H..!YYY......PP......YYY!..H",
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

  MACAU: {
    id: 'MACAU',
    name: 'Gilded Casino',
    subtitle: 'E: Metro • SLOT MACHINES & NEON LIGHTS',
    region: 'EAST_ASIA',
    theme: { groundA: '#064e3b', groundB: '#047857', path: '#fde047', grass: '#0f766e', grassTip: '#5eead4', tree: '#022c22', treeTop: '#fbbf24', rock: '#1e293b', rockLight: '#fef08a', rockDark: '#0f172a' },
    encounters: ['nickit', 'gimmighoul', 'purrloin', 'klefki', 'tandemaus', 'minccino', 'skitty'],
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

  CHINA: {
    id: 'CHINA',
    name: 'Vermilion Wall',
    subtitle: 'S: Metro • N: Steppe • E(SWIM): Island • CENTER: Fighting Dojo',
    region: 'EAST_ASIA',
    theme: { groundA: '#7f1d1d', groundB: '#991b1b', path: '#facc15', grass: '#b91c1c', grassTip: '#fde047', tree: '#450a0a', treeTop: '#ef4444', rock: '#57534e', rockLight: '#d6d3d1', rockDark: '#1c1917' },
    encounters: ['pancham', 'axew', 'drampa', 'falinks', 'darumaka', 'charcadet', 'sawk', 'meditite', 'spinda'],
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
      "R........P........P........R",
      "R..ZZZZ..P........P..ZZZZ..R",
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

  TAIWAN: {
    id: 'TAIWAN',
    name: 'Viridian Isle',
    subtitle: 'SWIM EXITS: W-Metro • N-Island • PLUM BLOSSOMS',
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

  JAPAN: {
    id: 'JAPAN',
    name: 'Monster Island',
    subtitle: 'SWIM EXITS: W-Wall • S-Isle • N-Plaza',
    region: 'EAST_ASIA',
    theme: { groundA: '#4c1d95', groundB: '#5b21b6', path: '#fbcfe8', grass: '#be185d', grassTip: '#f9a8d4', tree: '#3b0764', treeTop: '#f472b6', rock: '#64748b', rockLight: '#f8fafc', rockDark: '#1e293b' },
    encounters: ['panpour', 'tatsugiri', 'dondozo', 'zorua', 'throh', 'cherubi', 'makuhita'],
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

  SOUTH_KOREA: {
    id: 'SOUTH_KOREA',
    name: 'Electric Plaza',
    subtitle: 'S(SWIM): Island • KIMCHI ONGGI JARS & ESPORTS ARENA',
    region: 'EAST_ASIA',
    theme: { groundA: '#1e1b4b', groundB: '#312e81', path: '#93c5fd', grass: '#1d4ed8', grassTip: '#60a5fa', tree: '#0f172a', treeTop: '#ec4899', rock: '#334155', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['joltik', 'emolga', 'dedenne', 'togedemaru', 'morpeko', 'pawmi', 'klink', 'tynamo', 'toxtricity'],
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

  MONGOLIA: {
    id: 'MONGOLIA',
    name: 'Khaki Steppe',
    subtitle: 'S: Wall • MONGOLIAN YURTS & STEPPE',
    region: 'EAST_ASIA',
    theme: { groundA: '#ca8a04', groundB: '#a16207', path: '#fef08a', grass: '#4d7c0f', grassTip: '#a3e635', tree: '#365314', treeTop: '#84cc16', rock: '#78350f', rockLight: '#fde68a', rockDark: '#451a03' },
    encounters: ['blitzle', 'bouffalant', 'vullaby', 'maschiff'],
    rows: [
      "RRRRRRRRRRRRRRRRRRRRRRRRRRRR",
      "R..gg..GGGG......GGGG..gg..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..gg.......P..P.......gg..R",
      "R......PPPPPP..PPPPPP......R",
      "R..GGGGP....*..*....PGGGG..R",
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
  }
});