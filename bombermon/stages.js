/********************************************************************
 * stages.js
 * Grid constants, 14-stage gimmick progression, power-up & survival pools
 ********************************************************************/

const GAME_CONST = {
  COLS: 13,
  ROWS: 11,
  TILE: 48,
  MAX_RANGE: 7,
  MAX_BOMBS: 10,
  MAX_SPEED: 6.6,
  SAVE_KEY: 'bombermon_save_v1',
  EMPTY: 0,
  SOLID: 1,
  SOFT: 2
};

const DIR_VEC = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0]
};

const HEART_PIXELS = [
  '.xx.xx.',
  'xxxxxxx',
  'xxxxxxx',
  '.xxxxx.',
  '..xxx..',
  '...x...'
];

const STAGES = [
  {
    // Stage 1: No gimmicks (1 HP, normal speed)
    name: 'Kanto Meadow',
    softObstacle: 'T',
    floorA: '#c8e6c9',
    floorB: '#bfe0c0',
    solidFill: '#64748b',
    solidTop: '#94a3b8',
    softFill: '#4ade80',
    softDetail: '#16a34a',
    softDensity: 0.54,
    enemies: [
      { id: 'caterpie', hp: 1, speed: 1.5, smart: false },
      { id: 'eevee', hp: 1, speed: 1.6, smart: false },
      { id: 'magnemite', hp: 1, speed: 1.7, smart: false },
      { id: 'ditto', hp: 1, speed: 1.6, smart: false }
    ]
  },
  {
    // Stage 2: Higher Health (2-3 HP)
    name: 'Hoenn Ruins',
    gimmick: 'quicksand',
    softObstacle: 'R',
    floorA: '#efe3c8',
    floorB: '#e6d8b9',
    solidFill: '#78716c',
    solidTop: '#a8a29e',
    softFill: '#d97706',
    softDetail: '#92400e',
    softDensity: 0.58,
    enemies: [
      { id: 'caterpie', hp: 1, speed: 1.6, smart: false },
      { id: 'ivysaur', hp: 2, speed: 1.7, smart: true },
      { id: 'snorlax', hp: 3, speed: 1.4, smart: false },
      { id: 'butterfree', hp: 3, speed: 1.8, smart: true, boss: true }
    ]
  },
  {
    // Stage 3: Cutting Soft Walls
    name: 'Sky Pillar',
    gimmick: 'ice',
    softObstacle: '@',
    floorA: '#dbeafe',
    floorB: '#cfe3fc',
    solidFill: '#475569',
    solidTop: '#94a3b8',
    softFill: '#38bdf8',
    softDetail: '#0284c7',
    softDensity: 0.62,
    enemies: [
      { id: 'sandshrew', hp: 1, speed: 1.8, smart: false, breaksWalls: true },
      { id: 'snorlax', hp: 2, speed: 1.5, smart: false, breaksWalls: true },
      { id: 'blastoise', hp: 3, speed: 1.8, smart: true, breaksWalls: true },
      { id: 'haxorus', hp: 3, speed: 1.9, smart: true, boss: true, breaksWalls: true }
    ]
  },
  {
    // Stage 4: Breathing Fire
    name: 'Viridian Forest',
    softObstacle: '0',
    floorA: '#bbf7d0',
    floorB: '#a7f3d0',
    solidFill: '#166534',
    solidTop: '#22c55e',
    softFill: '#84cc16',
    softDetail: '#4d7c0f',
    softDensity: 0.62,
    enemies: [
      { id: 'torkoal', hp: 1, speed: 1.6, smart: false, breathesFire: true, fireRange: 2 },
      { id: 'ivysaur', hp: 2, speed: 1.8, smart: true },
      { id: 'volcarona', hp: 2, speed: 1.9, smart: true, breathesFire: true, fireRange: 3 },
      { id: 'charizard', hp: 3, speed: 1.9, smart: true, boss: true, breathesFire: true, fireRange: 3 }
    ]
  },
  {
    // Stage 5: Phasing
    name: 'Lavender Tower',
    softObstacle: 'U',
    floorA: '#e9d5ff',
    floorB: '#ddd6fe',
    solidFill: '#4c1d95',
    solidTop: '#7e22ce',
    softFill: '#a855f7',
    softDetail: '#6b21a8',
    softDensity: 0.60,
    enemies: [
      { id: 'gastly', hp: 1, speed: 1.7, smart: true, phase: true },
      { id: 'beldum', hp: 1, speed: 1.9, smart: true, phase: true },
      { id: 'gengar', hp: 3, speed: 2.0, smart: true, phase: true },
      { id: 'chandelure', hp: 3, speed: 1.8, smart: true, phase: true, breathesFire: true, fireRange: 2, boss: true }
    ]
  },
  {
    // Stage 6: Fast Moving
    name: 'Cerulean Cave',
    gimmick: 'ice',
    softObstacle: 'I',
    floorA: '#bae6fd',
    floorB: '#a5f3fc',
    solidFill: '#1e3a8a',
    solidTop: '#3b82f6',
    softFill: '#0ea5e9',
    softDetail: '#0369a1',
    softDensity: 0.58,
    enemies: [
      { id: 'chatot', hp: 1, speed: 2.6, smart: true },
      { id: 'skarmory', hp: 1, speed: 2.8, smart: true },
      { id: 'zoroark', hp: 2, speed: 2.7, smart: true },
      { id: 'gyarados', hp: 2, speed: 2.6, smart: true, boss: true }
    ]
  },
  {
    // Stage 7: Teleporting (Mewtwo teleports, does not phase)
    name: 'Johto Steelworks',
    gimmick: 'conveyor',
    softObstacle: '^',
    floorA: '#e2e8f0',
    floorB: '#cbd5e1',
    solidFill: '#334155',
    solidTop: '#64748b',
    softFill: '#94a3b8',
    softDetail: '#475569',
    softDensity: 0.60,
    enemies: [
      { id: 'drowzee', hp: 1, speed: 1.8, smart: true, teleports: true },
      { id: 'beheeyem', hp: 2, speed: 1.9, smart: true, teleports: true },
      { id: 'sandshrew', hp: 1, speed: 2.0, smart: false, breaksWalls: true },
      { id: 'mewtwo', hp: 4, speed: 2.1, smart: true, teleports: true, boss: true }
    ]
  },
  {
    // Stage 8+: Combined Gimmicks
    name: 'Desert Resort',
    gimmick: 'quicksand',
    softObstacle: 'C',
    floorA: '#fef3c7',
    floorB: '#fde68a',
    solidFill: '#92400e',
    solidTop: '#b45309',
    softFill: '#f59e0b',
    softDetail: '#b45309',
    softDensity: 0.60,
    enemies: [
      { id: 'sandile', hp: 1, speed: 2.5, smart: true },
      { id: 'sandshrew', hp: 1, speed: 2.0, smart: false, breaksWalls: true },
      { id: 'volcarona', hp: 2, speed: 2.1, smart: true, boss: true, breathesFire: true, fireRange: 3 },
      { id: 'haxorus', hp: 3, speed: 2.2, smart: true, breaksWalls: true }
    ]
  },
  {
    name: 'Mt. Chimney',
    gimmick: 'quicksand',
    softObstacle: 'Q',
    floorA: '#fed7aa',
    floorB: '#fdba74',
    solidFill: '#7f1d1d',
    solidTop: '#b91c1c',
    softFill: '#ea580c',
    softDetail: '#9a3412',
    softDensity: 0.58,
    enemies: [
      { id: 'torkoal', hp: 1, speed: 1.7, smart: true, breathesFire: true, fireRange: 2 },
      { id: 'groudon', hp: 4, speed: 1.6, smart: false, decoy: true },
      { id: 'chandelure', hp: 3, speed: 1.9, smart: true, phase: true, breathesFire: true, fireRange: 2 },
      { id: 'groudon', hp: 4, speed: 1.9, smart: true, boss: true, breathesFire: true, fireRange: 3, breaksWalls: true }
    ]
  },
  {
    name: 'Dreamyard',
    gimmick: 'conveyor',
    softObstacle: 'A',
    floorA: '#fce7f3',
    floorB: '#fbcfe8',
    solidFill: '#831843',
    solidTop: '#db2777',
    softFill: '#f472b6',
    softDetail: '#be185d',
    softDensity: 0.60,
    enemies: [
      { id: 'drowzee', hp: 1, speed: 1.9, smart: true, teleports: true },
      { id: 'beheeyem', hp: 2, speed: 2.0, smart: true, teleports: true },
      { id: 'zoroark', hp: 2, speed: 2.7, smart: true, boss: true },
      { id: 'gengar', hp: 3, speed: 2.2, smart: true, phase: true }
    ]
  },
  {
    name: 'Dragonspiral Tower',
    gimmick: 'ice',
    softObstacle: '&',
    floorA: '#e0e7ff',
    floorB: '#c7d2fe',
    solidFill: '#1e1b4b',
    solidTop: '#4338ca',
    softFill: '#6366f1',
    softDetail: '#3730a3',
    softDensity: 0.60,
    enemies: [
      { id: 'haxorus', hp: 3, speed: 2.3, smart: true, breaksWalls: true },
      { id: 'reshiram', hp: 4, speed: 2.1, smart: true, boss: true, breathesFire: true, fireRange: 3 },
      { id: 'zekrom', hp: 4, speed: 2.5, smart: true, boss: true },
      { id: 'kyurem', hp: 4, speed: 2.1, smart: true, boss: true, breaksWalls: true }
    ]
  },
  {
    name: 'Cerulean Summit',
    gimmick: 'ice',
    softObstacle: 'λ',
    floorA: '#f1f5f9',
    floorB: '#e2e8f0',
    solidFill: '#0f172a',
    solidTop: '#334155',
    softFill: '#64748b',
    softDetail: '#334155',
    softDensity: 0.58,
    enemies: [
      { id: 'snorlax', hp: 3, speed: 1.5, smart: false, breaksWalls: true },
      { id: 'blastoise', hp: 3, speed: 2.0, smart: true, breaksWalls: true },
      { id: 'charizard', hp: 3, speed: 2.2, smart: true, breathesFire: true, fireRange: 3 },
      { id: 'mewtwo', hp: 4, speed: 2.3, smart: true, teleports: true, boss: true }
    ]
  },
  {
    name: 'Hall of Origin',
    gimmick: 'conveyor',
    softObstacle: '$',
    floorA: '#fef9c3',
    floorB: '#fef08a',
    solidFill: '#713f12',
    solidTop: '#ca8a04',
    softFill: '#eab308',
    softDetail: '#a16207',
    softDensity: 0.60,
    enemies: [
      { id: 'groudon', hp: 4, speed: 2.0, smart: true, boss: true, breathesFire: true, fireRange: 3, breaksWalls: true },
      { id: 'kyogre', hp: 4, speed: 2.5, smart: true, boss: true },
      { id: 'rayquaza', hp: 4, speed: 2.3, smart: true, boss: true, breathesFire: true, fireRange: 3 },
      { id: 'mewtwo', hp: 4, speed: 2.4, smart: true, teleports: true, boss: true }
    ]
  },
  {
    name: 'Ditto Lab (Survival)',
    survival: true,
    duration: 60,
    softObstacle: 'R',
    floorA: '#f3e8ff',
    floorB: '#e9d5ff',
    solidFill: '#581c87',
    solidTop: '#7e22ce',
    softFill: '#c084fc',
    softDetail: '#9333ea',
    softDensity: 0.42,
    enemies: []
  }
];

const POWERUP_POOL = [
  { type: 'range', spriteId: 'pu_fire', weight: 20 },
  { type: 'bomb', spriteId: 'pu_bomb', weight: 18 },
  { type: 'blades', spriteId: 'pu_blades', weight: 15 },
  { type: 'kick', spriteId: 'pu_kick', weight: 9 },
  { type: 'punch', spriteId: 'pu_punch', weight: 8 },
  { type: 'throw', spriteId: 'pu_throw', weight: 8 },
  { type: 'remote', spriteId: 'pu_remote', weight: 6 },
  { type: 'spike', spriteId: 'pu_spike', weight: 6 },
  { type: 'line', spriteId: 'pu_line', weight: 6 },
  { type: 'bombpass', spriteId: 'pu_bombpass', weight: 5 },
  { type: 'wallpass', spriteId: 'pu_wallpass', weight: 5 },
  { type: 'vest', spriteId: 'pu_vest', weight: 5 },
  { type: 'oneup', spriteId: 'pu_oneup', weight: 4 },
  // Power-downs
  { type: 'slow', spriteId: 'pu_slow', weight: 5, debuff: true },
  { type: 'firedown', spriteId: 'pu_firedown', weight: 5, debuff: true },
  { type: 'bombdown', spriteId: 'pu_bombdown', weight: 5, debuff: true }
];

const SURVIVAL_DISGUISES = [
  { id: 'caterpie', hp: 1, speed: 1.7 },
  { id: 'sandshrew', hp: 1, speed: 1.9, breaksWalls: true },
  { id: 'gastly', hp: 1, speed: 1.8, phase: true },
  { id: 'beldum', hp: 1, speed: 2.0, phase: true },
  { id: 'drowzee', hp: 1, speed: 1.9, teleports: true },
  { id: 'skarmory', hp: 1, speed: 2.7 },
  { id: 'torkoal', hp: 1, speed: 1.6, breathesFire: true, fireRange: 2 },
  { id: 'ivysaur', hp: 2, speed: 1.9 },
  { id: 'arbok', hp: 2, speed: 2.1 },
  { id: 'gyarados', hp: 2, speed: 2.5 },
  { id: 'snorlax', hp: 2, speed: 1.5, breaksWalls: true },
  { id: 'beheeyem', hp: 2, speed: 2.0, teleports: true },
  { id: 'volcarona', hp: 2, speed: 2.1, breathesFire: true, fireRange: 3 },
  { id: 'zoroark', hp: 2, speed: 2.6 },
  { id: 'charizard', hp: 3, speed: 2.0, breathesFire: true, fireRange: 3 },
  { id: 'blastoise', hp: 3, speed: 1.9, breaksWalls: true },
  { id: 'gengar', hp: 3, speed: 2.1, phase: true },
  { id: 'chandelure', hp: 3, speed: 1.9, phase: true, breathesFire: true, fireRange: 2 },
  { id: 'haxorus', hp: 3, speed: 2.2, breaksWalls: true },
  { id: 'groudon', hp: 4, speed: 1.8, breathesFire: true, fireRange: 3, breaksWalls: true },
  { id: 'kyogre', hp: 4, speed: 2.3 },
  { id: 'rayquaza', hp: 4, speed: 2.1, breathesFire: true, fireRange: 3 },
  { id: 'reshiram', hp: 4, speed: 2.1, breathesFire: true, fireRange: 3 },
  { id: 'mewtwo', hp: 4, speed: 2.3, teleports: true }
];

const SURVIVAL_SPAWNS = [
  { c: 1, r: 1 },
  { c: GAME_CONST.COLS - 2, r: 1 },
  { c: 1, r: GAME_CONST.ROWS - 2 },
  { c: GAME_CONST.COLS - 2, r: GAME_CONST.ROWS - 2 },
  { c: 6, r: 5 }
];