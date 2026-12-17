/********************************************************************
 * burj-khalifa.js
 * UAE 4x4 Burj Khalifa Monument & Interactive Ground-vs-Dark
 * Pokémon Tower Defense
 * - 4x4 Overworld Burj Khalifa Spire + Glowing Entrance Mat in UAE
 * - Caught 1st-Stage Ground-Type Towers sorted lowest level -> Legendaries
 * - Wide Tiered Pricing (40G-240G regular, 480G-680G Legendaries)
 * - 8 Abilities incl. TELEPORT (warp back) & ELIMINATE (Fissure KO)
 * - Evolution-Locked Upgrades (only if evolvable & evolved form caught)
 * - Slow, High-HP Dark-Type Waves on a 2,000px Serpentine Winding Map
 * - BGM: audio/tower-defense.mp3 • 10s Auto-Wave Countdown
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
const BURJ_WAVE_COUNTDOWN_SEC = 10;

const BURJ_BGM_SOURCES = [
  'audio/tower-defense.mp3',
  'audios/tower-defense.mp3',
  'tower-defense.mp3'
];

// Long 2,002px multi-switchback serpentine winding road across the canyon to Burj Khalifa
const BURJ_TD_PATH = [
  { x: -16, y: 46  },
  { x: 52,  y: 46  },
  { x: 52,  y: 314 },
  { x: 144, y: 314 },
  { x: 144, y: 46  },
  { x: 236, y: 46  },
  { x: 236, y: 314 },
  { x: 328, y: 314 },
  { x: 328, y: 46  },
  { x: 420, y: 46  },
  { x: 420, y: 314 },
  { x: 516, y: 314 },
  { x: 516, y: 184 }
];

// Precompute cumulative distances along BURJ_TD_PATH for exact TELEPORT path-rewinding
const BURJ_TD_PATH_CUM = (() => {
  const cum = [0];
  for (let i = 1; i < BURJ_TD_PATH.length; i++) {
    const dx = BURJ_TD_PATH[i].x - BURJ_TD_PATH[i - 1].x;
    const dy = BURJ_TD_PATH[i].y - BURJ_TD_PATH[i - 1].y;
    cum.push(cum[i - 1] + Math.hypot(dx, dy));
  }
  return cum;
})();

function getBurjPointAtDistance(targetDist) {
  const maxDist = BURJ_TD_PATH_CUM[BURJ_TD_PATH_CUM.length - 1];
  const d = Math.max(0, Math.min(maxDist, targetDist));
  for (let i = 1; i < BURJ_TD_PATH_CUM.length; i++) {
    if (d <= BURJ_TD_PATH_CUM[i] || i === BURJ_TD_PATH_CUM.length - 1) {
      const segStart = BURJ_TD_PATH_CUM[i - 1];
      const segLen = Math.max(0.001, BURJ_TD_PATH_CUM[i] - segStart);
      const t = Math.max(0, Math.min(1, (d - segStart) / segLen));
      const p0 = BURJ_TD_PATH[i - 1];
      const p1 = BURJ_TD_PATH[i];
      return {
        x: p0.x + (p1.x - p0.x) * t,
        y: p0.y + (p1.y - p0.y) * t,
        pathIdx: i,
        progress: d
      };
    }
  }
  return { x: BURJ_TD_PATH[0].x, y: BURJ_TD_PATH[0].y, pathIdx: 1, progress: 0 };
}

// 14 strategic build pads nestled cleanly between every winding switchback (covering dual lanes!)
const BURJ_TD_PADS = [
  { id: 0,  x: 98,  y: 106 },
  { id: 1,  x: 98,  y: 180 },
  { id: 2,  x: 98,  y: 254 },
  { id: 3,  x: 190, y: 106 },
  { id: 4,  x: 190, y: 180 },
  { id: 5,  x: 190, y: 254 },
  { id: 6,  x: 282, y: 106 },
  { id: 7,  x: 282, y: 180 },
  { id: 8,  x: 282, y: 254 },
  { id: 9,  x: 374, y: 106 },
  { id: 10, x: 374, y: 180 },
  { id: 11, x: 374, y: 254 },
  { id: 12, x: 468, y: 128 },
  { id: 13, x: 468, y: 248 }
];

// 8 Ground-Type Tactical Specialties — includes TELEPORT & ELIMINATE (Fissure KO)
const BURJ_GROUND_ROLES = [
  { role: 'POISON',    costAdj: 0,  dmgMul: 0.92, range: 104, rate: 1.12, color: '#a855f7', label: 'Venom Sand (Poison)' },
  { role: 'SLOW',      costAdj: 0,  dmgMul: 0.95, range: 106, rate: 1.08, color: '#38bdf8', label: 'Quicksand (Slow)' },
  { role: 'BURN',      costAdj: 10, dmgMul: 1.15, range: 100, rate: 0.92, color: '#f97316', label: 'Magma Quake (AoE Burn)' },
  { role: 'STUN',      costAdj: 10, dmgMul: 1.00, range: 110, rate: 1.02, color: '#facc15', label: 'Tremor Shock (3x Stun)' },
  { role: 'TELEPORT',  costAdj: 15, dmgMul: 0.88, range: 112, rate: 0.88, color: '#d946ef', label: 'Mirage Warp (Teleport Back)' },
  { role: 'ELIMINATE', costAdj: 20, dmgMul: 1.10, range: 108, rate: 0.72, color: '#dc2626', label: 'Fissure (Instant Eliminate)' },
  { role: 'SNIPER',    costAdj: 15, dmgMul: 1.75, range: 156, rate: 0.65, color: '#f43f5e', label: 'Sand Lance (Sniper)' },
  { role: 'RAPID',     costAdj: -5, dmgMul: 0.82, range: 98,  rate: 1.55, color: '#d97706', label: 'Sand Volley (Rapid)' }
];

// Themed role assignments for iconic first-stage & legendary Ground-type Pokémon
const BURJ_GROUND_ROLE_OVERRIDES = {
  // POISON (0)
  wooper: 0, nidoran_f: 0, nidoran_m: 0, gligar: 0, skorupi: 0, toedscool: 0,
  // SLOW (1)
  barboach: 1, mudkip: 1, swinub: 1, shellos: 1, hippopotas: 1,
  // BURN (2)
  numel: 2, larvitar: 2, iron_treads: 2,
  // STUN (3)
  stunfisk: 3, phanpy: 3, mudbray: 3, landorus: 3,
  // TELEPORT (4)
  baltoy: 4, golett: 4, sandygast: 4, yamask: 4, sandy_shocks: 4, zygarde: 4,
  // ELIMINATE (5 - Fissure KO!)
  diglett: 5, trapinch: 5, cubone: 5, groudon: 5, ting_lu: 5, great_tusk: 5,
  // SNIPER (6)
  gible: 6, drilbur: 6, rhyhorn: 6,
  // RAPID (7)
  sandshrew: 7, sandile: 7, silicobra: 7, geodude: 7, onix: 7
};

// All Dark-type enemies — slower speeds (18-31 px/s) & high HP for tactical serpentine defense!
const BURJ_WAVE_ENEMY_POOLS = [
  { monId: 'poochyena',  name: 'POOCHYENA',  hp: 120,  spd: 23, reward: 14 },
  { monId: 'purrloin',   name: 'PURRLOIN',   hp: 165,  spd: 25, reward: 16 },
  { monId: 'murkrow',    name: 'MURKROW',    hp: 210,  spd: 27, reward: 18 },
  { monId: 'sneasel',    name: 'SNEASEL',    hp: 265,  spd: 30, reward: 21 },
  { monId: 'darkrai',    name: 'DARKRAI',    hp: 1150, spd: 18, reward: 95,  isBoss: true },
  { monId: 'zorua',      name: 'ZORUA',      hp: 340,  spd: 26, reward: 24 },
  { monId: 'houndour',   name: 'HOUNDOUR',   hp: 410,  spd: 28, reward: 27 },
  { monId: 'absol',      name: 'ABSOL',      hp: 510,  spd: 27, reward: 32 },
  { monId: 'zoroark',    name: 'ZOROARK',    hp: 620,  spd: 31, reward: 38 },
  { monId: 'yveltal',    name: 'YVELTAL',    hp: 2650, spd: 19, reward: 180, isBoss: true }
];

let _burjResolvedDarkPools = null;

function getBurjDarkWavePools() {
  if (_burjResolvedDarkPools) return _burjResolvedDarkPools;
  if (typeof MONSTER_SPECIES === 'undefined' || !Array.isArray(MONSTER_SPECIES)) {
    return BURJ_WAVE_ENEMY_POOLS;
  }
  const allDark = MONSTER_SPECIES.filter(m => m && String(m.type || '').toUpperCase() === 'DARK');
  if (allDark.length === 0) return BURJ_WAVE_ENEMY_POOLS;

  const darkById = new Map(allDark.map(m => [String(m.id || '').toLowerCase(), m]));
  const regularDark = allDark.filter(m => !(typeof isLegendarySpeciesId === 'function' && isLegendarySpeciesId(m.id)));
  const bossDark = allDark.filter(m => (typeof isLegendarySpeciesId === 'function' && isLegendarySpeciesId(m.id)));
  const regPool = regularDark.length > 0 ? regularDark : allDark;
  const bPool = bossDark.length > 0 ? bossDark : allDark;

  _burjResolvedDarkPools = BURJ_WAVE_ENEMY_POOLS.map((slot, idx) => {
    const exact = darkById.get(slot.monId);
    if (exact) {
      return { ...slot, monId: String(exact.id).toLowerCase(), name: String(exact.name || slot.name).toUpperCase() };
    }
    const fallback = slot.isBoss ? bPool[idx % bPool.length] : regPool[idx % regPool.length];
    return { ...slot, monId: String(fallback.id).toLowerCase(), name: String(fallback.name || slot.name).toUpperCase() };
  });
  return _burjResolvedDarkPools;
}

let _burjModalOpen = false;
let _burjWasOnMat = false;
let _burjRafId = null;
let _burjLastTs = 0;
let _burjAudio = null;
let _burjLastCountdownInt = -1;

const _burjSpriteCache = new Map();
let _burjTintScratchCanvas = null;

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
  const cleanId = String(monId || 'diglett').toLowerCase();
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

function drawTintedBurjSprite(ctx, spr, dx, dy, sz, tintRgba) {
  if (!spr) return;
  if (!tintRgba) {
    ctx.drawImage(spr, dx, dy, sz, sz);
    return;
  }
  if (!_burjTintScratchCanvas) {
    _burjTintScratchCanvas = document.createElement('canvas');
    _burjTintScratchCanvas.width = 16;
    _burjTintScratchCanvas.height = 16;
  }
  const sctx = _burjTintScratchCanvas.getContext('2d');
  sctx.clearRect(0, 0, 16, 16);
  sctx.globalCompositeOperation = 'source-over';
  sctx.drawImage(spr, 0, 0, 16, 16);
  sctx.globalCompositeOperation = 'source-atop';
  sctx.fillStyle = tintRgba;
  sctx.fillRect(0, 0, 16, 16);
  sctx.globalCompositeOperation = 'source-over';

  ctx.drawImage(_burjTintScratchCanvas, dx, dy, sz, sz);
}

/********************************************************************
 * EVOLUTION, TIERED PRICING & FIRST-STAGE GROUND-TYPE HELPERS
 ********************************************************************/
function getCaughtDexIdSet() {
  const set = new Set();
  if (typeof state !== 'undefined' && Array.isArray(state.dex)) {
    state.dex.forEach(m => {
      if (m && m.id) set.add(String(m.id).toLowerCase());
    });
  }
  return set;
}

function isBurjLegendary(speciesId) {
  if (!speciesId) return false;
  const clean = String(speciesId).toLowerCase();
  if (typeof isLegendarySpeciesId === 'function' && isLegendarySpeciesId(clean)) return true;
  if (typeof LEGENDARY_MONSTER_IDS !== 'undefined' && LEGENDARY_MONSTER_IDS && LEGENDARY_MONSTER_IDS.has(clean)) return true;
  if (typeof PARADOX_MONSTER_IDS !== 'undefined' && PARADOX_MONSTER_IDS && PARADOX_MONSTER_IDS.has(clean)) return true;
  if (typeof ULTRA_BEAST_IDS !== 'undefined' && ULTRA_BEAST_IDS && ULTRA_BEAST_IDS.has(clean)) return true;
  return false;
}

function isBurjEvolvedSpecies(speciesId) {
  if (!speciesId) return false;
  const clean = String(speciesId).toLowerCase();
  if (typeof isEvolvedSpeciesId === 'function') {
    return isEvolvedSpeciesId(clean);
  }
  if (typeof EVOLUTION_CHAINS === 'undefined' || !EVOLUTION_CHAINS) return false;
  return Object.entries(EVOLUTION_CHAINS).some(([fromId, chain]) => {
    if (typeof BABY_PRE_EVOLUTION_IDS !== 'undefined' && BABY_PRE_EVOLUTION_IDS.has(fromId.toLowerCase())) {
      return false;
    }
    const list = Array.isArray(chain) ? chain : [chain];
    return list.some(c => {
      if (Array.isArray(c.to)) return c.to.some(t => String(t).toLowerCase() === clean);
      return c.to && String(c.to).toLowerCase() === clean;
    });
  });
}

function getBurjEvolutionsForSpecies(speciesId) {
  if (!speciesId || typeof EVOLUTION_CHAINS === 'undefined' || !EVOLUTION_CHAINS) return [];
  const clean = String(speciesId).toLowerCase();
  const entry = EVOLUTION_CHAINS[clean];
  if (!entry) return [];

  const list = Array.isArray(entry) ? entry : [entry];
  const targetIds = [];
  list.forEach(c => {
    if (!c || !c.to) return;
    if (Array.isArray(c.to)) {
      c.to.forEach(t => {
        const tid = String(t).toLowerCase();
        if (tid && !targetIds.includes(tid)) targetIds.push(tid);
      });
    } else {
      const tid = String(c.to).toLowerCase();
      if (tid && !targetIds.includes(tid)) targetIds.push(tid);
    }
  });

  const allSpecies = (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) ? MONSTER_SPECIES : [];
  return targetIds.map(tid => {
    const sp = allSpecies.find(m => String(m.id || '').toLowerCase() === tid);
    return {
      id: tid,
      name: sp ? sp.name : tid.toUpperCase(),
      type: sp ? String(sp.type || 'GROUND').toUpperCase() : 'GROUND',
      level: sp ? (sp.level || 20) : 20,
      baseHp: sp ? (sp.baseHp || 120) : 120,
      pokedexNo: sp ? (sp.pokedexNo || 0) : 0
    };
  });
}

function getBurjRoleDefForSpecies(sp) {
  const id = String((sp && sp.id) || 'diglett').toLowerCase();
  if (BURJ_GROUND_ROLE_OVERRIDES[id] !== undefined) {
    return BURJ_GROUND_ROLES[BURJ_GROUND_ROLE_OVERRIDES[id]];
  }
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) % 997;
  return BURJ_GROUND_ROLES[hash % BURJ_GROUND_ROLES.length];
}

// Wide dynamic pricing & stat scaling:
// - Low-level first-stage Ground-types: ~40G-80G (affordable immediately at Wave 1)
// - Mid/high-level regular Ground-types: ~90G-240G
// - Legendary/Paradox Ground-types: 480G-680G (only purchasable later after saving!)
function getBurjTowerConfigForSpecies(sp) {
  const roleDef = getBurjRoleDefForSpecies(sp);
  const id = String((sp && sp.id) || 'diglett').toLowerCase();
  const level = Number(sp && sp.level) || 10;
  const baseHp = Number(sp && (sp.baseHp || sp.maxHp)) || 100;
  const isLeg = Boolean((sp && sp.isLegendary) || isBurjLegendary(id));

  let cost;
  let baseDmg;
  let range = roleDef.range;
  let rate = roleDef.rate;

  if (isLeg) {
    const legRatio = Math.max(0, Math.min(1, ((level - 35) / 35) * 0.55 + ((baseHp - 180) / 140) * 0.45));
    cost = Math.round((480 + legRatio * 180 + roleDef.costAdj) / 10) * 10;
    cost = Math.max(480, Math.min(680, cost));
    baseDmg = Math.round((78 + legRatio * 42) * roleDef.dmgMul);
    range = Math.round(roleDef.range + 26);
    rate = +(roleDef.rate * 1.18).toFixed(2);
  } else {
    const lvlRatio = Math.max(0, Math.min(1, (level - 5) / 38));
    const hpRatio = Math.max(0, Math.min(1, (baseHp - 65) / 150));
    const powerRatio = lvlRatio * 0.72 + hpRatio * 0.28;
    cost = Math.round((40 + powerRatio * 185 + roleDef.costAdj) / 5) * 5;
    cost = Math.max(40, Math.min(245, cost));
    baseDmg = Math.round((18 + powerRatio * 34) * roleDef.dmgMul);
    range = Math.round(roleDef.range + powerRatio * 14);
  }

  return {
    role: roleDef.role,
    label: roleDef.label,
    color: roleDef.color,
    cost,
    dmg: baseDmg,
    range,
    rate,
    isLegendary: isLeg
  };
}

// STRICTLY first-stage GROUND-type Pokémon caught in state.dex,
// sorted from LOWEST level first -> highest regular -> LEGENDARIES at the very end!
function getBurjCaughtFirstStageGroundRoster() {
  const list = [];
  const seen = new Set();
  const speciesLookup = new Map();
  if (typeof MONSTER_SPECIES !== 'undefined' && Array.isArray(MONSTER_SPECIES)) {
    MONSTER_SPECIES.forEach(s => {
      if (s && s.id) speciesLookup.set(String(s.id).toLowerCase(), s);
    });
  }

  if (typeof state !== 'undefined' && Array.isArray(state.dex)) {
    state.dex.forEach(mon => {
      const id = String(mon.id || '').toLowerCase();
      if (!id || seen.has(id)) return;
      const liveSp = speciesLookup.get(id) || mon;
      const monType = String(liveSp.type || mon.type || '').toUpperCase();
      if (monType !== 'GROUND') return;
      if (isBurjEvolvedSpecies(id)) return;
      seen.add(id);

      const level = Number(mon.level || liveSp.level) || 10;
      const baseHp = Number(liveSp.baseHp || mon.maxHp || mon.baseHp) || 100;
      const isLeg = isBurjLegendary(id);

      list.push({
        id,
        name: liveSp.name || mon.name || id.toUpperCase(),
        type: 'GROUND',
        level,
        baseHp,
        pokedexNo: liveSp.pokedexNo || mon.pokedexNo || 0,
        isLegendary: isLeg
      });
    });
  }

  // Sort: regular lowest-level first, Legendaries strictly at the very end!
  list.sort((a, b) => {
    if (a.isLegendary !== b.isLegendary) return a.isLegendary ? 1 : -1;
    if (a.level !== b.level) return a.level - b.level;
    if (a.baseHp !== b.baseHp) return a.baseHp - b.baseHp;
    return (a.pokedexNo || 0) - (b.pokedexNo || 0);
  });

  return list;
}

function getBurjWaveMeta(waveNum) {
  const pools = getBurjDarkWavePools();
  const w = Math.max(1, waveNum);
  const baseIdx = Math.min(pools.length - 1, (w - 1) % pools.length);
  const template = pools[baseIdx];
  if (template.isBoss || w % 5 === 0) {
    const escortPool = pools[(w - 2 + pools.length) % pools.length];
    const bossTpl = (w % 10 === 0) ? pools[9] : pools[4];
    return {
      isBossWave: true,
      escort: escortPool,
      boss: bossTpl,
      mobLabel: `BOSS ${bossTpl.name} + ${escortPool.name}`
    };
  }
  return {
    isBossWave: false,
    template,
    mobLabel: template.name
  };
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
  if (onMat && !_burjWasOnMat && !state.busy && !_burjModalOpen) {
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
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(cx - t.hw, t.top, Math.max(2, Math.floor(t.hw * 0.55)), th);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(cx - Math.floor(t.hw * 0.45), t.top, Math.max(2, Math.floor(t.hw * 0.95)), th);
    ctx.fillStyle = '#0369a1';
    ctx.fillRect(cx + Math.floor(t.hw * 0.45), t.top, Math.max(2, Math.ceil(t.hw * 0.55)), th);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(cx - t.hw, t.top, t.hw * 2, 2);
    if (th >= 14 && idx < 5) {
      ctx.fillStyle = 'rgba(248, 250, 252, 0.55)';
      ctx.fillRect(cx - t.hw + 2, t.top + Math.floor(th / 2), t.hw * 2 - 4, 2);
    }
  });

  // Ground doorway arch
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(cx - 10, y + 100, 20, 14);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(cx - 12, y + 98, 24, 2);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(cx - 6, y + 103, 12, 8);

  // Needle spire + blinking aviation beacon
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
 * AUDIO MANAGEMENT (audio/tower-defense.mp3)
 ********************************************************************/
function stopBurjBgm() {
  if (_burjAudio) {
    try {
      _burjAudio.pause();
      _burjAudio.currentTime = 0;
    } catch (e) {}
  }
}

function playBurjBgm() {
  if (!_burjModalOpen) return;
  if (typeof sfx !== 'undefined' && sfx.bgmMuted) return;
  stopBurjBgm();

  const trySource = (idx) => {
    if (!_burjModalOpen) return;
    if (idx >= BURJ_BGM_SOURCES.length) {
      if (typeof sfx !== 'undefined' && !sfx.bgmMuted && typeof sfx.startBGM === 'function') {
        sfx.startBGM('BATTLE_WEST_ASIA');
      }
      return;
    }
    try {
      const audio = new Audio(BURJ_BGM_SOURCES[idx]);
      audio.loop = true;
      audio.volume = 0.5;
      _burjAudio = audio;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (_burjAudio === audio && _burjModalOpen) trySource(idx + 1);
        });
      }
    } catch (e) {
      trySource(idx + 1);
    }
  };
  trySource(0);
}

/********************************************************************
 * TOWER DEFENSE CORE ENGINE
 ********************************************************************/
function createFreshBurjState() {
  const roster = getBurjCaughtFirstStageGroundRoster();
  return {
    gold: 135,
    lives: 20,
    maxLives: 20,
    wave: 0,
    currentWaveMobLabel: '',
    nextWaveCountdown: BURJ_WAVE_COUNTDOWN_SEC,
    score: 0,
    speedMult: 1,
    waveActive: false,
    gameOver: false,
    spawnQueue: [],
    spawnTimer: 0,
    towers: [],
    enemies: [],
    projectiles: [],
    effects: [],
    floatingTexts: [],
    purchasedSpeciesIds: new Set(),
    selectedSpeciesId: roster[0] ? roster[0].id : null,
    selectedPadId: null,
    nextId: 1
  };
}

function getBurjSelectedSpecies() {
  const roster = getBurjCaughtFirstStageGroundRoster();
  if (!_burjState || roster.length === 0) return null;
  const purchased = _burjState.purchasedSpeciesIds || new Set();
  const chosen = roster.find(m => m.id === _burjState.selectedSpeciesId);
  if (chosen && !purchased.has(chosen.id)) return chosen;
  const nextAvail = roster.find(m => !purchased.has(m.id));
  if (nextAvail) {
    _burjState.selectedSpeciesId = nextAvail.id;
    return nextAvail;
  }
  return null;
}

function startNextBurjWave(triggeredEarly = false) {
  if (!_burjState || _burjState.waveActive || _burjState.gameOver) return;

  if (triggeredEarly && _burjState.wave > 0 && _burjState.nextWaveCountdown > 1) {
    const earlyBonus = Math.min(10, Math.ceil(_burjState.nextWaveCountdown));
    _burjState.gold += earlyBonus;
    _burjState.floatingTexts.push({
      x: BURJ_CANVAS_W / 2, y: 120, text: `EARLY +${earlyBonus}G`, color: '#fde047', life: 1.0
    });
  }

  _burjState.wave++;
  _burjState.waveActive = true;
  _burjState.nextWaveCountdown = BURJ_WAVE_COUNTDOWN_SEC;

  const w = _burjState.wave;
  const meta = getBurjWaveMeta(w);
  _burjState.currentWaveMobLabel = meta.mobLabel;

  const queue = [];
  const scale = 1 + Math.max(0, w - 1) * 0.28 + (w > 10 ? (w - 10) * 0.42 : 0);

  if (meta.isBossWave) {
    for (let i = 0; i < 6; i++) {
      queue.push({
        monId: meta.escort.monId,
        name: meta.escort.name,
        maxHp: Math.round(meta.escort.hp * scale * 0.9),
        speed: meta.escort.spd * (1 + Math.min(0.28, w * 0.015)),
        reward: meta.escort.reward,
        isBoss: false,
        delay: 1.05
      });
    }
    queue.push({
      monId: meta.boss.monId,
      name: meta.boss.name,
      maxHp: Math.round(meta.boss.hp * scale),
      speed: meta.boss.spd,
      reward: meta.boss.reward,
      isBoss: true,
      delay: 1.8
    });
  } else {
    const count = 8 + Math.min(14, w * 2);
    for (let i = 0; i < count; i++) {
      queue.push({
        monId: meta.template.monId,
        name: meta.template.name,
        maxHp: Math.round(meta.template.hp * scale),
        speed: meta.template.spd * (1 + Math.min(0.32, w * 0.018)),
        reward: meta.template.reward,
        isBoss: false,
        delay: Math.max(0.65, 1.15 - w * 0.03)
      });
    }
  }

  _burjState.spawnQueue = queue;
  _burjState.spawnTimer = 0.12;
  if (typeof sfx !== 'undefined') sfx.blip();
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

  const fullRoster = getBurjCaughtFirstStageGroundRoster();
  if (fullRoster.length === 0) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _burjState.floatingTexts.push({
      x: pad.x, y: pad.y - 12, text: 'NO GROUND MONS!', color: '#f87171', life: 1.0
    });
    return;
  }

  if (!_burjState.purchasedSpeciesIds) _burjState.purchasedSpeciesIds = new Set();
  const explicitChoice = fullRoster.find(m => m.id === _burjState.selectedSpeciesId);
  if (explicitChoice && _burjState.purchasedSpeciesIds.has(explicitChoice.id)) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _burjState.floatingTexts.push({
      x: pad.x, y: pad.y - 12, text: '1 PER SPECIES!', color: '#fbbf24', life: 0.95
    });
    return;
  }

  const sp = getBurjSelectedSpecies();
  if (!sp) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _burjState.floatingTexts.push({
      x: pad.x, y: pad.y - 12, text: 'ALL BOUGHT!', color: '#fbbf24', life: 1.0
    });
    return;
  }

  const cfg = getBurjTowerConfigForSpecies(sp);
  if (_burjState.gold < cfg.cost) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _burjState.floatingTexts.push({
      x: pad.x, y: pad.y - 12, text: `NEED ${cfg.cost}G!`, color: '#f87171', life: 0.9
    });
    return;
  }

  _burjState.gold -= cfg.cost;
  _burjState.purchasedSpeciesIds.add(sp.id);
  _burjState.towers.push({
    id: _burjState.nextId++,
    padId: pad.id,
    x: pad.x,
    y: pad.y,
    baseSpeciesId: sp.id,
    monId: sp.id,
    name: sp.name,
    type: sp.type,
    level: sp.level,
    isLegendary: cfg.isLegendary,
    role: cfg.role,
    color: cfg.color,
    stage: 1,
    totalInvested: cfg.cost,
    damage: cfg.dmg,
    range: cfg.range,
    fireRate: cfg.rate,
    cooldown: 0
  });
  _burjState.selectedPadId = pad.id;
  // Auto-advance selection to next unpurchased Ground-type tower
  const nextAvail = fullRoster.find(m => !_burjState.purchasedSpeciesIds.has(m.id));
  _burjState.selectedSpeciesId = nextAvail ? nextAvail.id : null;
  if (typeof sfx !== 'undefined') sfx.npcChime();
  _burjState.floatingTexts.push({
    x: pad.x, y: pad.y - 14, text: `${sp.name.toUpperCase()} READY!`, color: cfg.isLegendary ? '#facc15' : '#fde047', life: 0.85
  });
  renderBurjRosterPicker();
  updateBurjHudUI();
}

function evolveSelectedBurjTower(targetSpeciesId) {
  if (!_burjState || _burjState.selectedPadId === null) return;
  const tower = _burjState.towers.find(t => t.padId === _burjState.selectedPadId);
  if (!tower) return;

  const evos = getBurjEvolutionsForSpecies(tower.monId);
  const caughtIds = getCaughtDexIdSet();
  const target = evos.find(e => e.id === String(targetSpeciesId || '').toLowerCase() && caughtIds.has(e.id));
  if (!target) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    return;
  }

  const upgCost = Math.round((tower.totalInvested * 0.78 + 30) / 5) * 5;
  if (_burjState.gold < upgCost) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _burjState.floatingTexts.push({
      x: tower.x, y: tower.y - 14, text: `NEED ${upgCost}G!`, color: '#f87171', life: 0.9
    });
    return;
  }

  _burjState.gold -= upgCost;
  tower.totalInvested += upgCost;
  tower.stage++;
  tower.monId = target.id;
  tower.name = target.name;
  tower.type = target.type;
  tower.damage = Math.round(tower.damage * 1.65);
  tower.range = Math.round(tower.range + 16);
  tower.fireRate = +(tower.fireRate * 1.18).toFixed(2);

  if (typeof sfx !== 'undefined') {
    if (typeof sfx.transformEffect === 'function') sfx.transformEffect();
    else sfx.heal();
  }
  _burjState.effects.push({
    kind: 'BURST', x: tower.x, y: tower.y, color: '#fde047', life: 0.45, maxLife: 0.45, r: 34
  });
  _burjState.floatingTexts.push({
    x: tower.x, y: tower.y - 18, text: `EVO -> ${target.name.toUpperCase()}!`, color: '#4ade80', life: 1.2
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

function spawnBurjHpDeductionText(enemy, amount, color = '#ffffff', prefix = '') {
  if (!_burjState || !enemy) return;
  const shown = Math.max(1, Math.round(amount));
  const jitterX = (Math.random() - 0.5) * 16;
  const jitterY = (Math.random() - 0.5) * 6;
  _burjState.floatingTexts.push({
    x: enemy.x + jitterX,
    y: enemy.y - 14 + jitterY,
    text: `${prefix}-${shown}`,
    color: color || '#ffffff',
    life: 0.68,
    isDmg: true
  });
  if (_burjState.floatingTexts.length > 48) {
    _burjState.floatingTexts.shift();
  }
}

function damageBurjEnemy(enemy, amount, sourceColor, customKillText = null, showDmgFloat = true, dmgPrefix = '') {
  if (!enemy || enemy.dead) return;
  const actualDmg = Math.max(0, amount);
  enemy.hp -= actualDmg;
  if (showDmgFloat && actualDmg >= 0.5 && !customKillText) {
    spawnBurjHpDeductionText(enemy, actualDmg, sourceColor || '#ffffff', dmgPrefix);
  }
  if (enemy.hp <= 0) {
    enemy.dead = true;
    _burjState.gold += enemy.reward;
    _burjState.score += enemy.isBoss ? 250 : 25;
    _burjState.floatingTexts.push({
      x: enemy.x, y: enemy.y - 22, text: customKillText || `+${enemy.reward}G`, color: customKillText ? '#f87171' : '#fde047', life: 0.9
    });
    _burjState.effects.push({
      kind: 'BURST', x: enemy.x, y: enemy.y, color: sourceColor || '#facc15', life: 0.28, maxLife: 0.28, r: enemy.isBoss ? 26 : 16
    });
  }
}

function tryTriggerBurjTeleport(enemy, towerStage, isLegendary) {
  if (!enemy || enemy.dead || enemy.teleportImmuneTimer > 0) return false;
  const chance = Math.min(0.45, (isLegendary ? 0.36 : 0.22) + (towerStage - 1) * 0.07);
  if (Math.random() > chance) return false;

  const oldX = enemy.x;
  const oldY = enemy.y;
  const rewindDist = enemy.isBoss
    ? (85 + towerStage * 18)
    : (135 + towerStage * 35 + (isLegendary ? 45 : 0));
  const newDist = Math.max(18, enemy.progress - rewindDist);
  const pt = getBurjPointAtDistance(newDist);

  enemy.x = pt.x;
  enemy.y = pt.y;
  enemy.pathIdx = pt.pathIdx;
  enemy.progress = pt.progress;
  enemy.teleportFlashTimer = 1.6;
  enemy.teleportImmuneTimer = enemy.isBoss ? 5.0 : 2.8;

  _burjState.effects.push({ kind: 'WARP', x: oldX, y: oldY, color: '#d946ef', life: 0.38, maxLife: 0.38, r: 22 });
  _burjState.effects.push({ kind: 'WARP', x: pt.x, y: pt.y, color: '#38bdf8', life: 0.38, maxLife: 0.38, r: 22 });
  _burjState.effects.push({ kind: 'BEAM', x1: oldX, y1: oldY, x2: pt.x, y2: pt.y, color: '#e879f9', life: 0.22, maxLife: 0.22 });
  _burjState.floatingTexts.push({ x: pt.x, y: pt.y - 14, text: 'TELEPORT!', color: '#e879f9', life: 0.95 });
  if (typeof sfx !== 'undefined' && typeof sfx.transformEffect === 'function') sfx.blip();
  return true;
}

function tryTriggerBurjEliminate(enemy, towerStage, isLegendary) {
  if (!enemy || enemy.dead) return false;
  const chance = Math.min(0.32, (isLegendary ? 0.24 : 0.13) + (towerStage - 1) * 0.05);
  if (Math.random() > chance) return false;

  _burjState.effects.push({
    kind: 'FISSURE', x: enemy.x, y: enemy.y, color: '#dc2626', life: 0.45, maxLife: 0.45, r: enemy.isBoss ? 30 : 22
  });

  if (enemy.isBoss) {
    // Devastating Fissure Execute chunk on Bosses (22% Max HP!)
    const chunk = Math.max(80, Math.round(enemy.maxHp * 0.22));
    enemy.eliminateFlashTimer = 1.4;
    damageBurjEnemy(enemy, chunk, '#dc2626', `FISSURE KO +${enemy.reward}G`);
    if (!enemy.dead) {
      _burjState.floatingTexts.push({ x: enemy.x, y: enemy.y - 16, text: `FISSURE -${chunk}!`, color: '#f87171', life: 1.0 });
    }
  } else {
    // True 1-Hit KO Elimination on regular Dark-type mobs!
    damageBurjEnemy(enemy, enemy.hp + 9999, '#dc2626', `ELIMINATED! +${enemy.reward}G`);
  }
  return true;
}

function stepBurjSimulation(rawDt) {
  if (!_burjState || _burjState.gameOver) return;
  const realDt = Math.min(0.05, rawDt);
  const dt = realDt * _burjState.speedMult;

  // 0. 10-second auto-start countdown between waves
  if (!_burjState.waveActive && !_burjState.gameOver) {
    _burjState.nextWaveCountdown = Math.max(0, _burjState.nextWaveCountdown - realDt);
    const curSec = Math.ceil(_burjState.nextWaveCountdown);
    if (curSec !== _burjLastCountdownInt) {
      _burjLastCountdownInt = curSec;
      updateBurjHudUI();
    }
    if (_burjState.nextWaveCountdown <= 0) {
      startNextBurjWave(false);
    }
  }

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
        poisonTickAccum: 0,
        poisonTickTimer: 0,
        burnTimer: 0,
        burnDps: 0,
        burnTickAccum: 0,
        burnTickTimer: 0,
        stunTimer: 0,
        teleportFlashTimer: 0,
        teleportImmuneTimer: 0,
        eliminateFlashTimer: 0,
        dead: false
      });
      _burjState.spawnTimer = next.delay;
    }
  }

  // 2. Move enemies & tick special status effects
  _burjState.enemies.forEach(en => {
    if (en.dead) return;
    if (en.slowTimer > 0) en.slowTimer = Math.max(0, en.slowTimer - dt);
    if (en.stunTimer > 0) en.stunTimer = Math.max(0, en.stunTimer - dt);
    if (en.teleportFlashTimer > 0) en.teleportFlashTimer = Math.max(0, en.teleportFlashTimer - dt);
    if (en.teleportImmuneTimer > 0) en.teleportImmuneTimer = Math.max(0, en.teleportImmuneTimer - dt);
    if (en.eliminateFlashTimer > 0) en.eliminateFlashTimer = Math.max(0, en.eliminateFlashTimer - dt);

    if (en.poisonTimer > 0) {
      en.poisonTimer = Math.max(0, en.poisonTimer - dt);
      const pDmg = en.poisonDps * dt;
      en.poisonTickAccum = (en.poisonTickAccum || 0) + pDmg;
      en.poisonTickTimer = (en.poisonTickTimer || 0) + dt;
      damageBurjEnemy(en, pDmg, '#c084fc', null, false);
      if (en.poisonTickTimer >= 0.45 || en.poisonTimer <= 0 || en.dead) {
        if (en.poisonTickAccum >= 0.5) {
          spawnBurjHpDeductionText(en, en.poisonTickAccum, '#d8b4fe', 'PSN ');
        }
        en.poisonTickAccum = 0;
        en.poisonTickTimer = 0;
      }
      if (en.dead) return;
    }
    if (en.burnTimer > 0) {
      en.burnTimer = Math.max(0, en.burnTimer - dt);
      const bDmg = en.burnDps * dt;
      en.burnTickAccum = (en.burnTickAccum || 0) + bDmg;
      en.burnTickTimer = (en.burnTickTimer || 0) + dt;
      damageBurjEnemy(en, bDmg, '#fb923c', null, false);
      if (en.burnTickTimer >= 0.45 || en.burnTimer <= 0 || en.dead) {
        if (en.burnTickAccum >= 0.5) {
          spawnBurjHpDeductionText(en, en.burnTickAccum, '#fb923c', 'BRN ');
        }
        en.burnTickAccum = 0;
        en.burnTickTimer = 0;
      }
      if (en.dead) return;
    }

    if (en.stunTimer > 0 && !en.isBoss) return;

    let speedFactor = 1;
    if (en.stunTimer > 0 && en.isBoss) speedFactor = 0.25;
    else if (en.slowTimer > 0) speedFactor = 0.5;

    const effSpd = en.speed * speedFactor;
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
    if (tw.role === 'STUN') {
      const hits = [best];
      _burjState.enemies.forEach(other => {
        if (hits.length >= 3 || other.dead || other.id === best.id) return;
        if (Math.hypot(other.x - best.x, other.y - best.y) <= 84) hits.push(other);
      });
      let prevX = tw.x, prevY = tw.y;
      hits.forEach((h, idx) => {
        _burjState.effects.push({
          kind: 'BEAM', x1: prevX, y1: prevY, x2: h.x, y2: h.y, color: tw.color, life: 0.16, maxLife: 0.16
        });
        damageBurjEnemy(h, Math.round(tw.damage * (idx === 0 ? 1 : 0.72)), tw.color);
        if (!h.dead) h.stunTimer = Math.max(h.stunTimer, idx === 0 ? 0.65 : 0.40);
        prevX = h.x; prevY = h.y;
      });
    } else {
      _burjState.projectiles.push({
        x: tw.x,
        y: tw.y - 4,
        targetId: best.id,
        tx: best.x,
        ty: best.y,
        speed: tw.role === 'SNIPER' ? 430 : 290,
        damage: tw.damage,
        role: tw.role,
        stage: tw.stage,
        isLegendary: tw.isLegendary,
        color: tw.color,
        done: false
      });
    }
  });

  // 4. Advance projectiles & apply special abilities/statuses
  _burjState.projectiles.forEach(pr => {
    const target = _burjState.enemies.find(e => e.id === pr.targetId && !e.dead);
    if (target) { pr.tx = target.x; pr.ty = target.y; }
    const dx = pr.tx - pr.x;
    const dy = pr.ty - pr.y;
    const dist = Math.hypot(dx, dy);
    const step = pr.speed * dt;
    if (dist <= step + 4) {
      pr.done = true;
      if (pr.role === 'BURN') {
        _burjState.effects.push({
          kind: 'BURST', x: pr.tx, y: pr.ty, color: pr.color, life: 0.24, maxLife: 0.24, r: 46
        });
        _burjState.enemies.forEach(e => {
          if (!e.dead && Math.hypot(e.x - pr.tx, e.y - pr.ty) <= 48) {
            damageBurjEnemy(e, pr.damage, pr.color);
            if (!e.dead) {
              e.burnTimer = Math.max(e.burnTimer, 3.2);
              e.burnDps = Math.max(e.burnDps, pr.damage * 0.38);
            }
          }
        });
      } else if (target && !target.dead) {
        if (pr.role === 'ELIMINATE') {
          const eliminated = tryTriggerBurjEliminate(target, pr.stage || 1, pr.isLegendary);
          if (!eliminated && !target.dead) {
            damageBurjEnemy(target, pr.damage, pr.color);
          }
        } else {
          damageBurjEnemy(target, pr.damage, pr.color);
          if (!target.dead && pr.role === 'SLOW') {
            target.slowTimer = Math.max(target.slowTimer, 3.0);
          } else if (!target.dead && pr.role === 'POISON') {
            target.poisonTimer = Math.max(target.poisonTimer, 4.0);
            target.poisonDps = Math.max(target.poisonDps, pr.damage * 0.58);
          } else if (!target.dead && pr.role === 'TELEPORT') {
            tryTriggerBurjTeleport(target, pr.stage || 1, pr.isLegendary);
          }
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

  // 6. Wave completion check -> start 10-second countdown to next wave
  if (_burjState.waveActive && _burjState.spawnQueue.length === 0 && _burjState.enemies.length === 0) {
    _burjState.waveActive = false;
    _burjState.nextWaveCountdown = BURJ_WAVE_COUNTDOWN_SEC;
    _burjLastCountdownInt = BURJ_WAVE_COUNTDOWN_SEC;
    const clearBonus = 35 + _burjState.wave * 12;
    _burjState.gold += clearBonus;
    _burjState.score += 100 * _burjState.wave;
    saveBurjBestWave(_burjState.wave);
    if (typeof sfx !== 'undefined' && typeof sfx.captureFanfare === 'function') sfx.captureFanfare();
    _burjState.floatingTexts.push({
      x: BURJ_CANVAS_W / 2, y: 150, text: `WAVE ${_burjState.wave} CLEARED! +${clearBonus}G`, color: '#4ade80', life: 1.5
    });
    updateBurjHudUI();
  }
}

function getEnemyStatusVisualTint(en) {
  if (en.eliminateFlashTimer > 0) return { tint: 'rgba(220, 38, 38, 0.72)',  dot: '#f87171' }; // Fissure hit -> Crimson
  if (en.teleportFlashTimer > 0)  return { tint: 'rgba(217, 70, 239, 0.62)', dot: '#f0abfc' }; // Teleported  -> Magenta
  if (en.stunTimer > 0)           return { tint: 'rgba(250, 204, 21, 0.62)', dot: '#fde047' }; // Stunned     -> Yellow/Gold
  if (en.poisonTimer > 0)         return { tint: 'rgba(168, 85, 247, 0.62)', dot: '#c084fc' }; // Poisoned    -> Purple
  if (en.burnTimer > 0)           return { tint: 'rgba(249, 115, 22, 0.60)', dot: '#fb923c' }; // Burned      -> Orange-Red
  if (en.slowTimer > 0)           return { tint: 'rgba(56, 189, 248, 0.58)', dot: '#7dd3fc' }; // Slowed      -> Cyan/Blue
  return null;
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

  ctx.fillStyle = 'rgba(253, 224, 71, 0.05)';
  for (let r = 0; r < BURJ_CANVAS_H; r += 24) {
    for (let c = 0; c < BURJ_CANVAS_W; c += 24) {
      if (((r + c) / 24) % 2 === 0) ctx.fillRect(c, r, 24, 24);
    }
  }

  // 2. Winding serpentine canyon road
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 30;
  ctx.beginPath();
  BURJ_TD_PATH.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
  ctx.stroke();

  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 22;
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
  ctx.ellipse(bx, by + 10, 30, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  const spireTiers = [
    { dy: -10, h: 20, hw: 18 },
    { dy: -28, h: 18, hw: 13 },
    { dy: -46, h: 18, hw: 9  },
    { dy: -66, h: 20, hw: 5  },
    { dy: -90, h: 24, hw: 2  }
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

  // 4. 14 Golden Tower Build Pads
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

    ctx.fillStyle = tower ? (tower.isLegendary ? '#3b0764' : '#0f172a') : 'rgba(15, 23, 42, 0.72)';
    ctx.fillRect(pad.x - 15, pad.y - 15, 30, 30);
    ctx.strokeStyle = isSel ? '#fde047' : (tower ? tower.color : '#f59e0b');
    ctx.lineWidth = isSel ? 2.5 : (tower && tower.isLegendary ? 2 : 1.5);
    ctx.strokeRect(pad.x - 15, pad.y - 15, 30, 30);

    if (!tower) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
      ctx.fillRect(pad.x - 5, pad.y - 1, 10, 2);
      ctx.fillRect(pad.x - 1, pad.y - 5, 2, 10);
    } else {
      const spr = getBurjSpriteCanvas(tower.monId);
      if (spr) {
        ctx.drawImage(spr, pad.x - 13, pad.y - 13, 26, 26);
      }
      for (let st = 0; st < tower.stage; st++) {
        ctx.fillStyle = tower.isLegendary ? '#f472b6' : '#fde047';
        ctx.fillRect(pad.x - 11 + st * 7, pad.y + 10, 5, 4);
      }
    }
  });

  // 5. Enemies (with status-tinted pixel tone!)
  _burjState.enemies.forEach(en => {
    const sz = en.isBoss ? 34 : 24;
    const drawX = Math.round(en.x - sz / 2);
    const drawY = Math.round(en.y - sz / 2);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.38)';
    ctx.fillRect(drawX + 4, drawY + sz - 4, sz - 8, 4);

    const statusVis = getEnemyStatusVisualTint(en);
    const spr = getBurjSpriteCanvas(en.monId);
    if (spr) {
      drawTintedBurjSprite(ctx, spr, drawX, drawY, sz, statusVis ? statusVis.tint : null);
    } else {
      ctx.fillStyle = statusVis ? statusVis.dot : (en.isBoss ? '#ef4444' : '#f97316');
      ctx.fillRect(en.x - 8, en.y - 8, 16, 16);
    }

    if (statusVis) {
      const tickOff = Math.floor((nowMs / 180 + en.id) % 4);
      ctx.fillStyle = statusVis.dot;
      ctx.fillRect(drawX + 2 + tickOff * 4, drawY - 2 - (tickOff % 2) * 3, 3, 3);
      ctx.fillRect(drawX + sz - 6 - tickOff * 3, drawY + 2 + (tickOff % 2) * 3, 3, 3);
    }

    const bw = en.isBoss ? 36 : 22;
    const ratio = Math.max(0, en.hp / en.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(en.x - bw / 2, drawY - 6, bw, 4);
    ctx.fillStyle = ratio > 0.5 ? '#22c55e' : (ratio > 0.25 ? '#facc15' : '#ef4444');
    ctx.fillRect(en.x - bw / 2, drawY - 6, Math.round(bw * ratio), 4);
  });

  // 6. Projectiles & VFX (including WARP rings & FISSURE cracks!)
  _burjState.projectiles.forEach(pr => {
    ctx.fillStyle = pr.color;
    ctx.beginPath();
    ctx.arc(pr.x, pr.y, (pr.role === 'BURN' || pr.role === 'ELIMINATE') ? 4.5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(pr.x - 1, pr.y - 1, 2, 2);
  });

  _burjState.effects.forEach(ef => {
    const alpha = Math.max(0, ef.life / ef.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    if (ef.kind === 'BEAM') {
      ctx.strokeStyle = ef.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ef.x1, ef.y1);
      ctx.lineTo(ef.x2, ef.y2);
      ctx.stroke();
    } else if (ef.kind === 'BURST') {
      ctx.strokeStyle = ef.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r * (1.15 - alpha * 0.65), 0, Math.PI * 2);
      ctx.stroke();
    } else if (ef.kind === 'WARP') {
      ctx.strokeStyle = ef.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r * (1.2 - alpha * 0.5), 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r * 0.55 * alpha, 0, Math.PI * 2);
      ctx.stroke();
    } else if (ef.kind === 'FISSURE') {
      // Jagged crimson-and-black ground fissure X + shockwave!
      const rad = ef.r;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(ef.x - rad, ef.y - rad * 0.5);
      ctx.lineTo(ef.x - 4, ef.y + 3);
      ctx.lineTo(ef.x + rad, ef.y + rad * 0.5);
      ctx.moveTo(ef.x + rad * 0.7, ef.y - rad * 0.7);
      ctx.lineTo(ef.x - 2, ef.y - 2);
      ctx.lineTo(ef.x - rad * 0.7, ef.y + rad * 0.7);
      ctx.stroke();
      ctx.strokeStyle = ef.color;
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.restore();
  });

  // 7. Floating texts (HP deductions & status/gold popups)
  ctx.textAlign = 'center';
  _burjState.floatingTexts.forEach(ft => {
    ctx.font = ft.isDmg ? 'bold 8px "Press Start 2P", monospace' : 'bold 9px "Press Start 2P", monospace';
    ctx.fillStyle = '#020617';
    ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
    ctx.fillText(ft.text, ft.x - 1, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
  });

  // 8. Game Over Banner
  if (_burjState.gameOver) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
    ctx.fillRect(60, 118, BURJ_CANVAS_W - 120, 120);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.strokeRect(60, 118, BURJ_CANVAS_W - 120, 120);
    ctx.fillStyle = '#f87171';
    ctx.font = 'bold 14px "Press Start 2P", monospace';
    ctx.fillText('SPIRE BREACHED!', BURJ_CANVAS_W / 2, 156);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 9px "Press Start 2P", monospace';
    ctx.fillText(`WAVE ${_burjState.wave} (${_burjState.currentWaveMobLabel}) • SCORE ${_burjState.score}`, BURJ_CANVAS_W / 2, 188);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('PRESS RESET TO DEFEND AGAIN', BURJ_CANVAS_W / 2, 216);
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

  const nextMeta = getBurjWaveMeta(_burjState.wave + 1);
  const secsLeft = Math.max(0, Math.ceil(_burjState.nextWaveCountdown));

  if (goldEl) goldEl.textContent = `${_burjState.gold}G`;
  if (livesEl) livesEl.textContent = `${_burjState.lives}/${_burjState.maxLives}`;
  if (waveEl) {
    if (_burjState.waveActive || _burjState.gameOver) {
      waveEl.textContent = `W${_burjState.wave} (${_burjState.currentWaveMobLabel})`;
    } else {
      waveEl.textContent = `W${_burjState.wave + 1} (${nextMeta.mobLabel})`;
    }
    waveEl.title = waveEl.textContent;
  }
  if (bestEl) bestEl.textContent = `BEST:W${Math.max(getBurjBestWave(), _burjState.waveActive ? _burjState.wave - 1 : _burjState.wave)}`;
  if (speedBtn) speedBtn.textContent = `${_burjState.speedMult}x`;

  if (startBtn) {
    startBtn.disabled = _burjState.waveActive || _burjState.gameOver;
    if (_burjState.gameOver) {
      startBtn.textContent = 'OVER';
    } else if (_burjState.waveActive) {
      startBtn.textContent = `W${_burjState.wave} LIVE`;
    } else {
      startBtn.textContent = `SEND W${_burjState.wave + 1} (${secsLeft}s)`;
    }
  }

  if (selBox) {
    const tower = _burjState.selectedPadId !== null
      ? _burjState.towers.find(t => t.padId === _burjState.selectedPadId)
      : null;

    if (!tower) {
      const sp = getBurjSelectedSpecies();
      const totalCaughtGround = getBurjCaughtFirstStageGroundRoster().length;
      if (!sp) {
        if (totalCaughtGround > 0) {
          selBox.innerHTML = `
            <div class="text-[8px] font-bold text-amber-300">ALL ${totalCaughtGround} GROUND TOWERS PURCHASED!</div>
            <div class="text-[7px] text-slate-300 mt-0.5">Each species can only be purchased once per run — click placed towers to Evolve!</div>
          `;
        } else {
          selBox.innerHTML = `
            <div class="text-[8px] font-bold text-rose-300">NO FIRST-STAGE GROUND-TYPE POKÉMON CAUGHT!</div>
            <div class="text-[7px] text-slate-300 mt-0.5">Catch first-stage Ground-types (Diglett, Sandshrew, Trapinch, Sandile, Baltoy, Hippopotas) to deploy!</div>
          `;
        }
      } else {
        const cfg = getBurjTowerConfigForSpecies(sp);
        const legTag = cfg.isLegendary ? ' • LEGENDARY' : '';
        selBox.innerHTML = `
          <div class="text-[8px] font-bold text-amber-200 truncate">BUILD: ${sp.name.toUpperCase()} Lv${sp.level} (${cfg.cost}G${legTag})</div>
          <div class="text-[7px] text-sky-200 mt-0.5 truncate">${cfg.label} • DMG ${cfg.dmg} • RNG ${cfg.range} • Click any golden + pad!</div>
        `;
      }
    } else {
      const evos = getBurjEvolutionsForSpecies(tower.monId);
      const caughtIds = getCaughtDexIdSet();
      const caughtEvos = evos.filter(e => caughtIds.has(e.id));
      const upgCost = Math.round((tower.totalInvested * 0.78 + 30) / 5) * 5;
      const refund = Math.round(tower.totalInvested * 0.7);

      let upgradeControlsHtml = '';
      if (evos.length === 0) {
        upgradeControlsHtml = `<span class="text-[7px] bg-slate-700 text-amber-200 px-2 py-1 rounded font-bold whitespace-nowrap shrink-0">FINAL</span>`;
      } else if (caughtEvos.length === 0) {
        const neededNames = evos.map(e => e.name.toUpperCase()).join('/');
        upgradeControlsHtml = `<span class="text-[7px] bg-rose-900/80 text-rose-200 border border-rose-500 px-2 py-1 rounded font-bold whitespace-nowrap shrink-0" title="Catch ${neededNames} in Dex to evolve">NEED ${neededNames}</span>`;
      } else {
        upgradeControlsHtml = caughtEvos.map(evo => `
          <button
            type="button"
            data-burj-evolve-to="${evo.id}"
            class="pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[7px] px-2 py-1 font-bold whitespace-nowrap shrink-0"
          >EVO &rarr; ${evo.name.toUpperCase()} (${upgCost}G)</button>
        `).join('');
      }

      selBox.innerHTML = `
        <div class="flex flex-nowrap items-center justify-between gap-2 overflow-x-auto">
          <div class="min-w-0 flex-1">
            <div class="text-[8px] font-bold text-amber-300 truncate">${tower.name.toUpperCase()} (STG ${tower.stage} • ${tower.role})</div>
            <div class="text-[7px] text-slate-200 mt-0.5 truncate">DMG ${tower.damage} • RNG ${tower.range} • ${tower.fireRate}/s</div>
          </div>
          <div class="flex flex-nowrap items-center gap-1.5 shrink-0">
            ${upgradeControlsHtml}
            <button id="burjTdSellBtn" type="button" class="pixel-btn bg-rose-700 hover:bg-rose-600 text-white text-[7px] px-2 py-1 font-bold whitespace-nowrap shrink-0">SELL +${refund}G</button>
          </div>
        </div>
      `;
      selBox.querySelectorAll('button[data-burj-evolve-to]').forEach(btn => {
        btn.addEventListener('click', () => evolveSelectedBurjTower(btn.dataset.burjEvolveTo));
      });
      document.getElementById('burjTdSellBtn')?.addEventListener('click', sellSelectedBurjTower);
    }
  }
}

function renderBurjRosterPicker() {
  const grid = document.getElementById('burjTdRosterGrid');
  if (!grid || !_burjState) return;
  const search = (document.getElementById('burjTdSearchInput')?.value || '').trim().toLowerCase();
  const fullRoster = getBurjCaughtFirstStageGroundRoster();
  const roster = fullRoster.filter(sp => {
    if (!search) return true;
    const cfg = getBurjTowerConfigForSpecies(sp);
    return sp.name.toLowerCase().includes(search) || sp.id.toLowerCase().includes(search) || cfg.role.toLowerCase().includes(search);
  });

  grid.innerHTML = '';
  if (fullRoster.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'col-span-full bg-amber-100 border-2 border-amber-500 text-amber-950 rounded p-2.5 text-center text-[7px] font-bold leading-relaxed';
    empty.textContent = 'No first-stage Ground-type Pokémon caught yet! Catch Ground-types (Diglett, Sandshrew, Trapinch, Sandile, Baltoy, Hippopotas, etc.) to unlock towers!';
    grid.appendChild(empty);
    return;
  }
  if (roster.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'col-span-full text-center text-[7px] text-slate-600 py-3 font-bold';
    empty.textContent = 'No caught Ground-type towers matched.';
    grid.appendChild(empty);
    return;
  }

  const caughtIds = getCaughtDexIdSet();
  const purchasedIds = _burjState.purchasedSpeciesIds || new Set();
  const availCount = fullRoster.filter(m => !purchasedIds.has(m.id)).length;
  const headerEl = document.getElementById('burjTdRosterHeader');
  if (headerEl) headerEl.textContent = `GROUND TOWERS (${availCount}/${fullRoster.length} LEFT)`;

  const frag = document.createDocumentFragment();
  roster.slice(0, 60).forEach(sp => {
    const cfg = getBurjTowerConfigForSpecies(sp);
    const isPurchased = purchasedIds.has(sp.id);
    const active = !isPurchased && _burjState.selectedSpeciesId === sp.id;
    const evos = getBurjEvolutionsForSpecies(sp.id);
    const canEvoNow = evos.some(e => caughtIds.has(e.id));

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.disabled = isPurchased;
    btn.className = `pixel-btn p-1.5 flex flex-col items-center gap-0.5 text-white relative ${
      isPurchased
        ? 'bg-slate-900 opacity-45 grayscale cursor-not-allowed'
        : (active
          ? 'bg-indigo-700 ring-2 ring-amber-300'
          : (cfg.isLegendary ? 'bg-purple-950 hover:bg-purple-900 border-amber-400' : 'bg-slate-800 hover:bg-slate-700'))
    }`;
    const svgHtml = (typeof renderMonsterSVG === 'function') ? renderMonsterSVG(sp, false) : '';
    const topRightBadge = isPurchased
      ? '<span class="absolute top-0.5 right-0.5 text-[5px] bg-rose-600 text-white px-1 rounded font-bold">USED</span>'
      : (cfg.isLegendary
        ? '<span class="absolute top-0.5 right-0.5 text-[5px] bg-amber-400 text-slate-950 px-1 rounded font-bold">LEG</span>'
        : (canEvoNow ? '<span class="absolute top-0.5 right-0.5 text-[5px] bg-emerald-500 text-slate-950 px-1 rounded font-bold">EVO</span>' : ''));
    btn.innerHTML = `
      <span class="absolute top-0.5 left-0.5 text-[5px] bg-slate-950/80 text-slate-200 px-1 rounded font-bold">L${sp.level}</span>
      ${topRightBadge}
      <div class="w-9 h-9 flex items-center justify-center mt-1">${svgHtml}</div>
      <span class="text-[6px] font-bold truncate w-full text-center text-sky-100">${sp.name}</span>
      <span class="text-[6px] font-bold ${isPurchased ? 'text-slate-400 line-through' : (cfg.isLegendary ? 'text-fuchsia-300' : 'text-amber-300')}">${cfg.cost}G</span>
      <span class="text-[5px] font-bold text-slate-300">${isPurchased ? 'BOUGHT' : cfg.role}</span>
    `;
    btn.addEventListener('click', () => {
      if (isPurchased) {
        if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
        return;
      }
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
      <div class="flex flex-nowrap items-center justify-between gap-2 border-b-2 border-slate-300 pb-2">
        <div class="min-w-0">
          <h2 class="text-xs sm:text-sm font-bold text-indigo-950 truncate">BURJ KHALIFA — GROUND vs DARK TOWER DEFENSE</h2>
          <p class="text-[8px] text-slate-600 mt-0.5 truncate">Lowest Lv &rarr; Legendaries • Teleport &amp; Eliminate Abilities • Winding Canyon!</p>
        </div>
        <button id="closeBurjTdModalBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1 shrink-0">X</button>
      </div>

      <!-- TOP HUD (SINGLE-ROW NO-WRAP LAYOUT) -->
      <div class="flex flex-nowrap items-center justify-between gap-2 bg-slate-900 text-white px-2.5 py-2 rounded border-2 border-slate-950 text-[7px] sm:text-[8px] font-bold overflow-x-auto">
        <div class="flex flex-nowrap items-center gap-2.5 min-w-0 flex-1">
          <span class="text-amber-300 whitespace-nowrap shrink-0">GOLD:<strong id="burjTdGoldText">135G</strong></span>
          <span class="text-rose-400 whitespace-nowrap shrink-0">HP:<strong id="burjTdLivesText">20/20</strong></span>
          <span class="text-sky-300 truncate min-w-0" id="burjTdWaveText">W1 (POOCHYENA)</span>
          <span class="text-emerald-300 whitespace-nowrap shrink-0" id="burjTdBestText">BEST:W0</span>
        </div>
        <div class="flex flex-nowrap items-center gap-1.5 shrink-0">
          <button id="burjTdStartWaveBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold whitespace-nowrap shrink-0">SEND W1 (10s)</button>
          <button id="burjTdSpeedBtn" type="button" class="pixel-btn bg-sky-600 hover:bg-sky-500 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold whitespace-nowrap shrink-0">1x</button>
          <button id="burjTdRestartBtn" type="button" class="pixel-btn bg-rose-700 hover:bg-rose-600 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold whitespace-nowrap shrink-0">RESET</button>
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

        <!-- FIRST-STAGE CAUGHT GROUND POKÉMON TOWER PICKER -->
        <div class="lg:col-span-4 bg-slate-100 border-2 border-slate-300 rounded p-2.5 flex flex-col gap-2">
          <div id="burjTdRosterHeader" class="text-[8px] font-bold text-slate-900">GROUND TOWERS (LOW LV &rarr; LEGEND)</div>
          <input id="burjTdSearchInput" type="text" autocomplete="off" placeholder="Filter name or ability..." class="w-full border-2 border-slate-700 rounded px-2 py-1 text-[8px] bg-white text-slate-900 font-bold" />
          <div id="burjTdRosterGrid" class="grid grid-cols-3 gap-1.5 max-h-[245px] overflow-y-auto pr-0.5 content-start"></div>
          <div class="text-[7px] text-slate-700 leading-snug border-t border-slate-300 pt-1.5">
            <strong class="text-fuchsia-700">TELEPORT:</strong> Warp Back • <strong class="text-red-700">ELIMINATE:</strong> Fissure KO<br>
            <strong class="text-purple-700">POISON:</strong> Purple • <strong class="text-sky-700">SLOW:</strong> Cyan • <strong class="text-orange-700">BURN:</strong> AoE<br>
            <strong class="text-amber-700">STUN:</strong> 3x Chain • Save 480G+ for Legendaries!
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeBurjTdModalBtn')?.addEventListener('click', () => window.closeBurjTowerDefenseModal());
  document.getElementById('burjTdStartWaveBtn')?.addEventListener('click', () => startNextBurjWave(true));
  document.getElementById('burjTdSpeedBtn')?.addEventListener('click', () => {
    if (!_burjState) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    _burjState.speedMult = _burjState.speedMult === 1 ? 2 : 1;
    updateBurjHudUI();
  });
  document.getElementById('burjTdRestartBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _burjState = createFreshBurjState();
    _burjLastCountdownInt = BURJ_WAVE_COUNTDOWN_SEC;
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
      if (Math.hypot(x - p.x, y - p.y) <= 20) {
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
  if (_burjModalOpen) return;
  const modal = ensureBurjModalInDOM();
  if (!_burjState || _burjState.gameOver) {
    _burjState = createFreshBurjState();
  }
  _burjLastCountdownInt = Math.ceil(_burjState.nextWaveCountdown);
  _burjModalOpen = true;
  _burjWasOnMat = true;
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }

  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
  playBurjBgm();

  renderBurjRosterPicker();
  updateBurjHudUI();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  startBurjRenderLoop();
};

window.closeBurjTowerDefenseModal = function() {
  if (!_burjModalOpen) return;
  _burjModalOpen = false;
  _burjWasOnMat = true;
  if (_burjRafId !== null) {
    cancelAnimationFrame(_burjRafId);
    _burjRafId = null;
  }
  stopBurjBgm();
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