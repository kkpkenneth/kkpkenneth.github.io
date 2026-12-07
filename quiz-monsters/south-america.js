/********************************************************************
 * south-america.js
 * Module 8/10: South America Region (7 Areas — Expandable)
 ********************************************************************/

registerWorldMaps({
  ECUADOR: {
    id: 'ECUADOR',
    name: 'Chartreuse Haven',
    subtitle: 'E: Sanctuary • S: Flats • 2x2 PORTAL: Beige Village',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#065f46', groundB: '#047857', path: '#fde047', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#475569', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['turtwig', 'torkoal', 'wingull', 'chatot', 'carnivine', 'chewtle', 'slakoth', 'aipom', 'pinsir', 'rowlet', 'popplio', 'wurmple', 'seedot', 'shroomish', 'goomy'],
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

  PERU: {
    id: 'PERU',
    name: 'Quartz Sanctuary',
    subtitle: 'W: Haven • S: Wetlands',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#57534e', groundB: '#44403c', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#78716c', rockLight: '#d6d3d1', rockDark: '#292524' },
    encounters: ['natu', 'sigilyph', 'glimmet', 'carvanha', 'elgyem', 'tinkatink', 'unown', 'bronzor', 'meditite', 'baltoy', 'spoink', 'honedge', 'misdreavus', 'chimecho', 'spinda'],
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

  BOLIVIA: {
    id: 'BOLIVIA',
    name: 'Alabaster Flats',
    subtitle: 'N: Haven • E: Wetlands • S: Basin • LITHIUM BRINE MIRROR',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#e0f2fe', groundB: '#bae6fd', path: '#f8fafc', grass: '#0284c7', grassTip: '#7dd3fc', tree: '#0f172a', treeTop: '#38bdf8', rock: '#94a3b8', rockLight: '#ffffff', rockDark: '#475569' },
    encounters: ['magnemite', 'carbink', 'nacli', 'solrock', 'lunatone', 'beldum', 'sableye', 'dunsparce', 'sudowoodo', 'togetic', 'ralts', 'munna', 'solosis', 'electrike'],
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

  PARAGUAY: {
    id: 'PARAGUAY',
    name: 'Sage Wetlands',
    subtitle: 'N: Sanctuary • W: Flats • S: Pampas',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#14532d', groundB: '#166534', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#052e16', treeTop: '#22c55e', rock: '#57534e', rockLight: '#d6d3d1', rockDark: '#292524' },
    encounters: ['toedscool', 'heracross', 'kecleon', 'kricketot', 'croagunk', 'cottonee', 'gulpin', 'sunkern', 'hoppip', 'burmy', 'combee', 'nincada', 'shroodle'],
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

  CHILE: {
    id: 'CHILE',
    name: 'Starlight Basin',
    subtitle: 'N: Flats • E: Pampas',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#7c2d12', groundB: '#9a3412', path: '#fde68a', grass: '#b45309', grassTip: '#facc15', tree: '#431407', treeTop: '#f97316', rock: '#57534e', rockLight: '#cbd5e1', rockDark: '#1e293b' },
    encounters: ['sandygast', 'larvitar', 'bagon', 'numel', 'sizzlipede', 'litten', 'bramblin', 'gligar', 'houndour', 'scraggy', 'poochyena', 'zangoose', 'seviper'],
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

  ARGENTINA: {
    id: 'ARGENTINA',
    name: 'Glacial Pampas',
    subtitle: 'N: Wetlands • W: Basin • E: Estuary',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#0284c7', groundB: '#15803d', path: '#fef08a', grass: '#16a34a', grassTip: '#86efac', tree: '#14532d', treeTop: '#4ade80', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['mudbray', 'dracozolt', 'arctozolt', 'dracovish', 'arctovish', 'cranidos', 'shieldon', 'skarmory', 'lillipup', 'wooloo', 'yamper', 'fletchling', 'rookidee', 'druddigon'],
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

  URUGUAY: {
    id: 'URUGUAY',
    name: 'Pearl Estuary',
    subtitle: 'W: Pampas • RIO DE LA PLATA ESTUARY',
    region: 'SOUTH_AMERICA',
    theme: { groundA: '#0369a1', groundB: '#0284c7', path: '#fde047', grass: '#15803d', grassTip: '#86efac', tree: '#14532d', treeTop: '#22c55e', rock: '#64748b', rockLight: '#e2e8f0', rockDark: '#1e293b' },
    encounters: ['ducklett', 'miltank', 'audino', 'sentret', 'zigzagoon', 'skitty', 'buneary', 'glameow', 'bunnelby', 'fidough', 'snubbull', 'smeargle', 'hippopotas'],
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
  }
});