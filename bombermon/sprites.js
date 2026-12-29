/********************************************************************
 * sprites.js
 * Hand-drawn 16x16 Pokémon sprites + 8-bit power-up & power-down sprites
 ********************************************************************/

const POKEMON_SPRITES = {
  // --- BOMBS ---
  voltorb: {
    name: 'VOLTORB',
    palette: { p: '#ef4444', d: '#b91c1c', l: '#ffffff', b: '#0f172a', s: '#96db64', t: '#9872b4' },
    grid: ["................","................","................","................",".....pppppp.....","....pppppppp....","...ppbppppbpp...","...pppppppppp...","...bbbbbbbbbb...","...llllllllll...","....llllllll....",".....llllll.....","................","................","................","................"]
  },
  electrode: {
    name: 'ELECTRODE',
    palette: { p: '#ffffff', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ffe3d5', t: '#5f6e76' },
    grid: ["................","................","................",".....pppppp.....","...pppppppppp...","..pppppppppppp..","..pppbppppbppp..","..ppppbbbbpppp..","..bbbbbbbbbbbb..","..llllllllllll..","..llllllllllll..","...llllllllll...",".....llllll.....","................","................","................"]
  },

  // --- 8-BIT POWER-UP ITEMS ---
  pu_fire: {
    name: 'FIRE UP',
    palette: { r: '#ef4444', o: '#f97316', y: '#facc15', w: '#fef9c3' },
    grid: ["................",".......r........","......rrr.......",".....rroor......","....rrooorr.....","...rrooyoorr....","...rooyyyoor....","..rrooywyoorr...","..rooywwwyoor...","..rooywwwyoor...","...ooyyyyyoo....","...oooyyyooo....","....ooooooo.....",".....rrrrr......","................","................"]
  },
  pu_bomb: {
    name: 'BOMB UP',
    palette: { r: '#ef4444', w: '#ffffff', d: '#334155', y: '#facc15' },
    grid: ["................","..........yy....",".........y..y...","........d.......",".....rrrrrr.....","....rrrrrrrr....","...rrdrdrdrrr...","...rrrrrrrrrr...","...dddddddddd...","...wwwwwwwwww...","....wwwwwwww....",".....wwwwww.....","................","................","................","................"]
  },
  pu_blades: {
    name: 'ROLLER BLADES',
    palette: { b: '#3b82f6', l: '#93c5fd', w: '#ffffff', d: '#334155', y: '#facc15' },
    grid: ["................","................","....bbbb........","....bllbb.......","....bbbbb.......","....bbbbbbb.....","....bbbbbbbbb...","...bllllllllbb..","...bbbbbbbbbbb..","...ddddddddddd..","....yy.yy.yy....","....yy.yy.yy....","................","................","................","................"]
  },
  pu_kick: {
    name: 'HITMONLEE (KICK)',
    palette: { p: '#a16207', d: '#78350f', l: '#fef08a', b: '#0f172a', s: '#72b476', t: '#ac88aa' },
    grid: ["................","................","................",".....pppppp.....","....pppppppp....","....plbppblp....","....pppppppp....","...pppppppppp...","....llllllll....","....pp....pp....","....ll....ll....","...pp......pp...","................","................","................","................"]
  },
  pu_punch: {
    name: 'HITMONCHAN (PUNCH)',
    palette: { p: '#a16207', d: '#ef4444', l: '#d8b4fe', b: '#0f172a', s: '#72b476', t: '#ac88aa' },
    grid: ["................","................","................","....pppppppp....","....pppppppp....","....pbppppbp....","..ddppppppppdd..","..ddlllllllldd..","....llllllll....","....llllllll....",".....pp..pp.....",".....dd..dd.....","................","................","................","................"]
  },
  pu_throw: {
    name: 'MACHAMP (THROW)',
    palette: { p: '#94a3b8', d: '#334155', l: '#fde047', b: '#0f172a', s: '#0f172a', t: '#e3ded4' },
    grid: ["................","................","..pp..llll..pp..",".pp..pppppp..pp.",".pp..ppbppbp.pp.","..pppppppppppp..",".pppppppppppppp.","pp..pppppppp..pp","....llllllll....","....ssssssss....","....ppp..ppp....","....pp....pp....","...ddd....ddd...","................","................","................"]
  },
  pu_remote: {
    name: 'REMOTE BOMB',
    palette: { d: '#475569', l: '#94a3b8', r: '#ef4444', g: '#22c55e', y: '#facc15' },
    grid: ["................",".......yy.......",".......ll.......",".......ll.......",".....dddddd.....","....dlllllld....","....dlrrrrld....","....dlrrrrld....","....dlllllld....","....dlggyyld....","....dlllllld....","....dddddddd....","................","................","................","................"]
  },
  pu_spike: {
    name: 'SPIKE BOMB',
    palette: { r: '#1d4ed8', o: '#3b82f6', y: '#38bdf8', w: '#e0f2fe' },
    grid: ["................",".......r........","......rrr.......",".....rroor......","....rrooorr.....","...rrooyoorr....","...rooyyyoor....","..rrooywyoorr...","..rooywwwyoor...","..rooywwwyoor...","...ooyyyyyoo....","...oooyyyooo....","....ooooooo.....",".....rrrrr......","................","................"]
  },
  pu_line: {
    name: 'DUGTRIO (CHAIN BOMB)',
    palette: { p: '#a16207', d: '#713f12', l: '#f472b6', b: '#0f172a', s: '#72b476', t: '#ac88aa' },
    grid: ["................","................","................","................","................","...pp..pp..pp...","...bp..bp..bp...","...pl..pl..pl...","...pp..pp..pp...","..dddddddddddd..","..dddddddddddd..","................","................","................","................","................"]
  },
  pu_bombpass: {
    name: 'ABRA (BOMB PHASE)',
    palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#0f172a', s: '#7ae1b6', t: '#a86f87' },
    grid: ["................","................","................","......p..p......","......pppp......",".....pbppbp.....",".....dppppd.....","....pddllddp....","....ppddddpp....","...p..pppp......","...dpppppp......","......p..p......","................","................","................","................"]
  },
  pu_wallpass: {
    name: 'HAUNTER (WALL PHASE)',
    palette: { p: '#9333ea', d: '#581c87', l: '#ffffff', b: '#0f172a', s: '#ef4444', t: '#67c5c5' },
    grid: ["................","................","................","..pp..pppp..pp..","...pppppppppp...","..ppplpppppplpp.",".ppppllpbbplpppp","..pppppppppppp..","...pppsssssppp..","....ppppppppp...",".pp...pp.pp..pp.","ppp....p..p..ppp",".p............p.","................","................","................"]
  },
  pu_vest: {
    name: 'SAFETY VEST',
    palette: { y: '#facc15', o: '#f97316', s: '#e2e8f0', d: '#334155' },
    grid: ["................","................","...yyy....yyy...","..yyyyy..yyyyy..","..yyyooyyooyyy..","..yyyoooooooyy..","..ssssssssssss..","..yyyoooooooyy..","..yyyoooooooyy..","..ssssssssssss..","..yyyoooooooyy..","..yyyyyyyyyyyy..","...dddddddddd...","................","................","................"]
  },
  pu_oneup: {
    name: '1-UP HEART',
    palette: { g: '#22c55e', l: '#86efac', d: '#15803d', w: '#ffffff' },
    grid: ["................","................","...ggg....ggg...","..gllgg..ggggg..",".gllggggggggggg.",".glggggwggggggg.",".gggggwwggggggg.","..gggggwgggggg..","...ggggwggggg...","....ggwwwggg....",".....gggggg.....","......gggg......",".......gg.......","................","................","................"]
  },
  hud_foe: {
    name: 'FOE ICON',
    palette: { p: '#ef4444', d: '#b91c1c', l: '#ffffff', b: '#0f172a' },
    grid: [
      "................",
      ".....bb..bb.....",
      "....bppb.bpb....",
      "....bppppppb....",
      "...bplbppbplb...",
      "...bppppppppb...",
      "..bppppbbbbppb..",
      "..bppppllllppb..",
      "...bppppppppb...",
      "..bppppppppppb..",
      "..bpdppddppdpb..",
      "...bppppppppb...",
      "....bppb.bppb...",
      "....bppb.bppb...",
      "....bbbb.bbbb...",
      "................"
    ]
  },

  // --- GRAYSCALE POWER-DOWN ITEMS ---
  pu_slow: {
    name: 'SLOW DOWN',
    palette: { b: '#475569', l: '#94a3b8', w: '#e2e8f0', d: '#1e293b', y: '#cbd5e1' },
    grid: ["................","................","....bbbb........","....bllbb.......","....bbbbb.......","....bbbbbbb.....","....bbbbbbbbb...","...bllllllllbb..","...bbbbbbbbbbb..","...ddddddddddd..","....yy.yy.yy....","....yy.yy.yy....","................","................","................","................"]
  },
  pu_firedown: {
    name: 'FIRE DOWN',
    palette: { r: '#334155', o: '#64748b', y: '#94a3b8', w: '#e2e8f0' },
    grid: ["................",".......r........","......rrr.......",".....rroor......","....rrooorr.....","...rrooyoorr....","...rooyyyoor....","..rrooywyoorr...","..rooywwwyoor...","..rooywwwyoor...","...ooyyyyyoo....","...oooyyyooo....","....ooooooo.....",".....rrrrr......","................","................"]
  },
  pu_bombdown: {
    name: 'BOMB DOWN',
    palette: { r: '#475569', w: '#e2e8f0', d: '#1e293b', y: '#94a3b8' },
    grid: ["................","..........yy....",".........y..y...","........d.......",".....rrrrrr.....","....rrrrrrrr....","...rrdrdrdrrr...","...rrrrrrrrrr...","...dddddddddd...","...wwwwwwwwww...","....wwwwwwww....",".....wwwwww.....","................","................","................","................"]
  },

  // --- PLAYABLE PARTNERS ---
  pikachu: {
    name: 'PIKACHU',
    perk: '+Speed',
    stats: { speed: 3.3, bombs: 1, range: 2, lives: 3 },
    palette: { p: '#facc15', d: '#ca8a04', l: '#ef4444', b: '#0f172a', s: '#0f172a', t: '#e3ded4' },
    grid: ["................","................","....b....b......","....p....p......","....p....p......","....pppppp......","....pbppbp......","....lppppl......","...pppppppp.....","....dppppd..p...","....pppppp.pp...","....dppppdpp....","....p....p......","................","................","................"]
  },
  bulbasaur: {
    name: 'BULBASAUR',
    perk: '+1 Heart',
    stats: { speed: 2.8, bombs: 1, range: 2, lives: 4 },
    palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#0f172a', s: '#a675b2', t: '#8faa89' },
    grid: ["................","................","................","................",".........dd.....","........dddd....","...p...pdddd....","...ppppppppl....","...bppbpplpp....","...ppppppppp....","........p..p....","................","................","................","................","................"]
  },
  charmander: {
    name: 'CHARMANDER',
    perk: '+1 Blast Range',
    stats: { speed: 2.9, bombs: 1, range: 3, lives: 3 },
    palette: { p: '#f97316', d: '#c2410c', l: '#fdba74', b: '#0f172a', s: '#ef4444', t: '#67c5c5' },
    grid: ["................","................","................","...pppppp.......","...pbppbp.......","...pppppp..s....",".....ppppp.d....","....ppppp..l....",".....pllp..p....",".....pllp.p.....",".....pllppp.....",".....p..p.......","................","................","................","................"]
  },
  squirtle: {
    name: 'SQUIRTLE',
    perk: '+1 Bomb',
    stats: { speed: 2.9, bombs: 2, range: 2, lives: 3 },
    palette: { p: '#3b82f6', d: '#a16207', l: '#93c5fd', b: '#0f172a', s: '#fef08a', t: '#5f679f' },
    grid: ["................","................","................","....pppppp......","....pbppbp......","....pppppp......","....pppppp......","...dssssssd.....","...dppssppd.....","...dsddddsd.....","...dssssssd.p...","...dpsssspdpp...","....p....p......","................","................","................"]
  },
  piplup: {
    name: 'PIPLUP',
    perk: 'Kick Boots',
    stats: { speed: 2.9, bombs: 1, range: 2, lives: 3, canKick: true },
    palette: { p: '#e3ebde', d: '#9cd0ec', l: '#ffffff', s: '#facc15', t: '#2563eb', b: '#122335' },
    grid: ["................","................","................",".....ttttttt....",".....tttttttt...",".....ddlllltt...",".....lllblltt...","....ssllllltt...",".....sllllltt...","......tttttt....",".....dttdttttt..","....ddddddddd...",".....ddldldd....","......ddddd.....","......s...s.....","................"]
  },
  eevee: {
    name: 'EEVEE',
    perk: 'Balanced+',
    stats: { speed: 3.1, bombs: 2, range: 2, lives: 3 },
    palette: { p: '#a15326', d: '#613d00', l: '#38bdf8', b: '#0f172a', s: '#e9d796', t: '#e68fce' },
    grid: ["................","................","....pp...pp.....","...pdp..pdp.....","..pdp.ppdp......","..pppppppp......","..pbppbp........","..pppppp....s...","..ssssss...ss...","..ssssssppppp...","...sssspppppp...","...ppspppppp....","...p.p..p.p.....","................","................","................"]
  },
  vaporeon: {
    name: 'VAPOREON',
    perk: '+1 Bomb & Kick',
    stats: { speed: 2.9, bombs: 2, range: 2, lives: 3, canKick: true },
    palette: { p: '#38bdf8', d: '#2a4d98', l: '#38bdf8', b: '#0f172a', s: '#e9d796', t: '#ffffff' },
    grid: ["................",".....d..........","d...ds...pd.....","sdtdssttpds.....",".sddddddds......",".sppppppss......","sspbppbpsss.....",".tppppppt....p..",".ttttttttddddpp.","...ppppppppppppp","...pppppppppp...","...ppppppppp....","...p.p..p.p.....","...p.p..p.p.....","................","................"]
  },
  umbreon: {
    name: 'UMBREON',
    perk: 'Fast + Range',
    stats: { speed: 3.2, bombs: 1, range: 3, lives: 3 },
    palette: { p: '#292929', d: '#b64343', l: '#f8cf3a', b: '#0f172a', s: '#ffffff', t: '#e68fce' },
    grid: ["................","................","....pp...pp.....","...lpp..lpp.....","..ppl..ppl......","..ppppppp.......","..pdppdp........","..pppppp....pp..","...pppp....lpp..","...pppppppppl...","...pplppppl.....","...pppppppp.....","...p.p..p.p.....","...p.p..p.p.....","................","................"]
  },

  // --- ENEMIES & BOSSES ---
  caterpie: {
    name: 'CATERPIE',
    palette: { p: '#84cc16', d: '#4d7c0f', l: '#facc15', b: '#0f172a', s: '#ef4444', t: '#67c5c5' },
    grid: ["................","................","................","....s.s.........","....sss.........","...ppsppp.......","...blppbl.......","...blppbl.......","...pddppp.......","....ddpdd..p....",".....llldd.p....","......llpddp....",".......lllpp....","................","................","................"]
  },
  sandshrew: {
    name: 'SANDSHREW',
    palette: { p: '#eab308', d: '#cf9a07', l: '#fef08a', b: '#0f172a', s: '#bcb7ae', t: '#e3ded4' },
    grid: ["................","................","................","...p...p........","...pdppd........","...dppdpdp......","...bpbppdpp.....","...tptppddp.....","....tddddpp.....","....ssspppd.p...","...pptpppdppp...","..tppssspppd....",".........t......","................","................","................"]
  },
  gastly: {
    name: 'GASTLY',
    palette: { p: '#a855f7', d: '#581c87', l: '#ffffff', b: '#0f172a', s: '#ffb86f', t: '#5f86ae' },
    grid: ["................","................","................","....pp..pp.p....","..pp.dddddd.pp..","..p.dddddddd.p..",".pp.dlbbbbld.pp.",".p.ddllbblldd.p.",".pp.dddddddd.pp.","..p.dddllldd.p..","..pp.dddddd.pp..","...p..pppp..p...",".....p....p.....","................","................","................"]
  },
  magnemite: {
    name: 'MAGNEMITE',
    palette: { p: '#bdbdbd', d: '#ef4444', l: '#b4cff4', b: '#0f172a', s: '#3a60f8', t: '#ffffff' },
    grid: ["................","................","......ppp.......",".......p........","......llll......",".dpp.llttll.pps.","...pplttbtlpp...","...pplttttlpp...",".spp.llttll.ppd.","......llll......",".....p....p.....","................","................","................","................","................"]
  },
  butterfree: {
    name: 'BUTTERFREE',
    palette: { p: '#f8fafc', d: '#4c1d95', l: '#38bdf8', b: '#0f172a', s: '#ef4444', t: '#67c5c5' },
    grid: [".....bb..bb.....","......b..b......","bbbbb.b..b..bbbb","bpppb.b..b.bpppb","bpppbddddddbpppb","bbbppssddssbpbbb","bppbpssddsspbppb","bbbppddllddppbbb","bpppppddddpppppb","bbbppplddlpppbbb","...bppddddpbbb..","..bpbblddlbbpb..","..bpbpl..lpbpb..","..bbppb..bppbb..","....bb....bbb...","................"]
  },
  torkoal: {
    name: 'TORKOAL',
    palette: { p: '#ea580c', d: '#475569', l: '#fde047', b: '#0f172a', s: '#bab4a6', t: '#ef4444' },
    grid: ["................","........ssss....","......ssssssss..",".......ssss.....",".........s......","ppp...dddddd....","pbp..dddddddd...","pppb.tdtdtdtdt..",".ppbdtdtdtdtdt..","..pbddddddddddd.","....bbssssssbb..","....pp..ss..pp..","....pp......pp..","................","................","................"]
  },
  beldum: {
    name: 'BELDUM',
    palette: { p: '#3b82f6', d: '#cbd5e1', l: '#ef4444', b: '#0f172a', s: '#ff818a', t: '#2f5fac' },
    grid: ["................",".....tt.........","..ptp.tt........",".tbbbt.tt.......",".plbbppttt......",".pbbbppppt......","..ptptpttpp.....","......ptttpt....","......ppttptt...","......ppppptt...",".......tttttt...",".......d....d...","................","................","................","................"]
  },
  chatot: {
    name: 'CHATOT',
    palette: { p: '#ffffff', d: '#2563eb', l: '#facc15', b: '#0f172a', s: '#22c55e', t: '#d87eb7' },
    grid: ["................","........bbb.....","........b.bb....","........b..b....",".....bbbbb......",".....bbpbb......","....tbbbbb......",".....bbbbbp.....",".....pppppp.....",".....plpdpdd..b.","......lldddd.b..","......sssdddb...",".......ssssddd..",".......l..l.d...","......l..l......","................"]
  },
  charizard: {
    name: 'CHARIZARD',
    palette: { p: '#f97316', d: '#3869b7', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#67c5c5' },
    grid: ["................","................",".......p.p......","ppppp.pppp.sssss",".dddp.pbpbpsddd.",".dddp.pppppsddd.","..ddp..pp..sdd..","...ddpppppsdd...","....ppllllps..ss","...pppllllpps.ls","...pppllllpps.p.","....ppllllppppp.","....pppppppppp..","....pp....pp....","................","................"]
  },
  kyogre: {
    name: 'KYOGRE',
    palette: { p: '#1d4ed8', d: '#0f172a', l: '#ef4444', b: '#0f172a', s: '#f8fafc', t: '#626160' },
    grid: ["....ss....ppsppl","....s.ssppppppll","....ss.pppplllp.","..ss..lpppp.p...",".sslplpppppl....","ssllplpppppl....","slpllpppppppp...",".ppplspppppplpp.","....ssppppppplpl","....spppppppplll","...ssppppppptllp","...sppddpllll...","...slldbllt.....","....ttlltt......",".....ttt........","................"]
  },
  rayquaza: {
    name: 'RAYQUAZA',
    palette: { p: '#16a34a', d: '#052e16', l: '#facc15', b: '#0f172a', s: '#ef4444', t: '#67c5c5' },
    grid: ["..p.........p...","...p.......p....","....p.....p.....","....pplplpp.....","....pplllpp.....","....pbpppbpd....",".....ppppppd....","...ldsppps.ll...","..llddsssp.lp...",".ppp....pspll...",".pps...ppppdppp.",".spplplppsdp.pp.","..pplllp..plp...","............p...","...........sps..","................"]
  },
  ivysaur: {
    name: 'IVYSAUR',
    palette: { p: '#2dd4bf', d: '#15803d', l: '#f43f5e', b: '#0f172a', s: '#86efac', t: '#a1678c' },
    grid: [".......tltt.....",".......lllss....","......lllll.pd..","......lllllldd..","sssssslllllddd..","ssssssslllsddd..",".ppppsppsssddd..","..ppppdpddsddd..","..pdppppdddddd..","...pblplbddddd..","..ppblplbdddd...","..pppppdddddd...","..bptttttdddd...","..dbdbdbdbdd....","...dbdd..d.b....","................"]
  },
  blastoise: {
    name: 'BLASTOISE',
    palette: { p: '#2563eb', d: '#78350f', l: '#cbd5e1', b: '#0f172a', s: '#fef08a', t: '#c9ba59' },
    grid: ["................","................",".....p....p.....","..tt.pppppp.tt..","..ll.pppppp.ll..","..ll.bppbpp.ll..","..lddssssssddl..","..ddlttttttldd..","..lppssssssppl..","..pppttttttppp..","..ddlssssssldd..","..ddpttttttpdd..","..dppllllllppd..","...ppddppddpp...","...lp...p..pl...","................"]
  },
  arbok: {
    name: 'ARBOK',
    palette: { p: '#581c87', d: '#3b0764', l: '#facc15', s: '#ef4444', b: '#0f172a', t: '#67c5c5' },
    grid: ["................","....ppp.........","...ppbpppp......","...ppppddpp.....","..dbbdddbbbp....",".ddbsbpbssbd....",".dpblbpblbbp....",".dppbbpbbppp.p..","..pbppbppbpp.p..","...pbbbbbpp.dd..","...ppppppp..p...",".....pppp..pd...",".....ddddpdpd...","......ppppd.....","................","................"]
  },
  gengar: {
    name: 'GENGAR',
    palette: { p: '#6b21a8', d: '#3b0764', l: '#ef4444', b: '#0f172a', s: '#ffffff', t: '#5f5f5f' },
    grid: ["................","................","................","...p..p..p..p...","...pppppppppp...","..pppppppppppp..","..ppplbppblppp..","..pppppppppppp..","..pppssssssppp..","..dddddddddddd..","...dddddddddd...","....dd....dd....","................","................","................","................"]
  },
  drowzee: {
    name: 'DROWZEE',
    palette: { p: '#facc15', d: '#78350f', l: '#fde68a', b: '#0f172a', s: '#7ae1b6', t: '#f25f9c' },
    grid: ["................","l...............","ll.pp....ppp....","lll.ppppppp.....",".lllpppppppp....","..llbppbpppp....","..pppppppllll...",".ppptppllllpp...",".ppttpppllppp...",".p..dddddddd....","....dddddddd....","....dd....dd....","....dd....dd....","....ll....ll....","................","................"]
  },
  gyarados: {
    name: 'GYARADOS',
    palette: { p: '#0284c7', d: '#1e3a8a', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#67c5c5' },
    grid: ["................","................","................","....s..ll..s....","...pppppppppp...","..ppppbppbpppp..","...ppspppppp....",".....pppppp.....","....ppplllpp....","...ppplllppp....","....ppplllpp....",".....ppplllp....","....ppplllpp....","................","................","................"]
  },
  ditto: {
    name: 'DITTO',
    palette: { p: '#c084fc', d: '#9333ea', l: '#e9d5ff', b: '#0f172a', s: '#ffc48b', t: '#5f7f9e' },
    grid: ["................","................",".....ppd.ppd....","...ppppppppp....","...ppppppppp....","...ppbppppbp....","..pppppppppppp..",".ppppbbbbbbppp..",".pdpppppppppdd..","...pppppppppd...","..pppppppppppd..","..ppppppppppppp.","..dp.dpp..dp.dp.","................","................","................"]
  },
  snorlax: {
    name: 'SNORLAX',
    palette: { p: '#0f766e', d: '#134e4a', l: '#fef3c7', b: '#0f172a', s: '#b06b82', t: '#8ab0a3' },
    grid: ["................","................","................","....pp....pp....","...pppppppppp...","...pplbppblpp...","..pppppppppppp..","..ppllllllllpp..","..ppllllllllpp..","..ppllllllllpp..","...pppppppppp...","...lll....lll...","................","................","................","................"]
  },
  mewtwo: {
    name: 'MEWTWO',
    palette: { p: '#e2e8f0', d: '#94a3b8', l: '#a855f7', b: '#0f172a', s: '#fed5c7', t: '#5f767d' },
    grid: ["................","................","....pp....pp....","....pppppppp....","....ppbppbpp....",".....pppppp.....",".....ppddpp.....","...pppppppppp...","..pp.llllll.pp..",".....llllll..l..",".....llllll.ll..","....ppp..pppl...","....pp....pp....","...ppp....ppp...","................","................"]
  },
  skarmory: {
    name: 'SKARMORY',
    palette: { p: '#94a3b8', d: '#334155', l: '#aa3131', b: '#0f172a', s: '#facc15', t: '#617bdf' },
    grid: ["................","................","....p......pppp.","...pp....ppppll.",".ppppp..pplll...","pppbp...pllllll.",".pppp..ppll.....","....pddpllllll..","...dddppld......",".....ppppddddd..",".....pppppd.....",".....ppp........","..dddd..dd......","...d.....d......","................","................"]
  },
  groudon: {
    name: 'GROUDON',
    palette: { p: '#dc2626', d: '#0f172a', l: '#8c866e', s: '#ffffff', b: '#0f172a', t: '#facc15' },
    grid: ["................","................","...pp.pp.pp.....","...pppppppp.....","..sdtpppptds....","...pdppppdp.....","..spppppppps....","...pspsspsp.....","spppllllllppps..",".ppdlllllldpp.p.","...pllllllp.spp.","...pllllllppppp.",".ppdlllllldppps.","spppllllllppps..","................","................"]
  },
  sandile: {
    name: 'SANDILE',
    palette: { p: '#c08d54', d: '#956e41', l: '#0f172a', b: '#0f172a', s: '#f48598', t: '#5c5c5c' },
    grid: ["................","................","................","................","................","..ddpp........t.","..btbtptptptppp.","ppppppptptptpp..","pppppppppppp....",".....sspsssp....",".....p.p.p.p....","................","................","................","................","................"]
  },
  zoroark: {
    name: 'ZOROARK',
    palette: { p: '#334155', d: '#0f172a', l: '#dc2626', b: '#0f172a', s: '#38bdf8', t: '#cc8362' },
    grid: ["................","....ll....ll....","...lpll..lpll...","..llllll.llll...",".lllppppplllll..","llllpbppbppllll.","llllpppppppllll.",".lllldddddlllss.","..lllppppplllss.","..llpppppppllll.","..l.ppddddpp.ll.","....pppppppp....","...ppp....ppp...","...pp......pp...","...ll......ll...","................"]
  },
  beheeyem: {
    name: 'BEHEEYEM',
    palette: { p: '#b45309', d: '#78350f', l: '#facc15', b: '#0f172a', s: '#ef4444', t: '#22c55e' },
    grid: ["................","................","......pppp......",".....pppppp.....",".....bppppb.....",".....pbppbp.....",".....bpbbpb.....","....bpbbbbpb....","...ppbpbbpbpp...",".....ptpptp.....","...spppddppps...","...lt.dppd.tl...",".....ppddpp.....","......p..p......","................","................"]
  },
  chandelure: {
    name: 'CHANDELURE',
    palette: { p: '#1e293b', d: '#0f172a', l: '#a855f7', s: '#e0f2fe', t: '#facc15', b: '#0f172a' },
    grid: ["................",".......ll.......","......llll......",".ll...llll...ll.","llll..pppp..llll",".ll..pssssp..ll.",".pp.psstsssp.pp.",".ppp.pssssp.ppp.","..pp.pppppp.pp..","ll....pppp....ll","ll..pppppppp..ll","pp.pp..pp..pp.pp",".ppp...dd...ppp.",".......dd.......","................","................"]
  },
  haxorus: {
    name: 'HAXORUS',
    palette: { p: '#a3a826', d: '#3f6212', l: '#dc2626', b: '#0f172a', s: '#1e293b', t: '#dad4ca' },
    grid: ["................","......pppp......","....pppppppp....",".ll.ppbppbpp.ll.","llllppppppppllll",".ll..ssssss..ll.","....pppppppp....","...ppsssssspp...","..pp.pppppp.pp..","..s..pssssp..s..","....pppppppp.dd.","...ppp....pppll.","...ss......ss...","...ll......ll...","................","................"]
  },
  volcarona: {
    name: 'VOLCARONA',
    palette: { p: '#f97316', d: '#dc2626', l: '#38bdf8', s: '#f8fafc', t: '#334155', b: '#0f172a' },
    grid: ["................","................",".dd..........dd.","dppd..d..d..dppd","pbppd.ssss.dppbp","dpppppsllspppppd",".dppppssssppppd.",".ppddssssssddpp.","pbppppssssppppbp","dpppppsttspppppd",".dpp..tttt..ppd.","..p..tttttt..p..",".....tttttt.....","......tttt......","................","................"]
  },
  reshiram: {
    name: 'RESHIRAM',
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#f97316' },
    grid: ["....l......l....","...plp....plp...","..ppplppppplpp..",".pppppsppsppppp.",".pppppppppppppp.","lppdppppppppdppl","lppdppbbbbppdppl",".ppdppppppppdpp.","..ddppppppppdd..","...dppppppppd...","..ddppdttdppdd..",".dddppdttdppddd.","..dd..dddd..dd..","......d..d......",".....dd..dd.....","................"]
  },
  zekrom: {
    name: 'ZEKROM',
    palette: { p: '#1e293b', d: '#0f172a', l: '#475569', b: '#020617', s: '#ef4444', t: '#38bdf8' },
    grid: ["......t..t......",".....lpttpl.....","..llppppppppll..",".lppppsppsppppl.",".pppppppppppppp.","dppdppppppppdppd","dppdppbbbbppdppd",".ppdppppppppdpp.","..ddppppppppdd..","...dppppppppd...","..ddppdttdppdd..",".dddppdttdppddd.","..dd..dddd..dd..","......d..d......",".....dd..dd.....","................"]
  },
  kyurem: {
    name: 'KYUREM',
    palette: { p: '#94a3b8', d: '#475569', l: '#38bdf8', s: '#bae6fd', t: '#facc15', b: '#0f172a' },
    grid: ["................",".....ll.........",".ll..lltt..ll...","llsl.pppp.lsll..","llllppbtppllll..",".lllpppppp.ll...","..llpppppp.ll...","...pppddddppp...","..pp.pppppp.pp..","..l..ppddpp..ll.","....pppppppp.ls.","...ppp....pppll.","...dd......dd...","...ll......ll...","................","................"]
  }
};

const PLAYABLE_IDS = ['pikachu', 'bulbasaur', 'charmander', 'squirtle', 'piplup', 'eevee', 'vaporeon', 'umbreon'];

// Offscreen sprite cache for 60 FPS rendering
const SpriteCache = (() => {
  const cache = new Map();

  function buildCanvas(id, flipX = false) {
    const data = POKEMON_SPRITES[id];
    const c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    const ctx = c.getContext('2d');
    if (!data) return c;

    for (let y = 0; y < 16; y++) {
      const row = data.grid[y];
      for (let x = 0; x < 16; x++) {
        const ch = row[x];
        if (ch === '.') continue;
        const color = data.palette[ch];
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(flipX ? 15 - x : x, y, 1, 1);
      }
    }
    return c;
  }

  function get(id, flipX = false) {
    const key = `${id}_${flipX ? 'L' : 'R'}`;
    if (!cache.has(key)) cache.set(key, buildCanvas(id, flipX));
    return cache.get(key);
  }

  function draw(ctx, id, x, y, size, flipX = false) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(get(id, flipX), Math.round(x), Math.round(y), size, size);
  }

  return { get, draw };
})();