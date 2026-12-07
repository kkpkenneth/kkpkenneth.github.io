/********************************************************************
 * europe.js
 * Module 4/10: Europe Region (8 Areas — Expandable)
 ********************************************************************/

registerWorldMaps({
  UK: {
    id: 'UK',
    name: 'Royal Wharf',
    subtitle: 'SWIM EXITS: W-Causeway • E-Polder • S-Fields',
    region: 'WEST_EUROPE',
    theme: { groundA: '#1e293b', groundB: '#334155', path: '#cbd5e1', grass: '#15803d', grassTip: '#4ade80', tree: '#0f172a', treeTop: '#16a34a', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['hoothoot', 'grookey', 'scorbunny', 'sobble', 'stonjourner', 'sinistea', 'togetic', 'honedge', 'rookidee', 'yamper'],
    rows: [
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WWWWWWWWWWWWWWWWWWWWWWWWWWWW",
      "WW.GGGG.PP..HHHH..PP.GGGG.WW",
      "WW.GGGG.PP..HDDH..PP.GGGG.WW",
      "WW......P..........P......WW",
      "WW..!!..PPPPPPPPPPPP..!!..WW",
      "WW......P..........P......WW",
      "WW.GGGG.P..PPPPPP..P.GGGG.WW",
      "WW......P..P....P..P......WW",
      "EWW.....PPPP....PPPP.....WWE",
      "EWW.....PPPP....PPPP.....WWE",
      "WW......PPPPPPPPPPPP......WW",
      "WW.GGGG.P..........P.GGGG.WW",
      "WW.GGGG.PPPPPPPPPPPP.GGGG.WW",
      "WW..!!......P..P......!!..WW",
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

  IRELAND: {
    id: 'IRELAND',
    name: 'Clover Causeway',
    subtitle: 'SWIM EXITS: E-Wharf • BASALT COLUMNS & LUSH MEADOWS',
    region: 'WEST_EUROPE',
    theme: { groundA: '#14532d', groundB: '#166534', path: '#d6d3d1', grass: '#15803d', grassTip: '#86efac', tree: '#052e16', treeTop: '#22c55e', rock: '#334155', rockLight: '#94a3b8', rockDark: '#0f172a' },
    encounters: ['deerling', 'skiddo', 'skwovet', 'combee', 'buneary', 'impidimp'],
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

  FRANCE: {
    id: 'FRANCE',
    name: 'Lavender Fields',
    subtitle: 'N(SWIM): Wharf • E: Square • S: Sierra • PORTAL: Beige Village',
    region: 'WEST_EUROPE',
    theme: { groundA: '#4c1d95', groundB: '#5b21b6', path: '#fef08a', grass: '#6d28d9', grassTip: '#d8b4fe', tree: '#2e1065', treeTop: '#a855f7', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['flabebe', 'furfrou', 'indeedee', 'sunkern', 'snubbull', 'smeargle', 'glameow', 'bunnelby'],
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

  GERMANY: {
    id: 'GERMANY',
    name: 'Charcoal Glade',
    subtitle: 'N: Square • W: Sierra • ALPINE WOODS & PRECISION ENGINEERING',
    region: 'WEST_EUROPE',
    theme: { groundA: '#1e293b', groundB: '#0f172a', path: '#fde047', grass: '#14532d', grassTip: '#22c55e', tree: '#052e16', treeTop: '#15803d', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#0f172a' },
    encounters: ['karrablast', 'shelmet', 'blipbug', 'nymble', 'gothita'],
    rows: [
      "TTTTTTTTTTTTTEETTTTTTTTTTTTT",
      "T..VV..GGGG..PP..GGGG..00..T",
      "T......GGGG.PPPP.GGGG......T",
      "T..VV.......P..P.......00..T",
      "T......PPPPPP..PPPPPP......T",
      "T..GGGGP....V..V....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......P..VV....VV..P......T",
      "T......PPPPPPPPPPPPPP......T",
      "EPPPPPPPPPPPPPPPP..........T",
      "EPPPPPPPPPPPPPPPP..........T",
      "T......PPPPPPPPPPPPPP......T",
      "T..GGGGP....0..0....PGGGG..T",
      "T..GGGGP............PGGGG..T",
      "T......PPPPPPPPPPPPPP......T",
      "T..00.......P..P.......00..T",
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

  SPAIN: {
    id: 'SPAIN',
    name: 'Saffron Sierra',
    subtitle: 'N: Fields • W: Harbor • E: Glade',
    region: 'WEST_EUROPE',
    theme: { groundA: '#b45309', groundB: '#d97706', path: '#fef08a', grass: '#15803d', grassTip: '#fde047', tree: '#78350f', treeTop: '#22c55e', rock: '#92400e', rockLight: '#fcd34d', rockDark: '#451a03' },
    encounters: ['sprigatito', 'fuecoco', 'quaxly', 'lechonk', 'smoliv', 'fletchling', 'fidough'],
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

  PORTUGAL: {
    id: 'PORTUGAL',
    name: 'Cerulean Harbor',
    subtitle: 'E: Sierra • AZULEJO COAST & GRANITE VALLEYS',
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

  NETHERLANDS: {
    id: 'NETHERLANDS',
    name: 'Tangerine Polder',
    subtitle: 'W(SWIM): Wharf • S: Square',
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

  BELGIUM: {
    id: 'BELGIUM',
    name: 'Copper Square',
    subtitle: 'N: Polder • W: Fields • S: Glade',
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
  }
});
