/********************************************************************
 * meerkat-farm.js
 * Aqua Delta (BOTSWANA) Meerkat Triplet Monument -> FarmVille Gameplay
 * - 20 Progressive Crops with 16x16 Pixel Art from visuals-food.js
 * - 4 FarmVille Tools (Plow, Plant, Water 2x Speed, Harvest) + Shovel
 * - 1x1 & 3x3 Click-and-Drag Tractor Brush + Bulk Actions
 * - Real-Time Growth Stages (Tilled -> Seed -> Sprout -> Bud -> Ready)
 * - Farm Coins, XP & Level Progression (Lv 1–10), Barn Storage &
 *   Meerkat Market Orders (+50% Bonus Coins & XP)
 * - Caught Farming Pokémon Helper Perks (Miltank, Mudsdale, Gogoat,
 *   Wooloo, Smoliv, Diggersby)
 * - Live Overworld Sync on Aqua Delta (BOTSWANA) + Legacy Save Migration
 ********************************************************************/

const MEERKAT_FARM_POKEMON = [
  { id: 'miltank',   name: 'MILTANK',   perk: '+20% Coins & Orders',    badge: '+20% $' },
  { id: 'mudsdale',  name: 'MUDSDALE',  perk: 'Free 3x3 Tractor Brush', badge: '3x3' },
  { id: 'gogoat',    name: 'GOGOAT',    perk: '+25% Faster Growth',     badge: '+25% SPD' },
  { id: 'wooloo',    name: 'WOOLOO',    perk: '+25% Harvest XP',        badge: '+25% XP' },
  { id: 'smoliv',    name: 'SMOLIV',    perk: '30% Auto-Water on Plant',badge: 'AUTO H2O' },
  { id: 'diggersby', name: 'DIGGERSBY', perk: '20% Double Harvest',     badge: '2x YIELD' }
];

const MEERKAT_CROPS = [
  { id: 'wheat',      foodId: 283, label: 'Wheat',            unlockLv: 1,  growSec: 12,  cost: 5,   sell: 12,  xp: 4,   color: '#facc15', leaf: '#65a30d' },
  { id: 'radish',     foodId: 186, label: 'Radish',           unlockLv: 1,  growSec: 16,  cost: 8,   sell: 18,  xp: 6,   color: '#ef4444', leaf: '#22c55e' },
  { id: 'carrot',     foodId: 183, label: 'Carrot',           unlockLv: 1,  growSec: 20,  cost: 10,  sell: 24,  xp: 8,   color: '#f97316', leaf: '#22c55e' },
  { id: 'potato',     foodId: 185, label: 'Potato',           unlockLv: 2,  growSec: 24,  cost: 14,  sell: 32,  xp: 10,  color: '#d97706', leaf: '#65a30d' },
  { id: 'corn',       foodId: 269, label: 'Sweet Corn',       unlockLv: 2,  growSec: 28,  cost: 18,  sell: 42,  xp: 12,  color: '#fde047', leaf: '#16a34a' },
  { id: 'cabbage',    foodId: 98,  label: 'Cabbage',          unlockLv: 3,  growSec: 32,  cost: 22,  sell: 52,  xp: 15,  color: '#86efac', leaf: '#16a34a' },
  { id: 'onion',      foodId: 92,  label: 'Onion',            unlockLv: 3,  growSec: 36,  cost: 26,  sell: 62,  xp: 17,  color: '#d97706', leaf: '#22c55e' },
  { id: 'tomato',     foodId: 126, label: 'Tomato',           unlockLv: 4,  growSec: 40,  cost: 30,  sell: 74,  xp: 20,  color: '#ef4444', leaf: '#15803d' },
  { id: 'strawberry', foodId: 4,   label: 'Strawberry',       unlockLv: 4,  growSec: 45,  cost: 36,  sell: 90,  xp: 24,  color: '#f43f5e', leaf: '#22c55e' },
  { id: 'broccoli',   foodId: 96,  label: 'Broccoli',         unlockLv: 5,  growSec: 50,  cost: 42,  sell: 106, xp: 28,  color: '#16a34a', leaf: '#14532d' },
  { id: 'bellpepper', foodId: 94,  label: 'Bell Pepper',      unlockLv: 5,  growSec: 55,  cost: 48,  sell: 124, xp: 32,  color: '#ef4444', leaf: '#15803d' },
  { id: 'zucchini',   foodId: 128, label: 'Zucchini',         unlockLv: 6,  growSec: 60,  cost: 55,  sell: 142, xp: 36,  color: '#15803d', leaf: '#4d7c0f' },
  { id: 'eggplant',   foodId: 130, label: 'Eggplant',         unlockLv: 6,  growSec: 68,  cost: 64,  sell: 168, xp: 42,  color: '#7e22ce', leaf: '#15803d' },
  { id: 'watermelon', foodId: 3,   label: 'Watermelon',       unlockLv: 7,  growSec: 75,  cost: 75,  sell: 200, xp: 48,  color: '#f43f5e', leaf: '#16a34a' },
  { id: 'pumpkin',    foodId: 118, label: 'Pumpkin',          unlockLv: 7,  growSec: 85,  cost: 88,  sell: 238, xp: 56,  color: '#ea580c', leaf: '#166534' },
  { id: 'butternut',  foodId: 134, label: 'Butternut',        unlockLv: 8,  growSec: 95,  cost: 102, sell: 280, xp: 65,  color: '#f3c68f', leaf: '#b45309' },
  { id: 'grapes',     foodId: 5,   label: 'Grapes',           unlockLv: 8,  growSec: 105, cost: 118, sell: 328, xp: 74,  color: '#9333ea', leaf: '#22c55e' },
  { id: 'avocado',    foodId: 115, label: 'Avocado',          unlockLv: 9,  growSec: 120, cost: 140, sell: 395, xp: 86,  color: '#a3e635', leaf: '#14532d' },
  { id: 'pineapple',  foodId: 6,   label: 'Pineapple',        unlockLv: 9,  growSec: 135, cost: 165, sell: 470, xp: 100, color: '#facc15', leaf: '#16a34a' },
  { id: 'mango',      foodId: 13,  label: 'Mango',            unlockLv: 10, growSec: 150, cost: 200, sell: 580, xp: 120, color: '#facc15', leaf: '#ef4444' }
];

const MEERKAT_CROP_BY_ID = Object.fromEntries(MEERKAT_CROPS.map(c => [c.id, c]));

const BW_FARM_LEGACY_KEY  = 'quizMonsters_bwFarm_v1';
const BW_FARM_STORAGE_KEY = 'quizMonsters_bwFarmVille_v2';
const BW_FARM_PLOW_COST   = 2;

const BW_FARM_TOOLS = [
  { id: 'PLOW',    label: 'PLOW',    sub: 'Till ($2)',   color: 'bg-amber-700 hover:bg-amber-600' },
  { id: 'PLANT',   label: 'PLANT',   sub: 'Sow Seed',    color: 'bg-emerald-600 hover:bg-emerald-500' },
  { id: 'WATER',   label: 'WATER',   sub: '2x Speed',    color: 'bg-sky-600 hover:bg-sky-500' },
  { id: 'HARVEST', label: 'HARVEST', sub: 'Collect',     color: 'bg-amber-500 hover:bg-amber-400 text-slate-950' },
  { id: 'SHOVEL',  label: 'CLEAR',   sub: 'Remove',      color: 'bg-slate-600 hover:bg-slate-500' }
];

let _bwFarmState = {
  coins: 150,
  xp: 0,
  level: 1,
  totalHarvested: 0,
  ordersCompleted: 0,
  plots: {},      // { "c,r": { status: 'TILLED'|'PLANTED', cropId, plantedAt, progressMs, watered, lastTick } }
  barn: {},       // { cropId: count }
  orders: []      // [{ id, customer, items: [{ cropId, qty }], rewardCoins, rewardXp }]
};

let _bwActiveTool = 'PLOW';
let _bwActiveCrop = 'wheat';
let _bwBrushSize = 1; // 1 or 3
let _bwModalOpen = false;
let _bwModalRafId = null;
let _bwIsDragging = false;
let _bwLastDragCell = '';
let _bwHoverCell = null; // { c, r }
let _bwFloatingTexts = []; // [{ x, y, text, color, bornAt }]
let _bwStatusToast = { text: '', bornAt: 0 };
const _bwFoodSpriteCache = new Map();
let _bwLastUiSyncMs = 0;

/********************************************************************
 * XP, LEVELING & HELPER PERKS
 ********************************************************************/
function getBwXpForNextLevel(lv) {
  return Math.round(45 * Math.pow(lv, 1.45));
}

function isFarmHelperCaught(speciesId) {
  if (typeof state === 'undefined' || !state || !Array.isArray(state.dex)) return false;
  const target = String(speciesId || '').toLowerCase();
  return state.dex.some(p => p && String(p.id || '').toLowerCase() === target);
}

function getBwActivePerks() {
  return {
    coinMult:      isFarmHelperCaught('miltank')   ? 1.20 : 1.0,
    free3x3:       isFarmHelperCaught('mudsdale'),
    growthMult:    isFarmHelperCaught('gogoat')    ? 1.25 : 1.0,
    xpMult:        isFarmHelperCaught('wooloo')    ? 1.25 : 1.0,
    autoWaterProb: isFarmHelperCaught('smoliv')    ? 0.30 : 0.0,
    doubleChance:  isFarmHelperCaught('diggersby') ? 0.20 : 0.0
  };
}

function isBw3x3Unlocked() {
  return _bwFarmState.level >= 3 || getBwActivePerks().free3x3;
}

/********************************************************************
 * WEB AUDIO SYNTH SFX (ZERO EXTERNAL DEPENDENCIES)
 ********************************************************************/
function playBwFarmTone(type) {
  try {
    if (typeof sfx !== 'undefined' && sfx.sfxMuted) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = (typeof sfx !== 'undefined' && sfx.ctx) ? sfx.ctx : (AudioCtx ? new AudioCtx() : null);
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;

    const beep = (freq, endFreq, dur, wave = 'square', vol = 0.06, delay = 0) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + delay);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + delay + dur);
      }
      gain.gain.setValueAtTime(vol, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur);
    };

    if (type === 'plow') {
      beep(150, 95, 0.08, 'triangle', 0.08);
    } else if (type === 'plant') {
      beep(380, 560, 0.07, 'sine', 0.06);
    } else if (type === 'water') {
      beep(520, 780, 0.06, 'sine', 0.05);
      beep(660, 920, 0.06, 'sine', 0.04, 0.045);
    } else if (type === 'harvest') {
      beep(587, 880, 0.08, 'square', 0.05);
      beep(880, 1174, 0.11, 'square', 0.05, 0.06);
    } else if (type === 'order') {
      beep(523, 523, 0.08, 'square', 0.06, 0.00);
      beep(659, 659, 0.08, 'square', 0.06, 0.07);
      beep(784, 1046, 0.16, 'square', 0.06, 0.14);
    } else if (type === 'levelup') {
      [523, 659, 784, 1046].forEach((f, idx) => beep(f, f, 0.11, 'square', 0.06, idx * 0.08));
    } else if (type === 'err') {
      beep(190, 140, 0.11, 'sawtooth', 0.05);
    }
  } catch (e) {}
}

/********************************************************************
 * VISUALS-FOOD.JS 16x16 CROP SPRITE LOADER & CACHE
 ********************************************************************/
function getCropSpriteCanvas(cropId) {
  if (_bwFoodSpriteCache.has(cropId)) return _bwFoodSpriteCache.get(cropId);
  const crop = MEERKAT_CROP_BY_ID[cropId];
  if (!crop) return null;

  let art = null;
  if (typeof FOOD_VISUAL_QUESTIONS !== 'undefined' && Array.isArray(FOOD_VISUAL_QUESTIONS)) {
    const found = FOOD_VISUAL_QUESTIONS.find(q => q && q.id === crop.foodId);
    if (found && found.pixelArt && Array.isArray(found.pixelArt.grid)) {
      art = found.pixelArt;
    }
  }

  const cvs = document.createElement('canvas');
  cvs.width = 16;
  cvs.height = 16;
  const ctx = cvs.getContext('2d');

  if (art) {
    const pal = art.palette || {};
    for (let r = 0; r < 16; r++) {
      const row = art.grid[r] || '';
      for (let c = 0; c < 16; c++) {
        const ch = row.charAt(c);
        if (ch && ch !== '.' && pal[ch]) {
          ctx.fillStyle = pal[ch];
          ctx.fillRect(c, r, 1, 1);
        }
      }
    }
  } else {
    // Crisp fallback 16x16 crop icon
    ctx.fillStyle = crop.leaf || '#22c55e';
    ctx.fillRect(5, 2, 6, 4);
    ctx.fillStyle = crop.color || '#facc15';
    ctx.fillRect(4, 5, 8, 8);
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(5, 6, 2, 2);
  }

  _bwFoodSpriteCache.set(cropId, cvs);
  return cvs;
}

/********************************************************************
 * SAVE / LOAD / MIGRATE & MARKET ORDER GENERATOR
 ********************************************************************/
function generateSingleMarketOrder() {
  const customers = ['TIMON', 'PUMBAA', 'CHEF LORATO', 'DELTA CAFE', 'SAFARI INN', 'MEERKAT DEN'];
  const unlocked = MEERKAT_CROPS.filter(c => c.unlockLv <= _bwFarmState.level);
  const pool = unlocked.length > 0 ? unlocked : MEERKAT_CROPS.slice(0, 3);
  const numLines = (pool.length >= 2 && Math.random() < 0.55) ? 2 : 1;
  const chosen = [];
  const used = new Set();

  for (let i = 0; i < numLines; i++) {
    const avail = pool.filter(c => !used.has(c.id));
    if (avail.length === 0) break;
    const pick = avail[Math.floor(Math.random() * avail.length)];
    used.add(pick.id);
    const qty = 2 + Math.floor(Math.random() * Math.min(5, 2 + Math.floor(_bwFarmState.level / 2)));
    chosen.push({ cropId: pick.id, qty });
  }

  let baseCoins = 0;
  let baseXp = 0;
  chosen.forEach(line => {
    const c = MEERKAT_CROP_BY_ID[line.cropId];
    if (c) {
      baseCoins += c.sell * line.qty;
      baseXp += c.xp * line.qty;
    }
  });

  return {
    id: `ord_${Date.now()}_${Math.floor(Math.random() * 9999)}`,
    customer: customers[Math.floor(Math.random() * customers.length)],
    items: chosen,
    rewardCoins: Math.max(20, Math.round(baseCoins * 1.5)),
    rewardXp: Math.max(8, Math.round(baseXp * 1.4))
  };
}

function ensureBwMarketOrders() {
  if (!Array.isArray(_bwFarmState.orders)) _bwFarmState.orders = [];
  while (_bwFarmState.orders.length < 3) {
    _bwFarmState.orders.push(generateSingleMarketOrder());
  }
}

function saveBwFarm() {
  try {
    localStorage.setItem(BW_FARM_STORAGE_KEY, JSON.stringify(_bwFarmState));
  } catch (e) {}
}

function loadBwFarm() {
  try {
    const raw = localStorage.getItem(BW_FARM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        _bwFarmState = {
          coins: Number.isFinite(parsed.coins) ? parsed.coins : 150,
          xp: Number.isFinite(parsed.xp) ? parsed.xp : 0,
          level: Math.max(1, Number(parsed.level) || 1),
          totalHarvested: Number(parsed.totalHarvested) || 0,
          ordersCompleted: Number(parsed.ordersCompleted) || 0,
          plots: (parsed.plots && typeof parsed.plots === 'object') ? parsed.plots : {},
          barn: (parsed.barn && typeof parsed.barn === 'object') ? parsed.barn : {},
          orders: Array.isArray(parsed.orders) ? parsed.orders : []
        };
        ensureBwMarketOrders();
        return;
      }
    }

    // Migrate legacy v1 plots cleanly if present
    const legacyRaw = localStorage.getItem(BW_FARM_LEGACY_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      if (legacy && typeof legacy === 'object') {
        const now = Date.now();
        Object.entries(legacy).forEach(([key, cropId]) => {
          const mappedId = cropId === 'berry' ? 'strawberry' : (MEERKAT_CROP_BY_ID[cropId] ? cropId : 'wheat');
          const crop = MEERKAT_CROP_BY_ID[mappedId];
          _bwFarmState.plots[key] = {
            status: 'PLANTED',
            cropId: mappedId,
            plantedAt: now - (crop.growSec * 1000),
            progressMs: crop.growSec * 1000,
            watered: false,
            lastTick: now
          };
        });
      }
    }
  } catch (e) {}
  ensureBwMarketOrders();
  saveBwFarm();
}

loadBwFarm();

/********************************************************************
 * REAL-TIME GROWTH SIMULATION & PROGRESSION
 ********************************************************************/
function getPlotGrowthInfo(plot, nowMs = Date.now()) {
  if (!plot || plot.status !== 'PLANTED') {
    return { pct: 0, ready: false, remainingSec: 0, stage: 0 };
  }
  const crop = MEERKAT_CROP_BY_ID[plot.cropId];
  if (!crop) return { pct: 0, ready: false, remainingSec: 0, stage: 0 };

  const totalMs = crop.growSec * 1000;
  const perks = getBwActivePerks();
  const speedMult = perks.growthMult * (plot.watered ? 2.0 : 1.0);
  const delta = Math.max(0, nowMs - (plot.lastTick || plot.plantedAt || nowMs));
  const effMs = Math.min(totalMs, (plot.progressMs || 0) + delta * speedMult);
  const pct = totalMs > 0 ? Math.min(1, effMs / totalMs) : 1;
  const remainingSec = pct >= 1 ? 0 : Math.ceil((totalMs - effMs) / (1000 * speedMult));

  let stage = 1;
  if (pct >= 1) stage = 4;
  else if (pct >= 0.72) stage = 3;
  else if (pct >= 0.35) stage = 2;

  return { pct, ready: pct >= 1, remainingSec, stage, effMs };
}

function advanceAllPlotTimers(nowMs = Date.now()) {
  const perks = getBwActivePerks();
  Object.values(_bwFarmState.plots).forEach(plot => {
    if (!plot || plot.status !== 'PLANTED') return;
    const crop = MEERKAT_CROP_BY_ID[plot.cropId];
    if (!crop) return;
    const totalMs = crop.growSec * 1000;
    const delta = Math.max(0, nowMs - (plot.lastTick || plot.plantedAt || nowMs));
    if (delta > 0) {
      const speedMult = perks.growthMult * (plot.watered ? 2.0 : 1.0);
      plot.progressMs = Math.min(totalMs, (plot.progressMs || 0) + delta * speedMult);
      plot.lastTick = nowMs;
    }
  });
}

function grantBwFarmXp(amount, fx = null, fy = null) {
  if (amount <= 0) return;
  const perks = getBwActivePerks();
  const gained = Math.max(1, Math.round(amount * perks.xpMult));
  _bwFarmState.xp += gained;
  let leveledUp = false;
  while (_bwFarmState.level < 10 && _bwFarmState.xp >= getBwXpForNextLevel(_bwFarmState.level)) {
    _bwFarmState.xp -= getBwXpForNextLevel(_bwFarmState.level);
    _bwFarmState.level++;
    leveledUp = true;
  }
  if (leveledUp) {
    playBwFarmTone('levelup');
    const newlyUnlocked = MEERKAT_CROPS.filter(c => c.unlockLv === _bwFarmState.level).map(c => c.label);
    const unlockMsg = newlyUnlocked.length > 0 ? ` Unlocked: ${newlyUnlocked.join(', ')}!` : '';
    setBwFarmToast(`LEVEL UP! Farm Lv.${_bwFarmState.level}!${unlockMsg}`);
    if (fx !== null && fy !== null) {
      spawnBwFloatingText(fx, fy - 10, `LEVEL ${_bwFarmState.level}!`, '#fde047');
    }
  }
}

function setBwFarmToast(msg) {
  _bwStatusToast = { text: msg, bornAt: performance.now() };
  const el = document.getElementById('bwFarmToast');
  if (el) el.textContent = msg;
}

function spawnBwFloatingText(x, y, text, color = '#fde047') {
  _bwFloatingTexts.push({ x, y, text, color, bornAt: performance.now() });
  if (_bwFloatingTexts.length > 28) _bwFloatingTexts.shift();
}

/********************************************************************
 * BOTSWANA MAP TILE CLASSIFICATION & ACTIONS
 ********************************************************************/
function getBotswanaMapRows() {
  const mapObj = (typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS) ? WORLD_MAPS.BOTSWANA : null;
  return (mapObj && Array.isArray(mapObj.rows)) ? mapObj.rows : [];
}

function isTileFarmableInBotswana(col, row) {
  const rows = getBotswanaMapRows();
  const numRows = rows.length || 20;
  const numCols = (rows[0] && rows[0].length) || 28;
  if (col <= 0 || col >= numCols - 1 || row <= 0 || row >= numRows - 1) return false;
  if (isBotswanaMeerkatBlockedTile(col, row) || isBotswanaMeerkatEntranceTile(col, row)) return false;
  const ch = (rows[row] || '').charAt(col) || '.';
  return ch === '.' || ch === 'G' || ch === '~';
}

function applyToolToCell(col, row, silent = false) {
  if (!isTileFarmableInBotswana(col, row)) return false;
  const key = `${col},${row}`;
  const now = Date.now();
  const plot = _bwFarmState.plots[key];
  const perks = getBwActivePerks();
  const px = col * 20 + 10;
  const py = row * 20 + 6;

  // Clicking a READY crop with any non-shovel tool harvests it effortlessly (true FarmVille feel!)
  if (_bwActiveTool !== 'SHOVEL' && plot && plot.status === 'PLANTED') {
    const info = getPlotGrowthInfo(plot, now);
    if (info.ready) {
      return harvestPlotAt(col, row, silent);
    }
  }

  if (_bwActiveTool === 'PLOW') {
    if (plot) return false;
    if (_bwFarmState.coins < BW_FARM_PLOW_COST) {
      if (!silent) {
        playBwFarmTone('err');
        setBwFarmToast(`Need $${BW_FARM_PLOW_COST} to plow soil! Sell crops in your Barn!`);
      }
      return false;
    }
    _bwFarmState.coins -= BW_FARM_PLOW_COST;
    _bwFarmState.plots[key] = { status: 'TILLED', watered: false };
    grantBwFarmXp(1);
    if (!silent) playBwFarmTone('plow');
    spawnBwFloatingText(px, py, `-$${BW_FARM_PLOW_COST}`, '#fde68a');
    return true;
  }

  if (_bwActiveTool === 'PLANT') {
    const crop = MEERKAT_CROP_BY_ID[_bwActiveCrop];
    if (!crop) return false;
    if (crop.unlockLv > _bwFarmState.level) {
      if (!silent) {
        playBwFarmTone('err');
        setBwFarmToast(`${crop.label} unlocks at Farm Lv.${crop.unlockLv}!`);
      }
      return false;
    }
    if (!plot) {
      if (!silent) {
        playBwFarmTone('err');
        setBwFarmToast('Plow green grass first using the PLOW tool!');
      }
      return false;
    }
    if (plot.status !== 'TILLED') return false;
    if (_bwFarmState.coins < crop.cost) {
      if (!silent) {
        playBwFarmTone('err');
        setBwFarmToast(`Need $${crop.cost} for ${crop.label} seeds!`);
      }
      return false;
    }
    _bwFarmState.coins -= crop.cost;
    const autoWatered = plot.watered || (perks.autoWaterProb > 0 && Math.random() < perks.autoWaterProb);
    _bwFarmState.plots[key] = {
      status: 'PLANTED',
      cropId: crop.id,
      plantedAt: now,
      progressMs: 0,
      watered: autoWatered,
      lastTick: now
    };
    if (!silent) playBwFarmTone('plant');
    spawnBwFloatingText(px, py, autoWatered ? `-$${crop.cost} H2O!` : `-$${crop.cost}`, autoWatered ? '#7dd3fc' : '#86efac');
    return true;
  }

  if (_bwActiveTool === 'WATER') {
    if (!plot) return false;
    if (plot.watered) return false;
    advanceAllPlotTimers(now);
    plot.watered = true;
    plot.lastTick = now;
    if (!silent) playBwFarmTone('water');
    spawnBwFloatingText(px, py, '2x SPD!', '#38bdf8');
    return true;
  }

  if (_bwActiveTool === 'HARVEST') {
    if (plot && plot.status === 'PLANTED') {
      const info = getPlotGrowthInfo(plot, now);
      if (info.ready) return harvestPlotAt(col, row, silent);
      if (!silent) setBwFarmToast(`${MEERKAT_CROP_BY_ID[plot.cropId]?.label || 'Crop'} ready in ${info.remainingSec}s!`);
    }
    return false;
  }

  if (_bwActiveTool === 'SHOVEL') {
    if (!plot) return false;
    delete _bwFarmState.plots[key];
    if (!silent) playBwFarmTone('plow');
    spawnBwFloatingText(px, py, 'CLEARED', '#cbd5e1');
    return true;
  }

  return false;
}

function harvestPlotAt(col, row, silent = false) {
  const key = `${col},${row}`;
  const plot = _bwFarmState.plots[key];
  if (!plot || plot.status !== 'PLANTED') return false;
  const crop = MEERKAT_CROP_BY_ID[plot.cropId];
  if (!crop) return false;

  const perks = getBwActivePerks();
  const isDouble = perks.doubleChance > 0 && Math.random() < perks.doubleChance;
  const yieldQty = isDouble ? 2 : 1;

  _bwFarmState.barn[crop.id] = (_bwFarmState.barn[crop.id] || 0) + yieldQty;
  _bwFarmState.totalHarvested += yieldQty;
  // Leave freshly tilled soil behind so players can immediately replant (classic FarmVille flow!)
  _bwFarmState.plots[key] = { status: 'TILLED', watered: false };

  const px = col * 20 + 10;
  const py = row * 20 + 6;
  grantBwFarmXp(crop.xp * yieldQty, px, py);
  if (!silent) playBwFarmTone('harvest');
  spawnBwFloatingText(px, py, isDouble ? `+2 ${crop.label}!` : `+1 ${crop.label}`, isDouble ? '#facc15' : '#4ade80');
  return true;
}

function applyToolWithBrush(centerCol, centerRow) {
  const radius = (_bwBrushSize === 3 && isBw3x3Unlocked()) ? 1 : 0;
  let anyChanged = false;
  for (let dr = -radius; dr <= radius; dr++) {
    for (let dc = -radius; dc <= radius; dc++) {
      const ok = applyToolToCell(centerCol + dc, centerRow + dr, anyChanged);
      if (ok) anyChanged = true;
    }
  }
  if (anyChanged) {
    saveBwFarm();
    syncBwFarmPanels();
  }
}

function harvestAllReadyPlots() {
  const now = Date.now();
  let count = 0;
  Object.entries(_bwFarmState.plots).forEach(([key, plot]) => {
    if (!plot || plot.status !== 'PLANTED') return;
    if (getPlotGrowthInfo(plot, now).ready) {
      const [c, r] = key.split(',').map(Number);
      if (harvestPlotAt(c, r, count > 0)) count++;
    }
  });
  if (count > 0) {
    saveBwFarm();
    setBwFarmToast(`Harvested ${count} ready plot${count > 1 ? 's' : ''} into your Barn!`);
    syncBwFarmPanels();
  } else {
    playBwFarmTone('err');
    setBwFarmToast('No ripe crops ready to harvest yet!');
  }
}

function waterAllPlantedPlots() {
  const now = Date.now();
  advanceAllPlotTimers(now);
  let count = 0;
  Object.entries(_bwFarmState.plots).forEach(([key, plot]) => {
    if (!plot || plot.status !== 'PLANTED' || plot.watered) return;
    if (!getPlotGrowthInfo(plot, now).ready) {
      plot.watered = true;
      plot.lastTick = now;
      const [c, r] = key.split(',').map(Number);
      spawnBwFloatingText(c * 20 + 10, r * 20 + 6, '2x', '#38bdf8');
      count++;
    }
  });
  if (count > 0) {
    playBwFarmTone('water');
    saveBwFarm();
    setBwFarmToast(`Watered ${count} crop${count > 1 ? 's' : ''} for 2x growth speed!`);
    syncBwFarmPanels();
  } else {
    setBwFarmToast('All growing crops are already watered!');
  }
}

function sellBarnCrop(cropId, sellAll = false) {
  const count = _bwFarmState.barn[cropId] || 0;
  if (count <= 0) return;
  const crop = MEERKAT_CROP_BY_ID[cropId];
  if (!crop) return;
  const qty = sellAll ? count : 1;
  const perks = getBwActivePerks();
  const payout = Math.round(crop.sell * qty * perks.coinMult);
  _bwFarmState.barn[cropId] = count - qty;
  if (_bwFarmState.barn[cropId] <= 0) delete _bwFarmState.barn[cropId];
  _bwFarmState.coins += payout;
  playBwFarmTone('harvest');
  setBwFarmToast(`Sold ${qty}x ${crop.label} for +$${payout}!`);
  saveBwFarm();
  syncBwFarmPanels();
}

function sellAllBarnCrops() {
  const perks = getBwActivePerks();
  let totalCoins = 0;
  let totalQty = 0;
  Object.entries(_bwFarmState.barn).forEach(([cropId, qty]) => {
    const crop = MEERKAT_CROP_BY_ID[cropId];
    if (crop && qty > 0) {
      totalCoins += Math.round(crop.sell * qty * perks.coinMult);
      totalQty += qty;
    }
  });
  if (totalQty <= 0) {
    playBwFarmTone('err');
    setBwFarmToast('Your Barn is empty! Harvest ripe crops first.');
    return;
  }
  _bwFarmState.barn = {};
  _bwFarmState.coins += totalCoins;
  playBwFarmTone('order');
  setBwFarmToast(`Sold all ${totalQty} crops from Barn for +$${totalCoins}!`);
  saveBwFarm();
  syncBwFarmPanels();
}

function fulfillMarketOrder(orderIdx) {
  const ord = _bwFarmState.orders[orderIdx];
  if (!ord) return;
  const canFill = ord.items.every(line => (_bwFarmState.barn[line.cropId] || 0) >= line.qty);
  if (!canFill) {
    playBwFarmTone('err');
    setBwFarmToast('Not enough crops in Barn for this Meerkat Market Order!');
    return;
  }
  ord.items.forEach(line => {
    _bwFarmState.barn[line.cropId] -= line.qty;
    if (_bwFarmState.barn[line.cropId] <= 0) delete _bwFarmState.barn[line.cropId];
  });
  const perks = getBwActivePerks();
  const coinsEarned = Math.round(ord.rewardCoins * perks.coinMult);
  _bwFarmState.coins += coinsEarned;
  _bwFarmState.ordersCompleted++;
  grantBwFarmXp(ord.rewardXp);
  playBwFarmTone('order');
  setBwFarmToast(`${ord.customer} Order Complete! +$${coinsEarned} & +${Math.round(ord.rewardXp * perks.xpMult)} XP!`);
  _bwFarmState.orders[orderIdx] = generateSingleMarketOrder();
  saveBwFarm();
  syncBwFarmPanels();
}

/********************************************************************
 * SHARED CROP GROWTH SPRITE RENDERER (MODAL CANVAS & OVERWORLD!)
 ********************************************************************/
function drawCropGrowthSprite(ctx, plot, info, dx, dy, sz, nowMs) {
  if (!plot) return;

  // 1. Tilled soil plot (darker rich wet soil when watered)
  const pad = Math.max(1, Math.floor(sz * 0.08));
  ctx.fillStyle = plot.watered ? '#451a03' : '#78350f';
  ctx.fillRect(dx + pad, dy + pad, sz - pad * 2, sz - pad * 2);

  // Soil furrows
  ctx.fillStyle = plot.watered ? '#291002' : '#5c280b';
  const fStep = Math.max(4, Math.floor(sz / 4));
  for (let fy = dy + pad + 2; fy < dy + sz - pad - 1; fy += fStep) {
    ctx.fillRect(dx + pad + 2, fy, sz - pad * 2 - 4, Math.max(1, Math.floor(sz * 0.06)));
  }

  // Subtle blue moisture shimmer when watered
  if (plot.watered && (!info || !info.ready)) {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.fillRect(dx + pad, dy + pad, sz - pad * 2, sz - pad * 2);
  }

  if (plot.status !== 'PLANTED' || !info) return;
  const crop = MEERKAT_CROP_BY_ID[plot.cropId];
  if (!crop) return;

  const sway = Math.sin(nowMs / 340 + dx * 0.2 + dy * 0.1) * (sz * 0.04);

  if (info.stage === 1) {
    // Stage 1: Planted seeds + tiny twin cotyledon sprouts
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(dx + Math.floor(sz * 0.28), dy + Math.floor(sz * 0.56), Math.max(2, Math.floor(sz * 0.12)), Math.max(2, Math.floor(sz * 0.10)));
    ctx.fillRect(dx + Math.floor(sz * 0.60), dy + Math.floor(sz * 0.62), Math.max(2, Math.floor(sz * 0.12)), Math.max(2, Math.floor(sz * 0.10)));
    ctx.fillStyle = '#86efac';
    ctx.fillRect(dx + Math.floor(sz * 0.44), dy + Math.floor(sz * 0.42), Math.max(2, Math.floor(sz * 0.14)), Math.max(2, Math.floor(sz * 0.14)));
  } else if (info.stage === 2) {
    // Stage 2: Growing leafy green tuft
    ctx.fillStyle = '#15803d';
    ctx.fillRect(dx + Math.floor(sz * 0.24 + sway), dy + Math.floor(sz * 0.36), Math.floor(sz * 0.52), Math.floor(sz * 0.36));
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(dx + Math.floor(sz * 0.30 + sway), dy + Math.floor(sz * 0.26), Math.floor(sz * 0.40), Math.floor(sz * 0.24));
  } else if (info.stage === 3) {
    // Stage 3: Lush foliage with peeking crop color buds
    ctx.fillStyle = crop.leaf || '#16a34a';
    ctx.fillRect(dx + Math.floor(sz * 0.18 + sway), dy + Math.floor(sz * 0.28), Math.floor(sz * 0.64), Math.floor(sz * 0.48));
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(dx + Math.floor(sz * 0.26 + sway), dy + Math.floor(sz * 0.20), Math.floor(sz * 0.48), Math.floor(sz * 0.22));
    ctx.fillStyle = crop.color || '#facc15';
    ctx.fillRect(dx + Math.floor(sz * 0.32 + sway), dy + Math.floor(sz * 0.40), Math.max(3, Math.floor(sz * 0.18)), Math.max(3, Math.floor(sz * 0.18)));
    ctx.fillRect(dx + Math.floor(sz * 0.54 + sway), dy + Math.floor(sz * 0.34), Math.max(3, Math.floor(sz * 0.18)), Math.max(3, Math.floor(sz * 0.18)));
  } else if (info.stage === 4) {
    // Stage 4 (READY!): Full 16x16 pixel-art crop from visuals-food.js bobbing with golden sparkle!
    const spr = getCropSpriteCanvas(crop.id);
    const bob = Math.sin(nowMs / 220 + dx * 0.15) * (sz * 0.06);
    if (spr) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(spr, dx + pad, dy + pad + bob, sz - pad * 2, sz - pad * 2);
    }
    // Golden ready twinkle in top-right corner
    const sparkleOn = Math.floor(nowMs / 280 + dx + dy) % 2 === 0;
    if (sparkleOn) {
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(dx + sz - pad - 4, dy + pad + 1, 3, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(dx + sz - pad - 3, dy + pad + 2, 1, 1);
    }
  }
}

/********************************************************************
 * INTERACTIVE 28x20 FARMVILLE MODAL CANVAS RENDERER
 ********************************************************************/
function drawBwFarmModalCanvas(ctx, nowMs) {
  const ts = 20;
  const rows = getBotswanaMapRows();
  const numRows = rows.length || 20;
  const numCols = (rows[0] && rows[0].length) || 28;
  const wallNow = Date.now();

  ctx.clearRect(0, 0, numCols * ts, numRows * ts);
  ctx.imageSmoothingEnabled = false;

  // 1. Draw Aqua Delta terrain tiles
  for (let r = 0; r < numRows; r++) {
    const rowStr = rows[r] || '';
    for (let c = 0; c < numCols; c++) {
      const ch = rowStr.charAt(c) || '.';
      const x = c * ts, y = r * ts;
      const isMon = isBotswanaMeerkatBlockedTile(c, r);
      const isDoor = isBotswanaMeerkatEntranceTile(c, r);

      if (ch === 'W' || ch === 'w') {
        const wave = ((c + r + Math.floor(nowMs / 500)) % 2 === 0);
        ctx.fillStyle = wave ? '#0284c7' : '#0369a1';
        ctx.fillRect(x, y, ts, ts);
        ctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
        ctx.fillRect(x + 3, y + 8, 8, 2);
      } else if (ch === 'P' || ch === 'E') {
        ctx.fillStyle = (c + r) % 2 === 0 ? '#e7c68b' : '#d6b37c';
        ctx.fillRect(x, y, ts, ts);
      } else if (ch === '.' || ch === 'G' || ch === '~') {
        ctx.fillStyle = ch === 'G'
          ? ((c + r) % 2 === 0 ? '#22c55e' : '#16a34a')
          : ((c + r) % 2 === 0 ? '#4ade80' : '#34d399');
        ctx.fillRect(x, y, ts, ts);
        if (ch === 'G') {
          ctx.fillStyle = '#15803d';
          ctx.fillRect(x + 4, y + 6, 2, 4);
          ctx.fillRect(x + 12, y + 11, 2, 4);
        }
      } else {
        // Trees / Palms / Border Obstacles
        ctx.fillStyle = '#14532d';
        ctx.fillRect(x, y, ts, ts);
        ctx.fillStyle = '#166534';
        ctx.fillRect(x + 2, y + 2, ts - 4, ts - 6);
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(x + 4, y + 3, ts - 8, ts - 10);
      }

      if (isDoor) {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(x + 1, y + 1, ts - 2, ts - 2);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x + 4, y + 4, ts - 8, ts - 8);
      }

      // Subtle grid lines on farmable tiles
      if (!isMon && !isDoor && isTileFarmableInBotswana(c, r)) {
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, ts - 1, ts - 1);
      }
    }
  }

  // 2. Draw all tilled & planted FarmVille plots + micro growth progress bars
  Object.entries(_bwFarmState.plots).forEach(([key, plot]) => {
    const [c, r] = key.split(',').map(Number);
    const info = getPlotGrowthInfo(plot, wallNow);
    const x = c * ts, y = r * ts;
    drawCropGrowthSprite(ctx, plot, info, x, y, ts, nowMs);

    if (plot.status === 'PLANTED' && !info.ready) {
      // Crisp micro progress bar at bottom of plot
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.fillRect(x + 2, y + ts - 4, ts - 4, 3);
      ctx.fillStyle = plot.watered ? '#38bdf8' : '#4ade80';
      ctx.fillRect(x + 2, y + ts - 4, Math.max(1, Math.round((ts - 4) * info.pct)), 3);
    } else if (plot.status === 'PLANTED' && info.ready) {
      // Subtle glowing harvest border
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 1, y + 1, ts - 2, ts - 2);
    }
  });

  // 3. Draw 4x4 Meerkat Triplets Monument on its exact footprint
  const p = getBotswanaMeerkatPlacement();
  if (p) {
    const mx = p.x * ts, my = p.y * ts, mw = p.w * ts, mh = p.h * ts;
    ctx.fillStyle = 'rgba(120, 53, 15, 0.45)';
    ctx.fillRect(mx, my, mw, mh);
    if (typeof drawMonumentPixelGrid === 'function' && p.mon) {
      drawMonumentPixelGrid(ctx, p.mon, mx, my, mw, mh);
    }
  }

  // 4. Draw live 1x1 / 3x3 hover brush preview
  if (_bwHoverCell) {
    const radius = (_bwBrushSize === 3 && isBw3x3Unlocked()) ? 1 : 0;
    for (let dr = -radius; dr <= radius; dr++) {
      for (let dc = -radius; dc <= radius; dc++) {
        const hc = _bwHoverCell.c + dc;
        const hr = _bwHoverCell.r + dr;
        if (hc < 0 || hc >= numCols || hr < 0 || hr >= numRows) continue;
        const ok = isTileFarmableInBotswana(hc, hr);
        ctx.fillStyle = ok ? 'rgba(250, 204, 21, 0.28)' : 'rgba(239, 68, 68, 0.28)';
        ctx.fillRect(hc * ts, hr * ts, ts, ts);
        ctx.strokeStyle = ok ? '#fde047' : '#f87171';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(hc * ts + 1, hr * ts + 1, ts - 2, ts - 2);
      }
    }
  }

  // 5. Floating feedback texts (+Crop, -$Cost, 2x SPD!, LEVEL UP!)
  _bwFloatingTexts = _bwFloatingTexts.filter(ft => (nowMs - ft.bornAt) < 950);
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  _bwFloatingTexts.forEach(ft => {
    const age = (nowMs - ft.bornAt) / 950;
    const fy = ft.y - age * 22;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - age * age);
    ctx.fillStyle = '#0f172a';
    ctx.fillText(ft.text, ft.x + 1, fy + 1);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, fy);
    ctx.restore();
  });
}

function startBwFarmModalLoop() {
  if (_bwModalRafId !== null) return;
  const tick = (ts) => {
    if (!_bwModalOpen) {
      _bwModalRafId = null;
      return;
    }
    const cvs = document.getElementById('bwFarmCanvas');
    if (cvs) drawBwFarmModalCanvas(cvs.getContext('2d'), ts);

    // Periodically refresh ready-count / timers in HUD (every 500ms)
    if (ts - _bwLastUiSyncMs > 500) {
      _bwLastUiSyncMs = ts;
      syncBwFarmTopStats();
    }
    _bwModalRafId = requestAnimationFrame(tick);
  };
  _bwModalRafId = requestAnimationFrame(tick);
}

function stopBwFarmModalLoop() {
  if (_bwModalRafId !== null) {
    cancelAnimationFrame(_bwModalRafId);
    _bwModalRafId = null;
  }
}

/********************************************************************
 * FARMVILLE MODAL UI BUILDER & PANEL SYNC
 ********************************************************************/
function ensureMeerkatFarmModal() {
  let modal = document.getElementById('bwMeerkatFarmModal');
  if (modal && !document.getElementById('bwFarmCanvas')) {
    modal.remove();
    modal = null;
  }
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'bwMeerkatFarmModal';
  modal.className = 'fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 hidden items-center justify-center p-2 sm:p-3';
  modal.innerHTML = `
    <div class="w-full max-w-6xl retro-box p-2.5 sm:p-3.5 max-h-[95vh] flex flex-col gap-2 overflow-y-auto border-4 border-amber-500 bg-amber-50">
      <!-- Top FarmVille Header Bar -->
      <div class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-amber-300 pb-2">
        <div class="flex items-center gap-2">
          <div>
            <h2 class="text-xs sm:text-sm font-bold text-amber-950">AQUA DELTA — MEERKAT FARMVILLE</h2>
            <p class="text-[7px] sm:text-[8px] text-amber-800">Plow • Plant 20 Crops • Water (2x Speed) • Harvest &amp; Fill Meerkat Market Orders!</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <div class="bg-amber-950 text-amber-300 border-2 border-amber-500 rounded px-2 py-1 text-[8px] sm:text-[9px] font-bold">
            COINS: $<span id="bwFarmCoinsVal">150</span>
          </div>
          <div class="bg-emerald-950 text-emerald-200 border-2 border-emerald-500 rounded px-2 py-1 text-[8px] sm:text-[9px] font-bold flex items-center gap-1.5">
            <span>LV.<span id="bwFarmLevelVal">1</span></span>
            <div class="w-16 h-2 bg-slate-800 rounded overflow-hidden border border-emerald-400">
              <div id="bwFarmXpBar" class="h-full bg-emerald-400 transition-all" style="width:0%"></div>
            </div>
            <span id="bwFarmXpLabel" class="text-[7px] text-emerald-300">0/45</span>
          </div>
          <div class="bg-sky-950 text-sky-200 border-2 border-sky-400 rounded px-2 py-1 text-[8px] font-bold">
            READY: <span id="bwFarmReadyVal">0</span> / <span id="bwFarmGrowingVal">0</span>
          </div>
          <button id="closeBwFarmBtn" type="button" class="pixel-btn bg-red-600 hover:bg-red-500 text-white text-[10px] px-2.5 py-1 font-bold">X</button>
        </div>
      </div>

      <!-- Main 2-Column FarmVille Workspace -->
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-2.5 items-start">
        <!-- LEFT: Tools, 28x20 Live Farm Canvas, Seed Shop -->
        <div class="flex flex-col gap-2 min-w-0">
          <!-- Tool Belt + Brush Size + Bulk Actions -->
          <div class="flex flex-wrap items-center justify-between gap-1.5 bg-amber-100 border-2 border-amber-400 rounded p-1.5">
            <div id="bwFarmToolBar" class="flex flex-wrap items-center gap-1"></div>
            <div class="flex flex-wrap items-center gap-1">
              <button id="bwBrush1Btn" type="button" class="pixel-btn bg-slate-800 text-white text-[7px] px-2 py-1 font-bold">1x1</button>
              <button id="bwBrush3Btn" type="button" class="pixel-btn bg-slate-700 text-amber-200 text-[7px] px-2 py-1 font-bold">3x3 TRACTOR</button>
              <button id="bwWaterAllBtn" type="button" class="pixel-btn bg-sky-600 hover:bg-sky-500 text-white text-[7px] px-2 py-1 font-bold">WATER ALL</button>
              <button id="bwHarvestAllBtn" type="button" class="pixel-btn bg-amber-500 hover:bg-amber-400 text-slate-950 text-[7px] px-2 py-1 font-bold">HARVEST READY</button>
            </div>
          </div>

          <!-- Interactive 28x20 Aqua Delta FarmVille Canvas -->
          <div class="bg-slate-900 border-2 border-slate-950 rounded p-1.5 flex flex-col items-center gap-1">
            <canvas
              id="bwFarmCanvas"
              width="560"
              height="400"
              class="w-full max-w-[560px] h-auto rounded border border-slate-700 cursor-crosshair touch-none"
              style="image-rendering: pixelated;"
            ></canvas>
            <div class="w-full max-w-[560px] flex items-center justify-between text-[7px] text-slate-300 px-1">
              <span id="bwFarmToast" class="text-amber-300 font-bold truncate">Click &amp; drag on green grass to Plow, Plant, Water, and Harvest!</span>
              <span id="bwFarmHoverInfo" class="text-sky-300 shrink-0 ml-2">28x20 AQUA DELTA</span>
            </div>
          </div>

          <!-- 20-Crop Seed Market Shelf -->
          <div class="bg-white border-2 border-emerald-600 rounded p-2">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[8px] sm:text-[9px] font-bold text-emerald-950">SEED SHOP (20 CROPS • UNLOCKS LV.1–LV.10)</span>
              <span id="bwSelectedSeedInfo" class="text-[7px] font-bold text-emerald-700"></span>
            </div>
            <div id="bwCropBar" class="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-1"></div>
          </div>
        </div>

        <!-- RIGHT: Caught Farming Pokémon Helpers, Meerkat Market Orders, Barn Storage -->
        <div class="flex flex-col gap-2">
          <!-- Farming Pokémon Helper Perks -->
          <div class="bg-amber-950 border-2 border-amber-400 rounded p-2 text-white">
            <div class="text-[8px] font-bold text-amber-300 mb-1.5">FARMING POKéMON PERKS (CATCH TO ACTIVATE)</div>
            <div id="bwFarmHelpers" class="grid grid-cols-3 gap-1"></div>
          </div>

          <!-- Meerkat Market Orders (+50% Bonus!) -->
          <div class="bg-white border-2 border-amber-600 rounded p-2">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[8px] sm:text-[9px] font-bold text-amber-950">MEERKAT MARKET ORDERS (+50% $)</span>
              <span id="bwOrdersDoneVal" class="text-[7px] font-bold text-amber-700">DONE: 0</span>
            </div>
            <div id="bwOrdersList" class="flex flex-col gap-1.5"></div>
          </div>

          <!-- Barn Storage & Quick Sell -->
          <div class="bg-white border-2 border-amber-800 rounded p-2">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[8px] sm:text-[9px] font-bold text-amber-950">BARN STORAGE</span>
              <button id="bwSellAllBarnBtn" type="button" class="pixel-btn bg-emerald-600 hover:bg-emerald-500 text-white text-[7px] px-2 py-0.5 font-bold">SELL ALL</button>
            </div>
            <div id="bwBarnList" class="flex flex-wrap gap-1 max-h-[130px] overflow-y-auto"></div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // Close & Bulk Buttons
  document.getElementById('closeBwFarmBtn')?.addEventListener('click', () => window.closeBotswanaMeerkatFarm());
  document.getElementById('bwWaterAllBtn')?.addEventListener('click', waterAllPlantedPlots);
  document.getElementById('bwHarvestAllBtn')?.addEventListener('click', harvestAllReadyPlots);
  document.getElementById('bwSellAllBarnBtn')?.addEventListener('click', sellAllBarnCrops);

  document.getElementById('bwBrush1Btn')?.addEventListener('click', () => {
    if (typeof sfx !== 'undefined') sfx.blip();
    _bwBrushSize = 1;
    syncBwFarmToolBar();
  });
  document.getElementById('bwBrush3Btn')?.addEventListener('click', () => {
    if (!isBw3x3Unlocked()) {
      playBwFarmTone('err');
      setBwFarmToast('3x3 Tractor Brush unlocks at Farm Lv.3 (or catch MUDSDALE for instant unlock!)');
      return;
    }
    if (typeof sfx !== 'undefined') sfx.blip();
    _bwBrushSize = 3;
    syncBwFarmToolBar();
  });

  // Canvas Click-and-Drag Interaction (Mouse + Touch)
  const cvs = document.getElementById('bwFarmCanvas');
  const getCellFromClientXY = (clientX, clientY) => {
    const rect = cvs.getBoundingClientRect();
    const scaleX = cvs.width / Math.max(1, rect.width);
    const scaleY = cvs.height / Math.max(1, rect.height);
    const c = Math.floor(((clientX - rect.left) * scaleX) / 20);
    const r = Math.floor(((clientY - rect.top) * scaleY) / 20);
    if (c < 0 || c >= 28 || r < 0 || r >= 20) return null;
    return { c, r };
  };

  const updateHoverReadout = (cell) => {
    const infoEl = document.getElementById('bwFarmHoverInfo');
    if (!infoEl) return;
    if (!cell) {
      infoEl.textContent = '28x20 AQUA DELTA';
      return;
    }
    const key = `${cell.c},${cell.r}`;
    const plot = _bwFarmState.plots[key];
    if (plot && plot.status === 'PLANTED') {
      const crop = MEERKAT_CROP_BY_ID[plot.cropId];
      const g = getPlotGrowthInfo(plot, Date.now());
      infoEl.textContent = g.ready
        ? `${crop?.label || 'Crop'}: READY!`
        : `${crop?.label || 'Crop'}: ${Math.round(g.pct * 100)}% (${g.remainingSec}s)${plot.watered ? ' 2x' : ''}`;
    } else if (plot && plot.status === 'TILLED') {
      infoEl.textContent = `(${cell.c},${cell.r}) Tilled Soil`;
    } else if (isTileFarmableInBotswana(cell.c, cell.r)) {
      infoEl.textContent = `(${cell.c},${cell.r}) Farmable Grass`;
    } else {
      infoEl.textContent = `(${cell.c},${cell.r}) Blocked / Path`;
    }
  };

  const handlePointerAt = (clientX, clientY, isStart) => {
    const cell = getCellFromClientXY(clientX, clientY);
    _bwHoverCell = cell;
    updateHoverReadout(cell);
    if (!cell) return;
    const cellKey = `${cell.c},${cell.r}`;
    if (isStart || cellKey !== _bwLastDragCell) {
      _bwLastDragCell = cellKey;
      applyToolWithBrush(cell.c, cell.r);
      updateHoverReadout(cell);
    }
  };

  cvs.addEventListener('mousedown', (e) => {
    _bwIsDragging = true;
    _bwLastDragCell = '';
    handlePointerAt(e.clientX, e.clientY, true);
  });
  cvs.addEventListener('mousemove', (e) => {
    const cell = getCellFromClientXY(e.clientX, e.clientY);
    _bwHoverCell = cell;
    updateHoverReadout(cell);
    if (_bwIsDragging) handlePointerAt(e.clientX, e.clientY, false);
  });
  window.addEventListener('mouseup', () => {
    _bwIsDragging = false;
    _bwLastDragCell = '';
  });
  cvs.addEventListener('mouseleave', () => {
    _bwHoverCell = null;
    updateHoverReadout(null);
  });

  cvs.addEventListener('touchstart', (e) => {
    if (!e.touches || !e.touches[0]) return;
    e.preventDefault();
    _bwIsDragging = true;
    _bwLastDragCell = '';
    handlePointerAt(e.touches[0].clientX, e.touches[0].clientY, true);
  }, { passive: false });
  cvs.addEventListener('touchmove', (e) => {
    if (!_bwIsDragging || !e.touches || !e.touches[0]) return;
    e.preventDefault();
    handlePointerAt(e.touches[0].clientX, e.touches[0].clientY, false);
  }, { passive: false });
  cvs.addEventListener('touchend', () => {
    _bwIsDragging = false;
    _bwLastDragCell = '';
  });

  return modal;
}

function syncBwFarmTopStats() {
  const now = Date.now();
  let ready = 0;
  let growing = 0;
  Object.values(_bwFarmState.plots).forEach(plot => {
    if (!plot || plot.status !== 'PLANTED') return;
    growing++;
    if (getPlotGrowthInfo(plot, now).ready) ready++;
  });

  const coinsEl = document.getElementById('bwFarmCoinsVal');
  const lvEl = document.getElementById('bwFarmLevelVal');
  const xpBar = document.getElementById('bwFarmXpBar');
  const xpLbl = document.getElementById('bwFarmXpLabel');
  const readyEl = document.getElementById('bwFarmReadyVal');
  const growEl = document.getElementById('bwFarmGrowingVal');
  const ordDone = document.getElementById('bwOrdersDoneVal');

  if (coinsEl) coinsEl.textContent = String(_bwFarmState.coins);
  if (lvEl) lvEl.textContent = String(_bwFarmState.level);
  const nextXp = getBwXpForNextLevel(_bwFarmState.level);
  const xpPct = _bwFarmState.level >= 10 ? 100 : Math.min(100, Math.round((_bwFarmState.xp / Math.max(1, nextXp)) * 100));
  if (xpBar) xpBar.style.width = `${xpPct}%`;
  if (xpLbl) xpLbl.textContent = _bwFarmState.level >= 10 ? 'MAX' : `${_bwFarmState.xp}/${nextXp}`;
  if (readyEl) readyEl.textContent = String(ready);
  if (growEl) growEl.textContent = String(growing);
  if (ordDone) ordDone.textContent = `DONE: ${_bwFarmState.ordersCompleted}`;
}

function syncBwFarmToolBar() {
  const bar = document.getElementById('bwFarmToolBar');
  if (bar) {
    bar.innerHTML = '';
    BW_FARM_TOOLS.forEach(t => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = _bwActiveTool === t.id;
      btn.className = `pixel-btn text-[7px] sm:text-[8px] px-2 py-1 font-bold text-white ${t.color} ${
        active ? 'ring-2 ring-amber-300 scale-[1.03]' : 'opacity-80'
      }`;
      btn.innerHTML = `${t.label} <span class="text-[6px] opacity-90">(${t.sub})</span>`;
      btn.addEventListener('click', () => {
        if (typeof sfx !== 'undefined') sfx.blip();
        _bwActiveTool = t.id;
        syncBwFarmToolBar();
      });
      bar.appendChild(btn);
    });
  }

  const b1 = document.getElementById('bwBrush1Btn');
  const b3 = document.getElementById('bwBrush3Btn');
  const unlocked3 = isBw3x3Unlocked();
  if (_bwBrushSize === 3 && !unlocked3) _bwBrushSize = 1;
  if (b1) b1.className = `pixel-btn text-[7px] px-2 py-1 font-bold ${_bwBrushSize === 1 ? 'bg-amber-600 text-white ring-2 ring-amber-300' : 'bg-slate-700 text-slate-200'}`;
  if (b3) {
    b3.className = `pixel-btn text-[7px] px-2 py-1 font-bold ${
      !unlocked3
        ? 'bg-slate-600 text-slate-300 opacity-65'
        : (_bwBrushSize === 3 ? 'bg-amber-600 text-white ring-2 ring-amber-300' : 'bg-slate-800 text-amber-200')
    }`;
    b3.textContent = unlocked3 ? '3x3 TRACTOR' : '3x3 (LV.3 / MUDSDALE)';
  }
}

function syncBwFarmPanels() {
  syncBwFarmTopStats();
  syncBwFarmToolBar();

  // 1. Seed Shop (20 crops from visuals-food.js)
  const cropBar = document.getElementById('bwCropBar');
  const seedInfo = document.getElementById('bwSelectedSeedInfo');
  const activeCropObj = MEERKAT_CROP_BY_ID[_bwActiveCrop];
  if (seedInfo && activeCropObj) {
    seedInfo.textContent = `${activeCropObj.label}: $${activeCropObj.cost} -> $${activeCropObj.sell} | ${activeCropObj.growSec}s | +${activeCropObj.xp} XP`;
  }
  if (cropBar) {
    cropBar.innerHTML = '';
    MEERKAT_CROPS.forEach(c => {
      const locked = c.unlockLv > _bwFarmState.level;
      const active = _bwActiveCrop === c.id && !locked;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pixel-btn p-1 flex flex-col items-center gap-0.5 text-center ${
        locked
          ? 'bg-slate-200 text-slate-500 opacity-60 cursor-not-allowed'
          : (active ? 'bg-emerald-600 text-white ring-2 ring-amber-300' : 'bg-amber-50 hover:bg-emerald-50 text-slate-900')
      }`;
      btn.title = locked
        ? `${c.label} — Unlocks at Farm Level ${c.unlockLv}`
        : `${c.label}: Cost $${c.cost}, Sells $${c.sell}, Grows in ${c.growSec}s, +${c.xp} XP`;

      const iconWrap = document.createElement('div');
      iconWrap.className = 'w-6 h-6 rounded bg-slate-800 flex items-center justify-center p-0.5';
      const spr = getCropSpriteCanvas(c.id);
      if (spr) {
        const img = document.createElement('img');
        img.src = spr.toDataURL();
        img.alt = c.label;
        img.className = `w-5 h-5 ${locked ? 'grayscale' : ''}`;
        img.style.imageRendering = 'pixelated';
        iconWrap.appendChild(img);
      }

      const nameEl = document.createElement('div');
      nameEl.className = 'text-[6px] font-bold truncate w-full leading-tight';
      nameEl.textContent = c.label;

      const metaEl = document.createElement('div');
      metaEl.className = `text-[6px] leading-tight ${active ? 'text-amber-200' : 'text-slate-600'}`;
      metaEl.textContent = locked ? `LV.${c.unlockLv}` : `$${c.cost}`;

      btn.appendChild(iconWrap);
      btn.appendChild(nameEl);
      btn.appendChild(metaEl);

      btn.addEventListener('click', () => {
        if (locked) {
          playBwFarmTone('err');
          setBwFarmToast(`${c.label} unlocks at Farm Lv.${c.unlockLv}!`);
          return;
        }
        if (typeof sfx !== 'undefined') sfx.blip();
        _bwActiveCrop = c.id;
        _bwActiveTool = 'PLANT';
        syncBwFarmPanels();
      });
      cropBar.appendChild(btn);
    });
  }

  // 2. Caught Farming Pokémon Helper Perks
  const helpersEl = document.getElementById('bwFarmHelpers');
  if (helpersEl) {
    helpersEl.innerHTML = MEERKAT_FARM_POKEMON.map((m, i) => {
      const caught = isFarmHelperCaught(m.id);
      const art = (typeof renderMonsterSVG === 'function') ? renderMonsterSVG(m, false) : '';
      return `
        <div class="rounded border p-1 flex flex-col items-center text-center ${
          caught ? 'bg-emerald-950/90 border-emerald-400' : 'bg-slate-900/80 border-slate-700 opacity-55 grayscale'
        }" title="${m.name}: ${m.perk} (${caught ? 'ACTIVE!' : 'Catch in wild to activate'})">
          <div class="w-9 h-9 ${caught ? 'anim-idle' : ''}" style="animation-delay:${i * 0.2}s">${art}</div>
          <div class="text-[6px] font-bold ${caught ? 'text-emerald-300' : 'text-slate-400'} truncate w-full">${m.name}</div>
          <div class="text-[6px] ${caught ? 'text-amber-300' : 'text-slate-500'} leading-tight">${m.badge}</div>
        </div>
      `;
    }).join('');
  }

  // 3. Meerkat Market Orders
  const ordersEl = document.getElementById('bwOrdersList');
  if (ordersEl) {
    ensureBwMarketOrders();
    const perks = getBwActivePerks();
    ordersEl.innerHTML = '';
    _bwFarmState.orders.forEach((ord, idx) => {
      const ready = ord.items.every(line => (_bwFarmState.barn[line.cropId] || 0) >= line.qty);
      const payout = Math.round(ord.rewardCoins * perks.coinMult);
      const card = document.createElement('div');
      card.className = `rounded border-2 p-1.5 flex flex-col gap-1 ${
        ready ? 'bg-emerald-50 border-emerald-500' : 'bg-amber-50/70 border-amber-300'
      }`;
      const itemsHtml = ord.items.map(line => {
        const crop = MEERKAT_CROP_BY_ID[line.cropId];
        const have = _bwFarmState.barn[line.cropId] || 0;
        const ok = have >= line.qty;
        return `<span class="text-[7px] font-bold px-1 py-0.5 rounded border ${
          ok ? 'bg-emerald-200 border-emerald-500 text-emerald-950' : 'bg-white border-slate-300 text-slate-700'
        }">${crop ? crop.label : line.cropId} ${have}/${line.qty}</span>`;
      }).join(' ');
      card.innerHTML = `
        <div class="flex items-center justify-between gap-1">
          <span class="text-[7px] font-bold text-amber-950">${ord.customer}</span>
          <span class="text-[7px] font-bold text-emerald-700">+$${payout} • +${Math.round(ord.rewardXp * perks.xpMult)}XP</span>
        </div>
        <div class="flex flex-wrap gap-1">${itemsHtml}</div>
        <button type="button" class="pixel-btn text-[7px] font-bold py-0.5 px-2 ${
          ready ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-slate-300 text-slate-600 cursor-not-allowed'
        }">${ready ? 'DELIVER ORDER!' : 'GROW CROPS TO FILL'}</button>
      `;
      card.querySelector('button').addEventListener('click', () => fulfillMarketOrder(idx));
      ordersEl.appendChild(card);
    });
  }

  // 4. Barn Inventory
  const barnEl = document.getElementById('bwBarnList');
  if (barnEl) {
    barnEl.innerHTML = '';
    const entries = Object.entries(_bwFarmState.barn).filter(([, qty]) => qty > 0);
    if (entries.length === 0) {
      barnEl.innerHTML = '<div class="text-[7px] text-slate-500 py-2 text-center w-full">Barn is empty. Harvest ripe crops!</div>';
    } else {
      const perks = getBwActivePerks();
      entries.forEach(([cropId, qty]) => {
        const crop = MEERKAT_CROP_BY_ID[cropId];
        if (!crop) return;
        const sellVal = Math.round(crop.sell * perks.coinMult);
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'pixel-btn bg-amber-100 hover:bg-amber-200 text-slate-900 px-1.5 py-1 text-[7px] font-bold flex items-center gap-1';
        pill.title = `Click to sell 1x ${crop.label} for $${sellVal}`;
        const spr = getCropSpriteCanvas(cropId);
        if (spr) {
          const img = document.createElement('img');
          img.src = spr.toDataURL();
          img.className = 'w-4 h-4';
          img.style.imageRendering = 'pixelated';
          pill.appendChild(img);
        }
        const span = document.createElement('span');
        span.textContent = `${crop.label} x${qty} ($${sellVal})`;
        pill.appendChild(span);
        pill.addEventListener('click', () => sellBarnCrop(cropId, false));
        barnEl.appendChild(pill);
      });
    }
  }
}

window.openBotswanaMeerkatFarm = function() {
  const modal = ensureMeerkatFarmModal();
  if (window.state) { window.state.busy = true; window.state.keysHeld = {}; }
  advanceAllPlotTimers(Date.now());
  _bwModalOpen = true;
  syncBwFarmPanels();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  startBwFarmModalLoop();
};

window.closeBotswanaMeerkatFarm = function() {
  if (typeof sfx !== 'undefined') sfx.blip();
  _bwModalOpen = false;
  _bwIsDragging = false;
  stopBwFarmModalLoop();
  saveBwFarm();
  const modal = document.getElementById('bwMeerkatFarmModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  if (window.state) { window.state.busy = false; window.state.keysHeld = {}; }
};

/********************************************************************
 * BOTSWANA OVERWORLD MONUMENT & LIVE CROP RENDERER
 ********************************************************************/
function getBotswanaMeerkatMonument() {
  return (typeof MONUMENT_DEFS !== 'undefined' && MONUMENT_DEFS) ? MONUMENT_DEFS.botswana_meerkats : null;
}
function isBotswanaMeerkatMap() {
  if (typeof state === 'undefined' || !state) return false;
  const mapId = String(state.currentMapId || '').toUpperCase();
  return mapId.includes('BOTSWANA') || mapId.includes('AQUA_DELTA');
}
function getBotswanaMeerkatPlacement() {
  const mon = getBotswanaMeerkatMonument();
  if (!mon) return null;
  return { mon, x: mon.x, y: mon.y, w: mon.tilesW || 4, h: mon.tilesH || 4, doorX: mon.doorX, doorW: mon.doorW || 2, doorY: mon.doorY };
}
function isBotswanaMeerkatBlockedTile(col, row) {
  if (!isBotswanaMeerkatMap()) return false;
  const p = getBotswanaMeerkatPlacement();
  return p ? (col >= p.x && col < p.x + p.w && row >= p.y && row < p.y + p.h) : false;
}
function isBotswanaMeerkatEntranceTile(col, row) {
  if (!isBotswanaMeerkatMap()) return false;
  const p = getBotswanaMeerkatPlacement();
  return p ? (row === p.doorY && col >= p.doorX && col < p.doorX + p.doorW) : false;
}

let _bwWasOnMat = false;
function drawBotswanaMeerkatOnCanvas(ctx, animTick) {
  if (!isBotswanaMeerkatMap()) return;
  const p = getBotswanaMeerkatPlacement();
  if (!p) return;

  if (typeof clearSpaceForMonumentOnMap === 'function' && typeof WORLD_MAPS !== 'undefined' && WORLD_MAPS[state.currentMapId]) {
    clearSpaceForMonumentOnMap(WORLD_MAPS[state.currentMapId], p.x, p.y, p.w, p.h);
  }

  const ts = (typeof TILE_SIZE !== 'undefined') ? TILE_SIZE : 32;
  const nowMs = performance.now();
  const wallNow = Date.now();
  ctx.save();

  // 1. Render all player-planted FarmVille plots LIVE on the Botswana Aqua Delta overworld!
  Object.entries(_bwFarmState.plots).forEach(([key, plot]) => {
    const [c, r] = key.split(',').map(Number);
    const info = getPlotGrowthInfo(plot, wallNow);
    drawCropGrowthSprite(ctx, plot, info, c * ts, r * ts, ts, nowMs);
  });

  // 2. Pulsing entrance mat
  const dx = p.doorX * ts, dy = p.doorY * ts, dw = p.doorW * ts;
  const pulse = Math.sin(nowMs / 240) * 0.25 + 0.75;
  ctx.fillStyle = '#78350f'; ctx.fillRect(dx + 2, dy + 2, dw - 4, ts - 4);
  ctx.fillStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`; ctx.fillRect(dx + 5, dy + 5, dw - 10, ts - 10);
  ctx.fillStyle = '#fef3c7'; ctx.fillRect(dx + 9, dy + 9, dw - 18, ts - 18);
  ctx.fillStyle = '#16a34a'; ctx.fillRect(dx + Math.floor(dw / 2) - 5, dy + 13, 10, 6);

  // 3. Draw 64x64 pixel-art Meerkat Triplets monument
  const x = p.x * ts, y = p.y * ts, w = p.w * ts, h = p.h * ts;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
  ctx.fillRect(x + 6, y + h - 4, w - 12, 8);
  if (typeof drawMonumentPixelGrid === 'function') {
    drawMonumentPixelGrid(ctx, p.mon, x, y, w, h);
  }
  ctx.restore();

  // Step-on auto-open
  const pw = state.playerWorld;
  const onMat = pw && !pw.isStepping && isBotswanaMeerkatEntranceTile(pw.gridX, pw.gridY);
  if (onMat && !_bwWasOnMat && !state.busy) {
    _bwWasOnMat = true;
    if (typeof sfx !== 'undefined') sfx.blip();
    window.openBotswanaMeerkatFarm();
  } else if (!onMat) {
    _bwWasOnMat = false;
  }
}

// Also allow Space/Interact when facing the Meerkat Triplets monument
(function installBwFarmInteractHook() {
  const bind = () => {
    if (typeof window.interactWithFacingNPC === 'function' && !window.interactWithFacingNPC._bwFarmWrapped) {
      const orig = window.interactWithFacingNPC;
      window.interactWithFacingNPC = function(...args) {
        if (isBotswanaMeerkatMap() && typeof state !== 'undefined' && state.playerWorld) {
          const p = getBotswanaMeerkatPlacement();
          const pw = state.playerWorld;
          if (p && pw) {
            const dx = pw.dir === 'left' ? -1 : (pw.dir === 'right' ? 1 : 0);
            const dy = pw.dir === 'up' ? -1 : (pw.dir === 'down' ? 1 : 0);
            const fx = pw.gridX + dx;
            const fy = pw.gridY + dy;
            const facingMon = fx >= p.x && fx < p.x + p.w && fy >= p.y && fy < p.y + p.h;
            if (facingMon || isBotswanaMeerkatEntranceTile(pw.gridX, pw.gridY)) {
              if (typeof sfx !== 'undefined') sfx.blip();
              window.openBotswanaMeerkatFarm();
              return;
            }
          }
        }
        return orig.apply(this, args);
      };
      window.interactWithFacingNPC._bwFarmWrapped = true;
    }
  };
  window.addEventListener('load', () => setTimeout(bind, 160));
})();