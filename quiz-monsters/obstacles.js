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
      "................",
      "................",
      ".....llttttt....",
      "...ddlllttttt...",
      "...dllllttttt...",
      "..dllllttttttt..",
      "..dlllbltttttt..",
      "..llllbbttbttt..",
      "..llbllbtbtttt..",
      "..llbbbbtbtttt..",
      "...lllbbbbtttt..",
      "....llbbbbtt....",
      "......bbbb......",
      ".....bbbbbb.....",
      ".....bbbbbb.....",
      "................"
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