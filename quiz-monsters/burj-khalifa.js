/********************************************************************
 * burj-khalifa.js (v=9)
 * UAE 4x4 Burj Khalifa Monument & Interactive Ground-vs-Dark
 * Pokémon Tower Defense (Multi-Map Edition)
 * - 4 Progressive Maps for Level Advancement (Canyon, Skyline, Oasis, Labyrinth)
 *   with NEXT MAP & ENDLESS continuation after clearing Wave 10
 * - Caught 1st-Stage Ground-Type Towers (Lowest Lv -> Legendaries, 1 active per species;
 *   sold or destroyed Pokémon become immediately re-purchasable)
 * - Unaffordable towers are locked & unclickable until you have enough Gold
 * - Special Effect % scales with Pokémon Level & Evolution Stage (shown in description)
 * - Roles: POISON, SLOW, SPLASH (AoE, no DoT, Ground-only), STUN, TELEPORT,
 *   ELIMINATE (Non-Boss symmetrical small X + SFX), SNIPER (ultra-long range, lower dmg), RAPID
 * - Legendaries: BURN (Groudon ONLY — AoE + Burn DoT), VESSEL (Ting-Lu ONLY — Vessel of Ruin
 *   lowers Boss ATK), SANDSTORM (Global fire-rate aura), SPIKES (Constant field damage along road)
 * - Flying Dark-Type Waves ([AIR], immune to Splash & Ground Spikes) + Bosses Attack Towers!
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
const BURJ_TD_UNLOCKED_MAP_KEY = 'qm_burj_td_unlocked_map_v1';
const BURJ_CANVAS_W = 560;
const BURJ_CANVAS_H = 360;
const BURJ_WAVE_COUNTDOWN_SEC = 10;
const BURJ_WAVES_PER_STAGE = 10;

const BURJ_BGM_SOURCES = [
  'audio/tower-defense.mp3',
  'audios/tower-defense.mp3',
  'tower-defense.mp3'
];

// 4 Progressive Tower Defense Maps (Level Advancement every 10 waves)
const BURJ_TD_MAPS = [
  {
    id: 'CANYON',
    shortName: 'M1 CANYON',
    name: 'STAGE 1: CANYON SWITCHBACKS',
    startGold: 140,
    hpMult: 1.0,
    bgStops: ['#1e1b4b', '#312e81', '#92400e', '#78350f'],
    roadBorder: '#451a03',
    roadFill: '#fde68a',
    roadDash: 'rgba(180, 83, 9, 0.45)',
    goal: { x: 516, y: 184 },
    path: [
      { x: -16, y: 46  }, { x: 52,  y: 46  }, { x: 52,  y: 314 },
      { x: 144, y: 314 }, { x: 144, y: 46  }, { x: 236, y: 46  },
      { x: 236, y: 314 }, { x: 328, y: 314 }, { x: 328, y: 46  },
      { x: 420, y: 46  }, { x: 420, y: 314 }, { x: 516, y: 314 },
      { x: 516, y: 184 }
    ],
    pads: [
      { id: 0,  x: 98,  y: 106 }, { id: 1,  x: 98,  y: 180 }, { id: 2,  x: 98,  y: 254 },
      { id: 3,  x: 190, y: 106 }, { id: 4,  x: 190, y: 180 }, { id: 5,  x: 190, y: 254 },
      { id: 6,  x: 282, y: 106 }, { id: 7,  x: 282, y: 180 }, { id: 8,  x: 282, y: 254 },
      { id: 9,  x: 374, y: 106 }, { id: 10, x: 374, y: 180 }, { id: 11, x: 374, y: 254 },
      { id: 12, x: 468, y: 128 }, { id: 13, x: 468, y: 248 }
    ]
  },
  {
    id: 'SKYLINE',
    shortName: 'M2 SKYLINE',
    name: 'STAGE 2: SKYLINE TERRACES',
    startGold: 165,
    hpMult: 1.25,
    bgStops: ['#020617', '#0f172a', '#1e3a8a', '#172554'],
    roadBorder: '#0f172a',
    roadFill: '#cbd5e1',
    roadDash: 'rgba(56, 189, 248, 0.45)',
    goal: { x: 516, y: 312 },
    path: [
      { x: -16, y: 46  }, { x: 476, y: 46  }, { x: 476, y: 134 },
      { x: 60,  y: 134 }, { x: 60,  y: 224 },
      { x: 476, y: 224 }, { x: 476, y: 312 }, { x: 516, y: 312 }
    ],
    pads: [
      { id: 0,  x: 110, y: 90  }, { id: 1,  x: 200, y: 90  }, { id: 2,  x: 290, y: 90  }, { id: 3,  x: 380, y: 90  },
      { id: 4,  x: 140, y: 179 }, { id: 5,  x: 235, y: 179 }, { id: 6,  x: 330, y: 179 }, { id: 7,  x: 420, y: 179 },
      { id: 8,  x: 110, y: 276 }, { id: 9,  x: 200, y: 276 }, { id: 10, x: 290, y: 276 }, { id: 11, x: 380, y: 276 },
      { id: 12, x: 522, y: 134 }, { id: 13, x: 522, y: 224 }
    ]
  },
  {
    id: 'OASIS',
    shortName: 'M3 OASIS',
    name: 'STAGE 3: OASIS SPIRAL',
    startGold: 190,
    hpMult: 1.5,
    bgStops: ['#042f2e', '#115e59', '#0f766e', '#134e4a'],
    roadBorder: '#422006',
    roadFill: '#fef08a',
    roadDash: 'rgba(13, 148, 136, 0.45)',
    goal: { x: 280, y: 180 },
    path: [
      { x: -16, y: 38  }, { x: 520, y: 38  }, { x: 520, y: 322 },
      { x: 40,  y: 322 }, { x: 40,  y: 114 }, { x: 440, y: 114 },
      { x: 440, y: 248 }, { x: 124, y: 248 }, { x: 124, y: 180 },
      { x: 280, y: 180 }
    ],
    pads: [
      { id: 0,  x: 120, y: 76  }, { id: 1,  x: 220, y: 76  }, { id: 2,  x: 320, y: 76  }, { id: 3,  x: 420, y: 76  },
      { id: 4,  x: 480, y: 140 }, { id: 5,  x: 480, y: 224 },
      { id: 6,  x: 380, y: 285 }, { id: 7,  x: 280, y: 285 }, { id: 8,  x: 180, y: 285 }, { id: 9,  x: 84,  y: 285 },
      { id: 10, x: 82,  y: 180 }, { id: 11, x: 195, y: 148 }, { id: 12, x: 360, y: 148 }, { id: 13, x: 360, y: 214 }
    ]
  },
  {
    id: 'LABYRINTH',
    shortName: 'M4 MIRAGE',
    name: 'STAGE 4: MIRAGE LABYRINTH',
    startGold: 220,
    hpMult: 1.85,
    bgStops: ['#2e1065', '#4c0519', '#7f1d1d', '#450a0a'],
    roadBorder: '#1c1917',
    roadFill: '#fed7aa',
    roadDash: 'rgba(220, 38, 38, 0.45)',
    goal: { x: 518, y: 182 },
    path: [
      { x: -16, y: 316 }, { x: 48,  y: 316 }, { x: 48,  y: 44  },
      { x: 208, y: 44  }, { x: 208, y: 154 }, { x: 126, y: 154 },
      { x: 126, y: 316 }, { x: 286, y: 316 }, { x: 286, y: 44  },
      { x: 444, y: 44  }, { x: 444, y: 154 }, { x: 364, y: 154 },
      { x: 364, y: 316 }, { x: 518, y: 316 }, { x: 518, y: 182 }
    ],
    pads: [
      { id: 0,  x: 128, y: 99  }, { id: 1,  x: 87,  y: 210 }, { id: 2,  x: 87,  y: 272 },
      { id: 3,  x: 168, y: 210 }, { id: 4,  x: 168, y: 272 },
      { id: 5,  x: 247, y: 99  }, { id: 6,  x: 247, y: 180 }, { id: 7,  x: 247, y: 260 },
      { id: 8,  x: 364, y: 99  }, { id: 9,  x: 325, y: 210 }, { id: 10, x: 325, y: 272 },
      { id: 11, x: 404, y: 210 }, { id: 12, x: 404, y: 272 },
      { id: 13, x: 482, y: 106 }, { id: 14, x: 468, y: 256 }
    ]
  }
];

// Precompute cumulative distances & sample spike points for every map
BURJ_TD_MAPS.forEach(m => {
  const cum = [0];
  for (let i = 1; i < m.path.length; i++) {
    const dx = m.path[i].x - m.path[i - 1].x;
    const dy = m.path[i].y - m.path[i - 1].y;
    cum.push(cum[i - 1] + Math.hypot(dx, dy));
  }
  m.cumDist = cum;
  m.totalDist = cum[cum.length - 1];
  m.spikePoints = [];
  for (let d = 34; d < m.totalDist - 36; d += 52) {
    for (let i = 1; i < cum.length; i++) {
      if (d <= cum[i]) {
        const t = (d - cum[i - 1]) / Math.max(0.001, cum[i] - cum[i - 1]);
        m.spikePoints.push({
          x: m.path[i - 1].x + (m.path[i].x - m.path[i - 1].x) * t,
          y: m.path[i - 1].y + (m.path[i].y - m.path[i - 1].y) * t
        });
        break;
      }
    }
  }
});

function getBurjCurrentMap() {
  const idx = _burjState ? Math.max(0, Math.min(BURJ_TD_MAPS.length - 1, _burjState.mapIdx || 0)) : 0;
  return BURJ_TD_MAPS[idx];
}

function getBurjPointAtDistance(targetDist, mapObj = null) {
  const m = mapObj || getBurjCurrentMap();
  const cum = m.cumDist;
  const d = Math.max(0, Math.min(m.totalDist, targetDist));
  for (let i = 1; i < cum.length; i++) {
    if (d <= cum[i] || i === cum.length - 1) {
      const segStart = cum[i - 1];
      const segLen = Math.max(0.001, cum[i] - segStart);
      const t = Math.max(0, Math.min(1, (d - segStart) / segLen));
      const p0 = m.path[i - 1];
      const p1 = m.path[i];
      return {
        x: p0.x + (p1.x - p0.x) * t,
        y: p0.y + (p1.y - p0.y) * t,
        pathIdx: i,
        progress: d
      };
    }
  }
  return { x: m.path[0].x, y: m.path[0].y, pathIdx: 1, progress: 0 };
}

// 12 Specialized Roles:
// - Regular Pool (8): POISON, SLOW, SPLASH (AoE no Burn, Ground-only), STUN, TELEPORT, ELIMINATE (Non-Boss), SNIPER (Ultra-far, lower dmg), RAPID
// - Legendary Exclusives (4): BURN (Groudon ONLY — AoE + Burn DoT), VESSEL (Ting-Lu ONLY — Vessel of Ruin lowers Boss ATK),
//   SANDSTORM (Global Attack Speed Aura), SPIKES (Constant Road Hazard DPS)
const BURJ_ROLE_DEFS = {
  POISON:    { role: 'POISON',    costAdj: 0,  dmgMul: 0.90, range: 106, rate: 1.12, color: '#a855f7', label: 'Venom Sand' },
  SLOW:      { role: 'SLOW',      costAdj: 0,  dmgMul: 0.92, range: 108, rate: 1.08, color: '#38bdf8', label: 'Quicksand' },
  SPLASH:    { role: 'SPLASH',    costAdj: 10, dmgMul: 1.08, range: 102, rate: 0.92, color: '#fb923c', label: 'Quake Splash' },
  STUN:      { role: 'STUN',      costAdj: 10, dmgMul: 0.95, range: 110, rate: 1.00, color: '#facc15', label: 'Tremor Shock' },
  TELEPORT:  { role: 'TELEPORT',  costAdj: 15, dmgMul: 0.85, range: 112, rate: 0.88, color: '#d946ef', label: 'Mirage Warp' },
  ELIMINATE: { role: 'ELIMINATE', costAdj: 20, dmgMul: 0.96, range: 108, rate: 0.72, color: '#dc2626', label: 'Fissure KO' },
  SNIPER:    { role: 'SNIPER',    costAdj: 10, dmgMul: 0.62, range: 255, rate: 0.80, color: '#f43f5e', label: 'Long Sniper' },
  RAPID:     { role: 'RAPID',     costAdj: -5, dmgMul: 0.80, range: 100, rate: 1.58, color: '#d97706', label: 'Sand Volley' },
  // Legendary-exclusive roles
  BURN:      { role: 'BURN',      costAdj: 30, dmgMul: 1.25, range: 122, rate: 0.98, color: '#ea580c', label: 'Magma Burn AoE' },
  VESSEL:    { role: 'VESSEL',    costAdj: 25, dmgMul: 0.98, range: 126, rate: 1.04, color: '#10b981', label: 'Vessel of Ruin' },
  SANDSTORM: { role: 'SANDSTORM', costAdj: 25, dmgMul: 0.95, range: 132, rate: 1.15, color: '#eab308', label: 'Sandstorm Aura' },
  SPIKES:    { role: 'SPIKES',    costAdj: 25, dmgMul: 1.05, range: 126, rate: 1.05, color: '#94a3b8', label: 'Field Spikes' }
};

const BURJ_REGULAR_ROLE_KEYS = ['POISON', 'SLOW', 'SPLASH', 'STUN', 'TELEPORT', 'ELIMINATE', 'SNIPER', 'RAPID'];

// Explicit themed assignments (BURN = Groudon ONLY; VESSEL = Ting-Lu ONLY; other Legendaries = SANDSTORM/SPIKES)
const BURJ_GROUND_ROLE_OVERRIDES = {
  // LEGENDARY EXCLUSIVES
  groudon: 'BURN',
  ting_lu: 'VESSEL',
  landorus: 'SANDSTORM',
  sandy_shocks: 'SANDSTORM',
  iron_treads: 'SANDSTORM',
  zygarde: 'SPIKES',
  great_tusk: 'SPIKES',
  // REGULAR GROUND-TYPES
  wooper: 'POISON', nidoran_f: 'POISON', nidoran_m: 'POISON', gligar: 'POISON', skorupi: 'POISON', toedscool: 'POISON',
  barboach: 'SLOW', mudkip: 'SLOW', swinub: 'SLOW', shellos: 'SLOW',
  hippopotas: 'SPLASH', phanpy: 'SPLASH', mudbray: 'SPLASH', numel: 'SPLASH', larvitar: 'SPLASH', geodude: 'SPLASH', onix: 'SPLASH', rhyhorn: 'SPLASH',
  stunfisk: 'STUN', sandile: 'STUN',
  baltoy: 'TELEPORT', golett: 'TELEPORT', sandygast: 'TELEPORT', yamask: 'TELEPORT',
  diglett: 'ELIMINATE', trapinch: 'ELIMINATE', cubone: 'ELIMINATE',
  gible: 'SNIPER', drilbur: 'SNIPER', orthworm: 'SNIPER', silicobra: 'SNIPER',
  sandshrew: 'RAPID'
};

// Flying Dark-type species IDs (immune to SPLASH towers & ground SPIKES!)
const BURJ_FLYING_DARK_IDS = new Set([
  'murkrow', 'honchkrow', 'vullaby', 'mandibuzz', 'bombirdier',
  'yveltal', 'iron_jugulis', 'roaring_moon', 'moltres_galar'
]);

// All Dark-type enemies — includes Flying waves (`isFlying: true`) & Bosses that attack towers!
const BURJ_WAVE_ENEMY_POOLS = [
  { monId: 'poochyena',  name: 'POOCHYENA',  hp: 120,  spd: 23, reward: 14, isFlying: false },
  { monId: 'purrloin',   name: 'PURRLOIN',   hp: 165,  spd: 25, reward: 16, isFlying: false },
  { monId: 'murkrow',    name: 'MURKROW',    hp: 205,  spd: 28, reward: 19, isFlying: true  },
  { monId: 'sneasel',    name: 'SNEASEL',    hp: 265,  spd: 30, reward: 21, isFlying: false },
  { monId: 'darkrai',    name: 'DARKRAI',    hp: 1180, spd: 18, reward: 95, isBoss: true, isFlying: false },
  { monId: 'zorua',      name: 'ZORUA',      hp: 340,  spd: 26, reward: 24, isFlying: false },
  { monId: 'vullaby',    name: 'VULLABY',    hp: 395,  spd: 29, reward: 27, isFlying: true  },
  { monId: 'absol',      name: 'ABSOL',      hp: 510,  spd: 27, reward: 32, isFlying: false },
  { monId: 'zoroark',    name: 'ZOROARK',    hp: 620,  spd: 31, reward: 38, isFlying: false },
  { monId: 'yveltal',    name: 'YVELTAL',    hp: 2680, spd: 19, reward: 185, isBoss: true, isFlying: true }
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
    const chosen = exact || (slot.isBoss ? bPool[idx % bPool.length] : regPool[idx % regPool.length]);
    const cid = String(chosen.id).toLowerCase();
    return {
      ...slot,
      monId: cid,
      name: String(chosen.name || slot.name).toUpperCase(),
      isFlying: Boolean(slot.isFlying || BURJ_FLYING_DARK_IDS.has(cid))
    };
  });
  return _burjResolvedDarkPools;
}

let _burjModalOpen = false;
let _burjWasOnMat = false;
let _burjRafId = null;
let _burjLastTs = 0;
let _burjAudio = null;
let _burjLastCountdownInt = -1;
let _burjLastSyncedGold = -1;

const _burjSpriteCache = new Map();
let _burjTintScratchCanvas = null;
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

function getBurjUnlockedMapIdx() {
  try {
    const stored = parseInt(localStorage.getItem(BURJ_TD_UNLOCKED_MAP_KEY) || '0', 10) || 0;
    const fromBest = Math.floor(getBurjBestWave() / BURJ_WAVES_PER_STAGE);
    return Math.max(0, Math.min(BURJ_TD_MAPS.length - 1, Math.max(stored, fromBest)));
  } catch (e) {
    return 0;
  }
}

function unlockBurjMapIdx(idx) {
  const clamped = Math.max(0, Math.min(BURJ_TD_MAPS.length - 1, idx));
  if (clamped > getBurjUnlockedMapIdx()) {
    try { localStorage.setItem(BURJ_TD_UNLOCKED_MAP_KEY, String(clamped)); } catch (e) {}
  }
}

function playBurjEliminateSfx() {
  if (typeof sfx !== 'undefined' && sfx.muted) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = (typeof sfx !== 'undefined' && sfx.ctx) ? sfx.ctx : (AudioCtx ? new AudioCtx() : null);
    if (!ctx) return;
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();
    const t0 = ctx.currentTime;

    // Crisp metallic slash sweep + low impact thud
    const osc1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(1240, t0);
    osc1.frequency.exponentialRampToValueAtTime(180, t0 + 0.14);
    g1.gain.setValueAtTime(0.15, t0);
    g1.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
    osc1.connect(g1).connect(ctx.destination);
    osc1.start(t0);
    osc1.stop(t0 + 0.17);

    // Symmetrical high-pitch KO chime confirmation
    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(880, t0 + 0.06);
    osc2.frequency.setValueAtTime(1320, t0 + 0.12);
    g2.gain.setValueAtTime(0.14, t0 + 0.06);
    g2.gain.exponentialRampToValueAtTime(0.001, t0 + 0.24);
    osc2.connect(g2).connect(ctx.destination);
    osc2.start(t0 + 0.06);
    osc2.stop(t0 + 0.25);
  } catch (e) {}
}

function playBurjBossHitTowerSfx() {
  if (typeof sfx !== 'undefined' && sfx.muted) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = (typeof sfx !== 'undefined' && sfx.ctx) ? sfx.ctx : (AudioCtx ? new AudioCtx() : null);
    if (!ctx) return;
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();
    const t0 = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(155, t0);
    osc.frequency.exponentialRampToValueAtTime(58, t0 + 0.13);
    g.gain.setValueAtTime(0.11, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.14);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.15);
  } catch (e) {}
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
 * EVOLUTION, SPECIAL EFFECT % SCALING, TIERED PRICING & ROSTER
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
      level: sp ? (sp.level || 25) : 25,
      baseHp: sp ? (sp.baseHp || 130) : 130,
      pokedexNo: sp ? (sp.pokedexNo || 0) : 0
    };
  });
}

function getBurjRoleDefForSpecies(sp) {
  const id = String((sp && sp.id) || 'diglett').toLowerCase();
  const isLeg = Boolean((sp && sp.isLegendary) || isBurjLegendary(id));

  // BURN is strictly Groudon ONLY; VESSEL (Vessel of Ruin) is strictly Ting-Lu ONLY!
  if (id === 'groudon') return BURJ_ROLE_DEFS.BURN;
  if (id === 'ting_lu') return BURJ_ROLE_DEFS.VESSEL;

  // Other Ground-type Legendaries get SANDSTORM or SPIKES
  if (isLeg) {
    if (BURJ_GROUND_ROLE_OVERRIDES[id] === 'SANDSTORM' || BURJ_GROUND_ROLE_OVERRIDES[id] === 'SPIKES') {
      return BURJ_ROLE_DEFS[BURJ_GROUND_ROLE_OVERRIDES[id]];
    }
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 97;
    return (h % 2 === 0) ? BURJ_ROLE_DEFS.SANDSTORM : BURJ_ROLE_DEFS.SPIKES;
  }

  // Regular Ground-types never get BURN, SANDSTORM, or SPIKES
  const overrideKey = BURJ_GROUND_ROLE_OVERRIDES[id];
  if (overrideKey && BURJ_ROLE_DEFS[overrideKey] && BURJ_REGULAR_ROLE_KEYS.includes(overrideKey)) {
    return BURJ_ROLE_DEFS[overrideKey];
  }
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) % 997;
  return BURJ_ROLE_DEFS[BURJ_REGULAR_ROLE_KEYS[hash % BURJ_REGULAR_ROLE_KEYS.length]];
}

// Compute special effect % (or aura % / field DPS) scaling strictly upward with Pokémon level & stage
function computeBurjSpecialStats(role, level, stage = 1) {
  const lvl = Math.max(5, Number(level) || 10);
  const stgBonus = Math.max(0, (stage || 1) - 1);

  if (role === 'POISON') {
    const chance = Math.min(95, Math.round(24 + lvl * 1.15 + stgBonus * 12));
    return { chance, summary: `Poison ${chance}% (Purple DoT)` };
  }
  if (role === 'SLOW') {
    const chance = Math.min(95, Math.round(28 + lvl * 1.2 + stgBonus * 12));
    return { chance, summary: `Slow ${chance}% (Cyan -50% Spd)` };
  }
  if (role === 'STUN') {
    const chance = Math.min(78, Math.round(16 + lvl * 0.9 + stgBonus * 10));
    return { chance, summary: `3x Chain Stun ${chance}%` };
  }
  if (role === 'TELEPORT') {
    const chance = Math.min(62, Math.round(12 + lvl * 0.72 + stgBonus * 8));
    return { chance, summary: `Teleport Back ${chance}%` };
  }
  if (role === 'ELIMINATE') {
    const chance = Math.min(38, Math.round(6 + lvl * 0.42 + stgBonus * 6));
    return { chance, summary: `Eliminate ${chance}% KO (Non-Boss)` };
  }
  if (role === 'BURN') {
    const chance = Math.min(98, Math.round(52 + lvl * 0.65 + stgBonus * 10));
    return { chance, summary: `AoE + Burn DoT ${chance}% (Groudon)` };
  }
  if (role === 'SPLASH') {
    const radius = Math.min(68, Math.round(44 + lvl * 0.35 + stgBonus * 6));
    return { chance: 100, radius, summary: `AoE Splash 100% (${radius}px, No Air)` };
  }
  if (role === 'SNIPER') {
    const crit = Math.min(55, Math.round(10 + lvl * 0.65 + stgBonus * 8));
    return { chance: crit, summary: `Ultra-Far Range • Crit ${crit}%` };
  }
  if (role === 'RAPID') {
    const multi = Math.min(50, Math.round(12 + lvl * 0.55 + stgBonus * 8));
    return { chance: multi, summary: `Rapid Fire • Double-Shot ${multi}%` };
  }
  if (role === 'SANDSTORM') {
    const speedBoostPct = Math.min(65, Math.round(28 + lvl * 0.45 + stgBonus * 8));
    return { chance: speedBoostPct, speedBoostPct, summary: `Sandstorm +${speedBoostPct}% All Speed` };
  }
  if (role === 'VESSEL') {
    const bossAtkRedPct = Math.min(60, Math.round(28 + lvl * 0.42 + stgBonus * 8));
    return { chance: bossAtkRedPct, bossAtkRedPct, summary: `Vessel of Ruin -${bossAtkRedPct}% Boss ATK` };
  }
  if (role === 'SPIKES') {
    const fieldDps = Math.max(8, Math.round(8 + lvl * 0.38 + stgBonus * 6));
    return { chance: 100, fieldDps, summary: `Field Spikes ${fieldDps} DPS (No Air)` };
  }
  return { chance: 0, summary: role };
}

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
  let towerMaxHp;

  if (isLeg) {
    const legRatio = Math.max(0, Math.min(1, ((level - 35) / 35) * 0.55 + ((baseHp - 180) / 140) * 0.45));
    cost = Math.round((480 + legRatio * 180 + roleDef.costAdj) / 10) * 10;
    cost = Math.max(480, Math.min(690, cost));
    baseDmg = Math.round((76 + legRatio * 40) * roleDef.dmgMul);
    range = Math.round(roleDef.range + 18);
    rate = +(roleDef.rate * 1.15).toFixed(2);
    towerMaxHp = Math.round(280 + level * 4);
  } else {
    const lvlRatio = Math.max(0, Math.min(1, (level - 5) / 38));
    const hpRatio = Math.max(0, Math.min(1, (baseHp - 65) / 150));
    const powerRatio = lvlRatio * 0.72 + hpRatio * 0.28;
    cost = Math.round((40 + powerRatio * 185 + roleDef.costAdj) / 5) * 5;
    cost = Math.max(40, Math.min(245, cost));
    baseDmg = Math.round((18 + powerRatio * 34) * roleDef.dmgMul);
    range = roleDef.role === 'SNIPER'
      ? Math.round(roleDef.range + powerRatio * 30)
      : Math.round(roleDef.range + powerRatio * 14);
    towerMaxHp = Math.round(115 + level * 3.2);
  }

  const special = computeBurjSpecialStats(roleDef.role, level, 1);

  return {
    role: roleDef.role,
    label: roleDef.label,
    color: roleDef.color,
    cost,
    dmg: baseDmg,
    range,
    rate,
    towerMaxHp,
    isLegendary: isLeg,
    effectChance: special.chance,
    effectSummary: special.summary,
    special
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
    const airTag = bossTpl.isFlying ? ' [AIR]' : '';
    return {
      isBossWave: true,
      escort: escortPool,
      boss: bossTpl,
      isFlying: Boolean(bossTpl.isFlying),
      mobLabel: `BOSS ${bossTpl.name}${airTag}`
    };
  }
  const airTag = template.isFlying ? ' [AIR]' : '';
  return {
    isBossWave: false,
    template,
    isFlying: Boolean(template.isFlying),
    mobLabel: `${template.name}${airTag}`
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
  const w = p.w * ts;
  const h = p.h * ts;
  const dx = p.doorX * ts;
  const dy = p.doorY * ts;
  const dw = p.doorW * ts;
  const cx = x + w / 2;

  ctx.save();

  const pulse = Math.sin(nowMs / 230) * 0.25 + 0.75;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(dx + 1, dy + 1, dw - 2, ts - 2);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
  ctx.fillRect(dx + 4, dy + 4, dw - 8, ts - 8);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(dx + 8, dy + 8, dw - 16, ts - 16);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(dx + Math.floor(dw / 2) - 6, dy + 12, 12, 8);

  ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
  ctx.fillRect(x + 8, y + h - 10, w - 16, 10);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(x + 12, y + h - 16, w - 24, 10);
  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(x + 18, y + h - 14, w - 36, 4);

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

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(cx - 10, y + 100, 20, 14);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(cx - 12, y + 98, 24, 2);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(cx - 6, y + 103, 12, 8);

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
function createFreshBurjState(mapIdx = 0) {
  const safeMapIdx = Math.max(0, Math.min(BURJ_TD_MAPS.length - 1, mapIdx));
  const mapDef = BURJ_TD_MAPS[safeMapIdx];
  const roster = getBurjCaughtFirstStageGroundRoster();
  const initialGold = mapDef.startGold || 140;
  const firstAffordable = roster.find(sp => getBurjTowerConfigForSpecies(sp).cost <= initialGold);

  _burjLastSyncedGold = -1;
  _burjLastCountdownInt = BURJ_WAVE_COUNTDOWN_SEC;

  return {
    mapIdx: safeMapIdx,
    gold: initialGold,
    lives: 20,
    maxLives: 20,
    wave: 0,
    currentWaveMobLabel: '',
    nextWaveCountdown: BURJ_WAVE_COUNTDOWN_SEC,
    score: 0,
    speedMult: 1,
    waveActive: false,
    stageClearedPending: false,
    endlessMode: false,
    gameOver: false,
    spawnQueue: [],
    spawnTimer: 0,
    towers: [],
    enemies: [],
    projectiles: [],
    bossProjectiles: [],
    effects: [],
    floatingTexts: [],
    purchasedSpeciesIds: new Set(),
    selectedSpeciesId: firstAffordable ? firstAffordable.id : null,
    selectedPadId: null,
    nextId: 1
  };
}

function getBurjSelectedSpecies() {
  const roster = getBurjCaughtFirstStageGroundRoster();
  if (!_burjState || roster.length === 0) return null;
  const purchased = _burjState.purchasedSpeciesIds || new Set();
  const isSelectable = (sp) => !purchased.has(sp.id) && _burjState.gold >= getBurjTowerConfigForSpecies(sp).cost;

  const chosen = roster.find(m => m.id === _burjState.selectedSpeciesId);
  if (chosen && isSelectable(chosen)) return chosen;
  const nextAvail = roster.find(isSelectable);
  _burjState.selectedSpeciesId = nextAvail ? nextAvail.id : null;
  return nextAvail || null;
}

function getBurjFieldAuraStats() {
  if (!_burjState) return { speedMult: 1, sandstormPct: 0, spikesDps: 0, vesselBossAtkRedPct: 0, bossAtkMult: 1 };
  let sandstormPct = 0;
  let spikesDps = 0;
  let vesselBossAtkRedPct = 0;
  _burjState.towers.forEach(tw => {
    if (tw.role === 'SANDSTORM') {
      const sp = computeBurjSpecialStats('SANDSTORM', tw.level, tw.stage);
      sandstormPct += sp.speedBoostPct || 35;
    } else if (tw.role === 'SPIKES') {
      const sp = computeBurjSpecialStats('SPIKES', tw.level, tw.stage);
      spikesDps += sp.fieldDps || 12;
    } else if (tw.role === 'VESSEL') {
      const sp = computeBurjSpecialStats('VESSEL', tw.level, tw.stage);
      vesselBossAtkRedPct = Math.max(vesselBossAtkRedPct, sp.bossAtkRedPct || 40);
    }
  });
  sandstormPct = Math.min(120, sandstormPct);
  vesselBossAtkRedPct = Math.min(70, vesselBossAtkRedPct);
  return {
    speedMult: 1 + sandstormPct / 100,
    sandstormPct,
    spikesDps,
    vesselBossAtkRedPct,
    bossAtkMult: Math.max(0.3, 1 - vesselBossAtkRedPct / 100)
  };
}

function startNextBurjWave(triggeredEarly = false) {
  if (!_burjState || _burjState.waveActive || _burjState.gameOver || _burjState.stageClearedPending) return;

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

  const mapDef = getBurjCurrentMap();
  const w = _burjState.wave;
  const meta = getBurjWaveMeta(w);
  _burjState.currentWaveMobLabel = meta.mobLabel;

  const queue = [];
  const scale = (1 + Math.max(0, w - 1) * 0.27 + (w > 10 ? (w - 10) * 0.36 : 0)) * (mapDef.hpMult || 1);

  if (meta.isBossWave) {
    for (let i = 0; i < 6; i++) {
      queue.push({
        monId: meta.escort.monId,
        name: meta.escort.name,
        maxHp: Math.round(meta.escort.hp * scale * 0.88),
        speed: meta.escort.spd * (1 + Math.min(0.28, w * 0.015)),
        reward: meta.escort.reward,
        isBoss: false,
        isFlying: Boolean(meta.escort.isFlying),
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
      isFlying: Boolean(meta.boss.isFlying),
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
        isFlying: Boolean(meta.template.isFlying),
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
  const mapDef = getBurjCurrentMap();
  const pad = mapDef.pads.find(p => p.id === padId);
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
  const sp = getBurjSelectedSpecies();
  if (!sp) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _burjState.floatingTexts.push({
      x: pad.x, y: pad.y - 12, text: 'NOT ENOUGH GOLD!', color: '#f87171', life: 0.95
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
    hp: cfg.towerMaxHp,
    maxHp: cfg.towerMaxHp,
    hitFlash: 0,
    cooldown: 0
  });
  _burjState.selectedPadId = pad.id;

  const nextAvail = fullRoster.find(m => !_burjState.purchasedSpeciesIds.has(m.id) && _burjState.gold >= getBurjTowerConfigForSpecies(m).cost);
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
  tower.level = Math.max(tower.level + 8, target.level || (tower.level + 8));
  tower.damage = Math.round(tower.damage * 1.6);
  tower.range = Math.round(tower.range + (tower.role === 'SNIPER' ? 24 : 16));
  tower.fireRate = +(tower.fireRate * 1.16).toFixed(2);
  tower.maxHp = Math.round(tower.maxHp * 1.45);
  tower.hp = tower.maxHp;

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
  syncBurjRosterAffordability(true);
  updateBurjHudUI();
}

function repairSelectedBurjTower() {
  if (!_burjState || _burjState.selectedPadId === null) return;
  const tower = _burjState.towers.find(t => t.padId === _burjState.selectedPadId);
  if (!tower || tower.hp >= tower.maxHp) return;
  const missing = tower.maxHp - tower.hp;
  const repairCost = Math.max(10, Math.round(missing * 0.22));
  if (_burjState.gold < repairCost) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    _burjState.floatingTexts.push({ x: tower.x, y: tower.y - 14, text: `NEED ${repairCost}G!`, color: '#f87171', life: 0.9 });
    return;
  }
  _burjState.gold -= repairCost;
  tower.hp = tower.maxHp;
  if (typeof sfx !== 'undefined') sfx.heal();
  _burjState.floatingTexts.push({ x: tower.x, y: tower.y - 16, text: 'REPAIRED!', color: '#4ade80', life: 0.9 });
  syncBurjRosterAffordability(true);
  updateBurjHudUI();
}

function releaseBurjTowerSpecies(tower) {
  if (!_burjState || !_burjState.purchasedSpeciesIds || !tower) return;
  const baseId = String(tower.baseSpeciesId || tower.monId || '').toLowerCase();
  if (baseId) _burjState.purchasedSpeciesIds.delete(baseId);
}

function sellSelectedBurjTower() {
  if (!_burjState || _burjState.selectedPadId === null) return;
  const idx = _burjState.towers.findIndex(t => t.padId === _burjState.selectedPadId);
  if (idx === -1) return;
  const [tower] = _burjState.towers.splice(idx, 1);
  releaseBurjTowerSpecies(tower);
  const refund = Math.round(tower.totalInvested * 0.7);
  _burjState.gold += refund;
  _burjState.selectedPadId = null;
  if (typeof sfx !== 'undefined') sfx.blip();
  _burjState.floatingTexts.push({
    x: tower.x, y: tower.y - 14, text: `+${refund}G`, color: '#fde047', life: 0.85
  });
  getBurjSelectedSpecies();
  renderBurjRosterPicker();
  updateBurjHudUI();
}

function spawnBurjHpDeductionText(targetObj, amount, color = '#ffffff', prefix = '') {
  if (!_burjState || !targetObj) return;
  const shown = Math.max(1, Math.round(amount));
  const jitterX = (Math.random() - 0.5) * 16;
  const jitterY = (Math.random() - 0.5) * 6;
  _burjState.floatingTexts.push({
    x: targetObj.x + jitterX,
    y: targetObj.y - 14 + jitterY,
    text: `${prefix}-${shown}`,
    color: color || '#ffffff',
    life: 0.68,
    isDmg: true
  });
  if (_burjState.floatingTexts.length > 55) {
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

function tryTriggerBurjTeleport(enemy, chancePct, towerStage, isLegendary) {
  if (!enemy || enemy.dead || enemy.teleportImmuneTimer > 0) return false;
  if (Math.random() * 100 > chancePct) return false;

  const oldX = enemy.x;
  const oldY = enemy.y;
  const rewindDist = enemy.isBoss
    ? (80 + towerStage * 16)
    : (135 + towerStage * 34 + (isLegendary ? 40 : 0));
  const newDist = Math.max(18, enemy.progress - rewindDist);
  const pt = getBurjPointAtDistance(newDist);

  enemy.x = pt.x;
  enemy.y = pt.y;
  enemy.pathIdx = pt.pathIdx;
  enemy.progress = pt.progress;
  enemy.teleportFlashTimer = 1.6;
  enemy.teleportImmuneTimer = enemy.isBoss ? 5.2 : 2.8;

  _burjState.effects.push({ kind: 'WARP', x: oldX, y: oldY, color: '#d946ef', life: 0.36, maxLife: 0.36, r: 20 });
  _burjState.effects.push({ kind: 'WARP', x: pt.x, y: pt.y, color: '#38bdf8', life: 0.36, maxLife: 0.36, r: 20 });
  _burjState.effects.push({ kind: 'BEAM', x1: oldX, y1: oldY, x2: pt.x, y2: pt.y, color: '#e879f9', life: 0.22, maxLife: 0.22 });
  _burjState.floatingTexts.push({ x: pt.x, y: pt.y - 14, text: 'TELEPORT!', color: '#e879f9', life: 0.95 });
  if (typeof sfx !== 'undefined') sfx.blip();
  return true;
}

// ELIMINATE strictly DOES NOT WORK ON BOSSES; symmetrical smaller X + crisp sound effect!
function tryTriggerBurjEliminate(enemy, chancePct) {
  if (!enemy || enemy.dead || enemy.isBoss) return false;
  if (Math.random() * 100 > chancePct) return false;

  _burjState.effects.push({
    kind: 'ELIM_X', x: enemy.x, y: enemy.y, color: '#ef4444', life: 0.42, maxLife: 0.42, r: 10
  });
  playBurjEliminateSfx();
  damageBurjEnemy(enemy, enemy.hp + 9999, '#ef4444', `ELIMINATED! +${enemy.reward}G`, false);
  return true;
}

function advanceBurjToNextMap() {
  if (!_burjState) return;
  const nextIdx = Math.min(BURJ_TD_MAPS.length - 1, _burjState.mapIdx + 1);
  unlockBurjMapIdx(nextIdx);
  const carryScore = _burjState.score;
  _burjState = createFreshBurjState(nextIdx);
  _burjState.score = carryScore;
  if (typeof sfx !== 'undefined') sfx.heal();
  renderBurjMapSelectorBar();
  renderBurjRosterPicker();
  updateBurjHudUI();
}

function continueBurjEndlessMode() {
  if (!_burjState) return;
  if (typeof sfx !== 'undefined') sfx.blip();
  _burjState.stageClearedPending = false;
  _burjState.endlessMode = true;
  _burjState.nextWaveCountdown = BURJ_WAVE_COUNTDOWN_SEC;
  _burjLastCountdownInt = BURJ_WAVE_COUNTDOWN_SEC;
  updateBurjHudUI();
}

function selectBurjMapIndex(idx) {
  if (!_burjState) return;
  const unlocked = getBurjUnlockedMapIdx();
  if (idx > unlocked) {
    if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
    return;
  }
  if (typeof sfx !== 'undefined') sfx.blip();
  _burjState = createFreshBurjState(idx);
  renderBurjMapSelectorBar();
  renderBurjRosterPicker();
  updateBurjHudUI();
}

function stepBurjSimulation(rawDt) {
  if (!_burjState || _burjState.gameOver) return;
  const realDt = Math.min(0.05, rawDt);
  const dt = realDt * _burjState.speedMult;
  const mapDef = getBurjCurrentMap();
  const aura = getBurjFieldAuraStats();

  // 0. 10-second auto-start countdown between waves (pauses if stage-cleared prompt is waiting)
  if (!_burjState.waveActive && !_burjState.gameOver && !_burjState.stageClearedPending) {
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
        x: mapDef.path[0].x,
        y: mapDef.path[0].y,
        pathIdx: 1,
        progress: 0,
        hp: next.maxHp,
        maxHp: next.maxHp,
        speed: next.speed,
        reward: next.reward,
        isBoss: Boolean(next.isBoss),
        isFlying: Boolean(next.isFlying),
        bossAttackCd: 1.8,
        slowTimer: 0,
        poisonTimer: 0,
        poisonDps: 0,
        poisonTickAccum: 0,
        poisonTickTimer: 0,
        burnTimer: 0,
        burnDps: 0,
        burnTickAccum: 0,
        burnTickTimer: 0,
        spikesTickAccum: 0,
        spikesTickTimer: 0,
        stunTimer: 0,
        teleportFlashTimer: 0,
        teleportImmuneTimer: 0,
        dead: false
      });
      _burjState.spawnTimer = next.delay;
    }
  }

  // 2. Move enemies, tick DoTs, Field Spikes & Boss Attacks on Towers
  _burjState.enemies.forEach(en => {
    if (en.dead) return;
    if (en.slowTimer > 0) en.slowTimer = Math.max(0, en.slowTimer - dt);
    if (en.stunTimer > 0) en.stunTimer = Math.max(0, en.stunTimer - dt);
    if (en.teleportFlashTimer > 0) en.teleportFlashTimer = Math.max(0, en.teleportFlashTimer - dt);
    if (en.teleportImmuneTimer > 0) en.teleportImmuneTimer = Math.max(0, en.teleportImmuneTimer - dt);

    // Legendary SPIKES field hazard: constant damage across the road for grounded enemies!
    if (aura.spikesDps > 0 && !en.isFlying && en.progress > 24) {
      const sDmg = aura.spikesDps * dt;
      en.spikesTickAccum += sDmg;
      en.spikesTickTimer += dt;
      damageBurjEnemy(en, sDmg, '#cbd5e1', null, false);
      if (en.spikesTickTimer >= 0.65 || en.dead) {
        if (en.spikesTickAccum >= 0.5) spawnBurjHpDeductionText(en, en.spikesTickAccum, '#cbd5e1', 'SPK ');
        en.spikesTickAccum = 0;
        en.spikesTickTimer = 0;
      }
      if (en.dead) return;
    }

    if (en.poisonTimer > 0) {
      en.poisonTimer = Math.max(0, en.poisonTimer - dt);
      const pDmg = en.poisonDps * dt;
      en.poisonTickAccum += pDmg;
      en.poisonTickTimer += dt;
      damageBurjEnemy(en, pDmg, '#c084fc', null, false);
      if (en.poisonTickTimer >= 0.45 || en.poisonTimer <= 0 || en.dead) {
        if (en.poisonTickAccum >= 0.5) spawnBurjHpDeductionText(en, en.poisonTickAccum, '#d8b4fe', 'PSN ');
        en.poisonTickAccum = 0;
        en.poisonTickTimer = 0;
      }
      if (en.dead) return;
    }

    if (en.burnTimer > 0) {
      en.burnTimer = Math.max(0, en.burnTimer - dt);
      const bDmg = en.burnDps * dt;
      en.burnTickAccum += bDmg;
      en.burnTickTimer += dt;
      damageBurjEnemy(en, bDmg, '#fb923c', null, false);
      if (en.burnTickTimer >= 0.45 || en.burnTimer <= 0 || en.dead) {
        if (en.burnTickAccum >= 0.5) spawnBurjHpDeductionText(en, en.burnTickAccum, '#fb923c', 'BRN ');
        en.burnTickAccum = 0;
        en.burnTickTimer = 0;
      }
      if (en.dead) return;
    }

    // BOSS ATTACKS ON NEARBY TOWERS!
    if (en.isBoss && _burjState.towers.length > 0) {
      en.bossAttackCd = Math.max(0, (en.bossAttackCd || 0) - dt);
      if (en.bossAttackCd <= 0) {
        let nearestTw = null;
        let nearestDist = 140;
        _burjState.towers.forEach(tw => {
          const d = Math.hypot(tw.x - en.x, tw.y - en.y);
          if (d <= nearestDist) {
            nearestDist = d;
            nearestTw = tw;
          }
        });
        if (nearestTw) {
          en.bossAttackCd = 2.0;
          const rawBossDmg = 24 + _burjState.wave * 3 + _burjState.mapIdx * 8;
          const bossDmg = Math.max(4, Math.round(rawBossDmg * aura.bossAtkMult));
          _burjState.bossProjectiles.push({
            x: en.x,
            y: en.y - (en.isFlying ? 8 : 0),
            towerId: nearestTw.id,
            tx: nearestTw.x,
            ty: nearestTw.y,
            speed: 220,
            damage: bossDmg,
            done: false
          });
        }
      }
    }

    if (en.stunTimer > 0 && !en.isBoss) return;

    let speedFactor = 1;
    if (en.stunTimer > 0 && en.isBoss) speedFactor = 0.28;
    else if (en.slowTimer > 0) speedFactor = 0.5;

    const effSpd = en.speed * speedFactor;
    const target = mapDef.path[en.pathIdx];
    if (!target) {
      en.dead = true;
      const leakDmg = en.isBoss ? 5 : 1;
      _burjState.lives = Math.max(0, _burjState.lives - leakDmg);
      if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
      _burjState.floatingTexts.push({
        x: mapDef.goal.x, y: mapDef.goal.y - 20, text: `-${leakDmg} HP!`, color: '#ef4444', life: 0.9
      });
      if (_burjState.lives <= 0) {
        _burjState.gameOver = true;
        saveBurjBestWave(_burjState.mapIdx * BURJ_WAVES_PER_STAGE + Math.max(0, _burjState.wave - 1));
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

  // 2B. Advance Boss Projectiles hitting Towers
  let towerDestroyed = false;
  _burjState.bossProjectiles.forEach(bp => {
    const tw = _burjState.towers.find(t => t.id === bp.towerId);
    if (!tw) { bp.done = true; return; }
    const dx = tw.x - bp.x;
    const dy = tw.y - bp.y;
    const dist = Math.hypot(dx, dy);
    const step = bp.speed * dt;
    if (dist <= step + 5) {
      bp.done = true;
      tw.hp = Math.max(0, tw.hp - bp.damage);
      tw.hitFlash = 0.35;
      playBurjBossHitTowerSfx();
      spawnBurjHpDeductionText(tw, bp.damage, '#f43f5e', 'HIT ');
      _burjState.effects.push({ kind: 'BURST', x: tw.x, y: tw.y, color: '#9333ea', life: 0.25, maxLife: 0.25, r: 18 });
      if (tw.hp <= 0) {
        tw.destroyed = true;
        towerDestroyed = true;
        releaseBurjTowerSpecies(tw);
        if (_burjState.selectedPadId === tw.padId) _burjState.selectedPadId = null;
        _burjState.floatingTexts.push({ x: tw.x, y: tw.y - 20, text: `${tw.name.toUpperCase()} KO!`, color: '#ef4444', life: 1.2 });
        _burjState.effects.push({ kind: 'BURST', x: tw.x, y: tw.y, color: '#ef4444', life: 0.4, maxLife: 0.4, r: 28 });
      }
    } else {
      bp.x += (dx / dist) * step;
      bp.y += (dy / dist) * step;
    }
  });
  _burjState.bossProjectiles = _burjState.bossProjectiles.filter(bp => !bp.done);
  if (towerDestroyed) {
    _burjState.towers = _burjState.towers.filter(t => !t.destroyed);
    getBurjSelectedSpecies();
    renderBurjRosterPicker();
    updateBurjHudUI();
  }

  // 3. Towers acquire lead valid enemy in range & fire (boosted by Sandstorm Aura!)
  _burjState.towers.forEach(tw => {
    if (tw.hitFlash > 0) tw.hitFlash = Math.max(0, tw.hitFlash - dt);
    tw.cooldown = Math.max(0, tw.cooldown - dt * aura.speedMult);
    if (tw.cooldown > 0) return;

    let best = null;
    for (let i = 0; i < _burjState.enemies.length; i++) {
      const en = _burjState.enemies[i];
      if (en.dead) continue;
      // Flying waves CANNOT be attacked by SPLASH towers!
      if (tw.role === 'SPLASH' && en.isFlying) continue;
      if (Math.hypot(en.x - tw.x, en.y - tw.y) <= tw.range) {
        if (!best || en.progress > best.progress) best = en;
      }
    }
    if (!best) return;

    tw.cooldown = 1 / tw.fireRate;
    const spStats = computeBurjSpecialStats(tw.role, tw.level, tw.stage);

    if (tw.role === 'STUN') {
      const hits = [best];
      _burjState.enemies.forEach(other => {
        if (hits.length >= 3 || other.dead || other.id === best.id) return;
        if (Math.hypot(other.x - best.x, other.y - best.y) <= 86) hits.push(other);
      });
      let prevX = tw.x, prevY = tw.y;
      hits.forEach((h, idx) => {
        _burjState.effects.push({
          kind: 'BEAM', x1: prevX, y1: prevY, x2: h.x, y2: h.y, color: tw.color, life: 0.16, maxLife: 0.16
        });
        damageBurjEnemy(h, Math.round(tw.damage * (idx === 0 ? 1 : 0.72)), tw.color);
        if (!h.dead && Math.random() * 100 <= spStats.chance) {
          h.stunTimer = Math.max(h.stunTimer, idx === 0 ? 0.65 : 0.40);
        }
        prevX = h.x; prevY = h.y;
      });
    } else {
      const fireShot = (offsetY = 0) => {
        let shotDmg = tw.damage;
        let isCrit = false;
        if (tw.role === 'SNIPER' && Math.random() * 100 <= spStats.chance) {
          shotDmg = Math.round(tw.damage * 1.65);
          isCrit = true;
        }
        _burjState.projectiles.push({
          x: tw.x,
          y: tw.y - 4 + offsetY,
          targetId: best.id,
          tx: best.x,
          ty: best.y,
          speed: tw.role === 'SNIPER' ? 540 : 295,
          damage: shotDmg,
          isCrit,
          role: tw.role,
          effectChance: spStats.chance,
          splashRadius: spStats.radius || 48,
          stage: tw.stage,
          isLegendary: tw.isLegendary,
          color: tw.color,
          done: false
        });
      };
      fireShot(0);
      if (tw.role === 'RAPID' && Math.random() * 100 <= spStats.chance) {
        fireShot(-6);
      }
    }
  });

  // 4. Advance player projectiles & apply special abilities/statuses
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
        // SPLASH = AoE blast with NO gradual burn damage, Ground enemies ONLY (cannot hit Flying waves!)
        const rad = pr.splashRadius || 48;
        _burjState.effects.push({
          kind: 'BURST', x: pr.tx, y: pr.ty, color: pr.color, life: 0.24, maxLife: 0.24, r: rad
        });
        _burjState.enemies.forEach(e => {
          if (!e.dead && !e.isFlying && Math.hypot(e.x - pr.tx, e.y - pr.ty) <= rad + 4) {
            damageBurjEnemy(e, pr.damage, pr.color);
          }
        });
      } else if (pr.role === 'BURN') {
        // BURN (Groudon ONLY) = AoE blast + gradual Burn DoT!
        _burjState.effects.push({
          kind: 'BURST', x: pr.tx, y: pr.ty, color: pr.color, life: 0.28, maxLife: 0.28, r: 54
        });
        _burjState.enemies.forEach(e => {
          if (!e.dead && Math.hypot(e.x - pr.tx, e.y - pr.ty) <= 56) {
            damageBurjEnemy(e, pr.damage, pr.color);
            if (!e.dead && Math.random() * 100 <= (pr.effectChance || 80)) {
              e.burnTimer = Math.max(e.burnTimer, 3.6);
              e.burnDps = Math.max(e.burnDps, pr.damage * 0.42);
            }
          }
        });
      } else if (target && !target.dead) {
        if (pr.role === 'ELIMINATE') {
          const eliminated = tryTriggerBurjEliminate(target, pr.effectChance || 10);
          if (!eliminated && !target.dead) {
            damageBurjEnemy(target, pr.damage, pr.color);
          }
        } else {
          damageBurjEnemy(target, pr.damage, pr.isCrit ? '#fde047' : pr.color, null, true, pr.isCrit ? 'CRIT ' : '');
          if (!target.dead && pr.role === 'SLOW' && Math.random() * 100 <= (pr.effectChance || 40)) {
            target.slowTimer = Math.max(target.slowTimer, 3.0);
          } else if (!target.dead && pr.role === 'POISON' && Math.random() * 100 <= (pr.effectChance || 40)) {
            target.poisonTimer = Math.max(target.poisonTimer, 4.0);
            target.poisonDps = Math.max(target.poisonDps, pr.damage * 0.58);
          } else if (!target.dead && pr.role === 'TELEPORT') {
            tryTriggerBurjTeleport(target, pr.effectChance || 20, pr.stage || 1, pr.isLegendary);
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

  // Sync gold display & live tower affordability whenever gold changes
  if (Math.floor(_burjState.gold) !== _burjLastSyncedGold) {
    _burjLastSyncedGold = Math.floor(_burjState.gold);
    const goldEl = document.getElementById('burjTdGoldText');
    if (goldEl) goldEl.textContent = `${_burjState.gold}G`;
    syncBurjRosterAffordability(false);
  }

  // 6. Wave completion check -> Level Advancement after Stage Boss (Wave 10)!
  if (_burjState.waveActive && _burjState.spawnQueue.length === 0 && _burjState.enemies.length === 0) {
    _burjState.waveActive = false;
    _burjState.nextWaveCountdown = BURJ_WAVE_COUNTDOWN_SEC;
    _burjLastCountdownInt = BURJ_WAVE_COUNTDOWN_SEC;
    const clearBonus = 38 + _burjState.wave * 12;
    _burjState.gold += clearBonus;
    _burjState.score += 100 * _burjState.wave;
    saveBurjBestWave(_burjState.mapIdx * BURJ_WAVES_PER_STAGE + _burjState.wave);

    if (typeof sfx !== 'undefined' && typeof sfx.captureFanfare === 'function') sfx.captureFanfare();

    if (_burjState.wave === BURJ_WAVES_PER_STAGE && !_burjState.endlessMode && _burjState.mapIdx < BURJ_TD_MAPS.length - 1) {
      unlockBurjMapIdx(_burjState.mapIdx + 1);
      _burjState.stageClearedPending = true;
      renderBurjMapSelectorBar();
      _burjState.floatingTexts.push({
        x: BURJ_CANVAS_W / 2, y: 150, text: `STAGE ${_burjState.mapIdx + 1} CLEARED!`, color: '#fde047', life: 2.0
      });
    } else {
      _burjState.floatingTexts.push({
        x: BURJ_CANVAS_W / 2, y: 150, text: `WAVE ${_burjState.wave} CLEARED! +${clearBonus}G`, color: '#4ade80', life: 1.5
      });
    }
    syncBurjRosterAffordability(true);
    updateBurjHudUI();
  }
}

function getEnemyStatusVisualTint(en) {
  if (en.teleportFlashTimer > 0) return { tint: 'rgba(217, 70, 239, 0.62)', dot: '#f0abfc' }; // Teleported -> Magenta
  if (en.stunTimer > 0)          return { tint: 'rgba(250, 204, 21, 0.62)', dot: '#fde047' }; // Stunned    -> Yellow
  if (en.poisonTimer > 0)        return { tint: 'rgba(168, 85, 247, 0.62)', dot: '#c084fc' }; // Poisoned   -> Purple
  if (en.burnTimer > 0)          return { tint: 'rgba(249, 115, 22, 0.60)', dot: '#fb923c' }; // Burned     -> Orange-Red
  if (en.slowTimer > 0)          return { tint: 'rgba(56, 189, 248, 0.58)', dot: '#7dd3fc' }; // Slowed     -> Cyan
  return null;
}

function drawBurjArenaCanvas(ctx, nowMs) {
  if (!_burjState) return;
  const mapDef = getBurjCurrentMap();
  const aura = getBurjFieldAuraStats();
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // 1. Map-specific desert/skyline/oasis/labyrinth backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, BURJ_CANVAS_H);
  bg.addColorStop(0, mapDef.bgStops[0]);
  bg.addColorStop(0.35, mapDef.bgStops[1]);
  bg.addColorStop(0.7, mapDef.bgStops[2]);
  bg.addColorStop(1, mapDef.bgStops[3]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, BURJ_CANVAS_W, BURJ_CANVAS_H);

  ctx.fillStyle = 'rgba(253, 224, 71, 0.04)';
  for (let r = 0; r < BURJ_CANVAS_H; r += 24) {
    for (let c = 0; c < BURJ_CANVAS_W; c += 24) {
      if (((r + c) / 24) % 2 === 0) ctx.fillRect(c, r, 24, 24);
    }
  }

  // 2. Winding Map Road
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = mapDef.roadBorder;
  ctx.lineWidth = 28;
  ctx.beginPath();
  mapDef.path.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
  ctx.stroke();

  ctx.strokeStyle = mapDef.roadFill;
  ctx.lineWidth = 20;
  ctx.stroke();

  ctx.strokeStyle = mapDef.roadDash;
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.stroke();
  ctx.setLineDash([]);

  // 2B. Legendary SPIKES visual hazard triangles laid across the road!
  if (aura.spikesDps > 0 && Array.isArray(mapDef.spikePoints)) {
    mapDef.spikePoints.forEach(sp => {
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(sp.x - 5, sp.y + 4);
      ctx.lineTo(sp.x, sp.y - 5);
      ctx.lineTo(sp.x + 5, sp.y + 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(sp.x - 1, sp.y - 3, 2, 4);
    });
  }

  // 3. Burj Khalifa Spire Goal
  const bx = mapDef.goal.x, by = mapDef.goal.y;
  ctx.fillStyle = '#0284c7';
  ctx.beginPath();
  ctx.ellipse(bx, by + 10, 28, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  const spireTiers = [
    { dy: -10, h: 18, hw: 17 },
    { dy: -26, h: 16, hw: 12 },
    { dy: -42, h: 16, hw: 8  },
    { dy: -60, h: 18, hw: 5  },
    { dy: -82, h: 22, hw: 2  }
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
  ctx.fillRect(bx - 2, by - 86, 4, 4);

  // 4. Tower Build Pads & Tower HP Bars
  mapDef.pads.forEach(pad => {
    const tower = _burjState.towers.find(t => t.padId === pad.id);
    const isSel = _burjState.selectedPadId === pad.id;

    if (tower && isSel) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.beginPath();
      ctx.arc(pad.x, pad.y, tower.range, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.fillStyle = tower
      ? (tower.hitFlash > 0 ? '#991b1b' : (tower.isLegendary ? '#3b0764' : '#0f172a'))
      : 'rgba(15, 23, 42, 0.74)';
    ctx.fillRect(pad.x - 14, pad.y - 14, 28, 28);
    ctx.strokeStyle = isSel ? '#fde047' : (tower ? tower.color : '#f59e0b');
    ctx.lineWidth = isSel ? 2.5 : (tower && tower.isLegendary ? 2 : 1.5);
    ctx.strokeRect(pad.x - 14, pad.y - 14, 28, 28);

    if (!tower) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.6)';
      ctx.fillRect(pad.x - 5, pad.y - 1, 10, 2);
      ctx.fillRect(pad.x - 1, pad.y - 5, 2, 10);
    } else {
      const spr = getBurjSpriteCanvas(tower.monId);
      if (spr) ctx.drawImage(spr, pad.x - 12, pad.y - 12, 24, 24);
      for (let st = 0; st < tower.stage; st++) {
        ctx.fillStyle = tower.isLegendary ? '#f472b6' : '#fde047';
        ctx.fillRect(pad.x - 10 + st * 6, pad.y + 9, 4, 4);
      }
      if (tower.hp < tower.maxHp) {
        const twRatio = Math.max(0, tower.hp / tower.maxHp);
        ctx.fillStyle = '#020617';
        ctx.fillRect(pad.x - 14, pad.y - 19, 28, 4);
        ctx.fillStyle = twRatio > 0.5 ? '#22c55e' : (twRatio > 0.25 ? '#facc15' : '#ef4444');
        ctx.fillRect(pad.x - 14, pad.y - 19, Math.round(28 * twRatio), 4);
      }
    }
  });

  // 5. Enemies (with status-tinted pixel tone & Flying elevation!)
  _burjState.enemies.forEach(en => {
    const sz = en.isBoss ? 34 : 24;
    const flyLift = en.isFlying ? (8 + Math.sin(nowMs / 170 + en.id) * 3) : 0;
    const drawX = Math.round(en.x - sz / 2);
    const drawY = Math.round(en.y - sz / 2 - flyLift);

    ctx.fillStyle = en.isFlying ? 'rgba(15, 23, 42, 0.48)' : 'rgba(15, 23, 42, 0.35)';
    ctx.beginPath();
    ctx.ellipse(en.x, en.y + sz * 0.35, en.isBoss ? 14 : 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ting-Lu's Vessel of Ruin debuff ring around weakened Bosses!
    if (en.isBoss && aura.vesselBossAtkRedPct > 0) {
      const pulseR = 19 + Math.sin(nowMs / 210) * 2.5;
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(en.x, en.y - flyLift, pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const statusVis = getEnemyStatusVisualTint(en);
    const spr = getBurjSpriteCanvas(en.monId);
    if (spr) {
      drawTintedBurjSprite(ctx, spr, drawX, drawY, sz, statusVis ? statusVis.tint : null);
    } else {
      ctx.fillStyle = statusVis ? statusVis.dot : (en.isBoss ? '#ef4444' : '#f97316');
      ctx.fillRect(en.x - 8, en.y - 8 - flyLift, 16, 16);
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
    ctx.fillStyle = en.isFlying ? '#38bdf8' : (ratio > 0.5 ? '#22c55e' : (ratio > 0.25 ? '#facc15' : '#ef4444'));
    ctx.fillRect(en.x - bw / 2, drawY - 6, Math.round(bw * ratio), 4);
  });

  // 6. Player & Boss Projectiles + Effects
  _burjState.projectiles.forEach(pr => {
    ctx.fillStyle = pr.color;
    ctx.beginPath();
    ctx.arc(pr.x, pr.y, (pr.role === 'BURN' || pr.role === 'SPLASH') ? 4.5 : (pr.role === 'SNIPER' ? 2.8 : 3.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(pr.x - 1, pr.y - 1, 2, 2);
  });

  _burjState.bossProjectiles.forEach(bp => {
    ctx.fillStyle = '#9333ea';
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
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
    } else if (ef.kind === 'ELIM_X') {
      // Crisp, symmetrical smaller X for Elimination KO!
      const arm = Math.round((ef.r || 10) * (0.85 + (1 - alpha) * 0.35));
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(ef.x - arm, ef.y - arm);
      ctx.lineTo(ef.x + arm, ef.y + arm);
      ctx.moveTo(ef.x + arm, ef.y - arm);
      ctx.lineTo(ef.x - arm, ef.y + arm);
      ctx.stroke();

      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(ef.x - 1.5, ef.y - 1.5, 3, 3);
    }
    ctx.restore();
  });

  // 6B. Swirling Golden SANDSTORM Aura Particles across the entire arena!
  if (aura.sandstormPct > 0) {
    ctx.fillStyle = 'rgba(253, 224, 71, 0.40)';
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 53 + nowMs * 0.18) % (BURJ_CANVAS_W + 30)) - 15;
      const sy = (i * 37 + Math.sin(nowMs / 260 + i) * 18 + BURJ_CANVAS_H) % BURJ_CANVAS_H;
      ctx.fillRect(Math.round(sx), Math.round(sy), 6, 2);
    }
  }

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

  // 8. Stage Cleared Banner (Advancing to Next Map or Endless!)
  if (_burjState.stageClearedPending) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fillRect(54, 114, BURJ_CANVAS_W - 108, 130);
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 3;
    ctx.strokeRect(54, 114, BURJ_CANVAS_W - 108, 130);
    ctx.fillStyle = '#4ade80';
    ctx.font = 'bold 13px "Press Start 2P", monospace';
    ctx.fillText(`STAGE ${_burjState.mapIdx + 1} CLEARED!`, BURJ_CANVAS_W / 2, 152);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 9px "Press Start 2P", monospace';
    ctx.fillText(`UNLOCKED ${BURJ_TD_MAPS[_burjState.mapIdx + 1].name}`, BURJ_CANVAS_W / 2, 184);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('CLICK "NEXT MAP ▶" OR "ENDLESS" ABOVE!', BURJ_CANVAS_W / 2, 216);
  }

  // 9. Game Over Banner
  if (_burjState.gameOver) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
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
 * MODAL DOM, MAP SELECTOR BAR, LIVE AFFORDABILITY & UI SYNC
 ********************************************************************/
function renderBurjMapSelectorBar() {
  const bar = document.getElementById('burjTdMapBar');
  if (!bar || !_burjState) return;
  const unlockedIdx = getBurjUnlockedMapIdx();

  bar.innerHTML = BURJ_TD_MAPS.map((m, idx) => {
    const locked = idx > unlockedIdx;
    const active = idx === _burjState.mapIdx;
    return `
      <button
        type="button"
        data-burj-map-idx="${idx}"
        ${locked ? 'disabled' : ''}
        class="pixel-btn text-[7px] px-2 py-1 font-bold whitespace-nowrap shrink-0 ${
          active
            ? 'bg-amber-400 text-slate-950 ring-2 ring-white'
            : (locked
              ? 'bg-slate-900 text-slate-500 opacity-50 cursor-not-allowed'
              : 'bg-slate-700 hover:bg-slate-600 text-sky-100')
        }"
        title="${locked ? `Clear Stage ${idx} (Wave 10) to unlock` : m.name}"
      >${locked ? 'LOCK ' : ''}${m.shortName}</button>
    `;
  }).join('');

  bar.querySelectorAll('button[data-burj-map-idx]').forEach(btn => {
    btn.addEventListener('click', () => selectBurjMapIndex(parseInt(btn.dataset.burjMapIdx, 10)));
  });
}

function syncBurjRosterAffordability(alsoSyncHud = false) {
  const grid = document.getElementById('burjTdRosterGrid');
  if (!grid || !_burjState) return;
  const purchasedIds = _burjState.purchasedSpeciesIds || new Set();
  const gold = _burjState.gold;

  let selectionInvalidated = false;
  grid.querySelectorAll('button[data-burj-sp-id]').forEach(btn => {
    const spId = btn.dataset.burjSpId;
    const cost = Number(btn.dataset.burjCost) || 0;
    const isLeg = btn.dataset.burjLeg === '1';
    const isPurchased = purchasedIds.has(spId);
    const canAfford = gold >= cost;
    const locked = isPurchased || !canAfford;

    if (locked && _burjState.selectedSpeciesId === spId) {
      selectionInvalidated = true;
    }

    btn.disabled = locked;
    const active = !locked && _burjState.selectedSpeciesId === spId;
    btn.className = `pixel-btn p-1.5 flex flex-col items-center gap-0.5 text-white relative ${
      isPurchased
        ? 'bg-slate-900 opacity-40 grayscale cursor-not-allowed'
        : (!canAfford
          ? 'bg-slate-900 opacity-50 cursor-not-allowed'
          : (active
            ? 'bg-indigo-700 ring-2 ring-amber-300'
            : (isLeg ? 'bg-purple-950 hover:bg-purple-900 border-amber-400' : 'bg-slate-800 hover:bg-slate-700')))
    }`;
    const priceSpan = btn.querySelector('[data-burj-price="1"]');
    if (priceSpan) {
      priceSpan.className = `text-[6px] font-bold ${
        isPurchased
          ? 'text-slate-400 line-through'
          : (!canAfford ? 'text-rose-400' : (isLeg ? 'text-fuchsia-300' : 'text-amber-300'))
      }`;
    }
  });

  if (selectionInvalidated || alsoSyncHud) {
    getBurjSelectedSpecies();
    updateBurjHudUI();
  }
}

function updateBurjHudUI() {
  if (!_burjState) return;
  const goldEl = document.getElementById('burjTdGoldText');
  const livesEl = document.getElementById('burjTdLivesText');
  const waveEl = document.getElementById('burjTdWaveText');
  const bestEl = document.getElementById('burjTdBestText');
  const startBtn = document.getElementById('burjTdStartWaveBtn');
  const endlessBtn = document.getElementById('burjTdEndlessBtn');
  const speedBtn = document.getElementById('burjTdSpeedBtn');
  const selBox = document.getElementById('burjTdTowerInspector');
  const auraBadge = document.getElementById('burjTdAuraText');

  const nextMeta = getBurjWaveMeta(_burjState.wave + 1);
  const secsLeft = Math.max(0, Math.ceil(_burjState.nextWaveCountdown));
  const aura = getBurjFieldAuraStats();

  if (goldEl) goldEl.textContent = `${_burjState.gold}G`;
  if (livesEl) livesEl.textContent = `${_burjState.lives}/${_burjState.maxLives}`;
  if (waveEl) {
    if (_burjState.stageClearedPending) {
      waveEl.textContent = `STAGE ${_burjState.mapIdx + 1} CLEAR!`;
    } else if (_burjState.waveActive || _burjState.gameOver) {
      waveEl.textContent = `W${_burjState.wave} (${_burjState.currentWaveMobLabel})`;
    } else {
      waveEl.textContent = `W${_burjState.wave + 1} (${nextMeta.mobLabel})`;
    }
    waveEl.title = waveEl.textContent;
  }
  if (bestEl) bestEl.textContent = `BEST:W${Math.max(getBurjBestWave(), _burjState.mapIdx * BURJ_WAVES_PER_STAGE + (_burjState.waveActive ? _burjState.wave - 1 : _burjState.wave))}`;
  if (speedBtn) speedBtn.textContent = `${_burjState.speedMult}x`;

  if (auraBadge) {
    const parts = [];
    if (aura.vesselBossAtkRedPct > 0) parts.push(`VESSEL -${aura.vesselBossAtkRedPct}% BOSS ATK`);
    if (aura.sandstormPct > 0) parts.push(`SANDSTORM +${aura.sandstormPct}% SPD`);
    if (aura.spikesDps > 0) parts.push(`SPIKES ${aura.spikesDps} DPS`);
    auraBadge.textContent = parts.length > 0 ? parts.join(' • ') : getBurjCurrentMap().name;
  }

  if (endlessBtn) {
    if (_burjState.stageClearedPending) endlessBtn.classList.remove('hidden');
    else endlessBtn.classList.add('hidden');
  }

  if (startBtn) {
    if (_burjState.stageClearedPending) {
      startBtn.disabled = false;
      startBtn.textContent = 'NEXT MAP ▶';
      startBtn.className = 'pixel-btn bg-amber-400 hover:bg-amber-300 text-slate-950 text-[7px] sm:text-[8px] px-2 py-1 font-bold whitespace-nowrap shrink-0';
    } else {
      startBtn.disabled = _burjState.waveActive || _burjState.gameOver;
      startBtn.className = 'pixel-btn bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold whitespace-nowrap shrink-0';
      if (_burjState.gameOver) startBtn.textContent = 'OVER';
      else if (_burjState.waveActive) startBtn.textContent = `W${_burjState.wave} LIVE`;
      else startBtn.textContent = `SEND W${_burjState.wave + 1} (${secsLeft}s)`;
    }
  }

  if (selBox) {
    const tower = _burjState.selectedPadId !== null
      ? _burjState.towers.find(t => t.padId === _burjState.selectedPadId)
      : null;

    if (!tower) {
      const sp = getBurjSelectedSpecies();
      const fullRoster = getBurjCaughtFirstStageGroundRoster();
      const purchasedIds = _burjState.purchasedSpeciesIds || new Set();
      const unpurchased = fullRoster.filter(m => !purchasedIds.has(m.id));
      if (!sp) {
        if (fullRoster.length === 0) {
          selBox.innerHTML = `
            <div class="text-[8px] font-bold text-rose-300">NO FIRST-STAGE GROUND-TYPE POKÉMON CAUGHT!</div>
            <div class="text-[7px] text-slate-300 mt-0.5">Catch first-stage Ground-types (Diglett, Sandshrew, Trapinch, Sandile, Baltoy, Hippopotas) to deploy!</div>
          `;
        } else if (unpurchased.length === 0) {
          selBox.innerHTML = `
            <div class="text-[8px] font-bold text-amber-300">ALL ${fullRoster.length} GROUND TOWERS DEPLOYED!</div>
            <div class="text-[7px] text-slate-300 mt-0.5">Click placed towers to Evolve, Heal, or Sell (sold/KO'd towers can be re-purchased)!</div>
          `;
        } else {
          const cheapest = unpurchased.reduce((best, cur) =>
            getBurjTowerConfigForSpecies(cur).cost < getBurjTowerConfigForSpecies(best).cost ? cur : best
          , unpurchased[0]);
          const cheapCfg = getBurjTowerConfigForSpecies(cheapest);
          selBox.innerHTML = `
            <div class="text-[8px] font-bold text-rose-300 truncate">NEED MORE GOLD — NEXT: ${cheapest.name.toUpperCase()} (${cheapCfg.cost}G)</div>
            <div class="text-[7px] text-slate-300 mt-0.5 truncate">${cheapCfg.effectSummary} • Defeat Dark-type waves to earn gold!</div>
          `;
        }
      } else {
        const cfg = getBurjTowerConfigForSpecies(sp);
        const legTag = cfg.isLegendary ? ' • LEGEND' : '';
        selBox.innerHTML = `
          <div class="text-[8px] font-bold text-amber-200 truncate">BUILD: ${sp.name.toUpperCase()} Lv${sp.level} (${cfg.cost}G${legTag}) • ${cfg.effectSummary}</div>
          <div class="text-[7px] text-sky-200 mt-0.5 truncate">DMG ${cfg.dmg} • RNG ${cfg.range} • RATE ${cfg.rate}/s • HP ${cfg.towerMaxHp} • Click any golden + pad!</div>
        `;
      }
    } else {
      const evos = getBurjEvolutionsForSpecies(tower.monId);
      const caughtIds = getCaughtDexIdSet();
      const caughtEvos = evos.filter(e => caughtIds.has(e.id));
      const upgCost = Math.round((tower.totalInvested * 0.78 + 30) / 5) * 5;
      const refund = Math.round(tower.totalInvested * 0.7);
      const spStats = computeBurjSpecialStats(tower.role, tower.level, tower.stage);
      const effRate = +(tower.fireRate * aura.speedMult).toFixed(2);
      const repairCost = tower.hp < tower.maxHp ? Math.max(10, Math.round((tower.maxHp - tower.hp) * 0.22)) : 0;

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
            ${_burjState.gold < upgCost ? 'disabled' : ''}
            class="pixel-btn bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 disabled:cursor-not-allowed text-white text-[7px] px-2 py-1 font-bold whitespace-nowrap shrink-0"
          >EVO &rarr; ${evo.name.toUpperCase()} (${upgCost}G)</button>
        `).join('');
      }

      const repairHtml = repairCost > 0
        ? `<button id="burjTdRepairBtn" type="button" ${_burjState.gold < repairCost ? 'disabled' : ''} class="pixel-btn bg-sky-600 hover:bg-sky-500 disabled:opacity-45 text-white text-[7px] px-2 py-1 font-bold whitespace-nowrap shrink-0">HEAL ${repairCost}G</button>`
        : '';

      selBox.innerHTML = `
        <div class="flex flex-nowrap items-center justify-between gap-2 overflow-x-auto">
          <div class="min-w-0 flex-1">
            <div class="text-[8px] font-bold text-amber-300 truncate">${tower.name.toUpperCase()} Lv${tower.level} • ${spStats.summary}</div>
            <div class="text-[7px] text-slate-200 mt-0.5 truncate">HP ${Math.ceil(tower.hp)}/${tower.maxHp} • DMG ${tower.damage} • RNG ${tower.range} • ${effRate}/s</div>
          </div>
          <div class="flex flex-nowrap items-center gap-1.5 shrink-0">
            ${repairHtml}
            ${upgradeControlsHtml}
            <button id="burjTdSellBtn" type="button" class="pixel-btn bg-rose-700 hover:bg-rose-600 text-white text-[7px] px-2 py-1 font-bold whitespace-nowrap shrink-0">SELL +${refund}G</button>
          </div>
        </div>
      `;
      selBox.querySelectorAll('button[data-burj-evolve-to]').forEach(btn => {
        btn.addEventListener('click', () => evolveSelectedBurjTower(btn.dataset.burjEvolveTo));
      });
      document.getElementById('burjTdRepairBtn')?.addEventListener('click', repairSelectedBurjTower);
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
    const canAfford = _burjState.gold >= cfg.cost;
    const locked = isPurchased || !canAfford;
    const active = !locked && _burjState.selectedSpeciesId === sp.id;
    const evos = getBurjEvolutionsForSpecies(sp.id);
    const canEvoNow = evos.some(e => caughtIds.has(e.id));

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.disabled = locked;
    btn.dataset.burjSpId = sp.id;
    btn.dataset.burjCost = String(cfg.cost);
    btn.dataset.burjLeg = cfg.isLegendary ? '1' : '0';
    btn.title = `${sp.name} Lv${sp.level} (${cfg.cost}G) — ${cfg.effectSummary} | DMG ${cfg.dmg} • RNG ${cfg.range}`;
    btn.className = `pixel-btn p-1.5 flex flex-col items-center gap-0.5 text-white relative ${
      isPurchased
        ? 'bg-slate-900 opacity-40 grayscale cursor-not-allowed'
        : (!canAfford
          ? 'bg-slate-900 opacity-50 cursor-not-allowed'
          : (active
            ? 'bg-indigo-700 ring-2 ring-amber-300'
            : (cfg.isLegendary ? 'bg-purple-950 hover:bg-purple-900 border-amber-400' : 'bg-slate-800 hover:bg-slate-700')))
    }`;
    const svgHtml = (typeof renderMonsterSVG === 'function') ? renderMonsterSVG(sp, false) : '';
    const topRightBadge = isPurchased
      ? '<span class="absolute top-0.5 right-0.5 text-[5px] bg-sky-600 text-white px-1 rounded font-bold">ACTIVE</span>'
      : (cfg.isLegendary
        ? '<span class="absolute top-0.5 right-0.5 text-[5px] bg-amber-400 text-slate-950 px-1 rounded font-bold">LEG</span>'
        : (canEvoNow ? '<span class="absolute top-0.5 right-0.5 text-[5px] bg-emerald-500 text-slate-950 px-1 rounded font-bold">EVO</span>' : ''));

    const roleTag = (cfg.role === 'VESSEL')
      ? `RUIN -${cfg.effectChance}%`
      : (cfg.role === 'SANDSTORM'
        ? `STORM +${cfg.effectChance}%`
        : (cfg.role === 'SPIKES'
          ? `SPIKE ${cfg.special.fieldDps}D`
          : (cfg.role === 'SPLASH'
            ? 'SPLASH'
            : `${cfg.role.slice(0, 5)} ${cfg.effectChance}%`)));

    btn.innerHTML = `
      <span class="absolute top-0.5 left-0.5 text-[5px] bg-slate-950/80 text-slate-200 px-1 rounded font-bold">L${sp.level}</span>
      ${topRightBadge}
      <div class="w-9 h-9 flex items-center justify-center mt-1">${svgHtml}</div>
      <span class="text-[6px] font-bold truncate w-full text-center text-sky-100">${sp.name}</span>
      <span data-burj-price="1" class="text-[6px] font-bold ${isPurchased ? 'text-slate-400 line-through' : (!canAfford ? 'text-rose-400' : (cfg.isLegendary ? 'text-fuchsia-300' : 'text-amber-300'))}">${cfg.cost}G</span>
      <span class="text-[5px] font-bold text-slate-300 truncate w-full text-center">${isPurchased ? 'ON FIELD' : roleTag}</span>
    `;
    btn.addEventListener('click', () => {
      if (isPurchased || _burjState.gold < cfg.cost) {
        if (typeof sfx !== 'undefined') sfx.wrongBuzzer();
        return;
      }
      if (typeof sfx !== 'undefined') sfx.blip();
      _burjState.selectedSpeciesId = sp.id;
      _burjState.selectedPadId = null;
      syncBurjRosterAffordability(true);
    });
    frag.appendChild(btn);
  });
  grid.appendChild(frag);
}

function ensureBurjModalInDOM() {
  let modal = document.getElementById('burjTowerDefenseModal');
  if (modal && (!document.getElementById('burjTdMapBar') || !document.getElementById('burjTdEndlessBtn'))) {
    modal.remove();
    modal = null;
  }
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'burjTowerDefenseModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-4';
  modal.innerHTML = `
    <div class="w-full max-w-4xl retro-box p-3 sm:p-4 max-h-[92vh] flex flex-col gap-2 overflow-y-auto border-4 border-amber-400">
      <div class="flex flex-nowrap items-center justify-between gap-2 border-b-2 border-slate-300 pb-2">
        <div class="min-w-0">
          <h2 class="text-xs sm:text-sm font-bold text-indigo-950 truncate">BURJ KHALIFA — GROUND vs DARK TOWER DEFENSE</h2>
          <p class="text-[8px] text-slate-600 mt-0.5 truncate">4 Progressive Maps • Bosses Attack Towers • Air Waves Dodge Splash!</p>
        </div>
        <button id="closeBurjTdModalBtn" type="button" class="pixel-btn bg-red-600 text-white text-[10px] px-2.5 py-1 shrink-0">X</button>
      </div>

      <!-- STAGE / MAP PROGRESSION BAR + ACTIVE AURA -->
      <div class="flex flex-nowrap items-center justify-between gap-2 bg-slate-800 text-white px-2 py-1.5 rounded border border-slate-950 overflow-x-auto">
        <div id="burjTdMapBar" class="flex flex-nowrap items-center gap-1 shrink-0"></div>
        <div id="burjTdAuraText" class="text-[7px] font-bold text-amber-300 truncate text-right">STAGE 1: CANYON SWITCHBACKS</div>
      </div>

      <!-- TOP HUD (SINGLE-ROW NO-WRAP LAYOUT) -->
      <div class="flex flex-nowrap items-center justify-between gap-2 bg-slate-900 text-white px-2.5 py-2 rounded border-2 border-slate-950 text-[7px] sm:text-[8px] font-bold overflow-x-auto">
        <div class="flex flex-nowrap items-center gap-2.5 min-w-0 flex-1">
          <span class="text-amber-300 whitespace-nowrap shrink-0">GOLD:<strong id="burjTdGoldText">140G</strong></span>
          <span class="text-rose-400 whitespace-nowrap shrink-0">HP:<strong id="burjTdLivesText">20/20</strong></span>
          <span class="text-sky-300 truncate min-w-0" id="burjTdWaveText">W1 (POOCHYENA)</span>
          <span class="text-emerald-300 whitespace-nowrap shrink-0" id="burjTdBestText">BEST:W0</span>
        </div>
        <div class="flex flex-nowrap items-center gap-1.5 shrink-0">
          <button id="burjTdStartWaveBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold whitespace-nowrap shrink-0">SEND W1 (10s)</button>
          <button id="burjTdEndlessBtn" type="button" class="hidden pixel-btn bg-purple-600 hover:bg-purple-500 text-white text-[7px] sm:text-[8px] px-2 py-1 font-bold whitespace-nowrap shrink-0">ENDLESS</button>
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
            <strong class="text-orange-700">SPLASH:</strong> Ground AoE (No Air) • <strong class="text-red-700">ELIM:</strong> Non-Boss KO<br>
            <strong class="text-amber-700">LEGEND:</strong> Groudon=Burn • Ting-Lu=Vessel (-Boss ATK) • Storm/Spikes<br>
            <strong class="text-rose-700">BOSSES:</strong> Attack nearby towers! Heal or Evolve to survive!
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  document.getElementById('closeBurjTdModalBtn')?.addEventListener('click', () => window.closeBurjTowerDefenseModal());
  document.getElementById('burjTdStartWaveBtn')?.addEventListener('click', () => {
    if (_burjState && _burjState.stageClearedPending) {
      advanceBurjToNextMap();
    } else {
      startNextBurjWave(true);
    }
  });
  document.getElementById('burjTdEndlessBtn')?.addEventListener('click', continueBurjEndlessMode);
  document.getElementById('burjTdSpeedBtn')?.addEventListener('click', () => {
    if (!_burjState) return;
    if (typeof sfx !== 'undefined') sfx.blip();
    _burjState.speedMult = _burjState.speedMult === 1 ? 2 : 1;
    updateBurjHudUI();
  });
  document.getElementById('burjTdRestartBtn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    const curMapIdx = _burjState ? _burjState.mapIdx : 0;
    _burjState = createFreshBurjState(curMapIdx);
    renderBurjMapSelectorBar();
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
    const mapDef = getBurjCurrentMap();
    let clickedPad = null;
    for (let i = 0; i < mapDef.pads.length; i++) {
      const p = mapDef.pads[i];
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
    _burjState = createFreshBurjState(_burjState ? _burjState.mapIdx : 0);
  }
  _burjLastCountdownInt = Math.ceil(_burjState.nextWaveCountdown);
  _burjModalOpen = true;
  _burjWasOnMat = true;
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }

  if (typeof sfx !== 'undefined' && typeof sfx.stopBGM === 'function') sfx.stopBGM();
  playBurjBgm();

  renderBurjMapSelectorBar();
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
