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
    "....yyjjjjjj....",
    "...yyjjjjjjjj...",
    "...yyjjjjjjjj...",
    "....yjjjjjjj....",
    ".....pppppp.....",
    ".....pp..pp.....",
    "....bbb..bb.....",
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
    "....yyjjjjjj....",
    "...yyjjjjjjjj...",
    "....yjjjjjjj....",
    ".....pppppp.....",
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

const EXTRA_30_HAIRCUTS = {
  afro: {
    label: 'Afro',
    down: ["...kkkkkkkkkk...","..kkkkkkkkkkkk..",".kkkkkkkkkkkkkk.",".kkkksssssskkkk.",".kkk........kkk.","..k..........k..","................","................"],
    up:   ["...kkkkkkkkkk...","..kkkkkkkkkkkk..",".kkkkkkkkkkkkkk.",".kkkkkkkkkkkkkk.",".kkkkkkkkkkkkkk.","..kkkkkkkkkkkk..","................","................"],
    left: ["...kkkkkkkkkk...","..kkkkkkkkkkkk..",".kkkkkkkkkkkkkk.","...sskkkkkkkkkk.",".....kkkkkkkkkk.","......kkkkkkkk..","................","................"]
  },
  mohawk: {
    label: 'Punk Mohawk',
    down: ["......kkkk......","......kkkk......","......kkkk......","...ssskkkksss...","................","................","................","................"],
    up:   ["......kkkk......","......kkkk......","......kkkk......","......kkkk......","......kkkk......","......kkkk......","................","................"],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...",".....kkkkkkk....","...ss....kkk....","................","................","................","................"]
  },
  pompadour: {
    label: 'Retro Pompadour',
    down: ["...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...kksssssskk...","...k........k...","................","................","................"],
    up:   ["...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...kkkkkkkkkk...","....kkkkkkkk....","................","................","................"],
    left: [".kkkkkkkkkkk....","kkkkkkkkkkkkk...","..kkkkkkkkkkkk..","...sskkkkkkkk...",".......kkkkk....","................","................","................"]
  },
  buzzcut: {
    label: 'Buzz Cut',
    down: ["................","....kkkkkkkk....","...kkkkkkkkkk...","...kksssssskk...","................","................","................","................"],
    up:   ["................","....kkkkkkkk....","...kkkkkkkkkk...","...kkkkkkkkkk...","....kkkkkkkk....","................","................","................"],
    left: ["................","....kkkkkkkk....","...kkkkkkkkkk...","...sskkkkkkkk...","................","................","................","................"]
  },
  bob_cut: {
    label: 'Classic Bob',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkksssssskkk..","..kk........kk..","..kk........kk..","..kkk......kkk..","................"],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","................"],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...sskkkkkkkkk..","......kkkkkkkk..","......kkkkkkkk..","......kkkkkkkk..","................"]
  },
  pixie: {
    label: 'Pixie Cut',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkssssskkk..","...k........k...","................","................","................"],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...kkkkkkkkkk...","....kkkkkkkk....","................","................","................"],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...sskkkkkkkk...",".......kkkkk....","................","................","................"]
  },
  braids: {
    label: 'Twin Braids',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkksssssskkk..","..kk........kk..","..rk........kr..","..kk........kk..","..rk........kr.."],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kk.kkkkkk.kk..","..rk.kkkkkk.kr..","..kk........kk..","..rk........kr.."],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...sskkkkkkkk...","........kkkkk...","........krrkk...","........kkkk....","........krrk...."]
  },
  top_bun: {
    label: 'High Top Bun',
    down: [".....kkkkkk.....",".....krrrrk.....","...kkkkkkkkkk...","..kkksssssskkk..","...k........k...","................","................","................"],
    up:   [".....kkkkkk.....",".....krrrrk.....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...kkkkkkkkkk...","................","................","................"],
    left: ["......kkkkkk....","......krrrrk....","...kkkkkkkkkk...","...sskkkkkkkk...","................","................","................","................"]
  },
  double_buns: {
    label: 'Space Buns',
    down: ["..kkk......kkk..",".kkkkk....kkkkk.","..kkkkkkkkkkkk..","..kkksssssskkk..","...k........k...","................","................","................"],
    up:   ["..kkk......kkk..",".kkkkk....kkkkk.","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...kkkkkkkkkk...","................","................","................"],
    left: ["....kkk..kkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...sskkkkkkkk...","................","................","................","................"]
  },
  dreadlocks: {
    label: 'Dreadlocks',
    down: ["...k.kk.kk.k....","..kkkkkkkkkkkk..",".k.kkkkkkkkkk.k.",".k.kksssssskk.k.",".k.k........k.k.",".k.k........k.k.",".k.k........k.k.","................"],
    up:   ["...k.kk.kk.k....","..kkkkkkkkkkkk..",".k.kkkkkkkkkk.k.",".k.kkkkkkkkkk.k.",".k.kk.kkkk.kk.k.",".k.kk.kkkk.kk.k.",".k.k..kkkk..k.k.","................"],
    left: ["...k.kk.kk.k....","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...sskk.kk.kk.k.","......k.kk.kk.k.","......k.kk.kk.k.","......k.k..k..k.","................"]
  },
  cornrows: {
    label: 'Cornrows',
    down: ["....kk.kk.kk....","...kk.kk.kk.k...","..kk.kk.kk.kk...","..kkksssssskkk..","...k........k...","................","................","................"],
    up:   ["....kk.kk.kk....","...kk.kk.kk.k...","..kk.kk.kk.kk...","..kk.kk.kk.kk...","...kk.kk.kk.k...","....kk.kk.kk....","................","................"],
    left: ["....kkkkkkkk....","...k.k.k.k.kk...","..kkkkkkkkkkkk..","...sskk.kk.kk...","........kk.kk...","................","................","................"]
  },
  mullet: {
    label: 'Retro Mullet',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkksssssskkk..","..kk........kk..",".kkk........kkk.",".kk..........kk.","................"],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..",".kkkkkkkkkkkkkk.",".kkkkkkkkkkkkkk.",".kkkkkkkkkkkkkk.","..kkkkkkkkkkkk.."],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...sskkkkkkkk...","........kkkkkkk.","........kkkkkkk.",".........kkkkkk.","................"]
  },
  undercut: {
    label: 'Sleek Undercut',
    down: ["...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...ssskkkksss...","................","................","................","................"],
    up:   ["...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...bbbbbbbbbb...","....bbbbbbbb....","................","................","................"],
    left: ["..kkkkkkkkkkk...","..kkkkkkkkkkkk..","...kkkkkkkkkkk..","...ssbbbbbbbb...","................","................","................","................"]
  },
  curly_mop: {
    label: 'Curly Mop',
    down: ["...k.kkkk.k.....","..kkkkkkkkkk....",".kkkkkkkkkkkk...",".kkksssssskkk...","..kk........kk..","................","................","................"],
    up:   ["...k.kkkk.k.....","..kkkkkkkkkk....",".kkkkkkkkkkkk...",".kkkkkkkkkkkk...","..kkkkkkkkkk....","................","................","................"],
    left: ["...k.kkkk.k.....","..kkkkkkkkkk....",".kkkkkkkkkkkk...","...sskkkkkkkk...",".......kkkkk....","................","................","................"]
  },
  wavy_long: {
    label: 'Long Wavy',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkksssssskkk..",".kk..........kk.","..kk........kk..",".kk..........kk.","..kk........kk.."],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..",".kkkkkkkkkkkkkk.","..kkkkkkkkkkkk..",".kkkkkkkkkkkkkk.","..kkkkkkkkkkkk.."],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...sskkkkkkkkk..",".......kkkkkkk..","......kkkkkkkk..",".......kkkkkkk..","......kkkkkkkk.."]
  },
  side_shave: {
    label: 'Side Shave',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkssssss...","..kk............","..kk............","................","................"],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkbbbb..","..kkkkkkk.bbbb..","..kkkkkk........","................","................"],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...ssbbbbbbbbb..","................","................","................","................"]
  },
  hime_cut: {
    label: 'Hime Cut',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkksssssskkk..","..kkk......kkk..","..kkk......kkk..","..kk........kk..","..kk........kk.."],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk.."],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...sskkkkkkkkk..",".....kkkkkkkkk..",".....kkkkkkkkk..",".......kkkkkkk..",".......kkkkkkk.."]
  },
  samurai_topknot: {
    label: 'Samurai Topknot',
    down: ["......kkkk......","......kwwk......","...kkkkkkkkkk...","..kkksssssskkk..","...k........k...","................","................","................"],
    up:   ["......kkkk......","......kwwk......","...kkkkkkkkkk...","..kkkkkkkkkkkk..","...kkkkkkkkkk...","................","................","................"],
    left: [".....kkkkkk.....","......kwwk......","...kkkkkkkkkk...","...sskkkkkkkk...","................","................","................","................"]
  },
  wizard_hat: {
    label: 'Wizard Hat',
    down: [".......bb.......","......bbbb......",".....bbbybb.....",".bbbbbbbbbbbbbb.","..kkksssssskkk..","..kk........kk..","................","................"],
    up:   [".......bb.......","......bbbb......",".....bbbbbb.....",".bbbbbbbbbbbbbb.","..kkkkkkkkkkkk..","...kkkkkkkkkk...","................","................"],
    left: [".......bb.......","......bbbb......",".....bbbybb.....",".bbbbbbbbbbbbbb.","...sskkkkkkkk...",".......kkkkk....","................","................"]
  },
  cowboy_hat: {
    label: 'Cowboy Hat',
    down: ["....yyyyyyyy....","...yyyyyyyyyy...","..yybbbbbbbbyy..","yyyyyyyyyyyyyyyy","..kkksssssskkk..","................","................","................"],
    up:   ["....yyyyyyyy....","...yyyyyyyyyy...","..yybbbbbbbbyy..","yyyyyyyyyyyyyyyy","..kkkkkkkkkkkk..","................","................","................"],
    left: ["....yyyyyyyy....","...yyyyyyyyyy...","..yybbbbbbbbyy..","yyyyyyyyyyyyyyyy","...sskkkkkkkk...","................","................","................"]
  },
  straw_hat: {
    label: 'Straw Hat',
    down: ["....yyyyyyyy....","...yyyyyyyyyy...","..yyrrrrrrrryy..","yyyyyyyyyyyyyyyy","..kkksssssskkk..","................","................","................"],
    up:   ["....yyyyyyyy....","...yyyyyyyyyy...","..yyrrrrrrrryy..","yyyyyyyyyyyyyyyy","..kkkkkkkkkkkk..","................","................","................"],
    left: ["....yyyyyyyy....","...yyyyyyyyyy...","..yyrrrrrrrryy..","yyyyyyyyyyyyyyyy","...sskkkkkkkk...","................","................","................"]
  },
  beanie_short: {
    label: 'Knit Beanie',
    down: ["......rrrr......","...rrrrrrrrrr...","..rrwwwwwwwwrr..","..kkksssssskkk..","................","................","................","................"],
    up:   ["......rrrr......","...rrrrrrrrrr...","..rrwwwwwwwwrr..","..kkkkkkkkkkkk..","................","................","................","................"],
    left: ["......rrrr......","...rrrrrrrrrr...","..rrwwwwwwwwrr..","...sskkkkkkkk...","................","................","................","................"]
  },
  headband_ninja: {
    label: 'Ninja Headband',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..rrwwwwwwwwrr..","..kkksssssskkk..","................","................","................","................"],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..rrrrrrrrrrrr..","..kkkkkkkkkkkk..","......rr.rr.....","................","................","................"],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..wwwwrrrrrrrr..","...sskkkkkkkk...","................","................","................","................"]
  },
  cat_ears: {
    label: 'Cat Ears',
    down: ["..kk........kk..",".krrk..kk..krrk.","..kkkkkkkkkkkk..","..kkksssssskkk..","..kk........kk..","................","................","................"],
    up:   ["..kk........kk..",".kkkk..kk..kkkk.","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...kkkkkkkkkk...","................","................","................"],
    left: ["...kk....kk.....","..krrk..krrk....","..kkkkkkkkkkkk..","...sskkkkkkkk...",".......kkkkk....","................","................","................"]
  },
  crown_royal: {
    label: 'Royal Crown',
    down: ["..y...yyyy...y..","..yy.yyyyyy.yy..","..yyyyryyryyyy..","..kkksssssskkk..","..kk........kk..","................","................","................"],
    up:   ["..y...yyyy...y..","..yy.yyyyyy.yy..","..yyyyyyyyyyyy..","..kkkkkkkkkkkk..","...kkkkkkkkkk...","................","................","................"],
    left: ["..y...yyyy...y..","..yy.yyyyyy.yy..","..yyyyryyryyyy..","...sskkkkkkkk...",".......kkkkk....","................","................","................"]
  },
  bow_ribbon: {
    label: 'Big Ribbon Bow',
    down: ["..rrr......rrr..",".rrrrr.rr.rrrrr.","..kkkkkkkkkkkk..","..kkksssssskkk..","..kk........kk..","..kk........kk..","................","................"],
    up:   ["..rrr......rrr..",".rrrrr.rr.rrrrr.","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...kkkkkkkkkk...","................","................"],
    left: ["...rrr....rrr...","..rrrrrrrrrrrr..","..kkkkkkkkkkkk..","...sskkkkkkkk...",".......kkkkkk...","................","................","................"]
  },
  flower_crown: {
    label: 'Flower Crown',
    down: ["....kkkkkkkk....","..rrwyyrryywrr..","..kkkkkkkkkkkk..","..kkksssssskkk..","..kk........kk..","................","................","................"],
    up:   ["....kkkkkkkk....","..rrwyyrryywrr..","..kkkkkkkkkkkk..","..kkkkkkkkkkkk..","...kkkkkkkkkk...","................","................","................"],
    left: ["....kkkkkkkk....","..rrwyyrryywrr..","..kkkkkkkkkkkk..","...sskkkkkkkk...",".......kkkkk....","................","................","................"]
  },
  viking_helm: {
    label: 'Viking Helm',
    down: ["ww..bbbbbbbb..ww",".wwbbbbbbbbbbww.","..bbyyyyyyyybb..","..kkksssssskkk..","................","................","................","................"],
    up:   ["ww..bbbbbbbb..ww",".wwbbbbbbbbbbww.","..bbyyyyyyyybb..","..kkkkkkkkkkkk..","................","................","................","................"],
    left: ["....bbbbbbbb.ww.","...bbbbbbbbbbww.","..bbyyyyyyyybb..","...sskkkkkkkk...","................","................","................","................"]
  },
  aviator_goggles: {
    label: 'Aviator Goggles',
    down: ["....kkkkkkkk....","...kkkkkkkkkk...","..bbwwbkkbwwbb..","..kkksssssskkk..","................","................","................","................"],
    up:   ["....kkkkkkkk....","...kkkkkkkkkk...","..bbbbbbbbbbbb..","..kkkkkkkkkkkk..","................","................","................","................"],
    left: ["....kkkkkkkk....","...kkkkkkkkkk...","..wwbbbbbbbbbb..","...sskkkkkkkk...","................","................","................","................"]
  },
  bald_shine: {
    label: 'Clean Shaven',
    down: ["................","....ssssssss....","...sswwssssss...","...ssssssssss...","................","................","................","................"],
    up:   ["................","....ssssssss....","...ssssssssss...","...ssssssssss...","....ssssssss....","................","................","................"],
    left: ["................","....ssssssss....","...sswwssssss...","...ssssssssss...","................","................","................","................"]
  }
};

Object.assign(PLAYER_HAIRCUT_OVERLAYS, EXTRA_30_HAIRCUTS);
Object.assign(DEFAULT_PLAYER_HAIRCUT_OVERLAYS, JSON.parse(JSON.stringify(EXTRA_30_HAIRCUTS)));

const CHROMA_OCCUPATION_HAIRCUTS = {
  occ_astrophysicist: { label: "Astrophysicist (Glasses & Neat Hair)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kkbbssssbbkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "...bb.kkkkkkk...", "................", "................", "................"] },
  occ_meteorologist: { label: "Meteorologist (Knit Beanie)", down: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkkkkkkkkkkk..", "................", "................", "................", "................"], left: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_paleontologist: { label: "Paleontologist (Safari Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkksssssskkk..", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_computer_scientist: { label: "Computer Scientist (Glasses)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kkbbssssbbkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "...bb.kkkkkkk...", "................", "................", "................"] },
  occ_cosmologist: { label: "Cosmologist (Glasses & Neat Hair)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kkbbssssbbkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "...bb.kkkkkkk...", "................", "................", "................"] },
  occ_geologist: { label: "Geologist (Field Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkksssssskkk..", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_botanist: { label: "Botanist (Sun Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkksssssskkk..", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_entomologist: { label: "Entomologist (Safari Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkksssssskkk..", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_ecologist: { label: "Ecologist (Field Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkksssssskkk..", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_professor: { label: "Professor (Glasses)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kkbbssssbbkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "...bb.kkkkkkk...", "................", "................", "................"] },
  occ_teacher: { label: "Teacher (Bun & Glasses)", down: [".....kkkkkk.....", "....kkkkkkkk....", "...kkkkkkkkkk...", "..kkksssssskkk..", "..kkbwsssswbkk..", "..kk........kk..", "................", "................"], up: [".....kkkkkk.....", "....krrrrrrk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................"], left: ["......kkkkkk....", "....kkkkkkkk....", "...kkkkkkkkkk...", "...sskkkkkkkkk..", "...bw.kkkkkkk...", "................", "................", "................"] },
  occ_student: { label: "Student (Graduation Cap)", down: ["..bbbbbbbbbbbb..", ".bbbbbbbbbbbbbb.", "....bbbbbbbb.y..", "..kkksssssskk...", "................", "................", "................", "................"], up: ["..bbbbbbbbbbbb..", ".bbbbbbbbbbbbbb.", "....bbbbbbbb....", "..kkkkkkkkkkkk..", "................", "................", "................", "................"], left: ["..bbbbbbbbbbbb..", ".bbbbbbbbbbbbbb.", "....bbbbbbbb.y..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_mathematician: { label: "Mathematician (Glasses)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kkbbssssbbkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "...bb.kkkkkkk...", "................", "................", "................"] },
  occ_psychologist: { label: "Psychologist (Glasses)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kkbbssssbbkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "...bb.kkkkkkk...", "................", "................", "................"] },
  occ_marine_archaeologist: { label: "Marine Archaeologist (Explorer Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkksssssskkk..", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_human_ecologist: { label: "Human Ecologist (Dark Shades)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..bbbbbssbbbbb..", "..kkksssssskkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..bbbbkkkkkkkk..", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_nurse: { label: "Nurse (Nurse Cap)", down: ["....wwwwwwww....", "...wwwrwwrwww...", "...wwrrrrrrww...", "..kkksssssskkk..", "..kk........kk..", "..kk........kk..", "................", "................"], up: ["....wwwwwwww....", "...wwwwwwwwww...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................"], left: ["....wwwwwwww....", "...wwrrwwwwww...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", ".......kkkkkkk..", "................", "................", "................"] },
  occ_police: { label: "Police (Peaked Cap)", down: ["...bbbbbbbbbb...", "..bbbbyyyybbbb..", "..bbbbbbbbbbbb..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..bbbbbbbbbbbb..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["...bbbbbbbbbb...", "..yybbbbbbbbbb..", ".bbbbbbbbbbbbb..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_fireman: { label: "Fireman (Fire Helmet)", down: ["....rrrrrrrr....", "...rrryyyyrrr...", "..rrrrrrrrrrrr..", ".rrksssssssskrr.", "................", "................", "................", "................"], up: ["....rrrrrrrr....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", ".rrrrrrrrrrrrrr.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....rrrrrrrr....", "..yyyrrrrrrrrr..", ".rrrrrrrrrrrrrr.", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_politician: { label: "Politician (Styled Waves)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", ".kk..........kk.", ".kk..........kk.", "..k..........k..", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "......kkkkkkkk..", ".......kkkkkkk..", "........kkkkk...", "................"] },
  occ_judge: { label: "Judge (Barrister Wig)", down: ["...wwwwwwwwww...", "..wwwwwwwwwwww..", ".wwwwsssssswwww.", ".www........www.", ".www........www.", "..ww........ww..", "................", "................"], up: ["...wwwwwwwwww...", "..wwwwwwwwwwww..", ".wwwwwwwwwwwwww.", ".wwwwwwwwwwwwww.", ".wwwwwwwwwwwwww.", "..wwwwwwwwwwww..", "................", "................"], left: ["...wwwwwwwwww...", "..wwwwwwwwwwww..", "...sswwwwwwwww..", "......wwwwwwww..", "......wwwwwwww..", ".......wwwwww...", "................", "................"] },
  occ_social_worker: { label: "Social Worker (Bun & Glasses)", down: [".....kkkkkk.....", "....kkkkkkkk....", "...kkkkkkkkkk...", "..kkksssssskkk..", "..kkbwsssswbkk..", "..kk........kk..", "................", "................"], up: [".....kkkkkk.....", "....krrrrrrk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................"], left: ["......kkkkkk....", "....kkkkkkkk....", "...kkkkkkkkkk...", "...sskkkkkkkkk..", "...bw.kkkkkkk...", "................", "................", "................"] },
  occ_counselor: { label: "Counselor (Wavy Hair)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", ".kk..........kk.", ".kk..........kk.", "..k..........k..", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "......kkkkkkkk..", ".......kkkkkkk..", "........kkkkk...", "................"] },
  occ_publisher: { label: "Publisher (Press Fedora)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkwwyyyywwkk..", ".kkkkkkkkkkkkkk.", "..kkksssssskkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..wwyykkkkkkkk..", ".kkkkkkkkkkkkkk.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_journalist: { label: "Journalist (Press Fedora)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkwwyyyywwkk..", ".kkkkkkkkkkkkkk.", "..kkksssssskkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..wwyykkkkkkkk..", ".kkkkkkkkkkkkkk.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_reporter: { label: "Reporter (Press Fedora)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkwwyyyywwkk..", ".kkkkkkkkkkkkkk.", "..kkksssssskkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..wwyykkkkkkkk..", ".kkkkkkkkkkkkkk.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_correspondent: { label: "Correspondent (Field Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkksssssskkk..", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_influencer: { label: "Influencer (Glam Waves)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", ".kk..........kk.", ".kk..........kk.", "..k..........k..", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "......kkkkkkkk..", ".......kkkkkkk..", "........kkkkk...", "................"] },
  occ_pilot: { label: "Pilot (Aviator Cap & Goggles)", down: ["....kkkkkkkk....", "...bbbbbbbbbb...", "..bbwwbkkbwwbb..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..kkkkkkkkkkkk..", "................", "................", "................", "................"], left: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..wwbbbbbbbbbb..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_flight_attendant: { label: "Flight Attendant (Pillbox Hat)", down: [".....rrrrrr.....", "....rrryyrrr....", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: [".....rrrrrr.....", "....rrrrrrrr....", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".....rrrrrr.....", "....yyrrrrrr....", "..kkkkkkkkkkkk..", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_chauffeur: { label: "Chauffeur (Peaked Cap)", down: ["...bbbbbbbbbb...", "..bbbbyyyybbbb..", "..bbbbbbbbbbbb..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..bbbbbbbbbbbb..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["...bbbbbbbbbb...", "..yybbbbbbbbbb..", ".bbbbbbbbbbbbb..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_captain: { label: "Captain (Captain Hat)", down: ["...wwwwwwwwww...", "..wwwwyyyywwww..", "..bbbbbbbbbbbb..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["...wwwwwwwwww...", "..wwwwwwwwwwww..", "..bbbbbbbbbbbb..", "..kkkkkkkkkkkk..", "................", "................", "................", "................"], left: ["...wwwwwwwwww...", "..yywwwwwwwwww..", ".bbbbbbbbbbbbb..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_sailor: { label: "Sailor (Sailor Cap)", down: ["....wwwwwwww....", "...wwwwwwwwww...", "..wwrrrrrrrrww..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....wwwwwwww....", "...wwwwwwwwww...", "..wwrrrrrrrrww..", "..kkkkkkkkkkkk..", "................", "................", "................", "................"], left: ["....wwwwwwww....", "...wwwwwwwwww...", "..wwrrrrrrrrww..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_f1_racer: { label: "F1 Racer (Racing Helmet)", down: ["...rrrrrrrrrr...", "..rrrrwwwwrrrr..", "..rrbbbbbbbbrr..", "..rrbbbbbbbbrr..", "...rrrrrrrrrr...", "................", "................", "................"], up: ["...rrrrrrrrrr...", "..rrrrwwwwrrrr..", "..rrrrrrrrrrrr..", "..rrrrrrrrrrrr..", "...rrrrrrrrrr...", "................", "................", "................"], left: ["...rrrrrrrrrr...", "..rrrrwwwwrrrr..", "..bbbbbrrrrrrr..", "..bbbbbrrrrrrr..", "...rrrrrrrrrr...", "................", "................", "................"] },
  occ_scuba_diver: { label: "Scuba Diver (Dive Mask)", down: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbksssssskbb..", "..bwwwwwbwwwwb..", "..bwwwwwbwwwwb..", "................", "................", "................"], up: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..bbbbbbbbbbbb..", "...bbbbbbbbbb...", "................", "................", "................"], left: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..wwbbbbbbbbbb..", "..wwbbbbbbbbbb..", "...bbbbbbbbbb...", "................", "................", "................"] },
  occ_biathlete: { label: "Biathlete (Ski Beanie)", down: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkkkkkkkkkkk..", "................", "................", "................", "................"], left: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_cyclist: { label: "Cyclist (Aero Helmet)", down: ["...rrrrrrrrrr...", "..rrwwrrrrwwrr..", "..rrrrrrrrrrrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["...rrrrrrrrrr...", "..rrwwrrrrwwrr..", "..rrrrrrrrrrrr..", "...kkkkkkkkkk...", "................", "................", "................", "................"], left: ["..rrrrrrrrrrr...", ".rrrwwrrrrrrr...", "..rrrrrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_runner: { label: "Runner (Headband)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_football_player: { label: "Football Player (Headband)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_basketball_player: { label: "Basketball Player (Headband)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_swimmer: { label: "Swimmer (Swim Cap)", down: ["....rrrrrrrr....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..rrksssssskrr..", "................", "................", "................", "................"], up: ["....rrrrrrrr....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..rrrrrrrrrrrr..", "................", "................", "................", "................"], left: ["....rrrrrrrr....", "...rrrrrrrrrr...", "..wwrrrrrrrrrr..", "...ssrrrrrrrr...", "................", "................", "................", "................"] },
  occ_triathlete: { label: "Triathlete (Aero Helmet)", down: ["...rrrrrrrrrr...", "..rrwwrrrrwwrr..", "..rrrrrrrrrrrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["...rrrrrrrrrr...", "..rrwwrrrrwwrr..", "..rrrrrrrrrrrr..", "...kkkkkkkkkk...", "................", "................", "................", "................"], left: ["..rrrrrrrrrrr...", ".rrrwwrrrrrrr...", "..rrrrrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_blacksmith: { label: "Blacksmith (Bandana)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_contractor: { label: "Contractor (Hard Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yyyyyyyyyyyy..", ".yyksssssssskyy.", "................", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yyyyyyyyyyyy..", ".yyyyyyyyyyyyyy.", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", ".yyyyyyyyyyyyy..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_engineer: { label: "Engineer (Hard Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yyyyyyyyyyyy..", ".yyksssssssskyy.", "................", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yyyyyyyyyyyy..", ".yyyyyyyyyyyyyy.", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", ".yyyyyyyyyyyyy..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_electrical_engineer: { label: "Electrical Engineer (Hard Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yyyyyyyyyyyy..", ".yyksssssssskyy.", "................", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yyyyyyyyyyyy..", ".yyyyyyyyyyyyyy.", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", ".yyyyyyyyyyyyy..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_electrician: { label: "Electrician (Hard Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yyyyyyyyyyyy..", ".yyksssssssskyy.", "................", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yyyyyyyyyyyy..", ".yyyyyyyyyyyyyy.", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", ".yyyyyyyyyyyyy..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_technician: { label: "Technician (Safety Goggles)", down: ["....kkkkkkkk....", "...bbbbbbbbbb...", "..bbwwbkkbwwbb..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..kkkkkkkkkkkk..", "................", "................", "................", "................"], left: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..wwbbbbbbbbbb..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_mechanic: { label: "Mechanic (Bandana)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_developer: { label: "Developer (Headphones)", down: ["...bbbbbbbbbb...", "..bkkkkkkkkkkb..", ".bbkkkkkkkkkkbb.", ".bbkksssssskkbb.", ".bb..........bb.", "................", "................", "................"], up: ["...bbbbbbbbbb...", "..bkkkkkkkkkkb..", ".bbkkkkkkkkkkbb.", ".bbkkkkkkkkkkbb.", ".bbkkkkkkkkkkbb.", "................", "................", "................"], left: ["...bbbbbbbbbb...", "..kkkkkkkkkkkk..", "..kkkbbkkkkkkk..", "...ssbbkkkkkk...", ".....bb.........", "................", "................", "................"] },
  occ_game_designer: { label: "Game Designer (Headphones)", down: ["...bbbbbbbbbb...", "..bkkkkkkkkkkb..", ".bbkkkkkkkkkkbb.", ".bbkksssssskkbb.", ".bb..........bb.", "................", "................", "................"], up: ["...bbbbbbbbbb...", "..bkkkkkkkkkkb..", ".bbkkkkkkkkkkbb.", ".bbkkkkkkkkkkbb.", ".bbkkkkkkkkkkbb.", "................", "................", "................"], left: ["...bbbbbbbbbb...", "..kkkkkkkkkkkk..", "..kkkbbkkkkkkk..", "...ssbbkkkkkk...", ".....bb.........", "................", "................", "................"] },
  occ_plumber: { label: "Plumber (Work Cap)", down: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".rrrrrrrrrrr....", "rrrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_farmer: { label: "Farmer (Straw Hat)", down: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkksssssskkk..", "................", "................", "................"], up: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....yyyyyyyy....", "...yyyyyyyyyy...", "..yybbbbbbbbyy..", ".yyyyyyyyyyyyyy.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_carpenter: { label: "Carpenter (Bandana)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_cleaner: { label: "Cleaner (Bandana)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_housekeeper: { label: "Housekeeper (Headpiece)", down: ["....wwwwwwww....", "...wwwrwwrwww...", "...wwrrrrrrww...", "..kkksssssskkk..", "..kk........kk..", "..kk........kk..", "................", "................"], up: ["....wwwwwwww....", "...wwwwwwwwww...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................"], left: ["....wwwwwwww....", "...wwrrwwwwww...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", ".......kkkkkkk..", "................", "................", "................"] },
  occ_janitor: { label: "Janitor (Work Cap)", down: ["...bbbbbbbbbb...", "..bbbbyyyybbbb..", "..bbbbbbbbbbbb..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..bbbbbbbbbbbb..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["...bbbbbbbbbb...", "..yybbbbbbbbbb..", ".bbbbbbbbbbbbb..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_chef: { label: "Chef (Toque Hat)", down: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...wwssssssww...", "...kk......kk...", "................", "................", "................"], up: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...kkkkkkkkkk...", "................", "................", "................"], left: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_painter: { label: "Painter (Beret)", down: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".rrrrrrrrrrr....", "rrrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_sculptor: { label: "Sculptor (Beret)", down: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".rrrrrrrrrrr....", "rrrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_product_designer: { label: "Product Designer (Shades)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..bbbbbssbbbbb..", "..kkksssssskkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..bbbbkkkkkkkk..", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_fashion_designer: { label: "Fashion Designer (Glam Waves)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", ".kk..........kk.", ".kk..........kk.", "..k..........k..", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "......kkkkkkkk..", ".......kkkkkkk..", "........kkkkk...", "................"] },
  occ_graphic_designer: { label: "Graphic Designer (Beret)", down: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".rrrrrrrrrrr....", "rrrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_decorator: { label: "Decorator (Beret)", down: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".rrrrrrrrrrr....", "rrrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_actor: { label: "Actor (Styled Waves)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", ".kk..........kk.", ".kk..........kk.", "..k..........k..", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "......kkkkkkkk..", ".......kkkkkkk..", "........kkkkk...", "................"] },
  occ_photographer: { label: "Photographer (Beret)", down: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: ["..rrrrrrrrrr....", ".rrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".rrrrrrrrrrr....", "rrrrrrrrrrrrr...", "..kkkkkkkkkkkk..", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_videographer: { label: "Videographer (Bandana)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_dj: { label: "DJ (Headphones)", down: ["...bbbbbbbbbb...", "..bkkkkkkkkkkb..", ".bbkkkkkkkkkkbb.", ".bbkksssssskkbb.", ".bb..........bb.", "................", "................", "................"], up: ["...bbbbbbbbbb...", "..bkkkkkkkkkkb..", ".bbkkkkkkkkkkbb.", ".bbkkkkkkkkkkbb.", ".bbkkkkkkkkkkbb.", "................", "................", "................"], left: ["...bbbbbbbbbb...", "..kkkkkkkkkkkk..", "..kkkbbkkkkkkk..", "...ssbbkkkkkk...", ".....bb.........", "................", "................", "................"] },
  occ_singer: { label: "Singer (Glam Waves)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkksssssskkk..", ".kk..........kk.", ".kk..........kk.", "..k..........k..", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "...sskkkkkkkkk..", "......kkkkkkkk..", ".......kkkkkkk..", "........kkkkk...", "................"] },
  occ_guitarist: { label: "Guitarist (Rock Spikes)", down: [".k..k..kk..k..k.", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: [".k..k..kk..k..k.", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".k..k..kk..k....", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkk..", "...sskkkkkkkkk..", ".......kkkkkk...", "................", "................", "................"] },
  occ_drummer: { label: "Drummer (Rock Spikes)", down: [".k..k..kk..k..k.", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: [".k..k..kk..k..k.", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".k..k..kk..k....", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkk..", "...sskkkkkkkkk..", ".......kkkkkk...", "................", "................", "................"] },
  occ_breakdancer: { label: "Breakdancer (Bandana)", down: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..rrrrrrrrrrrr..", "..kkkkkkkkkkkk..", ".....rr..rr.....", "................", "................", "................"], left: ["....kkkkkkkk....", "...rrrrrrrrrr...", "..wwwwrrrrrrrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_priest: { label: "Priest (Tonsure)", down: ["................", "....ssssssss....", "...sswwssssss...", "...ssssssssss...", "................", "................", "................", "................"], up: ["................", "....ssssssss....", "...ssssssssss...", "...ssssssssss...", "....ssssssss....", "................", "................", "................"], left: ["................", "....ssssssss....", "...sswwssssss...", "...ssssssssss...", "................", "................", "................", "................"] },
  occ_monk: { label: "Monk (Shaved Head)", down: ["................", "....ssssssss....", "...sswwssssss...", "...ssssssssss...", "................", "................", "................", "................"], up: ["................", "....ssssssss....", "...ssssssssss...", "...ssssssssss...", "....ssssssss....", "................", "................", "................"], left: ["................", "....ssssssss....", "...sswwssssss...", "...ssssssssss...", "................", "................", "................", "................"] },
  occ_witch: { label: "Witch (Pointed Hat)", down: [".......bb.......", "......bbbb......", ".....bbyybb.....", ".bbbbbbbbbbbbbb.", "..kkksssssskkk..", "..kk........kk..", "..kk........kk..", "................"], up: [".......bb.......", "......bbbb......", ".....bbyybb.....", ".bbbbbbbbbbbbbb.", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................"], left: [".......bb.......", "......bbbb......", ".....bbyybb.....", ".bbbbbbbbbbbbbb.", "...sskkkkkkkk...", ".......kkkkkk...", "................", "................"] },
  occ_wizard: { label: "Wizard (Pointed Hat)", down: [".......bb.......", "......bbbb......", ".....bbyybb.....", ".bbbbbbbbbbbbbb.", "..kkksssssskkk..", "..kk........kk..", "..kk........kk..", "................"], up: [".......bb.......", "......bbbb......", ".....bbyybb.....", ".bbbbbbbbbbbbbb.", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................"], left: [".......bb.......", "......bbbb......", ".....bbyybb.....", ".bbbbbbbbbbbbbb.", "...sskkkkkkkk...", ".......kkkkkk...", "................", "................"] },
  occ_game_tester: { label: "Game Tester (Headset)", down: ["...bbbbbbbbbb...", "..bkkkkkkkkkkb..", ".bbkkkkkkkkkkbb.", ".bbkksssssskkbb.", ".bb..........bb.", "................", "................", "................"], up: ["...bbbbbbbbbb...", "..bkkkkkkkkkkb..", ".bbkkkkkkkkkkbb.", ".bbkkkkkkkkkkbb.", ".bbkkkkkkkkkkbb.", "................", "................", "................"], left: ["...bbbbbbbbbb...", "..kkkkkkkkkkkk..", "..kkkbbkkkkkkk..", "...ssbbkkkkkk...", ".....bb.........", "................", "................", "................"] },
  occ_sweet_tester: { label: "Sweet Tester (Pastry Hat)", down: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...wwssssssww...", "...kk......kk...", "................", "................", "................"], up: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...kkkkkkkkkk...", "................", "................", "................"], left: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_toy_tester: { label: "Toy Tester (Knit Beanie)", down: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkksssssskkk..", "................", "................", "................", "................"], up: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "..kkkkkkkkkkkk..", "................", "................", "................", "................"], left: ["......yyyy......", "...rrrrrrrrrr...", "..rrwwwwwwwwrr..", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_spy: { label: "Spy (Fedora)", down: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbrrrrrrrrbb..", ".bbbbbbbbbbbbbb.", "..kkksssssskkk..", "................", "................", "................"], up: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbrrrrrrrrbb..", ".bbbbbbbbbbbbbb.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbrrrrrrrrbb..", ".bbbbbbbbbbbbbb.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_cereal_killer: { label: "Cereal Killer (Chef Hat)", down: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...wwssssssww...", "...kk......kk...", "................", "................", "................"], up: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...kkkkkkkkkk...", "................", "................", "................"], left: ["...ww.wwww.ww...", "...wwwwwwwwww...", "...wwwwwwwwww...", "...sskkkkkkkk...", "................", "................", "................", "................"] },
  occ_gangster: { label: "Gangster (Fedora)", down: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbrrrrrrrrbb..", ".bbbbbbbbbbbbbb.", "..kkksssssskkk..", "................", "................", "................"], up: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbrrrrrrrrbb..", ".bbbbbbbbbbbbbb.", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbrrrrrrrrbb..", ".bbbbbbbbbbbbbb.", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_criminal: { label: "Criminal (Ski Mask)", down: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..bbssbbbbssbb..", "..bbbbssssbbbb..", "................", "................", "................"], up: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..bbbbbbbbbbbb..", "...bbbbbbbbbb...", "................", "................", "................"], left: ["....bbbbbbbb....", "...bbbbbbbbbb...", "..bbbbbbbbbbbb..", "..ssbbbbbbbbbb..", "...bbbbbbbbbb...", "................", "................", "................"] },
  occ_punisher: { label: "Vigilante (Dark Shades)", down: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..bbbbbssbbbbb..", "..kkksssssskkk..", "................", "................", "................"], up: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: ["....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "..bbbbkkkkkkkk..", "...sskkkkkkkk...", "................", "................", "................"] },
  occ_jobless: { label: "Drifter (Messy Hair)", down: ["...k.kkkk.k.....", "..kkkkkkkkkk....", ".kkkkkkkkkkkk...", ".kkksssssskkk...", "..kk........kk..", "................", "................", "................"], up: ["...k.kkkk.k.....", "..kkkkkkkkkk....", ".kkkkkkkkkkkk...", ".kkkkkkkkkkkk...", "..kkkkkkkkkk....", "................", "................", "................"], left: ["...k.kkkk.k.....", "..kkkkkkkkkk....", ".kkkkkkkkkkkk...", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_homeless: { label: "Stranded (Messy Hair)", down: ["...k.kkkk.k.....", "..kkkkkkkkkk....", ".kkkkkkkkkkkk...", ".kkksssssskkk...", "..kk........kk..", "................", "................", "................"], up: ["...k.kkkk.k.....", "..kkkkkkkkkk....", ".kkkkkkkkkkkk...", ".kkkkkkkkkkkk...", "..kkkkkkkkkk....", "................", "................", "................"], left: ["...k.kkkk.k.....", "..kkkkkkkkkk....", ".kkkkkkkkkkkk...", "...sskkkkkkkk...", ".......kkkkk....", "................", "................", "................"] },
  occ_psychopath: { label: "Wild Mandrill (Spiky Mane)", down: [".k..k..kk..k..k.", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkksssssskkk..", "..kk........kk..", "................", "................", "................"], up: [".k..k..kk..k..k.", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkkk.", "..kkkkkkkkkkkk..", "...kkkkkkkkkk...", "................", "................", "................"], left: [".k..k..kk..k....", "..kkkkkkkkkkkk..", ".kkkkkkkkkkkkk..", "...sskkkkkkkkk..", ".......kkkkkk...", "................", "................", "................"] },
  occ_alien: { label: "Alien (Antennae)", down: ["..y..........y..", "...k........k...", "....kkkkkkkk....", "...kkkkkkkkkk...", "..kkksssssskkk..", "................", "................", "................"], up: ["..y..........y..", "...k........k...", "....kkkkkkkk....", "...kkkkkkkkkk...", "..kkkkkkkkkkkk..", "................", "................", "................"], left: ["...y....y.......", "....k..k........", "....kkkkkkkk....", "...kkkkkkkkkk...", "...sskkkkkkkk...", "................", "................", "................"] }
};
Object.assign(PLAYER_HAIRCUT_OVERLAYS, CHROMA_OCCUPATION_HAIRCUTS);
Object.assign(DEFAULT_PLAYER_HAIRCUT_OVERLAYS, JSON.parse(JSON.stringify(CHROMA_OCCUPATION_HAIRCUTS)));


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
    left: ["....wwjjjjjj....", "...wwjjjjjjjj...", "...yyyyyyyyyrr..", "....yyyyyyyyrr..", "....pppppppp....", "....pppppppp....", "....www..ww....."]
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
    left: ["....wwrrrrrr....", "...ccrrrrrrrr...", "...ccyrrrrrrr...", "...ccwrrrrrr....", "...ccrrrrrrr....", "...wwwwwwwww....", "....bbb..bb....."]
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
    left: ["....wwrrrrrr....", "...yyrrrrrrrr...", "...jjjjjjjjjj...", "..jjjjjppjjjjj..", "..jjjjjppjjjjj..", "..pppppppppppp..", "....www..ww....."]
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
    left: ["....wwpppppp....", "...wwpppppppp...", "....wwpppppp....", "....rjrjrjrj....", "....jrjrjrjr....", "....www..ww.....", "....bbb..bb....."]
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
    left: ["....jjjjjjjj....", "...jyyyyyyyyj...", "...jccccccccj...", "...jrrrrrrrrj...", "...wwwwwwwwww...", ".....pp..pp.....", "....bbb..bb....."]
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
    left: ["....ryjjjjjj....", "...rwyjjjjjjj...", "...ryjjjjjjjj...", "....rjjjjjjj....", "....pypypypy....", ".....pp..pp.....", "....bbb..bb....."]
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
    left: ["....yyjjjjjj....", "...yyjjjjjjjj...", "...yyjjjjjjjj...", "....yjjjjjjj....", "....yyyyyyyy....", "....www..ww.....", "....yyy..yy....."]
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
    left: ["....yyjjjjjj....", "...yyjjjjjjjj...", "...yyjjjjjjjj...", "....pjjjjjjj....", "....ppjjjjjj....", ".....pp..pp.....", "....bbb..bb....."]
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
    left: ["....wwjjjjjj....", "...wwwjjjjjjj...", "....wwjjjjjj....", "...wwwppppppp...", "..wwwwpppppppp..", "....www..ww.....", "....bbb..bb....."]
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
    left: ["....wjwwwwww....", "...yyjwwwwwww...", "....jjjjjjjj....", "....yyjjjjjj....", ".....pp..pp.....", "....www..ww.....", "....bbb..bb....."]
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
    left: ["....yyjjjjjj....", "...wwjjjjjjjj...", "....jjjjjjjj....", "...rrjjjjjjrrr..", "..ppprrrrrrrrr..", "..pppyyyyyyyyy..", "....bbb..bb....."]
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
    left: ["....yyjjjjjj....", "...yyjjjjjjjj...", "...yyjjjjjjjj...", "....yjjjjjjj....", "....jjjjjjjj....", "....yyyyyyyy....", "....bbb..bb....."]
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
    left: ["....rrjjjjjj....", "...jrrjjjjjjj...", "...jjrrjjjjjj...", "....jjrrjjjj....", "....yyyyyyyy....", "....pppppppp....", "....bbb..bb....."]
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
    left: ["....wwwwwwww....", "...yyjjjjjjjj...", "...yyjjjjjjjj...", "...cccccccccc...", "...wwwwwwwwww...", ".....pp..pp.....", "....bbb..bb....."]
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
    left: ["....rrwwwwww....", "...rrjwwwwwww...", "...yyyyyyyyyy...", "....pppppppp....", ".....pp..pp.....", "....bbb..bb.....", "....bbb..bb....."]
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
    left: ["....rycyrycy....", "...ryjjjjjjjj...", "...jjjjjjjjjj...", "....pppppppp....", "....pypypypy....", ".....pp..pp.....", "....sss..ss....."]
  }
};

Object.assign(PLAYER_OUTFIT_BODIES, {
  occ_labcoat: { down: ["..wwwwjjjjwwww..", ".wwwwjjyyjjwwww.", ".wwwwjjyyjjwwww.", "..wwwjjjjjjwww..", "..wwwwppppwwww..", "...wwwpp.ppwww..", "....bbb..bbb...."], up: ["..wwwwwwwwwwww..", ".wwwwwwwwwwwwww.", ".wwwwwwwwwwwwww.", "..wwwwwwwwwwww..", "..wwwwwwwwwwww..", "...wwwpp.ppwww..", "....bbb..bbb...."], left: ["....jjwwwwww....", "...jyywwwwwww...", "...jyywwwwwww...", "....jjwwwwww....", "....ppwwwwww....", ".....pp..pp.....", "....bbb..bb....."] },
  occ_suit: { down: ["...jjjwwwwjjj...", "..jjjjwrrwjjjj..", "..jjjjwrrwjjjj..", "...jjjjyyjjjj...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], up: ["...jjjjjjjjjj...", "..jjjjjjjjjjjj..", "..jjjjjjjjjjjj..", "...jjjjjjjjjj...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], left: ["....wwjjjjjj....", "...wrrjjjjjjj...", "...wrrjjjjjjj...", "....yyjjjjjj....", "....pppppppp....", ".....pp..pp.....", "....bbb..bb....."] },
  occ_scrubs: { down: ["...jjjwwwwjjj...", "..jjjjjwwjjjjj..", "..jjjjrjjjjjjj..", "...jjjjjjjjjj...", "....pppppppp....", "....ppp..ppp....", "....www..www...."], up: ["...jjjjjjjjjj...", "..jjjjjjjjjjjj..", "..jjjjjjjjjjjj..", "...jjjjjjjjjj...", "....pppppppp....", "....ppp..ppp....", "....www..www...."], left: ["....wwjjjjjj....", "...wwjjjjjjjj...", "...rjjjjjjjjj...", "....jjjjjjjj....", "....pppppppp....", ".....pp..pp.....", "....www..ww....."] },
  occ_firegear: { down: ["...jjjyyyyjjj...", "..jjjjyyyyjjjj..", "..jyyyyyyyyyyj..", "...jjjrrrrjjj...", "...pppyyyyppp...", "....ppp..ppp....", "....bbb..bbb...."], up: ["...jjjjjjjjjj...", "..jjjjyyyyjjjj..", "..jyyyyyyyyyyj..", "...jjjjjjjjjj...", "...pppyyyyppp...", "....ppp..ppp....", "....bbb..bbb...."], left: ["....yyjjjjjj....", "...yyyyjjjjjj...", "...yyyyyyyyyy...", "....rrjjjjjj....", "....ppyyyypp....", ".....pp..pp.....", "....bbb..bb....."] },
  occ_uniform: { down: ["...jjjjjjjjjj...", "..jjyjjbbjjyjj..", "..jjjjjbbjjjjj..", "...bbbbyybbbb...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], up: ["...jjjjjjjjjj...", "..jjjjjjjjjjjj..", "..jjjjjjjjjjjj..", "...bbbbbbbbbb...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], left: ["....jjjjjjjj....", "...byjjjjjjjj...", "...bjjjjjjjjj...", "....yybbbbbb....", "....pppppppp....", ".....pp..pp.....", "....bbb..bb....."] },
  occ_overalls: { down: ["...jjpwwwwpjj...", "..jjjpwwwwpjjj..", "..jjjpyyyypjjj..", "...jjppppppjj...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], up: ["...jjpwwwwpjj...", "..jjjppppppjjj..", "..jjjppppppjjj..", "...jjppppppjj...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], left: ["....pwjjjjjj....", "...pwwjjjjjjj...", "...pypjjjjjjj...", "....ppjjjjjj....", "....pppppppp....", ".....pp..pp.....", "....bbb..bb....."] },
  occ_hivis: { down: ["...jjywwwwyjj...", "..jjyywwwwyyjj..", "..jjyyyyyyyyjj..", "...jjywwwwyjj...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], up: ["...jjywwwwyjj...", "..jjyywwwwyyjj..", "..jjyyyyyyyyjj..", "...jjywwwwyjj...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], left: ["....ywjjjjjj....", "...yywjjjjjjj...", "...yyyyyyyyyy...", "....ywjjjjjj....", "....pppppppp....", ".....pp..pp.....", "....bbb..bb....."] },
  occ_apron: { down: ["...jjjwwwwjjj...", "..jjjwwwwwwjjj..", "..jjjwwrrwwjjj..", "...jjwwwwwwjj...", "....pwwwwwwp....", "....ppp..ppp....", "....bbb..bbb...."], up: ["...jjjjjjjjjj...", "..jjjwwwwwwjjj..", "..jjjjjjjjjjjj..", "...jjjjjjjjjj...", "....pppppppp....", "....ppp..ppp....", "....bbb..bbb...."], left: ["....wwjjjjjj....", "...wwwjjjjjjj...", "...wrwjjjjjjj...", "...wwwjjjjjj....", "...wwwpppppp....", ".....pp..pp.....", "....bbb..bb....."] },
  occ_jersey: { down: ["...jjjwwwwjjj...", "..jjjwwyywwjjj..", "..jjjjwwwwjjjj..", "...rrrrrrrrrr...", "....pppppppp....", "....sss..sss....", "....www..www...."], up: ["...jjjwwwwjjj...", "..jjjwwyywwjjj..", "..jjjjwwwwjjjj..", "...rrrrrrrrrr...", "....pppppppp....", "....sss..sss....", "....www..www...."], left: ["....wwjjjjjj....", "...wywjjjjjjj...", "...wwwjjjjjjj...", "....rrrrrrrr....", "....pppppppp....", ".....ss..ss.....", "....www..ww....."] },
  occ_swimwear: { down: ["...ssjjjjjjss...", "..sssjjyyjjsss..", "..sssjjjjjjsss..", "...ssppppppss...", "....pppppppp....", "....sss..sss....", "....sss..sss...."], up: ["...ssjjjjjjss...", "..sssjjjjjjsss..", "..sssjjjjjjsss..", "...ssppppppss...", "....pppppppp....", "....sss..sss....", "....sss..sss...."], left: ["....jjjjjjss....", "...jjyjjjjsss...", "...jjjjjjjsss...", "....ppppppps....", "....pppppppp....", ".....ss..ss.....", ".....ss..ss....."] },
  occ_racing: { down: ["...jjjwwwwjjj...", "..jjrrwwwwrrjj..", "..jjjjyyyyjjjj..", "...jjjwwwwjjj...", "...ppjwwwwjpp...", "....ppp..ppp....", "....bbb..bbb...."], up: ["...jjjwwwwjjj...", "..jjrrwwwwrrjj..", "..jjjjwwwwjjjj..", "...jjjwwwwjjj...", "...ppjwwwwjpp...", "....ppp..ppp....", "....bbb..bbb...."], left: ["....wwjjjjjj....", "...wwrjjjjjjj...", "...yyjjjjjjjj...", "....wwjjjjjj....", "....wwpppppp....", ".....pp..pp.....", "....bbb..bb....."] },
  occ_robe: { down: ["...jjjwwwwjjj...", "..jjjjjyyjjjjj..", "..jjjjjyyjjjjj..", "..jjjjjyyjjjjj..", "..pppppppppppp..", "..ppppyyyypppp..", "....bbb..bbb...."], up: ["...jjjjjjjjjj...", "..jjjjjjjjjjjj..", "..jjjjjjjjjjjj..", "..jjjjjjjjjjjj..", "..pppppppppppp..", "..ppppyyyypppp..", "....bbb..bbb...."], left: ["....wwjjjjjj....", "...yyjjjjjjjj...", "...yyjjjjjjjj...", "...yyjjjjjjjj...", "...pppppppppp...", "...pppyyyyppp...", "....bbb..bb....."] },
  occ_street: { down: ["...jjjrrrrjjj...", "..jjjjryyrjjjj..", "..jjjjrrrrjjjj..", "...wwwwwwwwww...", "....pppppppp....", "....ppp..ppp....", "....www..www...."], up: ["...jjjjjjjjjj...", "..jjjjrrrrjjjj..", "..jjjjjjjjjjjj..", "...wwwwwwwwww...", "....pppppppp....", "....ppp..ppp....", "....www..www...."], left: ["....rrjjjjjj....", "...ryrjjjjjjj...", "...rrrjjjjjjj...", "....wwwwwwww....", "....pppppppp....", ".....pp..pp.....", "....www..ww....."] },
  occ_scifi: { down: ["...jjjccccjjj...", "..jjjccyyccjjj..", "..jjjjccccjjjj..", "...bbbbbbbbbb...", "...ppccccccpp...", "....ppp..ppp....", "....bbb..bbb...."], up: ["...jjjccccjjj...", "..jjjccccccjjj..", "..jjjjccccjjjj..", "...bbbbbbbbbb...", "...ppccccccpp...", "....ppp..ppp....", "....bbb..bbb...."], left: ["....ccjjjjjj....", "...cyjjjjjjjj...", "...ccjjjjjjjj...", "....bbbbbbbb....", "....ccpppppp....", ".....pp..pp.....", "....bbb..bb....."] }
});

Object.assign(PLAYER_OUTFIT_PALETTES, {
  occ_astrophysicist: { label: "Astrophysicist (Lab Coat)", body: 'occ_labcoat', r: '#7e22ce', w: '#f8fafc', j: '#581c87', y: '#facc15', p: '#1e1b4b', c: '#c084fc' },
  occ_meteorologist: { label: "Meteorologist (Weather Coat)", body: 'occ_labcoat', r: '#0284c7', w: '#f0f9ff', j: '#0369a1', y: '#facc15', p: '#1e293b', c: '#38bdf8' },
  occ_paleontologist: { label: "Paleontologist (Field Uniform)", body: 'occ_uniform', r: '#78350f', w: '#fef3c7', j: '#b45309', y: '#facc15', p: '#451a03', c: '#d97706' },
  occ_computer_scientist: { label: "Computer Scientist (Tech Suit)", body: 'occ_suit', r: '#0284c7', w: '#e0f2fe', j: '#1e293b', y: '#38bdf8', p: '#0f172a', c: '#22d3ee' },
  occ_cosmologist: { label: "Cosmologist (Observatory Coat)", body: 'occ_labcoat', r: '#4f46e5', w: '#f8fafc', j: '#312e81', y: '#facc15', p: '#0f172a', c: '#818cf8' },
  occ_geologist: { label: "Geologist (Field Overalls)", body: 'occ_overalls', r: '#92400e', w: '#fef3c7', j: '#b45309', y: '#f59e0b', p: '#451a03', c: '#d97706' },
  occ_botanist: { label: "Botanist (Lab Coat)", body: 'occ_labcoat', r: '#15803d', w: '#f0fdf4', j: '#16a34a', y: '#fde047', p: '#14532d', c: '#4ade80' },
  occ_entomologist: { label: "Entomologist (Field Uniform)", body: 'occ_uniform', r: '#65a30d', w: '#ecfccb', j: '#4d7c0f', y: '#facc15', p: '#365314', c: '#84cc16' },
  occ_ecologist: { label: "Ecologist (High-Vis Vest)", body: 'occ_hivis', r: '#0d9488', w: '#f0fdfa', j: '#16a34a', y: '#fde047', p: '#115e59', c: '#2dd4bf' },
  occ_professor: { label: "Professor (Lab Coat)", body: 'occ_labcoat', r: '#0284c7', w: '#ffffff', j: '#dc2626', y: '#facc15', p: '#334155', c: '#38bdf8' },
  occ_teacher: { label: "Teacher (Suit)", body: 'occ_suit', r: '#8b5cf6', w: '#ffffff', j: '#a855f7', y: '#facc15', p: '#3b0764', c: '#f472b6' },
  occ_student: { label: "Student (Blazer)", body: 'occ_suit', r: '#1d4ed8', w: '#ffffff', j: '#2563eb', y: '#facc15', p: '#1e293b', c: '#ef4444' },
  occ_mathematician: { label: "Mathematician (Suit)", body: 'occ_suit', r: '#4f46e5', w: '#eef2ff', j: '#4338ca', y: '#facc15', p: '#1e1b4b', c: '#818cf8' },
  occ_psychologist: { label: "Psychologist (Suit)", body: 'occ_suit', r: '#4338ca', w: '#f8fafc', j: '#6366f1', y: '#fde047', p: '#1e293b', c: '#a5b4fc' },
  occ_marine_archaeologist: { label: "Marine Archaeologist (Field Uniform)", body: 'occ_uniform', r: '#0e7490', w: '#fef3c7', j: '#92400e', y: '#facc15', p: '#164e63', c: '#22d3ee' },
  occ_human_ecologist: { label: "Human Ecologist (Dark Lab Coat)", body: 'occ_labcoat', r: '#0f172a', w: '#cbd5e1', j: '#1e293b', y: '#ef4444', p: '#020617', c: '#64748b' },
  occ_nurse: { label: "Nurse (Scrubs)", body: 'occ_scrubs', r: '#f43f5e', w: '#ffffff', j: '#fda4af', y: '#facc15', p: '#f43f5e', c: '#fb7185' },
  occ_police: { label: "Police (Uniform)", body: 'occ_uniform', r: '#1e3a8a', w: '#f8fafc', j: '#1d4ed8', y: '#facc15', p: '#0f172a', c: '#60a5fa' },
  occ_fireman: { label: "Fireman (Turnout Gear)", body: 'occ_firegear', r: '#dc2626', w: '#fef08a', j: '#991b1b', y: '#facc15', p: '#450a0a', c: '#f97316' },
  occ_politician: { label: "Politician (Suit)", body: 'occ_suit', r: '#ec4899', w: '#ffffff', j: '#db2777', y: '#facc15', p: '#1e293b', c: '#fbcfe8' },
  occ_judge: { label: "Judge (Robe)", body: 'occ_robe', r: '#0f172a', w: '#ffffff', j: '#1e293b', y: '#facc15', p: '#020617', c: '#cbd5e1' },
  occ_social_worker: { label: "Social Worker (Blazer)", body: 'occ_suit', r: '#0d9488', w: '#f0fdfa', j: '#14b8a6', y: '#fde047', p: '#134e4a', c: '#5eead4' },
  occ_counselor: { label: "Counselor (Blazer)", body: 'occ_suit', r: '#7e22ce', w: '#faf5ff', j: '#9333ea', y: '#facc15', p: '#3b0764', c: '#d8b4fe' },
  occ_publisher: { label: "Publisher (Suit)", body: 'occ_suit', r: '#581c87', w: '#f8fafc', j: '#6b21a8', y: '#facc15', p: '#1e1b4b', c: '#c084fc' },
  occ_journalist: { label: "Journalist (Suit)", body: 'occ_suit', r: '#0284c7', w: '#ffffff', j: '#0369a1', y: '#facc15', p: '#1e293b', c: '#7dd3fc' },
  occ_reporter: { label: "Reporter (Suit)", body: 'occ_suit', r: '#dc2626', w: '#ffffff', j: '#b91c1c', y: '#facc15', p: '#1e293b', c: '#fca5a5' },
  occ_correspondent: { label: "Correspondent (Safari Jacket)", body: 'occ_uniform', r: '#d97706', w: '#fef3c7', j: '#b45309', y: '#fde047', p: '#451a03', c: '#fbbf24' },
  occ_influencer: { label: "Influencer (Streetwear)", body: 'occ_street', r: '#ec4899', w: '#ffffff', j: '#f472b6', y: '#fde047', p: '#be185d', c: '#38bdf8' },
  occ_pilot: { label: "Pilot (Flight Uniform)", body: 'occ_uniform', r: '#1e3a8a', w: '#ffffff', j: '#1e293b', y: '#facc15', p: '#0f172a', c: '#60a5fa' },
  occ_flight_attendant: { label: "Flight Attendant (Suit)", body: 'occ_suit', r: '#2563eb', w: '#ffffff', j: '#1d4ed8', y: '#facc15', p: '#1e3a8a', c: '#ef4444' },
  occ_chauffeur: { label: "Chauffeur (Suit)", body: 'occ_suit', r: '#1e293b', w: '#ffffff', j: '#0f172a', y: '#facc15', p: '#020617', c: '#94a3b8' },
  occ_captain: { label: "Captain (Naval Uniform)", body: 'occ_uniform', r: '#1e3a8a', w: '#ffffff', j: '#0f172a', y: '#facc15', p: '#1e293b', c: '#38bdf8' },
  occ_sailor: { label: "Sailor (Uniform)", body: 'occ_uniform', r: '#0284c7', w: '#ffffff', j: '#f8fafc', y: '#facc15', p: '#1d4ed8', c: '#ef4444' },
  occ_f1_racer: { label: "F1 Racer (Racing Suit)", body: 'occ_racing', r: '#dc2626', w: '#ffffff', j: '#ef4444', y: '#facc15', p: '#991b1b', c: '#0f172a' },
  occ_scuba_diver: { label: "Scuba Diver (Wetsuit)", body: 'occ_scifi', r: '#0284c7', w: '#38bdf8', j: '#0f172a', y: '#facc15', p: '#1e293b', c: '#22d3ee' },
  occ_biathlete: { label: "Biathlete (Ski Suit)", body: 'occ_racing', r: '#0284c7', w: '#f0f9ff', j: '#0369a1', y: '#facc15', p: '#0f172a', c: '#38bdf8' },
  occ_cyclist: { label: "Cyclist (Jersey)", body: 'occ_jersey', r: '#f59e0b', w: '#ffffff', j: '#eab308', y: '#0f172a', p: '#1e293b', c: '#ef4444' },
  occ_runner: { label: "Runner (Track Jersey)", body: 'occ_jersey', r: '#ef4444', w: '#ffffff', j: '#dc2626', y: '#facc15', p: '#1e293b', c: '#fb923c' },
  occ_football_player: { label: "Football Player (Jersey)", body: 'occ_jersey', r: '#16a34a', w: '#ffffff', j: '#facc15', y: '#15803d', p: '#1d4ed8', c: '#22c55e' },
  occ_basketball_player: { label: "Basketball Player (Jersey)", body: 'occ_jersey', r: '#7e22ce', w: '#ffffff', j: '#facc15', y: '#7e22ce', p: '#581c87', c: '#a855f7' },
  occ_swimmer: { label: "Swimmer (Swimwear)", body: 'occ_swimwear', r: '#0284c7', w: '#e0f2fe', j: '#0ea5e9', y: '#fde047', p: '#0369a1', c: '#38bdf8' },
  occ_triathlete: { label: "Triathlete (Tri-Suit)", body: 'occ_swimwear', r: '#ea580c', w: '#ffffff', j: '#f97316', y: '#facc15', p: '#1e293b', c: '#38bdf8' },
  occ_blacksmith: { label: "Blacksmith (Forge Apron)", body: 'occ_apron', r: '#78350f', w: '#cbd5e1', j: '#334155', y: '#f97316', p: '#1e293b', c: '#ef4444' },
  occ_contractor: { label: "Contractor (High-Vis Vest)", body: 'occ_hivis', r: '#eab308', w: '#f8fafc', j: '#f97316', y: '#facc15', p: '#1e3a8a', c: '#fb923c' },
  occ_engineer: { label: "Engineer (High-Vis Vest)", body: 'occ_hivis', r: '#0284c7', w: '#ffffff', j: '#0369a1', y: '#facc15', p: '#1e293b', c: '#38bdf8' },
  occ_electrical_engineer: { label: "Electrical Engineer (Insulated Suit)", body: 'occ_scifi', r: '#4f46e5', w: '#e0e7ff', j: '#312e81', y: '#facc15', p: '#1e293b', c: '#38bdf8' },
  occ_electrician: { label: "Electrician (Overalls)", body: 'occ_overalls', r: '#f59e0b', w: '#fef08a', j: '#1e3a8a', y: '#facc15', p: '#0f172a', c: '#38bdf8' },
  occ_technician: { label: "Technician (Coveralls)", body: 'occ_overalls', r: '#0d9488', w: '#ccfbf1', j: '#115e59', y: '#facc15', p: '#1e293b', c: '#2dd4bf' },
  occ_mechanic: { label: "Mechanic (Overalls)", body: 'occ_overalls', r: '#1e3a8a', w: '#cbd5e1', j: '#dc2626', y: '#facc15', p: '#1e3a8a', c: '#94a3b8' },
  occ_developer: { label: "Developer (Hoodie)", body: 'occ_street', r: '#2563eb', w: '#e0f2fe', j: '#1e293b', y: '#38bdf8', p: '#0f172a', c: '#22c55e' },
  occ_game_designer: { label: "Game Designer (Streetwear)", body: 'occ_street', r: '#db2777', w: '#ffffff', j: '#be185d', y: '#facc15', p: '#1e293b', c: '#38bdf8' },
  occ_plumber: { label: "Plumber (Overalls)", body: 'occ_overalls', r: '#dc2626', w: '#ffffff', j: '#ef4444', y: '#facc15', p: '#2563eb', c: '#1d4ed8' },
  occ_farmer: { label: "Farmer (Overalls)", body: 'occ_overalls', r: '#ca8a04', w: '#fef08a', j: '#dc2626', y: '#facc15', p: '#1d4ed8', c: '#16a34a' },
  occ_carpenter: { label: "Carpenter (Overalls)", body: 'occ_overalls', r: '#92400e', w: '#fef3c7', j: '#b45309', y: '#facc15', p: '#1e3a8a', c: '#d97706' },
  occ_cleaner: { label: "Cleaner (Work Scrubs)", body: 'occ_scrubs', r: '#0d9488', w: '#f0fdfa', j: '#14b8a6', y: '#fde047', p: '#0f766e', c: '#5eead4' },
  occ_housekeeper: { label: "Housekeeper (Apron)", body: 'occ_apron', r: '#0284c7', w: '#ffffff', j: '#0369a1', y: '#fde047', p: '#1e3a8a', c: '#7dd3fc' },
  occ_janitor: { label: "Janitor (Overalls)", body: 'occ_overalls', r: '#15803d', w: '#dcfce7', j: '#166534', y: '#facc15', p: '#14532d', c: '#4ade80' },
  occ_chef: { label: "Chef (Apron)", body: 'occ_apron', r: '#ffffff', w: '#f8fafc', j: '#e2e8f0', y: '#facc15', p: '#1e293b', c: '#dc2626' },
  occ_painter: { label: "Painter (Smock & Apron)", body: 'occ_apron', r: '#ec4899', w: '#ffffff', j: '#f59e0b', y: '#38bdf8', p: '#1e293b', c: '#ef4444' },
  occ_sculptor: { label: "Sculptor (Studio Apron)", body: 'occ_apron', r: '#78716c', w: '#f5f5f4', j: '#a8a29e', y: '#d6d3d1', p: '#44403c', c: '#e7e5e4' },
  occ_product_designer: { label: "Product Designer (Minimalist Suit)", body: 'occ_suit', r: '#1e293b', w: '#f8fafc', j: '#334155', y: '#94a3b8', p: '#0f172a', c: '#38bdf8' },
  occ_fashion_designer: { label: "Fashion Designer (Couture Suit)", body: 'occ_suit', r: '#be185d', w: '#fdf2f8', j: '#ec4899', y: '#facc15', p: '#500724', c: '#f472b6' },
  occ_graphic_designer: { label: "Graphic Designer (Streetwear)", body: 'occ_street', r: '#7c3aed', w: '#f5f3ff', j: '#6d28d9', y: '#facc15', p: '#1e1b4b', c: '#22d3ee' },
  occ_decorator: { label: "Decorator (Work Apron)", body: 'occ_apron', r: '#a855f7', w: '#faf5ff', j: '#c084fc', y: '#fde047', p: '#581c87', c: '#f472b6' },
  occ_actor: { label: "Actor (Stage Suit)", body: 'occ_suit', r: '#991b1b', w: '#ffffff', j: '#b91c1c', y: '#facc15', p: '#1e293b', c: '#f87171' },
  occ_photographer: { label: "Photographer (Utility Vest)", body: 'occ_uniform', r: '#334155', w: '#e2e8f0', j: '#475569', y: '#facc15', p: '#0f172a', c: '#38bdf8' },
  occ_videographer: { label: "Videographer (Crew Vest)", body: 'occ_uniform', r: '#475569', w: '#f8fafc', j: '#1e293b', y: '#ef4444', p: '#0f172a', c: '#94a3b8' },
  occ_dj: { label: "DJ (Streetwear)", body: 'occ_street', r: '#06b6d4', w: '#cffafe', j: '#0f172a', y: '#22d3ee', p: '#1e293b', c: '#f43f5e' },
  occ_singer: { label: "Singer (Stage Outfit)", body: 'occ_street', r: '#f43f5e', w: '#ffe4e6', j: '#e11d48', y: '#facc15', p: '#4c0519', c: '#fb7185' },
  occ_guitarist: { label: "Guitarist (Rock Jacket)", body: 'occ_street', r: '#111827', w: '#f8fafc', j: '#dc2626', y: '#facc15', p: '#0f172a', c: '#ef4444' },
  occ_drummer: { label: "Drummer (Stage Jacket)", body: 'occ_street', r: '#d97706', w: '#fef3c7', j: '#1e293b', y: '#facc15', p: '#0f172a', c: '#f97316' },
  occ_breakdancer: { label: "Breakdancer (Tracksuit)", body: 'occ_street', r: '#eab308', w: '#ffffff', j: '#f59e0b', y: '#facc15', p: '#1e3a8a', c: '#ef4444' },
  occ_priest: { label: "Priest (Vestments)", body: 'occ_robe', r: '#f8fafc', w: '#ffffff', j: '#1e293b', y: '#facc15', p: '#0f172a', c: '#fde047' },
  occ_monk: { label: "Monk (Saffron Robe)", body: 'occ_robe', r: '#f97316', w: '#fed7aa', j: '#ea580c', y: '#facc15', p: '#9a3412', c: '#fb923c' },
  occ_witch: { label: "Witch (Robe)", body: 'occ_robe', r: '#581c87', w: '#f3e8ff', j: '#4c1d95', y: '#facc15', p: '#1e1b4b', c: '#a855f7' },
  occ_wizard: { label: "Wizard (Robe)", body: 'occ_robe', r: '#1d4ed8', w: '#dbeafe', j: '#1e3a8a', y: '#facc15', p: '#0f172a', c: '#38bdf8' },
  occ_game_tester: { label: "Game Tester (Hoodie)", body: 'occ_street', r: '#16a34a', w: '#dcfce7', j: '#15803d', y: '#facc15', p: '#1e293b', c: '#4ade80' },
  occ_sweet_tester: { label: "Sweet Tester (Apron)", body: 'occ_apron', r: '#ec4899', w: '#fdf2f8', j: '#f472b6', y: '#fde047', p: '#9d174d', c: '#38bdf8' },
  occ_toy_tester: { label: "Toy Tester (Overalls)", body: 'occ_overalls', r: '#ef4444', w: '#fef08a', j: '#facc15', y: '#38bdf8', p: '#2563eb', c: '#22c55e' },
  occ_spy: { label: "Spy (Trench Suit)", body: 'occ_suit', r: '#0f172a', w: '#e2e8f0', j: '#1e293b', y: '#ef4444', p: '#020617', c: '#475569' },
  occ_cereal_killer: { label: "Cereal Killer (Apron)", body: 'occ_apron', r: '#dc2626', w: '#fef08a', j: '#ef4444', y: '#facc15', p: '#7f1d1d', c: '#f97316' },
  occ_gangster: { label: "Gangster (Pinstripe Suit)", body: 'occ_suit', r: '#18181b', w: '#e4e4e7', j: '#27272a', y: '#facc15', p: '#09090b', c: '#71717a' },
  occ_criminal: { label: "Criminal (Hoodie)", body: 'occ_street', r: '#3f3f46', w: '#e4e4e7', j: '#18181b', y: '#a1a1aa', p: '#09090b', c: '#52525b' },
  occ_punisher: { label: "Vigilante (Tactical Jacket)", body: 'occ_street', r: '#0f172a', w: '#ffffff', j: '#18181b', y: '#ffffff', p: '#020617', c: '#64748b' },
  occ_jobless: { label: "Drifter (Tattered Jacket)", body: 'occ_street', r: '#78350f', w: '#d6d3d1', j: '#57534e', y: '#a8a29e', p: '#292524', c: '#92400e' },
  occ_homeless: { label: "Stranded (Ragged Coat)", body: 'occ_robe', r: '#64748b', w: '#cbd5e1', j: '#78350f', y: '#a8a29e', p: '#44403c', c: '#94a3b8' },
  occ_psychopath: { label: "Wild Mandrill (Shaman Robe)", body: 'occ_robe', r: '#7c3aed', w: '#ddd6fe', j: '#581c87', y: '#ef4444', p: '#1e1b4b', c: '#38bdf8' },
  occ_alien: { label: "Alien (Spacesuit)", body: 'occ_scifi', r: '#22c55e', w: '#dcfce7', j: '#7e22ce', y: '#facc15', p: '#1e1b4b', c: '#38bdf8' }
});

const CHROMA_NPC_OCCUPATION_MAP = {
  "astrophysicist_vera": "occ_astrophysicist",
  "meteorologist_fujita": "occ_meteorologist",
  "biathlete_sven": "occ_biathlete",
  "paleontologist_grant": "occ_paleontologist",
  "ai_researcher_turing": "occ_computer_scientist",
  "publisher_pulitzer": "occ_publisher",
  "journalist_lois": "occ_journalist",
  "reporter_clark": "occ_reporter",
  "correspondent_erin": "occ_correspondent",
  "social_worker_clara": "occ_social_worker",
  "counselor_troi": "occ_counselor",
  "pilot_amelia": "occ_pilot",
  "flight_attendant_sky": "occ_flight_attendant",
  "cyclist_lance": "occ_cyclist",
  "cosmologist_stephen": "occ_cosmologist",
  "cop_branco": "occ_police",
  "geologist_cole": "occ_geologist",
  "fireman_bravo": "occ_fireman",
  "runner_bolt": "occ_runner",
  "no_name_1": "occ_jobless",
  "no_name_2": "occ_jobless",
  "blacksmith_ferris": "occ_blacksmith",
  "sculptor_rodin": "occ_sculptor",
  "product_designer_jony": "occ_product_designer",
  "policeman_nero": "occ_police",
  "developer_linus": "occ_developer",
  "contractor_bob": "occ_contractor",
  "engineer_tesla": "occ_engineer",
  "technician_maya": "occ_technician",
  "mechanic_cid": "occ_mechanic",
  "elec_engineer_faraday": "occ_electrical_engineer",
  "electrician_sparky": "occ_electrician",
  "the_punisher": "occ_punisher",
  "priest_gabriel": "occ_priest",
  "monk_tenzin": "occ_monk",
  "witch_morgana": "occ_witch",
  "wizard_merlin": "occ_wizard",
  "human_ecologist_kim": "occ_human_ecologist",
  "botanist_elena": "occ_botanist",
  "entomologist_bugsy": "occ_entomologist",
  "farmer_giles": "occ_farmer",
  "carpenter_oakley": "occ_carpenter",
  "nurse_joy": "occ_nurse",
  "teacher_cherry": "occ_teacher",
  "politician_regina": "occ_politician",
  "professor_oak": "occ_professor",
  "officer_jenny": "occ_police",
  "student_leo": "occ_student",
  "mathematician_ada": "occ_mathematician",
  "cleaner_stan": "occ_cleaner",
  "game_designer_ken": "occ_game_designer",
  "psychologist_adler": "occ_psychologist",
  "football_player_pele": "occ_football_player",
  "basketball_player_kobe": "occ_basketball_player",
  "influencer_chloe": "occ_influencer",
  "plumber_mario": "occ_plumber",
  "painter_ross": "occ_painter",
  "decorator_vera": "occ_decorator",
  "housekeeper_marta": "occ_housekeeper",
  "janitor_scruffy": "occ_janitor",
  "spy_bond": "occ_spy",
  "chef_auguste": "occ_chef",
  "f1_racer_jonathan": "occ_f1_racer",
  "painter_monet": "occ_painter",
  "fashion_designer_coco": "occ_fashion_designer",
  "graphic_designer_saul": "occ_graphic_designer",
  "psychopath_rafiki": "occ_psychopath",
  "ecologist_lin": "occ_ecologist",
  "swimmer_marina": "occ_swimmer",
  "triathlete_troy": "occ_triathlete",
  "actor_olivier": "occ_actor",
  "photographer_ansel": "occ_photographer",
  "videographer_zack": "occ_videographer",
  "chauffeur_jarvis": "occ_chauffeur",
  "captain_ahab": "occ_captain",
  "sailor_popeye": "occ_sailor",
  "judge_judith": "occ_judge",
  "dj_nova": "occ_dj",
  "singer_paris": "occ_singer",
  "guitarist_slash": "occ_guitarist",
  "drummer_bonzo": "occ_drummer",
  "breakdancer_spin": "occ_breakdancer",
  "homeless_nobody": "occ_homeless",
  "archaeologist_indy": "occ_marine_archaeologist",
  "game_tester_zack": "occ_game_tester",
  "sweet_tester_willy": "occ_sweet_tester",
  "toy_tester_woody": "occ_toy_tester",
  "scuba_diver_cousteau": "occ_scuba_diver",
  "cereal_killer_crunch": "occ_cereal_killer",
  "gangster_vinnie": "occ_gangster",
  "criminal_bandit": "occ_criminal",
  "alien_commander_xylar": "occ_alien",
  "alien_navigator_zog": "occ_alien",
  "alien_biologist_blorp": "occ_alien",
  "alien_scout_orion": "occ_alien"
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

function getNPCStudioStyle(npc) {
  const idStr = String(npc?.id || '').toLowerCase();
  if (typeof CHROMA_NPC_OCCUPATION_MAP !== 'undefined' && CHROMA_NPC_OCCUPATION_MAP[idStr]) {
    const occKey = CHROMA_NPC_OCCUPATION_MAP[idStr];
    return {
      haircut: npc?.haircut || occKey,
      outfit: npc?.outfit || occKey
    };
  }
  const nameStr = String(npc?.name || '').toLowerCase();
  const topicStr = String(npc?.topic || '').toLowerCase();
  const mapStr = String((typeof state !== 'undefined' && state?.currentMapId) ? state.currentMapId : '').toUpperCase();
  const text = `${idStr} ${nameStr} ${topicStr}`;

  let hash = 0;
  for (let i = 0; i < idStr.length; i++) hash = (hash * 31 + idStr.charCodeAt(i)) % 997;

  // 1. Pick matching Studio Outfit by map/country or role
  let outfit = npc?.outfit || null;
  if (!outfit) {
    const mapOutfitMap = {
      JAPAN: 'kimono', CHINA: 'hanfu', HONG_KONG: 'hanfu', MACAU: 'hanfu', TAIWAN: 'hanfu',
      SOUTH_KOREA: 'hanbok', MONGOLIA: 'mongolia_deel',
      UK: 'kilt', IRELAND: 'ireland_aran', FRANCE: 'france_breton', GERMANY: 'germany_dirndl',
      SPAIN: 'spain_flamenco', PORTUGAL: 'portugal_minho', NETHERLANDS: 'netherlands_volendam',
      BELGIUM: 'austria_lederhosen',
      CANADA: 'canada_parka', USA: 'usa_western', MEXICO: 'poncho', CUBA: 'cuba_guayabera',
      JAMAICA: 'jamaica_bandana',
      SOUTH_AFRICA: 'southafrica_ndebele', NAMIBIA: 'dashiki', BOTSWANA: 'dashiki',
      ZIMBABWE: 'dashiki', ZAMBIA: 'dashiki', MOZAMBIQUE: 'dashiki', LESOTHO: 'kenya_shuka',
      ESWATINI: 'kenya_shuka',
      AUSTRALIA: 'usa_western', NEW_ZEALAND: 'newzealand_korowai', SAMOA: 'samoa_lavalava',
      FIJI: 'fiji_sulu', TUVALU: 'samoa_lavalava', TONGA: 'fiji_sulu', VANUATU: 'samoa_lavalava',
      SOLOMON_ISLANDS: 'fiji_sulu',
      ECUADOR: 'peru_poncho', PERU: 'peru_poncho', BOLIVIA: 'bolivia_pollera',
      PARAGUAY: 'colombia_cumbia', CHILE: 'chile_huaso', ARGENTINA: 'argentina_gaucho',
      URUGUAY: 'argentina_gaucho',
      PARADISE_BAY: 'canada_parka', DRAKE_ICEBERG: 'canada_parka', WEDDELL_PACK: 'canada_parka',
      ROSS_SHELF: 'canada_parka', VOSTOK_DOME: 'canada_parka'
    };
    if (mapOutfitMap[mapStr] && PLAYER_OUTFIT_PIXELS[mapOutfitMap[mapStr]]) {
      outfit = mapOutfitMap[mapStr];
    } else {
      const allOutfits = Object.keys(PLAYER_OUTFIT_PIXELS);
      outfit = allOutfits[hash % allOutfits.length] || 'classic';
    }
  }

  // 2. Pick matching Studio Hairstyle by role/name cues or deterministic hash
  let haircut = npc?.haircut || null;
  if (!haircut) {
    if (text.includes('nurse')) haircut = 'double_buns';
    else if (/\b(prince|king|royal)\b/.test(text)) haircut = 'crown_royal';
    else if (text.includes('chef') || text.includes('baker')) haircut = 'beanie_short';
    else if (text.includes('sifu') || text.includes('master') || text.includes('samurai')) haircut = 'samurai_topknot';
    else if (text.includes('captain') || text.includes('navigator') || text.includes('driver')) haircut = 'aviator_goggles';
    else if (text.includes('prof') || text.includes('dr.') || text.includes('scientist') || text.includes('physicist') || text.includes('chemist')) haircut = 'steven';
    else if (text.includes('grunt') || text.includes('rocket')) haircut = 'cap';
    else if (text.includes('ranger') || text.includes('gaucho') || text.includes('outback')) haircut = 'cowboy_hat';
    else if (text.includes('botanist') || text.includes('ecologist') || text.includes('flower')) haircut = 'flower_crown';
    else {
      const allHairs = Object.keys(PLAYER_HAIRCUT_OVERLAYS).filter(k => k !== 'cap');
      haircut = allHairs[hash % allHairs.length] || 'steven';
    }
  }

  return { haircut, outfit };
}

function drawNPCSprite(ctx, npc, playerWorld, isFacingThisNpc, animTick) {
  const nx = npc.x * TILE_SIZE;
  const ny = npc.y * TILE_SIZE;

  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(nx + 6, ny + 26, 20, 4);

  const skinHex = (typeof getNPCSkinColor === 'function') ? getNPCSkinColor(npc) : (npc.skinColor || '#fed7aa');
  const style = getNPCStudioStyle(npc);
  const outfitPal = PLAYER_OUTFIT_PALETTES[style.outfit] || PLAYER_OUTFIT_PALETTES.classic;

  const palette = {
    r: npc.hatColor || outfitPal.r,
    w: outfitPal.w,
    s: skinHex,
    b: '#0f172a',
    j: npc.shirtColor || outfitPal.j,
    y: outfitPal.y,
    p: outfitPal.p,
    c: outfitPal.c || '#06b6d4',
    k: getNPCHairColor(npc)
  };

  const mergedGrid = buildTrainerPixelGrid(CHAR_BITMAPS.TRAINER_DOWN, style.haircut, 'down', 'classic', false);
  const headOnly = mergedGrid.map((row, r) => (r < 8 ? row : '................'));
  drawBitmap16(ctx, headOnly, palette, nx, ny, TILE_SIZE, false);
  drawOutfitOverlay16(ctx, style.outfit, 'down', nx, ny, TILE_SIZE, false, false);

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
  if (typeof drawIvoryInstituteOnCanvas === 'function') {
    drawIvoryInstituteOnCanvas(ctx, animTick);
  }
  if (typeof drawNonInteractiveMonumentsOnCanvas === 'function') {
    drawNonInteractiveMonumentsOnCanvas(ctx, animTick);
  }
  if (typeof drawEiffelAtelierOnCanvas === 'function') {
    drawEiffelAtelierOnCanvas(ctx, animTick);
  }
  if (typeof drawChichenGhostsOnCanvas === 'function') {
    drawChichenGhostsOnCanvas(ctx, animTick);
  }
  if (typeof drawTaiwanStallOnCanvas === 'function') {
    drawTaiwanStallOnCanvas(ctx, animTick);
  }
  if (typeof drawUKMuseumOnCanvas === 'function') {
    drawUKMuseumOnCanvas(ctx, animTick);
  }
  if (typeof drawNetherlandsWindmillOnCanvas === 'function') {
    drawNetherlandsWindmillOnCanvas(ctx, animTick);
  }
  if (typeof drawBotswanaMeerkatOnCanvas === 'function') {
    drawBotswanaMeerkatOnCanvas(ctx, animTick);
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