/********************************************************************
 * characters.js
 * Character Sprite Bitmaps (Trainer & NPCs) & Overworld Canvas
 * Rendering Engine (Obstacle definitions extracted to obstacle.js)
 ********************************************************************/

const CHAR_BITMAPS = {
  TRAINER_DOWN: [
    "....rrrrrrrr....",
    "...rrrrrrrrrr...",
    "...rrwwwwwwrr...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "...ssbbssbbss...",
    "...ssssssssss...",
    "....ssssssss....",
    "...jjjjyyjjjj...",
    "..jjjjjyyjjjjj..",
    "..jjjjjyyjjjjj..",
    "...jjjjyyjjjj...",
    "....pppppppp....",
    "....ppp..ppp....",
    "....bbb..bbb....",
    "................"
  ],
  TRAINER_UP: [
    "....rrrrrrrr....",
    "...rrrrrrrrrr...",
    "...rrrrrrrrrr...",
    "...bbbbbbbbbb...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "....ssssssss....",
    "...jjjjjjjjjj...",
    "..jjjjjjjjjjjj..",
    "..jjjjjjjjjjjj..",
    "...jjjjjjjjjj...",
    "....pppppppp....",
    "....ppp..ppp....",
    "....bbb..bbb....",
    "................",
    "................"
  ],
  TRAINER_LEFT: [
    "....rrrrrrrr....",
    "..rrrrrrrrrrr...",
    "..wwwwrrrrrrr...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "...sbbsssssss...",
    "...ssssssssss...",
    "....ssssssss....",
    "....jjjjjjjj....",
    "...jjjjyyjjjj...",
    "...jjjjyyjjjj...",
    "....jjjjjjjj....",
    "....pppppppp....",
    "....ppp..ppp....",
    "....bbb..bbb....",
    "................"
  ],
  NPC: [
    "....hhhhhhhh....",
    "...hhhhhhhhhh...",
    "...kkhhhhhhkk...",
    "..kkbbbbbbbbkk..",
    "..kksssssssskk..",
    "..kkssbbssbbkk..",
    "...kssssssssk...",
    "....ssssssss....",
    "...cccccccccc...",
    "..cccccccccccc..",
    "..cccccccccccc..",
    "...cccccccccc...",
    "....bbbbbbbb....",
    "....bbb..bbb....",
    "....bbb..bbb....",
    "................"
  ],
  // Add inside CHAR_BITMAPS in characters.js:
  TRAINER_SURF_DOWN: [
    "....rrrrrrrr....",
    "...rrrrrrrrrr...",
    "...rrwwwwwwrr...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "...ssbbssbbss...",
    "....ssssssss....",
    "...jjjjyyjjjj...",
    "..jjjjjyyjjjjj..",
    "...jjjjyyjjjj...",
    "....pppppppp....",
    "..bbbbbbbbbbbb..",
    ".bbyyyyyyyyyybb.",
    "bbyyccccccccyybb",
    ".bbbbbbbbbbbbbb.",
    "..ww...ww...ww.."
  ],
  TRAINER_SURF_UP: [
    "....rrrrrrrr....",
    "...rrrrrrrrrr...",
    "...rrrrrrrrrr...",
    "...bbbbbbbbbb...",
    "...ssssssssss...",
    "....ssssssss....",
    "...jjjjjjjjjj...",
    "..jjjjjjjjjjjj..",
    "...jjjjjjjjjj...",
    "....pppppppp....",
    "..bbbbbbbbbbbb..",
    ".bbyyyyyyyyyybb.",
    "bbyyccccccccyybb",
    ".bbbbbbbbbbbbbb.",
    "..ww...ww...ww..",
    "................"
  ],
  TRAINER_SURF_LEFT: [
    "....rrrrrrrr....",
    "..rrrrrrrrrrr...",
    "..wwwwrrrrrrr...",
    "...bbbbbbbbbb...",
    "...sbbsssssss...",
    "....ssssssss....",
    "....jjjjjjjj....",
    "...jjjjyyjjjj...",
    "....jjjjjjjj....",
    "....pppppppp....",
    ".bbbbbbbbbbbbbb.",
    "bbyyyyyyyyyyyybb",
    "bbyyccccccccyybb",
    ".bbbbbbbbbbbbbb.",
    "..ww....ww....ww",
    "................"
  ]
};


const NPC_HAIR_PALETTE = [
  '#1e293b', '#451a03', '#78350f', '#b45309', '#f59e0b', '#dc2626', '#334155', '#0f172a'
];

function getNPCHairColor(npc) {
  if (!npc) return '#451a03';
  if (npc.hairColor) return npc.hairColor;
  const lowerId = (npc.id || '').toLowerCase();
  let hash = 0;
  for (let i = 0; i < lowerId.length; i++) hash = (hash * 37 + lowerId.charCodeAt(i)) % 991;
  return NPC_HAIR_PALETTE[hash % NPC_HAIR_PALETTE.length];
}

const PLAYER_HAIRCUT_OVERLAYS = {
  cap: {
    label: 'Classic Cap (Red)',
    down: [], up: [], left: []
  },
  misty: {
    label: 'Misty (Side Ponytail)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      ".kkkkksssskkkk..",
      "kkk..........kk.",
      "kk............k.",
      "................",
      "................"
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkk..",
      "kkkkkkkkkkkkkk..",
      "kk.kkkkkkkkkk...",
      "................",
      "................"
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sssskkkkkkk..",
      "..........kkkkk.",
      "...........kkkk.",
      "................",
      "................"
    ]
  },
  brock: {
    label: 'Brock (Spiky)',
    down: [
      "..k..k..k..k....",
      "..kkkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkksskksskkk..",
      "...k........k...",
      "................",
      "................",
      "................"
    ],
    up: [
      "..k..k..k..k....",
      "..kkkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk...",
      "...kkkkkkkkkk...",
      "................",
      "................"
    ],
    left: [
      "...k..k..k..k...",
      "..kkkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkk...",
      ".........kkkk...",
      "................",
      "................",
      "................"
    ]
  },
  jessie: {
    label: 'Jessie (Sweeping Wave)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkksssskkkk..",
      "..kk........kkk.",
      ".kk..........kkk",
      "kk............kk",
      "kk............k."
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      ".kkkkkkkkkkkkkkk",
      "kkkkkkkkkkkkkkk.",
      "kkk..kkkkkk....."
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkkk.",
      ".......kkkkkkkkk",
      "........kkkkkkkk",
      ".........kkkkkk.",
      "..........kkkk.."
    ]
  },
  james: {
    label: 'James (Parted Floppy)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkksskkkkkk..",
      "..kk........kk..",
      "..kk........kk..",
      "...k........k...",
      "................"
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk...",
      "................"
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      "......kkkkkkkk..",
      ".......kkkkkk...",
      "................",
      "................"
    ]
  },
  gary: {
    label: 'Gary / Blue (Swept Spikes)',
    down: [
      "...kk..kk..kk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkksskksskkk..",
      "..kk........kk..",
      "................",
      "................",
      "................"
    ],
    up: [
      "...kk..kk..kk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk...",
      "....kkkkkkkk....",
      "................",
      "................"
    ],
    left: [
      "..kk..kk..kk....",
      "..kkkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      ".......kkkkkk...",
      "................",
      "................",
      "................"
    ]
  },
  may: {
    label: 'May (Bandana + Flared)',
    down: [
      "....rrrrrrrr....",
      "...rrrrrrrrrr...",
      "..rrwwwwwwwwrr..",
      "..kkksssssskkk..",
      ".kk..........kk.",
      "kk............kk",
      "................",
      "................"
    ],
    up: [
      "....rrrrrrrr....",
      "...rrrrrrrrrr...",
      "..rrwwwwwwwwrr..",
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      "kk.kkkkkkkkkk.kk",
      "................",
      "................"
    ],
    left: [
      "....rrrrrrrr....",
      "...rrrrrrrrrr...",
      "..wwwwrrrrrkkk..",
      "...sskkkkkkkkk..",
      ".......kkkkkkk..",
      "........kkkkkk..",
      "................",
      "................"
    ]
  },
  dawn: {
    label: 'Dawn (Long + Beanie)',
    down: [
      "....wwwwwwww....",
      "...wwwwwwwwww...",
      "..kkkkkkkkkkkk..",
      "..kkksssssskkk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk.."
    ],
    up: [
      "....wwwwwwww....",
      "...wwwwwwwwww...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk..."
    ],
    left: [
      "....wwwwwwww....",
      "...wwwwwwwwww...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkk...",
      "................"
    ]
  },
  cynthia: {
    label: 'Cynthia (Long Flowing)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkssssskkk..",
      "..kkk.......kk..",
      "..kk........kk..",
      "..kk........kk..",
      ".kkk........kkk."
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      ".kkkkkkkkkkkkkk."
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      "......kkkkkkkk..",
      "......kkkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkk..."
    ]
  },
  iris: {
    label: 'Iris (Voluminous Pigtails)',
    down: [
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      "kkkkkkkkkkkkkkkk",
      "kkkkksssssskkkkk",
      "kkk..........kkk",
      "kkk..........kkk",
      ".kk..........kk.",
      "..k..........k.."
    ],
    up: [
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      "kkkkkkkkkkkkkkkk",
      "kkkkkkkkkkkkkkkk",
      "kkkkkkkkkkkkkkkk",
      "kkkkkkkkkkkkkkkk",
      ".kkkkkkkkkkkkkk.",
      "..kkkkkkkkkkkk.."
    ],
    left: [
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      ".kkkkkkkkkkkkkkk",
      "...sskkkkkkkkkkk",
      "......kkkkkkkkkk",
      ".......kkkkkkkkk",
      "........kkkkkkk.",
      ".........kkkkk.."
    ]
  },
  serena: {
    label: 'Serena (Bob + Beret)',
    down: [
      "...rrrrrrrrrr...",
      "..rrrrrrrrrrrr..",
      "..kkkkkkkkkkkk..",
      "..kkksssssskkk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk..",
      "................"
    ],
    up: [
      "...rrrrrrrrrr...",
      "..rrrrrrrrrrrr..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk...",
      "................"
    ],
    left: [
      "...rrrrrrrrrr...",
      "..rrrrrrrrrrrr..",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkk...",
      "................",
      "................"
    ]
  },
  lillie: {
    label: 'Lillie (Braids + Sun Hat)',
    down: [
      "..wwwwwwwwwwww..",
      ".wwwwwwwwwwwwww.",
      "..kkkkkkkkkkkk..",
      "..kkksssssskkk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk..",
      "..k..........k.."
    ],
    up: [
      "..wwwwwwwwwwww..",
      ".wwwwwwwwwwwwww.",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kk..kkkk..kk.."
    ],
    left: [
      "..wwwwwwwwwwww..",
      ".wwwwwwwwwwwwww.",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkkk..",
      ".......kkkkkk...",
      "................"
    ]
  },
  n_trainer: {
    label: 'N (Long Ponytail + Cap)',
    down: [
      "....wwwwwwww....",
      "...bbwwwwwwbb...",
      "..kkkkkkkkkkkk..",
      "..kkksssssskkk..",
      "..kk........kk..",
      "..kk........kk..",
      "...k........k...",
      "................"
    ],
    up: [
      "....wwwwwwww....",
      "...bbwwwwwwbb...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk...",
      "....kkkkkkkk....",
      ".....kkkkkk....."
    ],
    left: [
      "....wwwwwwww....",
      "..bbbbwwwwww....",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      ".......kkkkkkk..",
      "........kkkkkk..",
      ".........kkkk...",
      "................"
    ]
  },
  lance: {
    label: 'Lance (Dragon Spikes)',
    down: [
      ".k..k..kk..k..k.",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkksssssskkk..",
      "..kk........kk..",
      "................",
      "................",
      "................"
    ],
    up: [
      ".k..k..kk..k..k.",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk...",
      "................",
      "................"
    ],
    left: [
      ".k..k..kk..k....",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      "........kkkkkk..",
      "................",
      "................",
      "................"
    ]
  },
  steven: {
    label: 'Steven (Sleek Side-Sweep)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkksssskkk..",
      "..kk........kk..",
      "................",
      "................",
      "................"
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkk...",
      "................",
      "................",
      "................"
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      ".......kkkkkk...",
      "................",
      "................",
      "................"
    ]
  },
  leon: {
    label: 'Leon (Wild Mane + Crown Cap)',
    down: [
      "....yyyyyyyy....",
      "...rrrrrrrrrr...",
      "..kkkkkkkkkkkk..",
      ".kkkksssssskkkk.",
      ".kk..........kk.",
      "kk............kk",
      "kk............kk",
      ".k............k."
    ],
    up: [
      "....yyyyyyyy....",
      "...rrrrrrrrrr...",
      "..kkkkkkkkkkkk..",
      ".kkkkkkkkkkkkkk.",
      "kkkkkkkkkkkkkkkk",
      "kkkkkkkkkkkkkkkk",
      ".kkkkkkkkkkkkkk.",
      "..kkkkkkkkkkkk.."
    ],
    left: [
      "....yyyyyyyy....",
      "..rrrrrrrrrrr...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkkk.",
      ".......kkkkkkkk.",
      "........kkkkkkk.",
      "........kkkkkk..",
      "................"
    ]
  },
  nemona: {
    label: 'Nemona (High Ponytail)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkksssskkkk..",
      "..kk........kk..",
      "..kk........kkk.",
      ".............kk.",
      "................"
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "...kkkkkkkkkkk..",
      "....kkkkkkkkkk..",
      "......kkkkkkk...",
      ".......kkkk....."
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      "........kkkkkkk.",
      ".........kkkkkk.",
      "..........kkkk..",
      "................"
    ]
  },
  sabrina: {
    label: 'Sabrina (Long Straight)',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkksssssskkk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk..",
      "..kk........kk.."
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk..",
      "..kkkkkkkkkkkk.."
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      "......kkkkkkkk..",
      "......kkkkkkkk..",
      "......kkkkkkkk..",
      "......kkkkkkkk.."
    ]
  },
  twintails: {
    label: 'Twin Tails',
    down: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      ".kkkkkkkkkkkkkk.",
      ".kkksssssssskkk.",
      "kk............kk",
      "kk............kk",
      "kk............kk",
      ".k............k."
    ],
    up: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      ".kkkkkkkkkkkkkk.",
      "kkkkkkkkkkkkkkkk",
      "kk.kkkkkkkkkk.kk",
      "kk.kkkkkkkkkk.kk",
      "kk............kk",
      ".k............k."
    ],
    left: [
      "....kkkkkkkk....",
      "...kkkkkkkkkk...",
      "..kkkkkkkkkkkk..",
      "...sskkkkkkkkk..",
      ".......kkkkkkk..",
      "........kkkkkk..",
      ".........kkkk...",
      "................"
    ]
  }
};

const DEFAULT_PLAYER_HAIRCUT_OVERLAYS = JSON.parse(JSON.stringify(PLAYER_HAIRCUT_OVERLAYS));

const PLAYER_OUTFIT_PALETTES = {
  // --- CLASSIC & CORE TRADITIONAL ---
  classic:              { label: 'Classic Trainer',             body: 'classic',    r: '#dc2626', w: '#ffffff', j: '#2563eb', y: '#facc15', p: '#1e3a8a', c: '#06b6d4' },
  kimono:               { label: 'Japan (Sakura Kimono)',       body: 'kimono',     r: '#be185d', w: '#ffffff', j: '#f472b6', y: '#facc15', p: '#db2777', c: '#fbcfe8' },
  hanfu:                { label: 'China (Hanfu)',               body: 'hanfu',      r: '#dc2626', w: '#fef08a', j: '#b91c1c', y: '#facc15', p: '#991b1b', c: '#10b981' },
  hanbok:               { label: 'South Korea (Hanbok)',        body: 'hanbok',     r: '#f472b6', w: '#ffffff', j: '#38bdf8', y: '#e11d48', p: '#0284c7', c: '#fbcfe8' },
  kilt:                 { label: 'Scotland / UK (Kilt)',        body: 'kilt',       r: '#dc2626', w: '#f8fafc', j: '#15803d', y: '#facc15', p: '#1e293b', c: '#166534' },
  poncho:               { label: 'Mexico (Serape Poncho)',      body: 'poncho',     r: '#dc2626', w: '#fef3c7', j: '#ea580c', y: '#facc15', p: '#451a03', c: '#14b8a6' },
  dashiki:              { label: 'Ghana / Nigeria (Dashiki)',   body: 'dashiki',    r: '#dc2626', w: '#fef08a', j: '#d97706', y: '#facc15', p: '#15803d', c: '#78350f' },
  sherwani:             { label: 'India (Sherwani / Sari)',     body: 'sherwani',   r: '#9333ea', w: '#f8fafc', j: '#6b21a8', y: '#facc15', p: '#581c87', c: '#fde047' },

  // --- ASIA (13 NEW) ---
  vietnam_aodai:        { label: 'Vietnam (Ao Dai)',            body: 'ao_dai',     r: '#e11d48', w: '#ffffff', j: '#f43f5e', y: '#fde047', p: '#f8fafc', c: '#fb7185' },
  thailand_chut:        { label: 'Thailand (Chut Thai)',        body: 'toga',       r: '#b45309', w: '#fef08a', j: '#d97706', y: '#facc15', p: '#7e22ce', c: '#fde047' },
  philippines_barong:   { label: 'Philippines (Barong)',        body: 'ao_dai',     r: '#d6d3d1', w: '#fefce8', j: '#fef3c7', y: '#eab308', p: '#1e293b', c: '#fde68a' },
  indonesia_batik:      { label: 'Indonesia (Batik Kebaya)',    body: 'dashiki',    r: '#78350f', w: '#fef3c7', j: '#b45309', y: '#f59e0b', p: '#451a03', c: '#0d9488' },
  malaysia_baju:        { label: 'Malaysia (Baju Melayu)',      body: 'ao_dai',     r: '#047857', w: '#fef08a', j: '#10b981', y: '#facc15', p: '#065f46', c: '#34d399' },
  mongolia_deel:        { label: 'Mongolia (Deel Robe)',        body: 'parka',      r: '#1d4ed8', w: '#f8fafc', j: '#2563eb', y: '#facc15', p: '#78350f', c: '#dc2626' },
  bhutan_gho:           { label: 'Bhutan (Gho)',                body: 'kimono',     r: '#dc2626', w: '#ffffff', j: '#ea580c', y: '#facc15', p: '#9a3412', c: '#fde047' },
  nepal_daura:          { label: 'Nepal (Daura Suruwal)',       body: 'sherwani',   r: '#dc2626', w: '#f8fafc', j: '#334155', y: '#ef4444', p: '#e2e8f0', c: '#facc15' },
  srilanka_sarong:      { label: 'Sri Lanka (Kandyan)',         body: 'toga',       r: '#dc2626', w: '#ffffff', j: '#f8fafc', y: '#facc15', p: '#b91c1c', c: '#f59e0b' },
  cambodia_sampot:      { label: 'Cambodia (Sampot)',           body: 'toga',       r: '#9333ea', w: '#fef08a', j: '#a855f7', y: '#facc15', p: '#1d4ed8', c: '#e9d5ff' },
  kazakhstan_chapan:    { label: 'Kazakhstan (Shapan)',         body: 'sherwani',   r: '#0284c7', w: '#f8fafc', j: '#0ea5e9', y: '#facc15', p: '#0369a1', c: '#bae6fd' },
  azerbaijan_arkhalig:  { label: 'Azerbaijan (Arkhalig)',       body: 'sherwani',   r: '#b91c1c', w: '#fef3c7', j: '#dc2626', y: '#facc15', p: '#1e293b', c: '#10b981' },
  georgia_chokha:       { label: 'Georgia (Chokha)',            body: 'sherwani',   r: '#7f1d1d', w: '#f8fafc', j: '#1e293b', y: '#cbd5e1', p: '#0f172a', c: '#dc2626' },

  // --- MIDDLE EAST (4 NEW) ---
  turkey_kaftan:        { label: 'Turkey (Ottoman Kaftan)',     body: 'thobe',      r: '#dc2626', w: '#ffffff', j: '#b91c1c', y: '#facc15', p: '#7f1d1d', c: '#38bdf8' },
  saudi_thobe:          { label: 'Saudi Arabia (Thobe)',        body: 'thobe',      r: '#dc2626', w: '#ffffff', j: '#f8fafc', y: '#facc15', p: '#1e293b', c: '#e2e8f0' },
  uae_kandura:          { label: 'UAE (Kandura)',               body: 'thobe',      r: '#1e293b', w: '#ffffff', j: '#f1f5f9', y: '#cbd5e1', p: '#e2e8f0', c: '#94a3b8' },
  iran_termeh:          { label: 'Iran (Termeh Robe)',          body: 'thobe',      r: '#0284c7', w: '#fef08a', j: '#1d4ed8', y: '#facc15', p: '#0f766e', c: '#f43f5e' },

  // --- EUROPE (14 NEW) ---
  germany_dirndl:       { label: 'Germany (Dirndl)',            body: 'dirndl',     r: '#dc2626', w: '#ffffff', j: '#15803d', y: '#facc15', p: '#166534', c: '#ef4444' },
  austria_lederhosen:   { label: 'Austria (Lederhosen)',        body: 'lederhosen', r: '#15803d', w: '#ffffff', j: '#78350f', y: '#facc15', p: '#451a03', c: '#16a34a' },
  spain_flamenco:       { label: 'Spain (Flamenco)',            body: 'flamenco',   r: '#dc2626', w: '#ffffff', j: '#ef4444', y: '#facc15', p: '#1e293b', c: '#b91c1c' },
  portugal_minho:       { label: 'Portugal (Minho Viana)',      body: 'dirndl',     r: '#dc2626', w: '#ffffff', j: '#b91c1c', y: '#facc15', p: '#1e293b', c: '#2563eb' },
  france_breton:        { label: 'France (Breton Striped)',     body: 'poncho',     r: '#dc2626', w: '#ffffff', j: '#1e3a8a', y: '#ffffff', p: '#1e293b', c: '#1d4ed8' },
  italy_venetian:       { label: 'Italy (Venetian)',            body: 'sherwani',   r: '#15803d', w: '#ffffff', j: '#b91c1c', y: '#facc15', p: '#1e293b', c: '#fef08a' },
  greece_fustanella:    { label: 'Greece (Chiton / Toga)',      body: 'toga',       r: '#1d4ed8', w: '#ffffff', j: '#f8fafc', y: '#38bdf8', p: '#e2e8f0', c: '#2563eb' },
  ireland_aran:         { label: 'Ireland (Emerald Cloak)',     body: 'dirndl',     r: '#15803d', w: '#fef3c7', j: '#16a34a', y: '#facc15', p: '#14532d', c: '#f97316' },
  netherlands_volendam: { label: 'Netherlands (Volendam)',      body: 'dirndl',     r: '#f97316', w: '#ffffff', j: '#1e293b', y: '#ea580c', p: '#1d4ed8', c: '#ef4444' },
  switzerland_tracht:   { label: 'Switzerland (Alpine Tracht)', body: 'dirndl',     r: '#dc2626', w: '#ffffff', j: '#1e293b', y: '#facc15', p: '#b91c1c', c: '#f8fafc' },
  norway_bunad:         { label: 'Norway (Bunad)',              body: 'dirndl',     r: '#dc2626', w: '#ffffff', j: '#1e3a8a', y: '#facc15', p: '#0f172a', c: '#ef4444' },
  sweden_folkdrakt:     { label: 'Sweden (Folkdrakt)',          body: 'dirndl',     r: '#1d4ed8', w: '#ffffff', j: '#2563eb', y: '#facc15', p: '#1e3a8a', c: '#fde047' },
  poland_krakowiak:     { label: 'Poland (Krakowiak)',          body: 'dirndl',     r: '#dc2626', w: '#ffffff', j: '#ef4444', y: '#facc15', p: '#1e3a8a', c: '#f43f5e' },
  ukraine_vyshyvanka:   { label: 'Ukraine (Vyshyvanka)',        body: 'dashiki',    r: '#dc2626', w: '#ffffff', j: '#f8fafc', y: '#ef4444', p: '#1d4ed8', c: '#facc15' },

  // --- AMERICAS (10 NEW) ---
  canada_parka:         { label: 'Canada (Inuit Parka)',        body: 'parka',      r: '#dc2626', w: '#f8fafc', j: '#0284c7', y: '#fef3c7', p: '#1e3a8a', c: '#38bdf8' },
  usa_western:          { label: 'USA (Western Frontier)',      body: 'gaucho',     r: '#dc2626', w: '#fef3c7', j: '#92400e', y: '#facc15', p: '#1d4ed8', c: '#78350f' },
  peru_poncho:          { label: 'Peru (Andean Poncho)',        body: 'poncho',     r: '#dc2626', w: '#fef3c7', j: '#b91c1c', y: '#facc15', p: '#451a03', c: '#06b6d4' },
  bolivia_pollera:      { label: 'Bolivia (Cholita Pollera)',   body: 'flamenco',   r: '#0284c7', w: '#ffffff', j: '#ec4899', y: '#facc15', p: '#db2777', c: '#14b8a6' },
  brazil_baiana:        { label: 'Brazil (Baiana Dress)',       body: 'flamenco',   r: '#16a34a', w: '#ffffff', j: '#f8fafc', y: '#facc15', p: '#22c55e', c: '#38bdf8' },
  argentina_gaucho:     { label: 'Argentina (Gaucho)',          body: 'gaucho',     r: '#38bdf8', w: '#ffffff', j: '#1e293b', y: '#facc15', p: '#475569', c: '#0284c7' },
  chile_huaso:          { label: 'Chile (Huaso Chamanto)',      body: 'gaucho',     r: '#dc2626', w: '#ffffff', j: '#1e3a8a', y: '#ef4444', p: '#0f172a', c: '#f8fafc' },
  colombia_cumbia:      { label: 'Colombia (Cumbia Pollera)',   body: 'flamenco',   r: '#facc15', w: '#ffffff', j: '#ef4444', y: '#facc15', p: '#1d4ed8', c: '#f8fafc' },
  cuba_guayabera:       { label: 'Cuba (Guayabera)',            body: 'ao_dai',     r: '#dc2626', w: '#ffffff', j: '#f8fafc', y: '#cbd5e1', p: '#1e3a8a', c: '#38bdf8' },
  jamaica_bandana:      { label: 'Jamaica (Bandana Dress)',     body: 'kilt',       r: '#dc2626', w: '#ffffff', j: '#16a34a', y: '#facc15', p: '#1e293b', c: '#facc15' },

  // --- AFRICA (6 NEW) ---
  egypt_galabeya:       { label: 'Egypt (Galabeya)',            body: 'thobe',      r: '#ca8a04', w: '#fef3c7', j: '#fef08a', y: '#0284c7', p: '#d97706', c: '#facc15' },
  morocco_djellaba:     { label: 'Morocco (Djellaba)',          body: 'thobe',      r: '#0284c7', w: '#fef3c7', j: '#0369a1', y: '#facc15', p: '#075985', c: '#38bdf8' },
  kenya_shuka:          { label: 'Kenya (Maasai Shuka)',        body: 'toga',       r: '#dc2626', w: '#ffffff', j: '#ef4444', y: '#2563eb', p: '#991b1b', c: '#facc15' },
  ethiopia_habesha:     { label: 'Ethiopia (Habesha Kemis)',    body: 'thobe',      r: '#16a34a', w: '#ffffff', j: '#f8fafc', y: '#facc15', p: '#15803d', c: '#dc2626' },
  southafrica_ndebele:  { label: 'South Africa (Ndebele)',      body: 'poncho',     r: '#ef4444', w: '#ffffff', j: '#facc15', y: '#2563eb', p: '#1e293b', c: '#16a34a' },
  madagascar_lamba:     { label: 'Madagascar (Lamba Wrap)',     body: 'toga',       r: '#dc2626', w: '#ffffff', j: '#f8fafc', y: '#16a34a', p: '#ef4444', c: '#fde68a' },

  // --- OCEANIA (3 NEW) ---
  newzealand_korowai:   { label: 'New Zealand (Korowai Cloak)', body: 'parka',      r: '#dc2626', w: '#fef3c7', j: '#78350f', y: '#f8fafc', p: '#1e293b', c: '#16a34a' },
  samoa_lavalava:       { label: 'Samoa (Puletasi & Lei)',      body: 'island_lei', r: '#dc2626', w: '#ffffff', j: '#0d9488', y: '#facc15', p: '#0f766e', c: '#f43f5e' },
  fiji_sulu:            { label: 'Fiji (Bula Sulu & Lei)',      body: 'island_lei', r: '#0284c7', w: '#ffffff', j: '#38bdf8', y: '#facc15', p: '#0369a1', c: '#f472b6' }
};

// 7-row lower body designs (rows 8..14 on down/left, rows 7..13 on up)
const PLAYER_OUTFIT_BODIES = {
  kimono: {
    down: [
      "..jjjjwwjjjjjj..",
      ".jjjjjwwjjjjjjj.",
      ".jjjyyyyyyyyjjj.",
      "..jjrrryyrrrjj..",
      "...pppppppppp...",
      "...pppppppppp...",
      "....www..www...."
    ],
    up: [
      "..jjjjjjjjjjjj..",
      ".jjjjjjjjjjjjjj.",
      ".jjjyyrrrryyjjj.",
      "..jjyyyyyyyyjj..",
      "...pppppppppp...",
      "...pppppppppp...",
      "....www..www...."
    ],
    left: [
      "...jjwwjjjjj....",
      "..jjjjwwjjjjj...",
      "..jjyyyyyyyyj...",
      "...jryyyyyyrj...",
      "....pppppppp....",
      "....pppppppp....",
      "....www..www...."
    ]
  },
  hanfu: {
    down: [
      "..rrrrwwrrrrrr..",
      ".rrrrrccrrrrrrr.",
      ".rrryyccyyrrrrr.",
      "..rrwwccwwrrrr..",
      "..rrrrccrrrrrr..",
      "..wwwwccwwwwww..",
      "....bbb..bbb...."
    ],
    up: [
      "..rrrrrrrrrrrr..",
      ".rrrrrrrrrrrrrr.",
      ".rrrccccccccrrr.",
      "..rryyccccyyrr..",
      "..rrrrccrrrrrr..",
      "..wwwwwwwwwwww..",
      "....bbb..bbb...."
    ],
    left: [
      "...rrwwrrrrr....",
      "..rrrrccrrrrr...",
      "..rryyccyyrrr...",
      "...rwwccwwrr....",
      "...rrrccrrrr....",
      "...wwwwwwwww....",
      "....bbb..bbb...."
    ]
  },
  hanbok: {
    down: [
      "...rrrwwrrrrr...",
      "..rrrrrryyrrrr..",
      "..jjjjjjjjjjjj..",
      ".jjjjppjjppjjjj.",
      ".jjjpppjjpppjjj.",
      ".pppppppppppppp.",
      "....www..www...."
    ],
    up: [
      "...rrrrrrrrrr...",
      "..rrrrrrrrrrrr..",
      "..jjjjjjjjjjjj..",
      ".jjjjppjjppjjjj.",
      ".jjjpppjjpppjjj.",
      ".pppppppppppppp.",
      "....www..www...."
    ],
    left: [
      "....rrwwrrrr....",
      "...rrrrryyrrr...",
      "...jjjjjjjjjj...",
      "..jjjppjjppjjj..",
      "..jjpppjjpppjj..",
      "..pppppppppppp..",
      "....www..www...."
    ]
  },
  kilt: {
    down: [
      "...pppwwppppp...",
      "..ppppwwpppppp..",
      "...pppwwppppp...",
      "...rjrwwrjrjr...",
      "...jrjwwjrjrj...",
      "....www..www....",
      "....bbb..bbb...."
    ],
    up: [
      "...pppppppppp...",
      "..pppppppppppp..",
      "...pppppppppp...",
      "...rjrjrjrjrj...",
      "...jrjrjrjrjr...",
      "....www..www....",
      "....bbb..bbb...."
    ],
    left: [
      "....ppwwpppp....",
      "...pppwwppppp...",
      "....ppwwpppp....",
      "....rjrjrjrj....",
      "....jrjrjrjr....",
      "....www..www....",
      "....bbb..bbb...."
    ]
  },
  poncho: {
    down: [
      "...jjjjjjjjjj...",
      "...jyyyyyyyyj...",
      "..jjccccccccjj..",
      "..jrrrrrrrrrrj..",
      "...wwwwwwwwww...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ],
    up: [
      "...jjjjjjjjjj...",
      "...jyyyyyyyyj...",
      "..jjccccccccjj..",
      "..jrrrrrrrrrrj..",
      "...wwwwwwwwww...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ],
    left: [
      "....jjjjjjjj....",
      "....jyyyyyyj....",
      "....jccccccjj...",
      "....jrrrrrrjjj..",
      "....wwwwwwwww...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ]
  },
  dashiki: {
    down: [
      "...jryyyyyyrj...",
      "..jjjrywwyrjjj..",
      "..jjjjryyrjjjj..",
      "...jjjjrrjjjj...",
      "...pypypypypy...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ],
    up: [
      "...jjjjjjjjjj...",
      "..jjjyyyyyyjjj..",
      "..jjjryyyyrjjj..",
      "...jjjjjjjjjj...",
      "...pypypypypy...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ],
    left: [
      "....ryyyyyyj....",
      "...jjrywwyrjj...",
      "...jjjryyrjjj...",
      "....jjjrrjjj....",
      "....pypypypy....",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ]
  },
  sherwani: {
    down: [
      "...jjjyyyyjjj...",
      "..jjjjjyyjjjjj..",
      "..jjjjjyyjjjjj..",
      "...jjjjyyjjjj...",
      "...yyyjyyjyyy...",
      "....www..www....",
      "....yyy..yyy...."
    ],
    up: [
      "...jjjyyyyjjj...",
      "..jjjjjjjjjjjj..",
      "..jjjjjjjjjjjj..",
      "...jjjjjjjjjj...",
      "...yyyyyyyyyy...",
      "....www..www....",
      "....yyy..yyy...."
    ],
    left: [
      "....jjyyyyjj....",
      "...jjjjyyjjjj...",
      "...jjjjyyjjjj...",
      "....jjjyyjjj....",
      "....yyyjjyyy....",
      "....www..www....",
      "....yyy..yyy...."
    ]
  },
  ao_dai: {
    down: [
      "...jjjyyyyjjj...",
      "..jjjjjyyjjjjj..",
      "..jjjjjyyjjjjj..",
      "...jjjjppjjjj...",
      "...jjjppppjjj...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ],
    up: [
      "...jjjyyyyjjj...",
      "..jjjjjjjjjjjj..",
      "..jjjjjjjjjjjj..",
      "...jjjjjjjjjj...",
      "...jjjppppjjj...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ],
    left: [
      "....jjyyyyjj....",
      "...jjjjyyjjjj...",
      "...jjjjyyjjjj...",
      "....jjjppjjj....",
      "....jjppppjj....",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ]
  },
  dirndl: {
    down: [
      "..wwjjyyyyjjww..",
      ".wwwjjjwwjjjwww.",
      "...jjjwwwwjjj...",
      "..pppwwwwwwppp..",
      ".ppppwwwwwwpppp.",
      "....www..www....",
      "....bbb..bbb...."
    ],
    up: [
      "..wwjjjjjjjjww..",
      ".wwwjjjjjjjjwww.",
      "...jjjwwwwjjj...",
      "..pppppppppppp..",
      ".pppppppppppppp.",
      "....www..www....",
      "....bbb..bbb...."
    ],
    left: [
      "...wjjyyyyjjw...",
      "..wwjjjwwjjjww..",
      "....jjwwwwjj....",
      "...ppwwwwwwpp...",
      "..pppwwwwwwppp..",
      "....www..www....",
      "....bbb..bbb...."
    ]
  },
  lederhosen: {
    down: [
      "..wwjwwwwwwjww..",
      ".wwwjyyyyyyjwww.",
      "...jjjjjjjjjj...",
      "...jjjyyyyjjj...",
      "...ppp....ppp...",
      "....www..www....",
      "....bbb..bbb...."
    ],
    up: [
      "..wwjwwwwwwjww..",
      ".wwwjwwwwwwjwww.",
      "...jjjjjjjjjj...",
      "...jjjjjjjjjj...",
      "...ppp....ppp...",
      "....www..www....",
      "....bbb..bbb...."
    ],
    left: [
      "...wjwwwwwwjw...",
      "..wwjyyyyyyjww..",
      "....jjjjjjjj....",
      "....jjyyyyjj....",
      "....pp....pp....",
      "....www..www....",
      "....bbb..bbb...."
    ]
  },
  flamenco: {
    down: [
      "...jjjyyyyjjj...",
      "..jjjjjwwjjjjj..",
      "...jjjjjjjjjj...",
      "..rrrjjjjjjrrr..",
      ".ppprrrrrrrrppp.",
      "ppppyyyyyyyypppp",
      "....bbb..bbb...."
    ],
    up: [
      "...jjjjjjjjjj...",
      "..jjjjjjjjjjjj..",
      "...jjjjjjjjjj...",
      "..rrrjjjjjjrrr..",
      ".ppprrrrrrrrppp.",
      "ppppyyyyyyyypppp",
      "....bbb..bbb...."
    ],
    left: [
      "....jjyyyyjj....",
      "...jjjjwwjjjj...",
      "....jjjjjjjj....",
      "...rrjjjjjjrr...",
      "..pprrrrrrrrpp..",
      ".pppyyyyyyyyppp.",
      "....bbb..bbb...."
    ]
  },
  thobe: {
    down: [
      "...jjjyyyyjjj...",
      "..jjjjjyyjjjjj..",
      "..jjjjjyyjjjjj..",
      "...jjjjyyjjjj...",
      "...jjjjjjjjjj...",
      "...yyyyyyyyyy...",
      "....bbb..bbb...."
    ],
    up: [
      "...jjjyyyyjjj...",
      "..jjjjjjjjjjjj..",
      "..jjjjjjjjjjjj..",
      "...jjjjjjjjjj...",
      "...jjjjjjjjjj...",
      "...yyyyyyyyyy...",
      "....bbb..bbb...."
    ],
    left: [
      "....jjyyyyjj....",
      "...jjjjyyjjjj...",
      "...jjjjyyjjjj...",
      "....jjjyyjjj....",
      "....jjjjjjjj....",
      "....yyyyyyyy....",
      "....bbb..bbb...."
    ]
  },
  toga: {
    down: [
      "...rrjjjjjjjj...",
      "..jjrrjjjjjjjj..",
      "..jjjjrrjjjjjj..",
      "...jjjjjrrjjj...",
      "...yyyyyyyyyy...",
      "...pppppppppp...",
      "....bbb..bbb...."
    ],
    up: [
      "...jjjjjjjjrr...",
      "..jjjjjjjjrrjj..",
      "..jjjjjjrrjjjj..",
      "...jjjrrjjjjj...",
      "...yyyyyyyyyy...",
      "...pppppppppp...",
      "....bbb..bbb...."
    ],
    left: [
      "....rrjjjjjj....",
      "...jjrrjjjjjj...",
      "...jjjjrrjjjj...",
      "....jjjjrrjj....",
      "....yyyyyyyy....",
      "....pppppppp....",
      "....bbb..bbb...."
    ]
  },
  parka: {
    down: [
      "...wwwwwwwwww...",
      "..jjjjjyyjjjjj..",
      "..jjjjjyyjjjjj..",
      "..jccccccccccj..",
      "...wwwwwwwwww...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ],
    up: [
      "...wwwwwwwwww...",
      "..jjjjjjjjjjjj..",
      "..jjjjjjjjjjjj..",
      "..jccccccccccj..",
      "...wwwwwwwwww...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ],
    left: [
      "....wwwwwwww....",
      "....jjjjyyjj....",
      "....jjjjyyjjj...",
      "....jccccccjjj..",
      "....wwwwwwwww...",
      "....ppp..ppp....",
      "....bbb..bbb...."
    ]
  },
  gaucho: {
    down: [
      "...wwwrrrrwww...",
      "..jjwwjrrjwwjj..",
      "..jjjjyyyyjjjj..",
      "...pppppppppp...",
      "...pppp..pppp...",
      "....bbb..bbb....",
      "....bbb..bbb...."
    ],
    up: [
      "...wwwrrrrwww...",
      "..jjjjjjjjjjjj..",
      "..jjjjyyyyjjjj..",
      "...pppppppppp...",
      "...pppp..pppp...",
      "....bbb..bbb....",
      "....bbb..bbb...."
    ],
    left: [
      "....wwrrrrww....",
      "...jwwjrrjwwj...",
      "...jjjyyyyjjj...",
      "....pppppppp....",
      "....ppp..ppp....",
      "....bbb..bbb....",
      "....bbb..bbb...."
    ]
  },
  island_lei: {
    down: [
      "...rycyrycyry...",
      "..jjjrycyryjjj..",
      "..jjjjjjjjjjjj..",
      "...pppppppppp...",
      "...pypypypypy...",
      "....ppp..ppp....",
      "....sss..sss...."
    ],
    up: [
      "...rycyrycyry...",
      "..jjjjjjjjjjjj..",
      "..jjjjjjjjjjjj..",
      "...pppppppppp...",
      "...pypypypypy...",
      "....ppp..ppp....",
      "....sss..sss...."
    ],
    left: [
      "....ycyrycyr....",
      "...jjrycyryjj...",
      "...jjjjjjjjjj...",
      "....pppppppp....",
      "....pypypypy....",
      "....ppp..ppp....",
      "....sss..sss...."
    ]
  }
};

/********************************************************************
 * POKEMON-FORMAT OUTFIT PIXELS ({ grid: 16x16, palette: {p,d,l,b,s,t} })
 * Matches MONSTER_PIXELS so outfits can be edited in Sprite Studio
 ********************************************************************/
const PLAYER_OUTFIT_PIXELS = {};
const DEFAULT_PLAYER_OUTFIT_PIXELS = {};

(function buildPokemonFormatOutfitPixels() {
  const EMPTY_ROW = "................";
  const remapRowToMonSlots = (row) => {
    // Map legacy outfit chars (j, p, w, b, y, c, r) -> Pokemon 6-slot palette (p, d, l, b, s, t)
    const map = { j: 'p', p: 'd', w: 'l', b: 'b', y: 's', c: 't', r: 't', s: 'l' };
    let out = '';
    for (let i = 0; i < 16; i++) {
      const ch = row.charAt(i) || '.';
      out += (ch === '.') ? '.' : (map[ch] || 'p');
    }
    return out;
  };

  const padBodyTo16 = (bodyRows, startRow) => {
    const grid = new Array(16).fill(EMPTY_ROW);
    for (let i = 0; i < bodyRows.length && (startRow + i) < 16; i++) {
      grid[startRow + i] = remapRowToMonSlots(bodyRows[i]);
    }
    return grid;
  };

  Object.entries(PLAYER_OUTFIT_PALETTES).forEach(([id, cfg]) => {
    const bodyKey = cfg.body || id;
    const bodyDef = PLAYER_OUTFIT_BODIES[bodyKey];
    const palette = {
      p: cfg.j || '#2563eb', // Primary
      d: cfg.p || '#1e3a8a', // Dark / Lower
      l: cfg.w || '#ffffff', // Light / Trim
      b: '#0f172a',          // Black / Boots
      s: cfg.y || '#facc15', // Secondary / Gold / Sash
      t: cfg.c || cfg.r || '#dc2626' // Tertiary / Accent
    };

    const downGrid = bodyDef
      ? padBodyTo16(bodyDef.down, 8)
      : CHAR_BITMAPS.TRAINER_DOWN.map((row, idx) => (idx >= 8 ? remapRowToMonSlots(row) : EMPTY_ROW));
    const upGrid = bodyDef
      ? padBodyTo16(bodyDef.up, 7)
      : CHAR_BITMAPS.TRAINER_UP.map((row, idx) => (idx >= 7 ? remapRowToMonSlots(row) : EMPTY_ROW));
    const leftGrid = bodyDef
      ? padBodyTo16(bodyDef.left, 8)
      : CHAR_BITMAPS.TRAINER_LEFT.map((row, idx) => (idx >= 8 ? remapRowToMonSlots(row) : EMPTY_ROW));

    const entry = {
      label: cfg.label || id,
      palette,
      grid: downGrid,
      grids: { down: downGrid, up: upGrid, left: leftGrid }
    };

    PLAYER_OUTFIT_PIXELS[id] = entry;
    DEFAULT_PLAYER_OUTFIT_PIXELS[id] = JSON.parse(JSON.stringify(entry));
  });
})();

function drawOutfitOverlay16(ctx, outfitId, dirKey, dx, dy, size = TILE_SIZE, flipX = false, isSurfing = false) {
  const art = PLAYER_OUTFIT_PIXELS[outfitId] || PLAYER_OUTFIT_PIXELS.classic;
  if (!art || !art.palette) return;
  const grid = (art.grids && art.grids[dirKey]) ? art.grids[dirKey] : art.grid;
  if (!grid) return;

  if (!isSurfing) {
    drawBitmap16(ctx, grid, art.palette, dx, dy, size, flipX);
    return;
  }
  // When surfing, only draw the torso rows (rows 7-10) so the surfboard remains visible
  const surfGrid = grid.map((row, r) => (r >= 7 && r <= 10 ? row : "................"));
  drawBitmap16(ctx, surfGrid, art.palette, dx, dy, size, flipX);
}

function getPlayerAppearance() {
  if (typeof state !== 'undefined' && state && state.playerAppearance) {
    return state.playerAppearance;
  }
  return { haircut: 'cap', hairColor: '#0f172a', skinColor: '#fed7aa', outfit: 'classic' };
}

function buildTrainerPixelGrid(baseGrid, haircut, dirKey, outfit = 'classic', isSurfing = false) {
  const rows = baseGrid.slice();
  const hc = PLAYER_HAIRCUT_OVERLAYS[haircut];
  if (!hc || haircut === 'cap') {
    // Classic cap: bake pixel hair sideburns/back directly into rows 3-4
    if (dirKey === 'up') {
      rows[3] = rows[3].replace(/b/g, 'k');
      if (rows[4] && rows[4].includes('b')) rows[4] = rows[4].replace(/b/g, 'k');
    } else {
      rows[3] = rows[3].replace(/b/g, 'k');
    }
  } else {
    const hairRows = hc[dirKey] || [];
    // Merge hair pixels directly into the 16x16 bitmap and strip underlying cap pixels
    for (let r = 0; r < 16; r++) {
      const baseRow = rows[r] || '................';
      const hairRow = hairRows[r] || '................';
      let merged = '';
      for (let c = 0; c < 16; c++) {
        const hCh = hairRow.charAt(c);
        let bCh = baseRow.charAt(c);
        // Clear cap pixels on head rows (0-3) when using a non-cap haircut
        if (r <= 3 && (bCh === 'r' || bCh === 'w' || bCh === 'b')) {
          bCh = '.';
        }
        if (dirKey === 'up' && r === 4 && bCh === 'b') {
          bCh = 'k';
        }
        let outCh = (hCh && hCh !== '.') ? hCh : bCh;
        // Safety fill on row 3 (cols 3..12) so there is never a gap between hair and head
        if (r === 3 && outCh === '.' && c >= 3 && c <= 12) {
          outCh = (dirKey === 'up') ? 'k' : 's';
        }
        merged += outCh;
      }
      rows[r] = merged;
    }
  }

  // Apply custom traditional outfit body geometry
  const outfitEntry = PLAYER_OUTFIT_PALETTES[outfit];
  const bodyKey = (outfitEntry && outfitEntry.body) ? outfitEntry.body : outfit;
  const bodyDef = PLAYER_OUTFIT_BODIES[bodyKey];
  if (bodyDef && bodyDef[dirKey]) {
    const bodyRows = bodyDef[dirKey];
    if (isSurfing) {
      const startRow = (dirKey === 'down') ? 7 : 6;
      for (let i = 0; i < 4; i++) {
        if (bodyRows[i]) rows[startRow + i] = bodyRows[i];
      }
    } else {
      const startRow = (dirKey === 'up') ? 7 : 8;
      for (let i = 0; i < bodyRows.length && (startRow + i) < 16; i++) {
        rows[startRow + i] = bodyRows[i];
      }
    }
  }

  return rows;
}

function renderPlayerPreviewOnCanvas(canvasEl) {
  if (!canvasEl) return;
  const ctx = canvasEl.getContext('2d');
  ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
  const app = getPlayerAppearance();
  const out = PLAYER_OUTFIT_PALETTES[app.outfit] || PLAYER_OUTFIT_PALETTES.classic;
  const pal = {
    r: out.r, w: out.w, s: app.skinColor || '#fed7aa', b: '#0f172a',
    j: out.j, y: out.y, p: out.p, c: out.c || '#06b6d4', k: app.hairColor || '#0f172a'
  };
  const sz = Math.min(canvasEl.width, canvasEl.height);
  const ox = Math.floor((canvasEl.width - sz) / 2);
  const oy = Math.floor((canvasEl.height - sz) / 2);
  const mergedGrid = buildTrainerPixelGrid(CHAR_BITMAPS.TRAINER_DOWN, app.haircut, 'down', 'classic', false);
  const headOnly = mergedGrid.map((row, r) => (r < 8 ? row : "................"));
  drawBitmap16(ctx, headOnly, pal, ox, oy, sz, false);
  drawOutfitOverlay16(ctx, app.outfit, 'down', ox, oy, sz, false, false);
}

function drawBitmap16(ctx, grid, palette, dx, dy, size = TILE_SIZE, flipX = false) {
  const scale = size / 16;
  for (let r = 0; r < 16; r++) {
    const row = grid[r];
    if (!row) continue;
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (ch === '.' || !palette[ch]) continue;
      ctx.fillStyle = palette[ch];
      const col = flipX ? (15 - c) : c;
      ctx.fillRect(
        Math.floor(dx + col * scale),
        Math.floor(dy + r * scale),
        Math.ceil(scale),
        Math.ceil(scale)
      );
    }
  }
}

function isObstacleCustomModified(tileKey) {
  if (typeof OBSTACLE_DEFS === 'undefined' || typeof DEFAULT_OBSTACLE_DEFS === 'undefined') return false;
  if (!OBSTACLE_DEFS[tileKey] || !DEFAULT_OBSTACLE_DEFS[tileKey]) return false;
  return JSON.stringify(OBSTACLE_DEFS[tileKey].palette) !== JSON.stringify(DEFAULT_OBSTACLE_DEFS[tileKey].palette);
}

function drawOverworldTile(ctx, tile, tx, ty, c, r, theme, animTick) {
  ctx.fillStyle = (c + r) % 2 === 0 ? theme.groundA : theme.groundB;
  ctx.fillRect(tx, ty, TILE_SIZE, TILE_SIZE);

  if (typeof OBSTACLE_DEFS === 'undefined') return;
  const def = OBSTACLE_DEFS[tile];
  if (!def || !def.grid) return;

  const customPal = isObstacleCustomModified(tile);
  const pal = { ...def.palette };

  if (!customPal) {
    if (tile === 'T') {
      pal.t = theme.tree || pal.t;
      pal.l = theme.treeTop || pal.l;
    } else if (tile === 'R') {
      pal.p = theme.rock || pal.p;
      pal.l = theme.rockLight || pal.l;
      pal.d = theme.rockDark || pal.d;
    } else if (tile === 'G') {
      pal.p = theme.grass || pal.p;
      pal.l = theme.grassTip || pal.l;
    } else if (tile === 'P' || tile === 'E' || tile === 'D') {
      if (tile === 'P' || tile === 'E') pal.p = theme.path || pal.p;
      if (tile === 'D') pal.t = theme.path || pal.t;
    }
  }

  const animatedTile = (
    tile === 'W' || tile === 'L' || tile === 'M' || tile === 'F' ||
    tile === 'S' || tile === 'V' || tile === 'Y' || tile === 'w'
  );
  const flipTile = animatedTile && ((animTick + c + r) % 2 === 1);
  drawBitmap16(ctx, def.grid, pal, tx, ty, TILE_SIZE, flipTile);
}

function drawInteractionBubble(ctx, nx, ny, isFacing, dist, animTick, symbol = '!') {
  if (isFacing) {
    const bounceY = animTick % 2 === 0 ? -12 : -15;
    ctx.fillStyle = '#fde047';
    ctx.fillRect(nx + 8, ny + bounceY, 16, 12);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.strokeRect(nx + 8, ny + bounceY, 16, 12);
    ctx.fillStyle = '#0f172a';
    if (symbol === 'NOTE') {
      ctx.fillRect(nx + 14, ny + bounceY + 3, 5, 2);
      ctx.fillRect(nx + 14, ny + bounceY + 3, 2, 6);
      ctx.fillRect(nx + 12, ny + bounceY + 7, 3, 3);
    } else {
      ctx.fillRect(nx + 15, ny + bounceY + 2, 2, 5);
      ctx.fillRect(nx + 15, ny + bounceY + 8, 2, 2);
    }
  } else if (dist <= 3) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.fillRect(nx + 10, ny - 8, 12, 8);
    ctx.fillStyle = symbol === 'NOTE' ? '#f472b6' : '#38bdf8';
    ctx.fillRect(nx + 15, ny - 6, 2, 4);
  }
}

function drawNPCSprite(ctx, npc, playerWorld, isFacingThisNpc, animTick) {
  const nx = npc.x * TILE_SIZE;
  const ny = npc.y * TILE_SIZE;

  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(nx + 6, ny + 26, 20, 4);

  const skinHex = (typeof getNPCSkinColor === 'function') ? getNPCSkinColor(npc) : (npc.skinColor || '#fed7aa');

  const palette = {
    h: npc.hatColor || '#1e3a8a',
    c: npc.shirtColor || '#60a5fa',
    s: skinHex,
    k: getNPCHairColor(npc),
    b: '#0f172a'
  };
  drawBitmap16(ctx, CHAR_BITMAPS.NPC, palette, nx, ny, TILE_SIZE, false);

  const dist = Math.abs(npc.x - playerWorld.gridX) + Math.abs(npc.y - playerWorld.gridY);
  drawInteractionBubble(ctx, nx, ny, isFacingThisNpc, dist, animTick, '!');
}

function drawOverworldPokemonNPC(ctx, pNpc, playerWorld, isFacingThisPoke, animTick) {
  const monKey = pNpc.speciesId || pNpc.monsterId || pNpc.id;
  const art = (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[monKey])
    ? MONSTER_PIXELS[monKey]
    : (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' ? DEFAULT_MONSTER_PIXELS[monKey] : null);
  if (!art || !art.grid) return;

  const basePx = (typeof pNpc.pixelX === 'number') ? pNpc.pixelX : (pNpc.x * TILE_SIZE);
  const basePy = (typeof pNpc.pixelY === 'number') ? pNpc.pixelY : (pNpc.y * TILE_SIZE);
  const nx = Math.round(basePx);
  const bobY = (animTick + pNpc.x) % 2 === 0 ? 0 : -2;
  const ny = Math.round(basePy) + bobY;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(nx + 6, Math.round(basePy) + 26, 20, 4);

  drawBitmap16(ctx, art.grid, art.palette, nx, ny, TILE_SIZE, pNpc.roamDir === 'right');

  const dist = Math.abs(pNpc.x - playerWorld.gridX) + Math.abs(pNpc.y - playerWorld.gridY);
  drawInteractionBubble(ctx, nx, Math.round(basePy), isFacingThisPoke, dist, animTick, 'NOTE');
}

function drawPlayerTrainerSprite(ctx, p, theme, standingTile) {
  const isSurfing = standingTile === 'W';
  const surfBob = isSurfing ? Math.sin(performance.now() / 180) * 2 : 0;
  const px = Math.round(p.pixelX);
  const py = Math.round(p.pixelY + p.hopOffsetY + surfBob);
  const shadowY = Math.round(p.pixelY);

  ctx.fillStyle = isSurfing ? 'rgba(56, 189, 248, 0.45)' : 'rgba(0,0,0,0.38)';
  ctx.fillRect(px + 4, shadowY + 26, 24, 4);

  const app = getPlayerAppearance();
  const outfitPal = PLAYER_OUTFIT_PALETTES[app.outfit] || PLAYER_OUTFIT_PALETTES.classic;
  const palette = {
    r: outfitPal.r,
    w: outfitPal.w,
    s: app.skinColor || '#fed7aa',
    b: '#0f172a',
    j: outfitPal.j,
    y: outfitPal.y,
    p: outfitPal.p,
    c: isSurfing ? '#06b6d4' : (outfitPal.c || '#06b6d4'),
    k: app.hairColor || '#0f172a'
  };

  let grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_DOWN : CHAR_BITMAPS.TRAINER_DOWN;
  let hairDirKey = 'down';
  let flipX = false;
  if (p.dir === 'up') {
    grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_UP : CHAR_BITMAPS.TRAINER_UP;
    hairDirKey = 'up';
  } else if (p.dir === 'left') {
    grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_LEFT : CHAR_BITMAPS.TRAINER_LEFT;
    hairDirKey = 'left';
  } else if (p.dir === 'right') {
    grid = isSurfing ? CHAR_BITMAPS.TRAINER_SURF_LEFT : CHAR_BITMAPS.TRAINER_LEFT;
    hairDirKey = 'left';
    flipX = true;
  }

  const mergedGrid = buildTrainerPixelGrid(grid, app.haircut, hairDirKey, 'classic', isSurfing);
  const baseLayer = isSurfing
    ? mergedGrid
    : mergedGrid.map((row, r) => (r < (hairDirKey === 'up' ? 7 : 8) ? row : "................"));
  drawBitmap16(ctx, baseLayer, palette, px, py, TILE_SIZE, flipX);
  drawOutfitOverlay16(ctx, app.outfit, hairDirKey, px, py, TILE_SIZE, flipX, isSurfing);

  if (standingTile === 'G') {
    ctx.fillStyle = theme.grassTip;
    ctx.fillRect(px + 4, shadowY + 22, 6, 6);
    ctx.fillRect(px + 22, shadowY + 22, 6, 6);
  }
}

function drawFollowerPartner(ctx, theme) {
  const partner = (typeof getActivePlayer === 'function')
    ? getActivePlayer()
    : (state.dex && state.dex[state.activeDexIndex]);
  if (!partner || !state.partnerWorld) return;

  const monId = partner.id || 'bulbasaur';
  const art = (typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[monId])
    ? MONSTER_PIXELS[monId]
    : (typeof DEFAULT_MONSTER_PIXELS !== 'undefined' ? DEFAULT_MONSTER_PIXELS[monId] : null);
  if (!art || !art.grid || !art.palette) return;

  const p = state.playerWorld;
  const pw = state.partnerWorld;

  if (p.isStepping) {
    const elapsed = performance.now() - p.stepStartTime;
    const rawT = Math.min(1, Math.max(0, elapsed / p.stepDurationMs));
    const easedT = typeof easeInOutCubic === 'function' ? easeInOutCubic(rawT) : rawT;
    pw.pixelX = pw.startX + (pw.targetX - pw.startX) * easedT;
    pw.pixelY = pw.startY + (pw.targetY - pw.startY) * easedT;
    pw.hopOffsetY = -Math.sin(rawT * Math.PI) * 4;
  } else {
    pw.pixelX = pw.targetX;
    pw.pixelY = pw.targetY;
    pw.hopOffsetY = Math.sin(performance.now() / 200) * 1.5;
  }

  const px = Math.round(pw.pixelX);
  const py = Math.round(pw.pixelY + pw.hopOffsetY);
  const shadowY = Math.round(pw.pixelY);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(px + 6, shadowY + 26, 20, 4);

  drawBitmap16(ctx, art.grid, art.palette, px, py, TILE_SIZE, pw.dir === 'right');

  const partnerTile = getTileAt(pw.gridX, pw.gridY);
  if (partnerTile === 'G') {
    ctx.fillStyle = theme.grassTip;
    ctx.fillRect(px + 5, shadowY + 23, 5, 5);
    ctx.fillRect(px + 22, shadowY + 23, 5, 5);
  }
}

function drawOverworldCanvas() {
  const canvas = document.getElementById('overworldCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const viewW = canvas.width;
  const viewH = canvas.height;

  const p = state.playerWorld;
  const mapObj = getCurrentMap();
  const theme = mapObj.theme;

  const worldW = MAP_COLS * TILE_SIZE;
  const worldH = MAP_ROWS * TILE_SIZE;

  const camX = Math.max(0, Math.min(worldW - viewW, p.pixelX + TILE_SIZE / 2 - viewW / 2));
  const camY = Math.max(0, Math.min(worldH - viewH, p.pixelY + TILE_SIZE / 2 - viewH / 2));

  ctx.clearRect(0, 0, viewW, viewH);
  ctx.save();
  ctx.translate(-Math.round(camX), -Math.round(camY));

  const animTick = Math.floor(performance.now() / 350);

  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      const tx = c * TILE_SIZE;
      const ty = r * TILE_SIZE;
      if (tx + TILE_SIZE < camX || tx > camX + viewW || ty + TILE_SIZE < camY || ty > camY + viewH) continue;
      drawOverworldTile(ctx, getTileAt(c, r), tx, ty, c, r, theme, animTick);
    }
  }

  if (typeof drawFightingDojoOnCanvas === 'function') {
    drawFightingDojoOnCanvas(ctx, animTick);
  }

  if (typeof drawFloorItemsOnCanvas === 'function') {
    drawFloorItemsOnCanvas(ctx, performance.now());
  }

  const facingNpc = getFacingNPC();
  if (mapObj.npcs) {
    mapObj.npcs.forEach(npc => {
      if (typeof isNPCActiveOnMap === 'function' && !isNPCActiveOnMap(npc)) return;
      if (npc.isMonster || npc.monsterId) {
        drawOverworldPokemonNPC(ctx, npc, p, facingNpc && facingNpc.id === npc.id, animTick);
      } else {
        drawNPCSprite(ctx, npc, p, facingNpc && facingNpc.id === npc.id, animTick);
      }
    });
  }

  const facingPoke = typeof getFacingPokeNPC === 'function' ? getFacingPokeNPC() : null;
  if (mapObj.pokeNpcs) {
    mapObj.pokeNpcs.forEach(pNpc => {
      if (typeof isNPCActiveOnMap === 'function' && !isNPCActiveOnMap(pNpc)) return;
      drawOverworldPokemonNPC(ctx, pNpc, p, facingPoke && facingPoke.id === pNpc.id, animTick);
    });
  }

  const pw = state.partnerWorld;
  if (pw && pw.pixelY <= p.pixelY) {
    drawFollowerPartner(ctx, theme);
    drawPlayerTrainerSprite(ctx, p, theme, getTileAt(p.gridX, p.gridY));
  } else {
    drawPlayerTrainerSprite(ctx, p, theme, getTileAt(p.gridX, p.gridY));
    drawFollowerPartner(ctx, theme);
  }

  ctx.restore();
}