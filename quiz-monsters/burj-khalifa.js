/********************************************************************
 * burj-khalifa.js
 * UAE 4x4 Burj Khalifa Monument & Interactive Pokémon Tower Defense
 * - 4x4 Overworld Burj Khalifa Spire + Glowing Entrance Mat in UAE
 * - Deploy your caught Pokémon (state.dex) on 12 Golden Tower Pads
 * - Element-typed tower abilities: Splash, Slow, Chain, Poison,
 *   Sniper & Rapid Striker — Upgrade Lv1->Lv3, Sell, 1x/2x Speed
 * - 10+ Escalating Desert & Boss Waves with Persistent Best Record
 ********************************************************************/

const BURJ_KHALIFA_PLACEMENT = {
  x: 12,
  y: 2,
  w: 4,
  h: 4,
  doorX: 13,
  doorW: 2,
  doorY: 6
};

const BURJ_TD_BEST_KEY = 'qm_burj_td_best_wave_v1';
const BURJ_CANVAS_W = 560;
const BURJ_CANVAS_H = 360;

// Winding desert-to-downtown Dubai road leading to the Burj Khalifa spire
const BURJ_TD_PATH = [
  { x: -16, y: 78 },
  { x: 112, y: 78 },
  { x: 112, y: 278 },
  { x: 256, y: 278 },
  { x: 256, y: 88 },
  { x: 404, y: 88 },
  { x: 404, y: 258 },
  { x: 516, y: 258 },
  { x: 516, y: 184 }
];

// 12 strategic build pads flanking every corner of the road
const BURJ_TD_PADS = [
  { id: 0,  x: 64,  y: 136 },
  { id: 1,  x: 168, y: 66  },
  { id: 2,  x: 168, y: 152 },
  { id: 3,  x: 168, y: 222 },
  { id: 4,  x: 64,  y: 248 },
  { id: 5,  x: 200, y: 326 },
  { id: 6,  x: 312, y: 222 },
  { id: 7,  x: 312, y: 144 },
  { id: 8,  x: 330, y: 40  },
  { id: 9,  x: 344, y: 316 },
  { id: 10, x: 460, y: 144 },
  { id: 11, x: 460, y: 212 }
];

const BURJ_TYPE_TOWER_ROLES = {
  FIRE:     { role: 'SPLASH', cost: 55, dmg: 22, range: 102, rate: 0.95, color: '#f97316', label: 'Fire Splash (AoE)' },
  DRAGON:   { role: 'SPLASH', cost: 60, dmg: 26, range: 108, rate: 0.90, color: '#a855f7', label: 'Dragon Meteor (AoE)' },
  ICE:      { role: 'SLOW',   cost: 50, dmg: 14, range: 108, rate: 1.05, color: '#38bdf8', label: 'Frost Ray (Slow)' },
  WATER:    { role: 'SLOW',   cost: 50, dmg: 15, range: 108, rate: 1.10, color: '#0ea5e9', label: 'Hydro Pulse (Slow)' },
  ELECTRIC: { role: 'CHAIN',  cost: 60, dmg: 16, range: 114, rate: 1.25, color: '#facc15', label: 'Volt Chain (3x)' },
  STEEL:    { role: 'CHAIN',  cost: 60, dmg: 18, range: 110, rate: 1.10, color: '#94a3b8', label: 'Ricochet Beam (3x)' },
  GRASS:    { role: 'POISON', cost: 45, dmg: 13, range: 106, rate: 1.15, color: '#22c55e', label: 'Leech Spore (DoT)' },
  POISON:   { role: 'POISON', cost: 45, dmg: 14, range: 104, rate: 1.15, color: '#c084fc', label: 'Toxic Sludge (DoT)' },
  BUG:      { role: 'POISON', cost: 45, dmg: 13, range: 104, rate: 1.25, color: '#84cc16', label: 'Venom Sting (DoT)' },
  PSYCHIC:  { role: 'SNIPER', cost: 65, dmg: 38, range: 156, rate: 0.65, color: '#ec4899', label: 'Psybeam Sniper' },
  GHOST:    { role: 'SNIPER', cost: 65, dmg: 36, range: 150, rate: 0.70, color: '#818cf8', label: 'Shadow Sniper' },
  FAIRY:    { role: 'SNIPER', cost: 65, dmg: 34, range: 148, rate: 0.75, color: '#f472b6', label: 'Moonblast Sniper' },
  DARK:     { role: 'SNIPER', cost: 60, dmg: 32, range: 142, rate: 0.78, color: '#64748b', label: 'Dark Pulse Sniper' },
  ROCK:     { role: 'RAPID',  cost: 40, dmg: 13, range: 96,  rate: 1.55, color: '#d97706', label: 'Rock Barrage' },
  GROUND:   { role: 'RAPID',  cost: 40, dmg: 14, range: 98,  rate: 1.45, color: '#b45309', label: 'Sand Volley' },
  FIGHTING: { role: 'RAPID',  cost: 45, dmg: 16, range: 92,  rate: 1.60, color: '#ef4444', label: 'Mach Strikes' },
  FLYING:   { role: 'RAPID',  cost: 40, dmg: 12, range: 118, rate: 1.55, color: '#7dd3fc', label: 'Air Cutter' },
  NORMAL:   { role: 'RAPID',  cost: 40, dmg: 13, range: 102, rate: 1.55, color: '#e2e8f0', label: 'Swift Barrage' }
};

const BURJ_WAVE_ENEMY_POOLS = [
  { monId: 'sandile',     name: 'SANDILE',     hp: 46,  spd: 46, reward: 10 },
  { monId: 'trapinch',    name: 'TRAPINCH',    hp: 62,  spd: 42, reward: 12 },
  { monId: 'yamask',      name: 'YAMASK',      hp: 74,  spd: 52, reward: 13 },
  { monId: 'sigilyph',    name: 'SIGILYPH',    hp: 92,  spd: 62, reward: 15 },
  { monId: 'iron_thorns', name: 'BOSS THORNS', hp: 360, spd: 34, reward: 65, isBoss: true },
  { monId: 'bronzor',     name: 'BRONZOR',     hp: 125, spd: 44, reward: 16 },
  { monId: 'larvesta',    name: 'LARVESTA',    hp: 138, spd: 58, reward: 18 },
  { monId: 'orthworm',    name: 'ORTHWORM',    hp: 190, spd: 42, reward: 22 },
  { monId: 'gimmighoul',  name: 'GIMMIGHOUL',  hp: 160, spd: 68, reward: 26 },
  { monId: 'solgaleo',    name: 'BOSS SOLGALEO', hp: 820, spd: 38, reward: 120, isBoss: true }
];

let _burjModalOpen = false;
let _burjWasOnMat = false;
let _burjRafId = null;
let _burjLastTs = 0;
let _burjAudio = null;

const _burjSpriteCache = new Map();

// Game state
let _burjState = null;

function getBurjBestWave() {
  try {
    return Math.max(0, parseInt(localStorage.getItem(BURJ_TD_BEST_KEY) || '0', 10) || 0);
  } catch (e) {
    return 0;
  }
}

function saveBurjBestWave(wave) {
  const prev = getBurjBestWave();
  if (wave > prev) {
    try { localStorage.setItem(BURJ_TD_BEST_KEY, String(wave)); } catch (e) {}
  }
}

function getBurjSpriteCanvas(monId) {
  const cleanId = String(monId || 'pikachu').toLowerCase();
  if (_burjSpriteCache.has(cleanId)) return _burjSpriteCache.get(cleanId);

  let art = null;
  if (typeof getMonsterPixelData === 'function') art = getMonsterPixelData(cleanId);
  if (!art && typeof state !== 'undefined' && state?.customSprites?.[cleanId]) art = state.customSprites[cleanId];
  if (!art && typeof MONSTER_PIXELS !== 'undefined' && MONSTER_PIXELS[cleanId]) art = MONSTER_PIXELS[cleanId];
  if (!art && typeof DEFAULT_MONSTER_PIXELS !== 'undefined' && DEFAULT_MONSTER_PIXELS[cleanId]) art = DEFAULT_MONSTER_PIXELS[cleanId];
  if (!art || !art.grid || !art.palette) return null;

  const cvs = document.createElement('canvas');
  cvs.width = 16;
  cvs.height = 16;
  const ctx = cvs.getContext('2d');
  for (let r = 0; r < 16; r++) {
    const row = art.grid[r] || '';
    for (let c = 0; c < 16; c++) {
      const ch = row.charAt(c);
      if (ch && ch !== '.' && art.palette[ch]) {
        ctx.fillStyle = art.palette[ch];
        ctx.fillRect(c, r, 1, 1);
      }
    }
  }
  _burjSpriteCache.set(cleanId, cvs);
  return cvs;
}

function getBurjTowerConfigForSpecies(sp) {
  const t = String((sp && sp.type) || 'NORMAL').toUpperCase();
  return BURJ_TYPE_TOWER_ROLES[t] || BURJ_TYPE_TOWER_ROLES.NORMAL;
}

function getBurjCaughtRoster() {
  const list = [];
  const seen = new Set();
  if (typeof state !== 'undefined' && Array.isArray(state.dex)) {
    state.dex.forEach(mon => {
      const id = String(mon.id || '').toLowerCase();
      if (!id || seen.has(id)) return;
      seen.add(id);
      list.push({
        id,
        name: mon.name || id.toUpperCase(),
        type: String(mon.type || 'NORMAL').toUpperCase(),
        pokedexNo: mon.pokedexNo || 0
      });
    });
  }
  if (list.length === 0) {
    return [
      { id: 'pikachu',    name: 'Pikachu',    type: 'ELECTRIC', pokedexNo: 25 },
      { id: 'charmander', name: 'Charmander', type: 'FIRE',     pokedexNo: 4  },
      { id: 'squirtle',   name: 'Squirtle',   type: 'WATER',    pokedexNo: 7  },
      { id: 'bulbasaur',  name: 'Bulbasaur',  type: 'GRASS',    pokedexNo: 1  }
    ];
  }
  return list;
}

/********************************************************************
 * OVERWORLD 4x4 BURJ KHALIFA MONUMENT IN UAE
 ********************************************************************/
function isUAEBurjMap() {
  if (typeof state === 'undefined' || !state) return false;
  return String(state.currentMapId || '').toUpperCase() === 'UAE';
}

function isBurjKhalifaBlockedTile(col, row) {
  if (!isUAEBurjMap()) return false;
  const p = BURJ_KHALIFA_PLACEMENT;
  return col >= p.x && col < (p.x + p.w) && row >= p.y && row < (p.y + p.h);
}

function isBurjKhalifaEntranceTile(col, row) {
  if (!isUAEBurjMap()) return false;
  const p = BURJ_KHALIFA_PLACEMENT;
  return row === p.doorY && col >= p.doorX && col < (p.doorX + p.doorW);
}

function isPlayerAtBurjKhalifaEntrance() {
  if (!isUAEBurjMap() || !state.playerWorld) return false;
  const p = BURJ_KHALIFA_PLACEMENT;
  const pw = state.playerWorld;
  const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
  const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
  const fx = pw.gridX + dx;
  const fy = pw.gridY + dy;
  const onMat = isBurjKhalifaEntranceTile(pw.gridX, pw.gridY);
  const facingMon = (fx >= p.x && fx < p.x + p.w && fy >= p.y && fy < p.y + p.h);
  return onMat || facingMon;
}

function pollBurjKhalifaEntranceStep() {
  if (typeof state === 'undefined' || !state || state.screen !== 'OVERWORLD' || !state.playerWorld) {
    _burjWasOnMat = false;
    return;
  }
  const pw = state.playerWorld;
  const onMat = !pw.isStepping && isBurjKhalifaEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_burjWasOnMat && !state.busy) {
    _burjWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openBurjTowerDefenseModal();
  } else if (!onMat) {
    _burjWasOnMat = false;
  }
}

function drawBurjKhalifaMonumentOnCanvas(ctx) {
  if (!isUAEBurjMap()) return;
  const nowMs = performance.now();
  const p = BURJ_KHALIFA_PLACEMENT;
  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const x = p.x * ts;
  const y = p.y * ts;
  const w = p.w * ts; // 128
  const h = p.h * ts; // 128
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;
  const cx = x + w / 2;

  ctx.save();

  // 1. Pulsing champagne-gold & cyan twin-tile entrance mat ("door") at (13..14, 6)
  const pulse = Math.sin(nowMs / 230) * 0.25 + 0.75;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(dx + 1, dy + 1, dw - 2, ts - 2);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 4, dy + 4, dw - 8, ts - 8);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(dx + 8, dy + 8, dw - 16, ts - 16);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(dx + Math.floor(dw / 2) - 6, dy + 12, 12, 8);

  // 2. Reflective fountain plaza base & shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
  ctx.fillRect(x + 8, y + h - 10, w - 16, 10);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(x + 12, y + h - 16, w - 24, 10);
  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(x + 18, y + h - 14, w - 36, 4);

  // 3. Iconic stepped Y-wing Burj Khalifa skyscraper tiers
  const tiers = [
    { top: y + 96, bot: y + 114, hw: 44 },
    { top: y + 80, bot: y + 96,  hw: 34 },
    { top: y + 64, bot: y + 80,  hw: 25 },
    { top: y + 48, bot: y + 64,  hw: 18 },
    { top: y + 34, bot: y + 48,  hw: 12 },
    { top: y + 20, bot: y + 34,  hw: 7  },
    { top: y + 6,  bot: y + 20,  hw: 3  }
  ];

  tiers.forEach((t, idx) => {
    const th = t.bot - t.top;
    // Left sunlit glass wing
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(cx - t.hw, t.top, Math.max(2, Math.floor(t.hw * 0.55)), th);
    // Center silver-cyan glass core
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(cx - Math.floor(t.hw * 0.45), t.top, Math.max(2, Math.floor(t.hw * 0.95)), th);
    // Right shadowed navy-glass wing
    ctx.fillStyle = '#0369a1';
    ctx.fillRect(cx + Math.floor(t.hw * 0.45), t.top, Math.max(2, Math.ceil(t.hw * 0.55)), th);
    // Horizontal champagne-gold structural ribs
    ctx.fillStyle = '#fde047';
    ctx.fillRect(cx - t.hw, t.top, t.hw * 2, 2);
    if (th >= 14 && idx < 5) {
      ctx.fillStyle = 'rgba(248, 250, 252, 0.55)';
      ctx.fillRect(cx - t.hw + 2, t.top + Math.floor(th / 2), t.hw * 2 - 4, 2);
    }
  });

  // Ground doorway arch on the bottom tier
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(cx - 10, y + 100, 20, 14);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(cx - 12, y + 98, 24, 2);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(cx - 6, y + 103, 12, 8);

  // Needle spire + blinking aviation beacon at top
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(cx - 1, y - 4, 2, 12);
  const blink = Math.floor(nowMs / 350) % 2 === 0;
  ctx.fillStyle = blink ? '#ef4444' : '#fde047';
  ctx.fillRect(cx - 2, y - 6, 4, 4);
  if (blink) {
    ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
    ctx.beginPath();
    ctx.arc(cx, y - 4, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  pollBurjKhalifaEntranceStep();
}

/********************************************************************
 * TOWER DEFENSE CORE ENGINE
 ********************************************************************/
function createFreshBurjState() {
  const roster = getBurjCaughtRoster();
  return {
    gold: 135,
    lives: 20,
    maxLives: 20,
    wave: 0,
    score: 0,
    speedMult: 1,
    waveActive: false,
    gameOver: false,
    victoryReached: false,
    spawnQueue: [],
    spawnTimer: 0,
    towers: [],
    enemies: [],
    projectiles: [],
    effects: [],
    floatingTexts: [],
    selectedSpeciesId: roster[0] ? roster[0].id : 'pikachu',
    selectedPadId: null,
    nextId: 1
  };
}

function getBurjSelectedSpecies() {
  const roster = getBurjCaughtRoster();
  if (!_burjState) return roster[0];
  return roster.find(m => m.id === _burjState.selectedSpeciesId) || roster[0];
}

function startNextBurjWave() {
  if (!_burjState || _burjState.waveActive || _burjState.gameOver) return;
  _burjState.wave++;
  _burjState.waveActive = true;

  const w = _burjState.wave;
  const queue = [];
  const baseIdx = Math.min(BURJ_WAVE_ENEMY_POOLS.length - 1, (w - 1) % BURJ_WAVE_ENEMY_POOLS.length);
  const scale = 1 + Math.max(0, w - 1) * 0.24 + (w > 10 ? (w - 10) * 0.38 : 0);
  const template = BURJ_WAVE_ENEMY_POOLS[baseIdx];

  if (template.isBoss || w % 5 === 0) {
    // Escort minions + Boss!
    const escortPool = BURJ_WAVE_ENEMY_POOLS[(w - 2 + BURJ_WAVE_ENEMY_POOLS.length) % BURJ_WAVE_ENEMY_POOLS.length];
    for (let i = 0; i < 6; i++) {
      queue.push({
        monId: escortPool.monId,
        name: escortPool.name,
        maxHp: Math.round(escortPool.hp * scale * 0.85),
        speed: escortPool.spd * (1 + Math.min(0.4, w * 0.02)),
        reward: escortPool.reward,
        isBoss: false,
        delay: 0.72
      });
    }
    const bossTpl = (w % 10 === 0) ? BURJ_WAVE_ENEMY_POOLS[9] : BURJ_WAVE_ENEMY_POOLS[4];
    queue.push({
      monId: bossTpl.monId,
      name: bossTpl.name,
      maxHp: Math.round(bossTpl.hp * scale),
      speed: bossTpl.spd,
      reward: bossTpl.reward,
      isBoss: true,
      delay: 1.4
    });
  } else {
    const count = 7 + Math.min(14, w * 2);
    for (let i = 0; i < count; i++) {
      queue.push({
        monId: template.monId,
        name: template.name,
        maxHp: Math.round(template.hp * scale),
        speed: template.spd * (1 + Math.min(0.45, w * 0.025)),
        reward: template.reward,
        isBoss: false,
        delay: Math.max(0.38, 0.88 - w * 0.03)
      });
    }
  }

  _burjState.spawnQueue = queue;
  _burjState.spawnTimer = 0.1;
  if (typeof sfx !== 'undefined') sfx.encounterSiren ? sfx.blip() : null;
  updateBurjHudUI();
}

function placeOrSelectBurjPad(padId) {
  if (!_burjState || _burjState.gameOver) return;
  const pad = BURJ_TD_PADS.find(p => p.id === padId);
  if (!pad) return;

  const existing = _burjState.towers.find(t => t.padId === padId);
  if (existing) {
    _burjState.selectedPadId = padId;
    if (typeof sfx !== 'undefined') sfx.blip();
    updateBurjHudUI();
    return;
  }

  const sp = getBurjSelectedSpecies();
  if (!sp) return;
  const cfg = getBurjTowerConfigForSpecies(sp);
  if (_burjState.gold < cfg.cost) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _burjState.floatingTexts.push({
      x: pad.x, y: pad.y - 12, text: `NEED ${cfg.cost}G!`, color: '#f87171', life: 0.9
    });
    return;
  }

  _burjState.gold -= cfg.cost;
  _burjState.towers.push({
    id: _burjState.nextId++,
    padId: pad.id,
    x: pad.x,
    y: pad.y,
    monId: sp.id,
    name: sp.name,
    type: sp.type,
    role: cfg.role,
    color: cfg.color,
    level: 1,
    totalInvested: cfg.cost,
    damage: cfg.dmg,
    range: cfg.range,
    fireRate: cfg.rate,
    cooldown: 0
  });
  _burjState.selectedPadId = pad.id;
  if (typeof sfx !== 'undefined') sfx.npcChime();
  _burjState.floatingTexts.push({
    x: pad.x, y: pad.y - 14, text: `${sp.name.toUpperCase()} READY!`, color: '#fde047', life: 0.85
  });
  updateBurjHudUI();
}

function upgradeSelectedBurjTower() {
  if (!_burjState || _burjState.selectedPadId === null) return;
  const tower = _burjState.towers.find(t => t.padId === _burjState.selectedPadId);
  if (!tower || tower.level >= 3) return;

  const upgCost = Math.round(tower.totalInvested * 0.75 + 25);
  if (_burjState.gold < upgCost) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    return;
  }

  _burjState.gold -= upgCost;
  tower.totalInvested += upgCost;
  tower.level++;
  tower.damage = Math.round(tower.damage * 1.55);
  tower.range = Math.round(tower.range + 16);
  tower.fireRate = +(tower.fireRate * 1.18).toFixed(2);
  if (typeof sfx !== 'undefined') sfx.heal();
  _burjState.floatingTexts.push({
    x: tower.x, y: tower.y - 16, text: `LV ${tower.level}!`, color: '#4ade80', life: 0.95
  });
  updateBurjHudUI();
}

function sellSelectedBurjTower() {
  if (!_burjState || _burjState.selectedPadId === null) return;
  const idx = _burjState.towers.findIndex(t => t.padId === _burjState.selectedPadId);
  if (idx === -1) return;
  const [tower] = _burjState.towers.splice(idx, 1);
  const refund = Math.round(tower.totalInvested * 0.7);
  _burjState.gold += refund;
  _burjState.selectedPadId = null;
  if (typeof sfx !== 'undefined') sfx.blip();
  _burjState.floatingTexts.push({
    x: tower.x, y: tower.y - 14, text: `+${refund}G`, color: '#fde047', life: 0.85
  });
  updateBurjHudUI();
}

function damageBurjEnemy(enemy, amount, sourceColor) {
  if (!enemy || enemy.dead) return;
  enemy.hp -= amount;
  if (enemy.hp <= 0) {
    enemy.dead = true;
    _burjState.gold += enemy.reward;
    _burjState.score += enemy.isBoss ? 250 : 25;
    _burjState.floatingTexts.push({
      x: enemy.x, y: enemy.y - 10, text: `+${enemy.reward}G`, color: '#fde047', life: 0.75
    });
    _burjState.effects.push({
      kind: 'BURST', x: enemy.x, y: enemy.y, color: sourceColor || '#facc15', life: 0.25, maxLife: 0.25, r: enemy.isBoss ? 24 : 14
    });
  }
}

function stepBurjSimulation(rawDt) {
  if (!_burjState || _burjState.gameOver) return;
  const dt = Math.min(0.05, rawDt) * _burjState.speedMult;

  // 1. Spawn queue
  if (_burjState.waveActive && _burjState.spawnQueue.length > 0) {
    _burjState.spawnTimer -= dt;
    if (_burjState.spawnTimer <= 0) {
      const next = _burjState.spawnQueue.shift();
      _burjState.enemies.push({
        id: _burjState.nextId++,
        monId: next.monId,
        name: next.name,
        x: BURJ_TD_PATH[0].x,
        y: BURJ_TD_PATH[0].y,
        pathIdx: 1,
        progress: 0,
        hp: next.maxHp,
        maxHp: next.maxHp,
        speed: next.speed,
        reward: next.reward,
        isBoss: Boolean(next.isBoss),
        slowTimer: 0,
        poisonTimer: 0,
        poisonDps: 0,
        dead: false
      });
      _burjState.spawnTimer = next.delay;
    }
  }

  // 2. Move enemies & tick status effects
  _burjState.enemies.forEach(en => {
    if (en.dead) return;
    if (en.slowTimer > 0) en.slowTimer = Math.max(0, en.slowTimer - dt);
    if (en.poisonTimer > 0) {
      en.poisonTimer = Math.max(0, en.poisonTimer - dt);
      damageBurjEnemy(en, en.poisonDps * dt, '#4ade80');
      if (en.dead) return;
    }

    const effSpd = en.speed * (en.slowTimer > 0 ? 0.55 : 1);
    const target = BURJ_TD_PATH[en.pathIdx];
    if (!target) {
      en.dead = true;
      const leakDmg = en.isBoss ? 5 : 1;
      _burjState.lives = Math.max(0, _burjState.lives - leakDmg);
      if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
      _burjState.floatingTexts.push({
        x: 512, y: 164, text: `-${leakDmg} HP!`, color: '#ef4444', life: 0.9
      });
      if (_burjState.lives <= 0) {
        _burjState.gameOver = true;
        saveBurjBestWave(Math.max(0, _burjState.wave - 1));
      }
      updateBurjHudUI();
      return;
    }

    const dx = target.x - en.x;
    const dy = target.y - en.y;
    const dist = Math.hypot(dx, dy);
    const move = effSpd * dt;
    if (dist <= move) {
      en.x = target.x;
      en.y = target.y;
      en.pathIdx++;
      en.progress += dist;
    } else {
      en.x += (dx / dist) * move;
      en.y += (dy / dist) * move;
      en.progress += move;
    }
  });

  // 3. Towers acquire lead enemy in range & fire
  _burjState.towers.forEach(tw => {
    tw.cooldown = Math.max(0, tw.cooldown - dt);
    if (tw.cooldown > 0) return;

    let best = null;
    for (let i = 0; i < _burjState.enemies.length; i++) {
      const en = _burjState.enemies[i];
      if (en.dead) continue;
      if (Math.hypot(en.x - tw.x, en.y - tw.y) <= tw.range) {
        if (!best || en.progress > best.progress) best = en;
      }
    }
    if (!best) return;

    tw.cooldown = 1 / tw.fireRate;
    if (tw.role === 'CHAIN') {
      // Instant electric chain hit up to 3 nearby enemies
      const hits = [best];
      _burjState.enemies.forEach(other => {
        if (hits.length >= 3 || other.dead || other.id === best.id) return;
        if (Math.hypot(other.x - best.x, other.y - best.y) <= 78) hits.push(other);
      });
      let prevX = tw.x, prevY = tw.y;
      hits.forEach((h, idx) => {
        _burjState.effects.push({
          kind: 'BEAM', x1: prevX, y1: prevY, x2: h.x, y2: h.y, color: tw.color, life: 0.14, maxLife: 0.14
        });
        damageBurjEnemy(h, Math.round(tw.damage * (idx === 0 ? 1 : 0.72)), tw.color);
        prevX = h.x; prevY = h.y;
      });
    } else {
      _burjState.projectiles.push({
        x: tw.x,
        y: tw.y - 4,
        targetId: best.id,
        tx: best.x,
        ty: best.y,
        speed: tw.role === 'SNIPER' ? 420 : 280,
        damage: tw.damage,
        role: tw.role,
        color: tw.color,
        done: false
      });
    }
  });

  // 4. Advance projectiles
  _burjState.projectiles.forEach(pr => {
    const target = _burjState.enemies.find(e => e.id === pr.targetId && !e.dead);
    if (target) { pr.tx = target.x; pr.ty = target.y; }
    const dx = pr.tx - pr.x;
    const dy = pr.ty - pr.y;
    const dist = Math.hypot(dx, dy);
    const step = pr.speed * dt;
    if (dist <= step + 4) {
      pr.done = true;
      if (pr.role === 'SPLASH') {
        _burjState.effects.push({
          kind: 'BURST', x: pr.tx, y: pr.ty, color: pr.color, life: 0.22, maxLife: 0.22, r: 44
        });
        _burjState.enemies.forEach(e => {
          if (!e.dead && Math.hypot(e.x - pr.tx, e.y - pr.ty) <= 46) {
            damageBurjEnemy(e, pr.damage, pr.color);
          }
        });
      } else if (target && !target.dead) {
        damageBurjEnemy(target, pr.damage, pr.color);
        if (!target.dead && pr.role === 'SLOW') {
          target.slowTimer = Math.max(target.slowTimer, 2.2);
        }
        if (!target.dead && pr.role === 'POISON') {
          target.poisonTimer = Math.max(target.poisonTimer, 3.0);
          target.poisonDps = Math.max(target.poisonDps, pr.damage * 0.48);
        }
      }
    } else {
      pr.x += (dx / dist) * step;
      pr.y += (dy / dist) * step;
    }
  });

  // 5. Cleanup dead entities & tick VFX
  _burjState.enemies = _burjState.enemies.filter(e => !e.dead);
  _burjState.projectiles = _burjState.projectiles.filter(p => !p.done);
  _burjState.effects.forEach(ef => { ef.life -= dt; });
  _burjState.effects = _burjState.effects.filter(ef => ef.life > 0);
  _burjState.floatingTexts.forEach(ft => { ft.y -= 18 * dt; ft.life -= dt; });
  _burjState.floatingTexts = _burjState.floatingTexts.filter(ft => ft.life > 0);

  // 6. Wave completion check
  if (_burjState.waveActive && _burjState.spawnQueue.length === 0 && _burjState.enemies.length === 0) {
    _burjState.waveActive = false;
    const clearBonus = 25 + _burjState.wave * 8;
    _burjState.gold += clearBonus;
    _burjState.score += 100 * _burjState.wave;
    saveBurjBestWave(_burjState.wave);
    if (_burjState.wave === 10) _burjState.victoryReached = true;
    if (typeof sfx !== 'undefined' && typeof sfx.captureFanfare === 'function') sfx.captureFanfare();
    _burjState.floatingTexts.push({
      x: BURJ_CANVAS_W / 2, y: 150, text: `WAVE ${_burjState.wave} CLEARED! +${clearBonus}G`, color: '#4ade80', life: 1.5
    });
    updateBurjHudUI();
  }
}

function drawBurjArenaCanvas(ctx, nowMs) {
  if (!_burjState) return;
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // 1. Desert sunset & Dubai skyline backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, BURJ_CANVAS_H);
  bg.addColorStop(0, '#1e1b4b');
  bg.addColorStop(0.35, '#312e81');
  bg.addColorStop(0.7, '#92400e');
  bg.addColorStop(1, '#78350f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, BURJ_CANVAS_W, BURJ_CANVAS_H);

  // Subtle desert grid tiles
  ctx.fillStyle = 'rgba(253, 224, 71, 0.05)';
  for (let r = 0; r < BURJ_CANVAS_H; r += 24) {
    for (let c = 0; c < BURJ_CANVAS_W; c += 24) {
      if (((r + c) / 24) % 2 === 0) ctx.fillRect(c, r, 24, 24);
    }
  }

  // 2. Paved desert road
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 34;
  ctx.beginPath();
  BURJ_TD_PATH.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
  ctx.stroke();

  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 26;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(180, 83, 9, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  // 3. Burj Khalifa Spire Goal at right end (516, 184)
  const bx = 516, by = 184;
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.ellipse(bx, by + 10, 32, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  const spireTiers = [
    { dy: -10, h: 20, hw: 20 },
    { dy: -28, h: 18, hw: 14 },
    { dy: -46, h: 18, hw: 9 },
    { dy: -66, h: 20, hw: 5 },
    { dy: -90, h: 24, hw: 2 }
  ];
  spireTiers.forEach(t => {
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(bx - t.hw, by + t.dy, t.hw * 2, t.h);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(bx - t.hw, by + t.dy, Math.max(2, Math.floor(t.hw * 0.7)), t.h);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(bx - t.hw, by + t.dy, t.hw * 2, 2);
  });
  const beaconOn = Math.floor(nowMs / 320) % 2 === 0;
  ctx.fillStyle = beaconOn ? '#ef4444' : '#fde047';
  ctx.fillRect(bx - 2, by - 94, 4, 4);

  // 4. 12 Golden Tower Build Pads
  BURJ_TD_PADS.forEach(pad => {
    const tower = _burjState.towers.find(t => t.padId === pad.id);
    const isSel = _burjState.selectedPadId === pad.id;

    if (tower && isSel) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.beginPath();
      ctx.arc(pad.x, pad.y, tower.range, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.fillStyle = tower ? '#0f172a' : 'rgba(15, 23, 42, 0.72)';
    ctx.fillRect(pad.x - 16, pad.y - 16, 32, 32);
    ctx.strokeStyle = isSel ? '#fde047' : (tower ? tower.color : '#f59e0b');
    ctx.lineWidth = isSel ? 2.5 : 1.5;
    ctx.strokeRect(pad.x - 16, pad.y - 16, 32, 32);

    if (!tower) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
      ctx.fillRect(pad.x - 5, pad.y - 1, 10, 2);
      ctx.fillRect(pad.x - 1, pad.y - 5, 2, 10);
    } else {
      const spr = getBurjSpriteCanvas(tower.monId);
      if (spr) {
        ctx.drawImage(spr, pad.x - 14, pad.y - 14, 28, 28);
      }
      // Level pips
      for (let lv = 0; lv < tower.level; lv++) {
        ctx.fillStyle = '#fde047';
        ctx.fillRect(pad.x - 12 + lv * 7, pad.y + 11, 5, 4);
      }
    }
  });

  // 5. Enemies
  _burjState.enemies.forEach(en => {
    const sz = en.isBoss ? 36 : 26;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.38)';
    ctx.fillRect(en.x - sz / 2 + 4, en.y + sz / 2 - 4, sz - 8, 4);

    const spr = getBurjSpriteCanvas(en.monId);
    if (spr) {
      ctx.drawImage(spr, Math.round(en.x - sz / 2), Math.round(en.y - sz / 2), sz, sz);
    } else {
      ctx.fillStyle = en.isBoss ? '#ef4444' : '#f97316';
      ctx.fillRect(en.x - 8, en.y - 8, 16, 16);
    }

    if (en.slowTimer > 0) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(en.x - sz / 2, en.y - sz / 2, sz, sz);
    }
    if (en.poisonTimer > 0) {
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(en.x + sz / 2 - 4, en.y - sz / 2, 4, 4);
    }

    // HP bar
    const bw = en.isBoss ? 38 : 24;
    const ratio = Math.max(0, en.hp / en.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(en.x - bw / 2, en.y - sz / 2 - 6, bw, 4);
    ctx.fillStyle = ratio > 0.5 ? '#22c55e' : (ratio > 0.25 ? '#facc15' : '#ef4444');
    ctx.fillRect(en.x - bw / 2, en.y - sz / 2 - 6, Math.round(bw * ratio), 4);
  });

  // 6. Projectiles & VFX
  _burjState.projectiles.forEach(pr => {
    ctx.fillStyle = pr.color;
    ctx.beginPath();
    ctx.arc(pr.x, pr.y, pr.role === 'SPLASH' ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(pr.x - 1, pr.y - 1, 2, 2);
  });

  _burjState.effects.forEach(ef => {
    const alpha = Math.max(0, ef.life / ef.maxLife);
    if (ef.kind === 'BEAM') {
      ctx.strokeStyle = ef.color;
      ctx.lineWidth = 3;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(ef.x1, ef.y1);
      ctx.lineTo(ef.x2, ef.y2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (ef.kind === 'BURST') {
      ctx.strokeStyle = ef.color;
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r * (1.15 - alpha * 0.65), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  });

  // 7. Floating texts
  ctx.font = 'bold 9px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  _burjState.floatingTexts.forEach(ft => {
    ctx.fillStyle = '#0f172a';
    ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
  });

  // 8. Game Over Banner
  if (_burjState.gameOver) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.80)';
    ctx.fillRect(70, 120, BURJ_CANVAS_W - 140, 118);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.strokeRect(70, 120, BURJ_CANVAS_W - 140, 118);
    ctx.fillStyle = '#f87171';
    ctx.font = 'bold 14px "Press Start 2P", monospace';
    ctx.fillText('SPIRE BREACHED!', BURJ_CANVAS_W / 2, 158);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 9px "Press Start 2P", monospace';
    ctx.fillText(`REACHED WAVE ${_burjState.wave} • SCORE ${_burjState.score}`, BURJ_CANVAS_W / 2, 190);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('PRESS RESTART TO DEFEND AGAIN', BURJ_CANVAS_W / 2, 218);
  }

  ctx.restore();
}

/********************************************************************
 * MODAL DOM & UI SYNC
 ********************************************************************/
function updateBurjHudUI() {
  if (!_burjState) return;
  const goldEl = document.getElementById('burjTdGoldText');
  const livesEl = document.getElementById('burjTdLivesText');
  const waveEl = document.getElementById('burjTdWaveText');
  const bestEl = document.getElementById('burjTdBestText');
  const startBtn = document.getElementById('burjTdStartWaveBtn');
  const speedBtn = document.getElementById('burjTdSpeedBtn');
  const selBox = document.getElementById('burjTdTowerInspector');

  if (goldEl) goldEl.textContent = `${_burjState.gold}G`;
  if (livesEl) livesEl.textContent = `${_burjState.lives}/${_burjState.maxLives}`;
  if (waveEl) waveEl.textContent = `WAVE ${_burjState.wave}`;
  if (bestEl) bestEl.textContent = `BEST: W${Math.max(getBurjBestWave(), _burjState.waveActive ? _burjState.wave - 1 : _burjState.wave)}`;
  if (speedBtn) speedBtn.textContent = `SPEED: ${_burjState.speedMult}x`;

  if (startBtn) {
    startBtn.disabled = _burjState.waveActive || _burjState.gameOver;
    startBtn.textContent = _burjState.gameOver
      ? 'GAME OVER'
      : (_burjState.waveActive ? `WAVE ${_burjState.wave} IN PROGRESS` : `SEND WAVE ${_burjState.wave + 1}`);
  }

  if (selBox) {
    const tower = _burjState.selectedPadId !== null
      ? _burjState.towers.find(t => t.padId === _burjState.selectedPadId)
      : null;
    if (!tower) {
      const sp = getBurjSelectedSpecies();
      const cfg = getBurjTowerConfigForSpecies(sp);
      selBox.innerHTML = `
        <div class="text-[8px] font-bold text-amber-200">BUILD READY: ${sp ? sp.name.toUpperCase() : 'PIKACHU'} (${cfg.cost}G)</div>
        <div class="text-[7px] text-sky-200 mt-0.5">${cfg.label} • DMG ${cfg.dmg} • RNG ${cfg.range} • Click any golden + pad!</div>
      `;
    } else {
      const upgCost = Math.round(tower.totalInvested * 0.75 + 25);
      const refund = Math.round(tower.totalInvested * 0.7);
      selBox.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[8px] font-bold text-amber-300">${tower.name.toUpperCase()} (LV ${tower.level}/3 • ${tower.type})</div>
            <div class="text-[7px] text-slate-200 mt-0.5">DMG ${tower.damage} • RNG ${tower.range} • RATE ${tower.fireRate}/s</div>
          </div>
          <div class="flex items-center gap-1.5">
            ${tower.level < 3
              ? `<button id="burjTdUpgradeBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[7px] px-2.5 py-1 font-bold">UPGRADE (${upgCost}G)</button>`
              : `<span class="text-[7px] bg-amber-400 text-slate-950 px-2 py-1 rounded font-bold">MAX LV</span>`
            }
            <button id="burjTdSellBtn" type="button" class="pixel-btn bg-rose-700 hover:bg-rose-600 text-white text-[7px] px-2.5 py-1 font-bold">SELL (+${refund}G)</button>
          </div>
        </div>
      `;
      document.getElementById('burjTdUpgradeBtn')?.addEventListener('click', upgradeSelectedBurjTower);
      document.getElementById('burjTdSellBtn')?.addEventListener('click', sellSelectedBurjTower);
    }
  }
}

function renderBurjRosterPicker() {
  const grid = document.getElementById('burjTdRosterGrid');
  if (!grid || !_burjState) return;
  const search = (document.getElementById('burjTdSearchInput')?.value || '').trim().toLowerCase();
  const roster = getBurjCaughtRoster().filter(sp => {
    if (!search) return true;
    return sp.name.toLowerCase().includes(search) || sp.type.toLowerCase().includes(search);
  });

  grid.innerHTML = '';
  const frag = document.createDocumentFragment();
  roster.slice(0, 60).forEach(sp => {
    const cfg = getBurjTowerConfigForSpecies(sp);
    const active = _burjState.selectedSpeciesId === sp.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `pixel-btn p-1.5 flex flex-col items-center gap-0.5 text-white ${
      active ? 'bg-indigo-700 ring-2 ring-amber-300' : 'bg-slate-800 hover:bg-slate-700'
    }`;
    const svgHtml = (typeof renderMonsterSVG === 'function') ? renderMonsterSVG(sp, false) : '';
    btn.innerHTML = `
      <div class="w-9 h-9 flex items-center justify-center">${svgHtml}</div>
      <span class="text-[6px] font-bold truncate w-full text-center text-sky-100">${sp.name}</span>
      <span class="text-[6px] font-bold text-amber-300">${cfg.cost}G • ${cfg.role}</span>
    `;
    btn.addEventListener('click', () => {
      if (typeof sfx !== 'undefined') sfx.blip();
      _burjState.selectedSpeciesId = sp.id;
      _burjState.selectedPadId = null;
      renderBurjRosterPicker();
      updateBurjHudUI();
    });
    frag.appendChild(btn);
  });
  grid.appendChild(frag);
}

function ensureBurjModalInDOM() {
  let modal = document.getElementById('burjTowerDefenseModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'burjTowerDefenseModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-4xl retro-box p-3 sm:p-4 max-h-[92vh] flex flex-col gap-2.5 overflow-y-auto border-4 border-amber-400">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-300 pb-2">
        <div>
          <h2 class="text-xs sm:text-sm font-bold text-indigo-950">BURJ KHALIFA — POKÉMON TOWER DEFENSE</h2>
          <p class="text-[8px] text-slate-600 mt-0.5">Deploy Caught Pokémon on Golden Pads • Each Type Has a Unique Elemental Power!</p>
        </div>
        <button id="closeBurjTdModalBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1">X</button>
      </div>

      <!-- TOP HUD -->
      <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-900 text-white p-2 rounded border-2 border-slate-950 text-[8px] sm:text-[9px] font-bold">
        <div class="flex items-center gap-3 flex-wrap">
          <span class="text-amber-300">GOLD: <strong id="burjTdGoldText">135G</strong></span>
          <span class="text-rose-400">SPIRE HP: <strong id="burjTdLivesText">20/20</strong></span>
          <span class="text-sky-300" id="burjTdWaveText">WAVE 0</span>
          <span class="text-emerald-300" id="burjTdBestText">BEST: W0</span>
        </div>
        <div class="flex items-center gap-1.5">
          <button id="burjTdStartWaveBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-[8px] px-3 py-1.5 font-bold">SEND WAVE 1</button>
          <button id="burjTdSpeedBtn" type="button" class="pixel-btn bg-sky-600 hover:bg-sky-500 text-white text-[8px] px-2.5 py-1.5 font-bold">SPEED: 1x</button>
          <button id="burjTdRestartBtn" type="button" class="pixel-btn bg-rose-700 hover:bg-rose-600 text-white text-[8px] px-2.5 py-1.5 font-bold">RESTART</button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-start">
        <!-- ARENA CANVAS -->
        <div class="lg:col-span-8 flex flex-col gap-2">
          <div class="w-full rounded border-4 border-slate-950 overflow-hidden bg-slate-950">
            <canvas id="burjTdCanvas" width="560" height="360" class="w-full h-auto block cursor-pointer" style="image-rendering: pixelated;"></canvas>
          </div>
          <div id="burjTdTowerInspector" class="bg-slate-900 text-white border-2 border-amber-400/70 rounded p-2.5 min-h-[44px]"></div>
        </div>

        <!-- CAUGHT POKÉMON TOWER PICKER -->
        <div class="lg:col-span-4 bg-slate-100 border-2 border-slate-300 rounded p-2.5 flex flex-col gap-2">
          <div class="text-[8px] font-bold text-slate-900">CAUGHT POKÉMON TOWERS</div>
          <input id="burjTdSearchInput" type="text" autocomplete="off" placeholder="Filter caught Pokémon..." class="w-full border-2 border-slate-700 rounded px-2 py-1 text-[8px] bg-white text-slate-900 font-bold" />
          <div id="burjTdRosterGrid" class="grid grid-cols-3 gap-1.5 max-h-[260px] overflow-y-auto pr-0.5 content-start"></div>
          <div class="text-[7px] text-slate-700 leading-snug border-t border-slate-300 pt-1.5">
            <strong>FIRE/DRAGON:</strong> Splash AoE • <strong>ICE/WATER:</strong> Slow<br>
            <strong>ELEC/STEEL:</strong> 3x Chain • <strong>GRASS/PSN/BUG:</strong> Poison<br>
            <strong>PSY/GHO/FAI/DRK:</strong> Sniper • <strong>OTHER:</strong> Rapid
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeBurjTdModalBtn')?.addEventListener('click', () => window.closeBurjTowerDefenseModal());
  document.getElementById('burjTdStartWaveBtn')?.addEventListener('click', startNextBurjWave);
  document.getElementById('burjTdSpeedBtn')?.addEventListener('click', () => {
    if (!_burjState) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    _burjState.speedMult = _burjState.speedMult === 1 ? 2 : 1;
    updateBurjHudUI();
  });
  document.getElementById('burjTdRestartBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _burjState = createFreshBurjState();
    renderBurjRosterPicker();
    updateBurjHudUI();
  });
  document.getElementById('burjTdSearchInput')?.addEventListener('input', renderBurjRosterPicker);

  const canvas = document.getElementById('burjTdCanvas');
  canvas?.addEventListener('click', (evt) => {
    if (!_burjState) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((evt.clientX - rect.left) / rect.width) * BURJ_CANVAS_W;
    const y = ((evt.clientY - rect.top) / rect.height) * BURJ_CANVAS_H;
    let clickedPad = null;
    for (let i = 0; i < BURJ_TD_PADS.length; i++) {
      const p = BURJ_TD_PADS[i];
      if (Math.hypot(x - p.x, y - p.y) <= 22) {
        clickedPad = p;
        break;
      }
    }
    if (clickedPad) {
      placeOrSelectBurjPad(clickedPad.id);
    } else {
      _burjState.selectedPadId = null;
      updateBurjHudUI();
    }
  });

  return modal;
}

function startBurjRenderLoop() {
  if (_burjRafId !== null) return;
  _burjLastTs = performance.now();
  const loop = (ts) => {
    if (!_burjModalOpen) {
      _burjRafId = null;
      return;
    }
    const dt = (ts - _burjLastTs) / 1000;
    _burjLastTs = ts;
    stepBurjSimulation(dt);
    const cvs = document.getElementById('burjTdCanvas');
    if (cvs) drawBurjArenaCanvas(cvs.getContext('2d'), ts);
    _burjRafId = requestAnimationFrame(loop);
  };
  _burjRafId = requestAnimationFrame(loop);
}

window.openBurjTowerDefenseModal = function() {
  const modal = ensureBurjModalInDOM();
  if (!_burjState || _burjState.gameOver) {
    _burjState = createFreshBurjState();
  }
  _burjModalOpen = true;
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }

  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
  try {
    if (!_burjAudio) {
      _burjAudio = new Audio('audios/burj.mp3');
      _burjAudio.loop = true;
      _burjAudio.volume = 0.45;
    }
    if (typeof sfx === 'undefined' || !sfx.bgmMuted) {
      _burjAudio.currentTime = 0;
      _burjAudio.play().catch(() => {
        if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
          sfx.startBGM('BATTLE_WEST_ASIA');
        }
      });
    }
  } catch (e) {}

  renderBurjRosterPicker();
  updateBurjHudUI();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  startBurjRenderLoop();
};

window.closeBurjTowerDefenseModal = function() {
  if (!_burjModalOpen) return;
  _burjModalOpen = false;
  if (_burjRafId !== null) {
    cancelAnimationFrame(_burjRafId);
    _burjRafId = null;
  }
  if (_burjAudio) {
    try { _burjAudio.pause(); } catch (e) {}
  }
  const modal = document.getElementById('burjTowerDefenseModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
  if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
    sfx.startBGM(state ? state.currentMapId : 'OVERWORLD');
  }
};

function installBurjKhalifaHooks() {
  if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._burjWrapped) {
    const origInteract = window.interactWithFacingNPC;
    window.interactWithFacingNPC = function(...args) {
      if (isPlayerAtBurjKhalifaEntrance()) {
        if (typeof sfx !== 'undefined') sfx.blip();
        window.openBurjTowerDefenseModal();
        return;
      }
      return origInteract.apply(this, args);
    };
    window.interactWithFacingNPC._burjWrapped = true;
  }
}

window.addEventListener('load', () => {
  setTimeout(installBurjKhalifaHooks, 90);
});