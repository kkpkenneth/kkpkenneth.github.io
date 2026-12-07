/********************************************************************
 * regions.js
 * Module 2/3: World Region Landmark Obstacles (East Asia, West Europe,
 * North America & Caribbean, Southern Africa, Oceania) & Fallback
 * Collision Set
 ********************************************************************/

registerObstacles({
  Y: {
    id: 'Y', name: 'NEON BILLBOARD SIGN', walkable: false,
    palette: { p: '#f43f5e', d: '#1e1b4b', l: '#38bdf8', b: '#0f172a', s: '#fde047', t: '#a855f7' },
    grid: [
      ".bbbbbbbbbbbbbb.",
      "bttttttttttttttb",
      "btddddddddddddtb",
      "btdppssllssppdtb",
      "btdpddddddddpdtb",
      "btdpllspspllpdtb",
      "btdpddddddddpdtb",
      "btdppssllssppdtb",
      "btddddddddddddtb",
      "bttttttttttttttb",
      ".bbbbbbbbbbbbbb.",
      "....bb....bb....",
      "....bb....bb....",
      "....bb....bb....",
      "...bbbb..bbbb...",
      "................"
    ]
  },
  J: {
    id: 'J', name: 'CHERRY BLOSSOM TREE', walkable: false,
    palette: { p: '#f472b6', d: '#db2777', l: '#fbcfe8', b: '#451a03', s: '#be185d', t: '#fdf2f8' },
    grid: [
      "................",
      ".....llttttt....",
      "...ddlllttppt...",
      "..dllllttppttt..",
      "..dlllblpppppt..",
      "..llllbppbbppt..",
      "..llbllbpbpptt..",
      "...lllbbbbppt...",
      "....llbbbbtt....",
      "......bbbb......",
      ".....bbbbbb.....",
      ".....bbbbbb..l..",
      "..l.........ll..",
      "................",
      "................",
      "................"
    ]
  },
  O: {
    id: 'O', name: 'PLUM BLOSSOM SHRUB', walkable: false,
    palette: { p: '#e11d48', d: '#9f1239', l: '#fda4af', b: '#292524', s: '#fde047', t: '#fff1f2' },
    grid: [
      "................",
      "....pp....pp....",
      "...pspp..ppsp...",
      "....pp.bb.pp....",
      "..ll..bbbb..ll..",
      ".lsllbb..bbllsl.",
      "..llbb.pp.bbll..",
      "....bbpspb.bb...",
      "...bb..pp...bb..",
      "...bb......bb...",
      "....bbbbbbbb....",
      "......bbbb......",
      ".....bbbbbb.....",
      "....bbbbbbbb....",
      "................",
      "................"
    ]
  },
  Z: {
    id: 'Z', name: 'GREAT WALL BATTLEMENT', walkable: false,
    palette: { p: '#78716c', d: '#44403c', l: '#d6d3d1', b: '#1c1917', s: '#dc2626', t: '#a8a29e' },
    grid: [
      "bbbb..bbbb..bbbb",
      "bllb..bllb..bllb",
      "bppb..bppb..bppb",
      "bbbbbbbbbbbbbbbb",
      "bllllllllllllllb",
      "bpppbppppppbpppb",
      "bddddddddddddddb",
      "bbbbbbbbbbbbbbbb",
      "bpppbppppppbpppb",
      "bpppbpsssspbpppb",
      "bddddbsbbsbddddb",
      "bbbbbbbsbsbbbbbb",
      "bppppppbbppppppb",
      "bddddddddddddddb",
      "bbbbbbbbbbbbbbbb",
      "................"
    ]
  },
  X: {
    id: 'X', name: 'CASINO SLOT MACHINE', walkable: false,
    palette: { p: '#eab308', d: '#a16207', l: '#fef08a', b: '#0f172a', s: '#ef4444', t: '#ffffff' },
    grid: [
      "....bbbbbbbb....",
      "...bllllllllb...",
      "..bbssssssssbb..",
      "..bppppppppppb..",
      "..bpbbbbbbbbpb..",
      "..bpbtstststpb..",
      "..bpbsstststpb..",
      "..bpbbbbbbbbpb..",
      "..bppppppppppb.s",
      "..bpddddddddpb.b",
      "..bpbbbbbbbbpb.b",
      "..bppppppppppbbb",
      "..bddddddddddb..",
      "..bbbbbbbbbbbb..",
      "................",
      "................"
    ]
  },
  g: {
    id: 'g', name: 'MONGOLIAN YURT (GER)', walkable: false,
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#38bdf8', b: '#0f172a', s: '#dc2626', t: '#f59e0b' },
    grid: [
      "......bbbb......",
      "....bbssssbb....",
      "...bssttttssb...",
      "..bppppppppppb..",
      ".bppppppppppppb.",
      "bllllllllllllllb",
      "bppppppppppppppb",
      "bpdpdpbbbbpdpdpb",
      "bpdpppbsbspppdpb",
      "bpdpdpbstsbpdpdb",
      "bpdpppbsbspppdpb",
      "bdddddbbbbdddddb",
      ".bbbbbbbbbbbbbb.",
      "................",
      "................",
      "................"
    ]
  },
  k: {
    id: 'k', name: 'JARS OF KIMCHI (ONGGI)', walkable: false,
    palette: { p: '#78350f', d: '#451a03', l: '#b45309', b: '#0f172a', s: '#dc2626', t: '#fde68a' },
    grid: [
      "................",
      "...bbbb..bbbb...",
      "..bddddbbddddb..",
      "...bbbb..bbbb...",
      "..bllppbbllppb..",
      ".blllpppblllpppb",
      ".blpppppbllppppb",
      ".bppddddbppddddb",
      "..bpddddbbpddddb",
      "..bddddddbdddddb",
      "...bbbbbbbbbbbb.",
      "....ssssssssss..",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  c: {
    id: 'c', name: 'ROYAL CLOCK TOWER (UK)', walkable: false,
    palette: { p: '#d97706', d: '#78350f', l: '#fef3c7', b: '#0f172a', s: '#ffffff', t: '#eab308' },
    grid: [
      ".......bb.......",
      "......bllb......",
      ".....blpplb.....",
      "....bbbbbbbb....",
      "....bppssppb....",
      "...bbpsbbspbb...",
      "...bppssssppb...",
      "...bppppppppb...",
      "...bpddddddb....",
      "...bppppppppb...",
      "...bpddddddb....",
      "...bppppppppb...",
      "..bbddddddddbb..",
      "..bppppppppppb..",
      "..bbbbbbbbbbbb..",
      "................"
    ]
  },
  i: {
    id: 'i', name: 'CELTIC STONE CROSS (IRELAND)', walkable: false,
    palette: { p: '#94a3b8', d: '#475569', l: '#e2e8f0', b: '#0f172a', s: '#22c55e', t: '#64748b' },
    grid: [
      "......bbbb......",
      ".....bllllb.....",
      "....bbppppbb....",
      "...bllpbbpllb...",
      "..bbppppppppbb..",
      "..bllpbssbpllb..",
      "...bbppppppbb...",
      "....bllppllb....",
      ".....bppppb.....",
      ".....bpddpb.....",
      ".....bppppb.....",
      "....bbpddpbb....",
      "...bssssssssb...",
      "..bbbbbbbbbbbb..",
      "................",
      "................"
    ]
  },
  e: {
    id: 'e', name: 'EIFFEL IRON SPIRE (FRANCE)', walkable: false,
    palette: { p: '#78716c', d: '#44403c', l: '#fde047', b: '#1c1917', s: '#f59e0b', t: '#d6d3d1' },
    grid: [
      ".......ll.......",
      ".......bb.......",
      "......bppb......",
      "......bddb......",
      ".....bppppb.....",
      ".....bbbbbb.....",
      "....bpddddpb....",
      "....bppppppb....",
      "...bbbbbbbbbb...",
      "...bppddddppb...",
      "..bbppppppppbb..",
      "..bppbbbbbbppb..",
      ".bbppb....bppbb.",
      ".bppp......pppb.",
      "bbbbb......bbbbb",
      "................"
    ]
  },
  x: {
    id: 'x', name: 'ALPINE TIMBER CHALET (GERMANY)', walkable: false,
    palette: { p: '#f8fafc', d: '#78350f', l: '#dc2626', b: '#0f172a', s: '#38bdf8', t: '#fde047' },
    grid: [
      "......bbbb......",
      "....bbllllbb....",
      "...bllllllllb...",
      "..bllllllllllb..",
      ".bbbbbbbbbbbbbb.",
      "..bpddppppddpb..",
      "..bdppdppdppdb..",
      "..bppddssddppb..",
      "..bddddssddddb..",
      "..bpddppppddpb..",
      "..bdppddddppdb..",
      "..bppddttddppb..",
      "..bddddddddddb..",
      "..bbbbbbbbbbbb..",
      "................",
      "................"
    ]
  },
  w: {
    id: 'w', name: 'LA MANCHA WINDMILL (SPAIN)', walkable: false,
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#92400e', b: '#0f172a', s: '#38bdf8', t: '#dc2626' },
    grid: [
      ".ll..........ll.",
      "..ll..bbbb..ll..",
      "...llbttttbll...",
      "....lbttttbl....",
      ".....bbllbb.....",
      "....llbpplll....",
      "...ll.pppp.ll...",
      "..ll.pppppp.ll..",
      ".....ppddpp.....",
      "....pppppppp....",
      "....ppddddpp....",
      "....pppbbppp....",
      "....pppbbppp....",
      "...dddddddddd...",
      "...bbbbbbbbbb...",
      "................"
    ]
  },
  z: {
    id: 'z', name: 'AZULEJO TILE ARCH (PORTUGAL)', walkable: false,
    palette: { p: '#2563eb', d: '#1e3a8a', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#facc15' },
    grid: [
      "...bbbbbbbbbb...",
      "..bllllllllllb..",
      ".blppsssssspplb.",
      ".blpsbbbbbbsplb.",
      ".blpsb....bsplb.",
      ".blpsb....bsplb.",
      ".blppb....bpplb.",
      ".bllpb....bpllb.",
      ".blppb....bpplb.",
      ".blpsb....bsplb.",
      ".bllpb....bpllb.",
      ".blttb....bttlb.",
      ".bbbbbbbbbbbbbb.",
      "................",
      "................",
      "................"
    ]
  },
  u: {
    id: 'u', name: 'JUCHE MONOLITH TOWER (NORTH KOREA)', walkable: false,
    palette: { p: '#cbd5e1', d: '#64748b', l: '#ef4444', b: '#0f172a', s: '#facc15', t: '#f8fafc' },
    grid: [
      ".......ss.......",
      "......slls......",
      ".....bllllb.....",
      ".....bllllb.....",
      "......bbbb......",
      ".....bppppb.....",
      ".....bpddpb.....",
      "....bppddppb....",
      "....bppddppb....",
      "....bppppppb....",
      "...bppddddppb...",
      "...bppppppppb...",
      "..bbddddddddbb..",
      "..bppppppppppb..",
      "..bbbbbbbbbbbb..",
      "................"
    ]
  },
  n: {
    id: 'n', name: 'DUTCH TULIP CANAL BED (NETHERLANDS)', walkable: false,
    palette: { p: '#ef4444', d: '#15803d', l: '#facc15', b: '#0f172a', s: '#f472b6', t: '#38bdf8' },
    grid: [
      "................",
      "..p.p..l.l..s.s.",
      ".ppppplllllsssss",
      ".ppppplllllsssss",
      "..ppp..lll..sss.",
      "...d....d....d..",
      "..ddd..ddd..ddd.",
      "..ddd..ddd..ddd.",
      "bbbbbbbbbbbbbbbb",
      "tttttttttttttttt",
      "ttttlllllllltttt",
      "tttttttttttttttt",
      "bbbbbbbbbbbbbbbb",
      "................",
      "................",
      "................"
    ]
  },
  b: {
    id: 'b', name: 'ATOMIUM IRON SPHERE (BELGIUM)', walkable: false,
    palette: { p: '#cbd5e1', d: '#475569', l: '#ffffff', b: '#0f172a', s: '#38bdf8', t: '#94a3b8' },
    grid: [
      "......bbbb......",
      ".....bllllb.....",
      ".....bppppb.....",
      "..bbb..bb..bbb..",
      ".blllb.bb.blllb.",
      ".bpppbbbbbbpppb.",
      "..bbb.bllb.bbb..",
      ".....bppppb.....",
      "....bbddddbb....",
      "...bb..bb..bb...",
      "..bb...bb...bb..",
      ".bbbb..bb..bbbb.",
      ".bpppb.bb.bpppb.",
      "..bbb.bbbb.bbb..",
      ".....bddddb.....",
      "................"
    ]
  },
  m: {
    id: 'm', name: 'CRIMSON SUGAR MAPLE (CANADA)', walkable: false,
    palette: { p: '#dc2626', d: '#991b1b', l: '#f97316', b: '#451a03', s: '#fde047', t: '#ef4444' },
    grid: [
      ".......pp.......",
      ".....pplllp.....",
      "...ddppllllpp...",
      "..ddpppppppppp..",
      ".ddppllssllpppp.",
      ".dppplssssllppp.",
      "..ddppllbbllpp..",
      "...ddppbbbbpp...",
      ".....ppbbbbpp...",
      ".......bbbb.....",
      "......bbbbbb....",
      "......bbbbbb....",
      ".....bbbbbbbb...",
      "................",
      "................",
      "................"
    ]
  },
  s: {
    id: 's', name: 'COPPER LIBERTY TORCH (USA)', walkable: false,
    palette: { p: '#2dd4bf', d: '#0f766e', l: '#fde047', b: '#0f172a', s: '#f97316', t: '#99f6e4' },
    grid: [
      ".......ll.......",
      "......lssl......",
      "......lssl......",
      ".....bbbbbb.....",
      "......bppb......",
      "......bppb......",
      ".....bppppb.....",
      "....bpttttpb....",
      "....bpddddpb....",
      "....bppppppb....",
      "...bbddddddbb...",
      "...bppppppppb...",
      "..bbddddddddbb..",
      "..bbbbbbbbbbbb..",
      "................",
      "................"
    ]
  },
  f: {
    id: 'f', name: 'MESOAMERICAN PYRAMID (MEXICO)', walkable: false,
    palette: { p: '#d97706', d: '#78350f', l: '#fde68a', b: '#1c1917', s: '#dc2626', t: '#b45309' },
    grid: [
      "......bbbb......",
      ".....blsslb.....",
      "....bbbbbbbb....",
      "...bllppppllb...",
      "...bppddddppb...",
      "..bbbbbbbbbbbb..",
      ".bllppppppppllb.",
      ".bppddddddddppb.",
      "bbbbbbbbbbbbbbbb",
      "blllpppppppplllb",
      "bpppddddddddpppb",
      "bbbbbbbbbbbbbbbb",
      "................",
      "................",
      "................",
      "................"
    ]
  },
  a: {
    id: 'a', name: 'HAVANA CHROME CRUISER (CUBA)', walkable: false,
    palette: { p: '#ec4899', d: '#be185d', l: '#e2e8f0', b: '#0f172a', s: '#38bdf8', t: '#fde047' },
    grid: [
      "................",
      "................",
      "....bbbbbbbb....",
      "...bssssssssb...",
      "..bssssssssssb..",
      ".bbbbbbbbbbbbbb.",
      "bppppppppppppppb",
      "btpppppppppppplb",
      "bddddddddddddddb",
      "llllllllllllllll",
      ".bbbbb....bbbbb.",
      ".blllb....blllb.",
      "..bbb......bbb..",
      "................",
      "................",
      "................"
    ]
  },
  h: {
    id: 'h', name: 'CITADELLE FORTRESS CANNON (HAITI)', walkable: false,
    palette: { p: '#334155', d: '#0f172a', l: '#94a3b8', b: '#020617', s: '#b45309', t: '#facc15' },
    grid: [
      "................",
      "................",
      "..bbbb..........",
      ".bllllbbbb......",
      ".bppppppppbbbb..",
      ".bddddddddppppb.",
      "..bbbbbbbbddddb.",
      "....bssssb.bbbb.",
      "...bssssssb.....",
      "..bssssssssb....",
      "..bbll..llbb....",
      ".bblb....blbb...",
      "..bb......bb....",
      "................",
      "................",
      "................"
    ]
  },
  j: {
    id: 'j', name: 'REGGAE SOUND SYSTEM STACK (JAMAICA)', walkable: false,
    palette: { p: '#16a34a', d: '#1e293b', l: '#facc15', b: '#0f172a', s: '#dc2626', t: '#94a3b8' },
    grid: [
      "..bbbbbbbbbbbb..",
      "..bssssssssssb..",
      "..bsbddbbddbsb..",
      "..bsbdtbbtdbsb..",
      "..bssssssssssb..",
      "..bbbbbbbbbbbb..",
      "..bllllllllllb..",
      "..blbddbbddblb..",
      "..blbdtbbtdblb..",
      "..bllllllllllb..",
      "..bbbbbbbbbbbb..",
      "..bppppppppppb..",
      "..bpbbbbbbbbpb..",
      "..bppppppppppb..",
      "..bbbbbbbbbbbb..",
      "................"
    ]
  },
  q: {
    id: 'q', name: 'PINK CONCH SHELL MONUMENT (BAHAMAS)', walkable: false,
    palette: { p: '#f472b6', d: '#db2777', l: '#fce7f3', b: '#0f172a', s: '#fde047', t: '#38bdf8' },
    grid: [
      ".......bb.......",
      ".....bbllbb.....",
      "....bllppllb....",
      "...blppddpplb...",
      "..blppdssdpppb..",
      "..bppdssbsddpb..",
      ".blppdsbbbsdpb..",
      ".bppddssssddppb.",
      ".bpppddddddpppb.",
      "..bppppppppppb..",
      "...bbppppppbb...",
      "....tttttttt....",
      "...bbbbbbbbbb...",
      "................",
      "................",
      "................"
    ]
  },
  d: {
    id: 'd', name: 'COLONIAL CORAL LIMESTONE ARCH (DOMINICAN REP.)', walkable: false,
    palette: { p: '#fde68a', d: '#b45309', l: '#fffbeb', b: '#451a03', s: '#38bdf8', t: '#f59e0b' },
    grid: [
      "......bbbb......",
      ".....bllllb.....",
      "....bbttttbb....",
      "..bbllllllllbb..",
      ".bppppppppppppb.",
      ".bppddddddddppb.",
      ".bppdbbbbbbdppb.",
      ".bppdbssssbdppb.",
      ".bppdbssssbdppb.",
      ".bppdb....bdppb.",
      ".bppdb....bdppb.",
      ".bdddd....ddddb.",
      ".bbbbbbbbbbbbbb.",
      "................",
      "................",
      "................"
    ]
  },
  l: {
    id: 'l', name: 'CARIBBEAN COCONUT PALM', walkable: false,
    palette: { p: '#22c55e', d: '#15803d', l: '#86efac', b: '#78350f', s: '#451a03', t: '#fde047' },
    grid: [
      "....lll..lll....",
      "..llppppppllll..",
      ".llppddddppppll.",
      ".pp..dsssd..ppp.",
      ".....dsssd......",
      "......bbb.......",
      "......bsb.......",
      ".....bbp........",
      ".....bsb........",
      "......bbb.......",
      "......bsb.......",
      "......bbb.......",
      ".....bbbbb......",
      "....ttttttt.....",
      "................",
      "................"
    ]
  },
  v: {
    id: 'v', name: 'TABLE MOUNTAIN SANDSTONE BLUFF (SOUTH AFRICA)', walkable: false,
    palette: { p: '#a8a29e', d: '#57534e', l: '#f5f5f4', b: '#1c1917', s: '#22c55e', t: '#78716c' },
    grid: [
      "................","..bbbbbbbbbbbb..",".bllllllllllllb.","bppppppppppppppb","bpttttttttttttpb","bpddddddddddddpb","bppddppppppddppb","bddddddddddddd.b".replace(/\./,'d'),"bbssssssssssssbb",".bbbbbbbbbbbbbb.","................","................","................","................","................","................"
    ]
  },
  p: {
    id: 'p', name: 'AFRICAN BAOBAB TREE (BOTSWANA / ZIMBABWE)', walkable: false,
    palette: { p: '#16a34a', d: '#78350f', l: '#4ade80', b: '#292524', s: '#92400e', t: '#15803d' },
    grid: [
      "..llll....llll..",".llpppl..lpppll.",".lppppppppppppl.","..ttttbbbbtttt..","....bbddddbb....","....bdsddsdb....","...bbddddddbb...","...bdsddddsdb...","...bddddddddb...","..bbdsddddsdbb..","..bddddddddddb..","..bbbbbbbbbbbb..","................","................","................","................"
    ]
  },
  r: {
    id: 'r', name: 'GREAT ZIMBABWE CONICAL TOWER (ZIMBABWE)', walkable: false,
    palette: { p: '#78716c', d: '#44403c', l: '#d6d3d1', b: '#1c1917', s: '#a8a29e', t: '#57534e' },
    grid: [
      "......bbbb......",".....bllllb.....",".....bpddpb.....","....bssppssb....","....bppddppb....","...bssttttssb...","...bppddddppb...","...bssssssssb...","..bppddddddppb..","..bssttttttssb..","..bppddddddppb..",".bssssssssssssb.",".bbbbbbbbbbbbbb.","................","................","................"
    ]
  },
  t: {
    id: 't', name: 'BASOTHO MOKOROTLO CONICAL HUT (LESOTHO / ESWATINI)', walkable: false,
    palette: { p: '#d97706', d: '#92400e', l: '#fde68a', b: '#451a03', s: '#e7e5e4', t: '#78350f' },
    grid: [
      ".......bb.......","......bllb......",".....bppppb.....","....bpddddpb....","...bppppppppb...","..bpddddddddpb..",".bbbbbbbbbbbbbb.","..bssssssssssb..","..bsssbbbbsssb..","..bsssbttbsssb..","..bsssbttbsssb..","..bssssssssssb..","..bbbbbbbbbbbb..","................","................","................"
    ]
  },
  y: {
    id: 'y', name: 'SOSSUSVLEI RED STAR DUNE (NAMIBIA)', walkable: false,
    palette: { p: '#ea580c', d: '#9a3412', l: '#fdba74', b: '#431407', s: '#f97316', t: '#fed7aa' },
    grid: [
      ".......bb.......","......blpb......",".....bllppb.....","....blllppdb....","...bllllpppddb..","..bllllppppdddb.",".blllllppppddddb","bllllllppppddddb","bssssssddddddddb",".bbbbbbbbbbbbbb.","................","................","................","................","................","................"
    ]
  },
  o: {
    id: 'o', name: 'INDIAN OCEAN DHOW SAIL (MOZAMBIQUE)', walkable: false,
    palette: { p: '#f8fafc', d: '#cbd5e1', l: '#ffffff', b: '#0f172a', s: '#78350f', t: '#0284c7' },
    grid: [
      ".........bb.....",".......bbllb....",".....bblllpb....","...bbllllpppb...","..blllllppppb...",".bllllpppppddb..","..bbbbbbbbbbbbb.","......bssssb....","..bbbbssssssbbbb","..bssssssssssssb","...bssssssssssb.","..tttttttttttttt","................","................","................","................"
    ]
  },
  '1': {
    id: '1', name: 'ULURU RED MONOLITH (AUSTRALIA)', walkable: false,
    palette: { p: '#c2410c', d: '#7c2d12', l: '#fb923c', b: '#431407', s: '#ea580c', t: '#fed7aa' },
    grid: [
      "................","................","....bbbbbbbb....","..bbllllllllbb..",".blpppppppppplb.","blppddppppddpplb","bppddddddddddppb","bpddppppppppddpb","bddddddddddddddb","bbbbbbbbbbbbbbbb","................","................","................","................","................","................"
    ]
  },
  '2': {
    id: '2', name: 'MAORI CARVED TOTEM POU (NEW ZEALAND)', walkable: false,
    palette: { p: '#991b1b', d: '#450a0a', l: '#ef4444', b: '#0f172a', s: '#2dd4bf', t: '#fde047' },
    grid: [
      ".....bbbbbb.....","....bllllllb....","....bpsbbspb....","....bppttpbb....","....bddddddB....".replace(/B/,'b'),"....bbbbbbbb....","....bllllllb....","....bssbbssb....","....bppppppb....","....bpddddpb....","....bppppppb....","....bddddddb....","...bbbbbbbbbb...","................","................","................"
    ]
  },
  '3': {
    id: '3', name: 'FUNAFUTI CORAL ATOLL BEACON (TUVALU)', walkable: false,
    palette: { p: '#38bdf8', d: '#0284c7', l: '#fef08a', b: '#0f172a', s: '#f43f5e', t: '#ffffff' },
    grid: [
      ".......ll.......","......lttl......","......bbbb......",".....bssssb.....",".....bttttb.....",".....bssssb.....","....bbttttbb....","....bssssssb....","...bbppppppbb...","..bbddddddddbb..","..bbbbbbbbbbbb..","................","................","................","................","................"
    ]
  },
  '4': {
    id: '4', name: 'SAMOAN DOMED FALE (SAMOA)', walkable: false,
    palette: { p: '#d97706', d: '#92400e', l: '#fde68a', b: '#451a03', s: '#78350f', t: '#fef3c7' },
    grid: [
      ".....bbbbbb.....","...bbllllllbb...","..bllppppppllb..",".blpppppppppplb.",".bpddddddddddpb.","bbbbbbbbbbbbbbbb",".bss..bssb..ssb.",".bss..bssb..ssb.",".bss..bssb..ssb.",".bttttttttttttb.",".bbbbbbbbbbbbbb.","................","................","................","................","................"
    ]
  },
  '5': {
    id: '5', name: 'SLEEPING GIANT ORCHID ARCH (FIJI)', walkable: false,
    palette: { p: '#d946ef', d: '#15803d', l: '#f5d0fe', b: '#052e16', s: '#fde047', t: '#22c55e' },
    grid: [
      "....ppp..ppp....","..pppsl..lsppp..",".pppsslbblssppp.",".ppttbbbbbbttpp.","..tbb......bbt..","..tb........bt..","..db........bd..","..db........bd..","..db........bd..",".ddbb......bbdd.",".bbbb......bbbb.","................","................","................","................","................"
    ]
  },
  '6': {
    id: '6', name: 'HAAMONGA CORAL TRILITHON (TONGA)', walkable: false,
    palette: { p: '#d6d3d1', d: '#78716c', l: '#f5f5f4', b: '#1c1917', s: '#a8a29e', t: '#57534e' },
    grid: [
      "................",".bbbbbbbbbbbbbb.","bllllllllllllllb","bppppppppppppppb","bddddddddddddddb",".bbbbbbbbbbbbbb.","..bllpb..bpllb..","..bppdb..bpddb..","..bppdb..bpddb..","..bppdb..bpddb..","..bppdb..bpddb..","..bdddd..ddddb..","..bbbbb..bbbbb..","................","................","................"
    ]
  },
  '7': {
    id: '7', name: 'MOUNT YASUR ASH CALDERA (VANUATU)', walkable: false,
    palette: { p: '#44403c', d: '#1c1917', l: '#f97316', b: '#09090b', s: '#fde047', t: '#dc2626' },
    grid: [
      "....s..ll..s....",".....llssll.....","....bbttttbb....","...bppddddppb...","..bppddddddppb..",".bppddttttddppb.",".bpddtlllltddpb.","bpddddddddddddpb","bddddddddddddddb","bbbbbbbbbbbbbbbb","................","................","................","................","................","................"
    ]
  },
  '8': {
    id: '8', name: 'SOLOMON PROW CANOE (SOLOMON ISLANDS)', walkable: false,
    palette: { p: '#78350f', d: '#451a03', l: '#67e8f9', b: '#0f172a', s: '#f8fafc', t: '#0284c7' },
    grid: [
      "................","..bb........bb..",".bllb......bllb.",".blpb......bplb.",".bpdbbbbbbbbdpb.","..bpppsssspppp..","..bpppddddpppp..","...bddddddddb...","....bbbbbbbb....","..tttttttttttt..","................","................","................","................","................","................"
    ]
  }
});

const BLOCKED_TILE_FALLBACK_SET = new Set([
  'T','W','H','R','I','C','K','L','S','V','U','A','N','Q','Y','J','O','Z','X',
  'g','k','c','i','e','x','w','z','u','n','b','m','s','f','a','h','j','q','d','l','v','p','r','t','y','o',
  '0','1','2','3','4','5','6','7','8','9','*','!','#'
]);
