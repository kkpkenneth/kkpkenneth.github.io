/********************************************************************
 * game.js
 * Bombermon Core Engine (13 Stages, 8-Bit Power-Ups, BGM & Auto-Save)
 ********************************************************************/

(() => {
  const COLS = 13;
  const ROWS = 11;
  const TILE = 48;
  const MAX_RANGE = 7;
  const SAVE_KEY = 'bombermon_save_v1';

  const EMPTY = 0;
  const SOLID = 1;
  const SOFT = 2;

  const STAGES = [
    {
      name: 'Kanto Meadow',
      floorA: '#c8e6c9',
      floorB: '#bfe0c0',
      solidFill: '#64748b',
      solidTop: '#94a3b8',
      softFill: '#4ade80',
      softDetail: '#16a34a',
      softDensity: 0.56,
      enemies: [
        { id: 'caterpie', hp: 1, speed: 1.5, smart: false },
        { id: 'sandshrew', hp: 1, speed: 1.8, smart: false },
        { id: 'gastly', hp: 1, speed: 1.5, smart: true, phase: true },
        { id: 'magnemite', hp: 1, speed: 1.9, smart: true }
      ]
    },
    {
      name: 'Hoenn Ruins',
      floorA: '#efe3c8',
      floorB: '#e6d8b9',
      solidFill: '#78716c',
      solidTop: '#a8a29e',
      softFill: '#d97706',
      softDetail: '#92400e',
      softDensity: 0.62,
      enemies: [
        { id: 'butterfree', hp: 1, speed: 2.0, smart: true },
        { id: 'torkoal', hp: 2, speed: 1.5, smart: false, breathesFire: true, fireRange: 2 },
        { id: 'beldum', hp: 1, speed: 1.8, smart: true, phase: true },
        { id: 'chatot', hp: 1, speed: 2.1, smart: true },
        { id: 'charizard', hp: 2, speed: 2.0, smart: true, boss: true, breathesFire: true, fireRange: 3 }
      ]
    },
    {
      name: 'Sky Pillar',
      floorA: '#dbeafe',
      floorB: '#cfe3fc',
      solidFill: '#475569',
      solidTop: '#94a3b8',
      softFill: '#38bdf8',
      softDetail: '#0284c7',
      softDensity: 0.64,
      enemies: [
        { id: 'gastly', hp: 2, speed: 1.8, smart: true, phase: true },
        { id: 'beldum', hp: 1, speed: 2.0, smart: true, phase: true },
        { id: 'kyogre', hp: 3, speed: 2.0, smart: true, boss: true },
        { id: 'rayquaza', hp: 3, speed: 2.2, smart: true, boss: true, breathesFire: true, fireRange: 3 }
      ]
    },
    {
      name: 'Viridian Forest',
      floorA: '#bbf7d0',
      floorB: '#a7f3d0',
      solidFill: '#166534',
      solidTop: '#22c55e',
      softFill: '#84cc16',
      softDetail: '#4d7c0f',
      softDensity: 0.65,
      enemies: [
        { id: 'caterpie', hp: 1, speed: 1.7, smart: false },
        { id: 'butterfree', hp: 1, speed: 2.1, smart: true },
        { id: 'ivysaur', hp: 2, speed: 1.8, smart: true },
        { id: 'arbok', hp: 2, speed: 2.1, smart: true }
      ]
    },
    {
      name: 'Lavender Tower',
      floorA: '#e9d5ff',
      floorB: '#ddd6fe',
      solidFill: '#4c1d95',
      solidTop: '#7e22ce',
      softFill: '#a855f7',
      softDetail: '#6b21a8',
      softDensity: 0.60,
      enemies: [
        { id: 'gastly', hp: 1, speed: 1.8, smart: true, phase: true },
        { id: 'gastly', hp: 1, speed: 1.9, smart: true, phase: true },
        { id: 'gengar', hp: 2, speed: 2.1, smart: true, phase: true },
        { id: 'chandelure', hp: 2, speed: 1.8, smart: true, phase: true, breathesFire: true, fireRange: 2, boss: true }
      ]
    },
    {
      name: 'Cerulean Cave',
      floorA: '#bae6fd',
      floorB: '#a5f3fc',
      solidFill: '#1e3a8a',
      solidTop: '#3b82f6',
      softFill: '#0ea5e9',
      softDetail: '#0369a1',
      softDensity: 0.58,
      enemies: [
        { id: 'magnemite', hp: 1, speed: 2.0, smart: true },
        { id: 'ditto', hp: 2, speed: 1.8, smart: false },
        { id: 'gyarados', hp: 2, speed: 2.2, smart: true },
        { id: 'blastoise', hp: 3, speed: 1.9, smart: true, boss: true }
      ]
    },
    {
      name: 'Johto Steelworks',
      floorA: '#e2e8f0',
      floorB: '#cbd5e1',
      solidFill: '#334155',
      solidTop: '#64748b',
      softFill: '#94a3b8',
      softDetail: '#475569',
      softDensity: 0.64,
      enemies: [
        { id: 'sandshrew', hp: 1, speed: 2.0, smart: false },
        { id: 'beldum', hp: 2, speed: 2.0, smart: true, phase: true },
        { id: 'torkoal', hp: 2, speed: 1.7, smart: true, breathesFire: true, fireRange: 2 },
        { id: 'skarmory', hp: 2, speed: 2.4, smart: true, boss: true }
      ]
    },
    {
      name: 'Desert Resort',
      floorA: '#fef3c7',
      floorB: '#fde68a',
      solidFill: '#92400e',
      solidTop: '#b45309',
      softFill: '#f59e0b',
      softDetail: '#b45309',
      softDensity: 0.62,
      enemies: [
        { id: 'sandile', hp: 1, speed: 2.1, smart: true },
        { id: 'sandshrew', hp: 2, speed: 2.0, smart: false },
        { id: 'haxorus', hp: 2, speed: 2.2, smart: true },
        { id: 'volcarona', hp: 3, speed: 2.1, smart: true, boss: true, breathesFire: true, fireRange: 3 }
      ]
    },
    {
      name: 'Mt. Chimney',
      floorA: '#fed7aa',
      floorB: '#fdba74',
      solidFill: '#7f1d1d',
      solidTop: '#b91c1c',
      softFill: '#ea580c',
      softDetail: '#9a3412',
      softDensity: 0.60,
      enemies: [
        { id: 'torkoal', hp: 2, speed: 1.7, smart: true, breathesFire: true, fireRange: 2 },
        { id: 'charizard', hp: 2, speed: 2.1, smart: true, breathesFire: true, fireRange: 3 },
        { id: 'chandelure', hp: 2, speed: 1.9, smart: true, phase: true, breathesFire: true, fireRange: 2 },
        { id: 'groudon', hp: 4, speed: 1.9, smart: true, boss: true, breathesFire: true, fireRange: 3 }
      ]
    },
    {
      name: 'Dreamyard',
      floorA: '#fce7f3',
      floorB: '#fbcfe8',
      solidFill: '#831843',
      solidTop: '#db2777',
      softFill: '#f472b6',
      softDetail: '#be185d',
      softDensity: 0.64,
      enemies: [
        { id: 'drowzee', hp: 2, speed: 1.8, smart: true },
        { id: 'beheeyem', hp: 2, speed: 2.0, smart: true, phase: true },
        { id: 'gengar', hp: 2, speed: 2.2, smart: true, phase: true },
        { id: 'zoroark', hp: 3, speed: 2.4, smart: true, boss: true }
      ]
    },
    {
      name: 'Dragonspiral Tower',
      floorA: '#e0e7ff',
      floorB: '#c7d2fe',
      solidFill: '#1e1b4b',
      solidTop: '#4338ca',
      softFill: '#6366f1',
      softDetail: '#3730a3',
      softDensity: 0.62,
      enemies: [
        { id: 'haxorus', hp: 2, speed: 2.3, smart: true },
        { id: 'reshiram', hp: 3, speed: 2.1, smart: true, boss: true, breathesFire: true, fireRange: 3 },
        { id: 'zekrom', hp: 3, speed: 2.2, smart: true, boss: true },
        { id: 'kyurem', hp: 3, speed: 2.1, smart: true, boss: true }
      ]
    },
    {
      name: 'Cerulean Summit',
      floorA: '#f1f5f9',
      floorB: '#e2e8f0',
      solidFill: '#0f172a',
      solidTop: '#334155',
      softFill: '#64748b',
      softDetail: '#334155',
      softDensity: 0.60,
      enemies: [
        { id: 'snorlax', hp: 4, speed: 1.4, smart: false },
        { id: 'blastoise', hp: 3, speed: 2.0, smart: true },
        { id: 'charizard', hp: 3, speed: 2.2, smart: true, breathesFire: true, fireRange: 3 },
        { id: 'mewtwo', hp: 4, speed: 2.4, smart: true, phase: true, boss: true }
      ]
    },
    {
      name: 'Hall of Origin',
      floorA: '#fef9c3',
      floorB: '#fef08a',
      solidFill: '#713f12',
      solidTop: '#ca8a04',
      softFill: '#eab308',
      softDetail: '#a16207',
      softDensity: 0.62,
      enemies: [
        { id: 'groudon', hp: 3, speed: 2.0, smart: true, boss: true, breathesFire: true, fireRange: 3 },
        { id: 'kyogre', hp: 3, speed: 2.1, smart: true, boss: true },
        { id: 'rayquaza', hp: 4, speed: 2.3, smart: true, boss: true, breathesFire: true, fireRange: 3 },
        { id: 'mewtwo', hp: 4, speed: 2.4, smart: true, phase: true, boss: true }
      ]
    }
  ];

  // Weighted 8-bit power-up pool
  const POWERUP_POOL = [
    { type: 'range', spriteId: 'pu_fire', weight: 22 },
    { type: 'bomb', spriteId: 'pu_bomb', weight: 20 },
    { type: 'blades', spriteId: 'pu_blades', weight: 16 },
    { type: 'kick', spriteId: 'pu_kick', weight: 10 },
    { type: 'punch', spriteId: 'pu_punch', weight: 9 },
    { type: 'throw', spriteId: 'pu_throw', weight: 9 },
    { type: 'remote', spriteId: 'pu_remote', weight: 7 },
    { type: 'spike', spriteId: 'pu_spike', weight: 7 },
    { type: 'oneup', spriteId: 'pu_oneup', weight: 5 }
  ];

  const HEART_PIXELS = [
    '.xx.xx.',
    'xxxxxxx',
    'xxxxxxx',
    '.xxxxx.',
    '..xxx..',
    '...x...'
  ];

  const DIR_VEC = {
    up: [0, -1],
    down: [0, 1],
    left: [-1, 0],
    right: [1, 0]
  };

  // DOM Elements
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const hudStage = document.getElementById('hud-stage');
  const hudStageName = document.getElementById('hud-stage-name');
  const hudScore = document.getElementById('hud-score');
  const hudLives = document.getElementById('hud-lives');
  const hudBombs = document.getElementById('hud-bombs');
  const hudRange = document.getElementById('hud-range');
  const hudFoes = document.getElementById('hud-foes');
  const hudGear = document.getElementById('hud-gear');
  const overlayMenu = document.getElementById('overlay-menu');
  const overlayStatus = document.getElementById('overlay-status');
  const statusTitle = document.getElementById('status-title');
  const statusDesc = document.getElementById('status-desc');
  const starterGrid = document.getElementById('starter-grid');
  const btnBgm = document.getElementById('btn-bgm');
  const btnMute = document.getElementById('btn-mute');
  const btnContinue = document.getElementById('btn-continue');

  // State
  let selectedPartner = 'pikachu';
  let stageIndex = 0;
  let score = 0;
  let running = false;
  let grid = [];
  let bombs = [];
  let flames = [];
  let sparks = [];
  let powerups = [];
  let enemies = [];
  let portal = null;
  let player = null;
  let keys = { up: false, down: false, left: false, right: false };
  let lastTime = 0;
  let elapsed = 0;

  function pickPowerup() {
    const total = POWERUP_POOL.reduce((s, p) => s + p.weight, 0);
    let r = Math.random() * total;
    for (const p of POWERUP_POOL) {
      r -= p.weight;
      if (r <= 0) return { type: p.type, spriteId: p.spriteId };
    }
    return { type: 'range', spriteId: 'pu_fire' };
  }

  // --- UI SETUP ---
  function buildStarterMenu() {
    starterGrid.innerHTML = '';
    PLAYABLE_IDS.forEach((id) => {
      const info = POKEMON_SPRITES[id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `starter-card${id === selectedPartner ? ' selected' : ''}`;

      const preview = document.createElement('canvas');
      preview.width = 16;
      preview.height = 16;
      preview.getContext('2d').drawImage(SpriteCache.get(id), 0, 0);

      const nameEl = document.createElement('span');
      nameEl.className = 'starter-name';
      nameEl.textContent = info.name;

      const perkEl = document.createElement('span');
      perkEl.className = 'starter-perk';
      perkEl.textContent = info.perk;

      card.append(preview, nameEl, perkEl);
      card.addEventListener('click', () => {
        SoundFX.click();
        selectedPartner = id;
        document.querySelectorAll('.starter-card').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
      });
      starterGrid.appendChild(card);
    });
  }

  function updateGearBar() {
    hudGear.innerHTML = '';
    if (!player) return;
    const gearList = [
      { active: player.canKick, id: 'pu_kick', label: 'KICK' },
      { active: player.canPunch, id: 'pu_punch', label: 'PUNCH (E)' },
      { active: player.canThrow, id: 'pu_throw', label: 'THROW (E)' },
      { active: player.hasRemote, id: 'pu_remote', label: 'REMOTE (Q)' },
      { active: player.hasSpike, id: 'pu_spike', label: 'SPIKE' }
    ];
    gearList.forEach((g) => {
      if (!g.active) return;
      const pill = document.createElement('span');
      pill.className = 'gear-pill';
      const ic = document.createElement('canvas');
      ic.width = 16;
      ic.height = 16;
      ic.getContext('2d').drawImage(SpriteCache.get(g.id), 0, 0);
      pill.append(ic, document.createTextNode(g.label));
      hudGear.appendChild(pill);
    });
  }

  // --- SAVE & CONTINUE ---
  function saveGame() {
    if (!player || player.lives <= 0) return;
    const data = {
      stageIndex,
      score,
      partner: player.id,
      speed: player.speed,
      maxBombs: player.maxBombs,
      range: player.range,
      lives: player.lives,
      canKick: player.canKick,
      canPunch: player.canPunch,
      canThrow: player.canThrow,
      hasRemote: player.hasRemote,
      hasSpike: player.hasSpike
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function getSavedGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function clearSave() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (_) {}
    refreshContinueButton();
  }

  function refreshContinueButton() {
    const save = getSavedGame();
    if (save && POKEMON_SPRITES[save.partner]) {
      const stageCfg = STAGES[save.stageIndex % STAGES.length];
      btnContinue.textContent = `CONTINUE: STAGE ${save.stageIndex + 1} (${POKEMON_SPRITES[save.partner].name} - ${stageCfg.name})`;
      btnContinue.classList.remove('hidden');
    } else {
      btnContinue.classList.add('hidden');
    }
  }

  function continueSavedGame() {
    const save = getSavedGame();
    if (!save || !POKEMON_SPRITES[save.partner]) return;
    stageIndex = save.stageIndex || 0;
    score = save.score || 0;
    selectedPartner = save.partner;
    player = {
      id: save.partner,
      x: TILE * 1.5,
      y: TILE * 1.5,
      speed: save.speed,
      maxBombs: save.maxBombs,
      range: save.range,
      lives: save.lives,
      canKick: Boolean(save.canKick),
      canPunch: Boolean(save.canPunch),
      canThrow: Boolean(save.canThrow),
      hasRemote: Boolean(save.hasRemote),
      hasSpike: Boolean(save.hasSpike),
      carryingBomb: null,
      facing: 'right',
      flipX: true,
      invuln: 1.5
    };
    overlayMenu.classList.add('hidden');
    overlayStatus.classList.add('hidden');
    SoundFX.startBgm();
    loadStage(stageIndex);
  }

  // --- STAGE GENERATION ---
  function startNewGame() {
    stageIndex = 0;
    score = 0;
    const base = POKEMON_SPRITES[selectedPartner].stats;
    player = {
      id: selectedPartner,
      x: TILE * 1.5,
      y: TILE * 1.5,
      speed: base.speed,
      maxBombs: base.bombs,
      range: base.range,
      lives: base.lives,
      canKick: Boolean(base.canKick),
      canPunch: false,
      canThrow: false,
      hasRemote: false,
      hasSpike: false,
      carryingBomb: null,
      facing: 'right',
      flipX: true,
      invuln: 0
    };
    overlayMenu.classList.add('hidden');
    overlayStatus.classList.add('hidden');
    loadStage(stageIndex);
  }

  function loadStage(idx) {
    const cfg = STAGES[idx % STAGES.length];
    grid = Array.from({ length: ROWS }, () => Array(COLS).fill(EMPTY));
    bombs = [];
    flames = [];
    sparks = [];
    powerups = [];
    enemies = [];
    portal = null;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1 || (r % 2 === 0 && c % 2 === 0)) {
          grid[r][c] = SOLID;
        }
      }
    }

    const softTiles = [];
    for (let r = 1; r < ROWS - 1; r++) {
      for (let c = 1; c < COLS - 1; c++) {
        if (grid[r][c] !== EMPTY) continue;
        if (r <= 2 && c <= 2) continue;
        if (Math.random() < cfg.softDensity) {
          grid[r][c] = SOFT;
          softTiles.push({ r, c });
        }
      }
    }

    if (softTiles.length > 0) {
      const pick = softTiles[Math.floor(Math.random() * softTiles.length)];
      portal = { r: pick.r, c: pick.c, revealed: false };
    }

    if (player) {
      player.x = TILE * 1.5;
      player.y = TILE * 1.5;
      player.invuln = 1.5;
      player.carryingBomb = null;
    }

    const openSpots = [];
    for (let r = 1; r < ROWS - 1; r++) {
      for (let c = 1; c < COLS - 1; c++) {
        if (grid[r][c] === EMPTY && r + c >= 6) openSpots.push({ r, c });
      }
    }

    while (openSpots.length < cfg.enemies.length && softTiles.length > 1) {
      const idxPop = Math.floor(Math.random() * softTiles.length);
      const t = softTiles.splice(idxPop, 1)[0];
      if (portal && t.r === portal.r && t.c === portal.c) continue;
      if (t.r + t.c >= 6) {
        grid[t.r][t.c] = EMPTY;
        openSpots.push(t);
      }
    }

    const speedScale = 1 + Math.floor(idx / STAGES.length) * 0.15;
    cfg.enemies.forEach((eCfg) => {
      const spot = openSpots.splice(Math.floor(Math.random() * openSpots.length), 1)[0] || { r: ROWS - 2, c: COLS - 2 };
      enemies.push({
        id: eCfg.id,
        x: (spot.c + 0.5) * TILE,
        y: (spot.r + 0.5) * TILE,
        hp: eCfg.hp,
        maxHp: eCfg.hp,
        speed: eCfg.speed * speedScale,
        smart: Boolean(eCfg.smart),
        boss: Boolean(eCfg.boss),
        phase: Boolean(eCfg.phase),
        breathesFire: Boolean(eCfg.breathesFire),
        fireRange: eCfg.fireRange || 2,
        fireCooldown: 2.5 + Math.random() * 2.5,
        dir: ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)],
        flipX: false,
        invuln: 0
      });
    });

    running = true;
    updateHud();
    if (player) saveGame();
  }

  function updateHud() {
    const cfg = STAGES[stageIndex % STAGES.length];
    hudStage.textContent = `STAGE ${stageIndex + 1}`;
    hudStageName.textContent = cfg.name;
    hudScore.textContent = score;
    hudLives.textContent = player ? player.lives : 0;
    hudBombs.textContent = player ? player.maxBombs : 0;
    hudRange.textContent = player ? (player.range >= MAX_RANGE ? 'MAX' : player.range) : 0;
    hudFoes.textContent = enemies.length;
    updateGearBar();
  }

  // --- BOMBS, PUNCH, THROW & REMOTE ---
  function placeBomb() {
    if (!running || !player || player.carryingBomb) return;
    const activePlayerBombs = bombs.filter((b) => b.owner === 'player').length;
    if (activePlayerBombs >= player.maxBombs) return;

    const c = Math.floor(player.x / TILE);
    const r = Math.floor(player.y / TILE);
    if (bombs.some((b) => !b.airborne && b.c === c && b.r === r)) return;

    SoundFX.placeBomb();
    bombs.push({
      owner: 'player',
      spriteId: player.range >= MAX_RANGE ? 'electrode' : 'voltorb',
      c,
      r,
      x: (c + 0.5) * TILE,
      y: (r + 0.5) * TILE,
      vx: 0,
      vy: 0,
      range: player.range,
      remote: player.hasRemote,
      spike: player.hasSpike,
      timer: 2.3,
      passableByPlayer: true,
      airborne: false,
      airTime: 0,
      airDur: 0,
      startX: 0,
      startY: 0,
      targetX: 0,
      targetY: 0,
      airDir: null
    });
  }

  function launchBomb(bomb, dir, distanceTiles) {
    const [dc, dr] = DIR_VEC[dir];
    let tc = Math.floor(bomb.x / TILE) + dc * distanceTiles;
    let tr = Math.floor(bomb.y / TILE) + dr * distanceTiles;
    tc = Math.max(1, Math.min(COLS - 2, tc));
    tr = Math.max(1, Math.min(ROWS - 2, tr));

    bomb.airborne = true;
    bomb.passableByPlayer = false;
    bomb.vx = 0;
    bomb.vy = 0;
    bomb.airTime = 0;
    bomb.airDur = 0.32;
    bomb.startX = bomb.x;
    bomb.startY = bomb.y;
    bomb.targetX = (tc + 0.5) * TILE;
    bomb.targetY = (tr + 0.5) * TILE;
    bomb.airDir = dir;
  }

  function handleAction() {
    if (!running || !player) return;

    // If already carrying a bomb, throw it
    if (player.carryingBomb) {
      const b = player.carryingBomb;
      player.carryingBomb = null;
      b.x = player.x;
      b.y = player.y;
      bombs.push(b);
      launchBomb(b, player.facing, 3);
      SoundFX.throwBomb();
      return;
    }

    const pc = Math.floor(player.x / TILE);
    const pr = Math.floor(player.y / TILE);

    // Throw power-up: pick up bomb on current tile
    if (player.canThrow) {
      const idx = bombs.findIndex((b) => !b.airborne && Math.floor(b.x / TILE) === pc && Math.floor(b.y / TILE) === pr);
      if (idx !== -1) {
        player.carryingBomb = bombs.splice(idx, 1)[0];
        SoundFX.click();
        return;
      }
    }

    // Punch power-up: punch bomb on adjacent tile in facing direction
    if (player.canPunch) {
      const [dc, dr] = DIR_VEC[player.facing];
      const targetBomb = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === pc + dc && Math.floor(b.y / TILE) === pr + dr);
      if (targetBomb) {
        launchBomb(targetBomb, player.facing, 3);
        SoundFX.punch();
      }
    }
  }

  function triggerRemoteDetonate() {
    if (!running || !player || !player.hasRemote) return;
    const remoteBomb = bombs.find((b) => b.owner === 'player' && b.remote && !b.airborne);
    if (remoteBomb) {
      SoundFX.detonate();
      detonateBomb(remoteBomb);
    }
  }

  function detonateBomb(bomb) {
    const idx = bombs.indexOf(bomb);
    if (idx === -1) return;
    bombs.splice(idx, 1);
    SoundFX.explode();

    const originC = Math.floor(bomb.x / TILE);
    const originR = Math.floor(bomb.y / TILE);
    spawnFlame(originC, originR, 'center', false, bomb.spike);

    const dirs = [
      { dc: 1, dr: 0, kind: 'h' },
      { dc: -1, dr: 0, kind: 'h' },
      { dc: 0, dr: 1, kind: 'v' },
      { dc: 0, dr: -1, kind: 'v' }
    ];

    dirs.forEach(({ dc, dr, kind }) => {
      for (let step = 1; step <= bomb.range; step++) {
        const nc = originC + dc * step;
        const nr = originR + dr * step;
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) break;
        if (grid[nr][nc] === SOLID) break;

        spawnFlame(nc, nr, kind, false, bomb.spike);

        // Chain-react other bombs
        const other = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === nc && Math.floor(b.y / TILE) === nr);
        if (other) {
          other.remote = false;
          if (other.timer > 0.06) other.timer = 0.06;
        }

        // Destroy soft block (Spike Bombs pierce right through)
        if (grid[nr][nc] === SOFT) {
          grid[nr][nc] = EMPTY;
          score += 25;
          if (portal && portal.r === nr && portal.c === nc) {
            portal.revealed = true;
          } else if (Math.random() < 0.36) {
            const pick = pickPowerup();
            powerups.push({ c: nc, r: nr, ...pick });
          }
          if (!bomb.spike) break;
        }
      }
    });
    updateHud();
  }

  function spawnFlame(c, r, kind = 'center', fromEnemy = false, spike = false) {
    flames.push({ c, r, kind, timer: 0.48, maxTimer: 0.48, fromEnemy, spike });
    for (let i = 0; i < 4; i++) {
      sparks.push({
        x: (c + 0.5) * TILE + (Math.random() - 0.5) * 16,
        y: (r + 0.5) * TILE + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 90,
        vy: (Math.random() - 0.5) * 90 - 20,
        life: 0.35 + Math.random() * 0.2,
        color: spike ? '#38bdf8' : (fromEnemy ? '#ef4444' : '#facc15')
      });
    }
  }

  function breatheEnemyFire(enemy, dc, dr) {
    const startC = Math.floor(enemy.x / TILE);
    const startR = Math.floor(enemy.y / TILE);
    const kind = dc !== 0 ? 'h' : 'v';
    SoundFX.explode();

    for (let step = 1; step <= enemy.fireRange; step++) {
      const nc = startC + dc * step;
      const nr = startR + dr * step;
      if (nr <= 0 || nr >= ROWS - 1 || nc <= 0 || nc >= COLS - 1) break;
      if (grid[nr][nc] !== EMPTY) break;

      spawnFlame(nc, nr, kind, true, false);

      const hitBomb = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === nc && Math.floor(b.y / TILE) === nr);
      if (hitBomb) {
        hitBomb.remote = false;
        if (hitBomb.timer > 0.08) hitBomb.timer = 0.08;
      }
    }
  }

  // --- COLLISION & MOVEMENT ---
  function isTileBlocked(c, r, forPlayer = false, canPhase = false) {
    if (r <= 0 || r >= ROWS - 1 || c <= 0 || c >= COLS - 1) return true;
    if (grid[r][c] === SOLID) return true;
    if (!canPhase && grid[r][c] === SOFT) return true;

    const bomb = bombs.find((b) => !b.airborne && Math.floor(b.x / TILE) === c && Math.floor(b.y / TILE) === r);
    if (bomb) {
      if (forPlayer && bomb.passableByPlayer) return false;
      return true;
    }
    return false;
  }

  function movePlayer(dt) {
    let dx = 0;
    let dy = 0;
    if (keys.left) { dx -= 1; player.flipX = false; player.facing = 'left'; }
    if (keys.right) { dx += 1; player.flipX = true; player.facing = 'right'; }
    if (keys.up) { dy -= 1; player.facing = 'up'; }
    if (keys.down) { dy += 1; player.facing = 'down'; }

    if (dx !== 0 && dy !== 0) {
      dx *= 0.707;
      dy *= 0.707;
    }

    const step = player.speed * 60 * dt;
    const half = TILE * 0.36;

    if (dx !== 0) {
      const nextX = player.x + dx * step;
      const edgeC = Math.floor((nextX + Math.sign(dx) * half) / TILE);
      const topR = Math.floor((player.y - half) / TILE);
      const botR = Math.floor((player.y + half) / TILE);

      if (player.canKick) {
        const hitBomb = bombs.find((b) => !b.airborne && !b.passableByPlayer && Math.floor(b.x / TILE) === edgeC && Math.floor(b.y / TILE) === Math.floor(player.y / TILE));
        if (hitBomb && hitBomb.vx === 0 && hitBomb.vy === 0) {
          hitBomb.vx = Math.sign(dx) * 320;
          SoundFX.kick();
        }
      }

      if (!isTileBlocked(edgeC, topR, true) && !isTileBlocked(edgeC, botR, true)) {
        player.x = nextX;
      } else {
        const rowCenter = (Math.floor(player.y / TILE) + 0.5) * TILE;
        if (!isTileBlocked(edgeC, Math.floor(player.y / TILE), true)) {
          player.y += Math.sign(rowCenter - player.y) * Math.min(step, Math.abs(rowCenter - player.y));
        }
      }
    }

    if (dy !== 0) {
      const nextY = player.y + dy * step;
      const edgeR = Math.floor((nextY + Math.sign(dy) * half) / TILE);
      const leftC = Math.floor((player.x - half) / TILE);
      const rightC = Math.floor((player.x + half) / TILE);

      if (player.canKick) {
        const hitBomb = bombs.find((b) => !b.airborne && !b.passableByPlayer && Math.floor(b.y / TILE) === edgeR && Math.floor(b.x / TILE) === Math.floor(player.x / TILE));
        if (hitBomb && hitBomb.vx === 0 && hitBomb.vy === 0) {
          hitBomb.vy = Math.sign(dy) * 320;
          SoundFX.kick();
        }
      }

      if (!isTileBlocked(leftC, edgeR, true) && !isTileBlocked(rightC, edgeR, true)) {
        player.y = nextY;
      } else {
        const colCenter = (Math.floor(player.x / TILE) + 0.5) * TILE;
        if (!isTileBlocked(Math.floor(player.x / TILE), edgeR, true)) {
          player.x += Math.sign(colCenter - player.x) * Math.min(step, Math.abs(colCenter - player.x));
        }
      }
    }

    bombs.forEach((b) => {
      if (!b.passableByPlayer || b.airborne) return;
      if (Math.hypot(player.x - b.x, player.y - b.y) > TILE * 0.78) {
        b.passableByPlayer = false;
      }
    });

    // Pick up 8-bit powerups
    const pc = Math.floor(player.x / TILE);
    const pr = Math.floor(player.y / TILE);
    for (let i = powerups.length - 1; i >= 0; i--) {
      const p = powerups[i];
      if (p.c === pc && p.r === pr) {
        score += 100;
        if (p.type === 'oneup') {
          player.lives = Math.min(9, player.lives + 1);
          SoundFX.oneUp();
        } else {
          SoundFX.powerup();
          if (p.type === 'range') player.range = Math.min(MAX_RANGE, player.range + 1);
          if (p.type === 'bomb') player.maxBombs = Math.min(6, player.maxBombs + 1);
          if (p.type === 'blades') player.speed = Math.min(5.0, player.speed + 0.4);
          if (p.type === 'kick') player.canKick = true;
          if (p.type === 'punch') player.canPunch = true;
          if (p.type === 'throw') player.canThrow = true;
          if (p.type === 'remote') player.hasRemote = true;
          if (p.type === 'spike') player.hasSpike = true;
        }
        powerups.splice(i, 1);
        updateHud();
        saveGame();
      }
    }

    // Enter activated exit portal
    if (portal && portal.revealed && enemies.length === 0 && pc === portal.c && pr === portal.r) {
      running = false;
      SoundFX.stageClear();
      score += 500;
      updateHud();
      showStatus(
        'STAGE CLEAR!',
        `You cleared ${STAGES[stageIndex % STAGES.length].name}! Ready for Stage ${stageIndex + 2}?`,
        'NEXT STAGE',
        () => {
          stageIndex++;
          overlayStatus.classList.add('hidden');
          loadStage(stageIndex);
        }
      );
    }
  }

  // --- ENEMY AI ---
  function updateEnemies(dt) {
    enemies.forEach((e) => {
      if (e.invuln > 0) e.invuln -= dt;

      const c = Math.floor(e.x / TILE);
      const r = Math.floor(e.y / TILE);
      const cx = (c + 0.5) * TILE;
      const cy = (r + 0.5) * TILE;
      const nearCenter = Math.hypot(e.x - cx, e.y - cy) < 4;

      if (nearCenter) {
        const options = ['up', 'down', 'left', 'right'].filter((d) => {
          const [dc, dr] = DIR_VEC[d];
          return !isTileBlocked(c + dc, r + dr, false, e.phase);
        });

        if (options.length > 0) {
          const [curDc, curDr] = DIR_VEC[e.dir];
          const blockedAhead = isTileBlocked(c + curDc, r + curDr, false, e.phase);

          if (blockedAhead || Math.random() < 0.25) {
            if (e.smart && Math.random() < 0.65) {
              options.sort((a, b) => {
                const [adc, adr] = DIR_VEC[a];
                const [bdc, bdr] = DIR_VEC[b];
                const da = Math.hypot((c + adc + 0.5) * TILE - player.x, (r + adr + 0.5) * TILE - player.y);
                const db = Math.hypot((c + bdc + 0.5) * TILE - player.x, (r + bdr + 0.5) * TILE - player.y);
                return da - db;
              });
              e.dir = options[0];
            } else {
              e.dir = options[Math.floor(Math.random() * options.length)];
            }
            e.x = cx;
            e.y = cy;
          }
        }
      }

      const [dc, dr] = DIR_VEC[e.dir];
      const step = e.speed * 60 * dt;
      const nextX = e.x + dc * step;
      const nextY = e.y + dr * step;
      const targetC = Math.floor((nextX + dc * TILE * 0.4) / TILE);
      const targetR = Math.floor((nextY + dr * TILE * 0.4) / TILE);

      if (!isTileBlocked(targetC, targetR, false, e.phase)) {
        e.x = nextX;
        e.y = nextY;
        if (dc < 0) e.flipX = false;
        if (dc > 0) e.flipX = true;
      } else {
        e.dir = ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)];
      }

      if (e.breathesFire) {
        e.fireCooldown -= dt;
        if (e.fireCooldown <= 0) {
          breatheEnemyFire(e, dc, dr);
          e.fireCooldown = 3.2 + Math.random() * 2.2;
        }
      }

      if (player.invuln <= 0 && Math.hypot(e.x - player.x, e.y - player.y) < TILE * 0.65) {
        damagePlayer();
      }
    });
  }

  function damagePlayer() {
    player.lives--;
    player.invuln = 2.0;
    SoundFX.hurt();
    updateHud();

    if (player.lives <= 0) {
      clearSave();
      running = false;
      showStatus(
        'FAINTED!',
        `Final Score: ${score} on Stage ${stageIndex + 1}. Give it another shot!`,
        'RETRY STAGE',
        () => {
          overlayStatus.classList.add('hidden');
          startNewGame();
        }
      );
    }
  }

  function showStatus(title, desc, btnText, onNext) {
    statusTitle.textContent = title;
    statusDesc.textContent = desc;
    const nextBtn = document.getElementById('btn-next');
    nextBtn.textContent = btnText;
    nextBtn.onclick = onNext;
    overlayStatus.classList.remove('hidden');
  }

  // --- UPDATE LOOP ---
  function update(dt) {
    elapsed += dt;
    if (!running || !player) return;
    if (player.invuln > 0) player.invuln -= dt;

    movePlayer(dt);

    // Update bombs (airborne bounces, sliding, timers)
    for (let i = bombs.length - 1; i >= 0; i--) {
      const b = bombs[i];

      if (b.airborne) {
        b.airTime += dt;
        const t = Math.min(1, b.airTime / b.airDur);
        b.x = b.startX + (b.targetX - b.startX) * t;
        b.y = b.startY + (b.targetY - b.startY) * t;

        if (t >= 1) {
          const lc = Math.floor(b.x / TILE);
          const lr = Math.floor(b.y / TILE);
          const occupied = grid[lr][lc] !== EMPTY || bombs.some((o) => o !== b && !o.airborne && o.c === lc && o.r === lr);
          if (occupied) {
            const [dc, dr] = DIR_VEC[b.airDir];
            const nc = lc + dc;
            const nr = lr + dr;
            if (nc > 0 && nc < COLS - 1 && nr > 0 && nr < ROWS - 1) {
              b.startX = b.x;
              b.startY = b.y;
              b.targetX = (nc + 0.5) * TILE;
              b.targetY = (nr + 0.5) * TILE;
              b.airTime = 0;
              b.airDur = 0.16;
            } else {
              b.airborne = false;
              b.c = lc;
              b.r = lr;
            }
          } else {
            b.airborne = false;
            b.c = lc;
            b.r = lr;
          }
        }
        continue;
      }

      if (!b.remote) b.timer -= dt;

      if (b.vx !== 0 || b.vy !== 0) {
        const nx = b.x + b.vx * dt;
        const ny = b.y + b.vy * dt;
        const nc = Math.floor((nx + Math.sign(b.vx) * TILE * 0.45) / TILE);
        const nr = Math.floor((ny + Math.sign(b.vy) * TILE * 0.45) / TILE);
        const hitEnemy = enemies.some((e) => Math.hypot(e.x - nx, e.y - ny) < TILE * 0.6);
        if (grid[nr]?.[nc] === EMPTY && !hitEnemy && !bombs.some((o) => o !== b && !o.airborne && Math.floor(o.x / TILE) === nc && Math.floor(o.y / TILE) === nr)) {
          b.x = nx;
          b.y = ny;
          b.c = Math.floor(b.x / TILE);
          b.r = Math.floor(b.y / TILE);
        } else {
          b.x = (Math.floor(b.x / TILE) + 0.5) * TILE;
          b.y = (Math.floor(b.y / TILE) + 0.5) * TILE;
          b.vx = 0;
          b.vy = 0;
        }
      }

      if (!b.remote && b.timer <= 0) detonateBomb(b);
    }

    // Update flames & check hits
    for (let i = flames.length - 1; i >= 0; i--) {
      const f = flames[i];
      f.timer -= dt;

      if (player.invuln <= 0 && Math.floor(player.x / TILE) === f.c && Math.floor(player.y / TILE) === f.r) {
        damagePlayer();
      }

      if (!f.fromEnemy) {
        for (let j = enemies.length - 1; j >= 0; j--) {
          const e = enemies[j];
          if (e.invuln <= 0 && Math.floor(e.x / TILE) === f.c && Math.floor(e.y / TILE) === f.r) {
            e.hp--;
            e.invuln = 0.6;
            if (e.hp <= 0) {
              SoundFX.enemyKo();
              score += e.boss ? 400 : 150;
              enemies.splice(j, 1);
              updateHud();
            } else {
              SoundFX.hurt();
            }
          }
        }
      }

      if (f.timer <= 0) flames.splice(i, 1);
    }

    // Update fire sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) sparks.splice(i, 1);
    }

    updateEnemies(dt);
  }

  // --- PIXEL HEART RENDERER ---
  function drawPixelHeart(x, y, filled) {
    const px = 1.5;
    ctx.fillStyle = filled ? '#ef4444' : '#cbd5e1';
    for (let row = 0; row < HEART_PIXELS.length; row++) {
      for (let col = 0; col < HEART_PIXELS[row].length; col++) {
        if (HEART_PIXELS[row][col] === 'x') {
          ctx.fillRect(x + col * px, y + row * px, px, px);
        }
      }
    }
  }

  // --- RENDER ---
  function render() {
    const cfg = STAGES[stageIndex % STAGES.length];

    // Floor & walls
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? cfg.floorA : cfg.floorB;
        ctx.fillRect(c * TILE, r * TILE, TILE, TILE);

        if (grid[r][c] === SOLID) {
          ctx.fillStyle = cfg.solidFill;
          ctx.fillRect(c * TILE + 2, r * TILE + 2, TILE - 4, TILE - 4);
          ctx.fillStyle = cfg.solidTop;
          ctx.fillRect(c * TILE + 6, r * TILE + 6, TILE - 12, TILE - 16);
        } else if (grid[r][c] === SOFT) {
          ctx.fillStyle = cfg.softFill;
          ctx.fillRect(c * TILE + 3, r * TILE + 3, TILE - 6, TILE - 6);
          ctx.fillStyle = cfg.softDetail;
          ctx.fillRect(c * TILE + 9, r * TILE + 11, 8, 12);
          ctx.fillRect(c * TILE + 23, r * TILE + 15, 8, 14);
          ctx.fillRect(c * TILE + 32, r * TILE + 9, 6, 10);
        }
      }
    }

    // Exit Portal Base
    if (portal && portal.revealed) {
      const px = (portal.c + 0.5) * TILE;
      const py = (portal.r + 0.5) * TILE;
      const active = enemies.length === 0;
      ctx.fillStyle = active ? '#a855f7' : '#94a3b8';
      ctx.beginPath();
      ctx.arc(px, py, TILE * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = active ? '#fef08a' : '#e2e8f0';
      ctx.beginPath();
      ctx.arc(px, py, TILE * 0.18 + (active ? Math.sin(elapsed * 8) * 2 : 0), 0, Math.PI * 2);
      ctx.fill();
    }

    // 8-Bit Powerups
    powerups.forEach((p) => {
      const bob = Math.sin(elapsed * 6 + p.c) * 2;
      const size = TILE * 0.78;
      SpriteCache.draw(ctx, p.spriteId, p.c * TILE + (TILE - size) / 2, p.r * TILE + (TILE - size) / 2 + bob, size, false);
    });

    // Voltorb & Electrode Bombs
    bombs.forEach((b) => {
      const arcY = b.airborne ? -Math.sin((b.airTime / b.airDur) * Math.PI) * 34 : 0;
      const pulse = b.remote ? 1 + Math.sin(elapsed * 8) * 0.05 : 1 + Math.sin(b.timer * 16) * 0.08;
      const size = TILE * 0.92 * pulse;
      const jitterX = !b.remote && !b.airborne && b.timer < 0.65 ? (Math.random() - 0.5) * 4 : 0;
      const jitterY = !b.remote && !b.airborne && b.timer < 0.65 ? (Math.random() - 0.5) * 4 : 0;

      if (b.airborne) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
        ctx.beginPath();
        ctx.ellipse(b.x, b.y + 12, 14, 6, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      SpriteCache.draw(ctx, b.spriteId, b.x - size / 2 + jitterX, b.y - size / 2 + jitterY + arcY, size, false);

      if (b.remote) {
        ctx.fillStyle = Math.floor(elapsed * 6) % 2 === 0 ? '#22c55e' : '#facc15';
        ctx.fillRect(b.x - 3, b.y - size / 2 + arcY - 2, 6, 4);
      }
    });

    // Animated Fire Flames
    flames.forEach((f) => {
      const progress = 1 - f.timer / f.maxTimer;
      const scale = progress < 0.2 ? 0.6 + progress * 2 : 1 - (progress - 0.2) * 0.4;
      const flicker = Math.sin(elapsed * 45 + f.c + f.r) * 3;
      const cx = (f.c + 0.5) * TILE;
      const cy = (f.r + 0.5) * TILE;

      const outerColor = f.spike ? '#0284c7' : (f.fromEnemy ? '#dc2626' : '#ea580c');
      const midColor = f.spike ? '#38bdf8' : '#f97316';
      const coreColor = f.spike ? '#e0f2fe' : '#fef08a';

      const w = (f.kind === 'v' ? TILE * 0.72 : TILE) * scale + flicker;
      const h = (f.kind === 'h' ? TILE * 0.72 : TILE) * scale + flicker;

      ctx.fillStyle = outerColor;
      ctx.fillRect(cx - w / 2, cy - h / 2, w, h);

      ctx.fillStyle = midColor;
      ctx.fillRect(cx - w * 0.36, cy - h * 0.36, w * 0.72, h * 0.72);

      ctx.fillStyle = coreColor;
      ctx.fillRect(cx - w * 0.2, cy - h * 0.2, w * 0.4, h * 0.4);
    });

    // Fire Sparks
    sparks.forEach((s) => {
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x - 2, s.y - 2, 4, 4);
    });

    // Enemies
    enemies.forEach((e) => {
      if (e.invuln > 0 && Math.floor(e.invuln * 16) % 2 === 0) return;
      const size = e.boss ? TILE * 1.05 : TILE * 0.92;

      ctx.save();
      if (e.phase) ctx.globalAlpha = 0.82;
      SpriteCache.draw(ctx, e.id, e.x - size / 2, e.y - size / 2, size, e.flipX);
      ctx.restore();

      if (e.maxHp > 1) {
        const heartW = 10.5;
        const gap = 3;
        const totalW = e.maxHp * heartW + (e.maxHp - 1) * gap;
        const startX = e.x - totalW / 2;
        const heartY = e.y - size / 2 - 11;
        for (let h = 0; h < e.maxHp; h++) {
          drawPixelHeart(startX + h * (heartW + gap), heartY, h < e.hp);
        }
      }
    });

    // Player & Carried Bomb
    if (player) {
      if (!(player.invuln > 0 && Math.floor(player.invuln * 16) % 2 === 0)) {
        const size = TILE * 0.96;
        SpriteCache.draw(ctx, player.id, player.x - size / 2, player.y - size / 2, size, player.flipX);
      }
      if (player.carryingBomb) {
        const bSize = TILE * 0.78;
        SpriteCache.draw(ctx, player.carryingBomb.spriteId, player.x - bSize / 2, player.y - TILE * 0.95, bSize, false);
      }
    }

    // Activated Exit Portal Beam of Light
    if (portal && portal.revealed && enemies.length === 0) {
      const px = (portal.c + 0.5) * TILE;
      const py = (portal.r + 0.5) * TILE;
      const beamW = 28 + Math.sin(elapsed * 6) * 4;

      const grad = ctx.createLinearGradient(px, py, px, 0);
      grad.addColorStop(0, 'rgba(254, 240, 138, 0.72)');
      grad.addColorStop(0.5, 'rgba(168, 85, 247, 0.35)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = grad;
      ctx.fillRect(px - beamW / 2, 0, beamW, py);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(px - 5, 0, 10, py);

      for (let i = 0; i < 5; i++) {
        const offset = ((elapsed * 90 + i * 70) % py);
        const sparkX = px + Math.sin(elapsed * 4 + i * 2) * 10;
        ctx.fillStyle = '#fef9c3';
        ctx.fillRect(sparkX - 2, py - offset, 4, 4);
      }
    }
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - lastTime) / 1000 || 0);
    lastTime = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // --- INPUTS ---
  const keyMap = {
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right'
  };

  window.addEventListener('keydown', (e) => {
    if (keyMap[e.code]) {
      e.preventDefault();
      keys[keyMap[e.code]] = true;
    } else if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      placeBomb();
    } else if (e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      e.preventDefault();
      handleAction();
    } else if (e.code === 'KeyQ' || e.code === 'KeyX') {
      e.preventDefault();
      triggerRemoteDetonate();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (keyMap[e.code]) keys[keyMap[e.code]] = false;
  });

  // Touch Controls
  document.querySelectorAll('.dpad-btn').forEach((btn) => {
    const dir = btn.dataset.dir;
    const set = (val) => (e) => { e.preventDefault(); keys[dir] = val; };
    btn.addEventListener('pointerdown', set(true));
    btn.addEventListener('pointerup', set(false));
    btn.addEventListener('pointerleave', set(false));
    btn.addEventListener('pointercancel', set(false));
  });

  document.getElementById('btn-bomb').addEventListener('pointerdown', (e) => { e.preventDefault(); placeBomb(); });
  document.getElementById('btn-act').addEventListener('pointerdown', (e) => { e.preventDefault(); handleAction(); });
  document.getElementById('btn-det').addEventListener('pointerdown', (e) => { e.preventDefault(); triggerRemoteDetonate(); });

  // Buttons
  document.getElementById('btn-start').addEventListener('click', () => {
    SoundFX.click();
    SoundFX.startBgm();
    startNewGame();
  });

  btnContinue.addEventListener('click', () => {
    SoundFX.click();
    continueSavedGame();
  });

  document.getElementById('btn-restart').addEventListener('click', () => {
    SoundFX.click();
    running = false;
    refreshContinueButton();
    overlayStatus.classList.add('hidden');
    overlayMenu.classList.remove('hidden');
  });

  document.getElementById('btn-menu').addEventListener('click', () => {
    SoundFX.click();
    if (running && player) saveGame();
    running = false;
    refreshContinueButton();
    overlayStatus.classList.add('hidden');
    overlayMenu.classList.remove('hidden');
  });

  btnBgm.addEventListener('click', () => {
    const isMuted = SoundFX.toggleBgm();
    btnBgm.textContent = isMuted ? 'BGM OFF' : 'BGM ON';
  });

  btnMute.addEventListener('click', () => {
    const isMuted = SoundFX.toggleMute();
    btnMute.textContent = isMuted ? 'SFX OFF' : 'SFX ON';
  });

  // Boot
  buildStarterMenu();
  refreshContinueButton();
  loadStage(0);
  running = false;
  requestAnimationFrame(loop);
})();