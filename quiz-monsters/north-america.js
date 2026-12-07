/********************************************************************
 * north-america.js
 * Module 5/10: North America & Caribbean Region (8 Areas — Expandable)
 ********************************************************************/

registerWorldMaps({
  CANADA: {
    id: 'CANADA',
    name: 'Maple Boreal',
    subtitle: 'S: Canyon • 2x2 PORTAL: Beige Village',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#7f1d1d', groundB: '#991b1b', path: '#fef3c7', grass: '#14532d', grassTip: '#4ade80', tree: '#450a0a', treeTop: '#ef4444', rock: '#475569', rockLight: '#e2e8f0', rockDark: '#0f172a' },
    encounters: ['spheal', 'cubchoo', 'basculin', 'teddiursa', 'stantler', 'pachirisu'],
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

  USA: {
    id: 'USA',
    name: 'Rust Canyon',
    subtitle: 'N: Boreal • S: Pyramid • W(SWIM): Malecon • E(SWIM): Peak',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#1e3a8a', groundB: '#1d4ed8', path: '#f8fafc', grass: '#15803d', grassTip: '#86efac', tree: '#0f172a', treeTop: '#38bdf8', rock: '#78350f', rockLight: '#fca5a5', rockDark: '#451a03' },
    encounters: ['taillow', 'tyrunt', 'rockruff', 'yungoos', 'rufflet', 'stunky', 'lillipup'],
    rows: [
      "RRRRRRRRRRRRREERRRRRRRRRRRRR",
      "R..ss..GGGG..PP..GGGG..ss..R",
      "R......GGGG.PPPP.GGGG......R",
      "R..##.......P..P.......##..R",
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

  MEXICO: {
    id: 'MEXICO',
    name: 'Ochre Pyramid',
    subtitle: 'N: Canyon • E(SWIM): Cove • AGAVE HIGHLANDS & CENOTES',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#b45309', groundB: '#92400e', path: '#fde047', grass: '#15803d', grassTip: '#4ade80', tree: '#451a03', treeTop: '#22c55e', rock: '#78350f', rockLight: '#fcd34d', rockDark: '#451a03' },
    encounters: ['lotad', 'maractus', 'hawlucha', 'capsakid', 'scraggy'],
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

  BAHAMAS: {
    id: 'BAHAMAS',
    name: 'Turquoise Cay',
    subtitle: 'SWIM EXITS: S-Peak • CONCH SALAD & FESTIVAL MUSEUM',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#0284c7', groundB: '#0369a1', path: '#fef08a', grass: '#0d9488', grassTip: '#5eead4', tree: '#14532d', treeTop: '#4ade80', rock: '#f472b6', rockLight: '#fce7f3', rockDark: '#be185d' },
    encounters: ['pyukumuku', 'bruxish', 'clamperl'],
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

  CUBA: {
    id: 'CUBA',
    name: 'Coral Malecon',
    subtitle: 'SWIM EXITS: N-Ridge • E-Canyon',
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

  JAMAICA: {
    id: 'JAMAICA',
    name: 'Verdant Ridge',
    subtitle: 'SWIM EXITS: S-Malecon • REGGAE ACOUSTICS & CLOUD FORESTS',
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

  HAITI: {
    id: 'HAITI',
    name: 'Maroon Peak',
    subtitle: 'SWIM EXITS: N-Cay • W-Canyon • S-Cove',
    region: 'NORTH_AMERICA',
    theme: { groundA: '#1e3a8a', groundB: '#7f1d1d', path: '#fde68a', grass: '#15803d', grassTip: '#4ade80', tree: '#14532d', treeTop: '#22c55e', rock: '#334155', rockLight: '#94a3b8', rockDark: '#0f172a' },
    encounters: ['yamask', 'mimikyu', 'phantump', 'pumpkaboo', 'woobat', 'litwick'],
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

  DOMINICAN_REPUBLIC: {
    id: 'DOMINICAN_REPUBLIC',
    name: 'Topaz Cove',
    subtitle: 'SWIM EXITS: N-Peak • W-Pyramid • FOSSIL AMBER MINES & CORAL LIMESTONE',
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
  }
});
