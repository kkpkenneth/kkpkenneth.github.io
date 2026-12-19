/********************************************************************
 * obstacles.js
 * Module 1/3: Outline-Free Core Terrain, Chroma Archipelago Biomes,
 * 5 New Obstacles (Pine Tree '0', Animated Seamless Waterfall '9',
 * Animated Campfire '*', Street Light '!', Graffiti Wall '#'), OBSTACLE_DEFS
 * Registry & Educational Inspection Facts (OBSTACLE_FACTS_MAP)
 ********************************************************************/

const WATERFALL_ANIM_FRAMES = [
  [
    "ppsssttbbttssspp",
    "plssbllssllbsslp",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "pldplstlltslpdpl",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "pldplstlltslpdpl",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "plsttbtsstbttslp",
    "pstbbsttttsbbtsp",
    "pllsstttttssllpp",
    "ppplllsssslllppp"
  ],
  [
    "ppsttbbssttssppp",
    "plsbllsttsllbssp",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "pldplstlltslpdpl",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "pldplstlltslpdpl",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "plsttbtttbttsslp",
    "psttsbbttbbsttsp",
    "pplsstttttssllpp",
    "pppplllssllllppp"
  ],
  [
    "ppsstttbbtttsspp",
    "plssllbsstbllssp",
    "pldpltsllstlpdpl",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "pldplstlltslpdpl",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "pldplstlltslpdpl",
    "pdlpllsllslppdpl",
    "plstbtsttstbtslp",
    "psbbtsttttstbbsp",
    "pllsstttttssllpp",
    "ppplllsssslllppp"
  ],
  [
    "ppsttbbttbbttspp",
    "plssbllttllbsslp",
    "pdlplstlltslpdpl",
    "pldpltsllstlpdpl",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "pldplstlltslpdpl",
    "pdlpllsllslppdpl",
    "pldplstlltslpdpl",
    "pdlpltsllstlpdpl",
    "pldplstlltslpdpl",
    "plsstbbttbbtsslp",
    "psttstbbbbtsttsp",
    "pplsstttttssllpp",
    "pppplllssllllppp"
  ]
];

function getAnimatedWaterfallGrid(animTick) {
  const tick = (typeof animTick === 'number') ? animTick : performance.now();
  return WATERFALL_ANIM_FRAMES[Math.floor(tick / 150) % WATERFALL_ANIM_FRAMES.length];
}

const CAMPFIRE_ANIM_FRAMES = [
  [
    ".....p.dd.......",
    "......dppd......",
    ".....dppppd.....",
    "....dpplpppd....",
    "....dppllppd....",
    "...dppplllppd...",
    "...dppllllppd...",
    "...ddpllllppd...",
    "....ddpllpdd....",
    "......dddd......",
    "..ss..ssss..ss..",
    "...ssssssssss...",
    "..tt.ssssss.tt..",
    "..tt.ssssss.tt..",
    "...tttttttttt...",
    "................"
  ],
  [
    "..........l.....",
    "........dd......",
    "......dpppd.....",
    ".....dppplpd....",
    "....dppplllpd...",
    "...dpppllllpd...",
    "...dppllllppd...",
    "...ddpllllppd...",
    "....ddpllpdd....",
    "......dddd......",
    "..ss..ssss..ss..",
    "...ssssssssss...",
    "..tt.ssssss.tt..",
    "..tt.ssssss.tt..",
    "...tttttttttt...",
    "................"
  ],
  [
    "................",
    ".....d....d.....",
    "....dpp..ppd....",
    "....dppppppd....",
    "...dpppllpppd...",
    "...dppllllppd...",
    "..ddppllllppdd..",
    "...ddpllllppd...",
    "....ddpllpdd....",
    "......dddd......",
    "..ss..ssss..ss..",
    "...ssssssssss...",
    "..tt.ssssss.tt..",
    "..tt.ssssss.tt..",
    "...tttttttttt...",
    "................"
  ],
  [
    ".......l........",
    "......dd........",
    ".....dpppd......",
    "....dplpppd.....",
    "...dplllpppd....",
    "...dpllllpppd...",
    "...dppllllppd...",
    "...ddpllllppd...",
    "....ddpllpdd....",
    "......dddd......",
    "..ss..ssss..ss..",
    "...ssssssssss...",
    "..tt.ssssss.tt..",
    "..tt.ssssss.tt..",
    "...tttttttttt...",
    "................"
  ]
];

function getAnimatedCampfireGrid(animTick) {
  const tick = (typeof animTick === 'number') ? animTick : performance.now();
  return CAMPFIRE_ANIM_FRAMES[Math.floor(tick / 140) % CAMPFIRE_ANIM_FRAMES.length];
}


const DEFAULT_OBSTACLE_DEFS = {
  T: {
    id: 'T', name: 'TREE', walkable: false,
    palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#451a03', s: '#14532d', t: '#166534' },
    grid: [
    "................","................",".....lllddds....","...llldddddss...","...ldddddddss...","..lldddddsssst..","..ldddbdssssst..","..ddddbbssbsst..","..ddbddbsbssst..","..ddbbbbsbsbst..","...dddbbbbbbtt..","....ddbbbbtt....","......bbbb......",".....bbbbbb.....","....bbbbbbbb....","................"
    ]
  },
  R: {
    id: 'R', name: 'CRAG ROCK / BOULDER', walkable: false,
    palette: { p: '#78716c', d: '#44403c', l: '#d6d3d1', b: '#1c1917', s: '#292524', t: '#a8a29e' },
    grid: [
      "................",
      "................",
      ".....llllll.....",
      "...llppppppll...",
      "..lppppppppppl..",
      "..lppplllppppl..",
      ".lpppllpppppppl.",
      ".lppppppppddddl.",
      ".pppppppddddddd.",
      ".pppppddddddppp.",
      "..ddddddddpppp..",
      "..dddddddddddd..",
      "...dddddddddd...",
      "...ssssssssss...",
      "................",
      "................"
    ]
  },
  I: {
    id: 'I', name: 'GLACIER ICE BLOCK', walkable: false,
    palette: { p: '#e0f2fe', d: '#38bdf8', l: '#7dd3fc', b: '#0284c7', s: '#bae6fd', t: '#0369a1' },
    grid: [
      ".bbbbbbbbbbbbbb.",
      "bppppppppppppppb",
      "bpllllllllllllpb",
      "bplppllllllpplpb",
      "bplpllllllllplpb",
      "bpllllppppllllpb",
      "bplllppddpplllpb",
      "bpllpdddddppllpb",
      "bpllpddddddpllpb",
      "bplllppddpplllpb",
      "bpllllppppllllpb",
      "bplpllllllllplpb",
      "bplppllllllpplpb",
      "bpddddddddddddpb",
      "bppppppppppppppb",
      ".bbbbbbbbbbbbbb."
    ]
  },
  C: {
    id: 'C', name: 'SAGUARO CACTUS', walkable: false,
    palette: { p: '#16a34a', d: '#14532d', l: '#86efac', b: '#052e16', s: '#22c55e', t: '#4ade80' },
    grid: [
      "................",
      "................",
      "......ssss......",
      "......slps......",
      "......slps......",
      "..pp..slls..sp..",
      "..pp..llls..sp..",
      "..ppddlplssssp..",
      "..ppddlplspppp..",
      "..ppppppplsdd...",
      "..pppppppls.....",
      "......splp......",
      "......pppp......",
      "......pppp......",
      "....dddddddd....",
      "................"
    ]
  },
  K: {
    id: 'K', name: 'REEF CORAL', walkable: false,
    palette: { p: '#f43f5e', d: '#475569', l: '#ffffff', b: '#1e293b', s: '#a855f7', t: '#fde047' },
    grid: [
      "................",
      "..pp...ss...pp..",
      ".pppp.ssss.pppp.",
      ".pllp.slls.pllp.",
      "..ppppsssspppp..",
      "...pppppppppp...",
      "..ttppppppppdd..",
      ".ttttppppppdddd.",
      "..ttppppppppdd..",
      "....pppppppp....",
      ".....pppppp.....",
      "....dddddddd....",
      "...dddddddddd...",
      "................",
      "................",
      "................"
    ]
  },
  G: {
    id: 'G', name: 'TALL WILD GRASS', walkable: true,
    palette: { p: '#15803d', d: '#052e16', l: '#4ade80', b: '#14532d', s: '#22c55e', t: '#86efac' },
    grid: [
      "................",
      "..l....l.....l..",
      "..ll...ll...ll..",
      ".pll..pll..pll..",
      ".ppl..ppl..ppl..",
      ".ppp..ppp..ppp..",
      "pppppppppppppppp",
      "pppppppppppppppp",
      "..l.....l....l..",
      "..ll...ll...ll..",
      ".pll..pll..pll..",
      ".ppl..ppl..ppl..",
      "pppppppppppppppp",
      "pppppppppppppppp",
      "dddddddddddddddd",
      "................"
    ]
  },
  W: {
    id: 'W', name: 'WATER WAVE TILE', walkable: false,
    palette: { p: '#0284c7', d: '#0369a1', l: '#38bdf8', b: '#0f172a', s: '#7dd3fc', t: '#e0f2fe' },
    grid: [
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppllllpppppppppp",
      "ppppllllpppppppp",
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppppppppppllllpp",
      "ppppppppllllpppp",
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppllllpppppppppp",
      "ppppllllpppppppp",
      "pppppppppppppppp",
      "ppppppppppllllpp",
      "pppppppppppppppp",
      "pppppppppppppppp"
    ]
  },
  L: {
    id: 'L', name: 'LAVA MAGMA TILE', walkable: false,
    palette: { p: '#dc2626', d: '#991b1b', l: '#f97316', b: '#450a0a', s: '#fde047', t: '#facc15' },
    grid: [
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppllllppppststpp",
      "ppppllllpppppppp",
      "pppppppppppppppp",
      "ppppststpppppppp",
      "ppppppppppllllpp",
      "ppppppppllllpppp",
      "pppppppppppppppp",
      "ppststpppppppppp",
      "ppllllpppppppppp",
      "ppppllllppppstst",
      "pppppppppppppppp",
      "ppppppppppllllpp",
      "pppppppppppppppp",
      "pppppppppppppppp"
    ]
  },
  M: {
    id: 'M', name: 'SWAMP MUD TILE', walkable: true,
    palette: { p: '#5c4033', d: '#451a03', l: '#78350f', b: '#292524', s: '#92400e', t: '#a16207' },
    grid: [
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppllllppppddddpp",
      "ppppllllpppppppp",
      "pppppppppppppppp",
      "ppppddddpppppppp",
      "ppppppppppllllpp",
      "ppppppppllllpppp",
      "pppppppppppppppp",
      "ppddddpppppppppp",
      "ppllllpppppppppp",
      "ppppllllppppdddd",
      "pppppppppppppppp",
      "ppppppppppllllpp",
      "pppppppppppppppp",
      "pppppppppppppppp"
    ]
  },
  F: {
    id: 'F', name: 'ANIMATED FLOWER TILE', walkable: true,
    palette: { p: '#f43f5e', d: '#15803d', l: '#fde047', b: '#0f172a', s: '#ffffff', t: '#fb923c' },
    grid: [
      "................",
      "...ll...........",
      "..llll..........",
      "..llsl.....pp...",
      "...ll.....pppp..",
      "...dd.....ppsp..",
      "....d......pp...",
      "...........dd...",
      "............d...",
      "....pp..........",
      "...pppp....ll...",
      "...ppsp...llll..",
      "....pp....llsl..",
      "....dd.....ll...",
      ".....d.....dd...",
      "................"
    ]
  },
  H: {
    id: 'H', name: 'BUILDING WALL & WINDOW', walkable: false,
    palette: { p: '#dc2626', d: '#991b1b', l: '#e2e8f0', b: '#0f172a', s: '#38bdf8', t: '#94a3b8' },
    grid: [
      "pppppppppppppppp",
      "pppppppppppppppp",
      "dddddddddddddddd",
      "pppppppppppppppp",
      "pppppppppppppppp",
      "dddddddddddddddd",
      "llllllllllllllll",
      "llllttttttttllll",
      "lllltsssssstllll",
      "lllltsssssstllll",
      "lllltsssssstllll",
      "lllltsssssstllll",
      "llllttttttttllll",
      "llllllllllllllll",
      "tttttttttttttttt",
      "tttttttttttttttt"
    ]
  },
  D: {
    id: 'D', name: 'BUILDING DOORWAY', walkable: false,
    palette: { p: '#dc2626', d: '#78350f', l: '#e2e8f0', b: '#0f172a', s: '#fde047', t: '#d6b37c' },
    grid: [
      "pppppppppppppppp",
      "pppppppppppppppp",
      "pppppppppppppppp",
      "llllttttttttllll",
      "lllltddddddtllll",
      "lllltddddddtllll",
      "lllltddddddtllll",
      "lllltddddddtllll",
      "lllltddddsstllll",
      "lllltddddsstllll",
      "lllltddddddtllll",
      "lllltddddddtllll",
      "lllltddddddtllll",
      "lllltddddddtllll",
      "tttttttttttttttt",
      "tttttttttttttttt"
    ]
  },
  B: {
    id: 'B', name: 'WOODEN BRIDGE', walkable: true,
    palette: { p: '#451a03', d: '#292524', l: '#d97706', b: '#0f172a', s: '#0284c7', t: '#78350f' },
    grid: [
      "ssssssssssssssss",
      "pppppppppppppppp",
      "dddddddddddddddd",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "llppppllppppllpp",
      "dddddddddddddddd",
      "pppppppppppppppp",
      "ssssssssssssssss"
    ]
  },
  '≡': {
    id: '≡', name: 'VERTICAL STAIRS', walkable: true,
    palette: { p: '#cbd5e1', d: '#64748b', l: '#f8fafc', b: '#334155', s: '#94a3b8', t: '#e2e8f0' },
    grid: [
      "bllllllllllllllb",
      "bppppppppppppppb",
      "bssssssssssssssb",
      "bddddddddddddddb",
      "bllllllllllllllb",
      "bppppppppppppppb",
      "bssssssssssssssb",
      "bddddddddddddddb",
      "bllllllllllllllb",
      "bppppppppppppppb",
      "bssssssssssssssb",
      "bddddddddddddddb",
      "bllllllllllllllb",
      "bppppppppppppppb",
      "bssssssssssssssb",
      "bddddddddddddddb"
    ]
  },
  '║': {
    id: '║', name: 'HORIZONTAL STAIRS', walkable: true,
    palette: { p: '#cbd5e1', d: '#64748b', l: '#f8fafc', b: '#334155', s: '#94a3b8', t: '#e2e8f0' },
    grid: [
      "bbbbbbbbbbbbbbbb",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "lpsdlpsdlpsdlpsd",
      "bbbbbbbbbbbbbbbb"
    ]
  },
  '▀': {
    id: '▀', name: 'ELEVATED TERRACE', walkable: true,
    palette: { p: '#e2e8f0', d: '#94a3b8', l: '#ffffff', b: '#475569', s: '#cbd5e1', t: '#f8fafc' },
    grid: [
      "llllllllllllllll",
      "lttttttttttttttl",
      "ltpppppppppppptl",
      "ltppppsssspppptl",
      "ltpppppppppppptl",
      "ltpppppppppppptl",
      "ltpppppppppppptl",
      "ltssppppppppsstl",
      "ltpppppppppppptl",
      "ltpppppppppppptl",
      "ltpppppppppppptl",
      "ltppppsssspppptl",
      "ltpppppppppppptl",
      "lssssssssssssssl",
      "dddddddddddddddd",
      "bbbbbbbbbbbbbbbb"
    ]
  },
  P: {
    id: 'P', name: 'DIRT / STONE PATH', walkable: true,
    palette: { p: '#d6b37c', d: '#a16207', l: '#fef08a', b: '#78350f', s: '#ca8a04', t: '#e7e5e4' },
    grid: [
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppddpppppppppppp",
      "ppddpppppppppppp",
      "pppppppppppppppp",
      "pppppppppppddppp",
      "pppppppppppddppp",
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppppddpppppppppp",
      "ppppddpppppppppp",
      "pppppppppppppppp",
      "pppppppppppppddp",
      "pppppppppppppddp",
      "pppppppppppppppp",
      "pppppppppppppppp"
    ]
  },
  E: {
    id: 'E', name: 'BIOME EXIT BEACON', walkable: true,
    palette: { p: '#d6b37c', d: '#ca8a04', l: '#fde047', b: '#0f172a', s: '#f59e0b', t: '#ffffff' },
    grid: [
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppddddddddddddpp",
      "ppddlslslslsddpp",
      "ppdlslslslslsdpp",
      "ppdlsddddddllspp",
      "ppdldd....ddlspp",
      "ppdld......dlspp",
      "ppdld......dlspp",
      "ppdldd....ddlspp",
      "ppdlsddddddllspp",
      "ppdlslslslslsdpp",
      "ppddlslslslsddpp",
      "ppddddddddddddpp",
      "pppppppppppppppp",
      "pppppppppppppppp"
    ]
  },
  S: {
    id: 'S', name: 'ONSEN STEAM GEYSER', walkable: false,
    palette: { p: '#38bdf8', d: '#64748b', l: '#f8fafc', b: '#0f172a', s: '#f97316', t: '#94a3b8' },
    grid: [
      "....ll....ll....",
      "...ll..ll..ll...",
      "....ll..ll......",
      ".....ll..ll.....",
      ".....dd..dd.....",
      "....dddddddd....",
      "...dtpppppptd...",
      "...dppppppppd...",
      "..ddppssssppdd..",
      "..ddddppppdddd..",
      "..dddddddddddd..",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  V: {
    id: 'V', name: 'TESLA COIL PYLON', walkable: false,
    palette: { p: '#94a3b8', d: '#475569', l: '#facc15', b: '#0f172a', s: '#38bdf8', t: '#e2e8f0' },
    grid: [
      "..l..........l..",
      "...ll......ll...",
      "....l.stts.l....",
      ".....spttps.....",
      "......dddd......",
      ".......dd.......",
      "......pppp......",
      ".....dddddd.....",
      ".......dd.......",
      "......pppp......",
      ".....dddddd.....",
      "....dppppppd....",
      "...dddddddddd...",
      "...pppppppppp...",
      "................",
      "................"
    ]
  },
  U: {
    id: 'U', name: 'SPORE TOADSTOOL', walkable: false,
    palette: { p: '#a855f7', d: '#6b21a8', l: '#86efac', b: '#0f172a', s: '#fef08a', t: '#d8b4fe' },
    grid: [
      "................",
      "................",
      ".....llpppp.....",
      "...ppllpplppp...",
      "..pppllpplpppp..",
      ".lppllppppppppp.",
      ".lppllpppppllpp.",
      ".ddddddddddlldd.",
      ".tttttttttttttt.",
      ".tttttttttttttt.",
      "......ssss......",
      "...ptlsssstlp...",
      "...lttssssttl...",
      "....s.llll.s....",
      "................",
      "................"
    ]
  },
  A: {
    id: 'A', name: 'ASTRAL CRYSTAL OBELISK', walkable: false,
    palette: { p: '#f472b6', d: '#9333ea', l: '#fbcfe8', b: '#1e1b4b', s: '#38bdf8', t: '#fde047' },
    grid: [
      "................",
      ".......ll.......",
      "......lppl......",
      ".....lppppl.....",
      ".....ppsspp.....",
      "....lppssppl....",
      "....ppddddpp....",
      ".....pddddp.....",
      ".....dddddd.....",
      "......dddd......",
      ".......dd.......",
      "....tt....tt....",
      "....dddddddd....",
      "....dddddddd....",
      "................",
      "................"
    ]
  },
  N: {
    id: 'N', name: 'SHADOW STREETLAMP', walkable: false,
    palette: { p: '#334155', d: '#1e293b', l: '#facc15', b: '#020617', s: '#ef4444', t: '#64748b' },
    grid: [
      "................",
      ".....dddddd.....",
      "....llllllll....",
      "....lssssssl....",
      ".....dddddd.....",
      ".......pp.......",
      ".......pp.......",
      ".......pp.......",
      ".......pp.......",
      ".......pp.......",
      ".......pp.......",
      ".......pp.......",
      "......dddd......",
      ".....pppppp.....",
      "................",
      "................"
    ]
  },
  Q: {
    id: 'Q', name: 'MOON BADLANDS SPIRE', walkable: false,
    palette: { p: '#dc2626', d: '#7f1d1d', l: '#fde047', b: '#450a0a', s: '#f97316', t: '#fca5a5' },
    grid: [
      "................",
      ".......ll.......",
      "......lssl......",
      "......pppp......",
      ".....pddddp.....",
      ".....stttts.....",
      "....ppddddpp....",
      "....ssssssss....",
      "...ppddddddpp...",
      "...stttttttts...",
      "..ppppddddddpp..",
      "..dddddddddddd..",
      ".pppppppppppppp.",
      ".dddddddddddddd.",
      "................",
      "................"
    ]
  },
  '~': {
    id: '~', name: 'WILD DESERT SAND DUNE', walkable: true,
    palette: { p: '#f59e0b', d: '#b45309', l: '#fde68a', b: '#78350f', s: '#fbbf24', t: '#fef3c7' },
    grid: [
      "pppppppppppppppp",
      "pppppppppppppppp",
      "ppststpppppppppp",
      "ppppststppppdddd",
      "pppppppppppppppp",
      "ppppddddpppppppp",
      "ppppppppppststpp",
      "ppststpppppppppp",
      "pppppppppppppppp",
      "ppppppppddddpppp",
      "ppllllpppppppppp",
      "ppppllllppppstst",
      "pppppppppppppppp",
      "ppppddddpppppppp",
      "pppppppppppppppp",
      "pppppppppppppppp"
    ]
  },
  '0': {
    id: '0', name: 'PINE TREE', walkable: false,
    palette: { p: '#166534', d: '#052e16', l: '#22c55e', b: '#0f172a', s: '#78350f', t: '#451a03' },
    grid: [
      ".......ll.......",
      ".......ll.......",
      "......llpp......",
      ".....llppdd.....",
      "......dddd......",
      ".....llppdd.....",
      "....llppppdd....",
      "...llppppppdd...",
      ".....ddddddd....",
      "....llppppddd...",
      "...llppppppddd..",
      "..llppppppppdd..",
      "...dddddddddd...",
      ".......sst......",
      ".......sst......",
      "......sstt......"
    ]
  },
  '9': {
    id: '9', name: 'WATERFALL', walkable: false,
    palette: { p: '#0284c7', d: '#0369a1', l: '#38bdf8', s: '#7dd3fc', t: '#e0f2fe', b: '#ffffff' },
    grid: [
      "ppsssttbbttssspp",
      "plssbllssllbsslp",
      "pldplstlltslpdpl",
      "pdlpltsllstlpdpl",
      "pldplstlltslpdpl",
      "pdlpllsllslppdpl",
      "pldplstlltslpdpl",
      "pdlpltsllstlpdpl",
      "pldplstlltslpdpl",
      "pdlpllsllslppdpl",
      "pldplstlltslpdpl",
      "pdlpltsllstlpdpl",
      "plsttbtsstbttslp",
      "pstbbsttttsbbtsp",
      "pllsstttttssllpp",
      "ppplllsssslllppp"
    ]
  },
  '*': {
    id: '*', name: 'CAMPFIRE', walkable: false,
    palette: { p: '#f97316', d: '#dc2626', l: '#fef08a', b: '#0f172a', s: '#78350f', t: '#94a3b8' },
    grid: [
      ".......dd.......",
      "......dppd......",
      ".....dppppd.....",
      "....dpplpppd....",
      "....dppllppd....",
      "...dppplllppd...",
      "...dppllllppd...",
      "...ddpllllppd...",
      "....ddpllpdd....",
      "......dddd......",
      "..ss..ssss..ss..",
      "...ssssssssss...",
      "..tt.ssssss.tt..",
      "..tt.ssssss.tt..",
      "...tttttttttt...",
      "................"
    ]
  },
  '!': {
    id: '!', name: 'STREET LIGHT', walkable: false,
    palette: { p: '#334155', d: '#1e293b', l: '#fef08a', b: '#0f172a', s: '#64748b', t: '#f59e0b' },
    grid: [
      "................",
      ".....ssssss.....",
      "....tllllllt....",
      "...tllllllllt...",
      "...tllllllllt...",
      "....tllllllt....",
      ".....ddddddd....",
      ".......sp.......",
      ".......sp.......",
      ".......sp.......",
      ".......sp.......",
      ".......sp.......",
      "......sspd......",
      ".....ssppdd.....",
      ".....ddddddd....",
      "................"
    ]
  },
  '#': {
    id: '#', name: 'GRAFFITI WALL', walkable: false,
    palette: { p: '#94a3b8', d: '#475569', l: '#ec4899', b: '#0f172a', s: '#38bdf8', t: '#facc15' },
    grid: [
      "dddddddddddddddd",
      "dpppdpptttdppppd",
      "dddddddtttdddddd",
      "dplllppdtpppsspd",
      "dpldplpppdpssddd",
      "ddllldddddssdddd",
      "dplplpttttsspppd",
      "dplppptddtsspppd",
      "ddddddttddssdddd",
      "dpppsssppplllppd",
      "dppsddspppldllpd",
      "dddsddssssdllddd",
      "dpppsspppplllppd",
      "dpppdpptttdppppd",
      "dddddddddddddddd",
      "dddddddddddddddd"
    ]
  },
  '@': {
    id: '@', name: 'AURORA PRISM MONOLITH', walkable: false,
    palette: { p: '#22d3ee', d: '#4c1d95', l: '#e0f2fe', b: '#0f172a', s: '#a855f7', t: '#34d399' },
    grid: [
      ".......ll.......",
      "......lttl......",
      ".....lttttl.....",
      ".....pppptt.....",
      "....pppssppp....",
      "....ppsssspp....",
      "...pppplspppp...",
      "...pppssssppp...",
      "...ddppssppdd...",
      "....ddssssdd....",
      "....ddppppdd....",
      ".....dddddd.....",
      "....dddddddd....",
      "...dddddddddd...",
      "................",
      "................"
    ]
  },
  '$': {
    id: '$', name: 'CHICXULUB METEOR RELIC', walkable: false,
    palette: { p: '#6366f1', d: '#312e81', l: '#c7d2fe', b: '#0f172a', s: '#f59e0b', t: '#475569' },
    grid: [
      "................",
      ".....llllll.....",
      "...llppppppdd...",
      "..lpppssspppdd..",
      "..lpppsssppppd..",
      ".tppppppppppddd.",
      ".tppplllppppddd.",
      ".tppplppppppddd.",
      ".ttppppppppdddd.",
      "..ttddddddttdd..",
      "...tttttttttt...",
      "....tttttttt....",
      ".....dddddd.....",
      "................",
      "................",
      "................"
    ]
  },
  '%': {
    id: '%', name: 'ALPINE WIND ANEMOMETER', walkable: false,
    palette: { p: '#94a3b8', d: '#475569', l: '#f8fafc', b: '#0f172a', s: '#ef4444', t: '#38bdf8' },
    grid: [
      ".......ll.......",
      "..ss...pp...tt..",
      ".sssppppppppttt.",
      "..ss...pp...tt..",
      ".......dd.......",
      ".......pp.......",
      "......lppd......",
      ".......pp.......",
      ".......pp.......",
      ".......pp.......",
      "......pppp......",
      ".....ppddpp.....",
      "....dddddddd....",
      "...dddddddddd...",
      "................",
      "................"
    ]
  },
  '?': {
    id: '?', name: 'AMBER SANDSTONE FORGE ANVIL', walkable: false,
    palette: { p: '#78716c', d: '#44403c', l: '#d6d3d1', b: '#1c1917', s: '#f97316', t: '#fde047' },
    grid: [
      "................",
      "......stts......",
      ".......ss.......",
      ".llllllllllllll.",
      "..ppppppppppppp.",
      "...ppppppppppd..",
      "....dddddddd....",
      ".....dddddd.....",
      "......pppp......",
      "......pddp......",
      ".....pppppp.....",
      "....ppddddpp....",
      "...dddddddddd...",
      "................",
      "................",
      "................"
    ]
  },
  '^': {
    id: '^', name: 'POWER GRID TRANSFORMER', walkable: false,
    palette: { p: '#64748b', d: '#334155', l: '#facc15', b: '#0f172a', s: '#38bdf8', t: '#cbd5e1' },
    grid: [
      "....tt....tt....",
      "....ss....ss....",
      "....tt....tt....",
      "...tttttttttt...",
      "..pppppppppppp..",
      "..ptttlllltttd..",
      "..ptttllttttdd..",
      "..pttttlllttdd..",
      "..ptttttllttdd..",
      "..ptttllllttdd..",
      "..ppppppppppdd..",
      "..dddddddddddd..",
      "...dd......dd...",
      "...dd......dd...",
      "................",
      "................"
    ]
  },
  '&': {
    id: '&', name: 'MYSTIC RUNE MONOLITH', walkable: false,
    palette: { p: '#6d28d9', d: '#3b0764', l: '#e879f9', b: '#0f172a', s: '#38bdf8', t: '#c084fc' },
    grid: [
      "......tttt......",
      ".....tppppt.....",
      "....tppddppt....",
      "....ppllllpp....",
      "....ppdllppp....",
      "...pppplppppd...",
      "...pppssspppd...",
      "...pppplppppd...",
      "...ppdlllpppd...",
      "...ppppppppdd...",
      "...ppddddddpd...",
      "...dddddddddd...",
      "..dddddddddddd..",
      "................",
      "................",
      "................"
    ]
  },
  '(': {
    id: '(', name: 'GIANT RAFFLESIA BLOSSOM', walkable: false,
    palette: { p: '#dc2626', d: '#7f1d1d', l: '#fca5a5', b: '#0f172a', s: '#fde047', t: '#15803d' },
    grid: [
      ".....pppppp.....",
      "...ppplppplpp...",
      "..pplppppppppp..",
      ".pppppddddppppp.",
      ".plppddssddpplp.",
      ".ppppdssssdpppp.",
      ".ppppdssssdpppp.",
      "..pppddssddppd..",
      "..ppplddddlppd..",
      "...ppppppppdd...",
      "....ppddddpp....",
      "..tttddddddttt..",
      ".tttttt..tttttt.",
      "................",
      "................",
      "................"
    ]
  },
  ')': {
    id: ')', name: 'COASTAL HARBOR LIGHTHOUSE', walkable: false,
    palette: { p: '#f8fafc', d: '#dc2626', l: '#fef08a', b: '#0f172a', s: '#38bdf8', t: '#94a3b8' },
    grid: [
      ".......dd.......",
      "......dddd......",
      "....llllslll....",
      "....llllslll....",
      ".....tttttt.....",
      ".....dddddd.....",
      ".....pppppp.....",
      ".....pppppp.....",
      "....dddddddd....",
      "....pppppppp....",
      "....pppppppp....",
      "...dddddddddd...",
      "...pppppppppp...",
      "..tttttttttttt..",
      "................",
      "................"
    ]
  },
  '-': {
    id: '-', name: 'SUNKEN AMMONITE FOSSIL ARCH', walkable: false,
    palette: { p: '#38bdf8', d: '#0e7490', l: '#e0f2fe', b: '#0f172a', s: '#fde68a', t: '#155e75' },
    grid: [
      ".....llllll.....",
      "...llssssssll...",
      "..lsspppppplsl..",
      ".lsspddddppsssl.",
      ".lsdpp....ppssl.",
      ".lsdp..ss..ppsl.",
      ".lsdp.sddp.ppsl.",
      ".lsdp.s..p.ppsl.",
      ".lsdp..ppp.ppdl.",
      "..lsdpppppdddl..",
      "...ttdddddddtt..",
      "..tttttttttttt..",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  _: {
    id: '_', name: 'HYDROTHERMAL BLACK SMOKER', walkable: false,
    palette: { p: '#334155', d: '#1e293b', l: '#94a3b8', b: '#020617', s: '#f97316', t: '#2dd4bf' },
    grid: [
      "....ll....ll....",
      "...lll..lll.....",
      ".....llll.......",
      "......ss........",
      ".....pssp.......",
      ".....pppp.......",
      "....ppddpp......",
      "....pppppp......",
      "...ppddddpp.....",
      "...ppttpppd.....",
      "..ppddddpppd....",
      "..pddddddddd....",
      ".dddddddddddd...",
      "................",
      "................",
      "................"
    ]
  }
};

if (typeof OBSTACLE_DEFS === 'undefined') {
  var OBSTACLE_DEFS = structuredClone(DEFAULT_OBSTACLE_DEFS);
}

function registerObstacles(defsMap) {
  if (!defsMap || typeof defsMap !== 'object') return;
  Object.keys(defsMap).forEach(key => {
    DEFAULT_OBSTACLE_DEFS[key] = defsMap[key];
    if (!OBSTACLE_DEFS[key]) {
      OBSTACLE_DEFS[key] = structuredClone(defsMap[key]);
    }
  });
}

const TILE_BITMAPS = new Proxy({}, {
  get(target, prop) {
    if (prop === '9') {
      return getAnimatedWaterfallGrid();
    }
    if (prop === '*') {
      return getAnimatedCampfireGrid();
    }
    if (OBSTACLE_DEFS && OBSTACLE_DEFS[prop]) {
      return OBSTACLE_DEFS[prop].grid;
    }
    return undefined;
  }
});

const OBSTACLE_FACTS_MAP = {
  G: ["Tall wild grass! Step inside to encounter wild monsters native to this area!", "TALL GRASS", "HABITAT"],
  M: ["Nutrient-rich swamp mud! Step inside the mud to encounter wild wetland monsters!", "SWAMP MUD", "WETLANDS HABITAT"],
  '~': ["Wind-swept desert sand! Step across the loose sand dunes to encounter burrowing desert monsters!", "DESERT SAND", "ARID HABITAT"],
  T: ["Canopy tree! Trees absorb Carbon Dioxide through leaf Stomata and use Chlorophyll to produce Oxygen and glucose!", "CANOPY TREE", "BOTANY"],
  R: ["Solid crag boulder! The Rock Cycle transitions rocks between Igneous, Sedimentary, and Metamorphic states!", "CRAG BOULDER", "GEOLOGY"],
  I: ["Crystalline glacier ice block! Ordinary water ice forms a Hexagonal crystal lattice at 0C!", "GLACIER ICE", "GLACIOLOGY"],
  C: ["Desert saguaro cactus! Succulents store water in thick stems and use spines to minimize transpiration!", "SAGUARO CACTUS", "XEROPHYTE"],
  K: ["Marine reef coral! Coral reefs are built by calcium-carbonate-secreting polyps in symbiosis with algae!", "REEF CORAL", "MARINE ECOLOGY"],
  L: ["Molten lava pool! Underground molten rock is Magma, and once it erupts onto the surface it is Lava!", "MOLTEN LAVA", "VOLCANOLOGY"],
  F: ["Blooming wildflower patch! Angiosperm flowers attract pollinators to produce seeds enclosed within fruit!", "WILDFLOWERS", "BOTANY"],
  B: ["Timber suspension bridge! Structural beams distribute compressive and tensile forces across supports!", "WOODEN BRIDGE", "ENGINEERING"],
  S: ["Geothermal steam geyser! Superheated groundwater rises through volcanic fissures to form hot springs!", "STEAM GEYSER", "GEOTHERMAL"],
  V: ["High-voltage Tesla coil! Alternating magnetic fields induce currents across conductive windings!", "TESLA PYLON", "ELECTROMAGNETISM"],
  U: ["Bioluminescent spore toadstool! Fungi have cell walls made of Chitin and reproduce via spores!", "SPORE TOADSTOOL", "MYCOLOGY"],
  A: ["Astral crystal obelisk! Birefringent crystals split incoming light beams into polarized spectra!", "ASTRAL OBELISK", "OPTICS"],
  N: ["Flickering shadow streetlamp! Dark Matter accounts for ~85% of the universe's mass!", "SHADOW LAMP", "COSMOLOGY"],
  Q: ["Miradouro da Lua cliff spire! Wind and rain erosion carved red clay into lunar hoodoo pinnacles!", "MOON CLIFF SPIRE", "GEOMORPHOLOGY"],
  Y: ["Glowing neon sign! Noble gases ionize and emit vibrant photons when high voltage is applied!", "NEON SIGN", "ATOMIC PHYSICS"],
  J: ["Sakura cherry blossom tree! Cherry trees bloom synchronously in spring in response to temperature!", "CHERRY BLOSSOM", "BOTANY"],
  O: ["Fragrant plum blossom shrub! Plum blossoms bloom in late winter even through frost!", "PLUM BLOSSOM", "BOTANY"],
  Z: ["Great Wall battlement! Ancient builders mixed sticky rice amylopectin mortar with slaked lime!", "GREAT WALL", "ENGINEERING"],
  X: ["Cotai slot machine! Governed by a Pseudo-Random Number Generator (PRNG) and probability laws!", "SLOT MACHINE", "PROBABILITY"],
  g: ["Mongolian Yurt (Ger)! Its circular lattice wall resists fierce steppe winds while retaining heat!", "MONGOLIAN YURT", "ARCHITECTURE"],
  k: ["Breathable clay Onggi jars of Kimchi! Micropores allow CO2 from Lactobacillus fermentation to escape!", "KIMCHI ONGGI JARS", "MICROBIOLOGY"],
  c: ["Royal Clock Tower! Pendulum clocks keep time using simple harmonic motion!", "CLOCK TOWER", "MECHANICS"],
  i: ["Celtic Stone Cross! Carved from sandstone and granite with geometric knotwork and solar rings!", "CELTIC CROSS", "ARCHAEOLOGY"],
  e: ["Eiffel Puddled-Iron Spire! Curved lattice trusses convert horizontal wind shear into compression!", "EIFFEL SPIRE", "ENGINEERING"],
  x: ["Alpine Timber-Frame Chalet! Steeply pitched roofs prevent heavy winter snow accumulation!", "TIMBER CHALET", "ARCHITECTURE"],
  w: ["La Mancha Windmill! Sails convert kinetic wind energy into rotational mechanical torque!", "WINDMILL", "PHYSICS"],
  z: ["Portuguese Azulejo Tile Arch! Tin-glazed ceramic tiles reflect solar radiation and resist humidity!", "AZULEJO ARCH", "MATERIALS"],
  u: ["Juche Monolith Tower! Carved from stacked granite blocks, monumental obelisks rely on a wide base to lower their center of gravity!", "MONOLITH TOWER", "STATICS"],
  n: ["Dutch Polder Tulip Bed & Canal Mill! Polders reclaim low-lying land from the sea using dikes and wind-powered Archimedes screw pumps!", "POLDER TULIPS", "HYDROLOGY"],
  b: ["Brussels Atomium Sphere! Modeled after an Iron (Fe) unit crystal cell magnified 165 billion times in a body-centered cubic lattice!", "ATOMIUM SPHERE", "CRYSTALLOGRAPHY"],
  m: ["Canadian Sugar Maple Tree! During spring thaws, positive sap pressure pushes sucrose-rich xylem sap upward to be boiled into maple syrup!", "SUGAR MAPLE", "BOTANY"],
  s: ["Copper Liberty Torch Statue! Exposed copper oxidizes over decades with atmospheric carbon dioxide and water to form a protective green patina!", "COPPER STATUE", "CHEMISTRY"],
  f: ["Mesoamerican Stepped Pyramid! Built in alignment with the vernal and autumnal equinoxes to cast serpent-like solar shadows!", "STEPPED PYRAMID", "ARCHAEOASTRONOMY"],
  a: ["Havana Classic Chrome Cruiser! 1950s internal combustion engines kept running for decades through resourceful mechanical fabrication!", "CLASSIC CRUISER", "THERMODYNAMICS"],
  h: ["Citadelle Laferriere Cannon! Mounted atop northern Haiti's mountain peak, bronze cannons use rapid gunpowder combustion to launch iron spheres!", "CITADELLE CANNON", "BALLISTICS"],
  j: ["Kingston Reggae Sound System Stack! Massive bass reflex speaker cabinets amplify low-frequency acoustic wavelengths!", "SOUND SYSTEM", "ACOUSTICS"],
  q: ["Nassau Pink Conch Shell Monument! Queen conchs precipitate calcium carbonate in a logarithmic spiral shell for marine protection!", "CONCH MONUMENT", "MARINE BIOLOGY"],
  d: ["Santo Domingo Colonial Coral-Limestone Arch! Built from fossilized Pleistocene reef limestone, the oldest cathedral stone in the Americas!", "COLONIAL ARCH", "GEOLOGY"],
  l: ["Caribbean Coconut Palm! Buoyant fibrous husks allow coconut seeds (drupes) to float across ocean currents and colonize tropical islands!", "COCONUT PALM", "ECOLOGY"],
  v: ["Table Mountain Sandstone Bluff! Flat-topped quartzitic sandstone mesas resist wind and water erosion over hundreds of millions of years!", "TABLE MOUNTAIN BLUFF", "GEOLOGY"],
  p: ["African Baobab Tree (Adansonia digitata)! Its spongy, fibrous trunk can store over 100,000 liters of water to survive severe dry seasons!", "BAOBAB TREE", "BOTANY"],
  r: ["Great Zimbabwe Conical Tower! Built from heat-fractured granite blocks stacked in dry-stone courses without a single drop of mortar!", "CONICAL TOWER", "ARCHAEOLOGY"],
  t: ["Basotho Mokorotlo Conical Hut! Thick stone walls and thatched grass roofs provide high thermal mass, keeping interiors cool in summer and warm in winter!", "MOKOROTLO HUT", "THERMODYNAMICS"],
  y: ["Sossusvlei Red Star Dune! Namib desert quartz sands owe their deep red-orange hue to a coating of oxidized iron (hematite) aged over millions of years!", "RED STAR DUNE", "MINERALOGY"],
  o: ["Indian Ocean Dhow Sail! Triangular lateen sails allow traditional wooden vessels to tack upwind using aerodynamic lift across monsoon trade winds!", "DHOW SAIL", "AERODYNAMICS"],
  '1': ["Uluru Arkose Sandstone Monolith (Australia)! Its iron-bearing feldspar minerals oxidize into a glowing rust-red surface!", "ULURU MONOLITH", "GEOLOGY"],
  '2': ["Maori Carved Totem Pou (New Zealand)! Carved from native Totara heartwood rich in natural rot-resistant oils!", "MAORI TOTEM POU", "BOTANY & CULTURE"],
  '3': ["Funafuti Coral Atoll Beacon (Tuvalu)! Ring-shaped coral atolls form as fringing reefs grow upward while volcanic islands subside!", "ATOLL BEACON", "MARINE GEOLOGY"],
  '4': ["Samoan Open-Air Fale (Samoa)! Domed timber roofs lashed with braided coconut sennit rope flex safely during tropical cyclones!", "SAMOAN FALE", "STRUCTURAL ENGINEERING"],
  '5': ["Sleeping Giant Orchid Arch (Fiji)! Tropical epiphytic orchids absorb moisture and nutrients directly from humid air using aerial velamen roots!", "ORCHID ARCH", "BOTANY"],
  '6': ["Ha'amonga 'a Maui Trilithon (Tonga)! Built in the 13th century from three 40-ton coral limestone slabs mortised into upright lintels!", "TONGAN TRILITHON", "ARCHAEOLOGY"],
  '7': ["Mount Yasur Strombolian Crater (Vanuatu)! Regular gas-slug bursts eject incandescent magma bombs along the New Hebrides subduction zone!", "YASUR VOLCANO", "VOLCANOLOGY"],
  '8': ["Solomon Melanesian Prow Canoe (Solomon Islands)! Inlaid with mother-of-pearl nacre, which diffracts light into iridescent colors!", "PROW CANOE", "OPTICS & NAVIGATION"],
  // --- 5 NEW OVERWORLD OBSTACLES ---
  '0': ["Pine trees are gymnosperm conifers whose waxy, needle-shaped leaves reduce water loss and let them photosynthesize year-round in cold climates!", "PINE TREE", "BOTANY • CONIFERS"],
  '9': ["Waterfalls form where a river flows over hard erosion-resistant rock onto softer rock below, carving a deep plunge pool through hydraulic erosion!", "WATERFALL", "GEOLOGY • HYDROLOGY"],
  '*': ["A campfire is an exothermic combustion reaction requiring three things—the Fire Triangle: fuel (wood), heat, and oxygen from the air!", "CAMPFIRE", "CHEMISTRY • COMBUSTION"],
  '!': ["Modern LED street lights use semiconductor diodes to emit bright light using up to 75% less electrical energy than old incandescent bulbs!", "STREET LIGHT", "PHYSICS • OPTICS & LEDS"],
  '#': ["Aerosol spray paint uses pressurized propellant gas inside a sealed can to atomize liquid pigment into a fine mist when the nozzle valve opens!", "GRAFFITI WALL", "PHYSICS • FLUID PRESSURE"],
  // --- 23 NEW AREA-UNIQUE OBSTACLES (CHROMA, AFRICA, SOUTH AMERICA, ANTARCTICA) ---
  '@': ["Aurora Borealis ribbons form 100-300 km above Earth when solar wind electrons excite atmospheric oxygen (green) and nitrogen (violet)!", "AURORA PRISM MONOLITH", "SPACE WEATHER"],
  '$': ["Iron-nickel meteorites preserve Iridium-rich alloys from the early Solar System—the same element found in the worldwide K-Pg dinosaur extinction clay layer!", "METEOR RELIC", "ASTROGEOLOGY"],
  '%': ["A cup anemometer measures wind speed by counting revolutions per minute as moving air pushes against its curved hemispherical cups!", "WIND ANEMOMETER", "METEOROLOGY"],
  '?': ["Blacksmith anvils are forged from high-carbon tool steel so their massive inertia absorbs hammer blows and rebounds kinetic energy back into hot metal!", "FORGE ANVIL", "METALLURGY"],
  '^': ["Electrical transformers use Faraday's Law of Electromagnetic Induction to step voltage up for long-distance power lines and step it safely down for homes!", "GRID TRANSFORMER", "ELECTRICAL ENG."],
  '&': ["Fluorescent minerals absorb invisible ultraviolet photons and immediately re-emit lower-energy visible neon light—a phenomenon called photoluminescence!", "RUNE MONOLITH", "OPTICS & MINERALS"],
  '(': ["Rafflesia arnoldii produces the largest single flower on Earth—over 1 meter wide—and mimics rotting flesh scent to attract carrion-fly pollinators!", "RAFFLESIA BLOSSOM", "TROPICAL BOTANY"],
  ')': ["Lighthouses focus lantern beams through stepped concentric glass Fresnel lenses, projecting guiding light over 30 kilometers across stormy coastlines!", "HARBOR LIGHTHOUSE", "OPTICS & MARITIME"],
  '-': ["Extinct marine Ammonites grew chambered aragonite shells in a logarithmic spiral and regulated underwater buoyancy with gas-filled chambers just like Nautilus!", "AMMONITE FOSSIL", "PALEONTOLOGY"],
  '_': ["Deep-sea hydrothermal vents ('black smokers') superheat mineral-rich water to 400C, fueling chemosynthetic bacteria that thrive with zero sunlight!", "HYDROTHERMAL VENT", "DEEP-SEA ECOLOGY"],
  '=': ["Sibebe Rock in Eswatini is a 3-billion-year-old plutonic granite batholith—the world's second-largest exposed granite monolith!", "SIBEBE GRANITE DOME", "GEOLOGY"],
  '+': ["Ecuador's Mitad del Mundo marks Latitude 0° where Earth's Equatorial bulge puts Mount Chimborazo's peak farthest from the planet's center!", "EQUATOR MONUMENT", "GEODESY"],
  '[': ["Carved from living granite at Machu Picchu, the Inca Intihuatana ('hitching post of the sun') casts no shadow at solar noon on the equinoxes!", "INTIHUATANA STONE", "ARCHAEOASTRONOMY"],
  ']': ["Salar de Uyuni's hexagonal salt polygons form as evaporating brine precipitates cubic Halite (NaCl) crystals over lithium-rich geothermal brines!", "SALT CRYSTAL PILLAR", "CRYSTALLOGRAPHY"],
  '{': ["Paraguay's Itaipu Dam channels 12,600 cubic meters of Parana River water per second through 20 Francis turbines, generating 14 gigawatts of hydroelectricity!", "HYDRO TURBINE", "HYDROELECTRICITY"],
  '}': ["Rapa Nui's volcanic tuff Moai statues (Chile) were carved with basalt tools and 'walked' upright along roads using rocking ropes and center-of-mass physics!", "MOAI STATUE", "ARCHAEOLOGY"],
  ';': ["Patagonia's jagged granite towers like Mount Fitz Roy were sculpted by Pleistocene alpine glaciers grinding softer surrounding rock away!", "GLACIER SPIRE", "GLACIOLOGY"],
  ':': ["Uruguay's famous La Mano ('The Hand') in Punta del Este rises from Atlantic beach quartz sand using steel-reinforced concrete that resists coastal salt spray!", "LA MANO SCULPTURE", "ART & MATERIALS"],
  '<': ["Antarctic geodesic radomes shield satellite antennas from 200 km/h katabatic winds using dielectric fiberglass panels transparent to radio waves!", "POLAR RADOME", "TELECOMMUNICATIONS"],
  '>': ["Ancient glacial icebergs glow deep sapphire blue because compressed ice squeezes out air bubbles and absorbs red wavelengths while scattering blue light!", "BLUE ICEBERG ARCH", "OPTICS & ICE"],
  ',': ["Emperor Penguins huddle together on Weddell Sea pack ice, rotating from the cold rim to the warm center to cut convective heat loss in half!", "EMPEROR PENGUIN", "THERMOREGULATION"],
  '|': ["Antarctica's Mount Erebus vents volcanic steam into -40C polar air, instantly freezing vapor into towering hollow ice chimneys called ice fumaroles!", "ICE FUMAROLE", "VOLCANOLOGY"],
  '/': ["Deep ice cores drilled 3.6 km down at Lake Vostok trap ancient air bubbles that preserve Earth's atmospheric CO2 record over the past 800,000 years!", "ICE-CORE DRILL", "PALEOCLIMATOLOGY"]
};

function getObstacleFact(tile) {
  if (tile === 'W') {
    const unlocked = (typeof isSurfUnlocked === 'function') && isSurfUnlocked();
    return [
      unlocked
        ? "Crystal-clear water! SURF is unlocked—step directly onto the water to ride your surfboard!"
        : "Crystal-clear water! Catch 70 Pokemon to unlock North America and the SURF surfboard ability!",
      "WATER'S EDGE",
      "HYDROLOGY"
    ];
  }
  return OBSTACLE_FACTS_MAP[tile] || null;
}

/********************************************************************
 * 27 FLORA / PLANT / RURAL OBSTACLES & 8 CORAL OBSTACLES
 * Registered directly into OBSTACLE_DEFS + OBSTACLE_FACTS_MAP
 ********************************************************************/
registerObstacles({
  // --- 20 ORIGINAL FLOWERS & PLANTS ---
  'α': {
    id: 'α', name: 'ROSE', walkable: true,
    palette: { p: '#e11d48', d: '#881337', l: '#fda4af', b: '#14532d', s: '#22c55e', t: '#15803d' },
    grid: ["................","......lpl.......",".....lpppd......","....lpdpppd.....","....ppdpppd.....",".....dpddd......","......ddd.......",".......t........",".....ssb........","....sssbs.......",".......bs.......",".......b........","......sbt.......",".......b........","......bbb.......","................"]
  },
  'β': {
    id: 'β', name: 'CHRYSANTHEMUM', walkable: true,
    palette: { p: '#facc15', d: '#ca8a04', l: '#fef9c3', b: '#14532d', s: '#22c55e', t: '#f59e0b' },
    grid: ["................",".....l.l.l......","...l.plplp.l....","..lplptttplpl...","...ppptttppp....","..lppdtttpppl...","...ppdddddpp....",".....p.d.p......",".......s........",".....ssb........","......sbss......",".......b........",".......b........","......sbs.......","................","................"]
  },
  'γ': {
    id: 'γ', name: 'DANDELION', walkable: true,
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#15803d', s: '#4ade80', t: '#facc15' },
    grid: ["................","......l.l.......","....l.lpl.l.....","...lplplplpl....","...lppplpppl....","....plpdplp.....",".....ddddd......",".......b........",".......b........",".....s.b.s......","....ss.b.ss.....","...ss..b..ss....","....s..b..s.....","......bbb.......","................","................"]
  },
  'δ': {
    id: 'δ', name: 'DAISY', walkable: true,
    palette: { p: '#ffffff', d: '#cbd5e1', l: '#f8fafc', b: '#15803d', s: '#22c55e', t: '#facc15' },
    grid: ["................","......pp........","....p.pp.p......","...pppttppl.....","..pppttttppp....","...pppttppl.....","....d.dd.d......","......dd........",".......b........","......sbs.......",".....ssb........",".......bs.......",".......b........","......sbs.......","................","................"]
  },
  'ε': {
    id: 'ε', name: 'DAFFODIL', walkable: true,
    palette: { p: '#fde047', d: '#ca8a04', l: '#fef9c3', b: '#15803d', s: '#22c55e', t: '#f97316' },
    grid: ["................","......ll........","....l.pp.l......","...pppttppl.....","..pppttttppl....","...ppdttdpp.....","....d.dd.d......",".......s........",".....s.b........",".....s.b.s......","......sb.s......","......sb........",".......b........","......bbb.......","................","................"]
  },
  'ζ': {
    id: 'ζ', name: 'NARCISSUS', walkable: true,
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#14532d', s: '#22c55e', t: '#facc15' },
    grid: ["................","......ll........","....l.pp.l......","...pppttppl.....","..ppptdttppp....","...pppttppl.....","....d.dd.d......",".......s........","....s..b..s.....","....s..b..s.....",".....s.b.s......","......sbs.......",".......b........","......bbb.......","................","................"]
  },
  'η': {
    id: 'η', name: 'LOTUS', walkable: true,
    palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', b: '#14532d', s: '#16a34a', t: '#fde047' },
    grid: ["................","................",".......l........",".....l.p.l......","....lppppp......","...lppptppd.....","..lpppptpppd....","...dppppppd.....","....dddddd......","..ssssssssss....",".ssssbsssssss...",".ssssssssssss...","..bbbbbbbbbb....","................","................","................"]
  },
  'θ': {
    id: 'θ', name: 'WATER LILY', walkable: true,
    palette: { p: '#ffffff', d: '#f472b6', l: '#fce7f3', b: '#065f46', s: '#10b981', t: '#facc15' },
    grid: ["................","................","................","......lpl.......",".....lptpl......","....lppdppd.....",".....ddddd......","...sssssssss....","..sssssssssss...",".ssssssbssssss..",".ssssss.ssssss..","..sssssssssss...","...bbbbbbbbb....","................","................","................"]
  },
  'ι': {
    id: 'ι', name: 'ALOE VERA', walkable: false,
    palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#14532d', s: '#4ade80', t: '#bbf7d0' },
    grid: ["................",".......l........","......lpl.......","...l..lpd..l....","...lp.lpd.pl....","..lpp.lpd.ppl...","..lpd.lpd.dpd...",".l.pd.ppd.dp.l..",".lppd.ppd.dppd..","..ppd.ppd.dpp...","...pd.ppd.dp....","...ppppppppp....","....ddddddd.....",".....bbbbb......","................","................"]
  },
  'κ': {
    id: 'κ', name: 'LAVENDER', walkable: true,
    palette: { p: '#a855f7', d: '#6b21a8', l: '#e9d5ff', b: '#14532d', s: '#22c55e', t: '#c084fc' },
    grid: ["................","....l.....l.....","...lpd...lpd....","...lpd.l.lpd....","...tpd.lp.pd....","....pd.tpd......","....p..tpd......","....s..pd.......","....s..s...s....","....b..s..s.....","....bs.b.s......",".....b.b.b......",".....bsbsb......","......bbb.......","................","................"]
  },
  'λ': {
    id: 'λ', name: 'SPRUCE TREE', walkable: false,
    palette: { p: '#15803d', d: '#052e16', l: '#4ade80', b: '#451a03', s: '#166534', t: '#78350f' },
    grid: [".......l........","......lpd.......",".....lppdd......","......lpd.......","....llppddd.....","...llpppdddd....",".....lppdd......","...llppppddd....","..llpppppdddd...","....llppddd.....","..llppppppddd...",".llpppppppdddd..","......ttb.......","......ttb.......",".....bbbbb......","................"]
  },
  'μ': {
    id: 'μ', name: 'FIR TREE', walkable: false,
    palette: { p: '#0f766e', d: '#042f2e', l: '#2dd4bf', b: '#451a03', s: '#115e59', t: '#78350f' },
    grid: [".......l........","......lpd.......",".....lppdd......","....lpppddd.....",".....lppdd......","...llppppddd....","..llpppppdddd...","....lpppddd.....","..llppppppddd...",".llpppppppdddd..","..dddddddddddd..","......ttb.......","......ttb.......","......ttb.......",".....bbbbb......","................"]
  },
  'ν': {
    id: 'ν', name: 'TULIP', walkable: true,
    palette: { p: '#ef4444', d: '#991b1b', l: '#fca5a5', b: '#14532d', s: '#22c55e', t: '#facc15' },
    grid: ["................",".....l...l......","....lpl.lpd.....","....lppppp......","....lppppd......","....lppppd......",".....dppd.......","......dd........",".......s........",".....s.b.s......",".....s.b.s......","......sbs.......","......sbs.......",".......b........","......bbb.......","................"]
  },
  'ξ': {
    id: 'ξ', name: 'SUNFLOWER', walkable: true,
    palette: { p: '#facc15', d: '#ca8a04', l: '#fef08a', b: '#451a03', s: '#22c55e', t: '#78350f' },
    grid: [".....lplpl......","...llpppppll....","..lppbbbbbppd...","..lpbbtttbbpd...","..lpbbtttbbpd...","..lppbbbbbppd...","...ddpppppdd....",".....ddddd......",".......s........",".....sss........","......ss.s......",".......ss.......",".......s........","......sss.......","................","................"]
  },
  'ο': {
    id: 'ο', name: 'HIBISCUS', walkable: true,
    palette: { p: '#f43f5e', d: '#9f1239', l: '#fda4af', b: '#14532d', s: '#16a34a', t: '#fde047' },
    grid: ["................","....ll...ll.....","...lpp...ppd....","..lpppl.lpppd...","..lppptttpppd...","...ppptttppd....","....ddtttdd.....","...lpp...ppd....","....dd.s.dd.....","......sbs.......",".....ssb........",".......bs.......",".......b........","......bbb.......","................","................"]
  },
  'π': {
    id: 'π', name: 'ORCHID', walkable: true,
    palette: { p: '#d946ef', d: '#86198f', l: '#f5d0fe', b: '#14532d', s: '#22c55e', t: '#facc15' },
    grid: ["................","......lpl.......","...ll.lpd.ll....","..lppplpdpppd...","...ppptttppd....","....ddtttdd.....",".....lpppd......","......ddd.......",".......s........",".....s.b........","......sb.s......",".......bs.......",".......b........","......bbb.......","................","................"]
  },
  'ρ': {
    id: 'ρ', name: 'BAMBOO', walkable: false,
    palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#052e16', s: '#4ade80', t: '#166534' },
    grid: ["....lpd..lpd....","....lpd..lpd....","..sslpd..lpdss..","....bbb..bbb....","....lpd..lpd....","....lpd..lpd....","....lpdsslpds...","....bbb..bbb....","....lpd..lpd....","..sslpd..lpd....","....lpd..lpd....","....bbb..bbb....","....lpd..lpd....","....lpd..lpd....","...bbbbb.bbbb...","................"]
  },
  'σ': {
    id: 'σ', name: 'FERN', walkable: true,
    palette: { p: '#16a34a', d: '#14532d', l: '#4ade80', b: '#052e16', s: '#22c55e', t: '#86efac' },
    grid: ["................",".......l........",".....l.p.l......","....lp.p.pd.....","...lpp.p.ppd....","..l.pp.p.pp.d...","..lp.p.p.p.pd...",".l.p.p.p.p.p.d..","..lp.p.p.p.pd...","...p.p.p.p.p....","....pp.p.pp.....",".....ddpdd......","......bbb.......","................","................","................"]
  },
  'υ': {
    id: 'υ', name: 'SAKURA TREE', walkable: false,
    palette: { p: '#f472b6', d: '#be185d', l: '#fbcfe8', b: '#451a03', s: '#f9a8d4', t: '#78350f' },
    grid: [".....lllll......","...llsssssll....","..lsspppppssd...",".lsspppppppssd..",".lpppppppppppd..",".dppppppppppdd..","..ddpppppppdd...","...ddddttddd....","......ttb.......","......ttb.......","......ttb.......",".....tttb.......","....bbbbbb......","..l........s....","................","................"]
  },

  // --- 7 NEW TREES, FLOWERS & RURAL OBSTACLES ---
  'φ': {
    id: 'φ', name: 'GINKGO TREE', walkable: false,
    palette: { p: '#facc15', d: '#ca8a04', l: '#fef9c3', b: '#451a03', s: '#eab308', t: '#78350f' },
    grid: [".....lllll......","...llpppppll....","..lpppssspppd...",".lpppssppppspd..",".lpppppppppppd..",".sppppppppppdd..","..ddpppspppdd...","...ddddttddd....","......ttb.......","......ttb.......","......ttb.......",".....tttb.......","....bbbbbb......","..l..p....s..l..","................","................"]
  },
  'χ': {
    id: 'χ', name: 'OAK TREE', walkable: false,
    palette: { p: '#15803d', d: '#14532d', l: '#4ade80', b: '#451a03', s: '#22c55e', t: '#78350f' },
    grid: ["....lllllll.....","..llsssssssll...",".lsspppppppssd..",".lsppppppppppd..",".ppppppppppppd..",".dppppppppppdd..","..ddpppppppdd...","....ddtttbdd....",".....ttttb......",".....ttttb......",".....ttttb......","....ttttttb.....","...bbbbbbbbb....","................","................","................"]
  },
  'ψ': {
    id: 'ψ', name: 'ELM TREE', walkable: false,
    palette: { p: '#16a34a', d: '#065f46', l: '#86efac', b: '#451a03', s: '#22c55e', t: '#78350f' },
    grid: ["...lllllllll....",".llsssssssssll..","lsspppppppppssd.","lpppppppppppppd.",".dpppppppppppdd.","..ddppppppppdd..","...dddtttbddd...",".....tt.tb......","......ttb.......","......ttb.......","......ttb.......",".....tttb.......","....bbbbbb......","................","................","................"]
  },
  'ω': {
    id: 'ω', name: 'BIRCH TREE', walkable: false,
    palette: { p: '#84cc16', d: '#4d7c0f', l: '#fef08a', b: '#0f172a', s: '#f8fafc', t: '#cbd5e1' },
    grid: [".....lllll......","...llpppppll....","..lpppppppppd...",".lpppppppppppd..",".ppppppppppppd..","..dpppppppppdd..","...dddsssddd....","......sbs.......","......sts.......","......bss.......","......stb.......","......sbs.......",".....stbst......","....bbbbbbb.....","................","................"]
  },
  'Φ': {
    id: 'Φ', name: 'DESERT ROSE', walkable: false,
    palette: { p: '#f43f5e', d: '#9f1239', l: '#fbcfe8', b: '#451a03', s: '#22c55e', t: '#a16207' },
    grid: ["................","....lpl..lpl....","...lppd..lppd...","..s.dd....dd.s..","..ss..lpl...ss..","...s.lpppd..s...",".....tdddt......",".....ttttb......","....ttttttb.....","...ttttttttb....","...ttttttttb....","....tbbbbbt.....",".....bbbbb......","................","................","................"]
  },
  'Ψ': {
    id: 'Ψ', name: 'THISTLE', walkable: true,
    palette: { p: '#a855f7', d: '#6b21a8', l: '#e9d5ff', b: '#14532d', s: '#22c55e', t: '#15803d' },
    grid: ["................",".....l.l.l......","....lplplpd.....","....ppppppd.....",".....tpppt......","....sttttts.....",".....ttbtt......","...s..tbt..s....","..ss..tbt..ss...","...st.tbt.ts....","....s.tbt.s.....","......tbt.......",".....stbts......","......bbb.......","................","................"]
  },
  'Ω': {
    id: 'Ω', name: 'HAYSTACK', walkable: false,
    palette: { p: '#eab308', d: '#a16207', l: '#fef08a', b: '#451a03', s: '#facc15', t: '#ca8a04' },
    grid: ["................","................",".....lllll......","...llsssssll....","..lsspppppppd...",".lssppptpppppd..",".lsppptppppppd..",".ppptppppptppd..",".pppppdtpppppd..",".dtppppppptppd..",".ddppppppppddd..","..ddddddddddd...","...bbbbbbbbb....","................","................","................"]
  },

  // --- 8 CORAL TYPES ---
  'Α': {
    id: 'Α', name: 'BRANCHING CORAL', walkable: false,
    palette: { p: '#fb7185', d: '#be123c', l: '#fecdd3', b: '#4c0519', s: '#f43f5e', t: '#fda4af' },
    grid: ["..l.....l....l..","..lp...lpd..lpd.","..lpd..lpd..lp..","...lpd.lpd.lpd..","....lpd.pd.pd...","..l..lpdpppd....","..lp..ppppp..l..","...lpdppppp.lpd.","....ppppppplpd..",".....pppppddd...",".....ppppp......","......ppd.......",".....ddddd......","....bbbbbbb.....","................","................"]
  },
  'Β': {
    id: 'Β', name: 'MASSIVE BRAIN CORAL', walkable: false,
    palette: { p: '#eab308', d: '#854d0e', l: '#fef08a', b: '#422006', s: '#ca8a04', t: '#fde047' },
    grid: ["................","................",".....lllll......","...llpppppdd....","..lpdppdpdppd...",".lpddppdppddpd..",".lpppdpppdpppd..",".lpdppddppdppd..",".lppdpppppddpd..",".dpddppdppddpd..","..ddpppppppdd...","...ddddddddd....","....bbbbbbb.....","................","................","................"]
  },
  'Γ': {
    id: 'Γ', name: 'PILLAR CORAL', walkable: false,
    palette: { p: '#d97706', d: '#78350f', l: '#fde68a', b: '#451a03', s: '#f59e0b', t: '#b45309' },
    grid: ["......ll........",".....lppd.......","..ll.lppd..ll...",".lppdlppd.lppd..",".lppdlppd.lppd..",".lppdlppd.lppd..",".lppdlppd.lppd..",".lppdlppd.lppd..",".lppdlppd.lppd..",".lppdlppd.lppd..",".lppdlppd.lppd..",".dppddppdddppd..","..ddddddddddd...","...bbbbbbbbb....","................","................"]
  },
  'Δ': {
    id: 'Δ', name: 'TABLE PLATING CORAL', walkable: false,
    palette: { p: '#2dd4bf', d: '#0f766e', l: '#99f6e4', b: '#134e4a', s: '#14b8a6', t: '#5eead4' },
    grid: ["................","................","................","..llllllllllll..",".llppppppppppdd.",".dppppppppppppd.","..dddddddddddd..",".....dddddd.....","......lppd......","......lppd......","......lppd......",".....ddppdd.....","....bbbbbbbb....","................","................","................"]
  },
  'Ε': {
    id: 'Ε', name: 'ENCRUSTING CORAL', walkable: true,
    palette: { p: '#a855f7', d: '#581c87', l: '#e9d5ff', b: '#334155', s: '#c084fc', t: '#64748b' },
    grid: ["................","................","................","................",".....lllll......","...llpppppdd....","..lpppssspppd...",".ltpppppppppdt..",".ttdpppppppddt..",".ttttddddddttt..",".ttttttttttttt..","..bbbbbbbbbbb...","................","................","................","................"]
  },
  'Ζ': {
    id: 'Ζ', name: 'FOLIOSE LEAFY CORAL', walkable: false,
    palette: { p: '#f97316', d: '#9a3412', l: '#fed7aa', b: '#431407', s: '#fb923c', t: '#ea580c' },
    grid: ["................","...lll....lll...","..lpppd..lpppd..",".lppddd..ddpppd.","..dd.llllll.dd..",".lllppppppllld..","lppddppppddpppd.",".ddd.dddd.dddd..","..lpppppppppd...","...ddpppppdd....",".....ddddd......","......bbb.......","................","................","................","................"]
  },
  'Η': {
    id: 'Η', name: 'SOLITARY MUSHROOM CORAL', walkable: true,
    palette: { p: '#ec4899', d: '#831843', l: '#fbcfe8', b: '#500724', s: '#f472b6', t: '#facc15' },
    grid: ["................","................","................","................","....lllllll.....","..llpdpdpdpdd...",".lpdppptpppdpp..",".lpdpptttppdpd..",".lpdppptpppdpp..","..ddpdpdpdpdd...","....ddddddd.....",".....bbbbb......","................","................","................","................"]
  },
  'Θ': {
    id: 'Θ', name: 'SEA FAN & SEA WHIP', walkable: false,
    palette: { p: '#e11d48', d: '#881337', l: '#fda4af', b: '#4c0519', s: '#facc15', t: '#fb7185' },
    grid: ["...l..l..l..l...","..l.pl.pl.pl.d..",".l.p.p.p.p.p.d..",".lpp.p.p.p.ppd..","..l.ppppppp.d...","..lp.p.p.p.pd...","...lpppppppd....","....d.ppp.d.....",".....dp.pd......","......ppd.......","......ppd.......",".....ddddd......","....bbbbbbb.....","................","................","................"]
  }
});

Object.assign(OBSTACLE_FACTS_MAP, {
  'α': ["Roses have sharp prickles (outgrowths of the epidermis) that deter herbivores while their fragrant petals attract pollinators!", "ROSE", "BOTANY"],
  'β': ["Chrysanthemums are composite flowers made of hundreds of tiny individual florets packed onto a single flower head!", "CHRYSANTHEMUM", "BOTANY"],
  'γ': ["Dandelion seeds use a feathery parachute called a pappus to ride wind currents via separated vortex rings!", "DANDELION", "AERODYNAMICS & BOTANY"],
  'δ': ["Daisies exhibit heliotropism—their flower heads open in morning sunlight and close at night to protect their pollen!", "DAISY", "BOTANY"],
  'ε': ["Daffodils grow from underground bulbs that store starch all winter so they can bloom early in spring!", "DAFFODIL", "BOTANY"],
  'ζ': ["Narcissus flowers contain natural alkaloids like galantamine that protect their bulbs from grazing animals!", "NARCISSUS", "BOTANY"],
  'η': ["Sacred Lotus leaves have microscopic waxy bumps that make water droplets roll off, carrying dirt away—the Lotus Effect!", "LOTUS", "BIOMIMICRY"],
  'θ': ["Water Lilies float thanks to spongy aerenchyma tissue filled with air spaces inside their broad leaves and stems!", "WATER LILY", "AQUATIC BOTANY"],
  'ι': ["Aloe Vera is a succulent that uses CAM photosynthesis—opening its stomata only at night to conserve desert water!", "ALOE VERA", "XEROPHYTE"],
  'κ': ["Lavender produces aromatic essential oils like linalool that attract bees while naturally repelling many insect pests!", "LAVENDER", "BOTANY"],
  'λ': ["Spruce trees have stiff, four-sided needles attached to tiny woody pegs, letting them shed heavy winter snow loads!", "SPRUCE TREE", "FORESTRY"],
  'μ': ["Fir trees grow upright cones that disintegrate right on the branch to disperse winged seeds in the wind!", "FIR TREE", "FORESTRY"],
  'ν': ["Tulip bulbs require a cold winter period (vernalization) before warm spring temperatures trigger their colorful blooms!", "TULIP", "BOTANY"],
  'ξ': ["Sunflower seeds spiral in Fibonacci numbers (34, 55, 89) to pack the maximum number of seeds into the flower head!", "SUNFLOWER", "MATHEMATICS IN NATURE"],
  'ο': ["Tropical Hibiscus flowers feature a prominent staminal column that dusts visiting hummingbirds and butterflies with pollen!", "HIBISCUS", "TROPICAL BOTANY"],
  'π': ["Orchids are one of the largest flowering plant families on Earth, with over 28,000 species adapted to specialized pollinators!", "ORCHID", "BOTANY"],
  'ρ': ["Bamboo is actually a giant woody grass—some species can grow up to 90 centimeters in a single day!", "BAMBOO", "BOTANY"],
  'σ': ["Ferns are ancient vascular plants that reproduce via microscopic spores on the undersides of their fronds instead of seeds!", "FERN", "BOTANY"],
  'υ': ["Sakura cherry blossoms bloom in a brief spring wave driven by accumulated warmth after winter dormancy!", "SAKURA TREE", "PHENOLOGY"],
  'φ': ["Ginkgo biloba is a 'living fossil' tree unchanged for over 200 million years, famous for its fan-shaped golden autumn leaves!", "GINKGO TREE", "PALEOBOTANY"],
  'χ': ["Oak trees produce nutrient-rich acorns and support more insect and wildlife species than almost any other temperate tree!", "OAK TREE", "FOREST ECOLOGY"],
  'ψ': ["Elm trees form iconic vase-shaped canopies with serrated leaves and papery winged seeds dispersed by spring winds!", "ELM TREE", "BOTANY"],
  'ω': ["Silver Birch trees have papery white bark rich in betulin, which reflects harsh winter sunlight to prevent bark cracking!", "BIRCH TREE", "FORESTRY"],
  'Φ': ["Desert Rose (Adenium) stores water in its swollen caudex trunk and blooms with vivid pink trumpet flowers in arid climates!", "DESERT ROSE", "ARID BOTANY"],
  'Ψ': ["Scottish Thistles guard their nectar-rich purple flower heads with spiny bracts—a classic botanical defense!", "THISTLE", "BOTANY"],
  'Ω': ["Haystacks cure and store sun-dried grasses and legumes so livestock have high-energy forage throughout winter!", "HAYSTACK", "AGRICULTURE"],
  'Α': ["Branching Stony Corals (like Acropora and Staghorn) grow tree-like calcium carbonate limbs rapidly to capture sunlight!", "BRANCHING CORAL", "MARINE BIOLOGY"],
  'Β': ["Massive Brain Corals grow slow, dense grooved domes that can survive violent storm waves and live for centuries!", "MASSIVE BRAIN CORAL", "MARINE BIOLOGY"],
  'Γ': ["Pillar Corals form thick vertical columns rising from the reef floor without side branches, waving furry polyps by day!", "PILLAR CORAL", "MARINE BIOLOGY"],
  'Δ': ["Table / Plating Corals spread wide, flat horizontal shelves to maximize sunlight for their symbiotic zooxanthellae algae!", "TABLE CORAL", "MARINE BIOLOGY"],
  'Ε': ["Encrusting Corals grow as thin, hard living veneers that hug and cement existing reef rock against wave erosion!", "ENCRUSTING CORAL", "MARINE BIOLOGY"],
  'Ζ': ["Foliose / Leafy Corals form thin overlapping plates curled like lettuce leaves, creating sheltered crevices for reef fish!", "FOLIOSE CORAL", "MARINE BIOLOGY"],
  'Η': ["Solitary Mushroom Corals are single unattached polyps resting loosely on the seafloor that can slowly inch toward light!", "MUSHROOM CORAL", "MARINE BIOLOGY"],
  'Θ': ["Sea Fans and Sea Whips are soft gorgonian corals with a flexible inner core that bends gracefully in ocean currents!", "SEA FAN & WHIP", "MARINE BIOLOGY"]
});

const FLORA_CORAL_MAP_ASSIGNMENTS = {
  VILLAGE:         ['α', 'δ', 'γ', 'χ'],
  UK:              ['α', 'ε', 'δ', 'Ψ', 'χ'],
  IRELAND:         ['δ', 'γ', 'σ', 'Ψ'],
  FRANCE:          ['κ', 'α', 'ν', 'Ω'],
  NETHERLANDS:     ['ν', 'ε', 'δ', 'Ω'],
  GERMANY:         ['λ', 'μ', 'σ', 'χ', 'ω'],
  SPAIN:           ['ξ', 'α', 'κ', 'Ω'],
  PORTUGAL:        ['κ', 'ο', 'Α', 'Ε'],
  CHINA:           ['β', 'η', 'ρ', 'φ'],
  JAPAN:           ['υ', 'β', 'ζ', 'φ', 'Α', 'Θ'],
  TAIWAN:          ['π', 'ρ', 'ο', 'Β', 'Δ'],
  SOUTH_KOREA:     ['ο', 'β', 'φ'],
  MONGOLIA:        ['Ω', 'ω'],
  CANADA:          ['λ', 'μ', 'ω', 'ψ'],
  USA:             ['ξ', 'λ', 'χ', 'ψ', 'Ω'],
  MEXICO:          ['ι', 'ξ', 'ο', 'Φ'],
  NAMIBIA:         ['ι', 'Φ'],
  BOTSWANA:        ['η', 'θ', 'σ'],
  SOUTH_AFRICA:    ['ι', 'α', 'σ', 'Φ'],
  MOZAMBIQUE:      ['Α', 'Β', 'Γ', 'Θ'],
  AUSTRALIA:       ['Α', 'Β', 'Δ', 'Ζ', 'Θ'],
  FIJI:            ['π', 'ο', 'Α', 'Γ', 'Η', 'Θ'],
  SAMOA:           ['ο', 'σ', 'Β', 'Δ', 'Ζ'],
  TUVALU:          ['Α', 'Δ', 'Ε', 'Η'],
  SOLOMON_ISLANDS: ['Γ', 'Ζ', 'Η', 'Θ'],
  TONGA:           ['Β', 'Γ', 'Ε', 'Θ'],
  NEW_ZEALAND:     ['σ', 'μ', 'λ'],
  ECUADOR:         ['π', 'η', 'σ'],
  PERU:            ['π', 'σ', 'ι'],
  PARAGUAY:        ['η', 'θ', 'σ'],
  ARGENTINA:       ['Ω', 'ψ']
};

function injectFloraAndCoralsIntoMaps() {
  if (typeof WORLD_MAPS === 'undefined' || !WORLD_MAPS) return;
  const coralSet = new Set(['Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ζ', 'Η', 'Θ']);

  Object.entries(FLORA_CORAL_MAP_ASSIGNMENTS).forEach(([mapId, tiles]) => {
    const mapObj = WORLD_MAPS[mapId];
    if (!mapObj || !Array.isArray(mapObj.rows) || mapObj._floraCoralsInjected) return;
    mapObj._floraCoralsInjected = true;

    const grid = mapObj.rows.map(r => r.split(''));
    const numRows = grid.length;
    const numCols = grid[0] ? grid[0].length : 28;
    const npcs = Array.isArray(mapObj.npcs) ? mapObj.npcs : [];
    const pokeNpcs = Array.isArray(mapObj.pokeNpcs) ? mapObj.pokeNpcs : [];

    const landSpots = [];
    const waterSpots = [];
    for (let r = 2; r < numRows - 2; r++) {
      for (let c = 2; c < numCols - 2; c++) {
        if (c >= 10 && c <= 17 && r >= 4 && r <= 12) continue;
        if (npcs.some(n => n.x === c && n.y === r)) continue;
        if (pokeNpcs.some(p => p.x === c && p.y === r)) continue;
        const ch = grid[r][c];
        if (ch === '.' && ((r + c) % 3 === 0)) {
          landSpots.push([r, c]);
        } else if (ch === 'W' && ((r + c) % 4 === 0)) {
          waterSpots.push([r, c]);
        }
      }
    }

    tiles.forEach((tileCh, idx) => {
      const isCoral = coralSet.has(tileCh);
      const pool = (isCoral && waterSpots.length > 0) ? waterSpots : landSpots;
      for (let k = 0; k < 2 && pool.length > 0; k++) {
        const pickIdx = (idx * 5 + k * 7) % pool.length;
        const [rr, cc] = pool.splice(pickIdx, 1)[0];
        grid[rr][cc] = tileCh;
      }
    });

    mapObj.rows = grid.map(row => row.join(''));
  });
}

window.addEventListener('DOMContentLoaded', injectFloraAndCoralsIntoMaps);
window.addEventListener('load', injectFloraAndCoralsIntoMaps);